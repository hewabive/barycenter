# Dust and planetesimals

How the dust of a disk lands with its gas, grows into pebbles, drifts, and becomes planetesimals where pebbles are held up. What cores take of both is in [cores](cores.md), the gas in [disk-birth](disk-birth.md) and [disk-1d](disk-1d.md), how rock comes near the star in [dry-rock](dry-rock.md).
Code: `packages/nature/src/dust.ts` (`dustOf`, `sharesOf`, `gapOf`, `TRAPS`, `GRAINS`, `GAPS`), `swarm.ts` (`swarmOf`, `beltsOf`).
Tests: `packages/nature/test/dust.test.ts`, `forming.test.ts`.

## The dust

- It lands with the gas, in the cloud's shares ([birth-cloud](birth-cloud.md)), and is moved by it on the same cells. One story runs from the first moment to the last gas: what lands is what lies in the disk, went into the star, left outward or in the wind of the cluster's light, fed cores or became planetesimals, to 10^-12 of it (`dust.test.ts`).
- What drifts and what is mixed over the wall between two cells are one flow, the steady one between their middles (derived here). So a bump of the pressure gathers a ring as narrow as Morbidelli (2020, equation 5) tells, within 2 percent down to half a cell (tested).
- It is of four kinds (`KINDS`). Two of rock turn to vapour at 1400 and 1000 K, as in Morbidelli and others (2022). Water freezes by its vapour pressure (unchecked), and the colder ices at 47 K, the middle of what Öberg and others (2011) give for carbon dioxide.
- Grains grow by e in the turns it takes the dust to meet its own share of the gas (Appelgren and others 2023, their equation 11), up to the size at which they break or drift away faster than they grow. Of those sizes 0.37 and 0.55 are taken (their equations 12 and 13), and 0.75 or 0.97 of the dust is in the large grains (Emsenhuber and others 2023, their equation 3). Both follow Birnstiel and others (2012).
- They break at 2 m/s, ice and rock alike (Lenz and others 2020). That is above the 1 m/s at which dry grains of rock stop sticking in the laboratory (Steinpilz and others 2019), and ice sticks no better in newer experiments (Emsenhuber and others 2023).
- Two speeds break them, and the slower grains of the two are taken: that of the stirring, and that at which grains of unlike size drift past one another (Pinilla and others 2021, their equation A.10, with 0.3 as the size of the smaller to the larger; `GRAINS.unlike`). Lenz and others (2020, their section 4.4) name both. Without the second, dust at the rim grows too large and is lost.
- Minerals stick better only over some 1000 K (Pillich and others 2021), and nobody has broken them so hot, so hot rock breaks at the same speed.
- On the disk of Pinilla and others, whose grains break at 1 m/s, the largest after a million years, theirs read by eye from their figure 2 (held within a fifth):

| stirring | 1 AU, cm: ours, theirs | 10 AU        | 100 AU         |
| -------- | ---------------------- | ------------ | -------------- |
| 10^-3    | 0.22, 0.22             | 0.064, 0.064 | 0.0075, 0.0076 |
| 10^-4    | 2.7, 2.7               | 0.76, 0.76   | 0.025, 0.026   |
| 10^-5    | 13, 12                 | 1.1, 1.0     | 0.025, 0.023   |

- Dust is stirred by 3·10^-4 ([cores](cores.md); Lenz and others 2020). Where the infall, the disk's own weight or its heat stirs the gas more than its drive does, it is stirred by a tenth of that (`MIXED`; chosen for play).
- The wind that the cluster's light drives off the rim takes the small grains along, up to the size its gas can lift (Facchini and others 2016, as Sellek and others 2020 write it in their equations 11 to 13). Of all the dust of their disk this share leaves in the wind (held within 0.05, the second not met):

