import assert from "node:assert/strict";
import { test } from "node:test";
import { choiceOf } from "../src/choice.ts";
import { wayBack } from "../src/way.ts";

const flown = choiceOf("?seed=5&star=0.5&layout=empirical");

test("the way back from a flight opens the view the generator was left on", () => {
  const kept =
    "?seed=5&star=0.5&layout=empirical&scale=real&view=real&focus=Vir&camera=1,2,3&tick=9";
  assert.equal(wayBack(flown, kept), `index.html${kept}`);
});

test("a flight that began elsewhere goes back to its own system", () => {
  const own = "index.html?seed=5&star=0.5&layout=empirical&scale=real";
  for (const kept of [null, "?seed=6&star=0.5&layout=empirical", "?seed=5", "?system=sun&run=R0"]) {
    assert.equal(wayBack(flown, kept), own);
  }
});
