import { spawn } from "node:child_process";
import { parseArgs } from "node:util";
import { cloudOf, metalsOf } from "../src/cloud.ts";
import { encountersOf, massOf, type Planet } from "../src/encounters.ts";
import { formingOf } from "../src/forming.ts";
import { lifeIn } from "../src/metals.ts";
import { gasDiskOf } from "../src/nebula.ts";
import {
  ASTRONOMICAL_UNIT,
  EARTH_MASS,
  GRAVITY,
  JUPITER_MASS,
  SUN_MASS,
  SUN_RADIUS,
  YEAR,
} from "../src/physics.ts";
import { createRandom } from "../src/random.ts";

interface Kept {
  mass: number;
  orbit: number;
  stretch: number;
}

interface Seen {
  counts: number[];
  singles: [number, number];
  multis: [number, number];
  ratios: [number, number][];
  apart: [number, number][];
  heavier: [number, number];
}

interface Disk {
  iron: number;
  cost: number;
  formed: Kept[];
  bodies: Kept[];
  ejected: Kept[];
  fallen: Kept[];
  joined: number;
  events: number;
  crossed: number | undefined;
  chain: number | undefined;
  broken: number | undefined;
  seen: Seen;
}

interface Row {
  name: string;
  made: number;
  target: number;
  low: number;
  high: number;
}

const PARTS = 4;
const GLOW_STEPS = 400;
const GIANT = 30;
const JUPITERS = [0.3, 3];
const FREE = { least: 0.33, most: 6660, wide: 10 };
const CHAIN = { least: 1, within: 1, members: 3 };
const SEEN = { least: 1, most: 6000, days: 100, looks: 2000 };
const FABRYCKY = [1409, 243, 85, 28, 8, 1];
const FULTON = {
  edges: Array.from({ length: 12 }, (_, step) => 0.03 * Math.exp(0.63 * step)),
  counts: [2.15, 1.6, 1.54, 2.7, 2.71, 8.83, 6.54, 9.39, 8.39, 4.6, 4.73],
};

const { values } = parseArgs({
  options: {
    disks: { type: "string", default: "1000" },
    age: { type: "string", default: "5" },
    part: { type: "string" },
  },
});
const disks = Number(values.disks);
const age = Number(values.age) * 1e9 * YEAR;

function keptOf(planet: Planet): Kept {
  return {
    mass: massOf(planet) / EARTH_MASS,
    orbit: planet.orbit / ASTRONOMICAL_UNIT,
    stretch: planet.stretch,
  };
}

function seenOf(bodies: Planet[], seed: number): Seen {
  const random = createRandom(seed + 7);
  const days = SEEN.days * 86400;
  const near = bodies.filter(
    (planet) =>
      massOf(planet) >= SEEN.least * EARTH_MASS &&
      massOf(planet) <= SEEN.most * EARTH_MASS &&
      2 * Math.PI * Math.sqrt(planet.orbit ** 3 / (GRAVITY * SUN_MASS)) <= days,
  );
  const normals = near.map((planet) => {
    const node = 2 * Math.PI * random.next();
    return [
      Math.sin(planet.tilt) * Math.sin(node),
      -Math.sin(planet.tilt) * Math.cos(node),
      Math.cos(planet.tilt),
    ];
  });
  const seen: Seen = {
    counts: Array.from({ length: FABRYCKY.length }, () => 0),
    singles: [0, 0],
    multis: [0, 0],
    ratios: [],
    apart: [],
    heavier: [0, 0],
  };
  const share = 1 / SEEN.looks;
  for (let look = 0; look < SEEN.looks; look++) {
    const z = 2 * random.next() - 1;
    const turn = 2 * Math.PI * random.next();
    const side = Math.sqrt(1 - z * z);
    const view = [side * Math.cos(turn), side * Math.sin(turn), z];
    const crossing = near.filter(
      (planet, index) =>
        Math.abs(
          view[0] * normals[index][0] + view[1] * normals[index][1] + view[2] * normals[index][2],
        ) <
        SUN_RADIUS / planet.orbit,
    );
    if (crossing.length === 0) {
      continue;
    }
    seen.counts[Math.min(crossing.length, FABRYCKY.length) - 1] += share;
    const tally = crossing.length === 1 ? seen.singles : seen.multis;
    for (const planet of crossing) {
      tally[0] += share * planet.stretch;
      tally[1] += share;
    }
    for (let index = 0; index < crossing.length - 1; index++) {
      const [inner, outer] = [crossing[index], crossing[index + 1]];
      seen.ratios.push([(outer.orbit / inner.orbit) ** 1.5, share]);
      const hill =
        Math.cbrt((massOf(inner) + massOf(outer)) / (3 * SUN_MASS)) *
        ((inner.orbit + outer.orbit) / 2);
      seen.apart.push([(outer.orbit - inner.orbit) / hill, share]);
      seen.heavier[0] += massOf(outer) > massOf(inner) ? share : 0;
      seen.heavier[1] += share;
    }
  }
  const merged = (pairs: [number, number][]) => {
    const bins = new Map<number, number>();
    for (const [value, weight] of pairs) {
      const key = Math.round(value * 1000) / 1000;
      bins.set(key, (bins.get(key) ?? 0) + weight);
    }
    return [...bins.entries()];
  };
  seen.ratios = merged(seen.ratios);
  seen.apart = merged(seen.apart);
  return seen;
}

