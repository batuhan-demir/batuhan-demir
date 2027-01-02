import { rect, sprite } from "./svg.js";

const WOOD = "#a8744a";
const WOOD_DARK = "#7d5434";

const MUG = ["wwwwww..", "wwwwwwww", "wwwwww.w", "wwwwwwww", "wwwwww.."];
const NOTE = ["..nnn", "..n.n", "..n.n", "nnn.n", "nn.nn"];

function mug() {
  const steam = [0, 1]
    .map((i) => rect(264 + i * 10, 228, 4, 12, "#ffffff", `class="steam" style="animation-delay:-${i * 1.2}s"`))
    .join("");

  return steam + sprite(MUG, { w: "#e2694f" }, 256, 248);
}

function musicScreen() {
  const bars = Array.from({ length: 7 }, (_, i) =>
    rect(642 + i * 6, 228, 4, 20, "#ff8a5c", `class="bar" style="animation-delay:-${((i * 0.31) % 1).toFixed(2)}s"`),
  ).join("");

  return [
    rect(632, 216, 64, 48, "#e9e4da"),
    rect(636, 220, 56, 36, "#101418"),
    bars,
    rect(642, 251, 44, 2, "#3b444c"),
    rect(642, 251, 44, 2, "#ffffff", 'class="progress"'),
    rect(644, 264, 40, 4, "#b9b2a4"),
    `<g class="note">${sprite(NOTE, { n: "#ffb48f" }, 664, 188, 3)}</g>`,
  ].join("");
}

function homeServer() {
  return [
    rect(616, 304, 48, 72, "#151b1f"),
    rect(620, 308, 40, 4, "#2a343a"),
    rect(620, 316, 40, 4, "#2a343a"),
    rect(620, 324, 40, 4, "#2a343a"),
    rect(624, 360, 4, 4, "#56d364", 'class="led"'),
    rect(632, 360, 4, 4, "#ffb347", 'class="led" style="animation-delay:-.6s"'),
  ].join("");
}

export function deskView() {
  return [
    homeServer(),
    rect(252, 280, 12, 96, WOOD_DARK),
    rect(688, 280, 12, 96, WOOD_DARK),
    rect(236, 268, 480, 12, WOOD),
    rect(236, 280, 480, 4, WOOD_DARK),
    mug(),
    musicScreen(),
  ].join("");
}
