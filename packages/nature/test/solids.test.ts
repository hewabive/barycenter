import assert from "node:assert/strict";
import { test } from "node:test";
import { cloudOf, type Elements, elementsOf, SUN_MIXTURE } from "../src/cloud.ts";
import { carriersOf, condensed, FREEZING, ironOf, solidsOf } from "../src/solids.ts";

const DALTONS = {
  hydrogen: 1.008,
  carbon: 12.011,
  oxygen: 15.999,
  magnesium: 24.305,
  silicon: 28.085,
  sulfur: 32.06,
  iron: 55.845,
};
type Atom = keyof typeof DALTONS;
const ATOMS = Object.keys(DALTONS) as Atom[];
const HEATS = [2000, 1340, 1330, 1000, 500, 300, 149, 60, 40, 25, 10];
const SUN = elementsOf(SUN_MIXTURE);

const near = (value: number, wanted: number, off: number, what: string) =>
  assert.ok(Math.abs(value - wanted) <= off, `${what}: ${value}, not ${wanted} within ${off}`);

const built = (elements: Elements) =>
  Object.entries(elements).filter((entry): entry is [Atom, number] => entry[0] in DALTONS);

const mixed = (magnesium: number, carbon: number): Elements => ({
  ...SUN,
  magnesium: magnesium * SUN.silicon,
  carbon: carbon * SUN.oxygen,
});

test("solids hold every atom they are made of, and no more than there are", () => {
  for (const magnesium of [0.6, 0.9, 1, 1.23, 1.6, 2, 2.6]) {
    for (const carbon of [0.3, 0.55, 0.9, 1.4]) {
      const elements = mixed(magnesium, carbon);
      for (const heat of HEATS) {
        const { bound, mass, iron, rock, water, ice } = condensed(elements, heat);
        const what = `at ${heat} K with Mg/Si ${magnesium} and C/O ${carbon}`;
        for (const [atom, count] of built(elements)) {
          const held = bound[atom];
          assert.ok(held >= 0 && held <= count * (1 + 1e-12), `${atom} ${what}`);
        }
        const weighed = ATOMS.reduce((sum, atom) => sum + DALTONS[atom] * bound[atom], 0);
        near(mass / (weighed || 1), weighed > 0 ? 1 : 0, 1e-12, `mass ${what}`);
        near(iron + rock + water + ice, mass > 0 ? 1 : 0, 1e-12, `shares ${what}`);
      }
      const { bound } = condensed(elements, 10);
      for (const [atom, count] of built(elements)) {
        near(bound[atom] / count, 1, 1e-12, `${atom} with all frozen`);
      }
    }
  }
});

test("the colder, the more is solid", () => {
  for (const [magnesium, carbon] of [
    [0.6, 0.3],
    [1.23, 0.55],
    [2, 0.9],
  ]) {
    const masses = HEATS.map((heat) => condensed(mixed(magnesium, carbon), heat).mass);
    for (const [index, mass] of masses.entries()) {
      assert.ok(index === 0 || mass >= masses[index - 1]);
    }
  }
});

test("what forms rock has the iron of the stars of Adibekyan and others", () => {
  const stars: [number, number, number, number][] = [
    [0, 0, 0, 33.2],
    [0.1, 0.07, 0.05, 35.25],
    [0.42, 0.41, 0.37, 34.79],
    [0.32, 0.42, 0.35, 30.22],
    [-0.03, -0.03, 0, 32.45],
    [-0.14, -0.01, -0.1, 29.19],
    [-0.39, -0.18, -0.27, 25.23],
    [-0.14, -0.15, -0.09, 31.8],
  ];
  for (const [iron, magnesium, silicon, share] of stars) {
    const elements = {
      ...SUN,
      iron: SUN.iron * 10 ** iron,
      magnesium: SUN.magnesium * 10 ** magnesium,
      silicon: SUN.silicon * 10 ** silicon,
    };
    near(100 * ironOf(elements), share, 0.25, `iron of a star of ${iron}`);
  }
  near(condensed(SUN, 1000).iron, 0.32, 0.015, "solids inside the sulfur line and the Earth");
});

const CARRIED = ["carbon", "nitrogen"] as const;
const CARRIED_HEATS = [
  2000, 500, 401, 400, 351, 350, 300, 200, 150, 110, 109, 60, 47, 25, 21, 20, 10,
];
const EDGES_OF_ROCK_WATER_AND_ICE = [20, 30, 47, 150, 371, 672, 1314, 1338, 1343];

test("each atom of carbon and nitrogen has one carrier at every heat, all solid when frozen", () => {
  for (const magnesium of [0.6, 1.23, 2.6]) {
    for (const carbon of [0.3, 0.55, 0.9, 1.4]) {
      const elements = mixed(magnesium, carbon);
      let warmer = { carbon: 0, nitrogen: 0 };
      for (const heat of CARRIED_HEATS) {
        const what = `at ${heat} K with Mg/Si ${magnesium} and C/O ${carbon}`;
        const carriers = carriersOf(elements, heat);
        const { held } = condensed(elements, heat);
        for (const atom of CARRIED) {
          const all = carriers.reduce((sum, carrier) => sum + carrier[atom], 0);
          const solid = carriers.reduce(
            (sum, carrier) => sum + (carrier.solid ? carrier[atom] : 0),
            0,
          );
          near(all / elements[atom], 1, 1e-12, `${atom} over its carriers ${what}`);
          near(held[atom] / elements[atom], solid / elements[atom], 1e-12, `${atom} held ${what}`);
          assert.ok(
            carriers.every((carrier) => carrier[atom] >= 0),
            `${atom} ${what}`,
          );
          assert.ok(
            held[atom] >= warmer[atom] * (1 - 1e-12),
            `${atom} the colder, the more ${what}`,
          );
        }
        warmer = held;
      }
      for (const atom of CARRIED) {
        near(warmer[atom] / elements[atom], 1, 1e-12, `${atom} with all frozen`);
      }
    }
  }
});

