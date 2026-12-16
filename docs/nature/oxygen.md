# Oxygen and reducing gas

Owns: the balance of reducing gas against the oxygen of lost water in the air, melt, rock, sea and crust of a solid body formed inside the frost line; the hydrogen left in its air.
Parts: the hydrogen of serpentine (O3) in [serpentine](serpentine.md); the sulfur of melt (O6) in [sulfur](sulfur.md); the oxygen molten rock and the sea take (O7 to O10) in [sinks](sinks.md).
Not here: mantle redox and gas `gases.md` G6, G7; water lost `water.md`, `moist-leak.md`; heavy air lost `air-escape.md`; its warming and light `greenhouse.md` H6, H7, `albedo.md` L8; steam `steam.md`; melting rock `rock.md`; condensing `vapor.md`.
Comparisons: `evidence/oxygen.md`. Counts: `../generated/census.md`, `oxygen-0.2` to `oxygen-10000`.
Code: `packages/nature/src/redox.ts` (`breathOf`, `hydrogenOf`, `METAMORPHIC`, `DRY_OXIDISED`), `heat.ts` (`givenOf`, `ventedOxygenOf`, `reducingVentedOf`), `shaped.ts` (`breathAt`).
Tests: `packages/nature/test/redox.test.ts`, `heat.test.ts`, `life.test.ts`; gate `solar`, `venus` (`rows.ts`).
In mol a year of hydrogen and of oxygen.

## Rules

### O1 Balance of a step (`breathOf`)

- Kept each step (`Ledger`). Five sources reduce: melt O2, serpentine `serpentine.md` O3, crust O4, the organic store heated (`organic.md` L5) and sulfur `sulfur.md` O6, laid by a sea as sulfate or pyrite. The store takes an oxygen a carbon it weathers, at the step's oxygen (L5).
- Air and sea oxygen takes first the reducing gas, half a molecule a hydrogen, save where oxygenic life takes it (`oxygenic.md` L7), then lava (O11), then life's methane, two for each burnt, one for each whose hydrogen escapes (`methane.md` M2, M5) as the store weathers; the rest stays, lost with the heavy air (`air-escape.md` A3). An open sea shares it (`sinks.md` O10), molten ground `sinks.md` O7 to O9.
- Reducing gas over that is hydrogen (O12) and rock's methane (`methane-rock.md` M6).
- The interior gains what lava (O11) and molten rock (`sinks.md` O7) take and what the reducing gas asks, the gas's whether the air pays for it or it escapes (Krissansen-Totton and others 2021, equation 70 and Text B). Each source keeps what its gas leaves: melt as O2 says, serpentine in the mantle (`serpentine.md` O3), crust in its iron (O5), the organic store as the carbon it loses (`organic.md` L5); sulfur's is not followed (`sulfur.md` O6). The crust keeps too the iron oxide an anoxic sea lays, which life pays (`phosphorus.md` L9).
- O2, `serpentine.md` O3, `sulfur.md` O6, O11 and `organic.md` L5's land read as sea the walk's water on the ground, none under steam (Krissansen-Totton and others 2021, A.5, A.11 to A.13; Warren and Kite 2023, equation 18).

### O2 Gas of the melt (`givenOf`, `ventedOxygenOf`, `reducingVentedOf`)

- Hydrogen and carbon monoxide as `gases.md` G7 splits them, the monoxide from the mantle's carbon, not what plates bring up (chosen for play).
- At the vent its gas is 0.76, 0.37 and 0.18 decades less oxidized at 1, 20 and 100 bar, none from 400 down, at every redox, as the monoxide over dioxide of Gaillard and others (2011, Table S1; `VENT_MONOXIDE`, `VENT_DIOXIDE`; derived here); straight in log pressure, as at 1 bar below (chosen for play). It leaves at the sea floor or the air in the surface's shares (their Figure S1), the melt below as what erupts (chosen for play; `evidence/gases.md` E15).
- It leaves half an oxygen molecule for each hydrogen and monoxide (Krissansen-Totton and others 2021, equation 43) in its source (O1): the mantle, or over molten ground the melt, as that shares the air's (`sinks.md` O8).

### O4 Crust buried and heated (`METAMORPHIC`)

