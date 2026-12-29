# Skeleton

Owns: where the continents of a body with plates lie at any age, the large relief of a still lid, and from them the heights of each row of latitude.
Not here: the heights of the whole body and the kind of its top `relief.md`; the bands `bands.md`; the sea poured into them `sea.md`; the map drawn from it `../view/maps.md`.
Code: `packages/nature/src/skeleton.ts` (`skeletonOf`, `bedOf`, `continentsOf`, `lowOf`, `lensOf`).
Tests: `packages/nature/test/skeleton.test.ts`.

## Rules

- The skeleton hangs on the seed of a body (`skeletonSeedOf`) and its age alone, so it is the same at any step, order or age of reading, and changes with age without a jump.
- The skeleton stands on 360 fixed rows of 0.5° of latitude (`ROW_DEGREES`) about the spin axis, or for a body held by its star about a fixed point of its equator (`poleOf`; chosen for play). Each row holds the share of its area above each of the 51 heights of the whole body ([relief](relief.md)), the rows adding up by area to the whole at each height and straight between heights. A body that becomes held turns its rows and their land. Ice, ice over a sea and a sea keep every row on the whole body's heights.
- Each band of [bands](bands.md) gathers the rows by the area they share (`ROW_LINKS`). Rows of 0.5° miss an Earth's crust in no band of 2.5° by 0.004 against rows of 0.1°, rows of 1° the polar band by 0.054 (computed here, 8 seeds).

### Plates

- The share of continents ([relief](relief.md), 0.425 for the Earth) is cut into 6 continents (`CONTINENTS`), each a round cap, the area of each next 0.7 (`CONTINENT_RATIO`) of the last, as the six largest masses of the Earth's land at sea level, cut at Suez and Panama, hold 0.337, 0.198, 0.140, 0.120, 0.093 and 0.051 of it, a series falling by 0.71 on the mean (Amante and Eakins 2009, computed here; a check against the Earth).
- The continents gather into a supercontinent, hold, break up and gather again (Mitchell and others 2021):
  - a cycle lasts 400 to 800 million years and a supercontinent holds 100 to 300 of them (Mitchell and others 2021). Each cycle draws its hold from 100 to 300 and its time apart from 300 to 500 (chosen for play within the bounds of the work);
  - a supercontinent gathers on the equator, where true polar wander brings it, and the next 90° away along it, in the girdle of subduction that rings the last (Mitchell and others 2012; Mitchell and others 2021, orthoversion), east or west by a draw;
  - gathered, the largest lies on the centre and the others touch it around it, none overlapping. They come to it along the girdle, which runs through the poles, so a supercontinent reaches far toward them, as Pangaea stretched from the South Pole to 60° N and more, narrow in longitude (Marcilly and others 2021);
  - at breakup the largest continent moves by up to 20° (chosen for play; Africa, the core of Pangaea, lies 11° from its centre today);
  - each other moves straight out to the girdle, 70 to 120° from the centre (`GIRDLE`), none overlapping: Eurasia, the two Americas, Antarctica and Australia lie 76, 103, 71, 88 and 120.5° from the centre of Pangaea, at 0° N 10° E (Mitchell and others 2012), today (Amante and Eakins 2009, computed here; a check against the Earth);
  - halfway through the time apart all turn along the girdle toward their places at the next centre, as Australia went out to the girdle around Pangaea and turned north along it (Mitchell and others 2012): the largest to the centre, each other to the place on the side it comes from;
  - each leg runs at a steady rate, so a continent never jumps;
  - the continents lie where they would for the Earth's share, and another share widens or narrows each cap about its place, so a share that changes with age moves none of them.
- Each row takes the share of its area the caps cover, scaled so that the rows hold the share of continents and none more than whole. In each row the crust takes the heights of the whole body above the foot of the continents, the basins those below, each by its share of the row.

### Still lid

- A still lid lays the large relief of degrees 1 to 4 of its field over the rest. They hold 0.559 of the variance, the mean of Mercury, the Moon, Venus and Mars, split among the degrees as the mean of the four (`LOW_DEGREES`, the table below).
- Each degree l is a sum of 2l + 1 waves about axes drawn from the seed, scaled to its share by the addition theorem; the rest of the variance has no place. Each row takes the mean and spread of the field from 9 points round it, the fewest exact to degree 4, so a row where it stands high holds more high ground.
- The field holds still through time: the plains of the north of Mars were laid early in its history over its old cratered south (Smith and others 1999), and degrees 1 to 4 of the Moon, which dominate its shape, are mostly the region of Procellarum and the basin of South Pole–Aitken (Smith and others 2017, their figure 5).

## Checks

The model for an Earth, read every 1 to 25 million years over 4.5 billion years from 40 seeds (computed here; the test holds each to the bounds below). A supercontinent is a group of touching continents that holds 75 percent of the crust (Mitchell and others 2021) for at least 50 million years.

| Check                                | Model                    | Measured               |
| ------------------------------------ | ------------------------ | ---------------------- |
| years between gatherings, mean       | 600 million              | about 600 million      |
| years between gatherings, 5 to 95 %  | 414 to 818 million       | 400 to 800 million     |
| years held still, mean (5 to 95 %)   | 195 (107 to 293) million | 100 to 300 million     |
| speed of a moving continent, mean    | 2.1 cm/yr                | 3.2 cm/yr              |
| fastest continent                    | 7.6 cm/yr                | about 10 cm/yr at most |
| six continents, share of the largest | 0.340                    | 0.359                  |

