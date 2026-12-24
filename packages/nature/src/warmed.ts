import { type Warmth, warmthOf } from "./heat.ts";
import { wrapped } from "./interior.ts";
import { densityOf, starborn } from "./physics.ts";
import * as Real from "./real.ts";
import { warmings } from "./stages.ts";
import { roundingOf, tornAt, yieldOf } from "./tides.ts";
import { trim, trimDown, trimmed } from "./trims.ts";
import type { Body, Physics, Pull } from "./types.ts";

const ROUNDED_LEAST = 1e-12;
export const LYING_HEAT = 273.16;
const WARM_ROUNDS = 8;
const WARM_CLOSE = 1e-3;

export function rounded(
  bodies: Body[],
  pulling: (Pull[] | undefined)[],
  rounding: (number | null)[],
): Body[] {
  const own = heldOf(bodies, pulling, rounding);
  return own.map((body) => {
    const lead = body.shared === null ? null : own[body.shared.with];
    return lead === null || lead === undefined || body.physics.lock === undefined
      ? body
      : { ...body, physics: { ...body.physics, stretch: lead.physics.stretch } };
  });
}

function layInto(laid: Pull[], fresh: Pull[]): boolean {
  let found = 0;
  for (const { since, most, heat } of laid) {
    const next = fresh[found];
    if (since === next?.since && most === next.most && heat === next.heat) {
      found += 1;
    }
  }
  return found === fresh.length;
}

function heldAs(
  physics: Physics,
  host: Physics | null,
  fresh: Pull[] | undefined,
  shares: boolean,
  roundedTo: (tidal: Physics, host: Physics) => number,
): Physics {
  if (host === null || starborn(host) || starborn(physics) || physics.lock === undefined) {
    return physics;
  }
  const own = physics.pulls;
  const pulls = fresh !== undefined && own !== undefined && layInto(own, fresh) ? own : fresh;
  const laid = physics.laid ?? physics.stretch;
  if (pulls !== undefined && !wrapped(physics)) {
    const tidal = { ...physics, laid: trim(laid), pulls };
    const forced = pulls.some(({ heat }) => heat > 0);
    const loss = yieldOf({ ...physics, tide: physics.tide ?? null });
    const coldly = laid * Real.exp(-physics.age / roundingOf(physics, host.mass, loss));
    const pulled = forced || coldly > ROUNDED_LEAST;
    const grain = densityOf(physics.mass, physics.radius);
    const torn = tornAt(host.radius, densityOf(host.mass, host.radius), grain);
    const room = trimDown(1 - torn / physics.orbit);
    const stretch = pulled ? Math.min(trim(roundedTo(tidal, host)), room) : 0;
    return { ...tidal, stretch: Math.max(0, stretch) };
  }
  if (!(physics.stretch > 0) || shares) {
    return physics;
  }
  const loss = yieldOf({ ...physics, tide: physics.tide ?? null });
  const left = physics.stretch * Real.exp(-physics.age / roundingOf(physics, host.mass, loss));
  return { ...physics, stretch: trim(left), laid: physics.stretch };
}

function heldOf(
  bodies: Body[],
  pulling: (Pull[] | undefined)[],
  rounding: (number | null)[],
): Body[] {
  return bodies.map((body, at) => {
    const host = body.parent === null ? null : bodies[body.parent].physics;
    const physics = heldAs(
      body.physics,
      host,
      pulling[at],
      body.shared !== null,
      (tidal, host) => rounding[at] ?? warmthOf(tidal, host)?.stretch ?? 0,
    );
    return physics === body.physics ? body : { ...body, physics };
  });
}

export function warmedOf(
  physics: Physics,
  host: Physics,
  pulls: Pull[] | undefined,
  shares: boolean,
): {
  physics: Physics;
  dark: number | undefined;
  ease: number | undefined;
  stretch: number | null;
} {
  const warmingOf = ({ bands }: Physics) => (bands === undefined ? undefined : warmings.get(bands));
  let now = physics;
  let stretch: number | null = null;
  for (let round = 0; round < WARM_ROUNDS; round++) {
    const again = warmingOf(now)?.again;
    if (again == null) {
      break;
    }
    const found: (Warmth | null)[] = [];
    const held = heldAs(now, host, pulls, shares, (tidal) => {
      found.push(warmthOf(trimmed(tidal), host));
      return found[0]?.stretch ?? 0;
    });
    stretch = found.length > 0 ? held.stretch : stretch;
    const warmth = found.length > 0 ? found[0] : warmthOf(held, host);
    const next = again(warmth?.flow ?? 0, warmth?.beneath ?? null);
    const { winter: _, rain: __, limb: ___, radiant: ____, ...rest } = now;
    const { radius, heat, air, gases, bands, winter, rain, limb, radiant } = next;
    const moved = (heat - now.heat) / (found.length > 0 ? now.heat : LYING_HEAT);
    now = {
      ...rest,
      ...(bands === undefined ? {} : { bands }),
      ...(winter === undefined ? {} : { winter }),
      ...(rain === undefined ? {} : { rain }),
      ...(limb === undefined ? {} : { limb }),
      ...(radiant === undefined ? {} : { radiant }),
      radius,
      heat,
      air,
      gases,
    };
    if (Math.abs(moved) <= WARM_CLOSE) {
      break;
    }
  }
  const warming = warmingOf(now);
  return { physics: now, dark: warming?.dark, ease: warming?.ease, stretch };
}