function chainOf(made: ReturnType<typeof formingOf>): number[] {
  let best: number[] = [];
  let run: number[] = [];
  for (const [index, body] of made.bodies.entries()) {
    const member =
      body.solids + body.gas >= CHAIN.least * EARTH_MASS &&
      body.orbit <= CHAIN.within * ASTRONOMICAL_UNIT;
    if (member) {
      run.push(index);
    }
    if (!member || body.outer === null) {
      if (run.length > best.length) {
        best = run;
      }
      run = [];
    }
  }
  return best.length >= CHAIN.members ? best : [];
}

function diskOf(seed: number): Disk {
  const cloud = cloudOf(seed + 1);
  const metals = metalsOf(cloud);
  const glows = new Map<number, number>();
  const glow = (time: number) => {
    const key = Math.round(Math.log(Math.max(time, 1e4 * YEAR)) * GLOW_STEPS);
    const known = glows.get(key);
    if (known !== undefined) {
      return known;
    }
    const shining = lifeIn(SUN_MASS, metals, Math.exp(key / GLOW_STEPS)).glow;
    glows.set(key, shining);
    return shining;
  };
  const gas = gasDiskOf({ mass: SUN_MASS, glow }, cloud, (seed + 0.5) / 1000);
  const made = formingOf(gas, SUN_MASS, cloud, { luck: seed + 1 });
  const start = performance.now();
  const after = encountersOf(made, {
    star: SUN_MASS,
    age,
    luck: seed + 1,
    surfaceAt: (time) => lifeIn(SUN_MASS, metals, time).radius,
  });
  const cost = performance.now() - start;
  const chain = chainOf(made);
  const touched = after.encounters.find(({ bodies }) => bodies.some((id) => chain.includes(id)));
  return {
    iron: cloud.iron,
    cost,
    formed: made.bodies.map((body) => ({
      mass: (body.solids + body.gas) / EARTH_MASS,
      orbit: body.orbit / ASTRONOMICAL_UNIT,
      stretch: 0,
    })),
    bodies: after.bodies.map(keptOf),
    ejected: after.ejected.map(keptOf),
    fallen: after.fallen.map(keptOf),
    joined: after.encounters.reduce((sum, { joined }) => sum + joined.length, 0),
    events: after.encounters.length,
    crossed: after.encounters.find(({ scattered }) => scattered.length >= 2)?.time,
    chain: chain.length > 0 ? chain.length : undefined,
    broken: chain.length > 0 && touched !== undefined ? touched.time / YEAR : undefined,
    seen: seenOf(after.bodies, seed),
  };
}

function hire(part: number): Promise<Disk[]> {
  const told = ["--disks", String(disks), "--age", String(values.age), "--part", String(part)];
  return new Promise((resolve, reject) => {
    const child = spawn(process.execPath, [process.argv[1], ...told], {
      stdio: ["ignore", "pipe", "inherit"],
    });
    const chunks: Buffer[] = [];
    child.stdout.on("data", (chunk: Buffer) => {
      chunks.push(chunk);
    });
    child.on("error", reject);
    child.on("close", (code) => {
      if (code === 0) {
        resolve(JSON.parse(String(Buffer.concat(chunks))) as Disk[]);
      } else {
        reject(new Error(`The worker on part ${part} stopped with code ${code}.`));
      }
    });
  });
}

