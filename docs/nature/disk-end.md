# The end of a disk

When the winds of [disk-winds](disk-winds.md) end the gas of a disk in the closed form of [disk-gas](disk-gas.md), beside the detailed level of [disk-1d](disk-1d.md) and the lives of measured disks.
Code: `packages/nature/src/edged.ts` (`edgedOf`), `nebula.ts` (`innerWindAt`, `shedEndOf`, `thinningOf`, `windowOf`, `SELF_LIFE`, `GONE_GAS`).
Tests: `packages/nature/test/nebula.test.ts`, `viscous.test.ts`.

## The edge its cluster sets

- For a viscosity growing as the distance, the similarity solution flows outward past half its spread radius (Clarke 2007, her equation 2). The edge stands where that flow meets the wind of the cluster (her section 3), here the greatest rate that wind has anywhere inside the edge, and the gas the solution would hold past it is blown away (derived here).
- Once that wind outweighs the flow at every radius, or the disk would feed its star by the rule below as much as the solution does, the edge moves in (derived here). The gas then lies as the slowest solution of its viscosity that ends at the edge, its surface as sin(π√(r/R_e)) over r to the 3/2, R_e the edge, and as much flows onto the star as through the edge: each π²/8 of what it holds, times R over R_e, in a spreading time, R its radius at birth.
- The edge a disk so held has at each mass is that at which this flow is the greatest rate of the wind over it. It is found for 64 radii from 5 to 2000 AU, where the wind starts no nearer than 0.3 of the edge, and read straight between them in logarithms (chosen for play). Under the mass of the nearest the edge stands and the gas drains by one share a time.
- A disk its cluster's wind outweighs at birth loses its outside first, the gas past each radius at the greatest rate of the wind inside it, as her equation 7 has it (derived here).

## Its end

