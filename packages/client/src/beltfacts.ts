import {
  ASTRONOMICAL_UNIT,
  type Body,
  type Disk,
  EARTH_MASS,
  type Sketch,
} from "@barycenter/nature";
import { KEPLER } from "./clocked.ts";
import { type Dossier, evenly, type Fact, fact, tile, topic } from "./facts.ts";
import { counted, degrees, figure, massesOf, massOf, share, span } from "./figures.ts";
import {
  crossing,
  girdleHeat,
  girdleKind,
  girdleName,
  ICY,
  type Swept,
  sweptOf,
} from "./girdles.ts";
import type { Listed } from "./roster.ts";

type Reach = Pick<Disk, "inner" | "outer">;

const ASTEROIDS: [number, string] = [4e-4, "the asteroid belt"];
const KUIPER: [number, string] = [0.0197, "the Kuiper belt"];

const far = (meters: number) => figure(meters / ASTRONOMICAL_UNIT);
const farOf = ({ inner, outer }: Reach, between = " to ") => {
  const [near, wide] = [far(inner), far(outer)];
  return near === wide ? `${near} AU` : `${near}${between}${wide} AU`;
};
export const warmOf = ({ bodies }: Sketch, owner: Body, { inner, outer }: Reach): string => {
  const [warm, cold] = [inner, outer].map((reach) => figure(girdleHeat(bodies, owner, reach)));
  return warm === cold ? `${warm} K` : `${warm}–${cold} K`;
};
export const reachOf = (girdles: Disk[]): Reach => ({
  inner: Math.min(...girdles.map((disk) => disk.inner)),
  outer: Math.max(...girdles.map((disk) => disk.outer)),
});
export const weightOf = (girdles: Disk[]): number =>
  girdles.reduce((sum, disk) => sum + disk.mass, 0);
export const laneOf = (owner: Body, disk: Disk) => owner.disks[owner.physics.disks.indexOf(disk)];

const sweptTold = ({ planet, ats }: Swept) =>
  `at ${ats.map(far).join(", ")} AU by ${planet.name}, where a body would go round ${ats
    .map((at) => figure((planet.physics.orbit / at) ** 1.5, 2))
    .join(", ")} times in one of its years`;

function girdleFacts(system: Sketch, owner: Body, disk: Disk): Fact[] {
  const { inner, outer, mass, gas, ice } = disk;
  const { year } = laneOf(owner, disk);
  const [first, last] = [inner, outer].map((reach) =>
    span(year * ((2 * reach) / (inner + outer)) ** KEPLER),
  );
  const [warm, cold] = [inner, outer].map((reach) =>
    figure(girdleHeat(system.bodies, owner, reach)),
  );
  const within = crossing(system.bodies, owner, disk);
  const swept = sweptOf(system.bodies, owner, disk);
  const [known, name] = ice >= ICY ? KUIPER : ASTEROIDS;
  return [
    fact("Reaches", farOf(disk)),
    gas > 0
      ? fact("Mass", `${massOf(mass)} of dust`, `in ${massOf(gas)} of gas`)
      : fact("Mass", ...massesOf(mass), `${figure(mass / EARTH_MASS / known, 2)} times ${name}`),
    {
      ...fact("Made of"),
      parts: [
        { name: "rock", share: 1 - ice, tint: "rock" } as const,
        { name: "ice", share: ice, tint: "water" } as const,
      ].filter((part) => part.share > 0),
    },
    warm === cold
      ? fact("Temperature", `${warm} K`)
      : evenly("Temperature", `${warm} K at its inner edge`, `${cold} K at its outer edge`),
    fact("Year", first === last ? first : `${first} to ${last}`),
    fact("Thickness", degrees(Math.atan(disk.height)), "to either side of its middle plane"),
    disk.depth >= 1
      ? fact("Dust", "opaque", `${figure(disk.depth)} deep`)
      : fact("Dust", `covers ${share(disk.depth)} of its face`),
    ...(disk.fade > 0 ? [fact("Thins out", `beyond ${far(disk.fade)} AU`)] : []),
    ...(within.length > 0 ? [fact("Holds", within.map((body) => body.name).join(", "))] : []),
    ...(swept.length > 0 ? [evenly("Swept clear", ...swept.map(sweptTold))] : []),
  ];
}

export function girdlesDossier(system: Sketch, { body, girdles }: Listed): Dossier {
  const whole = reachOf(girdles);
  const name = girdleName(girdles);
  const alone = girdles.length === 1;
  const gas = girdles.reduce((sum, disk) => sum + disk.gas, 0);
  return {
    name: `${name} of ${body.name}`,
    kind: girdleKind(girdles),
    tiles: [
      tile("Reaches", farOf(whole, "–")),
      tile(
        "Mass",
        massOf(weightOf(girdles)),
        gas > 0 ? `in ${massOf(gas)} of gas` : alone ? "" : "in all",
      ),
      tile("Temperature", warmOf(system, body, whole)),
    ],
    topics: girdles.flatMap((disk) =>
      topic(
        alone ? name : farOf(disk),
        girdleFacts(system, body, disk),
        `${girdleKind([disk])}, ${counted(disk.mass / EARTH_MASS, "earth")}`,
      ),
    ),
    foldable: false,
  };
}
