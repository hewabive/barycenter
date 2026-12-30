import {
  type Sketch,
  type Survey,
  sketchWithDoomed,
  solarSketch,
  solarSurvey,
  surveyWithDoomed,
} from "@barycenter/nature";
import { type Choice, planOf } from "./choice.ts";
import { clocked } from "./clocked.ts";

export interface Scales {
  drawn: Sketch;
  real: Survey;
}

export const scalesOf = (next: Choice): Scales => {
  const plan = planOf(next);
  const [drawn, real] =
    next.run === null
      ? [sketchWithDoomed(next.seed, plan), surveyWithDoomed(next.seed, plan)]
      : [solarSketch(next.run, plan), solarSurvey(next.run, plan)];
  return { drawn: clocked(drawn, real), real };
};
