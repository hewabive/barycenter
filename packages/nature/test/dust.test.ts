import assert from "node:assert/strict";
import { test } from "node:test";
import { ALUMINIUM } from "../src/aluminium.ts";
import { cloudOf, TURN } from "../src/cloud.ts";
import { TURBULENCE } from "../src/disks.ts";
import {
  basePullOf,
  CLUMPING,
  clumpOf,
  type Dust,
  drawnGapOf,
  dustOf,
  type Falling,
  GAPS,
  gapOf,
  gappedOf,
  KINDS,
  leastHeldBy,
  liftedOf,
  neededAt,
  shakingOf,
  sharesOf,
  sweptOf,
  TRAPS,
  wallOf,
} from "../src/dust.ts";
import { GRAINS, gustsOf, stokesOf, underOf } from "../src/grains.ts";
import { heaviestOf } from "../src/heaviest.ts";
import { loneWindingOf } from "../src/kindling.ts";
import { lifeIn } from "../src/metals.ts";
import { gasDiskOf } from "../src/nebula.ts";
import {
  ASTRONOMICAL_UNIT,
  BOLTZMANN,
  DALTON,
  EARTH_MASS,
  GAS_WEIGHT,
  GRAVITY,
  RADIATION,
  SUN_GLOW,
  SUN_MASS,
  YEAR,
} from "../src/physics.ts";
import { type Flows, type Level, levelOf } from "../src/viscous.ts";
import { COARSE } from "./disks.ts";
import { type Band, MAKES, opacityOf, planckOf, slabOf } from "./shine.ts";

const AU = ASTRONOMICAL_UNIT;
const MEGAYEAR = 1e6 * YEAR;
const NEVER = 1e4 * AU;
const UNCLUMPED = { ...CLUMPING, pace: 0 };
const LENZ_BODIES = { ...UNCLUMPED, massOf: () => (Math.PI / 6) * 1e5 ** 3 * 1200 };

type Told = Pick<
  Level,
  "cells" | "readAt" | "flowAt" | "stirAt" | "galeAt" | "blowingAt" | "infall"
>;

const LENZ = { gas: 0.05 / 1.01, reach: 35 * AU, heat: 158.9, fall: 0.4, dust: 0.01, icy: 170 };
const LENZ_ICE = AU * (LENZ.heat / LENZ.icy) ** (1 / LENZ.fall);

function lenzLevel(stirring: number): Level {
  const { reach, heat, fall } = LENZ;
  const scale = (LENZ.gas * SUN_MASS) / (2 * Math.PI * reach * reach);
  const surfaceAt = (orbit: number) => (scale * reach * Math.exp(-orbit / reach)) / orbit;
  const heatAt = (orbit: number) => heat * (orbit / AU) ** -fall;
  const passing = (orbit: number) => {
    const squared = (BOLTZMANN * heatAt(orbit)) / (GAS_WEIGHT * DALTON);
    const turn = Math.sqrt((GRAVITY * SUN_MASS) / orbit ** 3);
    return ((stirring * squared) / turn) * surfaceAt(orbit) * Math.sqrt(orbit);
  };
  const level: Told = {
    galeAt: () => null,
    blowingAt: () => 0,
    cells: { inner: 0.3 * AU, stride: 0.0618 } as Level["cells"],
    infall: undefined,
    readAt: (orbit, _, place) => {
      place.heat = heatAt(orbit);
      place.surface = surfaceAt(orbit);
    },
    flowAt: (orbit) => {
      const between = passing(1.001 * orbit) - passing(0.999 * orbit);
      return (6 * Math.PI * Math.sqrt(orbit) * between) / (0.002 * orbit);
    },
    stirAt: () => stirring,
  };
  return level as Level;
}

const AS_LARGE = Math.sqrt(gustsOf(1e-2, GRAINS.unlike * 1e-2, 1e-9) / 2e-2);

const settledIn = (stokes: number) => 2 * Math.PI * TRAPS.turns * stokes;

const lenzDust = (stirring: number, share: number, finer?: { cells: number; steps: number }) => {
  const rock = LENZ.dust / 2;
  const dust = dustOf(lenzLevel(stirring), SUN_MASS, [rock, rock, 0, 0], {
    traps: { ...TRAPS, share, sprung: 0, settled: settledIn(0.01) },
    clumping: LENZ_BODIES,
    grains: { ...GRAINS, breaking: 10 * AS_LARGE, bulk: { icy: 1200, rocky: 1200 } },
    stirring,
    ...(finer === undefined ? {} : { finer }),
  });
  dust.advance(MEGAYEAR);
  return dust;
};
const columnAt = (dust: Dust, orbit: number) => {
  const [low, high] = [0.95 * orbit * AU, 1.05 * orbit * AU];
  return dust.madeIn(low, high).mass / (Math.PI * (high * high - low * low)) / 10;
};

const makesAsLenz = (stirring: number, share: number, whole: number) => {
  const made = lenzDust(stirring, share).madeIn(LENZ_ICE, NEVER).mass / EARTH_MASS;
  assert.ok(
    Math.abs(made / whole - 1) < 0.2,
    `stirring ${stirring}, share ${share}: ${made} Earths for ${whole}`,
  );
};

test("pebbles as large as theirs held in traps become the planetesimals of Lenz and others 2019 on their disk, as read by eye from their figures 4 and 9 at a million years", () => {
  makesAsLenz(1e-3, 0.1, 120);
  makesAsLenz(1e-3, 0.8, 150);
  makesAsLenz(1e-2, 0.8, 110);
  for (const [share, column] of [
    [0.1, 17],
    [0.8, 9],
  ]) {
    const made = columnAt(lenzDust(1e-3, share), 3);
    assert.ok(Math.abs(made / column - 1) < 0.2, `share ${share}: ${made} g/cm2 for ${column}`);
  }
});

test("stirred by 0.01 and with a tenth of its pebbles turned in a trap that disk makes theirs too", {
  todo: "issue #100: 22 Earths for their 40, who let traps catch pebbles as fast as they drift, whatever mixing carries back",
}, () => {
  makesAsLenz(1e-2, 0.1, 40);
});

test("cells four times narrower and steps three times shorter move the planetesimals of that disk by under two percent", () => {
  const [plain, fine] = [undefined, { cells: 4, steps: 3 }].map(
    (finer) => lenzDust(1e-3, 0.1, finer).madeIn(0, NEVER).mass,
  );
  assert.ok(Math.abs(plain / fine - 1) < 0.02, `${plain / EARTH_MASS} ${fine / EARTH_MASS}`);
});

const LATER = {
  gas: 0.1 / 1.0134,
  dust: 0.0134,
  reach: 20 * AU,
  stirring: 3e-4,
  shining: 0.04 * 2.73e26,
  cloud: 10,
  hot: { from: 1e5 * YEAR, heats: [410, 176], falls: [1.17, 0.9] },
};

function laterLevel(): Level {
  const { gas, reach, stirring, shining, cloud, hot } = LATER;
  const turnAt = (orbit: number) => Math.sqrt((GRAVITY * SUN_MASS) / orbit ** 3);
  const shoneAt = (orbit: number) =>
    (shining / (4 * Math.PI * 5.670374e-8 * orbit ** 2) + cloud ** 4) ** 0.25;
  const squared = (BOLTZMANN * shoneAt(reach)) / (GAS_WEIGHT * DALTON);
  const spread = (reach ** 2 * turnAt(reach)) / (3 * stirring * squared);
  const surfaceAt = (orbit: number, time: number) => {
    const aged = 1 + time / spread;
    const whole = (gas * SUN_MASS) / (2 * Math.PI * reach * orbit);
    return whole * aged ** -1.5 * Math.exp(-orbit / reach / aged);
  };
  const heatAt = (orbit: number, time: number) => {
    const late = Math.max(0, Math.min(1, Math.log10(time / hot.from)));
    const heat = hot.heats[0] * (hot.heats[1] / hot.heats[0]) ** late;
    const fall = hot.falls[0] + (hot.falls[1] - hot.falls[0]) * late;
    return Math.max(shoneAt(orbit), Math.min(1390, heat * (orbit / AU) ** -fall));
  };
  const level: Told = {
    galeAt: () => null,
    blowingAt: () => 0,
    cells: { inner: 0.15 * AU, outer: 1000 * AU, open: true, stride: 0.0618 } as Level["cells"],
    infall: undefined,
    readAt: (orbit, time, place) => {
      place.heat = heatAt(orbit, time);
      place.surface = surfaceAt(orbit, time);
    },
    flowAt: (orbit, time) => {
      const inward = 1 - (2 * orbit) / reach / (1 + time / spread);
      const viscous = (stirring * squared * orbit) / reach / turnAt(reach);
      return 3 * Math.PI * viscous * surfaceAt(orbit, time) * inward;
    },
    stirAt: () => stirring,
  };
  return level as Level;
}

