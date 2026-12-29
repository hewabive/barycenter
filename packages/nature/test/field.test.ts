import assert from "node:assert/strict";
import { test } from "node:test";
import { rimOf } from "../src/disks.ts";
import {
  edgeOf,
  type Field,
  fallOf,
  fieldOf,
  reachOf,
  shieldOf,
  VACUUM,
  windAt,
} from "../src/field.ts";
import type { GivenPlanet } from "../src/given.ts";
import { sulfurOf } from "../src/heat.ts";
import { radiusOf } from "../src/interior.ts";
import {
  ASTRONOMICAL_UNIT,
  balanceHeat,
  DAY,
  dwarfHeat,
  EARTH_MASS,
  fastestOf,
  GIGAYEAR,
  GRAVITY,
  glowOf,
  JUPITER_MASS,
  lifeOf,
  SUN_GLOW,
  SUN_MASS,
  starborn,
  starHeat,
  starStages,
  starTurn,
  YEAR,
  yearOf,
} from "../src/physics.ts";
import { createSystem } from "../src/stub.ts";
import { sketchSystem } from "../src/system.ts";
import type { Body, Physics } from "../src/types.ts";
import { starsAlone } from "./pairs.ts";
import { sketched } from "./systems.ts";
import { FED_PAIR, laidAs, TIGHT_PAIR } from "./worlds.ts";

const GAUSS = 1e-4;
const AGE = 4.567 * GIGAYEAR;
const between = (value: number, least: number, most: number) => value >= least && value <= most;
const near = (value: number, wanted: number, share: number) =>
  Math.abs(value / wanted - 1) <= share;

const blank = {
  lost: 0,
  coldest: 0,
  hottest: 0,
  light: 0,
  air: 0,
  gases: [],
  life: 0,
  orbit: 1.5e11,
  stretch: 0,
  year: 3e7,
  disks: [],
};

function solid(mass: number, iron: number, heat: number, days: number, age = AGE): Physics {
  const shares = { iron, rock: 1 - iron, ice: 0, gas: 0 };
  const radius = radiusOf(mass, shares);
  return { ...blank, mass, radius, ...shares, heat, glow: 0, vigor: 0.5, age, day: days * DAY };
}

function earth(days = 0.99727, age = AGE): Physics {
  const system = createSystem(1);
  const home = system.bodies[system.home].physics;
  const shares = { iron: 0.325, rock: 0.675 - home.ice, ice: home.ice, gas: 0 };
  const radius = radiusOf(EARTH_MASS, shares);
  return { ...home, ...shares, mass: EARTH_MASS, radius, age, day: days * DAY, vigor: 0.5 };
}

function gassy(mass: number, heavy: [number, number, number], inner: number, lit: number): Physics {
  const [iron, rock, ice] = heavy;
  const shares = { iron, rock, ice, gas: 1 - iron - rock - ice };
  const radius = radiusOf(mass, shares, inner, lit);
  const heat = (inner ** 4 + lit ** 4) ** 0.25;
  const glow = glowOf(radius, inner);
  return { ...blank, mass, radius, ...shares, heat, glow, vigor: 0.5, age: AGE, day: 0.42 * DAY };
}

function star(suns: number, age: number, vigor = 0.5): Physics {
  const life = lifeOf(suns * SUN_MASS, age);
  const heat = starHeat(life.glow, life.radius);
  const day = starTurn(suns * SUN_MASS, age, life, 0.5);
  const shares = { iron: 0, rock: 0, ice: 0, gas: 1 };
  return {
    ...blank,
    ...shares,
    mass: life.mass,
    radius: life.radius,
    glow: life.glow,
    heat,
    vigor,
    age,
    day,
  };
}

function found(physics: Physics): Field {
  const field = fieldOf(physics, null);
  assert.ok(field !== null, "a field");
  return field;
}

const sun = star(1, 4.57 * GIGAYEAR);

