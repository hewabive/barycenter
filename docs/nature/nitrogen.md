# Nitrogen

Owns: the nitrogen of a solid body formed inside the frost line: what it gathers, what its magma ocean leaves in its rock, what the rock gives off.
Not here: carbon `carbon.md`; the oxygen of its mantle and the share that has passed through melt `gases.md` G5, G6; nitrogen a wind takes `grip.md` G9, steam drags `water-loss.md` W4, hard light takes `air-escape.md`; what lies frozen or in clathrate `frost.md`; beyond the frost line it comes with the ice, `gases.md` G1.
Comparisons, E12 to E14: `evidence/gases.md`.
Code: `packages/nature/src/nitrogen.ts` (`frozenNitrogen`, `nitrogenGiven`), `frames.ts` (`partedAt`), `shaped.ts` (`nitrogenOf`), `physics.ts` (`fledWithin`).
Tests: `packages/nature/test/nitrogen.test.ts`, `carbon.test.ts`; gate `solar`, `venus` (`rows.ts`).

## Rules

### N1 Nitrogen that comes with carbon (`NITROGEN_PER_CARBON`, `NITROGEN_SPREAD`)

- A kilogram for each 42 kg of carbon, the 49 ± 9.3 atoms of carbon for each of nitrogen that Bergin and others (2015) find in the silicate Earth, times a draw spread evenly in the logarithm over 0.1 (`NITROGEN_SPREAD`) decades either way, about their spread (chosen for play).

### N2 Magma ocean (`frozenNitrogen`)

- When the magma ocean after the last impact freezes its nitrogen parts between air and rock, reckoned at each step for the body as far as it has grown by then: the nitrogen, rock, face and pull it has then, with the water it gathered laid on it ([growth](growth.md)).
- The rock keeps the 0.3 (`TRAPPED`) of melt a fast-freezing magma ocean traps, holding 10^(−0.6934 Δ − 1.7002) (`SOLUBLE`) over the root of the pressure of nitrogen in atmospheres, plus 0.2 (`DISSOLVED`), parts in a million for each atmosphere of nitrogen over it, Δ being the decades of oxygen above the iron–wüstite buffer; the rest is air (Kurokawa and others 2022, equations 1 and A1, section 2.2.1).
- Δ is 4.5 decades (`MAGMA_BELOW`) below the oxygen drawn for the mantle (`gases.md` G6), so the Earth's freezes at 1 below, the oxidized case they take for the Earth, and never more than 3.5 decades below the buffer, their reduced case (`MAGMA_LEAST`; chosen for play), so half the bodies freeze reduced.

### N3 What the rock gives off (`nitrogenGiven`)

- What the rock keeps leaves in the share of the mantle that has passed through melt (`gases.md` G5). Nothing goes back down, as without life a planet with plates keeps its nitrogen in its air and adds to it, to 1.14 to 1.22 times that of the Earth from 1 over 4.5 billion years (Stüeken and others 2016).

### N4 What leaves

- To space by the wind of `grip.md` G9, with what the rock has given off by then, by the drag of steam and with the rest of the heavy air (`air-escape.md` A1), over the last magma ocean too. There the air holds what N2 leaves it once that has frozen, and not what a mantle all molten would (a gap).
- Over a sea, the rock that weathers in a step reads the climate of its start under the nitrogen that stood and that of its end under the nitrogen the step leaves (the two rates of `weathering.md` C5). Loss and carbon hang on each other, so they are met together, the share lost to 10^-3 (`LOST_AGREE`; chosen: a numerical setting).
- A step that starts with nitrogen over a tenth of the carbon dioxide it leaves aloft, and in whose first three quarters that nitrogen falls to a tenth, ends there, as one whose carbon falls so far does (`carbon.md` C9; chosen: numerical settings).

## How close is close enough

In `nitrogen.test.ts`, by the start of its test's name:

- "nitrogen comes with carbon": 41.5 to 42.5 kg of carbon for each of nitrogen.
- "a magma ocean as oxidized": with 2 airs of nitrogen 0.08 to 0.15 of an air kept in the rock of an Earth, where Kurokawa and others (2022) find about 0.1; over 0.4 of it in a reduced one; nothing made or lost to 10^-9.

Gate `solar` "Earth lifeless" ([sheet](../generated/gate.md)): 0.84 to 0.95 bar of nitrogen, held at 0.82 by issue #78, the 1.08 to 1.22 times its first air that a planet with plates and no life holds after 4.5 billion years when that air is the Earth's (Stüeken and others 2016, section 3.2.1 and figure A7, the low end with the metamorphism of continents five times faster or slower), times the 0.78 bar of the Earth.

What a dry world keeps from the short sea of its youth: within 2 times between details (chosen for play: under a young Sun a Venus of an ocean loses 0.2 bar, all it holds, in the million years a step lasts there; computed here). Of Venus (E14), of the mantle of the Earth, of bodies that freeze reduced: none.

## Known wrong

- Every measure of the nitrogen that cycles, of air, sediment and crust and the mantle the ridges sample, gives 33 to 38 atoms of carbon a nitrogen (Marty 2012, table 1 and section 3.3), or 0.043 kg a kilogram of carbon, 27 atoms, with the crust of Johnson and Goldblatt (2015, table 13), where N1 takes the 49 of the silicate Earth.
- The deep is left out: the silicate Earth holds 27 ± 16·10^18 kg (Johnson and Goldblatt 2015), where 5.4 to 7.4·10^18 kg cycle (Marty 2012; Johnson and Goldblatt 2015, their mantle at 0.28 parts in a million; computed here).
- Over a warm sea that loses much of its nitrogen in one step, the share lost jumps by 0.6 to 1.1 percent where the climate at the step's end does by 0.005 K, the width within which the ice of its bands is met (`SETTLED`). A search may pass such a jump; a step whose answer ends on one is told by the row `fled-nitrogen`.

## Left out

- Life burying nitrogen (E13).