const laterDust = (dust: number, finer?: { cells: number; steps: number }) => {
  const later = dustOf(laterLevel(), SUN_MASS, [dust, 0, 0, 0], {
    clumping: LENZ_BODIES,
    grains: { ...GRAINS, bulk: { icy: 1200, rocky: 1200 } },
    stirring: LATER.stirring,
    ...(finer === undefined ? {} : { finer }),
  });
  later.advance(MEGAYEAR);
  return later;
};

test("the numbers of Lenz and others 2020 for the traps, with our least grain for theirs, give the planetesimals of their most appropriate disk at a million years, as read by eye from their figure B.2: within a fifth from 2 AU out, within a third at 1 AU, and none at 0.45 AU, where grains stay under the least and theirs, let through by a slope, make 1 g/cm2", () => {
  const whole = laterDust(LATER.dust);
  for (const [orbit, column] of [
    [2, 38],
    [3, 28],
    [10, 1.9],
  ]) {
    const made = columnAt(whole, orbit);
    assert.ok(Math.abs(made / column - 1) < 0.2, `${orbit} AU: ${made} g/cm2 for ${column}`);
  }
  const rock = laterDust(LATER.dust / 2);
  assert.ok(Math.abs(columnAt(rock, 1) / 9 - 1) < 1 / 3, `1 AU: ${columnAt(rock, 1)} for 9`);
  assert.equal(columnAt(rock, 0.45), 0);
  const fine = laterDust(LATER.dust, { cells: 4, steps: 3 });
  const moved = fine.books.turned / whole.books.turned - 1;
  assert.ok(Math.abs(moved) < 0.05, `finer: ${moved}`);
});

test("traps make planetesimals of a place once its largest grains settle 2.6 times in the hundred turns of a trap, at a Stokes number of 0.0041, and none before", () => {
  const least = leastHeldBy(TRAPS);
  assert.ok(Math.abs(least / 0.0041 - 1) < 0.02, `${least}`);
  const level = lenzLevel(1e-3);
  const rock = LENZ.dust / 2;
  const dust = dustOf(level, SUN_MASS, [rock, rock, 0, 0], {
    traps: { ...TRAPS, sprung: 0 },
    clumping: { ...UNCLUMPED, massOf: () => 1 },
    grains: { ...GRAINS, breaking: 10, bulk: { icy: 1200, rocky: 1200 } },
    stirring: 1e-3,
  });
  const place = { heat: 0, heatFall: 0, surface: 0, surfaceFall: 0 };
  const bare = new Set([10, 20, 40]);
  for (let time = 500 * YEAR; time < 0.3 * MEGAYEAR; time *= 1.01) {
    dust.advance(time);
    for (const orbit of bare) {
      level.readAt(orbit * AU, time, place);
      const size = stokesOf(dust.grainsAt(orbit * AU).largest, 1200, place.surface) / least;
      const hasMade = dust.madeIn(orbit * AU, 1.001 * orbit * AU).mass > 0;
      const told = `${orbit} AU, ${time / YEAR} years: grains of ${size} times the least`;
      assert.ok(hasMade ? size > 0.9 : size < 1.1, told);
      if (hasMade) {
        bare.delete(orbit);
      }
    }
  }
  assert.equal(bare.size, 0);
});

const star = { mass: SUN_MASS, glow: () => SUN_GLOW, ...loneWindingOf(SUN_MASS) };

const ROCK_BOILS = 1400;

test("the first solids, from which aluminium 26 is counted, are of an hour when all rock is vapour as far from a Sun as it ever is, within three percent", () => {
  const place = { heat: 0, heatFall: 0, surface: 0, surfaceFall: 0 };
  for (const seed of [1, 2, 3, 4, 5, 6]) {
    const { level } = gasDiskOf(star, cloudOf(seed), 0.5);
    const reachAt = (time: number) => {
      const heatAt = (orbit: number) => {
        level.readAt(orbit, time, place);
        return place.heat;
      };
      let orbit = AU;
      while (orbit > level.cells.inner && heatAt(orbit) < ROCK_BOILS) {
        orbit /= 1.005;
      }
      return orbit;
    };
    let farthest = 0;
    for (let time = 0.01 * MEGAYEAR; time < 0.3 * MEGAYEAR; time += 0.005 * MEGAYEAR) {
      farthest = Math.max(farthest, reachAt(time));
    }
    const reach = reachAt(ALUMINIUM.begins);
    assert.ok(farthest > 2 * level.cells.inner, `cloud ${seed}: ${farthest / AU} AU`);
    assert.ok(reach > 0.97 * farthest, `cloud ${seed}: ${reach / AU} of ${farthest / AU} AU`);
  }
});

test("a trap springs once the gas at its place has turned as often as it asks on the mean, gas new from the cloud having turned not once: past the reach of what falls it keeps up with the turns since the start, within it it waits until little falls", () => {
  const cloud = cloudOf(3);
  const disk = gasDiskOf(star, cloud, 0.5);
  const fallenBy = (time: number) => disk.level.infall?.fallenBy(time) ?? 1;
  const hourOf = (share: number) => {
    let hour = 0;
    while (fallenBy(hour) < share) {
      hour += 0.01 * MEGAYEAR;
    }
    return hour;
  };
  const farthest = (sprung: number, time: number) => {
    const every = { ...TRAPS, share: 1e-9, settled: 0, sprung };
    const dust = dustOf(disk.level, SUN_MASS, sharesOf(cloud), {
      traps: every,
      clumping: { ...UNCLUMPED, massOf: () => 1 },
    });
    dust.advance(time);
    let place = 0.1;
    while (dust.madeIn(place * AU, NEVER).mass > 0) {
      place *= 1.02;
    }
    return place;
  };
  const turnedBy = (sprung: number, time: number) => (time / YEAR / sprung) ** (2 / 3);
  const [early, ends, late] = [hourOf(0.87), hourOf(0.99), MEGAYEAR];
  const beyond = farthest(100, ends) / turnedBy(100, ends);
  assert.ok(Math.abs(beyond - 1) < 0.08, `${beyond}`);
  const within = farthest(2e4, early) / turnedBy(2e4, early);
  assert.ok(within > 0.4 && within < 0.8, `${within}`);
  const [most, least] = [late, late - ends].map(
    (time) => farthest(2e4, late) / turnedBy(2e4, time),
  );
  assert.ok(most < 1.08 && least > 1.1, `${most} ${least}`);
});

test("once the last gas has fallen in the dust is stirred as it is told, however strongly its gas is moved", () => {
  const cloud = cloudOf(3);
  const disk = gasDiskOf(star, cloud, 0.5);
  const broken = [1e-3, 3e-4].map((stirring) => {
    const dust = dustOf(disk.level, SUN_MASS, sharesOf(cloud), {
      stirring,
      traps: { ...TRAPS, share: 0 },
      clumping: UNCLUMPED,
    });
    dust.advance(MEGAYEAR);
    return dust.stokesAt(AU) * stirring;
  });
  assert.ok(Math.abs(broken[1] / broken[0] - 1) < 0.05, `${broken}`);
});

const booksOf = (dust: Dust) => {
  const { landed, fallen, beyond, taken, turned, blown } = dust.books;
  return (dust.held() + fallen + beyond + taken + turned + blown) / landed - 1;
};

const IRRADIATED = { gas: 100 * 1.898e27, dust: 0.01, heat: 279, fall: 0.5, fresh: 2e-7 };

const sweptOnTheMean = (level: Level): Level =>
  Object.create(level, {
    flowAt: { value: (orbit: number, time: number) => level.flowAt(orbit, time) },
  });