test("the Earth has its field, a slow Earth a weak one of many poles, and a still core none", () => {
  const field = found(earth());
  assert.equal(field.source, "core");
  assert.equal(field.split, false);
  assert.ok(near(field.moment, 7.71e22, 0.3), `moment ${field.moment}`);
  assert.ok(near(field.surface, 29.8e-6, 0.3), `surface ${field.surface}`);
  assert.ok(field.tilt < (12 * Math.PI) / 180);
  const slow = found(earth(30));
  assert.ok(slow.split && near(slow.moment, field.moment / 20, 0.01), `slow ${slow.moment}`);
  assert.ok(slow.tilt > field.tilt);
  assert.ok(found(earth(0.7, GIGAYEAR)).surface > 10e-6, "a field before the inner core");
  assert.equal(fieldOf(solid(0.815 * EARTH_MASS, 0.325, 737, 243), null), null);
  const sulfur = sulfurOf(balanceHeat(SUN_GLOW, 1.524 * ASTRONOMICAL_UNIT, 0));
  const mars = (age: number) => ({
    ...solid(0.1074 * EARTH_MASS, 0.24, 215, 1.026, age * GIGAYEAR),
    sulfur,
  });
  for (const age of [1, 3, 4.567]) {
    assert.equal(fieldOf(mars(age), null), null, `Mars at ${age}`);
  }
  assert.ok(found(mars(0.2)).surface > 1e-7);
  const mercury = found(solid(0.0553 * EARTH_MASS, 0.74, 440, 58.646));
  assert.ok(mercury.split && between(mercury.moment, 2.8e19, 2.8e20), `Mercury ${mercury.moment}`);
  assert.equal(fieldOf(solid(1e20, 0.3, 200, 1), null), null);
});

test("Jupiter, the ice giants and brown dwarfs have the fields their own heat drives", () => {
  const jupiter = found(gassy(JUPITER_MASS, [0.01, 0.015, 0.015], 107, 110));
  assert.equal(jupiter.source, "metal");
  assert.ok(near(jupiter.surface, 4.177 * GAUSS, 0.3), `Jupiter ${jupiter.surface}`);
  assert.ok(!jupiter.split && jupiter.tilt < (12 * Math.PI) / 180);
  const saturn = found(gassy(5.683e26, [0.03, 0.06, 0.06], 87, 82));
  assert.ok(between(saturn.surface, 0.21 * GAUSS, jupiter.surface), `Saturn ${saturn.surface}`);
  const uranus = found(gassy(8.681e25, [0.05, 0.2, 0.62], 30, 58));
  const neptune = found(gassy(1.024e26, [0.05, 0.2, 0.62], 53, 47));
  assert.deepEqual([uranus.source, uranus.split, neptune.split], ["water", true, true]);
  assert.ok(near(uranus.surface, 0.228 * GAUSS, 0.3), `Uranus ${uranus.surface}`);
  assert.ok(between(neptune.surface, 0.14 * GAUSS, 4 * 0.14 * GAUSS), `Neptune ${neptune.surface}`);
  assert.ok(uranus.tilt > (30 * Math.PI) / 180);
  const hot = found(gassy(JUPITER_MASS, [0.01, 0.015, 0.015], 400, 1500));
  assert.ok(hot.surface > 2 * jupiter.surface, `a hot Jupiter ${hot.surface}`);
  const heat = dwarfHeat(70 * JUPITER_MASS, GIGAYEAR);
  const dwarf = found(gassy(70 * JUPITER_MASS, [0, 0, 0], heat, 0));
  const within = 2 * Math.SQRT2 * dwarf.surface;
  assert.ok(between(within, 1500 * GAUSS, 4000 * GAUSS), `a brown dwarf ${within}`);
});

test("a cool star has a field by how fast it turns, strongest when young", () => {
  const field = found(sun);
  assert.equal(field.source, "shell");
  assert.ok(between(1.38 * field.surface, 1.5 * GAUSS, 3.81 * GAUSS), `large ${field.surface}`);
  assert.ok(between(field.mean, 70 * GAUSS, 160 * GAUSS), `mean ${field.mean}`);
  const early = found(star(1, 0.1 * GIGAYEAR));
  assert.ok(early.surface > 10 * field.surface && early.mean > 5 * field.mean);
  const dwarf = found({ ...star(0.3, 5 * GIGAYEAR), day: 0.5 * DAY });
  assert.ok(near(1.38 * dwarf.surface, 257 * GAUSS, 1e-9), `saturated ${dwarf.surface}`);
  assert.ok(near(dwarf.mean, 2900 * GAUSS, 0.05), `mean ${dwarf.mean}`);
  const giant = fieldOf(star(1, starStages(SUN_MASS)[2] * 0.999), null);
  assert.ok((giant?.surface ?? 0) < field.surface);
});

