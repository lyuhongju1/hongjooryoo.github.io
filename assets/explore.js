// Research explorer on the home page.
// Each entry is keyed by its selected foci, sorted and joined with "+".
// To edit the text for a combination, change it here; nothing else needs touching.

const WORKS = {
  explanationism: { title: "Foundational Explanationism", venue: "Ergo, forthcoming", url: "https://philarchive.org/rec/RYOFEW" },
  temporal: { title: "Temporal Ontology and Non-Markovian Quantum Dynamics", venue: "Philosophies, 2026", url: "https://doi.org/10.3390/philosophies11020045" },
  vectorism: { title: "Quantum Vectorism: Ontology Without the Inner Product", venue: "PhilSci-Archive, 2026", url: "https://philsci-archive.pitt.edu/id/eprint/31990/" },
  kriterion: { title: "What are the Contexts of Complementarities?", venue: "Kriterion, 2026", url: "https://doi.org/10.1515/krt-2025-0028" },
  stance: { title: "Towards an Account of Complementarities and Context-Dependence", venue: "Stance, 2025", url: "https://doi.org/10.33043/YMCGR3hB" },
  eos: { title: "Performance of the Eos detector with water", venue: "Physical Review D, 2026 (Eos Collaboration)", url: "https://doi.org/10.1103/7qkt-mnqz" },
  eosDetector: { title: "The Eos detector: a demonstrator of hybrid optical detection technology", venue: "arXiv preprint, 2026 (Eos Collaboration)", url: "https://doi.org/10.48550/arXiv.2607.20285" },
  pmt: { title: "Characterization of the Hamamatsu 8-inch R14688-100 PMT", venue: "Journal of Instrumentation, 2024", url: "https://doi.org/10.1088/1748-0221/19/02/P02032" },
  grace: { title: "GRACE: an Agentic AI for Particle Physics Experiment Design and Simulation", venue: "arXiv preprint, 2026 (with J. Hill)", url: "https://doi.org/10.48550/arXiv.2602.15039" },
  audit: { title: "Calibrated Artifact Auditing of an Agentic Physics Workflow", venue: "AISciK Workshop, NeurIPS 2026", url: "https://neurips.cc/virtual/2026/loc/atlanta/165477" },
  stoppers: { title: "Where Self-Correction Stops: Locating Regress-Stoppers in Agent Trajectories", venue: "AAAI-27 Bridge Program on Bench2Evidence (with J. Lee-Sursin)", url: "https://openreview.net/forum?id=AOzkg1vX5i" },
  pillbox: { title: "Pillbox: A Leakage-Aware Foundation-Model Predictor and Lineage-Ceiling Diagnostic for Cancer Drug Response", venue: "bioRxiv preprint, 2026 (with J. Hill et al.)", url: "https://doi.org/10.64898/2026.06.08.725572" },
  uncertainty: { title: "Concerning Multiple Context-Dependence, Uncertainty, and Understanding", venue: "PhilSci-Archive, 2024", url: "https://philsci-archive.pitt.edu/id/eprint/23535" },
  idealizations: { title: "The Role of Idealizations in Context-Dependent Mapping", venue: "PhilSci-Archive, 2024", url: "https://philsci-archive.pitt.edu/23570/" },
  regress: { title: "A Regress Argument Concerning Autonomous Self-Correction in AI Agents", venue: "PhilSci-Archive, 2026 (with J. Lee-Sursin)", url: "https://philsci-archive.pitt.edu/id/eprint/32041/" },
  thesis: { title: "Quantum experimentation, field theory computation, and the hard and soft modes of the black hole final state", venue: "Physics honors thesis, 2023", url: "https://doi.org/10.13140/RG.2.2.28112.52483" },
};

const AREAS = {
  mathphys: ["Formal theory", "/research/mathphys"],
  theory: ["QCD theory", "/research/theory"],
  experiment: ["Dark matter & neutrino experiment", "/research/experiment"],
  philosophy: ["Explanation & understanding", "/research/philosophy"],
  foundations: ["Philosophy of quantum mechanics", "/research/foundations"],
  cogsci: ["Philosophy of mind & AI", "/research/cogsci"],
  ai: ["AI agents for science", "/research/ai"],
  verification: ["Evaluating & verifying AI agents", "/research/verification"],
};