function shoneOn(light: number, suns: number, reach: number, stirring: number): [Level, Dust] {
  const { gas, dust: share, heat, fall, fresh } = IRRADIATED;
  const mass = suns * SUN_MASS;
  const none = () => 0;
  const dark = { grazing: none, xray: none, ionizing: none, far: none };
  const level = levelOf(
    { mass, glow: () => SUN_GLOW, ...dark },
    {
      laid: ({ places }) =>
        places.map(
          (orbit) => (gas * Math.exp(-orbit / (reach * AU))) / (2 * Math.PI * reach * AU * orbit),
        ),
      light,
      inner: 0.1 * AU,
      metals: 0,
      kept: true,
      drive: { stirring, draining: 0, lever: 3 },
      heat: (orbit) => heat * (orbit / AU) ** -fall,
    },
  );
  const dust = dustOf(sweptOnTheMean(level), mass, [share, 0, 0, 0], {
    traps: { ...TRAPS, share: 0 },
    clumping: UNCLUMPED,
    grains: { ...GRAINS, breaking: 10, bulk: { icy: 1000, rocky: 1000 }, fresh },
    stirring,
  });
  return [level, dust];
}

const isBlownAs = (light: number, suns: number, reach: number, stirring: number, blown: number) => {
  const [level, dust] = shoneOn(light, suns, reach, stirring);
  level.advance(MEGAYEAR);
  dust.advance(MEGAYEAR);
  const ours = dust.books.blown / dust.books.landed;
  assert.ok(Math.abs(booksOf(dust)) < 1e-12, `${booksOf(dust)}`);
  assert.ok(
    Math.abs(ours - blown) < 0.05,
    `${light} Habing, ${suns} Suns, ${reach} AU, stirring ${stirring}: ${ours} for ${blown}`,
  );
};

test("the wind a cluster drives off the rim of a disk takes its small grains along, the share of all the dust that tables 1, 2, 3 and 5 of Sellek and others 2020 tell, within 0.05, where all of it goes with the mean of the gas as theirs does", () => {
  isBlownAs(100, 1, 100, 1e-3, 0.211);
  isBlownAs(1000, 1, 100, 1e-3, 0.429);
  isBlownAs(1000, 0.5, 100, 1e-3, 0.557);
  isBlownAs(1000, 1, 30, 1e-3, 0.096);
  isBlownAs(1000, 1, 100, 1e-2, 0.595);
});

const SELLEK = {
  whole: (4.3178e-9 * SUN_MASS) / YEAR,
  powers: [-1.2108, 9.6815, -31.226, 52.293, -48.475, 25.093, -7.6443],
  gas: 0.1 * SUN_MASS,
  reach: 100 * AU,
  heat: 270,
  breaking: 1,
  stirring: 1e-3,
};

function sellekAt(orbit: number) {
  const { whole, powers, gas, reach, heat, breaking, stirring } = SELLEK;
  const far = Math.log10(orbit / AU);
  const [held, steep] = [
    powers.reduce((sum, one, index) => sum + one * far ** (6 - index), 0),
    powers.slice(0, 6).reduce((sum, one, index) => sum + (6 - index) * one * far ** (5 - index), 0),
  ];
  const squared = (BOLTZMANN * heat * (orbit / AU) ** -0.5) / (GAS_WEIGHT * DALTON);
  const surface = (gas * Math.exp(-orbit / reach)) / (2 * Math.PI * reach * orbit);
  return {
    flux: (whole * 10 ** held * steep) / (2 * Math.PI * orbit * orbit),
    squared,
    height: Math.sqrt((squared * orbit) / (GRAVITY * SUN_MASS)),
    load: (surface * breaking ** 2) / (3 * stirring * squared),
  };
}

const liftedBy = (flux: number, orbit: number, squared: number, height: number) =>
  (2 / Math.PI) * liftedOf(flux, basePullOf(SUN_MASS, orbit, height), squared) * 1e3;

test("a wind lifts from its base the grains equation 25 of Booth and Clarke 2021 tells, and by the loss of both faces that Sellek and others 2024 fit those of their figure 14 and the share of the dust they are, as read by eye, within a fifth", () => {
  const height = 0.05;
  const squared = (height * height * GRAVITY * SUN_MASS) / (10 * AU);
  const plain = liftedBy(1e-11, 10 * AU, squared, height) / (1 + 16 * height * height) ** 1.5;
  assert.ok(Math.abs(plain / 0.63 - 1) < 0.02, `${plain} micrometres`);
  for (const [place, size, share] of [
    [3.16, 0.035, 0.0046],
    [10, 0.059, 0.0081],
    [31.6, 0.09, 0.0152],
    [100, 0.34, 0.056],
  ]) {
    const orbit = place * AU;
    const { flux, squared, height, load } = sellekAt(orbit);
    const ours = liftedBy(flux, orbit, squared, height);
    assert.ok(Math.abs(ours / size - 1) < 0.2, `${place} AU: ${ours} micrometres for ${size}`);
    const lifted = liftedOf(flux, basePullOf(SUN_MASS, orbit, height), squared);
    const part = underOf(lifted / load, 0.5, 0);
    assert.ok(Math.abs(part / share - 1) < 0.2, `${place} AU: ${part} of the dust for ${share}`);
  }
});

test("a magnetic wind that loses half its gas by each face lifts the grains equation 6 of Giacalone and others 2019 tells, within a twentieth", () => {
  const [bulk, base] = [3.5, 0.06];
  const flux = (1e-8 * SUN_MASS) / YEAR / (4 * Math.PI * Math.log(1e3) * AU * AU);
  const squared = (BOLTZMANN * 200) / (GAS_WEIGHT * DALTON);
  const pull = (base * GRAVITY * SUN_MASS) / (AU * AU);
  const size = ((2 / Math.PI) * liftedOf(flux, pull, squared) * 1e3) / bulk;
  assert.ok(Math.abs(size / 0.35 - 1) < 0.05, `${size} micrometres`);
});

test("the wind of its star leaves a disk as much dust beside its gas where it lifts every grain, and more where some are too large, and its books close", () => {
  const [laid, blowing] = [100, 80 / MEGAYEAR];
  const level: Told = {
    ...bumpLevel(),
    readAt: (_, time, place) => {
      place.heat = 60;
      place.surface = laid - blowing * time;
    },
    blowingAt: () => blowing,
  };
  const [small, large] = [0.01, 1].map((breaking) => {
    const dust = dustOf(level as Level, SUN_MASS, [0.01, 0, 0, 0], {
      traps: { ...TRAPS, share: 0 },
      grains: { ...GRAINS, breaking },
    });
    dust.advance(MEGAYEAR);
    assert.ok(Math.abs(booksOf(dust)) < 1e-12, `${booksOf(dust)}`);
    return dust.grainsAt(100 * AU).solid / (0.2 * 0.01 * laid);
  });
  assert.ok(Math.abs(small - 1) < 0.05, `${small}`);
  assert.ok(large > 2, `${large}`);
});

test("with no light from outside the dust of that disk is down to a hundredth after 3.2 million years, as in table 1 of Sellek and others 2020, by the same mean", () => {
  const [level, dust] = shoneOn(0, 1, 100, 1e-3);
  const leftAt = (time: number) => {
    level.advance(time);
    dust.advance(time);
    return dust.held() / dust.books.landed;
  };
  assert.ok(leftAt(2.9 * MEGAYEAR) > 0.01 && leftAt(3.5 * MEGAYEAR) < 0.01);
  assert.equal(dust.books.blown, 0);
});

test("a part in 10^12 of its star's mass moves the dust and the largest grain of no place by over a part in 10^9, whether grains break at 2 m/s or at 10", () => {
  const cloud = cloudOf(3);
  for (const breaking of [2, 10]) {
    const [one, two] = [SUN_MASS, SUN_MASS * (1 + 1e-12)].map((mass) =>
      dustOf(gasDiskOf(star, cloud, 0.5).level, mass, sharesOf(cloud), {
        grains: { ...GRAINS, breaking },
      }),
    );
    for (const hour of [0.05, 0.1, 0.2, 0.4]) {
      one.advance(hour * MEGAYEAR);
      two.advance(hour * MEGAYEAR);
      const least = (1e-6 * one.held()) / (2 * Math.PI);
      let places = 0;
      for (let orbit = 0.1 * AU; orbit < 300 * AU; orbit *= 1.02) {
        const [first, second] = [one.grainsAt(orbit), two.grainsAt(orbit)];
        if (first.solid * orbit * orbit > least) {
          const moved = Math.abs(second.solid / first.solid - 1);
          const grown = Math.abs(second.largest / first.largest - 1);
          const told = `${breaking} m/s, ${hour} My, ${orbit / AU} AU: ${moved}, ${grown}`;
          assert.ok(moved < 1e-9 && grown < 1e-9, told);
          places += 1;
        }
      }
      assert.ok(places > 100, `${breaking} m/s, ${hour} My: ${places} places`);
    }
  }
});

