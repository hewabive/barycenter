# The planetesimals of clumps

How pebbles that lie thick beside the gas fall together to planetesimals, in the ring of a gap and anywhere else, and what dust passes a gap. The gap is in [disk-1d](disk-1d.md), the dust and the planetesimals that traps make in [dust](dust.md), what becomes of them in [forming](forming.md).
Code: `packages/nature/src/dust.ts` (`neededAt`, `clumpOf`, `CLUMPING`, `CELLS`).
Tests: `packages/nature/test/dust.test.ts`, `grains.test.ts`.

- One law holds in every cell of every disk, with a gap or without. Where pebbles lie thicker than they need to clump, a tenth of them turns to planetesimals in the time they take to settle (`CLUMPING`; Stammler and others 2019, their section 3.4).
- How thick that is beside the gas is what Lim and others (2024, their equation 19) fit to runs in stirred gas: 0.18, 0.11 and 0.08 at Stokes numbers of 0.01, 0.02 and 0.03 where ours is stirred (`neededAt`; tested). They add up the stirring of three ways, 2.6 times that of one, as ours is (their Table 2).
- The dust is followed on 2 cells for each of the gas (`CELLS`; chosen for play). About a ring at 4 to 12 AU round a Sun one keeps 4 percent less dust on the middle at a million years, a fifth less or more yet in one disk of six. Twice as many again add 2 percent then and 5 at three million, 0 to 14 in two disks of three (32 disks and more, computed here).
- Only grains of Stokes numbers from 0.01 to 1 are counted, by their share of the dust of a cell and their mean size, out of the spread of sizes it holds (tested). The runs of Lim and others go from 0.01 to 0.1, and Drążkowska and others (2016, their equation 15) and Drążkowska and Alibert (2017, their equation 23) count the grains over 0.01 alone. Smaller ones settle badly. In calm gas they still clump down to 0.003, and under it stay afloat (Carrera and others 2015, their section 3).
- From 0.1 to 1 the fit of Lim and others is carried on (derived here). At 1 filaments last only a short time (Carrera and others 2015, their section 3.2), so larger grains are left out.
- **What traps do beside it.** The traps of [dust](dust.md) stand for gatherings too small for our cells, in which pebbles get thick enough to clump (Lenz and others 2019, their section 2). So they act where a cell lies below the need, and on what clumps have left. The two may stand side by side (their section 5.2).
- Traps catch no more pebbles than pass a place on the whole, their drift less what mixing carries back (derived here), as none can be caught twice.
- The runs of Lim and others count the dust that makes clumps fall together by their own weight, under the gravity of gas whose Toomre number Q is near 32 (their equations 9 and 10); less is needed where Q is lower, by no law they give (their section 4.3.1). A clump falls only if denser than the star's tide allows, 5.6 Q times the gas in the middle (their equation 10).
- The one stirred ring held here holds no gravity, and its grains are of a Stokes number of 0.1, 10 to 15 times ours at a million years (computed here). In it some 2 in 100 of the dust stand over 1000 times the gas and none over 2000 (Xu and Bai 2022b, their figure A, by eye), the tide's density at Q of 180 and 350 (derived here).
- A ring keeps the dust its gas bears without clumping. Whether a tenth or a hundredth turns in a settling time, the same is left at 2 million years (32 disks each round 0.2, 0.5 and 1 Suns, computed here).
- On the disk of Stammler and others (2019), whose grains of every size clump once they weigh as much as the gas in the middle, the ring begins to make planetesimals at 0.23 million years for their 0.3 (tested), and makes 482 Earths for their 600 (tested within a fifth), on cells four times narrower 514.
- No run held here has grains like ours, of Stokes numbers of 0.006 to 0.01, in a ring of stirred gas. Lim and others have no ring. In the calm ring of Onishi and Sekiya (2017) those of 0.01 clump within 100 turns. Such grains make nothing in a bump they only cross (Carrera and Simon 2022). Ours stay: mixing would take 270 turns and more to carry them out, and they fall back in 16 to 27 (middles of 20 disks each round 0.2, 0.5 and 1 Suns, computed here).
- Its dust does not fall together by its own weight: five in six stay under 0.02 of the density at which the star's tide lets it (Carrera and others 2021, their equation 1; computed here).

