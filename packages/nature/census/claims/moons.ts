import { type Physics, starborn, wrapped } from "../../src/index.ts";
import { ASTRONOMICAL_UNIT, EARTH_MASS, ICY_SHARE } from "../../src/physics.ts";
import type { Claim } from "../claimed.ts";

const MIDWAY = [0.5 * ASTRONOMICAL_UNIT, 4 * ASTRONOMICAL_UNIT];
const MERCURY = 3.301e23;
const HALF_MOON = 0.5 * 7.342e22;
const LUNAR = [1 / 45, 1 / 4];
const SCATTERS = 2;

export const largeMoon = ({ mass }: Pick<Physics, "mass">) => mass > HALF_MOON;

export const icyIn = ({ ice, lost, mass }: Pick<Physics, "ice" | "lost" | "mass">) =>
  ice + lost / mass >= ICY_SHARE;

export const earthy = ({ mass }: Pick<Physics, "mass">) => mass > 0.5 * EARTH_MASS;

export const midway = ({ mass, orbit }: Pick<Physics, "mass" | "orbit">) =>
  mass > MERCURY && orbit > MIDWAY[0] && orbit < MIDWAY[1];

export const MOONED: Claim = {
  id: "mooned",
  says: "of the rocky planets from the mass of Mercury up at 0.5 to 4 AU no more weigh over half an Earth and have a moon over half the Moon than Elser and others (2011) find, by twice the scatter of the count, and no fewer",
  layout: "process",
  asks({ system: { bodies } }, tell) {
    for (const { id, parent, physics } of bodies) {
      const host = parent === null ? null : bodies[parent].physics;
      if (host === null || !starborn(host) || starborn(physics)) {
        continue;
      }
      if (!wrapped(physics) && !icyIn(physics) && midway(physics)) {
        const large = bodies.some((moon) => moon.parent === id && largeMoon(moon.physics));
        tell("midway");
        tell("lunar", earthy(physics) && large ? 1 : 0);
      }
    }
  },
  bounds(told) {
    const all = told("midway");
    const [least, most] = LUNAR;
    return [
      { what: "rocky planets at 0.5 to 4 AU", count: all, over: 40 },
      {
        what: "of them with a large moon",
        count: told("lunar"),
        over: all * least,
        under: all * most + SCATTERS * Math.sqrt(all * most * (1 - most)),
      },
    ];
  },
};
