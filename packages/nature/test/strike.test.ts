import assert from "node:assert/strict";
import { test } from "node:test";
import { fullOf, rateOf } from "../src/figure.ts";
import { type Blow, blowBy } from "../src/history.ts";
import { ASTRONOMICAL_UNIT, DAY, EARTH_MASS, EARTH_RADIUS, GRAVITY, HOUR } from "../src/physics.ts";
import { createRandom } from "../src/random.ts";
import {
  diskOf,
  drawStrike,
  drawStruck,
  INTACT_MOST,
  isolationOf,
  LAID,
  LARGE_MOST,
  layingOrbit,
  mergingPace,
  passedOf,
  type Strike,
  stirredSpin,
  strikeOf,
  unitOf,
  vaporOf,
} from "../src/strike.ts";
import type { Vector } from "../src/types.ts";
import { add, cross, lengthOf, scale } from "../src/vector.ts";

const MOON_MASS = 7.342e22;
const EARTH_MOON = 3.5e34;
const STILL = { x: 0, y: 0, z: 0 };

interface Hit {
  mass: number;
  radius: number;
  share: number;
  graze: number;
  pace: number;
  icy?: boolean;
  turning?: number;
  luck?: number;
}

const earth = { mass: EARTH_MASS, radius: EARTH_RADIUS };
const pluto = { mass: 1.46e22, radius: 1.2e6, icy: true, turning: 0.31 };

const hit = ({ mass, radius, share, graze, pace, ...rest }: Hit): Strike => {
  const [target, impactor] = [1 - share, share].map((part) => ({
    mass: part * mass,
    radius: Math.cbrt(part) * radius,
    spin: STILL,
  }));
  const apart = target.radius + impactor.radius;
  const swift = pace * Math.sqrt((2 * GRAVITY * mass) / apart);
  return {
    target,
    impactor,
    offset: { x: 0, y: 0, z: apart },
    rate: { x: swift * graze, y: 0, z: -swift * Math.sqrt(1 - graze ** 2) },
    radius,
    turning: 0.33,
    icy: false,
    luck: 0.5,
    ...rest,
  };
};

const broughtBy = ({ target, impactor, offset, rate }: Strike) =>
  scale(cross(offset, rate), (target.mass * impactor.mass) / (target.mass + impactor.mass));

const diskFor = (share: number, graze: number) =>
  diskOf(share, graze, Math.cbrt(1 - share), Math.cbrt(share));

const mean = (values: number[]) =>
  Math.exp(values.reduce((sum, value) => sum + Math.log(value), 0) / values.length);

const squared = (values: number[]) =>
  Math.sqrt(values.reduce((sum, value) => sum + value ** 2, 0) / values.length);

const NAKAJIMA: [icy: boolean, earths: number, share: number, disk: number, vapor: number][] = [
  [false, 1, 0.13, 0.014, 0.348],
  [false, 1, 0.13, 0.014, 0.372],
  [false, 2, 0.13, 0.011, 0.49],
  [false, 2.9, 0.13, 0.015, 0.801],
  [false, 4, 0.13, 0.014, 0.718],
  [false, 5, 0.13, 0.016, 0.885],
  [false, 6, 0.13, 0.016, 0.969],
  [false, 1, 0.3, 0.057, 0.485],
  [false, 2, 0.3, 0.065, 0.705],
  [false, 3, 0.3, 0.071, 0.847],
  [false, 4, 0.3, 0.08, 0.955],
  [false, 5, 0.3, 0.084, 0.978],
  [false, 6, 0.3, 0.086, 0.996],
  [false, 1, 0.45, 0.092, 0.587],
  [false, 2, 0.45, 0.11, 0.841],
  [false, 3, 0.45, 0.105, 0.888],
  [false, 4, 0.45, 0.115, 0.906],
  [false, 5, 0.45, 0.126, 0.986],
  [false, 6, 0.45, 0.129, 0.997],
  [true, 1, 0.13, 0.02, 1],
  [true, 1, 0.13, 0.025, 0.999],
  [true, 0.1, 0.13, 0.027, 0.233],
  [true, 0.5, 0.13, 0.018, 0.926],
  [true, 0.1, 0.3, 0.075, 0.35],
  [true, 0.5, 0.3, 0.061, 0.876],
  [true, 1, 0.3, 0.076, 0.955],
  [true, 0.1, 0.45, 0.092, 0.411],
  [true, 0.5, 0.45, 0.11, 0.965],
  [true, 1, 0.45, 0.095, 0.998],
];