const mean = (values: number[]) =>
  values.length > 0 ? values.reduce((sum, value) => sum + value, 0) / values.length : 0;

function slopeOf(masses: number[], least: number, most: number): number {
  const span = Math.log(most / least);
  const meanLog = mean(masses.map((mass) => Math.log(mass / least)));
  let [low, high] = [-3, 3];
  for (let halving = 0; halving < 60; halving++) {
    const slope = (low + high) / 2;
    const expected =
      Math.abs(slope) < 1e-9
        ? span / 2
        : (span * Math.exp(slope * span)) / (Math.exp(slope * span) - 1) - 1 / slope;
    if (expected > meanLog) {
      high = slope;
    } else {
      low = slope;
    }
  }
  return -(low + high) / 2;
}

function rowsOf(found: Disk[]): Row[] {
  const count = found.length;
  const giants = found.flatMap(({ bodies }) =>
    bodies.filter(({ mass, orbit }) => mass >= GIANT && orbit <= 5),
  );
  const perHundred = (key: "formed" | "bodies", least: number) =>
    (100 *
      found
        .flatMap((disk) => disk[key])
        .filter(({ mass, orbit }) => mass >= least && mass <= 6000 && orbit >= 0.03 && orbit < 30.7)
        .length) /
    count;
  const free = found.flatMap(({ ejected, bodies }) => [
    ...ejected,
    ...bodies.filter(({ orbit }) => orbit > FREE.wide),
  ]);
  const freeIn = free.filter(({ mass }) => mass >= FREE.least && mass <= FREE.most);
  const jupiter = JUPITER_MASS / EARTH_MASS;
  const jupiters = free.filter(
    ({ mass }) => mass >= JUPITERS[0] * jupiter && mass <= JUPITERS[1] * jupiter,
  );
  const rows: Row[] = [
    {
      name: "giants of 30 Earths or more inside 5 AU, mean stretch (Kipping 2013: 0.222)",
      made: mean(giants.map(({ stretch }) => stretch)),
      target: 0.222,
      low: 0.111,
      high: 0.444,
    },
    {
      name: "those with stretch under 0.1 (Kipping 2013, fig. 3: 124 of 396)",
      made: giants.filter(({ stretch }) => stretch < 0.1).length / Math.max(1, giants.length),
      target: 124 / 396,
      low: 62 / 396,
      high: 248 / 396,
    },
    {
      name: "free or beyond 10 AU, 0.3 to 3 Jupiters, a star (Mroz 2017: 0.05, under 0.25)",
      made: jupiters.length / count,
      target: 0.05,
      low: 0,
      high: 0.25,
    },
    {
      name: "free or beyond 10 AU, 0.33 to 6660 Earths, a star (Sumi 2023: 21, 8 to 44)",
      made: freeIn.length / count,
      target: 21,
      low: 8,
      high: 44,
    },
    {
      name: "their slope in dN/dlog M (Sumi 2023: 0.96, 0.69 to 1.43)",
      made: slopeOf(
        freeIn.map(({ mass }) => mass),
        FREE.least,
        FREE.most,
      ),
      target: 0.96,
      low: 0.69,
      high: 1.43,
    },
    {
      name: "giants of 300 to 6000 Earths at 0.03 to 30.7 AU a hundred stars (Fulton 2021: 16.6)",
      made: perHundred("bodies", 300),
      target: 16.6,
      low: 8.3,
      high: 33.2,
    },
    {
      name: "giants of 30 to 6000 Earths there (Fulton 2021: 33.5)",
      made: perHundred("bodies", 30),
      target: 33.5,
      low: 16.75,
      high: 67,
    },
  ];
  const chains = found.filter(({ chain }) => chain !== undefined);
  rows.push({
    name: "chains of three or more caught bodies inside 1 AU kept whole (Izidoro 2017, 2021: 5 %, at most 10 %)",
    made: chains.filter(({ broken }) => broken === undefined).length / Math.max(1, chains.length),
    target: 0.05,
    low: 0,
    high: 0.1,
  });
  const counts = FABRYCKY.map((_, index) =>
    found.reduce((sum, { seen }) => sum + seen.counts[index], 0),
  );
  for (const index of [1, 2]) {
    const target = FABRYCKY[index] / FABRYCKY[index - 1];
    rows.push({
      name: `seen with ${index + 1} over seen with ${index} (Fabrycky 2014: ${FABRYCKY[index]} over ${FABRYCKY[index - 1]})`,
      made: counts[index] / counts[index - 1],
      target: Number(target.toFixed(3)),
      low: Number((target / 2).toFixed(3)),
      high: Number((target * 2).toFixed(3)),
    });
  }
  const tallied = (key: "singles" | "multis") => {
    const [sum, weight] = found.reduce(
      ([one, two], { seen }) => [one + seen[key][0], two + seen[key][1]],
      [0, 0],
    );
    return sum / Math.max(weight, 1e-12);
  };
  rows.push(
    {
      name: "mean stretch of planets seen alone (Xie 2016: 0.32)",
      made: tallied("singles"),
      target: 0.32,
      low: 0.16,
      high: 0.64,
    },
    {
      name: "mean stretch of planets seen with others (Xie 2016: 0.04, under 0.07)",
      made: tallied("multis"),
      target: 0.04,
      low: 0,
      high: 0.07,
    },
  );
  const ratios = found.flatMap(({ seen }) => seen.ratios);
  const shareOf = (pairs: [number, number][], test: (value: number) => boolean) =>
    pairs.filter(([value]) => test(value)).reduce((sum, [, weight]) => sum + weight, 0) /
    Math.max(
      pairs.reduce((sum, [, weight]) => sum + weight, 0),
      1e-12,
    );
  const upto = ratios.filter(([ratio]) => ratio <= 4);
  rows.push(
    {
      name: "seen neighbours closer than 1.5 in period (Fabrycky 2014, fig. 4: 0.097)",
      made: shareOf(upto, (ratio) => ratio < 1.5),
      target: 0.097,
      low: 0.048,
      high: 0.194,
    },
    {
      name: "seen neighbours closer than 2 in period (Fabrycky 2014, fig. 4: 0.40)",
      made: shareOf(upto, (ratio) => ratio < 2),
      target: 0.4,
      low: 0.2,
      high: 0.8,
    },
    {
      name: "seen at 2.0 to 2.1 over 1.9 to 2.0 in period (Fabrycky 2014, fig. 4: 44 over 22)",
      made:
        shareOf(upto, (ratio) => ratio >= 2 && ratio < 2.1) /
        Math.max(
          shareOf(upto, (ratio) => ratio >= 1.9 && ratio < 2),
          1e-12,
        ),
      target: 2,
      low: 1,
      high: 4,
    },
  );
  const apart = found.flatMap(({ seen }) => seen.apart).sort((one, two) => one[0] - two[0]);
  const whole = apart.reduce((sum, [, weight]) => sum + weight, 0);
  let middle = 0;
  for (let index = 0, sum = 0; index < apart.length; index++) {
    sum += apart[index][1];
    if (sum >= whole / 2) {
      middle = apart[index][0];
      break;
    }
  }
  const heavier = found.reduce(
    ([one, two], { seen }) => [one + seen.heavier[0], two + seen.heavier[1]],
    [0, 0],
  );
  rows.push(
    {
      name: "seen neighbours, median spacing in mutual Hill radii (Weiss 2018, fig. 14: 21.9)",
      made: middle,
      target: 21.9,
      low: 10.95,
      high: 43.8,
    },
    {
      name: "seen neighbours 10 mutual Hill radii or more apart (Weiss 2018: 0.93)",
      made: shareOf(apart, (value) => value >= 10),
      target: 0.93,
      low: 0.465,
      high: 1,
    },
    {
      name: "seen neighbours with the outer heavier (Weiss 2018: 0.654 larger)",
      made: heavier[0] / Math.max(heavier[1], 1e-12),
      target: 0.654,
      low: 0.327,
      high: 1,
    },
  );
  for (const [bin, target] of FULTON.counts.entries()) {
    const [inner, outer] = [FULTON.edges[bin], FULTON.edges[bin + 1]];
    const made =
      (100 *
        found
          .flatMap(({ bodies }) => bodies)
          .filter(
            ({ mass, orbit }) => mass >= 30 && mass <= 6000 && orbit >= inner && orbit < outer,
          ).length) /
      count /
      0.63;
    rows.push({
      name: `giants of 30 to 6000 Earths at ${inner.toFixed(3)} to ${outer.toFixed(3)} AU (Fulton 2021)`,
      made,
      target,
      low: target / 2,
      high: target * 2,
    });
  }
  return rows;
}

