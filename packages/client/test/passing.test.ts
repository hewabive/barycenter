import assert from "node:assert/strict";
import { test } from "node:test";
import { GRAVITY, SUN_MASS, SUN_RADIUS, YEAR } from "@barycenter/nature";
import { Vector3 } from "three";
import { glowOf } from "../src/looks.ts";
import { fallTo, opacityOf, rimOf, soundOf, turnAt, whirlOf } from "../src/passing.ts";
import { RADIATION } from "../src/spectra.ts";
import { sentThrough, vaporOf } from "../src/vapors.ts";
import { shadeThrough } from "../src/whirls.ts";

const sunsAYear = (rate: number) => (rate * SUN_MASS) / YEAR;

test("the disk of Beta Lyrae is as thick at its rim as it is measured", () => {
  const gainer = { mass: 13 * SUN_MASS, radius: 6 * SUN_RADIUS, heat: 30000 };
  const lit = RADIATION * 13300 ** 4 * (15 / 58) ** 2;
  const ledges = whirlOf(gainer, sunsAYear(2.1e-5), 30 * SUN_RADIUS, lit);
  const rim = ledges[ledges.length - 1].high / SUN_RADIUS;
  assert.ok(Math.abs(rim - 6.5) < 1, `half as thick as ${rim} Suns`);
});

test("a thin disk shines away half of what its gas falls through", () => {
  const dwarf = { mass: SUN_MASS, radius: 0.01 * SUN_RADIUS, heat: 1 };
  const rate = sunsAYear(1e-9);
  const ledges = whirlOf(dwarf, rate, SUN_RADIUS, 0);
  const sent = ledges.slice(1).reduce((sum, ledge, at) => {
    const before = ledges[at];
    const flux = 0.5 * RADIATION * (ledge.heat ** 4 + before.heat ** 4);
    return sum + 2 * Math.PI * (ledge.at ** 2 - before.at ** 2) * flux;
  }, 0);
  const fallen = (0.5 * GRAVITY * dwarf.mass * rate) / dwarf.radius;
  assert.ok(Math.abs(sent / fallen - 1) < 0.08, `${sent / fallen} of it`);
});

test("a disk that takes in more gas is hotter and thicker at every ring", () => {
  const star = { mass: 2 * SUN_MASS, radius: 2 * SUN_RADIUS, heat: 9000 };
  const [slow, fast] = [1e-6, 1e-5].map((rate) =>
    whirlOf(star, sunsAYear(rate), 20 * SUN_RADIUS, 0),
  );
  slow.forEach((ledge, at) => {
    assert.ok(fast[at].heat > ledge.heat && fast[at].high >= ledge.high, `at ring ${at}`);
  });
});

test("gas is clear between the heat that burns dust and the heat that frees electrons", () => {
  const dense = 1e-5;
  const [dust, clear, hot] = [900, 2200, 12000].map((heat) => opacityOf(heat, dense));
  assert.ok(clear < 0.05 * dust && clear < 0.01 * hot, `${dust} ${clear} ${hot}`);
  assert.ok(soundOf(12000) > soundOf(6000) * Math.SQRT2);
});

test("the stream strikes a star wide for its pair and goes round a narrow one", () => {
  for (const share of [0.3, 1, 3]) {
    const [wide, narrow] = [0.2, 0.03].map((core) => fallTo(share, core));
    assert.ok(wide.hits && !narrow.hits, `at ${share} of the mass`);
    const { x, y } = narrow.path[narrow.path.length - 1];
    assert.ok(Math.abs(Math.hypot(x - 1, y) / rimOf(share) - 1) < 0.02, "and ends at the rim");
    assert.ok(rimOf(share) > 0.2 && rimOf(share) < 0.5, `a rim at ${rimOf(share)}`);
  }
});

test("a disk hides its star from its edge and not from above", () => {
  const ledges = [1, 2, 4, 8].map((at) => ({ at, high: 0.3 * at, heat: 5000, depth: 1e4 }));
  const star = new Vector3(0, 0.5, 0);
  const seen = (tilt: number) =>
    shadeThrough(ledges, star, new Vector3(100 * Math.cos(tilt), 100 * Math.sin(tilt), 0));
  assert.equal(seen(0.1), 0);
  assert.equal(seen(0.5), 1);
  assert.equal(seen(-0.5), 0, "from below its near half stands before the star");
  assert.equal(shadeThrough(ledges, new Vector3(3, 50, 0), new Vector3(4, -50, 1)), 0);
  assert.equal(shadeThrough(ledges, new Vector3(-50, 9, 3), new Vector3(50, 9, 3)), 1);
});

test("hotter gas is brighter and bluer", () => {
  const [cool, hot] = [4000, 20000].map((heat) => glowOf(heat).toArray());
  assert.ok(hot[1] > 30 * cool[1], `${hot[1] / cool[1]} as bright`);
  assert.ok(hot[2] / hot[0] > 1.5 * (cool[2] / cool[0]), `${hot} ${cool}`);
});

test("gas inside the dust of a young disk is clear at a slow fall and thick at a fast one", () => {
  const AU = 1.496e11;
  const herbig = { mass: 2.5 * SUN_MASS, radius: 2.5 * SUN_RADIUS, heat: 9000 };
  const ringAt = (rate: number, far: number) => {
    const ledges = whirlOf(herbig, sunsAYear(rate), 0.5 * AU, 0, 0.03 * AU, false);
    const after = ledges.findIndex(({ at }) => at >= far * AU);
    return ledges[after];
  };
  assert.ok(ringAt(1e-9, 0.12).depth < 0.5, `${ringAt(1e-9, 0.12).depth} deep`);
  assert.ok(ringAt(1e-8, 0.12).depth > 0.5 && ringAt(1e-8, 0.12).depth < 2);
  assert.ok(ringAt(1e-7, 0.12).depth > 2, `${ringAt(1e-7, 0.12).depth} deep`);
  for (const [rate, far, high] of [
    [1e-7, 0.06, 0.002],
    [1e-7, 0.12, 0.0045],
    [1e-6, 0.06, 0.0055],
    [1e-6, 0.2, 0.013],
  ]) {
    const off = ringAt(rate, far).high / AU / high;
    assert.ok(off > 0.5 && off < 2.2, `${off} of the height at ${far} AU for ${rate}`);
  }
  const { at, scale } = ringAt(1e-6, 0.05);
  assert.ok(scale * turnAt(herbig.mass, at) > soundOf(10000), "ionized near the star");
});

test("light finds its way between the lines of a gas", () => {
  const vapor = vaporOf(1000, 10);
  const column = 1 / Math.sqrt(vapor.clear * vapor.full);
  const [thin, middling, deep] = [1e-4, 1, 1e4].map((share) => sentThrough(vapor, share * column));
  assert.ok(thin > 0.95 && deep < 1e-3 && middling > thin * deep);
  assert.ok(
    middling > Math.exp(-vapor.full * column) && middling < Math.exp(-vapor.clear * column),
  );
  const even = { own: 1, clear: 1, full: 1 };
  assert.ok(Math.abs(sentThrough(even, 2) - Math.exp(-2)) < 1e-9, "one opacity, one law");
  assert.ok(Math.abs(Math.log10(vaporOf(2000, 10).own * 10) + 2.02) < 0.01, "a node of the table");
});
