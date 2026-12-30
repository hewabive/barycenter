import {
  type Body,
  type Disk,
  type Doom,
  densityOf,
  GIGAYEAR,
  hillOf,
  type Physics,
  pullOf,
  rocheOf,
  type Skewed,
  type Slanted,
  SUN_MASS,
  starborn,
  swayOf,
  syncOf,
  tornAt,
  type Wreck,
  YEAR,
} from "@barycenter/nature";
import { evenly, type Fact, fact, lacks, marked, type Topic, topic } from "./facts.ts";
import {
  counted,
  degrees,
  figure,
  grainOf,
  lengthOf,
  lived,
  massOf,
  nth,
  share,
  span,
} from "./figures.ts";
import { strewnOf } from "./girdles.ts";
import { sunny } from "./roster.ts";
import { type Beat, beatOf, besideOf, noonOf } from "./skies.ts";
import { HEAVY, listed, type Subject, sharedBy } from "./subject.ts";

const BEAT_EXACT = 5e-4;
const NOON_LEAST = 0.01;
const ROCK_GRAIN = 3000;
const ICE_GRAIN = 900;
const WRECKS: Record<Wreck, string> = {
  break: "a small moon that broke up",
  tide: "a moon that tides drew down",
  return: "the moon it had gathered, drawn back down",
  gas: "the last moon its disk of gas dragged down",
};

function lockTold({ lock = 1, day }: Physics): string[] {
  if (lock === 1) {
    return ["locked to its year", "one face inward"];
  }
  const turns = Number.isInteger(2 * lock)
    ? `held ${Number.isInteger(lock) ? `${lock}:1` : `${2 * lock}:2`}, ${2 * lock} turns in two years`
    : `held by its tide, ${figure(lock, 5)} turns a year`;
  return [span(day), turns];
}

function tideTold(moon: Physics, host: Physics): string[] {
  const dense = densityOf(host.mass, host.radius);
  const torn = tornAt(host.radius, dense, densityOf(moon.mass, moon.radius));
  const pace = moon.orbit ** 6.5 / pullOf({ ...host, tide: host.tide ?? null }, moon.mass);
  if (moon.year === host.day) {
    return ["none, it circles as its planet turns"];
  }
  if (0.065 * pace > 10 * GIGAYEAR) {
    return ["too weak to move it"];
  }
  return moon.orbit > syncOf(host.mass, host.day)
    ? ["push it outward", `a hundredth of its distance in ${lived(0.065 * pace)}`]
    : [
        "draw it in",
        `torn apart at ${figure(torn / host.radius)} radii in ${lived(pace * (1 - (torn / moon.orbit) ** 6.5))}`,
      ];
}

export function lostTold({ physics }: Body, { kind, at, into }: Doom): [string, string] {
  const when = `in ${lived(at - physics.age)}`;
  switch (kind) {
    case "joined":
      return [`strikes ${into ?? "a neighbor"} and is gathered whole`, when];
    case "thrown":
      return ["is thrown out of the system", when];
    case "fallen":
      return ["falls into its star", when];
    case "drawn":
      return ["is drawn down into its star by tides", when];
  }
}

function pulledTold({ drawn }: Body, host: Body): string[] {
  if (drawn === null) {
    return ["too weak to have moved it"];
  }
  const oval = drawn.stretch >= 0.0005 ? `, stretched ${figure(drawn.stretch)}` : "";
  return [
    `drawn in by ${host.name} from ${lengthOf(drawn.from)}${oval}`,
    drawn.falls === null
      ? `it outlasts ${host.name}`
      : `falls into ${host.name} in ${lived(drawn.falls)}`,
  ];
}

