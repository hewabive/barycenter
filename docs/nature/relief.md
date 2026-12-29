# Relief

Owns: the heights of the surface of a solid body, by the share of its area above each, about its mean radius; the kind of its top.
Not here: how much of the surface a sea covers `sea.md`; the heights of each band and where the continents lie `skeleton.md`; where each height lies and how it is drawn `../view/maps.md`; craters `impacts.md`.
Code: `packages/nature/src/heights.ts` (`heightsOf`, `topOf`, `laidOf`, `platedOf`, `spreadOf`), `physics.ts` (`HYPSOMETRY`).
Tests: `packages/nature/test/relief.test.ts`.

## Rules

- The heights stand at 51 fixed shares of the area above them (`HEIGHT_SHARES`), from 0 to 1, so the rank of a point among the points of a map gives its height. They follow from what the core holds at each step of a body's past: its mass and radius, its water, its open sea, its plates, the share of its continents, the share of its heat that melt carries up and the ice over a sea under its ground.
- The kind of top:
  - rock, where the water outside the rock, laid evenly as water at 1048.7 kg/m³ if a sea is open, the mass of the Earth's ocean over the volume of its basins (`POURED_DENSE`, [sea](sea.md) S3; derived here), and as ice if not, is thinner than the height the rock reaches above its mean; with plates where the core gives it plates ([sea](sea.md)), else a still lid;
  - ice, on a body of one mix of rock and ice;
  - otherwise a sea where the core opens one, ice over a sea where one lies under the ice ([ice-shells](ice-shells.md)), and cold ice where none does.
- Rock with plates takes the heights of the Earth by the top of its ice (Eakins and Sharman 2012), stretched as one over the pull (Cowan and Abbot 2014, their equations 6 and 11). The share of continents is given apart: 0.425 for the Earth (`EARTH_CONTINENTS`), its land down to the foot of its slope (Korenaga and others 2017, their equation 3.12). Another share stretches the continents and the basins each along the area and keeps their heights, as Korenaga and others (2017) adjust the Earth's through time. Melt does not smooth it.
- Rock without plates and ice have one level: a normal curve about the mean whose ends stand at 4.5 times its standard deviation σ (`SPREAD_ENDS`). The 2.5 to 97.5 percent range of every measured body below is 3.5 to 4.2 σ, against 3.92 for a normal curve, and the whole range is 7.5 to 10.5 σ, 9.1 on the median, on the Moon, Mercury, Mars, Titan, Pluto and Charon (a check against those bodies).
- σ is c Y/(ρg): relief held by the strength of the crust and floating on what lies under it stands as one over the pull g (Weisskopf 1975; Melosh 2011, his equation 3.17; Guimond and others 2022, their equation 21).
  - For rock Y is 100 MPa and ρ is 2700 kg/m³ (Guimond and others 2022), and c is 0.159 (`ROCK_HELD`), the geometric mean of the measured σg of Mercury, Venus, the Moon and Mars over Y/ρ (a check against those bodies). The ends then stand at 0.36 of the height 2Y/(ρg) at which rock yields, so no peak passes it.
  - For ice Y is 1 MPa, the cohesion of cold ice (Dombard and McKinnon 2006), ρ is 930 kg/m³ as over a sea ([ice-shells](ice-shells.md)), and c is 0.71 (`ICE_HELD`), the geometric mean over Pluto and Charon, both cold (a check against those bodies).
  - The two c differ 4.5 times. A common one, their geometric mean over the six bodies, leaves Mercury and the Moon 2.6 times too rough and Pluto and Charon 2.8 and 2.6 times too smooth, beyond the bounds below.
- The relief that the stirring mantle holds under a still lid goes as the mass to the power −0.5 and is a lower bound of the whole: it holds 0.3 oceans on an Earth, where the relief of Venus, the Earth and Mars holds 2.9 to 3.4 (Guimond and others 2022, their equation 5). With the mantles of the model it gives 0.15 to 0.9 km on the four rocky bodies above, 1.1 to 6 times below their measured σ (computed here). So the law is that of strength.
- Melt that carries heat up buries relief under level plains: σ of rock without plates falls as 1 − p, p being the share of the heat that lava new from the mantle carries (chosen for play; a check against Io below). Crust that melts again lies under the ground ([rock-lid](rock-lid.md)) and buries nothing.
- Ice over a sea floats: its heights stay within 0.07 of the thickness of the ice above them, one less the ratio of ice to water, the share by which the thickness of a shell shows as relief (Nimmo and others 2007, their section 2). That is about 1 km under 15 km of ice, as the highest domes of Europa (Daubar and others 2024). As heat flow thins the ice over a sea ([tide-heat](tide-heat.md)), more heat makes a smoother shell.
- Cold ice with no sea under it has no law of its own for heat: at 70 K, even 150 mW/m² relaxes a crater 24 km wide by less than 3 percent in 2 billion years (Bland and others 2012), and heat that softens ice deeper comes with a sea.
- A sea above the highest rock leaves the surface level: every height is 0.

