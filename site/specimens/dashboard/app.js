/* Meridian Ground Control
 * All telemetry is deterministic sample data. Totals are derived from the
 * same filtered rows the table shows, so the summary always reconciles.
 */

const root = document.documentElement;

const stations = [
  { id: "ARC-01", name: "Tromsø", region: "Arctic", margin: 14.2, elevation: 38, loss: 0.02, bitrate: 1.24, pass: "04:12" },
  { id: "ATL-04", name: "Azores", region: "Atlantic", margin: 11.8, elevation: 26, loss: 0.08, bitrate: 0.96, pass: "04:08" },
  { id: "PAC-02", name: "Kourou", region: "Pacific", margin: 8.6, elevation: 14, loss: 0.31, bitrate: 0.61, pass: "03:55" },
  { id: "SOU-07", name: "Punta Arenas", region: "Southern", margin: 12.4, elevation: 31, loss: 0.04, bitrate: 1.02, pass: "04:01" },
];

const events = [
  { time: "04:26", title: "PAC-02 margin below threshold", meta: "8.6 dB / limit 10.0 dB · Kourou", state: "open" },
  { time: "04:18", title: "Handover complete", meta: "ARC-01 → ATL-04 · 00:42 window", state: "resolved" },
  { time: "04:07", title: "Rain fade compensation active", meta: "PAC-02 · +1.4 dB uplink", state: "open" },
  { time: "03:52", title: "Clock resynchronised", meta: "SOU-07 · drift 2.1 ms", state: "resolved" },
  { time: "03:41", title: "Scheduled maintenance closed", meta: "ATL-04 · antenna servo", state: "resolved" },
];

const state = { range: "6h", region: "all", search: "", selected: "ARC-01", chartStation: "ARC-01", sort: { key: "margin", direction: "desc" } };

const $ = (selector) => document.querySelector(selector);
const $$ = (selector) => [...document.querySelectorAll(selector)];

function seeded(seed) {
  let value = seed % 2147483647;
  if (value <= 0) value += 2147483646;
  return () => {
    value = (value * 16807) % 2147483647;
    return (value - 1) / 2147483646;
  };
}

function hash(text) {
  let h = 2166136261;
  for (const char of text) h = Math.imul(h ^ char.charCodeAt(0), 16777619);
  return Math.abs(h);
}

const rangeSamples = { "1h": 12, "6h": 72, "24h": 288 };
const rangeLabel = { "1h": "1-hour window", "6h": "6-hour window", "24h": "24-hour window" };

function seriesFor(station, range) {
  const count = rangeSamples[range];
  const random = seeded(hash(station.id + range) + 7);
  const base = station.margin;
  return Array.from({ length: count }, (_, i) => {
    const wave = Math.sin(i / 8) * 1.2 + Math.sin(i / 2.6) * 0.45;
    const drift = (i / count - 0.5) * 0.9;
    const noise = (random() - 0.5) * 1.3;
    return Math.max(4, Math.min(18, base + wave + drift + noise));
  });
}

function timeLabel(index, count, range) {
  const span = range === "1h" ? 60 : range === "6h" ? 360 : 1440;
  const minutesBack = Math.round((1 - index / (count - 1)) * span);
  const now = new Date(Date.UTC(2026, 11, 20, 4, 30));
  const date = new Date(now.getTime() - minutesBack * 60000);
  return `${String(date.getUTCHours()).padStart(2, "0")}:${String(date.getUTCMinutes()).padStart(2, "0")}`;
}

const filtered = () =>
  stations
    .filter((station) => {
      const regionMatch = state.region === "all" || station.region === state.region;
      const query = state.search.trim().toLowerCase();
      const searchMatch = !query || station.name.toLowerCase().includes(query) || station.id.toLowerCase().includes(query);
      return regionMatch && searchMatch;
    })
    .sort((a, b) => {
      const { key, direction } = state.sort;
      const result = typeof a[key] === "string" ? a[key].localeCompare(b[key]) : a[key] - b[key];
      return direction === "asc" ? result : -result;
    });

function selectedStation() {
  return stations.find((station) => station.id === state.selected) ?? filtered()[0] ?? stations[0];
}

function chartStation() {
  return stations.find((station) => station.id === state.chartStation) ?? filtered()[0] ?? selectedStation();
}

function announce(message) {
  const status = $("[data-status]");
  if (status) status.textContent = message;
}

