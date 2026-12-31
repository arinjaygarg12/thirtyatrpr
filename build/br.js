import { initializeApp } from 'https://www.gstatic.com/firebasejs/12.19.0/firebase-app.js';
import {
  getAuth, GoogleAuthProvider, signInWithPopup, signOut, onAuthStateChanged
} from 'https://www.gstatic.com/firebasejs/12.19.0/firebase-auth.js';
import {
  getFirestore, collection, doc, writeBatch, deleteField, FieldPath, onSnapshot, serverTimestamp
} from 'https://www.gstatic.com/firebasejs/12.19.0/firebase-firestore.js';

/* /br — Branch Rep live schedule tool.
   It opens on the rep's own group and its next class day (build/engine.js mirrors app3.js's buildDays(), so overrides,
   cancellations, room moves and every other BR's live changes all show), drawn as blocks (build/dayblocks.js). Tapping a
   class asks one thing, "what about it?": another room, another time, or cancelled, with the free rooms and free times
   already looked up. Free stretches of the day carry their own "Add". What is live now is listed beside the day. Every edit is written to Firestore immediately (live for
   students within seconds) and recorded as an undoable step — Undo/Redo up top, or Ctrl/⌘+Z.

   Firestore doc shape (/scheduleOverlay/{id}) is unchanged from the original wizard, plus three
   optional additions every reader understands: scope {type:'entries', entries[], label, branch?},
   hide.startMin (remove one occurrence, not every one that day), temporal.from (recurring "from
   this date on"). */

const firebaseConfig = {
  projectId: "thirtyatrpr",
  appId: "1:179913818545:web:5b9ac08846032badbafd90",
  storageBucket: "thirtyatrpr.firebasestorage.app",
  apiKey: atob("QUl6YVN5QWhCVHNmdVV6X0htc1FJMGl5blVQRVhhbGdTbEJ0c1p3"),
  authDomain: "thirtyatrpr.firebaseapp.com",
  messagingSenderId: "179913818545"
};
const fbApp = initializeApp(firebaseConfig);
const auth = getAuth(fbApp);
const db = getFirestore(fbApp);

var E = ENGINE;
var DATA = E.DATA;
var esc = E.escapeHtml;
var CREATOR_ENTRY = '2026AIB1099';
E.applyTheme();
E.mountThemeSwitcher(document.getElementById('themeSwitch'));

/* ================= permissions ================= */
// Mirrors merge.py's BATCH_REPS (and firestore.rules' brBranch()).
var BR_BRANCH = {};
(DATA.batchReps || []).forEach(function(r){ r.reps.forEach(function(entry){ BR_BRANCH[entry] = r.branch; }); });
var me = null; // {entry, name, isCreator, branch}
function canWriteScope(scope){
  if(!me || !scope) return false;
  if(me.isCreator) return true;
  return scope.type === 'all' || scope.branch === me.branch;
}

/* ================= scopes ================= */
function allIdxs(){ return E.UNIT_BY_ID['all'].idxs; }
function idxsWhere(fn){ var out = []; E.ROSTER.forEach(function(s, i){ if(fn(s)) out.push(i); }); return out; }
// The tidiest scope that names exactly these students: everyone, a branch, a branch+group, or
// (anything else) an explicit entry list with a human label. A list inside one branch also
// carries `branch`, which is what the Firestore rules check for BRs.
function compileScope(idxs){
  if(idxs.length === E.N) return { type: 'all' };
  var s0 = E.ROSTER[idxs[0]];
  var oneBranch = idxs.every(function(i){ return E.ROSTER[i].branch === s0.branch; });
  if(oneBranch){
    if(E.sameSet(idxs, E.UNIT_BY_ID['br:' + s0.branch].idxs)) return { type: 'branch', branch: s0.branch };
    if(idxs.every(function(i){ return E.ROSTER[i].academicGroup === s0.academicGroup; })){
      var bg = idxsWhere(function(s){ return s.branch === s0.branch && s.academicGroup === s0.academicGroup; });
      if(E.sameSet(idxs, bg)) return { type: 'group', branch: s0.branch, group: s0.academicGroup };
    }
  }
  return { type: 'entries', entries: idxs.map(function(i){ return E.ROSTER[i].entry; }),
    label: E.describe(idxs).join(' + '), branch: oneBranch ? s0.branch : null };
}
function studentsOfScope(scope){ return idxsWhere(function(s){ return E.overlayScopeMatches(scope, s); }); }
function scopeLabel(scope){
  if(!scope) return '?';
  if(scope.type === 'all') return 'everyone';
  if(scope.type === 'branch') return E.bshort(scope.branch);
  if(scope.type === 'group') return E.bshort(scope.branch) + '·' + scope.group;
  return scope.label || (scope.entries ? scope.entries.length + ' students' : '?');
}
function temporalFor(choice, iso){
  if(choice === 'weekly') return { type: 'recurring', weekday: E.weekdayNameOf(iso), from: iso };
  if(choice === 'week'){ var w = E.weekRange(iso); return { type: 'week', start: w.start, end: w.end }; }
  return { type: 'date', date: iso };
}
function temporalChoiceOf(t){ return !t ? 'date' : t.type === 'recurring' ? 'weekly' : t.type === 'week' ? 'week' : 'date'; }
function minToInput(m){ return String(Math.floor(m/60)).padStart(2, '0') + ':' + String(m%60).padStart(2, '0'); }
function inputToMin(v){ if(!v) return null; var p = v.split(':'); return (+p[0])*60 + (+p[1]); }
function people(scope){ var n = studentsOfScope(scope).length; return (scope.type === 'all' ? 'the whole batch' : scopeLabel(scope)) + ' (' + n + (n === 1 ? ' student)' : ' students)'); }
function onDays(t){ return !t ? '' : t.type === 'date' ? 'on ' + E.dateLabel(t.date) : t.type === 'week' ? 'in the week of ' + E.dateLabel(t.start) : 'every ' + t.weekday + (t.from ? ' from ' + E.dateLabel(t.from) : ''); }
function summarizeDoc(d){
  var s = d.show, h = d.hide, b = s || h, tail = ' ' + esc(onDays(b.temporal)), at = function(m){ return m == null ? '' : ' at ' + E.toHHMM(m); };
  if(h && s) return '<b>' + esc(h.subject) + '</b>' + (h.startMin != null && h.startMin !== s.startMin ? ' moves from ' + E.toHHMM(h.startMin) + ' to ' + BLOCKS.span(s.startMin, s.endMin) : at(s.startMin) + ' is changed') + (s.venue ? ', in ' + esc(s.venue) : '') + tail;
  if(h) return '<b>' + esc(h.subject) + '</b>' + at(h.startMin) + ' is cancelled' + tail;
  return '<b>' + esc(s.title || s.subject) + '</b> is added, ' + BLOCKS.span(s.startMin, s.endMin) + (s.venue ? ' in ' + esc(s.venue) : '') + tail;
}

