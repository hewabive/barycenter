import assert from "node:assert/strict";
import { test } from "node:test";
import { closestOf } from "../census/claims/measures.ts";
import { wearOf } from "../src/disks.ts";
import { type Draft, layBody, walkedOf } from "../src/drafts.ts";
import {
  ASTRONOMICAL_UNIT,
  classOf,
  GIGAYEAR,
  JUPITER_MASS,
  type Physics,
  SUN_GLOW,
  SUN_MASS,
  scaleHeight,
  sketchSystem,
  starborn,
  surveySystem,
  wrapped,
} from "../src/index.ts";
import { radiusOf } from "../src/interior.ts";
import { kindled } from "../src/kindling.ts";
import {
  BRIGHT_AIR,
  condensesAt,
  EARTH_MASS,
  frostOf,
  gravityOf,
  holdsGas,
  lifeOf,
  mainOf,
  RADIATION,
  SUN_RADIUS,
  starDawn,
  starHeat,
  starLife,
  starSpan,
  YEAR,
} from "../src/physics.ts";
import { probeOf } from "../src/probe.ts";
import { withinOf } from "../src/stars.ts";
import { steamWind } from "../src/steam.ts";
import type { Body } from "../src/types.ts";
import {
  girthOf,
  girthRoomOf,
  grownSince,
  madeAnew,
  SEEDS,
  sketched,
  sprungSince,
  struckTimeOf,
  sunAt,
  surveyed,
  trimmedOf,
} from "./systems.ts";
import {
  COLLIDED,
  DRAWN_OVAL,
  ICY_BY_DWARF,
  LATE_WHOLE,
  LOOSE_AND_SPENT,
  laidAs,
  planetOf,
  RINGED_EARLY,
  RINGED_LATE,
  THROWN_BEFORE_MOON,
  THROWN_NEAR_MOON,
  THROWN_WITH_MOON,
  type World,
} from "./worlds.ts";

const AGED_SEEDS = Array.from({ length: 14 }, (_, at) => at + 1);

function steamBlown(physics: Physics, light: number, hue: number): boolean {
  const { mass, lost, iron, rock, ice } = physics;
  const born = mass + lost;
  const left = mass / born;
  const parts = { iron: iron * left, rock: rock * left, ice: ice * left + lost / born, gas: 0 };
  const radius = radiusOf(born, parts);
  const pull = gravityOf(born, radius);
  const face = 4 * Math.PI * radius ** 2;
  const steam = (lost * pull) / face;
  const part = light / condensesAt(born, radius, hue, steam);
  const lit = (light * (1 - BRIGHT_AIR)) / 4;
  const wind = part < 1 ? 0 : steamWind(lit, part, steam, pull, pull * radius, hue);
  const bare = (light / (4 * RADIATION)) ** 0.25;
  return wind * face * GIGAYEAR > lost || !holdsGas(born, radius, bare, "water");
}

test("a system can be given the age of its star, and what lost a part of its ice is one the wind of its own steam takes it from", () => {
  let icy = 0;
  let lone = 0;
  for (const seed of AGED_SEEDS) {
    const system = surveyed(seed, { star: SUN_MASS, age: sunAt(seed, 11.39 * GIGAYEAR) });
    const centre = system.bodies[0].physics;
    const hue = starHeat(centre.glow, centre.radius);
    const calm = system.bodies.every((body) => body.passages.length === 0);
    lone += calm ? 1 : 0;
    assert.ok(!calm || classOf(centre) === "red giant", `seed ${seed}: ${classOf(centre)}`);
    assert.ok(system.bodies.every((body) => body.physics.age === centre.age));
    for (const body of system.bodies.filter((other) => other.parent === 0)) {
      const near = body.physics.orbit * (1 - body.physics.stretch);
      assert.ok(near > centre.radius, `seed ${seed}, ${body.name}`);
      const { ice, heat, lost, mass } = body.physics;
      const born = body.physics.orbit > 3.5 * ASTRONOMICAL_UNIT && body.physics.gas < 0.5;
      if (born && !starborn(body.physics) && body.physics.orbit < frostOf(centre.glow)) {
        icy += ice > 0.25 ? 1 : 0;
        const label = `seed ${seed}, ${body.name}`;
        const isWhole = lost <= 0.1 * ice * mass;
        assert.ok(isWhole || heat > 200, `${label}: ${lost} lost of its ice at ${heat} K`);
        if (ice <= 0.25 && ice >= 1e-3 && !isWhole) {
          const light = centre.glow / (4 * Math.PI * near ** 2);
          const told = `${label}: ${lost} lost of its ice under ${light} W/m², more than its wind takes`;
          assert.ok(steamBlown(body.physics, light, hue), told);
        }
        const named = classOf(body.physics);
        const frozen = /^(ice|snowball|frozen sea) /.test(named);
        const isRight = heat < 273 ? ice <= 0.25 || frozen : !named.startsWith("ice ");
        assert.ok(wrapped(body.physics) || isRight, `${label}: a ${named} of ${ice} at ${heat} K`);
      }
    }
  }
  assert.ok(icy > 3, `${icy} bodies kept the ice they formed of`);
  assert.ok(lone >= 8, `${lone} of ${AGED_SEEDS.length} stars were left alone by their companions`);
});

