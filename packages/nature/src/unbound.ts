import { escapingOf, holdingOf } from "./boiling.ts";
import {
  type Boundary,
  type Built,
  builtOf,
  type Grains,
  type Held,
  heldOf,
  opacityTableOf,
  rootOf,
  SOLVE,
  type Turn,
} from "./envelope.ts";
import { labelOf } from "./isentropes.ts";
import { BOLTZMANN, DALTON, GAS_WEIGHT, GRAVITY, YEAR } from "./physics.ts";
import * as Real from "./real.ts";

export interface OutflowSetup {
  core: number;
  coreRadius: number;
  envelope: number;
  start: number;
  end: number;
  heat(time: number): number;
  density(time: number): number;
  fading: number;
  wide?: number;
  stored?: number;
  settling?: number;
  grains?: Grains;
  begun: number;
}

export interface OutflowNode {
  time: number;
  envelope: number;
  luminosity: number;
  turn: number;
  base: number;
  core: number;
  held: number;
  inside: number;
  energy: number;
  lift: number;
  pressure: number;
}

export interface OutflowTrack {
  nodes: OutflowNode[];
  steps: number;
  structures: number;
  ended: "time" | "bare" | "stuck";
  burst: number;
}

const OUTFLOW = {
  stored: 1e3,
  settling: 1e5 * YEAR,
  change: 0.04,
  reject: 3,
  fading: 0.1,
  age: 0.2,
  first: 10 * YEAR,
  overfull: 50,
  stride: 0.25,
  whole: 0.999,
  thinnest: 1e-3,
  gone: 1e-7,
  steps: 4000,
  rounds: 16,
  free: 2,
  close: [1e-7, 3e-4],
  bracketed: { stride: 1e-3, held: 1e-13, light: 1e-12, miss: 3e-3 },
};

