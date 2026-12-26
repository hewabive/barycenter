export const ADDED_SHARE = 0.1;
export const MARGIN_LEAST = 1.5;
export const PER = 1000;

const WEIGHED = "picks weighed: ";
const FLAGGED = "flagged: ";
const GIVEN_UP = "given up: ";
const SHORT = "short: ";

export interface PickSeen {
  name: string;
  most: number;
  read: number;
  bodies: number;
  last: number | null;
}

export interface Spent {
  laid: number;
  seconds: number;
}

export interface LaneSeen {
  name: string;
  star: string;
  first: Spent;
  after: Spent;
  picks: PickSeen[];
}

export interface Weighed extends PickSeen {
  lane: string;
  rarity: number;
  margin: number | null;
  added: number;
  share: number;
  flagged: boolean;
}

export interface Short {
  picked: string;
  taken: number;
  wanted: number;
  sought: number;
  most: number;
}

export interface Weighing {
  seconds: number;
  lanes: LaneSeen[];
  picks: Weighed[];
}

const neededOf = ({ last, most }: PickSeen) => last ?? most;

const reachOf = ({ picks }: LaneSeen) => Math.max(0, ...picks.map(neededOf));

export const spentOf = ({ first, after }: LaneSeen): Spent => ({
  laid: first.laid + after.laid,
  seconds: first.seconds + after.seconds,
});

const meanOf = ({ laid, seconds }: Spent) => (laid === 0 ? 0 : seconds / laid);

export const eachOf = (lane: LaneSeen, spent: Spent) =>
  meanOf(spent.laid === 0 ? spentOf(lane) : spent);

export function weighedOf(lanes: LaneSeen[]): Weighing {
  const seconds = lanes.reduce((sum, lane) => sum + spentOf(lane).seconds, 0);
  const picks = lanes.flatMap((lane) => {
    const beside = Math.max(
      0,
      ...lanes.filter((one) => one !== lane && one.star === lane.star).map(reachOf),
    );
    return lane.picks.map((pick): Weighed => {
      const others = Math.max(0, ...lane.picks.filter((one) => one !== pick).map(neededOf));
      const needed = neededOf(pick);
      const shared = Math.max(0, Math.min(needed, beside) - others);
      const alone = Math.max(0, needed - Math.max(others, beside));
      const added = shared * eachOf(lane, lane.after) + alone * eachOf(lane, lane.first);
      const margin = pick.last === null ? null : pick.most / pick.last;
      const share = seconds === 0 ? 0 : added / seconds;
      return {
        ...pick,
        lane: lane.name,
        rarity: pick.read === 0 ? 0 : (PER * pick.bodies) / pick.read,
        margin,
        added,
        share,
        flagged: share > ADDED_SHARE || margin === null || margin < MARGIN_LEAST,
      };
    });
  });
  return { seconds, lanes, picks };
}

const percent = (share: number) => `${(100 * share).toFixed(1)} %`;

const marginText = (margin: number | null) => (margin === null ? "lacks" : margin.toFixed(2));

function flaggedLine(pick: Weighed): string {
  const last =
    pick.last === null ? `none full by ${pick.most}` : `last ${pick.last} of ${pick.most}`;
  return (
    `${FLAGGED}${pick.name}, ${pick.lane}: ${pick.bodies} in ${pick.read} seeds, ` +
    `${pick.rarity.toFixed(2)} per ${PER}; ${last}, margin ${marginText(pick.margin)}; ` +
    `adds ${pick.added.toFixed(0)} s, ${percent(pick.share)} of the job`
  );
}

const cellsOf = (pick: Weighed) => [
  pick.name,
  String(pick.bodies),
  String(pick.read),
  pick.rarity.toFixed(2),
  pick.last === null ? "-" : String(pick.last),
  String(pick.most),
  marginText(pick.margin),
  pick.added.toFixed(0),
];

function laneLine(lane: LaneSeen): string {
  const { laid, seconds } = spentOf(lane);
  return (
    `  ${lane.name}: ${laid} seeds, ${seconds.toFixed(0)} s; ` +
    `${lane.first.laid} first of its star at ${eachOf(lane, lane.first).toFixed(2)} s a seed, ` +
    `${lane.after.laid} after another at ${eachOf(lane, lane.after).toFixed(2)} s`
  );
}

export function weighingLines({ seconds, lanes, picks }: Weighing): string[] {
  const width = Math.max(4, ...picks.map(({ name }) => name.length)) + 2;
  const cells = (row: string[]) =>
    `    ${row[0].padEnd(width)}${row
      .slice(1)
      .map((cell) => cell.padStart(9))
      .join("")}`.trimEnd();
  const head = cells(["pick", "bodies", "read", `per ${PER}`, "last", "most", "margin", "adds s"]);
  const flagged = picks.filter((pick) => pick.flagged);
  return [
    `cost and margin of each pick, in ${seconds.toFixed(0)} s of threads; flagged when it adds ` +
      `over ${percent(ADDED_SHARE)} of them or its margin is under ${MARGIN_LEAST}:`,
    ...lanes.flatMap((lane) => [
      laneLine(lane),
      head,
      ...picks
        .filter((pick) => pick.lane === lane.name)
        .map((pick) => `${cells(cellsOf(pick))}${pick.flagged ? "  flagged" : ""}`),
    ]),
    `${WEIGHED}${picks.length}, flagged ${flagged.length}, in ${seconds.toFixed(0)} s of threads`,
    ...flagged.map(flaggedLine),
  ];
}

export function givenUpLine(
  seed: number,
  lane: string,
  seconds: number,
  touched: string[],
): string {
  const read =
    touched.length === 0
      ? "no pick read past it"
      : `these picks read past it and may lack a body of it: ${touched.join(", ")}`;
  return `${GIVEN_UP}seed ${seed}, ${lane}, not laid within ${seconds} s; ${read}`;
}

export const foundNowhere = (short: Short[]) => short.filter(({ sought, most }) => sought >= most);

export function shortLine({ picked, taken, wanted, sought, most }: Short): string {
  const left =
    sought >= most
      ? "all it may be sought in"
      : `of ${most}; the shares of the next run on the file this one writes seek it in all of them`;
  return `${SHORT}${picked}, ${taken} of ${wanted} in seeds 1 to ${sought}, ${left}`;
}

export function flaggedIn(log: string): string[] {
  return log
    .split("\n")
    .filter((line) => [WEIGHED, FLAGGED, GIVEN_UP, SHORT].some((start) => line.startsWith(start)))
    .map((line) => (line.startsWith(FLAGGED) ? `  ${line}` : line));
}
