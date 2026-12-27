# Disks of young regions

How many stars of young regions keep a disk and take in gas, and how much, ours beside those counted. When a disk ends is in [disk-end](disk-end.md), its gas in [disk-gas](disk-gas.md), the disks of pairs in [pair-disks](pair-disks.md).
Code: `packages/nature/src/nebula.ts` (`gasDiskOf`); the counting `packages/nature/yardstick/regions.ts` (`standingIn`).
Tests: `packages/nature/test/nebula.test.ts`, `regions.test.ts`; the [sheet](../generated/regions.md) of `pnpm regions` holds every count beside ours.

## How they are counted

- Each region is held in its own light, the middle one of its stars with disks (Anania and others 2025a, their table 2), its stars drawn by the masses of Kroupa with their companions ([companions](companions.md)), whose tides count ([pair-disks](pair-disks.md)).
- A pair counts as one star, as most are not told apart. It keeps warm dust while a disk round either star lasts, or round both for a pair closer than 1 AU. Seen at 24 µm the disk round both counts too where its hole is within 50 AU, as Kraus and others (2012, their section 3) have it, and it feeds both while it lasts ([pair-disks](pair-disks.md)).
- Taurus, Lupus, Chamaeleon I and Upper Scorpius have one age each for all that is counted in them, taken within the ranges of two works: the quartiles of the ages of their stars by one set of tracks (Testi and others 2022, their table 1) and those of studies with Gaia (Manara and others 2023, their section 2.5). They share 1 to 1.7, 1.3 to 3, 1.4 to 2 and 5 to 7.6 million years.
- Upper Scorpius stands at the middle of its span, 6.3.
- The sheet reads the same stars over the ages the work of a count allows its region. For Ribas and others (2015, their table 1) those run from the least they print to twice the greatest, as they say theirs may be too low by a factor of two, but for Upper Scorpius, at their 11 ± 2 million years.
- What Mohanty and others (2005) and Fedele and others (2010) count is read from the younger ages they take, 1.5 million years for Chamaeleon I and 5 for Upper Scorpius, to the same ends; what Kraus and others (2012) and Luhman and others (2008) count, as Ribas and others have Taurus and Chamaeleon I; the clusters of Haisch and others (2001) 1.2 million years either way, the most they give for the error of an age, but the Trapezium by the history of its light ([disk-end](disk-end.md)).
- Close enough is twice or half the count, or its error where that is wider (chosen for play). The tests hold that at the one age. The sheet calls a count out only where ours lie past it by more than twice the errors of both at every age of the work.
- No number of the disks is fit to these counts. The strength of what drives them is taken by its source ([disk-drive](disk-drive.md)).

## Stars that feed

- The shares are those Mohanty and others (2005, their section 5.4) give in the first three from the hydrogen line, and Fedele and others (2010, their table 2) in the last two; ours are 300 stars each, so a share near a half is known to 0.03. The lighter bin is all of type M5 and later, brown dwarfs with it, and ours starts at 0.08 Suns; a star of ours feeds there over 10^-12 Suns a year, the least their line tells.
- Of the lighter stars their two tests of that line tell apart: by its width 0.32 ± 0.10 feed in Taurus, as many in Chamaeleon I with IC 348 and 0.05 ± 0.05 in Upper Scorpius, by its strength 0.45 ± 0.12, 0.52 ± 0.13 and 0.20 ± 0.10 of the same stars. So those shares are known from 0.22 to 0.65 in the first two, and the sheet holds ours to the nearer; the tests hold the first.
- The heavier stars feed where that line is stronger than flares make it, 10^-3.3 of the light of the star (Mohanty and others 2005, their section 5.1). By the fits of Alcalá and others (2017, their equation 1 and table B.1) that is 2·10^-10 and 2·10^-9 Suns a year round 0.3 and 1.2 Suns at 1.5 million years (derived here).
- The 0.41 of a power of ten those fits scatter by moves ours to 0.67 or 0.77 in Taurus, 0.60 or 0.74 in Chamaeleon I and 0.01 or 0.11 in Upper Scorpius (computed here).
- sigma Orionis was told by the width of the line as well: ours feed there over 10^-11, the least Fedele and others tell.
- Ten disks of Upper Scorpius stand in 2.5 to 12 Habing (Anania and others 2025b, their table 2), under the 20 all are held in.
- What they feed in Chamaeleon I lies between the two fits of Manara and others (2017) for that region from 0.25 to 0.6 and from 0.6 to 2 Suns; from 0.08 to 0.15 those that feed take 10^−10.1 Suns a year on the median, over the higher fit but within their error of a rate, 0.35 of a power of ten (computed here).

