/* Tri Star loading screen.
   - Shows a logo and a thin progress line until the first pictures are in.
   - The first picture is requested straight away (preload + fetchpriority high); the rest keep loading in the background.
   - Hard cap: 2.6 seconds, so it never keeps a visitor waiting.
   Safe by design: if anything here fails, the loading screen is removed and the site works as before. */
(function () {
  var CAP = 2600, MIN = 350, t0 = performance.now(), root = document.documentElement;
  var done = false, total = 0, got = 0, shown = 0, timer = 0;
  try { root.classList.add('ldr-on'); } catch (e) {}

  function el() { return document.getElementById('ldr'); }
  function setP(p) {
    var b = document.querySelector('#ldr .ldr-bar i');
    if (b) b.style.transform = 'scaleX(' + Math.max(0.04, Math.min(1, p)) + ')';
  }
  function finish(now) {
    if (done) return;
    done = true;
    clearInterval(timer);
    setP(1);
    setTimeout(function () {
      var n = el();
      if (n) n.classList.add('out');
      root.classList.remove('ldr-on');
      setTimeout(function () { var m = el(); if (m && m.parentNode) m.parentNode.removeChild(m); }, 600);
    }, now === true ? 0 : 160);
  }
  // Absolute failsafe: never longer than the cap.
  setTimeout(function () { finish(true); }, CAP);

  function appReady() {
    var h = document.getElementById('heroHead');
    return !!(h && h.textContent && h.textContent.trim().length);
  }
  function tick() {
    if (done) return;
    var elapsed = performance.now() - t0;
    var timeP = Math.min(0.85, (elapsed / CAP) * 0.85);
    var assetP = total ? (got / total) * 0.9 : 0;
    shown = Math.max(shown, timeP, assetP);
    setP(shown);
    if (elapsed >= MIN && appReady() && (!total || got >= total)) finish();
  }
  timer = setInterval(tick, 60);

  function preload(url, first) {
    total++;
    try {
      if (first) {
        var l = document.createElement('link');
        l.rel = 'preload'; l.as = 'image'; l.href = url;
        l.setAttribute('fetchpriority', 'high');
        document.head.appendChild(l);
      }
      var im = new Image();
      if (first) im.fetchPriority = 'high';
      im.decoding = 'async';
      var ok = function () { got++; };
      im.onload = ok; im.onerror = ok;
      im.src = url;
    } catch (e) { got++; }
  }

  function pickImages(c) {
    var out = [], seen = {};
    function add(u) { if (u && typeof u === 'string' && !seen[u] && out.length < 4) { seen[u] = 1; out.push(u); } }
    try {
      add(c.video && c.video.poster);
      (c.gallery || []).forEach(function (g) { if (g && g.type !== 'video') add(g.src); });
      (c.svc2 || []).forEach(function (s) { if (s && s.m && s.m.type !== 'video') add(s.m.src); });
      (c.packages || []).forEach(function (p) { (p.showcase || []).forEach(function (s) { if (s && s.type !== 'video') add(s.src); }); });
    } catch (e) {}
    return out;
  }

  function useContent(c) {
    if (!c) return;
    try {
      var logo = c.brand && c.brand.logo;
      if (logo) {
        var holder = document.querySelector('#ldr .ldr-logo');
        if (holder) { var img = new Image(); img.alt = ''; img.src = logo; holder.innerHTML = ''; holder.appendChild(img); }
      }
    } catch (e) {}
    var imgs = pickImages(c);
    imgs.forEach(function (u, i) { preload(u, i === 0); });
    // Gallery pictures: the first two load eagerly, the rest stay lazy in the background.
    try {
      var mo = new MutationObserver(function () {
        var g = document.querySelectorAll('#galleryList img');
        if (!g.length) return;
        for (var i = 0; i < g.length && i < 2; i++) { g[i].loading = 'eager'; g[i].setAttribute('fetchpriority', i ? 'auto' : 'high'); }
        mo.disconnect();
      });
      document.addEventListener('DOMContentLoaded', function () {
        var gl = document.getElementById('galleryList');
        if (gl) mo.observe(gl, { childList: true });
      });
    } catch (e) {}
  }

  // Ask for the content straight away so the first picture can start downloading before the page scripts even run.
  fetch('/api/content').then(function (r) { if (!r.ok) throw 0; return r.json(); })
    .catch(function () { return fetch('/content.default.json').then(function (r) { return r.json(); }); })
    .then(useContent, function () {});
})();