function slantedTold({ by, of, lean, period, widest }: Slanted): string[] {
  if (by === "disk") {
    return ["in the plane of the disk it formed in"];
  }
  const why =
    by === "neighbors"
      ? "stirred by its neighbors within the room their orbits leave"
      : by === "near"
        ? "so near its star that it leans more, as the nearest planets do"
        : by === "inside"
          ? `tilted together with the other planets inside ${of}, whose orbit keeps the plane`
          : by === "cycles"
            ? `${of} swings it, trading its lean for a stretch of up to ${figure(widest ?? 0)}${period === null ? "" : ` and back once every ${span(period)}`}`
            : "thrown out of it when the giants of its zone scattered one another";
  return [`${degrees(lean)} to the plane its planets share`, why];
}

function skewedTold({ by, of, lean, born, period }: Skewed): string[] {
  if (by === "locked") {
    return [`upright on its orbit with ${of}, held by their tides`];
  }
  return [
    `${degrees(lean)} to the plane of its disk${lean > Math.PI / 2 ? ", turning backward" : ""}`,
    by === "birth"
      ? "so it was born"
      : `${degrees(born)} at birth, since its planets turn about the orbit of ${of} once every ${span(period ?? 0)}`,
  ];
}

function noonTold({ system, body, physics }: Subject): string | null {
  const noon = sunny(body) ? null : noonOf(system, body);
  if (noon === null || (!noon.west && Math.abs(noon.every / physics.day - 1) < NOON_LEAST)) {
    return null;
  }
  return `from noon to noon ${span(noon.every)}${noon.west ? ", its star rising in the west" : ""}`;
}

const beatTold = ({ more, less, off }: Beat) =>
  Math.abs(off) < BEAT_EXACT
    ? `at ${more}:${less}`
    : `${share(Math.abs(off))} ${off > 0 ? "over" : "under"} ${more}:${less}`;

function besideFacts({ system, body, physics }: Subject): Fact[] {
  const { inner, outer } = besideOf(system, body);
  const told = (ratio: number, line: string) => {
    const beat = beatOf(ratio);
    return beat === null ? line : `${line}, ${beatTold(beat)}`;
  };
  return sunny(body) || (inner === null && outer === null)
    ? []
    : [
        evenly(
          "Against its neighbors",
          inner === null
            ? null
            : told(
                physics.year / inner.physics.year,
                `its year is ${figure(physics.year / inner.physics.year, 4)} years of ${inner.name}`,
              ),
          outer === null
            ? null
            : told(
                outer.physics.year / physics.year,
                `a year of ${outer.name} is ${figure(outer.physics.year / physics.year, 4)} of its years`,
              ),
        ),
      ];
}

