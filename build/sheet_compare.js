// What changed between two readings of the timetable sheet, which of it is clear enough to go live by itself, and the live changes that
// make it so. Called by build/sheet_watch.py:  node build/sheet_compare.js <folder> auto|approve
// Every change is tried on the site's own engine first, for every student and every day left of the semester: it is published only if the
// class moves exactly as the sheet says, for exactly the students who have it, and nothing else moves.
const fs = require('fs'), path = require('path'), vm = require('vm'), crypto = require('crypto');
const MOST = 3;   // more changes than this in one check is a rework of the sheet, not a small change
const EPOCH = 'Timetable sheet', OWNER = '2026AIB1099';
const canon = (v) => { if(!v) return ''; const x = String(v).toUpperCase().replace(/[\s\-()]/g, '').replace(/^SCR/, 'SRC'); return /^AUDI/.test(x) ? 'AUDITORIUM' : /^SENATE/.test(x) ? 'SENATEHALL' : x; };
const T = (m) => (m / 60 % 12 | 0 || 12) + ':' + String(m % 60).padStart(2, '0') + (m >= 720 ? ' PM' : ' AM');
const base = (s) => (/^[A-Z]{2,3}\d{3}/.exec(s) || [s])[0], kind = (s) => /LAB/.test(s) ? 'lab' : /TUT/.test(s) ? 'tut' : '';
const whoKey = (c) => JSON.stringify(c.who) + (c.unknown || []).join();
const sameCell = (a, b) => a.day === b.day && a.s === b.s && a.e === b.e && a.subject === b.subject && canon(a.venue) === canon(b.venue) && whoKey(a) === whoKey(b);
const say = (c) => c.subject + (Object.keys(c.who).length ? ' (' + [].concat(c.who.division || [], c.who.group || [], c.who.branch || [], c.who.roll ? ['some roll numbers'] : []).join(', ') + ')' : '') + ', ' + c.day + ' ' + T(c.s) + (c.venue ? ', ' + c.venue : '');

// The two readings as removed, added and moved classes. A class is moved when it alone, of its course and students, left one place and came to another.
function diff(old, now){
  const left = old.slice(), came = [];
  now.forEach((c) => { const i = left.findIndex((o) => sameCell(o, c)); if(i < 0) came.push(c); else left.splice(i, 1); });
  const moves = [], id = (c) => c.subject + '|' + whoKey(c);
  const pair = (same) => { left.slice().forEach((o) => { const a = left.filter((x) => id(x) === id(o) && same(x, o)), b = came.filter((x) => id(x) === id(o) && same(x, o)); if(a.length === 1 && b.length === 1){ moves.push({ from: o, to: b[0] }); left.splice(left.indexOf(o), 1); came.splice(came.indexOf(b[0]), 1); } }); };
  pair((x, o) => x.day === o.day && x.s === o.s); pair((x, o) => x.day === o.day); pair(() => true);
  return { moves, left, came };
}

function engine(data){ const box = { console, window: {}, document: undefined, localStorage: undefined }; vm.createContext(box); vm.runInContext(data + '\n' + fs.readFileSync(path.join(__dirname, 'engine.js'), 'utf8') + '\n;this.E = ENGINE;', box); return box.E; }

// Turns the days a class is held on into as few live changes as possible: every week from..until, and single days where a day follows another's timetable.
function when(dates, E){
  const wd = {}, out = []; dates.forEach((d) => { (wd[E.weekdayNameOf(d)] = wd[E.weekdayNameOf(d)] || []).push(d); });
  Object.keys(wd).forEach((w) => { let a = null, z = null; const end = () => { if(a) out.push(a === z ? { type: 'date', date: a } : { type: 'recurring', weekday: w, from: a, until: z }); }; wd[w].forEach((d) => { if(z && E.addDaysISO(z, 7) === d) z = d; else { end(); a = z = d; } }); end(); });
  return out;
}

