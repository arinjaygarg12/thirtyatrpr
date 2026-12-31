/* Cards side by side instead of a long page, for the block home page and the boxes inside it (Free rooms, Courses). Styles: build/deck.css.
   A deck is a row of cards you swipe, with names above it to jump to one. */
var DECK = (function(){
'use strict';
function calm(){ return typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion:reduce)').matches; }
function turns(id){ return '<span class="deck-turn"><button data-turn="' + id + '|-1" aria-label="Back" hidden>&#8249;</button><button data-turn="' + id + '|1" aria-label="More" hidden>&#8250;</button></span>'; }
function html(id, title, cards, more){ more = more || {};   // more: cls, at (the card to start on), quiet (no title)
  return '<div class="deck-head">' + (title ? '<h2>' + title + '</h2>' : '<span></span>') + turns(id) + '</div><div class="deck' + (more.cls ? ' ' + more.cls : '') + '" data-deck="' + id + '" data-at="' + (more.at || 0) + '" tabindex="0" role="group" aria-label="' + (title || 'Cards') + '">' + cards.join('') + '</div>'; }
function all(root){ return Array.prototype.slice.call(root.querySelectorAll('[data-deck]')); }
function named(root, id){ return all(root).filter(function(d){ return d.getAttribute('data-deck') === id; })[0]; }
function edge(d, c){ return c.offsetLeft - d.firstElementChild.offsetLeft; }
function where(d){ var best = 0, far = 1e9; Array.prototype.forEach.call(d.children, function(c, i){ var x = Math.abs(edge(d, c) - d.scrollLeft); if(x < far){ far = x; best = i; } }); return best; }
function go(d, i){ var c = d.children[Math.max(0, Math.min(d.children.length - 1, i))]; if(c) d.scrollTo({ left: edge(d, c), behavior: calm() ? 'auto' : 'smooth' }); }
function fit(root, d){
  var id = d.getAttribute('data-deck'), room = d.scrollWidth - d.clientWidth, h = 0; d.previousElementSibling.classList.toggle('still', room < 6);
  Array.prototype.forEach.call(root.querySelectorAll('[data-turn]'), function(b){ var t = b.getAttribute('data-turn').split('|'); if(t[0] !== id) return; b.hidden = room < 6; b.disabled = t[1] < 0 ? d.scrollLeft < 6 : d.scrollLeft > room - 6; });
  // As tall as the cards in view, so a long one further along leaves no gap here.
  if(d.clientWidth) Array.prototype.forEach.call(d.children, function(c){ var x = edge(d, c) - d.scrollLeft; if(x > -c.offsetWidth * .5 && x < d.clientWidth - c.offsetWidth * .5) h = Math.max(h, c.offsetHeight); }); if(h) d.style.height = h + 'px';
}
function fitAll(root){ all(root).forEach(function(d){ fit(root, d); }); }
// Repaints a page and leaves every deck where it was; a new one starts on its own card.
function keep(root, paint){
  var at = {}; all(root).forEach(function(d){ at[d.getAttribute('data-deck')] = d.scrollLeft; }); paint();
  all(root).forEach(function(d){ var id = d.getAttribute('data-deck'), c = d.children[+d.getAttribute('data-at')], x = id in at ? at[id] : c ? edge(d, c) : 0; if(Math.abs(d.scrollLeft - x) > 1) d.scrollLeft = x; fit(root, d); });
}
function watch(root){
  root.addEventListener('scroll', function(e){ var d = e.target; if(d.getAttribute && d.getAttribute('data-deck') && !d.__f) d.__f = requestAnimationFrame(function(){ d.__f = 0; fit(root, d); }); }, true);
  root.addEventListener('click', function(e){
    var b = e.target.closest('[data-turn], [data-card]'); if(!b) return; var turn = b.getAttribute('data-turn'), t = (turn || b.getAttribute('data-card')).split('|'), d = named(root, t[0]); if(!d) return;
    if(!turn) return go(d, +t[1]);
    var w = d.children[1] ? edge(d, d.children[1]) : d.clientWidth, n = Math.max(1, Math.floor((d.clientWidth + 12) / w)); go(d, where(d) + n * t[1]);
  });
  addEventListener('resize', function(){ fitAll(root); });
}
return { html: html, keep: keep, fit: fitAll, watch: watch };
})();
