# The light of a disk

What the light of its star gives the middle of a disk, which is nearly all its heat once its cloud has fallen in, as its friction frees its own high up ([disk-heat](disk-heat.md)), and the light its dust sends out.
Code: `packages/nature/src/midplane.ts` (`faceOf`, `midHeatOf`, `wallOf`, `raisedOf`, `SHONE`, `VEIL`), `viscous.ts` (`FACING`).
Tests: `packages/nature/test/midplane.test.ts`, `forming.test.ts`, `dust.test.ts` (`shine.ts`).

## What it catches

- **A flat disk** takes its light times the radius of the star over the distance cubed. **A flared face** takes more, by the angle at which it rises, and half of that goes down. On a face one height of the gas up, rising as the distance to the 2/7, as NGPPS lays it (Emsenhuber and others 2021a, their equation 5), that gives 90 K at 1 AU round a Sun of the Sun's light. With the flat light and the cloud it is 98 K, and 57 K at 3 AU (computed here).
- A disk round more stars takes the sum of their light, and of each one's light times its radius (`grazing`).
- **The face** stands where the light that grazes it is spent in the small dust above: at χ heights of the gas, where 1 − erf(χ/√2) = 2α/τ (Dullemond and others 2001, their equation A9). τ is the depth of all the small dust to starlight, α the angle of the light: 0.4 radii of the star over the distance, and the rise of the face (their equation 1).
- They let that rise come out, as a fixed one is off by up to two. Here it is told in place, as (2/7 + 8s/7k)/(1 + 8/7k) and never under nought: s is the slope of τ with distance, k that of the dust above with height (`faceOf`; derived here). s is fitted to the places within half an e-fold (`FACING`), each by its nearness and by the τ/(1 + τ) it shades, so that no place comes in or drops out at a stroke. Solved over a whole disk instead, the heat is within 4 percent of it, and within 17 at the taper of a disk (computed here).
- The face is found anew with the light, every eighth step of the gas ([disk-1d](disk-1d.md)).
- As the gas of a planet's place clears, its light is what it caught last, less by what the gas left on the way lets through ([envelope-loss](envelope-loss.md)).

## Its small dust

- It takes 1300 cm²/g of starlight (`VEIL.opacity`, in m²/kg; Flock and others 2019, their table 1).
- It is 10^-3 of the gas at every hour, by its metals (`VEIL.share`; theirs too). Zhang and others (2017) take a tenth of the dust of TW Hya.
- It is not read from the dust that a disk has left ([dust](dust.md)). Taken from there, light and dust drive each other, and nothing damps it: one rounding of the star's mass moves the heat by up to a tenth within 0.1 million years, and the end of the gas by a hundredth (computed here).
- It is mixed with the gas to any height, as both take it. Settled as grains of a thousandth of a millimeter are by the 3·10^-4 that stirs the dust, the face of RXJ 1615 would stand at 0.115 of its distance at 44 AU, where 0.148 is seen, and HD 163296 would have 10 K at 100 AU (computed here).

## Its inner wall

- Where dust begins the light strikes the disk head-on. Within 0.3 AU of a star of 1.92 times the Sun's light the heat is that of Flock and others (2019, read here from their figure 4): 1470 K at 0.07 AU, 970 at 0.1, 900 at 0.108, 720 at 0.15 and 465 at 0.2. What it has over their root law farther out, 201 K at 1 AU, is a fifth part of the sum (`wallOf`). For other light the distances go as its 0.6 power, as their edge does (their section 4.4).

## What its dust sends out

