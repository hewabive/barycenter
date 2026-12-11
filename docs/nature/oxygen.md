# Oxygen and reducing gas

Owns: the balance of reducing gas against the oxygen of lost water in the air, melt, rock, sea and crust of a solid body formed inside the frost line; the hydrogen left in its air.
Not here: mantle redox and gas `gases.md` G6, G7; water lost `water.md`, `moist-leak.md`; heavy air lost `air-escape.md`; its warming and light `greenhouse.md` H6, H7, `albedo.md` L8; steam `steam.md`; melting rock `heat.md`; condensing `vapor.md`.
Comparisons: `evidence/oxygen.md`. Counts: `../generated/census.md`, `oxygen-0.2` to `oxygen-10000`.
Code: `packages/nature/src/redox.ts` (`breathOf`, `sulfurRatioOf`), `oxygen.ts`, `shaped.ts` (`breathAt`, `coverOver`, `seepAt`).
Tests: `packages/nature/test/oxygen.test.ts`, `redox.test.ts`, `biota.test.ts` (oxygen of life); gate `venus` and `solar` (`rows.ts`).
In mol a year of hydrogen and of oxygen.

## Rules

### O1 Balance of a step (`breathOf`)

- Kept each step (`Ledger`). Five sources reduce: melt O2, serpentine O3, crust O4, the organic store heated (`life.md` L5) and sulfur O6, laid by a sea as sulfate or pyrite. The store takes an oxygen a carbon it weathers, at the step's oxygen (L5).
- Air and sea oxygen takes first the reducing gas, half a molecule a hydrogen, save where oxygenic life takes it (`life.md` L7), then lava (O11), then life's methane, two for each burnt, one for each whose hydrogen escapes (`methane.md` M2, M5) as the store weathers; the rest stays, lost with the heavy air (`air-escape.md` A3). An open sea shares it (O10), molten ground O7 to O9.
- Reducing gas over that is hydrogen (O12) and rock's methane (`methane.md` M6).
- O2, O3, O6, O11 and `life.md` L5's land read as sea the walk's water on the ground, none under steam (Krissansen-Totton and others 2021, A.5, A.11 to A.13; Warren and Kite 2023, equation 18).

### O2 Gas of the melt (`givenOf`, `ventedOxygenOf`, `reducingVentedOf`)

- Hydrogen and carbon monoxide as `gases.md` G7 splits them, the monoxide from the mantle's carbon, not what plates bring up (chosen for play).
- At the vent its gas is 0.76, 0.37 and 0.18 decades less oxidized at 1, 20 and 100 bar, none from 400 down, at every redox, as the monoxide over dioxide of Gaillard and others (2011, Table S1; `VENT_MONOXIDE`, `VENT_DIOXIDE`; derived here); straight in log pressure, as at 1 bar below (chosen for play). It leaves at the sea floor or the air in the surface's shares (their Figure S1), the melt below as what erupts (chosen for play; `evidence/gases.md` E15).

### O3 Serpentine (`SERPENTINE`)

- Hydrogen of rock the sea serpentinizes under plates, crust made times share under sea: 1.2·10^12 a year for the 8.9·10^13 kg (`EARTH_MELT`) an Earth makes under 0.7134 (`EARTH_SEA`) of sea, 10^7 mol a year a kilometer of ridge, both flanks, over 61 000 km (Worman and others 2016, section 5). None under a still lid (chosen for play). A sixteenth is methane (`methane.md` M6).

### O4 Crust buried and heated (`METAMORPHIC`)

- Crust carried down and heated unmelted gives it off (Kasting 2013), as plates take it down (`gases.md` G4) or a still lid buries it past where carbonate breaks down (`carbon.md` C4), as fast as made (Foley and Smye 2018, equations 15, 20 and 26, for carbon dioxide alone); none if it sinks first or the ground is molten (O8).
- A kilogram gives the Earth's (chosen for play): 1.2·10^12 for the crust an Earth makes (O3), 0.3·10^12 mol of abiotic methane a year, 0.6·10^12 of oxygen (Fiebig and others 2007, as Kasting 2013 gives it), at 0.25 (`METAMORPHIC_RATIO`) ferric to ferrous iron, its crust's now (Claire and others 2006, after Holland 1984 and Silver and Chappell 1988). All is methane (`methane.md` M6).
- Another ratio gives (ratio/0.25)^−1.7 (`METAMORPHIC_POWER`) times as much, its fluid taking the crust's oxidation (O5; Claire and others 2006, section 5.1.2; Catling and others 2001); the power derived here (E2).

