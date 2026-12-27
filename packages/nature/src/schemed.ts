import { midplaneOf, planeOf, poleOf } from "./courses.ts";
import { starborn } from "./physics.ts";
import * as Real from "./real.ts";
import { fullTurn, turnedBy } from "./swings.ts";
import type { Body, Plane, Scheme, Vector } from "./types.ts";
import { dot } from "./vector.ts";

interface Frame {
  x: Vector;
  y: Vector;
  z: Vector;
}

const UP: Vector = { x: 0, y: 1, z: 0 };
const STILL: Frame = { x: { x: 1, y: 0, z: 0 }, y: UP, z: { x: 0, y: 0, z: 1 } };

const carried = ({ x, y, z }: Frame, way: Vector): Vector => ({
  x: x.x * way.x + y.x * way.y + z.x * way.z,
  y: x.y * way.x + y.y * way.y + z.y * way.z,
  z: x.z * way.x + y.z * way.y + z.z * way.z,
});

const turned = ({ x, y, z }: Frame, from: Vector, to: Vector): Frame => ({
  x: turnedBy(x, from, to),
  y: turnedBy(y, from, to),
  z: turnedBy(z, from, to),
});

const sidedOf = (pole: Vector, base: Vector): Vector =>
  dot(pole, base) < 0 ? { x: -base.x, y: -base.y, z: -base.z } : base;

const planeFrom = ({ x, y, z }: Vector): Plane => ({
  slant: Real.acos(Math.max(-1, Math.min(1, y))),
  node: Real.atan2(x, z),
});

const nodeAt = (node: number): Vector => ({ x: Real.cos(node), y: 0, z: -Real.sin(node) });

const angleFrom = (way: Vector, { slant, node }: Plane): number => {
  const beside = {
    x: -Real.cos(slant) * Real.sin(node),
    y: Real.sin(slant),
    z: -Real.cos(slant) * Real.cos(node),
  };
  return Real.atan2(dot(way, beside), dot(way, nodeAt(node)));
};

const axisOf = (body: Body, frame: Frame): Pick<Scheme, "tilt" | "swing" | "roll"> => {
  const { slant, node } = planeFrom(carried(frame, poleOf(body)));
  const roll = angleFrom(carried(frame, nodeAt(body.swing)), { slant, node });
  return { tilt: slant, swing: node, roll };
};

export function schemed(bodies: Body[]): Scheme[] {
  const schemes: Scheme[] = [];
  const settle = (body: Body, frame: Frame, lane: Vector, apse: number) => {
    const way = carried(frame, midplaneOf(body));
    const star = starborn(body.physics);
    const base = star ? sidedOf(way, lane) : carried(frame, poleOf(body));
    const around = star ? turned(frame, way, base) : frame;
    schemes[body.id] = {
      ...planeFrom(lane),
      apse,
      ...axisOf(body, frame),
      midplane: star ? planeFrom(base) : body.midplane && planeFrom(way),
    };
    for (const child of bodies) {
      if (child.parent !== body.id) {
        continue;
      }
      const real = carried(around, planeOf(child));
      const drawn = sidedOf(real, base);
      const own = turned(around, real, drawn);
      const turn = angleFrom(carried(own, nodeAt(child.node)), planeFrom(drawn));
      settle(child, own, drawn, fullTurn(turn + child.apse));
    }
  };
  for (const body of bodies) {
    if (body.parent === null) {
      const disk = midplaneOf(body);
      const lane = sidedOf(disk, UP);
      settle(body, turned(STILL, disk, lane), lane, body.apse);
    }
  }
  return schemes;
}
