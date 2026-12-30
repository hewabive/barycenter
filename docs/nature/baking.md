# What a planetesimal keeps as it bakes

What a planetesimal keeps of its water, carbonate, carbon monoxide and organic carbon while aluminium 26 heats it, and where organic grains burn in the disk.

Code: `packages/nature/src/baking.ts` (`baked`, `waterKept`, `ROCK`, `BAKING`, `organicKept`, `ORGANIC`, `DRIED`, `CARBONATE_GONE`), `aluminium.ts` (`ALUMINIUM`, `aliveAt`), `solids.ts` (`sootAfter`, `KEROGEN`), `swarm.ts` (`swarmOf`, `BANDS`).
Tests: `packages/nature/test/baking.test.ts`.

## How it heats

- A planetesimal is a ball of silicate, iron and ice in the shares it was made of, its surface held at the heat around it, which the sources take as 150 K (Lichtenberg and others 2021, their supplement). Heat moves by conduction alone through 40 shells that grow finer toward the surface, in steps of 10,000 years, for 6 million years from its birth (`BAKING`; chosen for play). With 160 shells and steps of 2,500 years no share it keeps moves by over 0.04 (tested).
- Aluminium 26 gives each kilogram of silicate 1.085·10^7 J from the first solids on, with a mean life of 1.03 million years (`ALUMINIUM`). [Parting](parting.md) says from what. A body made before the first solids counts as made with them.
- The first solids condensed at about 1400 K (Desch and others 2018, their section 2.2.1). They date from when all rock is vapour as far from a Sun as it ever is, as what condensed nearer before is vapour again: 0.1 million years after its cloud begins to fall (`begins`; chosen here; tested; [dust](dust.md)). Morbidelli and others (2022, their section S4) take them from what falls as the star is half whole: 0.07 to 0.14 (computed here).
- Every star takes the Sun's share at that same hour. By this rule it would be 0.06 to 0.09 round 2 Suns, and 0.09 to 0.12 or within the first 0.01 round 0.3 (12 clouds each, computed here).
- Silicate holds 1000 J/kg/K and melts with 4·10^5 J/kg. With its iron it weighs 3500 kg/m³ and conducts 3 W/m/K (Lichtenberg and others 2016, their table 1). Iron holds 840 J/kg/K (`IRON_HEAT`; Tang and others 2025).
- Ice holds 185 + 7.037T J/kg/K, as [ice-shells](ice-shells.md) has it, and weighs 930 kg/m³ (`ICE_DENSE`). It melts at 273.15 K with 3.34·10^5 J/kg (`FUSION`), and the water then holds 4184 J/kg/K, as at 298 K (Linstrom and Mallard 2001).
- Rock melts in a straight line with heat: a tenth at 1470 K, where Lichtenberg and Krijt (2021) let carbon monoxide go, and 0.4 at 1639 K, where it falls apart (Lichtenberg and others 2021, their supplement). So melting starts at 1414 K. Past 0.4 it is stirred and conducts 10^6 W/m/K (chosen for play). The sources scale it by the flux of soft turbulence (their equation S10).

## What it keeps

- Water stays in every shell that never passes 1223 K and leaves the moment it does, as Lichtenberg and others (2019) count the loss from hydrous rock. Carbonate stays below 1073 K, and carbon monoxide below a tenth melted (Lichtenberg and Krijt 2021).
- Ice spends heat as it warms and melts. Its water is held liquid from 273 to 1223 K, which spends more than steam or hydrous rock would, by how much is unchecked.
- Organic carbon keeps the share 1/(1 + e^((T − 790 K)/135 K)) of what it keeps at its birth heat, where T is the highest heat its shell reaches (`ORGANIC`, `organicKept`).
- The curve is fit here to 23 chondrites. For each, the insoluble carbon (Alexander and others 2007, their table 1) is divided by its share of matrix, which those authors set at half for the CM chondrites and at the mean of the class where none is measured. That is set against the heat its organic matter records over ten million years (Cody and others 2008, their table 1).
- The bodies below 500 K hold 0.89 of the carbon per matrix of Ivuna, and the scatter about the curve is 0.23 of it (both tested). Nitrogen goes with the carbon (unchecked).
- The rate law of kerogen I that Li and others (2021b) take for the disk would burn all organic carbon by 420 K in ten million years. The chondrites keep theirs to 700 K, so that law does not hold in bodies. What they keep had already passed through the disk. Alexander and others (2007) read its loss in the bodies as oxidation.
- In the swarm, the planetesimals of the band of water ice and of the coldest band are bodies of the size they are born with ([ring-planetesimals](ring-planetesimals.md)), read between radii √2 apart (`DRYING`), of that band's solids, their surface at the band's own heat, 100 K and 25 K (`BANDS`; chosen for play).
- Each keeps the water the law gives for the middle of the hour it was made in (`HOURS`, [dust](dust.md)). What it loses leaves the solids and is not followed, and its rock goes to the dry band. What bodies take, what is left and what left as water add up to what was made (tested).

