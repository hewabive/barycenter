# Oxygen and reducing gas

Owns: the balance of the gas that reduces against the oxygen of lost water in the air, melt, rock, sea and crust of a solid body formed inside the frost line; the hydrogen left in its air.
Not here: mantle redox and gas `gases.md` G6, G7; water lost `water.md`, `moist-leak.md`; heavy air lost `air-escape.md`; what it warms and takes of light `greenhouse.md` H6, H7, `albedo.md` L8; steam `steam.md`; melting rock `heat.md`; condensing `vapor.md`.
Comparisons, E1 to E9: `evidence/oxygen.md`. Counts: `../generated/census.md`, `oxygen-0.2` to `oxygen-10000`.
Code: `packages/nature/src/redox.ts` (`breathOf`: the balance of one step; `sulfurOf`, `degassedSulfurOf`, `sulfurRatioOf`, `laidSulfurOf`, `pyriteOf`), `oxygen.ts` (`oxygenShared`: air, melt and sea), `shaped.ts` (`breathAt`, `meltUnder`, `seaHeld`, `coverOver`, `seepAt`: what a step hands on).
Tests: `packages/nature/test/oxygen.test.ts`, `redox.test.ts`, `biota.test.ts` (oxygen of life); gate `venus` and `solar` (`rows.ts`).
In mol a year of hydrogen and of oxygen.

## Rules

### O1 Balance of a step (`breathOf`)

- Kept at each step of the past (`Ledger`). Five sources reduce: melt O2, serpentine O3, crust O4, the organic store heated (`life.md` L5) and sulfur O6, which a sea lays as sulfate or pyrite. The store takes an oxygen for each carbon it weathers, at the oxygen of the step (L5).
- The oxygen of air and sea takes the gas that reduces first, half a molecule for each of hydrogen, save where oxygenic life takes it (`life.md` L7), then lava takes its part (O11), then the methane of life burns two for each and takes one for each whose hydrogen escapes (`methane.md` M2, M5) as the store weathers, and what is left stays and goes to space with the heavy air (`air-escape.md` A3). An open sea shares it (O10); while the ground is molten O7 to O9 hold instead.
- Where the gas that reduces is more, the rest is hydrogen (O12) and the methane of rock (`methane.md` M6).

### O2 Gas of the melt (`givenOf`, `ventedOxygenOf`, `reducingVentedOf`)

- Hydrogen and carbon monoxide as `gases.md` G7 splits them; the monoxide from the carbon the mantle gives off, not from what plates bring back up (chosen for play).
- At the vent its gas is less oxidized by 0.76, 0.37 and 0.18 decades at 1, 20 and 100 bar and none from 400 down, at every redox, as the carbon monoxide over dioxide of Gaillard and others (2011, Table S1; `VENT_MONOXIDE`, `VENT_DIOXIDE`) gives it (derived here); straight in the logarithm of the pressure, as at 1 bar below it (chosen for play). It leaves under the sea at its floor, elsewhere at the air, in the shares of the surface (their Figure S1), the melt below as that which erupts (chosen for play; `evidence/gases.md` E15).

### O3 Serpentine (`SERPENTINE`)

- Hydrogen of rock the sea turns to serpentine. Under plates, in proportion to the crust made times the share of the surface under sea: 1.2·10^12 a year for the 8.9·10^13 kg (`EARTH_MELT`) of crust an Earth makes under 0.7134 (`EARTH_SEA`) of sea, the 10^7 mol a year on a kilometer of ridge along both flanks of 61 000 km (Worman and others 2016, section 5). Under a still lid none (chosen for play). A sixteenth of it is methane (`methane.md` M6).

### O4 Crust buried and heated (`METAMORPHIC`)

- In proportion to the crust made (chosen for play): 1.2·10^12 for an Earth, the 0.3·10^12 mol of methane a year, 0.6·10^12 of oxygen, that comes of no life (Fiebig and others 2007, as Kasting 2013 gives it), for a crust of 0.25 (`METAMORPHIC_RATIO`) ferric to ferrous iron, the Earth's now (Claire and others 2006, after Holland 1984 and Silver and Chappell 1988). All of it is methane (`methane.md` M6).
- Another crust gives off its ratio over 0.25 to the power −1.7 (`METAMORPHIC_POWER`) times as much, as the gas of metamorphism follows the oxidation of the crust (Catling and others 2001). The power is derived here (E2).

### O5 Iron of the crust (`breathOf`, its `settle`)

- Crust is made with 0.1 (`CRUST_FERRIC`) of its iron ferric, as the basalt of the ridges (Bezos and Humler 2005, as Claire and others 2006 give it), and 7 percent (`CRUST_IRON`) iron (Taylor and McLennan 1995, as Claire and others 2006 give it).
- Each molecule of hydrogen the crust gives off leaves two of its iron ferric, each of oxygen it takes four (Claire and others 2006, equations 25 and 26). Crust that plates or lava bury takes its iron with it. That of a step is found where what its gas oxidizes balances what fresh crust brings.
- An Earth so holds 0.143 ferric, a ratio of 0.167, and gives off twice the 1.2·10^12 of O4.

