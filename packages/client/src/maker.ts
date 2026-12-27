import { gatheringsOf } from "@barycenter/nature";
import { type Choice, planOf } from "./choice.ts";
import { scalesOf } from "./making.ts";
import { gatheredBy, type Word } from "./orders.ts";

const answer = (word: Word) => postMessage(word);

addEventListener("message", ({ data }: MessageEvent<Choice>) => {
  answer(gatheredBy(data.run === null ? gatheringsOf(data.seed, planOf(data)) : []));
  answer({ scales: scalesOf(data) });
});
