# How the gas of a disk is followed

The gas of a disk moved along its radius: its cells and steps, its books, and how close it comes to published runs. What falls into it is in [disk-birth](disk-birth.md), what moves it in [disk-drive](disk-drive.md), its heat in [disk-heat](disk-heat.md), its winds in [disk-winds](disk-winds.md), its dust in [dust](dust.md), the gap some are given in [disk-gap](disk-gap.md).
Code: `packages/nature/src/viscous.ts` (`levelOf`, `cellsOf`, `HORIZON`, `GONE_GAS`), `nebula.ts` (`gasDiskOf`), `dust.ts` (`drawnGapOf`, `gapOf`, `wallOf`, `GAPS`).
Tests: `packages/nature/test/viscous.test.ts`, `torque.test.ts`, `dust.test.ts`.

## Its cells and steps

- The gas of every disk is evolved along its radius as NGPPS does it (Emsenhuber and others 2021a, their equations 1 to 13), moved by both torques of [disk-drive](disk-drive.md) at the heat of each place.
- Its cells are even in the logarithm, 16 to each e-fold of the distance (`GRID`), from its inner edge to 1000 AU, or to ten times the cloud's radius or its inner edge where that is farther (chosen for play): some 160 round a Sun, where theirs has 3400. What lands between the edges of a cell in a step is given to that cell, so it is held to the last digit (derived here).
- Both ends are open, with no gas past them. A companion's cut is a wall on the edge of the last cell instead: no gas passes it (chosen for play), and that cell is solved as the others are (tested). It then has 32 cells at least.
- A step is solved at once for all cells, implicit in the surface, with the heat of its start. It is a hundredth of the age, and no longer than the disk needs to lose a hundredth of its gas (`STEP`; chosen for play): some 2350 steps round a Sun (computed here). How fast it loses its gas is the sum of what leaves it: in the steps of a second that growing bodies can ask for, the difference of what it holds is all rounding (computed here). A thin disk still fed takes its step in parts ([disk-end](disk-end.md)).
- How the stirring and the heat of a cell climb with its surface is read by a nudge of a thousandth and taken along in the step (`NUDGED`). Near 900 K, where gas begins to stir itself, that slope falls short, and cells would fill and empty by turns (derived here): a cell over 675 K gets the surface that drains what the step asks of it, and the step is solved again about that until both agree within 10^-5, 12 times at most (chosen for play; `DRAWN`), with cooler cells kept at their first reading. No false ring stands there ([disk-drive](disk-drive.md)).
- The dust and the bodies read such a cell at the heat and stirring its step was solved at. In a light newer than its surface it would stir too little and heap dust that shorter steps do not (`dust.test.ts`).
- The winds of its stars are read anew every eighth step. The cluster's wind takes the gas from its peak outward in each step ([disk-winds](disk-winds.md)), its rate in a cell read anew once the surface there has moved by 10^-4 of itself (`renewed`; chosen for play); at 10^-2 the last digit of a star's mass moved a planet's gas by 10^-5 (computed here).
- It ends as NGPPS ends it, when its gas falls under 10^-6 Suns (`GONE_GAS`) or nowhere holds 10^-3 g/cm² (Burn and others 2021, their section 2.4.1), at the moment within the step that a straight fall gives, and not while more than that is still to fall. None is followed past 30 million years (`HORIZON`; chosen for play).
- Its rings are kept where its age or its gas has moved by 3 percent, and read straight between them. What feeds the star is bent between two of them so that its sum is what fell (derived here). So it can be read at any orbit and age in any order, with the same digits. Gas under 10^-12 kg/m² is read as none (chosen for play), as cleared rings keep a trace of the solver's.
- How steeply the gas falls off, which turns planets and slows pebbles ([migration](migration.md), [cores](cores.md)), is read over one height of the gas to each side, so it is never steeper than its distance over its height (derived here): both laws are for gas that falls as a power, and what acts on a body lies within about that height.

## Its books

- What its cloud has sent is what it holds, what has fallen onto its stars, what the winds of light have blown off, what the magnetic wind has lifted, what has spread past its last cell and what bodies have taken, within 10^-11 of it (`viscous.test.ts`).
- Bodies that take gas ask for a rate in each cell, and the step that moves the gas gives it, never more than lies there (`Taking`). What each cell gave is told.

## Checks

- Twice the cells, half the step or both move its end by 1 percent at most, and its gas, what it feeds its star, and its surface and heat from 0.1 to 10 AU by 0.2 percent on the median and under 2 in nine reads of ten, over 12 disks of 0.2 to 2 Suns whole, cut by a companion and under 3, 30 and 1000 Habing (computed here). Close enough is 0.5 percent on the median and 5 in nine of ten (`viscous.test.ts`; chosen for play). Late in its life one worn by the light of a cluster can hold up to 1.6 times as much at 30 AU, by where it is cut.
- While its cloud falls, from 20 000 years on, they move the same by 0.15 percent on the median and 3.2 at most (computed here); close enough is 5 (`viscous.test.ts`; chosen for play).
- The example disk of NGPPS I (Emsenhuber and others 2021a, their table 1), at their stirring and under their own winds of light alone, 6.42·10^-7 Suns a year spread evenly from 20 to 1000 AU and 3.7·10^-10 falling as the distance to the −5/2 from 0.14 of the radius where ionized gas at 10^4 K escapes (their equations 9 to 12), lives 4.5 million years, where theirs lives nearly 5.3. Close enough is half again.
- The single disks of Picogna and Ercolano (2026, their figure 4), 0.01 Suns round a Sun with a stirring of 10^-3 and 2.29·10^30 erg/s of X-rays, live 3.4, 3.9 to 4.1 and 2.8 to 3.6 million years from 5, 20 and 80 AU in 0 to 100 Habing, where theirs live 2.6 to 2.7, 4.1 to 4.2 and 4.2 to 4.3; close enough is half again. One of the twelve falls outside, from 80 AU in 100 (a todo of issue #100).
- Under 3000 Habing the cluster's wind sets the edge of a disk, so its life hardly follows its radius at birth: 0.2 Suns laid round a Sun live 3.2 to 3.8 million years from 10 to 100 AU (computed here).

## Known wrong

- Gas that spreads past the last cell is lost: 0.012 percent at most round 0.2 Suns, none from half a Sun up (12 disks each of 0.2, 0.5, 1 and 2 Suns in no light, 3 Habing and the light of their clouds; computed here).
