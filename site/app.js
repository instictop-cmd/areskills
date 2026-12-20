/* ARES showcase interactions.
 * No libraries. No continuous animation. State changes are announced inline.
 */

const root = document.documentElement;

/* ── Plotter field ─────────────────────────────────────────────── */

function rawValueAt(x) {
  return (
    0.46 +
    0.22 * Math.sin(x / 6.8) +
    0.14 * Math.sin((x + 3) / 3.1) +
    0.08 * Math.cos(x / 11.5)
  );
}

let plotValues = [];
let plotPeak = 0;
let plotCols = 0;

function columnCount() {
  const stage = document.querySelector(".plotter-stage");
  const width = stage ? stage.clientWidth : 500;
  return width < 300 ? 38 : width < 360 ? 44 : 52;
}

function valueAt(x) {
  return plotValues[x] ?? 0;
}

function plotterField() {
  const target = document.querySelector("[data-plotter]");
  if (!target) return;

  const cols = columnCount();
  plotCols = cols;
  const source = Array.from({ length: 52 }, (_, i) => Math.max(0.05, Math.min(0.95, rawValueAt(i))));
  plotValues = Array.from({ length: cols }, (_, i) => source[Math.round((i / (cols - 1)) * (source.length - 1))]);
  plotPeak = plotValues.indexOf(Math.max(...plotValues));

  const rows = 26;
  const peak = plotPeak;
  const cells = Array.from({ length: rows }, () => Array(cols).fill(" "));
  const kinds = Array.from({ length: rows }, () => Array(cols).fill(""));
  const yOf = (value) => Math.round((1 - value) * (rows - 1));

  for (let row = 0; row < rows; row += 1) {
    for (let col = 0; col < cols; col += 1) {
      if (row % 5 === 0 && col % 6 === 0) {
        cells[row][col] = "·";
        kinds[row][col] = "axis";
      }
    }
  }

  let previous = yOf(valueAt(0));
  cells[previous][0] = "├";
  kinds[previous][0] = "trace";

  for (let col = 1; col < cols; col += 1) {
    const y = yOf(valueAt(col));
    if (y === previous) {
      cells[y][col] = "─";
    } else {
      cells[y][col] = y > previous ? "╲" : "╱";
      for (let row = Math.min(y, previous) + 1; row < Math.max(y, previous); row += 1) {
        cells[row][col] = "│";
        kinds[row][col] = "trace";
      }
    }
    kinds[y][col] = "trace";
    previous = y;
  }

  const peakY = yOf(valueAt(peak));
  for (let row = 0; row < peakY - 1; row += 2) {
    cells[row][peak] = "┊";
    kinds[row][peak] = "hot";
  }
  cells[peakY][peak] = "◆";
  kinds[peakY][peak] = "hot";

  const lines = [];
  for (let row = 0; row < rows; row += 1) {
    const label = row === 0 ? "1.0" : row === 13 ? "0.5" : row === rows - 1 ? "0.0" : "   ";
    let line = `<span class="axis">${label}│</span>`;
    for (let col = 0; col < cols; col += 1) {
      const char = cells[row][col];
      const kind = kinds[row][col];
      line += kind ? `<span class="${kind}">${char}</span>` : char;
    }
    lines.push(line);
  }

  target.innerHTML = lines.join("\n");
}

/* ── Theme ────────────────────────────────────────────────────── */

const themeButton = document.querySelector("[data-theme-toggle]");
const themeLabel = document.querySelector("[data-theme-label]");

function applyTheme(theme) {
  root.dataset.theme = theme;
  const dark = theme === "carbon";
  if (themeButton) {
    themeButton.setAttribute("aria-pressed", String(!dark));
    themeButton.setAttribute("aria-label", dark ? "Switch to Bone mode" : "Switch to Carbon mode");
  }
  if (themeLabel) themeLabel.textContent = dark ? "Bone mode" : "Carbon mode";
  const labMode = document.querySelector("[data-lab-preview-mode]");
  if (labMode) labMode.textContent = `THEME / ${dark ? "CARBON" : "BONE"}`;
  paintSwatches();
  try {
    localStorage.setItem("ares-theme", theme);
  } catch {
    /* Private mode: keep the in-page state. */
  }
}

if (themeButton) {
  themeButton.addEventListener("click", () => {
    applyTheme(root.dataset.theme === "carbon" ? "bone" : "carbon");
  });
}

