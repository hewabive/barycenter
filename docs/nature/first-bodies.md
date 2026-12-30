# How heavy the first bodies are

What a clump of pebbles weighs as it falls together, how the masses of its bodies are spread, and which of them stands for a place. How thick pebbles must lie to clump is in [ring-planetesimals](ring-planetesimals.md), the traps in [dust](dust.md), what the bodies grow to in [forming](forming.md).
Code: `packages/nature/src/dust.ts` (`shakingOf`, `clumpOf`, `SELF`, `DAMPED`, `KEPT`), `heaviest.ts` (`BORN`, `heaviestOf`, `holdingOf`), `cores.ts` (`seedRingOf`, `standingOf`).
Tests: `packages/nature/test/dust.test.ts`, `seeds.test.ts`, `grinding.test.ts`.

## What a clump weighs

- Pebbles as dense as the star's tide asks fall together where their own pull gathers them faster than stirring spreads them. The least radius of such a cloud is l = (H/3)(δ/St)^½ (Klahr and Schreiber 2020, their equation 6): H the height of the gas, St the Stokes number of the pebbles, δ how fast they spread, over H and the speed of sound. At the tide's density, 9Ω²/4πG, the clump weighs 3 l³Ω²/G (derived here).
- Traps and clumps alike ask it of the grains that fall together in their cell, at their mean size, and of the gas there (tested), as traps stand for clumps in gatherings too small for our cells.
- **What pebbles stir as they fall.** Up and down δ/St is 0.178 Π² (St/0.01)^-0.05 / (1 + ε)^1.06, and along the disk 1.5 times that (`SELF`; fitted here). Π is the headwind over the speed of sound, ε the dust beside the gas at the density of the tide. The cloud takes the mean of three ways, two of them along the disk (chosen here).
- **The headwind is that of a plain disk everywhere:** its pressure falls as the distance to the 2.75 (`STEEP_PLAIN`; derived here from a surface as 1/r and a heat as r^-0.5), so Π is 1.375 H/r. With the disk's own fall clumps would weigh 0.99 to 1.01 of ours out to 6 AU round a Sun, 1.12 at 10 to 20 AU, 1.27 at 20 to 40 and 1.46 at 40 to 48 (middles of 16 disks, computed here). At the heart of a gap's ring, where pressure hardly falls, they would weigh a third, and in some disks a hundredth. Runs without a headwind show no such drop (Known wrong), so it is not taken.
- The fit is to 142 heights and spreads in the runs of eight works: Carrera and others (2015), Yang and others (2017b), Simon and others (2017), Schreiber and Klahr (2018), Gerbig and others (2020), Li and Youdin (2021), Gerbig and Li (2023), and Lim and others (2024). They scatter about it by a factor of 2.4. The middle run of each of five lies within 1.8 (tested). Those of Klahr and Schreiber (2020) are left out, as what their small grains stir grows with the box.
- Those runs hold St from 0.001 to 0.4 and ε from 0.2 to 100. Smaller grains go by the same slope: at 0.0005, our least, clumps are 5 percent heavier than by a law level below 0.001 (computed here).
- **What comes down from the gas.** Gas stirred by α lifts the layer to δ/St = 0.29 α / (α + St) / (1 + ε)^0.59 (`DAMPED`; fitted here to the 23 heights of Lim and others 2024, their Table 1; tested within a fifth). A cloud narrower than the largest eddies, α^½H, feels only those of its own width, less by (l/α^½H)^(4/3) (after Klahr and Schreiber 2020, their equation 17).
- α is what lifts and breaks the dust too, 3·10^-4 where nothing stirs it more ([dust](dust.md)): one gas has one stirring.
- In runs with gas stirred by 10^-4 and 3·10^-4 the bodies are as heavy as in calm gas (Gole and others 2020, their section 3.3), at a Stokes number of 0.3, where this law adds 7 and 11 percent (computed here). No run with grains as small as ours, which it moves most, tells its masses.
- The share of a clump that ends in its largest body (`KEPT`; Polak and Klahr 2023, their figure 8, by eye) is 0.6 at 1 AU and falls outward as the rate of the orbit to the 0.135: 0.38 at 10 AU. Twelve clouds of theirs at 1 AU give 0.60 ± 0.10.

## How the masses spread

- The bodies heavier than x clumps go in number as x^-0.036 exp(−x^0.298) (`BORN`; Li and others 2019, their Table 4 for run I; ± 0.041 and 0.040). That the law bends at the mass of the clump is derived here. Given what each run turned into bodies, the whole gives the heaviest of three runs of Simon and others (2017) 0.25 to 0.52 times as heavy as found (tested within 5), and of three of Gole and others (2020) 1.5 to 10 times (computed here).
- The seed of a ring is its heaviest body, by a chance drawn once ([forming](forming.md)). For all the others stands the one under which half the mass of the ring lies (`holdingOf`; derived here; tested): it is what cores eat, stir and grind, and what keeps or loses its ice. It weighs some 70 to 90 clumps, so the gas calms it less and a core catches less of it: lone cores that fall in from 22 to 25 AU eat 0.57 of what they would of the clumps' own bodies, 0.26 to 0.92 (the middle and the range of 16 Sun disks with six times their iron, computed here).
- **That tail is one run of two.** Li and others tell that the two are not alike. By their run II, of the slopes 0.304 and 0.527, seeds would be 29, 18 and 15 times lighter at 1, 3 and 10 AU. In Earths, round a Sun (middles of 32 disks, computed here):