test("the dust of a disk is all told at every age: what lies in the gas, went into the star, left outward or in the wind of its cluster, fed cores or became planetesimals", () => {
  for (const seed of [1, 4, 9]) {
    const cloud = cloudOf(seed);
    const disk = gasDiskOf(star, cloud, 0.5);
    const dust = dustOf(disk.level, SUN_MASS, sharesOf(cloud));
    const whole = sharesOf(cloud).reduce((sum, share) => sum + share, 0) * disk.mass;
    for (const share of [0.01, 0.1, 0.5, 1]) {
      dust.advance(share * disk.end, [
        { orbit: 5 * AU, share: 0.3, isolated: false },
        { orbit: 2 * AU, share: 0.5, isolated: false },
      ]);
      assert.ok(Math.abs(booksOf(dust)) < 1e-12, `${seed} at ${share}: ${booksOf(dust)}`);
    }
    const landed = dust.books.landed / whole;
    assert.ok(Math.abs(landed - 1) < 1e-3, `${seed}: ${landed} of the dust in the gas`);
    const { mass } = dust.madeIn(0, NEVER);
    assert.ok(mass > 0 && Math.abs(mass / dust.books.turned - 1) < 1e-9, `${seed}: ${mass}`);
    assert.ok(dust.books.taken > 0, `${seed}: ${dust.books.taken}`);
  }
});

test("all the dust a wide cloud lets fall is told: round a fifth of a Sun, from a cloud that turns four times as fast as the middle one, a fifth and more lands past the last cell and is booked as gone outward", () => {
  const mass = 0.2 * SUN_MASS;
  const light = {
    mass,
    glow: (time: number) => lifeIn(mass, 0, Math.max(time, 1e4 * YEAR)).glow,
    ...loneWindingOf(mass),
  };
  const cloud = { ...cloudOf(1), turn: 4 * TURN[0] };
  const disk = gasDiskOf(light, cloud, 0.5);
  const dust = dustOf(disk.level, mass, sharesOf(cloud));
  dust.advance(disk.end);
  const fell = sharesOf(cloud).reduce((sum, share) => sum + share, 0) * disk.mass;
  const { landed, beyond } = dust.books;
  assert.ok(Math.abs(landed / fell - 1) < 1e-9, `${landed / fell} of what fell`);
  assert.ok(Math.abs(booksOf(dust)) < 1e-12, `${booksOf(dust)}`);
  assert.ok(beyond > 0.2 * fell, `${beyond / fell}`);
});

const DUG = [
  [1e-3, 0.05, 1e-3],
  [5e-4, 0.03, 1e-2],
  [2e-3, 0.08, 3e-4],
];

test("while its cloud falls a disk holds as much dust at half the step, within three percent, though the edge of its gas over 900 K holds some back", () => {
  for (const [seed, suns, ages] of [
    [1, 1, [0.2, 0.3, 0.4]],
    [2, 1, [0.2, 0.3, 0.4]],
    [3, 1, [0.2, 0.3, 0.4]],
    [11, 1, [0.06, 0.1, 0.2]],
    [4, 2, [0.1, 0.2, 0.4]],
  ] as const) {
    const cloud = cloudOf(seed);
    const mass = suns * SUN_MASS;
    const host = { mass, glow: () => suns * suns * SUN_GLOW, ...loneWindingOf(mass) };
    const [plain, finer] = [1, 2].map((steps) => {
      const { level } = gasDiskOf(host, cloud, 0.5, null, 0, { cells: 1, steps });
      const dust = dustOf(level, mass, sharesOf(cloud));
      return ages.map((age) => {
        dust.advance(age * MEGAYEAR);
        return dust.held();
      });
    });
    for (const [at, held] of plain.entries()) {
      const ratio = held / finer[at];
      assert.ok(
        Math.abs(ratio - 1) < 0.03,
        `${suns} Suns, cloud ${seed}, ${ages[at]} million years: ${ratio}`,
      );
    }
  }
});

test("a gap is as deep as equation 10 of Kanagawa and others 2018 tells, and leaves a tenth, a half and nine tenths of the gas where equations 15 and 16 of Duffell 2020 put them by that depth", () => {
  for (const [ratio, height, stirring] of DUG) {
    const at = gappedOf(ratio, height, stirring);
    const deep = (0.04 * ratio ** 2) / height ** 5 / stirring;
    assert.ok(Math.abs(at(0).left * (1 + deep) - 1) < 1e-12);
    for (const left of [0.1, 0.5, 0.9]) {
      const heavier = Math.sqrt((deep * left) / (1 - left));
      if (heavier < 1) {
        continue;
      }
      const reach = 7 / height ** 1.5 / stirring ** 0.25;
      const root = ((heavier ** 3 - 1) / reach ** 3) ** (1 / 6);
      for (const side of [-root, root]) {
        const told = at((1 + side) ** 6 - 1).left;
        assert.ok(Math.abs(told - left) < 1e-9, `${told} for ${left}`);
      }
    }
  }
});

test("the gas beside a body lies as the marks of figure 6 of Duffell 2020 show, read by eye, within a tenth of what the disk had", () => {
  for (const [ratio, stirring, orbit, seen] of [
    [1.3e-4, 0.01, 1.03, 0.79],
    [2.6e-4, 0.01, 1.03, 0.56],
    [5.1e-4, 0.01, 1.03, 0.32],
    [1e-3, 0.01, 1.03, 0.11],
    [5.1e-4, 0.01, 1.25, 0.7],
    [1e-3, 0.01, 1.25, 0.42],
  ]) {
    const { left } = gappedOf(ratio, 0.05, stirring)(orbit - 1);
    assert.ok(Math.abs(left - seen) < 0.1, `${ratio} at ${orbit}: ${left} for ${seen}`);
  }
});

test("gaps in the gas are as wide as the runs of Zhang and others 2018 by their equations 17, 19 and 21 and table 1, within a quarter", () => {
  let counted = 0;
  for (const height of [0.05, 0.07, 0.1]) {
    for (const stirring of [1e-4, 1e-3, 1e-2]) {
      for (const earths of [11, 33, 95, 318, 954]) {
        const ratio = (earths * EARTH_MASS) / SUN_MASS;
        if (0.002 * (ratio * height ** -2.81 * stirring ** -0.38) ** 2.64 < 0.1) {
          continue;
        }
        const at = gappedOf(ratio, height, stirring);
        const rows = Array.from({ length: 3000 }, (_, index) => {
          const orbit = 0.2 * 1.001 ** index;
          return { orbit, gas: at(orbit - 1).left / orbit };
        });
        const beyond = rows.filter(({ orbit }) => orbit > 1 + wallOf(ratio, height, stirring) / 2);
        const peak = beyond.reduce((most, row) => (row.gas > most.gas ? row : most));
        const inside = rows.filter(({ orbit }) => orbit > 0.5 && orbit < peak.orbit);
        const bottom = inside.reduce((least, row) => (row.gas < least.gas ? row : least));
        const edge = (peak.gas + bottom.gas) / 2;
        const far = rows.find(({ orbit, gas }) => orbit > bottom.orbit && gas >= edge);
        const near = rows.findLast(({ orbit, gas }) => orbit < bottom.orbit && gas >= edge);
        assert.ok(far !== undefined);
        const wide = (far.orbit - (near?.orbit ?? 0.2)) / far.orbit;
        const told = 1.05 * (ratio * height ** -0.18 * stirring ** -0.31) ** 0.26;
        assert.ok(
          Math.abs(Math.log(wide / told)) < Math.log(1.25),
          `${height} ${stirring} ${earths}: ${wide} for ${told}`,
        );
        counted++;
      }
    }
  }
  assert.equal(counted, 27);
});

test("the hours of gaps are drawn evenly between the ends of the set of Delussu and others 2024", () => {
  const [least, most] = GAPS.hours;
  const drawn = Array.from({ length: 4000 }, (_, luck) => gapOf(SUN_MASS, luck).hour)
    .map((hour) => (hour - least) / (most - least))
    .sort((a, b) => a - b);
  assert.ok(drawn[0] >= 0 && drawn[drawn.length - 1] <= 1);
  const off = Math.max(...drawn.map((share, index) => Math.abs(share - index / drawn.length)));
  assert.ok(off < 0.03, `${off}`);
});

