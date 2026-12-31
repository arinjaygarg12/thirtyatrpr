/* A day drawn as blocks, shared by /spectate and /br (spliced in after build/engine.js; its styles are build/dayblocks.css):
   the week strip, one block per thing happening, the free time between, and the movement of all of it. */
var BLOCKS = (function(){
'use strict';
var E = ENGINE, esc = E.escapeHtml;
function calm(){ return typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion:reduce)').matches; }
// Repaints something and lets its height glide to the new one.
function morph(el, paint){
  var h0 = el.offsetHeight; paint(); var h1 = el.offsetHeight;
  if(!el.animate || calm() || !h0 || Math.abs(h1 - h0) < 4) return;
  el.style.overflow = 'hidden';
  var a = el.animate([{ height: h0 + 'px' }, { height: h1 + 'px' }], { duration: 260, easing: 'cubic-bezier(.3,.9,.4,1)' }), end = function(){ el.style.overflow = ''; };
  a.onfinish = end; a.oncancel = end;
}
// The blocks fall into place: only when it is another day or other people, not every time the page repaints.
function land(el, key){
  if(el.__key === key) return; el.__key = key; if(calm()) return;
  el.classList.remove('bk-fresh'); void el.offsetWidth; el.classList.add('bk-fresh');
  clearTimeout(el.__t); el.__t = setTimeout(function(){ el.classList.remove('bk-fresh'); }, 1000);
}
var dots = {}, dotsFor = null;
// The colours of what these students have on a day.
function colours(idxs, iso){
  var v = E.overlayVersion(), key = iso + '|' + idxs.join(); if(dotsFor !== v){ dots = {}; dotsFor = v; } if(dots[key]) return dots[key];
  var had = {}, l = []; idxs.forEach(function(i){ E.studentDay(E.ROSTER[i], iso).items.forEach(function(it){ var c = E.baseCode(it.subject) || it.title; if(it.sMin != null && !had[c]){ had[c] = 1; l.push({ s: it.sMin, c: it.color }); } }); });
  return dots[key] = l.sort(function(a, b){ return a.s - b.s; }).map(function(x){ return x.c; });
}
// Seven days as blocks. changed(iso): whether something was changed on that day.
function week(idxs, iso, changed){
  var off = (E.isoToDate(iso).getDay() + 6) % 7, h = '', t = E.todayISO();
  for(var i = 0; i < 7; i++){
    var d = E.addDaysISO(iso, i - off), l = colours(idxs, d), ch = changed && changed(d);
    h += '<button data-pick="' + d + '" class="' + (d === t ? 'today' : '') + (ch ? ' changed' : '') + '" aria-pressed="' + (d === iso) + '" aria-label="' + esc(E.dateLabel(d)) + (ch ? ', changed' : '') + '"><small>' + 'MTWTFSS'[i] + '</small><b>' + +d.slice(8) + '</b><span>' + l.slice(0, 8).map(function(c){ return '<i style="--c:' + c + '"></i>'; }).join('') + '</span></button>';
  }
  return h;
}
function clock(m){ var p = E.toHHMM(m).split(' '); return '<time><b>' + p[0] + '</b><small>' + p[1] + '</small></time>'; }
function span(a, b){ var x = E.toHHMM(a), y = E.toHHMM(b); return (x.slice(-2) === y.slice(-2) ? x.slice(0, -3) : x) + '\u2009\u2013\u2009' + y; }
function named(it){ return String(it.title).replace(/^[A-Z]{2,3}\d{3} \u2014 /, ''); }
// A room name may wrap between words, never inside one ("SRC-005" stays whole).
function room(v){ return esc(v).split(' ').map(function(w){ return '<span class="nw">' + w + '</span>'; }).join(' '); }
// "Everyone" goes unsaid: the label is there to point out what only some of the picked students have.
function who(label){ var t = label.join(' + '); return t === 'everyone selected' ? '' : '<span class="bk-who">' + esc(t) + '</span>'; }
/* One block. o: { many, tag: 'button', attr, cls, extra (html after the place), now (minutes, when the day is today) } */
function block(r, o){
  var it = r.item, tag = o.tag || 'div', st = o.now == null || it.sMin == null ? '' : it.eMin <= o.now ? ' past' : it.sMin <= o.now ? ' on' : '', name = named(it);
  return '<' + tag + ' class="bk' + st + (o.cls ? ' ' + o.cls : '') + '" style="--c:' + it.color + '" ' + (o.attr || '') + '><span class="bk-main">' + (o.many ? who(r.label) : '') +
    '<b class="bk-what">' + esc(name) + '</b>' + (it.code && it.code !== name && name.indexOf(it.code) !== 0 && !(o.many && r.label.join() === it.code) ? '<small class="bk-code">' + esc(it.code) + '</small>' : '') +
    (it.venueMovedFrom ? '<small>Moved from ' + esc(it.venueMovedFrom) + '</small>' : '') + '</span><span class="bk-at">' + (it.venue ? '<span class="bk-room"' + (o.roomAttr ? ' ' + o.roomAttr(it) : '') + '>' + room(it.venue) + '</span>' : '') + '<span>' + (it.eMin != null ? 'till ' + E.toHHMM(it.eMin) : esc(it.rawTime || '')) + '</span>' + (st === ' on' ? '<em>Now</em>' : '') + '</span>' +
    (o.extra ? '<span class="bk-extra">' + o.extra + '</span>' : '') + '</' + tag + '>';
}
/* The whole day in order of time. d: ENGINE.cohortDay's answer. o.row(r) gives a block's options, o.gap(w) what stands in a free stretch,
   o.after(slot) html under a slot, o.gone(r) a taken-out class (or '' to leave it out). */
function day(d, o){
  var l = [], n = 0, put = function(s, k, h){ if(h) l.push({ s: s, k: k, h: h }); };
  d.timeline.forEach(function(s){ put(s.sMin, 1, clock(s.sMin) + '<div class="bk-lane">' + s.rows.map(function(r){ return o.block(r) + ''; }).join('') + '</div>' + (o.after ? o.after(s) : '')); });
  d.together.forEach(function(w){ put(w[0], 2, o.gap ? o.gap(w) : ''); });
  (d.hidden || []).forEach(function(r){ var h = o.gone && o.gone(r); if(h) put(r.item.sMin == null ? 1440 : r.item.sMin, 0, (r.item.sMin == null ? '<time></time>' : clock(r.item.sMin)) + '<div class="bk-lane">' + h + '</div>'); });
  l.sort(function(a, b){ return a.s - b.s || a.k - b.k; });
  if(d.untimed.length) l.push({ s: 1441, k: 1, h: '<time><small>No time yet</small></time><div class="bk-lane">' + d.untimed.map(o.block).join('') + '</div>' });
  return l.map(function(x){ return '<div class="bk-slot' + (x.k === 2 ? ' bk-free' : '') + '" style="--i:' + Math.min(n++, 12) + '">' + x.h + '</div>'; }).join('');
}
// Small pictures made of squares, in the colour of the words beside them.
function icon(rows){ var p = ''; rows.forEach(function(r, y){ r.split('').forEach(function(q, x){ if(q === '#') p += 'M' + x + ' ' + y + 'h1v1h-1z'; }); }); return '<svg class="bk-icon" viewBox="0 0 ' + rows[0].length + ' ' + rows.length + '" shape-rendering="crispEdges" aria-hidden="true"><path fill="currentColor" d="' + p + '"/></svg>'; }
// A day's own notes, as sentences.
function note(t){ return '<p class="bk-says">' + esc(/^[a-z]/.test(t) ? 'This day ' + t + '.' : t.replace(/ \u2014 no class(es)?$/, ': no classes.')) + '</p>'; }
return { note: note, morph: morph, land: land, week: week, clock: clock, span: span, named: named, room: room, who: who, block: block, day: day, icon: icon, calm: calm };
})();