## Where organic grains burn

- Organic grains in the disk burn at E/(R ln(tA)), where t is the time they stay and E and A are those of kerogen I, 2.31·10^5 J/mol and 1.7·10^14 per second (`KEROGEN`; Li and others 2021b, their table S2). Over a hundred years this gives 508, 478 and 394 K for their kerogens I and II and aliphatic carbon, as they print (tested).
- Grains are taken to stay a million years (chosen for play), so their band begins at 435 K; half a million and two million would give 440 and 431. Below it the refractory organics of [birth-cloud](birth-cloud.md) are solid.

## Checks

- As a cylinder on the grid of Lichtenberg and Krijt (2021), with the aluminium of CI chondrites, 8500 ppm by mass (Lodders 2003, their table 3), their 150 K and their rock, the law loses carbon monoxide, water and carbonate later in birth than their figure 2A at 10 and 100 km. Where nine tenths are kept the lag is 0.10 to 0.13 million years at 10 km and 0.06 to 0.11 at 100 km. Where a tenth is kept it is 0.16 to 0.22 at 100 km. A test holds 0 to 0.25.
- In heat from aluminium that lag is 6 to 24 percent too much; the cause is not found. Finer shells make it larger: the lines for a tenth reach 0.29 million years at 160 shells.
- Take a body of 50 km of the Sun's solids beyond the water line: 0.42 silicate, 0.23 iron and 0.35 water (`condensed`). Born 0.2, 0.5, 1 and 2 million years after its cloud began to fall, it keeps 0.23, 0.55, 1 and 1 of its water. If its water boiled away at 373 K instead, with 2.5·10^6 J/kg (`EVAPORATION`), it would keep 0.03, 0.09, 0.26 and 0.9 (computed here).
- Whether an outer shell at 150 K freezes the vapour again no held work says. Keeping it to 1223 K is the rule of the grid's authors and the least that can be lost.
- Planetesimals of 1 to 300 km, as many as dN/dR ∝ R^-2.8 gives (Lichtenberg and others 2021), keep less than one of 50 km, as the large hold most of the mass. Born 0.5, 0.7 and 1 million years after the fall, such a population of the body above keeps 0.22, 0.39 and 1 of its water, where one of 50 km keeps 0.55, 0.8 and 1 (computed here).

## Against the Solar System

Each group of meteorites as a body of 50 km of the Sun's solids, made at the hour Sugiura and Fujiya (2014, their table 2) give it after the first solids, the irons at that of Kruijer and others (2014 for the inner, 2017 for the outer), its surface at the heat they take, against the highest heat its rock records (their table 2). Dry is 0.64 silicate and 0.36 iron; wet adds 0.35 water (computed here).

