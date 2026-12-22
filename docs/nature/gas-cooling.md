# How gas cools

Code: `packages/nature/src/quiet.ts` (`quietOf`, `litOf`, `opacityOf`), `opacities.ts` (`GAS_OPACITIES`), `adiabats.ts` (`HYDROGEN_ADIABATS`), `interior.ts` (`gaseous`, `settled`).
Tests: `packages/nature/test/interior.test.ts`.

## The still layer

- In a body wrapped in gas, above the gas that turns over, lies a still layer that heat crosses as light, laid from the top down. At each step the temperature, as a fourth power, rises by the less of two: what the light needs to pass and what the adiabat gives (derived here). The gas turns over for good from the last place where the light needs more, and follows the adiabat of that place from there. A still layer deeper than 1 GPa is cut there (chosen for play).
- What the light needs is the solution of Parmentier and Guillot (2014) for gas lit from above, with two opacities for its own light, one in lines and one between them, and three for starlight. The ratios of the five to the Rosseland mean, and how much of the light falls in lines, are those Parmentier and others (2015) fit to columns laid band by band at the metals of the Sun, their table 1, by the whole heat of the body. Starlight is spread over the whole body, as their equation 5 does (their μ of 1/√3).
- The Rosseland mean is that of gas without clouds at the metals of the Sun, read by pressure and temperature from table 3 of Freedman and others (2014). Below 75 K it is held at its value there, and above 300 bar it goes on along the slope of the table (chosen for play).
- The rows of the table of 2015 do not meet at 200, 300, 600, 1400 and 2000 K, where the width of a planet of 8 Earths would step by up to 2.5 percent (computed here). Neighbouring rows pass into each other from 5 percent under to 5 over such a heat (`MEETS`; chosen for play).

## Where it holds

- The table of 2015 is good to 10 percent of the temperature for pulls of 2.5 to 250 m/s² and whole heats of 100 to 3000 K (Parmentier and others 2015). Below about 190 K the ratio of means it gives falls under one, where it has no meaning, and the layer is taken as grey (`GREYEST`; derived here). Above 3000 K it is held at its value there (`HOTTEST`; chosen for play): bodies of gas close to very hot stars stand past it. Young planets of a few Earths, blown wide, pull by less than 2.5 m/s².
- At the own heat and pull of the profiles of Marley and others (2021), without a star, the gas is at one bar 2 to 10 percent cooler than theirs from 200 to 500 K, within 11 from 600 to 1200 K and 7 to 16 cooler at 1600 and 2000 K (computed here). No number is set on them.
- At the heats and pulls measured, Jupiter, Saturn, Uranus and Neptune have 158, 130, 82 and 80 K at one bar (computed here), where Parmentier and others (2015) find 163, 131, 85 and 77 with the same ratios. Their adiabat gives the layer's Jupiter 157 K, so the rest is likely the mean opacity: the table of 2014 here, a fit to older ones there. That is inferred, not tried.
- Against the giants themselves the layer is too cold: Jupiter as the model lays it has 156 K at one bar where 165 ± 5 K is measured, and Saturn 127 where 134 ± 4 is (Lindal 1992). The likely source is the metals of the Sun in the opacity: the air of Jupiter holds 2.4 times as many and that of Saturn 9 ([gas-bodies](gas-bodies.md)), and gas richer in them lets less heat through. That is inferred, not tried. No opacity is set on Jupiter to close it: that would warm every body in gas, and Uranus and Neptune, richer still, stand too warm as it is.

## Known wrong

- The table of adiabats has a seam at the 100 K where the table of Chabrier and Debras (2021) begins: near 4 bar an adiabat there grows with the pressure to the power 0.74. In a body with less than about 50 K from inside the deep gas can step by up to 1.4 percent in temperature as its pull changes. Along the adiabat with 400 K at 1000 bar the gas drifts in entropy by what 2.6 percent of its heat would give, against under 1 from 500 to 6000 K (computed here).
- A planet of 16 Earths, 0.3 of it gas, lit to 900 K, has one width of 65 Earths above 276 K from inside, and a second of 34 below, to which it falls at once (computed here). It weighs under 3 kg/m³ there, at a pull ten times less than the table of 2015 is made for. Of 36 planets of 2 to 16 Earths, 0.03 to 0.3 of gas and lit to 100, 400 and 900 K the other 35 narrow without a jump.