export function outflowTrackOf(setup: OutflowSetup): OutflowTrack {
  const grains = setup.grains ?? "gas";
  const opacity = opacityTableOf(grains);
  const stored = (setup.stored ?? OUTFLOW.stored) * setup.core;
  const settling = setup.settling ?? OUTFLOW.settling;
  const soundAt = (heat: number) => (BOLTZMANN * heat) / (GAS_WEIGHT * DALTON);
  const boundaryOf = (heat: number, held: number, total: number, from: number): Boundary => {
    const sound = soundAt(heat);
    const deep = Math.max(0, Real.log(OUTFLOW.thinnest / (held * sound)));
    const density = held * Real.exp(deep);
    return {
      star: 1,
      orbit: 1,
      core: setup.core,
      coreRadius: setup.coreRadius,
      pressure: density * sound,
      heat,
      density,
      sound,
      grains,
      opacity,
      hill: false,
      reach: 1 / (1 / from + (deep * sound) / (GRAVITY * total)),
    };
  };
  const sonicOf = (heat: number, total: number) => (GRAVITY * total) / (2 * soundAt(heat));
  const calmIn = ({ turn, envelope: gas }: Built) =>
    turn === undefined || turn.gas > OUTFLOW.whole * gas;
  let structures = 0;
  let time = setup.start;
  const firstHeat = setup.heat(time);
  const outside = setup.density(time);
  if (!(outside > 0)) {
    return { nodes: [], steps: 0, structures, ended: "bare", burst: setup.envelope };
  }
  const age = setup.start - setup.begun;
  const wideOf = (total: number) =>
    Math.min(sonicOf(firstHeat, total), setup.wide ?? Number.POSITIVE_INFINITY);
  const contactOf = (gas: number, guess: number) => {
    const total = setup.core + gas;
    return heldOf(total, guess, boundaryOf(firstHeat, outside, total, wideOf(total)));
  };
  const coolingOf = ({ luminosity, built }: Held) => Math.abs(built.energy) / luminosity;
  let envelope = setup.envelope;
  let started = contactOf(envelope, 1e17);
  if (started === undefined || coolingOf(started) > age) {
    let guess = started?.luminosity ?? 1e17;
    const found = rootOf(
      (logGas: number) => {
        const tried = contactOf(Real.exp(logGas), guess);
        if (tried === undefined) {
          return OUTFLOW.overfull;
        }
        guess = tried.luminosity;
        return Real.log(coolingOf(tried) / age);
      },
      Real.log(envelope),
      OUTFLOW.stride,
      SOLVE.inner,
      "across",
    );
    envelope = found === undefined ? envelope : Real.exp(found.at);
    started = found === undefined ? undefined : contactOf(envelope, guess);
  }
  const burst = setup.envelope - envelope;
  const whole = setup.core + envelope;
  const wide = wideOf(whole);
  if (started?.built.turn === undefined) {
    return { nodes: [], steps: 0, structures, ended: "stuck", burst };
  }
  let { luminosity } = started;
  let built = started.built;
  let core = built.heat;
  let held =
    outside *
    Real.exp(
      -((GRAVITY * whole) / soundAt(firstHeat)) * (1 / wide - 1 / sonicOf(firstHeat, whole)),
    );
  const nodes: OutflowNode[] = [];
  const note = () =>
    nodes.push({
      time,
      envelope,
      luminosity,
      turn: built.turn?.radius ?? 0,
      base: built.heat,
      core,
      held,
      inside: built.envelope - (built.turn?.gas ?? 0),
      energy: built.energy - (built.turn?.energy ?? 0),
      lift: built.turn?.lift ?? 0,
      pressure: built.turn?.pressure ?? 0,
    });
  note();
  let span = OUTFLOW.first;
  let steps = 0;
  let [heldRate, lossRate, lightRate] = [0, 0, 0];
  let ended: OutflowTrack["ended"] = "time";
  while (time < setup.end && steps < OUTFLOW.steps) {
    span = Math.min(span, setup.end - time);
    if (setup.density(time + span) > 0) {
      span = Math.min(span, OUTFLOW.fading * setup.fading);
    }
    const heat = setup.heat(time + span);
    const outside = setup.density(time + span);
    const before = built.turn as Turn;
    const label = labelOf(before.pressure, before.heat);
    const total = setup.core + envelope;
    const sonic = sonicOf(heat, total);
    const free = held > OUTFLOW.free * outside;
    const balanceOf = (left: number, pushing: number, light: number, found: Built) => {
      if (!found.reached || found.turn === undefined) {
        return undefined;
      }
      const { turn } = found;
      const warmed = (core + (span / settling) * found.heat) / (1 + span / settling);
      const warmth =
        0.5 * ((found.warmth ?? 0) - turn.warmth + ((built.warmth ?? 0) - before.warmth));
      const cooled =
        (BOLTZMANN / (GAS_WEIGHT * DALTON)) * warmth * (labelOf(turn.pressure, turn.heat) - label) -
        stored * (warmed - core);
      const shone = 0.5 * (light + luminosity);
      return {
        left,
        light,
        pushing,
        warmed,
        found,
        misses: [(left - found.envelope) / left, (cooled / span - shone) / shone],
      };
    };
    const trialOf = (push: number, logLight: number) => {
      structures += 1;
      const gone = free
        ? span * escapingOf(total, Real.exp(push), outside, heat)
        : Math.max(0, push) * envelope;
      const light = Real.exp(logLight);
      const pushing = free
        ? Real.exp(push)
        : push > 0
          ? holdingOf(total, gone / span, outside, heat)
          : outside * Real.exp(push);
      const left = envelope - gone;
      if (!(left > OUTFLOW.gone * setup.core)) {
        return undefined;
      }
      const boundary = boundaryOf(heat, pushing, setup.core + left, sonic);
      return balanceOf(left, pushing, light, builtOf(setup.core + left, light, boundary));
    };
    const bracketedOf = () => {
      const { stride, held: closeHeld, light: closeLight, miss } = OUTFLOW.bracketed;
      let guess = luminosity;
      let last: ReturnType<typeof balanceOf>;
      const at = (logHeld: number) => {
        const pushing = Real.exp(logHeld);
        const left = envelope - span * escapingOf(total, pushing, outside, heat);
        if (!(left > OUTFLOW.gone * setup.core)) {
          return 1e9;
        }
        const boundary = boundaryOf(heat, pushing, setup.core + left, sonic);
        const standing = heldOf(setup.core + left, guess, boundary, closeLight);
        if (standing === undefined) {
          return Number.NaN;
        }
        structures += standing.calls;
        guess = standing.luminosity;
        last = balanceOf(left, pushing, guess, standing.built);
        return last === undefined ? Number.NaN : -last.misses[1];
      };
      const found = rootOf(at, Real.log(held), stride, closeHeld);
      if (found === undefined) {
        return undefined;
      }
      const off = at(found.at);
      return Math.abs(off) < miss ? last : undefined;
    };
    const calmOf = () => {
      const light = Math.max(
        Math.abs(built.energy) / (time + span - setup.begun),
        (stored * (core - heat)) / settling,
      );
      let last: ReturnType<typeof balanceOf>;
      const found = rootOf(
        (logHeld) => {
          const pushing = Real.exp(logHeld);
          const left = envelope - span * escapingOf(total, pushing, outside, heat);
          if (!(left > OUTFLOW.gone * setup.core)) {
            return 1e9;
          }
          const boundary = boundaryOf(heat, pushing, setup.core + left, sonic);
          const tried = builtOf(setup.core + left, light, boundary);
          structures += 1;
          last = balanceOf(left, pushing, light, tried);
          return tried.reached ? Real.log(tried.envelope / left) : 1e9;
        },
        Real.log(held),
        0.1,
        1e-10,
      );
      return found !== undefined && last !== undefined && calmIn(last.found) ? last : undefined;
    };
    let [a, b] = [
      free
        ? Real.log(held) + heldRate * span
        : lossRate > 0
          ? lossRate * span
          : Math.min(-SOLVE.nudge, Real.log(held / outside)),
      Real.log(luminosity) + lightRate * span,
    ];
    let solved: ReturnType<typeof trialOf> = calmIn(built) ? calmOf() : undefined;
    const calm = solved !== undefined;
    for (let round = 0; solved === undefined && round < OUTFLOW.rounds; round++) {
      const trial = trialOf(a, b);
      if (trial === undefined) {
        break;
      }
      const [one, two] = trial.misses;
      if (Math.abs(one) < OUTFLOW.close[0] && Math.abs(two) < OUTFLOW.close[1]) {
        solved = trial;
        break;
      }
      const nudge = !free && a <= 0 ? -SOLVE.nudge : SOLVE.nudge;
      const [byHeld, byLight] = [trialOf(a + nudge, b), trialOf(a, b + SOLVE.nudge)];
      if (byHeld === undefined || byLight === undefined) {
        break;
      }
      const [j11, j21] = byHeld.misses.map((miss, at) => (miss - trial.misses[at]) / nudge);
      const [j12, j22] = byLight.misses.map((miss, at) => (miss - trial.misses[at]) / SOLVE.nudge);
      const determinant = j11 * j22 - j12 * j21;
      if (!(Math.abs(determinant) > 0)) {
        break;
      }
      let da = -(j22 * one - j12 * two) / determinant;
      let db = -(-j21 * one + j11 * two) / determinant;
      const most = Math.max(Math.abs(da), Math.abs(db));
      if (most > SOLVE.leap) {
        [da, db] = [(da * SOLVE.leap) / most, (db * SOLVE.leap) / most];
      }
      a = !free && a !== 0 && a > 0 !== a + da > 0 ? 0 : a + da;
      b += db;
    }
    solved ??= bracketedOf();
    const change =
      solved === undefined
        ? Number.POSITIVE_INFINITY
        : Math.max(
            Math.abs(Real.log(solved.left / envelope)),
            calm ? 0 : Math.abs(Real.log(solved.light / luminosity)),
          );
    if (solved === undefined || change > OUTFLOW.reject * OUTFLOW.change) {
      span *= solved === undefined ? 0.25 : Math.max(0.1, OUTFLOW.change / change);
      if (solved === undefined) {
        [heldRate, lossRate, lightRate] = [0, 0, 0];
      }
      if (span < 1e-6 * YEAR) {
        ended = "stuck";
        break;
      }
      continue;
    }
    [heldRate, lossRate, lightRate] = [
      Real.log(solved.pushing / held) / span,
      (1 - solved.left / envelope) / span,
      Real.log(solved.light / luminosity) / span,
    ];
    time += span;
    steps += 1;
    [envelope, luminosity, core, built, held] = [
      solved.left,
      solved.light,
      solved.warmed,
      solved.found,
      solved.pushing,
    ];
    note();
    if (envelope < 10 * OUTFLOW.gone * setup.core) {
      ended = "bare";
      break;
    }
    span = Math.min(
      span * Math.min(1.5, OUTFLOW.change / Math.max(change, 1e-9)),
      Math.max(span, OUTFLOW.age * (time - setup.start)),
    );
  }
  if (ended === "time" && time < setup.end) {
    ended = "stuck";
  }
  return { nodes, steps, structures, ended, burst };
}
