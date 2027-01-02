import { deskView } from "./desk.js";
import { floorView } from "./floor.js";
import { monitorView } from "./monitor.js";
import { paletteFor } from "./palette.js";
import { shelfView } from "./shelf.js";
import { signView } from "./sign.js";
import { rect } from "./svg.js";
import { windowView } from "./window.js";

const WIDTH = 880;
const HEIGHT = 400;

const STYLE = `
.star{animation:blink 4s ease-in-out infinite}
.cloud{animation:drift 24s ease-in-out infinite alternate}
.fall{animation:fall 1s linear infinite}
.flash{opacity:0;animation:flash 7s linear infinite}
.steam{opacity:0;animation:steam 2.4s ease-out infinite}
.bar{transform-box:fill-box;transform-origin:bottom;animation:bar .9s ease-in-out infinite alternate}
.progress{transform-box:fill-box;transform-origin:left;animation:progress 30s linear infinite}
.note{opacity:0;animation:steam 3s ease-out infinite}
.led{animation:blink 1.4s steps(2) infinite}
.breath{transform-box:fill-box;transform-origin:bottom;animation:breath 3.6s ease-in-out infinite}
.snore{opacity:0;animation:snore 4s ease-out infinite}
@keyframes blink{50%{opacity:.25}}
@keyframes drift{from{transform:translateX(-12px)}to{transform:translateX(20px)}}
@keyframes fall{to{transform:translateY(176px)}}
@keyframes flash{0%,91%,94%,100%{opacity:0}92%,95%{opacity:.7}}
@keyframes steam{0%{opacity:0;transform:translateY(6px)}40%{opacity:.6}100%{opacity:0;transform:translateY(-12px)}}
@keyframes bar{from{transform:scaleY(.15)}to{transform:scaleY(1)}}
@keyframes progress{from{transform:scaleX(0)}to{transform:scaleX(1)}}
@keyframes breath{50%{transform:scaleY(1.05)}}
@keyframes snore{0%{opacity:0;transform:translate(0,6px)}30%{opacity:.9}100%{opacity:0;transform:translate(14px,-26px)}}
@media (prefers-reduced-motion:reduce){*{animation:none!important}}
`;

function walls(colors) {
  const stripes = Array.from({ length: 11 }, (_, i) => rect(i * 80 + 40, 0, 40, 300, colors.wallShade)).join("");
  const boards = [332, 356, 380].map((y) => rect(0, y, WIDTH, 4, colors.floorLine)).join("");

  return [
    rect(0, 0, WIDTH, HEIGHT, colors.wall),
    stripes,
    rect(0, 300, WIDTH, 8, colors.skirting),
    rect(0, 308, WIDTH, HEIGHT - 308, colors.floor),
    boards,
  ].join("");
}

/**
 * @param {{
 *   pullRequests: { total: number, items: { repo: string, number: number }[] },
 *   weather: { kind: string, temperature: number | null, isDay: boolean },
 *   city: string,
 *   books: { title: string, color: string, ink: string }[],
 *   signText: string,
 * }} data
 */
export function renderRoom({ pullRequests, weather, city, books, signText }) {
  const colors = paletteFor(weather);

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${WIDTH} ${HEIGHT}" width="${WIDTH}" height="${HEIGHT}" shape-rendering="crispEdges" role="img">
<title>Pixel art room with ${pullRequests.total} merged pull requests on the monitor</title>
<style>${STYLE}</style>
<clipPath id="room"><rect width="${WIDTH}" height="${HEIGHT}" rx="12"/></clipPath>
<g clip-path="url(#room)">
${walls(colors)}
${windowView(weather, city, colors)}
${signView(signText, 456)}
${shelfView(books)}
${deskView()}
${monitorView(pullRequests)}
${floorView()}
</g>
</svg>
`;
}
