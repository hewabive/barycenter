import assert from "node:assert/strict";
import { test } from "node:test";
import { Matrix4, PerspectiveCamera, Vector3 } from "three";
import { deckOf, openFar, paneOf, SIGHT, sightCells, sightOf, spotOf } from "../src/sight.ts";

const dish = { inner: 10, outer: 100, top: 20, steep: 0.2, lopsided: 0 };
const eyes = [
  new Vector3(60, 5, 10),
  new Vector3(3, 1, -2),
  new Vector3(90, 40, -20),
  new Vector3(300, 12, 100),
  new Vector3(-250, -30, 40),
];
const aims = [new Vector3(), new Vector3(400, 30, 80), new Vector3(20, -300, 10)];

const within = (value: number, low: number, count: number, cells: number) =>
  value * (cells - 1) >= low && value * (cells - 1) <= low + count - 1;

test("the lit pane of the map holds every ray of the view", () => {
  const place = new Matrix4().makeRotationX(0.4).setPosition(7, -3, 5);
  for (const eye of eyes) {
    for (const aim of aims) {
      const camera = new PerspectiveCamera(50, 1.7, 1, 1e4);
      camera.position.copy(eye);
      camera.lookAt(aim);
      camera.applyMatrix4(place);
      camera.updateMatrixWorld();
      const sight = sightOf(eye, dish);
      assert.ok(sight !== null);
      const cells = sightCells(sight, 1e-3, 1);
      const pane = paneOf(sight, cells, camera, place);
      const into = place.clone().invert().multiply(camera.matrixWorld);
      for (let at = 0; at < 2000; at++) {
        const [across, up] = [(at * 0.618034) % 1, (at * 0.754878) % 1];
        const ray = new Vector3(2 * across - 1, 2 * up - 1, 0.5)
          .applyMatrix4(camera.projectionMatrixInverse)
          .transformDirection(into);
        const [turn, slope] = spotOf(sight, ray);
        if (turn < 0 || turn > 1 || slope < 0 || slope > 1) {
          continue;
        }
        assert.ok(pane !== null);
        assert.ok(within(turn, pane.left, pane.wide, cells.x), `${turn} ${pane.left}`);
        assert.ok(within(slope, pane.low, pane.high, cells.y), `${slope} ${pane.low}`);
      }
    }
  }
});

test("a disk seen from high over it needs no map of the directions", () => {
  assert.equal(sightOf(new Vector3(100, 900, 0), dish), null);
});

test("the map laid along the disk holds every steep ray that meets the dust", () => {
  for (const eye of [new Vector3(300, 200, 50), new Vector3(140, 45, 0), new Vector3(20, 90, 5)]) {
    const rim = deckOf(eye, dish);
    for (let at = 0; at < 3000; at++) {
      const share = (at * 0.618034) % 1;
      const reach = dish.inner + (dish.outer - dish.inner) * share;
      const turn = 2 * Math.PI * ((at * 0.754878) % 1);
      const high = dish.steep * reach * (2 * ((at * 0.56984) % 1) - 1);
      const ray = new Vector3(reach * Math.cos(turn), high, reach * Math.sin(turn)).sub(eye);
      if (Math.abs(ray.y) < 1.02 * dish.steep * Math.hypot(ray.x, ray.z)) {
        continue;
      }
      const met = ray.multiplyScalar(-eye.y / ray.y).add(eye);
      const crossed = Math.hypot(met.x, met.z);
      assert.ok(crossed >= rim.x || rim.x <= dish.inner * 0.1, `${crossed} ${rim.x}`);
      assert.ok(crossed <= rim.y, `${crossed} ${rim.y}`);
    }
  }
});

test("a far disk takes a smaller map", () => {
  const cells = (far: number) => {
    const sight = sightOf(new Vector3(far, 0.05 * far, 0), dish);
    assert.ok(sight !== null);
    return sightCells(sight, 1e-3, 1);
  };
  assert.deepEqual(cells(150).toArray(), [SIGHT.turns, SIGHT.slopes]);
  assert.ok(cells(5000).x < 200 && cells(5000).y < 60, `${cells(5000).toArray()}`);
});

const kept = (camera: PerspectiveCamera, far: number) => {
  const [deep, shift] = [10, 14].map((at) => Math.fround(camera.projectionMatrix.elements[at]));
  return Math.fround(-far * deep) + shift <= far;
};

test("what stands before the far plane is kept, however far that is", () => {
  for (const far of [50, 1e4, 1e7, 2.5e8, 4e8, 1e10]) {
    const camera = new PerspectiveCamera(50, 1.5, 20, far);
    openFar(camera);
    assert.ok(kept(camera, 0.9 * far), `${far} away`);
  }
});

test("a far plane that a float can tell stays where it is", () => {
  const camera = new PerspectiveCamera(50, 1.5, 0.1, 50);
  openFar(camera);
  assert.ok(kept(camera, 49) && !kept(camera, 51));
});