// One moved class -> { docs, drop } or { why }. `live` are the changes in force, `today`/`mins` the time now.
function plan(E, m, live, today, mins, sheet, force){
  const D = E.DATA, last = D.calendar.classesEnd, first = today > D.calendar.classesStart ? today : D.calendar.classesStart, days = (w, after) => { const l = []; for(let d = first; d <= last; d = E.addDaysISO(d, 1)){ const c = E.dayContext(d); if(c.baseClasses && !c.inMidsem && c.classWd === w && !(d === today && mins >= after)) l.push(d); } return l; };
  const a = m.from, b = m.to, room = a.day === b.day && a.s === b.s;
  if(!room && a.e - a.s !== b.e - b.s) return { why: 'its length changed too' };
  if((b.unknown || []).length) return { why: 'I don\'t understand "' + b.unknown.join(', ') + '"' };
  if(b.s < 480 || b.s > 1140) return { why: 'the new time looks wrong' };
  // A class today that has begun, or has left its old time, stays as it was; from its next day on it has moved.
  const cut = room ? a.s : Math.min(a.s, b.s), from = days(a.day, cut), to = days(b.day, a.day === b.day ? cut : b.s); if(!from.length || !to.length) return { why: 'no classes are left on that day this semester' };
  E.setOverlay(live);
  const is = (it) => it.subject && base(it.subject) === base(a.subject) && (kind(it.subject) === kind(a.subject) || kind(it.subject) === 'tut' && !kind(a.subject)) && it.sMin === a.s && (!a.venue || canon(it.venue) === canon(a.venue));   // the sheet doesn't say which classes are tutorials, and leaves out the rooms of labs
  const at = E.ROSTER.filter((s) => E.studentDay(s, from[0]).items.some(is)); if(!at.length) return { why: 'our timetable doesn\'t have that class there' };
  const tag = Object.keys(a.who).length ? E.ROSTER.filter((s) => E.ttMatches(a.who, s)) : null;
  if(tag && (tag.length !== at.length || tag.some((s) => at.indexOf(s) < 0))) return { why: 'our timetable has it for other students than the sheet' };
  const it0 = E.studentDay(at[0], from[0]).items.find(is), subject = it0.subject; if(at.some((s) => E.studentDay(s, from[0]).items.filter(is).length !== 1 || E.studentDay(s, from[0]).items.find(is).subject !== subject)) return { why: 'our timetable has it more than once' };
  const mine = (o) => o && o.sheet, over = live.filter((o) => !mine(o) && [o.hide, o.show].some((x) => x && x.subject && base(x.subject) === base(subject) && kind(x.subject) === kind(subject) && at.some((s) => E.overlayScopeMatches(x.scope, s)) && from.concat(to).some((d) => E.overlayAppliesOnDate(x.temporal, d))));
  if(over.length && !force) return { why: 'a rep has already changed this class in BR Tools' };
  if(!b.venue) return { why: 'the sheet gives no room for it now' };
  if(!E.VENUES_KNOWN[canon(b.venue)]) return { why: '"' + b.venue + '" isn\'t a room I know' };
  if(!force){
    const busy = sheet.filter((c) => c !== b && c.day === b.day && c.s < b.e && b.s < c.e && canon(c.venue) === canon(b.venue) && !sameCell(c, b)); if(busy.length) return { why: 'the sheet has ' + busy[0].subject + ' in ' + b.venue + ' then' };
    if(!room){ const n = at.filter((s) => to.some((d) => E.studentDay(s, d).items.some((x) => x.sMin != null && !(is(x) && a.day === b.day) && x.sMin < b.s + it0.eMin - it0.sMin && b.s < x.eMin))).length; if(n) return { why: n + (n === 1 ? ' student has' : ' students have') + ' another class then' }; }
  }
  // Moved before by the sheet: that change ends the day before, and the new one starts again from our own timetable.
  const gid = it0.overlay && it0.overlay.sheet, was = gid ? it0.overlay.sheetWas : { subject, s: a.s, day: a.day, venue: it0.venue }, drop = [], end = E.addDaysISO(from[0] < to[0] ? from[0] : to[0], -1);
  if(gid) live.filter((o) => o.sheet === gid).forEach((o) => { const cutAt = (x) => { if(!x) return x; const t = x.temporal; if(t.type === 'date') return t.date <= end ? x : null; return t.from > end ? null : Object.assign({}, x, { temporal: Object.assign({}, t, { until: t.until < end ? t.until : end }) }); }, h = cutAt(o.hide), s = cutAt(o.show); drop.push({ id: o.id, now: h || s ? Object.assign({}, o, { hide: h || null, show: s || null }) : null }); });
  const all = at.map((s) => s.entry), br = at.every((s) => s.branch === at[0].branch) ? at[0].branch : null, scope = br && E.ROSTER.filter((s) => s.branch === br).length === at.length ? { type: 'branch', branch: br } : { type: 'entries', entries: all, label: (a.who.division || a.who.group || [base(subject)]).join(', '), branch: br };
  const back = gid && was.day === b.day && was.s === b.s && canon(was.venue) === canon(b.venue), g = crypto.createHash('sha1').update([subject, a.day, a.s, b.day, b.s, canon(b.venue), today, mins].join('|')).digest('hex').slice(0, 10), docs = [];
  const add = (hide, show) => docs.push({ hide, show, note: 'From the institute\'s timetable sheet', createdBy: OWNER, createdByName: EPOCH, sheet: g, sheetWas: was });
  if(!back){
    const H = (t) => ({ subject: was.subject, startMin: was.s, scope, temporal: t }), S = (t) => ({ subject: was.subject, category: it0.category || null, title: E.courseName(was.subject) ? was.subject : it0.title, startMin: b.s, endMin: b.s + it0.eMin - it0.sMin, venue: E.VENUES_KNOWN[canon(b.venue)], scope, temporal: t });
    const hd = gid && was.day !== a.day ? days(was.day, was.s) : from;
    if(was.day === b.day && JSON.stringify(hd) === JSON.stringify(to)) when(to, E).forEach((t) => add(H(t), S(t))); else { when(hd, E).forEach((t) => add(H(t), null)); when(to, E).forEach((t) => add(null, S(t))); }
  }
  docs.forEach((d, i) => { d.id = 'sheet-' + g + '-' + i; });
  const next = live.map((o) => { const x = drop.find((y) => y.id === o.id); return x ? x.now : o; }).filter(Boolean).concat(docs), bad = verify(E, live, next, { today, at, is, subject: was.subject, from, to, b, len: it0.eMin - it0.sMin });
  return bad ? { why: 'a trial run went wrong: ' + bad } : { docs, drop, next, n: at.length };
}