test("the disk of an impact and its vapor are those of the runs of Nakajima and others", () => {
  for (const kind of [false, true]) {
    const runs = NAKAJIMA.filter(([icy]) => icy === kind);
    const ratios = runs.map(([, , share, disk]) => (disk * (1 - share)) / diskFor(share, 0.75));
    assert.ok(Math.min(...ratios) > 0.45 && Math.max(...ratios) < 1.35, `${ratios}`);
    assert.ok(Math.abs(mean(ratios) / (kind ? 0.95 : 0.84) - 1) < 0.02, `${mean(ratios)}`);
    for (const [icy, earths, share, , vapor] of runs) {
      const found = vaporOf(earths * EARTH_MASS, share, icy);
      assert.ok(
        Math.abs(found - vapor) < (icy && earths === 0.5 ? 0.21 : 0.13),
        `${vapor} ${found}`,
      );
    }
  }
});

test("the disk of an impact is within a factor of two of the runs of Canup and of Mars", () => {
  for (const [share, graze, moons] of [
    [0.13, 0.7, 1.75],
    [0.11, 0.7, 1.13],
    [0.13, 0.65, 1.28],
    [0.11, 0.7, 1.22],
    [0.13, 0.73, 1.52],
  ]) {
    const ratio = (diskFor(share, graze) * EARTH_MASS) / (moons * 7.35e22);
    assert.ok(ratio > 0.5 && ratio < 1.2, `${share} ${graze} ${ratio}`);
  }
  for (const [share, disk] of [
    [0.026, 7.8e-4],
    [0.03, 9e-4],
  ]) {
    const ratio = diskFor(share, Math.SQRT1_2) / disk;
    assert.ok(ratio > 0.5 && ratio < 2, `${share} ${ratio}`);
  }
  assert.equal(passedOf(0, 0.9, 0.4), 0);
  assert.ok(Math.abs(passedOf(1, 0.9, 0.4) - 1) < 1e-9);
});

test("two bodies merge below the pace of Genda, Kokubo and Ida and part above it", () => {
  assert.ok(Math.abs(mergingPace(0.5, 0) - 2.94) < 1e-9);
  assert.ok(Math.abs(mergingPace(0.5, 1) - 1.08) < 1e-9);
  assert.ok(Math.abs(mergingPace(0.1, 0) - (2.43 * 0.64 - 0.0408 * 0.64 + 2.94)) < 1e-9);
  const slow = strikeOf(hit({ ...earth, share: 0.3, graze: 0.8, pace: 1.1 }));
  const fast = strikeOf(hit({ ...earth, share: 0.3, graze: 0.8, pace: 1.13 }));
  assert.ok(slow.merged && slow.moon !== null);
  assert.ok(!fast.merged && fast.moon === null && fast.mass === 0.7 * EARTH_MASS);
});