const ENTRIES = {
  "phys": {
    title: "Physics",
    body: [
      "I'm interested in building models of what is most fundamental, in theory and in experiment. My formal research covers algebraic quantum theory, emergent spacetime, and quantum gravity. In nuclear theory I study quantum chromodynamics in the nonperturbative regime, currently through a gauge-invariant renormalization scheme for the gravitational form factors of the pion. On the experimental side I contribute PMT characterization, construction, and analysis to the Eos detector, with related efforts on Theia and ANNIE.",
    ],
    areas: ["mathphys", "theory", "experiment"],
    works: ["eos", "eosDetector", "pmt", "thesis"],
  },
  "phil": {
    title: "Philosophy",
    body: [
      "I study explanation and understanding in philosophy of science. My <strong>context-dependent mapping framework</strong> groups laws by the contexts that instantiate them, which gives a consistent account of scientific explanation. The framework matters most in quantum mechanics, where operational complementarities and branches of the wavefunction belong to the explanans. I have also proposed <strong>Foundational Explanationism</strong>, a view about when explanatory success licenses ontological commitment (select Physics as well to read more).",
      "Realist commitments depend on how descriptions at different levels relate to one another. One current project tests whether information-theoretic criteria can decide which coarse-grainings of a system are real patterns. I also study regress problems and the philosophy of mind.",
    ],
    areas: ["philosophy", "foundations", "cogsci"],
    works: ["explanationism", "kriterion", "stance", "temporal"],
  },
  "cs": {
    title: "Artificial Intelligence",
    body: [
      "I build and evaluate AI agents for science. With Justin Hill I developed <strong>GRACE</strong>, the first agentic system that designs particle physics experiments and tests them in first-principles simulation. Much of my current research asks how such agents should be checked, since a model may already know the answers it is tested against and its own self-checks can pass wrong results.",
      "With collaborators I also apply machine learning to predicting cancer drug response in <strong>Pillbox</strong>.",
    ],
    areas: ["ai", "verification"],
    works: ["grace", "audit", "pillbox"],
  },
  "phil+phys": {
    title: "Foundations of Physics",
    body: [
      "Many of my projects grow out of <strong>Foundational Explanationism</strong> (FE), the view that explanatory success licenses ontological commitment only when the explanation targets pre-emergent, metaphysically fundamental structures and entities. If commitment is warranted only at the fundamental level, then knowing what we are entitled to say exists means building models of that level, such as emergent spacetime, algebraic quantum theory, and quantum gravity. <strong>Quantum vectorism</strong> applies the same restraint to quantum theory, taking a vector and its subsystem structure as fundamental and recovering the inner product from them.",
      "The influence runs both ways. Quantum gravity, effective field theory, and gauge symmetry are the cases where FE is tested, and quantum theory's implications for time, emergence, and ontology raise the questions it has to answer.",
      "Some open problems involve cases in which no single fundamental level may exist. One asks how much the no-miracles argument supports if derivation between levels never ends. Others concern the role of dualities in theory choice and the several bases from which spacetime might emerge.",
    ],
    areas: ["foundations", "mathphys", "philosophy"],
    works: ["explanationism", "vectorism", "temporal", "kriterion", "thesis"],
  },
  "cs+phys": {
    title: "AI for Science",
    body: [
      "Can an AI system take part in physics itself? <strong>GRACE</strong> treats detector design as a constrained search under physical law, using first-principles Monte Carlo simulation as an epistemic oracle rather than predefined optimization heuristics. Design suits agentic AI because it calls for creativity within physical constraints. That same feature makes scientific progress hard to define here, which is part of the appeal.",
      "An audit of GRACE's public runs found that its own physics checks passed every result, including wrong ones. That finding shaped the tools that followed. <a href=\"https://github.com/lyuhongju1/hep-prov\">HEP-Prov</a>, an open-source provenance tool for agents in particle physics, records the files an agent read and wrote and the code it ran, so its results can be verified independently. Design proposals registered before the decisions they anticipate offer a second check.",
    ],
    areas: ["ai", "verification", "experiment"],
    works: ["grace", "audit", "eos"],
  },
  "cs+phil": {
    title: "Philosophy of AI",
    body: [
      "With Julian Lee-Sursin I argued that autonomous self-correction faces a regress, since every check on a result calls for a further check on the checker. We now locate where that regress stops in the trajectories of real agents. Related projects ask which standards a result must meet before it counts as established in experimental particle physics, and whether a system could recognize its own creativity.",
      "Agreement with history raises a similar problem. A design agent that proposes the upgrade an experiment later adopted seems to have shown skill. Yet the underlying language model may have read about that upgrade already, so the agreement carries little evidence about the agent. I measure how often this happens and build evaluations that control for it.",
      "The reports agents write are a third case. Agents often state that a requirement is met when nothing was evaluated, and their own plausibility checks can pass wrong results. I therefore argue that a result should rest on an independent provenance record rather than on the agent's account of itself.",
    ],
    areas: ["cogsci", "verification", "philosophy"],
    works: ["regress", "stoppers", "audit"],
  },
  "cs+phil+phys": {
    title: "Toward a Complete Understanding of Nature",
    body: [
      "I think the most important problems for a complete understanding of nature call on physics, philosophy, and artificial intelligence at once. The goal is the correct scientific explanation at the foundational level, the level to which we can assign ontology. A scientist-philosopher should help steer inquiry toward that level and test the ontological claims it supports.",
      "Experiment and confirmation are a large part of that effort, and AI is increasingly central to them, especially in experimental physics. Philosophy in turn supplies guiding principles for the problems AI raises, such as epistemic regress and creativity. Each project on this page is one piece of that shared ambition.",
    ],
    areas: ["ai", "philosophy", "mathphys"],
    works: ["explanationism", "grace", "audit", "regress"],
  },
};