/* ================= live data ================= */
var overlay = [];
var COL = collection(db, 'scheduleOverlay');
// Students read one document, /scheduleNow/now = { docs: { id: change }, last: id }, so an opening costs one read. Each save
// writes the change and its copy there in one batch; firestore.rules refuses a save where the two differ.
var NOW = doc(db, 'scheduleNow', 'now');
function saveChange(ref, data){
  var b = writeBatch(db), at = new FieldPath('docs', ref.id), docs = {};
  if(data) b.set(ref, data); else b.delete(ref);
  docs[ref.id] = data || deleteField();
  b.set(NOW, { docs: docs, last: ref.id }, { mergeFields: [at, 'last'] });
  return b.commit().then(function(){ if(E.nudge) E.nudge(); });
}
onSnapshot(DATA.term ? NOW : COL, { includeMetadataChanges: true }, function(snap){
  if(snap.metadata.fromCache && !overlay.length) return;   // no connection yet: not the same as no changes
  var all = snap.docs ? null : snap.exists() && snap.data().docs || {};
  overlay = (all ? Object.keys(all).map(function(id){ return Object.assign({ id: id }, all[id]); }) : snap.docs.map(function(d){ return Object.assign({ id: d.id }, d.data()); })).filter(E.thisTerm);
  E.setOverlay(overlay);
  if(me) refresh();
}, function(err){ toast('Live data unavailable: ' + (err && err.message ? err.message : err)); });

/* ================= undo / redo =================
   Every user action is a list of primitive Firestore ops, each knowing its own inverse. Undo
   replays the inverses newest-first. Re-created docs are re-stamped with the current BR as
   author (the rules only let you create docs in your own name). */