test("small given bodies lose under a red giant all the ice they formed of, and heavier ones keep theirs as steam", () => {
  for (const orbit of [35, 39]) {
    const bodyOf = (earths: number, gigayears: number) =>
      probeOf({ suns: 1, age: gigayears * GIGAYEAR, orbit, earths, kept: 0.4, beyond: true });
    for (const earths of [0.003, 0.008, 0.015, 0.03]) {
      const [young, old] = [4.5, 11.39].map((age) => bodyOf(earths, age));
      const label = `${earths} Earths at ${orbit} AU`;
      assert.ok(young.ice > 0.39 && young.heat < 60, `${label}: ${young.ice} at ${young.heat} K`);
      assert.equal(old.ice, 0, label);
    }
    const heavy = bodyOf(0.06, 11.39);
    assert.ok(heavy.ice > 0.39, `${heavy.ice}`);
    assert.equal(classOf(heavy), "steam world");
  }
});

const UNDER_GIANT = { suns: 1, age: 11.39 * GIGAYEAR, orbit: 9.32, earths: 0.26 };
const BORN_WET = [0.05, 0.1, 0.18];
const THAWED_LATE = [9.32, 9.4].flatMap((orbit) =>
  [0.04, 0.05, 0.06].map((kept) => ({ ...UNDER_GIANT, orbit, kept })),
);

const THAWED_FROM_8_TO_10_AU = [8, 8.4, 8.8, 8.88, 8.96, 9.2, 9.6, 10, 10.4].map((orbit) => ({
  ...UNDER_GIANT,
  orbit,
  kept: 0.05,
}));

const hadSea = ({ vent }: ReturnType<typeof probeOf>) =>
  vent?.past.some(({ sea }) => sea === true) === true;

const unlikeFiner = (worlds: typeof THAWED_LATE) =>
  worlds
    .map((world) => ({ ...world, reads: [1, 2].map((detail) => probeOf({ ...world, detail })) }))
    .filter(({ reads: [plain, finer] }) => {
      const apart = Math.abs(plain.heat / finer.heat - 1);
      return !hadSea(plain) || !hadSea(finer) || !(apart < 0.1);
    })
    .map(({ orbit, kept, reads }) => {
      const told = reads.map((read) => `${read.heat} K, ${hadSea(read) ? "a sea" : "no sea"}`);
      return `${kept} of water at ${orbit} AU: ${told.join("; ")}`;
    });

test("given icy bodies a red giant thaws late have an open sea before their steam at details 1 and 2, and ground under it within a tenth as hot at both", () => {
  assert.deepEqual(unlikeFiner(THAWED_LATE), []);
});

test("given icy bodies from 8 to 10.4 AU that a red giant thaws late have an open sea before their steam too", {
  todo: "the ice of five of the nine goes to steam in one step with no open sea between, at 8.4, 8.8, 8.88 and 8.96 AU at details 1 and 2 and at 9.6 at 1, and their ground is left at 343 to 346 K where detail 8, which has that sea, gives 391 to 400: issue #620, steam-ground.md",
}, () => {
  assert.deepEqual(unlikeFiner(THAWED_FROM_8_TO_10_AU), []);
});

test("given bodies of less than a quarter of water are the same under a red giant, born beyond the frost line or inside it", async (t) => {
  const pairs = BORN_WET.map((kept) => {
    const [far, near] = [true, false].map((beyond) => probeOf({ ...UNDER_GIANT, kept, beyond }));
    return { kept, far, near };
  });
  for (const { near } of pairs) {
    assert.ok(near.light > 1e4, `${near.light} W/m²`);
    assert.ok((near.vent?.past.length ?? 0) > 20, "its steam has a past");
  }
  await t.test("with an open sea before their steam where they were born inside it", () => {
    assert.deepEqual(
      pairs.filter(({ near }) => !hadSea(near)).map(({ kept }) => kept),
      [],
    );
  });
  await t.test(
    "with a past of their steam and within a tenth as hot",
    {
      todo: "the place of its birth and not its water tells whether a body gives off gas, dries and keeps a past: born beyond the frost line, 0.26 Earths with 0.05 to 0.18 of water stand 21 to 40 K colder under a red giant and keep no past: issue #210, layout.md",
    },
    () => {
      const unlike = pairs.filter(
        ({ far, near }) =>
          far.vent?.past.length === undefined || Math.abs(far.heat / near.heat - 1) > 0.1,
      );
      assert.deepEqual(
        unlike.map(({ kept, far, near }) => `${kept} of water: ${far.heat} K, ${near.heat} K`),
        [],
      );
    },
  );
});

