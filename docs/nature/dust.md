# Dust and planetesimals

How the dust of a disk lands with its gas, grows into pebbles, drifts, and becomes planetesimals where they are held up. What cores take is in [cores](cores.md), the gas in [disk-birth](disk-birth.md) and [disk-1d](disk-1d.md), rock near the star in [dry-rock](dry-rock.md), rings of gaps in [ring-planetesimals](ring-planetesimals.md).
Code: `packages/nature/src/dust.ts` (`dustOf`, `sharesOf`, `clumpOf`, `TRAPS`), `grains.ts` (`millOf`, `growthOf`, `GRAINS`), `swarm.ts` (`swarmOf`, `beltsOf`).
Tests: `packages/nature/test/dust.test.ts`, `grains.test.ts`, `forming.test.ts`.

## The dust

- It lands with the gas, in the cloud's shares ([birth-cloud](birth-cloud.md)), and is moved by it on cells half as wide. At every hour what landed is what lies in the disk, went into the star, left outward or in the winds of light, fed cores or became planetesimals, to 10^-12 of it (`dust.test.ts`). Its grid ends at 400 AU (`GRID.far`; chosen for play), the gas's at 1000. What lands past it is booked as gone outward; a wider grid changes what lies within 400 AU by under a hundredth of what landed (computed here).
- What drifts and what is mixed over the wall between two cells are one flow, the steady one between their middles (derived here). So a bump of the pressure gathers a ring as narrow as Morbidelli (2020, equation 5) tells, within 2 percent down to half a cell (tested).
- Its step is a hundredth of its age. Once a gap opens it is 100 years and grows to a tenth of the time since (`STEP`; chosen for play), as the dust left there clumps within some 5000 years (computed here).
- It is of four kinds (`KINDS`). Two of rock turn to vapour at 1400 and 1000 K, as in Morbidelli and others (2022). Water freezes by its vapour pressure (unchecked), and the colder ices at 47 K, the middle of what Öberg and others (2011) give for carbon dioxide. What freezes joins small and large grains by their mass (chosen for play).
- Of each place it knows the size of the largest grains and the dust in small and in large ones, parted at the root of the least size times the largest. How fast the large sweep up the small, break back to them and grow are the rates Pfeil and others (2024, their equations 23 to 29 and appendices B and C) fit to runs of every size, taken whole (`GRAINS`): the least grain is of 0.1 µm, one meets another 0.4 as large, a part moves at 0.8 of the speed of its mean size, and where large ones are carried off faster than they grow the largest shrink as fast (their equation 57).
- Grains meet by heat, drift, settling and the stirring of the gas, the last by Ormel and Cuzzi (2007, their equations 26 to 29; tested), their speeds added in squares. Their number falls with their size by the power of 3.5 where the stirring breaks them, 3.75 where drift does and 3 where none break (theirs; tested).
- Each part drifts and is mixed by itself. So small grains pass a gap where the large break, and none pass where none break (tested).
- Gas carries them at the mean speed of its column, but for what falls in by its stirring. That flow is even up to 2.5 heights (`STRESSED`; Fromang and others 2011, their equations 23 to 25), so it is slowest at the middle plane, half the mean, where settled grains lie (Takeuchi and Lin 2002, their equation 31; tested).
- They break at 2 m/s, ice and rock alike (Lenz and others 2020). That is above the 1 m/s at which dry grains of rock stop sticking in the laboratory (Steinpilz and others 2019), and ice sticks no better in newer experiments (Emsenhuber and others 2023).
- Minerals stick better over some 1000 K (Pillich and others 2021), but nobody has broken them so hot: hot rock breaks at the same speed.
- On the disk of Pinilla and others (2021), whose grains break at 1 m/s, ours grow to 0.59 to 1.25 of the sizes their figure 2 draws for one of these speeds at a time (1 to 100 AU, stirred by 10^-5 to 10^-3, computed here).
- Dust is stirred by 3·10^-4 ([cores](cores.md); Lenz and others 2020). Where the infall, the disk's own weight or its heat stirs the gas more than its drive does, it is stirred by a tenth of that (`MIXED`; chosen for play). Against it stands the light of Class 0 in Perseus at 9 mm, which only grown grains give: by the clocks of [disk-birth](disk-birth.md) ours give 0.1 of it, 0.6 of carbon (computed here).
- The wind that the cluster's light drives off the rim takes the small grains along, up to the size its gas can lift (Facchini and others 2016, as in equations 11 to 13 of Sellek and others 2020). Of all the dust of their disk this share leaves in the wind (held within 0.05):

