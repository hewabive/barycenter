# The gas of a disk at birth

How the gas of a disk comes to it from its cloud: how much, how fast and where it lands, and how heavy that makes the disks of protostars. What drives it then is in [disk-drive](disk-drive.md), how it lies and ends in [disk-gas](disk-gas.md), its heat in [disk-heat](disk-heat.md).
Code: `packages/nature/src/nebula.ts` (`gasDiskOf`, `infallOf`, `envelopeOf`, `halfLifeOf`, `FALLING`), `viscous.ts` (`Infall`), `cloud.ts` (`REACH`).
Tests: `packages/nature/test/nebula.test.ts`.

## What falls in

- A disk starts empty and is fed by its cloud. Its mass, radius and heat while it is young come out of that, none is drawn. What is drawn is the star, the iron and the radius of the cloud's disks ([birth-cloud](birth-cloud.md)).
- 1.2 times the star comes in all (`FALLING`; computed here), as winds carry 0.24 to 0.16 of its mass off again round 0.1 to 2 Suns: so these stars end at 0.96 to 1.05 of the mass they are drawn with (12 disks each). The star weighs what has fallen onto it, up to its own mass.
- It falls as the envelopes of Orion do (Fischer and others 2017, their equations 5 and 6). The cloud within 2500 AU halves in a set time and falls freely: what comes in a year is its mass times the root of its mass and the star's together, over 2.2·10^4, in Suns.
- It halves in 0.07, 0.06 and 0.05 million years for stars that end at 0.12, 0.58 and 2.8 Suns (their table 5). They chose these so that envelopes come to the lightest seen within half a million years, the life they take for every protostar. Between and beyond those masses the time goes as a power of the mass (chosen for play).
- The first envelope is the one whose fall adds up to all that comes. For their three stars it is theirs, 0.085, 0.24 and 0.69 Suns, and so is its first rate, within 3 percent (`nebula.test.ts`).
- So the infall has no end, it fades. Of all that comes 13 to 10 percent is still to fall at 0.2 million years round 0.25 to 1 Suns, and 1 to 0.5 at 0.44 (computed here). A disk ends when it is too thin once it has lain, or when what is still to fall could make none.
- Its judge is another set of envelopes, those Sheehan and others (2022, their table 2) fit in Orion. They feed a quarter of a Sun 2.4, 0.17 and 0.08·10^-6 Suns a year in Class 0, in Class I and with a flat spectrum (computed here). How old those classes are two clocks tell, both from 2 million years for Class II.
- By the longer, 0.10, 0.34 and 0.35 million years for the three (Evans and others 2009, their sections 5.3 and 7.1), ours at their middles are 1.8, 0.20 and 0.005. By the shorter, where stars leave a class by a steady chance and half are gone in 0.047, 0.088 and 0.087 (Kristensen and Dunham 2018, their table 2), they are 2.1, 0.85 and 0.23 (computed here with the mean lives of those chances).
- These are two readings of like counts, and the truth lies likely between them (Kristensen and Dunham 2018, their section 3.1.4). By the shorter those envelopes land two thirds of what comes to the star in all, by the longer all of it (computed here). So ours is held within twice of Classes 0 and I by the longer, and of a flat spectrum to lie between both (`nebula.test.ts`).
- The model cores of Vorobyov (2010, his equation 14 and figure 8) show no slow tail either: what falls from them fades as an exponential down to 10^-9 Suns a year.
- It lands within 3 AU, times the cloud's radius over 37 AU (fit here to the radii and masses of Class I disks). The radii of clouds are drawn 0.42 of a power of ten wide, as those of Class I are ([birth-cloud](birth-cloud.md)).
- The spins of 23 cores spread wider, by 0.64 (computed here from Goodman and others 1993, their table 1). That is not taken: radii are measured nearer to what lands. A cloud core that turns as one body lands its last gas far out and its first gas close in; round a quarter of a Sun its Class 0 disks would be 2 to 4 AU wide, where 45 are measured (computed here; Tobin and others 2020).
- While it falls the gas is stirred by 0.03 at first, less as the infall slows, and never by less than the disk's own stirring ([disk-drive](disk-drive.md)). That number is fit here with the landing radius: together they give a quarter of a Sun 0.023 Suns of gas in the middle of Class I, 0.63 of it within 23 AU, where its dust tells of 0.013 to 0.033 (below) and reaches 37.
- 0.8 of what the falling gas gains onto the star shines on the disk, from a radius of 3.2 of the Sun's at 0.9 solar masses that goes as the 0.34 power of the mass (Fischer and others 2017, their section 5.2 and equation 8).
- Gas that lands inside the inner edge goes to the star. Its dust is told as landed and fallen, so the books of dust and gas are of one mass (`viscous.test.ts`, `dust.test.ts`).