const GASSY_WITHIN = 12;

test("a small planet that is whole holds the same gas at whatever age its system is read, round a Sun and round a faint centre", () => {
  for (const [suns, asked, least] of [
    [1, 2, 4],
    [0.08, 4, 3],
  ]) {
    let gassy = 0;
    for (let seed = 1; seed <= asked || (gassy < least && seed <= GASSY_WITHIN); seed++) {
      const reads = [0.03, 0.3, 3].map(
        (age) => sketchSystem(seed, { star: suns * SUN_MASS, age: age * GIGAYEAR }).bodies,
      );
      const last = reads[reads.length - 1];
      for (const { name, parent, physics } of last) {
        if (parent !== 0 || physics.gas >= 0.5) {
          continue;
        }
        const heldBy = ({ gas, mass }: Physics) => gas * mass;
        const trimmed = ({ gas, mass }: Physics) => trimmedOf(gas) * mass + gas * trimmedOf(mass);
        const held = heldBy(physics);
        gassy += held > 0 ? 1 : 0;
        for (const [at, bodies] of reads.entries()) {
          const once = bodies.find((body) => body.name === name)?.physics;
          const whole = once !== undefined && once.mass > 0.999 * physics.mass;
          const then = whole ? heldBy(once) : held;
          const slack = trimmed(physics) + trimmed(once ?? physics);
          const label = `${suns} Suns, seed ${seed}, ${name} at read ${at}: ${then} kg, ${held} in the end`;
          assert.ok(Math.abs(then - held) <= slack, label);
        }
      }
    }
    assert.ok(gassy >= least, `${gassy} small planets in gas round ${suns} Suns`);
  }
});

test("a planet lost from its zone changes the lean of no other", () => {
  let lost = 0;
  for (const seed of SEEDS) {
    const [young, old] = [1, 12.5].map((age) =>
      surveySystem(seed, { star: SUN_MASS, age: sunAt(seed, age * GIGAYEAR) }).bodies.filter(
        ({ slanted }) => slanted !== null && slanted.by !== "cycles",
      ),
    );
    const then = new Map(young.map(({ name, slanted }) => [name, slanted]));
    for (const { name, slanted } of old) {
      assert.deepEqual(slanted, then.get(name) ?? slanted, `seed ${seed}, ${name}`);
    }
    lost += young.length - old.length;
  }
  assert.ok(lost > 0, `${lost}`);
});

const OVAL = 0.5;

test("the tide of a star gives a planet on a very oval orbit no angular momentum past the trim of its stretch", async (t) => {
  for (const world of DRAWN_OVAL) {
    await t.test(world.label, () => {
      const late = laidAs(world);
      const [once, now] = [laidAs(world, 4.5 * GIGAYEAR), late].map(planetOf);
      assert.ok(now.drawn !== null && once.physics.stretch > OVAL && now.physics.stretch > OVAL);
      const wider = (girthOf(now) * late.bodies[0].physics.mass) / (girthOf(once) * SUN_MASS);
      const room = girthRoomOf(once.physics.stretch, now.physics.stretch);
      assert.ok(wider < 1 + room, `moved out ${wider}, the trim spans ${room}`);
    });
  }
});

