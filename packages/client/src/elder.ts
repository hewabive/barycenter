import { type Physics, type Plan, type Survey, surveySystem } from "@barycenter/nature";
import { type Fate, fatesOf } from "./fate.ts";

export interface Elder {
  physics: Physics;
  host: Physics | null;
}

export interface Asked {
  ticket: number;
  seed: number;
  plan: Plan;
  name: string;
  from: number;
  until: number;
}

export interface Answered extends Omit<Fate<Elder>, "sure"> {
  ticket: number;
}

const systems = new Map<number, Survey>();
let kept = "";
let latest = 0;

const systemAt = ({ seed, plan }: Asked, age: number): Survey => {
  const known = systems.get(age) ?? surveySystem(seed, { ...plan, age });
  systems.set(age, known);
  return known;
};
const breath = () => new Promise<void>((done) => setTimeout(done));

addEventListener("message", async ({ data }: MessageEvent<Asked>) => {
  latest = data.ticket;
  const key = JSON.stringify([data.seed, { ...data.plan, age: null }]);
  if (key !== kept) {
    kept = key;
    systems.clear();
  }
  const read = (age: number): Elder | null => {
    const { bodies } = systemAt(data, age);
    const body = bodies.find(({ name }) => name === data.name);
    return body === undefined
      ? null
      : {
          physics: body.physics,
          host: body.parent === null ? null : bodies[body.parent].physics,
        };
  };
  for (const fate of fatesOf(read, data.from, data.until)) {
    if (latest !== data.ticket) {
      return;
    }
    if (fate.sure) {
      postMessage({ found: fate.found, gone: fate.gone, ticket: data.ticket } satisfies Answered);
    }
    await breath();
  }
});
