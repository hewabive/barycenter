import assert from "node:assert/strict";
import { test } from "node:test";
import { createLens, returnedShare, SURFACES } from "../src/lens.ts";

const lens = createLens(Math.tan(Math.PI / 9));

function followed(turns: number[], start: number, angle: number): number {
  const places = SURFACES.map((_, at) =>
    SURFACES.slice(0, at).reduce((sum, { next }) => sum + next, 0),
  );
  const [far, near] = turns;
  const path = [
    ...[...SURFACES.keys()].slice(0, far + 1),
    ...Array.from({ length: far - near }, (_, at) => far - 1 - at),
    ...[...SURFACES.keys()].slice(near + 1),
  ];
  let [high, along] = [start, 0];
  let [up, on] = [Math.sin(angle), Math.cos(angle)];
  path.forEach((at, step) => {
    const { bend, glass } = SURFACES[at];
    const before = at === 0 ? 1 : SURFACES[at - 1].glass;
    let reach = (places[at] - along) / on;
    for (let turn = 0; turn < 20; turn++) {
      const y = high + reach * up;
      const sag = bend === 0 ? 0 : (1 - Math.sqrt(1 - (bend * y) ** 2)) / bend;
      reach = (places[at] + sag - along) / on;
    }
    high += reach * up;
    along += reach * on;
    const [normalUp, normalOn] = [-bend * high, Math.sqrt(1 - (bend * high) ** 2)];
    const facing = up * normalUp + on * normalOn;
    if (step === far || step === 2 * far - near) {
      up -= 2 * facing * normalUp;
      on -= 2 * facing * normalOn;
      return;
    }
    const ratio = on > 0 ? before / glass : glass / before;
    const sine = up * normalOn - on * normalUp;
    const cosine = Math.sign(facing) * Math.sqrt(1 - (ratio * sine) ** 2);
    [up, on] = [
      ratio * sine * normalOn + cosine * normalUp,
      cosine * normalOn - ratio * sine * normalUp,
    ];
  });
  const plate = places[SURFACES.length - 1] + lens.back;
  return high + ((plate - along) / on) * up;
}

test("the lens has the focus of its patent", () => {
  assert.ok(Math.abs(lens.focus - 99.2) < 0.1, String(lens.focus));
  assert.ok(Math.abs(lens.back - 81.857) < 0.6, String(lens.back));
});

test("a ghost lands where a ray followed through the glass does", () => {
  const pairs = SURFACES.flatMap((_, far) =>
    SURFACES.slice(0, far).map((_, near) => [far, near]),
  ).filter(([far, near]) => far !== 5 && near !== 5 && far < 5 === near < 5);
  assert.equal(lens.ghosts.length, pairs.length);
  pairs.forEach((pair, at) => {
    const [x, slant] = lens.ghosts[at].image;
    const [start, angle] = [0.01, 0.0001];
    const met = followed(pair, start, angle) / lens.focus;
    assert.ok(
      Math.abs(met - (x * start + slant * angle)) < 1e-3 * Math.abs(met) + 1e-9,
      `${pair}: ${met} and ${x * start + slant * angle}`,
    );
  });
});

test("a coated face returns less than a hundredth and part of what bare glass does", () => {
  for (const [at, { glass }] of SURFACES.entries()) {
    const before = at === 0 ? 1 : SURFACES[at - 1].glass;
    if (glass === before) {
      continue;
    }
    const bare = ((glass - before) / (glass + before)) ** 2;
    const coated = returnedShare(at, 550);
    assert.ok(coated < 0.012 && coated <= bare + 1e-12, `${at}: ${coated} of ${bare}`);
  }
});
