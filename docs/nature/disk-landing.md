# Where the gas of a cloud lands

How far from its star the gas that falls from a cloud comes to circle it, and what stirs a disk while it is fed. How much falls and when is in [disk-birth](disk-birth.md), what drives the gas after that in [disk-drive](disk-drive.md).
Code: `packages/nature/src/nebula.ts` (`landingOf`, `RISING`), `cloud.ts` (`TURN`), `viscous.ts` (`landedIn`, `heavyStirOf`, `HEAVY`, `blownStirOf`, `blownInOf`, `BLOWN`).
Tests: `packages/nature/test/nebula.test.ts`, `cloud.test.ts`, `viscous.test.ts`.

## The turn of what falls

- Gas lands on the circle its turn holds it on: at the square of its turn, a kilogram, over G times what has fallen before it. A shell of a cloud turns as one body, so of what falls at one hour 1 − √(1 − √(r/R)) lands within r, where R is the circle of the gas from its equator (derived here). The landing radius below is that R.
- The turn of a cloud is that of the envelopes Gaudel and others (2020, their table 4) measure from 50 to 1600 AU of eight protostars of Class 0: 4.7·10^-4 km/s pc on the middle, 0.26 of a power of ten wide (`TURN`; computed here from all eight). So the landing radius of clouds is 0.52 wide.
- That is grade B at best: eight envelopes, one of which, a pair with 16·10^-4, carries near half of the width. Without it the landing is 0.30 wide. They are the eight of twelve whose turn is flat with distance. Of the others one shows none, two rise as the 0.7 and 1.1 power inside 800 AU, and one is seen only past 1500 AU (their table F.1).
- With that turn and their masses gas lands within 10 AU of where they reckon it (`nebula.test.ts`). For seven of the eight the disk seen in dust asks for 0.02 to 0.5 Suns within 100 AU and for no loss of turn on the way (their table 4).
- Whole dense cores are no guide. 23 of them on the middle (Goodman and others 1993, their table 1) would land the last gas near 240 AU round any star (computed here), and there gradients are not of rotation alone (below).
- The first gas turns less. Pineda and others (2019, their equation 1) fit 10^-3.60 km/s pc at 1000 AU, going as the 1.80 power of the distance, to three of the youngest objects of Perseus (`RISING`). Gas takes that turn at the distance it falls from, until it is the turn of its cloud, at 1420 AU for the middle one. Neither work sets the join.
- By that the gas that falls as a star has 0.05 Suns lands within 52 AU (computed here), where they allow a disk of 60 AU by the turn at 1000 AU (their section 4.3), three objects of 20, 12 and 107 AU at most.
- So round half a Sun the landing radius grows to 65 AU, as 0.21 of the gas has fallen, and shrinks to 28 at half and 14 at the end, as the star gains weight and the turn does not. Round 0.2 and 1 Sun it ends at 30 and 8 AU (computed here).

## The gas from beyond 1600 AU

