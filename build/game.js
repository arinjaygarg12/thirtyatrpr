/* ---- the game: the campus at its real size, on foot ---- */
// An easter egg: nothing on the page mentions it, and a tap on the logo opens it. It fills the screen, sideways on a phone. The engine (WORLD.play) does the walking and the camera; this is the controls and what shows on top.
var GAME = (function(){
  var on = false, P = null, turned = false, keys = {}, stick = null, look = null, plan = null, here = '', hereOff = 0, hintOff = 0, full = false, touch = false, W = 0, H = 0, aim = null;
  var AHEAD = /^(KeyW|ArrowUp)$/, tapped = {}, freed = -1e4, shut = false;   // forward twice, quickly, and held: a sprint, as in Minecraft
  var SAVE = 'thirty_walk', todo = null;
  function el(id){ return document.getElementById(id); }
  function fit(){   // a phone held upright (or one that won't turn by itself) gets the picture turned for it
    if(!on) return; var w = innerWidth, h = innerHeight; turned = touch && h > w; W = turned ? h : w; H = turned ? w : h;
    var s = document.documentElement.style; s.setProperty('--gw', W + 'px'); s.setProperty('--gh', H + 'px'); document.body.classList.toggle('turned', turned); map3.size(W, H);
  }
  function at(e){ return turned ? { x: e.clientY, y: innerWidth - e.clientX } : { x: e.clientX, y: e.clientY }; }
  function push(){   // keys and stick together say where to go
    var x = (keys.KeyD || keys.ArrowRight ? 1 : 0) - (keys.KeyA || keys.ArrowLeft ? 1 : 0), y = (keys.KeyW || keys.ArrowUp ? 1 : 0) - (keys.KeyS || keys.ArrowDown ? 1 : 0), n = Math.hypot(x, y) || 1;
    P.mx = x / n; P.my = y / n; P.run = !!(keys.ShiftLeft || keys.ShiftRight || keys.dash); P.jump = !!keys.Space || !!keys.tap;
    if(stick){ P.mx = stick.x; P.my = -stick.y; P.run = Math.hypot(stick.x, stick.y) > .92; }
  }
  function keep(){ if(on) store(SAVE, { first: P.first }); }   // which view you like
  // What the one action button (or E) does here: through a door, on to a cycle, or back off.
  function act(){
    if(P.room) return { t: 'Go outside', f: function(){ map3.exit(); } };
    if(P.ride) return { t: 'Get off', f: function(){ map3.ride(false); } };
    var st = map3.stairs() || [], rooms = map3.rooms() || {}, door = P.y > .8 && st.length && Math.hypot(P.x - st[2], P.z - st[3]) < 2 ? 'lhc1' : ['lhc', 'aud', 'lib', 'sab'].filter(function(id){ return P.y < .8 && places[id] && Math.hypot(P.x - places[id][3], P.z - places[id][4]) < 2.5; })[0];
    if(door && rooms[door]) return { t: 'Go inside', f: function(){ map3.enter(door); title(rooms[door].name); } };
    var near = P.bike && Math.hypot(P.x - P.bike.x, P.z - P.bike.z) < .8; if(!near && P.y < .5) for(var c = map3.cycles(), i = 0; i < c.length && !near; i += 3) near = Math.hypot(P.x - c[i], P.z - c[i + 1]) < .8;
    return near ? { t: 'Ride', f: function(){ map3.ride(true); } } : null;
  }
  function doIt(){ if(!on || !todo) return; var f = todo.f; todo = null; f(); push(); keep(); }
  function title(s){ var t = el('gameName'); t.textContent = s; t.classList.add('show'); clearTimeout(hereOff); hereOff = setTimeout(function(){ t.classList.remove('show'); }, 3500); }

  /* ---- teleport ---- */
  // A picture of every place; a tap drops you outside its door. On a keyboard / opens it with the command begun, so "/tp library" and Enter does it all.
  var tpAt = 0, tpBest = '', tpAll = null, tpLeft = [], tpWhen = '';
  function tpOpen(){ return !el('gameTp').hidden; }
  function busy(){ return tpOpen() || !el('gameCard').hidden; }
  function tp(show, words){
    var box = el('gameTp'), q = el('gameTpQ'); clearTimeout(tpAt); if(!show){ if(box.hidden) return; box.hidden = true; q.blur(); map3.freeze(false); if(on && !touch){ el('game').focus({ preventScroll: true }); grab(); } return; }
    keys = {}; stick = look = null; knob(); push(); el('gameHint').classList.remove('show'); el('gameCard').hidden = true; box.hidden = false; box.scrollTop = 0; map3.freeze(true); if(document.pointerLockElement) document.exitPointerLock();
    if(!tpAll){
      tpAll = []; var by = {}; Object.keys(places).forEach(function(k){ var s = SORT[k] || 'Around campus'; (by[s] = by[s] || []).push(k); });
      el('gameTpList').innerHTML = ['Hostels', 'Eat', 'Study', 'Play', 'Around campus'].map(function(s){ var l = by[s].sort(function(a, b){ return places[a][0] < places[b][0] ? -1 : 1; }); tpAll = tpAll.concat(l); return '<section><h2>' + s + '</h2><div>' + l.map(function(k){ return '<button data-tp="' + k + '"><span class="pic" aria-hidden="true"></span><b>' + esc(places[k][0]) + '</b></button>'; }).join('') + '</div></section>'; }).join('');
    }
    var when = [view.iso, Math.floor(nowT() / 15), air.name].join(); if(when !== tpWhen){ tpWhen = when; tpLeft = tpAll.slice(); el('gameTpList').style.setProperty('--sky', 'linear-gradient(' + lit.sky[0] + ',' + lit.sky[1] + ')'); }   // the pictures are in the light and weather of now, and are taken again when that has changed
    q.value = words || ''; sift(); if(!touch){ q.focus({ preventScroll: true }); q.setSelectionRange(q.value.length, q.value.length); } tpAt = setTimeout(tpPics, 60);
  }
  function tpPics(){   // a few at a time, so the menu can already be used
    if(!on || !tpOpen() || !tpLeft.length) return; var l = tpLeft.splice(0, 3);
    try { map3.shots(l.map(function(id){ var p = places[id], v = SORT[id] === 'Eat' && p[5] > 1 && id !== 'duc' ? [21, facingDoor(p) * 180 / Math.PI, .36] : aimAt(id); return { x: v[3] || p[1], z: v[4] || p[2], d: v[0], yaw: v[1] * Math.PI / 180, pitch: v[2] || .42 }; }), lit, 260, 170, false, air).forEach(function(c, i){ el('gameTpList').querySelector('[data-tp="' + l[i] + '"] .pic').replaceChildren(c); }); } catch(e){ console.warn(e); }
    tpAt = setTimeout(tpPics, 30);
  }
  function sift(){   // the names that fit what is typed; the best one is gold, and Enter goes there
    var q = el('gameTpQ').value.toLowerCase().replace(/^\s*\/?\s*(tp\b)?/, '').replace(/[^a-z0-9]+/g, ' ').trim(), top = 0; tpBest = '';
    el('gameTpList').querySelectorAll('button').forEach(function(b){
      var k = b.dataset.tp, l = [k, places[k][0], places[k][6]].map(function(s){ return String(s || '').toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim(); }), s = !q ? 0 : Math.max.apply(null, l.map(function(n){ return n === q ? 4 : n.indexOf(q) === 0 ? 3 : (' ' + n).indexOf(' ' + q) >= 0 ? 2 : n.indexOf(q) >= 0 ? 1 : 0; }));
      b.hidden = !!q && !s; b.classList.remove('best'); if(s > top){ top = s; tpBest = k; }
    });
    el('gameTpList').querySelectorAll('section').forEach(function(s){ s.hidden = !s.querySelector('button:not([hidden])'); }); el('gameTpNo').hidden = !q || !!tpBest;
    if(tpBest) el('gameTpList').querySelector('[data-tp="' + tpBest + '"]').classList.add('best');
  }
  function jumpTo(id){ var p = places[id]; if(!on || !p) return; map3.tp(p[3], p[4], p[1], p[2]); tp(false); push(); here = p[0]; title(p[0]); keep(); }

  /* ---- playing together ---- */
  // Only for people who press Join, signed in with their institute account. While they play, /walk/{uid} = { e: entry number, p: 'x,z,y,angle,riding,room' }
  // is live for the others who joined, and it is removed the moment they leave or lose connection. database.rules.json guards it.
  var T = null, net = null, joined = false, joining = false, mates = {}, offs = [], sent = '', sentAt = 0, was = 0, SHIRTS = [['kblue', '#3b8fe4'], ['kgreen', '#35b468'], ['kred', '#ef4038'], ['teal', '#2aa79c'], ['lilac', '#a884e6'], ['pink', '#f0639c'], ['lines', '#ffffff']];
  function first(e){ var s = D.roster[e]; return s ? S.titleCaseFirstName(s.name) : e; }
  function where(){ return [P.x.toFixed(2), P.z.toFixed(2), P.y.toFixed(2), P.a.toFixed(1), P.ride ? 1 : 0, P.room || ''].join(); }
  function card(show){ el('gameCard').hidden = !show; if(show){ keys = {}; stick = look = null; knob(); push(); if(document.pointerLockElement) document.exitPointerLock(); say(); } else if(on && !touch) grab(); }
  function say(err){
    var w = net && net.who(), n = Object.keys(mates).length, b = el('gameJoin');
    el('gameCardP').textContent = err || (joined ? (n ? n + (n === 1 ? ' other is' : ' others are') + ' on campus with you.' : 'No one else is on campus right now.') + ' They can see your first name and where you are.' : 'You see the others who are playing, and they see your first name and where you are, until you leave.');
    b.textContent = joined ? 'Leave the group' : joining ? 'Connecting' : w ? 'Join as ' + first(w) : 'Sign in and join'; b.disabled = joining; el('gameAlone').textContent = joined ? 'Keep playing' : 'Not now';
  }
  function team(){ var n = Object.keys(mates).length, b = el('gameTeam'); b.setAttribute('aria-pressed', joined); el('gameBar').hidden = !joined; el('game').classList.toggle('together', joined); b.textContent = joined ? (n + 1) + ' here' : 'Together'; if(!el('gameCard').hidden) say(); }
  function reach(){ return net ? Promise.resolve(net) : NATIVE.live().then(function(n){ net = n; return n; }); }
  function join(){
    var w = net.who(); if(!w){ joining = false; return say('Choose your @iitrpr.ac.in account to play together.'); }
    var R = net.R, id = net.auth.currentUser.uid, mine = R.ref(net.db, 'walk/' + id), all = R.query(R.ref(net.db, 'walk'), R.limitToFirst(60));
    joining = false; joined = true; mates = {}; store('thirty_together', true); T = { set: function(p){ R.set(R.child(mine, 'p'), p).catch(function(){}); }, end: function(){ R.remove(mine).catch(function(){}); R.goOffline(net.db); } }; R.goOnline(net.db);
    var put = function(s){ if(s.key === id) return; var v = s.val() || {}, q = String(v.p || '').split(','), n = q.slice(0, 4).map(Number); if(n.length < 4 || n.some(isNaN)) return;
      var m = mates[s.key], room = q[5] || null; if(!m || m.room !== room || Math.hypot(m.tx - n[0], m.tz - n[1]) > 12) m = mates[s.key] = { e: String(v.e), name: first(String(v.e)), x: n[0], z: n[1], y: n[2], a: n[3], pace: 0, step: 0, room: room }, m.look = SHIRTS[(String(v.e).split('').reduce(function(a, c){ return a * 31 + c.charCodeAt(0) | 0; }, 7) >>> 0) % SHIRTS.length], m.shirt = map3.shirt(m.look[0]);
      m.tx = n[0]; m.tz = n[1]; m.ty = n[2]; m.ta = n[3]; m.ride = q[4] === '1'; team(); };
    var fail = function(){ quit(); say('Could not connect. Try again in a moment.'); };
    offs = [R.onValue(R.ref(net.db, '.info/connected'), function(s){ if(!s.val() || !joined) return; R.onDisconnect(mine).remove(); sent = where(); R.set(mine, { e: w, p: sent }).catch(fail); }),
      R.onChildAdded(all, put, fail), R.onChildChanged(all, put), R.onChildRemoved(all, function(s){ delete mates[s.key]; team(); })];
    team(); say();
  }
  function quit(){ offs.forEach(function(f){ f(); }); offs = []; if(T) T.end(); T = null; joined = joining = false; mates = {}; map3.others([]); el('gameMates').textContent = ''; team(); }
  function ask(){ card(true); if(!net){ joining = true; say(); reach().then(function(){ joining = false; say(); }).catch(function(){ joining = false; say('Could not connect. Try again in a moment.'); }); } }
  function press(){   // the Join button. The sign-in window has to open straight from the tap, so everything it needs is loaded when the card opens
    if(joined){ store('thirty_together', false); quit(); return card(false); } if(!net) return ask(); joining = true; say();
    if(net.who()) return join(); full = false;   // the sign-in window closes full screen; the game stays
    net.signIn().then(function(){ if(on) join(); }).catch(function(e){ joining = false; say(/popup-closed|cancelled/.test(e.code) ? '' : 'Sign-in did not go through. Try again.'); });
  }
  function group(){   // move the others smoothly between the few places a second that arrive, and write their names over their heads
    var now = performance.now(), dt = Math.min(.1, (now - was) / 1000); was = now; if(!joined) return;
    if(now - sentAt > 400){ sentAt = now; var p = where(); if(p !== sent){ sent = p; T.set(p); } }
    var box = el('gameMates'), L = Object.keys(mates).map(function(k){ return mates[k]; }), k = 1 - Math.exp(-dt * 5); map3.others(L);
    L.forEach(function(m, i){
      var x = m.x, z = m.z, t = m.ta - m.a; m.x += (m.tx - m.x) * k; m.z += (m.tz - m.z) * k; m.y += (m.ty - m.y) * k; m.a += Math.atan2(Math.sin(t), Math.cos(t)) * k; var v = dt ? Math.hypot(m.x - x, m.z - z) / dt : 0; m.pace += (v - m.pace) * Math.min(1, dt * 10); if(m.pace < .05) m.pace = 0; m.step += Math.min(m.pace, m.ride ? 3 : 1.75) * (m.ride ? 3 : 8.5) * dt;
      var b = box.children[i] || box.appendChild(document.createElement('b')), far = Math.hypot(m.x - P.x, m.z - P.z), q = m.room === (P.room || null) && far < 45 && map3.over(m, .66); b.textContent = m.name; b.style.display = q && q.x > -80 && q.x < W + 80 && q.y > 0 && q.y < H ? '' : 'none'; if(q) b.style.transform = 'translate(' + q.x.toFixed(1) + 'px,' + q.y.toFixed(1) + 'px) translate(-50%,-100%)';
    });
    while(box.children.length > L.length) box.lastChild.remove();
    // The bar holds what is within 75 degrees of where you look. Someone in another building is shown at its door.
    var bar = el('gameBar'), wide = bar.clientWidth, out = function(q){ var p = q.room ? places[q.room === 'lhc1' ? 'lhc' : q.room] : null; return p ? [p[3], p[4]] : [q.x, q.z]; };
    L.forEach(function(m, i){
      var d = bar.children[i] || bar.appendChild(document.createElement('i')), one = m.room === (P.room || null), a = one ? [m.x, m.z] : out(m), c = one ? [P.x, P.z] : out(P), dx = a[0] - c[0], dz = a[1] - c[1], r = Math.hypot(dx, dz) * (one && P.room ? .2 : 1), w = P.yaw - Math.atan2(-dx, -dz); w = Math.atan2(Math.sin(w), Math.cos(w)) / 1.31;
      var s = r < 8 ? 18 : r < 25 ? 14 : r < 70 ? 10 : 6; d.style.display = Math.abs(w) < 1 && r > .05 ? '' : 'none'; d.style.width = d.style.height = s + 'px'; d.style.background = m.look[1]; d.style.transform = 'translate(' + ((w + 1) / 2 * wide - s / 2).toFixed(1) + 'px,-50%)';
    });
    while(bar.children.length > L.length) bar.lastChild.remove();
  }

  function start(){
    if(on || !map3) return; if(indoors) leaveRoom();
    touch = matchMedia('(pointer:coarse)').matches; keys = {}; stick = look = null; here = ''; aim = places[spot] || null;
    var h = places[hostel()] || places.mess1, o = load(SAVE, null); if(aim === h) aim = null;   // every game starts at your hostel's door, looking away from it
    P = map3.play(h[3], h[4], Math.atan2(h[1] - h[3], h[2] - h[4])); if(!P) return; P.first = !!(o && o.first);
    on = true; todo = null; was = performance.now(); team(); document.body.classList.add('playing'); el('game').hidden = false; el('game').classList.toggle('touch', touch); el('gameView').setAttribute('aria-pressed', P.first); el('gameCard').hidden = el('gameTp').hidden = true;
    wide();
    if(!touch) grab(); plan = plan || map3.plan();
    hint(touch ? 'Left thumb walks, push it far to run. Right thumb looks around.' : 'W A S D to walk, W W or Shift to run, Space to jump, E for doors and cycles, V changes the view, T plays together, / teleports, Esc frees the mouse, Esc again leaves');
    fit(); el('game').focus({ preventScroll: true });
    if(load('thirty_together', false)) reach().then(function(n){ if(on && !joined && n.who()) join(); }).catch(function(){});
  }
  function wide(){   // full screen; where the browser allows, Esc is ours there, so freeing the mouse doesn't close it
    var root = document.documentElement, ask = root.requestFullscreen || root.webkitRequestFullscreen; full = shut = false;
    if(ask) try { Promise.resolve(ask.call(root, { navigationUI: 'hide' })).then(function(){ if(!on) return leave(); full = !!(document.fullscreenElement || document.webkitFullscreenElement); if(full && !touch && navigator.keyboard && navigator.keyboard.lock) navigator.keyboard.lock(['Escape']).catch(function(){}); if(touch && screen.orientation && screen.orientation.lock) return screen.orientation.lock('landscape'); }).catch(function(){}); } catch(e){}
  }
  function hint(s){ var t = el('gameHint'); t.textContent = s; t.classList.add('show'); clearTimeout(hintOff); hintOff = setTimeout(function(){ t.classList.remove('show'); }, 7000); }
  function grab(){ var g = el('game'); if(g.requestPointerLock) try { var r = g.requestPointerLock(); if(r && r.catch) r.catch(function(){}); } catch(e){} }
  function leave(){ if(navigator.keyboard && navigator.keyboard.unlock) navigator.keyboard.unlock(); if(document.fullscreenElement) document.exitFullscreen().catch(function(){}); else if(document.webkitFullscreenElement) document.webkitExitFullscreen(); }
  function stop(){
    if(!on) return; tp(false); keep(); if(joined || joining) quit(); on = false; clearTimeout(hintOff); clearTimeout(hereOff); if(document.pointerLockElement) document.exitPointerLock();
    try { if(screen.orientation && screen.orientation.unlock) screen.orientation.unlock(); } catch(e){} leave();
    document.body.classList.remove('playing', 'turned'); turned = false; el('game').hidden = true; map3.play(null); P = null; map3.size(innerWidth, innerHeight); roomUi(); showNames(); goTo(); reframe(0);
  }
  function chart(){   // the little map turns with you; ahead is always up
    var c = el('gameMap'), r = Math.min(window.devicePixelRatio || 1, 2), n = c.clientWidth, g = c.getContext('2d'), k = n / 62 * r; if(!n) return; if(c.width !== Math.round(n * r)) c.width = c.height = Math.round(n * r); var m = c.width / 2;
    var C = P.out || P;   // indoors the map stays at the door
    g.setTransform(1, 0, 0, 1, 0, 0); g.fillStyle = '#8fae5e'; g.fillRect(0, 0, c.width, c.height); g.translate(m, m); g.rotate(P.yaw); g.scale(k, k); g.translate(-C.x, -C.z); g.imageSmoothingEnabled = false; g.drawImage(plan, 0, 0);
    var dot = function(x, y, s, a, b){ g.fillStyle = a; g.fillRect(x - s, y - s, s * 2, s * 2); g.fillStyle = b; s *= .6; g.fillRect(x - s, y - s, s * 2, s * 2); };
    Object.keys(mates).forEach(function(q){ q = mates[q]; if(q.room) return; var a = q.x - C.x, b = q.z - C.z, c = Math.cos(P.yaw), s = Math.sin(P.yaw); g.setTransform(1, 0, 0, 1, m, m); dot((a * c - b * s) * k, (a * s + b * c) * k, 4 * r, '#1c1b3a', q.look[1]); });
    if(aim){ var dx = aim[3] - C.x, dz = aim[4] - C.z, co = Math.cos(P.yaw), si = Math.sin(P.yaw), x = (dx * co - dz * si) * k, y = (dx * si + dz * co) * k, f = Math.min(1, (m - 6 * r) / Math.max(Math.abs(x), Math.abs(y), 1)); g.setTransform(1, 0, 0, 1, m, m); dot(x * f, y * f, 5 * r, '#1c1b3a', '#ffd21f'); }
    g.setTransform(1, 0, 0, 1, m, m); g.rotate(P.yaw - P.a + Math.PI); g.beginPath(); g.moveTo(0, -8 * r); g.lineTo(6 * r, 6 * r); g.lineTo(0, 3 * r); g.lineTo(-6 * r, 6 * r); g.closePath(); g.lineJoin = 'round'; g.lineWidth = 4 * r; g.strokeStyle = '#1c1b3a'; g.stroke(); g.fillStyle = '#e8362f'; g.fill();
  }
  function frame(){   // after every picture
    if(!on) return; chart(); group();
    todo = act(); var u = el('gameDo'); u.hidden = !todo || busy(); if(todo) u.textContent = todo.t; el('game').classList.toggle('riding', P.ride);
    if(P.room){ el('gameGoal').style.visibility = 'hidden'; return; }
    var best = '', bd = 7; Object.keys(places).forEach(function(k){ var p = places[k], d = Math.min(Math.hypot(p[3] - P.x, p[4] - P.z), Math.hypot(p[1] - P.x, p[2] - P.z) + 2); if(d < bd){ bd = d; best = p[0]; } });
    if(best && best !== here){ here = best; title(best); }
    var g = el('gameGoal'), far = aim ? Math.hypot(aim[3] - P.x, aim[4] - P.z) : 0, q = aim && far > 3 && map3.project(aim[3], 1.6, aim[4]); g.style.visibility = q && q.x > 0 && q.x < W && q.y > 0 && q.y < H ? '' : 'hidden';
    if(q){ setHtml(g, esc(aim[6] || aim[0]) + '<span>' + Math.round(far * 3.07 / 10) * 10 + ' m</span>'); g.style.transform = 'translate(' + q.x.toFixed(1) + 'px,' + q.y.toFixed(1) + 'px) translate(-50%,-100%)'; }
  }
  function view(){ P.first = !P.first; el('gameView').setAttribute('aria-pressed', P.first); }
  function turn(dx, dy, k){ P.yaw -= dx * k; P.pitch = Math.max(-1.1, Math.min(1.2, P.pitch + dy * k)); }
  function knob(){ var s = el('gameStick'), i = s.firstElementChild; if(!stick){ s.classList.remove('held'); s.style.transform = i.style.transform = ''; return; } s.classList.add('held'); s.style.transform = 'translate(' + stick.dx + 'px,' + stick.dy + 'px)'; i.style.transform = 'translate(' + stick.x * 44 + 'px,' + stick.y * 44 + 'px)'; }
  document.addEventListener('DOMContentLoaded', function(){
    var g = el('game'), R = 52;
    el('gameTpBtn').addEventListener('click', function(){ tp(true); }); el('gameTpX').addEventListener('click', function(){ tp(false); }); el('gameTpQ').addEventListener('input', sift);
    el('gameTpList').addEventListener('click', function(e){ var b = e.target.closest('[data-tp]'); if(b) jumpTo(b.dataset.tp); });
    el('gameExit').addEventListener('click', stop); el('gameView').addEventListener('click', view);
    el('gameDo').addEventListener('click', doIt); el('gameTeam').addEventListener('click', ask); el('gameAlone').addEventListener('click', function(){ card(false); }); el('gameJoin').addEventListener('click', press);
    addEventListener('pagehide', keep); document.addEventListener('visibilitychange', function(){ if(document.hidden) keep(); });
    var jump = el('gameJump'), up = function(){ keys.tap = false; if(on) push(); };
    jump.addEventListener('pointerdown', function(e){ e.stopPropagation(); keys.tap = true; push(); }); jump.addEventListener('pointerup', up); jump.addEventListener('pointercancel', up); jump.addEventListener('pointerleave', up);
    g.addEventListener('pointerdown', function(e){
      if(e.target.closest('button, #gameCard, #gameTp')) return; var p = at(e);
      if(e.pointerType === 'mouse'){ if(shut) wide(); if(!document.pointerLockElement) grab(); look = { id: e.pointerId, x: p.x, y: p.y }; }
      else {
        if(e.isPrimary){ stick = look = null; }   // the first finger down: anything still held was lost by the phone
        if(p.x < W * .42 && !stick){ var b = el('gameStick'), bx = b.offsetLeft + b.offsetWidth / 2, by = b.offsetTop + b.offsetHeight / 2; stick = { id: e.pointerId, ox: p.x, oy: p.y, dx: p.x - bx, dy: p.y - by, x: 0, y: 0 }; knob(); push(); }
        else if(!look) look = { id: e.pointerId, x: p.x, y: p.y };
      }
      try { g.setPointerCapture(e.pointerId); } catch(x){}
    });
    g.addEventListener('pointermove', function(e){
      if(!on) return; if(document.pointerLockElement) return turn(e.movementX, e.movementY, .0024);
      var p = at(e);
      if(stick && stick.id === e.pointerId){ var x = (p.x - stick.ox) / R, y = (p.y - stick.oy) / R, n = Math.max(1, Math.hypot(x, y)); stick.x = x / n; stick.y = y / n; knob(); push(); }
      else if(look && look.id === e.pointerId){ turn(p.x - look.x, p.y - look.y, e.pointerType === 'mouse' ? .004 : .0062); look.x = p.x; look.y = p.y; }
    });
    var end = function(e){ if(stick && stick.id === e.pointerId){ stick = null; knob(); if(on) push(); } if(look && look.id === e.pointerId) look = null; };
    g.addEventListener('pointerup', end); g.addEventListener('pointercancel', end); g.addEventListener('contextmenu', function(e){ e.preventDefault(); });
    g.addEventListener('touchmove', function(e){ if(!e.target.closest('#gameTp')) e.preventDefault(); }, { passive: false });
    g.addEventListener('wheel', function(e){ if(e.target.closest('#gameTp')) return; e.preventDefault(); if(on) P.dist = Math.max(.6, Math.min(4, P.dist * Math.exp(Math.max(-60, Math.min(60, e.deltaY)) * .003))); }, { passive: false });
    addEventListener('keydown', function(e){
      if(!on || e.metaKey || e.altKey) return;
      if(e.code === 'Escape'){   // first the mouse, then the game; one press never does both, even when the browser frees the mouse by itself
        e.preventDefault(); if(tpOpen()) return tp(false); if(!el('gameCard').hidden) return card(false); if(document.pointerLockElement) return document.exitPointerLock();
        return e.repeat || performance.now() - freed < 250 ? undefined : stop();
      }
      if(tpOpen()){ if(e.key === 'Enter' && e.target.id === 'gameTpQ'){ e.preventDefault(); if(tpBest) jumpTo(tpBest); } return; }
      if(!el('gameCard').hidden){ if(e.code === 'KeyT'){ e.preventDefault(); card(false); } return; } if(e.key === '/' && !e.repeat){ e.preventDefault(); return tp(true, '/tp '); } if(e.code === 'KeyV' && !e.repeat) view(); if(e.code === 'KeyE' && !e.repeat){ e.preventDefault(); return doIt(); } if(e.code === 'KeyT' && !e.repeat){ e.preventDefault(); return ask(); } if(e.code === 'Space' && e.target.closest('button')) e.target.blur();
      if(/^(Key[WASDV]|Arrow|Space|Shift)/.test(e.code)){ e.preventDefault(); if(AHEAD.test(e.code) && !e.repeat){ if(tapped.k === e.code && e.timeStamp - tapped.t < 300) keys.dash = true; tapped = { k: e.code, t: e.timeStamp }; } keys[e.code] = true; push(); }
    });
    addEventListener('keyup', function(e){ if(!on) return; delete keys[e.code]; if(AHEAD.test(e.code)) delete keys.dash; push(); });
    addEventListener('blur', function(){ keys = {}; stick = look = null; knob(); if(on) push(); });
    ['fullscreenchange', 'webkitfullscreenchange'].forEach(function(n){ document.addEventListener(n, function(){ if(on && full && !document.fullscreenElement && !document.webkitFullscreenElement){ if(document.pointerLockElement || performance.now() - freed < 1500 || busy()){ full = false; shut = true; } else stop(); } fit(); }); });   // the Esc that freed the mouse may close full screen too: the game goes on, and the next click brings it back
    document.addEventListener('pointerlockchange', function(){ if(document.pointerLockElement){ if(freed > 0) el('gameHint').classList.remove('show'); return; } freed = performance.now(); if(on && !busy()) hint('Click to look around again. Esc leaves the game.'); });
    addEventListener('resize', fit); addEventListener('hashchange', stop);
  });
  return { start: start, on: function(){ return on; }, frame: frame, fit: fit, stop: stop, back: function(){ if(tpOpen()) tp(false); else if(!el('gameCard').hidden) card(false); else stop(); }, aim: function(p){ aim = p || null; } };
})();
