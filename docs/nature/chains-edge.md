# Chains at the edge of the gas

The gas of a disk ends at its inner edge and thins where its heat stirs it ([disk-gas](disk-gas.md), [disk-drive](disk-drive.md)). Bodies that sink pile up there, and those outside press on those inside through their resonances ([chains](chains.md)). A stretched orbit that reaches over the edge feels gas on a part of its round, and that pushes it out.
Code: `packages/nature/src/viscous.ts` (`aroundOf`), `cores.ts` (`SWEPT`, `haltOf`, `weakenedOf`), `forming.ts` (`roundOf`, `SYNC`), `encounters.ts` (`besideOf`).
Tests: `packages/nature/test/chains.test.ts`, on the starts of `chained.ts`.

## The push of a stretched orbit

- Gas drags a body where it stands on its round: along the orbit by 2·0.868 of what its speed lacks of the gas and across it by 0.176 of its speed, over 0.78 t_wave (Ogihara and others 2010, their equations 2, 3 and 5, after Tanaka and Ward). At its far point the body is slower than the gas and is pulled on, at its near point it is held back. In even gas the two cancel and the orbit is rounded in t_wave/0.78.
- With more gas at the far point the body is moved out at 2·0.868·e·⟨Σ cos E⟩/(Σ t_wave) of its distance, and rounded by the gas it meets, the mean taken over 16 points of its round (`SWEPT`, `aroundOf`; derived here). The next cosine of that force, across the orbit, is left out, as it is odd in time. Where the gas thins outward along the whole path the push is nought: that slope is in the fit of the rounding.
- The paper disagrees with itself: the push of its equation 14 is half that of its equations 3 and 13. Equation 3 is taken. Followed body by body with it, an edge of 0.01 of its distance holds four planets of one mass whose rounding is a thousand times faster than their fall, and a fifth pushes the first in, as in their figure 6; with half the push it holds six (computed here).
- No factor for a body faster than sound is laid on it, as they lay none. The torque of [migration](migration.md) acts beside it, faded by the stretch. The part of that torque that the rising surface gives holds a round body, and this push a stretched one.
- A body inside the edge, or so near that it would draw on the hole, feels no torque of migration (`haltOf`). It feels this push, and is rounded, as far as its round leads through gas. That gas is thinned by the share its own neighbours leave where the body stands, and inside the edge, where there is none to lose, not at all.
- A chain settles where its pace turns, as a lone body does ([cores](cores.md)): the place where the shares of its members' torques sum to nought is closed in on, all their orbits moved by one share (`carriedBy`), to 10^-10 of the distance (`SYNC.rest`; chosen for play), so that the count of trials leaves no leap of its own.
- That pace is asked half a step on, but no farther than the gas can touch the chain: out to the outer end of the disk, and in to where its outermost member is at half the inner edge, as no ellipse reaches twice its orbit (`FARTHEST`; derived). A chain the edge has left behind goes back to it, in gas 100 times fuller too (tested).
- At each place asked the chain has the stretches it would rest with there (`restedOf`), as the push at the edge hangs on them. With those it began the round with, a pair leaps past its place and back by a fifth of its distance, and each leap makes a last digit 80 to 1000 times larger (computed here).
- `returning` ([chains](chains.md)) is asked only of a chain with a swing that grows without it, or has grown. Away from an edge it can be below nought and raise a growth: in three starts of Izidoro and others it made one so in 3 of 11 thousand askings, of under 2·10^-6 a year (computed here).
- It goes to that place by its pace, however far off the place is (tested). Nothing asks if a chain stands: a yes or no there parts two runs that differ by a last digit. A round is cut by how far the chain comes in it, so one at its place shortens no steps.
- A round carries it by the gas of its start. Once the gas has changed, it goes on for half the round by the new gas, less what the old would have moved it (`follow`; derived here, as Heun's step). So it is led on before its links are judged, as past its place its members draw apart, and before the turn asks who has met or passed a resonance, so what it is carried past merges or is caught (`meet`; tested).
- A body a chain takes up stands no longer for itself, so once let go it moves by steps cut to its drift.
- For given masses there is one such place that holds. Each member is pushed out only in a narrow band at the edge, so the sum can be nought once for each member there; but with any but the innermost in the band those inside it are pulled in, and the link to them is drawn apart and lets go (derived here).

## Inside the edge

- Bodies with no gas on their round are not rounded. Neighbours there cross after the time of [encounters-clock](encounters-clock.md), at stretch nil, and merge (chosen for play). Two alone stand unless they are closer than 2√3 mutual Hill radii. Two whose orbits touch merge at once unless they are linked (derived here).
- Members of a chain pressed inside the edge stay in it. Followed body by body, up to five of 3 to 4 Earths stand so inside an edge at 0.1 AU (Izidoro and others 2017, their figure 3), and more at down to 0.022 AU inside a trap at 0.1 (Lambrechts and others 2019, their figure 8).

## Beside published runs

- Ataiee and Kley (2021, their table 1) press pairs and chains on an edge at 1 AU, in gas of two dimensions. At their steep edge, where the viscosity rises a hundredfold, the inner planet is held at these distances, in AU (theirs read from their table and figures; ours by the rules of this page and by each body followed in full with the same torques; computed here):

| Earths     | Height | Theirs   | Rules here       | Followed   |
| ---------- | ------ | -------- | ---------------- | ---------- |
| 10, 20     | 0.05   | 1.15     | 1.14             | 1.15       |
| 10, 100    | 0.05   | 1.17     | 1.20             | thrown out |
| 10, 10     | 0.05   | held     | 1.14             | 1.14       |
| 10, 20, 20 | 0.05   | unstable | 1.09             | 1.14       |
| 10, 20     | 0.03   | 1.095    | 1.12             | pushed in  |
| 10, 20, 20 | 0.03   | held     | 1.09, one merger | pushed in  |

- Ours are means over 3.2 to 6.4·10⁴ years. 10 and 20 Earths at a height of 0.05 rest within 2 percent of theirs (tested). At a height of 0.03 the pair is not still: caught, it is pushed out from 1.03 to 1.23 AU, lets go there as its stretch dies out, sinks and is caught anew, six times in the run (computed here).
- Without the push the same pairs end at 1.01 and 0.53 AU, inside the edge (computed here), as those of Ataiee and Kley do with the formulas of N-body works (their appendix A), and those of Brasser and others (2018).
- From the seeds, the gas and the pebbles of Lambrechts and others (their `runf5`) and an edge at 0.1 AU the rules leave 6 to 11 planets of 0.5 to 12 Earths at 0.03 to 0.16 AU in 16 of 24 runs (computed here; twelve are tested). Theirs, one run, are of 1 to 12 at 0.022 to 0.15, read by eye.
- From the 60 Earths in 20 to 30 bodies past 5 AU and the gas of Izidoro and others, its edge a tanh 0.05 of its distance wide, they leave 5 to 10 inside 0.5 AU from five of six starts and 3 to 8 from the other, half of all under 4.7 to 5.1 Earths, theirs mostly 6 to 10 and under 4 to 5.5 (each start by twelve draws, computed here; tested, the other start as a todo).

## Known wrong

- Where no gas lies at the outer end of the disk, a chain pushed out so hard that half a step leads there finds no turn on its way. Its step is cut to some years for nothing, and gas that changes at once could set it down there.
- At a smooth edge, open and at one viscosity, a pair of 10 and 20 Earths is caught at 2:1 and held, where theirs passes 2:1 and is pushed in slowly. Begun inside 2:1 and followed in full with the torques here, it is caught at 3:2 and pushed in as theirs. So the catching differs and not the push.
- At their steep edge 10 Earths pressed by 100 are caught at 2:1 and rest there at 1.20 AU for 1.17, where theirs pass 2:1, stay at 3:2 for a time and end near 29:20. Begun inside 2:1 ours rest at 3:2 and 1.18 (computed here).
- That 1.18 is near theirs by two misses that cancel. Alone, 10 Earths rest at 1.146 AU on that edge for their 1.179 (read from the line of their Fig. 2). Pressed by 100 ours go 0.04 to 0.05 out, as their stretched orbit is pushed; theirs, at a stretch under 0.01, go 0.01 in.
- 10 and 20 Earths at a height of 0.03 go to and fro at 2:1, where theirs rest at 1.095 AU and 4:3. Ours are 1.12 in the mean of 1.4·10⁵ years, and 1.11 to 1.14 in one of 3.2·10⁴ by where it begins. Begun at a ratio of periods of 1.9 ours are caught at 3:2 and pushed in to 0.78 AU; begun at 1.45 they swing about 1.09 (computed here).
- One body takes too much: 17 to 28 Earths in every run from the start of Izidoro and others, where nine tenths of theirs stay under 9 to 13. The heavy ones sweep up those ahead of them, 16 to 21 mergers a run.
- Eight runs in 24 from the start of Lambrechts and others leave one of 13 to 22 Earths, by a merger or two more, among three to seven others (computed here).
