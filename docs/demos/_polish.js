/* Shared polish for every tool: never show NaN/undefined to visitors, copy buttons on generated
   text, clearer focus, and friendlier handling of empty or invalid inputs. */
(function () {
  var BAD = /\b(NaN|undefined)\b/g, INF = /-?Infinity/g;
  var css = document.createElement('style');
  css.textContent = 'input:focus,select:focus,textarea:focus{outline:2px solid var(--b,#4f46e5);outline-offset:1px}button,.btn{transition:filter .15s,transform .1s}button:hover{filter:brightness(1.08)}button:active{transform:translateY(1px)}.pl-copy{width:auto!important;margin:6px 0 0;padding:5px 12px!important;font-size:.8rem!important;background:transparent!important;color:var(--b,#4f46e5)!important}.pl-hint{color:#b45309;font-size:.82rem;margin:6px 0 0}input:invalid{border-color:#dc2626}@media print{.pl-copy,.pl-hint{display:none}}';
  document.head.appendChild(css);
  var busy = false, hintShown = false;
  function clean(root) {
    if (busy) return; busy = true; var hit = false;
    try {
      var w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, { acceptNode: function (n) { var p = n.parentNode && n.parentNode.nodeName; return (p === 'SCRIPT' || p === 'STYLE' || p === 'TEXTAREA') ? NodeFilter.FILTER_REJECT : (BAD.test(n.nodeValue) || INF.test(n.nodeValue)) ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_REJECT; } });
      BAD.lastIndex = 0; INF.lastIndex = 0;
      var list = [], n; while ((n = w.nextNode())) list.push(n);
      list.forEach(function (t) { BAD.lastIndex = 0; INF.lastIndex = 0; t.nodeValue = t.nodeValue.replace(BAD, '—').replace(INF, '∞'); hit = true; });
      document.querySelectorAll('textarea[readonly]').forEach(function (t) { BAD.lastIndex = 0; if (BAD.test(t.value)) { t.value = t.value.replace(BAD, 'your-value'); } });
    } finally { busy = false; }
    var h = document.getElementById('pl-hint');
    if (hit && !h) { var a = document.querySelector('main,.panel,body'); h = document.createElement('p'); h.id = 'pl-hint'; h.className = 'pl-hint'; h.textContent = 'Some results show “—” because a value is empty or not valid yet. Fill in every field to see the full result.'; a.appendChild(h); }
    else if (!hit && h) h.remove();
  }
  function copyButtons() {
    document.querySelectorAll('textarea[readonly]').forEach(function (t) {
      if (t.dataset.pl) return; t.dataset.pl = 1;
      var b = document.createElement('button'); b.type = 'button'; b.className = 'pl-copy'; b.textContent = 'Copy to clipboard';
      b.onclick = function () { var done = function (ok) { b.textContent = ok ? 'Copied ✓' : 'Press Ctrl+C to copy'; setTimeout(function () { b.textContent = 'Copy to clipboard'; }, 1600); }; if (navigator.clipboard) navigator.clipboard.writeText(t.value).then(function () { done(true); }, function () { t.select(); done(false); }); else { t.select(); done(false); } };
      var lab = t.closest('label'); (lab || t).insertAdjacentElement('afterend', b);
    });
  }
  function run() { clean(document.body); copyButtons(); }
  var mo = new MutationObserver(function () { run(); });

  /* ---------- toolbar: remember, share, copy, download, print, reset ---------- */
  var KEY = 'tool_state_' + (location.pathname.split('/').filter(Boolean).slice(-2, -1)[0] || 'x');
  function fields() { return [].slice.call(document.querySelectorAll('main input, main select, main textarea, .panel input, .panel select, .panel textarea')).filter(function (e, i, a) { return a.indexOf(e) === i && !e.readOnly && !e.disabled && e.type !== 'file' && e.type !== 'button' && e.type !== 'submit'; }); }
  function getState() { return fields().map(function (e) { return e.type === 'checkbox' || e.type === 'radio' ? (e.checked ? 1 : 0) : (e.value.length > 1500 ? null : e.value); }); }
  function setState(a) { var f = fields(); if (!a || a.length !== f.length) return false; f.forEach(function (e, i) { if (a[i] === null) return; if (e.type === 'checkbox' || e.type === 'radio') e.checked = !!a[i]; else e.value = a[i]; e.dispatchEvent(new Event('input', { bubbles: true })); e.dispatchEvent(new Event('change', { bubbles: true })); }); return true; }
  function enc(o) { return btoa(unescape(encodeURIComponent(JSON.stringify(o)))); }
  function dec(s) { return JSON.parse(decodeURIComponent(escape(atob(s)))); }
  var defaults = null, t0;
  function resultsText() {
    var t = document.title.replace(/ — .*$/, '') + '\n' + new Date().toLocaleString() + '\n\n';
    var ks = document.querySelectorAll('.k');
    if (ks.length) { ks.forEach(function (k) { var b = k.querySelector('b'), s = k.querySelector('span'); t += (s ? s.textContent : '') + ': ' + (b ? b.textContent : k.textContent) + '\n'; }); }
    else { var m = document.querySelector('main') || document.body; t += m.innerText.replace(/\n{3,}/g, '\n\n'); }
    return t.trim() + '\n\nCalculated with ' + location.hostname + ' (estimates only).';
  }
  function flash(b, msg) { var o = b.dataset.l || b.textContent; b.dataset.l = o; b.textContent = msg; setTimeout(function () { b.textContent = o; }, 1500); }
  function buildBar() {
    var hd = document.querySelector('header'); if (!hd || document.getElementById('pl-bar')) return;
    var n = fields().length; if (!n) return;
    var bar = document.createElement('div'); bar.id = 'pl-bar'; bar.className = 'pl-bar';
    function btn(label, fn) { var b = document.createElement('button'); b.type = 'button'; b.textContent = label; b.onclick = function () { fn(b); }; bar.appendChild(b); }
    btn('Share link', function (b) { var u = location.href.split('#')[0] + '#s=' + enc(getState()); (navigator.clipboard ? navigator.clipboard.writeText(u) : Promise.reject()).then(function () { flash(b, 'Link copied ✓'); }, function () { prompt('Copy this link', u); }); });
    var visual = !!document.querySelector('canvas,#fr,iframe,#dl');
    if (!visual) btn('Copy results', function (b) { (navigator.clipboard ? navigator.clipboard.writeText(resultsText()) : Promise.reject()).then(function () { flash(b, 'Copied ✓'); }, function () { flash(b, 'Copy blocked'); }); });
    if (!visual) btn('Download', function () { var a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([resultsText()], { type: 'text/plain' })); a.download = KEY.replace('tool_state_', '') + '-results.txt'; a.click(); });
    if (!visual) btn('Print / PDF', function () { window.print(); });
    btn('Reset', function () { try { localStorage.removeItem(KEY); } catch (e) {} if (defaults) setState(defaults); history.replaceState(null, '', location.pathname + location.search); });
    var st = document.createElement('span'); st.className = 'pl-saved'; st.id = 'pl-saved'; st.textContent = 'Inputs are saved on this device'; bar.appendChild(st);
    hd.insertAdjacentElement('afterend', bar);
    document.addEventListener('input', function () { clearTimeout(t0); t0 = setTimeout(function () { try { localStorage.setItem(KEY, JSON.stringify(getState())); } catch (e) {} }, 400); }, true);
  }
  function restore() {
    defaults = getState(); var m = /[#&]s=([^&]+)/.exec(location.hash), ok = false;
    try { if (m) ok = setState(dec(m[1])); else { var s = localStorage.getItem(KEY); if (s) ok = setState(JSON.parse(s)); } } catch (e) {}
    return ok;
  }
  css.textContent += '.pl-bar{display:flex;gap:8px;flex-wrap:wrap;align-items:center;padding:8px 20px;background:color-mix(in srgb,var(--l,#e4e7ee) 35%,var(--p,#fff));border-bottom:1px solid var(--l,#e4e7ee)}.pl-bar button{padding:5px 12px;font-size:.82rem;border-radius:999px;background:var(--p,#fff);color:var(--t,#111);border:1px solid var(--l,#e4e7ee)}.pl-bar button:hover{border-color:var(--b,#4f46e5);color:var(--b,#4f46e5)}.pl-saved{margin-left:auto;font-size:.76rem;color:var(--m,#667085)}@media print{.pl-bar,header .badge,#mm-cta{display:none!important}body{background:#fff}}'
    + 'header{position:sticky;top:0;z-index:20;backdrop-filter:blur(8px)}body{-webkit-font-smoothing:antialiased;letter-spacing:-.005em}.panel,.k{box-shadow:0 1px 2px rgba(16,24,40,.04);transition:box-shadow .2s,transform .2s}.k:hover{box-shadow:0 8px 24px rgba(16,24,40,.08);transform:translateY(-2px)}.k b{letter-spacing:-.02em}button.pri,button:not(.alt):not(.pl-copy):not([class]){transition:filter .15s}tbody tr:hover{background:color-mix(in srgb,var(--l,#e4e7ee) 30%,transparent)}h1{letter-spacing:-.02em}@media(prefers-reduced-motion:reduce){*{transition:none!important}}';
  function boot() { var restored = restore(); buildBar(); if (restored) { var s = document.getElementById('pl-saved'); if (s) s.textContent = location.hash.indexOf('#s=') === 0 ? 'Loaded from shared link' : 'Restored your last inputs'; } run(); }
  function start() { boot(); mo.observe(document.body, { childList: true, subtree: true, characterData: true }); ['input', 'change', 'click'].forEach(function (e) { document.addEventListener(e, function () { setTimeout(run, 0); }, true); }); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();
