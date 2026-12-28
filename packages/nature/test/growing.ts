import assert from "node:assert/strict";
import { closestOf } from "../census/claims/measures.ts";
import { wearOf } from "../src/disks.ts";
import {
  ASTRONOMICAL_UNIT,
  classOf,
  type Physics,
  SUN_MASS,
  starborn,
  surveySystem,
} from "../src/index.ts";
import { YEAR } from "../src/physics.ts";
import type { Body } from "../src/types.ts";
import { grownSince, madeAnew, sketched, sprungSince, struckTimeOf, trimmedOf } from "./systems.ts";

export interface Grown {
  early: number;
  late: number;
  alone: number;
  sheets: number;
  heavy: number;
  molten: number;
  buried: string[];
}

export const GROWING = Array.from({ length: 25 }, (_, at) => at + 1);

export function grownOf(seeds: number[]): Grown {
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
  for (const seed of seeds) {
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
  return { early, late, alone, sheets, heavy, molten, buried };
}