- Crust carried down and heated unmelted gives it off (Kasting 2013), as plates take it down (`gases.md` G4) or a still lid buries it past where carbonate breaks down (`carbon.md` C4), as fast as made (Foley and Smye 2018, equations 15, 20 and 26, for carbon dioxide alone); none if it sinks first or the ground is molten (`sinks.md` O8).
- A kilogram gives the Earth's (chosen for play): 1.2·10^12 for the crust an Earth makes (`serpentine.md` O3), 0.3·10^12 mol of abiotic methane a year, 0.6·10^12 of oxygen (Fiebig and others 2007, as Kasting 2013 gives it), at 0.25 (`METAMORPHIC_RATIO`) ferric to ferrous iron, its crust's now (Claire and others 2006, after Silver and Chappell 1988 and the 0.22 Holland 1984, page 52, takes for basaltic melt at 1200 °C). All is methane (`methane.md` M6).
- Another ratio gives (ratio/0.25)^−1.7 (`METAMORPHIC_POWER`) times as much, its fluid taking the crust's oxidation (O5; Claire and others 2006, section 5.1.2; Catling and others 2001); the power derived here (E2).

### O5 Iron of the crust (`breathOf`, its `settle`)

- Crust is 7 percent (`CRUST_IRON`) iron (Taylor and McLennan 1995), as Claire and others (2006) give it.
- New crust is laid at the ferric share of the melt its mantle gives (`laidFerric`, `sinks.md` O7), the mantle paying that oxygen (`sinks.md` O8): their melt holds the redox of its source rock (Krissansen-Totton and others 2021, A.10), and the crust they oxidize the ferrous share of their one interior (their equations 63 and 66). The lone Earth lays 0.13 to 0.15 over its life (computed here), over the 0.1 (`CRUST_FERRIC`) of ridge basalt (Bezos and Humler 2005) Claire and others (2006) lay, kept for a body with no crust yet.
- Each hydrogen molecule the crust gives off leaves two iron ferric, each oxygen it takes four (Claire and others 2006, equations 25 and 26), each iron the sea lays as oxide one (`phosphorus.md` L9), at the oxygen the step starts with. A step settles its crust held and made at the share where the ferric its gas there, lava (O11) and the oxide make balances fresh crust (`SETTLE_HALVINGS`).
- Crust lost by plates or foundering (`gases.md` G4), new crust among it, takes its iron and oxygen to the mantle at its mean (Krissansen-Totton and others 2021, A.13; Foley and Smye 2018, equations 15, 27, 28); crust only buried (O4) stays. The lone Earth without life now sinks crust at 0.175 ferric laid at 0.146, some 0.8·10^12 of oxygen a year over what its mantle paid (computed here).

### O11 Lava on land (`DRY_OXIDISED`)

- Lava on solid land, all melt made, takes 10^-2.5 of the oxygen its ferrous iron could, the middle of the 10^-4 to 10^-1 Krissansen-Totton and others (2021) draw (chosen for play), its iron as ferrous as its source's melt (`sinks.md` O8, `redoxHeld`; their equation 66), whatever the crust below. Warren and Kite (2023, equation 18 and Methods) oxidize 0.01 of lava erupted, in its step, 0.3 to 0.5 of an Earth's melt: 10^-2.5 to 10^-2.3.

### O12 Hydrogen left in the air (`hydrogenOf`)

- Reducing gas left escapes as fast as hydrogen diffuses up, an Earth's 2.5·10^13 molecules a cm² a second (`ESCAPING`) times its share (Walker 1977, equation 4-46; Claire and others 2006, equation 9), however the body grips it, as Ramirez and Kaltenegger (2017) take it. Life's methane escapes with it; hydrogen water frees from it joins the gas left (`methane.md` M2 to M4), save where life makes all methane (`organic.md` L4).
- The rate grows with pull and the air's molecular weight, diffusion kept at the Earth's (chosen for play). Hydrogen never exceeds the heavy air it is in (`SPARE_MOST`), as the step before's coldest band holds it (chosen for play).
- It warms by its own pairs (`greenhouse.md` H5); pairs with nitrogen and carbon dioxide are left out.

## How close is close enough

In `heat.test.ts`, "the gas of a mantle is more reduced": hydrogen over water 1.6 to 2.1 times at 1 bar its value at 100 (Gaillard and others 2011). "crust is heated": 0.95 to 1 of melt over a life.

In `life.test.ts`, the lone Earth and free Venus of 3.36 oceans: no sea under steam over 647 K or more, a flooded sea's share up to 0.003 over; crust sunk, held and made balance to 10^-9 a step; "the redox of oxygen, iron and hydrogen stays in the books", to the settle's width and 10^-9 a step; a life's sunk at detail 1 and 8 differs no more than their walks (computed here); the Venus's crust gas as its books.

