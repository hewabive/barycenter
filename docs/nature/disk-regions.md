# Disks of young regions

How many stars of young regions keep a disk and feed, and how much. When a disk ends is in [disk-end](disk-end.md), its gas in [disk-gas](disk-gas.md).
Code: `packages/nature/src/nebula.ts` (`gasDiskOf`); the counts `packages/nature/yardstick/regions.ts`.
Tests: `packages/nature/test/accretion.test.ts`, `dusty.test.ts`, `dusty-cool.test.ts`, `dusty-young.test.ts`, `regions.test.ts`, `regions-feeds.test.ts`; the [sheet](../generated/regions.md) of `pnpm regions` holds every count beside ours.

## How they are counted

- Each region is held in its own light, the middle one of its stars with disks (Anania and others 2025a, their table 2), but for sigma and lambda Orionis, the brightest, where each star draws its own from the span of that light. Its stars are drawn by the masses of Kroupa with their companions ([companions](companions.md)), whose tides count ([pair-disks](pair-disks.md)).
- A pair counts as one star, as most are not told apart. It keeps warm dust while a disk round either star lasts, or round both for a pair closer than 1 AU. Seen at 24 µm the disk round both counts too where its hole is within 50 AU, as Kraus and others (2012, their section 3) have it, and it feeds both while it lasts.
- Taurus, Lupus, Chamaeleon I and Upper Scorpius have one age each for all that is counted in them, taken within the ranges of two works: the quartiles of the ages of their stars by one set of tracks (Testi and others 2022, their table 1) and those of studies with Gaia (Manara and others 2023, their section 2.5). They share 1 to 1.7, 1.3 to 3, 1.4 to 2 and 5 to 7.6 million years; the last stands at the middle, 6.3.
- The sheet reads the same stars over the ages the work of a count allows its region. For Ribas and others (2015, their table 1) those run from the least they print to twice the greatest, as they say theirs may be too low by a factor of two, but for Upper Scorpius, at their 11 ± 2 million years.
- What Mohanty and others (2005) and Fedele and others (2010) count is read from the younger ages they take, 1.5 million years for Chamaeleon I and 5 for Upper Scorpius, to the same ends; what Kraus and others (2012) and Luhman and others (2008) count, as Ribas and others have Taurus and Chamaeleon I; the clusters of Haisch and others (2001) 1.2 million years either way, the most they give for the error of an age, but the Trapezium by the history of its light ([disk-end](disk-end.md)).
- Close enough is twice or half the count, or its error where that is wider (chosen for play). The tests hold that at the one age. The sheet calls a count out only where ours lie past it by more than twice the errors of both at every age of the work.
- No number of the disks is fit to these counts.

## Stars that feed

- The shares are those Mohanty and others (2005, their section 5.4) give in the first three from the hydrogen line, Sicilia-Aguilar and others (2005, their section 3.4) in Trumpler 37 and Fedele and others (2010, their table 2) in sigma and 25 Orionis; ours are 300 stars each, so a share near a half is known to 0.03. The lighter bin is all of type M5 and later, brown dwarfs with it, and ours starts at 0.08 Suns; a star of ours feeds there over 10^-12 Suns a year, the least their line tells.
- Of the lighter stars their two tests of that line tell apart: by its width 0.32 ± 0.10 feed in Taurus, as many in Chamaeleon I with IC 348 and 0.05 ± 0.05 in Upper Scorpius, by its strength 0.45 ± 0.12, 0.52 ± 0.13 and 0.20 ± 0.10 of the same stars. So those shares are known from 0.22 to 0.65 in the first two, and the sheet holds ours to the nearer; the tests hold the first.
- The heavier stars feed where that line is stronger than flares make it, 10^-3.3 of the light of the star (Mohanty and others 2005, their section 5.1). By the fits of Alcalá and others (2017, their equation 1 and table B.1) that is 2·10^-10 and 2·10^-9 Suns a year round 0.3 and 1.2 Suns at 1.5 million years (derived here).
- The 0.41 of a power of ten those fits scatter by moves ours to 0.79 or 0.84 in Taurus, 0.76 or 0.83 in Chamaeleon I and 0.11 or 0.24 in Upper Scorpius (computed here).
- sigma Orionis was told by the width of the line as well: ours feed there over 10^-11, the least Fedele and others tell.
- One star of 10^5.23 Suns, half of it in the far ultraviolet, lights Trumpler 37 (Okada and others 2012, their section 3.2). Its members, as deep as they are wide, stand in 110 Habing, 48 to 234 for two of three (computed here from 128 of them). 0.56 of ours of 0.4 to 2 Suns feed there at 4 million years, where 0.40 ± 0.05 do.
- Ten disks of Upper Scorpius stand in 2.5 to 12 Habing (Anania and others 2025b, their table 2), under the 20 all are held in.
- What they feed in Chamaeleon I is what the two fits of Manara and others (2017) give for that region from 0.25 to 0.6 and from 0.6 to 2 Suns, within their error of a rate, 0.35 of a power of ten. From 0.08 to 0.15 those that feed take 10^−9.79 Suns a year on the median, where the higher fit and that error allow 10^−9.9, a todo of issue #100 (computed here).

