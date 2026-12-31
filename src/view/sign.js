import { rect, sprite } from "./svg.js";

const GLYPHS = {
  A: [".xxx.", "x...x", "x...x", "xxxxx", "x...x", "x...x", "x...x"],
  B: ["xxxx.", "x...x", "x...x", "xxxx.", "x...x", "x...x", "xxxx."],
  H: ["x...x", "x...x", "x...x", "xxxxx", "x...x", "x...x", "x...x"],
  N: ["x...x", "xx..x", "x.x.x", "x.x.x", "x..xx", "x...x", "x...x"],
  T: ["xxxxx", "..x..", "..x..", "..x..", "..x..", "..x..", "..x.."],
  U: ["x...x", "x...x", "x...x", "x...x", "x...x", "x...x", ".xxx."],
};

const SIZE = 3;

export function signView(text, centerX) {
  const width = (text.length * 6 - 1) * SIZE;
  const left = centerX - Math.round(width / 2);
  const letters = [...text].map((char, i) => sprite(GLYPHS[char], { x: "#3a2a22" }, left + i * 6 * SIZE, 30, SIZE));

  return rect(left - 12, 20, width + 24, 41, "#efe3c8") + letters.join("");
}
