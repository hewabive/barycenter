# Sea and salt

Owns: when a solid body has a sea, the share of its surface it covers, the land it leaves, its salt; the names a sea or its ice gives a body.
Not here: the water outside its rock `water.md`; vapor of water `vapor.md`; which bands keep open water and when ice opens `bands.md`, `ice.md`; runaway and steam `runaway.md`, `steam.md`; the heights of its surface `relief.md`; relief of a body on its map `../client.md`.
Comparisons, E1 to E4: `evidence/sea.md`. Counts: `../generated/census.md`, `sea`, `ocean`, `eyeball`, `frozen-sea`, `snowball`.
Code: `packages/nature/src/pour.ts` (`pouredOf`, `seaLaid`, `coverOf`, `keptAbove`, `earthFlooded`), `physics.ts` (`seaCover`, `liquidAt`, `classOf`), `skeleton.ts` (`bedOf`, `EARTH_BED`), `shaped.ts` (`laidOver`, `layWater`, `heldSea`), `heat.ts` (`riseOf`), `vapor.ts` (`freezingOf`, `activityOf`, `saltinessOf`).
Tests: `packages/nature/test/heat.test.ts`, `bands.test.ts`, `world.test.ts`; gate `solar` (`rows.ts`).

## Rules

### S1 When there is a sea (`seaCover`)

- A body not wrapped in gas and read with bands has one where they flood it and keep some of it open (S7). Read without, it has one when liquid water is left outside its rock after what stands in the air as vapor, 10^-5 (`DAMP_LEAST`) of its mass or more (unchecked), with a mean at which its brine is liquid (`liquidAt`).
- Its brine is liquid at or over its freezing point (S6), under 647 K (`CRITICAL`), above which water is never liquid, and with its vapor, its activity times that of water, no more than the air within 10^-4 (`SEA_ROUNDING`; chosen for play), so that it does not boil (Haberle and others 2001; Rivera-Valentín and others 2020).
- Each step of a past that holds a sea over a mean above freezing stands under at least the vapor of water at its ground, held by the tests within 10^-4 (chosen for play).
- Read without bands, it is poured onto the rock of a still lid (chosen for play), as nothing read then tells its plates. With bands (`bands.md`) the share a sea laid by S7 could cover is poured as in S3 (`seaLaid`), none past the runaway (`runaway.md`) or over 647 K, with the freezing of S6 for its ice and for its warmth the boiling at the pressure of the air over the activity of its water.
- The bands find where its water is open and when, and its name, its relief and its looks read them: open where some band keeps it all year; a frozen sea where none does but water stands under ice, unless 0.1 (`ICY_SHARE`) or more of its mass is water and none of it opens in any part of the year, whose ice is then its crust (chosen for play).

### S2 Names (`classOf`)

- Air over 3 mbar (`STEAMY_AIR`) that is half steam or more over ground above freezing: a steam world.
- A frozen sea with ice over 0.999 (`WHOLE_ICE`) of the body: a snowball world, else a frozen sea world. One that keeps a face to its star with open water and ice: an eyeball world. A sea that covers over 0.9: an ocean world, else a sea world. No sea and 0.5 (`MOSTLY_ICE`) or more under ice the year round, or 0.1 (`ICY_SHARE`) of its mass water below freezing: an ice world (chosen for play).

### S3 The pour (`pouredOf`)

- A sea lies by volume in the heights of its body (`relief.md`): the water outside the rock at 1048.7 kg/m³ (`POURED_DENSE`), the 1.4·10^21 kg (`EARTH_OCEAN`) the oceans of the Earth hold (Korenaga and others 2017) over the 1.335·10^18 m³ (`EARTH_BASINS`) of its basins in ETOPO1 (Eakins and Sharman 2010; derived here), fills the curve of heights from its deepest point up and covers the share below its level. The level is solved on the 51 heights of the curve, read straight between them.
- The curve is that of the rock, with plates or a still lid as the walk finds it (`relief.md`). Each band takes its land from the skeleton of the body at the share left dry (`skeleton.md`), so the bands hold that share by area.
- Every walked body takes the skeleton of its own seed, the Earths of the gate and the solar runs too. The Earth given as data, of the stub and the tests, lays the land of each row of ETOPO1 (`skeleton.md`) up to the first height over its dry share (`EARTH_BED`; E1).
- The 2617 m (`EARTH_LAYER`) the ocean of the Earth makes over its surface, poured on the curve of the Earth, floods 0.7097 of it (`earthFlooded`; derived here), where ETOPO1 has 0.709 (E1).
- In the walk a step pours its water only where it lies as a sea (S7, `laidOver`), so no sink reads a sea not laid (`carbon.md`, `weathering.md`).