function renderSummary() {
  const rows = filtered();
  const loss = rows.length ? rows.reduce((sum, row) => sum + row.loss, 0) / rows.length : 0;
  const bitrate = rows.reduce((sum, row) => sum + row.bitrate, 0);
  const margins = rows.map((row) => row.margin).sort((a, b) => a - b);
  const median = margins.length
    ? margins.length % 2
      ? margins[Math.floor(margins.length / 2)]
      : (margins[margins.length / 2 - 1] + margins[margins.length / 2]) / 2
    : 0;
  const healthy = rows.filter((row) => row.margin >= 10).length;
  const open = events.filter((event) => event.state === "open").length;

  $("[data-metric-margin]").textContent = rows.length ? median.toFixed(1) : "NO DATA";
  $("[data-metric-stations]").innerHTML = `${healthy}<small>/${rows.length}</small>`;
  $("[data-metric-loss]").innerHTML = `${loss.toFixed(2)}<small>%</small>`;
  $("[data-metric-bitrate]").innerHTML = `${bitrate.toFixed(2)}<small>Mbps</small>`;
  $("[data-metric-events]").textContent = String(open).padStart(2, "0");
  $("[data-region-label]").textContent = state.region === "all" ? "ALL REGIONS" : state.region.toUpperCase();

  const below = rows.filter((row) => row.margin < 10).length;
  const fleet = $("[data-fleet-status]");
  fleet.dataset.state = rows.length === 0 ? "empty" : below ? "warning" : "nominal";
  fleet.innerHTML = `<i aria-hidden="true"></i> ${rows.length === 0 ? "NO DATA" : below ? `${below} DEGRADED` : "NOMINAL"}`;

  const delta = $("[data-metric-delta]");
  if (rows.length === 0) {
    delta.dataset.direction = "down";
    delta.textContent = "no stations match";
  } else {
    const diff = median - 11.6;
    delta.dataset.direction = diff < 0 ? "down" : "up";
    delta.textContent = `${diff >= 0 ? "+" : ""}${diff.toFixed(1)} vs prior window`;
  }
}

function renderTable() {
  const rows = filtered();
  const body = $("[data-station-rows]");
  const empty = $("[data-station-empty]");
  body.innerHTML = rows
    .map((station) => {
      const stationState = station.margin < 10 ? "warning" : "nominal";
      const word = stationState === "warning" ? "degraded" : "nominal";
      return `<tr data-station="${station.id}"${station.id === state.selected ? ' class="is-selected"' : ""}>
        <td><button class="row-select" type="button" data-select="${station.id}" aria-pressed="${station.id === state.selected}">${station.name}</button><span class="station-id">${station.id}</span><span class="station-extra">${station.elevation}° · ${station.loss.toFixed(2)}% · ${station.bitrate.toFixed(2)} Mbps</span></td>
        <td>${station.region}</td>
        <td class="num">${station.margin.toFixed(1)} dB</td>
        <td class="num">${station.elevation}°</td>
        <td class="num">${station.loss.toFixed(2)}%</td>
        <td class="num">${station.bitrate.toFixed(2)} Mbps</td>
        <td><span class="station-state" data-state="${stationState}"><i aria-hidden="true"></i>${word}</span></td>
      </tr>`;
    })
    .join("");
  empty.hidden = rows.length > 0;
  $("[data-station-count]").textContent = rows.length;
  body.querySelectorAll("[data-select]").forEach((button) => {
    button.addEventListener("click", () => {
      state.selected = button.dataset.select;
      state.chartStation = button.dataset.select;
      // Keep chart and budget on one station so the page never contradicts itself.
      renderAll();
      document.querySelector(`[data-select="${state.selected}"]`)?.focus();
      announce(`${stations.find((s) => s.id === state.selected).name} selected.`);
    });
  });
}

