import type { Choice } from "./choice.ts";
import { scalesOf } from "./making.ts";
import type { Made } from "./orders.ts";

const answer = (made: Made) => postMessage(made);

addEventListener("message", ({ data }: MessageEvent<Choice>) => {
  answer({ scales: scalesOf(data) });
});