test("a star not yet settled has a strong dipole while it is stirred all through", () => {
  const young = found(star(1, 1e-3 * GIGAYEAR));
  assert.ok(between(2 * young.surface, 1000 * GAUSS, 1900 * GAUSS), `pole ${young.surface}`);
  assert.ok(between(young.tilt, (10 * Math.PI) / 180, (25 * Math.PI) / 180), `tilt ${young.tilt}`);
  assert.ok(young.mean <= 2900 * GAUSS && !young.split);
  const later = found(star(1, 1e-2 * GIGAYEAR));
  assert.ok(
    later.surface < 0.5 * young.surface && later.tilt > young.tilt,
    `later ${later.surface}`,
  );
  const heavy = found(star(3, 1e-3 * GIGAYEAR, 0.1));
  assert.ok(
    between(2 * heavy.surface, 20 * GAUSS, 300 * GAUSS),
    `a heavy young star ${heavy.surface}`,
  );
});

test("a hot star has a field one time in fourteen, kept from its birth, and a cool one never", () => {
  const draws = Array.from({ length: 2000 }, (_, index) => (index + 0.5) / 2000);
  const hot = draws.map((vigor) => fieldOf(star(3, 0.1 * GIGAYEAR, vigor), null));
  const kept = hot.flatMap((field) => (field === null ? [] : [field]));
  assert.ok(between(kept.length / hot.length, 0.05, 0.1), `share ${kept.length / hot.length}`);
  assert.ok(kept.every(({ source }) => source === "frozen"));
  const swift = draws.map((vigor) =>
    fieldOf({ ...star(3, 0.1 * GIGAYEAR, vigor), day: 0.4 * DAY }, null),
  );
  assert.deepEqual(swift, hot, "no more often, nor stronger, where it turns fast");
  const poles = kept.map(({ surface }) => 2 * surface).sort((left, right) => left - right);
  assert.ok(poles[0] >= 330 * GAUSS && poles[poles.length - 1] <= 18100 * GAUSS);
  assert.ok(between(poles[poles.length >> 1], 1500 * GAUSS, 4000 * GAUSS), `median ${poles[0]}`);
  assert.ok(kept.some(({ tilt }) => tilt > 1) && kept.some(({ tilt }) => tilt < 0.6));
  const cool = draws.slice(0, 200).map((vigor) => found(star(1.2, GIGAYEAR, vigor)));
  assert.ok(cool.every(({ source }) => source === "shell"));
  const swollen = { ...star(3, 0.1 * GIGAYEAR, kept.length > 0 ? 0.00025 : 0), radius: 5e9 };
  const wide = fieldOf({ ...swollen, heat: 4500, day: 300 * DAY }, null);
  assert.ok(wide !== null && wide.surface < 1000 * GAUSS);
});

test("what a star leaves keeps a field or none: white dwarfs, neutron stars, black holes", () => {
  const draws = Array.from({ length: 1000 }, (_, index) => (index + 0.5) / 1000);
  const ends = (suns: number, after: number, vigor: number) =>
    star(suns, starStages(suns * SUN_MASS)[4] + after * GIGAYEAR, vigor);
  const share = (suns: number, after: number) =>
    draws.filter((vigor) => fieldOf(ends(suns, after, vigor), null) !== null).length / draws.length;
  assert.ok(between(share(1, 5), 0.14, 0.22), `old light dwarfs ${share(1, 5)}`);
  assert.ok(between(share(1, 0.1), 0.01, 0.05), `young light dwarfs ${share(1, 0.1)}`);
  assert.ok(share(7, 0.1) > 0.8, `heavy dwarfs ${share(7, 0.1)}`);
  const fields = draws.flatMap((vigor) => fieldOf(ends(1, 5, vigor), null) ?? []);
  assert.ok(fields.every(({ mean }) => between(mean, 4e4 * GAUSS, 3e8 * GAUSS)));
  const pulsar = found(ends(10, 0.01, 0.5));
  assert.ok(near(pulsar.surface, 4.47e12 * GAUSS, 0.01), `pulsar ${pulsar.surface}`);
  assert.equal(fieldOf(ends(30, 0.01, 0.5), null), null);
});

