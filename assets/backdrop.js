// Faint field drawings in the margins of the research page, traced while a field is selected.
// Watches the circles' aria-pressed state, so explore.js needs no changes.
// Each plate is line art drawn here as inline SVG.

(() => {
const SVG_OPEN = '<svg viewBox="0 0 1600 1000" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">';
// ---------- Margin compositions ----------
// Each field gets its own layout in the free bands: a left strip
// (x 15 to 225), a right strip (x 1395 to 1590), a band under the header
// (y 95 to 165) and a band at the foot (y 905 to 985). Every item has its own
// slot, so nothing in the background overlaps anything else.
const sb = (t) => `<tspan baseline-shift='sub' font-size='15'>${t}</tspan>`;
const sp = (t) => `<tspan baseline-shift='super' font-size='15'>${t}</tspan>`;
const G = (tx, ty, sc, body) => `<g transform="translate(${tx} ${ty}) scale(${sc})">${body}</g>`;
const ST = '<g fill="none" stroke="currentColor" stroke-width="1.6">';
const TX = '<g fill="currentColor" font-family="Newsreader, Georgia, serif" font-style="italic">';
const t = (x, y, s, size = 24, anchor = "start") => `<text x="${x}" y="${y}" font-size="${size}" text-anchor="${anchor}">${s}</text>`;

function frontPhysics() {
  let s = SVG_OPEN + ST;
  // Left strip: a PMT, a sampling calorimeter, a Feynman diagram.
  s += G(45, 105, 0.75, `<path d="M100 0 C 20 0 0 110 70 150 L70 240 L150 240 L150 150 C 220 110 200 0 120 0 Z"/>` +
    Array.from({ length: 6 }, (_, i) => `<path d="M${85 + (i % 2) * 22} ${165 + i * 12} h28"/>`).join("") +
    `<path d="M90 240 v40 M110 240 v40 M130 240 v40"/>`);
  for (let i = 0; i < 9; i++) s += `<rect x="55" y="${370 + i * 30}" width="110" height="${i % 2 ? 10 : 20}" ${i % 2 ? 'fill="currentColor" fill-opacity=".3"' : ""}/>`;
  s += `<path d="M110 350 L60 640 M110 350 L160 640" stroke-dasharray="3 7"/>`;
  let w = "M95 790";
  for (let i = 0; i < 6; i++) w += ` q 5 ${i % 2 ? 9 : -9} 10 0`;
  s += `<path d="M20 730 L95 790 L20 850 M155 790 L215 730 M155 790 L215 850"/>` + `<path d="${w}"/>`;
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
  s += "</g>" + TX;
  // Right strip equations.
  s += t(1400, 730, `∇ · E = ρ / ε${sb("0")}`, 22);
  s += t(1400, 780, `∇ × E = −∂${sb("t")}B`, 22);
  s += t(1400, 830, `E${sp("2")} = p${sp("2")} + m${sp("2")}`, 22);
  s += t(1400, 880, `cos θ${sb("c")} = 1 / nβ`, 22);
  // Band under the header.
  s += t(260, 140, `(iγ${sp("μ")}∂${sb("μ")} − m)ψ = 0`, 26);
  s += t(640, 140, `ℒ = ψ̄(i𝐷̸ − m)ψ − ¼ G${sp("a")}${sb("μν")}G${sp("aμν")}`, 26);
  s += t(1160, 140, `iħ ∂${sb("t")}|ψ⟩ = Ĥ|ψ⟩`, 26);
  // Band at the foot.
  s += t(260, 962, `G${sb("μν")} + Λg${sb("μν")} = 8πG T${sb("μν")}`, 24);
  s += t(660, 962, `⟨π(p′)| T${sp("μν")} |π(p)⟩`, 24);
  s += t(980, 962, `α${sb("s")}(Q${sp("2")}) ≈ 4π / β${sb("0")} ln(Q${sp("2")}/Λ${sp("2")})`, 24);
  return s + "</g></svg>";
}

function frontPhilosophy() {
  let s = SVG_OPEN + ST;
  // Left strip: an argument map, a truth table, an Euler diagram.
  s += `<rect x="25" y="105" width="80" height="44" rx="6"/><rect x="130" y="105" width="80" height="44" rx="6"/><rect x="77" y="215" width="80" height="44" rx="6"/>`;
  s += `<path d="M65 149 L105 213 M170 149 L130 213 M105 213 l-11 -3 5 -9 M130 213 l0 -11 9 5"/>`;
  for (let r = 0; r <= 5; r++) s += `<path d="M25 ${330 + r * 44} H215"/>`;
  s += `<path d="M85 330 V550 M145 330 V550"/>`;
  s += `<ellipse cx="120" cy="790" rx="95" ry="65"/><ellipse cx="140" cy="805" rx="42" ry="28"/>`;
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
  s += "</g>" + TX;
  s += t(65, 135, "P₁", 22, "middle") + t(170, 135, "P₂", 22, "middle") + t(117, 245, "C", 22, "middle");
  [["p", "q", "p → q"], ["T", "T", "T"], ["T", "F", "F"], ["F", "T", "T"], ["F", "F", "T"]].forEach((row, r) =>
    row.forEach((c, j) => (s += t([55, 115, 180][j], 360 + r * 44, c, 20, "middle"))));
  s += t(40, 640, "νοῦς", 34) + t(110, 690, "τέλος", 30);
  labels.forEach((l, i) => (s += `<text x="1495" y="${142 + i * 105}" font-size="20" text-anchor="middle" opacity="${(1 - i * 0.16).toFixed(2)}">${l}</text>`));
  s += t(1495, 900, "ἀρχή", 34, "middle");
  // Band under the header.
  s += t(260, 140, "□(p → q) → (□p → □q)", 26);
  s += t(620, 140, "If H would best explain E, then E is evidence for H", 22);
  s += t(1200, 140, "Kp → p", 26);
  // Band at the foot.
  s += t(260, 962, "∃x (Fx ∧ ∀y (Fy → y = x))", 24);
  s += t(640, 962, "Pr(H | E) = Pr(E | H) Pr(H) / Pr(E)", 24);
  s += t(1080, 962, "Γ ⊨ φ  ⟺  Γ ⊢ φ", 24);
  return s + "</g></svg>";
}

function frontAI() {
  let s = SVG_OPEN + ST;
  // Left strip: a column of tokens, then a small network.
  const toks = ["The", "agent", "checks", "its", "own", "test", "…"];
  toks.forEach((_, i) => (s += `<rect x="50" y="${105 + i * 56}" width="130" height="40" rx="5"/>`));
  const layers = [3, 4, 2], nodes = layers.map((n, li) => Array.from({ length: n }, (_, i) => [45 + li * 75, 790 + (i - (n - 1) / 2) * 42]));
  for (let li = 0; li < 2; li++) for (const a of nodes[li]) for (const b of nodes[li + 1]) s += `<path d="M${a[0]} ${a[1]} L${b[0]} ${b[1]}" stroke-opacity=".6"/>`;
  for (const l of nodes) for (const [x, y] of l) s += `<circle cx="${x}" cy="${y}" r="10"/>`;
  // Right strip: a transformer block, then the agent loop.
  const blocks = ["Feed forward", "Add & norm", "Attention", "Add & norm", "Embedding"];
  blocks.forEach((_, i) => (s += `<rect x="1405" y="${120 + i * 78}" width="180" height="46" rx="6"/>`));
  s += `<path d="M1495 105 V95 M1495 105 l-7 -8 M1495 105 l7 -8"/>`;
  for (let i = 0; i < 4; i++) s += `<path d="M1495 ${166 + i * 78} V${198 + i * 78}"/>`;
  const lc = [1495, 780], R = 75;
  s += `<circle cx="${lc[0]}" cy="${lc[1]}" r="${R}" stroke-dasharray="2 8"/>`;
  s += "</g>" + TX;
  toks.forEach((tk, i) => (s += t(115, 131 + i * 56, tk, 19, "middle")));
  blocks.forEach((b, i) => (s += t(1495, 149 + i * 78, b, 18, "middle")));
  ["plan", "act", "observe", "check"].forEach((w, i) => {
    const a = -Math.PI / 2 + i * Math.PI / 2;
    s += t((lc[0] + R * Math.cos(a)).toFixed(1), (lc[1] + R * Math.sin(a) + 6).toFixed(1), w, 18, "middle");
  });
  // Band under the header.
  s += t(260, 140, `Attention(Q, K, V) = softmax(QKᵀ / √d${sb("k")}) V`, 26);
  s += t(900, 140, `θ ← θ − η ∇${sb("θ")} ℒ`, 26);
  s += t(1170, 140, `p(x${sb("t")} | x${sb("&lt;t")})`, 26);
  // Band at the foot.
  s += t(260, 962, `softmax(z)${sb("i")} = e${sp("zᵢ")} / Σ${sb("j")} e${sp("zⱼ")}`, 24);
  s += t(640, 962, `pass@k = 1 − C(n−c, k) / C(n, k)`, 24);
  s += t(1040, 962, `h${sb("t")} = σ(W h${sb("t−1")} + U x${sb("t")})`, 24);
  return s + "</g></svg>";
}

const FRONT = { phys: frontPhysics, phil: frontPhilosophy, cs: frontAI };

// The research page only. Build the layer once, with one plate per field, all hidden.
if (!document.querySelector(".venn")) return;
const layer = document.createElement("div");
layer.className = "backdrop";
layer.setAttribute("aria-hidden", "true");
const plates = {};
for (const k in FRONT) {
  const d = document.createElement("div");
  d.className = `plate plate-${k}`;
  layer.appendChild(d);
  plates[k] = d;
}
document.body.prepend(layer);

// Each plate holds a drawing confined to the margins, plus a brighter copy
// that a tracer lights one line at a time while the field is selected.
layer.classList.add("traced");
for (const k in FRONT) {
  const svg = FRONT[k]().replace("xMidYMid slice", "xMidYMin meet");
  plates[k].innerHTML = svg + `<div class="glow">${svg}</div>`;
}

// Keep the reading column clear: the layer shows only in the margins either
// side of the main column, and hides when those margins are too narrow.
const column = document.querySelector("main");
function clearMiddle() {
  const r = column.getBoundingClientRect();
  const L = Math.round(r.left), R = Math.round(r.right);
  layer.style.display = L < 140 ? "none" : "";
  layer.style.webkitMaskImage = layer.style.maskImage =
    `linear-gradient(90deg, #000 0, #000 ${L - 20}px, transparent ${L + 10}px, transparent ${R - 10}px, #000 ${R + 20}px)`;
}
addEventListener("resize", clearMiddle);
clearMiddle();

// ---------- The tracer ----------
// A bright stroke runs along one line of the drawing, then hops to the
// nearest line it has not yet visited, so it follows the drawing around.
// Equations light up when it reaches them, and each lit piece fades back
// after a while. After about 60% of the drawing it pauses and starts again
// from a new place, for as long as the field stays selected.
const SPEED = 420;               // drawing units per second along a line
const SHARE = 0.6;               // fraction of the drawing covered per pass
const HOLD = 4000, FADE = 2500;  // ms a lit piece stays bright, then fades
const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
if (still) for (const g of layer.querySelectorAll(".glow")) g.style.display = "none";

function pieces(svg) {
  const out = [];
  for (const el of svg.querySelectorAll("path, circle, ellipse, rect, line, text")) {
    el.style.opacity = 0;
    const isText = el.tagName === "text";
    const filled = !isText && el.getAttribute("fill") && el.getAttribute("fill") !== "none";
    let len = 0, a, b;
    try {
    if (!isText && !filled && el.getTotalLength) {
      len = el.getTotalLength();
      const p0 = el.getPointAtLength(0), p1 = el.getPointAtLength(len);
      a = [p0.x, p0.y]; b = [p1.x, p1.y];
    } else {
      const bb = el.getBBox();
      a = [bb.x, bb.y + bb.height / 2]; b = [bb.x + bb.width, bb.y + bb.height / 2];
      len = Math.max(60, bb.width);   // counts toward coverage like a short line
    }
    } catch (e) { continue; }
    if (Number.isFinite(len) && len > 0) out.push({ el, len, a, b, kind: isText || filled ? "fade" : "draw" });
  }
  return out;
}

const d2 = (p, q) => (p[0] - q[0]) ** 2 + (p[1] - q[1]) ** 2;

function light(pc) {
  const el = pc.el;
  return new Promise(done => {
    el.getAnimations().forEach(x => x.cancel());
    el.style.opacity = 1;
    if (pc.kind === "draw") {
      const L = pc.len;
      el.style.strokeDasharray = `${L} ${L}`;
      const ms = Math.min(3500, Math.max(250, (L / SPEED) * 1000));  // long lines are drawn faster
      el.animate([{ strokeDashoffset: L }, { strokeDashoffset: 0 }], { duration: ms, easing: "linear", fill: "forwards" }).finished.then(done, done);
    } else {
      el.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 450, fill: "forwards" }).finished.then(() => setTimeout(done, 250), done);
    }
    // Fade the lit piece back to the base drawing after a hold.
    el.animate([{ opacity: 1 }, { opacity: 0 }], { duration: FADE, delay: HOLD + (pc.kind === "draw" ? Math.min(3500, (pc.len / SPEED) * 1000) : 450), fill: "forwards" });
  });
}