test("a gap is as deep as the least body that holds pebbles digs it, by equations 10 and 11 of Bitsch and others 2018 where that body stands, and its ring lies where it is asked", () => {
  const cloud = cloudOf(3);
  const { level } = gasDiskOf(star, cloud, 0.5);
  const hour = 0.25 * MEGAYEAR;
  const place = { heat: 0, heatFall: 0, surface: 0, surfaceFall: 0 };
  for (const ring of [8, 25, 60].map((orbit) => orbit * AU)) {
    const dust = dustOf(level, SUN_MASS, sharesOf(cloud), { gap: { hour, ring } });
    dust.advance(1.001 * hour);
    let [stand, left] = [0, 1];
    for (let orbit = ring / 2; orbit < ring; orbit *= 1.0002) {
      if (dust.leftAt(orbit) < left) {
        [stand, left] = [orbit, dust.leftAt(orbit)];
      }
    }
    level.readAt(stand, hour, place);
    const thin = (BOLTZMANN * place.heat * stand) / (GAS_WEIGHT * DALTON * GRAVITY * SUN_MASS);
    const height = Math.sqrt(thin);
    const fall = place.surfaceFall + place.heatFall / 2 + 1.5;
    const churned = 0.34 * (Math.log(1e-3) / Math.log(TURBULENCE)) ** 4 + 0.66;
    const earths = 25 * churned * (height / 0.05) ** 3 * (1 + (fall - 2.5) / 6);
    const ratio = (earths * EARTH_MASS) / SUN_MASS;
    const told = 1 / (1 + (0.04 * ratio ** 2) / height ** 5 / TURBULENCE);
    assert.ok(Math.abs(left / told - 1) < 0.01, `${ring / AU} AU: ${left} for ${told}`);
    const wall = ring / stand / (1 + wallOf(ratio, height, TURBULENCE));
    assert.ok(Math.abs(wall - 1) < 0.01, `${ring / AU} AU: ${wall}`);
  }
});

const ringedOf = (suns: number, least: number) => {
  const gaps = Array.from({ length: 4000 }, (_, luck) => drawnGapOf(suns * SUN_MASS, luck));
  for (const [luck, gap] of gaps.entries()) {
    assert.deepEqual(gap ?? gapOf(suns * SUN_MASS, luck), gapOf(suns * SUN_MASS, luck));
  }
  return gaps.filter((gap) => gap !== undefined && gap.ring >= least).length / gaps.length;
};

test("as many disks have a ring past 25 AU as van der Marel and Mulders 2021 count with structure by the mass of the star", () => {
  for (const [suns, counted, off] of [
    [0.3, 0.09, 0.08],
    [0.75, 0.27, 0.12],
    [1.25, 0.5, 0.27],
    [2, 0.63, 0.2],
  ]) {
    const share = ringedOf(suns, 25 * AU);
    assert.ok(Math.abs(share - counted) < off, `${suns} Suns: ${share} for ${counted}`);
  }
});

test("as many disks have a ring past 4 AU as Guerra-Alvarado and others 2025 see in Lupus, and as many as they may have missed in the smallest", () => {
  for (const [suns, seen, missed, count] of [
    [0.15, 6, 11, 30],
    [0.35, 3, 3, 7],
    [0.57, 12, 4, 20],
    [1.1, 2, 0, 5],
  ]) {
    const share = ringedOf(suns, 4 * AU);
    const chance = Math.sqrt((share * (1 - share)) / count);
    const [least, most] = [seen / count - 2 * chance, (seen + missed) / count + 2 * chance];
    assert.ok(share > least && share < most, `${suns} Suns: ${share} for ${least} to ${most}`);
  }
});

test("the ring of a gap is put where the pressure of a disk that falls as the -2.75 power turns beyond the body, and a gap too shallow to turn it is put by its steepest place", () => {
  const pressedBy = (at: ReturnType<typeof gappedOf>) => (orbit: number) =>
    at(orbit - 1).left * orbit ** -2.75;
  for (const [ratio, height, stirring] of DUG) {
    const pressed = pressedBy(gappedOf(ratio, height, stirring));
    const ring = 1 + wallOf(ratio, height, stirring);
    assert.ok(pressed(ring) > pressed(0.999 * ring) && pressed(ring) > pressed(1.001 * ring));
    for (let orbit = ring; orbit < 5 * ring; orbit *= 1.01) {
      assert.ok(pressed(1.01 * orbit) < pressed(orbit), `${orbit} beyond ${ring}`);
    }
  }
  const shallow = gappedOf(3e-5, 0.08, 1e-3);
  const steepest = wallOf(3e-5, 0.08, 1e-3);
  for (let apart = 0.01; apart < 2; apart += 0.01) {
    assert.ok(shallow(apart).rise < 1.001 * shallow(steepest).rise, `${apart}`);
  }
});

const BUMP = { centre: 20 * AU, wide: 3 * AU, heat: 60 };

function bumpLevel(): Level {
  const { centre, wide, heat } = BUMP;
  const level: Told = {
    cells: { inner: 5 * AU, outer: 500 * AU, open: false, stride: 1 / 16 } as Level["cells"],
    infall: undefined,
    readAt: (orbit, _, place) => {
      const pressed = Math.exp(-(((orbit - centre) / wide) ** 2) / 2);
      place.heat = heat;
      place.surface = 100 * (orbit / centre) ** 1.5 * pressed + 1e-3;
    },
    flowAt: () => 0,
    stirAt: () => 0,
    galeAt: () => null,
    blowingAt: () => 0,
  };
  return level as Level;
}

test("dust in a standing bump of the pressure settles into a ring as narrow as equation 5 of Morbidelli 2020 tells, within 2 percent on our cells", () => {
  for (const [breaking, stirring] of [
    [3, 1e-3],
    [2, 3e-4],
  ]) {
    const dust = dustOf(bumpLevel(), SUN_MASS, [0.01, 0, 0, 0], {
      traps: { ...TRAPS, share: 0 },
      clumping: UNCLUMPED,
      grains: { ...GRAINS, breaking, steep: { swept: 0, broken: 0, slow: 0 } },
      stirring,
    });
    dust.advance(20 * MEGAYEAR);
    const rows = Array.from({ length: 72 }, (_, cell) => {
      const orbit = 5 * AU * Math.exp((cell + 0.5) / 32);
      return { orbit, solid: Math.log(dust.solidAt(orbit)) };
    });
    const top = rows.reduce((best, { solid }, cell) => (solid > rows[best].solid ? cell : best), 0);
    const [near, most, far] = rows.slice(top - 1, top + 2);
    const rising = (most.solid - near.solid) / (most.orbit - near.orbit);
    const falling = (far.solid - most.solid) / (far.orbit - most.orbit);
    const width = Math.sqrt((far.orbit - near.orbit) / 2 / (rising - falling));
    const told = BUMP.wide / Math.sqrt(1 + dust.stokesAt(BUMP.centre) / stirring);
    assert.ok(Math.abs(width / told - 1) < 0.02, `${width / AU} for ${told / AU} AU`);
  }
});

test("the flow a field stirs takes grains at the middle plane at half its mean speed, as the stress even within 2.5 heights of the gas of Fromang and others 2011 tells, and those mixed over the column at the whole of it, each weighed by where it lies after Takeuchi and Lin 2002", () => {
  assert.equal(sweptOf(0), 1);
  assert.ok(Math.abs(sweptOf(1e6) - Math.sqrt(2 * Math.PI) / 5) < 1e-3, `${sweptOf(1e6)}`);
  for (const settled of [1e-3, 0.03, 0.4, 5, 80]) {
    let [moved, lying] = [0, 0];
    for (let height = 5e-4; height < 6; height += 1e-3) {
      const thinning = Math.exp(height ** 2 / 2);
      const grains = Math.exp(-(height ** 2) / 2 - settled * (thinning - 1));
      moved += height < 2.5 ? (grains * thinning * Math.sqrt(2 * Math.PI)) / 5 : 0;
      lying += grains;
    }
    const [ours, theirs] = [sweptOf(settled), moved / lying];
    assert.ok(Math.abs(ours - theirs) < 1e-3, `${settled}: ${ours} for ${theirs}`);
  }
});

const EASY = { heat: 60, surface: 100, flow: 1e-8, stirring: 1e-3 };