| Group        | Made, Myr      | Recorded | Law at its centre                |
| ------------ | -------------- | -------- | -------------------------------- |
| Inner irons  | 0.1–0.3        | melted   | dry, 40 km: 1600–1650 °C, melted |
| Outer irons  | 0.9, +0.4 −0.2 | melted   | wet: 550–1130 °C, not melted     |
| Angrites     | 0.5 ± 0.4      | melted   | dry: 1590 °C, melted             |
| Eucrites     | 0.8 ± 0.3      | melted   | dry: 1530 °C, melted             |
| Ureilites    | 1.0 ± 0.3      | melted   | dry: 1490 °C, melted             |
| Acapulcoites | 1.3 ± 0.3      | 1300 °C  | dry: 1430 °C                     |
| Enstatite    | 1.83 ± 0.1     | 900 °C   | dry: 1205 °C                     |
| Ordinary     | 2.14 ± 0.1     | 900 °C   | dry: 909 °C                      |
| R            | 2.1 ± 0.1      | 823 °C   | dry: 994 °C                      |
| CK           | 2.6 ± 0.2      | 800 °C   | dry: 632 °C                      |
| CO           | 2.7 ± 0.2      | 600 °C   | dry: 579 °C                      |
| CV           | 3.0 ± 0.2      | 600 °C   | dry: 446 °C, wet: 168 °C         |
| CR           | 3.5 ± 0.5      | 240 °C   | wet: 172 °C, all water kept      |
| CM           | 3.5, +0.7 −0.5 | 120 °C   | wet: 172 °C, all water kept      |
| CI           | 3.6 ± 0.5      | 150 °C   | wet: 166 °C, all water kept      |

- Dry rock here gives the heat of 11.9 mg of aluminium a gram, as Sugiura and Fujiya take for the ordinary chondrites; they take 8.9 for the enstatite chondrites and 14.3 to 17.5 for CK, CO and CV.
- With the aluminium they give each group, the law at its hour comes within 63 K below and 119 K above each recorded heat, most of them above. One aluminium for all costs from 288 K too hot for the enstatite chondrites to 206 K too cool for CK (computed here).
- The outer irons melted their metal 2.2 to 2.8 million years after the first solids (Kruijer and others 2017). To melt iron sulfide at their centre, about 1000 °C (Kruijer and others 2014), a body made 0.7, 0.9 and 1.3 million years after may hold at most 0.34, 0.28 and 0.16 ice by this law, or 0.39, 0.33 and 0.19 if its water boiled away; to reach the 1450 °C at which Sugiura and Fujiya part the core, 0.17, 0.10 and none, or 0.20, 0.11 and none (computed here). By either rule they were drier than the Sun's solids beyond the water line.
- Ceres, of 470 km and 0.3 ice, keeps all its water made a million years after the first solids, and 0.02 of it if the water boiled away. It holds at least 20 to 30 percent (Ciesla and others 2015); no work held here says when it was made.

## Known wrong

- Small bodies may be hotter if porous; figure 2A does not tell.
- Pebbles that a growing body takes in through a hot envelope lose their ice by [cores](cores.md), not here.
- The heat that hydrating rock gives and that melting iron takes is not counted.
- The chondrites scatter widely about the curve of organic carbon between 690 and 760 K. ALHA77003 and MET00489 keep 0.24 of Ivuna per matrix, while WSG95300 and Tieschitz keep 0.85 and 0.82. Bishunpur keeps 0.80 at 824 K, but its minerals give 300 to 350 °C (Cody and others 2008).
- The scale of heat rests on one calibration, Isna at 700 °C; the other those authors weigh would lower the heats by some 200 K. Y86720, heated by an impact, is left out.
- The enstatite chondrite Indarch, of a reduced class that oxidizes nothing it holds, keeps 0.92 at 1221 K. The curve is for bodies as oxidized as the ordinary and carbonaceous chondrites, and nothing measures how oxidized ours are.
- Carbon and nitrogen left past a tenth melted would part into iron, and this parting is not made. The curve keeps 0.0065 of the organic carbon at 1470 K. In a body of the organic matter of Orgueil, 2 percent carbon by mass with 3.49 atoms of nitrogen to 100 of carbon (Alexander and others 2007, their tables 1 and 2), that gives its iron 15 to 23 ppm nitrogen (computed here). That is 40 to 70 times less than the least of the 0.1 to 0.5 percent that Grewal and others (2019) place within what iron meteorites carry.
- The colder ices of the coldest band leave with its water at 1223 K, though carbon monoxide and its like leave far sooner, so too much of them is kept.
- A cell of the swarm gives the mean of all it made, so rock dried early is not told from wet rock made later.
- The swarm bakes a band at its own heat, not at that of the cell it is made in. Across the band of water ice this moves the water kept by up to 0.23 in a body 240 km across and 0.64 in one of 660, at the last hour any dries; across the coldest by 0.03 (computed here).