try {
  const savedTheme = localStorage.getItem("ares-theme");
  if (savedTheme === "bone" || savedTheme === "carbon") applyTheme(savedTheme);
} catch {
  /* Ignore unavailable storage. */
}

/* ── Signal ──────────────────────────────────────────────────── */

const signalOptions = document.querySelectorAll("[data-signal-option]");
const signalReadout = document.querySelector("[data-plot-signal]");
const signalHex = {
  vermilion: { carbon: "#ff5a36", bone: "#b92a0b" },
  cobalt: { carbon: "#6b8aff", bone: "#2044c2" },
  acid: { carbon: "#cdf25a", bone: "#4a6500" },
  marigold: { carbon: "#ffb72b", bone: "#845000" },
  moss: { carbon: "#79cc91", bone: "#196a37" },
  rose: { carbon: "#ff7590", bone: "#ae1a43" },
  ice: { carbon: "#72d8e8", bone: "#006775" },
  clay: { carbon: "#f0966b", bone: "#8e3b16" },
};

function paintSwatches() {
  const mode = root.dataset.theme === "bone" ? "bone" : "carbon";
  signalOptions.forEach((button) => {
    const hex = signalHex[button.dataset.signalOption]?.[mode];
    if (hex) button.style.setProperty("--swatch", hex);
  });
}

function applySignal(signal) {
  root.dataset.signal = signal;
  signalOptions.forEach((button) => {
    button.setAttribute("aria-pressed", String(button.dataset.signalOption === signal));
  });
  paintSwatches();
  if (signalReadout) signalReadout.textContent = signal.toUpperCase();
  try {
    localStorage.setItem("ares-signal", signal);
  } catch {
    /* Ignore unavailable storage. */
  }
}

signalOptions.forEach((button) => {
  button.addEventListener("click", () => applySignal(button.dataset.signalOption));
});

try {
  const savedSignal = localStorage.getItem("ares-signal");
  if (savedSignal && document.querySelector(`[data-signal-option="${savedSignal}"]`)) {
    applySignal(savedSignal);
  }
} catch {
  /* Ignore unavailable storage. */
}

/* ── Copy ────────────────────────────────────────────────────── */

const copyButton = document.querySelector("[data-copy]");
const copyLabel = document.querySelector("[data-copy-label]");
const copyStatus = document.querySelector("[data-copy-status]");
let copyTimer;

if (copyButton) {
  copyButton.addEventListener("click", async () => {
    const value = copyButton.dataset.copy;
    let ok = false;
    try {
      await navigator.clipboard.writeText(value);
      ok = true;
    } catch {
      const input = document.createElement("textarea");
      input.value = value;
      input.setAttribute("readonly", "");
      input.style.position = "fixed";
      input.style.opacity = "0";
      document.body.append(input);
      input.select();
      ok = document.execCommand("copy");
      input.remove();
    }

    if (copyLabel) copyLabel.textContent = ok ? "COPIED" : "SELECT";
    if (copyStatus) copyStatus.textContent = ok ? "Install command copied." : "Copy unavailable; select the command manually.";
    window.clearTimeout(copyTimer);
    copyTimer = window.setTimeout(() => {
      if (copyLabel) copyLabel.textContent = "COPY";
    }, 1600);
  });
}

function pipelinePlate() {
  const target = document.querySelector("[data-pipeline]");
  if (!target) return;
  const steps = ["BRIEF", "DIRECTION", "TOKENS", "BUILD", "CHECK"];
  const stack = window.matchMedia("(max-width: 720px)").matches;
  const hot = (char) => `<span class="hot">${char}</span>`;

  if (stack) {
    // Vertical instrument: one step per row, the checkpoint last.
    const rows = steps.map((step, i) => {
      const isLast = i === steps.length - 1;
      return `${isLast ? "◆" : "│"} ${String(i + 1).padStart(2, "0")} ${step.padEnd(10)}${isLast ? "" : "  │"}`;
    });
    target.innerHTML = rows.map((row) => row.replace(/◆/g, hot("◆"))).join("\n");
    return;
  }

  // Horizontal: pure ASCII so every glyph shares one advance.
  const sequence = steps.map((step, i) => `[${String(i + 1).padStart(2, "0")} ${step}]`).join(">");
  const start = 4;
  const width = sequence.length + 8;
  const checkStart = sequence.lastIndexOf("[05 CHECK]");
  const checkCol = start + checkStart + "[05 CHECK]".length - 1;
  const rows = 5;
  const grid = Array.from({ length: rows }, () => Array(width).fill(" "));

  for (let col = 0; col < width; col += 1) {
    grid[0][col] = col === 0 ? "+" : col === width - 1 ? "+" : "-";
    grid[rows - 1][col] = col === 0 ? "+" : col === width - 1 ? "+" : "-";
  }
  for (let r = 1; r < rows - 1; r += 1) {
    grid[r][0] = "|";
    grid[r][width - 1] = "|";
  }
  [...sequence].forEach((char, offset) => {
    grid[2][start + offset] = char;
  });
  grid[1][checkCol] = "|";
  grid[3][checkCol] = "◆";

  target.innerHTML = grid
    .map((line) =>
      line
        .map((char, col) => (col === checkCol && "◆".includes(char) ? hot(char) : char))
        .join(""),
    )
    .join("\n");
}

