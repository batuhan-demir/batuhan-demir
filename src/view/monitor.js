import { escapeXml, MONO, rect } from "./svg.js";

const SCREEN = { x: 304, y: 80, width: 304, height: 152 };
const HEADER = 24;
const LINE = 22;
const MAX_CHARS = 26;

function shorten(repo) {
  return repo.length <= MAX_CHARS - 7 ? repo : (repo.split("/")[1] ?? repo).slice(0, MAX_CHARS - 7);
}

function row({ repo, number }, y) {
  return `<text x="${SCREEN.x + 12}" y="${y}"><tspan fill="#56d364">✓ </tspan><tspan fill="#d7e3ea">${escapeXml(
    shorten(repo),
  )}</tspan><tspan fill="#79c0ff"> #${number}</tspan></text>`;
}

export function monitorView({ total, items }) {
  const viewHeight = SCREEN.height - HEADER;
  const listHeight = Math.max(items.length, 1) * LINE + LINE;
  const copies = Math.ceil(viewHeight / listHeight) + 1;
  const top = SCREEN.y + HEADER;
  const rows = Array.from({ length: copies }, (_, copy) =>
    items.map((item, i) => row(item, top + 17 + copy * listHeight + i * LINE)).join(""),
  ).join("");

  return `${rect(296, 72, 320, 172, "#0c1114")}${rect(296, 240, 320, 4, "#05080a")}
${rect(440, 244, 32, 16, "#46545c")}${rect(408, 260, 96, 8, "#5a6a73")}
${rect(SCREEN.x, SCREEN.y, SCREEN.width, SCREEN.height, "#0d1b1e")}
<clipPath id="list"><rect x="${SCREEN.x}" y="${top}" width="${SCREEN.width}" height="${viewHeight}"/></clipPath>
<style>.list{animation:scroll ${(items.length + 1) * 2}s linear infinite}@keyframes scroll{to{transform:translateY(-${listHeight}px)}}</style>
<g font-family="${MONO}" font-size="14">
<g clip-path="url(#list)"><g class="list">${rows}</g></g>
${rect(SCREEN.x, SCREEN.y, SCREEN.width, HEADER, "#17343a")}
<text x="${SCREEN.x + 12}" y="${SCREEN.y + 17}" fill="#ffffff" font-weight="700">merged pull requests: ${total}</text>
</g>`;
}
