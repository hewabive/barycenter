import assert from "node:assert/strict";
import { test } from "node:test";
import { EARTH_SEEN } from "@barycenter/nature";
import {
  DRAWN,
  exposedBy,
  FULL_SHARE,
  gazeOf,
  gazeQuery,
  phaseOf,
  REALISTIC,
  STOPS_MOST,
} from "../src/gaze.ts";

test("an address with no word on the view draws as before", () => {
  assert.deepEqual(gazeOf("?seed=34&scale=real"), DRAWN);
  assert.equal(gazeQuery(DRAWN), "");
});

test("every switch of the view goes to the address and back", () => {
  const switches = ["lens", "fading", "counted", "tracks", "names"] as const;
  for (const preset of [DRAWN, REALISTIC]) {
    assert.deepEqual(gazeOf(`?${gazeQuery(preset)}`), preset);
    for (const name of switches) {
      const gaze = { ...preset, [name]: !preset[name] };
      assert.deepEqual(gazeOf(`?${gazeQuery(gaze)}`), gaze, name);
    }
  }
  const slow = { ...REALISTIC, stops: 2.5, names: true };
  assert.deepEqual(gazeOf(`?${gazeQuery(slow)}`), slow);
  assert.equal(gazeOf("?view=real&stops=400").stops, STOPS_MOST);
  assert.equal(gazeOf("?view=real&stops=wide").stops, 0);
});

test("a white card that faces the lamp of the body in focus reads one", () => {
  for (const lamp of [EARTH_SEEN, 40 * EARTH_SEEN, EARTH_SEEN / 900]) {
    assert.ok(Math.abs((lamp / Math.PI) * exposedBy(lamp, 0) - 1) < 1e-12);
    assert.ok(Math.abs((lamp / Math.PI) * exposedBy(lamp, 3) - 8) < 1e-12);
  }
  assert.equal(exposedBy(0, 0), exposedBy(EARTH_SEEN / 2 ** 10, 0));
  assert.ok(exposedBy(EARTH_SEEN / 2 ** 9, 0) < exposedBy(EARTH_SEEN / 2 ** 10, 0));
});

test("a round body sends all the light a white ball takes in", () => {
  const steps = 2000;
  let sent = 0;
  for (let step = 0; step < steps; step++) {
    const angle = (Math.PI * (step + 0.5)) / steps;
    sent += 2 * FULL_SHARE * phaseOf(angle) * Math.sin(angle) * (Math.PI / steps);
  }
  assert.ok(Math.abs(sent - 1) < 1e-5, String(sent));
});
