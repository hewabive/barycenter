const NOTE_SWAY = 60;

export function keepsRight(
  right: boolean,
  roomRight: number,
  roomLeft: number,
  wide: number,
): boolean {
  const [own, other] = right ? [roomRight, roomLeft] : [roomLeft, roomRight];
  return own >= wide || other < own + NOTE_SWAY ? right : !right;
}

export function keepsWay(way: boolean, lead: number, slack: number): boolean {
  return way ? lead > -slack : lead > slack;
}
