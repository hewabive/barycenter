# The gas of a disk

The disk of gas of a young star: what it is made from, its inner edge, and its checks against what measured disks hold, how far they reach and what they pass on to their stars. Its mass and radius at birth are in [disk-birth](disk-birth.md), what drives it in [disk-drive](disk-drive.md), how it is followed along its radius in [disk-1d](disk-1d.md), its winds in [disk-winds](disk-winds.md), its heat in [disk-heat](disk-heat.md), its end in [disk-end](disk-end.md), its cut by a companion in [pair-disks](pair-disks.md).
Code: `packages/nature/src/nebula.ts` (`gasDiskOf`, `corotationOf`).
Tests: `packages/nature/test/nebula.test.ts`, `accretion.test.ts`, `field.test.ts`.

## One disk for all that reads it

- The gas of a disk is one object made from its star and its cloud (`gasDiskOf`), as the New Generation Planetary Population Synthesis (NGPPS) makes it (Emsenhuber and others 2021, their sections 3.1 to 3.3), and followed along its radius from birth to end. A made system takes from it the life of the gas of each zone, what falls onto its stars, and the gas, heat and flow in which its planets grow ([forming](forming.md)), turn ([migration](migration.md)) and lose their first air ([envelope-loss](envelope-loss.md)). A zone round more stars takes the mass and light of all it circles.
- Its inner edge is the orbit that turns with its star while the star holds its disk. That turn is the first day of the star, which it keeps as long as its disk lasts ([star-braking](star-braking.md)), or the fastest that holds it together at a million years where that is slower ([star-day](star-day.md)). The edge so lies at 1.5 radii of the star then or farther (derived here). It is alike at every mass, as in Burn and others (2021, their section 2.3.3).
- That day is 4.76 days in the middle, and 0.82 and 13.4 for the 5th and 95th star of a hundred. NGPPS draws it from the stars of NGC 2264 with disks, log-normal about 4.7 days, 0.31 of a power of ten wide and none under 0.77 days (Emsenhuber and others 2021, their section 3.5, after Venuti and others 2017), which makes those two 1.5 and 15 days (computed here). Inside 4 days lie 44 edges of a hundred, and 41 by that fit (computed here).
- Its surface thins to nought at that edge by one less the 1.22 power of the edge over the distance at birth, as a steady flow under both torques ends at an open edge; without a magnetic wind that power is a half (Emsenhuber and others 2021a, their equation 13). The rest is raised to keep its mass (derived here).
- Inside the orbit where light keeps it over 900 K the gas is stirred more ([disk-drive](disk-drive.md), [disk-light](disk-light.md)) and so lies up to 14 times thinner. That edge comes in as the star dims. In AU at 0.7, 1, 2 and 3 million years, with the orbit where a body of 3 Earths is held (middles of 16 disks each, computed here):

| Suns | 900 K                                                       | 3 Earths held              | Inner edge |
| ---- | ----------------------------------------------------------- | -------------------------- | ---------- |
| 0.2  | 0.037, 0.031, 0.023, 0.019, in 0.7, 0.3, 0.3, 0.2 of them   | 0.038, 0.031, 0.023, 0.019 | 0.033      |
| 0.5  | 0.072, 0.061, 0.045, 0.038, the last two in 0.4 and a third | 0.077, 0.063, 0.047, 0.039 | 0.045      |
| 1    | 0.135, 0.115, 0.089, 0.078                                  | 0.156, 0.129, 0.096, 0.083 | 0.056      |
| 2    | 0.211, 0.196, 0.183, 0.202                                  | 0.258, 0.233, 0.216, 0.245 | 0.071      |

- While its cloud falls in, the gas is over 900 K by its own weight, and stirred so: at 0.05 million years out to 0.2, 0.6, 1.3 and 2.5 AU round 0.2, 0.5, 1 and 2 Suns (48 disks each, computed here).

## What falls onto its star

