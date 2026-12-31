# How a body gathers its mass

When a planet is whole, and how its gas comes to it. A body of no module and without gas is whole by the rule of [growth](growth.md).

Code: `packages/nature/src/growth.ts` (`Level`, `levelsBy`, `struckBy`, `shareAt`, `timeOf`, `paceAt`, `joinedAt`, `gasWith`, `COOLED`), `gathering.ts` (`recorderOf`, `gatheredAt`), `mergers.ts` (`merged`, `madeBy`), `history.ts` (`historiesOf`, `grownBy`, `pointsOf`), `trail.ts` (`trailOf`), `layout.ts` (`raisedOf`, `growthOf`, `drawnDone`, `gatheringOf`), `system.ts` (`gatheringsOf`).
Tests: `packages/nature/test/growth.test.ts`, `gathering.test.ts`, `forming.test.ts`, `given.test.ts`, `past.test.ts`, `life.test.ts`, `trail.test.ts`, `architecture.test.ts`.

## When it is whole

- The forming module knows what each of its bodies weighs as the gas of the disk ends, and when each merger after that comes ([encounters](encounters.md)). A planet is whole at its last merger, however late, or as the gas ends when none strikes it. Its past follows the heavier part of each merger, whose orbit of birth it also keeps ([layout](layout.md)).
- Each such moment is a level (`Level`): its time and the shares of the whole mass and of the whole gas the planet holds from then on. Between two levels it holds what the first says, and at each it takes all its part brings at once.
- Its envelope cools from the latest level it has reached, as that of a planet just whole then does ([gas-cooling](gas-cooling.md)). Each merger starts that clock anew, however light the body that falls (chosen for play).
- A planet under a hundredth of gas is made anew by each merger (`merged`; derived here). Between two it is a body of its own, with the water and gas of its share.
- The next merger mixes and melts it, sea and all ([growth](growth.md)). What it holds goes back into its rock, but what it had lost to space stays lost; its water lies as steam over the new magma and escapes by the light of that time; the life it had ends, and may begin again ([life](life.md)). The oxygen its rock and air had taken up stays with it.
- So a planet has as many magma oceans as mergers, and may have had several seas. Each part of its past is followed to the next merger as if read just before it (`before` of `Physics`), and the past of `vent` begins at the last (`remade`): a planet is the same at a time whatever later age it is read at (`past.test.ts`).
- At its hour a merger brings the energy of its blow: half the mass of the lighter part times that of the heavier over both, times the square of the speed they meet at (`struckBy`; Lock and Stewart 2017, their equation S63). A fifth of it stays as heat ([growth](growth.md)) and melts the mantle from the top as deep as it goes, so a light blow melts little. A planet starts with the heat of its record ([climb](climb.md)), else of a drawn impact ([giant-impacts](giant-impacts.md); chosen for play).
  - It is no slower than two that circle in touch, though their fall may lend their orbits more ([encounters](encounters.md); `blowBy`, derived here), also at the width its spin is reckoned for (`toldMeeting`).
  - A blow by a tenth of the mass melts the whole mantle of an Earth and 0.31 of that of a tenth of an Earth, one by a hundredth 0.23 and 0.06 (computed here, at the speed of escape). Citron and Stewart (2022, their appendix A and figure 9) fit 1.12·10^-6 m³ times the power 0.84 of the energy in joules to what melts through in blows of 45 degrees on the Earth, and find about twice that with what melts in part: 0.47 and 0.17, 0.08 and 0.03. So the magma here is 2 to 3 times as deep. Their fit is for bodies up to 0.006 Earths.
  - The share of the mantle it melts, with that share of the core, starts as rock and core do once a magma ocean has frozen ([heat](heat.md)); the rest stays as the part before left it (`share` and `left` of `Molten`; derived here). The two are mixed by mass at once, as the model holds one heat for the rock, one for the core and one dryness for the mantle. The rock and core of the lighter part come in as warm as those of the planet.
  - Any such blow boils the sea and ends the life: a body of 2000 to 2700 km melts the whole surface of the Earth (Citron and Stewart 2022).
- A planet with gas that a fit or the ladder lays has no times of the module. It is whole at a time drawn in the second half of the life of the disk of gas of its zone ([disk-gas](disk-gas.md); chosen for play).
- What a planet weighs and holds before its first level is told by [climb](climb.md).
- A planet under a hundredth of gas is a solid body in the rest: a drawn impact finishes it ([growth](growth.md)), not the blow of the module, and it has no disk of its own ([planet-disks](planet-disks.md)).

## Where it circles

- A planet comes on the orbit it has as its gas ends, or before that on the one of its hour ([climb](climb.md)), and each encounter sets it on another ([encounters](encounters.md)). Its light, its warmth, its year and its moons are at each time those of the orbit of that time (`trailOf`; derived here), as is what a neighbour asks of it.
- From the end of its gas on, as in the module, and between two encounters the tide of its star alone moves it, counted anew from the half-axis and stretch each leaves it ([star-tides](star-tides.md)). What the module drew it in by there is no part of its marks, so no tide is counted twice.
- A neighbour crowds a planet off its star only once its last encounter is past: till then the module, which knows both, holds it on whatever orbit it waits (derived here). The edges a companion sets, of which the module knows nothing, are asked of every orbit it waits on ([layout](layout.md)).
- Its star brakes it anew after each merger, as the blow sets its day. An encounter without a merger leaves a held planet held: it keeps its day, so its turns to a year go with the length of its year, and its braking goes on from there ([spin-lock](spin-lock.md); derived here).
- A cycle of leaning and stretching with a companion begins anew at each encounter, from the orbits it leaves ([planes](planes.md); chosen for play).
- Its moons are drawn into the hold it has on the first orbit it circles whole. One whose far point a later encounter leaves outside that hold goes as from a planet its star draws in ([star-tides](star-tides.md)). A planet no tide of its star moves has them drawn into the least hold its encounters leave it (chosen for play).