### O6 Sulfur (`sulfurOf`, `degassedSulfurOf`, `laidSulfurOf`, `pyriteOf`)

- The 0.2 (`ERUPTED`; `gases.md` G5) of the melt that erupts holds 800 ppm (`MELT_SULFUR`), the middle of the basalt of the ridges before it degasses (Saal and others 2002, as Gaillard and Scaillet 2009 give it).
- It gives off its sulfur as hydrogen sulfide, sulfur dioxide and S2, of each as much for its sulfur as the basalt of Gaillard and others (2011, Table S1) by weight at 1, 20, 100 and 400 bar (`VENT_SULFIDE`, `VENT_DIOXIDE`, `VENT_PAIR`), taken as published for the melt and redox of `evidence/gases.md` E15: 0.90, 0.69, 0.38 and 0.15 of it, with 2.5, 0.54, 0.38 and 0.56 of sulfur dioxide to hydrogen sulfide (derived here).
- None at the 2000 bar from which their melt degasses (chosen for play); each gas straight in the logarithm of the pressure between, and as at 1 bar below it (chosen for play); under sea at the pressure on its floor, on the rest at that of the air, as `gases.md` G7.
- An atom counts as three molecules of hydrogen as hydrogen sulfide, two as S2, none as sulfur dioxide (Kasting 2013, equation 2). The ferric iron of the lava that sulfur dioxide takes its oxygen from (their reaction 14) is not followed (chosen for play).
- On solid ground with a sea all of it settles in the sea, wherever it leaves (after Canfield 2004), and is laid in its step as pyrite or sulfate (Holland 2002, equations 4 to 14): from sulfur dioxide pyrite takes 2.5 molecules of hydrogen an atom (`PYRITE_HYDROGEN`; his equation 10; Kasting 2013, equation 11), sulfate gives one (`SULFATE_HYDROGEN`; his equation 12).
- The oxygen of the step takes it as sulfate with the gas that reduces (O1); what reduces is left makes it pyrite, 3.5 an atom from sulfate, the hydrogen before the methane of rock (chosen for play), or with oxygenic life the share not breathed before it makes methane (`life.md` L7). So all is pyrite while the gas that reduces is over, his f of 1 and more, and none while oxygen is to spare.
- Pyrite takes half an iron an atom, ferrous and staying so: the Fe2+ of an anoxic sea (Kasting 2013, after equation 11), reactive iron of sediments in one with oxygen (Canfield 2004). It bounds nothing and is counted nowhere else: the vents of the Earth give 3·10^11 mol of iron a year (Holland 2006), four times what the pyrite of an Earth asks (E10).
- With no sea, or on molten ground, its end is not followed: it counts as gas alone.

### O7 Molten rock takes oxygen (`ferricOf`, `oxygenIn`, `oxygenShared`)

- Air and molten rock share oxygen under its pressure. The rock is as hot as its ground, or as it froze if it did in that step, and as its mantle until the last magma ocean freezes (`meltUnder`). Its ferric share is that Hirschmann (2022, equation 21, table 2) fits to 478 silicate liquids at 1468 to 2197 K and 1 bar, the peridotites of Sossi and others (2020) among them, for rock like the Earth's (McDonough and Sun 1995), whose composition comes to −116 K of his 4158 over the heat (`FERRIC_WARM`; derived here).
- At 2000 K 0.17 of the iron is ferric under 10^-4 bar, 0.55 under 1, 0.88 under 10^4; more in E3. Beyond his heats and above the pressure of air it extrapolates, and often. Pressure on the liquid and the fugacity of dense oxygen nearly cancel and are left out (chosen for play; E4).
- The rock starts with the ferric share its redox (`gases.md` G6) gives it at 1473 K (`DEGASSING`, `laidFerric`), 0.013 to 0.16 (derived here), and never gives off more oxygen than it took. All the iron of the rock of an Earth, 6.26 percent (`MANTLE_IRON`; McDonough and Sun 1995, as Claire and others 2006 give it), holds the oxygen of 29 oceans once ferric.

### O8 Which rock takes part (`meltUnder`, `moltenIn`, `pooledOf`)