| AU  | made in the ring | a clump   | stands for all | seed by run I | by run II |
| --- | ---------------- | --------- | -------------- | ------------- | --------- |
| 1   | 0.14             | 3.8·10^-7 | 3.4·10^-5      | 0.0011        | 3.9·10^-5 |
| 3   | 0.68             | 2.9·10^-5 | 0.0020         | 0.025         | 0.0014    |
| 10  | 0.69             | 8.2·10^-5 | 0.0060         | 0.056         | 0.0039    |

- Which tail is taken does not show in the planets of 24 disks of a Sun as the gas ends: by run I and run II 8 giants over 50 Earths in five disks and 10 in six, and 19 and 21 Earths a star in lighter bodies inside 0.5 AU (computed here).

## How wide they are

The largest body of a clump, km across at 1 to 3.2 g/cm³ by its ice, the middle by mass and in brackets 16 to 84 percent, 32 smooth disks each (computed here):

| AU         | round a Sun    | round 0.2 Suns | round a Sun, gas calm |
| ---------- | -------------- | -------------- | --------------------- |
| 0.3 to 1   | 69 (34–134)    | 105 (48–199)   | 10                    |
| 1 to 2.1   | 211 (96–396)   | 310 (129–586)  | 28                    |
| 2.1 to 3.3 | 412 (164–830)  | 551 (216–1070) | 58                    |
| 3.3 to 6   | 637 (241–1243) | 678 (272–1311) | 103                   |
| 6 to 10    | 773 (307–1462) | 654 (315–1319) | 156                   |
| 10 to 20   | 675 (336–1380) | 627 (356–970)  | 192                   |
| 20 to 40   | 665 (414–1067) | 456 (295–594)  | 236                   |

- The last column leaves out what comes down from the gas. It is no choice of ours, but tells how much hangs on that one part: six parts in seven of the width inside 1 AU, two in three at 20 to 40.
- The earlier, the wider: from 2.1 to 3.3 AU round a Sun 1060 km before 0.3 million years, 290 from 0.6 to 1 and 66 from 2 to 3 (computed here).
- The belt asks for bodies born 100 to several 100 km across, perhaps 1000 (Morbidelli and others 2009b), and ours are held to 100 to 1000 (tested). The sizes of asteroids were known as the law was chosen, so they do not speak for it. Weidenschilling (2011) makes the belt from bodies of 0.05 to 0.2 km too, if grains stick to that size in nearly still gas. Ours break long before.
- **The asteroids do not choose.** Those of no family between 2.82 and 2.96 AU, 17 to 70 km across, go in number as the width to the -1 now, and to the -1.43 at the steepest as they were born (Tsirvoulis and others 2018). From 2.1 to 3.3 AU ours go to the -0.8 by run I and -1.3 by run II, and in calm gas to the -1.1 and -2.0 (32 disks, computed here). Both bear it, so it is no support for either.
- **The cold belt past Neptune says no.** Its bodies, 42.4 to 47.7 AU out, likely lie where they formed. Their number bends down at 82 or 130 km, by the slope taken below the bend, at an albedo of 0.15 and 500 kg/m³ (Kavelaars and others 2021). At that density a clump's largest body is 890 km across with us, 1300 or 320 times as heavy. From 100 to 300 km their number goes as the width to the -5.5 or -5.9, ours to the -0.7 or -1.2 by run I or II (computed here).
- No stir of the gas mends that. In gas stirred 3, 10 and 30 times less ours would be 690, 560 and 470 km across, and by the pebbles alone 400, still 110 or 28 times as heavy as theirs (computed here). Oph 163131 allows so weak a stir, HL Tau and IM Lup do not ([dust](dust.md)). With us the disk itself keeps α near 3·10^-4 there for its first million years, when half of these bodies are made.
- The abstracts of both works were known as the law was chosen, the works themselves unread until it stood. Nothing in it is chosen by them. Both are spent: they test this law no more.

## Known wrong

- **The first bodies past Neptune are far too heavy.** Ours are 7 to 11 times as wide as the cold belt asks, and the pebbles' own stirring alone makes them 3 to 5 times too wide. We also make 0.36 Earths of them at 42 to 48 AU round a Sun, where some 0.001 lie now (32 disks, on the middle, computed here).
- **Clumps grow too fast with the headwind.** The fit holds Π from 0.025 to 0.05, and ours go from 0.03 to 0.12 round a Sun and to 0.19 round 0.2. In calm gas the law goes as the cube of Π, 19 times from 0.0375 to 0.1. In the runs of Abod and others (2019) the body that parts the mass in halves grows 1.7 times over that span, 3.2 at most, and is 1.8 times as heavy with no headwind at all. They rule the cube out. Stirred gas hides much of it: from 0.05 to 0.11 ours grow 2.4 times at 42 to 48 AU (computed here).
- **How dust stills the gas is measured only to ε = 8.** In our clumps ε is 10 to 100, and the law is carried on. Damped by 1 + ε, as Klahr and Schreiber (2020) argue, the 412 km above would be 288; by its cube root, as Schreiber and Klahr (2018, their equation 20), 2010 (computed here).
- **Too much of the belt lies in heavy bodies.** By run I half of what is made at 3 AU lies in bodies over some 2300 km across, five times as wide as those of a clump and wider than the belt asks (computed here).
- **Small bodies far out.** Bright disks of debris would hold 1000 to 10 000 Earths if their bodies reached 200 km, so theirs are of some kilometres (Krivov and Wyatt 2021). Ours are born 500 km across at 48 to 80 AU round a Sun, though only 0.4 Earths of them (32 disks, on the middle, computed here).
