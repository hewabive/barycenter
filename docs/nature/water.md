# Water

Owns: the water of a solid body from birth to its age, in its rock or outside it.
Parts: water lost past the runaway, what it drags and what the mass lost does, W3 to W5, in [water-loss](water-loss.md).
Not here: water gathered and what a core takes `composition.md`; when a body runs away `runaway.md` and when steam ends `steam.md`; the leak past the cold trap `moist-leak.md`; heavy air lost `air-escape.md`; oxygen left `oxygen.md`; melt `gases.md`; when there is sea `sea.md`.
Comparisons, E1 to E8: `evidence/water.md`. Counts: `../generated/census.md`, `steam`, `sea` and `zone`.
Code: `packages/nature/src/water.ts` (`walkOf`, `pastOf`), `blowing.ts` (`blownOver`), `physics.ts` (`vaporStands`), `heat.ts` (`subductedOf`, `keptInMelt`), `shaped.ts` (`shaped`, the pass).
Tests: `packages/nature/test/water.test.ts`, `past.test.ts`, `moons.test.ts`, `wind.test.ts`; gate `solar`, `venus` (`rows.ts`).

## Rules

### W1 Steps of the past (`nodesTo`, `walkOf`)

- Every kilogram is in the rock, outside it or listed as lost; only what is outside is lost by W2 to W7.
- Steps of an eighth of a power of ten (`NODES`) from 100 000 years (`FIRST`); besides, when each star it circles settles, at half, 0.9, 0.99 and the end of each later stage, at the marks of its record (`record.ts`), for a moon at each eighth of a power of ten of the mass it grows to, down to a twentieth ([growth](growth.md)), and at each least and each crest of its stars' light and each crest of their hard light, a hundredth (`LEAST_DEPTH`) under or over a step to each side (chosen: a numerical setting), so that no step passes over the last bright days of a star (test "a moon loses its ice").
- At its last impact too ([sinks](sinks.md) O8).
- After a step at which a body whose climate is followed holds a sea, open or under ice, the next comes at most 2.5·10^8 years (`WET_STEP`) later, the span between two moments above cut evenly (chosen for play; E1).
- After each step of a body whose climate is followed, the next ends where the hard light at it crosses the flux at which its air flows away ([air-escape](air-escape.md) A2), at the mass and width it has then and the heavy air the step starts with, halved 20 times (`HALVINGS`; a numerical setting), so that no step lifts gas given after its light has sunk under that flux (test "Mars is rusted").
- `NODES`, `WET_STEP`, `WARMING_LEAST`, the least part of a step cut at an event (`eventFloor`; a millionth over it, `EVENT_ROUNDING`, a numerical setting, so that no rounding halves the step once more) and the heat's steps (`heat.md`) are finer by the plan's `detail`, 1 unless told, which a body keeps and is read at; these pages are of detail 1.
- Moments above that lie closer than a ten-thousandth of the age (`SWITCHING`) are one step, the last of them, which starts with what the rock keeps where a magma ocean freezes among them (W6). Where a cut (`heat.md`) set one of them, the step is taken only once the heat has come to its end, so it has the melt and gas of its own width (test "rock melts in every step of a walk").
- The moments of a body's past, of its steps, blows, pulls and life, are kept whole, where its other numbers keep five digits: a step shorter than the last of them would melt over another width than its own, and a sea that freezes sooner than that after it opened would be read as open.
- A read walks a body to the last step before its age, then to its age as the part of the step that holds it, so the steps before the age are those of any later read (tests "a body read at three ages keeps one past", "a given world read at the very moment"):
  - That step ends at the next step above, mark, low or crest of the light, or at the finer step a later read cuts there first (`endOf`); an age that ends a step ends it there, and the walk goes on.
  - Its part takes what hangs on a step's width from the whole step: the parts the heat of the last impact is spent in (`LACKED_PARTS`), the floor and halvings of an event (`heat.md`), the crossing of condensing and the steps of cooling (`steam.md`).
  - Its climate and heat walk on to the end of that step, or to its first event at the age or after, as a later read does, and lay each event and cut before the age; both then go back to the last step before it and on to it. So an event in it is that of a later read, and nothing walked past the age is kept (test "a given sea read in the step in which it freezes over is the same whatever its star does").
  - An event at the age or after is not in the past. A given sea at 0.1395 to 0.1475 astronomical units freezes over at one moment (test "given seas on near orbits freeze over at one moment").
  - These lows and crests are sought one step of their search past that step (`LEAST_GRID`), and one close to the age is a step of its own (`LEAST_SLACK`).