test("a young star is wide and cool and settles on the main sequence", () => {
  const still = { next: () => 0.5 };
  const at = (suns: number, years: number) => kindled(suns * SUN_MASS, years * YEAR, still);
  const sun = at(1, 1e6);
  assert.equal(classOf(sun), "T Tauri star");
  assert.ok(Math.abs(sun.radius / SUN_RADIUS - 2.4) < 0.1 && Math.abs(sun.heat - 4300) < 50);
  assert.ok(sun.glow > 1.5 * SUN_GLOW && sun.glow < 2.1 * SUN_GLOW);
  const dim = at(1, 1e7);
  assert.equal(classOf(dim), "T Tauri star");
  assert.ok(Math.abs(dim.radius / SUN_RADIUS - 1.19) < 0.05);
  assert.ok(dim.glow > 0.4 * SUN_GLOW && dim.glow < 0.5 * SUN_GLOW);
  assert.equal(classOf(at(1, 2e7)), "orange star");
  const [spun, braking, old] = [1.3e7, 1e8, 4.5e9].map((years) => at(1, years).day);
  assert.ok(
    spun < sun.day,
    "a Sun spins up as it shrinks, as Gallet and Bouvier (2015) read NGC 6530 and h Persei",
  );
  assert.ok(
    spun < braking && braking < old,
    "and its wind brakes it from there, as they read the Pleiades",
  );
  assert.equal(classOf(at(3, 5e5)), "intermediate-mass T Tauri star");
  assert.equal(classOf(at(3, 1.2e6)), "Herbig star");
  const middle = at(1.9, 2e5);
  assert.equal(classOf(middle), "intermediate-mass T Tauri star");
  const fed = { ...at(1.9, 7e6), disks: [{ gas: 1 } as never] };
  assert.equal(classOf(fed), "Herbig star");
  assert.ok(!/Tauri|Herbig/.test(classOf({ ...fed, disks: [] })));
  assert.equal(classOf(at(0.1, 1e8)), "T Tauri star");
  assert.equal(classOf(at(0.1, 5e8)), "red dwarf");
  assert.ok(Math.abs(at(0.1, 1e6).radius / SUN_RADIUS - 1) < 0.1);
  for (const suns of [0.08, 0.1, 0.3, 0.6, 1, 1.4]) {
    const mass = suns * SUN_MASS;
    const dawn = starDawn(mass);
    assert.ok(dawn < 0.5 * starSpan(mass), `${suns} suns settle in ${dawn / YEAR} years`);
    const settled = lifeOf(mass, dawn);
    assert.equal(settled.radius, mainOf(mass, dawn).radius);
    assert.equal(settled.glow, mainOf(mass, dawn).glow);
    let before = lifeOf(mass, Math.min(1e4 * YEAR, dawn / 2));
    const youngest = Math.min(1e5 * YEAR, dawn);
    assert.equal(before.radius, lifeOf(mass, youngest).radius);
    for (let step = 1; step <= 60 && dawn > youngest; step++) {
      const now = lifeOf(mass, 1e5 * YEAR * (dawn / (1e5 * YEAR)) ** (step / 60));
      const label = `${suns} suns at step ${step}`;
      assert.ok(now.radius <= before.radius * (1 + 1e-12), label);
      assert.ok(now.radius >= settled.radius && now.mass === mass && now.spent === 0, label);
      assert.ok(now.glow > 0.25 * settled.glow, label);
      assert.ok(now.swell === settled.radius && now.peak === settled.glow, label);
      before = now;
    }
  }
  assert.ok(Math.abs(starDawn(SUN_MASS) / (4e7 * YEAR) - 1) < 1e-9);
  assert.ok(starDawn(0.1 * SUN_MASS) > 0.9 * GIGAYEAR && starDawn(0.1 * SUN_MASS) < 1.1 * GIGAYEAR);
});

const FAINT = [
  [0.07, 2.1834, -1.46, 0.737, 2903],
  [0.07, 140.94, -2.998, 0.143, 2723],
  [0.07, 2206.5, -4.207, 0.09, 1706],
  [0.07, 6928, -4.297, 0.09, 1626],
  [0.075, 13.847, -2.137, 0.324, 2966],
  [0.075, 566.75, -3.479, 0.105, 2403],
  [0.075, 2207.8, -3.846, 0.093, 2074],
  [0.075, 6929.3, -3.889, 0.091, 2036],
  [0.08, 2.2099, -1.356, 0.818, 2925],
  [0.08, 14.092, -2.103, 0.332, 2986],
  [0.08, 138.95, -2.88, 0.151, 2830],
  [0.08, 558.46, -3.373, 0.109, 2512],
  [0.08, 7092.6, -3.576, 0.099, 2344],
  [0.09, 139.89, -2.789, 0.159, 2907],
  [0.09, 555.13, -3.194, 0.117, 2685],
  [0.09, 7078.8, -3.253, 0.113, 2645],
  [0.1, 2.1836, -1.29, 0.853, 2976],
  [0.1, 554.08, -3.04, 0.126, 2822],
  [0.1, 6924.3, -3.061, 0.124, 2811],
  [0.11, 13.925, -1.919, 0.385, 3084],
  [0.11, 141.19, -2.645, 0.175, 3014],
  [0.11, 2186.5, -2.925, 0.135, 2915],
];
const SETTLED_RED = [
  [0.13, 575.48, -2.726, 0.156, 3045],
  [0.13, 7071.5, -2.726, 0.156, 3047],
  [0.15, 6928.7, -2.579, 0.175, 3132],
  [0.2, 7078.6, -2.313, 0.219, 3263],
];

test("the faintest stars, the heaviest brown dwarfs and settled red dwarfs keep to the tracks of Baraffe and others (2015)", () => {
  const still = { next: () => 0.5 };
  for (const [rows, bright, wide, warm] of [
    [FAINT, 1.02, 1.01, 1.01],
    [SETTLED_RED, 1.3, 1.1, 1.07],
  ] as const) {
    for (const [suns, myr, light, radius, heat] of rows) {
      const star = kindled(suns * SUN_MASS, myr * 1e6 * YEAR, still);
      const near = (value: number, wanted: number, off: number) =>
        assert.ok(
          Math.abs(Math.log(value / wanted)) < Math.log(off),
          `${suns} Suns at ${myr} million years: ${value}, ${wanted}`,
        );
      near(star.glow / SUN_GLOW, 10 ** light, bright);
      near(star.radius / SUN_RADIUS, radius, wide);
      near(star.heat, heat, warm);
    }
  }
});

