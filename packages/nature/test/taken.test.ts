import { test } from "node:test";
import { heldNear, heldStruck, heldTurns, TOLD, takenThrough } from "./taken.ts";

test("tides have taken the moons they could reach and left a planet turning with a heavy one, and none turning faster than its star holds it gains spin: worlds given by hand", async () => {
  heldTurns(await takenThrough(TOLD));
});

test("some moons circle faster than their planet turns, and planets held by their star keep some: worlds given by hand", async () => {
  heldNear(await takenThrough(TOLD));
});

test("planets given to merge keep of the spins and moons impacts leave rocky planets what published growth allows", async () => {
  heldStruck(await takenThrough(TOLD));
});
