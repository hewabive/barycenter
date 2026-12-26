# The gas of a disk

The disk of gas of a young star: what it is made from, its inner edge, and its checks against what measured disks hold, how far they reach and what they pass on to their stars. Its mass and radius at birth are in [disk-birth](disk-birth.md), what drives it in [disk-drive](disk-drive.md), how it is followed along its radius in [disk-1d](disk-1d.md), its winds in [disk-winds](disk-winds.md), its heat in [disk-heat](disk-heat.md), its end in [disk-end](disk-end.md), its cut by a companion in [pair-disks](pair-disks.md).
Code: `packages/nature/src/nebula.ts` (`gasDiskOf`, `corotationOf`).
Tests: `packages/nature/test/nebula.test.ts`.

## One disk for all that reads it

- The gas of a disk is one object made from its star and its cloud (`gasDiskOf`), as the New Generation Planetary Population Synthesis (NGPPS) makes it (Emsenhuber and others 2021, their sections 3.1 to 3.3), and followed along its radius from birth to end. A made system takes from it the life of the gas of each zone, what falls onto its stars, and the gas, heat and flow in which its planets grow ([forming](forming.md)), turn ([migration](migration.md)) and lose their first air ([envelope-loss](envelope-loss.md)). A zone round more stars takes the mass and light of all it circles.
- Its inner edge is the orbit that turns with its star while the star holds its disk. That turn is drawn for each star from a stream of its own, log-normal about 4.7 days, 0.31 of a power of ten wide and none under 0.77 days, from the stars of NGC 2264 with disks (Emsenhuber and others 2021, their section 3.5, after Venuti and others 2017), alike at every mass (Burn and others 2021, their section 2.3.3).
- A made star keeps its first day while its disk lasts, 4.76 days at the middle ([star-braking](star-braking.md)). It is drawn apart from that turn, so the two agree over many stars and differ in one (chosen for play).
- Its surface thins to nought at that edge by one less the 1.22 power of the edge over the distance at birth, as a steady flow under both torques ends at an open edge; without a magnetic wind that power is a half (Emsenhuber and others 2021a, their equation 13). The rest is raised to keep its mass (derived here).
- Inside the orbit where light keeps it over 900 K the gas is stirred more ([disk-drive](disk-drive.md), [disk-heat](disk-heat.md)) and so lies up to 4.5 times thinner. That edge comes in as the star dims. In AU at 0.7, 1, 2 and 3 million years, with the orbit where a body of 3 Earths is held (middles of 24 disks each, computed here):

| Suns | 900 K                                | 3 Earths held              | Inner edge |
| ---- | ------------------------------------ | -------------------------- | ---------- |
| 0.2  | 0.030 and 0.026, in a third of disks | 0.036, 0.033, 0.035, 0.018 | 0.032      |
| 0.5  | 0.060, 0.052, 0.039, 0.034           | 0.066, 0.060, 0.051, 0.055 | 0.044      |
| 1    | 0.114, 0.098, 0.076, 0.065           | 0.138, 0.118, 0.091, 0.091 | 0.055      |
| 2    | 0.193, 0.182, 0.171, 0.193           | 0.216, 0.210, 0.213, 0.313 | 0.069      |

- While its cloud falls in, the gas is over 900 K out to 0.5 to 3 AU by its own weight, and stirred so ([disk-birth](disk-birth.md)).

## What falls onto its star

