# The heat of a disk of gas

The heat and height in the middle of the gas of a young disk, from its star, its own fall and its cloud. What its star gives is in [disk-light](disk-light.md), the rest of its gas in [disk-gas](disk-gas.md).
Code: `packages/nature/src/midplane.ts` (`warmthOf`, `midHeatOf`, `SHONE`), `nebula.ts` (`heightOf`).
Tests: `packages/nature/test/midplane.test.ts`.

## Its heat

- The fourth power of its heat is the sum of five: what its own fall frees under the cover of its dust, the same freed by gas too thin to hold it, the light its star sends down to its middle and onto its inner wall, and the 10 K of its cloud (Emsenhuber and others 2021a, their equations 3 to 5). It is solved for each cell by the gas that lies there (`midHeatOf`), to a thousandth, which no digit read here shows.
- **Its star** warms it by its small dust, which stops the light over it ([disk-light](disk-light.md)). Once its cloud has fallen in that is nearly all its heat, but where it is heavy enough to stir itself.
- **Its fall.** Gas stirred through its whole depth frees 9/4 of its surface times its viscosity times the square of its turn, and 3/16 of its depth holds that heat in. So it is warmed only while its cloud falls in or where it is heavy enough to stir itself, by what these stir it over its drive ([disk-birth](disk-birth.md)).
- What the drive itself frees does not warm its middle (`DRIVE.warming`, 0). In a disk that a magnetic wind drives, currents free that heat several heights up, whence it leaves (Mori and others 2019, their abstract and table 2).
- The shocks of a heavy disk are taken to free their heat through its depth, as Kratter and Lodato (2016, their equations 37 to 39) let the heat of its fall spread from the middle. At what height they free it no work held here says, so that is our reading.
- Its dust is as opaque as Liu and others (2019a, their section 2.1.2) take it for small grains, 0.01 cm²/g times the heat, by the metals of its cloud. Then its depth times its viscosity hangs on no heat, and its fall alone gives 293 K at 1 AU when it passes on 10^-8 Suns a year at a viscosity of 10^-2, where they have 280 (their equation 9).
- Past the heat at which the opacity of evaporating metal grains, 2·10^81 ρ T^-24 cm²/g (Bell and Lin 1994, their appendix A), falls under that of the grains, the gas is warmed through it instead, ρ the density in its middle. Its dust is then the hundredth at which NGPPS takes these opacities (their section 3.2.1). Those grains go at 900 to 1000 K, some 400 K under the 1314 to 1343 K at which [birth-cloud](birth-cloud.md) condenses rock.
- Molecules, which set the opacity above about 1600 K and thin the disk, are left out, the evaporating grains carried on (chosen for play).
- Near its inner edge the gas thins, and with it the heat its fall frees. So just outside the edge a disk warmed by its fall is hotter farther out.
- One term of theirs is left out: the light that passes through the middle itself (their equation 6), which counts within 0.0006 and 0.002 of the inner edge at 10^-8 and 10^-9 Suns a year (computed here), and once the gas near the star is gone, when only the envelope of a planet takes it ([envelope-loss](envelope-loss.md)).
- Gas too thin to hold its own heat would have 9 K at 1 AU round a Sun however little of it lies there, and 28 at 0.05, if it were stirred by 2.2·10^-3 through its depth (computed here), as that frees as much for each kilogram.

## Checks

- The disks whose heat is measured are in [disk-light](disk-light.md). Close enough is half again, the gap between a disk that lets its own heat through and one that is opaque to it, which no law of this kind follows.
- Around a young Sun with the rates, light and viscosity of the disks of Bitsch and others (2015a, their figure 5), and with no edge, as their gas flows alike at every distance, its height at 1 to 40 AU is 0.88 to 1.26 times theirs. It has none of their bumps, nor the shadow behind them. Their fits hold one star, whose light is set by its rate, so they are not used.
- Ten disks of Mori and others (2019, their table 2), calm in the middle and driven by a wind, beside ours of the same gas; four of them (tested, computed here):

| AU  | gas, g/cm² | Suns a year | by friction in the middle, K: ours, theirs | by light and what the wind frees: ours, theirs |
| --- | ---------- | ----------- | ------------------------------------------ | ---------------------------------------------- |
| 0.5 | 4808       | 2.1·10^-7   | 941, 793                                   | 177, 184                                       |
| 1   | 1700       | 1.4·10^-7   | 389, 330                                   | 124, 117                                       |
| 1   | 17 000     | 8.2·10^-7   | 1083, 911                                  | 130, 146                                       |
| 2   | 601        | 9.6·10^-8   | 163, 140                                   | 88, 81                                         |