## The Solar System

The run R0 at 4567 million years ([solar-runs](solar-runs.md)) against measured bodies, σ and the 2.5 to 97.5 percent range in km (the model computed here; the test holds it to the bounds below).

| Body      | Made   | σ    | Measured | Range | Measured |
| --------- | ------ | ---- | -------- | ----- | -------- |
| Earth     | plates | 2.52 | 2.52     | 8.08  | 8.08     |
| Venus     | lid    | 0.65 | 0.91     | 2.52  | 3.85     |
| Mercury   | lid    | 1.58 | 1.0      | 6.16  | 3.90     |
| Moon      | lid    | 3.60 | 2.33     | 14.0  | 9.1      |
| Mars      | lid    | 1.56 | 2.85     | 6.08  | 10.1     |
| Io        | lid    | 0.33 |          | 1.30  |          |
| Europa    | shell  | 0.58 | 0.32     | 2.25  |          |
| Ganymede  | shell  | 0.52 |          | 2.03  |          |
| Callisto  | shell  | 0.61 |          | 2.36  |          |
| Titan     | shell  | 0.54 | 0.26     | 2.10  | 0.99     |
| Enceladus | ice    | 6.79 | 0.53     | 26.5  | 2.08     |
| Triton    | shell  | 1.01 | 0.34     | 3.93  | 1.32     |
| Pluto     | shell  | 1.20 | 1.29     | 4.67  | 5.18     |
| Charon    | ice    | 2.45 | 2.53     | 9.56  | 9.75     |

- How each is measured:
  - the Earth by its table (Eakins and Sharman 2012);
  - Venus read off its histogram, σ a lower bound (Ford and Pettengill 1992, their figure 2a);
  - Mercury on its northern half (Zuber and others 2012);
  - the Moon, σ summed from its spectrum to degree 1000 (Smith and others 2017, their figure 5), its range read off the hypsograms of Melosh (2011, his figure 2.3);
  - Mars read off its histogram, with two levels (Smith and others 1999, their figure 5A);
  - Titan on 11 percent of its surface (Lorenz and others 2013);
  - Pluto and Charon on 40 to 46 percent (Schenk and others 2018a, 2018b);
  - Triton and Enceladus read off their hypsograms (Schenk and others 2021, their figure 33);
  - Europa, σ of its shape less the long waves (Nimmo and others 2007).
- Io: its plains are level at the scale of kilometres and 3 percent of its area is mountains 6.3 km high on average (Schenk and others 2001); the model's height above 97.5 percent of its area, 0.65 km, lies below them.
- Ganymede and Callisto have no measured global spread; their deepest craters are 1.4 and 1.7 km (Schenk 2002).
- Mars is dry in the run, so its rock has no plates and one level, where it is measured with two.
- Enceladus is made as another kind: one mix of rock and ice with no sea under it, where it has a sea under its ice (Thomas and others 2016).

## How close is close enough

- σ and the range within a factor of the measured, by kind (a check against the bodies above; wide while the model is young):
  - plates 1.05, as the Earth is its input;
  - rock without plates 2: the measured σg of the four spans 2.9 times, which one level for each pull meets no closer than 1.7 times;
  - ice and ice over a sea 3.5: the measured σg of Pluto and Triton differ 3.0 times, where the core holds them alike in pull, heat flow and ice over a sea.

## Known wrong

- Ice over a sea is 1.8 to 3.0 times rougher than measured on Europa, Titan and Triton: the core holds no erosion and no burial of relief under the sediment of rain, and no age of a surface, which on Triton is 10 to 100 million years (Schenk and others 2021).
- Rock without plates takes one level for each pull, between bodies that differ: the Moon and Mercury stand 1.6 times rougher than measured, Venus and Mars 1.4 and 1.8 times smoother. What built each relief, impacts on an old crust or volcanoes over a live mantle, is not held.
- Io keeps no mountains: 1 − p lowers all of its relief, where 3 percent of its area stands 6.3 km high on average and up to 17.5 km (Schenk and others 2001).
