# Disks of young regions

How many stars of young regions keep a disk and take in gas, and how much, ours beside those counted. When a disk ends is in [disk-end](disk-end.md), its gas in [disk-gas](disk-gas.md), the disks of pairs in [pair-disks](pair-disks.md).
Code: `packages/nature/src/nebula.ts` (`gasDiskOf`).
Tests: `packages/nature/test/nebula.test.ts`.

## How they are counted

- Each region is held in its own light, the middle one of its stars with disks (Anania and others 2025a, their table 2), its stars drawn by the masses of Kroupa with their companions ([companions](companions.md)), whose tides count ([pair-disks](pair-disks.md)).
- A pair counts as one star, as most are not told apart. It keeps warm dust while a disk round either star lasts, or round both for a pair closer than 1 AU. Seen at 24 µm the disk round both counts too where its hole is within 50 AU, as Kraus and others (2012, their section 3) have it, and it feeds both while it lasts ([pair-disks](pair-disks.md)).
- Taurus, Lupus, Chamaeleon I and Upper Scorpius have one age each for all that is counted in them, taken within the ranges of two works: the quartiles of the ages of their stars by one set of tracks (Testi and others 2022, their table 1) and those of studies with Gaia (Manara and others 2023, their section 2.5). They share 1 to 1.7, 1.3 to 3, 1.4 to 2 and 5 to 7.6 million years.
- For Upper Scorpius the two share 5 to 7.6 million years, and it stands at the middle, 6.3.
- Close enough is twice or half the count, or its error where that is wider (chosen for play).
- No number of the disks is fit to these counts. The strength of what drives them is taken by its source ([disk-drive](disk-drive.md)).

## Stars that feed

| Region, age in million years | Light, Habing | 0.25 to 2 Suns: ours, counted    | 0.08 to 0.15 Suns: ours, counted |
| ---------------------------- | ------------- | -------------------------------- | -------------------------------- |
| Taurus, 1.5                  | 2.9           | 0.78 (0.71 to 0.81), 0.59 ± 0.09 | 0.64, 0.32 ± 0.10                |
| Chamaeleon I, 2              | 4.6           | 0.74 (0.62 to 0.78), 0.44 ± 0.08 | 0.18, 0.32 ± 0.10 with IC 348    |
| Upper Scorpius, 6.3          | 20            | 0.05 (0.01 to 0.08), 0.07 ± 0.02 | 0.00, 0.05 ± 0.05                |
| sigma Orionis, 2.5           | 233           | 0.65, 0.30 ± 0.17                |                                  |
| 25 Orionis, 8.5              | 18            | 0.01 (0.00 to 0.01), 0.06 ± 0.02 |                                  |

- The shares are those Mohanty and others (2005, their section 5.4) give in the first three from the hydrogen line, and Fedele and others (2010, their table 2) in the last two; ours are 300 stars each (computed here), so a share near a half is known to 0.03. The lighter bin is all of type M5 and later, brown dwarfs with it, and ours starts at 0.08 Suns; a star of ours feeds there over 10^-12 Suns a year, the least their line tells.
- The heavier stars feed where that line is stronger than flares make it, 10^-3.3 of the light of the star (Mohanty and others 2005, their section 5.1). By the fits of Alcalá and others (2017, their equation 1 and table B.1) that is 2·10^-10 and 2·10^-9 Suns a year round 0.3 and 1.2 Suns at 1.5 million years (derived here). The brackets carry the 0.41 of a power of ten those fits scatter by. sigma Orionis was told by the width of the line as well: ours feed there over 10^-11, the least Fedele and others tell.
- Ten disks of Upper Scorpius stand in 2.5 to 12 Habing (Anania and others 2025b, their table 2), under the 20 all are held in.
- What they feed in Chamaeleon I lies between the two fits of Manara and others (2017) for that region from 0.25 to 0.6 and from 0.6 to 2 Suns; from 0.08 to 0.15 those that feed take 10^−10.1 Suns a year on the median, over the higher fit but within their error of a rate, 0.35 of a power of ten (computed here).

## Stars that keep a disk

Warm dust round stars of 0.1 to 3 Suns, and dust seen at 24 µm round those of 0.4 to 3:

| Region, age in million years | Light, Habing | Warm: ours, counted | At 24 µm: ours, counted |
| ---------------------------- | ------------- | ------------------- | ----------------------- |
| Lupus, 2                     | 3.5           | 0.68, 0.53 ± 0.05   | 0.81, 0.57 ± 0.06       |
| Taurus, 1.5                  | 2.9           | 0.76, 0.61 ± 0.04   | 0.83, 0.76 ± 0.06       |
| Chamaeleon I, 2              | 4.6           | 0.66, 0.51 ± 0.04   | 0.81, 0.71 ± 0.06       |
| Chamaeleon II, 2             | 2.8           | 0.69, 0.75 ± 0.08   | 0.81, 0.82 ± 0.07       |
| Serpens, 2                   | 3.9           | 0.67, 0.57 ± 0.04   | 0.81, 0.57 ± 0.07       |
| Corona Australis, 2          | 9.9           | 0.63, 0.40 ± 0.10   |                         |
| sigma Orionis, 2.5           | 233           | 0.37, 0.34 ± 0.06   |                         |
| lambda Orionis, 4            | 537           | 0.08, 0.23 ± 0.07   |                         |
| 25 Orionis, 8.5              | 18            | 0.02, 0.12 ± 0.07   |                         |
| Upper Scorpius, 6.3          | 20            | 0.08, 0.09 ± 0.02   | 0.25, 0.14 ± 0.03       |

