# Disks of pairs of stars

How long the disks of a pair of stars live, what each star of a pair takes in, and where the tides of a companion cut a disk of gas. The gas itself is in [disk-gas](disk-gas.md).
Code: `packages/nature/src/nebula.ts` (`tidalOf`, `TRUNCATION`, `gasDiskOf`), `disks.ts` (`feedOf`, `inflowOf`, `lighterShare`, `CROSSING_SPLIT`).
Tests: `packages/nature/test/nebula.test.ts`, `disks.sweep.ts`, `field.test.ts`, `disks.test.ts`.

## Life and the gas taken in

- A disk of a pair lives as long as a disk of its radius, which the tides of the other star cut (below), so the lighter star's, cut nearer, ends first. A planet that holds gas then grows within that shorter life and stands upright on its orbit only for that long.
- About two thirds of pairs closer than 40 AU lose their disks within a million years, while single stars and wider pairs keep them for two to three (Kraus and others 2012). Nothing is drawn for it: cut so near, disks drain that soon. At 1.5 million years 0.30 of 395 such pairs keep one (computed here), in Taurus 0.37 (+0.09/−0.07) are counted; close enough is that error, and ours only just holds, at its lower end.
- Monin and others (2007, their section 4.2) find the shorter-lived disk of a pair living about six tenths of the longer on the mean, from how many pairs hold one disk against two, and the heavier star's the longer in 17 pairs of 24 where only one star has a disk; they read it as the lighter star's nearer cut (their section 4.3). Close enough is the ratio of the two lives within half again of theirs, as the model is young. As every disk of a system takes its gas from one draw, the heavier star's outlives the lighter's but where a third star cuts it nearer.
- Kraus and others (2012) find stars with a companion beyond 40 AU keeping their disks as often as single stars; a disk cut by such a companion loses its gas sooner (issue #255).
- A young star takes in gas while its disk reaches it, that is, while the nearest of its disks still has gas, at the rate its disk of gas passes on ([disk-gas](disk-gas.md)), and the core keeps nothing of it. A star inside a disk it shares with a companion is fed from that disk while its nearest part has gas, whether or not the star has a disk of its own, which then passes the gas on: gas crosses the cavity at the rate the shared disk passes on, as the flow across the cavity of GG Tau A is as large as what its stars take in or larger (Phuong and others 2020).
- Of two stars the lighter takes 1/(0.1 + 0.9q) times as much as the heavier, q being the ratio of their masses, the fit of Duffell and others (2020) to their simulations of disks around pairs: seven tenths of the gas at a ratio of 0.4, two thirds at 0.5 and half at 1.

## Cut by a companion

- Round a centre with a companion it is cut where the companion's tides end it (`tidalOf`), at the radius Manara and others (2019a, their appendix C) fit to the numerical radii of Artymowicz and Lubow (1994): the Roche lobe of the centre (Eggleton 1983) times 0.88 µ^0.01 less a term that grows with the stretch of the companion, µ the lighter's share of the two masses. For equal stars on a circle it lies at 0.33 of their distance, where orbits last to 0.22 ([companions](companions.md)).
- The terms of that fit hang on the Reynolds number of the gas, one over its stirring times the square of its height (Artymowicz and Lubow 1994). It is read where the cut of a round orbit lies, at the heat its star gives at a million years, between the fits at 10^4, 10^5 and 10^6 by the logarithm, and µ is held within the 0.1 to 0.5 they span (derived here). Round a Sun the gas holds 8.9·10^5 at 1 AU and 2.8·10^5 at 10 (computed here).
- Inside the cut it is fed as a lone disk is ([disk-birth](disk-birth.md)), as Armitage and others (1999, their section 5.3) fill theirs; what would land beyond lands at the cut, its dust with it, as the star has to gather its mass (derived here). No gas passes the cut later, so it drains on the time of its radius there, as Monin and others (2007, their section 4.3) have it after Armitage and others.
- Its dust is drawn to the hold of a companion, not to the cut (issue #255).
- Disks of pairs hold less: in Taurus pairs of 30 to 300 AU shine in the millimetre about 5 times under single stars and those under 30 AU 5 times under those again (Harris and others 2012), as tides take the outer disk by what falls in or what they throw out, and both stars of pairs of 30 to 4200 AU 0.54 of a power of ten under single stars of their mass (Akeson and others 2019, their section 4.4 and figure 7; computed here). A cut disk that kept its whole born mass would show none of it.
- The forming sheets lay only lone disks, so no row of theirs sees a disk cut by a companion; the rows `pairs-…` of `pnpm aim` do, and `forming.test.ts` holds that cut disks keep their solids to 10^-9 and that their bodies settle.

## Known wrong

- The share of close pairs with a disk is met in all and not by distance. At 1.5 million years all of those under 1 AU keep one, round both stars, 0.12 of those at 1 to 5 AU, 0.01 at 5 to 15 and 0.20 at 15 to 40 (87, 109, 106 and 93 pairs, computed here), where Kraus and others (2012, their section 5) find one share at all distances.
- A star with a companion within 30 AU makes no planets. Its disk is cut at 8 AU or nearer, and its dust is gone within a quarter of a million years of the last infall, before any body holds a hundredth of an Earth.
- So planets thin out too sharply as a companion nears. Those over an Earth within 300 days, over those of the same stars alone, as the gas ends (48 disks round stars like the Sun, computed here), beside the points of Wang and others that Moe and Kratter (2021, their figure 3) show:

| Companion, AU | Ours        | Counted             | No least Stokes number | And a share of 0.8 |
| ------------- | ----------- | ------------------- | ---------------------- | ------------------ |
| 3.2 to 10     | 0           | 0.14 (0.06 to 0.25) | 0.03                   | 0.91               |
| 10 to 32      | 0           | 0.29 (0.19 to 0.48) | 0.03                   | 1.00               |
| 32 to 100     | 0.13 ± 0.06 | 0.62 (0.39 to 0.85) | 0.48 ± 0.16            | 1.00               |
| 100 to 320    | 0.87 ± 0.21 | 0.87 (0.65 to 1.09) | 1.03 ± 0.27            | 1.00               |

- The cause is the traps, as the last two columns tell (32 disks each): rock near the star is made only where grains reach their least Stokes number, and a trap turns a tenth of it to bodies ([dust](dust.md)). The count lies between the two, and neither number is set by it.
- Slower pebbles, which would keep the dust old disks lack ([dust](dust.md)), do not mend it: broken at 1 m/s in gas stirred by 10^-3 none of the four at 50 AU makes a body (computed here).