### O5 Iron of the crust (`breathOf`, its `settle`)

- Crust is 7 percent (`CRUST_IRON`) iron (Taylor and McLennan 1995), 0.1 (`CRUST_FERRIC`) of it ferric as in ridge basalt (Bezos and Humler 2005), both as Claire and others (2006) give them.
- Each hydrogen molecule the crust gives off leaves two iron ferric, each oxygen it takes four (Claire and others 2006, equations 25 and 26). A step settles its crust held and made at the share where the ferric its gas there and lava (O11) make balances fresh crust (`SETTLE_HALVINGS`).
- Crust lost by plates or foundering (`gases.md` G4), new crust among it, takes its iron and oxygen to the mantle at its mean (Krissansen-Totton and others 2021, A.13; Foley and Smye 2018, equations 15, 27, 28); crust only buried (O4) stays. An Earth now sinks 1.2 to 1.3·10^12 of oxygen at 0.143 ferric (computed here).

### O6 Sulfur (`sulfurOf`, `degassedSulfurOf`, `laidSulfurOf`, `pyriteOf`)

- The erupting 0.2 (`ERUPTED`; `gases.md` G5) of melt holds 800 ppm (`MELT_SULFUR`), mid ridge basalt before it degasses (Saal and others 2002, as Gaillard and Scaillet 2009 give it).
- It gives off sulfur as hydrogen sulfide, sulfur dioxide and S2 by weight as the basalt of Gaillard and others (2011, Table S1) at 1, 20, 100 and 400 bar (`VENT_SULFIDE`, `VENT_DIOXIDE`, `VENT_PAIR`), for the melt and redox of `evidence/gases.md` E15: 0.90, 0.69, 0.38 and 0.15 of it, sulfur dioxide over hydrogen sulfide 2.5, 0.54, 0.38 and 0.56 (derived here).
- None at the 2000 bar their melt degasses from, straight in log pressure between, as at 1 bar below (chosen for play); it leaves as O2's gas.
- An atom counts three hydrogens as hydrogen sulfide, two as S2, none as sulfur dioxide (Kasting 2013, equation 2). Lava's ferric iron whose oxygen sulfur dioxide takes (their reaction 14) is not followed (chosen for play).
- On solid ground with a sea it all settles there that step, wherever it leaves (after Canfield 2004), as pyrite or sulfate (Holland 2002, equations 4 to 14): pyrite takes 2.5 hydrogens an atom from sulfur dioxide (`PYRITE_HYDROGEN`; his equation 10; Kasting 2013, equation 11), sulfate gives one (`SULFATE_HYDROGEN`; his equation 12).
- The step's oxygen takes it as sulfate with the reducing gas (O1); reducing gas left makes it pyrite, 3.5 an atom from sulfate, hydrogen before rock's methane (chosen for play), or with oxygenic life the share unbreathed before it makes methane (`life.md` L7): all pyrite while reducing gas is over, his f ≥ 1, none while oxygen is spare.
- Pyrite takes half an iron an atom, ferrous and staying so, the Fe2+ of an anoxic sea (Kasting 2013, after equation 11), reactive iron of sediments in one with oxygen (Canfield 2004). It bounds nothing: the Earth's vents give 3·10^11 mol of iron a year (Holland 2006), four times an Earth's pyrite's need (E10).
- With no sea or on molten ground it counts as gas, its end not followed.

### O7 Molten rock takes oxygen (`ferricOf`, `oxygenIn`, `oxygenShared`)