function easyLevel(moving: keyof Flows): Level {
  const flow = (EASY.flow * SUN_MASS) / YEAR;
  const level: Told = {
    cells: { inner: 5 * AU, outer: 50 * AU, open: false, stride: 1 / 16 } as Level["cells"],
    infall: undefined,
    readAt: (orbit, _, place) => {
      place.heat = EASY.heat;
      place.surface = EASY.surface * (orbit / (20 * AU)) ** 1.5;
    },
    flowAt: (_, __, parts) => {
      Object.assign(parts ?? {}, { driven: 0, stirred: 0, swollen: 0, [moving]: flow });
      return flow;
    },
    stirAt: () => 0,
    galeAt: () => null,
    blowingAt: () => 0,
  };
  return level as Level;
}

test("where no pressure moves them, pebbles pass a place with the whole flow of the wind and of the growth of the star, and with the share of the stirred flow that is met where they lie", () => {
  const passed = (moving: keyof Flows) => {
    const dust = dustOf(easyLevel(moving), SUN_MASS, [0.01, 0, 0, 0], {
      traps: { ...TRAPS, share: 0 },
      clumping: UNCLUMPED,
      stirring: EASY.stirring,
    });
    dust.advance(0.1 * MEGAYEAR);
    const before = dust.books.fallen;
    dust.advance(0.12 * MEGAYEAR);
    return { fallen: dust.books.fallen - before, stokes: dust.stokesAt(5.2 * AU) };
  };
  const [driven, stirred, swollen] = [passed("driven"), passed("stirred"), passed("swollen")];
  assert.equal(swollen.fallen, driven.fallen);
  const share = stirred.fallen / driven.fallen;
  const largest = sweptOf(stirred.stokes / EASY.stirring);
  assert.ok(share > largest && share < 1.15 * largest, `${share} for ${largest}`);
});

const LIM = [
  { stokes: 0.01, stirred: 4e-5, stays: 0.04, falls: 0.065 },
  { stokes: 0.01, stirred: 1.3e-4, stays: 0.1, falls: 0.125 },
  { stokes: 0.01, stirred: 3.6e-4, stays: 0.2, falls: 0.25 },
  { stokes: 0.03, stirred: 4e-5, stays: 0.03, falls: 0.04 },
  { stokes: 0.03, stirred: 1.3e-4, stays: 0.045, falls: 0.05 },
  { stokes: 0.03, stirred: 3.6e-4, stays: 0.09, falls: 0.1 },
  { stokes: 0.1, stirred: 4e-5, stays: 0.015, falls: 0.02 },
  { stokes: 0.1, stirred: 1.3e-4, stays: 0.02, falls: 0.024 },
  { stokes: 0.1, stirred: 3.6e-4, stays: 0.04, falls: 0.045 },
];

test("grains need as much dust to fall together in stirred gas as in the runs of Lim and others 2024 at three sizes, within an eighth of the two that bound it", () => {
  for (const { stokes, stirred, stays, falls } of LIM) {
    const needed = neededAt(stokes, stirred);
    const told = `${stokes} at ${stirred}: ${needed} for ${stays} to ${falls}`;
    assert.ok(needed > stays * (1 - 1 / 8) && needed < falls * (1 + 1 / 8), told);
  }
});

test("pebbles that fall through calm gas are spread up and down as in the middle run of each of five works, within a factor of 1.8", () => {
  for (const [stokes, load, wind, spread] of [
    [0.01, 1.27, 0.05, 1.1e-6],
    [0.01, 3.64, 0.05, 1.21e-6],
    [0.0056, 0.769, 0.025, 2.37e-7],
    [0.005, 1.48, 0.05, 9.11e-7],
    [0.4, 45.1, 0.05, 3.07e-6],
  ]) {
    const { own, driven } = shakingOf({ stokes, stirred: 0, laden: 1 + load, wind });
    const ratio = spread / stokes / own;
    assert.equal(driven, 0);
    assert.ok(ratio > 1 / 1.8 && ratio < 1.8, `${stokes} under ${load}: ${ratio}`);
  }
});

test("what clumps is asked its mass by the grains that fall together, never larger than the largest there, and by the gas that stirs them", () => {
  const least = Math.min(CLUMPING.least, leastHeldBy(TRAPS));
  const place = { heat: 0, heatFall: 0, surface: 0, surfaceFall: 0 };
  for (const [stirring, rock, share] of [
    [1e-3, 0.005, TRAPS.share],
    [1e-5, 0.02, 0],
  ]) {
    const [level, asked] = [lenzLevel(stirring), [] as Falling[]];
    const massOf = (falling: Falling) => {
      asked.push(falling);
      return clumpOf(falling);
    };
    const dust = dustOf(level, SUN_MASS, [rock, rock, 0, 0], {
      traps: { ...TRAPS, share },
      clumping: { ...CLUMPING, massOf },
      stirring,
    });
    let told = 0;
    for (let time = 0.02 * MEGAYEAR; time < 0.4 * MEGAYEAR; time += 0.02 * MEGAYEAR) {
      dust.advance(time);
      asked.length = 0;
      dust.advance(time + YEAR);
      for (const { orbit, turn, stokes, stirred } of asked) {
        level.readAt(orbit, time, place);
        const most = stokesOf(dust.grainsAt(orbit).largest, GRAINS.bulk.rocky, place.surface);
        assert.ok(stokes >= 0.99 * least && stokes < 1.05 * most, `${orbit / AU} AU: ${stokes}`);
        assert.ok(Math.abs((turn * turn * orbit ** 3) / (GRAVITY * SUN_MASS) - 1) < 1e-9);
        assert.ok(Math.abs(stirred / stirring - 1) < 1e-9, `${stirred}`);
        told++;
      }
    }
    assert.ok(told > 100, `${told}`);
  }
});

test("in stirred gas pebbles stand as high as in the runs of Lim and others 2024 (their Table 1), whose load of dust stills the gas, within a fifth", () => {
  for (const [stokes, power, load, height] of [
    [0.01, -4, 1.48, 0.047],
    [0.01, -4, 4.958, 0.037],
    [0.01, -3.5, 7.673, 0.052],
    [0.01, -3, 4.483, 0.094],
    [0.02, -4, 4.073, 0.025],
    [0.03, -4, 3.076, 0.021],
    [0.03, -3.5, 2.929, 0.035],
    [0.03, -3, 1.881, 0.066],
    [0.1, -3.5, 1.244, 0.022],
    [0.1, -3, 1.308, 0.04],
  ]) {
    const { driven } = shakingOf({ stokes, stirred: 10 ** power, laden: 1 + load, wind: 0.05 });
    const ratio = Math.sqrt(driven) / height;
    assert.ok(Math.abs(ratio - 1) < 0.2, `${stokes} at 10^${power}: ${ratio}`);
  }
});

test("the heaviest body of all that fell together is that of the three runs of Simon and others 2017, within a factor of 5, and more stirring makes a clump heavier and never lighter than calm gas", () => {
  const height = 0.05 * AU;
  const orbit = (2.75 / 2) * AU;
  const turn = (2 * Math.PI) / YEAR;
  const unit = (1e-9 * (turn * turn * height ** 3)) / GRAVITY;
  const dense = (0.05 * turn * turn) / (4 * Math.PI * GRAVITY);
  const gas = Math.sqrt(2 * Math.PI) * dense * height;
  for (const [stokes, all, fell, largest] of [
    [0.006, 39900, 0.1, 450],
    [0.3, 7980, 0.4, 560],
    [2, 39900, 0.7, 1480],
  ]) {
    const [calm, gentle, shaken] = [0, 1e-4, 1e-3].map((stirred) =>
      clumpOf({ gas, height, orbit, turn, stokes, stirred }),
    );
    const ratio = heaviestOf(all * fell * unit, calm, Math.LN2) / (largest * unit);
    assert.ok(ratio > 1 / 5 && ratio < 1, `${stokes}: ${ratio}`);
    assert.ok(calm < gentle && gentle < shaken, `${stokes}: ${calm} ${gentle} ${shaken}`);
  }
});

test("planetesimals of the belt round a Sun are born 100 to 1000 km across, as the sizes of the asteroids ask (Morbidelli and others 2009), and the farther out the larger", () => {
  for (const seed of [1, 2, 3]) {
    const cloud = cloudOf(seed);
    const star = { mass: SUN_MASS, glow: () => SUN_GLOW, ...loneWindingOf(SUN_MASS) };
    const disk = gasDiskOf(star, cloud, 0.5);
    const dust = dustOf(disk.level, SUN_MASS, sharesOf(cloud));
    dust.advance(disk.end * (1 - 1e-9));
    const across = [
      [0.5, 1],
      [2.1, 3.3],
      [10, 30],
    ].map(([low, high]) => {
      const { mass, body } = dust.madeIn(low * AU, high * AU);
      assert.ok(mass > 0, `${seed}`);
      return (2 * Math.cbrt((3 * body) / (4 * Math.PI * 1500))) / 1e3;
    });
    assert.ok(across[1] > 100 && across[1] < 1000, `${seed}: ${across}`);
    assert.ok(across[0] < across[1] && across[1] < across[2], `${seed}: ${across}`);
  }
});