- The ground is molten (chosen for play) before the last magma ocean freezes (`water.md` W6); later, on a body that has run away, while the ground under the steam it starts a step with is as hot as rock starts to melt there (`heat.md`, "When rock melts"); on another, while the ground of the step before is.
- Before that ocean freezes all the rock takes part, as with its carbon (`carbon.md` C2). Later all that lies over the depth where its adiabat meets its solidus does (Schaefer and others 2016, equation 16; Krissansen-Totton and others 2021, section A.2), with the adiabat of the hotter of mantle and ground, as a mantle is never over 2000 K (`ROCK_MOLTEN`) and one that cooled under its steam is no cooler than its ground (chosen for play), and the dry solidus: shares in E3.
- The melt made during a step (`gases.md` G3) takes part and takes its oxygen down with it (chosen for play). Rock that freezes keeps the oxygen it holds; rock that melts again brings the mean of the solid rock (Krissansen-Totton and others 2021, in their code); the solid rock takes no more.
- The oxygen its magma takes does not change the redox of its mantle (chosen for play). What a step takes of the oxygen of the air to space the melt gives back in the next (chosen for play).

### O9 Gas that reduces over a melt (`oxygenShared`)

- Lava then takes no oxygen of its own. Of the gas that reduces the share 1 − (p₀/p)^½ takes that of melt and air and the rest stays hydrogen, p being the pressure of oxygen and p₀ (`ferricBars`) the one under which the rock would hold the ferric iron it started with (derived here; E3).

### O10 Sea (`oxygenInSea`, `henryOf`, `waterFrozen`, `seaHeld`)

- A sea with open water and the air share oxygen by Henry's law, 1.27·10^-3 mol in a kilogram for each bar at 298 K, by the guideline of the IAPWS (G7-04) for 274 to 617 K, at the heat of the ground, and at 616.52 K (`HENRY_MOST`) beyond (chosen for play). Under pressure less, as oxygen takes 31.7 cm³ a mole (`OXYGEN_SWELL`) in water (Bittig and others 2018, after Enns and others 1965). What the fugacity of dense oxygen adds is left out (chosen for play; E5).
- Only liquid holds it, so the sea counts down to the pressure under which water as warm as its surface freezes, 0.63 GPa at 273 K, 2.2 at 355, 13 at 647 (`ICE_SIX`, `ICE_SEVEN`; Wagner and others 2011, as the IAPWS gives it in R14-08, equations 4 and 5), as rich in oxygen all through (chosen for play).
- Its ground and open water are those of the step before (chosen for play). It gives all of it back as it boils or freezes over (chosen for play).

### O11 Lava on land (`DRY_OXIDISED`)

- Lava on solid land, all the melt made, takes 10^-2.5 of the oxygen its ferrous iron could take, the middle of the 10^-4 to 10^-1 that Krissansen-Totton and others (2021) draw for it (chosen for play).

### O12 Hydrogen left in the air (`hydrogenOf`)

- What is left of the gas that reduces escapes as fast as hydrogen diffuses up through the air: 2.5·10^13 molecules a second (`ESCAPING`) on a square centimeter of an Earth times its share of the air (Walker 1977, as Claire and others 2006, equation 9, and Catling and others 2001 give it). That share is held in the air whether the body grips hydrogen or not, as Ramirez and Kaltenegger (2017) take it to escape. The methane of life escapes with it and the hydrogen water frees from it joins the gas left (`methane.md` M2 to M4), save where life turns all of it into methane (`life.md` L4).
- The rate grows with the pull and the weight of a molecule of the air, the diffusion kept at that of the Earth (chosen for play). The hydrogen is never more than the heavy air it is in (`SPARE_MOST`), as the coldest band of the step before holds that (chosen for play).
- It warms by its own pairs (`greenhouse.md` H5); pairs with nitrogen and carbon dioxide are left out.

## How close is close enough

In `oxygen.test.ts`, by the start of its test's name:

- "molten rock of the Earth holds": 0.06 of the iron, against the peridotites of Hirschmann (2022, equation 34) at 2173 K and 10^-4.97 to 10^-0.97 bar.
- "a mantle is molten from its ground": 0.07 to 0.11 of an Earth at 2000 K, 0.4 to 0.8 at 2300, all at 2700. "all the iron of the mantle": 28 to 30 oceans.
- "air and melt share", "rock that freezes", "a sea that boils": oxygen kept to 10^-6 and 10^-9 of what is given.
- "water holds the oxygen": 10^-3 of the logarithm; 1.135 ± 0.01 under 100 bar. "warm water freezes": 10^-3. "a sea as wide as seventy": 0.45 to 0.6 of the oxygen aloft.

In `heat.test.ts`, "the gas of a mantle is more reduced": hydrogen over water 1.6 to 2.1 times at 1 bar what it is at 100 (Gaillard and others 2011).

