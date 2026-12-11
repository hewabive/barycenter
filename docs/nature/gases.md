# Gas of the rock

Owns: the gases a solid body starts with; rock that rises and melts, its crust; the gas it gives off, how oxidized; which gas a body can hold.
Not here: heat of the rock, lids, plates and the melt that brings up heat over 2000 K `heat.md`; carbon `carbon.md`; nitrogen `nitrogen.md`; water of the rock and which body holds steam `water.md` W2, W6, W7; sulfur and the balance of reducing gas `oxygen.md`; heavy air lost to hard light `air-escape.md`.
Comparisons, E1 to E11: `evidence/gases.md`. Counts: `../generated/census.md`, `barren`, `desert`, `thin`.
Code: `packages/nature/src/heat.ts` (`cooked`: one step of the rock; `meltOf`, `columnOf`, `meltShareOf`, `givenOf`, `keptInMelt`), `physics.ts` (`holdsGas`, `gripOf`), `shaped.ts` (`stockOf`, `ventedOf`), `lots.ts` (`redoxOf`).
Tests: `packages/nature/test/heat.test.ts`, `wind.test.ts`; gate `solar` (`rows.ts`).

## Rules

### G1 Stock of a body (`stockOf`)

- Eight gases (`GASES`). Inside the frost line: what its rock gives off, the carbon by its own cycle (`carbon.md`) and the nitrogen that comes with it (`nitrogen.md`), and the oxygen of `oxygen.md`. Beyond it: nitrogen with some methane, carbon dioxide and ammonia from its ice, drawn, given off whatever its rock does (chosen for play). Both: water, and what is left of the gas they formed in (`composition.md`).
- The drawn stock (`ventedOf`) is 10^-2.5 to 10^2 atmospheres an Earth of mass, even in the logarithm. To each part of nitrogen by weight beyond the line go 10^-2 to 10^-0.7 of methane, 10^-1 to 1 of carbon dioxide and 10^-3 to 10^-2 of ammonia (unchecked).
- It stands for what an Earth with plates has given off by 4.567 billion years, once 0.25 (`EARTH_DEGASSED`) of its mantle has passed through melt; another body its own share over 0.25 (chosen for play). Inside the frost line it serves, as carbon dioxide, only where the rock's past is not followed.

### G2 How fast rock rises (`cooked`)

- At each step of its heat (`heat.md`) the mantle rises into its top layer: under plates at 1.16 (`UPWELLING`) times the diffusivity of rock, 10^-6 m²/s (`ROCK_SPREAD`), its density and surface over that layer's thickness (Driscoll and Barnes 2015).
- Under a still lid as fast as carries up all the heat its top passes beyond plain conduction through the whole mantle: 2 (`STILL_RISE`) times that heat over 1265 J/kg/K (`ROCK_HEAT`) times 2.23 (`STILL_RHEOLOGY`) RT²/E, the span over which rock at the lid's foot stiffens, E being 300 kJ/mol (`ROCK_BARRIER`; Kite and others 2009, equations 8 and 24).

### G3 Share that melts (`meltOf`, `columnOf`, `meltShareOf`)

- Rock melts as it rises, from where its adiabat crosses the dry peridotite solidus up to the ground under plates, as under a ridge, or to the foot of a still lid, cutting the column short (Kite and others 2009). At most from 10 GPa (`SOLIDUS_MOST`; chosen for play).
- At each pressure the share of Katz and others (2003) for 17 percent of clinopyroxene (`PYROXENE`), as in their Figure 2, from a solidus of 1359 K at no pressure (`SOLIDUS`), 35 K below that of Hirschmann (2000), less the heat melting takes: 300 J/kg/K times the temperature for all molten against 1000 J/kg/K of rock, 0.3 (`MELT_ENTROPY`; Katz and others 2003, equation 24).
- The mantle makes melt at the rate it rises times the mean share molten over the column (Kite and others 2009, as they reckon crust).
- As the crust holds mantle melt its solidus is higher, straight up to 150 K (`DEPLETED`) at a crust of 0.2 (`DEPLETING`) of the volume of its rock (Morschhauser and others 2011) and no further (chosen for play); the curves above it rise with it, so melt is reckoned as from rock that much cooler (chosen for play). The crust that counts is what it has, not all it made.

### G4 Crust and its heat sources (`PARTITION`, `CRUST_THICKEST`)