## What passes a gap

Of the dust outside 5 AU, the share gone past a planet there after 0.1, 1 and 10 million years, on the disk of Stammler and others (2023, their figure 3, read from its curves), whose grains break at 10 m/s:

| Earths | theirs           | Pfeil's rates on their cells | ours             | ours at 2 m/s    |
| ------ | ---------------- | ---------------------------- | ---------------- | ---------------- |
| none   | 0.60, 0.98, 1.00 | 0.62, 0.99, 1.00             | 0.61, 0.99, 1.00 | 0.06, 0.55, 1.00 |
| 30     | 0.37, 0.98, 1.00 | 0.36, 0.99, 1.00             | 0.04, 0.41, 1.00 | 0.04, 0.47, 1.00 |
| 95     | 0.02, 0.39, 0.99 | 0.01, 0.21, 0.91             | 0.01, 0.03, 0.11 | 0.02, 0.19, 0.99 |
| 318    | 0.01, 0.13, 0.82 | 0.00, 0.03, 0.27             | 0.02, 0.03, 0.05 | 0.03, 0.17, 0.98 |

- Theirs move by the density upwind over 14.5 cells to an e-fold (their public setup). The rates of Pfeil do the same so laid, within 5 percent, up to 30 Earths. On 48 cells and more they let 7 times less past 95 and 318 Earths in 10 million years, however the dust is moved (computed here). So most of what passes in their figure is likely the width of its cells, though no run of every size on finer cells is known.
- Past 95 and 318 Earths theirs let 1.1 to 4 times as much as those rates on their own cells, which small grains in eight sizes do not mend (computed here).
- In ten runs in two dimensions of Pfeil and others (2025, their figures 6, 8 and 9), of 32 to 191 Earths at 5.2 AU, ours hold 0.57 to 1.5 times their dust from 2 to 5.2 AU after 0.53 million years where theirs hold over 0.2 Earths, 3 to 80 times where under 0.03 (computed here).
- Of ours 0.01 to 0.02 lies between the planet and its ring from the first. Cells three times narrower and steps four times shorter move ours by under a quarter (tested).

## How heavy a body is born

- A clump falls together to 5·10^-5 (Z/0.02)^½ (πγ)^½ ρH³ (`CLUMP`; Liu and others 2020, their equation 12): ρ the gas in the middle, H its height, Z the pebbles beside the gas and γ = 4πGρ/Ω² the pull of the gas on itself beside that of the star. They fit it to the runs of five works, of Z 0.02 to 0.1 and γ 0.02 to 0.32 (their Table 1 and figure 4). Single runs lie within a factor of 3.4 of it (tested).
- Traps make bodies of the same law at the dust that clumps need there, as they stand for clumps in gatherings too small for our cells (derived here).
- So round a Sun bodies are born 240 km across at 0.3 to 1 AU, 700 at 2.1 to 3.3 and 1120 to 1340 from 6 to 40, round 0.2 Suns 200, 560 and 700 to 970, at 1 to 3.2 g/cm³ by their ice (32 smooth disks each, on the middle, computed here).
- The belt asks for bodies born 100 to several 100 km across, perhaps 1000 (Morbidelli and others 2009b): ours are held to 100 to 1000 (tested). Weidenschilling (2011) makes the belt from bodies of 0.05 to 0.2 km too, if grains stick to that size in nearly still gas. Ours break long before.
- One mass stands for all a clump makes but the seed ([forming](forming.md)): most is in the heaviest (Abod and others 2019).
- The mass Abod and others (2019, their equation 23) read from their runs goes as the cube of the pebbles' surface. Those runs hold Z at 0.1, γ at 0.02 and the Stokes number at 0.05, and try the headwind alone, so nothing in them tests the cube. In our gas it would give bodies of 1600 to 5600 km across from 1 to 25 AU (one disk, computed here).

## Known wrong