| light, Habing | star, Suns | size, AU | stirring | ours | theirs |
| ------------- | ---------- | -------- | -------- | ---- | ------ |
| 100           | 1          | 100      | 10^-3    | 0.21 | 0.21   |
| 1000          | 1          | 100      | 10^-3    | 0.38 | 0.43   |
| 1000          | 0.5        | 100      | 10^-3    | 0.52 | 0.56   |
| 1000          | 1          | 30       | 10^-3    | 0.08 | 0.10   |
| 1000          | 1          | 100      | 10^-2    | 0.57 | 0.60   |

- At 10 and 10 000 Habing ours are 0.03 for 0.10 and 0.50 for 0.38. The grids of rates differ there: theirs has a floor of 10^-10 Suns a year, and they lay their own drop at strong light to it. Our dust is down to a hundredth in one to two times their time.

## The planetesimals

- Pebbles that drift are held up by traps anywhere in the disk, and a share of them becomes planetesimals over five heights of the gas (Lenz and others 2019). A trap lasts 100 turns, and makes some only where it gathers a body 100 km across in that time (`TRAPS`; theirs).
- The numbers are one whole set, that of the disk Lenz and others (2020) find most fit for the Solar System: a share of 0.05, broken at 2 m/s, stirred by 3·10^-4, traps from 1600 turns on, half the grains of a Stokes number of 0.005 held and 0.97 of those of 0.01 (their equation 31).
- Their disk is laid whole, ours falls in. So the 1600 turns are those the gas of a place has made on the mean: one more with each turn, and gas new from the cloud has made none (derived here).
- On that disk, the planetesimals after a million years beside their figure B.2, by eye, with the heat read back from their figure B.3 (held within a third from 2 AU out, within three times inside):

| AU          | 0.45 | 1   | 2   | 3   | 10  | 20   |
| ----------- | ---- | --- | --- | --- | --- | ---- |
| ours, g/cm² | 2.0  | 13  | 40  | 26  | 1.6 | 0.11 |
| theirs      | 1    | 9   | 38  | 28  | 1.9 | 0.15 |

- With the numbers of Lenz and others (2019) in place of these, their own disk makes 121 and 158 Earths past its line of ice for shares of 0.1 and 0.8, where they show 120 and 150 (figures 4 and 9, by eye; held within a fifth). Cells four times narrower and steps three times shorter move the whole by under 2 percent (tested).
- A made disk of a Sun makes 78 Earths on the middle, 35 to 130 in two of three, of 2.0 percent of its dust, one of 0.2 Suns 11. Round a Sun half of them are made by 0.50 million years and nine tenths by 0.72 (32 disks each, computed here). At steps a fifth as long disks of 0.2 Suns make 9 percent more on the middle, those of 0.5 to 2 up to 1 (24 disks each, computed here).
- Of these 0.08 Earths lie inside 0.3 AU and 4.4 from there to 1 AU, where NGPPS lays 1.7 and 5.3 (Emsenhuber and others 2021a; computed here). Most hold ice ([dry-rock](dry-rock.md)).
- Planetesimals stay where they are made. They keep the make and the heat of the dust they came from, on 512 cells even in the logarithm (`swarmOf`; chosen for play).
- They are followed as bodies of 300 m, as in NGPPS (Emsenhuber and others 2021a, their Table 1), and do not grind one another down. They weigh 3.2 g/cm³ where dry and 1 where icy, and between by their ice.

## The clock

- Time begins as the cloud begins to fall. At 1 AU a Sun's disk is hottest at 0.2 million years, some 1060 K (computed here), so its first solids are of that age. All later ages of meteorites are counted from there.
- Half the planetesimals round a Sun are made within 0.31 million years of that hour, and nine tenths within 0.53 million (32 disks, computed here). The parents of iron meteorites formed within a million (Morbidelli and others 2022).

## How strongly the dust is stirred

- It is measured only far from the star, and mostly as a limit; nobody has measured it inside 1 AU. HL Tau has 3·10^-4 (Pinte and others 2016), Oph 163131 no more than 10^-5 at 100 AU (Villenave and others 2022). Of seven disks whose grains would break at 1 m/s five stand near 10^-4, IM Lup near 10^-3, and in HL Tau it rises outward (Jiang and others 2024).
- Of 33 disks most give upper limits, 1.1·10^-3 on the middle (Villenave and others 2025). In three of the five with values at two places the dust stands thicker inside than outside, so a weaker stirring toward the star is not supported.
- Limits are no spread, so one value stands for all disks (Rosotti 2023 has no more).

