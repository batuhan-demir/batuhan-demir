import { escapeXml, MONO, rect, sprite } from "./svg.js";

const BOARD_Y = 168;
const HEIGHTS = [84, 72, 92, 80, 76];
const CACTUS = ["..g..", "g.g..", "g.g.g", "ggg.g", "..ggg", "..g..", "ppppp", ".ppp.", ".ppp."];

function book({ title, color, ink }, x, height) {
  const y = BOARD_Y - height;
  const middle = y + height / 2;

  return `${rect(x, y, 20, height, color)}${rect(x, y + 4, 20, 2, ink, 'opacity=".35"')}${rect(
    x,
    BOARD_Y - 6,
    20,
    2,
    ink,
    'opacity=".35"',
  )}<text transform="translate(${x + 14} ${middle}) rotate(-90)" text-anchor="middle" font-family="${MONO}" font-size="11" font-weight="700" fill="${ink}">${escapeXml(title)}</text>`;
}

export function shelfView(books) {
  return [
    books.map((item, i) => book(item, 724 + i * 20, HEIGHTS[i % HEIGHTS.length])).join(""),
    sprite(CACTUS, { g: "#5b9e5a", p: "#c9704a" }, 828, 132),
    rect(716, BOARD_Y, 140, 8, "#a8744a"),
    rect(716, BOARD_Y + 8, 140, 4, "#7d5434"),
  ].join("");
}
