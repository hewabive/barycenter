# Chains at the edge of the gas

The gas of a disk ends at its inner edge, where the field of its star holds it off. Between that and the hot edge its heat stirs it and it is up to 14 times thinner ([disk-gas](disk-gas.md), [disk-drive](disk-drive.md)). Bodies that sink pile up at both, and those outside press on those inside through their resonances ([chains](chains.md)). A stretched orbit that reaches over the edge feels gas on a part of its round, and that pushes it out.
Code: `packages/nature/src/riding.ts` (`riddenOf`), `viscous.ts` (`aroundOf`), `cores.ts` (`SWEPT`, `haltOf`, `weakenedOf`), `forming.ts` (`roundOf`, `ride`, `follow`), `encounters.ts` (`besideOf`).
Tests: `packages/nature/test/riding.test.ts`, `chains.test.ts`, on the starts of `chained.ts`.

## The push of a stretched orbit

- Gas drags a body where it stands on its round: along the orbit by 2·0.868 of what its speed lacks of the gas and across it by 0.176 of its speed, over 0.78 t_wave (Ogihara and others 2010, their equations 2, 3 and 5, after Tanaka and Ward). At its far point the body is slower than the gas and is pulled on, at its near point it is held back. In even gas the two cancel and the orbit is rounded in t_wave/0.78.
- With more gas at the far point the body is moved out at 2·0.868·e·⟨Σ cos E⟩/(Σ t_wave) of its distance, and rounded by the gas it meets, the mean taken over 16 points of its round (`SWEPT`, `aroundOf`; derived here). The next cosine of that force, across the orbit, is left out, as it is odd in time. Where the gas thins outward along the whole path the push is nought: that slope is in the fit of the rounding.
- The paper disagrees with itself: the push of its equation 14 is half that of its equations 3 and 13. Equation 3 is taken. Followed body by body with it, an edge of 0.01 of its distance holds four planets of one mass whose rounding is a thousand times faster than their fall, and a fifth pushes the first in, as in their figure 6; with half the push it holds six (computed here).
- No factor for a body faster than sound is laid on it, as they lay none. The torque of [migration](migration.md) acts beside it, faded by the stretch. The part of that torque that the rising surface gives holds a round body, and this push a stretched one.
- A body inside the edge, or so near that it would draw on the hole, feels no torque of migration (`haltOf`). It feels this push, and is rounded, as far as its round leads through gas. That gas is thinned by the share its own neighbours leave where the body stands, and inside the edge, where there is none to lose, not at all.
- A swing of a chain ([chains](chains.md)) moves its orbits to and fro, and a member whose pace falls by r an e-fold of its orbit takes r/2 off the growth by its share in that motion (`returning`; derived here; tested on the averaged motion, in full to 6 percent). It is asked only of a chain with a swing that grows without it, or has grown. Away from an edge it can be below nought and raise a growth: in three starts of Izidoro and others it made one so in 3 of 11 thousand askings, of under 2·10^-6 a year (computed here).
- For given masses there is one place that holds a chain. Each member is pushed out only in a narrow band at the edge, so the sum can be nought once for each member there; but with any but the innermost in the band those inside it are pulled in, and the link to them is drawn apart and lets go (derived here).

## A chain breathes at the edge

