import { spent } from "../census/claims/measures.ts";
import { type Body, type Sketch, starborn } from "../src/index.ts";
import { wrapped } from "../src/interior.ts";
import { MELTING, moltenOf } from "../src/physics.ts";
import { recordFor } from "../src/system.ts";
import { GASES, type Physics, type Surface } from "../src/types.ts";

const WATER = GASES.indexOf("water");
const STEAMY = 300;

const MELTED = 0.5;

const solid = ({ physics }: Body) => !starborn(physics) && !wrapped(physics);

function sunOf(body: Body, { bodies }: Sketch): Body | undefined {
  let sun = body.parent === null ? undefined : bodies[body.parent];
  while (sun !== undefined && !starborn(sun.physics)) {
    sun = sun.parent === null ? undefined : bodies[sun.parent];
  }
  return sun;
}

export function meltingIn(physics: Physics): { solid: Surface; molten: Surface } | null {
  const past = physics.vent?.past ?? [];
  const shares = past.map(({ heat, air, gases = [] }) =>
    moltenOf({ ...physics, heat, air, gases }),
  );
  const last = shares.findLastIndex((share) => share > MELTED);
  const solid = shares.slice(0, Math.max(0, last)).lastIndexOf(0);
  const molten = past.find((_, at) => at > solid && shares[at] > MELTED);
  return solid < 0 || molten === undefined ? null : { solid: past[solid], molten };
}

const pastOf = ({ physics }: Body) => physics.vent?.past ?? [];

export const steamy = ({ sea, air, gases, heat }: Surface) =>
  !sea && air > STEAMY && (gases?.[WATER] ?? 0) >= 0.5 && heat >= MELTING;

const starsIn = ({ bodies }: Sketch) => bodies.filter(({ physics }) => starborn(physics));

export function dwarfedOf(body: Body, system: Sketch): number | null {
  const sun = sunOf(body, system);
  const record = recordFor(system, body.name);
  if (
    !solid(body) ||
    sun === undefined ||
    sun.id !== body.parent ||
    starsIn(system).length !== 1 ||
    !spent(sun.physics) ||
    record === null
  ) {
    return null;
  }
  const marks = record.marks.filter((mark) => mark < body.physics.age);
  const last = Math.max(...marks);
  const step = pastOf(body).find(({ since }) => since === last);
  return step !== undefined && steamy(step) ? last : null;
}