test("an impact keeps its mass and its momentum, and leaves no more spin than a figure holds", () => {
  const random = createRandom(35);
  let merged = 0;
  let flung = 0;
  let moons = 0;
  for (let draw = 0; draw < 4000; draw++) {
    const mass = EARTH_MASS * 10 ** (-4 + 5 * random.next());
    const radius = EARTH_RADIUS * Math.cbrt(mass / EARTH_MASS);
    const body = { mass, radius, turning: 0.3 + 0.08 * random.next() };
    const strike = drawStrike(random, {
      ...body,
      icy: random.next() < 0.5,
      calm: random.next() < 0.3,
      spin: stirredSpin(random, body),
    });
    const struck = strikeOf(strike);
    if (!struck.merged) {
      continue;
    }
    const { moon, escaped } = struck;
    const before = add(broughtBy(strike), strike.target.spin, strike.impactor.spin);
    const after = add(struck.spin, escaped.spin, moon?.spin ?? STILL);
    const off = lengthOf(add(before, scale(after, -1))) / lengthOf(before);
    assert.ok(off < 1e-9, `${off}`);
    const left = struck.mass + escaped.mass + (moon?.mass ?? 0);
    assert.ok(Math.abs(left / mass - 1) < 1e-9, `${left / mass}`);
    const store = lengthOf(struck.spin) / unitOf({ mass: struck.mass, radius });
    assert.ok(store <= fullOf(body.turning) * (1 + 1e-9), `${store}`);
    if (moon !== null) {
      const round = Math.sqrt(GRAVITY * (moon.mass + struck.mass) * moon.orbit);
      const swung = ((moon.mass * struck.mass) / (moon.mass + struck.mass)) * round;
      assert.ok(Math.abs(lengthOf(moon.spin) / swung - 1) < 1e-9);
    }
    merged += 1;
    flung += escaped.mass > 0.03 * mass ? 1 : 0;
    moons += moon === null ? 0 : 1;
  }
  assert.ok(merged > 2000 && flung > 100 && moons > 1200, `${merged} ${flung} ${moons}`);
});

test("the impact that made the Moon leaves a moon of a third to a half of it, as published disks do", () => {
  for (const [share, graze, momentum, moons] of [
    [0.13, 0.7, 1.16, 0.35],
    [0.13, 0.75, 1.25, 0.47],
    [0.2, 0.75, 1.8, 0.66],
    [0.45, 0.75, 2.84, 1.19],
  ]) {
    const strike = hit({ ...earth, share, graze, pace: 1 });
    const { moon, spin, mass } = strikeOf(strike);
    assert.ok(moon !== null);
    const brought = lengthOf(broughtBy(strike)) / EARTH_MOON;
    assert.ok(Math.abs(brought / momentum - 1) < 0.01, `${brought}`);
    assert.ok(Math.abs(moon.mass / MOON_MASS / moons - 1) < 0.02, `${moon.mass / MOON_MASS}`);
    assert.ok(Math.abs(moon.orbit / EARTH_RADIUS - 6.27) < 0.01);
    const rate = rateOf(lengthOf(spin) / unitOf({ ...earth, mass }), 0.33);
    const day = (2 * Math.PI) / (rate * Math.sqrt((GRAVITY * mass) / EARTH_RADIUS ** 3));
    assert.ok(day > 2.2 * HOUR && day < 4.2 * HOUR, `${day / HOUR}`);
  }
  assert.deepEqual(LAID, { share: 0.4, reach: 2.15 });
  assert.ok(Math.abs(layingOrbit(EARTH_MASS, EARTH_RADIUS, false) / EARTH_RADIUS - 6.27) < 0.01);
});

