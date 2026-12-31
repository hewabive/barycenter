import { test } from "node:test";
import { madeOf } from "../forming/disks.ts";
import { covering, heldStars } from "./covered.ts";

test("the head of each forming sheet hashes every function its disks run: the sheet of the module round other stars", () =>
  covering((ranIn) => heldStars(ranIn, "disks", (seed, host) => madeOf(seed, host).disk)));