function renderChart() {
  const station = chartStation();
  const noMatch = filtered().length === 0;
  if (noMatch) {
    $("[data-chart-station]").textContent = "no match";
    $("[data-chart-id]").textContent = "—";
    $("[data-chart-count]").textContent = "0 SAMPLES";
    $("[data-chart-extent]").textContent = "PEAK — / MIN — dB";
    $("[data-chart-table]").innerHTML = "";
    $("[data-readout-time]").textContent = "--:--";
    $("[data-readout-value]").textContent = "no data";
    const emptyChart = $("[data-chart]");
    const title = emptyChart.querySelector("#chart-svg-title");
    const desc = emptyChart.querySelector("#chart-svg-desc");
    if (title) title.textContent = "No matching station";
    if (desc) desc.textContent = "No stations match the current filters. Clear a filter to show data.";
    emptyChart.querySelectorAll(".series-line, .series-dot, .event-line, .event-mark, .event-label, .threshold-line").forEach((node) => node.setAttribute("visibility", "hidden"));
    return;
  }
  const values = seriesFor(station, state.range);
  const svg = $("[data-chart]");
  const width = 840;
  const height = 292;
  const pad = { top: 18, right: 18, bottom: 26, left: 42 };
  const min = 6;
  const max = 18;
  const innerW = width - pad.left - pad.right;
  const innerH = height - pad.top - pad.bottom;
  const x = (i) => pad.left + (i / (values.length - 1)) * innerW;
  const y = (value) => pad.top + (1 - (value - min) / (max - min)) * innerH;

  const grid = [6, 9, 12, 15, 18]
    .map((value) => `<line class="grid-line" x1="${pad.left}" x2="${width - pad.right}" y1="${y(value)}" y2="${y(value)}"/><text x="${pad.left - 8}" y="${y(value) + 3}" text-anchor="end">${value.toFixed(0)}</text>`)
    .join("");

  const points = values.map((value, i) => `${x(i).toFixed(1)},${y(value).toFixed(1)}`).join(" ");
  const narrow = window.matchMedia("(max-width: 760px)").matches;
  const tickPositions = narrow ? [0, 0.5, 1] : [0, 0.25, 0.5, 0.75, 1];
  const ticks = tickPositions
    .map((at) => {
      const index = Math.round(at * (values.length - 1));
      return `<text x="${x(index)}" y="${height - 6}" text-anchor="${at === 0 ? "start" : at === 1 ? "end" : "middle"}">${timeLabel(index, values.length, state.range)}</text>`;
    })
    .join("");

  const threshold = y(10);
  const event = `<line class="event-line" x1="${x(Math.round(values.length * 0.72))}" x2="${x(Math.round(values.length * 0.72))}" y1="${pad.top}" y2="${height - pad.bottom}"/><circle class="event-mark" cx="${x(Math.round(values.length * 0.72))}" cy="${pad.top + 4}" r="2.5"/>${narrow ? "" : `<text class="event-label" x="${x(Math.round(values.length * 0.72)) + 6}" y="${pad.top + 7}">RAIN FADE</text>`}`;

  const title = svg.querySelector("#chart-svg-title") ?? document.createElementNS("http://www.w3.org/2000/svg", "title");
  title.id = "chart-svg-title";
  title.textContent = `Link margin for ${station.name}`;
  const desc = svg.querySelector("#chart-svg-desc") ?? document.createElementNS("http://www.w3.org/2000/svg", "desc");
  desc.id = "chart-svg-desc";
  desc.textContent = `A line plot of link margin in decibels for ${station.name}. Use the arrow keys to inspect samples. The full data is in the adjacent data table.`;

  const drawing = document.createElementNS("http://www.w3.org/2000/svg", "g");
  drawing.innerHTML = `
    <g>${grid}</g>
    <line class="axis-line" x1="${pad.left}" x2="${width - pad.right}" y1="${height - pad.bottom}" y2="${height - pad.bottom}"/>
    <line class="axis-line" x1="${pad.left}" y1="${pad.top}" x2="${pad.left}" y2="${height - pad.bottom}"/>
    <line class="threshold-line" x1="${pad.left}" x2="${width - pad.right}" y1="${threshold}" y2="${threshold}"/>
    ${event}
    <polyline class="series-line" points="${points}"/>
    <circle class="series-dot" cx="${x(values.length - 1)}" cy="${y(values[values.length - 1])}" r="3"/>
    <line class="crosshair" x1="0" x2="0" y1="${pad.top}" y2="${height - pad.bottom}"/>
    <circle class="crosshair-dot" cx="0" cy="0" r="3"/>
    <g>${ticks}</g>`;
  svg.replaceChildren(title, desc, drawing);

  $("[data-chart-station]").textContent = station.name;
  $("[data-chart-id]").textContent = station.id;
  $("[data-chart-window]").textContent = rangeLabel[state.range];
  $("[data-chart-count]").textContent = `${values.length} SAMPLES`;
  $("[data-chart-extent]").textContent = `PEAK ${Math.max(...values).toFixed(1)} / MIN ${Math.min(...values).toFixed(1)} dB`;

  const table = $("[data-chart-table]");
  table.innerHTML = values
    .map((value, i) => `<tr><td>${timeLabel(i, values.length, state.range)}</td><td>${value.toFixed(2)}</td></tr>`)
    .join("");

  const crosshair = svg.querySelector(".crosshair");
  const dot = svg.querySelector(".crosshair-dot");
  const readoutTime = $("[data-readout-time]");
  const readoutValue = $("[data-readout-value]");

  chartView = { svg, values, x, y, crosshair, dot, readoutTime, readoutValue, pad, width, innerW };

  svg.setAttribute("role", "group");
  svg.setAttribute("tabindex", "0");
  svg.setAttribute("aria-describedby", "chart-keyboard-hint chart-svg-desc");

  const last = values.length - 1;
  showSample(last);
}

