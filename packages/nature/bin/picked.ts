export const ADDED_SHARE = 0.1;
export const MARGIN_LEAST = 1.5;
export const PER = 1000;

const WEIGHED = "picks weighed: ";
const FLAGGED = "flagged: ";

export interface PickSeen {
  name: string;
  most: number;
  read: number;
  bodies: number;
  last: number | null;
}

export interface LaneSeen {
  name: string;
  laid: number;
  seconds: number;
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

export interface Weighing {
  seconds: number;
  lanes: LaneSeen[];
  picks: Weighed[];
}

const neededOf = ({ last, most }: PickSeen) => last ?? most;

export const eachOf = ({ laid, seconds }: LaneSeen) => (laid === 0 ? 0 : seconds / laid);

export function weighedOf(lanes: LaneSeen[]): Weighing {
  const seconds = lanes.reduce((sum, lane) => sum + lane.seconds, 0);
  const picks = lanes.flatMap((lane) =>
    lane.picks.map((pick): Weighed => {
      const others = Math.max(0, ...lane.picks.filter((one) => one !== pick).map(neededOf));
      const added = eachOf(lane) * Math.max(0, neededOf(pick) - others);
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
    }),
  );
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
      `  ${lane.name}: ${lane.laid} seeds, ${lane.seconds.toFixed(0)} s, ${eachOf(lane).toFixed(2)} s a seed`,
      head,
      ...picks
        .filter((pick) => pick.lane === lane.name)
        .map((pick) => `${cells(cellsOf(pick))}${pick.flagged ? "  flagged" : ""}`),
    ]),
    `${WEIGHED}${picks.length}, flagged ${flagged.length}, in ${seconds.toFixed(0)} s of threads`,
    ...flagged.map(flaggedLine),
  ];
}

export function flaggedIn(log: string): string[] {
  return log
    .split("\n")
    .filter((line) => line.startsWith(WEIGHED) || line.startsWith(FLAGGED))
    .map((line) => (line.startsWith(FLAGGED) ? `  ${line}` : line));
}