test("small icy bodies keep a whole moon of a grazing impact, as Pluto and Charon", () => {
  const shareOf = (graze: number, share: number, pace: number, luck: number) => {
    const struck = strikeOf(hit({ ...pluto, share, graze, pace, luck }));
    assert.ok(struck.merged && struck.moon?.whole);
    return { share: struck.moon.mass / struck.mass, reach: struck.moon.orbit / pluto.radius };
  };
  for (const luck of [0, 0.5, 1]) {
    const grazing = shareOf(0.95, 0.4, 1, luck);
    assert.ok(grazing.share > 0.0439 && grazing.share < 0.1631 && grazing.reach === 5);
    const steeper = shareOf(0.8, 0.4, 1, luck);
    assert.ok(steeper.share > 0.99e-3 && steeper.share < 0.101 && steeper.reach === 5);
  }
  const caught = shareOf(0.91, 0.3, 1.06, 0.5);
  assert.ok(Math.abs(caught.share - 0.3 / 0.7) < 1e-9 && caught.reach === 2.7);
  const disk = strikeOf(hit({ ...pluto, share: 0.3, graze: 0.6, pace: 1 }));
  assert.ok(disk.moon !== null && disk.moon.mass < 0.02 * disk.mass && !disk.moon.whole);
  assert.ok(Math.abs(INTACT_MOST / 6e22 - 1) < 0.01, "the heaviest body that was simulated");
  const wide = hit({
    ...pluto,
    mass: 1.2 * INTACT_MOST,
    radius: 2.1e6,
    share: 0.4,
    graze: 0.95,
    pace: 1,
  });
  const left = strikeOf(wide);
  assert.ok(left.moon !== null && left.moon.mass < 0.04 * left.mass && !left.moon.whole);
  assert.equal(left.moon.orbit, layingOrbit(1.2 * INTACT_MOST, 2.1e6, true));
  const charon = hit({ ...pluto, share: 0.45, graze: 0.95, pace: 1, luck: 0.78 });
  const { moon, spin, mass } = strikeOf(charon);
  assert.ok(moon !== null && Math.abs(moon.mass / mass / 0.122 - 1) < 0.02);
  const brought = lengthOf(broughtBy(charon)) / unitOf(pluto);
  assert.ok(brought > 0.3 && brought < 0.5, `${brought}`);
  const rate = rateOf(lengthOf(spin) / unitOf({ ...pluto, mass }), 0.31);
  const day = (2 * Math.PI) / (rate * Math.sqrt((GRAVITY * mass) / pluto.radius ** 3));
  assert.ok(day > 3 * HOUR && day < DAY, `${day / HOUR}`);
});

test("an impact above six Earths of rock or one of ice leaves no moon, and rock leaves no pair", () => {
  const random = createRandom(8);
  let moons = 0;
  let most = 0;
  for (const icy of [false, true]) {
    const limit = LARGE_MOST[icy ? "ice" : "rock"];
    for (let draw = 0; draw < 1500; draw++) {
      const mass = limit * 10 ** (1 - 3 * random.next());
      const body = { mass, radius: EARTH_RADIUS * Math.cbrt(mass / EARTH_MASS), turning: 0.33 };
      const spin = stirredSpin(random, body);
      const { moon, mass: left } = drawStruck(random, { ...body, icy, calm: false, spin });
      assert.ok(moon === null || mass < limit, `${mass / limit}`);
      moons += moon === null ? 0 : 1;
      most = icy ? most : Math.max(most, (moon?.mass ?? 0) / left);
    }
  }
  assert.ok(moons > 1000 && most > 0.02 && most < 0.06, `${moons} ${most}`);
});