## The record from its seed

- Growth in the gas hands on a record of each body (`growth`, `recorderOf`; `gathering.ts`): the time, its orbit and stretch, its gas, and the solids it has gathered by the heat at which they condensed, pebbles and planetesimals apart, as pebbles lose their ices in an envelope. With them go the energy the planetesimals had far from the body, and their mass weighed by the aluminium 26 left as they were made. The planetesimals count here as made at the first moment.
- It begins with the seed ([forming](forming.md)), so a body that strikes it in the gas, however small, is told as a merger.
- It runs on after the gas ([feeding](feeding.md)), and there a body under 0.01 Earths that strikes it is told as gathered.
- An entry stands where a straight line between its neighbours would miss the orbit, the gas or any band of the solids by a percent of the whole, or of 0.01 Earths while the body is lighter (`WITHIN`; chosen for play).
- A merger in the gas (`joinings`) holds its time, both masses, the speed at which they met, and the record of the lighter from its own seed. That speed is the escape from both at touch, the stretch of both orbits added by squares (`blowOf`; derived here). The core keeps the gas of the heavier.
- Each record tells only what its own line gathered; `grownBy` adds the solids of all that had joined by then. The gas a body held as its disk ended is that of the last entry.
- The record of a zone (`gatheringOf`), asked of a system by its seed and plan (`gatheringsOf`; [architecture](../architecture.md)), follows every body from its seed to its end or the prime: its time, orbit, stretch, solids, gas and share of ice in its solids (`pointsOf`; [gathered-water](gathered-water.md)), and its end. A merger is a step: two points at one hour.
- That end ([bodies lost](doomed.md)) is one for each body that stands as the gas ends or passes 0.01 Earths after it: listed among the planets by its seed and name there, joined to another body in the gas or after it, thrown out, fallen onto its star, drawn in by its tide, freed past the reach of its star or cut by the edges of its zone.
- Bodies the gas gives back to the swarm, those that fall onto the star in it and those still under 0.01 Earths at the end are not told, nor what the system loses between the age the zone is laid for (`prime`, [layout](layout.md)) and the age it is read at (`age`): such a body is listed, and stands in the list at `prime` alone.
- The bands are the heats at which the kinds of [birth-cloud](birth-cloud.md) freeze, its organics, salts and ammonia with them (`FREEZING`).

## How its gas comes

- The laws below are for a planet without a record ([climb](climb.md)).
- All gas is taken while the disk lasts. An envelope takes gas as fast as it cools, and no gas is left to take once the disk is gone (Lee and Chiang 2015; Ginzburg and others 2016).
- The mass of the gas over that of the solids grows as the time to the power 0.4 and as the mass of the core to 1.7 (`COOLED`; Lee and Chiang 2015, their equations 19 and 20, for gas with dust, which the module's envelopes hold too: [envelopes](envelopes.md)). For clear gas the power of the time is the same, and that of the core is 1.6 near the star and 1 beyond 1 AU (their equations 22 and 24). Ginzburg and others (2016, their equation 18) have 0.5 for the time, as they leave out that the opacity follows the density.
- The core is what solids the planet has gathered by then, taken as if it had cooled under them from the start (chosen for play). So a light planet has far less gas for its mass than it will have, and near its star could hold no more ([gas-cooling](gas-cooling.md)).
- The power of the heat in their laws is not used, as the module gives how much gas a planet has at the end of its disk ([cores](cores.md)), and the law here only tells when it came.
- The law holds while the gas weighs under about half the solids (Lee and Chiang 2015, their section 3). Past that the gas runs away: a heavier envelope comes once the solids are gathered, so a giant is a core with a thin envelope first and takes the rest at the end.
- A part that merges brings the gas it held. The module loses none at the blow.
- The gas a planet loses after its disk ([envelope-loss](envelope-loss.md)) is taken from the start and alike from all its parts, as a body holds one share of gas for life: the gas of the last level is what the module gives for the age its system is laid at, to the last digit.

## Known wrong

- A merger later than 100 million years leaves no dust along the orbit of the planet, as [growth](growth.md) has none by then.
- A mantle melted at its top alone would lie hot over cooler rock and stir little till that evens out. Here it is mixed at once.
- The moon and the day of a planet are those of the impact drawn for it, not of its last merger. Its moons are laid for the whole planet: till its last merger, however late, they weigh less in step with its mass, and a caught moon is not there yet.
- The lean of the orbit of a planet is at every time the one its last encounter left.
- A planet that comes on an orbit its stars do not hold is not thrown out at that hour: it is laid at no age, is not among the free planets, and those it met after stay as it left them.
- An encounter does not stir the moons a planet keeps.
- No merger throws off water, air or rock.
- A planet without air tells the heat of its ground from its last merger on.
- A merger warms the envelope to that of a planet grown calmly, however hard the blow was.