test("the wind of a star presses as measured at the Earth and holds a field in", () => {
  const press = windAt(sun, ASTRONOMICAL_UNIT);
  assert.ok(between(press, 1.5e-9, 2.7e-9), `wind ${press}`);
  assert.ok(near(windAt(sun, 2 * ASTRONOMICAL_UNIT), press / 4, 1e-9));
  assert.ok(windAt(star(1, 0.1 * GIGAYEAR), ASTRONOMICAL_UNIT) > 5 * press);
  assert.equal(windAt(star(1, starStages(SUN_MASS)[4] + GIGAYEAR), ASTRONOMICAL_UNIT), 0);
  const home = earth();
  assert.ok(between(reachOf(found(home), home.radius, press) / home.radius, 9, 12));
  const dipole = (surface: number): Field => ({ ...found(home), surface });
  const mercury = reachOf(dipole(190e-9), 1, windAt(sun, 0.387 * ASTRONOMICAL_UNIT));
  assert.ok(between(mercury, 1.2, 1.6), `Mercury ${mercury}`);
  const jupiter = reachOf(dipole(4.177 * GAUSS), 1, windAt(sun, 5.2 * ASTRONOMICAL_UNIT));
  assert.ok(between(jupiter, 35, 63), `Jupiter ${jupiter}`);
  const ganymede = reachOf(dipole(719e-9), 1, 124e-9 ** 2 / (2 * VACUUM));
  assert.ok(between(ganymede, 2, 2.6), `Ganymede ${ganymede}`);
  assert.equal(reachOf(dipole(1e-12), 1, press), 1);
});

test("every body of a made system has a field that can be reckoned, and moons lie inside their planet's", () => {
  let shielded = 0;
  for (let seed = 1; seed <= 60; seed++) {
    const system = sketched(seed, { star: null });
    for (const body of system.bodies) {
      const { field, press, reach, inside: host } = shieldOf(system, body.id);
      const label = `${seed} ${body.name}`;
      if (field === null) {
        assert.ok(reach === 0 || starborn(body.physics) || body.parent === null, label);
        continue;
      }
      assert.ok(field.surface > 0 && Number.isFinite(field.moment + field.mean), label);
      assert.ok(between(field.tilt, 0, Math.PI / 2) && field.mean >= field.surface, label);
      assert.ok(press >= 0 && reach >= body.physics.radius, `${label} reach ${reach}`);
      if (host !== null) {
        assert.equal(host, body.parent, label);
      }
      shielded += Number.isFinite(reach) ? 1 : 0;
    }
  }
  assert.ok(shielded > 100, `${shielded}`);
});

test("a moon as near a Jupiter as Ganymede lies inside its field, and a body alone at that place in the wind of the star", () => {
  const moon = { mass: 1.48e23, orbit: 1.07e9 };
  const orbit = 5.2 * ASTRONOMICAL_UNIT;
  const jupiter = { mass: JUPITER_MASS, orbit, made: { gas: 0.95 }, moons: [moon] };
  const lone = { ...moon, orbit, moons: [] };
  const layoutOf = (planet: GivenPlanet) => ({
    star: { mass: SUN_MASS },
    zones: [{ planets: [planet] }],
  });
  const [near, far] = [jupiter, lone].map((planet) => {
    const system = sketchSystem(1, { star: null, age: AGE, layout: layoutOf(planet) });
    const { id } = system.bodies[system.bodies.length - 1];
    return { ...shieldOf(system, id), parent: system.bodies[id].parent };
  });
  assert.ok(near.inside !== null && near.inside === near.parent && near.press > 0);
  assert.equal(far.inside, null);
});

interface Turning {
  suns: number;
  days: number;
  edge: number;
  share: number;
  pace: number;
  dust: number;
  wall: number;
}