// Base centers of the three circles in the SVG's coordinate space.
const CENTERS = { phys: [110, 110], phil: [240, 110], cs: [175, 223] };
// How far each selected circle moves toward the others (0 = stays put, 1 = fully merged).
// Kept modest so the centered labels don't collide when circles combine.
const PULL = 0.2;

const selected = new Set();
const reading = document.getElementById("reading");
const venn = document.querySelector(".venn");
const foci = [...document.querySelectorAll(".venn .focus")];
const clearBtn = document.getElementById("venn-clear");

// Overlay for the "click" cues and the arrows from selected circles to the rest.
const hints = document.createElementNS("http://www.w3.org/2000/svg", "g");
hints.setAttribute("class", "hints");
hints.setAttribute("aria-hidden", "true");
venn.appendChild(hints);

const r1 = n => Math.round(n * 10) / 10;
const cue = (x, y, text) => `<text class="cue" x="${r1(x)}" y="${r1(y)}">${text}</text>`;

// A gently curved arrow from point a toward point b, with an open arrowhead at b.
function arrow(a, b) {
  const dx = b[0] - a[0], dy = b[1] - a[1], len = Math.hypot(dx, dy);
  const c = [(a[0] + b[0]) / 2 + (dy / len) * 14, (a[1] + b[1]) / 2 - (dx / len) * 14];
  const tx = b[0] - c[0], ty = b[1] - c[1], tl = Math.hypot(tx, ty);
  const ux = tx / tl, uy = ty / tl, cos = Math.cos(0.5), sin = Math.sin(0.5), h = 9;
  const h1 = [b[0] - h * (ux * cos - uy * sin), b[1] - h * (uy * cos + ux * sin)];
  const h2 = [b[0] - h * (ux * cos + uy * sin), b[1] - h * (uy * cos - ux * sin)];
  const p = q => `${r1(q[0])} ${r1(q[1])}`;
  return `<path class="cue-arrow" d="M${p(a)} Q${p(c)} ${p(b)} M${p(h1)} L${p(b)} L${p(h2)}"/>`;
}

// Approximate half-widths of each circle's label, in SVG units, for keeping arrows off the text.
const LABEL_HALF_WIDTH = { phys: 28, phil: 40, cs: 42 };
// Half-heights of the labels; the AI label wraps onto two lines.
const LABEL_HALF_HEIGHT = { phys: 10, phil: 10, cs: 20 };

// Distance from a label's center along (nx, ny) to the edge of its text box.
function exitDist(nx, ny, halfWidth, up, down) {
  const tx = nx ? halfWidth / Math.abs(nx) : Infinity;
  const ty = ny > 0 ? down / ny : ny < 0 ? up / -ny : Infinity;
  return Math.min(tx, ty);
}

