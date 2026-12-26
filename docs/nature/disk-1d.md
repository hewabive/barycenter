# How the gas of a disk is followed

The gas of a disk moved along its radius from its first gas to its last: its cells and steps, its books, the gap it may be given, and how close it comes to published runs. What falls into it is in [disk-birth](disk-birth.md), what moves it in [disk-drive](disk-drive.md), its heat in [disk-heat](disk-heat.md), its winds in [disk-winds](disk-winds.md), its dust in [dust](dust.md).
Code: `packages/nature/src/viscous.ts` (`levelOf`, `cellsOf`, `HORIZON`, `GONE_GAS`), `nebula.ts` (`gasDiskOf`), `dust.ts` (`gapOf`, `GAPS`).
Tests: `packages/nature/test/viscous.test.ts`, `torque.test.ts`, `dust.test.ts`.

## Its cells and steps

- The gas of every disk is evolved along its radius as NGPPS does it (Emsenhuber and others 2021a, their equations 1 to 13), moved by both torques of [disk-drive](disk-drive.md) at the heat of each place.
- Its cells are even in the logarithm, 16 to each e-fold of the distance (`GRID`; chosen for play), from its inner edge to 1000 AU, or to ten times the cloud's radius or its inner edge where that is farther (chosen for play): some 160 round a Sun, where theirs has 3400. What lands between the two edges of a cell in a step is given to that cell, so the cells hold it to the last digit (derived here).
- Both ends are open, with no gas past them. A companion's cut is a wall on the edge of the last cell instead: no gas passes it (chosen for play). Such a disk has 32 cells at least.
- A step is solved at once for all cells, implicit in the surface, with the heat of its start. It is a hundredth of the age, and no longer than the disk needs to lose a hundredth of its gas (`STEP`; chosen for play): some 1900 steps, 60 to 80 ms round a Sun (computed here). How fast it loses its gas is the sum of what leaves it in a step, not the difference of what it holds: the growth of bodies can ask for a step of one second, where that difference is all rounding and would move bodies by a hundredth (computed here).
- How the stirring and the heat of a cell climb with its surface is read by a nudge of a thousandth and taken along in the step (`NUDGED`), or cells near 900 K, where gas begins to stir itself, would fill and empty by turns (derived here). As both only climb, the gas does not part into rings by itself: while its cloud falls in, its pressure only falls outward from 0.1 to 3 AU, whatever its cells and steps (tested). After that one ring is left, at the hot edge of [disk-drive](disk-drive.md).
- The winds of its stars are read anew every eighth step. The cluster's wind takes the gas from its peak outward in each step ([disk-winds](disk-winds.md)), its rate in a cell read anew once the surface there has moved by 10^-4 of itself (`renewed`; chosen for play): at 10^-2 one digit of the star's mass moved a planet's gas by 10^-5 (computed here).
- It ends as NGPPS ends it, when its gas falls under 10^-6 Suns (`GONE_GAS`) or nowhere holds 10^-3 g/cm² (Burn and others 2021, their section 2.4.1), at the moment within the step that a straight fall gives. None is followed past 30 million years (`HORIZON`; chosen for play).
- Its rings are kept wherever its age or its gas has moved by 3 percent, and read straight between them. The rate at which gas falls onto the star is bent between two of them so that its sum is what fell (derived here). So it can be read at any orbit and age in any order, with the same digits. Gas under 10^-12 kg/m² is read as none (chosen for play), as a ring the winds have cleared keeps a trace of the solver's.
- How steeply the gas falls off, which turns planets and slows pebbles ([migration](migration.md), [cores](cores.md)), is read over one height of the gas to each side, so it is never steeper than its distance over its height (derived here): the laws of both are for gas that falls as a power, and what acts on a body lies within about that height of it.

## Its books

- What its cloud has sent is what it holds, what has fallen onto its stars, what the winds of light have blown off, what the magnetic wind has lifted, what has spread past its last cell and what bodies have taken, within 10^-11 of it (`viscous.test.ts`).
- Bodies that take gas ask for a rate in each cell, and the step that moves the gas gives it, never more than lies there (`Taking`). What each cell has given is told.

## A gap in every disk

