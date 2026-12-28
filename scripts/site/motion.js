/* Motion kit: scroll reveals, word-by-word headline, rotating word, count-up,
   pointer spotlight, magnetic buttons, scroll progress and glass header.
   No libraries. Everything is skipped when the visitor prefers reduced motion. */
(function () {
  var RM = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  var doc = document.documentElement;
  doc.classList.add('js');
  if (RM) doc.classList.add('rm');

  function fmt(n) { return Math.round(n).toLocaleString('en-US'); }
  function count(el) {
    var to = +el.getAttribute('data-count'), suf = el.getAttribute('data-suffix') || '';
    if (RM) { el.textContent = fmt(to) + suf; return; }
    var t0 = performance.now(), d = 1500;
    (function step(t) {
      var p = Math.max(0, Math.min(1, (t - t0) / d)), k = 1 - Math.pow(1 - p, 3);
      el.textContent = fmt(to * k) + suf;
      if (p < 1) requestAnimationFrame(step);
    })(t0);
  }
  var io = 'IntersectionObserver' in window ? new IntersectionObserver(function (es) {
    es.forEach(function (e) {
      if (!e.isIntersecting) return;
      var el = e.target;
      el.classList.add('in');
      if (el.hasAttribute('data-count')) count(el);
      io.unobserve(el);
    });
  }, { rootMargin: '0px 0px -6% 0px', threshold: 0.1 }) : null;

  function split(el) {
    if (el.getAttribute('data-split')) return;
    el.setAttribute('data-split', '1');
    var i = 0;
    (function walk(node) {
      Array.prototype.slice.call(node.childNodes).forEach(function (ch) {
        if (ch.nodeType === 3) {
          var frag = document.createDocumentFragment();
          ch.textContent.split(/(\s+)/).forEach(function (p) {
            if (!p) return;
            if (/^\s+$/.test(p)) { frag.appendChild(document.createTextNode(p)); return; }
            var s = document.createElement('span');
            s.className = 'w'; s.style.setProperty('--i', i++); s.textContent = p;
            frag.appendChild(s);
          });
          ch.parentNode.replaceChild(frag, ch);
        } else if (ch.nodeType === 1) {
          if (ch.classList.contains('rot')) { ch.classList.add('w'); ch.style.setProperty('--i', i++); }
          else walk(ch);
        }
      });
    })(el);
  }

  var timers = [];
  function rotate(el) {
    if (el.getAttribute('data-rot-on')) return;
    el.setAttribute('data-rot-on', '1');
    var words = (el.getAttribute('data-words') || '').split('|').filter(Boolean);
    if (words.length < 2 || RM) return;
    var idx = 0, cur = el.querySelector('span');
    function size(s) { el.style.width = s.getBoundingClientRect().width + 'px'; }
    setTimeout(function () { size(cur); }, 50);
    var t = setInterval(function () {
      if (!el.isConnected) { clearInterval(t); return; }
      if (document.hidden) return;
      idx = (idx + 1) % words.length;
      var nx = document.createElement('span');
      nx.textContent = words[idx]; nx.className = 'enter';
      el.appendChild(nx);
      var old = cur; old.className = 'leave';
      size(nx);
      requestAnimationFrame(function () { requestAnimationFrame(function () { nx.className = ''; }); });
      setTimeout(function () { if (old.parentNode) old.parentNode.removeChild(old); }, 700);
      cur = nx;
    }, 2600);
    timers.push(t);
  }

  function init(root) {
    root = root || document;
    root.querySelectorAll('.split').forEach(split);
    root.querySelectorAll('.rot').forEach(rotate);
    var items = root.querySelectorAll('[data-reveal],[data-count]');
    items.forEach(function (el) { if (io) io.observe(el); else { el.classList.add('in'); if (el.hasAttribute('data-count')) count(el); } });
  }

  // Pointer effects are delegated, so they also work on content rendered later.
  var fine = window.matchMedia && matchMedia('(hover: hover) and (pointer: fine)').matches;
  if (fine) {
    document.addEventListener('pointermove', function (e) {
      var s = e.target.closest && e.target.closest('.spot');
      if (s) { var r = s.getBoundingClientRect(); s.style.setProperty('--mx', (e.clientX - r.left) + 'px'); s.style.setProperty('--my', (e.clientY - r.top) + 'px'); }
      if (RM) return;
      var m = e.target.closest && e.target.closest('.mag');
      if (m) { var b = m.getBoundingClientRect(); m.style.transform = 'translate(' + ((e.clientX - b.left - b.width / 2) * 0.18) + 'px,' + ((e.clientY - b.top - b.height / 2) * 0.28) + 'px)'; }
      var h = document.querySelector('.hero-motion');
      if (h && e.clientY < h.getBoundingClientRect().bottom) { h.style.setProperty('--px', (e.clientX / innerWidth - 0.5).toFixed(3)); h.style.setProperty('--py', (e.clientY / innerHeight - 0.5).toFixed(3)); }
    }, { passive: true });
    document.addEventListener('pointerout', function (e) {
      var m = e.target.closest && e.target.closest('.mag');
      if (m && !m.contains(e.relatedTarget)) m.style.transform = '';
    });
  }

  var bar, head, ticking = false;
  function onScroll() {
    if (ticking) return; ticking = true;
    requestAnimationFrame(function () {
      ticking = false;
      bar = bar || document.querySelector('.progress');
      head = head || document.querySelector('.glass-head');
      var max = doc.scrollHeight - innerHeight, y = scrollY;
      if (bar) bar.style.transform = 'scaleX(' + (max > 0 ? y / max : 0) + ')';
      if (head) head.classList.toggle('scrolled', y > 8);
    });
  }
  addEventListener('scroll', onScroll, { passive: true });
  addEventListener('resize', onScroll, { passive: true });

  window.Motion = { init: init, refresh: onScroll };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', function () { init(); onScroll(); });
  else { init(); onScroll(); }
})();