test("impacts are drawn as fast and as steep as perfect accretion has them, and merge as often", () => {
  const random = createRandom(10);
  const body = { ...earth, turning: 0.4, icy: false, calm: false, spin: STILL };
  const drawn = Array.from({ length: 20000 }, () => drawStrike(random, body));
  const read = drawn.map((strike) => {
    const { target, impactor, offset, rate } = strike;
    const apart = lengthOf(offset);
    const share = impactor.mass / (target.mass + impactor.mass);
    return {
      strike,
      share,
      graze: lengthOf(cross(offset, rate)) / (apart * lengthOf(rate)),
      pace: lengthOf(rate) / Math.sqrt((2 * GRAVITY * EARTH_MASS) / apart),
      odd: share * (1 - share) * Math.sqrt(Math.cbrt(share) + Math.cbrt(1 - share)),
    };
  });
  assert.ok(Math.abs(squared(read.map(({ graze }) => graze)) - Math.SQRT1_2) < 0.01);
  assert.ok(Math.abs(squared(read.map(({ pace }) => pace)) - 1.4) < 0.02);
  const merged = read.filter(({ share, graze, pace }) => pace <= mergingPace(share, graze));
  assert.ok(Math.abs(merged.length / read.length - 0.47) < 0.02, `${merged.length}`);
  assert.ok(Math.abs(squared(merged.map(({ graze }) => graze)) - 0.56) < 0.02);
  assert.ok(Math.abs(squared(merged.map(({ pace }) => pace)) - 1.24) < 0.02);
  assert.ok(Math.abs(squared(merged.map(({ odd }) => odd)) - 0.19) < 0.01);
  for (const { strike, graze, pace, odd } of merged.slice(0, 200)) {
    const brought = lengthOf(broughtBy(strike)) / unitOf(earth);
    assert.ok(Math.abs(brought / (Math.SQRT2 * odd * graze * pace) - 1) < 1e-9);
  }
  const one = squared(
    merged.map(({ strike }) => lengthOf(broughtBy(strike)) / unitOf(earth) / 0.4),
  );
  const stirred = Array.from(
    { length: 20000 },
    () => lengthOf(stirredSpin(random, body)) / unitOf(earth) / 0.4,
  );
  assert.ok(Math.abs(squared(stirred) - 0.374) < 0.01, `${squared(stirred)}`);
  assert.ok(one > 0.4 && one < 0.47, `${one}`);
  const published = (Math.SQRT2 / 0.4) * 0.24 * 0.62 * 1.19;
  assert.ok(Math.abs(published / (2 / 3.3) - 1) < 0.04, `${published}`);
  assert.ok(Math.abs(Math.hypot(2 / 3.3, squared(stirred)) / (2.35 / 3.3) - 1) < 0.01);
});

const leanOf = (spin: Vector) => Math.acos(spin.z / lengthOf(spin));

const blowOf = (whole: number, share: number, fast: number): Blow => {
  const mass = share * whole;
  return { mass, whole, speed: fast, heat: 0.5 * mass * (1 - share) * fast ** 2 };
};

test("the blows a planet was told merge however fast, and those from all sides leave its axis any way", () => {
  const random = createRandom(21);
  const leans = Array.from({ length: 4000 }, () => {
    let spin = stirredSpin(random, {
      mass: 0.2 * EARTH_MASS,
      radius: EARTH_RADIUS * Math.cbrt(0.2),
      turning: 0.33,
    });
    for (const [part, share, fast] of [
      [0.4, 0.5, 0],
      [0.6, 1 / 3, 5e3],
      [1, 0.4, 6e4],
    ]) {
      const mass = part * EARTH_MASS;
      const body = { mass, radius: EARTH_RADIUS * Math.cbrt(part), turning: 0.33 };
      const struck = drawStruck(
        random,
        { ...body, icy: false, calm: false, spin },
        () => true,
        blowOf(mass, share, fast),
      );
      const lost = struck.escaped.mass + (struck.moon?.mass ?? 0);
      assert.ok(Math.abs((struck.mass + lost) / mass - 1) < 1e-9);
      spin = struck.spin;
    }
    return leanOf(spin);
  });
  const under = leans.filter((lean) => lean < 0.45).length / leans.length;
  const back = leans.filter((lean) => lean > Math.PI / 2).length / leans.length;
  assert.ok(Math.abs(under - 0.05) < 0.012, `${under} lean under 0.45`);
  assert.ok(Math.abs(back - 0.5) < 0.03, `${back} turn backward`);
});