- The checks here and below are read in 3.5 Habing, the middle light of the stars with disks in Lupus, as they are measured there, in Taurus and in Chamaeleon I, in 2.9 to 4.6 (Anania and others 2025a, their table 2).
- A Sun of half a million years takes in 10^-8.21 to 10^-6.67 Suns a year, the least and the most of the five stars of 0.8 to 1.25 Suns whose lines of hydrogen Natta and others (2006, their table C.1) measure in ρ Ophiuchi, every star there read on the track of half a million years; close enough is that span (`field.test.ts`). Two more lie under 10^-8.23 and 10^-8.84 Suns a year, and two are not measured.
- At a million years stars of 0.4 to 0.8 Suns take 2.2·10^-8 Suns a year on the median, 0.47 of a power of ten wide from 16 to 84 percent (209 stars, computed here). Hartmann and others (1998) measure 10^-8 round stars of 0.27 to 0.87 Suns with a systematic error of up to three times (their section 2.2); close enough is that factor.
- It falls with age as the −2.0 power from half a million to five million years over the disks that feed a star 10^-9.4 Suns a year or more, the least Hartmann and others list (DQ Tauri, their table 1). In Taurus and Chamaeleon I they find 1.40 ± 0.29, which they prefer, and 2.68 ± 0.62 when ages and rates are given equal errors (their section 2.2); close enough is the span of both, 1.11 to 3.30.
- It falls faster than the fit they prefer, and as fast from a million years on. So wide a span does not judge the tail of the infall: the envelopes of Classes 0 and I do ([disk-birth](disk-birth.md)).
- At two million years, the age of Chamaeleon I ([disk-regions](disk-regions.md)), stars of 0.4 to 0.8, 0.8 to 1.25 and 1.5 to 3 Suns take 10^-8.20, 10^-8.00 and 10^-7.75 Suns a year on the median (computed here). The single fit of Manara and others (2017, their equation 5) and their broken one (their equation 4) give 10^-8.72 and 10^-8.59, 10^-8.15 and 10^-8.45, and 10^-7.41 and 10^-8.27 there. Close enough is their 0.35 of a power of ten, the error of a rate (their section 3.2), so the first is over, a todo of issue #100.
- Those of 0.1 to 0.2 Suns that still feed then take 10^-9.45 (computed here), where the higher fit and that error allow 10^-9.85, a todo of the same issue.
- Over stars of 0.15 Suns and up it rises then as their mass to the 1.0 (computed here), where Testi and others (2022, their table H.1) fit 1.2 ± 0.4 in Lupus and 1.3 ± 0.4 in Chamaeleon I over such stars, and 1.6 ± 0.3 and 2.3 ± 0.3 over all they have there; close enough is either fit over 0.15 Suns within its error.

## What it holds

- At 1.5 million years, the age of Taurus, the disks that keep gas hold 3.6 percent of their star on the median (computed here), 12 times the 0.3 percent Andrews and others (2013) find from the dust times a hundred. Masses from dust at 1.3 mm are lower bounds, as the opacity taken is near the highest it can be (Tychoniec and others 2020). Close enough is under 8 times, so that they are over is a todo of issue #100.
- What they hold over what they pass on is 4.4 million years round stars of 0.4 to 0.8 Suns at 2 million years and 3.3 round those of 0.2 to 0.4, where Manara and others (2016) find 1 to 3 million in Lupus from the dust (computed here).

## How far it reaches

- The radius that holds nine tenths of the gas, and that of carbon monoxide, where the surface falls to what Delussu and others (2026, their equations 13 and 14) give by the mass of the gas and the light of the star, in AU on the median of those that keep it, 60 disks each (computed here):

| Habing, age in million years | Gas: 0.1, 0.3, 0.6, 1, 2 Suns | Carbon monoxide              |
| ---------------------------- | ----------------------------- | ---------------------------- |
| none, 2                      | 74, 96, 117, 132, 136         | 102, 158, 192, 231, 261      |
| 3.5, 2                       | 25, 76, 117, 132, 136         | 32, 110, 192, 231, 261       |
| 20, 3                        | none left, 43, 90, 132, 160   | none left, 62, 125, 204, 280 |
| drawn for clouds, 1          | 9, 39, 78, 97, 97             | 11, 52, 113, 160, 180        |

