# The gas of a disk at birth

How the gas of a disk comes to it from its cloud: how much and how fast, and how heavy that makes the disks of protostars. Where it lands is in [disk-landing](disk-landing.md), what drives it then in [disk-drive](disk-drive.md), how it lies and ends in [disk-gas](disk-gas.md), its heat in [disk-heat](disk-heat.md).
Code: `packages/nature/src/nebula.ts` (`gasDiskOf`, `infallOf`, `envelopeOf`, `halfLifeOf`, `FALLING`), `viscous.ts` (`Infall`).
Tests: `packages/nature/test/nebula.test.ts`.

## What falls in

- A disk starts empty and is fed by its cloud. Its mass, radius and heat while it is young come out of that, none is drawn. What is drawn is the star, the iron and the turn of the cloud ([birth-cloud](birth-cloud.md)).
- Of a star of M Suns 1.36 M^−0.16 times the mass comes in all (`FALLING`, `sentOf`; computed here), so that the star ends with the mass it is drawn with after the winds have had their share. By this the middle star ends at 1.01, 1.01, 1.03, 1.03 and 1.01 of it round 0.1, 0.25, 0.5, 1 and 2 Suns and at 0.93 round 5 (48 disks each, of clouds with the turn, the iron and the light they draw), within a tenth by test (`nebula.test.ts`). Single stars end at 0.6 to 1.4 of it. The star weighs what has fallen onto it, up to its own mass.
- So the winds carry off 0.96, 0.68, 0.48, 0.33 and 0.22 times what those five stars take, 0.41 to 0.17 of it by the pull of the field and 0.56 to 0.05 by light (computed here).
- Measured, a jet carries about 0.2 of it in Class 0 and 0.1 in Class II, and the slow wind round it about as much as the star takes in Classes 0 and I, seen in few, and 0.1 to 1 in Class II (Pascucci and others 2023, their table 1). So ours lie within what is seen, a tenth of a Sun at its upper edge. A wind of our lever arm that alone drove a disk 50 times as wide as its hole would carry 1.7 (Tabone and others 2022, their equation 24).
- It falls as the envelopes of Orion do (Fischer and others 2017, their equations 5 and 6). The cloud within 2500 AU halves in a set time and falls freely: what comes in a year is its mass times the root of its mass and the star's together, over 2.2·10^4, in Suns.
- It halves in 0.07, 0.06 and 0.05 million years for stars that end at 0.12, 0.58 and 2.8 Suns (their table 5). They chose these so that envelopes come to the lightest seen within half a million years, the life they take for every protostar. Between and beyond those masses the time goes as a power of the mass (chosen for play).
- The first envelope is the one whose fall adds up to all that comes. Where that is one of their three stars it is theirs, 0.085, 0.24 and 0.69 Suns, and so is its first rate, within 3 percent (`nebula.test.ts`).
- So the infall has no end, it fades. Of all that comes 13 to 10 percent is still to fall at 0.2 million years round 0.25 to 1 Suns, and 0.9 to 0.5 at 0.44 (computed here). A disk ends when it is too thin and what is still to fall could make none.
- Its judge is another set of envelopes, those Sheehan and others (2022, their table 2) fit in Orion. They feed a quarter of a Sun 2.4, 0.17 and 0.08·10^-6 Suns a year in Class 0, in Class I and with a flat spectrum (computed here). How old those classes are two clocks tell, both from 2 million years for Class II.
- By the longer, 0.10, 0.34 and 0.35 million years for the three (Evans and others 2009, their sections 5.3 and 7.1), ours at their middles are 2.6, 0.27 and 0.006. By the shorter, where stars leave a class by a steady chance and half are gone in 0.047, 0.088 and 0.087 (Kristensen and Dunham 2018, their table 2), they are 3.0, 1.2 and 0.31 (computed here with the mean lives of those chances).
- These are two readings of like counts, and the truth lies likely between them (Kristensen and Dunham 2018, their section 3.1.4). By the shorter those envelopes land 0.45 of what comes in all, by the longer 0.75 (computed here). So ours is held within twice of Classes 0 and I by the longer, and of a flat spectrum to lie between both (`nebula.test.ts`).
- The model cores of Vorobyov (2010, his equation 14 and figure 8) show no slow tail either: what falls from them fades as an exponential down to 10^-9 Suns a year.
- Where it lands goes by the turn of the cloud, and while it falls it stirs the disk, as [disk-landing](disk-landing.md) tells.
- 0.8 of what the falling gas gains onto the star shines on the disk, from a radius of 3.2 of the Sun's at 0.9 solar masses that goes as the 0.34 power of the mass (Fischer and others 2017, their section 5.2 and equation 8).
- Gas that lands inside the inner edge goes to the star. Its dust is told as landed and fallen, so the books of dust and gas are of one mass (`viscous.test.ts`, `dust.test.ts`).