let chartView = null;

function showSample(index) {
  if (!chartView) return;
  const { svg, values, x, y, crosshair, dot, readoutTime, readoutValue } = chartView;
  const clamped = Math.max(0, Math.min(values.length - 1, index));
  svg.dataset.index = clamped;
  svg.classList.add("is-scrubbing");
  crosshair.setAttribute("x1", x(clamped));
  crosshair.setAttribute("x2", x(clamped));
  dot.setAttribute("cx", x(clamped));
  dot.setAttribute("cy", y(values[clamped]));
  readoutTime.textContent = timeLabel(clamped, values.length, state.range);
  readoutValue.textContent = `${values[clamped].toFixed(1)} dB`;
  const live = $("[data-chart-live]");
  if (live) live.textContent = `${timeLabel(clamped, values.length, state.range)}, ${values[clamped].toFixed(1)} decibels.`;
}

function bindChartOnce() {
  const svg = $("[data-chart]");
  if (!svg || svg.dataset.bound) return;
  svg.dataset.bound = "true";
  svg.addEventListener("pointermove", (event) => {
    if (!chartView) return;
    const rect = svg.getBoundingClientRect();
    const px = ((event.clientX - rect.left) / rect.width) * chartView.width;
    const index = Math.round(((px - chartView.pad.left) / chartView.innerW) * (chartView.values.length - 1));
    showSample(index);
  });
  svg.addEventListener("pointerleave", () => svg.classList.remove("is-scrubbing"));
  svg.addEventListener("keydown", (event) => {
    if (!["ArrowLeft", "ArrowRight", "Home", "End"].includes(event.key)) return;
    event.preventDefault();
    if (!chartView) return;
    const current = Number(svg.dataset.index ?? chartView.values.length - 1);
    const next = event.key === "Home" ? 0 : event.key === "End" ? chartView.values.length - 1 : current + (event.key === "ArrowRight" ? 1 : -1);
    showSample(next);
  });
}

function renderBudget() {
  if (filtered().length === 0) {
    $("[data-budget-station]").textContent = "no match / clear a filter";
    $("[data-budget-margin]").textContent = "—";
    $("[data-budget-status]").textContent = "NO DATA";
    $("[data-budget-status]").dataset.state = "empty";
    return;
  }
  const station = selectedStation();
  $("[data-budget-station]").textContent = `${station.name} / ${station.id}`;
  $("[data-budget-margin]").textContent = station.margin.toFixed(1);
  $("[data-budget-elevation]").textContent = station.elevation;
  $("[data-budget-bitrate]").textContent = station.bitrate.toFixed(2);
  $("[data-budget-loss]").textContent = station.loss.toFixed(2);
  $("[data-budget-pass]").textContent = `${station.pass} UTC`;
  const status = $("[data-budget-status]");
  const degraded = station.margin < 10;
  status.dataset.state = degraded ? "warning" : "nominal";
  status.textContent = degraded ? "BELOW THRESHOLD" : "NOMINAL";
  const fill = Math.round(Math.min(1, station.margin / 20) * 10);
  $$(".budget-body .meter-track span").forEach((segment, i) => {
    segment.style.setProperty("--on", i < fill ? "1" : "0");
    segment.dataset.state = degraded ? "warning" : "";
  });
}

function renderEvents() {
  $("[data-event-list]").innerHTML = events
    .map((event) => `<li><span class="event-time">${event.time}</span><div><p class="event-title">${event.title}</p><p class="event-meta">${event.meta}</p></div><span class="event-state" data-state="${event.state}">${event.state.toUpperCase()}</span></li>`)
    .join("");
  $("[data-event-count]").textContent = `${String(events.filter((event) => event.state === "open").length).padStart(2, "0")} OPEN`;
}

function renderAll() {
  renderSummary();
  renderTable();
  renderChart();
  renderBudget();
  renderEvents();
}

$$("[data-range]").forEach((button) => {
  button.addEventListener("click", () => {
    state.range = button.dataset.range;
    $$("[data-range]").forEach((other) => other.setAttribute("aria-pressed", String(other === button)));
    renderAll();
    announce(`Window changed to ${state.range}.`);
  });
});