paintSwatches();
pipelinePlate();
function updatePlotReadout() {
  const plotX = document.querySelector("[data-plot-x]");
  const plotY = document.querySelector("[data-plot-y]");
  if (plotX) plotX.textContent = String(plotPeak);
  if (plotY) plotY.textContent = valueAt(plotPeak).toFixed(2);
  const cells = document.querySelector("[data-plot-cells]");
  if (cells) cells.textContent = `${plotCols} × 26 CELLS`;
  const summary = document.querySelector("[data-plot-summary]");
  if (summary) summary.textContent = `An ASCII plot of a synthetic signal. The peak is at index ${plotPeak}, value ${valueAt(plotPeak).toFixed(2)}. This graphic is decorative; the same information is repeated in the readout below.`;
}

plotterField();
updatePlotReadout();

if ("ResizeObserver" in window) {
  let lastCols = plotCols;
  new ResizeObserver(() => {
    const next = columnCount();
    if (next === lastCols) return;
    lastCols = next;
    plotterField();
    updatePlotReadout();
  }).observe(document.querySelector(".plotter-stage"));
}

/* ── Recipe Lab ───────────────────────────────────────────────── */

const lab = document.querySelector("[data-lab]");
if (lab) {
  const preview = lab.querySelector("[data-lab-preview]");
  const state = { expression: "editorial", signal: "vermilion", density: 5, plotter: 4 };
  const titles = {
    editorial: ["Design that <em>commits.</em>", "Structure, one signal colour, and a plotter graphic that measures something real."],
    instrument: ["Ground station <em>health</em>", "The answer first, then the evidence. Totals reconcile after filtering."],
    poster: ["Night <em>shift</em>", "One statement. One field. One night."],
    index: ["Selected <em>work</em>", "Six projects, ordered by year. Every mark maps to a record."],
  };

  function labValueAt(x) {
    const detail = 0.12 + state.plotter * 0.035;
    return (
      0.48 +
      0.2 * Math.sin(x / 6.2) +
      detail * Math.sin((x + 2) / 2.4) +
      detail * 0.6 * Math.cos(x / 9.3)
    );
  }

  function drawLabPlot() {
    const target = lab.querySelector("[data-lab-ascii]");
    if (!target) return;
    const cols = 34;
    const rows = Math.max(2, Math.min(6, Math.round(state.density / 2) + 1));
    const values = Array.from({ length: cols }, (_, i) => Math.max(0.03, Math.min(0.97, labValueAt(i))));
    const yOf = (v) => Math.round((1 - v) * (rows - 1));
    const grid = Array.from({ length: rows }, () => Array(cols).fill(" "));
    const kinds = Array.from({ length: rows }, () => Array(cols).fill(""));

    let prev = yOf(values[0]);
    grid[prev][0] = "├";
    kinds[prev][0] = "trace";
    for (let col = 1; col < cols; col += 1) {
      const y = yOf(values[col]);
      if (y === prev) grid[y][col] = "─";
      else {
        grid[y][col] = y > prev ? "╲" : "╱";
        for (let row = Math.min(y, prev) + 1; row < Math.max(y, prev); row += 1) {
          grid[row][col] = "│";
          kinds[row][col] = "trace";
        }
      }
      kinds[y][col] = "trace";
      prev = y;
    }

    const peakIndex = values.indexOf(Math.max(...values));
    grid[yOf(values[peakIndex])][peakIndex] = "◆";
    kinds[yOf(values[peakIndex])][peakIndex] = "hot";

    const lines = grid.map((row, index) => {
      const label = index === 0 ? "1.0" : index === rows - 1 ? "0.0" : "   ";
      return `${label}┤${row.map((char, col) => (kinds[index][col] ? `<span class="${kinds[index][col]}">${char}</span>` : char)).join("")}`;
    });

    target.innerHTML = lines.join("\n");
    lab.querySelector("[data-lab-x]").textContent = String(peakIndex);
    lab.querySelector("[data-lab-y]").textContent = values[peakIndex].toFixed(2);
  }

  function renderLab() {
    preview.dataset.expression = state.expression;
    preview.dataset.density = state.density <= 3 ? "sparse" : state.density >= 7 ? "dense" : "standard";
    preview.dataset.plotter = String(state.plotter);
    preview.dataset.signal = state.signal;

    const [title, lede] = titles[state.expression];
    lab.querySelector("[data-lab-preview-title]").innerHTML = title;
    lab.querySelector("[data-lab-preview-lede]").textContent = lede;
    lab.querySelector("[data-lab-preview-label]").textContent = state.expression.toUpperCase();
    lab.querySelector("[data-lab-preview-signal]").textContent = state.signal.toUpperCase();
    lab.querySelector("[data-lab-preview-no]").textContent = String(4 + state.plotter).padStart(3, "0");
    lab.querySelector("[data-lab-density-value]").textContent = state.density;
    lab.querySelector("[data-lab-density]").style.setProperty("--value", state.density);
    lab.querySelector("[data-lab-plotter-value]").textContent = state.plotter;
    lab.querySelector("[data-lab-plotter]").style.setProperty("--value", state.plotter);
    lab.querySelector("[data-lab-card]").textContent =
      `EXPRESSION  ${state.expression[0].toUpperCase() + state.expression.slice(1)}\nSIGNAL      ${state.signal[0].toUpperCase() + state.signal.slice(1)}\nDENSITY     ${state.density} / 10\nPLOTTER     ${state.plotter} / 10\nMOTION      mechanical`;

    drawLabPlot();

    const url = new URL(location.href);
    url.searchParams.set("expr", state.expression);
    url.searchParams.set("signal", state.signal);
    url.searchParams.set("density", state.density);
    url.searchParams.set("plotter", state.plotter);
    history.replaceState(null, "", url);
  }

  lab.querySelectorAll("[data-lab-expression]").forEach((button) => {
    button.addEventListener("click", () => {
      state.expression = button.dataset.labExpression;
      lab.querySelectorAll("[data-lab-expression]").forEach((other) => other.setAttribute("aria-pressed", String(other === button)));
      renderLab();
    });
  });

  lab.querySelectorAll("[data-lab-signal]").forEach((button) => {
    button.addEventListener("click", () => {
      state.signal = button.dataset.labSignal;
      lab.querySelectorAll("[data-lab-signal]").forEach((other) => other.setAttribute("aria-pressed", String(other === button)));
      renderLab();
    });
  });

  lab.querySelector("[data-lab-density]").addEventListener("input", (event) => {
    state.density = Number(event.target.value);
    renderLab();
  });
  lab.querySelector("[data-lab-plotter]").addEventListener("input", (event) => {
    state.plotter = Number(event.target.value);
    renderLab();
  });

  const params = new URLSearchParams(location.search);
  const expressions = Object.keys(titles);
  const signals = Object.keys(signalHex);
  const clamp = (value, min, max) => {
    const number = Number(value);
    if (!Number.isFinite(number)) return min;
    return Math.max(min, Math.min(max, Math.round(number)));
  };
  if (expressions.includes(params.get("expr"))) state.expression = params.get("expr");
  if (signals.includes(params.get("signal"))) state.signal = params.get("signal");
  if (params.has("density")) state.density = clamp(params.get("density"), 1, 10);
  if (params.has("plotter")) state.plotter = clamp(params.get("plotter"), 0, 10);
  lab.querySelector("[data-lab-density]").value = state.density;
  lab.querySelector("[data-lab-plotter]").value = state.plotter;
  lab.querySelectorAll("[data-lab-expression]").forEach((button) => button.setAttribute("aria-pressed", String(button.dataset.labExpression === state.expression)));
  lab.querySelectorAll("[data-lab-signal]").forEach((button) => button.setAttribute("aria-pressed", String(button.dataset.labSignal === state.signal)));

  renderLab();
}
