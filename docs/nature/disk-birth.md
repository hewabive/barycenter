# The gas of a disk at birth

How the gas of a disk comes to it from its cloud: how much, how fast and where it lands, and how heavy that makes the disks of protostars. What drives it then is in [disk-drive](disk-drive.md), how it lies and ends in [disk-gas](disk-gas.md), its heat in [disk-heat](disk-heat.md).
Code: `packages/nature/src/nebula.ts` (`gasDiskOf`, `infallOf`, `FALLING`), `viscous.ts` (`Infall`), `cloud.ts` (`REACH`).
Tests: `packages/nature/test/nebula.test.ts`.

## What falls in

- A disk starts empty and is fed by its cloud. Its mass, its radius and its heat while it is young come out of that, and none is drawn. What is drawn is the star, the iron and the radius of the cloud's disks ([birth-cloud](birth-cloud.md)).
- 1.1 times the star comes in all (`FALLING`; chosen for play), as winds carry some of it off again. The star weighs what has fallen onto it, up to its own mass.
- It ends with Classes 0 and I, at 0.44 million years, when the cloud lets the light of the cluster through ([disk-winds](disk-winds.md)): what feeds a disk is what hides it. Evans and others (2009, their sections 5.3 and 7.1) reckon that time from 2 million years for Class II, so it moves with that.
- Until then its rate falls by e in 0.2 million years (chosen for play).
- It lands within 3 AU, times the cloud's radius over 37 AU (fit here to the radii and masses of Class I disks). The radii of clouds are drawn 0.42 of a power of ten wide, as those of Class I are ([birth-cloud](birth-cloud.md)).
- The spins of 23 cores spread wider, by 0.64 (computed here from Goodman and others 1993, their table 1). That is not taken: radii are measured nearer to what lands. A cloud core that turns as one body lands its last gas far out and its first gas close in; round a quarter of a Sun its Class 0 disks would be 2 to 4 AU wide, where 45 are measured (computed here; Tobin and others 2020).
- While it falls the gas is stirred by 0.03 at first, less as the infall slows, and never by less than the disk's own stirring ([disk-drive](disk-drive.md)). That number is fit here with the landing radius: together they give a quarter of a Sun 0.019 Suns of gas in the middle of Class I, 0.63 of it within 23 AU, where its dust tells of 0.013 to 0.033 (below) and reaches 37.
- Half of what the falling gas gains onto a star of 2.5 solar radii shines on the disk (chosen for play).
- Gas that lands inside the inner edge goes to the star. Its dust is told as landed and fallen, so the books of dust and gas are of one mass (`viscous.test.ts`, `dust.test.ts`).

## How heavy that makes them

- As Class I ends, disks round 0.14, 0.25, 0.57 and 1 Sun hold 0.011, 0.020, 0.047 and 0.083 Suns on the middle, two of three within a factor of 2.4 of that (100 disks each, computed here).
- Class I disks of Perseus hold 0.033 Suns on the median, a hundred times their dust (Tychoniec and others 2018, their figure 12), or 52 Earths of dust (Tychoniec and others 2020). The masses of their stars are not known (Emsenhuber and others 2023, their section 3.2); they are taken for the middle of the stars of Kroupa, about a quarter of a Sun. Held to half again beyond either (`nebula.test.ts`).
- That is the heaviest of three readings of the dust of Class I disks. The same disks of Perseus read 12 Earths by their light at 1.3 mm (Tychoniec and others 2020), those of Orion 15.6 on the median at 0.87 mm (Tobin and others 2020), and 5.8 (+4.6/−2.7) Earths on the median when the light is followed through disk and envelope, Classes 0, I and flat together (Sheehan and others 2022, their table 2).
- They part by their recipes more than by their disks, so the light is laid beside the light. Class I disks here, round stars drawn as Kroupa's at 0.15 to 0.44 million years, tilted at random, with their own heat and the opacity of the dust of [disk-regions](disk-regions.md), shine 1.3 and 1.6 times the medians of Perseus at 1.3 and 9 mm (Tychoniec and others 2020, their table A.2), and 0.7 and 1.2 times those of Orion at 0.87 and 9 mm (Tobin and others 2020, their tables 7 and 8) (1500 stars, computed here).
- At 9 mm Orion measures only the disks in the fields of the array, 1.9 times brighter at 0.87 mm than all, and its median is taken down by that (computed here from Tobin and others 2020). Between 1.3 and 9 mm the light falls here as the 2.09 power of the wavelength, between 0.87 and 9 as the 2.06; Perseus shows 2.1 and Orion 2.2 (Tychoniec and others 2020; Tobin and others 2020).
- Read by the recipe of Tychoniec and others (2020), 30 K and their two opacities, the light of the disks here gives 5.8 times as much dust at 9 mm as at 1.3 mm, where the same disks of Perseus give 4.5: depth makes 1.7 of it, the two opacities the rest (computed here). The disks here are thick: they show 0.17 of what thin dust would at 1.3 mm and 0.30 at 9 (computed here).
- A landing radius of 1.5 or 6 AU, or a stirring of 0.01 or 0.1, takes that light or its radii further from both regions (500 stars each, computed here). Their dust holds 63 percent of itself within 25 AU on the median (computed here), where Class I disks of Orion hold it within 27 (Sheehan and others 2022, their table 2).
- No made disk breaks under its own weight. The least Toomre parameter, c_s Ω/(πGΣ), of any ring at any time is 2.4, 1.7, 1.4 and 1.3 in twelve disks each round 0.2, 0.5, 1 and 2 Suns, in the first ten thousand years of the infall or as it ends, and a thin disk breaks under 1 (computed here; Kratter and Lodato 2016, their equations 2 and 14).
- So the module makes no brown dwarfs by the breaking of disks; those of [companions](companions.md) are drawn.

## Known wrong

- The infall stops in one step, and the heat it stirs up with it: at 1 AU a disk of a Sun cools from 927 to 214 K within 6 thousand years (computed here), and seeds of cores are sown in a burst as it does. No work held here gives by place how strongly what falls stirs a disk.
- The gas of made disks goes as about the 0.9 power of the star. What falls onto stars of two million years asks for 1.6 ± 0.2 (computed here from Manara and others 2017 and Alcalá and others 2017).
- All clouds feed their disks at one pace, and only the landing radius is drawn. So disks of one star are more alike than measured ones, few are heavy, and none breaks, though broken ones are seen (Kratter and Lodato 2016).
- Class 0 disks are lighter here than the 158 Earths of dust of Tychoniec and others (2020).
- Class I disks here shine 6.5 times the mean of those of Ophiuchus at 1.33 mm, and round 0.3 to 0.7 Suns their light reads by the same recipe 3.1 times the 14 Earths on the median of the ten Class I and flat disks of AGE-PRO there (computed here from Williams and others 2019, their table 2, and Trapman and others 2025b, their table 2). Some of the Class I of Ophiuchus may be Class II seen through dust (Tobin and others 2020, their section 4.1).
- A disk round both stars of a pair gets gas only where the hole they keep is narrower than the landing radius. A wide pair may gather its own gas farther out, as what made it turned faster; the module does not know that.
