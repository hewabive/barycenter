export interface Swung {
  swing: number;
  pace: number;
  least: number;
  most: number;
}

export interface Contact {
  inner: number;
  outer: number;
  rank: number;
}

export interface Balance {
  paces: number[];
  pushes: number[];
}

const DUST = 1e-12;

interface Load {
  left: number[];
  room: number[];
}

interface Way {
  contact: number;
  onward: boolean;
}

function roadsFrom(at: number, contacts: Contact[], open: number[]): Way[] {
  return open.flatMap((contact) => [
    ...(contacts[contact].inner === at ? [{ contact, onward: true }] : []),
    ...(contacts[contact].outer === at ? [{ contact, onward: false }] : []),
  ]);
}

function reachedFrom(
  starts: number[],
  contacts: Contact[],
  open: number[],
  pushes: number[],
  dust: number,
  wanted: (at: number) => boolean,
): { seen: Map<number, Way | null>; found: number | null } {
  const seen = new Map<number, Way | null>(starts.map((at) => [at, null]));
  const queue = [...starts];
  for (const at of queue) {
    if (wanted(at)) {
      return { seen, found: at };
    }
    for (const way of roadsFrom(at, contacts, open)) {
      const { inner, outer } = contacts[way.contact];
      const next = way.onward ? outer : inner;
      if (!seen.has(next) && (way.onward || pushes[way.contact] > dust)) {
        seen.set(next, way);
        queue.push(next);
      }
    }
  }
  return { seen, found: null };
}

function sentAlong(
  seen: Map<number, Way | null>,
  found: number,
  contacts: Contact[],
  pushes: number[],
  most: (from: number) => number,
): { from: number; sent: number } {
  const ways: Way[] = [];
  let from = found;
  for (let way = seen.get(from); way; way = seen.get(from)) {
    ways.push(way);
    from = way.onward ? contacts[way.contact].inner : contacts[way.contact].outer;
  }
  const sent = ways.reduce(
    (least, { contact, onward }) => (onward ? least : Math.min(least, pushes[contact])),
    most(from),
  );
  for (const { contact, onward } of ways) {
    pushes[contact] = onward ? pushes[contact] + sent : Math.max(0, pushes[contact] - sent);
  }
  return { from, sent };
}

function carriedBy(
  nodes: number[],
  { left, room }: Load,
  contacts: Contact[],
  open: number[],
  pushes: number[],
  dust: number,
): { faster: Set<number>; slower: Set<number> } {
  const carry = (starts: () => number[], ends: (at: number) => boolean) => {
    for (;;) {
      const { seen, found } = reachedFrom(starts(), contacts, open, pushes, dust, ends);
      if (found === null) {
        return new Set(seen.keys());
      }
      const { from, sent } = sentAlong(seen, found, contacts, pushes, (first) =>
        Math.min(left[first], room[found]),
      );
      left[from] -= left[from] < Infinity ? sent : 0;
      room[found] -= room[found] < Infinity ? sent : 0;
    }
  };
  const wanting = () => nodes.filter((at) => left[at] > dust && left[at] < Infinity);
  const short = (at: number) => room[at] > dust && room[at] < Infinity;
  carry(wanting, short);
  const faster = carry(wanting, (at) => room[at] > dust);
  carry(() => nodes.filter((at) => left[at] === Infinity), short);
  const slower = new Set(
    nodes.filter(
      (at) =>
        !faster.has(at) && reachedFrom([at], contacts, open, pushes, dust, short).found !== null,
    ),
  );
  return { faster, slower };
}

function handedOn(contacts: Contact[], pushes: number[], dust: number): void {
  const order = contacts
    .map((_, at) => at)
    .sort((one, other) => contacts[one].rank - contacts[other].rank);
  for (let last = order.length - 1; last > 0; last--) {
    const { inner, outer } = contacts[order[last]];
    const open = order.slice(0, last);
    while (pushes[order[last]] > dust) {
      const { seen, found } = reachedFrom(
        [inner],
        contacts,
        open,
        pushes,
        dust,
        (at) => at === outer,
      );
      if (found === null) {
        break;
      }
      const { sent } = sentAlong(seen, found, contacts, pushes, () => pushes[order[last]]);
      pushes[order[last]] -= sent;
    }
  }
}

export function balanced(moons: Swung[], contacts: Contact[]): Balance {
  const paces = moons.map(({ pace }) => pace);
  const pushes = contacts.map(() => 0);
  const settle = (nodes: number[], pinned: number[]) => {
    if (nodes.length === 0) {
      return;
    }
    const within = new Set(nodes);
    const open = contacts.flatMap(({ inner, outer }, at) =>
      within.has(inner) && within.has(outer) ? [at] : [],
    );
    for (const contact of open) {
      pushes[contact] = 0;
    }
    const pin = nodes
      .flatMap((at) => [moons[at].least, moons[at].most])
      .find((bound) => Number.isFinite(bound) && !pinned.includes(bound));
    const swing = nodes.reduce((sum, at) => sum + moons[at].swing, 0);
    const pace =
      pin ?? nodes.reduce((sum, at) => sum + moons[at].swing * moons[at].pace, 0) / swing;
    const load: Load = { left: moons.map(() => 0), room: moons.map(() => 0) };
    let whole = 0;
    for (const at of nodes) {
      const wants = moons[at].swing * (moons[at].pace - pace);
      whole += Math.abs(wants);
      load.left[at] = pin !== undefined && moons[at].least >= pin ? Infinity : Math.max(0, wants);
      load.room[at] = pin !== undefined && moons[at].most <= pin ? Infinity : Math.max(0, -wants);
    }
    const dust = DUST * whole;
    const { faster, slower } = carriedBy(nodes, load, contacts, open, pushes, dust);
    for (const at of nodes) {
      paces[at] = pace;
    }
    if (pin === undefined && (faster.size === 0 || faster.size === nodes.length)) {
      return;
    }
    const seen = pin === undefined ? pinned : [...pinned, pin];
    const rest = nodes.filter((at) => !faster.has(at) && (pin === undefined || slower.has(at)));
    for (const contact of open) {
      const { inner, outer } = contacts[contact];
      if (faster.has(inner) !== faster.has(outer) || slower.has(inner) !== slower.has(outer)) {
        pushes[contact] = 0;
      }
    }
    settle(
      nodes.filter((at) => faster.has(at)),
      seen,
    );
    settle(rest, seen);
  };
  settle(
    moons.map((_, at) => at),
    [],
  );
  const dust =
    DUST * moons.reduce((sum, { swing, pace }, at) => sum + swing * Math.abs(pace - paces[at]), 0);
  handedOn(contacts, pushes, dust);
  return { paces, pushes: pushes.map((push) => (push > dust ? push : 0)) };
}
