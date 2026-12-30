# How close cores come

How close the track of one core comes to published tracks and to the giants of stars counted by their iron, by the rules of [cores](cores.md).

Code: `packages/nature/src/cores.ts` (`coreTrackOf`, `mediumOf`), `packages/nature/forming/rows.ts`.
Tests: `packages/nature/test/cores.test.ts` (the published tracks, isolation, capture and the width of a rocky core), `grinding.test.ts` (cores among bodies that grind); rows `iron-slope` and `hot` of [the sheet](../generated/forming.md).

## How close is close enough

- A factor of two in where each kind of planet starts and what it weighs: the torque of Kanagawa and others holds to a factor of 2 to 3, and Bitsch and others (2015b) start their cold giants at 13 to 20 AU, Johansen and others at 20 to 30.
- Their disk is tested (equations 41 and 42, viscosity 0.01, turbulence 10^-4, in the gap too as their equation 36 takes it, Stokes number 0.01, pebbles 0.02 of the gas); at Stokes 0.1 a core of 0.01 Earths keeps within 3 percent of the orbit of their equation 24 up to 3 Earths.
- From 0.9 million years they make super-Earths inside about 5 AU, gas giants from 5 to about 30 AU and ice planets of 0.1 to 2 Earths beyond (their Fig. 6); the track 1.4 to 8.1 Earths from 7 AU in, giants from 8 to 23.25 AU and 0.4 to 1.6 Earths from 35 AU out: within the factor.
- Their Fig. 6 makes giants of over 100 Earths from 8.5 to 49.5 AU at pebbles 0.02 of the gas from 0.3 million years, 6.3 to 26.3 from 0.9, 12.9 to 25.6 at 0.01 from 0.3 and none at 0.01 from 1.5, read by eye; the track, started every 0.25 AU, from 9 to 45, 8 to 23.25, 13.75 to 22.5 and none, held to 15 percent at either end but the nearer from 0.9, 27 percent out (tested; issue #102). At 0.02 from 1.5 theirs come from 5.4 to 14.5 AU and the track's at 8.75 and 9; at 0.01 from 0.9 theirs from 9.3 to 13.2 and the track's planets stay under 10 Earths.
- Their disk holds 200 Earths of solids at a million years and 30 at three, at the high end of the surveys they cite (their section 3.7): a match with their planets is no proof of a made disk.
- Their giants take up to about 1000 Earths of gas, the track's 88 to 440. Not mended (issue #102).
- A rocky core takes the mass 6.41 Earths and radius 3.19 Earth radii of the fit of Seager and others (2007, their equation 23 and Table 4; `CORE_FIT`) printed in their row of iron 0.675, whose row of iron 0.3 prints 2.84: the two are exchanged in print. Their pure iron and perovskite, 0.3 and 0.7 of the mass, summed by volume make 0.965, 1.541 and 1.854 Earth radii at 1, 5 and 10 Earths; 3.19 makes 0.970, 1.533 and 1.832, and 2.84 makes 0.863, 1.364 and 1.631 (computed here). Held to 2 percent at 1 to 10 Earths (chosen for play).
- The isolation mass is that of Bitsch and others (2018) to a percent. The capture radius meets Ormel and Kobayashi (2012, their Fig. 12) within 2 percent, held to 5.
- The times to 0.03 to 0.9 Earths of Fortier and others (2013, their Fig. 3, at 6 AU, gas 2.4·10^-11 g/cm³ as their equation 56 needs, their text 10^-9) are held to a factor of 2, as their balanced and followed stretches differ. Two of 24 points, both from cold starts, come too soon (a todo; issue #107): 0.3 Earths of bodies of 100 m in 0.46 of their time, 0.1 of 1 km in 0.3. With the rate of the tilt they print (their equation 45) both hold, with that of Ohtsuki and others (2002) not; which their code has they do not tell.
- A core of 0.01 Earths and the gas hold bodies of 0.1 to 10 km at the stretch and tilt of Chambers (2006, his figure 2) to a tenth (tested), the gas, 2.1·10^-9 g/cm³, read from his dashed line by equation 5.
- The example planet of NGPPS (Emsenhuber and others 2021a, their Fig. 8, in place at 9.55 AU) has 0.087 Earths at 10^4 years, 1 at 0.48 million years and a capture radius then 9 times its core; the track gives 0.074, 0.42 million years and 11, held to 0.05 to 0.15, 0.24 to 1 and 4.5 to 18.

- Bodies of 100 km at 2 g/cm³, set to grow as their rings fill and not ground, reach the mass of the Moon at 0.33, 0.71, 0.40, 0.80 and 0.74 million years, where those of Voelkel and others (2021, their figures 2 to 4, without pebbles) do at 0.26, 0.55, 0.38, 0.65 and 0.7: 6 Earths of planetesimals at 0.6 and 1 AU, 13 at 1 and 1.5, and 27 at 2. Held to a factor of 2.5.
- The heaviest of planetesimals born calm gains 1.5, 1.2 and 1.0 times in ten thousand years what figure 4 of Lorek and Johansen (2022) shows at 5, 10 and 25 AU, on their gas and their surface of solids (held to a factor of 2; tested). Given the course of that surface, which thins as their ring spreads, our eating keeps to their masses within 30 percent from 2 to 25 AU for a million years (computed here).
- In the ring of Liu and others (2019b, their figure 6a) at 2.7 AU a body goes from 0.002 to 0.01 Earths in 0.21 to 0.24 million years, theirs in 0.21 (computed here).

## Among bodies that grind

Cores among planetesimals that wear down ([forming](forming.md)), grown together through `formingOf` beside the runs of Kobayashi and others (2011): solids of 10 and 3 times the least-mass nebula, icy bodies of one size, nothing that migrates, no pebbles, 10 million years.

- Without air, among bodies of 10 km, they end at 0.57 to 1.15 and at 0.48 to 1.27 of the masses of their figure 3, read by eye, from 3.2 to 13 AU, held to a factor of 2.2 (tested). At 6.4 AU in the richer disk the course of their figure 6 is met within the same from 1 million years on (tested); at 0.4 ours has 0.45 of theirs (issue #768), at 0.2 0.39 (computed here).
- The pieces that drag leaves whole are within a factor of 1.5 of their equations 28 and 29: some 12 m beside a core of 0.03 Earths at 6.4 AU, 0.8 m beside one of 20 (tested).
- Of the pieces that drift past, a core with air catches what Levison and others (2010, their figure 8) show: of 3 m within a factor of 1.6, of 10 m up to 2.2 times as much at one Earth and 1.2 at 18 (tested). One Earth catches 0.027 and 0.13 of them there.

## In a ring

- Where pebbles stand higher than a core reaches, it takes 4.2 q St/h of what lies within its orbit in the time of a radian, q being its mass over that of the star and h the height of the pebbles over the orbit; it is 4.9 in Jiang and Ormel (2023, their equation 19) and 6.3 in Morbidelli (2020, his equation 16; derived here).
- A core of 0.1 Earths in the two rings of Morbidelli (2020, his figures 2 and 3), 40 Earths of dust at 75 AU and 10.2 at 5, places told in w²/r, w the width of the bump and r its peak (those at 75 AU held within a third, the one on the peak as a todo; tested):

| ring  | place       | ours                          | his              |
| ----- | ----------- | ----------------------------- | ---------------- |
| 75 AU | −0.5        | 0.26 at 1.6 million years     | 0.27             |
| 75 AU | −0.5        | 0.61 at 3                     | 0.8              |
| 75 AU | 0           | 0.73 at 3                     | 1.1              |
| 75 AU | 3           | 0.11 at 3                     | 0.11             |
| 5 AU  | −0.5 and 0  | the whole ring by 0.47 to 0.5 | by less than 0.5 |
| 5 AU  | 3           | 0.54 at 3                     | 3.5              |
| 5 AU  | at its trap | the whole ring by 1.7         | by 2.5           |

- The torque holds a core there at −0.5 to 0.1 in the far ring for his 0.2 to 0.4, and in the near one at 0.5 for his 0.6 while small and at 2.35 for his 2.7 at 3 Earths (held within 0.8; tested). In the far one the gas loses its heat at once in ours; were it to keep it, the linear torque would hold the small core at his 0.2 (derived here).
- In the rings of Lau and others (2022, their table 1), whose dust weighs as much as the gas in the middle, a body of three of their characteristic masses reaches a tenth of the mass that stops pebbles in 12 to 20 thousand years at 14 AU and 0.14 to 0.22 million at 100, at Stokes numbers of 0.05 to 0.03, where theirs take 22 to 34 thousand and 0.12 to 0.22 million (computed here).
- In the dust of the rings drawn here ([disk-gap](disk-gap.md)) the rate of Bitsch and others (2015b) takes a core from 0.1 to 10 Earths in 1.1 times our time in the middle, 0.9 to 1.5 (12 cores past 8 AU; computed here).

## In a made disk

- Round a Sun in the disks of the first eight clouds pebbles bring 3.5·10^-6 to 1.7·10^-5 Earths a year past 10 AU at a million years, at Stokes 0.011 to 0.013, 19 to 110 times less than Lambrechts and Johansen (2014, their equation 14) for the gas there and the dust it came with, as by then most of that dust lies in planetesimals or in the star (computed here).
- Their disk has no edge: the front that feeds its pebbles stands at 120 AU at a million years (their equation 10). Ours round a Sun holds nine tenths of its gas within 60 to 70 AU until half a million years and never over 13 Earths of dust past 80, and dust from 50 AU is in after another 0.4 to 0.5: so past 17 AU 150 to 250 Earths at 0.2 million years are 7 to 12 at one, and where no ring holds them pebbles run dry after some 0.6 (4 disks; computed here).
- Giants rise with the iron as 10 to 2.0 times it by Fischer and Valenti (2005), with no error, and to 1.2, 1.0 to 1.4, by Johnson and others (2010), who fit the star's mass too: counted for the cores of a disk grown together by `iron-slope` in [the sheet](../generated/forming.md), not for lone seeds, 16 at birth from 0.1 to 40 AU as NGPPS places embryos.
- NGPPS has 300 Earths round a fifth of Suns (Emsenhuber and others 2021), in six bins of iron from −0.6 to 0.5 in 0, 0, 8, 19, 43 and 48 percent (their Fig. 26), and one embryo in 19 ends with 2 to 10 Earths; lone seeds are held to neither.
- In NGPPS and Wright and others (2012) about 1 percent of Suns have a giant inside 0.1 AU, a share the cores of a disk grown together meet within a factor of two ([forming](forming.md), `hot`).

## Known wrong

- **Cores with air among pieces.** With air ours part from figure 3 of Kobayashi and others (2011) by up to 7 times either way. A copy of their run, made from the equations they print, with their rings and the whole range of sizes, parts from it as far. So the figure does not follow from the text alone, and nothing here is fitted to it. Earths after 10 million years, theirs by eye (computed here; a dash where they show none):

| bodies, solids   | from             | 3.2 AU | 4.5  | 6.4  | 9     | 13    |
| ---------------- | ---------------- | ------ | ---- | ---- | ----- | ----- |
| 10 km, 10 times  | ours             | 14     | 18   | 27   | 32    | 41    |
|                  | copy of the text | 91     | 69   | 44   | 50    | 85    |
|                  | their figure     | 5.7    | 4.3  | 3.7  | 4.5   | 10    |
| 10 km, 3 times   | ours             | 0.94   | 0.63 | 0.37 | 0.16  | 0.046 |
|                  | copy of the text | 15     | 3.7  | 5.6  | 5.4   | 0.094 |
|                  | their figure     | 0.57   | 0.67 | 1.2  | 1.0   | 0.13  |
| 100 km, 10 times | ours             | 14     | 17   | 26   | 1.0   | 0.14  |
|                  | copy of the text | 42     | 41   | 52   | 44    | 0.39  |
|                  | their figure     | 16     | 24   | 29   | 11    | 0.26  |
| 100 km, 3 times  | ours             | 0.55   | 0.32 | 0.10 | 0.020 | 0.010 |
|                  | copy of the text | 4.7    | 6.1  | 0.89 | 0.064 | –     |
|                  | their figure     | 3.6    | 1.9  | 0.37 | 0.04  | –     |

- In the copy pieces caught at 0.3 of the rate bring the cores among bodies of 10 km in the richer disk within a factor of 4 of the figure to 13 AU (computed here). The text gives no reason for it.
- **The sizes between.** Ours are whole or pieces, with none of the bodies between that the copy and theirs have. So among bodies of 100 km cores grow too slowly: without air they end at 0.13 to 0.5 of their figure 3, where the copy has 0.6 to 1.5 (computed here).
- Planetesimals do not grow among themselves: only the seeds and cores do ([forming](forming.md)).
