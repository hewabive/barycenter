import assert from "node:assert/strict";
import { suppressionOf } from "../../src/architecture.ts";
import { STAR_LEAST, starborn, zonesOf } from "../../src/index.ts";
import type { Claim } from "../claimed.ts";
import { coinedOf } from "./measures.ts";

const LEAST = 1 / 502;

export const MADE: Claim = {
  id: "made",
  says: "every system is made in the empirical layout",
  layout: "empirical",
  asks({ seed, system: { bodies } }, tell) {
    assert.ok(bodies.length > 0, `seed ${seed}`);
    tell("planets", bodies.filter(({ physics }) => !starborn(physics)).length);
  },
  bounds: (told, systems) => [{ what: "planets", count: told("planets"), over: systems }],
};

export const COINS: Claim = {
  id: "coins",
  says: "the S_bin coin of every zone reads its nearest stellar companion at every level, never a brown dwarf (Moe and Kratter 2021)",
  layout: "empirical",
  asks({ seed, system }, tell) {
    for (const { zone, level, under: deep, nearest, stellar } of coinedOf(zonesOf(system))) {
      const where = `seed ${seed}, ${zone.star} at level ${level}`;
      assert.equal(zone.companion, stellar, where);
      assert.equal(
        suppressionOf(zone.companion ?? undefined),
        suppressionOf(stellar ?? undefined),
        where,
      );
      if (nearest !== null && nearest.mass < STAR_LEAST) {
        tell("brown");
        assert.notEqual(zone.companion, nearest.orbit, where);
      }
      if (deep && stellar !== null) {
        tell("under");
      }
    }
  },
  bounds: (told, systems) => [
    { what: "zones beside a brown dwarf", count: told("brown"), least: LEAST * systems },
    { what: "zones round a companion's group", count: told("under"), least: LEAST * systems },
  ],
};