let turning: Turning[] | null = null;

function turningStars(): Turning[] {
  const age = 2e-3 * GIGAYEAR;
  return Array.from({ length: 160 }, (_, seed) =>
    sketchSystem(seed + 1, { star: null, age, layout: starsAlone(seed + 1, age) }),
  ).flatMap(({ bodies }) =>
    bodies.flatMap((body) => {
      const { mass, radius, day, glow, disks } = body.physics;
      const fed = starborn(body.physics) ? fallOf(body, bodies) : null;
      const share = (2 * Math.PI) / day / fastestOf(mass, radius);
      return fed !== null
        ? [
            {
              suns: mass / SUN_MASS,
              days: day / DAY,
              edge: fed.edge / radius,
              share,
              pace: yearOf(fed.edge, mass) / day,
              dust: (disks[0]?.inner ?? Number.POSITIVE_INFINITY) / fed.edge,
              wall: rimOf(glow) / fed.edge,
            },
          ]
        : [];
    }),
  );
}

function turningOf(least: number, most: number): { count: number; middle: number } {
  turning ??= turningStars();
  const days = turning
    .filter(({ suns }) => suns > least && suns <= most)
    .map((star) => star.days)
    .sort((left, right) => left - right);
  return { count: days.length, middle: days[days.length >> 1] };
}

test("the field of a young star stops its disk, and the gas falls in from there", () => {
  const young = (suns: number, age: number, seed = 256) =>
    sketchSystem(seed, { star: suns * SUN_MASS, age: age * GIGAYEAR }).bodies;
  const alone = (bodies: Body[]) => fallOf(bodies[0], bodies);
  const system = young(1, 5e-4, 288);
  const star = system[0];
  const fall = alone(system);
  assert.ok(fall !== null);
  const { mass, radius, day } = star.physics;
  assert.ok(between((fall.rate * YEAR) / SUN_MASS, 10 ** -8.21, 10 ** -6.67), `rate ${fall.rate}`);
  assert.ok(between(fall.edge / radius, 3, 9), `edge ${fall.edge / radius}`);
  const pace = yearOf(fall.edge, mass) / day;
  assert.ok(pace < 1 + 1e-4, `its edge goes round in ${pace} of its day`);
  assert.ok(between(day / DAY, 3, 10), `day ${day / DAY}`);
  assert.equal(young(1, 1e-3, 288)[0].physics.day, day, "a disk holds the first day of its star");
  const landed = ((GRAVITY * mass * fall.rate) / radius) * (1 - radius / fall.edge);
  assert.ok(
    near(fall.light, landed, 1e-9),
    `light ${fall.light / SUN_GLOW} of ${landed / SUN_GLOW}`,
  );
  assert.ok(between(fall.speed, 2e5, 4e5) && between(fall.spots, 0.001, 0.1), `${fall.spots}`);
  assert.equal(alone(young(1, 0.05)), null);
  assert.equal(alone(sketched(1, { star: null }).bodies), null);
  const heavy = young(3, 1.5e-3, 53)[0];
  const landing = alone(young(3, 1.5e-3, 53));
  assert.ok(landing !== null && landing.edge === heavy.physics.radius && landing.speed === 0);
  assert.ok(heavy.physics.day < 3 * DAY, "a star that cannot hold its disk off keeps its day");
  const { count, middle } = turningOf(0, 1);
  assert.ok(count > 20 && between(middle, 3, 10), `${count} stars, ${middle} days`);
});

test("no star that takes in gas turns faster than it holds together, nor holds its disk off beyond the orbit of its day", () => {
  turning ??= turningStars();
  assert.ok(
    turning.some(({ pace }) => pace > 1 - 1e-4),
    "the day of a star ends one disk",
  );
  assert.ok(
    turning.some(({ pace }) => pace < 1 - 1e-3),
    "the field of a star ends another",
  );
  for (const { suns, edge, share, pace } of turning) {
    assert.ok(share < 1 + 1e-4, `${suns} Suns: ${share}`);
    assert.ok(
      pace < 1 + 1e-4,
      `${suns} Suns: its edge at ${edge} goes round in ${pace} of its day`,
    );
  }
});