const runs = { phys: 0, phil: 0, cs: 0 };  // bumped when a field is deselected so its tracer stops
const live = k => plates[k].classList.contains("on");

async function trace(k) {
  const me = ++runs[k];
  const all = pieces(plates[k].querySelector(".glow svg"));
  const total = all.reduce((t, p) => t + p.len, 0);
  while (me === runs[k] && live(k)) {
    const left = new Set(all);
    // Start from a random piece so each pass takes a different route.
    let cur = all[Math.floor(Math.random() * all.length)], covered = 0;
    while (cur && me === runs[k]) {
      left.delete(cur);
      try { await light(cur); } catch (e) { /* skip a piece that cannot be animated */ }
      covered += cur.len;
      if (covered >= SHARE * total || !left.size) break;
      let best = null, bd = Infinity;
      for (const p of left) {
        const dd = Math.min(d2(cur.b, p.a), d2(cur.b, p.b));
        if (dd < bd) { bd = dd; best = p; }
      }
      cur = best;
    }
    await new Promise(r => setTimeout(r, 2500));
  }
}

// Masks that share the margins between the selected plates, with hard edges
// so two drawings never sit on top of each other. Each field keeps the side
// where its circle sits.
const SIDES = {
  "phil+phys": ["phys", "phil"],   // physics left, philosophy right
  "cs+phys": ["phys", "cs"],       // physics left, AI right
  "cs+phil": ["cs", "phil"],       // AI left, philosophy right
};
const LEFT = "linear-gradient(90deg, #000 50%, transparent 50%)";
const RIGHT = "linear-gradient(90deg, transparent 50%, #000 50%)";

