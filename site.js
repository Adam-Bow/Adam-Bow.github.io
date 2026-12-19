(function () {
  var NS = 'http://www.w3.org/2000/svg';
  var page = document.querySelector('.page');
  var rail = document.querySelector('.rail');
  var svg = document.getElementById('trace');
  var base = document.getElementById('trace-base');
  var drawn = document.getElementById('trace-drawn');
  var nodesG = document.getElementById('nodes');
  var head = document.getElementById('head');
  var header = document.getElementById('site-header');
  var sections = Array.prototype.slice.call(document.querySelectorAll('[data-node]'));

  var WAVELENGTH = 120; // page height, in px, for one cycle of the trace
  var total = 0, height = 0, cx = 24, amp = 8, nodes = [];

  function wave(y) { return cx + amp * Math.sin((y / WAVELENGTH) * 2 * Math.PI); }

  function layout() {
    var r = rail.getBoundingClientRect();
    var top = page.getBoundingClientRect().top + window.scrollY;
    height = page.offsetHeight;
    cx = r.width / 2;
    amp = Math.max(3, Math.min(8, r.width / 2 - 10));
    svg.setAttribute('viewBox', '0 0 ' + r.width + ' ' + height);
    svg.setAttribute('preserveAspectRatio', 'none');

    var d = 'M ' + wave(0).toFixed(1) + ' 0';
    for (var y = 6; y <= height; y += 6) d += ' L ' + wave(y).toFixed(1) + ' ' + y;
    base.setAttribute('d', d);
    drawn.setAttribute('d', d);
    total = drawn.getTotalLength();
    drawn.style.strokeDasharray = total + ' ' + total;

    nodesG.textContent = '';
    nodes = sections.map(function (s) {
      var y = s.getBoundingClientRect().top + window.scrollY - top + 10;
      var c = document.createElementNS(NS, 'circle');
      c.setAttribute('class', 'node-dot');
      c.setAttribute('r', '7');
      c.setAttribute('cx', wave(y).toFixed(1));
      c.setAttribute('cy', y);
      nodesG.appendChild(c);
      return { el: c, y: y };
    });
    update();
  }

  function update() {
    var y0 = window.scrollY;
    // The head sits about a third of the way down the window at the top and reaches the bottom edge at the very end, so the last node always lights.
    var max = Math.max(1, height - window.innerHeight);
    var p = Math.min(1, Math.max(0, y0 / max));
    var headY = Math.min(height, Math.max(0, y0 + window.innerHeight * (0.35 + 0.65 * p)));
    var frac = height ? headY / height : 0;
    drawn.style.strokeDashoffset = total * (1 - frac);
    var pt = drawn.getPointAtLength(total * frac);
    head.setAttribute('cx', pt.x);
    head.setAttribute('cy', pt.y);
    nodes.forEach(function (n) { n.el.classList.toggle('on', headY >= n.y); });
    header.classList.toggle('scrolled', y0 > 8);
  }

  var queued = false;
  window.addEventListener('scroll', function () {
    if (queued) return;
    queued = true;
    requestAnimationFrame(function () { queued = false; update(); });
  }, { passive: true });

  var lastH = 0, lastW = 0;
  new ResizeObserver(function () {
    var h = page.offsetHeight, w = window.innerWidth;
    if (h !== lastH || w !== lastW) { lastH = h; lastW = w; layout(); }
  }).observe(page);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(layout);
  layout();

  // Projects: each row opens and closes on its own
  Array.prototype.forEach.call(document.querySelectorAll('.p-head'), function (btn) {
    btn.addEventListener('click', function () {
      var open = btn.getAttribute('aria-expanded') === 'true';
      btn.setAttribute('aria-expanded', String(!open));
      btn.closest('.project').classList.toggle('open', !open);
    });
  });

  // Theme: follows the device until the visitor picks one
  var root = document.documentElement;
  document.getElementById('theme').addEventListener('click', function () {
    var attr = root.getAttribute('data-theme');
    var dark = attr ? attr === 'dark' : window.matchMedia('(prefers-color-scheme: dark)').matches;
    var next = dark ? 'light' : 'dark';
    root.setAttribute('data-theme', next);
    try { localStorage.setItem('theme', next); } catch (e) { /* optional */ }
  });
})();