| Habing | Suns | AU  | stirring | ours | theirs |
| ------ | ---- | --- | -------- | ---- | ------ |
| 100    | 1    | 100 | 10^-3    | 0.22 | 0.21   |
| 1000   | 1    | 100 | 10^-3    | 0.39 | 0.43   |
| 1000   | 0.5  | 100 | 10^-3    | 0.54 | 0.56   |
| 1000   | 1    | 30  | 10^-3    | 0.08 | 0.10   |
| 1000   | 1    | 100 | 10^-2    | 0.57 | 0.60   |

- At 10 and 10 000 Habing ours are 0.05 for 0.10 and 0.53 for 0.38. The grids of rates differ there: theirs has a floor of 10^-10 Suns a year, and they lay their own drop at strong light to it. Our dust is down to a hundredth in one to two times their time.
- The wind of the light of its own star and the magnetic wind take grains by the same balance (`liftedOf`), up to the size that gas rising to the base of the wind still holds against its fall to the middle plane (Booth and Clarke 2021, their equation 24, whatever drives the wind; Giacalone and others 2019, their equation 6, for the magnetic one; tested). That base stands 4 heights of the gas up (`WIND_BASE`; theirs), and each face gives half of the loss. The wind of light carries grains some ten times as large (theirs).
- Of the dust there it takes the part that lies in grains up to that size, the root of its ratio to the largest (Hutchison and Clarke 2021, their section 4). For the loss that Sellek and others (2024, their equations 15 and 16) fit to their wind of a Sun, the largest grain and the share of the dust in the wind, ours and theirs, read by eye from their figure 14 (held within a fifth):

| AU        | 3.2          | 10           | 32           | 100        |
| --------- | ------------ | ------------ | ------------ | ---------- |
| grain, µm | 0.031, 0.035 | 0.054, 0.059 | 0.090, 0.090 | 0.37, 0.34 |
| dust, %   | 0.43, 0.46   | 0.78, 0.81   | 1.5, 1.5     | 5.6, 5.6   |

- They put the loss of both faces into this balance of one, and so does the table. Our disks give it half, so their grains are half as large.

## The planetesimals

- Pebbles that drift are held up by traps anywhere in the disk, and a share of them becomes planetesimals over five heights of the gas (Lenz and others 2019). A trap lasts 100 turns, and makes some only where it gathers a whole body in that time (`TRAPS`; theirs), as heavy as a clump there, not of their 100 km. Where they lie thick enough to clump by themselves, they do ([ring-planetesimals](ring-planetesimals.md)).
- The numbers are one whole set, that of the disk Lenz and others (2020) find most fit for the Solar System: a share of 0.05, broken at 2 m/s, stirred by 3·10^-4, traps from 1600 turns on, half the grains of a Stokes number of 0.005 held and 0.97 of those of 0.01 (their equation 31).
- Their disk is laid whole, ours falls in. So the 1600 turns are those the gas of a place has made on the mean: one more with each turn, and gas new from the cloud has made none (derived here).
- On that disk, with their bodies of 100 km, the planetesimals after a million years beside their figure B.2, by eye, the heat read back from B.3 (held within a third from 2 AU out, within three times inside):

| AU          | 0.45 | 1   | 2   | 3   | 10  | 20   |
| ----------- | ---- | --- | --- | --- | --- | ---- |
| ours, g/cm² | 1.3  | 9.1 | 31  | 22  | 1.6 | 0.15 |
| theirs      | 1    | 9   | 38  | 28  | 1.9 | 0.15 |

