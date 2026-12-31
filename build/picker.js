/* Whose day: the group chooser shared by /spectate and /br (spliced in after build/dayblocks.js). It asks one question with the groups as
   big blocks: tap one and it folds to that name. "Add" puts more beside it. Everything rarer (divisions, branches, lab batches, HS sections,
   keeping only some, a query of sets) waits under "More ways to choose". Every choice comes from the data itself.
   Exposes PICKER.mount(el, opts): { universe, initial, ask, query, onChange }. */
var PICKER = (function(){
'use strict';
var E = ENGINE;
var esc = E.escapeHtml;

function mount(el, opts){
  opts = opts || {};
  var universe = opts.universe || null;         // idxs a BR is limited to (their branch), or null
  var uniMask = universe ? E.maskOf(universe) : null;
  var state = { ops: (opts.initial || []).slice(), mode: 'set', open: !(opts.initial || []).length, find: '', past: [], q: [], qCur: 0, qSearch: '' };   // qCur: cursor position in the query (0 = before the first piece)   // q: the set query being built (opts.query)
  var openSections = {};
  // Advanced mode (opts.query): the set-query builder instead of the chip sections; asked for each time
  state.adv = false;

  function partOf(u){ return uniMask ? E.intersect(u.idxs, uniMask) : u.idxs; }
  function visible(u){ return partOf(u).length > 0; }
  function selection(){ return E.evalSelection(state.ops, universe); }
  function label(idxs){
    if(!idxs.length) return 'nobody yet';
    if(state.ops.length === 1 && state.ops[0].op === 'expr'){
      var solved = E.describe(idxs, universe).join(' + ');
      var raw = E.queryText(state.ops[0].tokens);
      return solved && solved !== raw ? raw + ' (= ' + solved + ')' : raw;
    }
    return E.describe(idxs, universe).join(' + ');
  }

  /* ---- set query builder (opts.query): built only with buttons; the search box just finds a set to add ---- */
  // everything works at the cursor (state.qCur), so a "(" can go in front of what is already there and a ")" after it
  function qBefore(){ return state.q[state.qCur - 1]; }
  function qAfter(){ return state.q[state.qCur]; }
  function isOperand(t){ return !!t && (t.t === 'set' || t.t === ')'); }
  function startsOperand(t){ return !!t && (t.t === 'set' || t.t === '(' || t.t === 'not'); }
  function qOpenParens(){ var n = 0; state.q.forEach(function(t){ if(t.t === '(') n++; else if(t.t === ')') n--; }); return n; }
  function qOpenBeforeCursor(){ var n = 0; state.q.slice(0, state.qCur).forEach(function(t){ if(t.t === '(') n++; else if(t.t === ')') n--; }); return n; }
  function qEndsOperand(){ return isOperand(qBefore()); }
  function qPut(list){ state.q.splice.apply(state.q, [state.qCur, 0].concat(list)); state.qCur += list.length; }
  // a set (or a "(" / "¬") placed next to another operand gets joined with ∪ on that side — visible, ⌫ removes it
  function qInsertOperandStart(tk, closesItself){
    var list = [];
    if(qEndsOperand()) list.push({ t: 'op', v: '∪' });
    list.push(tk);
    qPut(list);
    if(closesItself && startsOperand(qAfter())){ state.q.splice(state.qCur, 0, { t: 'op', v: '∪' }); }
  }
  function qInsertSet(id){ qInsertOperandStart({ t: 'set', id: id }, true); }
  // the selection follows the query by itself: whenever it is complete and valid it becomes the selection (cleared query -> nobody)
  function qChanged(){
    var r = E.queryEval(state.q, universe);
    if(!state.q.length){ if(state.ops.length){ state.ops = []; changed(); return; } render(); return; }
    if(!r.error && qOpenParens() === 0){ state.ops = [{ op: 'expr', tokens: state.q.slice() }]; changed(); return; }
    render();
  }
  function qSuggest(){
    var term = state.qSearch.trim().toLowerCase();
    var pool = E.UNITS.filter(function(u){ return u.level !== 'atom' && visible(u); });
    var list = term
      ? pool.filter(function(u){ return (u.label + ' ' + (u.sub || '') + ' ' + (u.family || '')).toLowerCase().indexOf(term) !== -1; }).slice(0, 24)
      : pool.filter(function(u){ return u.level === 'all' || u.level === 'division' || u.level === 'group' || u.level === 'branch'; });
    if(!list.length) return '<span class="muted">no set matches “' + esc(state.qSearch) + '”</span>';
    return list.map(function(u){ return '<button class="chip" data-qset="' + u.id + '">' + esc(u.label) + ' <span class="n">' + partOf(u).length + '</span></button>'; }).join('');
  }
  function qWords(tokens){
    return tokens.map(function(t){
      if(t.t === 'set'){ var u = E.UNIT_BY_ID[t.id]; return '<b>' + esc(u ? u.label : '?') + '</b>'; }
      if(t.t === 'op') return t.v === '∪' ? ' or ' : t.v === '∩' ? ' and also in ' : ' but not in ';
      if(t.t === 'not') return universe ? 'everyone in your branch except ' : 'everyone except ';
      return t.t === '(' ? '(' : ')';
    }).join('');
  }
  function queryHtml(){
    var effectiveQ = state.q.slice();
    var pendingMatch = state.qSearch.trim() ? qBestMatch(state.qSearch) : null;
    if(pendingMatch){
      if(qEndsOperand()){
        effectiveQ.splice(state.qCur, 0, { t: 'op', v: '∪' }, { t: 'set', id: pendingMatch.id });
      } else {
        effectiveQ.splice(state.qCur, 0, { t: 'set', id: pendingMatch.id });
      }
    }
    var r = E.queryEval(effectiveQ, universe), ends = isOperand(effectiveQ[effectiveQ.length - 1]), open = qOpenParens();
    var canOp = ends, canOpen = true, canClose = ends && qOpenBeforeCursor() > 0;
    // the set search lives inside the equation, at the cursor: type a name right where the set will go
    var w = state.qSearch ? (state.qSearch.length + 0.5) + 'ch' : '2px';
    var caret = '<input class="pq-search pq-inline" type="text" value="' + esc(state.qSearch) + '" autocomplete="off" autocapitalize="off" spellcheck="false" style="width:' + w + ';">';
    var expr = state.q.length
      ? (state.qCur === 0 ? caret : '<button class="pq-start" data-qat="0" title="put the cursor at the start"></button>') +
        state.q.map(function(t, i){
          var inner = t.t === 'set' ? esc((E.UNIT_BY_ID[t.id] || {}).label || '?') : (t.t === 'op' ? t.v : t.t === 'not' ? '¬' : t.t);
          return '<button class="' + (t.t === 'set' ? 'pq-tok' : 'pq-sym') + '" data-qidx="' + i + '" title="tap left or right side to place cursor">' + inner + '</button>' + (state.qCur === i + 1 ? caret : '');
        }).join('')
      : caret;
    var btn = function(attr, label, on, title){ return '<button class="btn btn-sm pq-b" ' + attr + (on ? '' : ' disabled') + ' title="' + title + '">' + label + '</button>'; };
    // unfinished is not wrong: while a set or a ")" is still to come, prompt the next step instead of flagging an error
    var pending = r.error && (/ends too early/.test(r.error) || /never closed/.test(r.error));
    var solved = r.idxs && r.idxs.length ? E.describe(r.idxs, universe).join(' + ') : 'nobody';
    var isComplex = effectiveQ.filter(function(t){ return t.t === 'set'; }).length > 1 || effectiveQ.some(function(t){ return t.t === 'not' || t.t === '('; });
    var solvedHtml = isComplex && !r.error && !pending ? ' · solves to <b>' + esc(solved) + '</b>' : '';
    var result = !effectiveQ.length ? '' : pending
      ? '<div class="pq-result">next: ' + (/never closed/.test(r.error) && ends ? 'close the bracket with )' : 'pick a set below') + '</div>'
      : r.error
      ? '<div class="pq-result pq-err">' + esc(r.error) + '</div>'
      : '<div class="pq-result"><b>' + r.idxs.length + '</b> student' + (r.idxs.length === 1 ? '' : 's') + (isComplex ? ' · solved: <b>' + esc(solved) + '</b>' : (r.idxs.length ? ' · ' + esc(solved) : '')) + '</div>';
    return '<div class="pq">' +
      '<div class="pq-hint">Build a group of students: pick a set, then choose how the next one combines with it. Brackets group parts together.</div>' +
      '<div class="pq-expr">' + expr + '</div>' +
      (state.q.length ? '<div class="pq-read">Students in ' + qWords(state.q) + solvedHtml + '</div>' : '') +
      '<div class="pq-ops">' +
        btn('data-qop="∪"', '∪ or', canOp, 'union: in either set') + btn('data-qop="∩"', '∩ and', canOp, 'intersection: in both sets') +
        btn('data-qop="−"', '− not in', canOp, 'difference: in the first, not the second') + btn('data-qop="not"', '¬ all but', canOpen, 'complement: everyone except the next set') +
        btn('data-qop="("', '(', canOpen, 'open a bracket') + btn('data-qop=")"', ')', canClose, 'close a bracket') +
        btn('data-qact="left"', '◀', state.qCur > 0, 'move the cursor left') + btn('data-qact="right"', '▶', state.qCur < state.q.length, 'move the cursor right') +
        btn('data-qact="back"', '⌫', state.qCur > 0, 'remove the piece before the cursor') + btn('data-qact="clear"', 'Clear', state.q.length, 'start over') +
      '</div>' + result +
      '<div class="chips pq-sugg">' + qSuggest() + '</div>' +
    '</div>';
  }
  function apply(op, id){
    state.past.push(state.ops.slice());
    if(op === 'set'){ state.ops = [{ op: 'add', id: id }]; state.open = false; state.find = ''; }
    else state.ops.push({ op: op, id: id });
    changed();
  }
  function changed(){ paint(); if(opts.onChange) opts.onChange(api.get()); }
  function paint(){ BLOCKS.morph(el, render); }

  function chip(u, selMask){
    var part = partOf(u);
    var inCount = 0;
    for(var i=0;i<part.length;i++) if(selMask[part[i]]) inCount++;
    var cls = inCount === part.length && part.length ? ' on' : (inCount ? ' part' : '');
    return '<button class="chip'+cls+'" data-unit="'+u.id+'" title="'+esc(u.sub || '')+'">'+esc(u.label)+
      (u.sub && u.level !== 'branch' && u.level !== 'atom' && u.level !== 'kind' ? ' <span class="sub">'+esc(u.sub)+'</span>' : '')+
      (u.level === 'kind' && u.sub ? ' <span class="sub">'+esc(u.sub)+'</span>' : '')+
      ' <span class="n">'+part.length+'</span></button>';
  }
  // The groups as blocks, each in the colour its cap has everywhere else here.
  var CAPS = ['#ffd21f', '#ff8a1f', '#ea3f2e', '#f0559b', '#8a54d6', '#3b6fe0', '#38aef0', '#12a5a0', '#35b44a', '#a5d03a', '#d9d4f2', '#4a4a66'], LIGHT = [2, 4, 5, 11];
  function big(u, i, selMask){
    var part = partOf(u), n = part.filter(function(x){ return selMask[x]; }).length, g = /^G(\d+)$/.exec(E.ROSTER[part[0]].academicGroup || ''), one = u.level === 'group' || u.level === 'bgroup', k = one && g ? (+g[1] - 1) % 12 : -1;
    var name = universe && u.level !== 'all' && one ? E.ROSTER[part[0]].academicGroup : u.label, say = universe ? '' : u.level === 'group' ? u.sub : '';
    return '<button class="wb-block' + (one ? '' : ' wide') + (n && n === part.length ? ' on' : n ? ' part' : '') + '" data-unit="' + u.id + '" style="--i:' + i + ';--c:' + (k < 0 ? '#46558f' : CAPS[k]) + ';--tk:' + (k < 0 || LIGHT.indexOf(k) >= 0 ? '#fff' : '#1c1b3a') + '"><b>' + esc(name) + '</b><small>' + (say ? esc(say) + '<br>' : '') + part.length + ' students</small></button>';
  }
  // Several names can be the very same students once limited to a BR's branch: each set is offered once, under its first name.
  function distinct(list){ var seen = {}; return list.filter(function(u){ var k = partOf(u).join(','); if(!k || seen[k]) return false; seen[k] = 1; return true; }); }
  function byLevel(l){ return E.UNITS.filter(function(u){ return u.level === l; }); }
  function bigOnes(){ return distinct(universe ? byLevel('branch').concat(byLevel('group')) : byLevel('group').concat([E.UNIT_BY_ID.all])); }
  function setOf(title, hint, units, selMask){
    units = distinct(units); if(!units.length) return '';
    return '<div class="wb-set"><b>' + esc(title) + (hint ? ' <span>' + hint + '</span>' : '') + '</b><div class="chips">' + units.map(function(u){ return chip(u, selMask); }).join('') + '</div></div>';
  }
  function choicesHtml(selMask, idxs){
    var q = state.find.trim().toLowerCase();
    if(q){
      var hit = distinct(E.UNITS.filter(function(u){ return u.level !== 'atom' && (u.label + ' ' + (u.sub || '') + ' ' + (u.family || '')).toLowerCase().indexOf(q) !== -1; }).sort(function(a, b){ return (b.label.toLowerCase().indexOf(q) === 0) - (a.label.toLowerCase().indexOf(q) === 0); })).slice(0, 30);
      return hit.length ? '<div class="chips">' + hit.map(function(u){ return chip(u, selMask); }).join('') + '</div>' : '<p class="bk-says">No group matches that.</p>';
    }
    var fam = {}; E.KINDS.forEach(function(k){ (fam[k.family] = fam[k.family] || []).push(k); });
    return '<div class="wb-grid">' + bigOnes().map(function(u, i){ return big(u, i, selMask); }).join('') + '</div>' +
      '<details class="wb-more" data-sec="more"' + (openSections.more ? ' open' : '') + '><summary>More ways to choose</summary>' +
        (idxs.length ? setOf('Part of who is picked', '', distinct(E.subsetsOf(idxs, universe)).slice(0, 14), selMask) : '') +
        (universe ? '' : setOf('Divisions', '', byLevel('division'), selMask) + setOf('Branches', '', byLevel('branch'), selMask) + setOf('One branch of a shared group', '', byLevel('bgroup'), selMask)) +
        Object.keys(fam).map(function(f){ return setOf(f, '', fam[f], selMask); }).join('') +
        setOf('Smallest blocks', 'as finely as the timetable splits students', E.ATOMS, selMask) +
        (opts.query ? '<button class="btn btn-sm" data-act="adv">Combine groups with and, or, not</button>' : '') +
      '</details>';
  }
  function countSay(n){ return n + ' student' + (n === 1 ? '' : 's'); }
  function sumHtml(n, name){ return '<b class="wb-name">' + esc(n ? name : 'Nobody yet') + '</b><span><span class="pk-count">' + n + '</span> student' + (n === 1 ? '' : 's') + '</span>'; }

  function focusInput(){
    var inp = el.querySelector('.pq-inline');
    if(inp){
      try {
        inp.focus({ preventScroll: true });
        if(typeof inp.setSelectionRange === 'function'){
          var len = (inp.value || '').length;
          inp.setSelectionRange(len, len);
        }
      } catch(x){ inp.focus(); }
    }
  }

  function render(){
    var curInp = state.adv && el.querySelector('.pq-inline'), hadFocus = !!curInp && document.activeElement === curInp;
    var idxs = selection(), selMask = E.maskOf(idxs), some = idxs.length > 0, open = state.open || !some, plain = state.ops.length > 1 && state.ops.every(function(o){ return o.op === 'add'; });
    var still = render.was === open; render.was = open;   // the blocks drop in when the chooser opens, not at every tap
    el.innerHTML = '<div class="wb' + (still ? ' wb-still' : '') + '"><div class="wb-bar">' +
      (!some && !state.adv ? '<h2 class="wb-ask">' + esc(opts.ask || 'Whose day?') + '</h2>'
        : plain ? '<div class="wb-pills">' + state.ops.map(function(o, i){ var u = E.UNIT_BY_ID[o.id]; return '<button class="wb-pill" data-drop="' + i + '" aria-label="Take out ' + esc(u.label) + '">' + esc(u.label) + '<span>&#10005;</span></button>'; }).join('') + '</div><span class="bk-says" style="margin:0">' + countSay(idxs.length) + '</span>'
        : '<div class="pk-summary">' + sumHtml(idxs.length, some ? label(idxs) : '') + '</div>') +
      (!some ? '' : open ? '<button class="btn btn-sm btn-primary" data-act="done">Done</button>' : '<button class="btn btn-sm" data-act="change">Change</button><button class="btn btn-sm" data-act="more">+ Add</button>') + '</div>' +
      (!open ? '' : '<div class="wb-open">' + (state.adv ? '<div class="wb-how"><button class="btn btn-sm" data-act="adv">Back to the groups</button></div>' + queryHtml() :
        (some ? '<div class="seg wb-how">' + [['set', 'Switch to'], ['add', 'Add'], ['narrow', 'Keep only'], ['remove', 'Take out']].map(function(m){ return '<button data-mode="' + m[0] + '" class="' + (state.mode === m[0] ? 'on' : '') + '">' + m[1] + '</button>'; }).join('') + '</div>' : '') +
        '<input class="input wb-find" type="search" placeholder="Find a group: CSE, G4, HS110, NSO" autocomplete="off" value="' + esc(state.find) + '"><div class="wb-list">' + choicesHtml(selMask, idxs) + '</div>') + '</div>') + '</div>';
    if(hadFocus) focusInput();
  }

  var OP_WORDS = { 'in': 1, 'and': 1, 'or': 1, 'not': 1, 'minus': 1, 'plus': 1, 'except': 1, 'also': 1, 'of': 1, 'from': 1, 'students': 1 };

  function qBestMatch(term){
    term = (term || '').trim().toLowerCase();
    if(!term || OP_WORDS[term]) return null;
    if(term === 'all' || term === '*' || term === 'everyone') return E.UNIT_BY_ID['all'];
    var pool = E.UNITS.filter(function(u){ return u.level !== 'atom' && visible(u); });
    // Exact label match (e.g. "g2", "d1", "nso", "hs111", "cse", "aide")
    var exact = pool.find(function(u){ return u.label.toLowerCase() === term; });
    if(exact) return exact;
    // Match ID suffix (e.g. "grp:G2" -> "g2", "br:CSE" -> "cse", "br:MCB" -> "mcb")
    var idMatch = pool.find(function(u){
      var idParts = u.id.toLowerCase().split(':');
      return idParts[idParts.length - 1] === term;
    });
    if(idMatch) return idMatch;
    // Common synonyms
    if(term === 'mnc') return E.UNIT_BY_ID['br:MCB'];
    if(term === 'aide') return E.UNIT_BY_ID['br:AIDE'];
    return null;
  }

  function parseTextToTokens(raw){
    var s = raw.replace(/\b(and\s+)?also(\s+in)?\b/gi, ' & ')
               .replace(/\bnot\s+in\b/gi, ' - ')
               .replace(/\ball\s+but\b/gi, ' ! ')
               .replace(/\bexcept\b/gi, ' - ')
               .replace(/\bminus\b/gi, ' - ')
               .replace(/\bplus\b/gi, ' + ')
               .replace(/\bor\b/gi, ' + ')
               .replace(/\bin\b/gi, ' & ')
               .replace(/\band\b/gi, ' & ')
               .replace(/\bnot\b/gi, ' ! ')
               .replace(/\b(all|everyone)\b/gi, ' * ');

    var regex = /\(|\)|\+|&|\-|!|\*|[a-zA-Z0-9·_:]+/g;
    var m;
    var tokens = [];
    var trailing = '';
    var allMatches = [];
    while((m = regex.exec(s)) !== null){
      allMatches.push({ tok: m[0], end: regex.lastIndex });
    }

    for(var i=0; i<allMatches.length; i++){
      var tok = allMatches[i].tok;
      if(tok === '(') tokens.push({ t: '(' });
      else if(tok === ')') tokens.push({ t: ')' });
      else if(tok === '+' || tok === '∪') tokens.push({ t: 'op', v: '∪' });
      else if(tok === '&' || tok === '∩') tokens.push({ t: 'op', v: '∩' });
      else if(tok === '-' || tok === '−') tokens.push({ t: 'op', v: '−' });
      else if(tok === '!' || tok === '¬') tokens.push({ t: 'not' });
      else if(tok === '*') tokens.push({ t: 'set', id: 'all' });
      else {
        var match = qBestMatch(tok);
        if(match){
          tokens.push({ t: 'set', id: match.id });
        } else {
          trailing = tok;
        }
      }
    }
    return { tokens: tokens, trailing: trailing };
  }

  function handleOpChar(char, pendingSearch){
    var term = typeof pendingSearch === 'string' ? pendingSearch : state.qSearch;
    if(term && term.trim()){
      var match = qBestMatch(term);
      if(match){
        qInsertSet(match.id);
      }
      state.qSearch = '';
    }
    var curInp = el.querySelector('.pq-inline');
    if(curInp){ curInp.value = ''; curInp.style.width = '2px'; }
    if(char === '*'){
      qInsertSet('all');
    } else if(char === '!'){
      qInsertOperandStart({ t: 'not' }, false);
    } else if(char === '+' || char === '|' || char === '∪'){
      if(qEndsOperand()){
        qPut([{ t: 'op', v: '∪' }]);
      } else if(state.qCur > 0 && state.q[state.qCur - 1] && state.q[state.qCur - 1].t === 'op'){
        state.q[state.qCur - 1].v = '∪';
      }
    } else if(char === '&' || char === '∩'){
      if(qEndsOperand()){
        qPut([{ t: 'op', v: '∩' }]);
      } else if(state.qCur > 0 && state.q[state.qCur - 1] && state.q[state.qCur - 1].t === 'op'){
        state.q[state.qCur - 1].v = '∩';
      }
    } else if(char === '-' || char === '−'){
      if(qEndsOperand()){
        qPut([{ t: 'op', v: '−' }]);
      } else {
        qInsertOperandStart({ t: 'not' }, false);
      }
    } else if(char === '('){
      qInsertOperandStart({ t: '(' }, false);
    } else if(char === ')'){
      if(qOpenBeforeCursor() > 0 && qEndsOperand()){
        qPut([{ t: ')' }]);
        if(startsOperand(qAfter())) state.q.splice(state.qCur, 0, { t: 'op', v: '∪' });
      }
    }
    state.qSearch = '';
    qChanged();
    focusInput();
  }

  var lastHandled = { t: 0, k: '' };
  function guardedOp(char, pending){
    var now = Date.now();
    if(lastHandled.k === char && (now - lastHandled.t) < 60) return;
    lastHandled = { t: now, k: char };
    handleOpChar(char, pending);
  }

  function updateQueryDisplay(){
    var effectiveQ = state.q.slice();
    var pendingMatch = state.qSearch.trim() ? qBestMatch(state.qSearch) : null;
    if(pendingMatch){
      if(qEndsOperand()){
        effectiveQ.splice(state.qCur, 0, { t: 'op', v: '∪' }, { t: 'set', id: pendingMatch.id });
      } else {
        effectiveQ.splice(state.qCur, 0, { t: 'set', id: pendingMatch.id });
      }
    }
    var r = E.queryEval(effectiveQ, universe);
    var ends = isOperand(effectiveQ[effectiveQ.length - 1]);
    var canOp = ends, canOpen = true, canClose = ends && qOpenBeforeCursor() > 0;

    if(!r.error && qOpenParens() === 0){
      state.ops = effectiveQ.length ? [{ op: 'expr', tokens: effectiveQ.slice() }] : [];
      if(opts.onChange) opts.onChange(api.get());
    } else if(!state.q.length && !pendingMatch){
      if(state.ops.length){
        state.ops = [];
        if(opts.onChange) opts.onChange(api.get());
      }
    }

    var resEl = el.querySelector('.pq-result');
    if(resEl){
      var isComp = effectiveQ.filter(function(t){ return t.t === 'set'; }).length > 1 || effectiveQ.some(function(t){ return t.t === 'not' || t.t === '('; });
      var solvedStr = r.idxs && r.idxs.length ? E.describe(r.idxs, universe).join(' + ') : 'nobody';
      var pend = r.error && (/ends too early/.test(r.error) || /never closed/.test(r.error));
      if(pend){
        resEl.className = 'pq-result';
        resEl.innerHTML = 'next: ' + (/never closed/.test(r.error) && ends ? 'close the bracket with )' : 'pick a set below');
      } else if(r.error){
        resEl.className = 'pq-result pq-err';
        resEl.textContent = r.error;
      } else {
        resEl.className = 'pq-result';
        resEl.innerHTML = '<b>' + r.idxs.length + '</b> student' + (r.idxs.length === 1 ? '' : 's') + (isComp ? ' · solved: <b>' + esc(solvedStr) + '</b>' : (r.idxs.length ? ' · ' + esc(solvedStr) : ''));
      }
    }

    var sumEl = el.querySelector('.pk-summary');
    if(sumEl){
      if(!r.error && qOpenParens() === 0 && effectiveQ.length){
        var slv = r.idxs && r.idxs.length ? E.describe(r.idxs, universe).join(' + ') : 'nobody';
        var rawT = E.queryText(effectiveQ);
        var lbl = slv && slv !== rawT ? rawT + ' (= ' + slv + ')' : rawT;
        sumEl.innerHTML = sumHtml(r.idxs.length, lbl);
      } else if(!state.q.length && !pendingMatch){
        sumEl.innerHTML = sumHtml(0, '');
      }
    }

    var readEl = el.querySelector('.pq-read');
    if(readEl){
      if(state.q.length){
        var isCompR = state.q.filter(function(t){ return t.t === 'set'; }).length > 1 || state.q.some(function(t){ return t.t === 'not' || t.t === '('; });
        var slvR = r.idxs && r.idxs.length ? E.describe(r.idxs, universe).join(' + ') : 'nobody';
        var pendR = r.error && (/ends too early/.test(r.error) || /never closed/.test(r.error));
        var solvedHtmlR = isCompR && !r.error && !pendR ? ' · solves to <b>' + esc(slvR) + '</b>' : '';
        readEl.innerHTML = 'Students in ' + qWords(state.q) + solvedHtmlR;
        readEl.style.display = '';
      } else {
        readEl.style.display = 'none';
      }
    }

    var ops = el.querySelector('.pq-ops');
    if(ops){
      var setDis = function(sel, on){ var b = ops.querySelector(sel); if(b) b.disabled = !on; };
      setDis('[data-qop="∪"]', canOp);
      setDis('[data-qop="∩"]', canOp);
      setDis('[data-qop="−"]', canOp);
      setDis('[data-qop="not"]', canOpen);
      setDis('[data-qop="("]', canOpen);
      setDis('[data-qop=")"]', canClose);
      setDis('[data-qact="left"]', state.qCur > 0);
      setDis('[data-qact="right"]', state.qCur < state.q.length);
      setDis('[data-qact="back"]', state.qCur > 0);
      setDis('[data-qact="clear"]', state.q.length > 0);
    }

    var box = el.querySelector('.pq-sugg');
    if(box) box.innerHTML = qSuggest();
  }

  var lastDeleteTime = 0;
  function deleteTokenBeforeInput(){
    var now = Date.now();
    if(now - lastDeleteTime < 15) return;
    lastDeleteTime = now;

    if(state.qCur <= 0) return;
    state.q.splice(state.qCur - 1, 1);
    state.qCur--;

    var inp = el.querySelector('.pq-inline');
    if(!inp){ qChanged(); return; }

    var prevNode = inp.previousElementSibling;
    if(prevNode && !prevNode.classList.contains('pq-start')){
      prevNode.remove();
    }
    var exprEl = el.querySelector('.pq-expr');
    if(exprEl){
      var btns = exprEl.querySelectorAll('button[data-qidx]');
      for(var i=0; i<btns.length; i++){ btns[i].setAttribute('data-qidx', i); }
    }
    updateQueryDisplay();
  }

  function preventBlur(e){
    if(e.target.classList && e.target.classList.contains('pq-search')) return;
    var btn = e.target.closest && e.target.closest('.pq-sugg button, .pq-ops button, .pq-expr button, .pq-expr, .pq-start');
    if(btn){
      e.preventDefault();
    }
  }
  el.addEventListener('pointerdown', preventBlur);
  el.addEventListener('mousedown', preventBlur);

  el.addEventListener('click', function(e){
    // a click in the query box but not on a piece (the empty space after it) puts the cursor at the end, like a text field
    var box = e.target.closest && e.target.closest('.pq-expr');
    if(box && !e.target.closest('button')){
      if(e.target.classList && e.target.classList.contains('pq-search')) return;   // typing in the inline search
      state.qCur = state.q.length; render(); focusInput(); return;
    }
    var t = e.target.closest && e.target.closest('button');
    if(!t || !el.contains(t)) return;
    if(t.hasAttribute('data-mode')){ state.mode = t.getAttribute('data-mode'); render(); return; }
    if(t.hasAttribute('data-drop')){ state.past.push(state.ops.slice()); state.ops.splice(+t.getAttribute('data-drop'), 1); changed(); return; }
    if(t.hasAttribute('data-qset')){ qInsertSet(t.getAttribute('data-qset')); state.qSearch = ''; qChanged(); focusInput(); return; }
    if(t.hasAttribute('data-qop')){
      var v = t.getAttribute('data-qop');
      if(v === '(' || v === 'not') qInsertOperandStart(v === 'not' ? { t: 'not' } : { t: '(' }, false);
      else if(v === ')'){ qPut([{ t: ')' }]); if(startsOperand(qAfter())) state.q.splice(state.qCur, 0, { t: 'op', v: '∪' }); }
      else qPut([{ t: 'op', v: v }]);
      qChanged(); focusInput(); return;
    }
    var qa = t.getAttribute('data-qact');
    if(t.hasAttribute('data-qidx')){
      var idx = +t.getAttribute('data-qidx');
      var rect = t.getBoundingClientRect();
      var isLeft = false;
      if(typeof e.clientX === 'number' && e.clientX > 0 && rect.width > 0){
        var mid = rect.left + rect.width / 2;
        isLeft = (e.clientX < mid);
      }
      state.qCur = isLeft ? idx : (idx + 1);
      render();
      focusInput();
      return;
    }
    if(t.hasAttribute('data-qat')){
      state.qCur = Math.max(0, Math.min(state.q.length, +t.getAttribute('data-qat')));
      render();
      focusInput();
      return;
    }
    if(qa === 'left'){ if(state.qCur > 0) state.qCur--; render(); focusInput(); return; }
    if(qa === 'right'){ if(state.qCur < state.q.length) state.qCur++; render(); focusInput(); return; }
    if(qa === 'back'){ deleteTokenBeforeInput(); return; }
    if(qa === 'clear'){ state.q = []; state.qCur = 0; qChanged(); focusInput(); return; }
    var act = t.getAttribute('data-act');
    if(act === 'adv'){ state.adv = !state.adv; if(!state.adv){ state.q = []; state.qCur = 0; state.qSearch = ''; } paint(); if(state.adv) focusInput(); return; }
    if(act === 'change' || act === 'more'){ state.mode = act === 'more' ? 'add' : 'set'; state.open = true; state.find = ''; paint(); return; }
    if(act === 'done'){ state.open = false; state.adv = false; state.find = ''; paint(); return; }
    var id = t.getAttribute('data-unit');
    if(!id) return;
    var mode = state.mode;
    // In Add mode, tapping a chip that's already fully in takes it back out — a plain toggle.
    if(mode === 'add' && t.classList.contains('on')) mode = 'remove';
    if(!state.ops.length) mode = 'set';
    apply(mode, id);
  });
  // the set search only refreshes its own suggestions (a full re-render would drop the keyboard focus)
  el.addEventListener('input', function(e){
    if(e.target.classList && e.target.classList.contains('wb-find')){ state.find = e.target.value; var now = selection(); el.querySelector('.wb-list').innerHTML = choicesHtml(E.maskOf(now), now); return; }
    if(!e.target.classList || !e.target.classList.contains('pq-search')) return;
    var val = e.target.value;
    var hasOp = /[+&*!(\)\-∪∩−¬]/.test(val) || /\b(in|and|or|not|minus|plus|except|all|everyone|also)\b/i.test(val);
    if(hasOp){
      var parsed = parseTextToTokens(val);
      if(parsed.tokens.length){
        qPut(parsed.tokens);
        state.qSearch = parsed.trailing;
        e.target.value = parsed.trailing;
        e.target.style.width = parsed.trailing ? (parsed.trailing.length + 0.5) + 'ch' : '2px';
        qChanged();
        focusInput();
        return;
      }
    }
    // Space after a valid set name immediately turns it into a pill
    if(/\s+$/.test(val)){
      var trimmed = val.trim();
      var match = qBestMatch(trimmed);
      if(match){
        qInsertSet(match.id);
        state.qSearch = '';
        e.target.value = '';
        e.target.style.width = '2px';
        qChanged();
        focusInput();
        return;
      }
    }
    state.qSearch = val;
    e.target.style.width = val ? (val.length + 0.5) + 'ch' : '2px';
    updateQueryDisplay();
  });
  el.addEventListener('focusout', function(e){
    if(!e.target.classList || !e.target.classList.contains('pq-search')) return;
    var val = (e.target.value || state.qSearch || '').trim();
    if(val){
      var match = qBestMatch(val);
      if(match){
        qInsertSet(match.id);
        state.qSearch = '';
        e.target.value = '';
        e.target.style.width = '2px';
        qChanged();
      }
    }
  });
  el.addEventListener('beforeinput', function(e){
    if(!e.target.classList || !e.target.classList.contains('pq-search')) return;
    if(e.inputType === 'deleteContentBackward' && !e.target.value && state.qCur > 0){
      e.preventDefault();
      deleteTokenBeforeInput();
      return;
    }
    var d = e.data;
    if(d && (d === '+' || d === '&' || d === '-' || d === '*' || d === '!' || d === '(' || d === ')')){
      e.preventDefault();
      var pending = e.target.value;
      e.target.value = '';
      guardedOp(d, pending);
      return;
    }
  });
  el.addEventListener('keydown', function(e){
    if(!e.target.classList || !e.target.classList.contains('pq-search')) return;
    if(e.key === 'Enter'){
      e.preventDefault();
      var val = (e.target.value || state.qSearch).trim();
      if(val){
        var parsed = parseTextToTokens(val);
        if(parsed.tokens.length){
          qPut(parsed.tokens);
          state.qSearch = parsed.trailing;
          e.target.value = parsed.trailing;
          qChanged();
          focusInput();
          return;
        }
        var match = qBestMatch(val);
        if(match){
          qInsertSet(match.id);
          state.qSearch = '';
          e.target.value = '';
          e.target.style.width = '2px';
          qChanged();
          focusInput();
          return;
        }
      }
      return;
    }
    if((e.key === 'Backspace' || e.keyCode === 8) && !e.target.value && state.qCur > 0){
      e.preventDefault();
      deleteTokenBeforeInput();
      return;
    }
    if(e.key === 'ArrowLeft' && !e.target.value && state.qCur > 0){
      e.preventDefault();
      state.qCur--;
      render();
      focusInput();
      return;
    }
    if(e.key === 'ArrowRight' && !e.target.value && state.qCur < state.q.length){
      e.preventDefault();
      state.qCur++;
      render();
      focusInput();
      return;
    }
    var ch = e.key;
    if(ch === '+' || ch === '&' || ch === '-' || ch === '*' || ch === '!' || ch === '(' || ch === ')'){
      e.preventDefault();
      var pending = e.target.value;
      e.target.value = '';
      guardedOp(ch, pending);
      return;
    }
  });
  el.addEventListener('toggle', function(e){
    var d = e.target;
    if(d && d.getAttribute && d.getAttribute('data-sec')) openSections[d.getAttribute('data-sec')] = d.open;
  }, true);

  var api = {
    get: function(){ var idxs = selection(); return { ops: state.ops.slice(), idxs: idxs, label: label(idxs) }; },
    set: function(ops){ state.past.push(state.ops.slice()); state.ops = ops.slice(); state.open = !ops.length; state.adv = false; changed(); },
    refresh: render
  };
  render();
  return api;
}

return { mount: mount };
})();
