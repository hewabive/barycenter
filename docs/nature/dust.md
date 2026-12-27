# Dust and planetesimals

How the dust of a disk lands with its gas, grows into pebbles, drifts, and becomes planetesimals where pebbles are held up. What cores take of both is in [cores](cores.md), the gas in [disk-birth](disk-birth.md) and [disk-1d](disk-1d.md), how rock comes near the star in [dry-rock](dry-rock.md), the planetesimals of the ring of a gap in [ring-planetesimals](ring-planetesimals.md).
Code: `packages/nature/src/dust.ts` (`dustOf`, `sharesOf`, `TRAPS`, `GRAINS`), `swarm.ts` (`swarmOf`, `beltsOf`).
Tests: `packages/nature/test/dust.test.ts`, `forming.test.ts`.

## The dust

- It lands with the gas, in the cloud's shares ([birth-cloud](birth-cloud.md)), and is moved by it on the same cells. One story runs from the first moment to the last gas: what lands is what lies in the disk, went into the star, left outward or in the winds of light, fed cores or became planetesimals, to 10^-12 of it (`dust.test.ts`).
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
- The wind of the light of its own star and the magnetic wind take grains by the same balance (`entrainedOf`), up to the size that gas rising to the base of the wind still holds against its fall to the middle plane (Booth and Clarke 2021, their equation 24, whatever drives the wind; Giacalone and others 2019, their equation 6, for the magnetic one; tested). That base stands 4 heights of the gas up (`WIND_BASE`; theirs), and each face gives half of the loss. What is lifted leaves: the wind of light carries grains some ten times as large (theirs).
- Of the dust there it takes the part that lies in grains up to that size, the root of its ratio to the largest (Hutchison and Clarke 2021, their section 4). For the loss that Sellek and others (2024, their equations 15 and 16) fit to their wind of a Sun, beside their figure 14, read by eye (held within a fifth):

| AU                              | 3.2          | 10           | 32           | 100        |
| ------------------------------- | ------------ | ------------ | ------------ | ---------- |
| largest grain, µm: ours, theirs | 0.031, 0.035 | 0.054, 0.059 | 0.090, 0.090 | 0.37, 0.34 |
| of the dust, %: ours, theirs    | 0.43, 0.46   | 0.78, 0.81   | 1.5, 1.5     | 5.6, 5.6   |

- They put the loss of both faces into this balance of one, and so does the table. Our disks give it the half, so their grains are half as large.
- Smooth disks of 0.2 to 1 Suns so hold 2 to 5 percent less seen dust at 1 to 3 million years on the middle, and those with a gap 0 to 3, than under a wind that leaves every grain (48 disks each, computed here).

## The planetesimals

- Pebbles that drift are held up by traps anywhere in the disk, and a share of them becomes planetesimals over five heights of the gas (Lenz and others 2019). A trap lasts 100 turns, and makes some only where it gathers a body 100 km across in that time (`TRAPS`; theirs). Where they lie thick enough to clump by themselves, they do ([ring-planetesimals](ring-planetesimals.md)).
- The numbers are one whole set, that of the disk Lenz and others (2020) find most fit for the Solar System: a share of 0.05, broken at 2 m/s, stirred by 3·10^-4, traps from 1600 turns on, half the grains of a Stokes number of 0.005 held and 0.97 of those of 0.01 (their equation 31).
- Their disk is laid whole, ours falls in. So the 1600 turns are those the gas of a place has made on the mean: one more with each turn, and gas new from the cloud has made none (derived here).
- On that disk, the planetesimals after a million years beside their figure B.2, by eye, with the heat read back from their figure B.3 (held within a third from 2 AU out, within three times inside):

| AU          | 0.45 | 1   | 2   | 3   | 10  | 20   |
| ----------- | ---- | --- | --- | --- | --- | ---- |
| ours, g/cm² | 1.8  | 13  | 40  | 26  | 1.6 | 0.11 |
| theirs      | 1    | 9   | 38  | 28  | 1.9 | 0.15 |

