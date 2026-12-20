/* Night Shift: generate a character-drawn amplitude field from six room levels. */

const rooms = [
  { name: "INTAKE", level: 0.32, peak: 0.58 },
  { name: "CORRIDOR", level: 0.18, peak: 0.34 },
  { name: "BOILER", level: 0.66, peak: 0.92 },
  { name: "STAIRS", level: 0.24, peak: 0.41 },
  { name: "ARCHIVE", level: 0.47, peak: 0.71 },
  { name: "ROOF", level: 0.12, peak: 0.26 },
];

const ramp = " ·░▒▓█";
const cols = 96;

function levelAt(row, x) {
  const room = rooms[row];
  const wave = Math.sin(x / 7 + row * 1.3) * 0.16 + Math.sin(x / 2.7 + row) * 0.07;
  return Math.max(0.04, Math.min(0.98, room.level + wave));
}

function draw() {
  const target = document.querySelector("[data-wave]");
  if (!target) return;
  const lines = rooms.map((room, row) => {
    const chars = Array.from({ length: cols }, (_, x) => {
      const value = levelAt(row, x);
      const index = Math.min(ramp.length - 1, Math.floor(value * ramp.length));
      const char = ramp[index];
      return value > 0.66 ? `<span class="hot">${char}</span>` : value < 0.2 ? `<span class="dim">${char}</span>` : char;
    });
    return `${String(row + 1).padStart(2, "0")} ${chars.join("")}`;
  });
  target.innerHTML = lines.join("\n");

  const boiler = rooms[2];
  const level = document.querySelector("[data-level]");
  const peak = document.querySelector("[data-peak]");
  if (level) level.textContent = `${(20 * Math.log10(boiler.level)).toFixed(1).replace("-", "\u2212")} dB`;
  if (peak) peak.textContent = `${(20 * Math.log10(boiler.peak)).toFixed(1).replace("-", "\u2212")} dB`;
}

draw();
