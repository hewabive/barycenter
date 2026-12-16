# Oxygenic life

Parts: the phosphorus that bounds what it buries, L9, in [phosphorus](phosphorus.md).

What oxygenic life makes, what of it decays or is buried by the phosphorus that weathers, and where the low state of oxygen ends. When life begins, ends and comes back is in [life](life.md), life without oxygen and the organic store in [organic](organic.md); the evidence of all three is in [evidence](evidence/life.md), of its onset in [evidence](evidence/oxygenic.md).
Code: `packages/nature/src/life.ts` (those named below), `redox.ts` (`breathOf`), `shaped.ts` (`breathingFor`, `carbonAt`), `types.ts` (`Biota`).
Tests: `packages/nature/test/biota.test.ts`, `life.test.ts`, `redox.test.ts`.

## Rules

### L6 Oxygenic life (`lightOf`, `litOf`, `makingOf`, `fixedOf`)

- While life lives, oxygenic life begins as in `life.md` L2 at a rate λ from the fair prior of Kipping (2020, his equation 12): u even in [0,1), f = sin²(πu/2) the chance of onset in T, λ = −ln(1 − f)/T, T 4.4 billion years (`LIGHT_WINDOW`), his window from the oldest water (chosen for play, after him), in lit time, when its sea is open part of the year under a star (`litOf`). It ends with life and moves no draw of L2.
- A sea frozen all year is dark: no ice over about 100 m passes the 5·10^-6 of full sunlight photosynthesis needs; bare sea ice under air below −12 °C is thicker (Warren and others 2002).
- It makes 3.75·10^15 mol of carbon and oxygen a year (`MAKING_NOW`), the 45 Gt of carbon of the sea now (Field and others 1998, as Ozaki and others 2018 give it), times the share under sea open part of its year over 0.71 (`MAKING_SEA`) and its photons of 400 to 700 nm over the Sun's on the Earth, at the top of its air in the last step (chosen for play).
- Its carbon dioxide bounds it: times f(p)/f(320 µbar), at most 1, f(p) = (p − p_min)/(p½ + p − p_min) and 0 under p_min, p the partial pressure of carbon dioxide by moles in the last step, p_min 10 µbar (`DIOXIDE_LEAST`) and p½ 210.8 µbar (`DIOXIDE_HALF`) (Caldeira and Kasting 1992, box 1, equation 8; Franck and others 2006, equation 14 and table 1), who set p½ by today's productivity at 320 µbar (`DIOXIDE_NOW`). Over it the sea is bound by phosphorus, not carbon dioxide (Kharecha and others 2005, discussion).

### L7 What it makes decays and buries (`livedOf`, `omegaOf`, `marineBuriedOf`)

- From its onset, making or not (`Biota.oxygenic`), the biosphere of Goldblatt and others (2006, supplement, equations 1 to 3) stands in the balance of the step (`oxygen.md` O1), oxygen not paying first: N made, r all the gas that reduces of O1 with rock's methane, a carbon for two hydrogen, f the iron its sea lays as oxide, a carbon for four (`phosphorus.md` L9; their equation 7), s the sulfur a sea lays (O6), w what the store weathers (`organic.md` L5).
- It buries B, at most N + r + f/4: the marine burial of COPSE, 2.5·10^12 mol of carbon a year (`MARINE_BURIAL`) times the surface of the body over the Earth's (`facesOf`) and the square of new production n over its value now (Lenton and others 2018, section 2.3.19, equation 34, as their baseline takes it, free of uplift and oxygen), n from the phosphorus of the sea (`phosphorus.md` L9). Land plants, which bury as much again there (their section 2.4.3), are left out.
- B over the carbon coming into air and sea in the step, what mantle, arcs and stored carbonate give or weather (`carbon.md` C3, C4), with what the step lays and gives back or stores within it, the store heated and w, is an outcome, held to the Archean in [evidence](evidence/life.md) E35.
- Of the rest respiration takes γ = O/(dγ + O), dγ = 1.36·10^19 mol (`PASTEUR`), the rest makes half a methane a carbon, and methanotrophs take δ = O/(dδ + O) of it, dδ = 2.73·10^17 mol (`METHANOTROPHS`); O in mol as M5 takes it, Ω = (1 − γ)(1 − δ).
- Of Ω(N + r + f/4 + ½s − B) pyrite takes 1.75 an atom first, the methane of the rest goes to `methane.md` M1, the hydrogen light frees joining r; oxygen ΩN − (1 − Ω)(r + f/4 + ½s − B) less w, B weathered in the step (`organic.md` L5), what M5 burns and one for each methane that escapes (M2). The step's oxygen is where this meets what it starts with, sought from there: of two balances, the nearer.
- Under 10^-5 of today's oxygen (`OXIC_LEAST`), the low state of Goldblatt and others (2006), the store weathers next to nothing (`organic.md` L5). In their balance, the store settled, the methane that escapes takes what reduces (their supplement, equation 10); here it takes what reduces past burial and pyrite. The low state ends where r + f/4 + ½s + w falls to B + 1.75p and that escape, 0.20 to 0.21 Tmol of oxygen a year on the lone Earth: r + f/4 is B + 1.25p and the escape, the K of Kasting (2013, equation 15), f his magnetite, there 0.55 to 0.63 (computed here).

