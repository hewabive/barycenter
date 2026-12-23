# The end of a disk

When the winds of [disk-winds](disk-winds.md) end the gas of a disk in the closed form of [disk-gas](disk-gas.md), beside the detailed level of [disk-1d](disk-1d.md) and the lives of measured disks.
Code: `packages/nature/src/nebula.ts` (`edgedOf`, `innerWindAt`, `shedEndOf`, `thinningOf`, `SELF_LIFE`, `GONE_GAS`).
Tests: `packages/nature/test/nebula.test.ts`, `viscous.test.ts`.

## In closed form

- For a viscosity growing as the distance, the similarity solution flows outward past half its spread radius, most at three halves of it, 2e^-1.5 of what it passes on (Clarke 2007, her equation 2). While that outflow beats the wind of the cluster there, the edge stalls where they meet (her section 3), until the spread grows by (4/3)e^-1.5 of what it passed on at birth over the wind at its radius at birth, to the 0.4 (derived here); then it moves in at its radius at birth per viscous time (her section 3).
- A disk the wind outweighs at its radius loses its outside first, the gas outside its edge falling as the wind takes it (her equation 7), until the wind at its edge falls to what it passes on: an exponential integral over the similarity solution (derived here).
- After the stall what it passes on falls with its edge, as accretion and wind drain it in nearly equal measure (her section 3). At 0.14 of the radius of 1000 K the edge stops and the disk drains on its viscous time there (derived here).
- It ends at the first age at which what it would pass on unthinned falls to what the light of its stars takes inside its cut-off radius (`shedEndOf`; chosen for play), or sooner once what it has yet to pass on falls under the 10^-6 Suns (`GONE_GAS`) that end it in one dimension ([disk-1d](disk-1d.md)), or once they have taken all it holds ([disk-gas](disk-gas.md)); one they outweigh from birth ends when they and what it passed on at birth would together have taken its gas (chosen for play); and none lasts past ten million years (`SELF_LIFE`; [disk-gas](disk-gas.md)).
- Its gap opens at the first age its winds starve what it passes on to nought, which may come sooner: it then passes on nothing, and its winds take what it holds until it ends ([disk-gas](disk-gas.md)).
- That age is sought in 80 steps, each 1.12 times the last: a wind that wins for less than a step is passed over. At 2 Suns, where the X-rays fade before the far ultraviolet rises, 3 disks in a hundred end up to 1.18 times late, at half a Sun one, and from 2.5 Suns none (computed here against steps 32 times finer).
- Over 1000 disks drawn as the model draws them, its lives lie within 1.48 times those of one dimension on the root mean square of the logarithm (`viscous.test.ts`), where close enough is 1.64 times (chosen for play). How they run short or long with the light of the cloud is unchecked: no test or script holds that count.
- A disk cut by a companion is read as it spreads past the cut, as its closed form spreads ([pair-disks](pair-disks.md), issue #255).

## Checks

- Single disks as Picogna and Ercolano (2026, their figure 4) run them, 0.01 Suns round a Sun with a viscosity of 10^-3 and 2.29·10^30 erg/s of X-rays from 5, 20 and 80 AU, live 3.5, 4.3 and 5.8 million years in one dimension, where theirs live 2.65, 4.11 and 4.22; close enough is half again.
- Drawn as [disk-gas](disk-gas.md) draws them, disks live 0.6, 1.8, 3.1 and 2.5 million years on the median round stars of 0.1 to 0.3, 0.3 to 0.6, 0.6 to 1.5 and 1.5 to 3 Suns; 0.53, 0.31 and 0.20 of them keep gas at 1, 2 and 3 million years, where the fall of Mamajek (2009) gives 0.67, 0.45 and 0.30 (computed here), and those Haisch and others count lie within a factor of two (`nebula.test.ts`).
- Round 2, 2.5, 3, 4 and 5 Suns they live 4.8, 2.7, 1.8, 1.5 and 1.4 million years on the median in closed form and 5.3, 3.6, 2.7, 2.1 and 2.0 in one dimension (computed here, 400 disks each), where Stapper and others (2026, their equation 4) find dust for 4.6, 3.4, 2.6, 1.8 and 1.3 round Herbig stars, with an error of 1.35 times. Close enough is a factor of two, as for the clusters above.
- Of those round 2, 2.5 and 3 Suns 94, 6 and 1 in a hundred keep gas at 3 million years (computed here, the same disks). Mamajek (2009) finds at most a twentieth of Herbig stars, those over 2 Suns, keeping disks from 3 to 15 million years, and by the lives of Stapper and others most of 2 and 2.5 Suns still keep dust at 3: the two disagree. Ribas and others (2015, their table 3) find 2 (+4/−2) in a hundred of stars of 2 Suns and over keeping inner disks at 3 to 11 million years. Neither bounds the mass from above.
- The test holds Mamajek's twentieth past 5 million years over stars of 2 to 5 Suns drawn by the masses of Kroupa, as the passing stars of [birth-cloud](birth-cloud.md) take them, half of them under 2.8 Suns; it stops at the 5 Suns of the module ([layout](layout.md)), as heavier stars keep their gas less long. Of 400 disks so drawn 3 keep gas past 5 million years in closed form and 35 in one dimension (`nebula.test.ts`, a todo; issue #464), all round stars under 2.5 Suns (computed here).
- At 2 Suns alone that share hangs on when the far ultraviolet of the star rises, near 5 million years on its track: run a tenth slower or faster, 211 or 1 disks of 400 keep gas past 5 million years in closed form, where 66 do as it runs (computed here).
- How long they live from 1.5 to 7 Suns against 0.6 to 1.5, where Kennedy and Kenyon (2009) find them falling as the mass to the −1/2 between the two, is unchecked: no test or script holds the draw of those bins. Round 10 and 20 Suns 2 and 0 disks of 100 keep gas at a million years (computed here).

## Checks by region

The checks above lay every disk in the light drawn for its cloud ([birth-cloud](birth-cloud.md)), 475 Habing at the middle (computed here), and all masses of stars together. The regions where the stars that still feed are counted are dim, so each is held in its own light too, light and heavier stars apart (`nebula.test.ts`).

| Region, age in million years | Light, Habing | 0.25 to 2 Suns: ours, counted | 0.08 to 0.15 Suns: ours, counted |
| ---------------------------- | ------------- | ----------------------------- | -------------------------------- |
| Taurus, 1.5                  | 5             | 0.76, 0.59 ± 0.09             | 0.18, 0.32 ± 0.10                |
| Chamaeleon I, 2              | 5             | 0.74, 0.44 ± 0.08             | 0.13, 0.32 ± 0.10 with IC 348    |
| Upper Scorpius, 5            | 8.4           | 0.48, 0.07 ± 0.02             | 0.03, 0.05 ± 0.05                |

- The shares and the ages are those Mohanty and others (2005, their section 5.4) give from the hydrogen line, ours are computed here. Their lighter bin is all of type M5 and later, brown dwarfs with it, and ours starts at 0.08 Suns. A star of ours feeds over 10^-12 Suns a year in the lighter bin, the least their line tells, and over 10^-11 in the heavier, the least Fedele and others (2010) tell, who find 60, 28, 5 and 2 in a hundred of stars from K0 to M5 feeding at 1.5 to 2, 3 to 4, 5 and 10 million years.
- The light of Upper Scorpius is the middle of the ten disks Anania and others (2025b, their table 2) read it at, 2.5 to 12. That of the other two is a stand-in (chosen for play); from 1 to 12 Habing no share there moves by more than 0.05 (computed here).
- 300 stars are drawn in each bin by the masses of Kroupa with their companions ([companions](companions.md)), whose tides and early ends count ([pair-disks](pair-disks.md)); a pair feeds while either star does.
- Close enough is twice or half the count, or its error where that is wider (chosen for play). Two of the six fall outside and are todos of issue #100: in dim light the disks of the smallest stars end too soon and those of the others last too long.
- What they feed at 2.5 million years in the light of Chamaeleon I lies between the two fits of Manara and others (2017) for that region, within their error of a rate, from 0.08 to 0.15, 0.25 to 0.6 and 0.6 to 2 Suns.

## Known wrong

- At 3 Suns how many bodies at 4.5 to 18 AU the longer life of one dimension takes when the gas ends, and how many giants it adds after their encounters, is unchecked: no test or script holds that run.
- Once a gap opens the wind of a disk with a hole (Picogna and others 2019, their section 3.2) is not taken: one dimension ends a disk when no gas is left, the closed form at the end above, with what gas is left beyond its cavity then.