- By this made disks are set beside measured ones; the game does not read it. Each ring shines by its own grains, up to the size they reach there (`grainsAt`), their number falling as the 3.5 power of the size where they break and the 2.5 where they drift (Zormpas and others 2022, their section 2), through the depth they lie in and at the heat of the middle. What grains take in and turn aside is the table of Birnstiel and others (2018), and what a slab of them sends out their equations 10 and 15 to 19.
- The grains of that table are compact, of ice, silicates, iron sulfide and organic matter, half organic by mass without the ice; the dust of comet 67P is some 45 percent so (Bardyn and others 2017). Works that take amorphous carbon in its place take it because drifting dust then meets the sizes and slopes measured (Zormpas and others 2022; Delussu and others 2024), so by what it is to explain.
- With their grains smooth disks of 1 to 3 million years would shine 4.5 to 9 times brighter at 0.89 mm, those with a gap 3.0 to 3.8 times round a Sun, 3.1 to 5.4 round half and 5.4 to 9 round 0.2 (computed here).
- **The slope of that light** is a check of the grains. From 225 to 338 GHz it is 0.53, 0.61, 0.55 and 0.20 steeper than the fit of Ansdell and others (2018, their equation 3) in Lupus, for disks up to 1, 3, 10 and 100 mJy at 1.33 mm and 150 pc (96 disks of a kind round each of 0.2, 0.5 and 1 Suns, computed here). Close enough is 0.35, what a tenth of the flux makes in either band, so all but the brightest are out. With grains of amorphous carbon it is 0.13, 0.17, 0.20 and 0.05.
- **Their width at longer waves** is another. Nine tenths of the light of Class I disks lies within 29 AU at 0.87 mm and 14 at 9 (1500 stars, computed here). In Orion twice the sigma of a fitted bell, which stands near that share, is 48 and 28 AU on the median of the disks resolved (Tobin and others 2020, their table 9). With one opacity for every grain both would be as wide.

## Given disks

- Known disks are made anew from what is measured of them: the star, the age, the reach of the carbon monoxide (Long and others 2022) and the place of the ring. The cloud is made wider or narrower until ours reaches as far (by Delussu and others 2026); a hundred times wider it still leaves GW Lup at 210 of 267 AU and TW Hya at 116 of 184. Its other draws and the mass and hour of the gap are ours, each place the middle of six (computed here):

| In given disks | ours over theirs | scatter | least to most   | by carbon | scatter by carbon |
| -------------- | ---------------- | ------- | --------------- | --------- | ----------------- |
| light of rings | 1.2              | 0.98    | 0.011 to 6.4    | 3.0       | 0.82              |
| width of rings | 0.78             | 0.18    | 0.33 to 1.8     | 1.1       | 0.25              |
| dust columns   | 0.080            | 1.23    | 0.00006 to 0.95 | —         | —                 |

- The scatter is in powers of ten, among the places; the least and the most are by either make of grains.
- **Rings**: seven of the eight of Dullemond and others (2018, their table 2), at 41 to 120 AU round AS 209, GW Lup, HD 143006 and HD 163296; for Elias 24 no reach is held. The disks are bright and large, so they test how a ring holds dust and not how common rings are. Their light at 1.25 mm, and ours, is counted as dust at their heat by 2 cm²/g, which by their word may be wrong by ten either way.
- The two of HD 143006 are too dim, by 35 and 90: its cloud must be 4 times narrower than ours. In disks as drawn, whose monoxide ends at 126 to 254 AU for 154 to 478, the light of the seven is 0.018 of theirs on the middle, 0.23 with carbon.
- **Columns**: of Jiang and others (2024, read from their figure 2) at 10, 25 and 40 AU round TW Hya, IM Lup, AS 209 and HD 163296, ours with one gap, inside the innermost ring they mark. The older the disk, the less ours hold: IM Lup has 0.3 to 0.95 of its dust, TW Hya 0.005 and less. In nine of the twelve places every wave they use is too deep to see through (their figure 4), so the row is shown and never aimed at.

## Checks

- Nothing is measured inside 5 AU, where most planets form. Farther out close enough is half again, the gap between a disk that lets its own heat through and one that is opaque to it, which no law of this kind follows.
- Two disks have both the heat of their middle and their gas measured. Beside them stands the disk that Flock and others work out in full. Ours has their gas and 10^-3 of small dust (computed here, tested):