test("the edges of carbon and nitrogen split no band of rock, water and ice", () => {
  assert.ok(EDGES_OF_ROCK_WATER_AND_ICE.every((edge) => FREEZING.includes(edge)));
  const edgeOf = (edges: number[], heat: number) => edges.find((edge) => heat <= edge) ?? heat;
  const partsOf = (mixture: Parameters<typeof solidsOf>[0], heat: number) => {
    const { iron, rock, water, ice, mass, dust } = solidsOf(mixture, heat);
    return { iron, rock, water, ice, mass, dust };
  };
  for (let seed = 1; seed <= 40; seed++) {
    const cloud = cloudOf(seed);
    for (let heat = 5; heat < 1400; heat += 3) {
      assert.deepEqual(
        partsOf(cloud, edgeOf(FREEZING, heat)),
        partsOf(cloud, edgeOf(EDGES_OF_ROCK_WATER_AND_ICE, heat)),
        `cloud ${seed} at ${heat} K`,
      );
    }
  }
});

test("the Sun's solids hold the carbon and nitrogen of comet Halley", () => {
  const within = (value: number, [middle, below, above]: number[], what: string) =>
    assert.ok(value >= middle - below && value <= middle + above, `${what}: ${value}`);
  const overSilicon = (heat: number) => {
    const { held } = condensed(SUN, heat);
    return { carbon: held.carbon / SUN.silicon, nitrogen: held.nitrogen / SUN.silicon };
  };
  const frozen = overSilicon(10);
  within(frozen.carbon, [8.3, 4.2, 8.3], "C/Si of its dust and gas");
  within(frozen.nitrogen, [1.1, 0.5, 2.1], "N/Si of its dust and gas");
  within(frozen.carbon / frozen.nitrogen, [7.5, 3.75, 3.75], "C/N of its dust and gas");
  const dust = overSilicon(200);
  within(dust.carbon, [5.7, 2.9, 11.4], "C/Si of its dust");
  within(dust.nitrogen, [1, 0.5, 1], "N/Si of its dust");
});

test("solids of the Sun are a third water beyond its line and none inside", () => {
  near(solidsOf(SUN_MIXTURE, 100).water, 0.35, 0.005, "cold");
  assert.equal(solidsOf(SUN_MIXTURE, 160).water, 0);
  assert.equal(solidsOf(SUN_MIXTURE, 1400).mass, 0);
  const wet = (carbon: number) => solidsOf({ ...SUN_MIXTURE, carbon }, 100).water;
  near(wet(0.3), 0.435, 0.005, "C/O 0.3");
  near(wet(0.9), 0.175, 0.005, "C/O 0.9");
  near(wet(0.8), 0.233, 0.005, "C/O 0.8");
  assert.ok(wet(1.3) === 0 || wet(1.3) < 1e-9);
});

test("silicon or magnesium to spare still leaves ordinary water and iron", () => {
  for (const magnesium of [0.6, 2, 2.6]) {
    const cold = condensed(mixed(magnesium, 0.55), 100);
    assert.ok(cold.water > 0.15 && cold.water < 0.45, `water at Mg/Si ${magnesium}`);
    assert.ok(cold.iron > 0.15 && cold.iron < 0.35, `iron at Mg/Si ${magnesium}`);
  }
  near(condensed(mixed(0.8, 0.551), 100).water, 0.39, 0.02, "Mg/Si 0.8");
});

test("dust over gas follows the metals, 0.0149 of the Sun's with all frozen", () => {
  near(solidsOf(SUN_MIXTURE, 5).dust, 0.0149, 1e-12, "the Sun");
  near(
    solidsOf({ ...SUN_MIXTURE, iron: 0.3 }, 5).dust / solidsOf(SUN_MIXTURE, 5).dust,
    10 ** 0.3,
    1e-9,
    "twice the metals",
  );
  const { dust, mass } = solidsOf(SUN_MIXTURE, 100);
  const frozen = solidsOf(SUN_MIXTURE, 5);
  near(dust / frozen.dust, mass / frozen.mass, 1e-12, "the part that is solid");
});

test("the clouds drawn have solids between the bounds of the cosmic elements", () => {
  for (let seed = 1; seed <= 500; seed++) {
    const cloud = cloudOf(seed);
    const cold = solidsOf(cloud, 100);
    assert.ok(cold.water > 0.1 && cold.water < 0.6, `water of cloud ${seed}`);
    assert.ok(cold.iron > 0.08 && cold.iron < 0.3, `iron of cloud ${seed}`);
    assert.ok(cold.dust > 1e-4 && cold.dust < 0.04, `dust of cloud ${seed}`);
  }
});