- Air and molten rock share oxygen under its pressure, the rock at its ground's heat, as it froze that step or as its last impact's heat holds it (`meltUnder`). Its ferric share is Hirschmann's (2022, equation 21, table 2) fit to 478 silicate liquids at 1468 to 2197 K and 1 bar, with the peridotites of Sossi and others (2020), for rock like the Earth's (McDonough and Sun 1995), its composition giving −116 K of his 4158 over the heat (`FERRIC_WARM`; derived here).
- Shares in E3, often past his heats and pressures. Pressure on the liquid and dense oxygen's fugacity nearly cancel, left out (chosen for play; E4).
- The rock starts with the ferric share its redox (`gases.md` G6) gives at 1473 K (`DEGASSING`, `laidFerric`), 0.013 to 0.16 (derived here), never giving off more oxygen than it took. All the iron of an Earth's rock, 6.26 percent (`MANTLE_IRON`; McDonough and Sun 1995, as Claire and others 2006 give it), holds the oxygen of 29 oceans once ferric.

### O8 Which rock takes part (`meltUnder`, `moltenIn`, `pooledOf`)

- The ground is molten in its last magma ocean, under its last impact's steam (`growth.md`, `magmaAt`); else, an impact's heat gone within a million years (Zahnle and others 2007), while the walk's is as hot as rock starts melting (`heat.md`, "When rock melts"): under steam at a step's start, dry the step before's.
- Through that ocean all rock takes part, as its carbon (`carbon.md` C2); else all above where its adiabat, from the hotter of mantle and ground, meets that melting point at the pressure on its ground and of its rock alone above, wet to its foot under steam (Schaefer and others 2016, equation 16; Krissansen-Totton and others 2021, A.2 and Text D), a mantle never over 2000 K (`ROCK_MOLTEN`) nor, cooled under steam, cooler than its ground (chosen for play): shares in E3.
- Melt a step makes (`gases.md` G3) takes part and takes its oxygen down (chosen for play). Rock that freezes keeps its oxygen; rock melting again brings the solid rock's mean (Krissansen-Totton and others 2021, in their code).
- The oxygen of its magma and sunk crust (O5) spreads through all its rock (Krissansen-Totton and others 2021, section 2); its gas (`gases.md` G6) takes the redox at which melt at 1473 K holds that ferric (`redoxHeld`; Wordsworth and others 2018, Figure 14). The melt gives back next step the air's oxygen a step loses to space (chosen for play).

### O9 Gas that reduces over a melt (`oxygenShared`)

- Lava then takes none of its own. The share 1 − (p₀/p)^½ of the reducing gas takes that of melt and air, the rest staying hydrogen, p the oxygen's pressure and p₀ (`ferricBars`) that at which the rock holds its first ferric (derived here; E3).

### O10 Sea (`oxygenInSea`, `henryOf`, `waterFrozen`, `seaHeld`)

- Open water and air share oxygen by Henry's law at the ground's heat, 1.27·10^-3 mol/kg/bar at 298 K, by IAPWS guideline G7-04 for 274 to 617 K, as at 616.52 K (`HENRY_MOST`) beyond (chosen for play); less under pressure, oxygen taking 31.7 cm³/mol (`OXYGEN_SWELL`) in water (Bittig and others 2018, after Enns and others 1965). Dense oxygen's fugacity is left out (chosen for play; E5).
- Only liquid holds it: the sea counts down to where water as warm as its surface freezes, 0.63 GPa at 273 K, 2.2 at 355, 13 at 647 (`ICE_SIX`, `ICE_SEVEN`; Wagner and others 2011, as IAPWS R14-08 gives it, equations 4 and 5), as rich all through (chosen for play).
- Its ground and open water are the step before's; it gives all back boiling or freezing over (chosen for play).

### O11 Lava on land (`DRY_OXIDISED`)

- Lava on solid land, all melt made, takes 10^-2.5 of the oxygen its ferrous iron could, the middle of the 10^-4 to 10^-1 Krissansen-Totton and others (2021) draw (chosen for play), its iron as ferrous as its source's melt (O8, `redoxHeld`; their equation 66), whatever the crust below. Warren and Kite (2023, equation 18 and Methods) oxidize 0.01 of lava erupted, in its step, 0.3 to 0.5 of an Earth's melt: 10^-2.5 to 10^-2.3.

