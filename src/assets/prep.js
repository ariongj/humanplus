/* Human+ — "Plani juaj" on /pergatitja/: chosen tests + time of the visit → the steps of the preparation.
   Texts and tests come from #hp-plan (src/lib/prep-plan.mjs). Nothing is sent or stored; "Lista ime" is only read. */
(function () {
  'use strict';

  function init() {
    var form = document.querySelector('[data-plan]');
    var dataEl = document.getElementById('hp-plan');
    var HP = window.HP;
    if (!form || !dataEl || !HP) return;
    var D = JSON.parse(dataEl.textContent);
    var T = D.t;
    var $ = function (s) { return document.querySelector(s); };
    var chips = $('[data-plan-chips]');
    var search = $('#plan-q');
    var found = $('[data-plan-found]');
    var range = $('#plan-t');
    var clock = $('[data-plan-clock]');
    var path = $('[data-plan-path]');
    var fast = $('[data-plan-fast]');
    var add = $('[data-plan-actions] [data-add-panel]');
    var useEl = document.querySelector('use[href*="icons.svg"]');
    var SPRITE = useEl ? useEl.getAttribute('href').split('#')[0] : '';
    var FASTING = ['fasting', 'ogtt'];
    var FROM = 18 * 60; // the strip starts at 18:00 the evening before
    var plain = ''; // the plan as text, for "copy"

    function el(tag, cls, text) {
      var e = document.createElement(tag);
      if (cls) e.className = cls;
      if (text != null) e.textContent = text;
      return e;
    }
    function svg(name, size) {
      var NS = 'http://www.w3.org/2000/svg';
      var s = document.createElementNS(NS, 'svg');
      s.setAttribute('class', 'i i-s');
      s.setAttribute('width', size);
      s.setAttribute('height', size);
      s.setAttribute('aria-hidden', 'true');
      var u = document.createElementNS(NS, 'use');
      u.setAttribute('href', SPRITE + '#' + name);
      s.appendChild(u);
      return s;
    }
    function hm(min) {
      var m = (min + 1440) % 1440;
      return ('0' + Math.floor(m / 60)).slice(-2) + ':' + ('0' + (m % 60)).slice(-2);
    }
    function boxes() { return Array.prototype.slice.call(chips.querySelectorAll('input')); }
    function chosen() { return boxes().filter(function (b) { return b.checked; }).map(function (b) { return b.value; }); }

    /** Ticks a test; one that is not among the buttons gets its own. */
    function pick(id) {
      if (!D.tests[id]) return;
      var box = boxes().filter(function (b) { return b.value === id; })[0];
      if (!box) {
        var lab = el('label', 'finder-chip');
        box = el('input');
        box.type = 'checkbox';
        box.name = 'a';
        box.value = id;
        var sp = el('span');
        sp.appendChild(svg('check', 16));
        sp.appendChild(document.createTextNode(D.tests[id][0]));
        lab.appendChild(box);
        lab.appendChild(sp);
        chips.appendChild(lab);
      }
      box.checked = true;
    }

    /* ---------- the steps ---------- */
    function plan(ids, at) {
      var by = {};
      ids.forEach(function (id) { var k = D.tests[id][2]; (by[k] = by[k] || []).push(D.tests[id][0]); });
      var names = function (keys) {
        var out = [];
        keys.forEach(function (k) { (by[k] || []).forEach(function (n) { if (out.indexOf(n) === -1) out.push(n); }); });
        return out;
      };
      var any = function (keys) { return keys.some(function (k) { return by[k]; }); };
      var steps = [];
      var step = function (icon, title, lines) { if (lines.length) steps.push({ icon: icon, title: title, lines: lines }); };
      // [text, the tests it is for] — the tests are named only when it does not apply to all of them
      var line = function (text, keys) { var n = keys ? names(keys) : []; return [text, n.length && n.length < ids.length ? n : null]; };

      step('calendar-days', T.before, ['cycle', 'culture', 'psa', 'vaginal'].filter(function (k) { return by[k]; }).map(function (k) { return line(D.prep[k][1], [k]); }));
      if (any(['fasting', 'ogtt', 'morning', 'rest'])) step('leaf', T.eve, [line(T.eve_d)]);
      var hungry = any(FASTING);
      if (hungry) step('utensils-crossed', HP.fmt(T.last, { a: hm(at - 720), b: hm(at - 480) }), [line(T.last_d, FASTING), line(T.last_care)]);

      var am = [];
      if (hungry) am.push(line(T.fast_m, FASTING));
      if (by.morning && !hungry) am.push(line(D.prep.morning[1], ['morning']));
      ['urine', 'stool', 'swab'].forEach(function (k) { if (by[k]) am.push(line(D.prep[k][1], [k])); });
      if (any(['fasting', 'ogtt', 'morning', 'rest', 'cycle', 'psa', 'culture', 'swab'])) am.push(line(T.meds));
      step('sunrise', T.morning, am);

      var there = [];
      if (Object.keys(by).length === 1 && by.none) there.push(line(D.prep.none[1]));
      else if (by.none) there.push(line(D.prep.none[1], ['none']));
      if (by.rest) {
        there.push(line(T.rest, ['rest']));
        if (at > 540) there.push(line(T.rest_late, ['rest']));
      }
      if (by.ogtt) there.push(line(HP.fmt(T.ogtt, { end: hm(at + 120) }), ['ogtt']));
      if (any(['urine', 'stool'])) there.push(line(T.home, ['urine', 'stool']));
      there.push(line(T.bring));
      step('building-2', HP.fmt(T.there, { t: hm(at) }), there);
      return { steps: steps, hungry: hungry };
    }

    function render() {
      var ids = chosen();
      var at = +range.value;
      var time = hm(at);
      clock.textContent = time;
      range.setAttribute('aria-valuetext', time);
      range.style.setProperty('--at', ((at - range.min) / (range.max - range.min)) * 100 + '%');
      var opens = D.sat.split(':');
      $('[data-plan-sat]').textContent = D.sat && at < +opens[0] * 60 + +opens[1] ? HP.fmt(T.sat, { t: D.sat }) : '';

      $('[data-plan-empty]').hidden = ids.length > 0;
      $('[data-plan-actions]').hidden = !ids.length;
      path.textContent = '';
      if (!ids.length) { fast.hidden = true; return; }

      var p = plan(ids, at);
      fast.hidden = !p.hungry;
      if (p.hungry) {
        // minutes since 18:00 the evening before, as a share of the strip (it ends one hour after the visit)
        var all = 1440 - FROM + at + 60;
        var pos = function (min) { return ((1440 - FROM + min) / all) * 100 + '%'; };
        fast.style.setProperty('--a', pos(at - 720));
        fast.style.setProperty('--b', pos(at - 480));
        fast.style.setProperty('--t', pos(at));
        $('[data-fast-a]').textContent = hm(at - 720);
        $('[data-fast-b]').textContent = hm(at - 480);
        $('[data-fast-t]').textContent = time;
        fast.setAttribute('aria-label', HP.fmt(T.strip, { a: hm(at - 720), b: hm(at - 480), t: time }));
      }
      var text = [T.plan + ' (Human+)', ids.map(function (id) { return D.tests[id][0]; }).join(', ')];
      p.steps.forEach(function (s) {
        var li = el('li');
        var tile = el('span', 'tile tile-brand');
        tile.appendChild(svg(s.icon, 22));
        li.appendChild(tile);
        var box = el('div');
        box.appendChild(el('h4', null, s.title));
        text.push('', s.title);
        s.lines.forEach(function (l) {
          var para = el('p');
          if (l[1]) { para.appendChild(el('strong', null, l[1].join(', ') + ': ')); }
          para.appendChild(document.createTextNode(l[0]));
          box.appendChild(para);
          text.push('- ' + (l[1] ? l[1].join(', ') + ': ' : '') + l[0]);
        });
        li.appendChild(box);
        path.appendChild(li);
      });
      text.push('', T.note);
      plain = text.join('\n');
      add.setAttribute('data-add-panel', ids.join(','));
      HP.sync();
    }

    var said;
    function announce() {
      clearTimeout(said);
      said = setTimeout(function () {
        var ids = chosen();
        $('[data-plan-status]').textContent = ids.length ? HP.fmt(T.status, { list: ids.map(function (id) { return D.tests[id][0]; }).join(', '), t: clock.textContent }) : '';
      }, 500);
    }

    /* ---------- search for a test that is not among the buttons ---------- */
    function look() {
      var ws = HP.fold(search.value).split(' ').filter(Boolean);
      found.textContent = '';
      if (!ws.length) return;
      var taken = chosen();
      var hits = Object.keys(D.tests).filter(function (id) {
        var hay = ' ' + D.tests[id][3] + ' ';
        return taken.indexOf(id) === -1 && ws.every(function (w) { return hay.indexOf(' ' + w) !== -1; });
      }).slice(0, 6);
      hits.forEach(function (id) {
        var b = el('button', 'plan-hit');
        b.type = 'button';
        b.appendChild(svg('plus', 16));
        b.appendChild(document.createTextNode(D.tests[id][1]));
        b.addEventListener('click', function () { pick(id); search.value = ''; found.textContent = ''; render(); announce(); search.focus(); });
        found.appendChild(b);
      });
      if (!hits.length) {
        var none = el('p', 'plan-none', T.none + ' ');
        var a = el('a', null, T.none_link);
        a.href = D.cat + '?q=' + encodeURIComponent(search.value.trim());
        none.appendChild(a);
        found.appendChild(none);
      }
    }
    var timer;
    search.addEventListener('input', function () { clearTimeout(timer); timer = setTimeout(look, 120); });
    search.addEventListener('keydown', function (e) {
      if (e.key !== 'Enter') return;
      e.preventDefault();
      look();
      var b = found.querySelector('button');
      if (b) b.click();
    });
    form.addEventListener('submit', function (e) { e.preventDefault(); });
    form.addEventListener('change', function (e) { if (e.target !== search) { render(); announce(); } });
    range.addEventListener('input', render);
    $('[data-plan-copy]').addEventListener('click', function () { HP.copy(plain).then(function () { HP.toast(T.copied); }); });

    /* ---------- start: ?analiza=<test>,<test> or the tests on "Lista ime" ---------- */
    var asked = (new URLSearchParams(location.search).get('analiza') || '').split(',').filter(function (id) { return D.tests[id]; });
    if (asked.length) asked.forEach(pick);
    else {
      var own = {};
      Object.keys(D.tests).forEach(function (id) { own[id] = id; if (D.tests[id][4]) own[D.tests[id][4]] = id; });
      var listed = HP.list().map(function (id) { return own[id]; }).filter(Boolean);
      listed.forEach(pick);
      $('[data-plan-from]').hidden = !listed.length;
    }
    render();
  }

  // Deferred scripts run in document order, so this one runs before site.js has set window.HP.
  if (document.readyState === 'complete') init();
  else document.addEventListener('DOMContentLoaded', init);
})();
