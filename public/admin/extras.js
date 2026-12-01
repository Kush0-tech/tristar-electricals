/* Tri Star admin add-on. Loaded after admin.js; adds the professional layout of the 1229 admin
   (tabs, top Save button, move down / duplicate, library toolbar, scroll-story editor).
   It only adds to what admin.js renders. If anything here fails, the admin keeps working as before. */
(function () {
  'use strict';
  var TAB_KEY = 'ts-admin-tab';
  var DEF = [
    ['01', 'Smart control', 'Smart control & DB systems', 'Clean distribution boards, fault diagnostics and safe circuit protection for homes and businesses.'],
    ['02', 'LED lighting', 'Architectural LED & house wiring', 'Recessed ceiling LEDs, feature lighting and tidy conduit wiring and rewiring.'],
    ['03', 'Rooftop solar', 'Solar & solar geyser systems', 'Solar panel arrays, backup power and solar geyser installations.']
  ];
  var TABS = [['packages', 'Packages'], ['services', 'Services & projects'], ['hero', 'Hero & brand'], ['contact', 'Contact'], ['media', 'Media']];
  var SEC = {
    'Solar packages': 'packages',
    'Services': 'services', 'Projects (About & Projects)': 'services', 'Why choose us': 'services', 'Areas covered': 'services',
    'Brand & hero': 'hero', 'Hero video': 'hero',
    'Contact buttons': 'contact',
    'Photos & videos': 'media', 'Gallery (Our work)': 'media'
  };
  var tab = 'packages';
  try { tab = localStorage.getItem(TAB_KEY) || 'packages'; } catch (e) {}
  if (!TABS.some(function (t) { return t[0] === tab; })) tab = 'packages';

  var css = document.createElement('style');
  css.textContent =
    '.atabs{position:sticky;top:62px;z-index:45;display:flex;gap:6px;overflow-x:auto;padding:8px;border-radius:99px;scrollbar-width:none}' +
    '.atabs::-webkit-scrollbar{display:none}' +
    '.atab{padding:9px 16px;border-radius:99px;font-size:.86rem;font-weight:600;white-space:nowrap;border:1px solid var(--line);background:var(--glass-b);min-height:40px}' +
    '.atab.on{background:var(--acc);color:var(--acc-ink);border-color:var(--acc)}' +
    '.atab small{opacity:.75;font-weight:500;margin-left:4px}' +
    '.libbar{display:flex;gap:10px;align-items:center;justify-content:space-between;flex-wrap:wrap}';
  document.head.appendChild(css);

  function h2Of(sec) { var h = sec.querySelector('h2'); return h ? h.textContent.trim() : ''; }
  function esc2(t) { return String(t == null ? '' : t).replace(/[&<>"']/g, function (c) { return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]; }); }

  function btn(label, cls, fn) {
    var b = document.createElement('button');
    b.type = 'button'; b.className = 'btn btn-glass sm ' + (cls || ''); b.textContent = label; b.onclick = fn;
    return b;
  }

  /* ---- scroll-story (hero video chapters) editor ---- */
  function chaptersCard(page) {
    if (document.getElementById('achap')) return;
    var hero = C.hero || (C.hero = {});
    if (!Array.isArray(hero.chapters) || hero.chapters.length !== 3) {
      hero.chapters = DEF.map(function (d) { return { kicker: d[1], title: d[2], text: d[3] }; });
    }
    var sec = document.createElement('section');
    sec.className = 'card glass'; sec.id = 'achap'; sec.dataset.tab = 'hero';
    var html = '<h2>Scroll story (hero video chapters)</h2><p class="note">The three captions shown at the bottom while visitors scroll the hero video. They appear when a hero video is set.</p>';
    hero.chapters.forEach(function (c, i) {
      html += '<div class="item"><div class="item-h"><span>Chapter ' + (i + 1) + '</span></div>' +
        '<div class="row c2"><label>Label<input data-ch="' + i + '" data-f="kicker" value="' + esc2(c.kicker) + '"></label>' +
        '<label>Headline<input data-ch="' + i + '" data-f="title" value="' + esc2(c.title) + '"></label></div>' +
        '<label>Text<textarea data-ch="' + i + '" data-f="text">' + esc2(c.text) + '</textarea></label></div>';
    });
    sec.innerHTML = html;
    sec.querySelectorAll('[data-ch]').forEach(function (el) {
      el.oninput = function () { C.hero.chapters[+el.dataset.ch][el.dataset.f] = el.value; mark(); };
    });
    var before = null;
    page.querySelectorAll(':scope > section.card').forEach(function (s) { if (h2Of(s) === 'Hero video') before = s; });
    page.insertBefore(sec, before);
  }

  /* ---- tabs ---- */
  function applyTabs(page) {
    var bar = document.getElementById('atabs');
    if (!bar) {
      bar = document.createElement('div'); bar.id = 'atabs'; bar.className = 'atabs glass';
      TABS.forEach(function (t) {
        var b = document.createElement('button');
        b.type = 'button'; b.className = 'atab'; b.dataset.t = t[0];
        b.onclick = function () {
          tab = t[0];
          try { localStorage.setItem(TAB_KEY, tab); } catch (e) {}
          applyTabs(page); scrollTo({ top: 0 });
        };
        bar.appendChild(b);
      });
      page.insertBefore(bar, page.firstChild);
    }
    var counts = { packages: (C.packages || []).length, media: (typeof media !== 'undefined' && media) ? media.length : 0, contact: ((C.contact || {}).channels || []).length };
    bar.querySelectorAll('.atab').forEach(function (b) {
      var t = TABS.filter(function (x) { return x[0] === b.dataset.t; })[0];
      var n = counts[b.dataset.t];
      var label = t[1] + (n != null ? '<small>' + n + '</small>' : '');
      if (b.innerHTML !== label) b.innerHTML = label;
      var on = b.dataset.t === tab;
      if (b.classList.contains('on') !== on) b.classList.toggle('on', on);
    });
    page.querySelectorAll(':scope > section.card').forEach(function (s) {
      var key = s.dataset.tab || SEC[h2Of(s)];
      var want = (!key || key === tab) ? '' : 'none';
      if (s.style.display !== want) s.style.display = want;
    });
  }

  /* ---- move down + duplicate on every list item ---- */
  var MAP = [
    ['#chs', function () { return C.contact.channels; }, function () { view(); }],
    ['#pk', function () { return C.packages; }, function () { lists(); }],
    ['#wy', function () { return C.why; }, function () { lists(); }],
    ['#sv2', function () { return C.svc2; }, function () { lists(); }],
    ['#pj2', function () { return C.projects; }, function () { lists(); }]
  ];
  function itemButtons() {
    MAP.forEach(function (m) {
      var box = document.querySelector(m[0]); if (!box) return;
      box.querySelectorAll(':scope > .item').forEach(function (it, i) {
        var h = it.querySelector('.item-h > span:last-child');
        if (!h || h.dataset.x) return;
        h.dataset.x = '1';
        if (!h.querySelector('[data-d]')) {
          h.appendChild(document.createTextNode(' '));
          h.appendChild(btn('↓', '', function () {
            var arr = m[1](); if (!arr || i >= arr.length - 1) return;
            var t = arr[i]; arr[i] = arr[i + 1]; arr[i + 1] = t; mark(); m[2]();
          }));
        }
        h.appendChild(document.createTextNode(' '));
        h.appendChild(btn('Duplicate', '', function () {
          var arr = m[1](); if (!arr || !arr[i]) return;
          var c = JSON.parse(JSON.stringify(arr[i]));
          if (c.id !== undefined) c.id = uid();
          if (c.title) c.title += ' (copy)'; else if (c.label) c.label += ' (copy)';
          arr.splice(i + 1, 0, c); mark(); m[2]();
          toast('Duplicated. Edit the copy below.');
        }));
      });
    });
  }

  /* ---- top bar Save + library toolbar ---- */
  function topSave() {
    var top = document.querySelector('#app .top');
    if (!top || document.getElementById('topSave')) return;
    var b = document.createElement('button');
    b.type = 'button'; b.id = 'topSave'; b.className = 'btn btn-primary sm'; b.textContent = 'Save changes';
    b.onclick = function () { var s = document.getElementById('save'); if (s) s.click(); };
    var out = document.getElementById('out');
    top.insertBefore(b, out || null);
  }
  function libBar() {
    var libEl = document.getElementById('lib'); if (!libEl) return;
    var items = (typeof media !== 'undefined' && media) ? media : [];
    var bytes = items.reduce(function (a, m) { return a + (m.size || 0); }, 0);
    var info = items.length + ' file' + (items.length === 1 ? '' : 's') + ' · ' + (bytes / 1048576).toFixed(1) + ' MB';
    var bar = document.getElementById('libbar');
    if (!bar) {
      bar = document.createElement('div'); bar.id = 'libbar'; bar.className = 'libbar';
      var span = document.createElement('span'); span.id = 'libinfo'; span.className = 'small muted';
      bar.appendChild(span);
      bar.appendChild(btn('↻ Refresh library', '', function () {
        api('/api/media').then(function (r) { media = r.items; lib(); toast('Library refreshed'); })
          .catch(function (e) { toast(e.message, 1); });
      }));
      libEl.parentNode.insertBefore(bar, libEl);
    }
    var sp = document.getElementById('libinfo');
    if (sp && sp.textContent !== info) sp.textContent = info;
  }

  function enhance() {
    var page = document.querySelector('#app .page');
    if (!page || typeof C === 'undefined' || !C) return;
    chaptersCard(page);
    applyTabs(page);
    itemButtons();
    topSave();
    libBar();
  }

  var raf = 0;
  function schedule() {
    if (raf) return;
    raf = requestAnimationFrame(function () {
      raf = 0;
      try { enhance(); } catch (e) { console.error('admin add-on:', e); }
    });
  }
  var app = document.getElementById('app');
  if (app) new MutationObserver(schedule).observe(app, { childList: true, subtree: true });
  schedule();
})();