const STAMMLER = {
  star: 2.04 * SUN_MASS,
  glow: 17 * SUN_GLOW,
  slant: 0.02,
  gas: 0.4 * SUN_MASS,
  reach: 200 * AU,
  gap: { centre: 83.5 * AU, wide: 6 * AU, deep: 2 },
  made: 600 * EARTH_MASS,
  ends: 13 * MEGAYEAR,
};

function stammlerLevel(): Level {
  const { glow, slant, gas, reach, gap } = STAMMLER;
  const scale = gas / (2 * Math.PI * reach * reach);
  const level: Told = {
    cells: { inner: 10 * AU, outer: 1000 * AU, open: false, stride: 1 / 16 } as Level["cells"],
    infall: undefined,
    readAt: (orbit, _, place) => {
      const off = (orbit - gap.centre) / gap.wide;
      const lit = (slant * glow) / (8 * Math.PI * orbit * orbit);
      place.heat = (lit / RADIATION) ** 0.25;
      place.surface =
        scale * (reach / orbit) * Math.exp(-orbit / reach - gap.deep * Math.exp(-(off ** 2) / 2));
    },
    flowAt: () => 0,
    stirAt: () => 0,
    galeAt: () => null,
    blowingAt: () => 0,
  };
  return level as Level;
}

const stammlerDust = () =>
  dustOf(stammlerLevel(), STAMMLER.star, [0.01, 0, 0, 0], {
    traps: { ...TRAPS, share: 0 },
    grains: { ...GRAINS, breaking: 10, bulk: { icy: 1600, rocky: 1600 } },
    stirring: 1e-3,
    mixing: 2e-3,
    far: 1000 * AU,
    clumping: {
      ...CLUMPING,
      least: 0,
      most: NEVER,
      neededAt: (stokes, stirred) => 1 / Math.sqrt(1 + stokes / stirred),
    },
  });

test("the ring of Stammler and others 2019, whose grains clump once they weigh as much as the gas in the middle, begins to make planetesimals after about 0.3 million years, as their section 4 tells, within a quarter", () => {
  const dust = stammlerDust();
  dust.advance(0.225 * MEGAYEAR);
  assert.equal(dust.madeIn(80 * AU, 120 * AU).mass, 0);
  dust.advance(0.375 * MEGAYEAR);
  assert.ok(dust.madeIn(80 * AU, 120 * AU).mass > 0);
});

test("that ring turns to planetesimals as in their run, within a fifth of their 600 Earths", () => {
  const dust = stammlerDust();
  dust.advance(STAMMLER.ends);
  const made = dust.madeIn(80 * AU, 120 * AU).mass / STAMMLER.made;
  assert.ok(Math.abs(made - 1) < 1 / 5, `${made}`);
});

test("grains clump wherever those of Stokes numbers from 0.01 to 1 alone lie as thick as grains of their mean size need, and none do where the largest is smaller", () => {
  const leftBy = (breaking: number) => {
    const dust = dustOf(bumpLevel(), SUN_MASS, [1, 0, 0, 0], {
      traps: { ...TRAPS, share: 0 },
      grains: { ...GRAINS, breaking },
    });
    dust.advance(MEGAYEAR);
    return dust;
  };
  const madeBy = (dust: Dust) => dust.madeIn(BUMP.centre - BUMP.wide, BUMP.centre + BUMP.wide).mass;
  assert.equal(madeBy(leftBy(1.3)), 0);
  const dust = leftBy(2);
  const { largest, steep } = dust.grainsAt(BUMP.centre);
  const top = stokesOf(largest, GRAINS.bulk.rocky, 100);
  const sizes = Array.from(
    { length: 1000 },
    (_, index) => top * ((index + 0.5) / 1000) ** (1 / (4 - steep)),
  );
  const clumping = sizes.filter((size) => size > 0.01 && size < 1);
  const mean = clumping.reduce((sum, size) => sum + size, 0) / clumping.length;
  const thick = (dust.grainsAt(BUMP.centre).solid / 100) * (clumping.length / sizes.length);
  const needed = neededAt(mean, TURBULENCE);
  assert.ok(madeBy(dust) > 0.1 * dust.books.landed, `${madeBy(dust) / dust.books.landed}`);
  assert.ok(Math.abs(thick / needed - 1) < 0.05, `${thick} for ${needed} at ${mean}`);
});

test("cores in a ring share what they sweep from it by how fast they sweep, and take it as fast as the dust that lies there allows", () => {
  const dust = dustOf(bumpLevel(), SUN_MASS, [0.01, 0, 0, 0], {
    traps: { ...TRAPS, share: 0 },
    clumping: UNCLUMPED,
  });
  dust.advance(3 * MEGAYEAR);
  const [orbit, held, layer] = [BUMP.centre, dust.held(), dust.solidAt(BUMP.centre)];
  const [quick, slow] = [2, 1].map((times) => (times * 1e-3 * held) / (layer * 0.01 * MEGAYEAR));
  const stops = [quick, slow].map((sweeping) => ({ orbit, share: 0, isolated: false, sweeping }));
  const got = dust.advance(3.01 * MEGAYEAR, stops);
  const [taken, fallen] = [got[0] + got[1], held - dust.held()];
  assert.ok(Math.abs(got[0] / got[1] - 2) < 1e-9, `${got[0] / got[1]}`);
  assert.ok(Math.abs(taken / dust.books.taken - 1) < 1e-9, `${taken / dust.books.taken}`);
  assert.ok(taken > 0.9 * 3e-3 * held && taken <= 3e-3 * held, `${taken / held}`);
  assert.ok(fallen >= taken * (1 - 1e-9), `${fallen / taken}`);
});

const GAPPED = { hour: 0.25 * MEGAYEAR, ring: 25 * AU };

test("a gap holds a ring of dust at its outer wall that smooth disks lose sooner, by cells four times narrower the same within a third, and its books close", () => {
  const cloud = cloudOf(3);
  const { level } = gasDiskOf(star, cloud, 0.5);
  const [smooth, ringed, finer] = [
    {},
    { gap: GAPPED },
    { gap: GAPPED, finer: { cells: 4, steps: 1 } },
  ].map((setup) => dustOf(level, SUN_MASS, sharesOf(cloud), setup));
  for (const dust of [smooth, ringed, finer]) {
    dust.advance(3 * MEGAYEAR);
    assert.ok(Math.abs(booksOf(dust)) < 1e-12, `${booksOf(dust)}`);
  }
  assert.ok(ringed.held() > 5 * smooth.held(), `${ringed.held() / smooth.held()}`);
  assert.ok(smooth.held() < 2e-4 * smooth.books.landed, `${smooth.held() / smooth.books.landed}`);
  assert.ok(Math.abs(finer.held() / ringed.held() - 1) < 1 / 3, `${finer.held() / ringed.held()}`);
  const madeOf = (dust: Dust) => dust.madeIn(0.6 * GAPPED.ring, NEVER).mass;
  assert.ok(madeOf(ringed) > 2 * madeOf(smooth), `${madeOf(ringed) / madeOf(smooth)}`);
  assert.ok(
    Math.abs(madeOf(finer) / madeOf(ringed) - 1) < 1 / 4,
    `${madeOf(finer) / madeOf(ringed)}`,
  );
  let [most, ring] = [0, 0];
  for (let orbit = AU; orbit < 200 * AU; orbit *= 1.02) {
    if (ringed.solidAt(orbit) > most) {
      [most, ring] = [ringed.solidAt(orbit), orbit];
    }
  }
  assert.ok(ring > 0.75 * GAPPED.ring && ring < 1.05 * GAPPED.ring, `${ring / AU} AU`);
  assert.ok(ringed.solidAt(ring / 2) < 2e-2 * most, `${ringed.solidAt(ring / 2) / most}`);
  assert.ok(ringed.solidAt(ring * 2) < 0.1 * most, `${ringed.solidAt(ring * 2) / most}`);
});

