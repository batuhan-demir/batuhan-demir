export const PIXEL = 4;

export const MONO = "ui-monospace, SFMono-Regular, Menlo, Consolas, 'Liberation Mono', monospace";

export function escapeXml(value) {
  return String(value).replace(
    /[&<>"']/g,
    (char) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&apos;" })[char],
  );
}

export function rect(x, y, width, height, fill, extra = "") {
  return `<rect x="${x}" y="${y}" width="${width}" height="${height}" fill="${fill}"${extra ? ` ${extra}` : ""}/>`;
}

/**
 * Yan yana aynı renkli pikseller tek dikdörtgende toplanır.
 * @param {string[]} rows
 * @param {Record<string, string>} colors
 */
export function sprite(rows, colors, x, y, size = PIXEL) {
  const parts = [];

  rows.forEach((row, rowIndex) => {
    for (const run of row.matchAll(/([^.])\1*/g)) {
      parts.push(rect(x + run.index * size, y + rowIndex * size, run[0].length * size, size, colors[run[1]]));
    }
  });

  return parts.join("");
}