- With the numbers of Lenz and others (2019) in place of these, their own disk makes 121 and 158 Earths past its line of ice for shares of 0.1 and 0.8, where they show 120 and 150 (figures 4 and 9, by eye; held within a fifth). Cells four times narrower and steps three times shorter move the whole by under 2 percent (tested).
- Stirred by 10^-2 it makes 94 for their 110 at 0.8, and 23 for their 40 at 0.1 (a todo of issue #100). Their traps catch pebbles as fast as they drift, ours no more than pass a place on the whole ([ring-planetesimals](ring-planetesimals.md)); by the drift alone ours would make 34 (computed here).
- A smooth disk of a Sun makes 71 Earths on the middle, 32 to 126 in two of three, of 1.8 percent of its dust, one of 0.2 Suns 10. Round a Sun half of them are made by 0.34 million years and nine tenths by 0.55 (32 disks each, computed here). Steps a fifth as long move the middle of disks of 0.2 to 2 Suns by 1 percent at most (24 disks each, computed here).
- Of these 0.013 Earths lie inside 0.3 AU and 3.3 from there to 1 AU, where NGPPS lays 1.7 and 5.3 (Emsenhuber and others 2021a; computed here). Most hold ice ([dry-rock](dry-rock.md)).
- Planetesimals stay where they are made. They keep the make and the heat of the dust they came from, on 512 cells even in the logarithm (`swarmOf`; chosen for play).
- They are followed as bodies of 300 m, as in NGPPS (Emsenhuber and others 2021a, their Table 1), and do not grind one another down. They weigh 3.2 g/cm³ where dry and 1 where icy, and between by their ice.

## The clock

- Time begins as the cloud begins to fall. At 1 AU a Sun's disk is hottest at 0.2 million years, some 1060 K (computed here), so its first solids are of that age. All later ages of meteorites are counted from there.
- Half the planetesimals round a Sun are made within 0.33 million years of that hour, and nine tenths within 0.54 million (32 disks, computed here). The parents of iron meteorites formed within a million (Morbidelli and others 2022).

## How strongly the dust is stirred

- It is measured only far from the star, and mostly as a limit; nobody has measured it inside 1 AU. HL Tau has 3·10^-4 (Pinte and others 2016), Oph 163131 no more than 10^-5 at 100 AU (Villenave and others 2022). Of seven disks whose grains would break at 1 m/s five stand near 10^-4, IM Lup near 10^-3, and in HL Tau it rises outward (Jiang and others 2024).
- Of 33 disks most give upper limits, 1.1·10^-3 on the middle (Villenave and others 2025). In three of the five with values at two places the dust stands thicker inside than outside, so a weaker stirring toward the star is not supported.
- Limits are no spread, so one value stands for all disks (Rosotti 2023 has no more).

## Known wrong

- Grains do not bounce. The speeds measured for it run from 0.04 to 1 m/s (Jiang and others 2024). At the first a smooth disk of a Sun would make next to no planetesimals, at the second three tenths of its own (24 disks, computed here).
- Three smaller things are left out: grains that settle or circle at unlike speeds, which break none that the two here do not; the push of dust on the gas, which moves the dust held by about a tenth (computed here), as Toci and others (2021) find it not significant where dust drifts fast.
- All that the magnetic wind lifts leaves, where 30 to 40 percent of it would fall back farther out (Giacalone and others 2019, their section 3).
- Where that wind begins is not settled: 2 heights up (Tabone and others 2022, their section 2.1), 4.5 (Rodenkirch and Dullemond 2022, their section 3.5) or 5 and more (Pascucci and others 2023, their section 3.2.2). From 2 it costs disks with a gap 7 to 18 percent of their planetesimals, 3 to 7 from ours or 5 (48 disks each round 0.2 to 1 Suns, computed here).
- Planetesimals are made 100 km across and eaten as bodies of 300 m. What would grind the one to the other is not made.
- Hardly any planetesimals are made late. The parents of chondrites formed 2 million years after the first solids or later (Morbidelli and others 2022, their section S5), and small bodies of the Kuiper belt too, as they never parted inside. A body of 10 km and half ice made when half of ours are would warm to 360 to 450 K by aluminium 26 (computed here), far past what the ices of comets bear. Of a disk of a Sun 0.05 percent on the mean is made so late (32 disks, computed here), as its pebbles are gone by then.
- In the hot gas near the star ([disk-drive](disk-drive.md)) dust is stirred by a tenth of what stirs the gas, as in a heavy disk (`MIXED`); no work held here tells the share for gas its own field stirs.
