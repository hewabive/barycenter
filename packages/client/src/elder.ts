import {
  type Body,
  describedOf,
  GIGAYEAR,
  type Physics,
  type Plan,
  type Survey,
  sketchSystem,
  surveyWithDoomed,
} from "@barycenter/nature";
import { AGE_LEAST, AGE_MOST } from "./choice.ts";
import { type Fate, fatesOf, sampledOf } from "./fate.ts";
import {
  apartOf,
  doingsOf,
  emptied,
  type Glimpse,
  glimpseOf,
  leftAt,
  type StarLife,
  starsOf,
} from "./glimpse.ts";

export interface Elder {
  physics: Physics;
  host: Physics | null;
}

interface Asking {
  ticket: number;
  seed: number;
  plan: Plan;
}

export interface AskedBody extends Asking {
  task: "body";
  name: string;
  from: number;
  until: number;
}

export interface AskedStars extends Asking {
  task: "stars";
  now: number;
  names: string[];
}

export type Asked = AskedBody | AskedStars;

export type Answered = { ticket: number } & (
  | ({ task: "body" } & Omit<Fate<Elder>, "sure">)
  | { task: "stars"; lives: StarLife[] }
);

const GRID = 48;
const SAMPLES_MOST = 420;
const BREATHS = 16;

const systems = new Map<number, Survey>();
let kept = "";
let latest = 0;

const systemAt = ({ seed, plan }: Asking, age: number): Survey => {
  const known = systems.get(age) ?? surveyWithDoomed(seed, { ...plan, age });
  systems.set(age, known);
  return known;
};
const breath = () => new Promise<void>((done) => setTimeout(done));
const answer = (told: Answered) => postMessage(told);

async function followBody(asked: AskedBody): Promise<void> {
  const { ticket, name, from, until } = asked;
  const read = (age: number): Elder | null => {
    const { bodies } = systemAt(asked, age);
    const body = bodies.find((other) => other.name === name);
    return body === undefined
      ? null
      : {
          physics: body.physics,
          host: body.parent === null ? null : bodies[body.parent].physics,
        };
  };
  for (const { found, gone, sure } of fatesOf(read, from, until)) {
    if (latest !== ticket) {
      return;
    }
    if (sure) {
      answer({ task: "body", ticket, found, gone });
    }
    await breath();
  }
}

async function followStars({ ticket, seed, plan, now, names }: AskedStars): Promise<void> {
  const told = describedOf(sketchSystem(seed, plan));
  if (told === null) {
    answer({ task: "stars", ticket, lives: [] });
    return;
  }
  const bare = { star: null, layout: emptied(told) };
  const read = (age: number) =>
    new Map<string, Glimpse>(
      starsOf(sketchSystem(seed, { ...bare, age })).map((star) => [
        star.name,
        { ...glimpseOf(star.physics), age },
      ]),
    );
  const callings = [...read(now).keys()];
  const [least, most] = [AGE_LEAST * GIGAYEAR, AGE_MOST * GIGAYEAR];
  const grid = Array.from({ length: GRID + 1 }, (_, at) => least * (most / least) ** (at / GRID));
  const apart = (left: Map<string, Glimpse>, right: Map<string, Glimpse>) =>
    Math.max(...callings.map((calling) => apartOf(left.get(calling), right.get(calling))));
  const sampling = sampledOf(read, apart, grid, SAMPLES_MOST);
  let step = sampling.next();
  while (!step.done) {
    if (step.value % BREATHS === 0) {
      await breath();
      if (latest !== ticket) {
        return;
      }
    }
    step = sampling.next();
  }
  const samples = step.value;
  if (callings.length !== names.length) {
    answer({ task: "stars", ticket, lives: [] });
    return;
  }
  const wholes = new Map<number, Body[]>();
  const wholeAt = (age: number): Body[] => {
    const known = wholes.get(age) ?? sketchSystem(seed, { ...plan, age }).bodies;
    wholes.set(age, known);
    return known;
  };
  const lives: StarLife[] = [];
  for (const [at, name] of names.entries()) {
    const glimpses = samples.flatMap(({ seen }) => seen.get(callings[at]) ?? []);
    const last = glimpses[glimpses.length - 1].age;
    const readings = [leftAt(glimpses) ?? last, last].flatMap(
      (age) => wholeAt(age).find((body) => body.name === name) ?? [],
    );
    lives.push({
      name,
      glimpses,
      doings: doingsOf(readings),
      gone: !samples[samples.length - 1].seen.has(callings[at]),
    });
    await breath();
    if (latest !== ticket) {
      return;
    }
  }
  answer({ task: "stars", ticket, lives });
}

addEventListener("message", ({ data }: MessageEvent<Asked>) => {
  latest = data.ticket;
  if (data.task === "stars") {
    followStars(data).catch((error) => {
      answer({ task: "stars", ticket: data.ticket, lives: [] });
      throw error;
    });
    return;
  }
  const key = JSON.stringify([data.seed, { ...data.plan, age: null }]);
  if (key !== kept) {
    kept = key;
    systems.clear();
  }
  followBody(data);
});
