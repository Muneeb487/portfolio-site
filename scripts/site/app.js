/* Portfolio single-page app. Data globals (CATS, P, ANALYSIS, WALL, PICKS) are injected by build-preview.mjs. */
(function () {
  var catBy = {}; CATS.forEach(function (c) { catBy[c.slug] = c; });
  var PER = 24, app = document.getElementById('app');
  var LIVE = P.filter(function (p) { return p.l === 'Live Demo'; });
  var e = function (s) { return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); };
  var imgs = {};
  function img(p) {
    if (p.l === 'Live Demo' && p.dm) return p.dm.replace(/index\.html$/, 'thumb.jpg');
    return imgs[p.s] || (imgs[p.s] = 'data:image/svg+xml;utf8,' + encodeURIComponent(renderMockup({ title: p.t, label: p.l, theme: p.th, visual: p.v })));
  }
  var LAB = { 'Live Demo': ['live', 'Live demo'], 'Concept': ['concept', 'Concept'], 'Simulated Demo': ['demo', 'Simulated demo'] };
  function lab(l) { var x = LAB[l] || ['', l]; return '<span class="lab ' + x[0] + '">' + x[1] + '</span>'; }
  function card(p, i) {
    return '<a class="card spot" data-reveal style="--d:' + (i % 8) + '" href="#/project/' + p.s + '"><div class="thumb"><img src="' + img(p) + '" alt="' + e(p.t) + ' preview" width="900" height="560" loading="' + (i < 4 ? 'eager' : 'lazy') + '"></div><div class="b"><h3>' + e(p.t) + '</h3><p>' + e(p.g || p.m) + '</p><div class="meta"><span>' + e(catBy[p.c].name.split(/,| and /)[0]) + '</span>' + lab(p.l) + '</div></div></a>';
  }
  function liveCount(c) { return P.filter(function (p) { return p.c === c && p.l === 'Live Demo'; }).length; }
  function aurora() { return '<div class="aurora"><i></i><i></i><i></i></div><div class="gridlines"></div><div class="grain"></div>'; }
  function tiles(list) {
    var one = list.map(function (s) { var p = P.find(function (x) { return x.s === s; }); return p ? '<a class="tile" href="#/project/' + p.s + '" tabindex="-1"><img src="wall/' + p.s + '.jpg" alt="" width="640" height="398" loading="lazy"><span>' + e(p.t) + '</span></a>' : ''; }).join('');
    return '<div class="track">' + one + one + '</div>';
  }

  /* ---------- home ---------- */
  function home() {
    var live = LIVE.length, other = P.length - live;
    var half = Math.ceil(WALL.length / 2);
    var svc = [
      ['w4', 'data-analytics-bi', 'Data analysis and BI dashboards', 'Power BI and Excel dashboards, KPI tracking, clean data models and reports people actually read.', '<div class="viz bars">' + [38, 62, 48, 80, 56, 92, 70, 100, 64, 86].map(function (h, k) { return '<s style="--h:' + h + '%;--k:' + k + '"></s>'; }).join('') + '</div>'],
      ['', 'statistical-analysis', 'Statistics and research support', 'SPSS-style analysis: tests, tables and a plain-language write-up of what the numbers mean.', '<div class="viz"><svg viewBox="0 0 300 110" preserveAspectRatio="none"><path class="draw" d="M0,105 C60,104 90,95 120,55 C135,30 145,8 150,8 C155,8 165,30 180,55 C210,95 240,104 300,105" fill="none" stroke="url(#g1)" stroke-width="3"/><defs><linearGradient id="g1"><stop offset="0" stop-color="var(--a1)"/><stop offset="1" stop-color="var(--a2)"/></linearGradient></defs></svg></div>'],
      ['', 'project-planning', 'Planning, scheduling and cost control', 'Schedules, earned value, S-curves and quantity take-offs from a planning engineer.', '<div class="viz gantt">' + [[0, 40], [18, 46], [34, 38], [52, 44], [70, 30]].map(function (g, k) { return '<s style="--l:' + g[0] + '%;--w:' + g[1] + '%;--k:' + k + '"></s>'; }).join('') + '</div>'],
      ['', 'excel-automation', 'Excel automation', 'Formulas, Power Query, VBA and CSV clean-ups that remove the copy-paste from your week.', '<div class="viz cells">' + Array.from({ length: 32 }, function (_, k) { return '<s style="--k:' + ((k % 8) + Math.floor(k / 8)) + '"></s>'; }).join('') + '</div>'],
      ['', 'presentations-reports', 'Reports and presentations', 'Business reports, research write-ups and slide decks with a clear story.', '<div class="viz slides"><s></s><s></s><s></s></div>'],
      ['w3', 'website-development', 'Websites and web apps', 'Fast, responsive sites and small web apps with working forms, carts and dashboards.', '<div class="viz browser">' + ['70%', '45%', '85%', '60%', '35%'].map(function (w) { return '<s style="--w:' + w + '"></s>'; }).join('') + '</div>'],
      ['w3', 'embedded-iot', 'Electronics and engineering tools', 'Circuit, power and industrial calculators backed by an electronic engineering degree.', '<div class="viz pulse"><svg viewBox="0 0 300 110"><path d="M0,55 H90 L105,20 L125,95 L145,30 L160,70 L172,55 H300" fill="none" stroke="var(--a2)" stroke-width="2.5" class="pulse-line"/><path class="draw" d="M0,55 H90 L105,20 L125,95 L145,30 L160,70 L172,55 H300" fill="none" stroke="var(--a1)" stroke-width="2" opacity=".5"/></svg></div>']
    ];
    var picks = PICKS.map(function (s) { return P.find(function (p) { return p.s === s; }); }).filter(Boolean);
    return '<section class="hero-motion">' + aurora() + '<div class="wrap hero-inner">' +
      '<span class="eyebrow fade-up" style="--dl:.05s"><span class="dot"></span><b>Available for freelance work</b><span class="hide-sm">&nbsp;·&nbsp;' + live + ' working tools online</span></span>' +
      '<h1 class="display split">I build <span class="rot" data-words="dashboards|reports|web apps|analyses|calculators"><span>dashboards</span></span><br>that <span class="serif grad">actually</span> work.</h1>' +
      '<p class="lead fade-up" style="--dl:.95s">I\'m Muhammad Muneeb, a planning engineer turned data analyst and developer. Power BI, SPSS, Excel and the web. I build and launch real apps, and every tool here works: open one and try it with your own numbers.</p>' +
      '<div class="actions fade-up" style="--dl:1.1s"><a class="btn mag" href="#/apps" data-jump="apps">See my apps live <span class="arr">↓</span></a><a class="btn ghost mag" href="#/projects">Explore the tools</a><a class="btn ghost mag" href="#/hire">Start a project</a></div>' +
      '<div class="stats-row fade-up" style="--dl:1.3s"><div><b data-count="' + APPSL.length + '">0</b>live apps</div><div><b data-count="' + live + '">0</b>working tools</div><div><b data-count="' + CATS.length + '">0</b>service areas</div></div>' +
      '</div></section>' + showcase() +
      '<section class="wall" aria-label="Screenshots of working tools"><div class="mq" style="--dur:70s">' + tiles(WALL.slice(0, half)) + '</div><div class="mq rev" style="--dur:80s">' + tiles(WALL.slice(half)) + '</div></section>' +
      '<section class="sec"><div class="wrap"><div class="sec-head" data-reveal><span class="kicker">What I do</span><h2 class="title">Data, documents and the web, <span class="serif grad">done properly</span>.</h2><p>Each area links to working tools you can open and test, so you can see how I work before you write to me.</p><a class="btn ghost sm" href="#/about" style="margin-top:14px">Watch every skill as a live demo <span class="arr">→</span></a></div><div class="bento">' +
      svc.map(function (s, i) { return '<a class="spot ' + s[0] + '" data-reveal style="--d:' + i + '" href="#/projects?category=' + s[1] + '">' + s[4] + '<h3>' + s[2] + '</h3><p>' + s[3] + '</p><span class="more"><b>' + liveCount(s[1]) + ' working tools</b><span class="arr">→</span></span></a>'; }).join('') +
      '</div></div></section>' +
      '<div class="words" aria-hidden="true" style="--dur:50s"><div class="track">' + (function () { var w = '<b>Power BI</b><i>✦</i><em>dashboards</em><i>✦</i><b>SPSS</b><i>✦</i><em>research</em><i>✦</i><b>Excel</b><i>✦</i><em>automation</em><i>✦</i><b>Planning</b><i>✦</i><em>cost control</em><i>✦</i><b>PowerPoint</b><i>✦</i><em>reports</em><i>✦</i><b>Web apps</b><i>✦</i>'; return w + w; })() + '</div></div>' +
      '<section class="sec"><div class="wrap"><div class="sec-head" data-reveal style="display:flex;justify-content:space-between;align-items:flex-end;gap:20px;flex-wrap:wrap;max-width:none"><div><span class="kicker">Try them</span><h2 class="title">A few tools. <span class="serif grad">All working.</span></h2></div><a class="btn ghost sm" href="#/projects">See all ' + live + ' <span class="arr">→</span></a></div><div class="cards">' + picks.map(card).join('') + '</div></div></section>' +
      '<section class="sec tight"><div class="wrap"><div class="sec-head center" data-reveal><span class="kicker">How it works</span><h2 class="title">From brief to delivery in <span class="serif grad">three steps</span>.</h2></div><div class="steps">' +
      [['Send a short brief', 'Tell me what you have (files, data, a rough idea) and what you need at the end.'], ['Get scope, price and timing', 'I reply with what I will build, a fixed starting price and a delivery date.'], ['Delivery and walkthrough', 'You get the files, a short walkthrough and a revision round to make it fit.']].map(function (s, i) { return '<div class="spot" data-reveal style="--d:' + i * 2 + '"><div class="n">' + (i + 1) + '</div><h3>' + s[0] + '</h3><p>' + s[1] + '</p></div>'; }).join('') +
      '</div></div></section>' +
      '<section class="sec"><div class="wrap"><div class="band" data-reveal="scale">' + aurora() + '<h2>Have data that needs a <span class="serif grad">dashboard</span>?</h2><p>Send a brief and get a reply with scope, price and timing. No obligation.</p><div class="actions"><a class="btn mag" href="#/hire">Start a project <span class="arr">→</span></a><a class="btn ghost mag" href="#/projects">Browse the work</a></div></div></div></section>';
  }

  /* ---------- launched apps: demo players ---------- */
  var APPSL = window.APPS || (typeof APPS !== 'undefined' ? APPS : []);
  function au(n) { return 'apps/' + n + '.webp'; }
  function hostOf(a) { return a.link ? a.link.replace(/^https?:\/\//, '').replace(/[?#].*$/, '').replace(/\/$/, '') : a.slug + ' · demo'; }
  var CUR = [[30, 62], [62, 44], [44, 70], [70, 38], [38, 52]];
  function player(a, big) {
    var s = a.slides.map(function (x) { return { img: x[0], cap: x[1] }; });
    if (a.video) s.unshift({ video: a.video, cap: 'Gameplay trailer (muted)' });
    var stage = s.map(function (x, i) {
      var c = CUR[i % CUR.length];
      var inner = x.video ? '<video muted loop playsinline preload="none" poster="' + au(x.video.poster) + '" data-src="apps/' + x.video.src + '" aria-label="' + e(a.name) + ' gameplay video"></video>'
        : '<img src="' + au(x.img) + '" alt="' + e(a.name + ': ' + x.cap) + '" width="1280" height="723" loading="lazy" decoding="async">';
      return '<figure class="dp-s' + (i ? '' : ' on') + (x.video ? ' dp-v' : '') + '" data-cap="' + e(x.cap) + '" data-cx="' + c[0] + '" data-cy="' + c[1] + '">' + inner + '</figure>';
    }).join('');
    var bars = s.map(function () { return '<i><b></b></i>'; }).join('');
    return '<div class="demo' + (big ? ' big' : '') + (a.phone ? ' has-phone' : '') + '" data-demo style="--acc:' + a.accent + '">' +
      '<div class="dp-win"><div class="dp-bar"><span class="dots"><i></i><i></i><i></i></span><span class="dp-url">' + e(hostOf(a)) + '</span><span class="dp-live"><i></i>' + (a.link ? 'Live' : 'Demo') + '</span></div>' +
      '<div class="dp-stage">' + stage + '<span class="dp-cursor" aria-hidden="true"></span><div class="dp-prog" aria-hidden="true">' + bars + '</div></div>' +
      '<div class="dp-cap"><b class="dp-n">1/' + s.length + '</b><span class="dp-t">' + e(s[0].cap) + '</span><span class="dp-ctl"><button type="button" data-a="prev" aria-label="Previous screen">‹</button><button type="button" data-a="play" aria-label="Pause demo">❚❚</button><button type="button" data-a="next" aria-label="Next screen">›</button></span></div></div>' +
      (a.phone ? '<div class="dp-phone" aria-hidden="true"><span class="notch"></span><img src="' + au(a.phone[0]) + '" alt="" width="420" height="756" loading="lazy" decoding="async"></div>' : '') +
      '</div>';
  }
  function appInfo(a, full) {
    var btns = (a.link ? '<a class="btn mag" href="' + e(a.link) + '" target="_blank" rel="noopener">' + e(a.linkLabel || 'Open') + ' <span class="arr">↗</span></a>' : '') +
      (full ? '' : '<a class="btn ghost mag" href="#/app/' + a.slug + '">Full demo <span class="arr">→</span></a>');
    return '<div class="app-info"><span class="kicker">' + e(a.kind) + '</span><h3>' + e(a.name) + '</h3><p class="tagline">' + e(a.tagline) + '</p>' +
      (full ? '<p class="muted">' + e(a.summary) + '</p>' : '') +
      '<div class="tech">' + a.tech.map(function (t) { return '<span>' + e(t) + '</span>'; }).join('') + '</div>' +
      (btns ? '<div class="actions">' + btns + '</div>' : '') + (a.link ? '' : '<p class="note">Watch the gameplay demo above. Play link shared on request.</p>') + '</div>';
  }
  function showcase() {
    return '<section class="sec apps-sec" id="apps"><div class="wrap"><div class="sec-head" data-reveal style="display:flex;justify-content:space-between;align-items:flex-end;gap:20px;flex-wrap:wrap;max-width:none"><div><span class="kicker">Launched products</span><h2 class="title">Apps I built, <span class="serif grad">running live</span>.</h2><p class="muted" style="max-width:620px;margin:0">Real products, not mockups. Each demo plays screens from the live site. Pick one to watch it.</p></div><a class="btn ghost sm" href="#/apps">All ' + APPSL.length + ' with full demos <span class="arr">→</span></a></div>' +
      '<div class="showcase" data-reveal><div class="sc-tabs" role="tablist" aria-label="Choose an app">' + APPSL.map(function (a, i) { return '<button type="button" role="tab" aria-selected="' + (i ? 'false' : 'true') + '" data-app="' + a.slug + '" style="--acc:' + a.accent + '"><b>' + e(a.name) + '</b><span>' + e(a.kind) + '</span></button>'; }).join('') + '</div>' +
      '<div class="sc-panel" id="scp">' + scPanel(APPSL[0]) + '</div></div></div></section>';
  }
  function scPanel(a) { return '<div class="sc-grid">' + player(a) + appInfo(a) + '</div>'; }
  function appsPage() {
    return '<section class="wrap page-head"><div class="crumbs"><a href="#/">Home</a> / Apps</div><h1 class="split">Apps and sites I <span class="serif grad">launched</span></h1><p>' + APPSL.length + ' live products: SaaS apps, a 3D game, learning apps and stores. Every demo plays real screens, so you can see each one working before you open it.</p></section>' +
      '<div class="wrap app-rows">' + APPSL.map(function (a, i) { return '<article class="app-row" data-reveal id="a-' + a.slug + '">' + player(a) + appInfo(a) + '</article>'; }).join('') + '</div>' +
      '<section class="sec tight"><div class="wrap"><div class="band" data-reveal="scale">' + aurora() + '<h2>Want an app like these for your <span class="serif grad">business</span>?</h2><p>Send a short brief and get scope, price and timing back.</p><div class="actions"><a class="btn mag" href="#/hire">Start a project <span class="arr">→</span></a></div></div></div></section>';
  }
  function appDetail(slug) {
    var a = APPSL.find(function (x) { return x.slug === slug; });
    if (!a) return notFound();
    var steps = a.slides.map(function (x, i) { return '<li><button type="button" data-go="' + (i + (a.video ? 1 : 0)) + '"><img src="' + au(x[0]) + '" alt="" width="320" height="181" loading="lazy"><span><b>Screen ' + (i + 1) + '</b>' + e(x[1]) + '</span></button></li>'; }).join('');
    return '<section class="wrap page-head"><div class="crumbs"><a href="#/">Home</a> / <a href="#/apps">Apps</a> / ' + e(a.name) + '</div><h1>' + e(a.name) + '</h1><p>' + e(a.tagline) + '</p></section>' +
      '<div class="wrap"><div data-reveal>' + player(a, true) + '</div>' +
      '<div class="detail"><div class="prose"><h2>What it does</h2><p class="muted">' + e(a.summary) + '</p><h2>Walkthrough</h2><ol class="steps-list">' + steps + '</ol></div>' +
      '<aside><h3>Features</h3><ul class="feat">' + a.features.map(function (f) { return '<li>' + e(f) + '</li>'; }).join('') + '</ul><h3>Built with</h3><div class="tech">' + a.tech.map(function (t) { return '<span>' + e(t) + '</span>'; }).join('') + '</div>' +
      (a.link ? '<div class="actions" style="margin-top:22px"><a class="btn mag" href="' + e(a.link) + '" target="_blank" rel="noopener">' + e(a.linkLabel || 'Open') + ' <span class="arr">↗</span></a></div>' : '') +
      '<div class="actions" style="margin-top:12px"><a class="btn ghost" href="#/hire">Build something similar <span class="arr">→</span></a></div></aside></div></div>';
  }
  var demos = [], dio = null;
  var RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
  function wireDemo(el) {
    var sl = [].slice.call(el.querySelectorAll('.dp-s')), bars = [].slice.call(el.querySelectorAll('.dp-prog i')), cur = el.querySelector('.dp-cursor');
    var n = el.querySelector('.dp-n'), t = el.querySelector('.dp-t'), pb = el.querySelector('[data-a=play]');
    var st = { i: 0, timer: 0, playing: !RM, visible: false, el: el };
    function dur(i) { var v = sl[i].querySelector('video'); return v ? 17500 : 3800; }
    function show(i) {
      st.i = (i + sl.length) % sl.length;
      sl.forEach(function (s, k) { s.classList.toggle('on', k === st.i); var v = s.querySelector('video'); if (v && k !== st.i) v.pause(); });
      bars.forEach(function (b, k) { b.className = k < st.i ? 'done' : ''; });
      n.textContent = (st.i + 1) + '/' + sl.length; t.textContent = sl[st.i].getAttribute('data-cap');
      if (cur) { cur.style.left = sl[st.i].getAttribute('data-cx') + '%'; cur.style.top = sl[st.i].getAttribute('data-cy') + '%'; cur.classList.remove('tap'); setTimeout(function () { cur.classList.add('tap'); }, 900); }
      var v = sl[st.i].querySelector('video');
      if (v && st.visible) { if (!v.src) v.src = v.getAttribute('data-src'); var p = v.play(); if (p && p.catch) p.catch(function () {}); }
      schedule();
    }
    function schedule() {
      clearTimeout(st.timer);
      var b = bars[st.i]; if (b) { b.className = ''; void b.offsetWidth; }
      if (st.playing && st.visible) { if (b) { b.style.setProperty('--dur', dur(st.i) + 'ms'); b.className = 'run'; } st.timer = setTimeout(function () { show(st.i + 1); }, dur(st.i)); }
    }
    function setPlay(p) { st.playing = p; pb.textContent = p ? '❚❚' : '▶'; pb.setAttribute('aria-label', p ? 'Pause demo' : 'Play demo'); var v = sl[st.i].querySelector('video'); if (v) { if (p && st.visible) { if (!v.src) v.src = v.getAttribute('data-src'); v.play().catch(function () {}); } else v.pause(); } schedule(); }
    el.querySelector('[data-a=prev]').onclick = function () { show(st.i - 1); };
    el.querySelector('[data-a=next]').onclick = function () { show(st.i + 1); };
    pb.onclick = function () { setPlay(!st.playing); };
    if (RM) pb.textContent = '▶';
    var sx = 0; el.querySelector('.dp-stage').addEventListener('touchstart', function (ev) { sx = ev.touches[0].clientX; }, { passive: true });
    el.querySelector('.dp-stage').addEventListener('touchend', function (ev) { var dx = ev.changedTouches[0].clientX - sx; if (Math.abs(dx) > 40) show(st.i + (dx < 0 ? 1 : -1)); }, { passive: true });
    st.show = show; st.vis = function (v) { st.visible = v; var vid = sl[st.i].querySelector('video'); if (vid) { if (v && st.playing) { if (!vid.src) vid.src = vid.getAttribute('data-src'); vid.play().catch(function () {}); } else vid.pause(); } schedule(); };
    el._demo = st; demos.push(st);
    if (dio) dio.observe(el); else st.vis(true);
    show(0);
    return st;
  }
  function wireDemos(root) {
    demos.forEach(function (d) { clearTimeout(d.timer); }); demos = [];
    if (dio) dio.disconnect();
    dio = 'IntersectionObserver' in window ? new IntersectionObserver(function (es) { es.forEach(function (en) { if (en.target._demo) en.target._demo.vis(en.isIntersecting); }); }, { threshold: 0.25 }) : null;
    (root || document).querySelectorAll('[data-demo]').forEach(wireDemo);
    var tabs = document.querySelectorAll('.sc-tabs [data-app]'), scp = document.getElementById('scp');
    tabs.forEach(function (b) {
      b.onclick = function () {
        tabs.forEach(function (x) { x.setAttribute('aria-selected', x === b ? 'true' : 'false'); });
        var old = scp.querySelector('[data-demo]'); if (old && old._demo) { clearTimeout(old._demo.timer); if (dio) dio.unobserve(old); }
        scp.innerHTML = scPanel(APPSL.find(function (a) { return a.slug === b.getAttribute('data-app'); }));
        scp.classList.remove('swap'); void scp.offsetWidth; scp.classList.add('swap');
        wireDemo(scp.querySelector('[data-demo]'));
        if (b.scrollIntoView && innerWidth < 760) b.scrollIntoView({ inline: 'center', block: 'nearest', behavior: 'smooth' });
      };
    });
    document.querySelectorAll('[data-jump]').forEach(function (b) { b.onclick = function (ev) { var t = document.getElementById(b.getAttribute('data-jump')); if (t) { ev.preventDefault(); t.scrollIntoView({ behavior: 'smooth', block: 'start' }); } }; });
    document.querySelectorAll('[data-go]').forEach(function (b) {
      b.onclick = function () { var d = document.querySelector('[data-demo]'); if (d && d._demo) { d._demo.show(+b.getAttribute('data-go')); d.scrollIntoView({ behavior: 'smooth', block: 'center' }); } };
    });
  }

  /* ---------- workspace: project browser ---------- */
  var st = null, deb = 0;
  function parse(q) {
    var qs = new URLSearchParams(q || '');
    return { q: qs.get('q') || '', category: qs.get('category') || '', sub: qs.get('sub') || '', label: qs.has('label') ? qs.get('label') : 'Live Demo', page: Math.max(1, parseInt(qs.get('page'), 10) || 1) };
  }
  function qstr(s) {
    var u = new URLSearchParams();
    if (s.q) u.set('q', s.q); if (s.category) u.set('category', s.category); if (s.sub) u.set('sub', s.sub);
    if (s.label !== 'Live Demo') u.set('label', s.label); if (s.page > 1) u.set('page', s.page);
    var t = u.toString(); return '#/projects' + (t ? '?' + t : '');
  }
  function list(q) {
    st = parse(q);
    return '<section class="wrap page-head"><div class="crumbs"><a href="#/">Home</a> / Work</div><h1 id="lh"></h1><p id="lb"></p></section><div class="wrap"><div class="toolbar"><input type="search" id="fq" value="' + e(st.q) + '" placeholder="Search by name, topic or technology" aria-label="Search projects" autocomplete="off"><select id="fc" aria-label="Category"><option value="">All categories</option>' + CATS.map(function (c) { return '<option value="' + c.slug + '"' + (c.slug === st.category ? ' selected' : '') + '>' + e(c.name) + '</option>'; }).join('') + '</select><div class="seg" id="fl" role="group" aria-label="Show">' + [['Live Demo', 'Working tools'], ['Concept', 'Concepts'], ['Simulated Demo', 'Simulated'], ['all', 'All']].map(function (x) { return '<button type="button" data-l="' + x[0] + '"' + (st.label === x[0] ? ' class="on"' : '') + '>' + x[1] + '</button>'; }).join('') + '</div></div><div id="res" class="fast"></div></div>';
  }
  function results() {
    var terms = st.q.toLowerCase().split(/\s+/).filter(Boolean);
    var r = P.filter(function (p) {
      if (st.category && p.c !== st.category) return false;
      if (st.sub && p.sc !== st.sub) return false;
      if (st.label !== 'all' && p.l !== st.label) return false;
      if (!terms.length) return true;
      var hay = (p.t + ' ' + p.g + ' ' + p.m + ' ' + p.te.join(' ') + ' ' + p.f.join(' ') + ' ' + catBy[p.c].name + ' ' + p.sc).toLowerCase();
      return terms.every(function (t) { return hay.indexOf(t) >= 0; });
    });
    r.sort(function (a, b) { return (b.l === 'Live Demo') - (a.l === 'Live Demo'); });
    var pages = Math.max(1, Math.ceil(r.length / PER)); if (st.page > pages) st.page = pages;
    var c = st.category && catBy[st.category];
    document.getElementById('lh').textContent = c ? c.name : (st.label === 'Live Demo' ? 'Working tools' : st.label === 'Concept' ? 'Design concepts' : st.label === 'Simulated Demo' ? 'Simulated demos' : 'All projects');
    document.getElementById('lb').textContent = c ? c.blurb : (st.label === 'Live Demo' ? 'Real tools that run in your browser. Open any of them and try it.' : st.label === 'all' ? 'Working tools first, then labelled concepts and simulated demos.' : 'Labelled design ideas, not built client work.');
    var noun = st.label === 'Live Demo' ? 'working tools' : st.label === 'Concept' ? 'concepts' : st.label === 'Simulated Demo' ? 'simulated demos' : 'projects';
    var h = '';
    if (c) {
      var subs = c.subs.filter(function (s) { return s === st.sub || P.some(function (p) { return p.c === c.slug && p.sc === s && (st.label === 'all' || p.l === st.label); }); });
      if (subs.length > 1 || st.sub) h += '<div class="chips"><button class="chip' + (!st.sub ? ' on' : '') + '" data-sub="">All</button>' + subs.map(function (s) { return '<button class="chip' + (st.sub === s ? ' on' : '') + '" data-sub="' + e(s) + '">' + e(s) + '</button>'; }).join('') + '</div>';
    }
    h += '<p class="count">' + r.length + ' ' + (r.length === 1 ? noun.replace(/s$/, '') : noun) + (pages > 1 ? ' · page ' + st.page + ' of ' + pages : '') + '</p>';
    h += r.length ? '<div class="cards">' + r.slice((st.page - 1) * PER, st.page * PER).map(card).join('') + '</div>' : '<div class="empty">Nothing matches that search. Try a shorter word, or switch to <button class="chip" data-l2="all">All</button>.</div>';
    if (pages > 1) {
      var o = '', show = {}; [1, 2, pages - 1, pages, st.page - 1, st.page, st.page + 1].forEach(function (n) { if (n >= 1 && n <= pages) show[n] = 1; });
      if (st.page > 1) o += '<a href="' + qstr(Object.assign({}, st, { page: st.page - 1 })) + '" data-page="' + (st.page - 1) + '" aria-label="Previous page">←</a>';
      var last = 0; for (var n = 1; n <= pages; n++) { if (!show[n]) continue; if (n - last > 1) o += '<span class="gap">…</span>'; o += n === st.page ? '<span class="cur">' + n + '</span>' : '<a href="' + qstr(Object.assign({}, st, { page: n })) + '" data-page="' + n + '">' + n + '</a>'; last = n; }
      if (st.page < pages) o += '<a href="' + qstr(Object.assign({}, st, { page: st.page + 1 })) + '" data-page="' + (st.page + 1) + '" aria-label="Next page">→</a>';
      h += '<nav class="pager">' + o + '</nav>';
    }
    var res = document.getElementById('res'); res.innerHTML = h; Motion.init(res);
  }
  function sync(scroll) {
    history.replaceState(null, '', qstr(st)); results();
    if (scroll) { var tb = document.querySelector('.page-head'); if (tb) window.scrollTo({ top: tb.offsetTop + tb.offsetHeight - 70, behavior: 'smooth' }); }
  }
  function wireList() {
    results();
    var fq = document.getElementById('fq');
    fq.addEventListener('input', function () { clearTimeout(deb); deb = setTimeout(function () { st.q = fq.value.trim(); st.page = 1; sync(); }, 160); });
    fq.addEventListener('keydown', function (ev) { if (ev.key === 'Enter') { ev.preventDefault(); clearTimeout(deb); st.q = fq.value.trim(); st.page = 1; sync(); } });
    document.getElementById('fc').addEventListener('change', function (ev) { st.category = ev.target.value; st.sub = ''; st.page = 1; sync(); });
    document.getElementById('fl').addEventListener('click', function (ev) { var b = ev.target.closest('button'); if (!b) return; st.label = b.getAttribute('data-l'); st.page = 1; document.querySelectorAll('#fl button').forEach(function (x) { x.classList.toggle('on', x === b); }); sync(); });
    document.getElementById('res').addEventListener('click', function (ev) {
      var t = ev.target.closest('[data-sub],[data-page],[data-l2]'); if (!t) return;
      ev.preventDefault();
      if (t.hasAttribute('data-sub')) { st.sub = t.getAttribute('data-sub'); st.page = 1; sync(); }
      else if (t.hasAttribute('data-page')) { st.page = +t.getAttribute('data-page'); sync(true); }
      else { st.label = 'all'; st.page = 1; document.querySelectorAll('#fl button').forEach(function (x) { x.classList.toggle('on', x.getAttribute('data-l') === 'all'); }); sync(); }
    });
  }

  /* ---------- project page ---------- */
  function detail(slug) {
    var p = P.find(function (x) { return x.s === slug; });
    if (!p) return notFound();
    var c = catBy[p.c];
    var rel = P.filter(function (x) { return x.c === p.c && x !== p && x.l === p.l; }).sort(function (a, b) { return (b.sc === p.sc) - (a.sc === p.sc); }).slice(0, 4);
    var what = p.l === 'Live Demo' ? 'A working tool you can use right here. It runs on sample data or whatever you type in; nothing is sent to a server, and it is not a client deployment.' : p.l === 'Concept' ? 'A design concept. It shows how the idea could look and work; it has not been built for or deployed to a real client.' : 'A simulated demonstration with sample data. Names, figures and records are fictional and nothing here is a live deployment.';
    var top = p.l === 'Live Demo' && p.dm
      ? '<div class="frame spot" data-reveal="scale"><div class="frame-bar"><span class="dots"><i></i><i></i><i></i></span><span class="ft">' + e(p.t) + '</span><a href="' + p.dm + '" target="_blank" rel="noopener">Open full screen ↗</a></div><iframe src="' + p.dm + '" title="' + e(p.t) + ' (live tool)" loading="lazy"></iframe></div>'
      : '<img class="hero-img" data-reveal="scale" src="' + img(p) + '" alt="' + e(p.t) + ' mockup" width="900" height="560">';
    return '<section class="wrap page-head"><div class="crumbs"><a href="#/projects">Work</a> / <a href="#/projects?category=' + c.slug + '">' + e(c.name) + '</a> / <a href="#/projects?category=' + c.slug + '&sub=' + encodeURIComponent(p.sc) + '">' + e(p.sc) + '</a></div>' + lab(p.l) + '<h1 class="split" style="margin-top:12px">' + e(p.t) + '</h1><p>' + e(p.g) + '</p><div class="actions" style="justify-content:flex-start;margin-top:22px">' + (p.dm ? '<a class="btn mag" href="' + p.dm + '" target="_blank" rel="noopener">Open the tool <span class="arr">↗</span></a>' : '') + '<a class="btn ghost mag" href="#/hire?from=' + p.s + '">Get a version for your data</a></div></section>' +
      '<div class="wrap">' + top + '<div class="detail"><div class="prose" data-reveal><h2>Overview</h2><p>' + e(p.d) + '</p><h2>The problem it solves</h2><p>' + e(p.pr) + '</p><h2>Approach</h2><p>' + e(p.ap) + '</p></div><aside data-reveal style="--d:2"><div class="note">' + what + '</div><h3>Key features</h3><ul class="feat">' + p.f.map(function (f) { return '<li>' + e(f) + '</li>'; }).join('') + '</ul><h3>Built with</h3><div class="chips" style="flex-wrap:wrap;overflow:visible">' + p.te.map(function (t) { return '<span class="chip">' + e(t) + '</span>'; }).join('') + '</div>' + (p.rp ? '<p style="margin-top:16px"><a class="muted" href="' + p.rp + '" target="_blank" rel="noopener">View source code ↗</a></p>' : '') + '</aside></div>' +
      (rel.length ? '<div class="sec-head" data-reveal style="margin:70px 0 24px"><span class="kicker">Related</span><h2 class="title" style="font-size:clamp(1.5rem,3vw,2.2rem)">More in ' + e(c.name) + '</h2></div><div class="cards">' + rel.map(card).join('') + '</div>' : '') + '</div>';
  }

  /* ---------- skills ---------- */
  /* ---------- skills demo lab ---------- */
  var SKL = typeof SKILLS !== 'undefined' ? SKILLS : [];
  function skillDemo(d) {
    if (d[0] === 'app') { var a = APPSL.find(function (x) { return x.slug === d[1]; }); return a ? { kind: 'app', a: a, name: a.name, img: au(a.slides[0][0]) } : null; }
    var p = P.find(function (x) { return x.s === d[1]; }); return p ? { kind: 'tool', p: p, name: p.t, img: img(p) } : null;
  }
  function labStage(k, di) {
    var ds = k.demos.map(skillDemo).filter(Boolean), d = ds[di] || ds[0];
    var tabs = '<div class="lab-tabs" role="tablist" aria-label="Demos for ' + e(k.name) + '">' + ds.map(function (x, i) { return '<button type="button" role="tab" data-di="' + i + '" aria-selected="' + (x === d ? 'true' : 'false') + '"><img src="' + x.img + '" alt="" width="96" height="60" loading="lazy"><span><b>' + e(x.name) + '</b><em>' + (x.kind === 'app' ? 'My live product' : 'Working sample') + '</em></span></button>'; }).join('') + '</div>';
    var body;
    if (d.kind === 'app') {
      body = player(d.a) + '<div class="lab-foot"><span class="lab live">My live product</span><span class="muted">' + e(d.a.tagline) + '</span>' + (d.a.link ? '<a class="btn sm mag" href="' + e(d.a.link) + '" target="_blank" rel="noopener">' + e(d.a.linkLabel || 'Open') + ' <span class="arr">↗</span></a>' : '') + '<a class="btn ghost sm" href="#/app/' + d.a.slug + '">Full demo <span class="arr">→</span></a></div>';
    } else {
      body = '<div class="dp-win lab-win"><div class="dp-bar"><span class="dots"><i></i><i></i><i></i></span><span class="dp-url">' + e(d.p.t) + '</span><span class="dp-live"><i></i>Running</span></div><div class="lab-frame"><iframe src="' + e(d.p.dm) + '" title="' + e(d.p.t) + ' working demo" loading="lazy"></iframe></div></div>' +
        '<div class="lab-foot"><span class="lab demo">Sample demo</span><span class="muted">' + e(d.p.g || d.p.m) + '. Runs on sample data or what you type, in your browser.</span><a class="btn ghost sm" href="#/project/' + d.p.s + '">Open full screen <span class="arr">→</span></a></div>';
    }
    return '<div class="lab-head"><div><span class="lvl ' + k.level + '">' + k.level + '</span><h2>' + e(k.name) + '</h2><p class="muted">' + e(k.blurb) + '</p></div><a class="btn sm mag" href="#/hire">Hire me for this <span class="arr">→</span></a></div>' + tabs + '<div class="lab-body">' + body + '</div>';
  }
  function about(q) {
    var sel = new URLSearchParams(q || '').get('skill'), k0 = SKL.find(function (k) { return k.id === sel; }) || SKL[0];
    return '<section class="wrap page-head"><div class="crumbs"><a href="#/">Home</a> / Skills</div><h1 class="split">Every skill, <span class="serif grad">as a live demo</span></h1><p>Pick a skill and watch it work. Green tags are my own live products; the others are working sample tools that run on sample data in your browser. Levels are honest: how much is proven experience and how much is newer work.</p></section><div class="wrap">' +
      '<div class="legend" data-reveal><span class="lvl demonstrated">demonstrated</span> backed by work, live products or qualifications <span class="lvl developing">developing</span> offered, with working builds <span class="lvl conceptual">conceptual</span> showcase only</div>' +
      '<div class="skill-lab" data-reveal><div class="lab-list" role="tablist" aria-label="Skills">' + SKL.map(function (k) { return '<button type="button" role="tab" data-skill="' + k.id + '" aria-selected="' + (k === k0 ? 'true' : 'false') + '"><b>' + e(k.name) + '</b><span class="lvl ' + k.level + '">' + k.level + '</span><em>' + k.demos.length + (k.demos.length > 1 ? ' demos' : ' demo') + '</em></button>'; }).join('') + '</div><div class="lab-stage" id="labst" data-skill="' + k0.id + '">' + labStage(k0, 0) + '</div></div>' +
      '<div class="sec-head" data-reveal style="margin:70px 0 20px"><span class="kicker">All areas</span><h2 class="title" style="font-size:clamp(1.5rem,3vw,2.2rem)">' + CATS.length + ' service areas</h2></div><div class="tbl" data-reveal><table><thead><tr><th>Area</th><th>Level</th><th>Working tools</th></tr></thead><tbody>' + CATS.map(function (c) { return '<tr><td><a href="#/projects?category=' + c.slug + '">' + e(c.name) + '</a></td><td><span class="lvl ' + c.skill + '">' + c.skill + '</span></td><td>' + liveCount(c.slug) + '</td></tr>'; }).join('') + '</tbody></table></div></div>';
  }
  function wireLab() {
    var st = document.getElementById('labst'); if (!st) return;
    function render(id, di, scroll) {
      var k = SKL.find(function (x) { return x.id === id; }); if (!k) return;
      var old = st.querySelector('[data-demo]'); if (old && old._demo) clearTimeout(old._demo.timer);
      st.setAttribute('data-skill', id); st.innerHTML = labStage(k, di);
      st.classList.remove('swap'); void st.offsetWidth; st.classList.add('swap');
      document.querySelectorAll('.lab-list [data-skill]').forEach(function (b) { b.setAttribute('aria-selected', b.getAttribute('data-skill') === id ? 'true' : 'false'); });
      var ls = document.querySelector('.lab-list'), sb = ls && ls.querySelector('[aria-selected=true]');
      if (sb) { var lr = ls.getBoundingClientRect(), br = sb.getBoundingClientRect(), bh = scroll ? 'smooth' : 'auto';
        if (innerWidth < 980) ls.scrollTo({ left: ls.scrollLeft + br.left - lr.left - 22, behavior: bh });
        else if (br.top < lr.top || br.bottom > lr.bottom) ls.scrollTo({ top: ls.scrollTop + br.top - lr.top - 8, behavior: bh }); }
      var dm = st.querySelector('[data-demo]'); if (dm) wireDemo(dm);
      st.querySelectorAll('[data-di]').forEach(function (b) { b.onclick = function () { render(id, +b.getAttribute('data-di')); }; });
      if (scroll && innerWidth < 980) st.scrollIntoView({ behavior: 'smooth', block: 'start' });
      try { history.replaceState(null, '', '#/about?skill=' + id); } catch (x) {}
    }
    document.querySelectorAll('.lab-list [data-skill]').forEach(function (b) { b.onclick = function () { render(b.getAttribute('data-skill'), 0, true); }; });
    render(st.getAttribute('data-skill'), 0, false);
  }



  /* ---------- hire ---------- */
  function hire(q) {
    var S = window.SITE || { packages: [] }, qs = new URLSearchParams(q || ''), from = qs.get('from') || '', sel = qs.get('pkg') || '';
    var t = from && P.find(function (x) { return x.s === from; });
    var pk = (S.packages || []).map(function (p, i) { return '<div class="panel spot pkg' + (p.id === sel ? ' sel' : '') + '" data-reveal style="--d:' + i + '"><h3>' + e(p.name) + '</h3><div class="price">' + e(p.price) + '</div><span class="muted" style="font-size:.88rem">Typical delivery: ' + e(p.time) + '</span><ul>' + p.points.map(function (x) { return '<li>' + e(x) + '</li>'; }).join('') + '</ul><button type="button" class="btn ghost sm" data-pk="' + e(p.id) + '">Ask about this <span class="arr">→</span></button></div>'; }).join('');
    return '<section class="hero-motion short">' + aurora() + '<div class="wrap hero-inner"><span class="eyebrow fade-up" style="--dl:.05s"><span class="dot"></span><b>Taking new projects</b></span><h1 class="display split" style="font-size:clamp(2.3rem,5.4vw,4.4rem)">Let\'s build it around <span class="serif grad">your data</span>.</h1><p class="lead fade-up" style="--dl:.8s">Tell me what you need and I will reply with scope, price and timing.' + (t ? ' You were looking at <b style="color:var(--text)">' + e(t.t) + '</b>.' : '') + '</p></div></section>' +
      '<div class="wrap"><div class="cards" style="grid-template-columns:repeat(auto-fit,minmax(260px,1fr))">' + pk + '</div>' +
      '<div class="formwrap" id="form" data-reveal><div><span class="kicker">Request a quote</span><h2 class="title" style="font-size:clamp(1.6rem,3vw,2.4rem)">Tell me about the <span class="serif grad">project</span>.</h2><p class="muted">No obligation. Prices are starting points and the final price depends on the scope we agree. I do not promise specific business results.</p></div><form id="qf" class="panel"><label>Your name<input name="name" required autocomplete="name"></label><label>Your email<input name="email" type="email" required autocomplete="email"></label><label>Package<select name="pkg" id="ps"><option value="custom">Something else</option>' + (S.packages || []).map(function (p) { return '<option value="' + e(p.id) + '"' + (p.id === sel ? ' selected' : '') + '>' + e(p.name) + '</option>'; }).join('') + '</select></label><label>What do you need?<textarea name="need" rows="5" required>' + (t ? 'I was looking at "' + e(t.t) + '" and would like something similar for my own data.' : '') + '</textarea></label><label>Budget and deadline (optional)<input name="budget"></label><button class="btn" type="submit">Send request <span class="arr">→</span></button><p id="qm" class="muted" role="status" style="margin:12px 0 0;font-size:.9rem"></p></form></div></div>';
  }
  function submitQuote(ev) {
    ev.preventDefault();
    var S = window.SITE || {}, fd = Object.fromEntries(new FormData(ev.target)), m = document.getElementById('qm');
    var msg = 'Quote request\nName: ' + fd.name + '\nEmail: ' + fd.email + '\nPackage: ' + fd.pkg + '\nBudget/deadline: ' + (fd.budget || '-') + '\n\n' + fd.need;
    try { var L = JSON.parse(localStorage.getItem('leads_site') || '[]'); L.push(Object.assign({}, fd, { at: new Date().toISOString() })); localStorage.setItem('leads_site', JSON.stringify(L)); } catch (x) {}
    if (S.formEndpoint) { m.textContent = 'Sending…'; fetch(S.formEndpoint, { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify(fd) }).then(function (r) { m.textContent = r.ok ? 'Thank you. I will reply by email soon.' : 'Could not send. Please email instead.'; }).catch(function () { m.textContent = 'Could not send. Please email instead.'; }); return; }
    if (S.email) { m.textContent = 'Opening your email app…'; location.href = 'mailto:' + S.email + '?subject=' + encodeURIComponent('Quote request: ' + fd.pkg) + '&body=' + encodeURIComponent(msg); return; }
    if (S.whatsapp) { m.textContent = 'Opening WhatsApp…'; window.open('https://wa.me/' + S.whatsapp + '?text=' + encodeURIComponent(msg)); return; }
    m.textContent = 'Contact details are not set up on this site yet. Copy your request: ' + msg.replace(/\n/g, ' | ');
  }
  function wireHire() {
    var qf = document.getElementById('qf'); if (!qf) return;
    qf.onsubmit = submitQuote;
    document.querySelectorAll('[data-pk]').forEach(function (b) {
      b.onclick = function () {
        var id = b.getAttribute('data-pk'); document.getElementById('ps').value = id;
        document.querySelectorAll('.pkg').forEach(function (x) { x.classList.toggle('sel', x.contains(b)); });
        document.getElementById('form').scrollIntoView({ behavior: 'smooth', block: 'start' });
        setTimeout(function () { qf.querySelector('input[name=name]').focus({ preventScroll: true }); }, 500);
      };
    });
  }

  function admin() { return '<section class="wrap page-head"><h1>Admin</h1><p>This public site is static. The full admin (add, edit, feature and publish projects, manage categories) is part of the Next.js version in the source code and needs a server to run.</p></section>'; }
  function notFound() { return '<section class="wrap page-head" style="padding:80px 0"><h1 class="split">Page not <span class="serif grad">found</span>.</h1><p>The link may be old. <a href="#/" style="text-decoration:underline">Go home</a> or <a href="#/projects" style="text-decoration:underline">browse the work</a>.</p></section>'; }

  /* ---------- router ---------- */
  var nav = document.getElementById('nav'), mb = document.querySelector('.menu-btn');
  if (mb) mb.onclick = function () { var o = nav.classList.toggle('open'); mb.setAttribute('aria-expanded', o); };
  function route() {
    var h = location.hash.slice(1) || '/', i = h.indexOf('?'), path = i < 0 ? h : h.slice(0, i), q = i < 0 ? '' : h.slice(i + 1).split('#')[0], html, after = null, key = '';
    if (path === '/' || path === '') { html = home(); key = 'home'; }
    else if (path === '/apps') { html = appsPage(); key = 'apps'; }
    else if (path.indexOf('/app/') === 0) { html = appDetail(decodeURIComponent(path.slice(5))); key = 'apps'; }
    else if (path === '/projects') { html = list(q); after = wireList; key = 'projects'; }
    else if (path.indexOf('/project/') === 0) { html = detail(decodeURIComponent(path.slice(9))); key = 'projects'; }
    else if (path === '/about') { html = about(q); after = wireLab; key = 'about'; }
    else if (path === '/hire') { html = hire(q); after = wireHire; key = 'hire'; }
    else if (path === '/admin') { html = admin(); }
    else { html = notFound(); }
    app.classList.remove('page-enter'); void app.offsetWidth; app.innerHTML = html; app.classList.add('page-enter');
    wireDemos(app);
    if (after) after();
    nav.querySelectorAll('a').forEach(function (a) { a.classList.toggle('on', a.getAttribute('data-nav') === key && key !== 'hire' && key !== 'home'); });
    nav.classList.remove('open'); if (mb) mb.setAttribute('aria-expanded', 'false');
    document.title = (key === 'apps' ? ((APPSL.find(function (x) { return '/app/' + x.slug === path; }) || { name: 'Apps' }).name) + ' · ' : '') + (key === 'projects' && path !== '/projects' ? (P.find(function (x) { return '/project/' + x.s === path; }) || { t: 'Project' }).t + ' · ' : key === 'about' ? 'Skills · ' : key === 'hire' ? 'Hire me · ' : key === 'projects' ? 'Work · ' : '') + 'Muhammad Muneeb, data, dashboards and web tools';
    window.scrollTo(0, 0);
    Motion.init(app); Motion.refresh();
    if (key === 'hire' && /(^|&)pkg=/.test(q)) setTimeout(function () { var f = document.getElementById('form'); if (f) f.scrollIntoView({ behavior: 'smooth' }); }, 350);
  }
  addEventListener('hashchange', route);
  route();
})();
