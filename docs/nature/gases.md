# Gas of the rock

Owns: the gases a solid body starts with; rock that rises and melts, its crust; the gas it gives off, how oxidized.
Parts: which gas a body can hold, G9 and G10, in [grip](grip.md).
Not here: heat of the rock, lids and plates `heat.md`, the melt that brings up heat over 2000 K `heat-left-out.md`; carbon `carbon.md`; nitrogen `nitrogen.md`; water of the rock and the wind of its steam `water.md` W2, W6, W7; sulfur and the balance of reducing gas `oxygen.md`; heavy air lost to hard light `air-escape.md`.
Comparisons, E1 to E11: `evidence/gases.md`; fitted numbers and checks: `evidence/heat.md`. Counts: `../generated/census.md`, `barren`, `desert`, `thin`.
Code: `packages/nature/src/heat.ts` (`cooked`: one step of the rock; `onsetOf`, `meltShareOf`, `stillSpeedOf`, `givenOf`, `keptInMelt`), `shaped.ts` (`stockOf`, `ventedOf`), `lots.ts` (`redoxOf`).
Tests: `packages/nature/test/heat.test.ts`; gate `solar` (`rows.ts`).

## Rules

### G1 Stock of a body (`stockOf`)

- Eight gases (`GASES`). Inside the frost line: what its rock gives off, the carbon by its own cycle (`carbon.md`) and the nitrogen that comes with it (`nitrogen.md`), and the oxygen of `oxygen.md`. Beyond it: nitrogen with some methane, carbon dioxide and ammonia from its ice, drawn, given off whatever its rock does (chosen for play). Both: water, and what is left of the gas they formed in (`composition.md`).
- The drawn stock (`ventedOf`) is 10^-2.5 to 10^2 atmospheres an Earth of mass, even in the logarithm. To each part of nitrogen by weight beyond the line go 10^-2 to 10^-0.7 of methane, 10^-1 to 1 of carbon dioxide and 10^-3 to 10^-2 of ammonia (unchecked).
- It stands for what an Earth with plates has given off by 4.567 billion years, once 0.19 (`EARTH_DEGASSED`; the Earth of `heat.test.ts`, to 5 percent) of its mantle has melted; another body its share over that (chosen for play). Inside the frost line it serves, as carbon dioxide, only where the rock's past is not followed.

### G2 How fast rock rises (`cooked`)