## Stars that keep a disk

- The counts are those of Ribas and others (2015, their table A.1), as are the ages of the regions without one above (their table 1): warm is dust seen under 10 µm, by their word within 1 AU, round stars down to about 0.1 Suns, and at 24 µm down to 0.4. Ours are 300 stars each and gas (computed here). They put the disks round both stars of a pair with those seen at 24 µm alone.
- By mass, in Chamaeleon I, 0.57, 0.77 and 0.81 of ours from 0.1 to 0.3, 0.3 to 1 and 1 to 3 Suns keep a disk, the one round both stars with it (300 stars each, computed here), where Luhman and others (2008, their table 10) count 0.43 ± 0.05, 0.64 ± 0.06 and 0.74 ± 0.10 of the types that stand for those masses.
- In Taurus 0.35 of our pairs closer than 40 AU and 0.99 of our lone stars from 0.25 to 2.5 Suns keep one (of 369 and 973 among 1500 stars, computed here), where Kraus and others (2012, their section 4) count 0.37 (+0.09/−0.07) and 0.80 (+0.04/−0.06).

## Dust that is seen

- Measured disks are of two kinds: those with rings, holes or an extent over 40 AU keep their dust for 10 million years, the compact ones lose it (van der Marel and Mulders 2021, their fits to the star's mass in table 2). The first are 9 percent of the disks round stars of 0.1 to 0.5 Suns, 27 to 1 Sun and half or more above (their figure 6).
- Ours stand without planets in the light of the regions measured, 3.5 Habing, and only while their gas lasts. The light of their own grains ([disk-light](disk-light.md)) at 338 GHz is counted as Pascucci and others (2016, their equation 2) count theirs, and those with a ring past 25 AU ([disk-1d](disk-1d.md)) are parted from all others, smooth or with a ring nearer (Earths, middles of 96 disks with a gap and 96 without, by the share, computed here):

| Suns | others at 1, 2, 3 My | compact, 1 to 3 My | ring past 25 AU at 1, 2, 3 My | with structure, all ages |
| ---- | -------------------- | ------------------ | ----------------------------- | ------------------------ |
| 0.2  | 0.33, 0.029, 0.003   | 0.68               | 1.3, 0.050, 0.005             | 4                        |
| 0.5  | 1.2, 0.29, 0.086     | 1.9                | 6.7, 3.4, 1.5                 | 10                       |
| 1    | 2.2, 0.63, 0.30      | 4.0                | 14, 9.3, 6.6                  | 20                       |

- Close enough is the scatter of their fit, 0.55 in the logarithm, 3.5 times. Those with a ring past 25 AU hold to it for two million years round half a Sun and three round one; round 0.2 Suns 7 of 96 have one, 3 times too empty at one.
- Which grains disks hold is not known, and it moves their light 2 to 8 times. So both kinds together, by the share of disks with a gap, are read with our grains and with amorphous carbon ([disk-light](disk-light.md)), and a count is out only when it is out by both. The scatter is that of two in three, in powers of ten:

| Suns | together at 1, 2, 3 My | scatter          | by carbon at 1, 2, 3 My | scatter by carbon |
| ---- | ---------------------- | ---------------- | ----------------------- | ----------------- |
| 0.2  | 0.354, 0.0314, 0.00321 | 0.53, 0.70, 0.77 | 1.51, 0.205, 0.0295     | 0.38, 0.61, 0.73  |
| 0.5  | 1.77, 0.374, 0.101     | 0.62, 0.84, 1.09 | 4.41, 1.60, 0.593       | 0.45, 0.60, 0.78  |
| 1    | 5.47, 1.69, 0.842      | 0.59, 0.77, 0.90 | 10.3, 5.48, 3.43        | 0.45, 0.54, 0.66  |

- The [yardstick](../generated/yardstick.md) lays them beside Taurus, Chamaeleon I and Lupus (Pascucci and others 2016, their table 4; Ansdell and others 2016).
- The share and the places of the gaps are given to ours by such counts, which so check neither. Which stars keep a disk is told by its gas, which does not see the gap.

## Known wrong

- By the sheet one count is out at all the ages its work allows, that of Upper Scorpius, put by Ribas and others at 9 million years or more: 0.01 of ours keep warm dust then, where 0.09 are counted. Past their bounds by under twice both errors lie those seen at 24 µm there, 0.29 at 6.3 and 0.03 at 9 for 0.14, the disks of the Trapezium ([disk-end](disk-end.md)) and the warm dust of lambda Orionis.
- Disks with no ring past 25 AU hold to the compact ones for a million years only: round 0.2 Suns they are 23 and 220 times too empty at 2 and 3, round 0.5 and 1 Suns 7 and 6 at 2, 22 and 13 at 3. By carbon those of 0.2 are out by 3.6 and 24 times and those of 0.5 by 3.8 at 3.
- Rings lose their dust to [planetesimals](ring-planetesimals.md): those past 25 AU are 80 and 780 times too empty round 0.2 Suns by 2 and 3 million years, by carbon 7 and 110, and 7 times round 0.5 by 3. Making none they would keep 1.2 Earths round 0.2 Suns at 2 and 3.6 round 0.5 at 3, by carbon 2.7 and 6.2.
- So all disks together hold too little. Of the 0.6, 3.4 and 13 Earths of Chamaeleon I round 0.2, 0.5 and 1 Suns, at 2 to 3 million years, they hold 0.05, 0.11 and 0.13 at two, by carbon 0.35, 0.47 and 0.42, and less at three. Over both makes of grains that is past the errors, by less than twice.
- Ours of one star scatter by 0.5 to 0.6 of a power of ten at a million years, where theirs do by 0.7 to 0.8, as ours do at two.
- Disks with a gap are too small: at a million years 68 percent of their light comes from within 18, 19 and 33 AU on the middle round 0.2, 0.5 and 1 Suns, where disks are counted as large from 40 AU.
- Our disks end too much alike: too many live while they are young and too few grow old. In 25 Orionis 0.02 keep a disk where 0.12 are counted, and 0.01 feed where 0.06 do. In Upper Scorpius 0.29 of the stars of 0.4 Suns and up are seen at 24 µm at 6.3 million years, where 0.14 are counted, past the twice allowed.
- Lone stars keep their disks too often while they are young: 0.99 against 0.80 in Taurus, which they put at 0.80 to 0.85 with the pairs they miss. Those of 0.25 to 2 Suns feed too often there and in Chamaeleon I, each within twice the count and above it, and in sigma Orionis 0.59 do where 0.30 are counted, at the edge of twice.
- Our lightest stars end their disks too much at once: of those of 0.08 to 0.15 Suns 0.58 feed in Taurus and 0.22 in Chamaeleon I, half a million years older, where 0.32 are counted in both, each within the twice and the half allowed.
- In the bright light of lambda Orionis 0.09 keep a disk where 0.23 are counted, under the half allowed.
- So in weak light too many are left young and in strong light too few last. Most systems are born in strong light: the middle of the clouds is 520 Habing, and two in three lie from 48 to 7600 ([birth-cloud](birth-cloud.md)). Of stars of 0.08 to 0.25 Suns 0.22 keep warm dust at 1.5 million years in it and 0.02 at 3, where 0.63 and 0.23 do in the light of Taurus (100 each, computed here).
- That middle is taken over the stars born now within 1 to 2 kpc of the Sun (Winter and others 2020), while ours are compared with planets of old stars of the field. In what light those were born is not asked.
- A disk meets the light of its cluster at 0.44 million years, about as long as the gas of a cluster hides one ([disk-end](disk-end.md)). In 3.5 Habing throughout, stars of 0.2 Suns make 1.4 times the planets over a tenth of an Earth within 129 days and 1.2 times their mass, those of 0.5 Suns 1.1 times both (48 disks each, computed here).
