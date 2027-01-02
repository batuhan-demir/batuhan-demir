import { MONO, rect, sprite } from "./svg.js";

const CAT = [
  "..o...o.................",
  "..oo.oo.................",
  "..ooooo....oooooooo.....",
  ".ooooooo.oodoodoodooo...",
  ".okkokkoooodoodoodoooo..",
  ".oowwwoooooooooooooooo..",
  "..owwwooooooooooooooooo.",
  "...ooooooooooooooooooood",
  "..wwwooowwwoooooooooooDd",
  "..dDdDdDdDdDdDdDdDdDdDd.",
];

const PLANT = [
  ".....g......",
  ".g...gg...g.",
  ".gg..gg..gg.",
  "..gg.gg.gg..",
  "...gGggGg...",
  "gg..GggG..gg",
  ".ggg.GG.ggg.",
  "...ggGGgg...",
  ".....GG.....",
  "..pppppppp..",
  "..PPPPPPPP..",
  "...pppppp...",
  "...pppppp...",
  "....pppp....",
];

function plant() {
  return sprite(PLANT, { g: "#5b9e5a", G: "#3f7a45", p: "#c9704a", P: "#a85836" }, 104, 292);
}

function cat() {
  const colors = { o: "#e39a4f", d: "#c47a34", D: "#d98c42", w: "#fbeedb", k: "#5a3515" };
  const letters = [0, 1, 2]
    .map(
      (i) =>
        `<text x="${756 + i * 6}" y="316" class="snore" style="animation-delay:-${i * 1.3}s" font-family="${MONO}" font-size="${12 + i * 2}" font-weight="700" fill="#e6ddcf">z</text>`,
    )
    .join("");

  return `${rect(724, 368, 132, 8, "#8c3f3f")}${rect(716, 372, 148, 8, "#a54d4d")}<g class="breath">${sprite(
    CAT,
    colors,
    740,
    332,
  )}</g>${letters}`;
}

export function floorView() {
  return plant() + cat();
}
