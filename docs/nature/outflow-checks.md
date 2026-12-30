# How close the outflow comes

How close the gas a planet keeps after its disk comes to published tracks, and the fast form of the outflow to the detailed one, by the rules of [envelope-loss](envelope-loss.md).

Code: `packages/nature/src/boiling.ts` (`boiledOf`, the fast form), `unbound.ts` (`outflowTrackOf`, the detailed form).
Tests: `packages/nature/test/boiling.test.ts`, `world.test.ts`.

## How close is close enough

- A factor of two (chosen for play). Published tracks hold the detailed form, and the detailed form holds the fast one where they do not reach: small planets at the light of the Earth lie outside the grid of Rogers and others (2024), which goes down to 600 K and 2 Earths, and the layer's planets go down to 0.1 Earths and to centres under 0.1 Suns.
- The detailed form solves the whole envelope at each step, with its turn from rest to outflow, its adiabat, its light and the heat of the core. It keeps 0.64 to 1.12 times the gas that 13 planets of Rogers and others (2024, their figures 6 and 7, read off) keep, 2 to 8 Earths at 600 to 1500 K, at 0.72 and 3 Myr; the fast form 0.69 to 1.11 times on 10 of them, 4 to 8 Earths (computed here). The tests hold 5 of them, the works parting by more than that factor.
- At a fixed heat the fast form keeps 0.7 to 2.0 times the most that Tang and others (2025, their table 5) find kept, where that is over 0.1 percent, 1 to 8 Earths at 1 to 100 lights of the Earth (computed here).

## The fast form beside the detailed one

- It keeps 0.71 to 1.03 times as much on 39 of 40 bodies of made Sun disks, 1.3 to 17 Earths at 0.012 to 0.53 AU and 390 to 2220 K, 10 million years after their disks end (computed here); the other is under Known wrong.
- Where a disk kept its planets at 60 to 235 K it keeps 0.98 to 1.05 times as much, on 71 of 1 to 4 Earths in 32 disks of a Sun; on 19 kept warmer 0.76 to 1.8 times (computed here). The tests hold 5 from 0.15 to 3 AU within a tenth.
- On 19 cases of 0.2 to 2 Earths at 100 to 500 K, which the detailed form leaves over 10^-6 of the core in gas, it keeps 0.85 to 1.02 times that. Where the detailed form leaves less or finds no solution, up to 1000 K, it leaves 1.4·10^-6 at most (computed here).
- A step a quarter as long moves the gas those 40 bodies keep by 5.8 percent at most (computed here); half the step moves it by under 5 percent in the tests.
- The books close: gas before is gas after and gas lost, and the solids do not move (tested).

## Where the path is let go

How much faster than the longest step the gas must settle for its path to be left for the balance (`handed`) is set by the error against a judge: a walk with steps four times finer, its label followed in full and the heat at its top found with its light in every step. On 5747 walks, in the disk and after blows, that the judge ends, the difference in the gas kept, root mean square and at most, in percent, by the share of the core that the gas is (computed here):

| `handed`     | over 10^-3 | 10^-4 to 10^-3 | 10^-5 to 10^-4 | 10^-7 to 10^-5 | not ended, of 5752 |
| ------------ | ---------- | -------------- | -------------- | -------------- | ------------------ |
| 1            | 0.5, 8     | 0.7, 11        | 1.6, 18        | 2.8, 32        | 0                  |
| 3            | 0.5, 8     | 0.7, 11        | 1.6, 21        | 2.7, 32        | 0                  |
| 10           | 0.5, 8     | 0.7, 11        | 1.6, 21        | 2.7, 32        | 0                  |
| 30           | 0.5, 8     | 0.6, 9         | 1.6, 21        | 2.5, 32        | 0                  |
| 100          | 0.5, 8     | 0.5, 9         | 1.5, 21        | 2.6, 32        | 0                  |
| never let go | 0.5, 8     | 0.5, 9         | 1.5, 21        | 2.2, 26        | 5                  |

All lie far within the factor of two; of those that end every one of these walks, 100 is the nearest to the judge where over 10^-5 of the core is gas.

A step may end at any label the table of adiabats holds. Gas let go of its path stands in balance at the end of the step, however many labels that lies from where it began: a bound on the way it may go in a step would leave its heat unbalanced and its cooling to the length of the steps. Of two balances a step takes one to which heat gained or lost leads back. So the last thin gas of a small hot planet leaves with its disk at a step and at an eighth of it (tested).

## Where little gas is left

Under 10^-4 of the core in gas (`scant`) a step takes more of it, as that share over what is left to the power 1/4 (`easing`). Both are set by the error against the same judge on the same walks, in percent (computed here):

