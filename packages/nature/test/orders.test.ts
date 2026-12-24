import assert from "node:assert/strict";
import { test } from "node:test";
import { radiusOf } from "../src/interior.ts";
import { agingOf } from "../src/lots.ts";
import { COOLING_AGE, EARTH_MASS, formedAge, innerHeat, YEAR } from "../src/physics.ts";
import { bornWidth } from "../src/stages.ts";
import { type digestsOf, PLANS } from "./orders.ts";
import { apart } from "./spread.ts";

test("a system is the same whatever was made before it, itself at another age among it", async () => {
  const places = PLANS.map((_, place) => place);
  const orders = places.flatMap((place) => [place, places.length - 1 - place]);
  const task = new URL("./orders.ts", import.meta.url);
  const [fore, back] = await apart<ReturnType<typeof digestsOf>>(task, "digestsOf", orders, 2);
  assert.deepEqual(new Map(back), new Map(fore));
  assert.equal(fore.length, PLANS.length);
});

test("the age a body has formed at rests on what it is made of", () => {
  const whole = 3e6 * YEAR;
  const age = 1e9 * YEAR;
  const shared = { mass: 15 * EARTH_MASS, vigor: 0.3 };
  const bodies = [
    { ...shared, iron: 0.1, rock: 0.2, ice: 0.4, gas: 0.3 },
    { ...shared, iron: 0.1, rock: 0.2, ice: 0.1, gas: 0.6 },
    { ...shared, iron: 0.3, rock: 0.3, ice: 0.1, gas: 0.3 },
  ];
  const found = bodies.map((body) => agingOf(body, whole)(age));
  const wanted = bodies.map((body) => {
    const width = radiusOf(body.mass, body, innerHeat(body.mass, COOLING_AGE, body.vigor));
    return age - whole + formedAge(body.mass, width, body.vigor);
  });
  assert.deepEqual(found, wanted);
  assert.equal(new Set(found).size, bodies.length);
});

test("a body is as wide at birth as the water it lost makes it", () => {
  const whole = { iron: 0.2, rock: 0.5, ice: 0.3, gas: 0 };
  const radius = radiusOf(EARTH_MASS, whole);
  const part = { ...whole, mass: EARTH_MASS, lost: 0 };
  assert.equal(bornWidth(part), radius);
  const mass = 0.75 * EARTH_MASS;
  const dried = { iron: 0.2 / 0.75, rock: 0.5 / 0.75, ice: 0.05 / 0.75, gas: 0 };
  const worn = bornWidth({ ...dried, mass, lost: 0.25 * EARTH_MASS });
  assert.ok(Math.abs(worn / radius - 1) < 1e-9, `${worn / radius}`);
  const small = bornWidth({ ...part, mass: 1e-6 * EARTH_MASS });
  assert.ok(small < 0.02 * radius, `${small / radius}`);
});