In `redox.test.ts`: serpentine and metamorphism of an Earth 4 percent, fresh crust 3 to 5 times as much; sulfur left 0.85 to 0.95 at 1 bar, 0.13 to 0.17 at 400; ridges 0.2 to 1.8·10^11 mol of sulfur (Kagoshima and others 2015); sulfur dioxide over hydrogen sulfide 2 to 9 in air and 0.3 to 0.6 at 20 to 400 bar (Gaillard and others 2011: 2 to 9 once land stands, 0.4 under the sea); the volcanoes of an Earth 0.1 to 0.3·10^12 mol of sulfur a year (Holland 2002: 0.3 to 1; issue #48); hydrogen of 10^12 mol a year 1.4 to 1.7·10^-4 of the air.

Elsewhere:

- Gate `venus` "free 3.36 oceans": at most 1 bar of oxygen as Venus holds, held at 97 by issue #47; 70 to 115 of carbon dioxide, held at 125 by issue #79; 690 to 780 K; its water the Earth's for its mass (`evidence/carbon.md` E9).
- Gas that reduces of an Earth, none: Kasting (2013) allows 1.2 to 8.4·10^12 from volcanoes. Hydrogen of its past, none: at most 10^-2 bar 3.0 to 2.7 billion years ago (Catling and Zahnle 2020). Oxygen of red dwarfs, none.

## Known wrong

- A free Venus of the Earth's water, 3.36 oceans, keeps 96.5 bar of oxygen (gate `venus`) where Venus holds at most 1, one of 2.5 oceans 41, and one of 2 to 12.2 oceans 8 to 323 bar. Its carbon comes with its water, so a Venus with less water has too little carbon dioxide, and sinks that take tens of bar are lacking; its ions, 3 to 6·10^24 a second now (Gillmann and others 2022, section 2.3.1), take about 10^12 years a bar (computed here). How it lost its oxygen is not settled (E6). Issue #47.
- The melt and the sulfur of an Earth with no life give off 0.68·10^12 a year (E1) where its volcanoes give 4.8 ± 3.6·10^12 (Kasting 2013); `gases.md` has the melt's. Its volcanoes give off 0.15·10^12 mol of sulfur a year where Holland (2002) gives 0.3 to 1 (E9). Issue #48.
- Hydrogen of the iron of melt that crystallizes, made ferric by the water of the melt, is left out: 3·10^12 mol a year at the ridges now, a lower bound (Worman and others 2020), 0.27 of the gas that reduces once added. With it, at detail 1 and 8, the card's Earth keeps under 10^-6 of the oxygen of now at every age, as without, K 0.28 to 0.41 from 2.6 billion years ago (computed here); without, it buries 1.9 to 2.1·10^12 mol of carbon a year now where Holland (2002) gives 10 ± 3.3 (E10). Issue #81.
- An Earth lays all the sulfur of its volcanoes as pyrite at every age, and would at the oxygen of now, where Holland (2002) lays about half of new sulfur as pyrite and Canfield (2004) about 0.3 of all sulfur now (E10): its sea keeps no sulfate, and the share of what life makes that is not breathed is 26 times its sulfur. Issue #82.
- The f of Holland (2002) as Kump and Barley (2007) write it is −4.2 for the gas of an Earth under its sea and −0.9 for all of it, where vents give 1.04 and all volcanoes some 0.69: its gas carries 14 molecules of carbon dioxide for each atom of sulfur (E9). Issue #48.
- The air Krissansen-Totton and others (2021) find rich in oxygen around a Sun over about 50 oceans or under 0.3 is not made: it starts from slow escape past a cold top of 210 K, where ours is at 145 K (E8). Issue #49.
- The oxygen magma takes does not oxidize its gas, where it would once the magma is full (Wordsworth, Schaefer and Fischer 2018). Solid rock takes none, where a mantle that turns over could take thousands of bar (Zahnle and Catling 2017, section 6.4). Issue #50.

## Left out

- Hydrogen of rock of a still lid under its sea, of water a stratosphere lets through below the runaway.
- Iron of vents laid as magnetite in a sea without oxygen: probably under 3·10^12 mol a year while the great banded iron was laid, ten times the vents of now, taking 5·10^11 mol of oxygen as magnetite (Holland 2006), 10^12 of hydrogen, a third an iron, and 1.5·10^12 were all of it made ferric, half an iron (Kasting 2013, after his equation 5). Kasting counts the magnetite of banded iron and of serpentine as one term; that of serpentine is counted here (O3).
- Sulfur that plates take down and arcs bring back, most of what volcanoes give off (Kagoshima and others 2015): the sulfur of a mantle is a share of its melt, not a stock, so what is laid stays; Canfield (2004) takes down little now and 3.6 to 9·10^11 mol a year under a sea of sulfide. The sulfate a sea keeps, sulfur of vents, pyrite and sulfate of old rock weathered and laid again (Holland 2002, his Tables A1 and A2), and whether a sea without life makes pyrite.
- Oxygen taken by a crust under the sea, held by melt as molecules or taken by the metal of a core, for which no measure was found.
- Carbon monoxide and sulfur in the air; the slower escape of hydrogen where hard light is too weak to drive it.