test("grains up to a millimetre take in 0.4 square metres a kilogram at 850 µm, as Zormpas and others 2022 tell of the table of Birnstiel and others 2018", () => {
  const { taken } = opacityOf("organic", "850 µm", { largest: 1e-3, steep: 2.5 });
  assert.ok(Math.abs(taken - 0.4) < 0.05, `${taken}`);
});

const LUPUS: { far: number; bands: [Band, number][] } = {
  far: 150 * 3.0857e16,
  bands: [
    ["338 GHz", 338e9],
    ["225.4 GHz", 225.4e9],
  ],
};

const lightsOf = (suns: number, seed: number, isRinged: boolean) => {
  const drawn = cloudOf(seed);
  const mass = suns * SUN_MASS;
  const lit = {
    mass,
    glow: (time: number) => lifeIn(mass, 0, Math.max(time, 1e4 * YEAR)).glow,
    ...loneWindingOf(mass),
  };
  const cloud = { ...drawn, crowd: { ...drawn.crowd, light: 3.5 } };
  const { level, end } = gasDiskOf(lit, cloud, 0.5, null, 0, COARSE);
  const dust = dustOf(level, mass, sharesOf(drawn), isRinged ? { gap: gapOf(mass, seed) } : {});
  const place = { heat: 0, heatFall: 0, surface: 0, surfaceFall: 0 };
  const wider = 1.1;
  return [1, 2, 3].flatMap((age) => {
    const time = age * MEGAYEAR;
    if (time >= end) {
      return [];
    }
    dust.advance(time);
    const seen = MAKES.map(() => LUPUS.bands.map(() => 0));
    for (let near = 0.05 * AU; near < 1000 * AU; near *= wider) {
      const orbit = near * Math.sqrt(wider);
      level.readAt(orbit, time, place);
      const { solid, ...grains } = dust.grainsAt(orbit);
      if (!(place.surface > 1e-6) || !(solid > 0)) {
        continue;
      }
      const sky = (Math.PI * near * near * (wider * wider - 1)) / LUPUS.far ** 2;
      for (const [index, [band, frequency]] of LUPUS.bands.entries()) {
        for (const [which, make] of MAKES.entries()) {
          const share = slabOf(solid, opacityOf(make, band, grains));
          seen[which][index] += sky * share * planckOf(frequency, place.heat);
        }
      }
    }
    const [[, high], [, low]] = LUPUS.bands;
    return [
      seen.map(([short, long]) => ({
        slope: Math.log(short / long) / Math.log(high / low),
        flux: 1e29 * long,
      })),
    ];
  });
};

test("the light of made disks falls with its wavelength as Ansdell and others 2018 fit it in Lupus, the faster the fainter it is, within what a tenth of the flux makes in either band, over the span of two makes of grains", () => {
  const lights = [0.2, 0.5, 1].flatMap((suns) =>
    Array.from({ length: 48 }, (_, seed) =>
      lightsOf(suns, seed + 1, seed + 0.5 < 48 * GAPS.share),
    ).flat(),
  );
  const close = (Math.SQRT2 * 0.1) / Math.log(338 / 225.4);
  for (const [least, most] of [
    [0.35, 1],
    [1, 3],
    [3, 10],
    [10, 100],
  ]) {
    const off = MAKES.map((_, which) => {
      const here = lights
        .map((lit) => lit[which])
        .filter(({ flux }) => flux >= least && flux < most);
      assert.ok(here.length > 8, `${here.length} disks of ${least} to ${most} mJy`);
      const over = here.map(
        ({ flux, slope }) => slope - Math.max(2.19, 2.62 - 0.55 * Math.log10(flux)),
      );
      return over.reduce((sum, one) => sum + one, 0) / over.length;
    });
    const [low, high] = [Math.min(...off), Math.max(...off)];
    assert.ok(low < close && high > -close, `${off} off for ${least} to ${most} mJy`);
  }
});

test("a gap is dug at its hour however the dust is asked, and changes nothing before", () => {
  const cloud = cloudOf(3);
  const { level } = gasDiskOf(star, cloud, 0.5);
  const [smooth, once, often] = [{}, { gap: GAPPED }, { gap: GAPPED }].map((setup) =>
    dustOf(level, SUN_MASS, sharesOf(cloud), setup),
  );
  smooth.advance(GAPPED.hour);
  once.advance(GAPPED.hour);
  assert.equal(once.held(), smooth.held());
  once.advance(0.6 * MEGAYEAR);
  for (let step = 1; step <= 40; step++) {
    often.advance(0.015 * step * MEGAYEAR);
  }
  assert.ok(Math.abs(often.held() / once.held() - 1) < 0.01, `${often.held() / once.held()}`);
});

test("what the dust left in a new gap makes hangs on no step: steps four times shorter make as many planetesimals in its first 0.05 million years, within three percent", () => {
  const cloud = cloudOf(3);
  const { level } = gasDiskOf(star, cloud, 0.5);
  const [usual, short] = [1, 4].map((steps) => {
    const dust = dustOf(level, SUN_MASS, sharesOf(cloud), {
      gap: GAPPED,
      finer: { cells: 1, steps },
    });
    dust.advance(GAPPED.hour + 0.05 * MEGAYEAR);
    return dust.madeIn(0, NEVER).mass;
  });
  assert.ok(Math.abs(usual / short - 1) < 0.03, `${usual / short}`);
});

test("a disk whose gas begins past the cells of dust, as round a wide pair, is followed, and its books close", () => {
  const cloud = cloudOf(3);
  for (const hole of [100, 399, 401, 3000]) {
    const disk = gasDiskOf(star, cloud, 0.5, null, hole * AU);
    const dust = dustOf(disk.level, SUN_MASS, sharesOf(cloud));
    dust.advance(disk.end);
    assert.ok(dust.far > 3 * hole * AU, `${hole} AU: to ${dust.far / AU}`);
    assert.ok(Math.abs(booksOf(dust)) < 1e-12, `${hole} AU: ${booksOf(dust)}`);
  }
});

test("outer cores take their share of the pebbles of inner ones, and one at isolation stops them (Lambrechts and others 2019)", () => {
  const cloud = cloudOf(3);
  const disk = gasDiskOf(star, cloud, 0.5);
  const gotWith = (outer: { share: number; isolated: boolean }[]) => {
    const dust = dustOf(disk.level, SUN_MASS, sharesOf(cloud));
    dust.advance(0.1 * MEGAYEAR);
    const stops = outer.map((taking, index) => ({ ...taking, orbit: (8 - index) * AU }));
    const got = dust.advance(0.101 * MEGAYEAR, [
      ...stops,
      { orbit: 3 * AU, share: 0.2, isolated: false },
    ]);
    assert.ok(Math.abs(booksOf(dust)) < 1e-12);
    return got;
  };
  const [alone] = gotWith([]);
  const [first, second, behind] = gotWith([
    { share: 0.3, isolated: false },
    { share: 0.5, isolated: false },
  ]);
  assert.ok(alone > 0 && first > 0 && second > 0 && behind > 0);
  assert.ok(behind < alone, `${behind / alone}`);
  const [none, inner] = gotWith([{ share: 0, isolated: true }]);
  assert.equal(none, 0);
  assert.ok(inner <= alone, `${inner / alone}`);
});

test("planetesimals are made of what is frozen where they form: hardly any water well inside where the line of ice has come, all their share of it far beyond", () => {
  const cloud = cloudOf(5);
  const disk = gasDiskOf(star, cloud, 0.5);
  const dust = dustOf(disk.level, SUN_MASS, sharesOf(cloud));
  const lineOf = (heat: number) => {
    let orbit = disk.inner;
    while (disk.heatAt(orbit, MEGAYEAR) > heat) {
      orbit *= 1.01;
    }
    return orbit;
  };
  const shares = sharesOf(cloud);
  assert.equal(shares.length, KINDS.length);
  dust.advance(MEGAYEAR);
  const dry = dust.madeIn(0, lineOf(200));
  dust.advance(disk.end);
  const wet = dust.madeIn(2 * lineOf(100), NEVER);
  assert.ok(dry.mass > 0 && dry.water < 0.05 * dry.mass, `${dry.water / dry.mass}`);
  const all = shares[0] + shares[1] + shares[2];
  const share = wet.water / (wet.mass - wet.cold);
  assert.ok(Math.abs(share / (shares[2] / all) - 1) < 0.2, `${share} for ${shares[2] / all}`);
  assert.ok(dry.heat > wet.heat && wet.heat > 0);
});
