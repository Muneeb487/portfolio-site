// Programmatic SVG mockups. Every project gets a distinct image derived from its
// theme (hues, variant, seed) plus a visual "kind" chosen by its category.
// These are illustrative mockups, not screenshots of real deployments.
import { rng } from './generate.mjs';

const W = 800, H = 500;
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const FONT = {
  sans: 'Inter,Segoe UI,Helvetica,Arial,sans-serif', serif: 'Georgia,Cambria,serif', mono: 'ui-monospace,Menlo,Consolas,monospace',
  rounded: 'ui-rounded,Nunito,Trebuchet MS,sans-serif', condensed: 'Arial Narrow,Roboto Condensed,Arial,sans-serif',
};

function palette(t) {
  const d = t.dark;
  return {
    bg: d ? `hsl(${t.hue} 28% 10%)` : `hsl(${t.hue} 40% 97%)`,
    panel: d ? `hsl(${t.hue} 24% 16%)` : '#ffffff',
    line: d ? `hsl(${t.hue} 20% 26%)` : `hsl(${t.hue} 25% 88%)`,
    text: d ? `hsl(${t.hue} 20% 92%)` : `hsl(${t.hue} 35% 14%)`,
    muted: d ? `hsl(${t.hue} 12% 62%)` : `hsl(${t.hue} 14% 46%)`,
    a: `hsl(${t.hue} 72% ${d ? 62 : 46}%)`,
    b: `hsl(${t.hue2} 70% ${d ? 62 : 50}%)`,
    soft: d ? `hsl(${t.hue} 30% 22%)` : `hsl(${t.hue} 60% 94%)`,
  };
}
const rect = (x, y, w, h, fill, rx = 0, extra = '') => `<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${Math.max(w, 0).toFixed(1)}" height="${Math.max(h, 0).toFixed(1)}" rx="${rx}" fill="${fill}" ${extra}/>`;
const text = (x, y, s, size, fill, weight = 400, anchor = 'start', extra = '') => `<text x="${x}" y="${y}" font-size="${size}" fill="${fill}" font-weight="${weight}" text-anchor="${anchor}" ${extra}>${esc(s)}</text>`;
const lines = (x, y, w, n, c, gap = 10, h = 5) => Array.from({ length: n }, (_, i) => rect(x, y + i * gap, i === n - 1 ? w * 0.6 : w, h, c, 2.5)).join('');