- Light at a step is that of every lamp (`light.md`) at its stars' warmth then; the orbit widens as its center sheds mass, and the light of what falls on a body that gathers is added ([gathering](gathering.md)). A body's radius at a step is the width its climate stands on, that of the make-up it holds then with the water it keeps laid on it (`deep-water.md`); a body of ice alone keeps the width of the ice it has gathered. Once all of it has fled (`meltedAt` in `system.ts` drops such a moon), it has no width, no shares and no climate (`loneOf` in `shaped.ts`).
- A step's mass and width stand on the water the body holds through it: at its middle and its end, the water gathered by then less what earlier steps lost and the share of the step's own loss fallen by then, the loss taken straight in time and found again on the widths it gives until they agree, at most 4 times (`WIDTH_TRIES`; chosen for play).
- Where the width of the water the step starts with loses it, and the width that loss leaves keeps it, as when only the wider has run away, no width agrees: the step loses only what brings it to where the two meet, halved to 10^-6 of its bare water (`JUMP_CLOSE`; chosen for play), its escape and freed oxygen in that part, and ends as the body that keeps its water. A body that wears its water away in stages (`stages.ts`) narrows as its mass to the power 1/3.7 (`WIDTH_POWER`), the fit of Zeng and others (2016) to rocky planets.

### W2 Water a wind carries off (`blowing.ts`)

- The mass of a body, here, for what light lifts (W3) and for the gases it holds ([grip](grip.md)), is all it has gathered less the water it has lost, as its width is (test "a growing body holds its vapor").
- The water outside its rock leaves in a wind of its own steam, by the law of [grip](grip.md) G11: at once from a light body in the warmth, not at all from one like the Earth. It is taken through each step before hard light lifts any (W3), at the strongest light over the orbit.
- Vapor stands over the water, in the air, where that wind is slow beside what the water gives off (`vaporStands`, G11); only there can a body run away, and the hydrogen that light lifts (W3) leave it. The grip of G10 plays no part.

### W6 Water frozen in with the magma (`KEPT_FROZEN`, `ROCK_WATER_MOST`)

- When the magma ocean after its last impact freezes, as the steam over it ends (`water-loss.md` W3) or as a body is gathered from a ring, the rock keeps a fifth (`KEPT_FROZEN`) of the water the body then holds (chosen for play; E6).
- It holds no more than 0.007 of the mass of its rock (`ROCK_WATER_MOST`) at any mass, from the dozen oceans Cowan and Abbot (2014) take for the mantle of the Earth, who find that a bound growing as the area, or none, changes little; Komacek and Abbot (2016) leave open how it grows.
- What the rock holds is out of reach of hard light and of the warmth that bares ice. Each step of the heat of a body that keeps its air at any step moves water between rock and surface with its climate; one that never keeps air keeps what it froze with.

### W7 Rock gives off and takes back (`heat.ts`)