- Trapman and others (2025a) measure that monoxide out to 74.5 AU on the median in Lupus, 1 to 3 million years old, and 109 in Upper Scorpius, 2 to 6, nine tenths of its light, round stars of type M3 to K6, some 0.3 to 1 Sun. Theirs were chosen among disks already seen in monoxide, which leans to wide ones by their word, so ours are wider still beside all. Ansdell and others (2018, their table 3) measure 68 to 462 AU for 22 disks in Lupus, by their word mostly the heaviest round the heaviest stars.
- Ours round such stars hold monoxide out to 110 to 231 AU in Lupus and 62 to 204 in Upper Scorpius at 3 million years: 1.5 to 3.1 times as far as measured in Lupus, and 0.6 to 1.9 times in Upper Scorpius.
- Sanchis and others (2021, their table 2; the radius of 68 percent of a Gaussian times 1.42) see it farther, in the disks of Lupus bright enough: to 136, 157, 171 and 260 AU on the middle round 0.2 to 0.4, 0.6, 0.9 and 1.6 Suns, 27 in all. That is 0.8 to 1.2 times as far as ours.

## Known wrong

- The gas shown round a star is that of its disk with nobody in it, while its planets grow in the disk they eat from. That one ends 3.2 percent later to 4.2 sooner, mostly within 0.5 (24 disks each round 0.2 to 2 Suns, computed here), so a planet may be done before the gas it is seen in. Close enough is 5 (`disks.test.ts`; chosen for play).
- Disks of one star are nearly all of one size. Their monoxide scatters by 0.09 of a power of ten about a line in the star's mass in the light of Lupus (120 disks, 1 to 3 million years old), where the measured do by 0.3 to 0.4 (Sanchis and others 2021; Trapman and others 2025a; computed here). The radii clouds land at are drawn 0.52 wide ([disk-landing](disk-landing.md)), but the gas spreads from there while the cloud still falls, and its own radius goes as theirs to the 0.3 as Class I ends and to the 0.1 at 2 million years (48 disks round half a Sun, computed here).
- So a ring drawn far out ([disk-1d](disk-1d.md)) finds little dust. With a tenth of the light at least, 0.04, 0.17, 0.30 and 0.31 of all disks show one past 25 AU at a million years round 0.2, 0.5, 1 and 2 Suns, for 0.09, 0.18, 0.33 and 0.65 that van der Marel and Mulders (2021, their equation 2) count (192 disks each, 96 round two Suns, computed here).
- **Disks hold too much gas.** Round 0.5 Suns in 3.5 Habing it is 0.11 Suns on the middle at half a million years, 0.028 at 2 million, 0.013 at 3 and 0.002 at 5 (48 disks, computed here). At the ages and in the light of Ophiuchus, Lupus and Upper Scorpius it is 10, 29 and 6 times the 7.0·10^-3, 9.4·10^-4 and 6.8·10^-4 of their disks, ten each (Trapman and others 2025b, their section 3; 120 of ours each, computed here). Their monoxide reaches too far with it (above).
- Those masses are fit with the light of the dust at 1.3 mm beside the molecules and a ratio of gas to dust drawn between 10 and 1000 (Trapman and others 2025b, their section 3.4 and table 5). That alone makes the light rise from disk to disk as the gas to the 0.47, 0.29 to 0.64, where the two are free of each other, against the 0.55, 0.45 to 0.65, measured over their 30 disks (computed here, at errors of 0.3 of a power of ten in what the molecules tell). So the excess is read against masses that are not free of the dust's light.
- Of the smallest stars only those that take in much still feed at two million years: from 0.1 to 0.2 Suns they take 0.05 of a power of ten more than is allowed (above).
- The gas shown round a young star ends where the field of the star stops it, and the gas its planets grow in where the gas turns with the star, so the two edges of one disk part: round a Sun they lie at 3.8 and 4.8 days at half a million years, at 2.8 and 4.8 at 2 (9 clouds, computed here).
- Every loss to the light and spin of a star is reckoned as the disk is laid, before its planets are. What they take from the gas and the gaps they open do not move when the winds end it: in 8 disks of 10 round a Sun they would by under 5 percent, at most by a third (computed here).
