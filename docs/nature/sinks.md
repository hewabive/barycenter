# Sinks of oxygen

The oxygen of the air that molten rock and the sea take and give back, and which rock takes part, in the balance of [oxygen](oxygen.md) O1. Comparisons: `evidence/oxygen.md` and `evidence/sinks.md`.
Code: `packages/nature/src/oxygen.ts` (`ferricOf`, `oxygenIn`, `oxygenShared`, `moltenIn`, `oxygenInSea`, `waterFrozen`), `redox.ts` (`pooledOf`), `shaped.ts` (`meltUnder`, `seaHeld`, `coverOver`), `physics.ts` (`fledWithin`).
Tests: `packages/nature/test/oxygen.test.ts`, `life.test.ts`, `past.test.ts`; gate `venus` (`rows.ts`).

## Rules

### O7 Molten rock takes oxygen (`ferricOf`, `oxygenIn`, `oxygenShared`)

- Air and molten rock share oxygen under its pressure, the rock at its ground's heat, as it froze that step or as its last impact's heat holds it (`meltUnder`). Its ferric share is Hirschmann's (2022, equation 21, table 2) fit to 478 silicate liquids at 1468 to 2197 K and 1 bar, with the peridotites of Sossi and others (2020), for rock like the Earth's (McDonough and Sun 1995), its composition giving −116 K of his 4158 over the heat (`FERRIC_WARM`; derived here).
  - The heat of the impact is read within a step along the parts the walk spent it by, the same however late the body is read (`storeAt`; `past.test.ts`).
- Shares in E3, often past his heats and pressures. Pressure on the liquid and dense oxygen's fugacity nearly cancel, left out (chosen for play; E4).
- The rock starts with the ferric share its redox (`gases.md` G6) gives at 1473 K (`DEGASSING`, `laidFerric`), 0.013 to 0.16 (derived here), never giving off more oxygen than it took. All the iron of an Earth's rock, 6.26 percent (`MANTLE_IRON`; McDonough and Sun 1995, as Claire and others 2006 give it), holds the oxygen of 29 oceans once ferric.

### O8 Which rock takes part (`meltUnder`, `moltenIn`, `pooledOf`)

- The last impact is a step of the past, with the step after it that an event of the record has (`afterward`, `architecture.md`): the step that ends at it keeps the ground it had until then, so the heat of the rock takes the impact within the step after it (test "the step that ends at the last impact is read as the ground was until then").
- The ground is molten in its last magma ocean, under its last impact's steam (`growth.md`, `magmaAt`); else, an impact's heat gone within a million years (Zahnle and others 2007), while the walk's is as hot as rock starts melting (`rock.md`, "When rock melts"): under steam at a step's start, dry the step before's, and that only above the melting point to the five digits the books keep its heat to, so a ground its last impact's heat held at its solidus melts none once that heat is spent.
- Through that ocean all rock takes part, as its carbon (`carbon.md` C2); else all above where its adiabat, from the hotter of mantle and ground, meets that melting point under the whole air and its rock above, wet to its foot by the partial pressure of water (Schaefer and others 2016, equation 16; Krissansen-Totton and others 2021, A.2, A.7 and Text D), a mantle never over 2000 K (`ROCK_MOLTEN`) nor, cooled under steam, cooler than its ground (chosen for play): shares in E3.
- Melt a step makes (`gases.md` G3) takes part, with the oxygen its gas leaves (`oxygen.md` O2), and takes its oxygen down (chosen for play). Rock that freezes keeps its oxygen, so over a step of the last magma ocean the melt that takes it is its mean mass there, read at 16 moments (`MELT_PARTS`; chosen: a numerical setting), and what froze by its end keeps its part; rock melting again brings the solid rock's mean (Krissansen-Totton and others 2021, in their code).
- A mantle that gave its crust more oxygen than it has taken owes it still as it melts: the melt holds the debt and the air pays it, to 10^-9 (test "a mantle that gave its crust"; derived here).
- The oxygen of its magma, sunk crust (`oxygen.md` O5) and what its gas and serpentine leave (`oxygen.md` O1), less what the crust it lays takes (`oxygen.md` O5), spreads through all the rock it has grown to by then (Krissansen-Totton and others 2021, section 2); its gas (`gases.md` G6) takes the redox at which melt at 1473 K holds that ferric, under its start too, down to its last ferric iron (`redoxHeld`; Wordsworth and others 2018, Figure 14). The melt gives back next step the air's oxygen a step loses to space (chosen for play).

### O9 Gas that reduces over a melt (`oxygenShared`)

- Lava then takes none of its own. The share 1 − (p₀/p)^½ of the reducing gas takes that of melt and air, the rest staying hydrogen, p the oxygen's pressure and p₀ (`ferricBars`) that at which the rock holds its first ferric (derived here; E3).