test("TRAPPIST-1 shines as it is measured to", () => {
  const star = lifeOf(0.0898 * SUN_MASS, 7.6 * GIGAYEAR);
  const light = star.glow / SUN_GLOW;
  assert.ok(
    Math.abs(light - 5.24e-4) < 0.34e-4,
    `${light}, as Lincowski and others (2018) give it`,
  );
  assert.ok(Math.abs(star.radius / SUN_RADIUS / 0.1192 - 1) < 0.1, `${star.radius / SUN_RADIUS}`);
});

test("light, width and heat have no step from brown dwarfs to stars and where the tracks end", () => {
  const still = { next: () => 0.5 };
  for (const suns of [0.06, 0.07, 0.075, 0.11, 0.13]) {
    for (const myr of [0.05, 1, 3, 10, 100, 300, 1000, 5000, 12000]) {
      const [under, over] = [1 - 1e-6, 1 + 1e-6].map((side) =>
        kindled(suns * side * SUN_MASS, myr * 1e6 * YEAR, still),
      );
      for (const what of ["glow", "radius", "heat"] as const) {
        const step = Math.abs(over[what] / under[what] - 1);
        assert.ok(step < 1e-3, `${what} at ${suns} Suns and ${myr} million years: ${step}`);
      }
    }
  }
});

const KUNITOMO = [
  [1.5, 0.1, 3.744, 6.725, 4812],
  [1.5, 1, 2.529, 3.16, 4844],
  [1.5, 10, 2.06, 5.017, 6023],
  [2, 0.1, 3.67, 7.78, 5032],
  [2, 1, 2.82, 4.96, 5135],
  [2, 3.162, 2.59, 5.81, 5573],
  [2.5, 1, 3.45, 9.3, 5435],
  [2.5, 3.162, 2.49, 53.43, 9896],
  [3, 0.5012, 5.28, 27.59, 5762],
  [3, 1, 5.03, 62.72, 7246],
  [3, 1.995, 2.32, 85.44, 11520],
  [4, 0.1, 6.66, 176.8, 8165],
  [4, 0.3162, 4, 371.8, 12680],
  [5, 0.1, 4.21, 875.8, 15320],
];

test("a star over 1.4 Suns contracts as the tracks of Kunitomo and others do from the birthline", () => {
  for (const [suns, myr, radius, glow, heat] of KUNITOMO) {
    const life = lifeOf(suns * SUN_MASS, myr * 1e6 * YEAR);
    const label = `${suns} Suns at ${myr} million years`;
    const near = (value: number, wanted: number, off: number) =>
      assert.ok(
        Math.abs(Math.log(value / wanted)) < Math.log(off),
        `${label}: ${value}, ${wanted}`,
      );
    near(life.radius / SUN_RADIUS, radius, 1.1);
    near(life.glow / SUN_GLOW, glow, 1.3);
    near(starHeat(life.glow, life.radius), heat, 1.07);
  }
});

test("two accounts of one young star over 1.4 Suns keep one clock and meet its main sequence", () => {
  const seam = [1.4, 1.4 + 1e-9].map((suns) => starDawn(suns * SUN_MASS) / YEAR / 1e6);
  assert.ok(Math.abs(seam[0] - 17.25) < 0.01 && Math.abs(seam[1] - 16.99) < 0.01, `${seam}`);
  for (const suns of [1.45, 1.6, 2, 2.5, 3.4, 5, 6.2, 9, 20, 60]) {
    const mass = suns * SUN_MASS;
    const dawn = starDawn(mass);
    assert.ok(dawn < 0.5 * starSpan(mass) && (suns < 8 ? dawn > 0 : dawn === 0), `${suns}`);
    const settled = mainOf(mass, dawn);
    const late = lifeOf(mass, dawn * (1 - 1e-9));
    assert.ok(Math.abs(late.radius / settled.radius - 1) < 1e-3, `${suns} Suns end their youth`);
    assert.ok(Math.abs(late.glow / settled.glow - 1) < 1e-3, `${suns} Suns end their youth`);
    for (let step = 0; step < 60 && dawn > 0; step++) {
      const age = (dawn * step) / 60;
      const life = lifeOf(mass, age);
      const label = `${suns} Suns at step ${step}`;
      assert.ok(life.radius > settled.radius && life.mass === mass && life.spent === 0, label);
      assert.ok(life.swell === settled.radius && life.peak === settled.glow, label);
      const within = withinOf({ ...life, age });
      const heat = starHeat(life.glow, life.radius);
      assert.equal(within?.stage, "young", label);
      assert.ok(within.wrap < 0.1 || heat < 6100, `${label}: ${within.wrap} stirred at ${heat}`);
      assert.ok(within.wrap > 0.005 || heat > 5500, `${label}: ${within.wrap} stirred at ${heat}`);
    }
  }
});

const GROWING = Array.from({ length: 25 }, (_, at) => at + 1);