- With the numbers and the grains of Lenz and others (2019) their own disk makes 120 and 158 Earths past its line of ice for shares of 0.1 and 0.8, where they show 120 and 150 (figures 4 and 9, by eye; held within a fifth). Cells four times narrower and steps three times shorter move the whole by under 2 percent (tested).
- Stirred by 10^-2 it makes 94 for their 110 at 0.8, and 22 for their 40 at 0.1 (a todo). Their traps catch pebbles as fast as they drift, ours no more than pass a place on the whole. Broken at their 10 m/s as ours meet, grains stay smaller and make 69 and 13 (computed here).
- A smooth disk of a Sun makes 67 Earths on the middle, 14 to 160 in two of three, of 1.4 percent of its dust, one of 0.2 Suns 30 (33 disks each, computed here).
- Of these 0.007 Earths lie inside 0.3 AU and 1.2 from there to 1 AU, where NGPPS lays 1.7 and 5.3 (Emsenhuber and others 2021a; computed here). Most hold ice ([dry-rock](dry-rock.md)).
- Planetesimals stay where they are made and keep the make and the heat of their dust, on 512 cells even in the logarithm (`swarmOf`; chosen for play).
- They keep the mass they are born with, the middle in the logarithm of all made in a cell, till they grind one another beside a core ([forming](forming.md)). They weigh 3.2 g/cm³ where dry and 1 where icy, and between by their ice.

## The clock

- Time begins as the cloud begins to fall. At 0.06 million years a Sun's disk is within three percent of its hottest at 1 AU (tested), 880 to 940 K, and within 10 K of it from 0.03 to 0.095 (12 clouds, computed here), so its first solids are so old: meteorites are dated from them.
- Half the planetesimals round a Sun are made within 0.47 million years of that hour, nine tenths within 0.91 (33 disks, computed here), the parents of iron meteorites within a million (Morbidelli and others 2022).

## How strongly the dust is stirred

- It is measured only far from the star, mostly as a limit, and nowhere inside 1 AU. HL Tau has 3·10^-4 (Pinte and others 2016), Oph 163131 no more than 10^-5 at 100 AU (Villenave and others 2022). Of seven disks whose grains would break at 1 m/s five stand near 10^-4, IM Lup near 10^-3, and in HL Tau it rises outward (Jiang and others 2024).
- Of 33 disks most give upper limits, 1.1·10^-3 on the middle (Villenave and others 2025). In three of the five with values at two places the dust stands thicker inside than outside, so a weaker stirring toward the star is not supported.
- Limits are no spread, so one value stands for all disks (Rosotti 2023 has no more).

## Known wrong

- Grains do not bounce, which is measured from 0.04 to 1 m/s (Jiang and others 2024). At the first a smooth disk of a Sun would make next to none, at the second three tenths of its own (24 disks, computed here).
- Left out is the push of dust on the gas, which changes little in Toci and others (2021).
- All that the magnetic wind lifts leaves, where 30 to 40 percent of it would fall back farther out (Giacalone and others 2019, their section 3).
- Where that wind begins is not settled: 2 heights up (Tabone and others 2022, section 2.1), 4.5 (Rodenkirch and Dullemond 2022, section 3.5) or 5 and more (Pascucci and others 2023, section 3.2.2).
- Few planetesimals are made 2 million years after the first solids or later, as the parents of chondrites were, and small bodies of the Kuiper belt (Morbidelli and others 2022, their section S5). Of ours round a Sun 3 percent inside 15 AU are, and 7 past it with a gap (computed here).
- By mass that will do: 29 of 33 smooth disks and 14 of 22 with a gap make so late at 2 to 5 AU what the Sun's belt holds today, 0.0006 Earths (Morbidelli and others 2009b, their section 2; computed here, with no planets). A belt that held more once asks for more.
- A body 10 km in radius, half ice, made when half of ours are warms to 430 K inside by aluminium 26 (computed here), past what ices of comets bear.
- No work held here tells the share of `MIXED`, least of all for the hot gas near the star ([disk-drive](disk-drive.md)), which its own field stirs.
