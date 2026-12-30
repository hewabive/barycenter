import { handedOf, type Passing, stirringOf } from "./cores.ts";
import { GRAVITY } from "./physics.ts";
import * as Real from "./real.ts";
import type { Squares } from "./swarm.ts";

export type Rider = Omit<Passing, "radius">;

export interface Ground {
  lying: number;
  body: number;
  width: number;
  squares: Squares;
  staying?: number;
}

export interface Swept {
  stretch: number;
  tilt: number;
  handed: Squares;
  sheared: Squares;
  span: number;
}

const EASED = 0.2;

const easedOf = (own: number, least: number, fall: number) =>
  own > least ? least + (own - least) * Real.exp(-fall) : own;

export function sweptOf(
  { mass, orbit, stretch, tilt }: Rider,
  { lying, body, width, squares, staying = 1 }: Ground,
  star: number,
  most: number,
  fine = 1,
): Swept {
  const hill = Real.cbrt(mass / (3 * star));
  const turn = Math.sqrt((GRAVITY * star) / (orbit * orbit * orbit));
  const pace = (turn * orbit * orbit * hill) / (3 * star * width);
  const own = [stretch * stretch, tilt * tilt];
  const both = [squares[0] + own[0], squares[1] + own[1]];
  const pastOf = (at: number[]) => [Math.sqrt(at[0]) / hill, Math.sqrt(at[1]) / hill] as const;
  const [shear, share] = [stirringOf(...pastOf(both)), handedOf(...pastOf(both))];
  const falls = [0, 1].map((along) =>
    own[along] > 0 ? (pace * lying * share[along]) / both[along] : 0,
  );
  const gains = [0, 1].map(
    (along) => pace * mass * shear[along] + (mass / lying) * falls[along] * own[along],
  );
  const span = [0, 1].reduce((least, along) => {
    const room = EASED * fine * (both[along] + hill * hill);
    const leads = own[along] > squares[along];
    return Math.min(
      least,
      room / Math.abs(staying * gains[along]),
      leads ? (EASED * fine) / falls[along] : least,
    );
  }, most);
  const left = [0, 1].map((along) =>
    easedOf(own[along], (body / mass) * squares[along], falls[along] * span),
  );
  const handedAt = (along: 0 | 1) => (mass * (own[along] - left[along])) / lying;
  const midway = ([0, 1] as const).map((along) => {
    const rise = staying * (handedAt(along) + pace * mass * shear[along] * span);
    return both[along] + Math.max(-both[along], rise + left[along] - own[along]) / 2;
  });
  const sheared = stirringOf(...pastOf(midway));
  return {
    stretch: left[0] === own[0] ? stretch : Math.sqrt(left[0]),
    tilt: left[1] === own[1] ? tilt : Math.sqrt(left[1]),
    handed: [handedAt(0), handedAt(1)],
    sheared: [pace * mass * sheared[0] * span, pace * mass * sheared[1] * span],
    span,
  };
}
