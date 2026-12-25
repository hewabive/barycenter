import { createFlight, createFlyer, type Outcome, seek } from "@barycenter/nature";
import { aimAt } from "./cards.ts";
import { button, el, write } from "./dom.ts";
import { AUTO_LEVEL } from "./flying.ts";
import { card, choice } from "./forms.ts";
import { choose } from "./plans.ts";
import { lengthOf, spanOf, speedOf } from "./readout.ts";
import { plan, replan, route } from "./route.ts";
import { burning, driveNow, kicksNow, live, pick, runTo } from "./ship.ts";
import { bodies, first, lowOver, named, rails } from "./voyage.ts";

const QUEST_LEAD = 600;
const QUEST_BUDGET = 6;

const seeker = createFlyer(rails);

let quest: { run: Generator<number, Outcome, void>; target: number } | null = null;
let opening: number | null = null;
const questNote = el(
  "div",
  { class: "hint" },
  "Name a body and how high to pass it, and a push that takes the ship there is worked out and set into the plan.",
);
const questField = choice("The body to fly to", named, () => {});
questField.value = String(
  bodies.find((body) => body.parent === first)?.id ?? bodies.find((body) => body.id !== first)?.id,
);
const passField = el("input", {
  type: "number",
  min: "1",
  step: "10",
  placeholder: "low",
  title: "Height of the pass above the body in kilometers; empty for a low pass",
});
const openingButton = button("Run time to it", "Speed time up until that window opens", () => {
  if (opening !== null) {
    runTo(opening - QUEST_LEAD);
  }
});
openingButton.hidden = true;
const ask = () => {
  if (live.flight.wrecked !== null || burning()) {
    write(questNote, "A way is worked out for a ship that coasts.");
    return;
  }
  const to = Number(questField.value);
  const typed = Number.parseFloat(passField.value);
  const kicks = kicksNow();
  const since = kicks.reduce((latest, kick) => Math.max(latest, kick.time), live.flight.time);
  pick(Math.min(live.level, AUTO_LEVEL));
  opening = null;
  openingButton.hidden = true;
  aimAt(to);
  quest = {
    target: to,
    run: seek({
      rails,
      fly: seeker,
      flight: createFlight(live.flight.time, live.flight.state),
      plan: kicks,
      kick: {
        time: since + QUEST_LEAD,
        along: 0,
        north: 0,
        out: 0,
        about: null,
        drive: driveNow(),
      },
      target: to,
      height: Number.isFinite(typed) && typed > 0 ? typed * 1000 : lowOver(to),
    }),
  };
  write(questNote, "Thinking");
};
const answer = (to: number, { way, opening: later, trouble }: Outcome) => {
  const { name } = bodies[to];
  const lines: string[] = [];
  if (trouble === "same") {
    lines.push(`The ship already circles ${name}.`);
  } else if (trouble === "nested") {
    lines.push(
      `No way is worked out from a moon to a body beyond its planet. Leave ${bodies[live.about].name} first.`,
    );
  } else if (way === null || !way.settled) {
    lines.push(`No way to ${name} was found from here for now.`);
  } else {
    const { kick, approach, cost } = way;
    route.pushes += 1;
    plan.push({
      id: route.pushes,
      time: kick.time,
      along: kick.along,
      north: kick.north,
      out: kick.out,
      left: 1,
    });
    replan();
    choose(route.pushes);
    lines.push(
      `A push of ${speedOf(cost)} in ${spanOf(kick.time - live.flight.time)} is set into the plan. It passes ${lengthOf(approach.gap - rails.radii[to])} over ${name} ${spanOf(approach.time - kick.time)} later, at ${speedOf(approach.speed)}.`,
    );
  }
  if (later !== null) {
    opening = later.time;
    lines.push(
      `A ${way?.settled ? "cheaper " : ""}window opens in ${spanOf(later.time - live.flight.time)}: about ${speedOf(later.cost)}.`,
    );
  }
  openingButton.hidden = later === null;
  write(questNote, lines.join(" "));
};
export function think(): void {
  if (quest === null) {
    return;
  }
  const started = performance.now();
  do {
    const step = quest.run.next();
    if (step.done) {
      const { target: to } = quest;
      quest = null;
      answer(to, step.value);
      return;
    }
    write(questNote, `Thinking: ${step.value} paths flown`);
  } while (performance.now() - started < QUEST_BUDGET);
}
export const quests = card(
  "quests",
  "Transfer",
  el(
    "table",
    { class: "facts" },
    el("tr", {}, el("td", {}, "To"), el("td", {}, questField)),
    el("tr", {}, el("td", {}, "Pass"), el("td", {}, el("label", {}, passField, " km over it"))),
  ),
  el(
    "div",
    { class: "strip" },
    button("Find a way", "Work out a push that takes the ship past that body", ask),
    openingButton,
  ),
  questNote,
);