function bars(r, x, y, w, h, n, c, c2, rx = 3) {
  let o = ''; const bw = w / n;
  for (let i = 0; i < n; i++) { const bh = h * (0.2 + r() * 0.8); o += rect(x + i * bw + bw * 0.15, y + h - bh, bw * 0.7, bh, i % 5 === 4 ? c2 : c, rx); }
  return o;
}
function lineChart(r, x, y, w, h, c, area = true) {
  const n = 12; let v = 0.4 + r() * 0.3; const pts = [];
  for (let i = 0; i < n; i++) { v = Math.min(0.95, Math.max(0.1, v + (r() - 0.42) * 0.25)); pts.push([x + (i / (n - 1)) * w, y + h - v * h]); }
  const d = pts.map((p, i) => `${i ? 'L' : 'M'}${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join(' ');
  return (area ? `<path d="${d} L${x + w} ${y + h} L${x} ${y + h}Z" fill="${c}" opacity=".15"/>` : '') + `<path d="${d}" fill="none" stroke="${c}" stroke-width="2.5" stroke-linejoin="round"/>`;
}
function donut(r, cx, cy, rad, cols) {
  const parts = cols.map(() => 0.15 + r()); const tot = parts.reduce((a, b) => a + b, 0);
  let a0 = -Math.PI / 2, o = '';
  parts.forEach((p, i) => {
    const a1 = a0 + (p / tot) * Math.PI * 2, large = a1 - a0 > Math.PI ? 1 : 0;
    const P = (a, rr) => `${(cx + rr * Math.cos(a)).toFixed(1)} ${(cy + rr * Math.sin(a)).toFixed(1)}`;
    o += `<path d="M${P(a0, rad)} A${rad} ${rad} 0 ${large} 1 ${P(a1, rad)} L${P(a1, rad * 0.6)} A${rad * 0.6} ${rad * 0.6} 0 ${large} 0 ${P(a0, rad * 0.6)}Z" fill="${cols[i]}"/>`;
    a0 = a1;
  });
  return o;
}
function chrome(P, t, title, url) {
  const rr = t.radius;
  return rect(0, 0, W, H, P.bg) + rect(40, 36, 720, 428, P.panel, rr, `stroke="${P.line}" stroke-width="1.5"`) +
    `<path d="M40 ${36 + rr}a${rr} ${rr} 0 0 1 ${rr} -${rr}h${720 - 2 * rr}a${rr} ${rr} 0 0 1 ${rr} ${rr}v26h-720z" fill="${P.soft}"/>` +
    [0, 1, 2].map((i) => `<circle cx="${60 + i * 16}" cy="49" r="4.5" fill="${[P.a, P.b, P.muted][i]}" opacity=".8"/>`).join('') +
    rect(150, 41, 380, 16, P.panel, 8) + text(162, 53, url, 9, P.muted, 400, 'start', `font-family="${FONT.mono}"`);
}

// --- kinds: each draws inside the window area x 40..760, y 62..464 ---
const K = {
  site(r, P, t, title) {
    let o = '';
    const v = t.variant;
    o += rect(60, 76, 90, 12, P.a, 3) + [0, 1, 2, 3].map((i) => rect(540 + i * 52, 78, 40, 8, P.line, 4)).join('') + rect(710, 74, 36, 16, P.b, 8);
    if (v === 0) { // split hero
      o += text(70, 150, title, 30, P.text, 800, 'start', `font-family="${FONT[t.font]}"`) + lines(70, 170, 280, 3, P.line, 12, 6) + rect(70, 218, 100, 28, P.a, t.radius / 2) + rect(180, 218, 90, 28, 'none', t.radius / 2, `stroke="${P.a}" stroke-width="1.5"`);
      o += rect(430, 112, 300, 160, `url(#g)`, t.radius) + `<circle cx="580" cy="192" r="${30 + (t.seed % 20)}" fill="#fff" opacity=".22"/>`;
    } else if (v === 1) { // centered hero
      o += rect(60, 104, 680, 130, `url(#g)`, t.radius) + text(400, 164, title, 32, '#fff', 800, 'middle', `font-family="${FONT[t.font]}"`) + rect(350, 188, 100, 26, '#fff', 13, 'opacity=".9"');
    } else if (v === 2) { // image left, grid
      o += rect(60, 104, 220, 130, `url(#g)`, t.radius) + text(300, 134, title, 24, P.text, 800, 'start', `font-family="${FONT[t.font]}"`) + lines(300, 150, 400, 4, P.line, 12, 6) + rect(300, 208, 90, 26, P.a, t.radius / 2);
    } else { // banner + stats
      o += rect(60, 104, 680, 20, P.soft, 4) + text(70, 150, title, 34, P.text, 800, 'start', `font-family="${FONT[t.font]}"`) + rect(60, 168, 8, 64, P.a, 2) + lines(80, 172, 330, 4, P.line, 14, 6);
      o += [0, 1, 2].map((i) => rect(450 + i * 96, 150, 86, 80, P.soft, t.radius / 2) + rect(462 + i * 96, 166, 40, 8, P.a, 3) + rect(462 + i * 96, 184, 60, 6, P.line, 3)).join('');
    }
    const cols = 3 + (t.seed % 2);
    const cw = (680 - (cols - 1) * 14) / cols;
    for (let i = 0; i < cols; i++) {
      const x = 60 + i * (cw + 14);
      o += rect(x, 262, cw, 170, P.panel, t.radius, `stroke="${P.line}"`) + rect(x + 12, 274, 30, 30, i % 2 ? P.b : P.a, t.radius / 2, 'opacity=".85"') + rect(x + 12, 316, cw - 24, 8, P.text, 3, 'opacity=".7"') + lines(x + 12, 336, cw - 24, 3, P.line, 12, 5) + text(x + 12, 420, 'Learn more →', 10, P.a, 600);
    }
    return o;
  },
  shop(r, P, t, title) {
    let o = rect(60, 74, 680, 26, P.soft, 6) + text(74, 92, title, 13, P.text, 800) + rect(560, 80, 100, 14, P.panel, 7) + `<circle cx="712" cy="87" r="8" fill="${P.a}"/>`;
    o += [0, 1, 2, 3, 4].map((i) => rect(60 + i * 62, 112, 52, 14, i === t.variant ? P.a : P.line, 7)).join('');
    const cols = t.variant % 2 ? 4 : 3, rows = 2, cw = (520 - (cols - 1) * 12) / cols, ch = 150;
    o += rect(60, 138, 130, 310, P.soft, t.radius / 2) + lines(72, 154, 100, 3, P.line, 14, 6) + [0, 1, 2, 3].map((i) => rect(72, 210 + i * 24, 12, 12, i === 1 ? P.a : P.line, 3) + rect(92, 213 + i * 24, 70, 6, P.line, 3)).join('');
    for (let j = 0; j < rows; j++) for (let i = 0; i < cols; i++) {
      const x = 206 + i * (cw + 12), y = 138 + j * (ch + 10), hh = (t.hue + (i + j * cols) * 29) % 360;
      o += rect(x, y, cw, ch, P.panel, t.radius, `stroke="${P.line}"`) + rect(x + 6, y + 6, cw - 12, ch - 56, `hsl(${hh} 55% ${t.dark ? 34 : 82}%)`, t.radius / 2) +
        `<circle cx="${x + cw / 2}" cy="${y + (ch - 56) / 2 + 6}" r="${14 + ((i * 7 + j * 3 + t.seed) % 10)}" fill="hsl(${hh} 60% ${t.dark ? 50 : 64}%)"/>` +
        rect(x + 8, y + ch - 42, cw * 0.6, 7, P.text, 3, 'opacity=".7"') + rect(x + 8, y + ch - 28, cw * 0.3, 7, P.a, 3) + rect(x + cw - 30, y + ch - 32, 22, 22, P.b, 6);
    }
    return o;
  },
  dashboard(r, P, t, title) {
    let o = rect(40, 62, 120, 402, P.soft) + text(56, 88, title, 12, P.text, 800) + [0, 1, 2, 3, 4, 5].map((i) => rect(54, 108 + i * 28, 92, 18, i === t.variant ? P.a : 'none', 5, i === t.variant ? 'opacity=".2"' : '') + rect(62, 114 + i * 28, 10, 6, i === t.variant ? P.a : P.muted, 2) + rect(80, 114 + i * 28, 50, 6, i === t.variant ? P.a : P.line, 3)).join('');
    const kx = 176;
    for (let i = 0; i < 4; i++) o += rect(kx + i * 146, 76, 136, 62, P.panel, t.radius / 2, `stroke="${P.line}"`) + rect(kx + i * 146 + 10, 88, 50, 6, P.muted, 3) + rect(kx + i * 146 + 10, 104, 70, 14, P.text, 3, 'opacity=".85"') + rect(kx + i * 146 + 10, 124, 36, 6, i % 2 ? P.b : P.a, 3);
    o += rect(kx, 152, 380, 190, P.panel, t.radius / 2, `stroke="${P.line}"`);
    if (t.variant % 2) o += bars(r, kx + 14, 170, 352, 150, 14, P.a, P.b) + lineChart(r, kx + 14, 170, 352, 150, P.b, false); else o += lineChart(r, kx + 14, 168, 352, 154, P.a) + lineChart(r, kx + 14, 168, 352, 154, P.b, false);
    o += rect(kx + 394, 152, 190, 190, P.panel, t.radius / 2, `stroke="${P.line}"`) + donut(r, kx + 489, 247, 56, [P.a, P.b, P.muted, P.line]);
    o += rect(kx, 356, 584, 94, P.panel, t.radius / 2, `stroke="${P.line}"`) + [0, 1, 2, 3].map((i) => rect(kx + 12, 368 + i * 20, 560, 14, i % 2 ? 'none' : P.soft, 3) + rect(kx + 18, 372 + i * 20, 70 + ((i * 37 + t.seed) % 80), 5, P.text, 2, 'opacity=".6"') + rect(kx + 420, 372 + i * 20, 40, 5, P.line, 2) + rect(kx + 500, 371 + i * 20, 44, 7, i % 2 ? P.b : P.a, 3)).join('');
    return o;
  },
  terminal(r, P, t, title) {
    let o = rect(60, 76, 680, 380, '#0b1117', t.radius / 2);
    const g = `hsl(${(t.hue + 120) % 360} 75% 60%)`, am = '#f5b942', rd = '#ff6b6b';
    const cmds = ['scan --target demo.invalid', 'checking headers…', 'tls: TLS 1.3 ok', 'hsts: missing', 'csp: weak', 'cookies: 2 flags', 'summary: 3 findings'];
    cmds.forEach((c, i) => { o += text(76, 104 + i * 18, (i === 0 ? '$ ' : '  ') + c, 11, i === 3 || i === 4 ? am : i === 6 ? rd : g, 400, 'start', `font-family="${FONT.mono}"`); });
    o += rect(76, 246, 340, 8, '#1c2733', 4) + rect(76, 246, 340 * (0.4 + r() * 0.5), 8, g, 4);
    o += [0, 1, 2].map((i) => rect(440 + i * 100, 92, 90, 54, '#121b24', 6) + text(452 + i * 100, 112, ['HIGH', 'MED', 'LOW'][i], 9, [rd, am, g][i], 700) + text(452 + i * 100, 136, String(1 + Math.floor(r() * 9)), 20, '#e6edf3', 700)).join('');
    o += rect(440, 162, 290, 140, '#121b24', 6) + lineChart(r, 452, 176, 266, 112, g);
    o += [0, 1, 2, 3].map((i) => rect(76, 290 + i * 38, 654, 30, '#121b24', 4) + rect(88, 301 + i * 38, 8, 8, [rd, am, am, g][i], 4) + rect(106, 302 + i * 38, 120 + ((i * 53 + t.seed) % 160), 6, '#8aa0b4', 3) + rect(660, 300 + i * 38, 56, 10, '#1c2733', 5)).join('');
    return o;
  },
  seo(r, P, t, title) {
    let o = text(60, 96, title, 15, P.text, 800) + rect(560, 80, 180, 20, P.soft, 10);
    o += rect(60, 112, 200, 120, P.panel, t.radius / 2, `stroke="${P.line}"`) + `<circle cx="160" cy="175" r="42" fill="none" stroke="${P.line}" stroke-width="10"/><circle cx="160" cy="175" r="42" fill="none" stroke="${P.a}" stroke-width="10" stroke-dasharray="${(0.55 + r() * 0.4) * 264} 264" transform="rotate(-90 160 175)" stroke-linecap="round"/>` + text(160, 181, String(70 + Math.floor(r() * 29)), 20, P.text, 800, 'middle');
    o += rect(276, 112, 464, 120, P.panel, t.radius / 2, `stroke="${P.line}"`) + lineChart(r, 290, 126, 436, 92, P.a) + lineChart(r, 290, 126, 436, 92, P.b, false);
    o += rect(60, 248, 680, 200, P.panel, t.radius / 2, `stroke="${P.line}"`);
    for (let i = 0; i < 6; i++) o += rect(72, 262 + i * 30, 670 - 24, 22, i % 2 ? 'none' : P.soft, 4) + rect(82, 270 + i * 30, 150 + ((i * 61 + t.seed) % 130), 6, P.text, 3, 'opacity=".6"') + text(560, 277 + i * 30, `#${1 + ((i * 7 + t.seed) % 18)}`, 10, P.a, 700) + rect(620, 268 + i * 30, 60 + ((i * 29) % 40), 8, i % 3 ? P.b : P.a, 4);
    return o;
  },
  design(r, P, t, title) {
    let o = rect(40, 62, 720, 402, P.soft);
    const frames = 3;
    for (let i = 0; i < frames; i++) {
      const x = 70 + i * 224, hh = (t.hue + i * 40) % 360;
      o += rect(x, 92, 196, 340, P.panel, t.radius + 6, `stroke="${P.line}"`) + rect(x + 12, 108, 172, 90, `hsl(${hh} 60% ${t.dark ? 40 : 78}%)`, t.radius) + rect(x + 12, 210, 110, 10, P.text, 4, 'opacity=".75"') + lines(x + 12, 232, 172, 3, P.line, 12, 6) + rect(x + 12, 280, 80, 28, P.a, t.radius / 2) + rect(x + 12, 322, 172, 40, P.soft, t.radius / 2) + rect(x + 12, 372, 172, 40, P.soft, t.radius / 2);
    }
    o += [P.a, P.b, P.text, P.muted, P.line].map((c, i) => `<circle cx="${96 + i * 26}" cy="84" r="9" fill="${c}"/>`).join('');
    o += `<path d="M266 160 q 26 -30 52 0" stroke="${P.b}" stroke-width="2" fill="none" stroke-dasharray="4 4"/><path d="M490 220 q 26 -30 52 0" stroke="${P.b}" stroke-width="2" fill="none" stroke-dasharray="4 4"/>`;
    return o;
  },
  chat(r, P, t, title) {
    let o = rect(40, 62, 720, 52, P.soft) + `<circle cx="72" cy="88" r="14" fill="${P.a}"/>` + text(96, 85, title, 13, P.text, 800) + text(96, 100, 'online · sample conversation', 9, P.muted);
    const msgs = [[0, 260, 2], [1, 330, 3], [0, 200, 1], [1, 300, 2], [0, 240, 2]]; let y = 130;
    msgs.forEach(([me, w, n], i) => {
      const h = 18 + n * 14, x = me ? 740 - w - 20 : 60;
      o += rect(x, y, w, h, me ? P.a : P.soft, 12) + lines(x + 14, y + 12, w - 28, n, me ? '#ffffff' : P.line, 12, 6).replace(/opacity="[^"]*"/g, '') ;
      y += h + 12;
    });
    o += rect(60, 424, 560, 28, P.soft, 14) + `<circle cx="660" cy="438" r="14" fill="${P.b}"/>`;
    o += rect(580, 130, 160, 120, P.panel, t.radius / 2, `stroke="${P.line}"`) + rect(592, 142, 60, 6, P.muted, 3) + bars(r, 592, 158, 136, 70, 7, P.a, P.b);
    return o;
  },
  flow(r, P, t, title) {
    let o = rect(40, 62, 720, 402, P.soft, 0, 'opacity=".5"');
    const nodes = [[90, 140], [280, 100], [280, 220], [470, 160], [470, 290], [650, 200]];
    const edges = [[0, 1], [0, 2], [1, 3], [2, 3], [2, 4], [3, 5], [4, 5]];
    edges.forEach(([a, b]) => { const A = nodes[a], B = nodes[b]; o += `<path d="M${A[0] + 56} ${A[1] + 20} C ${A[0] + 110} ${A[1] + 20}, ${B[0] - 54} ${B[1] + 20}, ${B[0]} ${B[1] + 20}" stroke="${P.muted}" stroke-width="2" fill="none"/>`; });
    nodes.forEach(([x, y], i) => { o += rect(x, y, 112, 40, P.panel, t.radius / 2 + 2, `stroke="${i % 2 ? P.b : P.a}" stroke-width="2"`) + `<circle cx="${x + 18}" cy="${y + 20}" r="8" fill="${i % 2 ? P.b : P.a}"/>` + rect(x + 34, y + 14, 60, 6, P.text, 3, 'opacity=".7"') + rect(x + 34, y + 25, 40, 5, P.line, 2); });
    o += rect(70, 360, 640, 80, P.panel, t.radius / 2, `stroke="${P.line}"`) + [0, 1, 2].map((i) => rect(84, 374 + i * 20, 12, 12, i === 2 ? P.b : P.a, 6) + rect(106, 377 + i * 20, 160 + ((i * 70 + t.seed) % 200), 6, P.text, 3, 'opacity=".55"') + text(690, 385 + i * 20, ['ok', 'ok', 'retry'][i], 9, P.muted, 600, 'end')).join('');
    return o;
  },
  mobile(r, P, t, title) {
    let o = rect(40, 62, 720, 402, P.soft);
    const phone = (x, kind) => {
      let p = rect(x, 80, 190, 370, P.panel, 26, `stroke="${P.text}" stroke-width="3"`) + rect(x + 70, 88, 50, 8, P.text, 4, 'opacity=".7"');
      if (kind === 0) p += text(x + 18, 130, title, 14, P.text, 800) + rect(x + 16, 146, 158, 84, `url(#g)`, t.radius) + [0, 1, 2].map((i) => rect(x + 16, 246 + i * 40, 158, 32, P.soft, t.radius / 2) + `<circle cx="${x + 32}" cy="${262 + i * 40}" r="8" fill="${i % 2 ? P.b : P.a}"/>` + rect(x + 48, 258 + i * 40, 90, 6, P.text, 3, 'opacity=".6"')).join('');
      else if (kind === 1) p += bars(r, x + 18, 140, 154, 100, 7, P.a, P.b) + lines(x + 18, 260, 154, 4, P.line, 16, 8) + rect(x + 18, 340, 154, 34, P.a, 17);
      else p += `<circle cx="${x + 95}" cy="160" r="40" fill="${P.b}" opacity=".85"/>` + rect(x + 40, 216, 110, 10, P.text, 4, 'opacity=".7"') + lines(x + 24, 242, 142, 4, P.line, 14, 6) + rect(x + 24, 320, 142, 36, P.a, 18);
      p += rect(x + 12, 410, 166, 28, P.soft, 14) + [0, 1, 2, 3].map((i) => `<circle cx="${x + 36 + i * 40}" cy="424" r="5" fill="${i === 0 ? P.a : P.muted}"/>`).join('');
      return p;
    };
    return o + phone(90, 0) + phone(305, 1) + phone(520, 2);
  },
  brand(r, P, t, title) {
    let o = rect(40, 62, 720, 402, P.bg);
    o += rect(60, 80, 330, 250, `url(#g)`, t.radius) + `<circle cx="225" cy="190" r="52" fill="#fff" opacity=".92"/>` + text(225, 200, title.slice(0, 2).toUpperCase(), 34, P.a, 800, 'middle', `font-family="${FONT[t.font]}"`) + text(225, 280, title, 20, '#fff', 800, 'middle', `font-family="${FONT[t.font]}"`);
    o += [P.a, P.b, P.text, P.soft, P.line].map((c, i) => rect(410 + i * 70, 80, 62, 80, c, t.radius / 2, `stroke="${P.line}"`)).join('');
    o += rect(410, 176, 340, 154, P.panel, t.radius, `stroke="${P.line}"`) + text(428, 218, 'Aa', 44, P.text, 800, 'start', `font-family="${FONT[t.font]}"`) + lines(428, 240, 300, 4, P.line, 14, 6);
    o += rect(60, 346, 210, 100, P.soft, t.radius) + rect(80, 366, 90, 60, P.a, t.radius / 2) + rect(180, 380, 70, 8, P.text, 3, 'opacity=".6"');
    o += rect(286, 346, 210, 100, P.panel, t.radius, `stroke="${P.line}"`) + `<circle cx="340" cy="396" r="26" fill="${P.b}"/>` + lines(380, 380, 100, 3, P.line, 14, 6);
    o += rect(512, 346, 238, 100, P.a, t.radius) + text(631, 404, title, 16, '#fff', 800, 'middle');
    return o;
  },
  ads(r, P, t, title) {
    let o = rect(40, 62, 720, 402, P.soft, 0, 'opacity=".6"');
    const f = [0.95, 0.7, 0.42, 0.2];
    f.forEach((v, i) => { const w = 360 * v; o += rect(60 + (360 - w) / 2, 84 + i * 56, w, 46, [P.a, P.b, P.a, P.b][i], t.radius / 2, `opacity="${1 - i * 0.12}"`) + text(240, 112 + i * 56, ['Impressions', 'Clicks', 'Leads', 'Customers'][i], 12, '#fff', 700, 'middle'); });
    o += rect(450, 84, 290, 160, P.panel, t.radius, `stroke="${P.line}"`) + rect(462, 96, 266, 70, `url(#g)`, t.radius / 2) + rect(462, 176, 150, 8, P.text, 3, 'opacity=".7"') + lines(462, 194, 266, 2, P.line, 12, 6) + rect(462, 222, 70, 14, P.b, 7);
    o += rect(450, 258, 290, 190, P.panel, t.radius, `stroke="${P.line}"`) + bars(r, 464, 276, 262, 150, 10, P.a, P.b);
    o += rect(60, 320, 360, 128, P.panel, t.radius, `stroke="${P.line}"`) + lineChart(r, 74, 336, 332, 96, P.b);
    return o;
  },
  code(r, P, t, title) {
    let o = rect(60, 76, 400, 380, '#0d1117', t.radius / 2);
    const cols = [`hsl(${t.hue} 80% 70%)`, `hsl(${t.hue2} 80% 70%)`, '#8b98a5', '#e6edf3'];
    for (let i = 0; i < 17; i++) { let x = 78 + (r() < 0.4 ? 18 : 0); const n = 1 + Math.floor(r() * 3); for (let j = 0; j < n; j++) { const w = 30 + Math.floor(r() * 80); o += rect(x, 94 + i * 20, w, 7, cols[Math.floor(r() * 4)], 3, 'opacity=".85"'); x += w + 8; } }
    o += rect(480, 76, 260, 150, P.panel, t.radius / 2, `stroke="${P.line}"`) + rect(492, 88, 54, 16, P.b, 8) + text(554, 100, 'POST /v1/' + title.toLowerCase(), 10, P.text, 600, 'start', `font-family="${FONT.mono}"`) + lines(492, 120, 236, 5, P.line, 16, 7);
    o += rect(480, 240, 260, 216, P.panel, t.radius / 2, `stroke="${P.line}"`) + [0, 1, 2, 3].map((i) => `<circle cx="500" cy="${268 + i * 44}" r="7" fill="${[P.a, P.b, P.a, P.muted][i]}"/>` + rect(516, 262 + i * 44, 130, 6, P.text, 3, 'opacity=".6"') + rect(516, 274 + i * 44, 80, 5, P.line, 2) + text(724, 272 + i * 44, ['200', '201', '200', '429'][i], 10, P.muted, 700, 'end', `font-family="${FONT.mono}"`)).join('');
    return o;
  },
  table(r, P, t, title) {
    let o = rect(60, 76, 680, 34, P.soft, t.radius / 2) + text(76, 98, title, 13, P.text, 800) + rect(620, 84, 100, 18, P.a, 9);
    o += [0, 1, 2, 3, 4].map((i) => rect(60 + i * 136, 124, 130, 20, P.panel, 4, `stroke="${P.line}"`) + rect(70 + i * 136, 131, 60, 6, P.muted, 3)).join('');
    for (let j = 0; j < 9; j++) for (let i = 0; i < 5; i++) {
      const w = 40 + ((j * 31 + i * 17 + t.seed) % 70);
      o += rect(60 + i * 136, 152 + j * 30, 130, 24, j % 2 ? 'none' : P.soft, 3) + (i === 4 ? rect(70 + i * 136, 160 + j * 30, 36, 8, (j + i) % 3 ? P.a : P.b, 4) : rect(70 + i * 136, 160 + j * 30, w, 7, P.text, 3, 'opacity=".5"'));
    }
    return o;
  },
  iot(r, P, t, title) {
    let o = rect(40, 62, 720, 402, P.bg);
    o += `<rect x="70" y="100" width="190" height="130" rx="8" fill="hsl(${(t.hue + 100) % 360} 55% ${t.dark ? 24 : 34}%)"/>` + [0, 1, 2, 3, 4, 5, 6].map((i) => rect(82 + i * 24, 88, 8, 16, '#c9d1d9', 1) + rect(82 + i * 24, 226, 8, 16, '#c9d1d9', 1)).join('') + rect(112, 138, 60, 54, '#1b1f23', 4) + `<circle cx="220" cy="150" r="14" fill="${P.a}" opacity=".9"/><circle cx="220" cy="190" r="8" fill="${P.b}"/>` + text(165, 214, title.toUpperCase(), 9, '#e6edf3', 700, 'middle', `font-family="${FONT.mono}"`);
    o += `<path d="M260 150 C 300 150, 300 120, 340 120 M260 190 C 300 190, 300 250, 340 250" stroke="${P.muted}" stroke-width="2" fill="none" stroke-dasharray="5 5"/>`;
    ['Temp', 'Humidity', 'Power', 'Level'].forEach((l, i) => {
      const x = 340 + (i % 2) * 200, y = 80 + Math.floor(i / 2) * 140, v = 0.25 + r() * 0.65;
      o += rect(x, y, 190, 126, P.panel, t.radius / 2, `stroke="${P.line}"`) + `<path d="M${x + 30} ${y + 96} A 65 65 0 0 1 ${x + 160} ${y + 96}" fill="none" stroke="${P.line}" stroke-width="10" stroke-linecap="round"/><path d="M${x + 30} ${y + 96} A 65 65 0 0 1 ${x + 160} ${y + 96}" fill="none" stroke="${i % 2 ? P.b : P.a}" stroke-width="10" stroke-linecap="round" stroke-dasharray="${v * 204} 300"/>` + text(x + 95, y + 92, (v * 100).toFixed(0), 20, P.text, 800, 'middle') + text(x + 95, y + 20, l, 10, P.muted, 600, 'middle');
    });
    o += rect(70, 260, 260, 190, P.panel, t.radius / 2, `stroke="${P.line}"`) + lineChart(r, 84, 280, 232, 150, P.a);
    o += rect(340, 360, 390, 90, P.panel, t.radius / 2, `stroke="${P.line}"`) + [0, 1, 2].map((i) => rect(354, 372 + i * 24, 10, 10, [P.a, P.b, P.muted][i], 5) + rect(374, 374 + i * 24, 120 + ((i * 70 + t.seed) % 140), 6, P.text, 3, 'opacity=".55"')).join('');
    return o;
  },
  industrial(r, P, t, title) {
    let o = rect(40, 62, 720, 402, '#10161c');
    const pipe = '#3b4a58', on = `hsl(${(t.hue + 140) % 360} 70% 55%)`;
    o += `<path d="M90 200 H 250 M330 200 H 470 M550 200 H 700 M290 240 V 330 M510 240 V 330 M290 330 H 510" stroke="${pipe}" stroke-width="14" fill="none"/>`;
    o += `<path d="M90 200 H 250 M330 200 H 400" stroke="${on}" stroke-width="4" fill="none" stroke-dasharray="10 8"/>`;
    o += rect(250, 150, 80, 100, '#1f2a35', 8, `stroke="${on}" stroke-width="2"`) + rect(470, 150, 80, 100, '#1f2a35', 8, `stroke="${on}" stroke-width="2"`) + rect(262, 200 - (r() * 40 + 10), 56, 60, on, 4, 'opacity=".5"');
    o += `<circle cx="290" cy="330" r="26" fill="#1f2a35" stroke="${t.variant % 2 ? '#ff6b6b' : on}" stroke-width="3"/><path d="M280 320 l20 10 l-20 10z" fill="${on}"/>`;
    o += `<circle cx="510" cy="330" r="26" fill="#1f2a35" stroke="${on}" stroke-width="3"/>`;
    o += [0, 1, 2, 3].map((i) => rect(80 + i * 170, 84, 150, 40, '#18222b', 6, `stroke="#2b3a48"`) + text(92 + i * 170, 102, ['Flow m³/h', 'Temp °C', 'Vibration mm/s', 'Pressure bar'][i], 9, '#8aa0b4') + text(92 + i * 170, 118, (10 + ((r() * 90) | 0)).toString(), 14, on, 700, 'start', `font-family="${FONT.mono}"`)).join('');
    o += rect(70, 380, 660, 70, '#18222b', 6) + lineChart(r, 84, 390, 400, 50, on, false) + [0, 1, 2].map((i) => rect(510, 392 + i * 18, 10, 10, i ? '#f5b942' : '#ff6b6b', 5) + rect(528, 394 + i * 18, 150, 6, '#8aa0b4', 3)).join('');
    return o;
  },
  learning(r, P, t, title) {
    let o = rect(60, 76, 480, 270, `url(#g)`, t.radius) + `<circle cx="300" cy="211" r="34" fill="#fff" opacity=".9"/><path d="M291 195 l24 16 l-24 16z" fill="${P.a}"/>` + rect(60, 338, 480, 8, '#fff', 4, 'opacity=".3"') + rect(60, 338, 480 * (0.2 + r() * 0.6), 8, '#fff', 4);
    o += text(60, 376, title + ' · Lesson ' + (2 + (t.seed % 8)), 14, P.text, 800) + lines(60, 392, 480, 3, P.line, 14, 6);
    o += rect(560, 76, 180, 372, P.panel, t.radius / 2, `stroke="${P.line}"`) + [0, 1, 2, 3, 4, 5, 6].map((i) => `<circle cx="580" cy="${104 + i * 48}" r="9" fill="${i < 3 ? P.a : 'none'}" stroke="${i < 3 ? P.a : P.muted}" stroke-width="2"/>` + rect(598, 98 + i * 48, 120 - ((i * 13) % 40), 6, P.text, 3, 'opacity=".6"') + rect(598, 110 + i * 48, 60, 5, P.line, 2)).join('');
    return o;
  },
  booking(r, P, t, title) {
    let o = rect(60, 76, 680, 40, P.soft, t.radius) + [0, 1, 2].map((i) => rect(72 + i * 190, 86, 176, 20, P.panel, 10)).join('') + rect(650, 84, 80, 24, P.a, 12);
    o += rect(60, 130, 400, 320, P.panel, t.radius, `stroke="${P.line}"`) + text(80, 158, 'Select date', 12, P.text, 700);
    for (let j = 0; j < 5; j++) for (let i = 0; i < 7; i++) { const sel = (i + j * 7 + t.seed) % 17 === 0; o += `<circle cx="${96 + i * 52}" cy="${192 + j * 46}" r="16" fill="${sel ? P.a : 'none'}" stroke="${sel ? P.a : P.line}"/>` + rect(90 + i * 52, 190 + j * 46, 12, 5, sel ? '#fff' : P.muted, 2); }
    for (let i = 0; i < 3; i++) o += rect(480, 130 + i * 108, 260, 98, P.panel, t.radius, `stroke="${P.line}"`) + rect(490, 140 + i * 108, 78, 78, `hsl(${(t.hue + i * 55) % 360} 55% ${t.dark ? 38 : 80}%)`, t.radius / 2) + rect(580, 148 + i * 108, 100, 8, P.text, 3, 'opacity=".7"') + lines(580, 166 + i * 108, 140, 2, P.line, 12, 6) + rect(580, 196 + i * 108, 54, 16, i === 1 ? P.b : P.a, 8);
    return o;
  },
  landing(r, P, t, title) {
    let o = rect(40, 62, 720, 402, `url(#g)`, 0, 'opacity=".18"') + rect(60, 76, 80, 10, P.text, 4, 'opacity=".7"') + [0, 1, 2].map((i) => rect(560 + i * 52, 76, 40, 8, P.muted, 4)).join('') + rect(690, 70, 50, 20, P.a, 10);
    o += text(400, 160, title, 36, P.text, 800, 'middle', `font-family="${FONT[t.font]}"`) + lines(250, 182, 300, 2, P.line, 14, 7) + rect(300, 220, 120, 34, P.a, 17) + rect(430, 220, 80, 34, 'none', 17, `stroke="${P.a}" stroke-width="2"`);
    for (let i = 0; i < 3; i++) o += rect(70 + i * 228, 290, 212, 150, P.panel, t.radius, `stroke="${P.line}"`) + (t.variant % 2 ? `<circle cx="${100 + i * 228}" cy="320" r="14" fill="${i % 2 ? P.b : P.a}"/>` : rect(86 + i * 228, 306, 30, 30, i % 2 ? P.b : P.a, t.radius / 2)) + rect(86 + i * 228, 350, 100, 8, P.text, 3, 'opacity=".7"') + lines(86 + i * 228, 370, 170, 3, P.line, 12, 5);
    return o;
  },
  gantt(r, P, t, title) {
    let o = rect(60, 76, 680, 24, P.soft, 4);
    for (let i = 0; i < 12; i++) o += text(250 + i * 41, 92, ['J', 'F', 'M', 'A', 'M', 'J', 'J', 'A', 'S', 'O', 'N', 'D'][i], 9, P.muted, 600, 'middle');
    let x = 250;
    for (let i = 0; i < 11; i++) {
      const y = 110 + i * 32, w = 50 + r() * 140, crit = i % 3 === 0;
      o += rect(60, y + 6, 20 + (i % 3) * 14, 4, P.line, 2) + rect(74 + (i % 3) * 14, y + 6, 90 + ((i * 13) % 50), 6, P.text, 3, 'opacity=".55"') + rect(x, y, w, 18, crit ? P.b : P.a, 4) + rect(x, y + 12, w * 0.6, 6, '#fff', 3, 'opacity=".4"');
      x = Math.min(x + w * 0.5, 560);
    }
    o += `<path d="M250 ${110 + 11 * 32} q 120 -${60 + (t.seed % 80)} 490 -${200 + (t.seed % 60)}" stroke="${P.b}" stroke-width="2.5" fill="none" stroke-dasharray="5 4" opacity=".7"/>`;
    return o;
  },
  stats(r, P, t, title) {
    let o = rect(60, 76, 330, 230, P.panel, t.radius / 2, `stroke="${P.line}"`);
    for (let i = 0; i < 28; i++) o += `<circle cx="${84 + r() * 280}" cy="${100 + r() * 180}" r="3.5" fill="${P.a}" opacity=".7"/>`;
    o += `<path d="M84 270 L 366 120" stroke="${P.b}" stroke-width="2.5"/>`;
    o += rect(410, 76, 330, 230, P.panel, t.radius / 2, `stroke="${P.line}"`) + bars(r, 428, 100, 294, 180, 9, P.a, P.b, 2) + `<path d="M430 270 C 500 90, 600 90, 720 270" stroke="${P.b}" stroke-width="2" fill="none"/>`;
    o += rect(60, 322, 680, 128, P.panel, t.radius / 2, `stroke="${P.line}"`) + [0, 1, 2, 3].map((i) => rect(70, 330 + i * 28, 660, 22, i === 0 ? P.soft : 'none', 3) + [0, 1, 2, 3, 4].map((c) => (i === 0 ? rect(84 + c * 130, 338, 60, 6, P.text, 3, 'opacity=".7"') : text(84 + c * 130, 346 + i * 28, (r() * (c ? 4 : 99)).toFixed(c ? 3 : 0), 10, c === 4 && r() < 0.5 ? P.b : P.muted, 500, 'start', `font-family="${FONT.mono}"`))).join('')).join('');
    return o;
  },
  spreadsheet(r, P, t, title) {
    let o = rect(60, 76, 680, 22, P.soft, 3) + rect(70, 82, 60, 10, P.text, 3, 'opacity=".5"');
    o += rect(60, 104, 680, 20, P.panel, 0, `stroke="${P.line}"`) + [0, 1, 2, 3, 4, 5].map((c) => rect(60 + c * 113, 104, 113, 20, P.soft, 0, `stroke="${P.line}"`) + text(116 + c * 113, 118, 'ABCDEF'[c], 10, P.muted, 700, 'middle')).join('');
    for (let j = 0; j < 8; j++) for (let c = 0; c < 6; c++) o += rect(60 + c * 113, 124 + j * 22, 113, 22, c === 5 && j % 3 === 0 ? `hsl(${t.hue2} 70% ${t.dark ? 30 : 88}%)` : P.panel, 0, `stroke="${P.line}"`) + (c === 0 ? rect(68, 131 + j * 22, 50 + ((j * 17) % 30), 6, P.text, 3, 'opacity=".5"') : text(60 + c * 113 + 100, 139 + j * 22, ((r() * 9000) | 0).toLocaleString('en-US'), 10, P.muted, 500, 'end', `font-family="${FONT.mono}"`));
    o += rect(60, 312, 330, 140, P.panel, t.radius / 2, `stroke="${P.line}"`) + bars(r, 76, 326, 298, 110, 8, P.a, P.b) + rect(410, 312, 330, 140, P.panel, t.radius / 2, `stroke="${P.line}"`) + lineChart(r, 426, 326, 298, 110, P.b);
    return o;
  },
  slides(r, P, t, title) {
    let o = rect(40, 62, 720, 402, P.soft);
    o += rect(70, 84, 120, 70, P.panel, 4, `stroke="${P.line}"`) + rect(70, 164, 120, 70, P.panel, 4, `stroke="${P.line}"`) + rect(70, 244, 120, 70, P.panel, 4, `stroke="${P.a}" stroke-width="2"`) + rect(70, 324, 120, 70, P.panel, 4, `stroke="${P.line}"`);
    o += rect(210, 84, 520, 300, P.panel, t.radius, `stroke="${P.line}"`) + rect(210, 84, 14, 300, P.a, 0) + text(250, 138, title, 28, P.text, 800, 'start', `font-family="${FONT[t.font]}"`) + lines(250, 158, 220, 4, P.line, 16, 7);
    o += rect(250, 240, 220, 120, P.soft, t.radius / 2) + bars(r, 262, 252, 196, 96, 6, P.a, P.b) + `<circle cx="600" cy="300" r="56" fill="${P.b}" opacity=".85"/>` + `<circle cx="600" cy="300" r="30" fill="${P.panel}"/>`;
    o += rect(210, 398, 520, 50, P.panel, t.radius / 2, `stroke="${P.line}"`) + lines(224, 410, 480, 2, P.line, 14, 6);
    return o;
  },
};