In `redox.test.ts`:

- serpentine and metamorphism of an Earth, and of the lone Earth now (`life.test.ts`), 4 percent, crust of ridge basalt, 0.1 ferric, 3 to 5 times as much; hydrogen of 10^12 mol a year 1.4 to 1.7·10^-4 of the air.
- lava on land 0.003 to 0.005 (O11); crust gas and lava as its books to the settle's width; crust sunk keeps its oxygen to 10^-12, its step's books to 10^-9; the gas that reduces leaves in its source what the air pays to 10^-12; new crust laid at its source's share, the mantle paying its oxygen, to 10^-12; the crust an Earth sinks takes down, over the share it was laid at, the oxygen of 0.5 to 1 of the 12·10^3 kg/s of ferric iron subducted (Lécuyer and Ricard 1999, as Wordsworth and others 2018 give it), the half chosen for play.

Elsewhere:

- Gate `venus`, in partial pressures: Venus as measured, at most 1 bar of oxygen, from at least one free row whose water kept from the core lies in the 0.07 to 3.3 oceans Krissansen-Totton and others (2021) reach it from (E6); each row that meets it carries the bound. Their Figure S8 holds only the runs that reach Venus: their code at the medians of its ranges leaves 11.6 bar from 1.74 oceans (E6).
- The other free rows are guards with no target, held at the oxygen they give, as no published work reaches Venus from each water: lava and gas that reduces take at most the oxygen of 300 m of water, 500 under ground molten in a runaway (Warren and Kite 2023, sections 1, 3), ions some 10^12 years a bar (Gillmann and others 2022, section 2.3.1; computed here). "free 3.36 oceans" (`evidence/carbon.md` E9): 690 to 780 K; 70 to 115 bar of carbon dioxide.
- An Earth's reducing gas, none: Kasting (2013) allows 1.2 to 8.4·10^12 from volcanoes. Its past hydrogen, none: at most 10^-2 bar 3.0 to 2.7 billion years ago (Catling and Zahnle 2020). Red dwarfs' oxygen, none.

## Known wrong

- Dry crust buried gives reducing gas at the Earth's wet pace (O4): nearly all O4 gives that Venus comes after 133 million years (computed here). Issue #284.
- A lifeless Earth's melt and sulfur give off a tenth of the Earth's volcanoes' 4.8 ± 3.6·10^12 (Kasting 2013; E1), and half Holland's (2002) least sulfur, 0.3 to 1·10^12; his f (Kump and Barley 2007) is below zero in all, all volcanoes' some 0.69 (E9). Issue #48.
- Left out: hydrogen of melt whose iron its water makes ferric as it crystallizes, at least 3·10^12 mol a year at ridges now (Worman and others 2020), a quarter of the reducing gas if added. Either way the card's Earth keeps under 10^-6 of today's oxygen at detail 1 and 8 from 2.6 billion years ago, K 0.050 to 0.107 without it and 0.040 to 0.061 with it (computed here; solar sheet E31, E32); without, it buries under a quarter of Holland's (2002) 10 ± 3.3·10^12 of carbon now (E10).
- O2, `serpentine.md` O3, `sulfur.md` O6 and O11 read ice on an airless body as sea. Issue #295.
- One crust takes lava's oxygen at its top (O11) and gives the gas of O4 from its body, where Claire and others (2006) keep the two in boxes apart, so oxidation at the top lowers the reducing gas from below, by at most the order of the 6 bar of oxygen lava takes over the life of the free Venus of 3.36 oceans, and by 4 to 7 percent as banded iron joins it on the lone Earth (computed here).

## Left out

- Hydrogen of rock of a still lid under its sea, of water a stratosphere passes below the runaway.
- Vent iron laid as magnetite in an anoxic sea: likely under 3·10^12 mol a year as banded iron was laid, ten times today's vents, taking 5·10^11 mol of oxygen (Holland 2006), 10^12 of hydrogen at a third an iron (Kasting 2013, after equation 5), his term with serpentine, here `serpentine.md` O3.
- Carbon monoxide and sulfur in the air; hydrogen's slower escape where hard light is too weak for it: today's lifts at most some 1.3·10^13 mol of oxygen a year of it from an Earth (Holland 1984, page 92; derived here).