## A gap in every disk

- The dust of a disk may be given one gap, which it alone sees (`gapOf`). The bump that holds its ring is given, not reckoned: nobody has settled what makes the gaps that are seen, and no body stands in ours.
- It is dug at 0.1 to 0.4 million years, at 0.05 to 0.75 of the radius that holds 1 − 1/e of the gas then, as a body of 150 to 1050 Earths would dig it, each drawn evenly (`GAPS`). With one such gap in every disk Delussu and others (2024, their table 2 and section 3.1) meet the spectral slopes and the sizes of measured disks.
- That hour stands, as rings are seen so young: HL Tau and Oph IRS 63 have them at a few 10^5 years (Drążkowska and others 2023, their section 2.2.1). Of 19 young disks few show any, or thick dust hides them (Ohashi and others 2023).
- It leaves 1/(1 + 0.04 K) of the gas at its floor, and 4x/K′^¼ − 0.32 on its walls, x being the distance over its orbit (Kanagawa and others 2018, their equations 10 and 33, the second solved for the gas; tested). Both K take the stirring of the dust and the heat of the hour. It stands whole at once and stays.
- Delussu and others ask for grains that break at 5 m/s or more. Ours hold at 2, as a ring holds by the square of that speed over the stirring (derived here), and ours are stirred by about the least they allow. The ring stands at 20 AU on the middle, 7 to 25 in two of three (0.2 and 1 Suns, computed here).
- What it keeps beside measured disks is in [disk-regions](disk-regions.md).

## Known wrong

- The growth of cores does not see the gap yet.
- What the gap keeps hangs on its hour. Dug later by the whole of the infall, as the disks of Delussu and others begin whole, it leaves 0.16, 1.1 and 5 Earths to be seen at 2 million years round 0.2, 0.5 and 1 Suns, for 3, 8 and 14 (32 disks each, computed here).
- The traps of Lenz and others go by how fast pebbles drift and not by what mixing carries back, so they eat at the standing ring: round a Sun it holds 160 Earths at a million years and 130 at three (32 disks, computed here). By their word they leave out the dust that traps hold (2020, their section 4.3).
- The ring is narrower than a cell. Cells four times narrower hold as much dust within an eighth, but heaped up to twice as high over the gas (32 and 24 disks, computed here).
- The heat of a disk does not follow the dust that is left in it. As its friction is freed high up ([disk-heat](disk-heat.md)), the depth of that dust hardly heats its middle. Why the light it takes does not follow its small dust stands in [disk-light](disk-light.md).
- Grains do not bounce. The speeds measured for it run from 0.04 to 1 m/s (Jiang and others 2024). At the first a disk of a Sun would make an eightieth of its planetesimals, at the second two fifths (24 disks, computed here).
- Three smaller things are left out: grains that settle or circle at unlike speeds, which break none that the two here do not; the push of dust on the gas, which moves the dust held by about a tenth (computed here), as Toci and others (2021) find it not significant where dust drifts fast.
- Planetesimals are made 100 km across and eaten as bodies of 300 m. What would grind the one to the other is not made.
- Hardly any planetesimals are made late. The parents of chondrites formed 2 million years after the first solids or later (Morbidelli and others 2022, their section S5), and small bodies of the Kuiper belt too, as they never parted inside. A body of 10 km and half ice made when half of ours are would warm to 360 to 450 K by aluminium 26 (computed here), far past what the ices of comets bear. Of a disk of a Sun 0.07 percent on the mean is made so late (32 disks, computed here), as its pebbles are gone by then.
- In the hot gas near the star ([disk-drive](disk-drive.md)) dust is stirred by a tenth of what stirs the gas, as in a heavy disk (`MIXED`); no work held here tells the share for gas its own field stirs.
