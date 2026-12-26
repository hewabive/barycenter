# The heat of a disk of gas

The heat and height in the middle of the gas of a young disk, from its star, its own fall and its cloud. The rest of its gas is in [disk-gas](disk-gas.md).
Code: `packages/nature/src/midplane.ts` (`warmthOf`, `midHeatOf`, `wallOf`, `SHONE`), `nebula.ts` (`heightOf`).
Tests: `packages/nature/test/midplane.test.ts`.

## Its heat

- The fourth power of its heat is the sum of five: what its own fall frees under the cover of its dust, the same freed by gas too thin to hold it, the light its star sends down to its middle and onto its inner wall, and the 10 K of its cloud (Emsenhuber and others 2021a, their equations 3 to 5). It is solved for each cell by the gas that lies there (`midHeatOf`), to a thousandth, which no digit read here shows.
- **Its star.** Half of the light a flared face catches goes down, its height that of its own heat, its height over the distance rising as the distance to the 2/7. To it comes the light on a flat disk, which goes as the light times the radius of the star over the distance cubed. Alone the flared light gives 90 K at 1 AU round a Sun of the Sun's light and falls as the distance to the 3/7; with the flat light and the cloud it is 98 K, and 57 K at 3 AU (computed here). A disk round more stars takes the sum of their light, and of each one's light times its radius (`grazing`).
- **Its inner wall.** Where dust begins the light strikes the disk head-on. Within 0.3 AU of a star of 1.92 times the Sun's light the heat is that of Flock and others (2019, read here from their figure 4): 1470 K at 0.07 AU, 970 at 0.1, 900 at 0.108, 720 at 0.15 and 465 at 0.2. What it has over their root law farther out, 201 K at 1 AU, is a fifth part of the sum (`wallOf`). For other light the distances go as its 0.6 power, as their edge does (their section 4.4).
- **Its fall.** Gas stirred through its whole depth frees 9/4 of its surface times its viscosity times the square of its turn, and 3/16 of its depth holds that heat in. So it is warmed only while its cloud falls in or where it is heavy enough to stir itself, by what these stir it over its drive ([disk-birth](disk-birth.md)).
- What the drive itself frees does not warm its middle (`DRIVE.warming`, 0). In a disk that a magnetic wind drives, currents free that heat several heights up, whence it leaves (Mori and others 2019, their abstract and table 2).
- The shocks of a heavy disk are taken to free their heat through its depth, as Kratter and Lodato (2016, their equations 37 to 39) let the heat of its fall spread from the middle. At what height they free it no work held here says, so that is our reading.
- Its dust is as opaque as Liu and others (2019, their section 2.1.2) take it for small grains, 0.01 cm²/g times the heat, by the metals of its cloud. Then its depth times its viscosity hangs on no heat, and its fall alone gives 293 K at 1 AU when it passes on 10^-8 Suns a year at a viscosity of 10^-2, where they have 280 (their equation 9).
- Past the heat at which the opacity of evaporating metal grains, 2·10^81 ρ T^-24 cm²/g (Bell and Lin 1994, their appendix A), falls under that of the grains, the gas is warmed through it instead, ρ the density in its middle. Its dust is then the hundredth at which NGPPS takes these opacities (their section 3.2.1). Those grains go at 900 to 1000 K, some 400 K under the 1314 to 1343 K at which [birth-cloud](birth-cloud.md) condenses rock.
- Molecules, which set the opacity above about 1600 K and thin the disk, are left out, the evaporating grains carried on (chosen for play).
- Near its inner edge the gas thins, and with it the heat its fall frees. So just outside the edge a disk warmed by its fall is hotter farther out.
- One term of theirs is left out: the light that passes through the middle itself (their equation 6), which counts within 0.0006 and 0.002 of the inner edge at 10^-8 and 10^-9 Suns a year (computed here), and once the gas near the star is gone, when only the envelope of a planet takes it ([envelope-loss](envelope-loss.md)).
- Gas too thin to hold its own heat would have 9 K at 1 AU round a Sun however little of it lies there, and 28 at 0.05, if it were stirred by 2.2·10^-3 through its depth (computed here), as that frees as much for each kilogram.

## Checks