test("the disk of a star that takes in gas begins at the farther of its wall of dust and the edge its field holds", () => {
  turning ??= turningStars();
  const own = turning.filter(({ dust }) => Number.isFinite(dust));
  const held = own.filter(({ wall }) => wall < 1 - 1e-3);
  assert.ok(held.length > 5 && own.length > held.length + 20, `${held.length} of ${own.length}`);
  for (const { suns, dust, wall } of own) {
    const least = (1 - 1e-4) * Math.max(1, wall);
    assert.ok(dust > least, `${suns} Suns: ${dust} of its edge, wall ${wall}`);
  }
  assert.ok(held.some(({ dust }) => dust < 1 + 1e-4));
});

test("the less gas falls in, the farther off a field holds it, out to the orbit of the day of its star", () => {
  const { physics } = sketchSystem(2, { star: 0.2 * SUN_MASS, age: 3e-4 * GIGAYEAR }).bodies[0];
  const open = Number.POSITIVE_INFINITY;
  const edges = [1e-7, 1e-8, 1e-9, 1e-12, 0].map((rate) =>
    edgeOf(physics, { rate: (rate * SUN_MASS) / YEAR, room: open }),
  );
  assert.ok(edges.every((edge, at) => at === 0 || edge >= edges[at - 1]) && edges[0] < edges[2]);
  assert.ok(near(yearOf(edges[4], physics.mass), physics.day, 1e-9) && edges[3] === edges[4]);
  assert.equal(edgeOf(physics, { rate: 0, room: 3 * physics.radius }), 3 * physics.radius);
  const bare = { ...physics, mass: 0.05 * SUN_MASS };
  assert.equal(edgeOf(bare, { rate: 0, room: open }), bare.radius, "a brown dwarf holds none off");
});

test("rubble left without gas begins where its star lets it, within the orbit that would hold gas off", () => {
  const age = 0.01 * GIGAYEAR;
  const inside = [1, 2, 3, 4, 5, 6, 7, 8].flatMap((seed) => {
    const layout = starsAlone(seed, age);
    const { bodies } = sketchSystem(seed, { star: null, age, layout });
    const { disks, glow, radius } = bodies[0].physics;
    const held = edgeOf(bodies[0].physics, { rate: 0, room: Number.POSITIVE_INFINITY });
    if (bodies.length > 1 || disks.length === 0 || disks[0].gas > 0) {
      return [];
    }
    const wall = Math.max(rimOf(glow), 4 * radius);
    assert.ok(near(disks[0].inner, wall, 1e-4), `${seed}: ${disks[0].inner / wall}`);
    return held > 1.1 * wall ? [seed] : [];
  });
  assert.ok(inside.length > 0, "a star whose field would hold gas off farther out");
});

test("the middle young star over a Sun with a disk turns in over 2.5 days, as Venuti and others find in NGC 2264", () => {
  for (const [least, most] of [
    [1, 1.4],
    [1.4, 4],
  ]) {
    const { count, middle } = turningOf(least, most);
    assert.ok(count > 10 && middle > 2.5, `${least} to ${most} Suns: ${count}, ${middle} days`);
  }
});

test("both stars of a pair take gas from the disk around them, the lighter more", () => {
  const pair = laidAs(FED_PAIR).bodies;
  const [heavy, light] = pair.filter((body) => starborn(body.physics));
  const [one, two] = [fallOf(heavy, pair), fallOf(light, pair)];
  assert.ok(one !== null && two !== null);
  const ratio = light.physics.mass / heavy.physics.mass;
  assert.ok(near(two.rate / one.rate, 1 / (0.1 + 0.9 * ratio), 1e-9), `${two.rate / one.rate}`);
  const tight = laidAs(TIGHT_PAIR).bodies;
  const stars = tight.filter((body) => starborn(body.physics));
  assert.equal(stars.length, 2);
  for (const star of stars) {
    const fall = fallOf(star, tight);
    assert.ok(fall !== null && fall.edge === star.physics.radius, star.name);
    assert.ok(fall.edge < stars[1].physics.orbit, star.name);
  }
});
