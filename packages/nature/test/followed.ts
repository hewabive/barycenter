import { assemble, evolve, type Run } from "../src/nbody.ts";
import { ASTRONOMICAL_UNIT, GRAVITY } from "../src/physics.ts";
import type { Oval } from "../src/secular.ts";

export type Turns = [
  innerNearest: number,
  innerPlace: number,
  outerNearest: number,
  outerPlace: number,
];

function placed(pull: number, orbit: number, stretch: number, nearest: number, place: number) {
  let angle = place;
  for (let step = 0; step < 50; step++) {
    angle -= (angle - stretch * Math.sin(angle) - place) / (1 - stretch * Math.cos(angle));
  }
  const pace = Math.sqrt(pull / orbit) / (1 - stretch * Math.cos(angle));
  const round = Math.sqrt(1 - stretch ** 2);
  const turned = (x: number, y: number) => [
    x * Math.cos(nearest) - y * Math.sin(nearest),
    x * Math.sin(nearest) + y * Math.cos(nearest),
    0,
  ];
  return {
    at: turned(orbit * (Math.cos(angle) - stretch), orbit * round * Math.sin(angle)),
    speed: turned(-pace * Math.sin(angle), pace * round * Math.cos(angle)),
  };
}

export function followed(star: number, inner: Oval, outer: Oval, turns: number, from: Turns): Run {
  const scale = ASTRONOMICAL_UNIT / outer.orbit;
  const [near, far] = [inner.orbit * scale, ASTRONOMICAL_UNIT];
  const within = star + inner.mass;
  const one = placed(GRAVITY * within, near, inner.stretch, from[0], from[1]);
  const two = placed(GRAVITY * (within + outer.mass), far, outer.stretch, from[2], from[3]);
  const share = inner.mass / within;
  const up = { x: 0, y: 0, z: 1 };
  const jacobi = assemble(
    [
      { parent: null, mass: star, radius: 1e5, orbit: 0, bulge: 0, pole: up },
      { parent: 0, mass: inner.mass, radius: 1e5, orbit: near, bulge: 0, pole: up },
      { parent: 0, mass: outer.mass, radius: 1e5, orbit: far, bulge: 0, pole: up },
    ],
    Float64Array.from([0, 0, 0, ...one.at, ...two.at.map((x, axis) => x + share * one.at[axis])]),
    Float64Array.from([
      ...[0, 0, 0],
      ...one.speed,
      ...two.speed.map((x, axis) => x + share * one.speed[axis]),
    ]),
  );
  return evolve(jacobi, {
    cut: 0,
    span: turns * 2 * Math.PI * Math.sqrt(far ** 3 / (GRAVITY * star)),
  });
}