- So at their rates and grains our friction would heat the middle 1.1 to 1.2 times as much as theirs, and without it ours is 0.89 to 1.21 times as warm as theirs. Close enough is half again.
- Round a Sun of the middle draw water freezes, at 170 K, past 8.5 AU at 0.2 million years, 2.4 at 0.44 and 0.9, 0.6 and 0.5 AU at 1, 2 and 3 (48 disks, computed here). By light alone 1 AU grows so cold before the Sun is a million years old, so its rocky planets formed before that or nearer to it (Mori and others 2019, their section 5.3).
- Rock from near 2 AU in the Solar System is nearly dry and rock from 2.5 to 4 holds up to a tenth of water (Morbidelli and others 2000), and the parents of the dry rock formed at 2 to 3 million years (Bitsch and others 2015a, their section 6.3).
- Around a Sun of the Sun's light whose stirring warms it and passes on 10^-8 Suns a year, its edge at 4.7 days, it is 1250 K at 1.1 times its inner edge, its height 0.017, and 1320 K at 1.5 times. Ogihara and others (2010) take 1250 K at 0.05 AU and no more than about 1400 K, where silicates sublimate and the disk turns thin.
- NGPPS shows 860 to 1300 K at its own edge of 0.091 AU, less the older the disk, its heat then least just outside the edge and rising outward to 1.4 times it (Emsenhuber and others 2021a, their figure 3, read from its lines). There close enough is a fifth in heat, the spread of those two.

## Known wrong

- **The heat does not follow the dust that is there.** The gas is as opaque as if all its dust stayed small. While the cloud falls in that weighs. Were it as opaque as the grains that lie there, by their size and amount (Xu 2022, figure 1, by eye), the middle would have 329 K for 811 at 3 AU at 0.1 million years and 234 for 475 at 5. Water ice would begin at 8.5 AU for 12.8, and at 1.7 for 2.8 at 0.44 million years (24 stars of 0.7 to 1.3 Suns, computed here).
- Even for small grains the law is high where it is hot: 8 cm²/g at 800 K, where Bell and Lin (1994, their appendix A) have 2.8. That alone would leave 605 K at 3 AU (computed here).
- The light of young disks does not decide it, as dust hides the middle. Twelve in Classes 0 and I seen at 1.3 and 3 mm (Maureira and others 2026, their tables 1, F.1 and F.2) shine at 5 AU as 1.25 and 1.35 times the heat that their light alone would give ours. Ours of Class 0 shine as 0.79 and 0.65 times it by our grains and 1.08 and 1.07 by carbon, and up to 0.1 less were the gas less opaque, though the heat of the middle then halves (36 disks, computed here).
- Once the cloud is in, the friction is freed high up and the depth of the dust hardly heats the middle. Why the light it takes does not follow its small dust stands in [disk-light](disk-light.md).
- Nothing of what a wind frees high up reaches our middle plane. In Mori and others it warms the heaviest disk at 1 AU from 106 to 146 K, and the others there by up to 12 K.
- Within some 0.5 AU gas over some 800 K may keep itself stirred, as it ionizes itself, and stay hot; the calm and the hot disk are then both possible, by what went before (Mori and others 2019, their sections 4.1 and 5.3). Ours is hot there only where light makes it so, once its infall has ended.
- The dust in the middle is stirred by 3·10^-4 ([dust](dust.md)), and the heat that would free there is left out, as the middle of Mori and others is calm. Freed through the depth it would hold 1 AU round a Sun at 356 K for 162 at a million years (20 disks, computed here).
- Heat does not pass along the radius, neither as radiation nor with the gas, as both do in Bell and Lin (1994, their equation 5). While the cloud falls in, radiation would give or take some 0.1 of the fourth power of the heat where the gas nears 900 K, 0.5 to 3 AU out round 0.2 Suns and 3 to 10 round two, and at one place 0.64, which is 13 percent in heat; the flow at most 0.06 (4 to 6 disks of each mass, computed here).
- Once the cloud is in, the gas that the magnetic wind draws inward would bring its cold along if it flowed in the middle: up to 13 times the fourth power of the heat inside 0.5 AU round a Sun at 0.6 million years by their equation, as light takes some ten thousand years to warm gas as deep as that (computed here). Theirs is gas stirred through its depth, squeezed by its surface alone and not by its height. At what height the gas of such a wind flows no work held here tells, so nothing is taken.
