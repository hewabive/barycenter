import { spawn } from "node:child_process";
import { parseArgs } from "node:util";
import { cloudOf, metalsOf } from "../src/cloud.ts";
import { encountersOf, massOf, type Planet } from "../src/encounters.ts";
import { formingOf } from "../src/forming.ts";
import { lifeIn } from "../src/metals.ts";
import { gasDiskOf } from "../src/nebula.ts";
import { ASTRONOMICAL_UNIT, EARTH_MASS, JUPITER_MASS, SUN_MASS, YEAR } from "../src/physics.ts";

interface Kept {
  mass: number;
  orbit: number;
  stretch: number;
}

interface Disk {
  iron: number;
  cost: number;
  formed: Kept[];
  bodies: Kept[];
  ejected: Kept[];
  fallen: Kept[];
  joined: number;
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