- How each is measured:
  - the cycle by hafnium in zircon, and the holds of Columbia, Rodinia and Pangaea, from 320 to 180 million years ago for the last (Mitchell and others 2021), or to 200 (Müller and others 2022). Touching continents stay grouped 307 million years on the mean, as gathering and breakup overlap the hold (Mitchell and others 2021);
  - speeds: the root mean square speed of plates more than half continent, 3.18 cm/yr on the mean and 2.80 on the median over the last 200 million years, none above about 10 (Zahirovic and others 2015). With true polar wander kept, continents ran 7 cm/yr from 410 to 251 million years ago (Young and others 2019);
  - continents: their share of the land, renormalized over the six (Amante and Eakins 2009, computed here).
- The Earth today by row (`EARTH_LAND_ROWS`; Amante and Eakins 2009, computed here), 0.290 in all, as a check of shape only, in 18 bands of equal area against the model at 0.29 of land, 40 seeds every 25 million years:
  - the spread of land among the bands, 0.164, above 96.3 percent of the model's states (5 to 95 percent: 0.063 to 0.161);
  - the two polar bands, 0.477 on the mean, above 52 percent (0.289 to 0.619);
  - the six bands within 19.5° of the equator, 0.237, above 63 percent (0.167 to 0.299).
- The Phanerozoic by belts of 10°: land and shelf on 14 maps from the Late Cambrian to the Miocene, their mean (Parrish 1985, his table 2), against the model's means over 500 million years; land above the sea over the last 520 million years, its mean latitude from 270 to 110 (Marcilly and others 2021), against its states at 0.29 of land; 10 seeds every 10 million years, 5 to 95 percent:

| Share                         | Model, means   | Parrish 1985 | Model, states  | Marcilly and others 2021            |
| ----------------------------- | -------------- | ------------ | -------------- | ----------------------------------- |
| within 10° of the equator     | 0.101 to 0.182 | 0.155        | 0.119 to 0.218 | 0.08 to 0.23, 0.12 to 0.16 Mesozoic |
| 40 to 50°, north and south    | 0.097 to 0.150 | 0.135        | 0.059 to 0.152 | up to 0.22                          |
| beyond 60°                    | 0.153 to 0.273 | 0.179        | 0.137 to 0.329 |                                     |
| mean latitude, north or south | 33.9° to 42.8° | 36.4°        | 31.8° to 44.3° | 35° to 41°                          |

- Gathered, the model holds 0.130, 0.129 and 0.208 in the three belts, at 38.5° on the mean; Pangaea in the Late Permian 0.095, 0.158 and 0.216, at 40.5° (Parrish 1985).
- Lids, the share of the variance of heights in each degree, computed here from each spectrum:

| Body    | Data                                  | 1     | 2     | 3     | 4     | 1 to 4 |
| ------- | ------------------------------------- | ----- | ----- | ----- | ----- | ------ |
| Mercury | to degree 150 (Smith 2016)            | 0.006 | 0.355 | 0.075 | 0.045 | 0.481  |
| Moon    | to degree 720 (Neumann 2011)          | 0.231 | 0.221 | 0.131 | 0.072 | 0.655  |
| Venus   | to degree 360 (Rappaport 1997)        | 0.027 | 0.061 | 0.161 | 0.094 | 0.342  |
| Mars    | grid at 0.25° (Smith and others 2003) | 0.432 | 0.173 | 0.115 | 0.037 | 0.757  |
| Model   | every lid                             | 0.174 | 0.203 | 0.121 | 0.062 | 0.559  |

- σ from each spectrum is 0.98, 2.33, 0.96 and 2.90 km, as measured in [relief](relief.md). The south of Mercury rests on 359 radio occultations (Smith 2016), so its low degrees are the least sure of the four.

## How close is close enough

- The cycle: the mean time between gatherings within 100 million years of 600, and 80 percent of them within 400 to 800; cycles of mantle convection with continents are irregular (Rolf and others 2014), so the mean is held and not each.
- The hold, the years all continents stand still: its mean within 100 to 300 million years (Mitchell and others 2021).
- Speed: the mean of a moving continent within a factor 2 of 3.18 cm/yr, as another frame finds twice that (Young and others 2019); none above 10 cm/yr, the most plates more than half continent reached (Zahirovic and others 2015).
- The Phanerozoic: the mean of the 14 maps within 5 to 95 percent of the model's means over 500 million years, as they sample one cycle of one Earth (Parrish 1985); a single map is not held.
- The six continents: each within 20 percent of its measured share, as one ratio meets the six no closer.
- The Earth today: between 1 and 99 percent of the model's states, as today is one draw of its cycle.
- Lids: the share of degrees 1 to 4 within the span of the four bodies, 0.34 to 0.76, as one share stands for all.

## Left out

- Every body with plates runs the Earth's cycle in the Earth's times, whatever its size and heat: the time between gatherings goes inversely as the speed of plates (Korenaga 2006), and the core holds no speed of plates.
- The cycle runs from the birth of a body, where the Earth's record of supercontinents begins about 2.4 billion years ago (Mitchell and others 2021).
- Continents neither grow nor split: the share of continents is an input and the six keep their sizes through every cycle.

## Known wrong

- Single states of the Earth reach beyond the model's, as a supercontinent's centre never leaves the equator and the model has no true polar wander, which swung Gondwana across latitudes in the early Palaeozoic (Mitchell and others 2012):
  - within 10° of the equator the Earth held 0.07 to 0.40 of its land on the 14 maps (Parrish 1985) and 8 to 23 percent (Marcilly and others 2021), the model 0.108 to 0.288 in any state;
  - in the Silurian it held 0.13 of its land in the north (Parrish 1985), nearly all continents lying in the south (Marcilly and others 2021), and the model never less than 0.23.
- Every lid splits its low relief among the degrees alike, where Mars holds most of it in degree 1, Mercury in degree 2 and Venus in degrees 3 and 4 (the table above).