| power, from | over 10^-3 | 10^-4 to 10^-3 | 10^-5 to 10^-4 | 10^-7 to 10^-5 | thousands of steps |
| ----------- | ---------- | -------------- | -------------- | -------------- | ------------------ |
| 0           | 0.5, 8     | 0.5, 9         | 1.5, 21        | 1.7, 15        | 607                |
| 0.15, 10^-4 | 0.5, 8     | 0.5, 9         | 1.5, 21        | 2.0, 20        | 378                |
| 0.25, 10^-4 | 0.5, 8     | 0.5, 9         | 1.5, 21        | 2.6, 32        | 319                |
| 0.35, 10^-4 | 0.5, 8     | 0.5, 9         | 1.5, 21        | 4.2, 54        | 289                |
| 0.5, 10^-4  | 0.5, 8     | 0.5, 9         | 1.6, 21        | 8.8, 91        | 266                |
| 0.25, 10^-3 | 0.5, 8     | 0.6, 8         | 1.8, 22        | 5.7, 73        | 256                |

A quarter from 10^-4 halves the steps, and only gas under 10^-5 of the core pays, by a percent; longer steps save a fifth more at most, at 4 to 9 percent there. Left out of both tables is one walk that hard light strips at a steady rate: the judge ends it bare, the fast form some 2·10^5 years short of that, with 1.5·10^-5 of its core (computed here).

Over a long past the small error grows with the loss, and a step there spans up to 0.4 of the time gone, in which the hard light of a star falls by a third. So a step takes that light at its mean, read at the two points of Gauss. A given planet of 3.71 Earths at 700 K, with 0.66 percent of its core in gas, keeps 4.98·10^-4 of the core after 5 billion years, and 4.77·10^-4 in steps an eighth as long; with 0.58 percent it keeps none in either (computed here; tested).

## The adiabats it reads

- An adiabat of the gas is named by the logarithm of its pressure at 1000 K. The table of them (`isentropesOf`) follows each from there up and down in even steps of that logarithm.
- From 10^10.9 to 10^11.4 Pa at 1600 to 2900 K, where pressure takes the molecules of hydrogen apart, the gas of Chabrier and Debras (2021) grows no warmer as it is pressed (read from their table). A step in heat leaps such a stretch and lets one adiabat cross another, which no gas does.
- So no two cross in the table (tested). Its pressures are within 0.7 percent of those in steps an eighth as long (computed here).
- The light that leaves an envelope goes as the gradient at its top, which is read between the heats of the table and not once for all between two of them. Were it to jump there by a hundredth, the last thin gas over a molten core would balance on either side of the jump by chance: given 2.4 to 3·10^-5 of 3.65 Earths, such a planet keeps the same to 2 percent, where a jump parts its answers by 14 (computed here; tested).

## Where the loss ends

- Its photosphere ends at 0.018 to 0.039 of GM/c_s², under the twentieth at which Owen and Wu (2016, their section 3.1) see the loss end (computed here for gas that falls by e in 0.05 to 3 million years, 0.1 to 3 Earths, 250 to 1000 K). The tests hold made planets in gas to that twentieth.
- Tang and others (2025, by their equation 44) see gas leave past it at 100 lights of the Earth, but at one light leave 5 Earths and more all their gas (their table 5): the twentieth may ask too much in the cold.

## Known wrong

- A step can balance its heat on more than one adiabat, or hold its gas at more than one depth, and the walk takes the nearest. Of planets drawn wider than nature in mass, gas and light, 1.4 percent of the steps have a second balance within 0.7 of the label, and 0.6 percent a second depth or a third. Planets as disks make them hardly meet one: a core of 0.34 Earths with 3.7·10^-5 of it in gas, in a disk of 620 K, has a second balance 0.44 of the label away (computed here).
- Where pressure takes hydrogen apart the table of adiabats keeps the gradient at 0.05 (`STEEPEST`, a setting of the reckoning) or more, for each heat to have one pressure, where the gas has less or none.
- On one of those 40 bodies, a core of 12 Earths at 0.014 AU and 2120 K, the fast form keeps 0.39 times the gas of the detailed one, 2·10^-4 of the core for 5·10^-4. It is heavier and hotter than the grid of Rogers and others (2024).
- At 45 K the fast form keeps 13 to 24 times the gas of the detailed one on 0.1 Earths and twice on 0.2, at 70 K 0.7 to 2.0 times on 0.1 to 0.3 (computed here). No disk of a Sun makes such a body: in 32 of them those under one Earth that gather a thousandth of their solids in gas are all kept over 100 K, and the 49 that the detailed form can follow, up to 235 K, keep 0.96 to 1.09 times its gas (computed here).