## How heavy that makes them

- As Class I ends, disks round 0.14, 0.25, 0.57 and 1 Sun hold 0.038, 0.070, 0.13 and 0.19 Suns on the middle, two of three within a factor of 1.3, 1.6, 1.8 and 1.9 of that (48 disks each, computed here).
- Class I disks of Perseus hold 0.033 Suns on the median, a hundred times their dust (Tychoniec and others 2018, their figure 12), or 52 Earths of dust (Tychoniec and others 2020). The masses of their stars are not known (Emsenhuber and others 2023, their section 3.2) and are taken for the middle of Kroupa's, about a quarter of a Sun. Round those ours hold 0.069 at the middle of Class I (computed here). Close enough is half again beyond either, so they are too heavy, a todo of issue #100 (`nebula.test.ts`).
- That is the heaviest of their readings. Other medians are 12 Earths in Perseus by the light at 1.3 mm (Tychoniec and others 2020), 15.6 in Orion at 0.87 mm (Tobin and others 2020), and 5.8 (+4.6/−2.7) when the light is followed through disk and envelope, Classes 0, I and flat together (Sheehan and others 2022, their table 2).
- They part by their recipes more than by their disks, so the light is laid beside the light. Ours are lone, where the samples hold pairs too, round stars drawn as Kroupa's in 3.5 Habing, tilted at random and read in each class at hours drawn by both clocks above: 1 spreads them evenly over the lives of Evans and others, 2 takes the chances of Kristensen and Dunham. They shine by our grains and by amorphous carbon ([disk-light](disk-light.md); medians of 1500 stars, scatter in powers of ten, computed here):

| Class                                | counted | ours at 1, 2 | scatter    | by carbon at 1, 2 | scatter    |
| ------------------------------------ | ------- | ------------ | ---------- | ----------------- | ---------- |
| 0 of Perseus at 1.3 mm, mJy          | 34.7    | 12.7, 9.63   | 0.53, 0.62 | 33.2, 27.2        | 0.50, 0.58 |
| 0 of Perseus at 9 mm, µJy            | 315     | 35.3, 27.3   | 0.59, 0.71 | 211, 171          | 0.58, 0.69 |
| 0 of Orion at 0.87 mm, mJy           | 57.4    | 18.8, 14.5   | 0.52, 0.61 | 44.3, 34.9        | 0.49, 0.59 |
| 0 of Orion at 9 mm, µJy              | 195     | 18.9, 14.6   | 0.59, 0.71 | 113, 91.9         | 0.58, 0.69 |
| I of Perseus at 1.3 mm, mJy          | 7.46    | 16.8, 15.9   | 0.49, 0.49 | 44.6, 41.7        | 0.41, 0.42 |
| I of Perseus at 9 mm, µJy            | 104     | 43.8, 45     | 0.56, 0.55 | 349, 338          | 0.48, 0.51 |
| I of Orion at 0.87 mm, mJy           | 12.2    | 24.2, 23     | 0.48, 0.49 | 55, 53.2          | 0.40, 0.41 |
| I of Orion at 9 mm, µJy              | 72      | 23.5, 24.2   | 0.56, 0.55 | 187, 182          | 0.48, 0.51 |
| I of Ophiuchus at 1.33 mm, Earths    | 3.83    | 41.2, 39.1   | 0.49, 0.49 | 110, 103          | 0.41, 0.42 |
| Ophiuchus at half a Sun, Earths      | 14.4    | 39.1, 57     | 0.57, 0.51 | 115, 151          | 0.50, 0.47 |
| Flat of Orion at 0.87 mm, mJy        | 14.6    | 8.4, 19.2    | 0.50, 0.47 | 23, 46.5          | 0.44, 0.41 |
| Flat of Orion at 9 mm, µJy           | 99      | 5.16, 19.4   | 0.60, 0.56 | 71.9, 156         | 0.50, 0.48 |
| Flat of Ophiuchus at 1.33 mm, Earths | 2.49    | 13.4, 33.4   | 0.51, 0.48 | 46.2, 93.1        | 0.44, 0.42 |
| II of Ophiuchus at 1.33 mm, Earths   | 0.78    | 0.92, 3.16   | 1.08, 1.04 | 5.11, 13.9        | 0.92, 0.87 |