$("#region-filter").addEventListener("change", (event) => {
  state.region = event.target.value;
  const visible = filtered();
  if (visible.length && !visible.some((station) => station.id === state.selected)) {
    state.selected = visible[0].id;
    state.chartStation = visible[0].id;
  } else if (!visible.length) {
    state.selected = null;
    state.chartStation = null;
  }
  renderAll();
  announce(`Region filter: ${state.region}. ${visible.length} stations visible.`);
});

let searchTimer;
$("#station-search").addEventListener("input", (event) => {
  state.search = event.target.value;
  const visible = filtered();
  if (visible.length && !visible.some((station) => station.id === state.selected)) {
    state.selected = visible[0].id;
    state.chartStation = visible[0].id;
  } else if (!visible.length) {
    state.selected = null;
    state.chartStation = null;
  }
  renderTable();
  renderSummary();
  renderChart();
  renderBudget();
  clearTimeout(searchTimer);
  searchTimer = setTimeout(() => {
    const count = filtered().length;
    announce(`${count} ${count === 1 ? "station matches" : "stations match"}.`);
  }, 250);
});

$$("[data-sort]").forEach((button) => {
  button.addEventListener("click", () => {
    const key = button.dataset.sort;
    state.sort = {
      key,
      direction: state.sort.key === key && state.sort.direction === "desc" ? "asc" : "desc",
    };
    $$("[data-sort]").forEach((other) => {
      const th = other.closest("th");
      th.setAttribute(
        "aria-sort",
        other.dataset.sort === key ? (state.sort.direction === "desc" ? "descending" : "ascending") : "none",
      );
    });
    renderTable();
    announce(`Sorted by ${key}, ${state.sort.direction === "desc" ? "descending" : "ascending"}.`);
  });
});

$("[data-reset]").addEventListener("click", () => {
  state.range = "6h";
  state.region = "all";
  state.search = "";
  state.selected = "ARC-01";
  state.chartStation = "ARC-01";
  $("#region-filter").value = "all";
  $("#station-search").value = "";
  $$("[data-range]").forEach((button) => button.setAttribute("aria-pressed", String(button.dataset.range === "6h")));
  state.sort = { key: "margin", direction: "desc" };
  $$("[data-sort]").forEach((button) => {
    button.closest("th").setAttribute("aria-sort", button.dataset.sort === "margin" ? "descending" : "none");
  });
  renderAll();
  announce("Filters reset.");
});

/* Theme */
const themeButton = $("[data-theme-toggle]");
const themeLabel = $("[data-theme-label]");
function setTheme(theme) {
  root.dataset.theme = theme;
  themeButton.setAttribute("aria-pressed", String(theme === "bone"));
  themeLabel.textContent = theme === "carbon" ? "Bone" : "Carbon";
}
themeButton.addEventListener("click", () => setTheme(root.dataset.theme === "carbon" ? "bone" : "carbon"));
try {
  const saved = localStorage.getItem("ares-meridian-theme");
  if (saved === "bone" || saved === "carbon") setTheme(saved);
} catch { /* storage unavailable */ }
themeButton.addEventListener("click", () => {
  try { localStorage.setItem("ares-meridian-theme", root.dataset.theme); } catch { /* ignore */ }
});

/* Clock */
const clock = () => {
  const now = new Date();
  const time = `${String(now.getUTCHours()).padStart(2, "0")}:${String(now.getUTCMinutes()).padStart(2, "0")}:${String(now.getUTCSeconds()).padStart(2, "0")}`;
  $$("[data-clock]").forEach((node) => {
    node.textContent = node.dataset.clock === "short" ? `${time.slice(0, 5)} UTC` : `${time} UTC`;
  });
};
clock();

const railLinks = $$(".rail-nav a");
const railSections = railLinks
  .map((link) => document.querySelector(link.getAttribute("href")))
  .filter(Boolean);

function trackRail() {
  if (!railSections.length) return;
  const line = 96;
  const measured = railSections.map((section) => ({ section, top: section.getBoundingClientRect().top }));
  const above = measured.filter((entry) => entry.top <= line).sort((a, b) => b.top - a.top);
  const active = (above[0] ?? measured.slice().sort((a, b) => a.top - b.top)[0]).section;
  railLinks.forEach((link) => {
    if (link.getAttribute("href") === `#${active.id}`) link.setAttribute("aria-current", "page");
    else link.removeAttribute("aria-current");
  });
}

window.addEventListener("scroll", trackRail, { passive: true });
window.addEventListener("resize", trackRail);
trackRail();

bindChartOnce();
renderAll();
