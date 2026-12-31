/* ================= the institute bus =================
   The timings are the Facilities notice "Revised Bus Schedule", in force from 27 July 2026, checked line by line against it. A trip is
   [leaves campus, 'stop when-you-can time, ...', back on campus, note]. d: only to get down, p: only to get on, b: both.
   Where the notice contradicts itself the note says so, and the time is the only one that fits the rest. */
var BUS = { since: '2026-07-27',
  stops: { nbs: 'New bus stand', obs: 'Old bus stand and railway station', pol: 'Police Lines', sur: 'Surjit Hospital light point', ovr: 'Near the overbridge', bela: 'Bela Chowk', gs: 'G S Resort, near HMT', gso: 'Opposite G S Resort, near HMT' },
  short: { nbs: 'New bus stand', obs: 'Railway station', pol: 'Police Lines', sur: 'Surjit Hospital', ovr: 'Overbridge', bela: 'Bela Chowk', gs: 'G S Resort' },
  days: (function(){
    var morning = ['8:15', 'nbs b 8:27, obs b 8:30, pol b 8:37, sur p 8:42, ovr p 8:45', '8:50'],
      second = ['9:05', 'nbs b 9:17, obs b 9:20, pol b 9:27, bela b 9:37, sur p 9:42, ovr p 9:45', '9:50'],
      five = ['17:00', 'sur d 17:10, gs d 17:12, bela d 17:15, bela p 17:18, gso p 17:21, sur p 17:23', '17:31'],
      am = 'The notice says PM for the way back. A bus that leaves at 10:30 AM can only mean AM.',
      long = 'The notice allows 13 minutes from Bela Chowk to G S Resort here, and 3 on every other trip. Be at Bela Chowk by 1:25 PM.',
      sunday = [
        ['10:30', 'sur d 10:40, gs d 10:42, bela b 10:45, gso p 10:48, sur p 10:50', '10:58', am],
        ['11:10', 'sur d 11:20, gs d 11:22, bela d 11:25, bela p 13:25, gso p 13:38, sur p 13:40', '13:48', long],
        ['15:00', 'sur d 15:10, gs d 15:12, bela b 15:15, gso p 15:18, sur p 15:20', '15:28'],
        ['16:00', 'sur d 16:10, gs d 16:12, bela d 16:15, bela p 16:17, gso p 16:20, sur p 16:22', '16:30'],
        ['17:30', 'sur d 17:40, gso d 17:42, bela b 17:45, gso p 17:48, pol p 17:55, sur p 18:00', '18:08'],
        ['18:40', 'nbs b 18:52, obs b 18:55, pol b 19:02, sur p 19:07, bela b 19:12, gso p 19:15, sur p 19:17', '19:25']],
      week = [morning, second,
        ['15:10', 'sur d 15:20, gs d 15:22, bela d 15:25, bela p 16:30, gso p 16:33, sur p 16:35', '16:43'],
        five,
        ['17:50', 'ovr d 17:55, nbs b 18:02, obs b 18:05, pol b 18:12, sur p 18:17', '18:25'],
        ['19:00', 'sur d 19:10, pol b 19:20, bela b 19:30, gs p 19:33, sur p 19:35', '19:43']];
    return {
      monday: [['5:05', 'nbs b 5:17, obs b 5:20', '5:40', 'It waits for the train: it leaves the station 10 minutes after the train arrives, if that is later than 5:20 AM.']].concat(week), week: week,
      friday: [morning, second,
        ['14:30', 'nbs b 14:42, obs b 14:45, pol b 14:52, bela d 15:02, bela p 16:30, sur p 16:33, ovr p 16:38', '16:43', 'The notice prints these times one line too low. Each is with the stop it belongs to here.'],
        five,
        ['17:30', 'sur d 17:38, gs d 17:40, bela d 17:43, bela p 17:44, gso p 17:47, sur p 17:49', '17:57'],
        ['17:50', 'ovr d 17:55, nbs b 18:02, obs b 18:05, pol b 18:12, sur b 18:17', '18:25'],
        ['18:15', 'sur d 18:25, gs d 18:27, bela d 18:29, bela p 19:15, gso p 19:18, sur p 19:21', '19:28'],
        ['19:10', 'sur d 19:20, pol d 19:30, bela p 19:40, gso p 19:43, sur p 19:45', '19:53', 'The notice leaves out the name of the 7:45 PM stop. Surjit Hospital fits, as on other days.'],
        ['22:00', 'ovr d 22:05, nbs b 22:12, obs b 22:15, nbs p 22:18', '22:30', 'First come, first served. If the seats are full, you find your own way.']],
      saturday: [['8:30', 'nbs b 8:42, obs b 8:45, pol b 8:52, sur b 8:57', '9:05']].concat(sunday), sunday: sunday };
  })() };
Object.keys(BUS.days).forEach(function(k){ var m = function(x){ x = x.split(':'); return x[0] * 60 + +x[1]; };
  BUS.days[k] = BUS.days[k].map(function(r){ return r.s ? r : { s: m(r[0]), e: m(r[2]), note: r[3] || '', stops: r[1].split(', ').map(function(x){ x = x.split(' '); return { id: x[0], how: x[1], t: m(x[2]) }; }) }; }); });