- Of what falls onto 0.2, 0.5, 1 and 2 Suns 0.69, 0.76, 0.80 and 0.83 comes from beyond 1600 AU (computed here, a cloud's mass growing as its radius). **Its turn is taken as flat, not measured.** No work held here gives a reason for it.
- It may turn less, or have no one turn: the gradients there reverse against the inner ones in six of twelve envelopes, lie some 100° off on the mean, and are not due to rotation alone (Gaudel and others 2020, their sections 5.4 and 6).
- It may turn more: by the line of Pineda and others it does, and Gaudel and others (their section 5.3) say that what falls in Class I may bring more turn than the inner envelope has.
- Three readings land the last gas so (AU, computed here):

| star, Suns                                       | 0.2  | 0.5  | 1    | 2    |
| ------------------------------------------------ | ---- | ---- | ---- | ---- |
| flat, as taken                                   | 30   | 14   | 8    | 4    |
| the field sets the edge of the disk              | 27   | 35   | 43   | 52   |
| all of the line of Pineda and others is one turn | 3100 | 3600 | 3900 | 4300 |

- The second is Hennebelle and others (2016, their equation 13): where magnetic braking and the slip of the gas through its field balance, the edge lies at 18 AU at 0.1 Suns and goes as the cube root of the mass of star and disk, whatever turn the cloud has. Their runs keep to it within a factor of 2. It is reckoned and run, not measured, so grade C. Without a field disks would be 5 to 6 times as wide by their words.
- It comes to the same place by itself, within 1.1 of the flat turn at 0.2 Suns and 2.5 at 0.5. At 1 and 2 Suns it lands gas 6 and 12 times as far out: it grows with the star where ours shrinks.
- The third would land half of the gas of half a Sun beyond 590 AU. As a turn it is ruled out by the disks of Class I, 38 percent of which reach past 50 AU in dust (Tobin and others 2020, their section 3.4).

## Beside measured disks

- Tobin and others (2020, their table 9) give the dust of young disks in Orion the radius within which a Gaussian holds 0.86 of its light at 0.87 mm. Ours are read by the radius that holds that share of theirs, 500 stars drawn as stars are, at 0.01 to 0.1, 0.15 to 0.44 and 0.5 to 0.8 million years (AU, median and spread in powers of ten, computed here):

| class | measured | our grains | carbon   |
| ----- | -------- | ---------- | -------- |
| 0     | 62, 0.25 | 45, 0.35   | 64, 0.36 |
| I     | 54, 0.30 | 67, 0.21   | 97, 0.20 |
| flat  | 46, 0.26 | 54, 0.19   | 73, 0.18 |

- Theirs are counted here from the 204 radii of lone stars, as ours are. Their own medians for these are 55, 38 and 38 (their table 10).
- Close enough is a factor of two, that of the turn itself between the envelopes; carbon in Class I stands at 1.8.
- Theirs do not follow the light of the protostar: they go as its 0.01 ± 0.02 power over 326 disks (computed here). Ours of Class I go as the −0.06 power of the mass of the star by our grains, where the field's edge alone would have them go as the 0.33, and would spread them by 0.15 only (computed here).
- The monoxide of older disks is held beside its measured reach in [disk-gas](disk-gas.md). In Lupus it goes as the 0.2 ± 0.2 power of the star (computed here from Sanchis and others 2021, their table 2, 33 disks of 0.1 to 2 Suns), ours of 0.3 to 1 Sun as the 0.59 and by the field's edge as the 0.72 (computed here).

## What stirs a disk while it is fed

- A heavy disk stirs itself by its own weight, as Kratter and others (2008, their equations 15 to 17) fit it to runs of others by its Toomre parameter Q and its share of the mass of star and disk μ (`HEAVY`): 0.14(1.69/Q² − 1)(1 − μ)^1.15 and 1.4·10^-3(2 − Q)/(μ^1.25 √Q), added as squares, each where it is over zero, and no more under Q = 1. μ is taken as 0.01 at least (chosen for play).
- They warn against that fit for disks of very low μ and middling Q (their section 3.2.2). None of ours is there: where Q falls lowest in the first million years it is under 2 in 345 of 384, and the least μ of those is 0.08 (48 disks round each of eight stars, computed here).
- Gas that falls on a disk stirs it by the waves it raises. Halfway out it is 4.5·10^-3 where 10^-7 Suns a year fall on a disk of 0.048 Suns and 199 AU, a tenth as deep as wide; it goes as the 0.4 power of what falls in a turn of its rim over the mass of the disk (`BLOWN`; Lesur and others 2015, their table 1) and as the 1.5 power of the depth (Hennebelle and others 2017, their section 4.2).
- Inward to a fifth of the rim it falls off as the 0.75 power of the distance, as from near 10^-2 to 5·10^-3 over 0.4 of a power of ten in two runs of three dimensions that gas falls on from one side (Hennebelle and others 2017, their section 4.1, runs ASR2h and ASR0.5h). The rim is the radius that holds 0.9 of the gas (chosen for play), read between the cells, or what feeds a star would jump by a tenth (computed here).
- Nearer in it falls off as the 1.4 power (`BLOWN.inner`): from a half to a tenth of the rim the runs in two dimensions fall as the 1.38 and 1.37 where gas comes from one side, and as the 1.6 to 2.2 where it comes from all (Lesur and others 2015, their table 1; computed here). The first is taken, as the 0.75 is of runs fed so; from all sides those in three dimensions drop to their floor as well. Our clouds have no side to tell.
- All these disks are free, and their rim is where the gas that falls meets them and raises the waves. A disk cut by a companion lies outside of that. Ours takes the cut for the rim, as gas from beyond lands there; up to 0.4 million years a turn of it brings 5·10^-3 to 2·10^-4 of the gas a Sun's disk holds beside half a Sun at 20 and 100 AU (middles of 5 clouds, computed here), in runs 6·10^-5 to 4.5·10^-2 (derived here). What the companion's tide stirs there is not known.
- Within a tenth of the rim neither set of runs sees anything, and the 1.4 is carried on. With 2.2 a smooth disk of a Sun would make 1.7 Earths of planetesimals inside 1 AU for 1.0, one of 0.3 Suns 5.1 for 2.6, and with the 0.75 all the way in 0.60 and 1.3 (36 disks each, computed here).
- Their six runs with turning gas come out within a third at that depth and within 2.2 times, too strong, at half of it (`viscous.test.ts`).

## Beside disks that are born small

- Tabone and others (2025, their table 2) meet the falls, reach, gas and shares left of three regions by disks round 0.3 to 0.7 Suns that hold 0.0075 Suns as their cloud ends, nine tenths within 23 AU. In Ophiuchus, their first hour, C17O holds nine tenths of its light within 128 to 292 AU in the eight disks that have a radius (Ruiz-Rodriguez and others 2025, their table 4); two are too dim for a sure flux, and envelopes may add to it. So their birth is not taken.
- Nor is their drive. At our heat it is 1.3·10^-3 and drains the 45 AU that hold most of our gas in 3.3 million years, not the 0.75 they have from 10 AU (derived here). In 3.5 Habing 0.96 of ours round such stars then last 3 million years, by 0.75 from 45 AU 0.12, and by our own drive all (57 disks each, computed here).
- They fit 0.50 there, from sigma Orionis, IC 348 and Trumpler 37 (Fedele and others 2010, their table 2), the first in 233 Habing ([sheet](../generated/regions.md)): no share of weak light is counted at that age. In the light clouds draw 0.47 and 0.63 of ours last so long round 0.3 and 0.6 Suns, by lives 0.21 of a power of ten wide for their 0.3 (60 disks each, computed here).
- Their wind, its arm over 8, takes at most half of what the star does. By it ours bring half a Sun 0.04 to 0.09 Suns after half a million years, by our arm of 3 0.02 to 0.045 (computed here), where the falls measured add up to 0.006 to 0.026 (derived here from Hartmann and others 1998, Manara and others 2017 and Testi and others 2022).

## Known wrong

- The turn does not follow the mass of the star. By Yen and others (2015, their table 8) that of 17 protostars at 1000 AU goes as the 0.61 ± 0.13 power of the mass they reckon, where that mass is seen by the same speeds; the landing radius would go as the 0.23 ± 0.26 power of the star (computed here), where ours goes as the -1.
- Of the five of the eight envelopes that they read too, their turn is about twice that of Gaudel and others in two, near it in two, and under 0.5·10^-4 km/s pc for 2.5·10^-4 in one.
- Gas is taken to fall toward all that has come before it, though the winds have carried part of it off. By the mass of the star alone the last of it would land 2.0, 1.5 and 1.4 times as far out round 0.1, 0.5 and 1 Sun; the disks would then hold up to a quarter more gas at a million years, and stars of a tenth of a Sun end 0.13 lighter (16 clouds each, computed here).
- The light of the star itself blows its disk off while the cloud still falls on it, though an envelope may stop that light and that wind, as it is taken to stop the light of the cluster ([disk-winds](disk-winds.md)). Round a tenth of a Sun it takes 0.41 of the mass of the star so, at least 0.32 of it before 0.44 million years; round a Sun it takes 0.08 in all (12 disks each, computed here).