- The melt is the crust, of 2900 kg/m³ (`CRUST_DENSE`; Katz and others 2003), and takes heat sources with it by accumulated fractional melting with a partition of 0.002 (`PARTITION`; Morschhauser and others 2011, equations 25 to 28): melt of the mean share F holds (1 − (1 − F)^500)/F times what a kilogram of mantle holds. The crust keeps them and their heat leaves through the ground.
- No thicker than the lid, nor than 1.73 GPa (`CRUST_THICKEST`) at its foot, the 65 ± 7 km at most that Semprich and others (2025) find basalt keeps on Venus at 10 K/km before its foot melts or founders (derived with their 3000 kg/m³ and Venus's gravity). What would lie deeper sinks back with its share of the heat sources (Morschhauser and others 2011).
- Under plates it sinks as fast as they renew the ground, the square of their thickness over 1.16 times the diffusivity, 160 million years on the Earth (chosen for play). In a step crust made and sunk are taken together.

### G5 Gas that leaves (`cooked`)

- 0.2 (`ERUPTED`) of the melt erupts (Driscoll and Barnes 2015).
- Gas leaves each second from 0.2 (`ERUPTED`) of the lesser of the mantle that rises and the melt over 0.2 (`DRAINING`): as much mantle as melts, so gas follows melt (Kite and others 2009), until the mean share molten passes 0.2 (chosen for play, so that an Earth with plates passes 0.25 of its mantle through melt by 4.567 billion years; 0.243 here, E1).
- The share passed is 1 − e^(−mantle passed/mantle); it gives off the rock's nitrogen (`nitrogen.md` N3). Carbon and water leave instead by rock rising through its onset of melting (`carbon.md` C3, `water.md` W7).

### G6 Oxygen of the mantle (`redoxOf`, `REDOX`)

- Each body inside the frost line draws it from its own stream, evenly 2 decades below to 4 above the iron–wüstite buffer, the span Ortenzi and others (2020, Figure 1) follow (chosen for play). Its gas later reads the ferric iron its magma and buried crust add (`oxygen.md` O8; Wordsworth and others 2018; Krissansen-Totton and others 2021, equations 16 and 19).
- The Earth's mantle melts lie at the quartz–fayalite–magnetite buffer (Cottrell and Kelley 2011), 3.5 above the iron–wüstite one at 1473 K (Wogan and Catling 2020; Hirschmann 2021).

### G7 Gas split by that oxygen (`givenOf`)

- Hydrogen and carbon leave as water and carbon dioxide or as hydrogen and carbon monoxide, in the ratios the oxygen sets at 1473 K (`DEGASSING`), the 1200 °C of Gaillard and Scaillet (2014), by the free energies of Ortenzi and others (2020; `STEAM_GIBBS`, `DIOXIDE_GIBBS`, `MONOXIDE_GIBBS`) and the buffer of Hirschmann (2021; `IRON_WUSTITE`). As in Ortenzi and others (2020), at one oxygen the ratios are independent of pressure.
- At the vent the gas is less oxidized as it leaves at less pressure (`oxygen.md` O2).
- Hydrogen and carbon monoxide count together as reducing gas, a hydrogen each (Kasting 2013), and join the balance of `oxygen.md`, where all carbon of the air stays carbon dioxide.
- Shown for a body (`warmthOf`) it is split from all the carbon it gives off; `oxygen.md` O2 takes only that of its mantle.

### G8 Water that stays in the melt (`keptInMelt`, `WATER_HELD`)

- Under a still lid the water of melt that erupts stays in it where the air is 10 bar or more, as a degassing basalt keeps its water there (Gaillard and Scaillet 2014); all leaves below 0.1 bar; between, the share kept is 3s² − 2s³, s how far the logarithm of the pressure has gone from 0.1 to 10 bar (chosen for play). Under plates the sea floor decides (`water.md` W7).

### G9 Gas held inside the frost line (`holdsGas`)

- All but hydrogen, helium and steam (`water.md` W2) are held where their own wind leaves them 10^9 years (`WIND_SPAN`). An isothermal gas, at the black-body heat of the lamps then, blows off its ground at ρc(λ/2)²e^(1.5−λ) (Lehmer and others 2017, equation A8; Arnscheidt and others 2019), ρ its density there, c its speed of sound, λ a molecule's weight times the escape speed squared over 2kT.
- It is the most there can be, as air cools. Its column is its pressure over the pull and its density its pressure over c², so the pressure drops out: it lasts 4R/(cλ³) e^(λ−1.5), R the radius (derived here; E8). Under λ 2 (`WIND_UNBOUND`), where the sonic point meets the ground, it is unbound.
- A gas under the bound goes at once from the air and, once the last magma ocean froze, from what the rock gave off; what comes later is judged by the light of its time.
- A body that at no step of its past holds carbon dioxide, at the hottest it has been then, keeps no such gas and its climate is not followed (chosen for play).

### G10 Grip of light gas and of bodies from beyond the line (`gripOf`)

- Lost when the escape speed is under 4.8 times the speed of that gas at the exobase (0.8, `LOOSE_GRIP`, of 6, `ESCAPE_MARGIN`): the Earth loses helium and Titan keeps its methane (a check against them).
- The exobase is 1000 K (`EXOBASE`) on the Earth (a check against the Earth) and goes with the square of the balance temperature, so with the root of the light, never below it: the line between bodies that keep a gas and lose it runs where light grows with the fourth power of the escape speed, as Zahnle and Catling (2017) find. Taken at the hottest the body has been.
- A body keeps any gas of this rule only while its escape speed is over 6 times the speed of nitrogen there. Beyond the frost line whether it kept air at all is drawn, with a chance of that ratio over 6 less 0.6, so the more likely the better it holds nitrogen (chosen for play; E9).

## How close is close enough

In `heat.test.ts`, by the start of its test's name:

- "rock gives off its gas": 0.2 to 0.3 of the mantle of an Earth passed, under 0.1 of that by 0.1 billion years; a still lid less in the end and more by 0.5 billion; Mars 0.1 to 0.5 of the Earth; five Earths 0.5 to 2 of a lidded Earth.
- "melt and the gas": an Earth melts 6 to 12·10^13 kg a year, over 3 times as much at 1 billion years; Mars and Mercury melt then and not now.
- "melt leaves a crust": Mars 30 to 75 km with 0.3 to 0.8 of its heat sources, Mercury 17 to 53 km, the Earth under 12 km with under 0.05, the Moon under 10^9 kg a year at 3.5 billion years.
- "Io is heated": 1 to 20 mm of melt a year over its face.
- "melt and gas under a still lid": Venus at detail 4 passes as much mantle and melts as much now as at 1, within 5 percent (chosen for play).
- "the gas of a mantle splits": hydrogen over water 0.015 to 0.03 at 3.5 above, 0.7 to 1.5 at the buffer; monoxide over dioxide 0.7 to 1.5 a decade above; half the water kept (0.4 to 0.6) under 1 bar.

Elsewhere:

- `wind.test.ts`: the Moon and Charon lose nitrogen, the Moon oxygen, Ceres carbon dioxide; the Moon and Mercury keep carbon dioxide, Mercury, Mars, Ganymede, Titan, Triton and Pluto nitrogen; bounds 38 to 43, within 0.5 among the three gases.
- Gate `solar`: Mercury, the Moon, Ganymede and Europa without air, Titan 65 to 100 K. Melt of Venus and the Moon (E5, E6): none.

## Known wrong

- Reducing gas of an Earth with its sulfur (`oxygen.md` E1): a tenth of the 4.8·10^12 mol a year Kasting (2013) reckons for volcanoes. Issue #48.
- Under a still lid steps a quarter as long move the mantle five Earths pass by 6 percent and the melt of an Earth at 3.16 billion years by a quarter (E11). Issue #61.
- The Moon makes a hundred times the crust its maria hold, 10^7 km³, a hundred times as fast as they came, some 0.01 km³ a year (E5; solar sheet M5). Issue #62.
- Beyond the frost line grip stands in for a missing rule: the past of those bodies is not walked and hard light takes nothing from them (E9). Issue #68.
- A free Venus of 3.36 oceans melts some hundreds of km³ a year to 133 million years, about 10^24 kg in all (computed here), where its argon gives some 5, at most 10 (Wordsworth and others 2018, section 5). Issue #277.
- The gas shown (`warmthOf`) reads the laid redox, not the books' (G6). Issue #280.

## Left out

- Methane of the mantle; how the gas at the vent depends on its source: sources four decades apart come within half a decade (Gaillard and Scaillet 2014).