## Stars that keep a disk

- The counts are those of Ribas and others (2015, their table A.1), as are the ages of the regions without one above (their table 1): warm is dust seen under 10 µm, by their word within 1 AU, round stars down to about 0.1 Suns, and at 24 µm down to 0.4. Ours are 300 stars each and gas (computed here). They put the disks round both stars of a pair with those seen at 24 µm alone.
- By mass, in Chamaeleon I, 0.73, 0.83 and 0.83 of ours from 0.1 to 0.3, 0.3 to 1 and 1 to 3 Suns keep a disk, the one round both stars with it (300 stars each, computed here), where Luhman and others (2008, their table 10) count 0.43 ± 0.05, 0.64 ± 0.06 and 0.74 ± 0.10 of the types that stand for those masses.
- In Taurus 0.44 of our pairs of 3 to 40 AU and 1.00 of our lone stars from 0.25 to 2.5 Suns keep one (of 232 and 973 among 1500 stars, computed here), where Kraus and others (2012, their section 4) count 0.37 (+0.09/−0.07) and 0.80 (+0.04/−0.06).

## Dust that is seen

- Measured disks are of two kinds: those with rings, holes or an extent over 40 AU keep their dust for 10 million years, the compact ones lose it (van der Marel and Mulders 2021, their fits to the star's mass in table 2). The first are 9 percent of the disks round stars of 0.1 to 0.5 Suns, 27 to 1 Sun and half or more above (their figure 6).
- Ours stand without planets in the light of the regions measured, 3.5 Habing, and only while their gas lasts. The light of their own grains ([disk-light](disk-light.md)) at 338 GHz is counted as Pascucci and others (2016, their equation 2) count theirs, and those with a ring past 25 AU ([disk-gap](disk-gap.md)) are parted from all others, smooth or with a ring nearer (Earths, middles of 192 disks with a gap and 192 without, by the share, computed here):

| Suns | others at 1, 2, 3 My | compact, 1 to 3 My | ring past 25 AU at 1, 2, 3 My | with structure, all ages |
| ---- | -------------------- | ------------------ | ----------------------------- | ------------------------ |
| 0.2  | 15, 0.66, 0.041      | 0.68               | 8.8, 0.76, 0.031              | 4                        |
| 0.5  | 30, 4.1, 1.2         | 1.9                | 21, 7.3, 3.8                  | 10                       |
| 1    | 21, 6.4, 3.0         | 4.0                | 31, 14, 11                    | 20                       |

- Close enough is the scatter of their fit, 0.55 in the logarithm, 3.5 times. Those with a ring past 25 AU hold to it by our grains at every hour round 0.5 and 1 Suns and at the first round 0.2, where 19 of 192 have one; by carbon from the second round 0.5 and 1 Suns and at that alone round 0.2.
- Which grains disks hold moves their light 2 to 10 times and is not known. So both kinds together, by the share of disks with a gap, are read with our grains and with amorphous carbon ([disk-light](disk-light.md)), and a count is out only when it is out by both. The scatter is that of two in three, in powers of ten; unseen are those under 0.16, 0.8 and 0.8 Earths, three times the error of the images of Chamaeleon I:

| Suns | together at 1, 2, 3 My | scatter          | by carbon at 1, 2, 3 My | scatter by carbon | unseen at 1, 2, 3 My | unseen by carbon at 1, 2, 3 My |
| ---- | ---------------------- | ---------------- | ----------------------- | ----------------- | -------------------- | ------------------------------ |
| 0.2  | 14.8, 0.663, 0.0394    | 0.37, 0.45, 0.74 | 46.6, 2.58, 0.261       | 0.31, 0.34, 0.53  | 0.00, 0.13, 0.62     | 0.00, 0.02, 0.26               |
| 0.5  | 27.2, 4.53, 1.44       | 0.55, 0.55, 0.61 | 76.9, 14.9, 5.06        | 0.53, 0.48, 0.45  | 0.00, 0.15, 0.37     | 0.00, 0.02, 0.08               |
| 1    | 24.4, 7.57, 4.09       | 0.68, 0.66, 0.68 | 68.3, 23.7, 13.5        | 0.59, 0.53, 0.53  | 0.01, 0.09, 0.19     | 0.00, 0.01, 0.02               |

- The [yardstick](../generated/yardstick.md) lays them beside Taurus, Chamaeleon I and Lupus (Pascucci and others 2016, their table 4; Ansdell and others 2016). Their fits take in pairs, whose disks shine less ([pair-disks](pair-disks.md)), where ours are lone.
- Unseen in Chamaeleon I are 5 of 16 disks round stars of 0.14 to 0.25 Suns, none of 13 to 0.7 and 1 of 15 to 1.6, those alone or 2 arcseconds from the next (their tables 1 and 3); with closer pairs and the one disk their list lacks, at most 3 of 20 in the last two. The list is of disks seen in the infrared, where ours, dim or not, outshine the star (computed here).

## Known wrong

- By the sheet no count is out at all the ages its work allows. At the one age taken one is, the stars of 0.4 Suns and up seen at 24 µm in Upper Scorpius: 0.56 of ours at 6.3 million years for 0.14 counted, but 0.18 to 0.01 at the 9 to 13 Ribas and others give it. Past their bounds by under twice both errors lie its warm dust, 0.19 for 0.09, its stars of 0.25 to 2 Suns that feed, 0.16 for 0.07, and those of sigma Orionis, 0.66 for 0.30.
- **Too bright young.** Disks with no ring past 25 AU shine 23, 16 and 5 times as bright as the compact ones at a million years round 0.2, 0.5 and 1 Suns, by carbon 70, 44 and 15. At two they hold to them by our grains, by carbon they are 4 to 7 times too bright, and at three those round 0.2 are 17 times too dim, by carbon 3.
- **Rings past 25 AU round 0.2 Suns fade too soon**: 5 times too dim at two million years and 130 at three, by carbon 18 at three alone. Making no [planetesimals](ring-planetesimals.md) those round 0.2, 0.5 and 1 Suns would show 4, 14 and 21 Earths at two (45 disks, computed here).
- All disks together hold 1.1, 1.3 and 0.6 of the 0.6, 3.4 and 13 Earths of Chamaeleon I round 0.2, 0.5 and 1 Suns, at 2 to 3 million years, when they are two, by carbon 4.3, 4.4 and 1.8; at three 0.07, 0.4 and 0.3, by carbon 0.4, 1.5 and 1.0.
- Ours of one star scatter by 0.4 to 0.7 of a power of ten at a million years, theirs by 0.7 to 0.8.
- Disks with a gap are small: at a million years 68 percent of the light lies within 26, 35 and 31 AU round 0.2, 0.5 and 1 Suns, where large ones begin at 40 AU.
- **Our disks live too long or end too alike**, by the age of Upper Scorpius. In its light half of our lone stars lose theirs by 5.7 million years, 0.12 of a power of ten wide. By Kraus and others (2012, their table 3), freed of close pairs, half do by 3.2 if it is 5 million years old: ours 1.8 times too late. If it is 10, by 4.6, 0.36 wide: too alike (0.25 to 2.5 Suns, computed here).
- Stars of 0.25 to 2 Suns feed too often in Taurus and Chamaeleon I, within twice the count.
- Our lightest stars end their disks too suddenly: of those of 0.08 to 0.15 Suns 0.80 feed in Taurus and 0.36 in Chamaeleon I, half a million years older, for 0.32 in both by the width of the line and 0.45 and 0.52 by its strength.
- In strong light too few last in the Trapezium ([disk-end](disk-end.md)) and 0.16 for 0.23 in lambda Orionis.
