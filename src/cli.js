import { mkdir, writeFile } from "node:fs/promises";
import { dirname } from "node:path";

import { config } from "./config.js";
import { fetchMergedPullRequests } from "./services/pull-requests.js";
import { fetchWeather } from "./services/weather.js";
import { renderRoom } from "./view/room.js";

function weatherFallback(error) {
  console.warn(`weather unavailable: ${error.message}`);
  const hour = (new Date().getUTCHours() + 3) % 24;

  return { kind: "clear", temperature: null, isDay: hour >= 7 && hour < 19 };
}

const [pullRequests, weather] = await Promise.all([
  fetchMergedPullRequests({ user: config.user, limit: config.maxPullRequests, token: config.githubToken }),
  fetchWeather(config.city).catch(weatherFallback),
]);

if (pullRequests.items.length === 0) {
  throw new Error("no merged pull requests returned, keeping the previous image");
}

const svg = renderRoom({
  pullRequests,
  weather,
  city: config.city.name,
  books: config.books,
  signText: config.signText,
});

await mkdir(dirname(config.outputFile), { recursive: true });
await writeFile(config.outputFile, svg);
console.log(`${config.outputFile}: ${pullRequests.total} pull requests, ${weather.kind}, ${svg.length} bytes`);