- A stretched chain is pushed out, is rounded there, sinks, and is pressed and stretched again. Its place and its stretch are two numbers that change by what the gas does at both ([chains](chains.md)), so it either winds down to a rest or goes round one closed way, a breath (`riddenOf`; derived here).
- Chains out of made disks, followed in full with the same torques in gas that stays, breathe so (years, AU, root mean square of the second member's stretch; computed here):

| Members | Breath, ride | Followed      | Place, ride | Followed          | Stretch, ride | Followed        |
| ------- | ------------ | ------------- | ----------- | ----------------- | ------------- | --------------- |
| 6       | 1100         | 1690 and 1510 | 0.1256      | 0.1255 and 0.1256 | 0.041         | 0.034 and 0.039 |
| 7       | 3100         | 3540          | 0.1169      | 0.1172            | 0.054         | 0.053           |

- The seven lets links go in the narrow hours of every breath, where a member is asked for more than it can pass on, and catches them again at the same ratio, from each of four starts in rounds of up to 40 years. So too followed in full: the angles of its two outer links slip by 4 and 12 turns and lock again within 400 years. Those of the six never slip (computed here).

- A breathing chain is told where it stands in its breath as a round ends. After 16 breaths a pair stands at one place and stretch to 0.0006, in one round or in 3000, and a last digit is not magnified (tested).
- A step is halved while it changes a bound on a link by more than was left to it or holds a crest of it, or the logarithm of the turning by over 0.4 (`WALK.most`; chosen for play), or while a member is asked for too much as the press on its link lets off. The hour is searched out: links go in one long ride where they do in 64 short (tested).
- The gas a round leaves behind is not the one it began in. New rates at one stroke push a chain, and each push makes a last digit larger. So the round is ridden anew from its beginning by rates that pass from the old to the new in four parts (`RAMP`; chosen for play), both read where the chain then stands. If a link lets go, its parts ride the years left (tested).
- A chain the edge has left behind goes back to it (tested). Gas that rounds a pair faster than its resonance turns takes it apart: 10 and 20 Earths at rest at 3:2 stay so as the gas grows twofold, leave for a closer step as it grows threefold, and merge or change places as it grows tenfold (tested). Of eight beginnings followed in full from that rest 7 stay in twice the gas and one goes to 4:3. In three times all go to 4:3; in ten 5 merge and 3 change places (computed here).

## Inside the inner edge

- Bodies with no gas on their round are not rounded. Neighbours there cross after the time of [encounters-clock](encounters-clock.md), at stretch nil, and merge (chosen for play). Two alone stand unless they are closer than 2√3 mutual Hill radii. Two whose orbits touch merge at once unless they are linked (derived here).
- Members of a chain pressed inside the edge stay in it. Followed body by body, up to five of 3 to 4 Earths stand so inside an edge at 0.1 AU (Izidoro and others 2017, their figure 3).
- Clean chains of Goldberg and others (2022) break near χ = 1 ([chains](chains.md)) as their masses grow (their section 3), but those of formation runs stay whole for 10⁹ turns only over about 3 (their section 4 and Fig. 4). Inside the edge the limit is 1, so a chain is kept there that theirs would mostly break; after the gas it stands by their count ([encounters-clock](encounters-clock.md)).

## Beside published runs

- Ataiee and Kley (2021, Fig. 8) see a pair of 10 and 20 Earths swing out of 3:2 and 4:3 at a smooth edge and rest at 4:3 at a steep one. Of 18 pairs at the edge of the hot gas round 3 Suns, followed in full from 8:7, the law says rightly of 16 whether they stay, 13 without `returning`, and of 13 chains 9, 7 without (computed here).
- Ataiee and Kley (2021, their table 1) press pairs and chains on an edge at 1 AU, in gas of two dimensions. At their steep edge, where the viscosity rises a hundredfold, the inner planet is held at these distances, in AU (theirs read from their table and figures; ours by the rules of this page and by each body followed in full with the same torques; computed here):

| Earths     | Height | Theirs   | Rules here      | Followed   |
| ---------- | ------ | -------- | --------------- | ---------- |
| 10, 20     | 0.05   | 1.15     | 1.14            | 1.15       |
| 10, 100    | 0.05   | 1.17     | 1.21            | 1.19       |
| 10, 10     | 0.05   | held     | 1.14            | 1.14       |
| 10, 20, 20 | 0.05   | unstable | 1.10            | 1.11, 1.14 |
| 10, 20     | 0.03   | 1.095    | 0.80, pushed in | pushed in  |
| 10, 20, 20 | 0.03   | held     | 0.89, pushed in | pushed in  |

- Ours are means over 3.2 to 6.4·10⁴ years. 10 Earths pressed by 20 at a height of 0.05 rest within 2 percent of theirs (tested), by 100 at 3 percent (a todo).
- Without the push the same pairs end at 1.01 and 0.53 AU, inside the edge (computed here), as those of Ataiee and Kley do with the formulas of N-body works (their appendix A), and those of Brasser and others (2018).
- From the seeds, the gas and the pebbles of Lambrechts and others (2019, their `runf5`), all gas ending at 0.1 AU, the rules leave 6 to 11 planets of 0.5 to 12 Earths at 0.035 to 0.22 AU in 110 of 144 runs, else mostly fewer. They hold too well: 56 of 72 runs of the first six starts, of which at least four break when followed in full (computed here). Theirs, in ten runs of ten, are 6 to 11 of 1 to 12 at 0.022 to 0.155 (their figure 8, counted by eye): their gas goes on to the star and rounds them there.
- From the 60 Earths in 20 to 30 bodies past 5 AU and the gas of Izidoro and others, its edge a tanh 0.05 of its distance wide, they leave 5 to 8 inside 0.5 AU in 53 of 72 runs and 3 or 4 in 19; theirs mostly 6 to 10. Half are under 5.4 to 9.2 Earths by draw, over their 4 to 5.5 in 8 of twelve (computed here; two todos).

## Known wrong

- The breath of the six is short by a third, its cause unknown, its mean place right to 0.1 percent (computed here).
- The seven lets go of its fourth and fifth links, for 20 to 80 years each; in full the fifth and the sixth, for some 400. Its breath is an eighth short (computed here).
- A chain of five on the edge lets its outermost planet go every 13 thousand years and catches it again at 3:2, 38 times in one of the six starts (computed here). The claim that a pair let go passes its ratio leaves such chains out; none was followed in full.
- What a member is asked to pass on tells when a chain comes apart, but not where. In full, over 20 thousand years, a link goes in 0.82 of 51 chains that ours lets go so and in 0.21 of 50 that ours holds, but it is that link or its neighbour in 0.55, by chance 0.54 (computed here).
- Chains near the edge lose bodies later than in full: two merge within that time in 24 of 124 runs of the first kind and 16 of 108 of the second, here in 5 of 62 and none (computed here).
- A catch puts the stretches of all its members into one store. Beside a planet of 4 Earths with a stretch of 0.01 a body of a 1200th of its mass is stretched to 0.39 by a way of 3 percent, for 0.13 of the averaged motion, where the planet keeps its own. A twelfth of its mass is stretched right to 4 percent, and beside a planet of 0.03 to 0.15 for 0.09 (computed here).
- At a smooth edge, open and at one viscosity, a pair of 10 and 20 Earths is caught at 2:1 and held, where theirs passes 2:1 and is pushed in slowly. Begun inside 2:1 and followed in full, it is caught at 3:2 and pushed in as theirs.
- At their steep edge 10 Earths pressed by 100 are held at 2:1, at 1.21 AU, in full at 1.19, 8 of 8. Theirs pass 2:1, stay at 3:2 for a time and end near 29:20: the forces differ. Alone, 10 Earths rest at 1.146 AU there for their 1.179 (read from their Fig. 2).
- In three times the gas ours goes a ratio too far, to 5:4. Of pairs that close from 3:2 in ten times the gas all merge, where of 24 followed 6 do and 18 change places (computed here).
- 10 and 20 Earths at a height of 0.03 are pushed in to 0.78 AU at 3:2; theirs rest at 1.095 AU and 4:3 (computed here).
- One body takes too much: 9 to 37 Earths from the six starts of Izidoro and others, where nine tenths of theirs stay under 9 to 13. The heavy ones sweep up those ahead, 17 to 25 mergers a run.