test("a system grows out of the disk of its young star", async (t) => {
  const at = (seed: number, years: number) =>
    surveySystem(seed, { star: SUN_MASS, age: years * YEAR });
  const ages = [1e5, 5e5, 2e6, 5e6, 1e7, 3e7, 6e7, 1e8, 1.5e8];
  let early = 0;
  let late = 0;
  let alone = 0;
  let sheets = 0;
  let heavy = 0;
  let molten = 0;
  const buried: string[] = [];
  for (const seed of GROWING) {
    const last = { star: SUN_MASS, age: 4.5e9 * YEAR };
    const grown = at(seed, 4.5e9);
    const whole = new Map(grown.bodies.map((body) => [body.name, body]));
    let before = new Map<string, Physics>();
    let tided = new Set<string>();
    let gas = Number.POSITIVE_INFINITY;
    for (const years of ages) {
      const system = at(seed, years);
      const label = `seed ${seed} at ${years} years`;
      const masses = new Map(system.bodies.map((body) => [body.name, body.physics]));
      for (const [name, then] of before) {
        const now = tided.has(name) ? then : masses.get(name);
        const dry = (physics: Physics) => physics.mass * (1 - physics.ice);
        const kept = now !== undefined && (now.mass >= then.mass || dry(now) >= dry(then) * 0.9999);
        assert.ok(kept, `${label}, ${name} has not shrunk but by its water, nor gone`);
      }
      tided = new Set(
        system.bodies
          .filter(({ parent }) => parent !== null && !starborn(system.bodies[parent].physics))
          .map((body) => body.name),
      );
      for (const body of system.bodies) {
        const end = whole.get(body.name);
        assert.ok(
          end !== undefined || tided.has(body.name),
          `${label}, ${body.name} is of the grown system`,
        );
        const full = tided.has(body.name) ? body : (end ?? body);
        const { mass, lost } = full.physics;
        const slack = trimmedOf(body.physics.mass) + trimmedOf(mass) + trimmedOf(lost);
        assert.ok(body.physics.mass <= mass + lost + slack, `${label}, ${body.name}`);
        assert.equal(body.seed, (end ?? body).seed, label);
        if (body.parent !== null && !starborn(body.physics)) {
          const host = system.bodies[body.parent].physics;
          const near = body.physics.orbit * (1 - body.physics.stretch);
          if (near <= closestOf(host, body.physics)) {
            buried.push(`${label}, ${body.name}`);
          }
          molten += body.physics.mass < full.physics.mass && body.physics.heat > 1000 ? 1 : 0;
        }
      }
      const disks = system.bodies.flatMap((body) => body.physics.disks);
      const left = disks.reduce((sum, disk) => sum + disk.gas, 0);
      assert.ok(left <= gas, `${label}: the gas does not come back`);
      assert.equal(left, years >= 6e7 ? 0 : left, label);
      const paired = system.bodies.some(
        (body) =>
          body.parent !== null &&
          starborn(body.physics) &&
          body.physics.orbit < 40 * ASTRONOMICAL_UNIT,
      );
      if (years === 5e5 && !paired) {
        assert.equal(classOf(system.bodies[0].physics), "T Tauri star", label);
        const stars = system.bodies
          .filter((body) => starborn(body.physics))
          .reduce((sum, body) => sum + body.physics.mass, 0);
        assert.ok(left > 1e-4 * SUN_MASS && left < 0.0075 * stars, `${label}: ${left} of gas`);
        assert.ok(
          disks.some((disk) => disk.gas > 0 && disk.depth > 0.1),
          label,
        );
        heavy += left > 0.0025 * SUN_MASS ? 1 : 0;
        alone += 1;
        sheets += disks.filter((disk) => disk.gas > 0).length;
        early += system.bodies.length;
      }
      if (years >= 1e8) {
        const riding = ({ freed, physics }: Body) =>
          freed !== null && physics.age - freed.since > years * YEAR;
        const sprung = sprungSince(seed, last, system, grown);
        assert.deepEqual(
          [...masses.keys()].filter((name) => !tided.has(name)),
          grown.bodies
            .filter(({ parent }) => parent === null || starborn(grown.bodies[parent].physics))
            .filter((body) => !riding(body) && !sprung.has(body.name))
            .map((body) => body.name),
          label,
        );
        for (const { name, freed } of grown.bodies.filter(riding)) {
          const host = whole.get(freed?.from ?? "")?.physics;
          const born = host === undefined ? 0 : struckTimeOf(sketched(seed, last), host);
          const isBorn = born <= years * YEAR;
          const what = isBorn ? "circles a planet until freed" : "is there before the blow";
          assert.equal(tided.has(name), isBorn, `${label}, ${name} ${what}`);
        }
        const joined = system.bodies.some(({ name, physics }) =>
          grownSince(physics, whole.get(name)?.physics),
        );
        const dust = (body: (typeof system.bodies)[number]) =>
          body.physics.disks.map(({ depth, grain, height, ...kept }) => ({
            ...kept,
            ...(joined ? {} : { height }),
            dust: body.parent === null || starborn(body.physics) ? 0 : depth * grain,
          }));
        for (const body of system.bodies) {
          const end = whole.get(body.name);
          if (
            end === undefined ||
            tided.has(body.name) ||
            madeAnew(body.physics, end.physics) ||
            grownSince(body.physics, end.physics)
          ) {
            continue;
          }
          const laid = (physics: Physics) => physics.mass + physics.lost;
          const grownTo = laid(body.physics) / laid(end.physics);
          assert.ok(Math.abs(grownTo - 1) < 1e-4, `${label}, ${body.name}`);
          if (body.parent !== null && !starborn(body.physics)) {
            continue;
          }
          assert.deepEqual(dust(body), dust(end), `${label}, ${body.name}`);
          body.physics.disks.forEach((disk, at) => {
            const worn = starborn(body.physics);
            const late = end.physics.disks[at];
            assert.ok(disk.height <= late.height, `${label}, ${body.name}: calmer than it was`);
            const middle = Math.sqrt(disk.inner * disk.outer);
            const wear = wearOf(middle, body.physics.mass, (4.5e9 - years) * YEAR);
            const fall = disk.depth - 1 / (1 / disk.depth + wear);
            const hidden = late.depth === disk.depth && fall < 2 * trimmedOf(disk.depth);
            assert.ok(
              worn ? late.depth < disk.depth || hidden : late.depth === disk.depth,
              `${label}, ${body.name}: ${disk.depth} to ${late.depth}, a fall of ${fall}`,
            );
            const slack = [disk.grain, disk.depth, late.depth].reduce(
              (sum, value) => sum + trimmedOf(value) / value,
              0,
            );
            const grown =
              late.grain > disk.grain ||
              (late.grain === disk.grain && disk.depth / late.depth - 1 < slack);
            assert.ok(worn ? grown : late.grain === disk.grain, label);
          });
        }
      }
      before = masses;
      gas = left;
    }
    late += grown.bodies.length;
  }
  assert.ok(early < late, `${early} bodies at half a million years of ${late} in the end`);
  assert.ok(
    sheets > alone && molten > 10,
    `${sheets} sheets of gas and dust in ${alone} systems, ${molten} molten bodies`,
  );
  assert.ok(
    heavy > 8,
    `${heavy} disks of ${GROWING.length} as heavy as a quarter of a hundredth of a Sun`,
  );
  await t.test(
    "no moon of the young systems lies inside the reach at which its planet tears it",
    () => {
      assert.deepEqual(buried, []);
    },
  );
});