export function orbitFacts(subject: Subject, parent: Body): Fact[] {
  const { system, body, physics, solar, tided, given, made } = subject;
  const { shared } = body;
  const sway = swayOf(system, body.id);
  const within = sharedBy(subject);
  const hill = hillOf(physics.orbit, physics.mass, parent.physics.mass);
  const reached = body.parent === 0 ? given : made;
  const turned = solar && !tided ? "from the day given at its birth" : made;
  const holder = system.bodies.find(
    (moon) => moon.parent === body.id && moon.physics.year === physics.day,
  );
  const sharers = system.bodies.filter((other) => other.shared?.with === body.id);
  const near = physics.orbit * (1 - physics.stretch);
  const wide = physics.orbit * (1 + physics.stretch);
  const falls = (time: number | null) =>
    time === null ? `it outlasts ${parent.name}` : `falls into ${parent.name} in ${lived(time)}`;
  return [
    sway >= HEAVY
      ? fact(
          "Around",
          `the point it shares with ${listed(within)}`,
          `${share(sway)} of the way from ${within.length > 1 ? "them" : parent.name}`,
        )
      : fact("Around", within.length > 1 ? `${listed(within)} together` : parent.name),
    marked(
      fact(
        "Distance",
        lengthOf(physics.orbit),
        `${figure(physics.orbit / parent.physics.radius)} radii of ${parent.name}`,
      ),
      reached,
    ),
    fact("Year", span(physics.year)),
    marked(
      physics.lock !== undefined
        ? fact("Day", ...lockTold(physics), noonTold(subject))
        : fact(
            "Day",
            span(physics.day),
            holder === undefined ? null : `the month of ${holder.name}, one face to it`,
            noonTold(subject),
          ),
      turned,
    ),
    marked(
      physics.stretch < 0.0005
        ? fact("Shape of the orbit", "a circle")
        : fact(
            "Shape of the orbit",
            `an oval, stretched ${figure(physics.stretch)}`,
            `from ${lengthOf(near)} to ${lengthOf(wide)}`,
          ),
      reached,
    ),
    marked(
      fact(
        "Plane of the orbit",
        parent.parent !== null && body.slant === parent.tilt && body.node === parent.swing
          ? `that of the equator of ${parent.name}`
          : `${degrees(body.slant)} to the plane of the system${body.slant > Math.PI / 2 ? ", backward" : ""}`,
      ),
      given,
    ),
    ...(body.slanted === null ? [] : [fact("Why it lies so", ...slantedTold(body.slanted))]),
    marked(fact("Tilt", `${degrees(body.tilt)} to the plane of the system`), given),
    ...(body.skewed === null ? [] : [fact("Axis", ...skewedTold(body.skewed))]),
    ...(shared === null
      ? []
      : [
          shared.sway > Math.PI / 2
            ? fact(
                "Shares its orbit with",
                system.bodies[shared.with].name,
                `the two trade places every ${span(shared.chase / 2)} and come no nearer than ${degrees(Math.PI - shared.sway)}`,
                `their orbits differ by ${lengthOf(shared.lane * physics.orbit)}`,
              )
            : fact(
                "Shares its orbit with",
                system.bodies[shared.with].name,
                `keeps 60° ${shared.ahead > 0 ? "ahead of" : "behind"} it, swinging ${degrees(shared.sway)} either way every ${span(shared.chase)}`,
              ),
        ]),
    ...(sharers.length === 0 ? [] : [fact("Shares its orbit with", listed(sharers))]),
    ...(shared !== null || starborn(physics)
      ? []
      : [
          fact(
            "Tides",
            ...(sunny(parent) ? pulledTold(body, parent) : tideTold(physics, parent.physics)),
          ),
        ]),
    ...besideFacts(subject),
    ...(body.doomed === undefined ? [] : [fact("End", ...lostTold(body, body.doomed))]),
    ...(body.freed === null
      ? []
      : [
          fact(
            "Torn from",
            `${body.freed.from} by the pull of ${parent.name}`,
            `${lived(body.freed.since)} ago`,
            body.drawn !== null ? null : falls(body.freed.falls),
          ),
        ]),
    ...(body.gathered === null
      ? []
      : [
          fact(
            "Gathered",
            `from a ring of ${parent.name}`,
            `${lived(body.gathered.since)} ago`,
            body.gathered.turn > 1
              ? `the ${nth(body.gathered.turn)} moon of its line, each a fifth of the one before and made of its wreck`
              : null,
          ),
        ]),
    fact("Holds moons within", lengthOf(hill), `${figure(hill / physics.radius)} radii`),
  ];
}

export function spinFacts({ system, body, physics }: Subject): Fact[] {
  const holder = system.bodies.find(
    (other) => other.parent === body.id && other.physics.year === physics.day,
  );
  return [
    fact(
      "Day",
      span(physics.day),
      holder === undefined ? null : `the year of ${holder.name}, one face to it`,
    ),
    ...(body.skewed === null ? [] : [fact("Axis", ...skewedTold(body.skewed))]),
  ];
}

