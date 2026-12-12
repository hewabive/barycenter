# Sea and salt

Owns: when a solid body has a sea, the share of its surface it covers, the land it leaves, its salt; the names a sea or its ice gives a body.
Not here: the water outside its rock `water.md`; vapor of water `vapor.md`; which bands keep open water and when ice opens `bands.md`, `ice.md`; runaway and steam `runaway.md`, `steam.md`; relief of a body on its map `../client.md`.
Comparisons, E1 to E4: `evidence/sea.md`. Counts: `../generated/census.md`, `sea`, `ocean`, `eyeball`, `frozen-sea`, `snowball`.
Code: `packages/nature/src/physics.ts` (`seaCover`, `coverOf`, `basinsCover`, `keptAbove`, `landAbove`, `classOf`), `heat.ts` (`riseOf`), `bands.ts` (`freezingOf`, `activityOf`, `saltinessOf`).
Tests: `packages/nature/test/heat.test.ts`, `bands.test.ts`, `world.test.ts`; gate `solar` (`rows.ts`).

## Rules

### S1 When there is a sea (`seaCover`)

- A body not wrapped in gas has one when liquid water is left outside its rock after what stands in the air as vapor, 10^-5 (`DAMP_LEAST`) of its mass or more (unchecked), under 10 mbar (`TRIPLE_AIR`) of air or more, between 273 K (`MELTING`) and 647 (`CRITICAL`), above which water is no liquid at any pressure. Below it the steam over the sea is as dense as the water there boils at, so the sea does not boil away.
- This is the sea of the whole body, by its mean temperature. With bands (`bands.md`) the share a sea could cover is the same, none once the light is past the runaway (`runaway.md`) or the mean is over 647 K, with the freezing point of S6 for its ice; they find where its water is open and when, and its name, its relief and its looks read them: open where some band keeps it all year; a frozen sea where none does but water stands under ice, unless 0.1 (`ICY_SHARE`) or more of its mass is water, whose ice is then its crust (chosen for play).

### S2 Names (`classOf`)

- Air over 3 mbar (`STEAMY_AIR`) that is half steam or more over ground above freezing: a steam world.
- A frozen sea with ice over 0.999 (`WHOLE_ICE`) of the body: a snowball world, else a frozen sea world. One that keeps a face to its star with open water and ice: an eyeball world. A sea that covers over 0.9: an ocean world, else a sea world. No sea and 0.5 (`MOSTLY_ICE`) or more under ice the year round, or 0.1 (`ICY_SHARE`) of its mass water below freezing: an ice world (chosen for play).

### S3 Cover of the basins of the Earth (`basinsCover`, `HYPSOMETRY`)

- A sea covers the share of the surface that the water outside the rock would flood in the basins of the Earth, deepened by the gravity of the Earth over that of the body. Every depth goes as one over the gravity, as the thickest crust and deepest basins do in Cowan and Abbot (2014), who take that from Kite and others (2009).
- The share of the surface of the Earth above each height is that of ETOPO1 by the top of its ice (Eakins and Sharman 2012), kept at 49 heights so that the share it floods stays within 0.003 of the full table. Water fills the basins at the 1.4·10^21 kg (`EARTH_OCEAN`) the oceans of the Earth hold (Korenaga and others 2017) in the 1.335·10^18 m³ (`EARTH_BASINS`) of ETOPO1 (Eakins and Sharman 2010).

### S4 More water than the ocean of the Earth (`keptAbove`)

- Published work is split on whether relief is held as water grows (E2). The model follows Cowan and Abbot (2014, section 2.4; chosen for play): continents keep the volume they have on the Earth and float, with water, granite, ocean crust and mantle of 1000, 2900, 3000 and 3300 kg/m³ (`ISOSTASY`) and ocean crust 6 km (`OCEAN_CRUST`) thick.
- A continent is 5.75 times as thick as the sea beside it is deep and 4.5 km more, 25.6 km on the Earth, where it covers the 0.287 the sea leaves, and covers less as it thickens. It flows under its own weight beyond 70 km (`THICKEST_CRUST`), as the plateau of Tibet does, so the basins hold a sea at most 11.4 km deep (their equations 6 and 10); more water covers all.
- Every body has the relief of the Earth and keeps its continents so, though one without plates has no ocean floor and no continents to shape it so (chosen for play).

### S5 A hotter mantle raises the sea (`riseOf`)