- A disk may be given one gap, which its dust and its cores see and the flow of its gas does not (`gapOf`). The bump that holds its ring is given, not reckoned: nobody has settled what makes the gaps that are seen, and no body stands in ours.
- It is dug at 0.1 to 0.4 million years, at 0.05 to 0.75 of the radius that holds 1 − 1/e of the gas then, as a body of 150 to 1050 Earths would dig it, each drawn evenly (`GAPS`). With one such gap in every disk Delussu and others (2024, their table 2 and section 3.1) meet the spectral slopes and the sizes of measured disks.
- That hour stands, as rings are seen so young: HL Tau and Oph IRS 63 have them at a few 10^5 years (Drążkowska and others 2023, their section 2.2.1). Of 19 young disks few show any, or thick dust hides them (Ohashi and others 2023).
- It leaves 1/(1 + 0.04 K) of the gas at its floor, and 4x/K′^¼ − 0.32 on its walls, x being the distance over its orbit (Kanagawa and others 2018, their equations 10 and 33, the second solved for the gas; tested). Both K take the stirring of the dust and the heat of the hour. It stands whole at once and stays.
- Delussu and others ask for grains that break at 5 m/s or more. Ours hold at 2, as a ring holds by the square of that speed over the stirring (derived here), and ours are stirred by about the least they allow. The ring stands at 20 AU on the middle, 7 to 25 in two of three (0.2 and 1 Suns, computed here).
- What it keeps beside measured disks is in [disk-regions](disk-regions.md). The dust a gap holds is told there and here for rings that make no planetesimals; how they make them is in [dust](dust.md).

## Checks

- Twice the cells, half the step or both move its end by 1 percent at most, and its gas, what it feeds its star, and its surface and heat from 0.1 to 10 AU by 0.1 percent on the median and under 1 in nine reads of ten, over 12 disks of 0.2 to 2 Suns whole, cut by a companion and under 3, 30 and 1000 Habing (computed here). Close enough is 0.5 percent on the median and 5 in nine of ten (`viscous.test.ts`; chosen for play). At 30 AU a cluster's cut can stand a cell nearer or farther: there the most is 26 percent.
- It meets the exact solution of both torques within 2.5 percent ([disk-drive](disk-drive.md)).
- The example disk of NGPPS I (Emsenhuber and others 2021a, their table 1), at their stirring, with no magnetic wind and under their own winds of light, 6.42·10^-7 Suns a year spread evenly from 20 to 1000 AU and 3.7·10^-10 falling as the distance to the −5/2 from 0.14 of the radius where ionized gas at 10^4 K escapes (their equations 9 to 12), lives 4.5 million years, where theirs lives nearly 5.3. Close enough is half again.
- The single disks of Picogna and Ercolano (2026, their figure 4), 0.01 Suns round a Sun with a stirring of 10^-3 and 2.29·10^30 erg/s of X-rays, live 3.4, 3.9 to 4.1 and 2.8 to 3.6 million years from 5, 20 and 80 AU in 0 to 100 Habing, where theirs live 2.6 to 2.7, 4.1 to 4.2 and 4.2 to 4.3; close enough is half again. One of the twelve falls outside, from 80 AU in 100 (a todo of issue #100).
- Under a bright cluster, 3000 Habing, a disk spreads to an edge its wind sets, so its life hardly follows its radius at birth: a disk of 0.2 Suns round a Sun lives 3.2 to 3.8 million years from 10 to 100 AU, and from 10 gives half of its gas to its star and 16 percent to the winds of light, from 100 18 and 65 (computed here). The rest leaves in the magnetic wind.

## Known wrong

- The disks of made systems are given no gap.
- What the gap keeps hangs on its hour. Dug later by the whole of the infall, as the disks of Delussu and others begin whole, it leaves 0.16, 1.1 and 5 Earths to be seen at 2 million years round 0.2, 0.5 and 1 Suns, for 3, 8 and 14 (32 disks each, computed here).
- The ring is narrower than a cell. Cells four times narrower hold as much dust within an eighth, but heaped up to twice as high over the gas (32 and 24 disks, computed here).
- Heat does not pass along the radius, neither as radiation nor with the gas, as both do in Bell and Lin (1994, their equation 5). While the cloud falls in, radiation would give or take some 0.1 of the fourth power of the heat where the gas nears 900 K, 0.5 to 3 AU out round 0.2 Suns and 3 to 10 round two, and at one place 0.64, which is 13 percent in heat; the flow at most 0.06 (4 to 6 disks of each mass, computed here).
- Once the cloud is in, the gas that the magnetic wind draws inward would bring its cold along if it flowed in the middle: up to 13 times the fourth power of the heat inside 0.5 AU round a Sun at 0.6 million years by their equation, as light takes some ten thousand years to warm gas as deep as that (computed here). Theirs is gas stirred through its depth, squeezed by its surface alone and not by its height. At what height the gas of such a wind flows no work held here tells, so nothing is taken.
- Gas that spreads past the last cell is lost: 1.7 and 7.4 percent of all the gas of a Sun's disk that no cluster shines on, born at 37 and at 100 AU (computed here). The light of a cluster sets an edge inside the grid before that: in 3 Habing 0.14 percent is lost from 100 AU and next to none from 37.
