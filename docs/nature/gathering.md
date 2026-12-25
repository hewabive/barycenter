# How a body gathers its mass

When a planet with gas is whole, and how its gas comes to it. A body without gas is whole by the rule of [growth](growth.md).

Code: `packages/nature/src/growth.ts` (`Level`, `levelsBy`, `shareAt`, `timeOf`, `paceAt`, `joinedAt`, `gasWith`, `COOLED`), `history.ts` (`historiesOf`), `layout.ts` (`raisedOf`, `growthOf`, `drawnDone`), `disks.ts` (`GROWN_MOST`).
Tests: `packages/nature/test/growth.test.ts`, `forming.test.ts`, `architecture.test.ts`.

## When it is whole

- The forming module knows what each of its bodies weighs as the gas of the disk ends, and when each merger after that comes ([encounters](encounters.md)). A planet with gas is whole at its last merger, or as the gas ends when none strikes it. Its past follows the heavier part of each merger, whose orbit of birth it also keeps ([layout](layout.md)).
- Each such moment is a level (`Level`): its time and the shares of the whole mass and of the whole gas the planet holds from then on. Between two levels it holds what the first says, and at each it takes all its part brings at once.
- Its envelope cools from the latest level it has reached, as that of a planet just whole then does ([gas-cooling](gas-cooling.md)). So a planet cools while it waits for its next merger, and each merger starts that clock anew, however light the body that falls (chosen for play). After a light blow this errs to the warm and wide side.
- A merger later than 100 million years (`GROWN_MOST`; chosen for play) is told at 100 million years.
- A planet with gas that a fit or the ladder lays has no times of the module. It is whole at a time drawn in the second half of the life of the disk of gas of its zone ([disk-gas](disk-gas.md); chosen for play).
- Up to the first level the mass grows with the cube of the time (chosen for play).
- A planet under a hundredth of gas is a solid body in the rest: an impact finishes it ([growth](growth.md)) and it has no disk of its own ([planet-disks](planet-disks.md)).

## How its gas comes

- All gas is taken while the disk lasts. An envelope takes gas as fast as it cools, and no gas is left to take once the disk is gone (Lee and Chiang 2015; Ginzburg and others 2016).
- The mass of the gas over that of the solids grows as the time to the power 0.4 and as the mass of the core to 1.7 (`COOLED`; Lee and Chiang 2015, their equations 19 and 20, for gas with dust, which the module's envelopes hold too: [envelopes](envelopes.md)). For clear gas the power of the time is the same, and that of the core is 1.6 near the star and 1 beyond 1 AU (their equations 22 and 24). Ginzburg and others (2016, their equation 18) have 0.5 for the time, as they leave out that the opacity follows the density.
- The core is what solids the planet has gathered by then, taken as if it had cooled under them from the start (chosen for play). So a planet still light has far less gas for its mass than it will have, and a light one near its star could hold no more ([gas-cooling](gas-cooling.md)).
- The power of the heat in their laws is not used, as the module gives how much gas a planet has at the end of its disk ([cores](cores.md)), and the law here only tells when it came.
- The law holds while the gas weighs under about half the solids (Lee and Chiang 2015, their section 3). Past that the gas runs away: a heavier envelope comes once the solids are gathered, so a giant is a core with a thin envelope first and takes the rest at the end.
- A part that merges brings the gas it held. The module loses none at the blow.
- The gas a planet loses after its disk ([envelope-loss](envelope-loss.md)) is taken from the start and alike from all its parts, as a body holds one share of gas for life: the gas of the last level is what the module gives for the age its system is laid at, to the last digit.

## Known wrong

- A merger later than 100 million years is told at 100 million years.
- A merger warms the envelope to that of a planet grown calmly, however hard the blow was.