function renderHints(keys, pos) {
  let s = "";
  if (!keys.length) {
    for (const k in pos) s += cue(pos[k][0], pos[k][1] + LABEL_HALF_HEIGHT[k] + 10, "click");
  } else if (keys.length === 1) {
    // Arrows from the selected circle to each of the others.
    const [sx, sy] = pos[keys[0]];
    for (const u in pos) {
      if (u === keys[0]) continue;
      const [ux, uy] = pos[u];
      const len = Math.hypot(ux - sx, uy - sy), nx = (ux - sx) / len, ny = (uy - sy) / len;
      // Start just outside the selected label; stop short of the target's label and its cue line.
      const start = exitDist(nx, ny, LABEL_HALF_WIDTH[keys[0]], LABEL_HALF_HEIGHT[keys[0]], LABEL_HALF_HEIGHT[keys[0]]) + 8;
      const end = exitDist(-nx, -ny, Math.max(LABEL_HALF_WIDTH[u], 42), LABEL_HALF_HEIGHT[u], LABEL_HALF_HEIGHT[u] + 18) + 8;
      s += arrow([sx + nx * start, sy + ny * start], [ux - nx * end, uy - ny * end]);
      s += cue(ux, uy + LABEL_HALF_HEIGHT[u] + 10, "click to combine");
    }
  } else if (keys.length === 2) {
    // The overlap is too tight for an arrow; the remaining circle pulses instead (see render).
    for (const u in pos) if (!selected.has(u)) s += cue(pos[u][0], pos[u][1] + LABEL_HALF_HEIGHT[u] + 10, "click to combine");
  }
  hints.innerHTML = s;
}

function render() {
  const keys = [...selected].sort();

  // Pull selected circles toward their shared centroid so they visibly combine.
  const cx = keys.reduce((s, k) => s + CENTERS[k][0], 0) / (keys.length || 1);
  const cy = keys.reduce((s, k) => s + CENTERS[k][1], 0) / (keys.length || 1);
  const pos = {};
  for (const g of foci) {
    const k = g.dataset.focus;
    const on = selected.has(k);
    g.setAttribute("aria-pressed", on);
    g.classList.toggle("beckon", keys.length === 2 && !on);
    let dx = 0, dy = 0;
    if (on && keys.length > 1) {
      dx = (cx - CENTERS[k][0]) * PULL;
      dy = (cy - CENTERS[k][1]) * PULL;
    }
    g.style.transform = dx || dy ? `translate(${dx}px, ${dy}px)` : "";
    pos[k] = [CENTERS[k][0] + dx, CENTERS[k][1] + dy];
  }
  renderHints(keys, pos);
  clearBtn.hidden = keys.length === 0;

  if (!keys.length) {
    // The curved arrow points left to the circles on wide screens; the short one points up when stacked.
    reading.innerHTML = `
      <div class="hint">
        <svg class="arrow arrow-up" viewBox="0 0 24 44" aria-hidden="true"><path d="M12 42 V4 M4 12 L12 4 L20 12"/></svg>
        <p class="placeholder">Click a circle to read about that area. Then click a second, or all three, to see where they meet.</p>
        <svg class="arrow arrow-curve" viewBox="0 0 340 150" aria-hidden="true"><path d="M338 4 C 330 110, 160 140, 16 110 M26.4 119.3 L16 110 L29.3 105.6"/></svg>
      </div>`;
    return;
  }

  const e = ENTRIES[keys.join("+")];
  const dots = keys.map(k => `<i class="${k}"></i>`).join("");
  const body = e.body.map(p => `<p>${p}</p>`).join("");
  const areas = e.areas.map(a => `<a href="${AREAS[a][1]}">${AREAS[a][0]}</a>`).join("");
  const works = e.works.map(w => {
    const x = WORKS[w];
    return `<li><a href="${x.url}">${x.title}</a> <span class="venue">— ${x.venue}</span></li>`;
  }).join("");

  reading.innerHTML = `
    <article>
      <h2><span class="dots" aria-hidden="true">${dots}</span>${e.title}</h2>
      ${body}
      <p class="eyebrow" style="margin-top:22px">Selected work</p>
      <ul class="works">${works}</ul>
      <div class="areas">${areas}</div>
    </article>`;
}

function toggle(g) {
  // Stop the idle pulse once the visitor has found the circles.
  venn.classList.remove("idle");
  const k = g.dataset.focus;
  selected.has(k) ? selected.delete(k) : selected.add(k);
  render();
}

for (const g of foci) {
  g.addEventListener("click", () => toggle(g));
  g.addEventListener("keydown", ev => {
    if (ev.key === "Enter" || ev.key === " ") { ev.preventDefault(); toggle(g); }
  });
}
clearBtn.addEventListener("click", () => { selected.clear(); render(); });

// A link like /research/#phil+phys opens with those circles already selected.
for (const k of decodeURIComponent(location.hash.slice(1)).split("+")) {
  if (k in CENTERS) selected.add(k);
}
if (selected.size) venn.classList.remove("idle");

render();