// Every student, every day left: what the change should do, against what it does.
function verify(E, live, next, c){
  const D = E.DATA, set = new Set(c.at.map((s) => s.entry)), k = (i) => [i.subject, i.sMin, i.eMin, canon(i.venue)].join('|'), dates = []; for(let d = c.today < D.calendar.classesStart ? D.calendar.classesStart : c.today; d <= D.calendar.classesEnd; d = E.addDaysISO(d, 1)) dates.push(d);
  const read = (l) => { E.setOverlay(l); return E.ROSTER.map((s) => dates.map((d) => E.studentDay(s, d).items.filter((i) => i.sMin != null))); }, A = read(live), B = read(next), F = new Set(c.from), G = new Set(c.to), want = [c.subject, c.b.s, c.b.s + c.len, canon(c.b.venue)].join('|');
  for(let i = 0; i < E.ROSTER.length; i++) for(let j = 0; j < dates.length; j++){ const s = E.ROSTER[i], d = dates[j]; let x = A[i][j]; if(set.has(s.entry) && F.has(d)) x = x.filter((q) => !c.is(q)); const e = x.map(k); if(set.has(s.entry) && G.has(d)) e.push(want); if(e.sort().join('\n') !== B[i][j].map(k).sort().join('\n')) return s.entry + ' on ' + d; }
  return '';
}

