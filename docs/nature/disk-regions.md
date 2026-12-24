# Disks of young regions

How many stars of young regions keep a disk and take in gas, and how much, ours beside those counted. When a disk ends is in [disk-end](disk-end.md), its gas in [disk-gas](disk-gas.md), the disks of pairs in [pair-disks](pair-disks.md).
Code: `packages/nature/src/nebula.ts` (`gasDiskOf`, `windowOf`), `system.ts` (`quickEndOf`).
Tests: `packages/nature/test/nebula.test.ts`.

## How they are counted

- Each region is held in its own light, the middle one of its stars with disks (Anania and others 2025a, their table 2), its stars drawn by the masses of Kroupa with their companions ([companions](companions.md)), whose tides and early ends count ([pair-disks](pair-disks.md)).
- A pair counts as one star, as most are not told apart. It keeps warm dust while a disk round either star lasts, or round both for a pair closer than 1 AU. Seen at 24 µm the disk round both counts too where its hole is within 50 AU, as Kraus and others (2012, their section 3) have it, and it feeds both while it lasts ([pair-disks](pair-disks.md)).
- Taurus, Lupus, Chamaeleon I and Upper Scorpius have one age each for all that is counted in them, taken within the ranges of two works: the quartiles of the ages of their stars by one set of tracks (Testi and others 2022, their table 1) and those of studies with Gaia (Manara and others 2023, their section 2.5). They share 1 to 1.7, 1.3 to 3, 1.4 to 2 and 5 to 7.6 million years.
- Upper Scorpius stands at the middle of its range, 6.3; ours would hold its three counts from 5.6 to 6.9 (1200 stars each, computed here).
- Close enough is twice or half the count, or its error where that is wider (chosen for play).

## Stars that feed

| Region, age in million years | Light, Habing | 0.25 to 2 Suns: ours, counted | 0.08 to 0.15 Suns: ours, counted |
| ---------------------------- | ------------- | ----------------------------- | -------------------------------- |
| Taurus, 1.5                  | 2.9           | 0.84, 0.59 ± 0.09             | 0.03, 0.32 ± 0.10                |
| Chamaeleon I, 2              | 4.6           | 0.75, 0.44 ± 0.08             | 0, 0.32 ± 0.10 with IC 348       |
| Upper Scorpius, 6.3          | 20            | 0.11, 0.07 ± 0.02             | 0, 0.05 ± 0.05                   |

- The shares are those Mohanty and others (2005, their section 5.4) give from the hydrogen line, ours are 3000 stars each (computed here). Their lighter bin is all of type M5 and later, brown dwarfs with it, and ours starts at 0.08 Suns. A star of ours feeds over 10^-12 Suns a year in the lighter bin, the least their line tells, and over 10^-11 in the heavier, the least Fedele and others (2010) tell.
- Two of the six fall outside and are todos of issue #100: in the dimmest of these lights most disks of the smallest stars are gone before a million years and a half.
- Ten disks of Upper Scorpius stand in 2.5 to 12 Habing (Anania and others 2025b, their table 2).
- What they feed in Chamaeleon I lies between the two fits of Manara and others (2017) for that region, within their error of a rate, from 0.25 to 0.6 and 0.6 to 2 Suns; from 0.08 to 0.15 two in a thousand feed (a todo of issue #100).

## Stars that keep a disk

Warm dust round stars of 0.1 to 3 Suns, and dust seen at 24 µm round those of 0.4 to 3:

| Region, age in million years | Light, Habing | Warm: ours, counted | At 24 µm: ours, counted |
| ---------------------------- | ------------- | ------------------- | ----------------------- |
| Lupus, 2                     | 3.5           | 0.47, 0.53 ± 0.05   | 0.82, 0.57 ± 0.06       |
| Taurus, 1.5                  | 2.9           | 0.56, 0.61 ± 0.04   | 0.82, 0.76 ± 0.06       |
| Chamaeleon I, 2              | 4.6           | 0.46, 0.51 ± 0.04   | 0.82, 0.71 ± 0.06       |
| Chamaeleon II, 2             | 2.8           | 0.48, 0.75 ± 0.08   | 0.82, 0.82 ± 0.07       |
| Serpens, 2                   | 3.9           | 0.46, 0.57 ± 0.04   | 0.82, 0.57 ± 0.07       |
| Corona Australis, 2          | 9.9           | 0.41, 0.40 ± 0.10   |                         |
| sigma Orionis, 2.5           | 233           | 0.18, 0.34 ± 0.06   |                         |
| lambda Orionis, 4            | 537           | 0.06, 0.23 ± 0.07   |                         |
| 25 Orionis, 8.5              | 18            | 0.03, 0.12 ± 0.07   |                         |
| Upper Scorpius, 6.3          | 20            | 0.07, 0.09 ± 0.02   | 0.22, 0.14 ± 0.03       |

- The counts are those of Ribas and others (2015, their table A.1), as are the ages of the regions without one above (their table 1): warm is dust seen under 10 µm, by their word within 1 AU, round stars down to about 0.1 Suns, and at 24 µm down to 0.4. Ours are 3000 stars each and gas (computed here). They put the disks round both stars of a pair with those seen at 24 µm alone.
- They say their ages may be too low by a factor of two; older regions would leave ours too few in dim light, 0.36 at 3 million years in 3.5 Habing.
- lambda and 25 Orionis fall outside and are todos of issue #100. No disk of ours outlives ten million years ([disk-gas](disk-gas.md)).
- By mass, in Chamaeleon I, 0.23, 0.82 and 0.84 of ours from 0.1 to 0.3, 0.3 to 1 and 1 to 3 Suns keep a disk, the one round both stars with it (3000 stars each, computed here), where Luhman and others (2008, their table 10) count 0.43 ± 0.05, 0.64 ± 0.06 and 0.74 ± 0.10 of the types that stand for those masses. The lightest stand on the bound of 0.215 within 1.4 times the scatter of our stars.
- In Taurus 0.36 of our pairs closer than 40 AU and 0.99 of our lone stars from 0.25 to 2.5 Suns keep one (691 and 1977 of 3000 stars, computed here), where Kraus and others (2012, their section 4) count 0.37 (+0.09/−0.07) and 0.80 (+0.04/−0.06).

## Known wrong

- Stars of 0.25 to 2 Suns feed too often in both young regions: 0.84 against 0.59 ± 0.09 in Taurus and 0.75 against 0.44 ± 0.08 in Chamaeleon I. Each is within twice the count, and both are above it.
- Lone stars keep their disks too often while they are young: 0.99 against 0.80 in Taurus, which they put at 0.80 to 0.85 with the pairs they miss.