var bus = { to: '', open: null };   // the stop you care about, and the trip whose stops are on show
function busDay(iso){
  var wd = E.isoToDate(iso).getDay(), hol = (D.calendar.holidays || {})[iso];
  if(wd !== 0 && hol && !/convocation|activity/i.test(hol)) return { say: 'Holiday timings', trips: BUS.days.saturday };
  return wd === 0 ? { say: 'Sunday timings', trips: BUS.days.sunday } : wd === 6 ? { say: 'Saturday timings', trips: BUS.days.saturday } : wd === 5 ? { say: 'Friday timings', trips: BUS.days.friday } : { say: wd === 1 ? 'Monday timings' : 'Monday to Thursday timings', trips: wd === 1 ? BUS.days.monday : BUS.days.week };
}
function atStop(x, to){ return !to || x.id === to || to === 'gs' && x.id === 'gso'; }
// The first bus from campus that lets you down at a stop, or the first one back that picks you up there, today or on a later day.
function nextBus(iso, t, to, back){
  for(var d = 0; d < 8; d++, t = 0){
    var day = E.addDaysISO(iso, d), l = busDay(day).trips, best = null;
    l.forEach(function(r){ var x = r.stops.filter(function(x){ return atStop(x, to) && x.how !== (back ? 'd' : 'p') && (!back || x.t >= t); })[0]; if(x && (back || r.s >= t) && (!best || (back ? x.t < best.x.t : r.s < best.r.s))) best = { r: r, x: x, iso: day, d: d }; });
    if(best) return best;
  }
  return null;
}
function busTo(r){ var has = function(k){ return r.stops.some(function(x){ return x.id === k; }); }; return [has('obs') && 'Railway station', has('pol') && 'Police Lines', has('bela') && 'Bela Chowk'].filter(Boolean).join(', '); }
function busPane(){
  var iso = view.iso, today = iso === E.todayISO(), on = today || view.t != null, t = on ? nowT() : 0, day = busDay(iso), to = BUS.short[bus.to] ? bus.to : '';
  var say = function(n, at){ var w = at - t; return n.d ? (n.d === 1 && today ? 'Tomorrow' : shortDay(n.iso)) : !on ? '' : w < 1 ? 'Now' : w < 60 ? 'In ' + w + ' min' : 'In ' + Math.floor(w / 60) + ' h' + (w % 60 ? ' ' + w % 60 + ' min' : ''); };
  var out = nextBus(iso, t, to, false), back = nextBus(iso, t, to, true), cards = [], open = bus.open && bus.open.iso === iso ? bus.open.s : out && !out.d ? out.r.s : -1;
  if(out) cards.push({ head: 'Next from campus', at: T(out.r.s), say: say(out, out.r.s), text: to ? 'Reaches ' + BUS.short[to] + ' at ' + T(out.x.t) : 'To ' + busTo(out.r) });
  if(back) cards.push({ head: 'Next back to campus', at: T(back.x.t), say: say(back, back.x.t), text: 'From ' + (to ? BUS.short[to] : BUS.stops[back.x.id]) + ', on campus at ' + T(back.r.e) });
  return { iso: iso, day: day.say, to: to, stops: [{ id: '', name: 'Any stop' }].concat(Object.keys(BUS.short).map(function(k){ return { id: k, name: BUS.short[k] }; })), cards: cards,
    trips: day.trips.filter(function(r){ return !to || r.stops.some(function(x){ return atStop(x, to); }); }).map(function(r){ return { s: r.s, from: T(r.s), till: T(r.e), to: busTo(r), st: !on ? '' : r.e < t ? 'past' : r.s <= t ? 'on' : out && !out.d && out.r === r ? 'next' : '', open: r.s === open, note: r.note,
      stops: [{ name: 'Leaves campus', at: T(r.s), how: '', me: false, gone: on && r.s < t }].concat(r.stops.map(function(x){ return { name: BUS.stops[x.id], at: T(x.t), how: x.how === 'd' ? 'Drop-off only' : x.how === 'p' ? 'Pick-up only' : '', me: !!to && atStop(x, to), gone: on && x.t < t }; }), [{ name: 'Back on campus', at: T(r.e), how: '', me: false, gone: on && r.e < t }]) }; }),
    foot: ['These are the institute\'s timings from ' + E.isoToDate(BUS.since).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' }) + '. They may have changed since.', 'Carry your institute ID card. Buses stop only at these stops.'] };
}
function busBody(){
  var o = busPane();
  return dayBar() + '<div class="chips busto">' + o.stops.map(function(x){ return '<button class="chip" data-busto="' + x.id + '" aria-pressed="' + (x.id === o.to) + '">' + esc(x.name) + '</button>'; }).join('') + '</div>' +
    '<div class="busnext">' + o.cards.map(function(c){ return '<div><b>' + c.head + '</b><strong>' + c.at + '</strong>' + (c.say ? '<em>' + c.say + '</em>' : '') + '<p>' + esc(c.text) + '</p></div>'; }).join('') + '</div>' +
    '<h2>' + o.day + '</h2>' + (o.trips.map(function(r){
      return '<div class="trip ' + r.st + '"><button data-bus="' + r.s + '" aria-expanded="' + r.open + '"><b>' + r.from + '</b><span>' + esc(r.to) + '<small>Back at ' + r.till + '</small></span>' + (r.st === 'on' ? '<em>On its way</em>' : r.st === 'next' ? '<em>Next</em>' : '') + '</button>' +
        (r.open ? '<ol>' + r.stops.map(function(x){ return '<li class="' + (x.gone ? 'gone' : '') + (x.me ? ' me' : '') + '"><time>' + x.at + '</time><span>' + esc(x.name) + (x.how ? '<small>' + x.how + '</small>' : '') + '</span></li>'; }).join('') + '</ol>' + (r.note ? '<p class="quiet">' + esc(r.note) + '</p>' : '') : '') + '</div>'; }).join('') || '<p>No bus goes there on this day.</p>') +
    '<p class="quiet busfoot">' + o.foot.map(esc).join('<br>') + '</p>';
}