function rooms(E, cells){ const known = {}; Object.values(JSON.parse(fs.readFileSync(path.join(__dirname, 'venue_legend.json'), 'utf8'))).forEach((v) => { known[canon(v.code)] = v.code; }); cells.concat(...Object.values(E.DATA.timetable)).forEach((c) => { if(c.venue && c.venue !== 'LAB' && !known[canon(c.venue)]) known[canon(c.venue)] = c.venue; }); known.SENATEHALL = 'SENATE HALL'; known.AUDITORIUM = 'Auditorium'; return known; }

// Decides about all of it. Clear moves go one after the other, each on top of the last.
function decide(E, old, now, live, today, mins, force){
  const { moves, left, came } = diff(old.cells, now.cells), ours = (c) => !!(E.DATA.courseNames || {})[base(c.subject)] || Object.values(E.DATA.timetable).some((l) => l.some((x) => base(x.subject) === base(c.subject))), held = [], done = [], docs = [], drop = []; E.VENUES_KNOWN = rooms(E, old.cells);
  let cells = old.cells.slice(); const swap = (o, c) => { const i = cells.findIndex((x) => sameCell(x, o)); if(c) cells.splice(i, 1, c); else cells.splice(i, 1); };
  // Classes of other batches aren't on our site: take them as they are.
  moves.filter((m) => !ours(m.from)).forEach((m) => swap(m.from, m.to)); left.filter((c) => !ours(c)).forEach((c) => swap(c)); came.filter((c) => !ours(c)).forEach((c) => cells.push(c));
  const mv = moves.filter((m) => ours(m.from)), gone = left.filter(ours), add = came.filter(ours), total = mv.length + gone.length + add.length, text = (m) => say(m.from) + ' \u2192 ' + (m.from.day === m.to.day && m.from.s === m.to.s ? m.to.venue || 'no room' : m.to.day + ' ' + T(m.to.s) + (m.to.venue ? ', ' + m.to.venue : ''));
  const shape = JSON.stringify([old.times, old.days]) !== JSON.stringify([now.times, now.days]) ? 'the sheet\'s days or hours have changed, so I can\'t be sure what the cells mean' : '';
  mv.forEach((m) => {
    const why = shape || (total > MOST && !force ? total + ' things changed at once, which looks like a rework of the sheet' : ''), p = why ? { why } : plan(E, m, live, today, mins, now.cells, force);
    if(p.why) return held.push({ what: text(m), why: p.why }); live = p.next; docs.push(...p.docs); p.drop.forEach((x) => { const i = docs.findIndex((d) => d.id === x.id); if(i >= 0) x.now ? docs.splice(i, 1, x.now) : docs.splice(i, 1); else drop.push(x); }); swap(m.from, m.to); done.push(text(m) + ', for ' + p.n + ' students');
  });
  gone.forEach((c) => held.push({ what: say(c), why: 'it is no longer in the sheet' })); add.forEach((c) => held.push({ what: say(c), why: 'it is new in the sheet' }));
  return { done, held, docs, drop, base: cells };
}