export function mateFacts({ system, body, physics, parent }: Subject): Fact[] {
  const mate =
    system.bodies
      .filter((other) => other.parent === body.id && starborn(other.physics))
      .sort((left, right) => left.physics.orbit - right.physics.orbit)[0] ?? parent;
  if (!starborn(physics) || mate === null || (body.lobe <= 0 && body.passages.length === 0)) {
    return [];
  }
  const when = (seconds: number) => `${(seconds / GIGAYEAR).toFixed(6)} billion years`;
  return [
    body.lobe >= 0.999
      ? fact("Room", `fills all the room it has beside ${mate.name}`, "its gas spills toward it")
      : fact("Room", `fills ${share(body.lobe)} of the width it may have beside ${mate.name}`),
    ...body.passages.map((passage): Fact => {
      const { kind, mass, from, until, since, rate, lost } = passage;
      const other = passage.with ?? "its companions";
      if (kind === "shed") {
        return fact(
          "Threw off",
          `its envelope, ${massOf(mass)}`,
          `${lived(since)} ago, at ${when(from)}`,
          passage.with === null ? null : `${other} was inside it and came out near`,
        );
      }
      const way = kind === "gave" ? "to" : "from";
      const gone = lost === undefined ? null : `${massOf(lost)} of it left the pair`;
      return until === null
        ? fact(
            kind === "gave" ? "Gives gas" : "Takes gas",
            `${counted((rate * YEAR) / SUN_MASS, "sun")} a year ${way} ${other}`,
            `${massOf(mass)} since ${when(from)}, ${lived(since)} ago`,
            gone,
          )
        : fact(
            kind === "gave" ? "Gave gas" : "Took gas",
            `${massOf(mass)} ${way} ${other}`,
            `from ${when(from)} for ${lived(until - from)}, ended ${lived(since - (until - from))} ago`,
            gone,
          );
    }),
  ];
}

const ringFact = ({ physics }: Body, disk: Disk): Fact =>
  fact(
    "Ring",
    `${figure(disk.inner / physics.radius)} to ${figure(disk.outer / physics.radius)} radii`,
    `density ${figure(disk.depth)}, ice ${share(disk.ice)}`,
    `${figure(disk.mass)} kg`,
    `grains of ${grainOf(disk.grain)}`,
    `${grainOf(disk.height * Math.sqrt(disk.inner * disk.outer))} deep`,
    `last fed ${lived(disk.since)} ago${disk.wreck === null ? "" : ` by ${WRECKS[disk.wreck]}`}`,
    `wears away by half every ${lived(Math.LN2 * disk.lasts)}`,
  );

export function aroundTopic({ system, body, physics, density }: Subject): Topic[] {
  const moons = system.bodies.filter((other) => other.parent === body.id).length;
  const strewn = strewnOf(body);
  const rings = physics.disks.filter((disk) => !strewn.includes(disk));
  const kind = sunny(body) ? "Planets" : "Moons";
  const tearing = (grain: number) =>
    figure(rocheOf(physics.radius, density, grain) / physics.radius);
  const belts = strewn.some((disk) => disk.gas > 0) ? "Disk" : "Belts";
  const strewnMass = massOf(strewn.reduce((sum, disk) => sum + disk.mass, 0));
  const facts = [
    moons === 0 ? lacks(kind) : fact(kind, String(moons)),
    ...(body.swallowed.length === 0
      ? []
      : [
          evenly(
            "Swallowed",
            ...body.swallowed.map(
              (taken) =>
                `${taken.name}${taken.of === null ? "" : `, a moon of ${taken.of}`}, ${massOf(taken.mass)}, ${lived(taken.since)} ago`,
            ),
          ),
        ]),
    ...(!sunny(body) && strewn.length === 0
      ? []
      : strewn.length === 0
        ? [lacks(belts)]
        : [
            strewn.length === 1
              ? fact(belts, strewnMass)
              : fact(belts, String(strewn.length), `${strewnMass} in all`),
          ]),
    ...(sunny(body)
      ? []
      : rings.length === 0
        ? [lacks("Ring")]
        : rings.map((disk) => ringFact(body, disk))),
    evenly(
      "Tears apart within",
      `${tearing(ROCK_GRAIN)} radii for rock`,
      `${tearing(ICE_GRAIN)} radii for ice`,
    ),
  ];
  const counts = [
    moons === 0 ? null : counted(moons, sunny(body) ? "planet" : "moon"),
    rings.length === 0 || sunny(body) ? null : rings.length === 1 ? "a ring" : "rings",
  ].filter((told) => told !== null);
  return topic("Around it", facts, counts.length === 0 ? "nothing" : counts.join(", "));
}