- At each step of its heat (`heat.md`) the mantle rises into its top layer: under plates at 1.16 (`UPWELLING`) times the diffusivity of rock, 10^-6 m²/s (`ROCK_SPREAD`), its density and surface over that layer's thickness (Driscoll and Barnes 2015).
- Under a still lid at 0.38 (`STILL_SPEED`) times the diffusivity of rock over the depth of the mantle times the square root of its Rayleigh number over the E ΔT/RT² by which it stiffens (`stillSpeedOf`; O'Rourke and Korenaga 2012, equation 6, after Solomatov and Moresi 2000), E being 300 kJ/mol (`ROCK_BARRIER`). The rock that melts in a second is twice the thickness of the layer that melts over the depth of the mantle, times that speed and the face of the rock under its crust (their equation 12).
- Rock under a still lid has 10^6 m²/s times e^(E/RT) (`LID_VISCOUS`; a fit, `evidence/heat.md` E2) and stiffens as melt takes its water, by 100 (`LID_DRIED`) to the power 1 − e^(−mantle passed/mantle) (their equation 3). Rock under plates keeps the stiffness of `heat.md` and does not dry, as plates carry water back; a body whose plates begin is wet again (chosen for play).

### G3 Share that melts (`onsetOf`, `meltShareOf`)

- Rock melts as it rises, from where its adiabat crosses the dry peridotite solidus up to the ground under plates, as under a ridge, or to the foot of a still lid, cutting the column short (Kite and others 2009).
- That solidus is 1423 K at no pressure and rises by 1.2·10^-7 K a pascal, over an adiabat that rises by 1.54·10^-8 (`DRY_SOLIDUS`; O'Rourke and Korenaga 2012, equation 9 and table 1). So rock melts from (T − 1423 K)/1.046·10^-7 pascals up, 1.9 GPa at 1620 K and 5.5 at the 2000 K it is held at. Its adiabat is not `rockHeatAt` (`evidence/heat.md` E1).
- The column starts under all that lies on the rock: the air, and the water by its layer ([layers](layers.md)), over the share its sea covers under plates and spread over the whole ground under a still lid (derived here). So rock under water meets its solidus nearer the ground, 105 K higher over the adiabat at 1 GPa, and deep water ends melt, crust and the gas that comes with them (Kite and others 2009; Noack and others 2016, section 3.1.2; Kite and Ford 2018; Krissansen-Totton and others 2021, sections A.2 and 3.2).
- Under 5.5 GPa of water or more nothing melts, as rock gets no hotter than 2000 K.
- Rock melts by 12 percent for each GPa it rises past its solidus (`MELTED_RISING`; O'Rourke and Korenaga 2012, table 1), so the mean share is half that at the top (their equation 11).
- Mantle makes melt at the rate it rises times the mean share molten over the column (as Kite and others 2009 reckon crust).
- As the crust holds mantle melt its solidus is higher, straight up to 150 K (`DEPLETED`) at a crust of 0.2 (`DEPLETING`) of the volume of its rock (Morschhauser and others 2011) and no further (chosen for play), so melt is reckoned as from rock that much cooler (chosen for play). The crust that counts is what it has, not all it made.

### G4 Crust and its heat sources (`PARTITION`, `CRUST_THICKEST`)

- The melt is the crust, of 2900 kg/m³ (`CRUST_DENSE`; Katz and others 2003), and takes heat sources with it by accumulated fractional melting with a partition of 0.002 (`PARTITION`; Morschhauser and others 2011, equations 25 to 28): melt of the mean share F holds (1 − (1 − F)^500)/F times what a kilogram of mantle holds. The crust keeps them; their heat warms the lid it lies in ([rock-lid](rock-lid.md)) or, under plates, leaves through the ground.
- No thicker than the lid, nor than 1.73 GPa (`CRUST_THICKEST`) at its foot, the 65 ± 7 km at most that Semprich and others (2025) find basalt keeps on Venus at 10 K/km before its foot melts or founders (derived with their 3000 kg/m³ and Venus's gravity). What would lie deeper sinks back with its share of the heat sources (Morschhauser and others 2011).
- Under plates it sinks as fast as they renew the ground, the square of their thickness over 1.16 times the diffusivity, 160 million years on the Earth (chosen for play). In a step crust made and sunk are taken together.

### G5 Gas that leaves (`cooked`)

- 0.2 (`ERUPTED`) of the melt erupts (Driscoll and Barnes 2015).
- Gas leaves each second from 0.2 (`ERUPTED`) of the lesser of the mantle that rises and the melt over 0.2 (`DRAINING`): as much mantle as melts, so gas follows melt (Kite and others 2009), until the mean share molten passes 0.2 (chosen for play; an Earth with plates so passes 0.19 of its mantle through melt by 4.567 billion years, E1).
- The share passed is 1 − e^(−mantle passed/mantle); it gives off the rock's nitrogen (`nitrogen.md` N3). Carbon and water leave instead by rock rising through its onset of melting (`carbon.md` C3, `water.md` W7).

### G6 Oxygen of the mantle (`redoxOf`, `REDOX`)

- Each body inside the frost line draws it from its own stream, evenly 2 decades below to 4 above the iron–wüstite buffer, the span Ortenzi and others (2020, Figure 1) follow (chosen for play). Its gas later reads, and the generator shows (`redoxNow`), the ferric iron its books add (`sinks.md` O8, `oxygen.md` O1; Wordsworth and others 2018; Krissansen-Totton and others 2021, equations 16 and 19).
- Over a step the gas, the melt over graphite (`carbon.md` C2) and the iron that melt lays down read the oxygen midway between that of the step's start, over the mantle the body had then, and that of its end, met with what the step gives and takes to 10^-3 decades (`REDOX_AGREE`; chosen: a numerical setting). Read at the start alone, a mantle that gains oxygen gives the carbon of half a step before.
- The Earth's mantle melts lie at the quartz–fayalite–magnetite buffer (Cottrell and Kelley 2011), 3.5 above the iron–wüstite one at 1473 K (Wogan and Catling 2020; Hirschmann 2021).

### G7 Gas split by that oxygen (`givenOf`)

- Hydrogen and carbon leave as water and carbon dioxide or as hydrogen and carbon monoxide, in the ratios the oxygen sets at 1473 K (`DEGASSING`), the 1200 °C of Gaillard and Scaillet (2014), by the free energies of Ortenzi and others (2020; `STEAM_GIBBS`, `DIOXIDE_GIBBS`, `MONOXIDE_GIBBS`) and the buffer of Hirschmann (2021; `IRON_WUSTITE`). As in Ortenzi and others (2020), at one oxygen the ratios are independent of pressure.
- At the vent the gas is less oxidized as it leaves at less pressure (`oxygen.md` O2).
- Hydrogen and carbon monoxide count together as reducing gas, a hydrogen each (Kasting 2013), and join the balance of `oxygen.md`, where all carbon of the air stays carbon dioxide.
- Shown for a body (`warmthOf`) it is split from all the carbon it gives off; `oxygen.md` O2 takes only that of its mantle.

### G8 Water that stays in the melt (`keptInMelt`, `WATER_HELD`)

- Under a still lid the water of melt that erupts stays in it where the air is 10 bar or more, as a degassing basalt keeps its water there (Gaillard and Scaillet 2014); all leaves below 0.1 bar; between, the share kept is 3s² − 2s³, s how far the logarithm of the pressure has gone from 0.1 to 10 bar (chosen for play). Under plates the sea floor decides (`water.md` W7).

## How close is close enough

In `heat.test.ts`, by the start of its test's name:

- "rock gives off its gas": under 0.1 by 0.1 billion years of what an Earth with plates gives off by now; a still lid melting less now; Mars 0.1 to 0.5 of the Earth.
- "an Earth under a still lid and a hot ground": mantle passed within a factor of two of the 1.22 of O'Rourke and Korenaga (2012), read off their figure, as crust leads less here (chosen for play). Todos: five Earths pass less of their mantle than one; a still lid gives off more by 0.5 billion years than plates do.
- "melt and the gas": an Earth melts 6 to 12·10^13 kg a year, over 3 times as much at 1 billion years; Mars melts at 1 billion years, Mercury at 0.25, and neither now. Todos: Mercury at 1; they and the Moon until their last dated lavas.
- "melt leaves a crust": Mercury 17 to 53 km, the Earth under 12 km with under 0.05 of its heat sources, the Moon under 43 km and 10^9 kg a year at 3.5 billion years. Mars 30 to 72 km with 0.3 to 0.7. Todo: Venus melts 0.15 to 4 km³ a year.
- "Io is heated": 1 to 20 mm of lava a year over its face.
- "deep water ends the melt", of an Earth held at one ground (`evidence/gases.md` E16):
  - with plates, under 100 oceans it stops making crust between 1 and 4 billion years; under 50 it still melts, under half of what it does under one;
  - with a still lid 50 oceans, 1.4 GPa, have ended the melt by now, which they have not under plates, with less than half the gas of one, and 100 end it by 0.2 billion years (chosen for play). Kite and Ford (2018, section 2.4) find 1 to 3 GPa curtail it.
- "melt and gas under a still lid": Venus at detail 4 passes as much mantle and melts as much now as at 1, within 5 percent (chosen for play).
- "the gas of a mantle splits": hydrogen over water 0.015 to 0.03 at 3.5 above, 0.7 to 1.5 at the buffer; monoxide over dioxide 0.7 to 1.5 a decade above; half the water kept (0.4 to 0.6) under 1 bar.

Elsewhere:

- Gate `solar`: melt of Venus and the Moon (E5, E6): none.

## Known wrong

- Under plates the crust stands for the ocean crust, all of the melt, with no continents: an Earth of the card holds 1.41·10^22 kg of it (computed here), about 2.4 times the 6·10^21 kg of the Earth's ocean crust (Kite and others 2009), as it makes 1.26 to 1.45 times the crust published a year (G4); it is 9.6 km thick, under the 12 above.
- The rock under any water at all has a ground of 270 K at least, as under a sea, though a film of ice keeps nothing warm. So a body the size of Io with 3·10^-17 of its mass in ice has a crust of 32.3 km for the 37.6 of one with none, and gives off the same heat (computed here).

## Left out

- Methane of the mantle; how the gas at the vent depends on its source: sources four decades apart come within half a decade (Gaillard and Scaillet 2014).