### S4 More water than the ocean of the Earth (`keptAbove`)

- Published work is split on whether relief is held as water grows (E2). The model follows Cowan and Abbot (2014, section 2.4; chosen for play): continents keep the volume they have on the Earth and float, with water, granite, ocean crust and mantle of 1000, 2900, 3000 and 3300 kg/m³ (`ISOSTASY`) and ocean crust 6 km (`OCEAN_CRUST`) thick.
- A continent is 5.75 times as thick as the sea beside it is deep and 4.5 km more, 25.7 km on the Earth, where it covers the 0.290 the pour of S3 leaves (`earthFlooded`), and covers less as it thickens. It flows under its own weight beyond 70 km (`THICKEST_CRUST`), as the plateau of Tibet does, so the basins hold a sea at most 11.4 km deep (their equations 6 and 10); more water covers all.
- It holds for a body with plates whose water, laid under the pull of the Earth, is deeper than the Earth's. A still lid keeps the relief of its curve, with no ocean floor or continents to float.

### S5 A hotter mantle raises the sea (`riseOf`)

- Under plates a mantle hotter than the 1623 K (`EARTH_MANTLE`) of the Earth makes a thicker ocean crust that floats higher (Flament and others 2013): the shore stands 6 m (`SEA_RISING`) higher on the relief for each kelvin above it than the water alone puts it, that height going as one over the gravity; 5.4 to 6.2 m a kelvin in Flament and others (2013), derived here from 1450 to 1850 m over mantles 270 to 300 K hotter in the Archean, for continents grown early. A cooler mantle lowers nothing (chosen for play).
- They reckon this over an ocean the size of today's; here it comes on top of the larger sea of a younger mantle (`water.md` W7), and the extra water does not float the continents higher, as the shore is moved on the curve after the pour of S3 and S4.

### S6 Salt (`SEA_SALT`, `saltinessOf`, `freezingOf`, `activityOf`)

- A body is given 35 g of salt for every 965 g of water it gathers, the 35 g/kg of the sea now (Olson and others 2022), shared between its sea and the water in its rock. Liquid under 10^-12 (`FILM_LEAST`) of the water of a body is none, as rounding leaves it (derived here). Salt stays when water is lost, so a sea drying away grows briny, up to the 250.6 g/kg at which seawater meets ice and salt together at −36.2 °C (`EUTECTIC`; Vancoppenolle and others 2019), and lays down salt beyond.
- The freezing point follows the liquidus Vancoppenolle and others (2019) fit to seawater (`LIQUIDUS`), −1.98 °C at 35 g/kg, where Fofonoff and Millard (1983) give −1.92 °C; the activity of water follows from it by the heat of melting, 0.981 at 35 g/kg.

### S7 Where its water lies (`layWater`, `settledOf`, `laid`)