function masks(keys) {
  if (keys.length === 1) return { [keys[0]]: "none" };
  if (keys.length === 2) {
    const [a, b] = SIDES[keys.join("+")];
    return { [a]: LEFT, [b]: RIGHT };
  }
  // All three: physics upper left, AI lower left, philosophy on the right.
  return {
    phys: "conic-gradient(from 270deg at 50% 50%, #000 0deg 90deg, transparent 90deg)",
    cs: "conic-gradient(from 180deg at 50% 50%, #000 0deg 90deg, transparent 90deg)",
    phil: RIGHT,
  };
}

let keys = [];
function paint() {
  const m = masks(keys);
  for (const k in plates) {
    const on = k in m;
    const was = plates[k].classList.contains("on");
    plates[k].classList.toggle("on", on);
    if (on && !was && !still) setTimeout(() => trace(k), 400);
    if (!on && was) {
      runs[k]++;
      for (const el of plates[k].querySelectorAll(".glow svg *")) { el.getAnimations().forEach(a => a.cancel()); el.style.opacity = 0; }
    }
    if (on) plates[k].style.webkitMaskImage = plates[k].style.maskImage = m[k];
  }
}
function update() {
  keys = [...document.querySelectorAll('.venn .focus[aria-pressed="true"]')].map(g => g.dataset.focus).sort();
  paint();
}

const watch = new MutationObserver(update);
for (const g of document.querySelectorAll(".venn .focus")) watch.observe(g, { attributes: true, attributeFilter: ["aria-pressed"] });
update();
})();
