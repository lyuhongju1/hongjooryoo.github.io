// Faint field drawings in the margins of the research page's first screen, traced while a field is selected.
// Watches the circles' aria-pressed state, so explore.js needs no changes.
// Each plate is line art drawn here as inline SVG.

(() => {
// Each field has two drawings, one for a strip in each margin. All six share one
// set of coordinates: the left strip is x 0 to 240, the right one x 1375 to 1615,
// and both run from y 85 to 920. Every item has its own slot, so nothing overlaps.
const VIEW = { left: "0 85 240 835", right: "1375 85 240 835" };
const sb = (t) => `<tspan baseline-shift='sub' font-size='15'>${t}</tspan>`;
const sp = (t) => `<tspan baseline-shift='super' font-size='15'>${t}</tspan>`;
const G = (tx, ty, sc, body) => `<g transform="translate(${tx} ${ty}) scale(${sc})">${body}</g>`;
const ST = '<g fill="none" stroke="currentColor" stroke-width="1.6">';
const TX = '<g fill="currentColor" font-family="Newsreader, Georgia, serif" font-style="italic">';
const t = (x, y, s, size = 24, anchor = "start") => `<text x="${x}" y="${y}" font-size="${size}" text-anchor="${anchor}">${s}</text>`;

// The lines and the lettering of each strip, as one SVG per side.
function drawings(leftLines, rightLines, leftText, rightText) {
  const svg = (side, lines, text) =>
    `<svg viewBox="${VIEW[side]}" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">${ST}${lines}</g>${TX}${text}</g></svg>`;
  return { left: svg("left", leftLines, leftText), right: svg("right", rightLines, rightText) };
}

function frontPhysics() {
  const out = [];
  let s = "";
  // Left strip: a PMT, a sampling calorimeter, a Feynman diagram.
  s += G(45, 105, 0.75, `<path d="M100 0 C 20 0 0 110 70 150 L70 240 L150 240 L150 150 C 220 110 200 0 120 0 Z"/>` +
    Array.from({ length: 6 }, (_, i) => `<path d="M${85 + (i % 2) * 22} ${165 + i * 12} h28"/>`).join("") +
    `<path d="M90 240 v40 M110 240 v40 M130 240 v40"/>`);
  for (let i = 0; i < 9; i++) s += `<rect x="55" y="${370 + i * 30}" width="110" height="${i % 2 ? 10 : 20}" ${i % 2 ? 'fill="currentColor" fill-opacity=".3"' : ""}/>`;
  s += `<path d="M110 350 L60 640 M110 350 L160 640" stroke-dasharray="3 7"/>`;
  let w = "M95 790";
  for (let i = 0; i < 6; i++) w += ` q 5 ${i % 2 ? 9 : -9} 10 0`;
  s += `<path d="M20 730 L95 790 L20 850 M155 790 L215 730 M155 790 L215 850"/>` + `<path d="${w}"/>`;
  out.push(s); s = "";
  // Right strip: a detector with a Cherenkov ring, then curling tracks.
  const cx = 1490;
  s += `<ellipse cx="${cx}" cy="125" rx="85" ry="22"/><path d="M${cx - 85} 125 V330 A85 22 0 0 0 ${cx + 85} 330 V125"/>`;
  for (let r = 0; r < 4; r++) for (let i = -2; i <= 2; i++) s += `<ellipse cx="${(cx + 85 * Math.sin(i / 2.6)).toFixed(1)}" cy="${170 + r * 40}" rx="${(8 * Math.cos(i / 2.6)).toFixed(1)}" ry="8"/>`;
  s += `<path d="M1410 95 L1500 260 M1500 260 L1540 335 M1500 260 L1455 338" stroke-dasharray="3 6"/>`;
  for (const [x0, y0, k, dir] of [[1470, 470, 0.2, 1], [1520, 610, 0.26, -1]]) {
    let p = "";
    for (let a = 0; a < 20; a += 0.25) {
      const r = 70 * Math.exp(-k * a);
      p += `${p ? " L" : "M"}${(x0 + dir * r * Math.cos(a)).toFixed(1)} ${(y0 + r * Math.sin(a)).toFixed(1)}`;
    }
    s += `<path d="${p}"/>`;
  }
  out.push(s, ""); s = "";
  // Right strip equations.
  s += t(1400, 730, `∇ · E = ρ / ε${sb("0")}`, 22);
  s += t(1400, 780, `∇ × E = −∂${sb("t")}B`, 22);
  s += t(1400, 830, `E${sp("2")} = p${sp("2")} + m${sp("2")}`, 22);
  s += t(1400, 880, `cos θ${sb("c")} = 1 / nβ`, 22);
  return drawings(...out, s);
}

function frontPhilosophy() {
  const out = [];
  let s = "";
  // Left strip: an argument map, a truth table, an Euler diagram.
  s += `<rect x="25" y="105" width="80" height="44" rx="6"/><rect x="130" y="105" width="80" height="44" rx="6"/><rect x="77" y="215" width="80" height="44" rx="6"/>`;
  s += `<path d="M65 149 L105 213 M170 149 L130 213 M105 213 l-11 -3 5 -9 M130 213 l0 -11 9 5"/>`;
  for (let r = 0; r <= 5; r++) s += `<path d="M25 ${330 + r * 44} H215"/>`;
  s += `<path d="M85 330 V550 M145 330 V550"/>`;
  s += `<ellipse cx="120" cy="790" rx="95" ry="65"/><ellipse cx="140" cy="805" rx="42" ry="28"/>`;
  out.push(s); s = "";
  // Right strip: the regress chain, then a tree of kinds.
  const labels = ["check", "check of check", "check³", "…", "stopper"];
  labels.forEach((_, i) => {
    const y = 110 + i * 105, op = (1 - i * 0.16).toFixed(2);
    s += `<g opacity="${op}"><rect x="1405" y="${y}" width="180" height="50" rx="6"/>`;
    if (i < labels.length - 1) s += `<path d="M1495 ${y + 50} v48 m-7 -10 l7 10 7 -10"/>`;
    s += "</g>";
  });
  const tree = [[1495, 700, 1445, 770], [1495, 700, 1545, 770], [1445, 770, 1420, 840], [1445, 770, 1470, 840], [1545, 770, 1520, 840], [1545, 770, 1570, 840]];
  for (const [a, b, c, d] of tree) s += `<path d="M${a} ${b} L${c} ${d}"/>`;
  for (const [x, y] of [[1495, 700], [1445, 770], [1545, 770], [1420, 840], [1470, 840], [1520, 840], [1570, 840]]) s += `<circle cx="${x}" cy="${y}" r="7"/>`;
  out.push(s); s = "";
  s += t(65, 135, "P₁", 22, "middle") + t(170, 135, "P₂", 22, "middle") + t(117, 245, "C", 22, "middle");
  [["p", "q", "p → q"], ["T", "T", "T"], ["T", "F", "F"], ["F", "T", "T"], ["F", "F", "T"]].forEach((row, r) =>
    row.forEach((c, j) => (s += t([55, 115, 180][j], 360 + r * 44, c, 20, "middle"))));
  s += t(40, 640, "νοῦς", 34) + t(110, 690, "τέλος", 30);
  out.push(s); s = "";
  labels.forEach((l, i) => (s += `<text x="1495" y="${142 + i * 105}" font-size="20" text-anchor="middle" opacity="${(1 - i * 0.16).toFixed(2)}">${l}</text>`));
  s += t(1495, 900, "ἀρχή", 34, "middle");
  return drawings(...out, s);
}

function frontAI() {
  const out = [];
  let s = "";
  // Left strip: a column of tokens, then a small network.
  const toks = ["The", "agent", "checks", "its", "own", "test", "…"];
  toks.forEach((_, i) => (s += `<rect x="50" y="${105 + i * 56}" width="130" height="40" rx="5"/>`));
  const layers = [3, 4, 2], nodes = layers.map((n, li) => Array.from({ length: n }, (_, i) => [45 + li * 75, 790 + (i - (n - 1) / 2) * 42]));
  for (let li = 0; li < 2; li++) for (const a of nodes[li]) for (const b of nodes[li + 1]) s += `<path d="M${a[0]} ${a[1]} L${b[0]} ${b[1]}" stroke-opacity=".6"/>`;
  for (const l of nodes) for (const [x, y] of l) s += `<circle cx="${x}" cy="${y}" r="10"/>`;
  out.push(s); s = "";
  // Right strip: a transformer block, then the agent loop.
  const blocks = ["Feed forward", "Add & norm", "Attention", "Add & norm", "Embedding"];
  blocks.forEach((_, i) => (s += `<rect x="1405" y="${120 + i * 78}" width="180" height="46" rx="6"/>`));
  s += `<path d="M1495 105 V95 M1495 105 l-7 -8 M1495 105 l7 -8"/>`;
  for (let i = 0; i < 4; i++) s += `<path d="M1495 ${166 + i * 78} V${198 + i * 78}"/>`;
  const lc = [1495, 780], R = 75;
  s += `<circle cx="${lc[0]}" cy="${lc[1]}" r="${R}" stroke-dasharray="2 8"/>`;
  out.push(s); s = "";
  toks.forEach((tk, i) => (s += t(115, 131 + i * 56, tk, 19, "middle")));
  out.push(s); s = "";
  blocks.forEach((b, i) => (s += t(1495, 149 + i * 78, b, 18, "middle")));
  ["plan", "act", "observe", "check"].forEach((w, i) => {
    const a = -Math.PI / 2 + i * Math.PI / 2;
    s += t((lc[0] + R * Math.cos(a)).toFixed(1), (lc[1] + R * Math.sin(a) + 6).toFixed(1), w, 18, "middle");
  });
  return drawings(...out, s);
}

const FRONT = { phys: frontPhysics, phil: frontPhilosophy, cs: frontAI };

// The research page only. Build the layer once, with two strips per field, all hidden.
// A strip holds its drawing plus a brighter copy that a tracer lights one line at a time.
if (!document.querySelector(".venn")) return;
const layer = document.createElement("div");
layer.className = "backdrop";
layer.setAttribute("aria-hidden", "true");
const strips = [];
for (const k in FRONT) {
  const art = FRONT[k]();
  for (const side in art) {
    const el = document.createElement("div");
    el.className = `strip ${side} plate-${k}`;
    el.innerHTML = art[side] + `<div class="glow">${art[side]}</div>`;
    layer.appendChild(el);
    strips.push({ k, side, el, part: null, run: 0, pieces: [] });
  }
}
document.body.prepend(layer);

// Hide the drawings when the margins are too narrow to hold them.
const column = document.querySelector("main");
function fit() { layer.style.display = column.getBoundingClientRect().left < 140 ? "none" : ""; }
addEventListener("resize", fit);
fit();

// ---------- The tracers ----------
// A bright stroke runs along one line of the drawing, then hops to the
// nearest line it has not yet visited, so it follows the drawing around.
// Equations light up when it reaches them, and each lit piece fades back
// after a while. Each margin has its own tracer, which only visits lines that
// can be seen. After about 60% of them it pauses and starts again from a new
// place, for as long as the field stays selected.
const SPEED = 420;               // drawing units per second along a line
const SHARE = 0.6;               // fraction of the visible lines covered per pass
const HOLD = 4000, FADE = 2500;  // ms a lit piece stays bright, then fades
const STRIP_FADE = 1200;         // matches the .strip transition in site.css
const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
if (still) for (const g of layer.querySelectorAll(".glow")) g.style.display = "none";
else for (const el of layer.querySelectorAll(".glow svg :is(path, circle, ellipse, rect, line, text)")) el.style.opacity = 0;

function measure(strip) {
  const out = [];
  for (const el of strip.el.querySelectorAll(".glow svg :is(path, circle, ellipse, rect, line, text)")) {
    const isText = el.tagName === "text";
    const filled = !isText && el.getAttribute("fill") && el.getAttribute("fill") !== "none";
    try {
      const m = el.getCTM(), at = (x, y) => [m.a * x + m.c * y + m.e, m.b * x + m.d * y + m.f];
      let len, a, b;
      if (!isText && !filled && el.getTotalLength) {
        len = el.getTotalLength();
        const p0 = el.getPointAtLength(0), p1 = el.getPointAtLength(len);
        a = at(p0.x, p0.y); b = at(p1.x, p1.y);
      } else {
        const bb = el.getBBox();
        a = at(bb.x, bb.y + bb.height / 2); b = at(bb.x + bb.width, bb.y + bb.height / 2);
        len = Math.max(60, bb.width);   // counts toward coverage like a short line
      }
      if (Number.isFinite(len) && len > 0) out.push({ el, len, a, b, kind: isText || filled ? "fade" : "draw" });
    } catch (e) { /* skip a piece that cannot be measured */ }
  }
  return out;
}

// True when the middle of a piece is on the first screen and in the part its strip shows.
function visible(pc, strip) {
  const r = pc.el.getBoundingClientRect(), box = strip.el.getBoundingClientRect();
  if (!box.height) return false;
  const x = (r.left + r.right) / 2, y = (r.top + r.bottom) / 2 - box.top;
  if (x < 0 || x > innerWidth || y < 0 || y > box.height) return false;
  return strip.part === "all" || (strip.part === "top" ? y < SPLIT * box.height : y > SPLIT * box.height);
}

const d2 = (p, q) => (p[0] - q[0]) ** 2 + (p[1] - q[1]) ** 2;
const wait = ms => new Promise(r => setTimeout(r, ms));

function light(pc) {
  const el = pc.el;
  el.getAnimations().forEach(x => x.cancel());
  el.style.opacity = 1;
  let ms = 450;
  if (pc.kind === "draw") {
    const L = pc.len;
    ms = Math.min(3500, Math.max(250, (L / SPEED) * 1000));  // long lines are drawn faster
    el.style.strokeDasharray = `${L} ${L}`;
    el.animate([{ strokeDashoffset: L }, { strokeDashoffset: 0 }], { duration: ms, easing: "linear", fill: "forwards" });
  } else {
    el.animate([{ opacity: 0 }, { opacity: 1 }], { duration: ms, fill: "forwards" });
  }
  // Fade the lit piece back to the base drawing after a hold.
  el.animate([{ opacity: 1 }, { opacity: 0 }], { duration: FADE, delay: HOLD + ms, fill: "forwards" });
  return wait(pc.kind === "draw" ? ms : ms + 250);
}

async function trace(strip) {
  const me = ++strip.run;   // bumped again to stop this tracer
  while (me === strip.run) {
    // Measuring gives nothing while the layer is hidden on a narrow window, so try again later.
    if (!strip.pieces.length) strip.pieces = measure(strip);
    const seen = new Set();
    // Start from a random piece so each pass takes a different route.
    let open = strip.pieces.filter(p => visible(p, strip));
    let cur = open[Math.floor(Math.random() * open.length)], covered = 0;
    while (cur) {
      seen.add(cur);
      covered += cur.len;
      await light(cur);
      if (me !== strip.run) return;
      // Look again at each hop, since the area can change along the way.
      open = strip.pieces.filter(p => visible(p, strip));
      if (covered >= SHARE * open.reduce((t, p) => t + p.len, 0)) break;
      let best = null, bd = Infinity;
      for (const p of open) {
        if (seen.has(p)) continue;
        const dd = Math.min(d2(cur.b, p.a), d2(cur.b, p.b));
        if (dd < bd) { bd = dd; best = p; }
      }
      cur = best;
    }
    await wait(open.length ? 2500 : 500);
  }
}

// Selected fields share the margins, so two drawings never sit on top of each
// other. Each field keeps the side where its circle sits.
const SPLIT = (680 - 85) / 835;  // a gap in both physics and AI, where all three share the left strip
const SHARES = {
  "phil+phys": { phys: { left: "all" }, phil: { right: "all" } },
  "cs+phys": { phys: { left: "all" }, cs: { right: "all" } },
  "cs+phil": { cs: { left: "all" }, phil: { right: "all" } },
  "cs+phil+phys": { phys: { left: "top" }, cs: { left: "bottom" }, phil: { right: "all" } },
};
const CLIP = { all: "inset(0)", top: `inset(0 0 ${100 - 100 * SPLIT}% 0)`, bottom: `inset(${100 * SPLIT}% 0 0 0)` };

function paint(keys) {
  const m = keys.length === 1 ? { [keys[0]]: { left: "all", right: "all" } } : SHARES[keys.join("+")] || {};
  for (const strip of strips) {
    const was = strip.part, now = (m[strip.k] || {})[strip.side] || null;
    strip.part = now;
    strip.el.classList.toggle("on", !!now);
    if (now) strip.el.style.clipPath = CLIP[now];
    if (still) continue;
    if (now) clearTimeout(strip.clearing);
    if (now && !was) trace(strip);
    if (!now && was) {
      strip.run++;
      // Let the lit lines fade out with their drawing, then reset them.
      strip.clearing = setTimeout(() => {
        for (const { el } of strip.pieces) { el.getAnimations().forEach(a => a.cancel()); el.style.opacity = 0; }
      }, STRIP_FADE + 100);
    }
  }
}
function update() {
  paint([...document.querySelectorAll('.venn .focus[aria-pressed="true"]')].map(g => g.dataset.focus).sort());
}

const watch = new MutationObserver(update);
for (const g of document.querySelectorAll(".venn .focus")) watch.observe(g, { attributes: true, attributeFilter: ["aria-pressed"] });
update();
})();
