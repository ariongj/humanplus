/* Human+ — explainers (src/lib/explain.mjs): a picture that follows its steps, by scrolling on wide screens and by
   swiping on phones. Also the "inside or outside the range" slider on /rezultatet/. No storage, no requests. */
(function () {
  'use strict';
  var all = function (s, r) { return Array.prototype.slice.call(r.querySelectorAll(s)); };
  var still = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;

  all('[data-explain]', document).forEach(function (root) {
    var stage = root.querySelector('[data-explain-stage]');
    var list = root.querySelector('[data-explain-steps]');
    var steps = all('[data-explain-step]', list);
    var dots = all('[data-explain-go]', root);
    var at = 0;
    var queued = false;

    // Swiping sideways (phones) or scrolling the page (wide screens): the style sheet decides.
    function sideways() { return getComputedStyle(list).overflowX === 'auto'; }
    function show(n) {
      if (n === at) return;
      at = n;
      stage.setAttribute('data-step', n);
      steps.forEach(function (s, i) { s.classList.toggle('is-on', i + 1 === n); });
      dots.forEach(function (d, i) { if (i + 1 === n) d.setAttribute('aria-current', 'step'); else d.removeAttribute('aria-current'); });
    }
    // The step whose middle is nearest to the middle of the view.
    function pick() {
      queued = false;
      var side = sideways();
      var box = list.getBoundingClientRect();
      var mid = side ? box.left + box.width / 2 : window.innerHeight * 0.52;
      var best = 1;
      var min = Infinity;
      steps.forEach(function (s, i) {
        var r = s.getBoundingClientRect();
        var d = Math.abs((side ? r.left + r.width / 2 : r.top + r.height / 2) - mid);
        if (d < min) { min = d; best = i + 1; }
      });
      show(best);
    }
    function later() { if (!queued) { queued = true; requestAnimationFrame(pick); } }
    list.addEventListener('scroll', later, { passive: true });
    window.addEventListener('scroll', later, { passive: true });
    window.addEventListener('resize', later);

    dots.forEach(function (d, i) {
      d.addEventListener('click', function () {
        var r = steps[i].getBoundingClientRect();
        var how = still ? 'auto' : 'smooth';
        if (sideways()) {
          var b = list.getBoundingClientRect();
          list.scrollBy({ left: r.left + r.width / 2 - (b.left + b.width / 2), behavior: how });
        } else {
          window.scrollBy({ top: r.top + r.height / 2 - window.innerHeight * 0.52, behavior: how });
        }
      });
    });
    root.classList.add('is-ready');
    pick();
  });

  /* ---------- /rezultatet/: move a value through the reference range ---------- */
  all('[data-range]', document).forEach(function (box) {
    var input = box.querySelector('input');
    var out = box.querySelector('output');
    var zones = all('[data-zone]', box);
    var lo = +box.getAttribute('data-lo');
    var hi = +box.getAttribute('data-hi');
    var lang = document.documentElement.lang;
    function draw() {
      var v = +input.value;
      var zone = v < lo ? 'low' : v > hi ? 'high' : 'in';
      var text = v.toLocaleString(lang === 'en' ? 'en-GB' : 'de-DE', { minimumFractionDigits: 1, maximumFractionDigits: 1 });
      box.setAttribute('data-now', zone);
      box.style.setProperty('--at', (v - +input.min) / (+input.max - +input.min));
      out.textContent = text;
      zones.forEach(function (z) {
        var on = z.getAttribute('data-zone') === zone;
        z.classList.toggle('is-on', on);
        if (on) input.setAttribute('aria-valuetext', text + ', ' + z.querySelector('strong').textContent);
      });
    }
    input.addEventListener('input', draw);
    draw();
  });
})();