var past = [], future = [], busy = false;
function stamp(data){
  var out = JSON.parse(JSON.stringify(data, function(k, v){ return k === 'id' || k === 'createdAt' || k === 'updatedAt' ? undefined : v; }));
  out.createdBy = me.entry; out.createdByName = me.name;
  out.createdAt = (data.createdAt && typeof data.createdAt.toDate === 'function') ? data.createdAt : serverTimestamp();
  out.updatedAt = serverTimestamp();
  if(out.note === undefined) out.note = null;
  if(out.hide === undefined) out.hide = null;
  if(out.show === undefined) out.show = null;
  return out;
}
function opCreate(data){
  var ref = doc(COL);
  return { run: function(){ return saveChange(ref, stamp(data)); }, back: function(){ return saveChange(ref, null); } };
}
function opDelete(d){
  var ref = doc(db, 'scheduleOverlay', d.id);
  return { run: function(){ return saveChange(ref, null); }, back: function(){ return saveChange(ref, stamp(d)); } };
}
function opReplace(d, after){
  var ref = doc(db, 'scheduleOverlay', d.id);
  return { run: function(){ return saveChange(ref, stamp(after)); }, back: function(){ return saveChange(ref, stamp(d)); } };
}
function chain(fns){ return fns.reduce(function(p, f){ return p.then(f); }, Promise.resolve()); }
function perform(label, ops){
  if(busy || !ops.length) return Promise.resolve(false);
  if(navigator.onLine === false){ toast('You are offline. Nothing was changed.'); return Promise.resolve(false); }
  busy = true;
  var action = { label: label, ops: ops, iso: state.iso };   // Undo goes back to the day it was done on
  return chain(ops.map(function(o){ return o.run; })).then(function(){
    past.push(action); future = [];
    toast(label, true); return true;
  }).catch(function(err){ toast('It didn\'t save: ' + (err && err.message ? err.message : err)); return false; })
    .finally(function(){ busy = false; paintHistory(); });
}
function undo(){
  if(busy || !past.length) return;
  busy = true;
  var a = past.pop();
  chain(a.ops.slice().reverse().map(function(o){ return o.back; })).then(function(){ future.push(a); goTo(a.iso); toast('Undone: ' + a.label); })
    .catch(function(err){ past.push(a); toast('Undo failed: ' + (err && err.message ? err.message : err)); })
    .finally(function(){ busy = false; paintHistory(); });
}
function redo(){
  if(busy || !future.length) return;
  busy = true;
  var a = future.pop();
  chain(a.ops.map(function(o){ return o.run; })).then(function(){ past.push(a); toast('Redone: ' + a.label); })
    .catch(function(err){ future.push(a); toast('Redo failed: ' + (err && err.message ? err.message : err)); })
    .finally(function(){ busy = false; paintHistory(); });
}
function paintHistory(){
  var u = document.getElementById('undoBtn'), r = document.getElementById('redoBtn');
  u.hidden = !past.length; r.hidden = !future.length;
  u.title = past.length ? 'Undo: ' + past[past.length-1].label.replace(/<[^>]+>/g, '') : 'Nothing to undo';
  r.title = future.length ? 'Redo: ' + future[future.length-1].label.replace(/<[^>]+>/g, '') : 'Nothing to redo';
}
var toastTimer = null;
function toast(msg, withUndo){
  var t = document.getElementById('toast');
  t.innerHTML = '<span>' + msg + '</span>' + (withUndo ? '<button class="btn btn-sm" id="toastUndo">Undo</button>' : '');
  t.classList.add('show');
  if(withUndo) document.getElementById('toastUndo').addEventListener('click', function(){ t.classList.remove('show'); undo(); });
  clearTimeout(toastTimer);
  toastTimer = setTimeout(function(){ t.classList.remove('show'); }, withUndo ? 6000 : 2600);
}
document.getElementById('undoBtn').addEventListener('click', undo);
document.getElementById('redoBtn').addEventListener('click', redo);
document.addEventListener('keydown', function(e){
  if(!me || !(e.metaKey || e.ctrlKey) || e.key.toLowerCase() !== 'z') return;
  var tag = (e.target && e.target.tagName) || '';
  if(tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
  e.preventDefault();
  if(e.shiftKey) redo(); else undo();
});

/* ================= building the ops for each kind of edit ================= */
// "This live change should no longer apply to these students": shrink its scope, or delete it if
// nobody's left. Returns null if the shrunken scope isn't one this BR may write (e.g. carving
// their branch out of an everyone-wide change) — callers then fall back to an additive doc.
function subtractOps(d, whoIdxs){
  var base = d.show || d.hide;
  var mask = E.maskOf(whoIdxs);
  var remaining = studentsOfScope(base.scope).filter(function(i){ return !mask[i]; });
  if(!remaining.length) return canWriteScope(base.scope) ? [opDelete(d)] : null;
  var scope = compileScope(remaining);
  if(!canWriteScope(scope) || !canWriteScope(base.scope)) return null;
  var after = JSON.parse(JSON.stringify(d));
  if(after.show) after.show.scope = scope;
  if(after.hide) after.hide.scope = scope;
  return [opReplace(d, after)];
}
function showFromItem(it, scope, temporal){
  return { subject: it.subject || it.title, category: it.category || null, title: it.code ? (it.code) : it.title,
    startMin: it.sMin, endMin: it.eMin, venue: it.venue || null, scope: scope, temporal: temporal };
}
function removeOps(row, whoIdxs, temporal, note){
  var it = row.item;
  var scope = compileScope(whoIdxs);
  if(it.source === 'overlay'){
    var d = it.overlay;
    var docIdxs = studentsOfScope(d.show.scope);
    var whoMask = E.maskOf(whoIdxs);
    var coversAll = docIdxs.every(function(i){ return whoMask[i]; });
    if(coversAll && canWriteScope(d.show.scope)){
      // A BR-added item removed for everyone it was added for: drop its add half (keep a "moved
      // from" hide, if it had one, as its own removal so the original doesn't spring back).
      if(d.hide) return [opReplace(d, Object.assign({}, d, { show: null }))];
      return [opDelete(d)];
    }
  }
  return [opCreate({ hide: { subject: it.subject, startMin: temporal.type === 'week' ? null : it.sMin, scope: scope, temporal: temporal }, show: null, note: note || null })];
}
function editOps(row, whoIdxs, fields, temporal, note){
  var it = row.item;
  var scope = compileScope(whoIdxs);
  var show = { subject: fields.subject, category: it.category || null, title: fields.title, startMin: fields.startMin, endMin: fields.endMin, venue: fields.venue || null, scope: scope, temporal: temporal };
  if(it.source === 'overlay'){
    var d = it.overlay;
    var docIdxs = studentsOfScope(d.show.scope);
    var whoMask = E.maskOf(whoIdxs);
    if(docIdxs.every(function(i){ return whoMask[i]; }) && canWriteScope(d.show.scope)){
      var after = JSON.parse(JSON.stringify(d));
      after.show = show;
      if(after.hide){ after.hide.scope = scope; after.hide.temporal = temporal; }
      after.note = note || d.note || null;
      return [opReplace(d, after)];
    }
    // Only part of who it applies to: those students get the edited copy, others keep the original.
    var sub = subtractOps(d, whoIdxs);
    if(sub) return sub.concat([opCreate({ hide: d.hide ? Object.assign({}, d.hide, { scope: scope, temporal: temporal }) : null, show: show, note: note || null })]);
    return [opCreate({ hide: { subject: it.subject, startMin: it.sMin, scope: scope, temporal: temporal }, show: show, note: note || null })];
  }
  return [opCreate({ hide: { subject: it.subject, startMin: it.sMin, scope: scope, temporal: temporal }, show: show, note: note || null })];
}
function addOps(whoIdxs, fields, temporal, note){
  return [opCreate({ hide: null, show: { subject: fields.subject, category: 'Update', title: fields.title, startMin: fields.startMin, endMin: fields.endMin, venue: fields.venue || null, scope: compileScope(whoIdxs), temporal: temporal }, note: note || null })];
}
// Bring back something a live change removed, for these students.
function restoreOps(row, whoIdxs){
  var d = row.item.hiddenBy;
  var docIdxs = studentsOfScope(d.hide.scope);
  var whoMask = E.maskOf(whoIdxs);
  if(docIdxs.every(function(i){ return whoMask[i]; }) && canWriteScope(d.hide.scope)){
    // The removal only ever applied to these students: undo it at the source.
    if(d.show) return [opReplace(d, Object.assign({}, JSON.parse(JSON.stringify(d)), { hide: null }))];
    return [opDelete(d)];
  }
  var sub = d.show ? null : subtractOps(d, whoIdxs);
  if(sub) return sub;
  // Can't narrow someone else's wider change — re-add the item for just these students instead.
  var it = row.item;
  return [opCreate({ hide: null, show: { subject: it.subject, category: it.category || null, title: it.title, startMin: it.sMin, endMin: it.eMin, venue: it.venue || null, scope: compileScope(whoIdxs), temporal: d.hide.temporal }, note: null })];
}

/* ================= the day ================= */
var state = { iso: null, sel: { idxs: [], label: '' }, ed: null, changes: false, old: false };
var picker = null, viewRows = {}, gaps = [], flash = null;
var $ = function(id){ return document.getElementById(id); };
var ROOM = BLOCKS.icon(['.########.', '.########.', '.########.', '.########.', '.######.#.', '.########.', '.########.', '.########.', '.########.', '##########']),
    TIME = BLOCKS.icon(['..######..', '.##....##.', '##..#...##', '#...#....#', '#...#....#', '#...###..#', '#........#', '##......##', '.##....##.', '..######..']),
    STOP = BLOCKS.icon(['##......##', '###....###', '.###..###.', '..######..', '...####...', '...####...', '..######..', '.###..###.', '###....###', '##......##']);
function shortDay(iso){ return iso === E.todayISO() ? 'Today' : iso === E.addDaysISO(E.todayISO(), 1) ? 'Tomorrow' : E.dateLabel(iso); }
function hasChange(iso){ var on = E.dayContext(iso).baseClasses, m = E.maskOf(state.sel.idxs); return overlay.some(function(d){ var b = d.show || d.hide; return b && b.temporal && (on || b.temporal.type === 'date') && E.overlayAppliesOnDate(b.temporal, iso) && studentsOfScope(b.scope).some(function(i){ return m[i]; }); }); }
// The day a rep most likely means: today while something is still to come, otherwise the next day with classes.
function nextDay(idxs){
  var t = E.todayISO(), now = E.nowMinutes();
  for(var i = 0; i < 21; i++){ var iso = E.addDaysISO(t, i); if(idxs.some(function(x){ return E.studentDay(E.ROSTER[x], iso).items.some(function(it){ return it.sMin != null && (i || it.eMin == null || it.eMin > now); }); })) return iso; }
  return t;
}
function refresh(){
  // Someone typing keeps their box: the news from others waits until they are done.
  var f = document.activeElement; if(state.ed && f && f.closest && f.closest('.editor') && /INPUT/.test(f.tagName)) return;
  renderView();
}
function renderView(){
  var box = $('studentView'), idxs = state.sel.idxs, iso = state.iso; $('screen-tt').classList.toggle('nobody', !idxs.length);
  if(!idxs.length){ box.innerHTML = ''; $('changes').innerHTML = ''; return; }
  $('dayDate').innerHTML = esc(E.dateLabel(iso)) + ' <span class="mp-caret">&#9662;</span>'; $('todayBtn').hidden = iso === E.todayISO();
  $('weekStrip').innerHTML = BLOCKS.week(idxs, iso, hasChange);
  var same = E.isHomogeneousDay(idxs, iso), d = E.cohortDay(idxs, iso, { withHidden: true }), ctx = E.dayContext(iso), n = 0, now = iso === E.todayISO() ? E.nowMinutes() : null, ed = state.ed;
  viewRows = {}; gaps = [];
  var reg = function(r){ var k = 'r' + (n++); viewRows[k] = r; return k; }, mine = function(r){ return ed && ed.row && ed.rowUid === r.item.uid && ed.whoKey === r.who.join(','); };
  var notes = d.notes.concat(ctx.examLabel ? [ctx.examLabel] : []);
  var html = notes.map(BLOCKS.note).join('') + (ed && ed.mode === 'add' && ed.gap == null ? editorHtml() : '');
  if(!d.timeline.length && !d.untimed.length) html += '<div class="bk-none"><b>Nothing on this day</b>' + (ed && ed.mode === 'add' ? '' : '<button class="btn btn-primary" data-act="add">Add something</button>') + '</div>' + hiddenOnly();
  else html += BLOCKS.day(d, {
    block: function(r){
      var it = r.item, ov = it.source === 'overlay', open = mine(r), hot = flash && flash.until > Date.now() && it.sMin === flash.s && it.subject === flash.subject;
      return BLOCKS.block(r, { many: !same, now: now, tag: it.subject ? 'button' : 'div', attr: it.subject ? 'data-act="pick" data-row="' + reg(r) + '" aria-expanded="' + !!open + '"' : '', cls: (hot ? 'bk-pop' : '') + (ed && ed.row && !open ? ' dim' : ''),
        extra: (ov ? '<span class="bk-tag">Changed by ' + esc(nameOf(it.contributedBy)) + '</span>' + (it.overlay.note ? '<span class="bk-note">\u201c' + esc(it.overlay.note) + '\u201d</span>' : '') : it.source === 'override' ? '<span class="bk-tag">Only this day</span>' : '') });
    },
    after: function(s){ return s.rows.some(mine) ? editorHtml() : ''; },
    gap: function(w){ var i = gaps.push(w) - 1; return ed && ed.mode === 'add' && ed.gap === i ? editorHtml() : '<div class="bk-gap"><span>Free ' + BLOCKS.span(w[0], w[1]) + '</span><button class="bk-do" data-act="add" data-gap="' + i + '">+ Add here</button></div>'; },
    gone: gone
  });
  if(d.untimed.some(mine)) html += editorHtml();
  function hiddenOnly(){ return d.hidden.map(function(r){ var h = gone(r); return h ? '<div class="bk-slot" style="margin-top:9px">' + (r.item.sMin == null ? '<time></time>' : BLOCKS.clock(r.item.sMin)) + '<div class="bk-lane">' + h + '</div></div>' : ''; }).join(''); }
  function gone(r){
    var it = r.item, by = it.hiddenBy; if(by.show && by.show.startMin === it.sMin) return '';   // the changed class stands in its place and says so
    return '<div class="bk gone" style="--c:' + it.color + '">' + (same ? '' : BLOCKS.who(r.label)) + '<b class="bk-what">' + esc(BLOCKS.named(it)) + '</b><small>' + (by.show ? 'Moved' : 'Cancelled') + ' by ' + esc(nameOf(by.createdBy)) + '</small>' + (by.note ? '<span class="bk-note">\u201c' + esc(by.note) + '\u201d</span>' : '') + '<button class="bk-do" style="margin-top:7px" data-act="restore" data-row="' + reg(r) + '">Bring it back</button></div>';
  }
  box.innerHTML = html;
  if(!ed) BLOCKS.land(box, iso + '|' + idxs.join());
  renderChanges(); say();
}
function nameOf(entry){
  if(!entry) return 'a rep';
  var s = DATA.roster[entry];
  return s ? E.titleCase(s.name).split(' ')[0] : entry;
}

/* ================= changing a class =================
   ed.mode: 'menu' (what about it?), 'room', 'time', 'edit' (everything at once), 'remove', or 'add'.
   ed.day: the day it ends up on, which can be another one than the day it is on now. */
function openEditor(mode, row, gap){
  var it = row ? row.item : null, w = gap == null ? null : gaps[gap], start = w ? Math.min(Math.max(w[0], w[0] < 540 && w[1] >= 590 ? 540 : w[0]), w[1] - 30) : 600;
  state.ed = {
    mode: mode, rowUid: it ? it.uid : null, whoKey: row ? row.who.join(',') : null, row: row, rowWho: row ? row.who : state.sel.idxs, scopeChoice: 'row',
    when: it && it.overlay ? temporalChoiceOf(it.overlay.show && it.overlay.show.temporal) : 'date', gap: gap == null ? null : gap, day: state.iso, fresh: true,
    title: it ? (it.code || it.title) : '', start: it && it.sMin != null ? it.sMin : start, end: it && it.eMin != null ? it.eMin : it && it.sMin != null ? it.sMin + 50 : w ? Math.min(start + 50, w[1]) : start + 50, venue: it ? (it.venue || '') : '', note: ''
  };
  state.ed.was = { start: state.ed.start, end: state.ed.end, venue: state.ed.venue, title: state.ed.title };
  show(true);
}
function setMode(m){ var ed = state.ed, w = ed.was; ed.mode = m; ed.fresh = true; ed.allRooms = false; ed.own = false; ed.start = w.start; ed.end = w.end; ed.venue = w.venue; ed.title = w.title; ed.day = state.iso; show(true); }
function close(){ state.ed = null; renderView(); }
// Draws the day again with the editor grown open, and brings it into sight.
function show(grow){
  renderView(); var el = document.querySelector('.editor'); if(!el) return; if(state.ed) state.ed.fresh = false;
  if(grow && el.animate && !BLOCKS.calm()) el.animate([{ height: 0, opacity: 0, paddingTop: 0, paddingBottom: 0 }, { height: el.offsetHeight + 'px', opacity: 1 }], { duration: 280, easing: 'cubic-bezier(.3,1.2,.5,1)' });
  setTimeout(function(){ if(el.isConnected) el.scrollIntoView({ block: 'nearest', behavior: BLOCKS.calm() ? 'auto' : 'smooth' }); }, grow ? 290 : 0);
}
// "For": the students on that block (or everyone picked, when adding), or the whole batch —
// the one wider scope every BR may write (common-to-everyone changes are collectively managed).
function scopeOptions(){
  var ed = state.ed, who = ed.rowWho, label = E.sameSet(who, state.sel.idxs) ? state.sel.label : E.describe(who).join(' + '), opts = [{ id: 'row', label: label, n: who.length }];
  if(who.length !== E.N) opts.push({ id: 'all', label: 'The whole batch', n: E.N });
  return opts;
}
function whoForChoice(){ return state.ed.scopeChoice === 'all' ? allIdxs() : state.ed.rowWho; }
function freeRooms(iso, s, e){ return E.ALL_VENUES.filter(function(v){ var st = E.venueStatus(v.key, iso, s); return st.free && (st.until == null || st.until >= e); }); }
function near(l, venue){ var b = String(venue || '').split(/[-\s]/)[0].toLowerCase(), f = function(v){ return v.name.toLowerCase().indexOf(b) === 0 ? 0 : 1; }; return b ? l.slice().sort(function(x, y){ return f(x) - f(y); }) : l; }   // the same building first
// Times in the coming week when all of them are free, each with a room that is free too.
function freeTimes(){
  var ed = state.ed, who = whoForChoice(), dur = Math.max(15, ed.was.end - ed.was.start), days = [], today = E.todayISO(), now = E.nowMinutes(), from = state.iso < today ? today : state.iso, key = [who.join(), dur, from, E.overlayVersion()].join('|');
  if(freeTimes.key === key) return freeTimes.l;
  for(var i = 0; i < 7; i++) days.push(E.addDaysISO(from, i));
  var r = E.findSlots(who.map(function(i){ return E.ROSTER[i]; }), days, dur, 540, 1080, 30).filter(function(x){ return x.iso !== today || x.ws > now; });
  r.forEach(function(x){ x.meal = E.mealWindows(x.iso).some(function(w){ return Math.max(w.s, x.ws) < Math.min(w.e, x.we); }) ? 1 : 0; });
  r.sort(function(a, b){ return b.pct - a.pct || a.meal - b.meal || (a.iso < b.iso ? -1 : a.iso > b.iso ? 1 : a.ws - b.ws); });
  var l = E.diversifySlots(r, 8, 2).sort(function(a, b){ return a.iso < b.iso ? -1 : a.iso > b.iso ? 1 : a.ws - b.ws; });
  l.forEach(function(x){ var rooms = near(freeRooms(x.iso, x.ws, x.we), ed.was.venue), k = E.venueKey(ed.was.venue || ''); x.room = !ed.was.venue ? '' : rooms.some(function(v){ return v.key === k; }) ? ed.was.venue : rooms.length ? rooms[0].name : ''; });
  freeTimes.key = key; return freeTimes.l = l;
}
function roomsHtml(){
  var ed = state.ed; if(ed.start == null || ed.end <= ed.start) return '';
  var l = near(freeRooms(ed.day, ed.start, ed.end), ed.was.venue), k = E.venueKey(ed.venue || '');
  if(!l.length) return '<p class="ed-hint">No room is known to be free for all of that time.</p>';
  return '<div class="chips">' + (ed.allRooms ? l : l.slice(0, 9)).map(function(v){ return '<button class="chip' + (v.key === k ? ' on' : '') + '" data-room="' + esc(v.name) + '">' + esc(v.name) + '</button>'; }).join('') + (l.length > 9 && !ed.allRooms ? '<button class="chip ghost" data-act="allrooms">All ' + l.length + ' free rooms</button>' : '') + '</div>';
}
function field(name, body, cls){ return '<div class="ed-field' + (cls ? ' ' + cls : '') + '"><label>' + name + '</label>' + body + '</div>'; }
function editorHtml(){
  var ed = state.ed, it = ed.row && ed.row.item, wd = E.weekdayNameOf(state.iso), h = '', m = ed.mode, own = it && it.source === 'overlay' && canEditDoc(it.overlay);
  var head = function(t){ return '<div class="ed-head"><b>' + t + '</b>' + (it && m !== 'menu' ? '<button class="btn btn-sm" data-act="menu">Back</button>' : '') + '<button class="btn btn-sm" data-act="cancel">Close</button></div>'; };
  if(m === 'menu') return '<div class="editor">' + head('What about this class?') +
    '<div class="ed-ask"><button class="ed-big" style="--c:#1f62b8" data-act="room">' + ROOM + '<span><b>Change room</b><small>See which are free then</small></span></button><button class="ed-big" style="--c:#8a4fd0" data-act="time">' + TIME + '<span><b>Change time</b><small>See when everyone is free</small></span></button><button class="ed-big" style="--c:#cf2b1b" data-act="remove">' + STOP + '<span><b>Cancel it</b><small>Once, or every ' + wd + '</small></span></button></div>' +
    '<div class="ed-foot"><button class="btn btn-sm" data-act="edit">Change its name or everything</button>' + (own ? '<button class="btn btn-sm" data-act="undochange">Take back the change made to it</button>' : '') + '</div></div>';
  h = '<div class="editor">' + head(m === 'room' ? 'Which room?' : m === 'time' ? 'When instead?' : m === 'remove' ? 'Cancel ' + esc(BLOCKS.named(it)) : m === 'add' ? 'Add to ' + esc(shortDay(state.iso)) : 'Change ' + esc(BLOCKS.named(it)));
  var where = field(m === 'room' ? 'Free then' : 'Room', '<div data-free-rooms>' + roomsHtml() + '</div><input class="input" list="venueList" data-f="venue" value="' + esc(ed.venue) + '" placeholder="Or type a room" aria-label="Room">');
  var clock = '<div class="ed-row">' + field('Day', '<input class="input" type="date" data-f="day" value="' + ed.day + '">') + field('Starts', '<input class="input" type="time" data-f="start" value="' + minToInput(ed.start) + '">') + field('Ends', '<input class="input" type="time" data-f="end" value="' + minToInput(ed.end) + '">') + '</div>';
  if(m === 'add' || m === 'edit') h += field('What', '<input class="input" list="subjectList" data-f="title" value="' + esc(ed.title) + '" placeholder="MA102, extra class, quiz">') + clock + where;
  if(m === 'room') h += where;
  if(m === 'time'){
    var l = freeTimes();
    h += field(l.length && l.every(function(x){ return x.free === x.total; }) ? 'When all of them are free' : 'When most of them are free', '<div class="ed-times">' + l.map(function(x, i){ var on = x.iso === ed.day && x.ws === ed.start && !ed.own && ed.picked; return '<button class="ed-time' + (on ? ' on' : '') + '" data-time="' + i + '"><small>' + esc(shortDay(x.iso)) + '</small><b>' + BLOCKS.span(x.ws, x.we) + '</b><small>' + (x.free < x.total ? x.free + ' of ' + x.total + ' free' : x.room ? esc(x.room) + ' is free' : 'All free') + '</small></button>'; }).join('') + '</div>') +
      (ed.own ? clock : '<button class="btn btn-sm" data-act="owntime">Another time</button>') + (ed.picked || ed.own ? where : '');
  }
  var opts = scopeOptions(), moved = ed.day !== state.iso, whens = [['date', 'Only ' + (moved ? 'this once' : E.dateLabel(state.iso))], ['weekly', 'Every ' + wd + ' from now']];
  if(m === 'remove' ? it.source !== 'overlay' : m === 'add' || ed.when === 'week') whens.push(['week', m === 'remove' ? 'Every ' + (it.code || BLOCKS.named(it)) + ' this week' : 'Every day this week']);
  h += field('How often', '<div class="chips">' + whens.map(function(w){ return '<button class="chip' + (ed.when === w[0] ? ' on' : '') + '" data-when="' + w[0] + '">' + esc(w[1]) + '</button>'; }).join('') + '</div>');
  if(opts.length > 1) h += field('Who for', '<div class="chips">' + opts.map(function(o){ return '<button class="chip' + (ed.scopeChoice === o.id ? ' on' : '') + '" data-scope="' + o.id + '">' + esc(o.label) + ' <span class="n">' + o.n + '</span></button>'; }).join('') + '</div>');
  h += field('A note for them, if you like', '<input class="input" data-f="note" maxlength="200" value="' + esc(ed.note) + '" placeholder="The professor is away">');
  return h + '<div class="ed-say" id="edSay"></div><button class="btn ed-save ' + (m === 'remove' ? 'btn-danger' : 'btn-primary') + '" data-act="save">' + (m === 'remove' ? 'Cancel it' : m === 'add' ? 'Add it' : 'Change it') + '</button></div>';
}
// What is about to happen, in one sentence, with whatever would clash. '' while something is still missing.
function plan(){
  var ed = state.ed, m = ed.mode, it = ed.row && ed.row.item, who = whoForChoice(), scope = compileScope(who), name = it ? BLOCKS.named(it) : ed.title.trim(), o = { warn: [], text: '', no: '' }, t = temporalFor(ed.when, state.iso), all = esc(people(scope));
  if(!canWriteScope(scope)) o.no = 'You can change things for ' + E.bshort(me.branch) + ', or for the whole batch.';
  if(m === 'remove'){ o.text = '<b>' + esc(name) + '</b> ' + (ed.when === 'week' ? 'is cancelled all week, from ' + esc(E.dateLabel(t.start)) + ' to ' + esc(E.dateLabel(t.end)) : (it.sMin != null ? 'at ' + E.toHHMM(it.sMin) + ' ' : '') + 'is cancelled ' + esc(onDays(t))) + ', for ' + all + '.'; return o; }
  if(!name && !ed.title.trim()) o.no = o.no || 'Say what it is first.'; if(ed.end <= ed.start) o.no = o.no || 'It has to end after it starts.';
  var room = ed.venue.trim(), w = ed.was, time = ed.start !== w.start || ed.end !== w.end || ed.day !== state.iso, moved = ed.day !== state.iso;
  if(m === 'room' && E.venueKey(room) === E.venueKey(w.venue)) o.no = o.no || 'Pick a room.'; if(m === 'time' && !time) o.no = o.no || 'Pick a time.';
  if(m === 'edit' && !time && room === w.venue && ed.title === w.title && ed.when === 'date') o.no = o.no || 'Nothing is different yet.';
  if(o.no) return o;
  var to = moved ? 'to ' + esc(E.dateLabel(ed.day)) + ', ' + BLOCKS.span(ed.start, ed.end) : BLOCKS.span(ed.start, ed.end);
  o.text = m === 'add' ? '<b>' + esc(name) + '</b> is added, ' + BLOCKS.span(ed.start, ed.end) + (room ? ' in ' + esc(room) : '') + ', ' + esc(onDays(temporalFor(ed.when, ed.day))) + ', for ' + all + '.'
    : '<b>' + esc(name) + '</b> ' + (m === 'edit' && ed.title.trim() && ed.title.trim() !== w.title ? 'becomes <b>' + esc(ed.title.trim()) + '</b>, ' : '') + (moved ? 'moves from ' + esc(E.dateLabel(state.iso)) + ' ' + to : time ? 'moves from ' + E.toHHMM(w.start) + ' to ' + to : 'at ' + E.toHHMM(ed.start)) + (room !== w.venue && room ? (time ? ', in ' : ' is in ') + esc(room) + (w.venue && !time ? ' instead of ' + esc(w.venue) : '') : room && time ? ', in ' + esc(room) : '') + (ed.when === 'date' && moved ? '' : ', ' + esc(onDays(t))) + ', for ' + all + '.';
  if(ed.start != null){
    var busy = {}, n = 0; who.forEach(function(i){ var hit = E.studentDay(E.ROSTER[i], ed.day).items.filter(function(x){ return x.sMin != null && x.sMin < ed.end && (x.eMin == null ? x.sMin + 50 : x.eMin) > ed.start && !(it && x.sMin === it.sMin && x.subject === it.subject && !moved); })[0]; if(hit){ n++; var c = BLOCKS.named(hit); busy[c] = (busy[c] || 0) + 1; } });
    if(n) o.warn.push((n === who.length ? (n === 1 ? 'They have ' : 'All of them have ') : n + ' of them ' + (n === 1 ? 'has ' : 'have ')) + Object.keys(busy).sort(function(a, b){ return busy[b] - busy[a]; }).slice(0, 2).join(' or ') + ' then.');
    if(room){ var b = (E.venueOccupancy(ed.day)[E.venueKey(room)] || []).filter(function(x){ return x.s < ed.end && x.e > ed.start && !(it && !moved && x.s === it.sMin && (x.code === it.subject || x.code === it.code)); })[0]; if(b) o.warn.push(room + ' is taken then by ' + b.code + ' (' + b.who + ').'); }
  }
  return o;
}
function say(){ var el = $('edSay'); if(!el) return; var p = plan(); el.innerHTML = p.no ? '<p class="wait">' + esc(p.no) + '</p>' : '<p>' + p.text + '</p>' + p.warn.map(function(w){ return '<p class="warn">' + esc(w) + '</p>'; }).join(''); var b = document.querySelector('.ed-save'); if(b) b.disabled = !!p.no; }
$('studentView').addEventListener('input', function(e){
  var f = e.target.getAttribute && e.target.getAttribute('data-f'), ed = state.ed; if(!f || !ed) return; var v = e.target.value, box = document.querySelector('.editor');
  if(f === 'start' || f === 'end'){
    v = inputToMin(v); if(v == null) return;
    if(f === 'start'){ var dur = ed.end - ed.start; ed.start = v; if(dur > 0){ ed.end = Math.min(1439, v + dur); box.querySelector('[data-f="end"]').value = minToInput(ed.end); } } else ed.end = v;
  } else if(f === 'day'){ if(!v) return; ed.day = v; }
  else ed[f] = v;
  if(f !== 'note' && f !== 'title'){ var fr = box.querySelector('[data-free-rooms]'); if(fr) fr.innerHTML = roomsHtml(); }
  say();
});
function subjectFromTitle(text){
  var t = text.trim();
  var m = t.match(/^([A-Z]{2,4}\d{3}(?:-[A-Z]+)?)\b/i);
  if(m) return m[1].toUpperCase();
  return t;
}
function save(btn){
  var ed = state.ed, p = plan(); if(p.no || busy) return;
  var who = whoForChoice(), temporal = temporalFor(ed.when, state.iso), it = ed.row && ed.row.item, note = ed.note.trim(), ops, title = ed.title.trim(), subject = subjectFromTitle(title), nice = E.courseName(subject);
  var fields = { subject: subject, title: nice ? subject : title, startMin: ed.start, endMin: ed.end, venue: ed.venue.trim() };
  if(ed.mode === 'remove') ops = removeOps(ed.row, who, temporal, note);
  else if(ed.mode === 'add') ops = addOps(who, fields, temporalFor(ed.when, ed.day), note);
  else if(ed.day === state.iso) ops = editOps(ed.row, who, fields, temporal, note);
  else {   // to another day: it goes from this one and is added there, as one step that one Undo takes back
    ops = removeOps(ed.row, who, temporal, note || 'Moved to ' + E.dateLabel(ed.day) + ', ' + E.toHHMM(ed.start)).concat([opCreate({ hide: null, show: { subject: subject, category: it.category || null, title: fields.title, startMin: ed.start, endMin: ed.end, venue: fields.venue || null, scope: compileScope(who), temporal: temporalFor(ed.when, ed.day) }, note: note || 'Moved from ' + E.dateLabel(state.iso) + ', ' + E.toHHMM(ed.was.start) })]);
  }
  var label = p.text.replace(/<[^>]+>/g, ''); btn.disabled = true; btn.textContent = 'Saving\u2026';
  perform(label, ops).then(function(ok){
    if(!ok){ if(state.ed === ed) renderView(); return; }
    if(state.ed === ed) state.ed = null; if(ed.mode !== 'remove'){ flash = { s: ed.start, subject: subject, until: Date.now() + 1600 }; state.iso = ed.day; } renderView();
  });
}

$('studentView').addEventListener('click', function(e){
  var b = e.target.closest('button'); if(!b) return; var act = b.getAttribute('data-act'), ed = state.ed, row = viewRows[b.getAttribute('data-row')];
  if(act === 'pick'){ if(b.getAttribute('aria-expanded') === 'true') close(); else openEditor('menu', row); }
  else if(act === 'add') openEditor('add', null, b.hasAttribute('data-gap') ? +b.getAttribute('data-gap') : null);
  else if(act === 'restore'){
    var sc = compileScope(row.who); if(!canWriteScope(sc)) return toast('That is for students outside your branch.');
    b.disabled = true; perform(esc(BLOCKS.named(row.item)) + ' is back for ' + esc(people(sc)), restoreOps(row, row.who)).then(renderView);
  }
  else if(act === 'undochange'){ var d = ed.row.item.overlay; state.ed = null; perform('Taken back: ' + summarizeDoc(d).replace(/<[^>]+>/g, ''), [opDelete(d)]).then(renderView); }
  else if(act === 'cancel') close();
  else if(act === 'save') save(b);
  else if(act === 'allrooms'){ ed.allRooms = true; show(); }
  else if(act === 'owntime'){ ed.own = true; show(); }
  else if(/^(menu|room|time|edit|remove)$/.test(act)) setMode(act);
  else if(b.hasAttribute('data-scope')){ ed.scopeChoice = b.getAttribute('data-scope'); show(); }
  else if(b.hasAttribute('data-when')){ ed.when = b.getAttribute('data-when'); show(); }
  else if(b.hasAttribute('data-room')){ ed.venue = b.getAttribute('data-room'); show(); }
  else if(b.hasAttribute('data-time')){ var x = freeTimes()[+b.getAttribute('data-time')]; ed.day = x.iso; ed.start = x.ws; ed.end = x.we; if(x.room) ed.venue = x.room; ed.picked = true; ed.own = false; show(); }
});
function goTo(iso){ if(!iso || iso === state.iso && !state.ed) return; state.iso = iso; state.ed = null; renderView(); }
$('screen-tt').querySelector('.daynav').addEventListener('click', function(e){ var b = e.target.closest('[data-day]'), v = b && b.getAttribute('data-day'); if(b) goTo(v === 'today' ? E.todayISO() : E.addDaysISO(state.iso, +v)); });
$('weekStrip').addEventListener('click', function(e){ var b = e.target.closest('[data-pick]'); if(b) goTo(b.getAttribute('data-pick')); });
// Tap the date for a month picker (build/monthpick.js).
MonthPick.attach({ anchor: $('dayDate'), getIso: function(){ return state.iso; }, onPick: goTo });

/* ================= what is live ================= */
function canEditDoc(d){ var base = d.show || d.hide; return !!base && canWriteScope(base.scope); }
function isOver(d){ var t = (d.show || d.hide).temporal, now = E.todayISO(); return !!t && (t.type === 'date' ? t.date < now : t.type === 'week' ? t.end < now : !!t.until && t.until < now); }
function renderChanges(){
  var box = $('changes'), at = function(d){ return d.updatedAt && d.updatedAt.seconds || 0; }, all = overlay.filter(canEditDoc).sort(function(a, b){ return at(b) - at(a); }), now = all.filter(function(d){ return !isOver(d); }), old = all.filter(isOver);
  var line = function(d){
    var when = d.updatedAt && d.updatedAt.toDate ? d.updatedAt.toDate().toLocaleString('en-GB', { day: 'numeric', month: 'short', hour: 'numeric', minute: '2-digit', hour12: true }).replace(/ [ap]m$/, function(x){ return x.toUpperCase(); }) : '';
    return '<li style="--c:' + (d.show ? '#1f62b8' : '#cf2b1b') + '"><p>' + summarizeDoc(d) + '</p><small>For ' + esc(people((d.show || d.hide).scope)) + '. ' + esc(d.createdBy === me.entry ? 'You' : nameOf(d.createdBy)) + (when ? ', ' + esc(when) : '') + '</small>' + (d.note ? '<small>\u201c' + esc(d.note) + '\u201d</small>' : '') + '<div class="acts"><button class="btn btn-sm" data-show="' + d.id + '">See that day</button><button class="btn btn-sm btn-danger" data-del="' + d.id + '">Take back</button></div></li>'; };
  box.innerHTML = '<h2>' + (now.length ? 'Live now' : 'No changes are live') + (now.length ? ' <span>' + now.length + '</span>' : '') + '</h2>' + (now.length ? '<ul>' + (state.changes ? now : now.slice(0, 5)).map(line).join('') + '</ul>' : '') + (now.length > 5 && !state.changes ? '<button class="btn btn-sm" data-act="all">Show all ' + now.length + '</button>' : '') +
    (old.length ? '<button class="btn btn-sm" data-act="old">' + (state.old ? 'Hide the ones that are over' : old.length + (old.length === 1 ? ' that is over' : ' that are over')) + '</button>' + (state.old ? '<ul class="old">' + old.slice(0, 40).map(line).join('') + '</ul>' : '') : '');
}
$('changes').addEventListener('click', function(e){
  var b = e.target.closest('button'); if(!b) return; var act = b.getAttribute('data-act');
  if(act === 'all' || act === 'old'){ if(act === 'all') state.changes = true; else state.old = !state.old; BLOCKS.morph(this, renderChanges); return; }
  var id = b.getAttribute('data-show') || b.getAttribute('data-del'), d = overlay.find(function(x){ return x.id === id; }); if(!d) return;
  if(b.hasAttribute('data-del')){ b.disabled = true; perform('Taken back: ' + summarizeDoc(d).replace(/<[^>]+>/g, ''), [opDelete(d)]).then(renderView); return; }
  var base = d.show || d.hide, idxs = studentsOfScope(base.scope), t = base.temporal, iso;
  if(me.branch && !me.isCreator) idxs = idxs.filter(function(i){ return E.ROSTER[i].branch === me.branch; });
  if(t.type === 'date') iso = t.date; else if(t.type === 'week') iso = t.start;
  else { iso = t.from && t.from > E.todayISO() ? t.from : E.todayISO(); for(var k = 0; k < 7 && E.weekdayNameOf(iso) !== t.weekday; k++) iso = E.addDaysISO(iso, 1); }
  state.iso = iso; if(d.show) flash = { s: d.show.startMin, subject: d.show.subject, until: Date.now() + 1600 };
  if(E.sameSet(idxs, state.sel.idxs)) goSee(); else { var tmp = 'tmp:' + d.id; E.UNIT_BY_ID[tmp] = { id: tmp, idxs: idxs, mask: E.maskOf(idxs), size: idxs.length, label: scopeLabel(base.scope) }; picker.set([{ op: 'add', id: tmp }]); goSee(); }
});
function goSee(){ state.ed = null; renderView(); $('screen-tt').scrollIntoView({ block: 'start', behavior: BLOCKS.calm() ? 'auto' : 'smooth' }); }
function showScreen(id){ document.querySelectorAll('.screen').forEach(function(s){ s.classList.toggle('active', s.id === id); }); }
// The Timetable's "Change this class": straight to that class. window.__brGo = { iso, s, subject }.
function jump(){
  var g = window.__brGo; if(!g || !me || !picker) return; window.__brGo = null;
  state.iso = g.iso; state.ed = null; var home = myUnit(); if(home) picker.set([{ op: 'add', id: home }]); renderView();
  var k = Object.keys(viewRows).filter(function(k){ var r = viewRows[k], i = E.ROSTER.findIndex(function(s){ return s.entry === me.entry; }); return !r.item.hiddenBy && r.item.sMin === g.s && r.item.subject === g.subject && r.who.indexOf(i) >= 0; })[0];
  if(k) openEditor('menu', viewRows[k]);
}
document.addEventListener('thirty:brgo', jump);

/* ================= datalists ================= */
(function(){
  document.getElementById('venueList').innerHTML = E.ALL_VENUES.map(function(v){ return '<option value="' + esc(v.name) + '">'; }).join('');
  var subs = {};
  Object.keys(DATA.courseNames || {}).forEach(function(c){ subs[c] = c + ' — ' + DATA.courseNames[c]; });
  Object.keys(DATA.timetable).forEach(function(wd){ DATA.timetable[wd].forEach(function(e){ if(!subs[e.subject]) subs[e.subject] = e.subject + (E.courseName(e.subject) ? ' — ' + E.courseName(e.subject) : ''); }); });
  document.getElementById('subjectList').innerHTML = Object.keys(subs).sort().map(function(c){ return '<option value="' + esc(subs[c]) + '">'; }).join('');
})();

/* ================= auth ================= */
var provider = new GoogleAuthProvider();
provider.setCustomParameters({ hd: 'iitrpr.ac.in' });
document.getElementById('googleBtn').addEventListener('click', function(){
  document.getElementById('signinErr').textContent = '';
  signInWithPopup(auth, provider).catch(function(err){
    document.getElementById('signinErr').textContent = 'Sign-in failed: ' + (err && err.message ? err.message : err);
  });
});
document.getElementById('deniedSignOutBtn').addEventListener('click', function(){ signOut(auth); });
document.getElementById('signOutBtn').addEventListener('click', function(){ signOut(auth); });

// Local preview only (python http.server on localhost): ?preview=ENTRY opens the UI as that BR
// without Google sign-in, to try the view and editor. Firestore still rejects every write from an
// unauthenticated page (see firestore.rules), so nothing can reach live data this way.
var PREVIEW_ENTRY = (function(){
  if(!/^(localhost|127\.0\.0\.1)$/.test(location.hostname)) return null;
  var p = new URLSearchParams(location.search).get('preview');
  return p ? p.toUpperCase() : null;
})();
function myUnit(){ var r = me && DATA.roster[me.entry]; if(!r) return null; var bg = 'bg:' + r.branch + '·' + r.academicGroup; return me.isCreator || !E.UNIT_BY_ID[bg] ? 'grp:' + r.academicGroup : bg; }
onAuthStateChanged(auth, function(user){
  if(!user && PREVIEW_ENTRY) user = { email: PREVIEW_ENTRY + '@iitrpr.ac.in' };
  var signedIn = !!user;
  ['historyBtns', 'signOutBtn', 'announceBtn'].forEach(function(id){ document.getElementById(id).style.display = 'none'; });
  if(!signedIn){ me = null; showScreen('screen-signin'); return; }
  var entry = (user.email || '').split('@')[0].toUpperCase();
  var isCreator = entry === CREATOR_ENTRY;
  if(!isCreator && !BR_BRANCH[entry]){
    document.getElementById('deniedText').textContent = entry + ' isn’t on the Branch Rep list yet. If that’s wrong, ask the creator to add you.';
    showScreen('screen-denied');
    document.getElementById('signOutBtn').style.display = '';
    return;
  }
  var roster = DATA.roster[entry];
  me = { entry: entry, name: roster ? E.titleCase(roster.name) : entry, isCreator: isCreator, branch: isCreator ? null : BR_BRANCH[entry] };
  document.getElementById('historyBtns').style.display = ''; document.getElementById('announceBtn').style.display = '';
  document.getElementById('signOutBtn').style.display = '';
  if(!picker){
    var universe = isCreator ? null : E.UNIT_BY_ID['br:' + me.branch].idxs, home = myUnit();
    state.iso = E.todayISO();
    picker = PICKER.mount($('picker'), {
      query: true,   // sets too; inside a BR's branch (universe), ¬ means "everyone in my branch except"
      universe: universe, ask: 'Whose timetable?',
      initial: home ? [{ op: 'add', id: home }] : [],
      onChange: function(sel){ state.sel = sel; state.ed = null; renderView(); }
    });
    state.sel = picker.get(); state.iso = nextDay(state.sel.idxs);
  }
  paintHistory(); showScreen('screen-tt'); renderView(); jump();
});
// ready: the boot splash (build/splash.html) stays up until Firebase has restored — or ruled out — the Google session, so the
// sign-in screen never stands in for a loader. Firebase calls auth listeners in registration order, so by the time this one
// runs the listener above has already put up the sign-in / denied / BR screen. If Firebase never loads, the splash's own
// 10 s timer lets go.
var bootReleased = false;
onAuthStateChanged(auth, function(){
  if(bootReleased) return;
  bootReleased = true;
  if(typeof window !== 'undefined' && window.__bootDone) window.__bootDone();
});