- Nothing is measured inside 5 AU, where most planets form. Farther out close enough is half again, the gap between a disk that lets its own heat through and one that is opaque to it, which no law of this kind follows.
- Three disks have the heat of their middle measured, ours by light alone beside it: TW Hya 27 (+3/−2) K at 20.5 AU and 52 at 5 (Zhang and others 2017), ours 19 and 35; HD 163296 19 to 24 K at 100 AU (Flaherty and others 2015, 2017, whose 17.5 and 21.8 K stand at 150 AU; Brittain and others 2023), ours 26; and the gas of the Flying Saucer, seen edge-on, 10 K at 100 AU, by their word mostly the shape they give its rise with height (Guilloteau and others 2025), ours 11.
- Five have it bounded from above, by the layers over it or by the frozen layer about it: DM Tau, V4046 Sgr, IM Lup, AS 209 and Oph 163131. Ours stands under the bound in all, at 0.45 to 0.67 of it (Galloway-Sprietsma and others 2025; Law and others 2021; Flores and others 2021). Their light and mass are those of Long and others (2022, their table 1), for the last those of Flores and others (their table 1).
- Around a young Sun with the rates, light and viscosity of the disks of Bitsch and others (2015a, their figure 5), and with no edge, as their gas flows alike at every distance, its height at 1 to 40 AU is 0.88 to 1.26 times theirs. It has none of their bumps, nor the shadow behind them. Their fits hold one star, whose light is set by its rate, so they are not used.
- Ten disks of Mori and others (2019, their table 2), calm in the middle and driven by a wind, beside ours of the same gas; four of them (tested, computed here):

| AU  | gas, g/cm² | Suns a year | by friction in the middle, K: ours, theirs | by light and what the wind frees: ours, theirs |
| --- | ---------- | ----------- | ------------------------------------------ | ---------------------------------------------- |
| 0.5 | 4808       | 2.1·10^-7   | 941, 793                                   | 143, 184                                       |
| 1   | 1700       | 1.4·10^-7   | 389, 330                                   | 98, 117                                        |
| 1   | 17 000     | 8.2·10^-7   | 1083, 911                                  | 98, 146                                        |
| 2   | 601        | 9.6·10^-8   | 163, 140                                   | 69, 81                                         |

- So at their rates and grains our friction would heat the middle 1.1 to 1.2 times as much as theirs, and without it ours is 0.67 to 0.98 times as warm as theirs. Close enough is half again.
- Round a Sun of the middle draw water freezes, at 170 K, past 4.9 AU as the infall ends and past 0.6, 0.46 and 0.40 AU at 1, 2 and 3 million years (24 disks, computed here). By light alone 1 AU grows so cold some million years after the Sun formed, so its rocky planets formed before that or nearer to it (Mori and others 2019, their section 5.3).
- Rock from near 2 AU in the Solar System is nearly dry and rock from 2.5 to 4 holds up to a tenth of water (Morbidelli and others 2000), and the parents of the dry rock formed at 2 to 3 million years (Bitsch and others 2015a, their section 6.3).
- Around a Sun of the Sun's light whose stirring warms it and passes on 10^-8 Suns a year, its edge at 4.7 days, it is 1250 K at 1.1 times its inner edge, its height 0.017, and 1320 K at 1.5 times. Ogihara and others (2010) take 1250 K at 0.05 AU and no more than about 1400 K, where silicates sublimate and the disk turns thin.
- NGPPS shows 860 to 1300 K at its own edge of 0.091 AU, less the older the disk, its heat then least just outside the edge and rising outward to 1.4 times it (Emsenhuber and others 2021a, their figure 3, read from its lines). There close enough is a fifth in heat, the spread of those two.

## Known wrong

- TW Hya is a third colder here than it is measured. It is old and has lost much of its small dust, so it may let its own heat out more easily; that is inferred here.
- Nothing of what a wind frees high up reaches our middle plane. In Mori and others it warms the heaviest disk at 1 AU from 106 to 146 K, and the others there by up to 12 K.
- Within some 0.5 AU gas over some 800 K may keep itself stirred, as it ionizes itself, and stay hot; the calm and the hot disk are then both possible, by what went before (Mori and others 2019, their sections 4.1 and 5.3). Ours is hot there only where light makes it so, once its infall has ended.
- The dust in the middle is stirred by 3·10^-4 ([dust](dust.md)), and the heat that would free there is left out, as the middle of Mori and others is calm. Freed through the depth it would hold 1 AU round a Sun at 160 K for 120 at a million years (24 disks, computed here).
- Gas and dust have one heat. The dust of the Flying Saucer darkens the clouds behind it as if at 5.5 K from 20 to 180 AU, half the heat of its gas, while a fit of its own light gives 9 K, the heat of the gas (Guilloteau and others 2025, their section 3.2 and table 1). Ours falls no lower than the 10 K of the cloud.