- The checks here and below are read in 3.5 Habing, the middle light of the stars with disks in Lupus, as they are measured there, in Taurus and in Chamaeleon I, in 2.9 to 4.6 (Anania and others 2025a, their table 2).
- At a million years stars of 0.4 to 0.8 Suns take 7.3·10^-9 Suns a year on the median, 0.64 of a power of ten wide from 16 to 84 percent (computed here). Hartmann and others (1998) measure 10^-8 round stars of 0.27 to 0.87 Suns with a systematic error of up to three times (their section 2.2); close enough is that factor.
- It falls with age as the −1.67 power from half a million to five million years over the disks that feed a star 10^-9.4 Suns a year or more, the least Hartmann and others list (DQ Tauri, their table 1). They find 1.40 ± 0.29 in Taurus and Chamaeleon I (their preferred fit); close enough is their error.
- At two million years, the age of Chamaeleon I ([disk-regions](disk-regions.md)), stars of 0.4 to 0.8, 0.8 to 1.25 and 1.5 to 3 Suns take 10^-8.65, 10^-8.41 and 10^-7.96 Suns a year on the median (computed here), between the single fit of Manara and others (2017, their equation 5) and their broken one (their equation 4) at the middle mass of each bin; close enough is their 0.35 of a power of ten, the error of a rate (their section 3.2).
- Those of 0.1 to 0.2 Suns that still feed then take 10^-9.64 (computed here), where the higher fit and that error allow 10^-9.85.
- Over stars of 0.15 Suns and up it rises then as their mass to the 1.2 (computed here), where Testi and others (2022, their table H.1) fit 1.2 ± 0.4 in Lupus and 1.3 ± 0.4 in Chamaeleon I over such stars, and 1.6 ± 0.3 and 2.3 ± 0.3 over all they have there; close enough is either fit over 0.15 Suns within its error.

## What it holds

- At 1.5 million years, the age of Taurus, the disks that keep gas hold 1.4 percent of their star on the median (computed here), 4.5 times the 0.3 percent Andrews and others (2013) find from the dust times a hundred. Masses from dust at 1.3 mm are lower bounds, as the opacity taken is near the highest it can be (Tychoniec and others 2020). The test holds it under 8 times.
- What they hold over what they pass on is 4.3 million years round stars of 0.4 to 0.8 Suns at 2 million years and 3.0 round those of 0.2 to 0.4, where Manara and others (2016) find 1 to 3 million in Lupus from the dust (computed here).

## How far it reaches

- The radius that holds nine tenths of the gas, and that of carbon monoxide, where the surface falls to what Delussu and others (2026, their equations 13 and 14) give by the mass of the gas and the light of the star, in AU on the median of those that keep it, 100 disks each (computed here):

| Habing, age in million years | Gas: 0.1, 0.3, 0.6, 1, 2 Suns | Carbon monoxide              |
| ---------------------------- | ----------------------------- | ---------------------------- |
| none, 2                      | 339, 248, 223, 151, 114       | 396, 463, 528, 501, 261      |
| 3.5, 2                       | 29, 77, 147, 140, 114         | 44, 129, 268, 386, 261       |
| 20, 3                        | none left, 39, 81, 117, 133   | none left, 73, 144, 254, 268 |
| drawn for clouds, 1          | 12, 24, 49, 62, 77            | 20, 37, 73, 114, 168         |

- Trapman and others (2025) measure that monoxide out to 74.5 AU on the median in Lupus, 1 to 3 million years old, and 109 in Upper Scorpius, 2 to 6, nine tenths of its light, round stars of type M3 to K6, some 0.3 to 1 Sun. Ansdell and others (2018, their table 3) measure 68 to 462 AU for 22 disks in Lupus, by their word mostly the heaviest round the heaviest stars.
- Ours round such stars hold monoxide out to 129 to 386 AU in Lupus and 73 to 254 in Upper Scorpius at 3 million years: 1.7 to 5.2 times as far as measured in Lupus, and 0.7 to 2.3 times in Upper Scorpius.

## Known wrong

- Of the smallest stars only those that take in much still feed at two million years: from 0.1 to 0.2 Suns they take 0.21 of a power of ten more than is allowed (above).
- Every loss to the light and spin of a star is reckoned as the disk is laid, before its planets are. What they take from the gas and the gaps they open do not move when the winds end it: in 8 disks of 10 round a Sun they would by under 5 percent, at most by a third (computed here).
- The edge of the hot gas lets chains through ([chains](chains.md)), where in gas followed in two dimensions a steep edge holds them (Ataiee and Kley 2021, their section 9). N-body works whose chains stop at the inner edge take it sharper still, a tanh 0.05 r_in wide (Izidoro and others 2017, 2021); with the factors of stretch used here chains are pushed through that too (Brasser and others 2018).