test("a given planet is listed from a twentieth of its mass on, and grows evenly until it is whole", () => {
  const done = 4e7 * YEAR;
  const planet = {
    orbit: ASTRONOMICAL_UNIT,
    mass: EARTH_MASS,
    made: { gas: 0, water: 0 },
    done,
    moons: [],
  };
  const world: World = {
    label: "an Earth whole in 40 million years",
    age: 4.5 * GIGAYEAR,
    layout: { star: { mass: SUN_MASS }, zones: [{ planets: [planet] }] },
  };
  const grownBy = (share: number) =>
    laidAs(world, share * done).bodies[1]?.physics.mass / EARTH_MASS;
  assert.equal(laidAs(world, 0.049 * done).bodies.length, 1);
  for (const share of [0.051, 0.25, 0.5, 0.9]) {
    assert.ok(Math.abs(grownBy(share) / share - 1) < 1e-3, `${grownBy(share)} at ${share}`);
  }
  assert.ok(Math.abs(grownBy(1.01) - 1) < 1e-3, `${grownBy(1.01)} once whole`);
});

const [FIRST_TO_END, LAST_TO_END] = [2.2, 1.9].map((suns) => suns * SUN_MASS);
const DRIED = 0.3 * EARTH_MASS;
const EATEN: World = {
  label: "0.3 Earths with 0.05 of water at 0.4 AU from the lighter of two stars",
  age: 1.05 * starLife(LAST_TO_END),
  layout: {
    star: {
      mass: FIRST_TO_END,
      kin: [{ mass: LAST_TO_END, orbit: 400 * ASTRONOMICAL_UNIT, stretch: 0.2 }],
    },
    zones: [
      { planets: [] },
      {
        planets: [
          { orbit: 0.4 * ASTRONOMICAL_UNIT, mass: DRIED, made: { gas: 0, water: 0.05 }, moons: [] },
        ],
      },
    ],
  },
};

