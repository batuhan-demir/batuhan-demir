import { escapeXml, MONO, rect, sprite } from "./svg.js";

const BOX = { x: 44, y: 44, width: 176, height: 152 };
const FRAME = "#8a5f3f";
const FRAME_DARK = "#6d4930";

const CLOUD = ["...cccc.....", ".cccccccc...", "cccccccccccc"];
const SUN = ["..yyyy..", ".yyyyyy.", "yyyyyyyy", "yyyyyyyy", "yyyyyyyy", "yyyyyyyy", ".yyyyyy.", "..yyyy.."];
const MOON = ["..mmmm.", ".mmm...", "mmm....", "mmm....", "mmm....", ".mmm...", "..mmmm."];

const STARS = [
  [64, 64],
  [100, 88],
  [84, 124],
  [152, 140],
  [196, 116],
  [120, 60],
  [60, 164],
  [184, 168],
];

const CLOUD_COUNT = { clear: 0, partly: 1, cloudy: 3, fog: 1, rain: 3, snow: 2, storm: 3 };
const CLOUD_SPOTS = [
  [60, 72],
  [136, 60],
  [104, 100],
];

function skyBody(isDay) {
  return isDay ? sprite(SUN, { y: "#ffd84d" }, 168, 56) : sprite(MOON, { m: "#f3ecc8" }, 172, 60);
}

function stars() {
  return STARS.map(([x, y], i) =>
    rect(x, y, 4, 4, "#dfe8ff", `class="star" style="animation-delay:-${(i * 0.7).toFixed(1)}s"`),
  ).join("");
}

function clouds(count, color) {
  return CLOUD_SPOTS.slice(0, count)
    .map(([x, y], i) => `<g class="cloud" style="animation-delay:-${i * 7}s">${sprite(CLOUD, { c: color }, x, y)}</g>`)
    .join("");
}

function falling(kind) {
  const isSnow = kind === "snow";
  const drops = Array.from({ length: isSnow ? 18 : 26 }, (_, i) => {
    const x = BOX.x + 8 + ((i * 52) % 160);
    const duration = isSnow ? 5 + (i % 4) : 0.8 + (i % 3) * 0.15;
    const delay = ((i * 0.37) % duration).toFixed(2);

    return rect(
      x,
      BOX.y - 12,
      isSnow ? 4 : 2,
      isSnow ? 4 : 12,
      isSnow ? "#ffffff" : "#8fc1e8",
      `class="fall" style="animation-duration:${duration.toFixed(2)}s;animation-delay:-${delay}s"`,
    );
  });

  return drops.join("");
}

function fog() {
  return [88, 116, 144, 168]
    .map((y, i) => rect(BOX.x - 20, y, BOX.width + 40, 12, "#ffffff", `opacity="${0.18 + i * 0.05}" class="cloud"`))
    .join("");
}

function scene({ kind, isDay }, colors) {
  const parts = [
    rect(BOX.x, BOX.y, BOX.width, BOX.height, colors.sky),
    rect(BOX.x, BOX.y + 96, BOX.width, 56, colors.skyLow),
  ];
  const isOpen = kind === "clear" || kind === "partly";

  if (isOpen && !isDay) {
    parts.push(stars());
  }

  if (isOpen) {
    parts.push(skyBody(isDay));
  }

  if (kind === "storm") {
    parts.push(rect(BOX.x, BOX.y, BOX.width, BOX.height, "#ffffff", 'class="flash"'));
  }

  parts.push(clouds(CLOUD_COUNT[kind], colors.cloud));

  if (kind === "rain" || kind === "storm" || kind === "snow") {
    parts.push(falling(kind));
  }

  if (kind === "fog") {
    parts.push(fog());
  }

  return parts.join("");
}

function frame() {
  const { x, y, width, height } = BOX;

  return [
    rect(x - 8, y - 8, width + 16, 8, FRAME),
    rect(x - 8, y, 8, height, FRAME),
    rect(x + width, y, 8, height, FRAME),
    rect(x + width / 2 - 4, y, 8, height, FRAME),
    rect(x, y + height / 2 - 4, width, 8, FRAME),
    rect(x - 16, y + height, width + 32, 8, FRAME),
    rect(x - 16, y + height + 8, width + 32, 4, FRAME_DARK),
  ].join("");
}

export function windowView(weather, city, colors) {
  const label = escapeXml(weather.temperature === null ? city : `${city} ${weather.temperature}°C`);

  return `<clipPath id="pane"><rect x="${BOX.x}" y="${BOX.y}" width="${BOX.width}" height="${BOX.height}"/></clipPath>
<g clip-path="url(#pane)">${scene(weather, colors)}</g>
${frame()}
<text x="${BOX.x + BOX.width / 2}" y="228" text-anchor="middle" font-family="${MONO}" font-size="14" fill="#e6ddcf">${label}</text>`;
}