### O12 Hydrogen left in the air (`hydrogenOf`)

- Reducing gas left escapes as fast as hydrogen diffuses up, an Earth's 2.5·10^13 molecules a cm² a second (`ESCAPING`) times its share (Walker 1977, as Claire and others 2006, equation 9, and Catling and others 2001 give it), however the body grips it, as Ramirez and Kaltenegger (2017) take it. Life's methane escapes with it; hydrogen water frees from it joins the gas left (`methane.md` M2 to M4), save where life makes all methane (`life.md` L4).
- The rate grows with pull and the air's molecular weight, diffusion kept at the Earth's (chosen for play). Hydrogen never exceeds the heavy air it is in (`SPARE_MOST`), as the step before's coldest band holds it (chosen for play).
- It warms by its own pairs (`greenhouse.md` H5); pairs with nitrogen and carbon dioxide are left out.

## How close is close enough

In `oxygen.test.ts`, by first words:

- "molten rock of the Earth holds": 0.06 of the iron, against the peridotites of Hirschmann (2022, equation 34) at 2173 K and 10^-4.97 to 10^-0.97 bar.
- "a mantle is molten from its ground": 0.07 to 0.11 of an Earth at 2000 K, 0.4 to 0.8 at 2300, all at 2700. "all the iron of the mantle": 28 to 30 oceans. "the melt of Elral's steam twin" (`life.test.ts`): what its coarse step moves, or 2·10^-3 (chosen for play).
- "air and melt share", "rock that freezes", "a sea that boils": oxygen kept to 10^-6 and 10^-9 of what is given. "a mantle that has taken oxygen": 10^-9 of a decade.
- "water holds the oxygen": 10^-3 of the logarithm; 1.135 ± 0.01 under 100 bar. "warm water freezes": 10^-3. "a sea as wide as seventy": 0.45 to 0.6 of the oxygen aloft.

In `heat.test.ts`, "the gas of a mantle is more reduced": hydrogen over water 1.6 to 2.1 times at 1 bar its value at 100 (Gaillard and others 2011). "crust is heated": 0.95 to 1 of melt over a life.

In `life.test.ts`, the lone Earth and free Venus of 3.36 oceans: no sea under steam over 647 K or more, a flooded sea's share up to 0.003 over; crust sunk, held and made balance to 10^-9 a step; a life's sunk at detail 1 and 8 differs no more than their walks (computed here); the Venus's crust gas as its books.

In `redox.test.ts`:

- serpentine and metamorphism of an Earth, and of the lone Earth now (`life.test.ts`), 4 percent, fresh crust 3 to 5 times as much; hydrogen of 10^12 mol a year 1.4 to 1.7·10^-4 of the air.
- sulfur left 0.85 to 0.95 at 1 bar, 0.13 to 0.17 at 400; ridges 0.2 to 1.8·10^11 mol of sulfur (Kagoshima and others 2015); sulfur dioxide over hydrogen sulfide 2 to 9 in air and 0.3 to 0.6 at 20 to 400 bar (Gaillard and others 2011: 2 to 9 once land stands, 0.4 under the sea); an Earth's volcanoes 0.1 to 0.3·10^12 mol of sulfur a year (Holland 2002: 0.3 to 1; issue #48).
- lava on land 0.003 to 0.005 (O11); crust gas and lava as its books to the settle's width; crust sunk keeps its oxygen to 10^-12, its step's books to 10^-9; an Earth buries the oxygen of 0.5 to 1 of the 12·10^3 kg/s of ferric iron subducted (Lécuyer and Ricard 1999, as Wordsworth and others 2018 give it), the half chosen for play.

Elsewhere:

- Gate `venus`, free rows of up to 2 oceans, where runs reach Venus (E6): at most 1 bar of oxygen, 2 held at 7.5 by issue #47. "free 3.36 oceans" (`evidence/carbon.md` E9): 690 to 780 K; 70 to 115 bar of carbon dioxide, held at 125 by issue #79; oxygen held at 65 by issue #47.
- An Earth's reducing gas, none: Kasting (2013) allows 1.2 to 8.4·10^12 from volcanoes. Its past hydrogen, none: at most 10^-2 bar 3.0 to 2.7 billion years ago (Catling and Zahnle 2020). Red dwarfs' oxygen, none.

## Known wrong

- Gate `venus` "free 3.36 oceans" keeps 64.9 bar of oxygen, Venus 0, no target: no run reaches it from over 3.3 oceans (E6); sinks take at most the oxygen of 300 to 500 m of water, 1000 at FMQ−4: 24 to 40 and 79 bar, 16/18 by weight, 0.079 bar/m (Warren and Kite 2023, sections 1, 3; computed here). Ions take some 10^12 years a bar (Gillmann and others 2022, section 2.3.1; computed here). Issue #47.
- Dry crust buried gives reducing gas at the Earth's wet pace (O4): 92 of that Venus's 99 bar of O4 after 133 million years (computed here). Issue #284.
- Reducing gas leaves no oxidation in its source (O8), as Krissansen-Totton and others (2021, equation 70) book: 1.68·10^12 mol a year now from a lifeless Earth's melt and serpentine (E1). Issue #279.
- A lifeless Earth's melt and sulfur give off 0.57·10^12 a year (E1), the Earth's volcanoes 4.8 ± 3.6·10^12 (Kasting 2013). Its volcanoes give 0.15·10^12 mol of sulfur a year, Holland's (2002) 0.3 to 1; his f (Kump and Barley 2007) is −0.9 in all, all volcanoes' some 0.69 (E9). Issue #48.
- Left out: hydrogen of melt whose iron its water makes ferric as it crystallizes, at least 3·10^12 mol a year at ridges now (Worman and others 2020), 0.27 of the reducing gas if added. With or without it the card's Earth keeps under 10^-6 of today's oxygen at every age at detail 1 and 8, K 0.28 to 0.41 from 2.6 billion years ago (computed here); without, it buries 1.9 to 2.1·10^12 mol of carbon a year now, Holland (2002) 10 ± 3.3 (E10). Issue #81.
- An Earth lays all its volcanoes' sulfur as pyrite at every age, and would at today's oxygen, where Holland (2002) lays about half of new sulfur so, Canfield (2004) about 0.3 of all now (E10): its sea keeps no sulfate. Issue #82.
- The oxygen-rich air Krissansen-Totton and others (2021) find around a Sun over about 50 oceans or under 0.3 is not made: it starts from slow escape past a cold top of 210 K, ours 145 K (E8). Issue #49.
- O2, O3, O6 and O11 read ice on an airless body as sea. Issue #295.
- New crust is laid at 0.1 ferric (O5), its source melt 0.13 to 0.16 (computed here). Issue #312.
- Serpentine (O3) forms on ground above the 973 K it is stable to (Krissansen-Totton and others 2021, A.12). Issue #296.

## Left out

- Hydrogen of rock of a still lid under its sea, of water a stratosphere passes below the runaway.
- Vent iron laid as magnetite in an anoxic sea: likely under 3·10^12 mol a year as banded iron was laid, ten times today's vents, taking 5·10^11 mol of oxygen (Holland 2006), 10^12 of hydrogen at a third an iron (Kasting 2013, after equation 5), his term with serpentine, here O3.
- Sulfur plates take down and arcs bring back, most of what volcanoes give off (Kagoshima and others 2015): a mantle's sulfur is a share of its melt, not a stock, so what is laid stays; Canfield (2004) takes down little now, 3.6 to 9·10^11 mol a year under a sulfidic sea. The sulfate a sea keeps, vent sulfur, old pyrite and sulfate weathered and laid again (Holland 2002, Tables A1 and A2), whether a lifeless sea makes pyrite.
- Oxygen a crust under the sea takes, melt holds as molecules or the metal of a core takes: unmeasured.
- Carbon monoxide and sulfur in the air; hydrogen's slower escape where hard light is too weak for it.
