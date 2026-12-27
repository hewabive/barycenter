# The planetesimals of a ring

How the ring of a gap turns the pebbles it holds to planetesimals. The gap is in [disk-1d](disk-1d.md), the dust and the planetesimals of the rest of a disk in [dust](dust.md).
Code: `packages/nature/src/dust.ts` (`neededAt`, `CLUMPING`).
Tests: `packages/nature/test/dust.test.ts`.

- The ring of a gap ([disk-1d](disk-1d.md)) holds its pebbles, so its planetesimals come by another law. Where its large grains lie thicker than they need to clump, a tenth of the dust turns to planetesimals in the time they take to settle (`CLUMPING`; Stammler and others 2019, their section 3.4).
- How thick that is beside the gas is what Lim and others (2024, their equation 19) fit to runs in stirred gas: 0.18, 0.11 and 0.08 at Stokes numbers of 0.01, 0.02 and 0.03 where ours is stirred (`neededAt`; tested). They add up the stirring of three ways, 2.6 times that of one, as ours is (their Table 2). Beyond 0.01 to 0.1 their fit is carried on (derived here).
- Their runs count the dust that makes clumps fall together by their own weight, under the gravity of gas whose Toomre number Q is near 32 (their equations 9 and 10); less is needed where Q is lower, by no law they give (their section 4.3.1). A clump falls only if denser than the star's tide allows, 5.6 Q times the gas in the middle (their equation 10).
- The one stirred ring held here holds no gravity, and its grains are of a Stokes number of 0.1, 3 to 4 times ours round 0.2 Suns (computed here). In it some 2 in 100 of the dust stand over 1000 times the gas and none over 2000 (Xu and Bai 2022b, their figure A, by eye), the tide's density at Q of 180 and 350 (derived here).
- Traps catch no more pebbles in a disk with a gap than pass a place on the whole, their drift less what mixing carries back (derived here); Lenz and others (2020, their section 4.3) leave out the dust that traps hold. With no gap they go by the drift alone: the disk of Lenz and others (2019) stirred by 10^-2 makes 34 Earths so and 23 the other way, for their 40 (computed here).
- A ring keeps the dust its gas bears without clumping. Whether a tenth or a hundredth turns in a settling time, the same is left at 2 million years (24 disks, computed here).
- On the disk of Stammler and others, whose grains clump once they weigh as much as the gas in the middle, the ring makes 520 Earths for their 600 (held within a fifth), on cells half as wide as ours.
- No run held here has grains like ours, of Stokes numbers of 0.01 to 0.04, in a ring of stirred gas. Lim and others have no ring. In the calm ring of Onishi and Sekiya (2017) those of 0.01 clump within 100 turns. Such grains make nothing in a bump they only cross (Carrera and Simon 2022). Ours stay: mixing would take 160 to 800 turns to carry them out, and they fall back in 4 to 12 (computed here).
- Its dust does not fall together by its own weight: five in six stay under 0.04 of the density at which the star's tide lets it (Carrera and others 2021, their equation 1; computed here).

## Known wrong

- On the disk of Stammler and others half the planetesimals come by 0.35 million years, where theirs take 0.8 (their figure 4), as dust at 100 to 200 AU grows too fast from its first size. On our own cells they are 402 Earths.
- A ring may need less dust than Lim and others ask without one, as its headwind falls to nothing in the middle. With a tenth of it rings keep a seventh of their dust at a million years and make 1.3 to 1.4 times the planetesimals (24 disks, computed here).
- Rings take what Lim and others need at every Q, though their Q reaches some 200 at 2 million years round 0.2 Suns and 1000 at 3 (32 disks, computed here). Were it to rise as Q past 32, the most it could if the densest clumps grow in step with the dust of their ring (derived here), disks with a gap would make three quarters of the planetesimals by 3 million years round 0.2 Suns, seven eighths round 0.5 Suns and nine tenths round a Sun, and hold 3.6, 1.25 and 1.0 times the dust at 2 million years and 19, 2.5 and 1.45 times at 3 (32 disks each, computed here).