function print(line: string): void {
  process.stdout.write(`${line}\n`);
}

if (values.part !== undefined) {
  const part = Number(values.part);
  const seeds = Array.from({ length: disks }, (_, seed) => seed).filter(
    (seed) => seed % PARTS === part,
  );
  process.stdout.write(JSON.stringify(seeds.map(diskOf)));
} else {
  const start = performance.now();
  const found = (await Promise.all(Array.from({ length: PARTS }, (_, part) => hire(part)))).flat();
  const count = found.length;
  print(`${count} Sun disks with their clouds' metals, read at ${values.age} billion years.`);
  print("| row | module | target | ratio | bound |");
  print("|---|---|---|---|---|");
  for (const { name, made, target, low, high } of rowsOf(found)) {
    const held = made >= low && made <= high ? "within" : "outside";
    print(
      `| ${name} | ${made.toPrecision(3)} | ${target} | ${(made / target).toFixed(2)} | ${low}-${high} ${held} |`,
    );
  }
  const before =
    (100 * found.filter(({ formed }) => formed.some(({ mass }) => mass >= 300)).length) / count;
  const after =
    (100 * found.filter(({ bodies }) => bodies.some(({ mass }) => mass >= 300)).length) / count;
  const costs = found.map(({ cost }) => cost).sort((one, two) => one - two);
  const crossed = found
    .map(({ crossed: time }) => time)
    .filter((time) => time !== undefined)
    .sort((one, two) => one - two);
  const hosts = (key: "formed" | "bodies") => {
    const held = found
      .map((disk) => disk[key].filter(({ mass }) => mass >= 300).length)
      .filter((count) => count > 0);
    return mean(held).toFixed(2);
  };
  print(
    `Giants cross in ${((100 * crossed.length) / count).toFixed(1)} % of disks, median ${(crossed[crossed.length >> 1] / YEAR / 1e6).toFixed(1)} Myr, from ${(crossed[0] / YEAR / 1e6).toFixed(1)} to ${(crossed[crossed.length - 1] / YEAR / 1e6).toFixed(0)}; giants of 300 Earths a host ${hosts("formed")} at the gas's end, ${hosts("bodies")} after; beyond 30.7 AU ${((100 * found.flatMap(({ bodies }) => bodies).filter(({ mass, orbit }) => mass >= 30 && orbit > 30.7).length) / count).toFixed(1)} a hundred stars.`,
  );
  const chains = found.filter(({ chain }) => chain !== undefined);
  const broken = chains
    .map(({ broken: time }) => time)
    .filter((time) => time !== undefined)
    .sort((one, two) => one - two);
  const small = (disk: Disk) =>
    disk.bodies.filter(({ mass, orbit }) => mass >= 2 && mass <= 10 && orbit < 1).length;
  print(
    `Chains: ${chains.length} disks, ${broken.length} broken, median ${(broken[broken.length >> 1] / 1e6).toFixed(2)} Myr after start; bodies of 2 to 10 Earths inside 1 AU ${mean(found.map(small)).toFixed(2)} a star, ${mean(found.map((disk) => disk.formed.filter(({ mass, orbit }) => mass >= 2 && mass <= 10 && orbit < 1).length)).toFixed(2)} at the gas's end.`,
  );
  print(
    `Seen by number: ${FABRYCKY.map((_, index) => found.reduce((sum, { seen }) => sum + seen.counts[index], 0).toFixed(1)).join(", ")}; events ${mean(found.map(({ events }) => events)).toFixed(1)} a disk, most ${Math.max(...found.map(({ events }) => events))}.`,
  );
  print("");
  print(
    `Disks with a giant of 300 Earths: ${before.toFixed(1)} % at the gas's end, ${after.toFixed(1)} % after.`,
  );
  print(
    `Thrown out ${(found.reduce((sum, { ejected }) => sum + ejected.length, 0) / count).toFixed(2)}, fallen ${(found.reduce((sum, { fallen }) => sum + fallen.length, 0) / count).toFixed(2)}, merged ${(found.reduce((sum, { joined }) => sum + joined, 0) / count).toFixed(2)} a disk.`,
  );
  print(
    `Cost of the encounters a disk: ${mean(costs).toFixed(3)} ms on the mean, ${costs[Math.floor(count / 2)].toFixed(3)} median, ${costs[count - 1].toFixed(1)} most; ${((performance.now() - start) / 1000).toFixed(0)} s in all.`,
  );
}