/* ---------- the live database: read and written with the Firebase tool's own sign-in, as deploys are ---------- */
const DB = 'projects/thirtyatrpr/databases/(default)/documents', HOST = process.env.FIRESTORE_EMULATOR_HOST ? 'http://' + process.env.FIRESTORE_EMULATOR_HOST : 'https://firestore.googleapis.com';
const enc = (v) => v === null || v === undefined ? { nullValue: null } : v instanceof Date ? { timestampValue: v.toISOString() } : v && v.$t ? { timestampValue: v.$t } : typeof v === 'string' ? { stringValue: v } : typeof v === 'boolean' ? { booleanValue: v } : typeof v === 'number' ? (Number.isInteger(v) ? { integerValue: String(v) } : { doubleValue: v }) : Array.isArray(v) ? { arrayValue: { values: v.map(enc) } } : { mapValue: { fields: Object.fromEntries(Object.entries(v).map(([k, x]) => [k, enc(x)])) } };
const dec = (v) => 'nullValue' in v ? null : 'timestampValue' in v ? { $t: v.timestampValue } : 'integerValue' in v ? +v.integerValue : 'arrayValue' in v ? (v.arrayValue.values || []).map(dec) : 'mapValue' in v ? Object.fromEntries(Object.entries(v.mapValue.fields || {}).map(([k, x]) => [k, dec(x)])) : Object.values(v)[0];
async function token(){
  if(process.env.FIRESTORE_EMULATOR_HOST) return 'owner';
  const L = path.join(path.dirname(fs.realpathSync(require('child_process').execSync('which firebase').toString().trim())), '..'), au = require(path.join(L, 'auth')), u = au.getGlobalDefaultAccount(); if(!u) throw Error('the Firebase tool is signed out: run firebase login');
  await require(path.join(L, 'requireAuth')).requireAuth({ project: 'thirtyatrpr', user: u.user, tokens: u.tokens }); return await require(path.join(L, 'apiv2')).getAccessToken();
}
async function call(tok, url, body){ const r = await fetch(HOST + '/v1/' + url, { method: body ? 'POST' : 'GET', headers: { Authorization: 'Bearer ' + tok, 'Content-Type': 'application/json' }, body: body && JSON.stringify(body), signal: AbortSignal.timeout(30000) }); if(r.status === 404 && !body) return null; if(!r.ok) throw Error('the database answered ' + r.status + (r.status === 429 ? ' (today\'s free use is up; it tries again later)' : '')); return r.json(); }
async function readLive(tok){ const j = await call(tok, DB + '/scheduleNow/now'); return { at: j && j.updateTime, list: j ? Object.entries((dec({ mapValue: { fields: j.fields } }).docs) || {}).map(([id, d]) => Object.assign({ id }, d)) : [] }; }
// Each change is written with its copy in one go, and only if nobody has changed anything since it was read.
async function write(tok, r, at){
  const now = new Date(), puts = r.docs.map((d) => { const x = Object.assign({}, d, { createdAt: now, updatedAt: now }); delete x.id; return { id: d.id, x }; }).concat(r.drop.map((d) => { const x = d.now && Object.assign({}, d.now); if(x) delete x.id; return { id: d.id, x }; })), f = {}; puts.forEach((p) => { if(p.x) f[p.id] = enc(p.x); }); if(!puts.length) return;
  const writes = puts.map((p) => p.x ? { update: { name: DB + '/scheduleOverlay/' + p.id, fields: enc(p.x).mapValue.fields } } : { delete: DB + '/scheduleOverlay/' + p.id });
  writes.push({ update: { name: DB + '/scheduleNow/now', fields: { docs: { mapValue: { fields: f } }, last: { stringValue: puts[puts.length - 1].id } } }, updateMask: { fieldPaths: puts.map((p) => 'docs.`' + p.id + '`').concat('last') }, currentDocument: at ? { updateTime: at } : { exists: false } });
  await call(tok, DB + ':commit', { writes }); const after = (await readLive(tok)).list; if(puts.some((p) => !!p.x !== after.some((o) => o.id === p.id))) throw Error('the changes were sent but aren\'t all there: look in BR Tools');
}

async function main(dir, mode){
  const get = (f) => JSON.parse(fs.readFileSync(path.join(dir, f), 'utf8')), E = engine(fs.readFileSync(process.env.SHEET_DATA || path.join(__dirname, '../public/home/data.js'), 'utf8'));
  if(!Object.values(E.DATA.timetable).some((l) => l.length)) throw Error('our site has no timetable yet');
  const tok = await token(), live = await readLive(tok), r = decide(E, get('old.json'), get('new.json'), live.list, E.todayISO(), E.nowMinutes(), mode === 'approve');
  await write(tok, r, live.at); console.log(JSON.stringify({ done: r.done, held: r.held, base: r.base }));
}
module.exports = { diff, decide, engine, canon };
if(require.main === module) main(process.argv[2], process.argv[3] || 'auto').catch((e) => { console.error(e.message); process.exit(1); });
