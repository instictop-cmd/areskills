/* ARES showcase interactions.
 * No libraries. No continuous animation. State changes are announced inline.
 */

const root = document.documentElement;

/* ── Plotter field ─────────────────────────────────────────────── */

const PLOT_COLS = 52;

function rawValueAt(x) {
  return (
    0.46 +
    0.22 * Math.sin(x / 6.8) +
    0.14 * Math.sin((x + 3) / 3.1) +
    0.08 * Math.cos(x / 11.5)
  );
}

const plotValues = Array.from({ length: PLOT_COLS }, (_, i) => Math.max(0.05, Math.min(0.95, rawValueAt(i))));
const plotPeak = plotValues.indexOf(Math.max(...plotValues));

function valueAt(x) {
  return plotValues[x] ?? 0;
}

function plotterField() {
  const target = document.querySelector("[data-plotter]");
  if (!target) return;

  const cols = PLOT_COLS;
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
  if (themeButton) themeButton.setAttribute("aria-pressed", String(!dark));
  if (themeLabel) themeLabel.textContent = dark ? "Bone mode" : "Carbon mode";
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

paintSwatches();
const peakValue = valueAt(plotPeak);
const plotX = document.querySelector("[data-plot-x]");
const plotY = document.querySelector("[data-plot-y]");
if (plotX) plotX.textContent = String(plotPeak);
if (plotY) plotY.textContent = peakValue.toFixed(2);

plotterField();
