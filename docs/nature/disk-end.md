# The end of a disk

When the winds of [disk-winds](disk-winds.md) end the gas of a disk in the closed form of [disk-gas](disk-gas.md), beside the detailed level of [disk-1d](disk-1d.md) and the lives of measured disks.
Code: `packages/nature/src/nebula.ts` (`edgedOf`, `innerWindAt`, `shedEndOf`, `SELF_LIFE`).
Tests: `packages/nature/test/nebula.test.ts`, `viscous.test.ts`.

## In closed form

- For a viscosity growing as the distance, the similarity solution flows outward past half its spread radius, most at three halves of it, 2e^-1.5 of what it passes on (Clarke 2007, her equation 2). While that outflow beats the wind of the cluster there, the edge stalls where they meet (her section 3), until the spread grows by (4/3)e^-1.5 of what it passed on at birth over the wind at its radius at birth, to the 0.4 (derived here); then it moves in at its radius at birth per viscous time (her section 3).
- A disk the wind outweighs at its radius loses its outside first, the gas outside its edge falling as the wind takes it (her equation 7), until the wind at its edge falls to what it passes on: an exponential integral over the similarity solution (derived here).
- After the stall what it passes on falls with its edge, as accretion and wind drain it in nearly equal measure (her section 3). At 0.14 of the radius of 1000 K the edge stops and the disk drains on its viscous time there (derived here).
- It ends at the first age at which what it passes on falls to what the light of its stars takes inside its cut-off radius (`shedEndOf`; chosen for play); one they outweigh from birth ends when they and what it passed on at birth would together have taken its gas (chosen for play); and none lasts past ten million years (`SELF_LIFE`; [disk-gas](disk-gas.md)).
- That age is sought in 80 steps, each 1.12 times the last: a wind that wins for less than a step is passed over. At 2 Suns, where the X-rays fade before the far ultraviolet rises, 3 disks in a hundred end up to 1.18 times late, at half a Sun one, and from 2.5 Suns none (computed here against steps 32 times finer).
- Over 1000 disks drawn as the model draws them, its lives lie within 1.58 times those of one dimension on the root mean square of the logarithm (`viscous.test.ts`), where close enough is 1.64 times (chosen for play). Its lives run 0.09 of a power of ten short in the dimmest third of clouds and 0.13 long in the brightest (computed here).
- A disk cut by a companion is read as it spreads past the cut, as its closed form spreads ([pair-disks](pair-disks.md), issue #255).

## Checks

- Single disks as Picogna and Ercolano (2026, their figure 4) run them, 0.01 Suns round a Sun with a viscosity of 10^-3 and 2.29·10^30 erg/s of X-rays from 5, 20 and 80 AU, live 3.5, 4.3 and 5.8 million years in one dimension, where theirs live 2.65, 4.11 and 4.22; close enough is half again.
- Drawn as [disk-gas](disk-gas.md) draws them, disks live 0.6, 1.6, 2.4 and 2.3 million years on the median round stars of 0.1 to 0.3, 0.3 to 0.6, 0.6 to 1.5 and 1.5 to 3 Suns; 0.53, 0.28 and 0.16 of them keep gas at 1, 2 and 3 million years, where the fall of Mamajek (2009) gives 0.67, 0.45 and 0.30 (computed here), and those Haisch and others count lie within a factor of two (`nebula.test.ts`).
- Round 2, 2.5, 3, 4 and 5 Suns they live 3.3, 2.5, 1.3, 0.8 and 0.8 million years on the median in closed form and 3.6, 2.9, 2.0, 1.3 and 1.2 in one dimension (computed here, 400 and 100 disks each), where Stapper and others (2026, their equation 4) find dust for 4.6, 3.4, 2.6, 1.8 and 1.3 round Herbig stars, with an error of 1.35 times. Close enough is a factor of two, as for the clusters above; the closed form passes it by a little at 3 and 4 Suns, as it ends their disks early (below).
- Of the disks of stars of 2 to 7 Suns 16 percent keep gas at 3 million years and none at 5 (computed here, 1500 disks). Mamajek (2009) finds at most a twentieth from 3 to 15, and by the lives of Stapper and others most of 2 and 2.5 Suns still keep dust at 3: the two disagree, and ours lies between them.
- From 1.5 to 7 Suns they live 2.5 million years on the median and from 0.6 to 1.5 Suns 2.4 (computed here, 1500 disks each), where Kennedy and Kenyon (2009) find them falling as the mass to the −1/2 between the two. Round stars of 7 Suns or more 4 percent or none keep gas at a million years (computed here).

## Known wrong

- The closed form ends a disk at the first age its winds outweigh what it passes on. Round stars from 3 Suns, whose far ultraviolet light grows a hundredfold in 0.4 million years or less, some 0.05 to 0.1 Suns of gas may still lie in it then, and the wind eats them from outside in: the closed form gives 0.67, 0.64 and 0.64 of the life in one dimension at 3, 4 and 5 Suns, 1.57, 1.68 and 1.65 times apart on the root mean square, past the 1.64 above, and 0.45 and 0.28 of it at 10 and 20 (computed here, 400 and 100 disks each). Issue #414.
- At 3 Suns the longer life of one dimension leaves 0.42 ± 0.08 fewer of the 4.8 bodies at 4.5 to 18 AU when the gas ends. After their encounters it gives giants to 2 ± 1.4 more stars in a hundred and 0.08 ± 0.09 more bodies there, no more than the draw of the disks gives (computed here, the same 100 disks).
- Disks of 1 to 3 Suns live 3.7 times those of 0.1 to 0.5 Suns on the median (`nebula.test.ts`, a todo), and fewer disks keep gas than Mamajek counts, 0.16 at 3 million years against 0.30: most of both is the short life of disks of 0.1 to 0.3 Suns, 59 disks in a hundred, of which 7 in a hundred keep gas then (computed here). Issue #100.
- The mass and surface of a disk are read from the similarity solution, which the winds do not thin before its end; only the gas that reaches a core is less by the share they take outside it ([core-gas](core-gas.md)). What it passes on falls with the edge after the stall (Clarke 2007) only in the search for its end, the same on the median round a Sun at two million years (computed here).
- Once a gap opens the wind of a disk with a hole (Picogna and others 2019, their section 3.2) is not taken: one dimension ends a disk when no gas is left, the closed form when the gap opens.