- The counts are those of Ribas and others (2015, their table A.1), as are the ages of the regions without one above (their table 1): warm is dust seen under 10 µm, by their word within 1 AU, round stars down to about 0.1 Suns, and at 24 µm down to 0.4. Ours are 300 stars each and gas (computed here). They put the disks round both stars of a pair with those seen at 24 µm alone.
- They say their ages may be too low by a factor of two; older regions would leave ours fewer.
- By mass, in Chamaeleon I, 0.56, 0.77 and 0.80 of ours from 0.1 to 0.3, 0.3 to 1 and 1 to 3 Suns keep a disk, the one round both stars with it (300 stars each, computed here), where Luhman and others (2008, their table 10) count 0.43 ± 0.05, 0.64 ± 0.06 and 0.74 ± 0.10 of the types that stand for those masses.
- In Taurus 0.31 of our pairs closer than 40 AU and 1.00 of our lone stars from 0.25 to 2.5 Suns keep one (of 395 and 949 among 1500 stars, computed here), where Kraus and others (2012, their section 4) count 0.37 (+0.09/−0.07) and 0.80 (+0.04/−0.06).

## Dust that is seen

- Measured disks are of two kinds: those with rings, holes or an extent over 40 AU keep their dust for 10 million years, the compact ones lose it (van der Marel and Mulders 2021, their fits to the star's mass in table 2). The first are 9 percent of the disks round stars of 0.1 to 0.5 Suns, 27 to 1 Sun and half or more above (their figure 6).
- Ours stand without planets in the light of the regions measured, 3.5 Habing, are counted as Pascucci and others (2016, their equation 2) count theirs, and only while their gas lasts (Earths, middles of 32 disks each, computed here), smooth, with the gap of [disk-1d](disk-1d.md), and both together by the share of disks that have one:

| Suns | smooth at 1, 2, 3 My | compact, 1 to 3 My | with the gap at 1, 2, 3 My | with structure, all ages | together at 1, 2, 3 My |
| ---- | -------------------- | ------------------ | -------------------------- | ------------------------ | ---------------------- |
| 0.2  | 0.30, 0.016, 0.002   | 0.68               | 2.0, 0.27, 0.04            | 4                        | 0.32, 0.02, 0.002      |
| 0.5  | 1.3, 0.18, 0.05      | 1.9                | 8.2, 3.0, 1.5              | 10                       | 1.6, 0.24, 0.06        |
| 1    | 6.5, 0.53, 0.19      | 4.0                | 18, 9.0, 6.2               | 20                       | 9.2, 0.86, 0.33        |

- Close enough is the scatter of their fit, 0.55 in the logarithm, 3.5 times. Disks with the gap hold to those with structure for 1, 2 and 3 million years round 0.2, 0.5 and 1 Suns.
- The share of disks with structure is given to ours, so it is no check of them. The counts of stars that keep a disk are counts of its gas, which does not see the gap, so the share moves none of them.

## Known wrong

- Smooth disks hold to the compact ones for a million years only and are 7 to 380 times too empty by 2 and 3.
- Rings turn their dust to planetesimals ([dust](dust.md)) and so lose it: round 0.2 Suns they are 15 and 100 times too empty by 2 and 3 million years, round 0.5 Suns 7 times by 3. Rings that made none would keep 3.2 and 2.1 Earths and 6.0.
- So all disks together hold too little. At a million years the middle is 0.3, 0.3 and 0.6 of the 1.2, 5 and 16 Earths that Pascucci and others (2016, their table 4) fit to all of Taurus at 0.2, 0.5 and 1 Suns, at two 0.02, 0.05 and 0.05. Two of three of ours lie within 0.55, 0.63 and 0.40 of a power of ten at one, 0.62, 0.66 and 0.79 at two, where theirs scatter by 0.7 to 0.8.
- Disks with a gap are too small: 68 percent of their light comes from within 19 to 23 AU on the middle and within 29 in five of six, where disks are counted as large from 40 AU. The slope of their light over its wavelength is not reckoned.
- Our disks end too much alike: too many live while they are young and too few grow old. In 25 Orionis 0.02 keep a disk where 0.12 are counted, and 0.01 feed where 0.06 do. In Upper Scorpius 0.25 of the stars of 0.4 Suns and up are seen at 24 µm, where 0.14 are counted, within the twice allowed.
- Lone stars keep their disks too often while they are young: 1.00 against 0.80 in Taurus, which they put at 0.80 to 0.85 with the pairs they miss. Those of 0.25 to 2 Suns feed too often there and in Chamaeleon I, each within twice the count and above it, and in sigma Orionis 0.65 do where 0.30 are counted, over twice.
- Our lightest stars end their disks too much at once: of those of 0.08 to 0.15 Suns 0.64 feed in Taurus and 0.18 in Chamaeleon I, half a million years older, where 0.32 are counted in both, each just within the twice and the half allowed.
- In the bright light of lambda Orionis 0.08 keep a disk where 0.23 are counted, under the half allowed.
- So in weak light too many are left young and in strong light too few last. Most systems are born in strong light: the middle of the clouds is 520 Habing, and two in three lie from 48 to 7600 ([birth-cloud](birth-cloud.md)). Of stars of 0.08 to 0.25 Suns 0.22 keep warm dust at 1.5 million years in it and 0.01 at 3, where 0.64 and 0.23 do in the light of Taurus (100 each, computed here).
- That middle is taken over the stars born now within 1 to 2 kpc of the Sun (Winter and others 2020), while the planets ours are compared with go round old stars of the field. In what light those were born is not asked.
- A disk meets the light of its cluster at 0.44 million years, and the gas that may hide a cluster for longer is not reckoned. In 3.5 Habing throughout, stars of 0.2 Suns make 1.4 times the planets over a tenth of an Earth within 129 days and 1.2 times their mass, those of 0.5 Suns 1.1 times both (48 disks each, computed here).