| Disk      | AU   | Theirs, K  | Ours | Face one height up | Gas from                       |
| --------- | ---- | ---------- | ---- | ------------------ | ------------------------------ |
| TW Hya    | 5    | 52         | 43   | 35                 | Zhang and others 2017          |
| TW Hya    | 20.5 | 27 (+3/−2) | 22   | 19                 | the same                       |
| HD 163296 | 100  | 19 to 24   | 23   | 26                 | Flaherty and others 2015, 2017 |
| Flock's   | 1    | 201        | 156  | 128                | Flock and others 2019          |
| Flock's   | 10   | 64         | 50   | 41                 | the same                       |

- For HD 163296 theirs is 17.5 and 21.8 K at 150 AU (Flaherty and others 2015; Flaherty and others 2017), carried to 100, and that of Brittain and others (2023). Ten times the small dust or a tenth of it moves ours by 4 to 14 percent, there by 20 to 27.
- The face is seen in scattered light (Avenhaus and others 2018, their tables 2 and 5). It stands at 0.148 of the distance round RXJ 1615 at 44 AU, 0.139 round PDS 66 at 85, 0.18 round IM Lup at 92 and 0.21 round MY Lup at 121. Ours stands at 0.18, 0.15, 0.23 and 0.18, with a hundred times their dust as gas (computed here, tested), spread to 100 AU (chosen for play). Close enough is half again.
- With the face one height up the gas of the Flying Saucer, seen edge-on, has 11 K at 100 AU, for the 10 K of Guilloteau and others (2025), by their word mostly the shape they give its rise with height.
- Five have their heat bounded from above, by the layers over the middle or by the frozen layer about it: DM Tau, V4046 Sgr, IM Lup, AS 209 and Oph 163131. With the face one height up ours stands under the bound in all, at 0.45 to 0.67 of it (Galloway-Sprietsma and others 2025; Law and others 2021; Flores and others 2021). Their light and mass are those of Long and others (2022, their table 1), for the last those of Flores and others (their table 1).

## Known wrong

- At longer waves the dust of made disks is too dim, from 338 to 225 GHz (above) and beyond. Over 14.4 mJy at 0.89 mm its light goes from 3.1 to 0.89 mm as the 2.57 power of the frequency on the mean, where Lupus shows 2.23 ± 0.06 (Tazzari and others 2021), and a tenth of the flux in either band makes 0.11. At 9 mm it is 8 to 12 times too dim in Class I and 34 to 37 in Class 0 ([disk-birth](disk-birth.md)).
- Grains of amorphous carbon would meet the first, with 2.28, and Class I at 9 mm, with 0.7 to 1.2 times its light. But they leave Class 0 there at 0.27 to 0.32 and shine 1.4 to 2.0 times as bright as Class I of Perseus at 1.3 mm (computed here). The hour and the depth of our gaps come from a work that chose them by such slopes, with those grains (Delussu and others 2024). Which grains disks hold is not settled, so what is counted by its light is judged with both.
- TW Hya and the disk of Flock and others are about a fifth colder here than theirs.
- Past some 150 AU the face stands too high: at 0.28 of the distance round RXJ 1615 at 164 AU, where 0.168 is seen (computed here). There the small dust does settle, or is less.
- No part of the face throws a shadow on what lies behind it, and scattered light does not count. So where the gas thins fast outward the middle falls to the heat of its cloud.
- A disk whose dust has sunk, grown or gone takes as much light here as one that has it all. With a tenth of the small dust it would take 4 to 14 percent less heat, and with hardly any, starlight should reach the middle straight and warm it.
- Gas and dust have one heat. The dust of the Flying Saucer darkens the clouds behind it as if at 5.5 K from 20 to 180 AU, half the heat of its gas, while a fit of its own light gives 9 K, the heat of the gas (Guilloteau and others 2025, their section 3.2 and table 1). Ours falls no lower than the 10 K of the cloud.
