/* The sender: what makes announcements and branch reps' changes reach phones at once. Runs for free in Google Apps Script under the creator's account
   (script.google.com, project "THIRTY push"), because the site itself has no server and Firebase's own needs a paid plan.
   It is told nothing and trusts nobody: whoever calls it only makes it read the database again. What may be there is decided by firestore.rules.
     /news/now         every announcement not yet sent, to its group or to everyone
     /scheduleNow/now  every change made, edited or undone since last time: the phones it can concern are told to look, and each works out what it means
   Called by ENGINE.nudge() right after a save, and by itself every five minutes in case that call never came. Set up once with setup(). */
var P = 'thirtyatrpr', DB = 'https://firestore.googleapis.com/v1/projects/' + P + '/databases/(default)/documents/';

function setup(){
  ScriptApp.getProjectTriggers().forEach(function(t){ ScriptApp.deleteTrigger(t); });
  ScriptApp.newTrigger('work').timeBased().everyMinutes(5).create();
  Logger.log(JSON.stringify(work()));
}
function doPost(){ return answer(); }
function doGet(){ return answer(); }
function answer(){ var r; try { r = work(); } catch(e){ console.error(e); r = { error: true }; } return ContentService.createTextOutput(JSON.stringify(r)).setMimeType(ContentService.MimeType.JSON); }

function work(){
  var lock = LockService.getScriptLock(); if(!lock.tryLock(20000)) return { busy: true };
  try { return look(PropertiesService.getScriptProperties()); } finally { lock.releaseLock(); }
}
function look(kept){
  var auth = { Authorization: 'Bearer ' + ScriptApp.getOAuthToken(), 'x-goog-user-project': P };
  var got = UrlFetchApp.fetchAll(['news/now', 'scheduleNow/now'].map(function(d){ return { url: DB + d, headers: auth, muteHttpExceptions: true }; }));
  var had = kept.getProperties(), out = plan(docsOf(got[0], true), docsOf(got[1], neverHad(had)), had, Date.now()), done = { news: 0, looks: 0 };
  out.news.forEach(function(n){ if(send(auth, n.topic, n.data, '172800s')){ kept.setProperty(n.mark, String(Date.now())); done.news++; } });
  var fine = out.looks.every(function(t){ var ok = send(auth, t, { 'do': 'look' }, '86400s'); if(ok) done.looks++; return ok; });
  if(fine){ if(Object.keys(out.set).length) kept.setProperties(out.set); out.gone.forEach(function(k){ kept.deleteProperty(k); }); }   // otherwise the same again next time
  return done;
}
// No change made yet this semester: the document isn't there, and that is fine. Once there was one, it going missing is a fault, not "everything undone".
function neverHad(kept){ return !Object.keys(kept).some(function(k){ return k.slice(0, 2) === 'c_'; }); }
// The document's list, as plain values. Anything but a clear answer stops here: "I couldn't read it" must never look like "it is empty".
function docsOf(r, mayBeMissing){
  if(r.getResponseCode() === 404 && mayBeMissing) return {}; if(r.getResponseCode() !== 200) throw Error('Reading failed: ' + r.getResponseCode());
  var f = JSON.parse(r.getContentText()).fields; return f && f.docs ? plain(f.docs) || {} : {};
}
function plain(v){
  if('mapValue' in v){ var o = {}, f = v.mapValue.fields || {}; Object.keys(f).forEach(function(k){ o[k] = plain(f[k]); }); return o; }
  if('arrayValue' in v) return (v.arrayValue.values || []).map(plain); if('nullValue' in v) return null; if('integerValue' in v) return +v.integerValue; return v[Object.keys(v)[0]];
}
// Who may be concerned by a change: everyone, a branch, or one branch's part of a group.
function channel(s){
  if(!s || s.type === 'all' || !s.branch) return 'all'; return s.type === 'group' && s.group ? 'c-' + s.branch + '-' + s.group : 'b-' + s.branch;
}
// What to send, from what is there and what was sent before (kept). Changes nothing itself, so build/test_push.js can check it.
function plan(news, changes, kept, now){
  var out = { news: [], looks: [], set: {}, gone: [] }, want = {};
  Object.keys(news).forEach(function(id){
    var n = news[id], age = now - Date.parse(n.at), mark = 'n_' + id; if(kept[mark] || !(age < 36e5)) return;   // an hour old and still not sent: too late to ring a phone for
    out.news.push({ mark: mark, topic: n.to === 'all' ? 'all' : 'g-' + n.to, at: Date.parse(n.at), data: { 'do': 'news', id: id, h: String(n.h), b: String(n.b || ''), to: String(n.to), by: String(n.n || ''), e: String(n.by), f: String(n.f || '') } });
  });
  out.news.sort(function(a, b){ return a.at - b.at; });
  Object.keys(changes).forEach(function(id){
    var c = changes[id], where = {}; [c.hide, c.show].forEach(function(x){ if(x) where[channel(x.scope)] = 1; }); var v = [c.updatedAt || '', Object.keys(where).sort().join(',')].join('|'), was = kept['c_' + id]; if(was === v) return;
    out.set['c_' + id] = v; Object.keys(where).forEach(function(t){ want[t] = 1; }); if(was) was.split('|')[1].split(',').forEach(function(t){ if(t) want[t] = 1; });
  });
  Object.keys(kept).forEach(function(k){
    if(k.slice(0, 2) === 'c_' && !(k.slice(2) in changes)){ kept[k].split('|')[1].split(',').forEach(function(t){ if(t) want[t] = 1; }); out.gone.push(k); }
    if(k.slice(0, 2) === 'n_' && now - kept[k] > 6048e5) out.gone.push(k);
  });
  if(!kept.begun){ want = {}; out.set.begun = '1'; }   // the first time, what is already there is only noted
  out.looks = want.all ? ['all'] : Object.keys(want).sort(); return out;
}
// Run by hand in the editor: asks Google whether a message like these would go out, without sending it. 200 is yes.
function check(){
  var r = UrlFetchApp.fetch('https://fcm.googleapis.com/v1/projects/' + P + '/messages:send', { method: 'post', contentType: 'application/json', headers: { Authorization: 'Bearer ' + ScriptApp.getOAuthToken(), 'x-goog-user-project': P }, muteHttpExceptions: true,
    payload: JSON.stringify({ validate_only: true, message: { topic: 't-check', data: { 'do': 'look' }, android: { priority: 'HIGH', ttl: '60s' } } }) });
  Logger.log(r.getResponseCode() + ' ' + r.getContentText().slice(0, 300));
}
function send(auth, topic, data, ttl){
  var r = UrlFetchApp.fetch('https://fcm.googleapis.com/v1/projects/' + P + '/messages:send', { method: 'post', contentType: 'application/json', headers: auth, muteHttpExceptions: true,
    payload: JSON.stringify({ message: { topic: topic, data: data, android: { priority: 'HIGH', ttl: ttl } } }) });
  if(r.getResponseCode() !== 200) console.error(topic, r.getResponseCode(), r.getContentText().slice(0, 300)); return r.getResponseCode() === 200;
}