test("two whose fall onto each other lent their orbits its energy strike no slower than two that circle in touch", () => {
  const random = createRandom(7);
  const mass = 1.2 * EARTH_MASS;
  const body = { mass, radius: EARTH_RADIUS * Math.cbrt(1.2), turning: 0.33 };
  const leaving = Math.sqrt((GRAVITY * mass) / (body.radius * Math.cbrt(0.5)));
  const fall = 0.125 * mass * leaving ** 2;
  for (const lent of [0, 0.3, 0.5, 0.9, 1]) {
    const blow = blowBy(mass / 2, mass, leaving * Math.sqrt(1 - lent), -lent * fall);
    const pace = Math.sqrt(Math.max(0.5, 1 - lent));
    assert.ok(Math.abs(blow.speed / leaving - pace) < 1e-12, `${lent} lent`);
    assert.ok(Math.abs(blow.heat / fall + Math.min(0.5, lent)) < 1e-12, `${lent} lent`);
    const spin = stirredSpin(random, body);
    const struck = drawStruck(random, { ...body, icy: false, calm: false, spin }, () => true, blow);
    assert.ok(Number.isFinite(leanOf(struck.spin)) && struck.energy > 0, `${lent} lent`);
  }
});

test("they strike no slower than that at any width the planet has when its spin is reckoned, and leave it a spin", () => {
  const random = createRandom(7);
  const mass = 25 * EARTH_MASS;
  const least = 4 * EARTH_RADIUS;
  for (const share of [0.02, 0.186, 0.5]) {
    const reach = least * (Math.cbrt(share) + Math.cbrt(1 - share));
    const leaving = Math.sqrt((2 * GRAVITY * mass) / reach);
    const fall = 0.5 * share * (1 - share) * mass * leaving ** 2;
    for (const lent of [0, 0.3, 0.5, 1]) {
      const blow = blowBy(share * mass, mass, leaving * Math.sqrt(1 - lent), -lent * fall);
      for (const wide of [1, 1.5, 2.1, 5]) {
        const body = { mass, radius: wide * least, turning: 0.25, icy: true, calm: false };
        const spin = stirredSpin(random, body);
        const strike = drawStrike(random, { ...body, spin }, blow);
        const apart = lengthOf(strike.offset);
        const pace = lengthOf(strike.rate) / Math.sqrt((2 * GRAVITY * mass) / apart);
        const told = `${share} of it, ${lent} lent, ${wide} times as wide: ${pace}`;
        const own = Math.sqrt(Math.max(0.5, 1 - Math.min(0.5, lent) * wide));
        assert.ok(Math.abs(pace / own - 1) < 1e-9, told);
        const struck = drawStruck(random, { ...body, spin }, () => true, blow);
        assert.ok(Number.isFinite(leanOf(struck.spin)) && struck.energy > 0, told);
      }
    }
  }
});

test("one Earth can lay an upright Uranus on its side, and a hundredth of it cannot", () => {
  const random = createRandom(98);
  const uranus = { mass: 14.54 * EARTH_MASS, radius: 2.5362e7, turning: 0.23 };
  const rate = (2 * Math.PI) / (17.24 * HOUR);
  const upright = { x: 0, y: 0, z: 0.23 * uranus.mass * uranus.radius ** 2 * rate };
  const leaned = (share: number) =>
    Array.from({ length: 1000 }, () => {
      const body = { ...uranus, icy: true, calm: false, spin: upright };
      return leanOf(drawStruck(random, body, () => true, blowOf(uranus.mass, share, 0)).spin);
    }).sort((one, two) => one - two);
  const heavy = leaned(1 / 14.54);
  const light = leaned(0.01 / 14.54);
  const aside = heavy.filter((lean) => lean > (80 * Math.PI) / 180).length / heavy.length;
  assert.ok(aside > 0.2 && aside < 0.6, `${aside} lean past 80 degrees`);
  assert.ok(light[999] < (3 * Math.PI) / 180, `${light[999]}`);
});

test("an embryo is a sixth of an Earth at 1 AU and heavier farther out", () => {
  assert.ok(Math.abs(isolationOf(ASTRONOMICAL_UNIT) / EARTH_MASS - 0.16) < 1e-12);
  assert.ok(Math.abs(isolationOf(16 * ASTRONOMICAL_UNIT) / EARTH_MASS - 1.28) < 1e-9);
});