const MOBILE_KINDS = new Set(['mobile']);

export function renderMockup(project, opts = {}) {
  const t = typeof project.theme === 'string' ? JSON.parse(project.theme) : project.theme;
  const kind = project.visual in K ? project.visual : 'site';
  const P = palette(t);
  const r = rng(t.seed + 7);
  const title = project.title;
  const url = `${title.toLowerCase().replace(/[^a-z0-9]/g, '')}.example`;
  const label = project.label === 'Concept' ? 'CONCEPT' : project.label === 'Live Demo' ? 'LIVE DEMO' : 'SIMULATED DEMO';
  const body = K[kind](r, P, t, title);
  const defs = `<defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${P.a}"/><stop offset="1" stop-color="${P.b}"/></linearGradient></defs>`;
  const frame = MOBILE_KINDS.has(kind) ? rect(0, 0, W, H, P.bg) + rect(40, 36, 720, 428, P.soft, t.radius, `stroke="${P.line}"`) : chrome(P, t, title, url);
  const badge = rect(W - 150, H - 30, 140, 22, 'rgba(0,0,0,.62)', 11) + text(W - 80, H - 15, label, 10, '#fff', 700, 'middle', `letter-spacing="1"`);
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" role="img" aria-label="${esc(title)} ${esc(label.toLowerCase())} mockup" font-family="${FONT[t.font] || FONT.sans}">${defs}${frame}${body}${badge}</svg>`;
}
