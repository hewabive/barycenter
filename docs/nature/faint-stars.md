# The faintest stars

How stars under 0.13 Suns and brown dwarfs over 0.06 shine, shrink and settle, and which laws are carried down to them. Heavier stars are in [star-life](star-life.md), lighter brown dwarfs in [giant-light](giant-light.md).
Code: `packages/nature/src/faint.ts` (`faintAt`, `faintShare`, `brownShare`), `faints.ts` (`FAINT_TRACKS`), `physics.ts` (`starGlow`, `starRadius`, `mainOf`, `lifeOf`, `innerHeat`, `youngRadius`).
Tests: `packages/nature/test/ages.test.ts`, `drawn.test.ts`, `stars.test.ts`.

## Light and radius

- A star of up to 0.11 Suns has the light and the radius of its track in Baraffe and others (2015), young and settled, and so has a brown dwarf from 0.07 Suns up. The fits to measured stars rest on 0.18 Suns and more in light ([star-life](star-life.md)). Carried down they would give a settled star of 0.075, 0.08, 0.09 and 0.1 Suns 4.1, 2.4, 1.4 and 1.1 times the light of its track (computed here), as they know nothing of how weakly hydrogen burns near the least mass that burns it.
- The tracks are held at eight masses from 0.07 to 0.13 Suns and at 43 ages from 10^5.8 to 10^10 years, and read by a curve through both that does not overshoot ([architecture](../architecture.md)). At those masses that is within 2 percent of the tracks in light and one in radius (`ages.test.ts`).
- From 0.11 to 0.13 Suns they pass into the fits (`HANDED`), and from 0.07 down to 0.06 into the tracks of lighter brown dwarfs (`BROWN`; [giant-light](giant-light.md)), smoothly with the logarithm of the mass (chosen for play). Light, radius and heat have no step at these masses, nor at 0.075 Suns, where a brown dwarf ends and a star begins.
- Before 10^5.8 years a body shrinks at the heat it has then, its radius falling with the cube root of its age. After 10 billion years, where the tracks are cut, a star goes on brightening as its track of MIST 2.5 does ([star-inside](star-inside.md)).
- A brown dwarf is as wide as its gas is laid at its heat ([gas-bodies](gas-bodies.md)), or as its contraction or its track has it where that is wider: up to 0.1 billion years at 0.05 Suns, 0.2 at 0.06 and always at 0.07 (computed here).
- The laid width of one of 0.07 Suns runs with the 0.3th power of its heat at 2000 K and with the first to third over 2400. The hotter its outer gas, the less light passes: the still layer ends at 4 bar at 2000 K and at 1 at 2700, and the gas below warms by the second to fourth power of the heat (computed here). So does a young body that still shrinks: between 1, 0.5 and 0.1 billion years the widths of Baraffe and others (2003, their tables 1 to 3) run by the powers 1.1 and 2.4.
- Laid by its heat alone it would yet be 24 percent narrower at 2762 K than theirs at 0.1 billion years. On its track it is 1 percent narrower at that age (computed here).
- So a settled star of 0.075, 0.08, 0.09, 0.1 and 0.11 Suns has 2040, 2340, 2640, 2810 and 2920 K. The time a star takes to settle is that of [star-life](star-life.md), 1.4 billion years at 0.08 Suns, when it is within 0.03 of a power of ten of the light it keeps (computed here).

## Held to measured stars

- TRAPPIST-1, taken as 0.0898 Suns and 7.6 billion years old, has 5.5·10^-4 of the light of the Sun, where (5.24 ± 0.34)·10^-4 is measured (Lincowski and others 2018, their table 1). It has 0.113 of the radius of the Sun and 2640 K, where 0.1192 ± 0.0013 and 2566 ± 26 K are measured (Zieba and others 2023, their Methods). The radius is 5 percent short, the miss of the tracks themselves, and it is not tuned away.
- Close enough is what [star-life](star-life.md) allows, and the error of the light of TRAPPIST-1.

## What rests on such stars

| What                                   | Made for                          | Below that                  |
| -------------------------------------- | --------------------------------- | --------------------------- |
| Light, radius, heat                    | 0.07 to 1.4 Suns, over 2000 K [1] | [gas-bodies](gas-bodies.md) |
| Time its convection takes to turn over | 0.08 to 1.36 Suns [2]             | held                        |
| X-rays by the day, brake of the wind   | 0.1 to 1.2 Suns [3]               | carried down                |
| Shift for its metals                   | 0.1 Suns up [4]                   | held                        |

- [1] is Baraffe and others (2015), [2] Wright and others (2018, their equation 6), [3] Johnstone and others (2021a), [4] the tracks of [star-metals](star-metals.md).
- So the day, the hard light and the metals of a star under 0.1 Suns are not made for such stars. What is measured: TRAPPIST-1 turns ten times faster than the fast star of its mass and age and Teegarden's Star a little slower than the slow one, and the X-rays of TRAPPIST-1 reach from over the middle star's to those of the fast one ([evidence](evidence/star-day.md)). Dwarfs of the types L0 to L6, cooler still, send about 10^-5 of their light as X-rays or less (Bolmont and others 2017, their section 3.2); no law here knows of that.

## Known wrong

- At 0.13 Suns, where the tracks are left, the fits give 0.72 of the light of the track at a million years, up to 1.23 times it at 200 million and 0.9 of it once settled (computed here). Over the handover the light so grows with up to the fourth power of the mass at 100 to 300 million years.
- A brown dwarf of 0.07 Suns cools to 1630 K on its track, under the 2000 K down to which the authors take their models, as they leave thicker cloud for later (their section 2.4). At 5 billion years it has 1.6 times the light Baraffe and others (2003, their table 4) give it.
- Three fits for the air of planets end at a hotter star than the faintest, of 2040 K, and are held there: the light of the runaway at 2600 K ([runaway](runaway.md)), that at which steam rains out at 2300 ([steam](steam.md)), and what ice and snow send back at 3400 ([ice](ice.md)). Were each to go on by its slope at its end, the first would stand 2.3 percent higher and the second 0.7 lower, and by the law of the third ice would send back 0.12 and snow 0.30, not 0.30 and 0.52 (computed here).
