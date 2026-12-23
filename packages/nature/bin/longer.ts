import { watch } from "./watch.ts";

const SECONDS_BEYOND_BOUND = 495;

export function givenLonger(label: string): void {
  const said = `${label}, given ${SECONDS_BEYOND_BOUND} s more than the bound`;
  watch("system", said, Date.now() + SECONDS_BEYOND_BOUND * 1000);
}
