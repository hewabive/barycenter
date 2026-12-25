import {
  type Crust,
  createLander,
  railsOf,
  seenGlow,
  starborn,
  surveySystem,
} from "@barycenter/nature";
import { BUGGY_REACH, createBuggy } from "./buggy.ts";
import { address, type Choice, choiceOf, layoutNamed, planOf } from "./choice.ts";
import { createCourse } from "./course.ts";
import { CRAFT_REACH, createCraft } from "./craft.ts";
import { required } from "./dom.ts";
import { shiningOf } from "./looks.ts";
import { createSpace } from "./space.ts";
import { createTerrain } from "./terrain.ts";

const LOW_HEIGHT = 2e5;
export const STAND = 5.2;
const LOW_SHARE = 0.05;
const RAIL_SHADE = 0.4;
const SEED = 142;

const query = new URLSearchParams(location.search);
const asked = choiceOf(location.search);
export const flown: Choice = {
  seed: Number.isFinite(Number.parseInt(query.get("seed") ?? "", 10)) ? asked.seed : SEED,
  star: asked.star,
  age: asked.age,
  real: false,
  detail: 1,
  layout: layoutNamed(query.get("layout")),
  run: null,
};
export const search = new URLSearchParams(address(flown));
const wished = query.get("body");
export const lofty = Number.parseFloat(query.get("height") ?? "");
if (wished !== null) {
  search.set("body", wished);
}
if (Number.isFinite(lofty) && lofty > 0) {
  search.set("height", String(lofty));
}
export const grounded = query.get("land") === "1";
if (grounded) {
  search.set("land", "1");
}
history.replaceState(null, "", `?${search}`);

const survey = surveySystem(flown.seed, planOf(flown));
export const system = {
  ...survey,
  bodies: survey.bodies.map((body) => ({ ...body, radius: body.physics.radius / survey.unit })),
};
export const { unit, bodies } = system;
export const rails = railsOf(system);
export const lander = createLander(system);
export const footed = (crust: Crust): Crust => ({
  ...crust,
  surface: (body, time, x, y, z) => crust.surface(body, time, x, y, z) + STAND,
});

export const at = new Float64Array(3 * rails.count);
export const speed = new Float64Array(3 * rails.count);
export const candles = bodies.map(
  (body) => seenGlow(shiningOf(body.physics)) * body.physics.radius ** 2,
);

export const lowOver = (id: number) => Math.max(LOW_HEIGHT, LOW_SHARE * rails.radii[id]);
export const first =
  bodies.find((body) => body.name === wished)?.id ??
  bodies.find(
    (body) =>
      body.parent !== null && !starborn(body.physics) && starborn(bodies[body.parent].physics),
  )?.id ??
  0;

export const stage = required<HTMLElement>("#stage");

export const space = createSpace(stage, system, true);
export const probe = space.probe(CRAFT_REACH / unit);
export const craft = createCraft(unit);
export const course = createCourse(space.world, system, unit);
export const rail = createCourse(space.world, system, unit, RAIL_SHADE);

export const terrain = createTerrain(space, system);

export const rig = space.probe(BUGGY_REACH / unit);
export const buggy = createBuggy(unit);
buggy.frame.visible = false;
space.fore.add(craft.frame, craft.lights, buggy.frame);

export const named: [value: string, label: string][] = bodies.map((body) => [
  String(body.id),
  body.name,
]);
