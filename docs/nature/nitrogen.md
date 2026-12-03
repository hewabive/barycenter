# Nitrogen

Owns: the nitrogen of a solid body formed inside the frost line: what it gathers, what its magma ocean leaves in its rock, what the rock gives off.
Not here: carbon `carbon.md`; the oxygen of its mantle and the share that has passed through melt `gases.md` G5, G6; nitrogen a wind takes `gases.md` G9, steam drags `water.md` W4, hard light takes `air-escape.md`; what lies frozen or in clathrate `frost.md`; beyond the frost line it comes with the ice, `gases.md` G1.
Comparisons, E12 to E14: `evidence/gases.md`.
Code: `packages/nature/src/nitrogen.ts` (`frozenNitrogen`, `nitrogenGiven`), `frames.ts` (`parted`), `shaped.ts` (`nitrogenOf`).
Tests: `packages/nature/test/nitrogen.test.ts`; gate `solar`, `venus` (`rows.ts`).

## Rules

### N1 Nitrogen that comes with carbon (`NITROGEN_PER_CARBON`, `NITROGEN_SPREAD`)

- A kilogram for each 42 kg of carbon, the 49 ± 9.3 atoms of carbon for each of nitrogen that Bergin and others (2015) find in the silicate Earth, times a draw spread evenly in the logarithm over 0.1 (`NITROGEN_SPREAD`) decades either way, about their spread (chosen for play).

### N2 Magma ocean (`frozenNitrogen`)

- When the magma ocean after the last impact freezes its nitrogen parts between air and rock, reckoned for the body as it is whole. The rock keeps the 0.3 (`TRAPPED`) of melt a fast-freezing magma ocean traps, holding 10^(−0.6934 Δ − 1.7002) (`SOLUBLE`) over the root of the pressure of nitrogen in atmospheres, plus 0.2 (`DISSOLVED`), parts in a million for each atmosphere of nitrogen over it, Δ being the decades of oxygen above the iron–wüstite buffer; the rest is air (Kurokawa and others 2022, equations 1 and A1, section 2.2.1).
- Δ is 4.5 decades (`MAGMA_BELOW`) below the oxygen drawn for the mantle (`gases.md` G6), so the Earth's freezes at 1 below, the oxidized case they take for the Earth, and never more than 3.5 decades below the buffer, their reduced case (`MAGMA_LEAST`; chosen for play), so half the bodies freeze reduced.

### N3 What the rock gives off (`nitrogenGiven`)

- What the rock keeps leaves in the share of the mantle that has passed through melt (`gases.md` G5). Nothing goes back down, as without life a planet with plates keeps its nitrogen in its air and adds to it, to 1.14 to 1.22 times that of the Earth from 1 over 4.5 billion years (Stüeken and others 2016).

### N4 What leaves

- To space by the wind of `gases.md` G9, with what the rock has given off by then, by the drag of steam and with the rest of the heavy air (`air-escape.md` A1), never before the magma ocean has frozen.

## How close is close enough

In `nitrogen.test.ts`, by the start of its test's name:

- "nitrogen comes with carbon": 41.5 to 42.5 kg of carbon for each of nitrogen.
- "a magma ocean as oxidized": with 2 airs of nitrogen 0.08 to 0.15 of an air kept in the rock of an Earth, where Kurokawa and others (2022) find about 0.1; over 0.4 of it in a reduced one; nothing made or lost to 10^-9.

Gate `solar` "Earth lifeless": 0.84 to 0.95 bar of nitrogen, held at 0.83 by issue #78, the 1.08 to 1.22 times its first air that a planet with plates and no life holds after 4.5 billion years when that air is the Earth's (Stüeken and others 2016, section 3.2.1 and figure A7, the low end with the metamorphism of continents five times faster or slower), times the 0.78 bar of the Earth. Of Venus (E14), of the mantle of the Earth, of bodies that freeze reduced: none.

## Known wrong

- The lifeless Earth of the gate holds 0.837 bar, 1.07 times the air of the Earth, under the 1.08 to 1.22 of Stüeken and others (2016): it starts at 1.06 once its magma ocean has frozen and gains 1 percent (`evidence/gases.md` E13), where theirs start at 1 and gain 8 to 22. Issue #78; the gate holds its low end at 0.83.
- Every measure of the nitrogen that cycles, of air, sediment and crust and the mantle the ridges sample, gives 33 to 38 atoms of carbon a nitrogen (Marty 2012, table 1 and section 3.3), or 0.043 kg a kilogram of carbon, 27 atoms, with the crust of Johnson and Goldblatt (2015, table 13), where N1 takes the 49 of the silicate Earth.
- At Marty's 37.5 the lifeless Earth of the gate would hold 1.09 bar, 1.18 with 0.079 kg of carbon a kilogram of water (`carbon.md` C1), and 0.96 with that and his air and mantle alone, 46 atoms (computed here), over the 0.84 to 0.95 of Stüeken and others (2016): nothing here stores nitrogen in crust and sediment, 1.0·10^18 kg on the Earth by Marty (2012) and 2.3·10^18 by Johnson and Goldblatt (2015). Issue #78.
- The deep is left out: the silicate Earth holds 27 ± 16·10^18 kg (Johnson and Goldblatt 2015), where 5.4 to 7.4·10^18 kg cycle (Marty 2012; Johnson and Goldblatt 2015, their mantle at 0.28 parts in a million; computed here). Issue #59.
- A Venus of 2.5 oceans, which holds the carbon dioxide of Venus, has 2.5·10^18 kg of nitrogen where Venus has 1.1·10^19 (E14). Wordsworth (2016) lays it to oxygen that the loss of its water left in its mantle, which is not followed; that this is the cause here was not tested. Issue #63.

## Left out

- Life burying nitrogen (E13).
