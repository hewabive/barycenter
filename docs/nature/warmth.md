# Warmth of a body: balance

Owns: the pressure of air; the balance that sets the mean temperature of a solid body; the heat of the body and of the sky in it; hot ground that shines out; how the balance is found.
Not here: light sent back, and what oxygen takes of it `albedo.md`; what each gas holds `greenhouse.md`; light received `light.md`; heat that leaves the rock `heat.md`; what stays in the air `vapor.md`; warmth by latitude, year and night `bands.md`, `band-year.md`, `held-bands.md`; runaway and ground under steam `runaway.md`, `steam-ground.md`; frost `frost.md`; sea `sea.md`; ice under its own vapor `ice.md`; bodies of gas `gas-bodies.md`.
Comparisons, E1 to E5: `evidence/warmth.md`. Counts: `../generated/census.md`.
Code: `packages/nature/src/physics.ts` (`climateOf`, `reckonedClimate`, `bareClimate`, `shoneGround`, `passingThrough`, `heldHeat`), `steam.ts` (`reachedUnder`), `warmed.ts` (`warmedOf`).
Tests: `packages/nature/test/world.test.ts`, `sky.test.ts`, `steam.test.ts`; gate `solar`, `venus`, `twins` (`rows.ts`).

## Rules

### T1 Pressure (`climateOf`)

- The sum of what stays in the air, each gas pressing with the weight of its column. A gas counted by its share of the molecules weighs that share times its weight over that of the air: the 278 parts in a million of carbon dioxide of the Earth before industry (Forster and others 2021) are 4.2·10^-4 bar of its air.
- Under 1 Pa (`TRACE_AIR`; chosen for play) of all its gases a body has no air. Its bands share heat and rain at any pressure of its air (`band-heat.md`, `rain.md`), but its ice leaves and keeps by the gases it has under 1 Pa as well (`water-caps.md`, `ice.md`).
- Over 10 mbar (`THICK_AIR`) its light is read as under thick air, at or under it as under thin (chosen for play), but for a body with a sea (`albedo.md` L1): thick, its ground sends back 0.3 (`albedo.md` L1) and its frost shines as a black body (T2). Where its water lies, as a sea or as ice, is not read from it but from its past (`sea.md` S7).
- No published work read puts a change at 10 mbar. Liquid water holds between the freezing of its brine and its boiling at the pressure of the air (Haberle and others 2001; Rivera-Valentín and others 2020, read in the preprint), a window that shuts at the triple point of the brine, 6.11 mbar for pure water (Haberle and others 2001) and 519 Pa for a sea of 35 g/kg (derived here from `sea.md` S6). Near it water at 0 °C loses 530 W/m² to evaporation under 10 mbar (Ingersoll 1970, table 1) and freezes over before it sublimes (Hecht 2002). Ice that never melts is not touched by it.

### T2 Balance (`reckonedClimate`, `bareClimate`)

- A solid body is gray, and what it sends out less what it takes of the sky is the light it takes in and the heat it gives off. T⁴ is those two over the constant of Stefan and Boltzmann, times the 1 + ¾τ of its gases (`greenhouse.md` H1; under light taken aloft H7), plus T₀⁴. With thin air or none the two are also over the share of a black body that its frost sends out (`frost.md`); under thick air that share counts as one.
- T₀ is the microwave background, 2.72548 K (`SKY_HEAT`; Fixsen 2009, read in the abstract).
- The light is that of its stars over the whole surface, less what is sent back (`albedo.md`).
- Gases hold the heat of a body as they hold its light, and nothing of the sky, as a body in a bath as warm as itself stays so under any air (derived). Under runaway steam that heat passes by the rule of `deep-water.md` and is not counted with the light as well.
- It is reckoned first as over a sea, and without one if no sea comes of that (`sea.md` S1). Where the climate over a sea stands at or past the critical point of water (`CRITICAL`), all its water is in the air (`vapor.md`), and a climate without a sea that leaves liquid water enough for one (S1) is no answer: the climate over the sea stands (`swell.test.ts`). A body that has run away is reckoned only under its steam.
- This is the temperature of the whole, on which the bands of a body with air close (`band-heat.md`), and the heat of every body that the rest of the model reads is the mean of its bands over its area, below it where the bands differ.
- What leaves its top, the light it takes in and the heat it gives off, under runaway steam what the steam lets through at its ground (`deep-water.md`), is kept as the heat at which it radiates (`radiant`) and lights what circles it (`light.md`). Over a ground a blow has melted, steam its star does not keep aloft sends out no less than the light that would, as that is what the ocean of magma cools by ([growth](growth.md); `steam.test.ts`). A body without air keeps none: its ground is that heat. The Earth radiates at 254.5 K, 237.7 W/m², where 238.5 W/m² is measured (Goldblatt and others 2013).

### T3 The heat of a body (`warmedOf`)

- Decay in its rock, what is left of its birth, and its tide. At a step of the past that is walked: what left the body at the step before, and at the first what its lid lets pass as it starts (derived). Now: what its inside gives off (`heat.md`).
- Where its past is not walked, its inside is followed under the ground that heat makes, the two found together in at most 8 rounds (`WARM_ROUNDS`) until the ground moves by less than 0.001 (`WARM_CLOSE`) of itself on a moon its tide kneads, and by less than 0.001 of 273.16 K (`LYING_HEAT`), 0.27 K, on any other, whose flow hardly hangs on it (chosen for play).

### T4 Each source once

- The mean and the bands hold each source once. A band without air sends out its own light and the heat of the whole body. One under air is given the part of the mean that its light does not make, and the light it sends out is reckoned with it.
- The part of the warmth that is not light does not swing with an uneven path nor from day to night.