- It ends at the first age at which what it would pass on unthinned falls to what the light of its stars takes inside its cut-off radius (`shedEndOf`; chosen for play), or sooner once it holds under the 10^-6 Suns (`GONE_GAS`) that end it in one dimension ([disk-1d](disk-1d.md)), or once its winds have taken all it holds ([disk-gas](disk-gas.md)); one they outweigh from birth ends when they and what it passed on at birth would together have taken its gas (chosen for play); and none lasts past ten million years (`SELF_LIFE`; [disk-gas](disk-gas.md)).
- The gas past a hole, as round a pair, ends once its edge is inside the hole (`windowOf`).
- Its gap opens at the first age its winds starve what it passes on to nought, which may come sooner: it then passes on nothing, and its winds take what it holds until it ends ([disk-gas](disk-gas.md)).
- That age is sought in 80 steps, each 1.12 times the last: a wind that wins for less than a step is passed over. Beside steps 32 times finer it falls up to 4 percent sooner and no more than 1 percent later, but for 1 disk of 100 round 0.1 Suns, 6 round 2.5 and 7 round 3, which end up to 1.36 times as late (computed here, 100 disks each round 0.1 to 3 Suns).
- Over 1500 disks drawn as the model draws them, its lives lie within 1.39 times those of one dimension on the root mean square of the logarithm (`viscous.test.ts`), where close enough is 1.64 times (chosen for play).
- In 100, 500 and 3000 Habing its middle life is 0.78 to 0.97 of that of one dimension from 0.1 to 1 Sun and 0.88 to 0.96 at 2, and 0.98 to 1.26 times it at one viscosity in both (computed here, 40 disks each): the colder gas of that level ([disk-1d](disk-1d.md)) hides a gap the other way.
- A disk cut by a companion is read as it spreads past the cut, as its closed form spreads ([pair-disks](pair-disks.md), issue #255).

## Checks

- Laid as Ping and others (2026) lay their disks, their heat, viscosity and births, and no wind of a star, 0.33 and 0.23 of ours round a tenth of a Sun hold a tenth of their gas at 5 and 10 million years, 0.73 and 0.62 round heavier stars and 0.43 and 0.32 of all, where theirs are left in 0.32, 0.21, 0.74, 0.63, 0.42 and 0.31 (their figures 3 and 4, read from the curves; `nebula.test.ts`); close enough is a tenth. They print no shares by light: 1, 10 and 100 Habing are taken as 14, 72 and 14 in a hundred (chosen for play), and other splits move ours by 0.03 at most (computed here).
- Single disks as Picogna and Ercolano (2026, their figure 4) run them, 0.01 Suns round a Sun with a viscosity of 10^-3 and 2.29·10^30 erg/s of X-rays, live in one dimension 3.5 to 4.0, 3.9 to 4.3 and 2.7 to 3.4 million years from 5, 20 and 80 AU in 0 to 100 Habing, where theirs live 2.6 to 2.7, 4.1 to 4.2 and 4.2 to 4.3; close enough is half again. Two of the twelve fall outside, from 5 AU in 1 Habing by a hair and from 80 in 100 (todos of issue #100).
- Drawn as [disk-gas](disk-gas.md) draws them, disks live 0.67, 1.52, 2.55 and 2.76 million years on the median round stars of 0.1 to 0.3, 0.3 to 0.6, 0.6 to 1.5 and 1.5 to 3 Suns; 0.88, 0.49, 0.20 and 0.09 of all keep gas at 0.5, 1, 2 and 3 million years in the light clouds draw, and 0.87, 0.67, 0.42 and 0.26 in the 3.5 Habing of Lupus (computed here).
- Close enough is a factor of two for the clusters of Haisch and others (2001), each in its own light where it is known (`nebula.test.ts`). NGC 2024 at 0.3 million years, while its disks are hidden, and NGC 2264 lie within it: 0.98 of the disks are left in the light of the first, where 0.85 are counted. The Trapezium and IC 348 are todos of issue #100: 0.14 are left in the light of the first at 1.5 million years, where 0.80 are counted.
- Those lights are 126 463 Habing at most in NGC 2024 and 33 714 in the Orion Nebula Cluster (Anania and others 2025a, their table 2); those of IC 348 and NGC 2264 are unknown here, so both are laid in the light clouds draw, 475 Habing at the middle ([birth-cloud](birth-cloud.md); computed here).
- Round 2, 2.5, 3, 4 and 5 Suns they live 4.8, 2.7, 2.0, 1.6 and 1.5 million years on the median in closed form and 5.2, 3.6, 2.7, 2.2 and 2.1 in one dimension (computed here, 400 disks each), where Stapper and others (2026, their equation 4) find dust for 4.6, 3.4, 2.6, 1.8 and 1.3 round Herbig stars, with an error of 1.35 times. Close enough is a factor of two, as for the clusters above.
- Of those round 2, 2.5 and 3 Suns 86, 23 and 1 in a hundred keep gas at 3 million years (computed here, the same disks). Mamajek (2009) finds at most a twentieth of Herbig stars, those over 2 Suns, keeping disks from 3 to 15 million years, and by the lives of Stapper and others most of 2 and 2.5 Suns still keep dust at 3: the two disagree. Ribas and others (2015, their table 3) find 2 (+4/−2) in a hundred of stars of 2 Suns and over keeping inner disks at 3 to 11 million years.
- The test holds Mamajek's twentieth past 5 million years over stars of 2 to 5 Suns drawn by the masses of Kroupa, as the passing stars of [birth-cloud](birth-cloud.md) take them, half of them under 2.8 Suns; it stops at the 5 Suns of the module ([layout](layout.md)), as heavier stars keep their gas less long. Of 400 disks so drawn 1 keeps gas past 5 million years in closed form and 31 in one dimension (`nebula.test.ts`, a todo; issue #464).
- At 2 Suns alone that share hangs on when the far ultraviolet of the star rises, near 5 million years on its track: run a tenth slower or faster, 199 or 0 disks of 400 keep gas past 5 million years in closed form, where 103 do as it runs (computed here).

## Checks by region

Each region is held in its own light, the middle one of its stars with disks (Anania and others 2025a, their table 2), its stars drawn by the masses of Kroupa with their companions ([companions](companions.md)), whose tides and early ends count ([pair-disks](pair-disks.md)); a pair counts while either star does (`nebula.test.ts`). Close enough is twice or half the count, or its error where that is wider (chosen for play). Stars that feed, light and heavier apart:

| Region, age in million years | Light, Habing | 0.25 to 2 Suns: ours, counted | 0.08 to 0.15 Suns: ours, counted |
| ---------------------------- | ------------- | ----------------------------- | -------------------------------- |
| Taurus, 1.5                  | 2.9           | 0.82, 0.59 ± 0.09             | 0, 0.32 ± 0.10                   |
| Chamaeleon I, 2              | 4.6           | 0.69, 0.44 ± 0.08             | 0, 0.32 ± 0.10 with IC 348       |
| Upper Scorpius, 5            | 20            | 0.11, 0.07 ± 0.02             | 0, 0.05 ± 0.05                   |

- The shares and the ages are those Mohanty and others (2005, their section 5.4) give from the hydrogen line, ours are computed here. Their lighter bin is all of type M5 and later, brown dwarfs with it, and ours starts at 0.08 Suns. A star of ours feeds over 10^-12 Suns a year in the lighter bin, the least their line tells, and over 10^-11 in the heavier, the least Fedele and others (2010) tell.
- Ten disks of Upper Scorpius stand in 2.5 to 12 Habing (Anania and others 2025b, their table 2).
- Two of the six fall outside and are todos of issue #100: in the dimmest of these lights all but one disk in 300 of the smallest stars are gone before a million years and a half.
- What they feed at 2.5 million years in the light of Chamaeleon I lies between the two fits of Manara and others (2017) for that region, within their error of a rate, from 0.25 to 0.6 and 0.6 to 2 Suns; from 0.08 to 0.15 none feeds (a todo of issue #100).
- Stars from 1 to 3 Suns keep their gas 4.6 times as long as those from 0.1 to 0.5 on the median, where the counted lives hardly follow the mass (`nebula.test.ts`, a todo of issue #100). No one viscosity for every star mends it: a tenth of ours lets 0.45 and 0.40 of the smallest stars feed in Taurus and Chamaeleon I and 0.80 of the heavier ones in Upper Scorpius (computed here).

Stars that keep a disk, 0.1 to 3 Suns:

| Region, age in million years | Light, Habing | Ours, counted     |
| ---------------------------- | ------------- | ----------------- |
| Lupus, 1.25                  | 3.5           | 0.54, 0.53 ± 0.05 |
| Taurus, 1.5                  | 2.9           | 0.49, 0.61 ± 0.04 |
| Chamaeleon I, 2              | 4.6           | 0.38, 0.51 ± 0.04 |
| Chamaeleon II, 2             | 2.8           | 0.41, 0.75 ± 0.08 |
| Serpens, 2                   | 3.9           | 0.39, 0.57 ± 0.04 |
| Corona Australis, 2          | 9.9           | 0.34, 0.40 ± 0.10 |
| sigma Orionis, 2.5           | 233           | 0.13, 0.34 ± 0.06 |
| lambda Orionis, 4            | 537           | 0.04, 0.23 ± 0.07 |
| 25 Orionis, 8.5              | 18            | 0, 0.12 ± 0.07    |
| Upper Scorpius, 11           | 20            | 0, 0.09 ± 0.02    |

- The counts and ages are those of Ribas and others (2015, their tables 1 and A.1), warm dust round stars down to about 0.1 Suns; ours are 3000 stars each and gas (computed here).
- They say their ages may be too low by a factor of two; older regions would leave ours too few in dim light as well, 0.26 at 3 million years in 3.5 Habing.
- By mass, in Chamaeleon I, 0.10, 0.72 and 0.78 of ours from 0.1 to 0.3, 0.3 to 1 and 1 to 3 Suns keep a disk (computed here), where Luhman and others (2008, their table 10) count 0.43 ± 0.05, 0.64 ± 0.06 and 0.74 ± 0.10 of the types that stand for those masses.
- The last four regions and the lightest bin fall outside and are todos of issue #100. In dim light the heavier stars come out as counted, and the lightest alone lower the sum.

## Known wrong

- In dim light the closed form ends disks early, by the star's own wind (`shedEndOf`). Its middle life round 0.1 to 0.3, 0.3 to 1 and 1 to 3 Suns is 0.69, 0.67 and 0.47 of that of one dimension in 1 Habing and 0.78, 0.74 and 0.63 in 4.6 (computed here, 100 disks each).
- Once a gap opens the wind of a disk with a hole (Picogna and others 2019, their section 3.2) is not taken: one dimension ends a disk when no gas is left, the closed form at the end above, with what gas is left beyond its cavity then.