### O10 Sea (`oxygenInSea`, `henryOf`, `waterFrozen`, `seaHeld`)

- Open water and air share oxygen by Henry's law at the ground's heat, 1.27·10^-3 mol/kg/bar at 298 K, by IAPWS guideline G7-04 for 274 to 617 K, as at 616.52 K (`HENRY_MOST`) beyond (chosen for play); less under pressure, oxygen taking 31.7 cm³/mol (`OXYGEN_SWELL`) in water (Bittig and others 2018, after Enns and others 1965). Dense oxygen's fugacity is left out (chosen for play; E5).
- Only liquid holds it: the sea counts down to where water as warm as its surface freezes, 0.63 GPa at 273 K, 2.2 at 355, 13 at 647 (`ICE_SIX`, `ICE_SEVEN`; Wagner and others 2011, as IAPWS R14-08 gives it, equations 4 and 5), as rich all through (chosen for play).
- Its ground and open water are the step before's; it gives all back boiling or freezing over (chosen for play).
- What escapes to space (`air-escape.md`) draws on air and sea together, each giving in the share it held at the start of the step (`fledWithin`), where carbon dioxide's is read again at each part.

## How close is close enough

In `oxygen.test.ts`, by first words:

- "molten rock of the Earth holds": 0.06 of the iron, against the peridotites of Hirschmann (2022, equation 34) at 2173 K and 10^-4.97 to 10^-0.97 bar.
- "a mantle is molten from its ground": 0.07 to 0.11 of an Earth at 2000 K, 0.4 to 0.8 at 2300, all at 2700. "all the iron of the mantle": 28 to 30 oceans. "the melt of Elral's steam twin" (`life.test.ts`): what its coarse step moves, or 2·10^-3 (chosen for play).
- "air and melt share", "rock that freezes", "a sea that boils": oxygen kept to 10^-6 and 10^-9 of what is given. "a mantle that has taken oxygen", "a mantle that has given oxygen": 10^-9 of a decade.
- "water holds the oxygen": 10^-3 of the logarithm; 1.135 ± 0.01 under 100 bar. "warm water freezes": 10^-3. "a sea as wide as seventy": 0.45 to 0.6 of the oxygen aloft.
- "a read a year after a node of a sea under oxygen" (`past.test.ts`): the oxygen aloft of its node within 1.2 times (`OXYGEN_WITHIN`; chosen for play), as a step shares at the ground it starts on; under 1 Pa counts as 1 Pa.

## Known wrong

- Rock that freezes over a magma ocean takes too little oxygen, as the share of a mantle that melts under its ground jumps where the heat of rock jumps with depth (`rockHeatAt`): of 2960 bar that steam frees over 2.2 Earths in 0.38 billion years 589 are left in the air at detail 1, and 397 with an adiabat that rises without a jump (computed here).
- Every mantle holds the Earth's 6.26 percent of iron (O7), and its serpentine (`serpentine.md` O3), crust heated and crust (`oxygen.md` O4, O5) and the iron its sea takes (`phosphorus.md` L9) are the Earth's, whatever its star. Spaargaren and others (2023, table 2) map the stars near the Sun to mantles of 3.17 to 7.57 percent iron at 2σ, the Earth's core taking the same share of it: a published map, not taken here.
  - Magnesium follows iron in the cloud here (`birth-cloud.md`), so that map would leave the Earth's iron to every cloud of the Sun's iron or more and give about 0.71 times at −0.5 (derived here). Putirka and Rarick (2019, figure 2a) find 2 to 12 percent FeO as cores take more or less of it, which no draw here holds.
  - At 0.51 and 1.21 times, all these together, B of the lone Earth at detail 1 is 2.7 to 2.8 and 0.74 times its own and K (`low-oxygen.md`) from 2.6 billion years ago 2.1 to 2.2 and 0.81 to 0.83 times; the probe Earth with drawn life holds 90 and 232 ppm of methane, against 190 (computed here).
- The heat of the rock holds the molten ground of the step that ends at the freeze of the last magma ocean over the step after it, as that step reads the melt to its end: a planet of 0.92 Earths at 5.0 AU from a star of 2.06 Suns, struck last at 100.0 million years, holds 1371 K for 372 K over the 63,000 years after its freeze at details 1 and 8, and a million years on its rock is 4.7 K warmer than with a step a thousandth of its time after the freeze (computed here).
## Left out

- Oxygen melt holds as molecules or the metal of a core takes: unmeasured.
- Oxygen the basalt of the sea floor takes, some 10^12 mol a year on the Earth now, mostly as sulfate (Daines and others 2017, table 1): on a world with no land only the gas that reduces takes free oxygen.