## How heavy that makes them

- As Class I ends, disks round 0.14, 0.25, 0.57 and 1 Sun hold 0.011, 0.022, 0.052 and 0.096 Suns on the middle, two of three within a factor of 2.1 of that (100 disks each, computed here).
- Class I disks of Perseus hold 0.033 Suns on the median, a hundred times their dust (Tychoniec and others 2018, their figure 12), or 52 Earths of dust (Tychoniec and others 2020). The masses of their stars are not known (Emsenhuber and others 2023, their section 3.2) and are taken for the middle of Kroupa's, about a quarter of a Sun. Held to half again beyond either (`nebula.test.ts`).
- That is the heaviest of their readings. Other medians are 12 Earths in Perseus by the light at 1.3 mm (Tychoniec and others 2020), 15.6 in Orion at 0.87 mm (Tobin and others 2020), and 5.8 (+4.6/−2.7) when the light is followed through disk and envelope, Classes 0, I and flat together (Sheehan and others 2022, their table 2).
- They part by their recipes more than by their disks, so the light is laid beside the light. Ours stand round stars drawn as Kroupa's in 3.5 Habing, tilted at random and read in each class at hours drawn by both clocks above: 1 spreads them evenly over the lives of Evans and others, 2 takes the chances of Kristensen and Dunham. They shine by our grains and by amorphous carbon ([disk-light](disk-light.md); medians of 1500 stars, scatter in powers of ten, computed here):

| Class                                | counted | ours at 1, 2 | scatter    | by carbon at 1, 2 | scatter    |
| ------------------------------------ | ------- | ------------ | ---------- | ----------------- | ---------- |
| 0 of Perseus at 1.3 mm, mJy          | 34.7    | 8.86, 7.39   | 0.60, 0.64 | 21.5, 18.1        | 0.54, 0.58 |
| 0 of Perseus at 9 mm, µJy            | 315     | 10.8, 10.1   | 0.66, 0.72 | 174, 145          | 0.62, 0.66 |
| 0 of Orion at 0.87 mm, mJy           | 42      | 13.3, 10.9   | 0.58, 0.62 | 25.4, 21.6        | 0.54, 0.57 |
| 0 of Orion at 9 mm, µJy              | 161     | 5.79, 5.43   | 0.66, 0.72 | 93.1, 78.1        | 0.62, 0.66 |
| I of Perseus at 1.3 mm, mJy          | 7.46    | 4.53, 7.21   | 0.66, 0.67 | 13.0, 18.7        | 0.56, 0.57 |
| I of Perseus at 9 mm, µJy            | 104     | 12.5, 15.6   | 0.72, 0.71 | 124, 179          | 0.64, 0.63 |
| I of Orion at 0.87 mm, mJy           | 16      | 6.63, 10.6   | 0.64, 0.65 | 15.7, 22.2        | 0.56, 0.57 |
| I of Orion at 9 mm, µJy              | 79      | 6.72, 8.36   | 0.72, 0.71 | 66.3, 96.0        | 0.64, 0.63 |
| I of Ophiuchus at 1.33 mm, Earths    | 3.83    | 11.1, 17.7   | 0.66, 0.67 | 32.3, 46.6        | 0.56, 0.57 |
| Ophiuchus at half a Sun, Earths      | 14.4    | 5.83, 18.9   | 0.74, 0.65 | 17.1, 52.5        | 0.67, 0.57 |
| Flat of Orion at 0.87 mm, mJy        | 13.1    | 0.737, 5.97  | 0.66, 0.72 | 2.03, 14.2        | 0.58, 0.64 |
| Flat of Orion at 9 mm, µJy           | 89      | 0.505, 5.70  | 0.93, 0.80 | 7.10, 59.8        | 0.76, 0.71 |
| Flat of Ophiuchus at 1.33 mm, Earths | 2.49    | 1.18, 9.96   | 0.70, 0.73 | 4.23, 29.6        | 0.58, 0.64 |
| II of Ophiuchus at 1.33 mm, Earths   | 0.78    | 0.114, 0.298 | 1.14, 1.10 | 0.731, 1.58       | 0.89, 0.89 |

