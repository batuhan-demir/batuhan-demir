import assert from "node:assert/strict";
import { test } from "node:test";

import { config } from "../src/config.js";
import { parsePullRequests } from "../src/services/pull-requests.js";
import { weatherKind } from "../src/services/weather.js";
import { renderRoom } from "../src/view/room.js";

const pullRequests = { total: 2, items: [1, 2].map((number) => ({ repo: "vuejs/core", number })) };

function render(overrides = {}) {
  return renderRoom({
    pullRequests,
    weather: { kind: "clear", temperature: 7, isDay: true },
    city: "Isparta",
    books: config.books,
    signText: config.signText,
    ...overrides,
  });
}

test("maps WMO codes to window scenes", () => {
  const cases = { 0: "clear", 2: "partly", 3: "cloudy", 45: "fog", 61: "rain", 81: "rain", 75: "snow", 86: "snow" };

  for (const [code, kind] of Object.entries(cases)) {
    assert.equal(weatherKind(Number(code)), kind);
  }

  assert.equal(weatherKind(95), "storm");
});

test("sorts pull requests by merge date, newest first", () => {
  const item = (number, merged_at) => ({
    number,
    repository_url: "https://api.github.com/repos/vuejs/core",
    pull_request: { merged_at },
  });
  const { items } = parsePullRequests({
    total_count: 2,
    items: [item(1, "2026-12-01T00:00:00Z"), item(2, "2026-12-30T00:00:00Z")],
  });

  assert.deepEqual(
    items.map((pr) => pr.number),
    [2, 1],
  );
  assert.equal(items[0].repo, "vuejs/core");
});

test("renders every weather scene without broken values", () => {
  for (const kind of ["clear", "partly", "cloudy", "fog", "rain", "snow", "storm"]) {
    for (const isDay of [true, false]) {
      assert.doesNotMatch(render({ weather: { kind, temperature: -3, isDay } }), /undefined|NaN|null/);
    }
  }
});

test("hides the temperature when the weather is unavailable", () => {
  assert.doesNotMatch(render({ weather: { kind: "clear", temperature: null, isDay: false } }), /°C|null/);
});

test("escapes repository names", () => {
  const svg = render({ pullRequests: { total: 1, items: [{ repo: "a/<b>&", number: 1 }] } });

  assert.match(svg, /a\/&lt;b&gt;&amp;/);
});