### T5 Hot ground shines out (`shoneGround`, `OPEN_WAVES`)

- The ground also sends out the light its air lets in, shorter than 1.5 µm. It is no warmer than where what it sends out there, the part of a black body at its temperature, balances what of its light comes there, the part of one at the temperature of the star, with the heat of its own (derived). So light alone never warms it past its star, and light of a colour with no part there, as that of a black hole, leaves it the heat of its bare balance (`steam.test.ts`, test "light of a colour no air lets through still gives the ground under steam a heat").
- The lesser of that and of the gains of `greenhouse.md` counts, as those are set by whole bodies, Venus among them, whose heat leaves by every way it has (chosen for play).
- 1.5 µm is our fit to columns of dry carbon dioxide of 1000 and 3000 bar (E1).
- What steam of a sea or hydrogen over it take between 0.7 and 1.5 µm does not count as open (`passingThrough`). 0.7 µm is the edge at which the grounds of Selsis and others (2023) under 270 bar of steam would balance so, 0.62 to 0.86 µm at 1000 W/m² or more, around stars of 4400 to 7000 K (computed here).
- Steam leaves open 1/(1 + (p/5 bar)^1.1) of the light between them (`REACHED`; `steam-ground.md`), p times the pull of the Earth over that of the body. Runaway steam has its own rule instead and does not count here.
- Hydrogen leaves 1/(1 + (p/4.5 bar)²) (`OPEN_CLOSED`), p times the root of that ratio of pulls, as its pairs take light of 1.1 to 1.3 µm once (a depth of one) under 3 to 5 bar at 600 to 1500 K (computed here from the pairs of Karman and others 2019, which end at 1 µm; unchecked beyond).

### T6 How the balance is found (`CLIMATE_EXACT`, `CLIMATE_LEAP`)

- The temperature and the air it keeps are found together by repeating a step that goes half the way to the temperature the last one gives, until neither moves by 10^-8 (`CLIMATE_EXACT`) of itself, in at most 400 rounds (`CLIMATE_ROUNDS`). Every third step leaps to where the last three point, unless that is farther than 2 (`CLIMATE_LEAP`) times the last of them or at no heat at all, as where the air the steps hold drops with a sea that comes down (`world.test.ts`).
- Where the rounds end without meeting, the balance is the first one the ground meets as it warms or cools from where it starts, the way the first step points. A walk goes from there by strides no longer than a hundredth of the heat (`WALK_SHARE`) nor than the stretch over which the step was last seen to change one way, and closes by secants on the first heat where the step points back, to 10^-8 (`CLIMATE_EXACT`) of the heat.
- The walk asks both sides of each heat where a law of the round leaps: the air past 10 mbar (`THICK_AIR`), the critical and the triple point of water, the cold trap, the steam of a sea past the dry air and a gas all of whose stock is in the air. Where the step points back beyond one, the balance stands on it (`world.test.ts`). Two balances closer than a stride may be passed.
- A walk that meets none in 400 asks keeps where the rounds ended and counts as a miss of `climate` (`SOLVERS`).
- How near that comes to the end of plain steps: E3.

## How close is close enough

In `sky.test.ts`, by the start of its test's name:

- "a black ground in the dark": bodies without air, the sky and their heat to 10^-9 and better. "the bands of a body without air": what bands send out on the mean is the light they take and the heat of the body once, to 10^-6, and the mean of the bands lies between the coldest and the warmest.
- "gases hold the heat": the heat of a body counts as as much light would, to 10^-4; bands under 0.3 and 3 bar warmed by their own heat within 0.7 K of those warmed by as much light. "steam passes the heat": the heat counts once, to 10^-9 under 10 bar of steam. "only what light gives": no swing of a body warmed by itself.
- "no solid body is colder": none under the sky; five bodies far from a white dwarf at 26.65, 21.76, 19.99, 16.93 and 13.54 K within a thousandth, in their mean and in their bands (E5).

In `steam.test.ts`: "hot ground under thick dry air" within 2 percent of the 1272 K of Cmiel and others (2025; E1), within 10 percent of seven columns of 1000 bar under 10^3 to 10^5 W/m² (around a Sun, 3400 and 7000 K), and no ground past its star at 1 to 10^4 bar; "ground at 300 W/m²", a todo, within 10 percent of the 774 K of our column of 1000 bar (E1); "air sends out from its top": the light it takes in and the heat that passes it, to 10^-9, under 10 to 10^5 bar of steam, 90 bar of carbon dioxide and an air of the Earth.

Elsewhere:

- `world.test.ts` "the air of a body": pressures of the Earth and Venus within 5 percent, of Titan within 0.1 bar. Warmth of known bodies: `greenhouse.md`.
- Else 10 percent in temperature and a factor of two in pressure (`../aims.md`). The spread for hot dry air is wide: a Venus of carbon dioxide with 50 parts in a million of water lies at 626 K in our columns, at 722 in Cmiel and others (2025) and here (E2). The convergence of T6, the heat of known bodies (E4) and the worlds under hydrogen (E5): none.

## Left out

- T₀ is held at its value now, as the model keeps no date of a system. It was 2.72548 K times one plus the redshift, about 7.4 K ten billion years ago (unchecked), so a far body with little rock is too cold in its past.
- The starlight of the Galaxy and its cosmic rays, which hold a black body at some 3.5 to 4.5 K (unchecked); the sky over bodies wrapped in gas, the coldest of which is at 20 K; the heat of a body in what brings its runaway on, which reads its light alone.
