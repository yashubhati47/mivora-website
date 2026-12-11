(function () {
  'use strict';
  var doc = document, root = doc.documentElement;
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var $ = function (s, c) { return (c || doc).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || doc).querySelectorAll(s)); };

  /* ----- tide page transition ----- */
  function ready() { requestAnimationFrame(function () { root.classList.add('ready'); root.classList.remove('leaving'); }); }
  if (doc.readyState !== 'loading') ready(); else doc.addEventListener('DOMContentLoaded', ready);
  window.addEventListener('pageshow', function (e) { if (e.persisted) ready(); });
  doc.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[href]');
    if (!a || e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey || a.target || reduce) return;
    var u = a.getAttribute('href');
    if (!u || u.charAt(0) === '#' || /^(mailto:|tel:|https?:)/.test(u) || a.hasAttribute('download')) return;
    if (u.split('#')[0] === location.pathname.split('/').pop()) return;
    e.preventDefault(); root.classList.add('leaving');
    setTimeout(function () { location.href = a.href; }, 520);
  });

  /* ----- header ----- */
  var header = $('.site-header'), nav = $('#nav'), burger = $('.burger');
  var onScroll = function () { header.classList.toggle('scrolled', scrollY > 20); $('.to-top').classList.toggle('show', scrollY > 600); };
  addEventListener('scroll', onScroll, { passive: true }); onScroll();
  burger.addEventListener('click', function () { var o = nav.classList.toggle('open'); burger.setAttribute('aria-expanded', o); doc.body.style.overflow = o ? 'hidden' : ''; });
  $$('.sub-btn').forEach(function (b) {
    b.addEventListener('click', function () { var li = b.parentNode, o = !li.classList.contains('open'); $$('.has-sub').forEach(function (x) { x.classList.remove('open'); $('.sub-btn', x).setAttribute('aria-expanded', false); }); li.classList.toggle('open', o); b.setAttribute('aria-expanded', o); });
  });
  doc.addEventListener('click', function (e) { if (!e.target.closest('.has-sub')) $$('.has-sub').forEach(function (x) { x.classList.remove('open'); }); });
  doc.addEventListener('keydown', function (e) { if (e.key === 'Escape') { nav.classList.remove('open'); burger.setAttribute('aria-expanded', false); doc.body.style.overflow = ''; $$('.has-sub').forEach(function (x) { x.classList.remove('open'); }); } });
  $('.to-top').addEventListener('click', function () { scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' }); });

  /* ----- button ripples ----- */
  doc.addEventListener('pointerdown', function (e) {
    var b = e.target.closest && e.target.closest('.btn'); if (!b || reduce) return;
    var r = b.getBoundingClientRect(), s = Math.max(r.width, r.height), d = doc.createElement('span');
    d.className = 'ripple-fx'; d.style.cssText = 'width:' + s + 'px;height:' + s + 'px;left:' + (e.clientX - r.left - s / 2) + 'px;top:' + (e.clientY - r.top - s / 2) + 'px';
    b.appendChild(d); setTimeout(function () { d.remove(); }, 750);
  });

  /* ----- reveal + count up ----- */
  function count(el) {
    var to = parseFloat(el.dataset.count), dec = +el.dataset.dec || 0, suf = el.dataset.suffix || '', t0 = null;
    if (reduce) { el.textContent = to.toLocaleString('en-IN', { minimumFractionDigits: dec, maximumFractionDigits: dec }) + suf; return; }
    (function step(t) { t0 = t0 || t; var p = Math.min((t - t0) / 1600, 1), v = to * (1 - Math.pow(1 - p, 3));
      el.textContent = v.toLocaleString('en-IN', { minimumFractionDigits: dec, maximumFractionDigits: dec }) + suf; if (p < 1) requestAnimationFrame(step); })(performance.now());
  }
  var els = $$('.reveal');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (en) { en.forEach(function (x) { if (x.isIntersecting) { x.target.classList.add('in'); $$('[data-count]', x.target).forEach(count); io.unobserve(x.target); } }); }, { threshold: .12, rootMargin: '0px 0px -40px 0px' });
    els.forEach(function (e) { io.observe(e); });
  } else els.forEach(function (e) { e.classList.add('in'); $$('[data-count]', e).forEach(count); });

  /* ----- bubbles canvas ----- */
  var cv = $('#bubbles');
  if (cv && !reduce) {
    var cx = cv.getContext('2d'), W, H, bubbles = [], ptr = { x: -999, y: -999 };
    var size = function () { var d = Math.min(devicePixelRatio || 1, 2); W = innerWidth; H = innerHeight; cv.width = W * d; cv.height = H * d; cx.setTransform(d, 0, 0, d, 0, 0); };
    size(); addEventListener('resize', size);
    var n = Math.round(Math.min(34, innerWidth / 36));
    for (var i = 0; i < n; i++) bubbles.push(mk(true));
    function mk(init) { return { x: Math.random() * W, y: init ? Math.random() * H : H + 20, r: 3 + Math.random() * 14, v: .2 + Math.random() * .6, w: Math.random() * 6.28, a: .12 + Math.random() * .25 }; }
    addEventListener('pointermove', function (e) { ptr.x = e.clientX; ptr.y = e.clientY; }, { passive: true });
    var run = true; doc.addEventListener('visibilitychange', function () { run = !doc.hidden; if (run) loop(); });
    (function loop() {
      if (!run) return; cx.clearRect(0, 0, W, H);
      bubbles.forEach(function (b, i) {
        b.y -= b.v; b.w += .02; b.x += Math.sin(b.w) * .4;
        var dx = b.x - ptr.x, dy = b.y - ptr.y, d = Math.hypot(dx, dy);
        if (d < 90) { b.x += dx / d * 2; b.y += dy / d * 2; }
        if (b.y < -30) bubbles[i] = mk(false);
        var g = cx.createRadialGradient(b.x - b.r * .3, b.y - b.r * .3, b.r * .1, b.x, b.y, b.r);
        g.addColorStop(0, 'rgba(255,255,255,' + (b.a + .35) + ')'); g.addColorStop(1, 'rgba(72,202,228,' + b.a + ')');
        cx.beginPath(); cx.arc(b.x, b.y, b.r, 0, 6.283); cx.fillStyle = g; cx.fill();
        cx.strokeStyle = 'rgba(0,150,199,' + b.a * .8 + ')'; cx.lineWidth = 1; cx.stroke();
      });
      requestAnimationFrame(loop);
    })();
    // ripple rings where the pointer clicks
    addEventListener('click', function (e) {
      var r = doc.createElement('span'); r.style.cssText = 'position:fixed;z-index:1;pointer-events:none;border-radius:50%;border:2px solid rgba(0,180,216,.6);width:10px;height:10px;left:' + (e.clientX - 5) + 'px;top:' + (e.clientY - 5) + 'px;transition:transform .9s ease-out,opacity .9s;opacity:.9';
      doc.body.appendChild(r); requestAnimationFrame(function () { r.style.transform = 'scale(14)'; r.style.opacity = '0'; }); setTimeout(function () { r.remove(); }, 950);
    });
  }

  /* ----- forms ----- */
  function setMsg(f, cls, txt) { var m = $('.form-msg', f); m.className = 'form-msg ' + cls; m.textContent = txt; }
  function bind(f) {
    var type = f.dataset.form;
    f.addEventListener('submit', function (e) {
      e.preventDefault();
      $$('.field', f).forEach(function (x) { x.classList.remove('invalid'); var s = $('.err', x); if (s) s.textContent = ''; });
      var body = { items: {} };
      new FormData(f).forEach(function (v, k) { if (k.indexOf('items.') === 0) { if (v) body.items[k.slice(6)] = v; } else body[k] = v; });
      var btn = $('button[type=submit]', f); btn.classList.add('loading'); setMsg(f, '', '');
      fetch('/api/forms/' + type, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) })
        .then(function (r) { return r.json().then(function (j) { return { s: r.status, j: j }; }); })
        .then(function (x) {
          if (x.j.ok) { f.reset(); setMsg(f, 'ok', 'Thank you! Your request is received. Reference: ' + x.j.id); }
          else {
            var errs = x.j.errors || {};
            Object.keys(errs).forEach(function (k) {
              var inp = f.querySelector('[name="' + k + '"],[name="items.' + k + '"]'), box = inp ? inp.closest('.field') : null;
              if (k === 'items') { var s = $('.err[data-for=items]', f); if (s) s.textContent = errs[k]; }
              else if (box) { box.classList.add('invalid'); var s2 = $('.err', box); if (s2) s2.textContent = errs[k]; }
            });
            setMsg(f, 'bad', x.j.error || 'Something went wrong.');
            var bad = $('.invalid', f); if (bad) bad.scrollIntoView({ block: 'center', behavior: reduce ? 'auto' : 'smooth' });
          }
        })
        .catch(function () { setMsg(f, 'bad', 'Could not reach the server. Please start the backend (npm start) and try again.'); })
        .then(function () { btn.classList.remove('loading'); });
    });
  }
  $$('form[data-form]').forEach(bind);

  /* ----- admin dashboard ----- */
  var login = $('#login');
  if (login) {
    var dash = $('#dash'), tok = '', esc = function (s) { return String(s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
    var H = function () { return { 'x-admin-token': tok, 'Content-Type': 'application/json' }; };
    var labels = {};
    function api(u, o) { o = o || {}; o.headers = H(); return fetch(u, o).then(function (r) { if (r.status === 401) { out(); throw new Error('auth'); } return r; }); }
    function out() { try { sessionStorage.removeItem('mt'); } catch (e) {} tok = ''; dash.hidden = true; login.hidden = false; }
    function load() {
      api('/api/admin/stats').then(function (r) { return r.json(); }).then(function (s) {
        labels = s.labels;
        $('#stats').innerHTML = '<div class="glass-card kpi"><span>Total</span><b>' + s.total + '</b></div><div class="glass-card kpi"><span>New</span><b>' + s.new + '</b></div>' + Object.keys(s.byType).map(function (k) { return '<div class="glass-card kpi"><span>' + esc(labels[k] || k) + '</span><b>' + s.byType[k] + '</b></div>'; }).join('');
        var sel = $('#ftype'), cur = sel.value; sel.innerHTML = '<option value="">All forms</option>' + Object.keys(labels).map(function (k) { return '<option value="' + k + '">' + esc(labels[k]) + '</option>'; }).join(''); sel.value = cur;
      });
      var q = '?type=' + encodeURIComponent($('#ftype').value) + '&status=' + encodeURIComponent($('#fstatus').value);
      api('/api/admin/submissions' + q).then(function (r) { return r.json(); }).then(function (j) {
        $('#subs tbody').innerHTML = j.items.length ? j.items.map(function (s) {
          var d = Object.keys(s.data).map(function (k) { var v = s.data[k]; if (typeof v === 'object') v = Object.keys(v).map(function (z) { return z + ': ' + v[z]; }).join(', '); return '<dt>' + esc(k) + '</dt><dd>' + esc(v) + '</dd>'; }).join('');
          return '<tr><td>' + new Date(s.createdAt).toLocaleString() + '<br><small>' + s.id + '</small></td><td>' + esc(s.label) + '</td><td><dl class="dl">' + d + '</dl></td><td><select class="status" data-id="' + s.id + '">' + ['new', 'in-progress', 'done'].map(function (x) { return '<option' + (x === s.status ? ' selected' : '') + '>' + x + '</option>'; }).join('') + '</select></td><td><button class="del" data-id="' + s.id + '" title="Delete">✕</button></td></tr>';
        }).join('') : '<tr><td colspan="5" class="center muted">No submissions yet.</td></tr>';
      });
    }
    function enter() { login.hidden = true; dash.hidden = false; load(); }
    $('#loginForm').addEventListener('submit', function (e) {
      e.preventDefault(); tok = $('#token').value;
      fetch('/api/admin/ping', { headers: H() }).then(function (r) { if (r.ok) { try { sessionStorage.setItem('mt', tok); } catch (x) {} enter(); } else $('#loginMsg').textContent = 'Incorrect token.'; }).catch(function () { $('#loginMsg').textContent = 'Server not reachable.'; });
    });
    try { var saved = sessionStorage.getItem('mt'); if (saved) { tok = saved; fetch('/api/admin/ping', { headers: H() }).then(function (r) { if (r.ok) enter(); }); } } catch (e) {}
    $('#refresh').onclick = load; $('#ftype').onchange = load; $('#fstatus').onchange = load; $('#logout').onclick = out;
    $('#csv').onclick = function () { api('/api/admin/export.csv?type=' + encodeURIComponent($('#ftype').value)).then(function (r) { return r.blob(); }).then(function (b) { var a = doc.createElement('a'); a.href = URL.createObjectURL(b); a.download = 'mivora-submissions.csv'; a.click(); }); };
    doc.addEventListener('change', function (e) { if (e.target.classList.contains('status')) api('/api/admin/submissions/' + e.target.dataset.id, { method: 'PATCH', body: JSON.stringify({ status: e.target.value }) }).then(load); });
    doc.addEventListener('click', function (e) { if (e.target.classList.contains('del') && confirm('Delete this submission permanently?')) api('/api/admin/submissions/' + e.target.dataset.id, { method: 'DELETE' }).then(load); });
  }
})();
