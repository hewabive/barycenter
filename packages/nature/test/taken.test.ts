import { test } from "node:test";
import { FIRST, heldNear, heldStruck, heldTurns, takenThrough } from "./taken.ts";

test("tides have taken the moons they could reach and left a planet turning with a heavy one, and none turning faster than its star holds it gains spin: the first of the seeds", async () => {
  heldTurns(await takenThrough(FIRST));
});

test("some moons circle faster than their planet turns, and planets held by their star keep some: the first of the seeds", async () => {
  heldNear(await takenThrough(FIRST));
});

test("made systems keep of the spins and moons impacts leave rocky planets what published growth allows: the first of the seeds", async () => {
  heldStruck(await takenThrough(FIRST));
});