- The counts are of Tychoniec and others (2020, their table A.2), Tobin and others (2020, their tables 7 and 8), Williams and others (2019, their table 2) and Trapman and others (2025b, their table 2; Class I and flat round 0.3 to 0.7 Suns), the last two in Earths by one recipe. The medians of Orion at 9 mm are taken down by 1.3, 1.9 and 1.1 (0, I and flat), as the disks seen there are so much brighter than all at 0.87 mm, and still hold some light of hot gas (computed here).
- By carbon and either clock Classes 0 and I of Perseus and Orion are met within 2.5; by our grains they are up to 5 times too dim at 1.3 and 0.87 mm.
- Nine tenths of that light lie within 0.82 of the radii of Orion at 0.87 mm and 0.81 at 9. Our disks are thick: they show 0.24 of what thin dust would at 1.3 mm and 0.56 at 9 (computed here).
- Their dust holds 63 percent of itself within 16 AU on the median (computed here), where Class I disks of Orion hold it within 27 (Sheehan and others 2022, their table 2).
- No made disk breaks under its own weight. The least Toomre parameter, c_s Ω/(πGΣ), of any ring at any time is 1.7, 1.3, 1.2 and 1.1 in twelve disks each round 0.2, 0.5, 1 and 2 Suns, in the first 25 thousand years, and a thin disk breaks under 1 (computed here; Kratter and Lodato 2016, their equations 2 and 14).
- So none makes a brown dwarf; those of [companions](companions.md) are drawn.

## Known wrong

- How much falls late is known no better than the ages of protostars: with a flat spectrum they are fed 15 times less than their envelopes tell by the longer clock and 3 times more by the shorter (above).
- How the time of the fall goes with the star is not known. Here it halves a little sooner round heavier stars. In the model cores of Vorobyov (2010) it takes longer the heavier the core: it halves 7 to 10 times sooner than ours round 0.12 Suns, 3 to 5 round a quarter, within 1.6 of ours at 0.58, and 1.4 to 2.3 times later round a Sun (computed here from his equations 11, 14 and A3, with the stars of his figure 3 by eye).
- That is not taken, as his fall round a quarter of a Sun would feed Class I 7 times less than its envelopes tell by the shorter clock and thousands of times less by the longer (computed here).
- Where gas lands and how it is stirred are fit by the gas of Class I disks and not by their light, which asks for more of both. A landing radius of 6 AU would bring the light of Perseus and Orion near 1 mm by our grains from 0.52 and 0.36 of theirs to 0.64 and 0.43, a stirring of 0.1 to 0.65 and 0.46, both with Ophiuchus further off (500 stars each at 0.15 to 0.44 million years, computed here). No work held here gives by place how strongly what falls stirs a disk.
- The gas of made disks goes as about the 1.1 power of the star as Class I ends. What falls onto stars of two million years asks for 1.6 ± 0.2 (computed here from Manara and others 2017 and Alcalá and others 2017).
- All clouds of one star feed their disks at one pace, and only the landing radius is drawn. So disks of one star are more alike than measured ones, few are heavy, and none breaks, though broken ones are seen (Kratter and Lodato 2016).
- From Class I to a flat spectrum our light at 0.87 mm fades 8 to 9 times by the longer clock and 1.6 to 1.8 by the shorter, Orion's 1.2 (above).
- At 9 mm our grains are 7 to 12 times too dim for Class I and 28 to 31 for Class 0. In Class I their light goes as the 3.0 power of the frequency from 9 to 1.3 mm and the 2.9 to 0.87, for 2.1 in Perseus and 2.2 in Orion; by carbon as the 2.4 and 2.3 (computed here).
- Neither the size of grains nor more dust mends that with those opacities: at the size that shines most in each ring they reach 0.20 of Perseus, and with eight times the dust 0.41, then 1.5 times too bright at 1.3 mm (120 stars, computed here).
- A disk round both stars of a pair gets gas only where the hole they keep is narrower than the landing radius. A wide pair may gather its own gas farther out, as what made it turned faster, which is left out.