## How close is close enough

In [evidence](evidence/life.md), with what life makes. In `biota.test.ts`, "an Earth oxygenic from 3.0 billion years ago buries and keeps K": B and K, f among what reduces, at detail 1 within 5 percent of their mean at detail 8 over the step, at 2.94 and 1.93 billion years ago and now, where they are 0.3 to 2.4 percent apart, as a step lays halfway between the weathering it starts and ends with, its sea floor at its own melt (`phosphorus.md` L9; computed here).

In `biota.test.ts`, "an Earth oxygenic from 3.0 billion years ago leaves its low state of oxygen": at the steps of detail 1 nearest 2.94 and 1.93 billion years ago, the r + f/4 at which the balance at 10^-5 of today's oxygen turns, the store weathered at that oxygen, within 5 percent of B + 1.75p and the methane that escapes, less ½s and w, the 5 percent to which a step holds B and K; it lies within 0.01 percent of it (computed here).

## Known wrong

- Oxygenic life makes nothing under 10 µbar of carbon dioxide, the least Caldeira and Kasting (1992) take, conservatively, for plants of C4; they note that food chains of microbes in water may flourish at less. The limit of the cyanobacteria and algae that concentrate carbon is not traced here; the probe Earth with drawn life has 15.5 µbar now (computed here): issue #322.
- Store, burial, biosphere: Lenton and others (2018), Kasting (2013), Goldblatt and others (2006), unfitted; Goldblatt's r is net of plates and of the sulfide buried, and all of it ferrous iron laid as banded iron (their equation 7), where here the gas of O1 and f stand apart, as Kasting (2013, equation 12) keeps them.
- No Great Oxidation, issue #71: what holds the low state, and the clocks tried against it, in [low-oxygen](low-oxygen.md).
- It buries 0.002 to 0.004 of the carbon coming in from the onset to now, on the lone and the card's Earth at detail 1 and 8 (`evidence/life.md` E35), under the 0.14 of Hayes and Waldbauer (2006) and the 0 to 0.1, about 0.07 over most of the Archean, of Bjerrum and Canfield (2004): B grows as n², where Bjerrum and Canfield (2002, equation 5) bury in proportion to [P], 0.13 to 0.15 of today's at the 0.30 to 0.34 µM here, not 0.017 to 0.022 (issue #71; computed here).
- B follows the land and the sea floor weathered, as its phosphorus and iron do, and stops while a sea is frozen; at 0.039 to 0.044·10^12 mol a year it moves the climate little: the probe Earth with drawn life stays open after its onset at detail 1, 8 and 16 (`evidence/carbon.md` E6; computed here).
- The test "an Earth whose organic store is settled" holds the oxic regime only: its store weathers by oxygen what it buries at every oxygen, which L5 gives only where oxygen is ample. Its window, the low state from about 0.25 Tmol of oxygen a year and the high one to about 0.95 (computed here), is not the walk's, whose store fills under 10^-5 of today's oxygen.
- The store keeps 0.011 to 0.015 of the carbon over the mantle now on the lone and the card's Earth at detail 1 and 8, under the 0.13 to 0.2 of Hayes and Waldbauer (2006), and the probe Earth with drawn life 0.86 of its lifeless twin's carbon dioxide (`evidence/carbon.md` E6; computed here). Issue #71.
- The balance takes its oxygen share from the last air kept.
