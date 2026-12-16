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
  function start() { run(); mo.observe(document.body, { childList: true, subtree: true, characterData: true }); ['input', 'change', 'click'].forEach(function (e) { document.addEventListener(e, function () { setTimeout(run, 0); }, true); }); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();