- Under plates a mantle hotter than the 1623 K (`EARTH_MANTLE`) of the Earth makes a thicker ocean crust that floats higher (Flament and others 2013): the shore stands 6 m (`SEA_RISING`) higher on the relief for each kelvin above it than the water alone puts it, that height going as one over the gravity; 5.4 to 6.2 m a kelvin in Flament and others (2013), derived here from 1450 to 1850 m over mantles 270 to 300 K hotter in the Archean, for continents grown early. A cooler mantle lowers nothing (chosen for play).
- They reckon this over an ocean the size of today's; here it comes on top of the larger sea of a younger mantle (`water.md` W7), and the extra water does not float the continents higher, as the shore is moved on the relief itself.

### S6 Salt (`SEA_SALT`, `saltinessOf`, `freezingOf`, `activityOf`)

- A body is given 35 g of salt for every 965 g of water it gathers, the 35 g/kg of the sea now (Olson and others 2022), shared between its sea and the water in its rock. Salt stays when water is lost, so a sea drying away grows briny, up to the 250.6 g/kg at which seawater meets ice and salt together at −36.2 °C (`EUTECTIC`; Vancoppenolle and others 2019), and lays down salt beyond.
- The freezing point follows the liquidus Vancoppenolle and others (2019) fit to seawater (`LIQUIDUS`), −1.98 °C at 35 g/kg, where Fofonoff and Millard (1983) give −1.92 °C; the activity of the water follows from it by the heat of melting, 0.981 at 35 g/kg.

## How close is close enough

The land of an Earth through its past lies within what published models give, whose schools differ on why the Archean was flooded (E3): 0 to 0.16 of its surface 3.5 billion years ago, 0 to 0.22 at 3.0, 0.032 to 0.305 at 2.5 and 0.076 to 0.323 at 2.0, the least from Flament and others (2013, figure 8), whose hot crust keeps the continents low, the most from the reference cases of Korenaga and others (2017, figures 4 and 5), whose continental mantle grows lighter into the past, and Rosas and Korenaga (2021, figure 4) between.

In `heat.test.ts`, "a cooling mantle takes back": 1.35 to 1.75 times the sea of now 2.5 billion years ago, land under 0.07 3.5 billion years ago, at most 0.22 at 3.0, 0.035 to 0.3 at 2.5, 0.076 to 0.323 at 2.0, 0.25 to 0.33 now; the sea 1450 to 1850 m up over a mantle 285 K hotter (Flament and others 2013); to do (#77): at most the 0.059 and 0.085 of Flament and others with the relief and ocean of today at 3.0 and 2.0.

In `bands.test.ts`, "salt lowers": −1.98 °C within 0.02 and 0.981 within 0.002 at 35 g/kg, 0.6 to 0.7 at 250 g/kg, the eutectic beyond.

In `world.test.ts`: no body it reads has a sea over 647 K. Cover of the Earth with more or less water (E1), land of other bodies: none.

## Known wrong

- 10 mbar is a jump between two states of air. Issue #57.
- The land a sea leaves follows the rise of Flament and others (2013), 6 m a kelvin (S5). Korenaga and others (2017) have the same lift of a hotter ocean crust and offset it by a continental mantle that grows lighter into the past to 2.5 billion years ago (their equation 3.11), a clock fitted to the Earth's cratons that no published form gives for other bodies.
- Against the case of Flament and others (2013, figure 8) nearest the model, the relief and ocean of today kept, an upper bound as more water leaves less land, an Earth has 0.013 to 0.034 more of its surface dry from 3.0 to 2.0 billion years ago: 0.072 to 0.074 at 3.0 where they find 0.059, 0.106 to 0.119 at 2.0 where they find 0.085 (E3). Its sea rises 460 to 820 m there, where theirs rises 1450 to 1850 m in the Archean, and with their rise its own sea would leave 0.031 to 0.040 dry at 3.0 (computed here): its mantle is too cool in the Archean. Issue #77.
- A body of more ice than `ICY_SHARE` whose bands hold a sea that is open no part of the year reads as dry: Oltuis (seed 223), at 280 K under a swollen star, is a desert over its ice (issue #193).
- A steam world whose water is all aloft keeps by rounding a film of liquid of a part in 10^16, which takes the eutectic salt, 0.2506 (S6): Sudox (seed 37) flips between that and none with the fifth digit of its age (computed here). Issue #268.

## Left out

- The flat, weak continents of a hotter crust that Flament and others (2013) and Rey and others (2024) add, which keeps more land in the Archean here (E3).
- Salt laid down on continents (E4), the salt of a frozen sea, whose ice is taken as thin beside the water under it (chosen for play).