- The counts are of Tychoniec and others (2020, their table A.2), Tobin and others (2020, their tables 7 and 8), Williams and others (2019, their table 2) and Trapman and others (2025b, their table 2; Class I and flat round 0.3 to 0.7 Suns), the last two in Earths by one recipe. Those of Orion are of lone stars, as ours are; at 9 mm they are taken down by 1.1, 2.1 and 1.0 (0, I and flat), as the disks seen there are so much brighter at 0.87 mm, and hold some light of hot gas (computed here).
- At 1.3 and 0.87 mm Class 0 is met within 1.7 by carbon and is 2.7 to 4 times too dim by our grains; Class I of Perseus and Orion is 1.9 to 2.3 times too bright by ours and 4.4 to 6.0 by carbon.
- Nine tenths of the light of Class I lie within 1.3 of the radii of Orion at 0.87 mm and 1.1 at 9, by carbon 2 and 1.5. Our disks are thick: they show 0.21 of what thin dust would at 1.3 mm and 0.48 at 9 (computed here).
- Their dust holds 63 percent of itself within 37 AU on the median (computed here), where Class I disks of Orion hold it within 27 (Sheehan and others 2022, their table 2).
- A thin disk breaks under its own weight where its Toomre parameter, c_s Ω/(πGΣ), is under 1 (Kratter and Lodato 2016, their equations 2 and 14). The least of ours in any ring at any time is 1.6, 1.3, 1.3 and 1.3 on the middle round 0.2, 0.5, 1 and 2 Suns, and none up to 0.28 Suns comes under 1 (48 disks each, computed here).

## Known wrong

- How much falls late is known no better than the ages of protostars: with a flat spectrum they are fed 13 times less than their envelopes tell by the longer clock and 4 times more by the shorter (above).
- How the time of the fall goes with the star is not known. Ours halves a little sooner round heavier stars. That of the cores of Vorobyov (2010) halves 7 to 10 times sooner than ours round 0.12 Suns, 3 to 5 round a quarter, within 1.6 at 0.58 and 1.4 to 2.3 times later round a Sun (his equations 11, 14 and A3, the stars of his figure 3 by eye; computed here). It is not taken: round a quarter of a Sun it feeds Class I 7 times less than its envelopes tell by the shorter clock, thousands of times by the longer.
- **Heavy disks do not break.** Round 0.5, 1 and 2 Suns 2, 5 and 10 disks of 48 come under a Toomre parameter of 1, in the first 0.11 million years and 75 to 230 AU out (computed here). No law of ours makes a companion there: those of [companions](companions.md) are drawn.
- The gas of made disks goes as about the 0.7 power of the star as Class I ends. What falls onto stars of two million years asks for 1.6 ± 0.2 (computed here from Manara and others 2017 and Alcalá and others 2017).
- **Young disks do not fade and are too much alike.** From Class 0 to I the middle light falls 4.7 times in Orion and Perseus; ours grows by 1.2 to 1.7. To a flat spectrum Orion's then grows by 1.2 and ours fades by 1.2 to 2.9 (above). In Class I theirs scatters by 0.83 of a power of ten in Orion, ours by 0.49; their faint quarter is 3.8 times dimmer (computed here).
- All clouds of one star feed their disks at one pace, and only the turn is drawn, as measured. What else parts disks is open: the hour, pairs counted as lone, the field, gas from beyond 1600 AU.
- Class I of Ophiuchus is met by neither: ours are 11 times as bright by our grains and 29 by carbon, and 5 to 13 and more with a flat spectrum.
- **At 9 mm Class 0 is too dim** by our grains, 9 to 14 times, and within 2.1 by carbon. Class I is so by ours, 2.3 to 3.1 times, and too bright by carbon, 2.5 to 3.4. From 9 to 1.3 and 0.87 mm it goes as the 3.1 and 3.0 power of the frequency, by carbon 2.5 and 2.4, for 2.1 and 2.2 (computed here).
- A disk round both stars of a pair gets gas only where the hole they keep is narrower than the landing radius. That a wide pair may gather gas from farther out, as what made it turned faster, is left out.