- **Gaps of heavy bodies are too empty.** Of the light of the ring they leave less than those Zhang and others (2018, their equations 22 to 24 and tables 1 and 2) print from runs in two dimensions, and they are wider, though in the gas ours are as wide as theirs within a quarter (tested). On their disk, 0.07 high at the planet, after 1000 turns, for grains up to 0.1 mm with a Stokes number of 0.016 there, in one dimension and blurred as theirs (computed here):

| stirring | Earths | width, theirs and ours | light left, theirs and ours |
| -------- | ------ | ---------------------- | --------------------------- |
| 10^-3    | 33     | 0.19, 0.19             | 0.59, 0.77                  |
| 10^-3    | 95     | 0.27, 0.50             | 0.22, 0.028                 |
| 10^-3    | 318    | 0.42, 0.55             | 0.043, 0.0004               |
| 10^-4    | 95     | 0.35, 0.56             | 0.069, 0.0001               |

- So the dust parts us, not the gas, though growing grains pass ours much as theirs (above). Gaps in the gas are 2.8 times as deep as theirs where a tenth of it or more is left.
- Light bodies hold pebbles off too soon: the pressure turns beyond 4.8 Earths where the gas is 0.044 high and stirred by 3·10^-4, for 14 by Bitsch and others (2018, their equations 10 and 11), beyond 14 for 25 at 0.05 and 10^-3 (computed here).
- **Small bodies far out.** Bright disks of debris would hold 1000 to 10 000 Earths if their bodies reached 200 km, so theirs are of some kilometres (Krivov and Wyatt 2021). Ours are born 790 km across at 40 to 80 AU round a Sun, though only 0.10 Earths of them (32 disks, on the middle, computed here).

- **The small grains of the inner disk.** Where the gas is over 900 K and stirs itself, dust heaps at 0.2 to 0.4 AU for some 90 thousand years about a quarter of a million into the infall, in grains of Stokes numbers of 0.0001 to 0.0002. It is gone by 0.3 million, as the gas there calms and sweeps it in (12 disks each round 0.2, 0.5 and 1 Suns, computed here). Morbidelli and others (2022) let grains clump once they weigh half as much as the gas in the middle, however small, and make 4.5 Earths at 0.75 to 0.9 AU so.
- Dust does not push the gas back. In that heap it weighs 34, 52 and 35 times the gas on the middle round 0.2, 0.5 and 1 Suns (12 disks each, computed here), and would slow its own fall (Drążkowska and others 2016).
- **Seeds at the ice line of light stars.** In the disk Schoonenberg and others (2019) give TRAPPIST-1 our clumping makes none without the traps (computed here), where theirs makes 1.4 Earths. Two things part us: grains break here at 2 m/s for their 10 where wet and 3 where dry, and the push above is missing.
- On that disk of Stammler and others a fifth of the planetesimals is missing, and 198 Earths of our dust still lie at 13 million years. Half of ours come by 0.65 million years, of theirs by 0.8 (their figure 4, by eye).
- A ring does not always make more planetesimals than the disk would without it: at 15 AU round 0.2 Suns 0.54 to 1.02 times as many, at 30 AU round a Sun 1.06 to 2.7 (six disks each, by the dust alone, computed here).
- A ring may need less dust than Lim and others ask without one, as its headwind falls to nothing in the middle. With a tenth of it disks with a gap round a Sun keep nine tenths of their dust at a million years and half at two, on the middle, those round 0.2 Suns all of it. By a million they make 1.1, 1.2 and 1.0 times the planetesimals round 1, 0.5 and 0.2 Suns, one in six 2.5 to 4 times (32 disks each, computed here).
- Rings take what Lim and others need at every Q, though their Q reaches some 280 at 2 million years round 0.2 Suns and 1500 at 3 (32 disks, computed here). Were it to rise as Q past 32, the most it could if the densest clumps grow in step with the dust of their ring (derived here), half the disks with a gap would change by a hundredth at most. One in six would make 0.89, 0.78 and 0.88 of the planetesimals or less by 3 million years round 0.2, 0.5 and 1 Suns, and hold 2.9, 3.1 and 1.3 times the dust or more (32 disks each, computed here).
