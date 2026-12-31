const NIGHT = {
  wall: "#1f2d33",
  wallShade: "#1a262b",
  skirting: "#141d21",
  floor: "#3a2a22",
  floorLine: "#30221b",
  sky: "#0f1b33",
  skyLow: "#1b2c4d",
  cloud: "#4a5a75",
};

const DAY = {
  wall: "#3f5c63",
  wallShade: "#385359",
  skirting: "#2a3f44",
  floor: "#6b4c38",
  floorLine: "#5b3f2e",
  sky: "#7cc4f0",
  skyLow: "#a9dbf5",
  cloud: "#f4f8fb",
};

const GREY_SKY = {
  day: { sky: "#93a5b1", skyLow: "#aebcc5", cloud: "#d5dde2" },
  night: { sky: "#1a222d", skyLow: "#242e3b", cloud: "#46525f" },
};

const OPEN_SKY = new Set(["clear", "partly"]);

export function paletteFor({ kind, isDay }) {
  const base = isDay ? DAY : NIGHT;

  if (OPEN_SKY.has(kind)) {
    return base;
  }

  return { ...base, ...GREY_SKY[isDay ? "day" : "night"] };
}
