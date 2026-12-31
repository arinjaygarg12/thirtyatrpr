/* What the new home page needs to run the older pages' features itself: Spectate and BR Tools in a box of their own
   (their real code, see share.py), and the shared Resources list. Firebase loads only when one of these needs it. */
var NATIVE = (function(){
'use strict';
var V = 'https://www.gstatic.com/firebasejs/12.19.0/firebase-', mods = null;
function firebase(){
  return mods || (mods = Promise.all(['app', 'auth', 'firestore'].map(function(n){ return import(V + n + '.js'); })).then(function(m){
    var o = {}; ['app', 'auth', 'firestore'].forEach(function(n, i){ var x = n === 'auth' && APP && APP.google ? inApp(m[0], m[1], m[2]) : m[i]; o[V + n + '.js'] = x; o[n] = x; }); return o;
  }).catch(function(e){ mods = null; throw e; }));
}

/* ---- Google sign-in inside the Android app ----
   Google's own sign-in page refuses to open in an app, so Android asks which account and hands over its proof (Google.kt).
   Every feature here signs in with signInWithPopup and leaves with signOut, so swapping those two covers all of them.
   The entry number connected is kept in this place, so opening the app doesn't have to load Firebase to know it. 'out': logged out before Firebase could be told. */
var APP = window.ThirtyApp, KEEP = 'thirtyatrpr_google', asked = null, own = null;
function kept(v){ try { if(v == null) return localStorage.getItem(KEEP) || ''; if(v) localStorage.setItem(KEEP, v); else localStorage.removeItem(KEEP); } catch(e){} return v || ''; }
// On this computer, ?emu talks to the pretend sign-in and database instead (tests only).
var test = null;
function appOf(P, A, F){
  if(!(location.hostname === 'localhost' && /[?&]emu\b/.test(location.search))) return P.getApps().length ? P.getApp() : P.initializeApp(EMBED.firebase);
  if(!test){ test = P.initializeApp(Object.assign({}, EMBED.firebase, { projectId: 'demo-thirty' }), 'test'); A.connectAuthEmulator(A.getAuth(test), 'http://localhost:9099', { disableWarnings: true }); F.connectFirestoreEmulator(F.getFirestore(test), 'localhost', 8080); }
  return test;
}
function inApp(P, A, F){
  var app = appOf(P, A, F), auth = A.getAuth(app);
  own = { auth: auth, A: A };
  A.onAuthStateChanged(auth, function(u){ if(u && kept() === 'out') return void A.signOut(auth); kept(entryOf(u) || (kept() === 'out' ? 'out' : '')); if(window.PHONE) window.PHONE.again(); });
  return Object.assign({}, A, {
    signInWithPopup: function(){ if(asked) asked.no({ code: 'auth/cancelled-popup-request' }); return new Promise(function(yes, no){ asked = { yes: yes, no: no }; APP.google(); }); },
    signOut: function(){ kept(''); APP.googleOut(); return A.signOut(auth); }
  });
}
// The app's answer: Google's proof of who this is, or nothing if they changed their mind. Settles with the entry number.
function google(token){
  var a = asked; asked = null; if(!token){ if(a) a.no({ code: 'auth/popup-closed-by-user' }); return Promise.resolve(''); }
  return firebase().then(function(){ kept(''); return own.A.signInWithCredential(own.auth, own.A.GoogleAuthProvider.credential(token)); }).then(function(r){
    var e = entryOf(r.user); if(!e) return own.A.signOut(own.auth).then(function(){ throw { code: 'auth/not-institute' }; }); kept(e); if(a) a.yes(r); return phoneOf(e).then(function(n){ mine(e, n); return e; }, function(){ return e; });
  }).catch(function(e){ if(a) a.no(e); throw e; });
}
/* ---- phone numbers ----
   /phones/{entry} = { n: '+919876543210', t }: typed by its owner, not checked by a code. Anyone signed in with an institute account can look up one person;
   nobody can fetch the list (firestore.rules). Nobody has to give one: the app asks once and takes no for an answer. */
var MINE = 'thirtyatrpr_phone', nums = {}, going = {};
// n '': there is none any more, so a number kept here goes too, and the app doesn't ask for a new one.
function mine(e, n){ try { if(n) localStorage.setItem(MINE, e + ' ' + n); else if(n === '' && (localStorage.getItem(MINE) || '').indexOf(e + ' ') === 0){ localStorage.removeItem(MINE); noPhone(true); } var l = (localStorage.getItem(MINE) || '').split(' '); return l[0] === kept() ? l[1] || '' : ''; } catch(x){ return n || ''; } }
var NOTEL = 'thirtyatrpr_nophone';
function noPhone(yes){ try { if(yes) localStorage.setItem(NOTEL, kept()); return localStorage.getItem(NOTEL) === kept(); } catch(x){ return !!yes; } }
function base(){ return firebase().then(function(m){ var app = appOf(m.app, m.auth, m.firestore), auth = m.auth.getAuth(app); return auth.authStateReady().then(function(){ return { F: m.firestore, db: m.firestore.getFirestore(app), A: m.auth, auth: auth, who: known(entryOf(auth.currentUser)) }; }); }); }
function known(e){ if(!APP) try { if(e) localStorage.setItem(KEEP, e); else localStorage.removeItem(KEEP); } catch(x){} return e; }   // in a browser too, so a page needn't load Firebase to learn that nobody is signed in
// '' when they haven't given one; fails with code 'sign-in' for someone not signed in.
function phoneOf(e){ if(nums[e] != null) return Promise.resolve(nums[e]); if(going[e]) return going[e]; going[e] = base().then(function(b){ if(!b.who) throw { code: 'sign-in' }; return b.F.getDoc(b.F.doc(b.db, 'phones', e)); }).then(function(d){ nums[e] = d.exists() ? d.data().n : ''; if(e === kept()) mine(e, nums[e]); return nums[e]; });
  going[e].catch(function(){}).then(function(){ delete going[e]; }); return going[e]; }
// How many people open this each day, for /analytics: one more on the day's total, and a mark that this account is in it, so nobody counts twice.
// Only totals can be read. The marks can't be, and those older than two days are cleared by whoever comes next.
var COUNTED = 'thirtyatrpr_counted';
function count(kinds){
  var here = /^(localhost|127\.0\.0\.1)$/.test(location.hostname), emu = here && /[?&]emu\b/.test(location.search), day = Math.floor((Date.now() + 198e5) / 864e5), had = '';
  if(here && !emu) return; try { had = localStorage.getItem(COUNTED) || ''; } catch(x){} if(had.indexOf(day + ' ') !== 0) had = day + ' '; kinds = kinds.filter(function(k){ return had.indexOf(k) < 0; }); if(!kinds.length) return;
  base().then(function(b){ var u = b.auth.currentUser; if(!b.who || !u) return; return u.getIdToken().then(function(t){
    var at = function(p){ return (emu ? 'http://127.0.0.1:9000/uses' + p + '.json?ns=demo-thirty-default-rtdb&' : 'https://thirtyatrpr-default-rtdb.asia-southeast1.firebasedatabase.app/uses' + p + '.json?') + 'auth=' + t; };
    kinds.forEach(function(k){ var o = {}; o['n/' + k + '/' + day] = { '.sv': { increment: 1 } }; o['who/' + k + '/' + day + '/' + u.uid] = true;
      fetch(at(''), { method: 'PATCH', body: JSON.stringify(o) }).then(function(r){ if(r.ok || r.status === 401){ had += k + ' '; try { localStorage.setItem(COUNTED, had); } catch(x){} } if(r.ok && Math.random() < .1) fetch(at('/who/' + k + '/' + (day - 2)), { method: 'DELETE' }).catch(function(){}); }).catch(function(){}); });
  }); }).catch(function(){});
}
var atHand = null;   // asked for early, so Google's window opens in the same moment as the press
function who(){ return base().then(function(b){ atHand = b; return b.who; }); }
function comeIn(){ return enter().then(function(r){ var e = known(entryOf(r.user)); if(e) return e; return base().then(function(b){ return b.A.signOut(b.auth); }).then(function(){ throw { code: 'auth/not-institute' }; }); }); }
function enter(){ return (atHand ? { then: function(f){ return f(atHand); } } : base()).then(function(b){ var p = new b.A.GoogleAuthProvider(); p.setCustomParameters({ hd: 'iitrpr.ac.in', prompt: 'select_account' }); return b.A.signInWithPopup(b.auth, p); }); }
// Indian mobile numbers only.
function phoneIn(v){ v = String(v).replace(/[\s().-]/g, '').replace(/^00/, '+'); var m = /^(?:\+?91|0)?([6-9]\d{9})$/.exec(v); return m ? '+91' + m[1] : ''; }
function phoneOut(n){ return n.replace(/^(\+91)(\d{5})(\d{5})$/, '$1 $2 $3'); }
function setPhone(v){
  var n = phoneIn(v); if(!n) return Promise.reject({ code: 'number' });
  return Promise.race([base().then(function(b){ if(!b.who) throw { code: 'sign-in' }; return b.F.setDoc(b.F.doc(b.db, 'phones', b.who), { n: n, t: b.F.serverTimestamp() }).then(function(){ nums[b.who] = n; mine(b.who, n); return n; }); }), new Promise(function(y, no){ setTimeout(function(){ no({ code: 'slow' }); }, 15000); })]);
}
/* ---- how people look: /skins/{entry} = { k: their block figure in twelve letters, f: how it sits for its photo in five, p: their Google photo, t }, asked for only by someone signed in ---- */
var PHOTO = /^https:\/\/lh3\.googleusercontent\.com\/[\w\/=.-]{1,400}$/;
function photo(u){ return u && PHOTO.test(u) ? u : ''; }
function skinOf(e){ return base().then(function(b){ if(!b.who) throw { code: 'sign-in' }; return b.F.getDoc(b.F.doc(b.db, 'skins', e)); }).then(function(d){ d = d.exists() ? d.data() : {}; return { k: d.k || '', f: d.f || '', p: photo(d.p) }; }); }
function setSkin(e, l){ return base().then(function(b){ if(b.who !== e) throw { code: 'sign-in' }; return b.F.setDoc(b.F.doc(b.db, 'skins', e), Object.assign({ t: b.F.serverTimestamp() }, l), { merge: true }); }); }
// Where someone lives and eats: /homes/{entry} = { h, m, t }. Only they can read it.
function homeOf(e){ return base().then(function(b){ if(b.who !== e) throw { code: 'sign-in' }; return b.F.getDoc(b.F.doc(b.db, 'homes', e)); }).then(function(d){ d = d.exists() ? d.data() : null; return d && { h: d.h, m: d.m }; }); }
function setHome(e, l){ return base().then(function(b){ if(b.who !== e) throw { code: 'sign-in' }; return b.F.setDoc(b.F.doc(b.db, 'homes', e), { h: l.h, m: l.m, t: b.F.serverTimestamp() }); }); }
// Takes your own number off your profile.
function dropPhone(){
  return Promise.race([base().then(function(b){ if(!b.who) throw { code: 'sign-in' }; return b.F.deleteDoc(b.F.doc(b.db, 'phones', b.who)).then(function(){ nums[b.who] = ''; mine(b.who, ''); noPhone(true); }); }), new Promise(function(y, no){ setTimeout(function(){ no({ code: 'slow' }); }, 15000); })]);
}
// Someone's squads: /squads/{entry} = { s: text, t }. Only they can read it.
function squadsOf(e){ return base().then(function(b){ if(b.who !== e) throw { code: 'sign-in' }; return b.F.getDoc(b.F.doc(b.db, 'squads', e)); }).then(function(d){ return d.exists() ? d.data().s : ''; }); }
function setSquads(e, s){ return base().then(function(b){ if(b.who !== e) throw { code: 'sign-in' }; return b.F.setDoc(b.F.doc(b.db, 'squads', e), { s: s, t: b.F.serverTimestamp() }); }); }
// Someone's attendance marks: /marks/{entry} = { s: text, t }. Only they can read it. join(what is online) gives what it should be; two devices at once take turns.
function syncMarks(e, join){ return base().then(function(b){ if(b.who !== e) throw { code: 'sign-in' }; var at = b.F.doc(b.db, 'marks', e);
  return b.F.runTransaction(b.db, function(t){ return t.get(at).then(function(d){ var raw = d.exists() ? d.data().s : '', s = join(raw); if(s && s !== raw) t.set(at, { s: s, t: b.F.serverTimestamp() }); }); }); }); }
// Squads everyone in them has: /sharedSquads/{id} = { name, members, by, t }.
function inSquads(f){ return base().then(function(b){ if(!b.who) throw { code: 'sign-in' }; return f(b.F, b.db, function(id){ return b.F.doc(b.db, 'sharedSquads', id); }); }); }
function squadsWith(e){ return inSquads(function(F, db){ return F.getDocs(F.query(F.collection(db, 'sharedSquads'), F.where('members', 'array-contains', e), F.limit(60))); }).then(function(s){ return s.docs.map(function(d){ return Object.assign({ id: d.id }, d.data()); }); }); }
function putSquad(id, g){ return inSquads(function(F, db, at){ return F.setDoc(at(id), Object.assign({ t: F.serverTimestamp() }, g)); }); }
function dropSquad(id){ return inSquads(function(F, db, at){ return F.deleteDoc(at(id)); }); }
function leaveSquad(id, e){ return inSquads(function(F, db, at){ return F.updateDoc(at(id), { members: F.arrayRemove(e), t: F.serverTimestamp() }); }); }
// The newest version of the app, in the slices the database keeps it in (firestore.rules decides who may have it). part(sha, i, of, base64) for each, in order.
function appFile(part){ return base().then(async function(b){ if(!b.who) throw { code: 'sign-in' }; var at = function(id){ return b.F.getDoc(b.F.doc(b.db, 'appFiles', id)); }, d = await at('now'); if(!d.exists()) return; d = d.data(); for(var i = 0; i < d.parts.length; i++){ var x = await at(d.parts[i]); if(!x.exists()) return; part(d.sha, i, d.parts.length, x.data().b.toBase64()); } }); }
function myPhoto(){ return base().then(function(b){ var u = b.auth.currentUser; return photo(u && u.photoURL); }); }
// Logging out has to work without a connection too, so it is written down first.
function leave(){ teamOff(); if(!APP && kept()){ kept(''); return Promise.race([base().then(function(b){ return b.A.signOut(b.auth); }), new Promise(function(r){ setTimeout(r, 2500); })]).catch(function(){}).then(function(){ kept(''); }); } if(!APP || !APP.google || !kept()) return Promise.resolve(); kept('out'); APP.googleOut(); return Promise.race([firebase().then(function(){ return own.A.signOut(own.auth); }).then(function(){ kept(''); }), new Promise(function(r){ setTimeout(r, 2500); })]).catch(function(){}); }

/* ---- what only the team may see ----
   /team/draft = { v, data: JSON }: firestore.rules lets in the people on the app's team list. It is kept on this device and looked for again once a day, and goes when they may no longer see it. */
var TEAMS = 'thirtyatrpr_team', teamHas = (function(){ try { return JSON.parse(localStorage.getItem(TEAMS) || 'null'); } catch(e){ return null; } })();
function teamOff(){ teamHas = null; try { localStorage.removeItem(TEAMS); } catch(e){} }
// Settles with true when something new was kept, so the page has to be opened again.
// Someone signed in gets it by themselves: asked once a day, and not again once they chose to stop showing it.
var ASKED = 'thirtyatrpr_team_asked';
function stamp(v){ try { if(v != null) localStorage.setItem(ASKED, v); return localStorage.getItem(ASKED) || ''; } catch(e){ return 'off'; } }
function team(ask){
  var self = !ask && !teamHas && !!kept() && kept() !== 'out' && stamp() !== 'off' && !(Date.now() - +stamp() < 864e5);
  if(!ask && !self && !(teamHas && Date.now() - teamHas.at > 18e5)) return Promise.resolve(false); if(ask || self) stamp(Date.now());
  return base().then(function(b){ return b.who || !ask ? b : enter().then(base); }).then(function(b){
    if(!b.who){ if(ask) throw { code: 'not-institute' }; var had = !!teamHas; teamOff(); return had; }
    return b.F.getDoc(b.F.doc(b.db, 'team', 'draft')).then(function(d){
      if(!d.exists()){ if(ask) throw { code: 'nothing' }; var had = !!teamHas; teamOff(); return had; }
      var x = d.data(), was = teamHas && teamHas.v; teamHas = { v: x.v, at: Date.now(), data: JSON.parse(x.data) }; localStorage.setItem(TEAMS, JSON.stringify(teamHas)); return was !== x.v;
    }, function(e){ if(e.code === 'permission-denied'){ var had = !!teamHas; teamOff(); if(!ask) return had; } throw e; });
  });
}

/* ---- announcements: /news/now, one document with all of them (firestore.rules) ----
   Kept on this device too, so the last ones show at once and without a connection. */
var NEWS = 'thirtyatrpr_news', newsHas = (function(){ try { return JSON.parse(localStorage.getItem(NEWS) || 'null') || []; } catch(e){ return []; } })();
function news(){
  return base().then(function(b){ if(!b.who) throw { code: 'sign-in' }; return b.F.getDoc(b.F.doc(b.db, 'news', 'now')); }).then(function(d){
    var all = d.exists() ? d.data().docs : {}; newsHas = Object.keys(all).map(function(id){ var n = all[id]; return { id: id, h: n.h, b: n.b, to: n.to, by: n.by, f: n.f, at: n.at && n.at.toMillis ? n.at.toMillis() : Date.now() }; }).sort(function(a, b){ return b.at - a.at; });
    try { localStorage.setItem(NEWS, JSON.stringify(newsHas.slice(0, 40))); } catch(e){} return newsHas;
  });
}
function newsPut(id, n){ return base().then(function(b){
  var F = b.F, ref = F.doc(b.db, 'news', 'now'), docs = {}; docs[id] = n ? Object.assign({ at: F.serverTimestamp(), by: b.who }, n) : F.deleteField();
  return F.setDoc(ref, { docs: docs, last: id }, { mergeFields: [new F.FieldPath('docs', id), 'last'] }); }).then(function(){ return Promise.all([n ? ENGINE.nudge() : null, news()]); }).then(function(r){ return r[0]; }); }
// w: the announcer's figure as a picture, for other people's notifications.
function announce(n, w){ var id = ''; while(id.length < 16) id += Math.random().toString(36).slice(2); id = id.slice(0, 16);
  return base().then(function(b){ if(!b.who) throw { code: 'sign-in' }; return w && b.F.setDoc(b.F.doc(b.db, 'faces', b.who), { w: w, t: b.F.serverTimestamp() }); }).then(function(){ return newsPut(id, n); }); }

/* ---- a whole page in a box ---- */
var boxes = {};
// kind: 'spectate' | 'br'. at: the tab to open on. moved(hash): the page changed its own tab.
function box(kind, at, moved){
  if(boxes[kind]) return boxes[kind];
  var host = document.createElement('div'), root = host.attachShadow({ mode: 'open' }), ready = [], b = boxes[kind] = { host: host, root: root };
  host.className = 'embed';
  root.innerHTML = '<style>' + EMBED.css[kind] + '</style>' + EMBED.html[kind];
  var doc = {
    getElementById: function(id){ return root.getElementById(id); }, querySelector: function(q){ return root.querySelector(q); }, querySelectorAll: function(q){ return root.querySelectorAll(q); },
    createElement: function(t){ return document.createElement(t); }, dispatchEvent: function(e){ return document.dispatchEvent(e); }, get activeElement(){ return root.activeElement; },
    addEventListener: function(n, f, o){ if(n === 'DOMContentLoaded') ready.push(f); else (/^thirty:/.test(n) ? document : root).addEventListener(n, f, o); }
  };
  var win = {
    get __liveOverlay(){ return window.__liveOverlay; }, get __brGo(){ return window.__brGo; }, set __brGo(v){ window.__brGo = v; },
    // "phone" means a narrow box here, not a narrow screen
    matchMedia: function(q){ var m = /^\(max-width:\s*(\d+)px\)$/.exec(q); return m ? { matches: host.clientWidth <= +m[1] } : matchMedia(q); }
  };
  var eng = Object.assign({}, ENGINE, { applyTheme: function(){}, mountThemeSwitcher: function(){} });
  var hist = { replaceState: function(a, t, h){ moved(h.slice(1)); } };
  var start = function(m){ EMBED.run[kind](doc, win, hist, kind === 'br' ? location : { hash: '#' + at }, eng, m); ready.forEach(function(f){ f(); }); };
  if(kind !== 'br') start();
  else { host.classList.add('loading'); firebase().then(function(m){ host.classList.remove('loading'); start(m); }).catch(function(e){ console.warn(e); delete boxes[kind]; host.classList.remove('loading'); root.innerHTML = '<style>' + EMBED.css[kind] + '</style><p>Couldn\'t reach the sign-in service. Check your connection, then open BR Tools again.</p>'; }); }
  return b;
}

/* ---- Resources: links the branch reps and the team share with everyone ----
   /resources/{id} = { title, url, course, note, createdBy, createdByName, createdAt }: anyone reads, a branch rep or someone
   on /resourceTeam/{entry} = { name, t } adds, and only the creator edits that list. firestore.rules decides, not this page. */
var res = { list: null, team: [], user: undefined, role: null, fail: false }, on = null, api = null, offTeam = null, offOwn = null;
var GOOD_LINK = /^https:\/\/(drive|docs)\.google\.com\/[^\s"<>\\]+$/;
function tell(){ if(on) on(); }
function entryOf(u){ var m = u && /^([^@]+)@iitrpr\.ac\.in$/i.exec(u.email || ''); return m ? m[1].toUpperCase() : null; }
function role(entry){ return entry === '2026AIB1099' ? 'creator' : (ENGINE.DATA.batchReps || []).some(function(r){ return r.reps.indexOf(entry) !== -1; }) ? 'br' : null; }
function open(paint){
  on = paint; if(api) return; api = {};
  firebase().then(function(m){
    var A = m.auth, F = m.firestore, app = m.app.getApps().length ? m.app.getApp() : m.app.initializeApp(EMBED.firebase), db = F.getFirestore(app), auth = A.getAuth(app);
    api = { A: A, F: F, db: db, auth: auth };
    F.onSnapshot(F.query(F.collection(db, 'resources'), F.orderBy('createdAt', 'desc'), F.limit(300)), function(s){
      res.fail = false; res.list = s.docs.map(function(d){ var r = Object.assign({ id: d.id }, d.data()), who = ENGINE.DATA.roster[r.createdBy]; if(who) r.createdByName = ENGINE.titleCase(who.name); return r; }).filter(function(r){ return GOOD_LINK.test(r.url); }); tell();
    }, function(e){ console.warn('resources:', e.code); res.fail = true; tell(); });
    A.onAuthStateChanged(auth, function(u){
      [offTeam, offOwn].forEach(function(f){ if(f) f(); }); offTeam = offOwn = null; res.team = [];
      var e = entryOf(u); res.user = u ? (e || 'other') : null; res.role = e && role(e); tell();
      if(res.role === 'creator') offTeam = F.onSnapshot(F.collection(db, 'resourceTeam'), function(s){ res.team = s.docs.map(function(d){ return { entry: d.id, name: d.data().name }; }); tell(); }, function(){});
      else if(e && !res.role) offOwn = F.onSnapshot(F.doc(db, 'resourceTeam', e), function(d){ res.role = d.exists() ? 'team' : null; tell(); }, function(){});
    });
  }).catch(function(e){ console.warn(e); api = null; res.fail = true; tell(); });
}
function need(){ if(!api || !api.F) throw Error('Not connected yet. Try again in a moment.'); return api; }
// The game's live positions (Realtime Database): loaded only when someone chooses to play together. Settles once the sign-in state is known.
function live(){
  return Promise.all([firebase(), import(V + 'database.js')]).then(function(l){
    var m = l[0], R = l[1], app = m.app.getApps().length ? m.app.getApp() : m.app.initializeApp(EMBED.firebase), auth = m.auth.getAuth(app);
    return auth.authStateReady().then(function(){ return { R: R, db: R.getDatabase(app, 'https://thirtyatrpr-default-rtdb.asia-southeast1.firebasedatabase.app'), auth: auth, who: function(){ return entryOf(auth.currentUser); },
      signIn: function(){ var p = new m.auth.GoogleAuthProvider(); p.setCustomParameters({ hd: 'iitrpr.ac.in', prompt: 'select_account' }); return m.auth.signInWithPopup(auth, p); } }; });
  });
}
return {
  role: role, news: news, newsKept: function(){ return newsHas; }, announce: announce, unannounce: function(id){ return newsPut(id, null); },
  count: count, team: team, teamOff: function(){ teamOff(); stamp('off'); }, live: live, google: google, leave: leave, account: function(){ var k = kept(); return k === 'out' ? '' : k; }, phoneOf: phoneOf, noPhone: noPhone, enter: enter, who: who, comeIn: comeIn, skinOf: skinOf, setSkin: setSkin, myPhoto: myPhoto, appFile: appFile, homeOf: homeOf, setHome: setHome, squadsOf: squadsOf, setSquads: setSquads, syncMarks: syncMarks, squadsWith: squadsWith, putSquad: putSquad, dropSquad: dropSquad, leaveSquad: leaveSquad, setPhone: setPhone, dropPhone: dropPhone, phoneOut: phoneOut, phone: function(){ return mine(); }, numberOf: function(e){ return nums[e]; }, box: box, res: res, open: open, link: function(u){ u = String(u || '').trim(); return GOOD_LINK.test(u) ? u : ''; },
  signIn: function(){ var a = need(), p = new a.A.GoogleAuthProvider(); p.setCustomParameters({ hd: 'iitrpr.ac.in', prompt: 'select_account' }); return a.A.signInWithPopup(a.auth, p); },
  signOut: function(){ var a = need(); return a.A.signOut(a.auth); },
  add: function(d){ var a = need(), s = ENGINE.DATA.roster[res.user]; return a.F.addDoc(a.F.collection(a.db, 'resources'), { title: d.title.trim(), url: d.url.trim(), course: d.course || '', note: (d.note || '').trim(), createdBy: res.user, createdByName: s ? ENGINE.titleCase(s.name) : res.user, createdAt: a.F.serverTimestamp() }); },
  remove: function(id){ var a = need(); return a.F.deleteDoc(a.F.doc(a.db, 'resources', id)); },
  allow: function(entry){ var a = need(); return a.F.setDoc(a.F.doc(a.db, 'resourceTeam', entry), { name: ENGINE.titleCase(ENGINE.DATA.roster[entry].name), t: a.F.serverTimestamp() }); },
  disallow: function(entry){ var a = need(); return a.F.deleteDoc(a.F.doc(a.db, 'resourceTeam', entry)); }
};
})();
