/* Plot a numeric series into a monospace character grid.
 * Usage: renderAsciiPlot([0.2, 0.5, 0.86, 0.4], { width: 40, height: 12 })
 * The caller owns accessibility: provide a table or text summary alongside.
 */
export function renderAsciiPlot(values, { width = 40, height = 12 } = {}) {
  if (!values.length) return "";
  const rows = Array.from({ length: height }, () => Array(width).fill(" "));
  const yOf = (v) => Math.round((1 - Math.max(0, Math.min(1, v))) * (height - 1));
  const xOf = (i) => Math.round((i / Math.max(1, values.length - 1)) * (width - 1));

  let prevY = yOf(values[0]);
  rows[prevY][0] = "├";
  values.forEach((value, i) => {
    const x = xOf(i);
    const y = yOf(value);
    if (i > 0) {
      for (let row = Math.min(y, prevY) + 1; row < Math.max(y, prevY); row += 1) {
        rows[row][x] = "│";
      }
      rows[y][x] = y === prevY ? "─" : y > prevY ? "╲" : "╱";
    }
    prevY = y;
  });

  return rows
    .map((row, i) => `${i === 0 ? "1.0" : i === height - 1 ? "0.0" : "   "}│${row.join("")}`)
    .join("\n");
}