- Water outside the rock lies as a sea or as ice where it keeps (`ice.md`): one state for the whole body, as a sea poured by volume has one level (S3). Each step carries it, and it changes only at these events, not at a pressure of the air:
  - Steam rains out: the step before had 611 Pa or more of steam, the vapor of water at its freezing, over ground at 273.15 K or more, this step past no runaway (`runaway.md`); steam that condenses on ground between freezing and boiling is liquid (Haberle and others 2001).
  - Ice melts beyond its caps: more water than the caps of `ice.md` hold, or ice over the whole body, under air of at least the triple point of its brine, its activity times the vapor of water at its freezing (S6), 611 Pa fresh and 519 at 35 g/kg, with its warmest band at that freezing or above, read with the ice where it lay the step before: in its caps or over the whole body. Under less, melt boils away (Ingersoll 1970) or freezes under its own crust (Hecht 2002).
  - The sea freezes through: no band keeps liquid, and as ice over its share it is no deeper than 651 W/m (`ICE_CONDUCT`) times the logarithm of its freezing over its warmest band of sea, over the heat of its inside (Turbet and Forget 2019, equation 2).
    - It holds no carbon and weathers no floor ([carbon](carbon.md) C8), as sea ice keeps out salt and gas.
    - If its ice moves (`capsOf`, `ice.md`), the sea leaves for its caps, read with no past ([bands](bands.md)), baring what it sealed as it goes ([frost](frost.md)): Turbet and Forget (2019) find a cold sea on Mars frozen through within 10^4 years and its ice on the cold ground in about 10^5 Mars years, Kreslavsky and Head (2002) one 0.5 km deep in 2000 to 7500 years and 10^5 to 10^6. Ice that does not move stays in its basins.
    - A veneer over the ice, which slows its loss to 10 cm in a million years under a metre (Kreslavsky and Head 2002), is not followed.
  - The sea is lost: a step floods nothing, by escape, steam, rock or clathrate.
- A melt, a freezing through or thaw, and a frozen sea's opening, read within 0.05 K of their edge (`MARGIN`; chosen for play, 5 times the 0.01 K of `band-heat.md`), keep the state the last step left, so a solve's last digit turns none.
- A body read with no past, or the first step of a walk, lays a sea where that read keeps liquid in some band, the rain-out of its birth, each edge taken as it falls; bodies born icy too.
- A step is cut at its event (`heat.md`): it takes one, then only the loss, and the rest the next. It keeps one only where its new state holds (chosen for play): a melted sea floods some band, a sea frozen through keeps none liquid, a thawed one does. Else it stays, by [carbon](carbon.md) C8: a sea does not freeze through where the carbon it gives up opens it again; a leaving stops where what it bares melts the ice back ([frost](frost.md)).

## How close is close enough

The land of an Earth through its past lies within what published models give, whose schools differ on why the Archean was flooded (E3): 0 to 0.16 of its surface 3.5 billion years ago, 0 to 0.22 at 3.0, 0.032 to 0.305 at 2.5 and 0.076 to 0.323 at 2.0, the least from Flament and others (2013, figure 8), whose hot crust keeps the continents low, the most from the reference cases of Korenaga and others (2017, figures 4 and 5), whose continental mantle grows lighter into the past, and Rosas and Korenaga (2021, figure 4) between.

In `heat.test.ts`, "a cooling mantle takes back": 1.35 to 1.75 times the sea of now 2.5 billion years ago, land under 0.07 3.5 billion years ago, at most 0.22 at 3.0, 0.035 to 0.3 at 2.5, 0.076 to 0.323 at 2.0, 0.25 to 0.33 now; the sea 1450 to 1850 m up over a mantle 285 K hotter (Flament and others 2013); to do (#77): at most the 0.059 and 0.085 of Flament and others with the relief and ocean of today at 3.0 and 2.0.

In `bands.test.ts`, "salt lowers": −1.98 °C within 0.02 and 0.981 within 0.002 at 35 g/kg, 0.6 to 0.7 at 250 g/kg, the eutectic beyond.

In `world.test.ts`: no body it reads has a sea over 647 K. Cover of the Earth with more or less water (E1), land of other bodies: none.

## Known wrong

- The land a sea leaves follows the rise of Flament and others (2013), 6 m a kelvin (S5). Korenaga and others (2017) have the same lift of a hotter ocean crust and offset it by a continental mantle that grows lighter into the past to 2.5 billion years ago (their equation 3.11), a clock fitted to the Earth's cratons that no published form gives for other bodies.
## Left out

- The flat, weak continents of a hotter crust that Flament and others (2013) and Rey and others (2024) add, which keeps more land in the Archean here (E3).
- Salt laid down on continents (E4), the salt of a frozen sea, whose ice is taken as thin beside the water under it (chosen for play).
