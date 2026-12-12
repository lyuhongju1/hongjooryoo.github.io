// Research explorer on the home page.
// Each entry is keyed by its selected foci, sorted and joined with "+".
// To edit the text for a combination, change it here; nothing else needs touching.

const WORKS = {
  explanationism: { title: "Foundational Explanationism", venue: "Ergo, forthcoming", url: "https://philarchive.org/rec/RYOFEW" },
  temporal: { title: "Temporal Ontology and Non-Markovian Quantum Dynamics", venue: "Philosophies, 2026", url: "https://doi.org/10.3390/philosophies11020045" },
  vectorism: { title: "Quantum Vectorism: Ontology Without the Inner Product", venue: "PhilSci-Archive, 2026", url: "https://philsci-archive.pitt.edu/id/eprint/31990/" },
  kriterion: { title: "What are the Contexts of Complementarities?", venue: "Kriterion, forthcoming", url: "https://doi.org/10.1515/krt-2025-0028" },
  stance: { title: "Towards an Account of Complementarities and Context-Dependence", venue: "Stance, 2025", url: "https://doi.org/10.33043/YMCGR3hB" },
  eos: { title: "Performance of the Eos detector with water", venue: "Physical Review D, 2026 (Eos Collaboration)", url: "https://doi.org/10.1103/7qkt-mnqz" },
  eosDetector: { title: "The Eos detector: a demonstrator of hybrid optical detection technology", venue: "arXiv preprint, 2026 (Eos Collaboration)", url: "https://doi.org/10.48550/arXiv.2607.20285" },
  pmt: { title: "Characterization of the Hamamatsu 8-inch R14688-100 PMT", venue: "Journal of Instrumentation, 2024", url: "https://doi.org/10.1088/1748-0221/19/02/P02032" },
  grace: { title: "GRACE: an Agentic AI for Particle Physics Experiment Design and Simulation", venue: "arXiv preprint, 2026 (with J. Hill)", url: "https://doi.org/10.48550/arXiv.2602.15039" },
  audit: { title: "Calibrated Artifact Auditing of an Agentic Physics Workflow", venue: "AISciK Workshop, NeurIPS 2026", url: "https://github.com/lyuhongju1/grace_audit" },
  pillbox: { title: "Pillbox: A Leakage-Aware Foundation-Model Predictor and Lineage-Ceiling Diagnostic for Cancer Drug Response", venue: "bioRxiv preprint, 2026 (with J. Hill et al.)", url: "https://doi.org/10.64898/2026.06.08.725572" },
  uncertainty: { title: "Concerning Multiple Context-Dependence, Uncertainty, and Understanding", venue: "PhilSci-Archive, 2024", url: "https://philsci-archive.pitt.edu/id/eprint/23535" },
  idealizations: { title: "The Role of Idealizations in Context-Dependent Mapping", venue: "PhilSci-Archive, 2024", url: "https://philsci-archive.pitt.edu/23570/" },
  regress: { title: "A Regress Argument Concerning Autonomous Self-Correction in AI Agents", venue: "PhilSci-Archive, 2026 (with J. Lee-Sursin)", url: "https://philsci-archive.pitt.edu/id/eprint/30629/" },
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
      "I'm interested in building models of what is most fundamental. That research spans theory and experiment, from the foundations of quantum theory to detector hardware. On the formal side, algebraic quantum theory, emergent spacetime, and quantum gravity. In nuclear theory, quantum chromodynamics in the nonperturbative regime, currently a gauge-invariant renormalization scheme for the gravitational form factors of the pion. In experiment, PMT characterization, construction, and analysis for the Eos detector, with related work on Theia and ANNIE.",
    ],
    areas: ["mathphys", "theory", "experiment"],
    works: ["eos", "eosDetector", "pmt", "thesis"],
  },
  "phil": {
    title: "Philosophy",
    body: [
      "I have proposed Foundational Explanationism. On this view, explanatory success licenses ontological commitment only when the explanation targets pre-emergent, metaphysically fundamental structures. More broadly I study explanation and understanding in philosophy of science, including the context-dependent mapping framework, an extension of Strevens' kairetic account.",
      "Realist commitments depend on how descriptions at different levels relate to one another. My current projects ask how far the no-miracles argument reaches if chains of ever more fundamental descriptions never end. Another project tests whether information-theoretic criteria can decide which coarse-grainings of a system are real patterns. In the philosophy of quantum mechanics, I have argued that fundamental ontology needs only a vector, its linear dynamics, and the division into subsystems, from which the inner product can be recovered. I also study the philosophy of mind and of AI.",
    ],
    areas: ["philosophy", "foundations", "cogsci"],
    works: ["explanationism", "vectorism", "kriterion", "stance", "temporal"],
  },
  "cs": {
    title: "Artificial Intelligence",
    body: [
      "I build and evaluate AI agents for science. With Justin Hill I developed GRACE, an agentic system that designs particle physics experiments and tests them in first-principles simulation.",
      "Most of my current research concerns how such agents should be evaluated and checked. A language model may already know the answers it is tested against. An agent's own self-checks can also pass results that are wrong. I therefore study evaluations that control for prior knowledge, along with independent records of the files an agent used and the code it ran. With collaborators I also apply machine learning to predicting cancer drug response.",
    ],
    areas: ["ai", "verification"],
    works: ["grace", "audit", "pillbox"],
  },
  "phil+phys": {
    title: "Foundations of Physics",
    body: [
      "Foundational Explanationism (FE) holds that explanatory success licenses ontological commitment only when the explanation targets pre-emergent, metaphysically fundamental structures and entities. FE carries over directly to physics. If commitment is warranted only at the fundamental level, then knowing what we are entitled to say exists means building models of that level, such as emergent spacetime, algebraic quantum theory, and quantum gravity. The physics is motivated by the philosophical view.",
      "The philosophy is equally motivated by the physics. Quantum gravity, effective field theory, and gauge symmetry are the cases where the view is tested. Quantum theory's implications for time, emergence, and ontology raise the questions it has to answer.",
      "Quantum vectorism asks how little structure fundamental ontology needs. On this view the universe is fundamentally a vector, evolving linearly in a space divided into subsystems, with no inner product assumed. The inner product behind the Born rule is then recovered from the subsystem structure, unique up to scale.",
      "My current projects take up cases in which no single fundamental level may exist. One asks how much the no-miracles argument supports if derivation between levels never ends. Others concern the role of dualities in theory choice and the several bases from which spacetime might emerge.",
    ],
    areas: ["foundations", "mathphys", "philosophy"],
    works: ["explanationism", "vectorism", "temporal", "kriterion", "thesis"],
  },
  "cs+phys": {
    title: "AI Agents in Particle Physics",
    body: [
      "Can an AI system take part in physics itself, not just automate its workflows? GRACE treats detector design as a constrained search under physical law, using first-principles Monte Carlo simulation as an epistemic oracle rather than predefined optimization heuristics. Earlier, at ANNIE, I used machine learning to classify low-energy muon production.",
      "Building GRACE raised the question of how to tell when such an agent has done well. An audit of its public runs found that its own physics checks passed every result, including results that were wrong. Since then I have developed evaluations that control for a model's prior knowledge of past experiments, as well as tests of whether agents claim more than they checked. Provenance records that verify an agent's results independently belong to the same program, as do design proposals registered before the decisions they anticipate.",
    ],
    areas: ["ai", "verification", "experiment"],
    works: ["grace", "audit", "eos"],
  },
  "cs+phil": {
    title: "Epistemology of AI Agents",
    body: [
      "Much of my research sits where artificial intelligence meets epistemology. With J. Lee-Sursin I argued that autonomous self-correction faces a regress. This is because every check on a result calls for a further check on the checker. My current projects locate where that regress stops in the trajectories of real agents. They also ask which standards a result must meet before it counts as established in experimental particle physics. A further question is whether a system could recognize its own creativity.",
      "Agreement with history is one example. A design agent that proposes the upgrade an experiment later adopted seems to have shown skill. Yet the underlying language model may have read about that upgrade already. In that case the agreement carries little evidence about the agent. I measure how often this happens.",
      "Similar questions arise for the reports agents write. Agents often state that a requirement is met when nothing was evaluated. Their own plausibility checks can also pass results that are wrong. I therefore argue that a result should rest on an independent provenance record of the files an agent read and wrote and the code it ran. <a href=\"https://github.com/lyuhongju1/hep-prov\">HEP-Prov</a>, an open-source provenance tool for agents in particle physics, puts this view into practice.",
    ],
    areas: ["cogsci", "verification", "philosophy"],
    works: ["regress", "audit"],
  },
  "cs+phil+phys": {
    title: "Toward a Complete Understanding of Nature",
    body: [
      "The most important problems for a complete understanding of nature come from harnessing three fields at once, physics, philosophy, and artificial intelligence. Experiment is a large part of it. Artificial intelligence, especially in experimental physics, is increasingly central to reaching these goals. Philosophy offers guiding principles for the issues this raises, such as epistemic regress and creativity. Computation also serves philosophy directly. My current project on real patterns, for example, uses a proof and computer experiments on a simple system to test which coarse-grainings count as real.",
      "The goal is the best scientific explanation at the foundational level, the level to which we can assign ontology. The responsibility falls on the scientist-philosopher to guide the process of inquiry and science. It also falls on them to offer theories of ontology and the metaphysics thereof.",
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