- Of the mantle that rises into its top layer (`gases.md` G2) the share through the depth where it melts gives its melt F/(0.01 + 0.99F) (`WATER_PARTITION`; Schaefer and Sasselov 2015) of its water for a mean share F molten: under plates that depth, from where its adiabat crosses the solidus up to the ground, over the thickness of the layer (Cowan and Abbot 2014); under a still lid all of it (the pace of Kite and others 2009).
- Plates: a ridge gives the sea 0.9 (`RIDGE_VENTING`) of that water at 4·10^7 Pa (`SEAFLOOR`) of the Earth's floor, less as one over the pressure on its own floor, all of it under 0.9 of that; the rest goes back with the crust (Cowan and Abbot 2014, equation 4). Plates carry down 5 percent of water in 3000 kg/m³ of crust hydrated 3 km deep at that pressure and deeper with it, to 6 km (`soakedTo`; their equations 2 and 5), under the sea's share of the surface, as fast as the plates renew the ground (`gases.md`).
- Of that 0.264 (`SUBDUCTED`) goes deep under a mantle of 1623 K (`EARTH_MANTLE`), 1350 °C (Herzberg and others 2010), 0.00079 less for each kelvin hotter, none above 1957 K: the line through the shares Magni and others (2014, figure 9) find now and in the past at the speeds of now (read off it; E7).
- Still lid: only the fifth that erupts (`ERUPTED`) gives off its water, as far as the air lets it (`WATER_HELD`, 10^4 to 10^6 Pa; `gases.md` G8), and nothing goes down but what crust binds: while a sea not kept frozen to its floor ([sea](sea.md) S7) stands 1250 kg/m² a million years (`CRUST_SOAKING`; Scheller and others 2021) until 4.5·10^5 kg/m² (`CRUST_SOAKED`), 5 percent of 3 km of crust of 3000 kg/m³ (Cowan and Abbot 2014). That water stays with the rock, gives off as the rest, and goes down with the crust once plates move (chosen for play).
- Plates, the crust that binds water and the carbon of air and sea ([carbon](carbon.md) C8) read one state of the sea: the one its step keeps ([sea](sea.md) S7), not what the climate of the step reads. A sea whose freezing through is refused, or whose leaving stops as its ice melts back, is liquid for all three (chosen for play; test "plates, the crust that binds water and the carbon").
- Salt goes with the water between sea and rock, so only what is lost and frozen makes a sea saltier (chosen for play). Continents are as large as now at any age (E7).

## How close is close enough

In `water.test.ts` by the start of its test's name: "vapor stands over water": a hundredth within 2 percent, ten bodies. "the water of a solid body": 10^-4 of its water at every age. "steam stays with a body": the ten worlds its pick finds, two to each half decade of light. "a sea and the cloud": at most 2 turns in a row.

Gate `venus` "free 3.36 oceans": 661.5 to 808.5 K, 44.4 to 178 bar of CO2; `solar` "Earth lifeless" 259.2 to 325 K; airless rows. `KEPT_FROZEN` is held only by these rows. No test: exchange, still lid (E7), dwarfs (E8).

## Known wrong

- 0.007 of the rock of an Earth is 20 oceans (computed here), where Cowan and Abbot (2014) write both that share and a dozen oceans (W6): 1.7 times apart, within the factor of two of a lone check (`../aims.md`).
- The water the mantle holds at an Earth's age hangs on the step (W7, `damp` in `heat.ts`): the lifeless Earth of the gate (`probeOf`, 4.12 oceans) holds 1.4 percent more there at detail 1 than at 8, which moves its carbon dioxide within the 3 percent of its test.

## Left out

- What pressure does to the water plates carry down: over the 4 to 6 GPa antigorite ends at, cold rock binds up to 3.7 percent of its weight in water, in phase A, against 13 as serpentine (Komabayashi and others 2004).
- Water the core takes after it forms (the Earth may hold up to about a hundred oceans of hydrogen there, Korenaga and others 2017); how fast continents grew (E7); the heat of what falls on a growing moon (chosen for play; E3).
- What a body swollen past its pull loses beyond what hard light lifts (Turbet and others 2020b); deep water under the crust of slabs (Magni and others 2014).