test("a swallowed planet is listed with its mass at the end of the star before", () => {
  const end = starLife(FIRST_TO_END);
  const [listed, ...others] = laidAs(EATEN).bodies.flatMap(({ swallowed }) => swallowed);
  assert.ok(listed !== undefined && others.length === 0, `${others.length} others`);
  const masses = [0.99 * end, 1.001 * end].map(
    (age) => laidAs(EATEN, age).bodies.find(({ name }) => name === listed.name)?.physics.mass,
  );
  assert.deepEqual(masses, [listed.mass, listed.mass], EATEN.label);
  assert.ok(listed.mass < 0.995 * DRIED, `${listed.mass / DRIED} of its mass at birth`);
});

test("a moon of ice alone that boiled away on an orbit of its own is not swallowed where that orbit ends: star-tides.md", () => {
  const { label } = LOOSE_AND_SPENT;
  const readAt = (age: number) => laidAs(LOOSE_AND_SPENT, age * GIGAYEAR).bodies;
  const loose = readAt(9).find(({ freed }) => freed !== null);
  assert.ok(loose !== undefined, `${label}: none is loose`);
  const [, planet, ...left] = readAt(11);
  assert.deepEqual([planet.name, left], [loose.freed?.from, []], label);
  const fallen = readAt(12).flatMap(({ swallowed }) => swallowed.map(({ name }) => name));
  assert.deepEqual(fallen, [planet.name], label);
});

test("the light of the hours before a moon was born takes nothing of it, so what throws its planet sets it free: star-tides.md", () => {
  const [, planet, moon] = laidAs(ICY_BY_DWARF).bodies;
  assert.equal(moon.physics.ice, 1, ICY_BY_DWARF.label);
  assert.equal(moon.freed?.from, planet.name, ICY_BY_DWARF.label);
});

test("nothing befalls a moon before its planet has grown enough to have it: moon-tides.md", async (t) => {
  const ages = [0.5, 0.99, 1.01, 2.9, 3.1, 4].map((age) => age * GIGAYEAR);
  const besides = (world: World) =>
    ages.map((age) =>
      laidAs(world, age)
        .bodies.slice(2)
        .map(({ freed }) => freed !== null),
    );
  await t.test("a throw before it is there leaves no body from nothing", () => {
    assert.deepEqual(besides(THROWN_BEFORE_MOON), [[], [], [], [], [], []]);
  });
  await t.test("a throw once it is there sets it free", () => {
    assert.deepEqual(besides(THROWN_WITH_MOON), [[false], [false], [true], [true], [true], [true]]);
    const { freed } = laidAs(THROWN_WITH_MOON).bodies[2];
    assert.ok(freed !== null && Math.abs(THROWN_WITH_MOON.age - freed.since - COLLIDED) < YEAR);
  });
  await t.test("one inside what the throw left of the hold comes with the growth", () => {
    assert.deepEqual(besides(THROWN_NEAR_MOON), [[], [], [], [], [false], [false]]);
  });
  await t.test("its fall makes a ring as long after it came, whenever that was", () => {
    const wreckAt = (world: World, from: number) => {
      const { disks } = laidAs(world, from + 0.5 * GIGAYEAR).bodies[1].physics;
      assert.equal(disks.length, 1, world.label);
      return 0.5 * GIGAYEAR - disks[0].since;
    };
    const [early, late] = [wreckAt(RINGED_EARLY, 1e7 * YEAR), wreckAt(RINGED_LATE, LATE_WHOLE)];
    assert.ok(early > 0 && Math.abs(late / early - 1) < 0.1, `${early / late}`);
    const before = laidAs(RINGED_LATE, 0.99 * LATE_WHOLE).bodies[1].physics.disks;
    assert.deepEqual(before, []);
  });
});

test("a body laid before the last end walks its past once, and only when asked", () => {
  const [bare, whole] = [1, 2].map((mass) => ({ mass }) as Physics);
  const draft = { physics: bare } as Draft;
  const walks: boolean[] = [];
  const shape = (walked: boolean) => {
    walks.push(walked);
    return walked ? whole : bare;
  };
  layBody(draft, false, shape);
  assert.deepEqual([draft.physics, walks], [bare, [false]]);
  const asked = walkedOf(draft);
  assert.deepEqual([asked(), asked(), walks], [whole, whole, [false, true]]);
  layBody(draft, true, shape);
  assert.deepEqual([draft.physics, walkedOf(draft)(), walks], [whole, whole, [false, true, true]]);
});

test("the air of a cold heavy giant is a thin skin and of a hot light one a deep one", () => {
  const jupiter = scaleHeight({ mass: JUPITER_MASS, radius: 6.9911e7, heat: 125 });
  assert.ok(jupiter > 15e3 && jupiter < 20e3, `Jupiter thins by e every ${jupiter} m`);
  const puffed = { mass: 0.3 * JUPITER_MASS, radius: 8.4e7, heat: 1500 };
  const share = scaleHeight(puffed) / puffed.radius;
  assert.ok(share > 0.01 && share < 0.02, `a hot light giant at ${share} of its radius`);
  assert.ok(scaleHeight({ ...puffed, heat: 750 }) < scaleHeight(puffed));
});
