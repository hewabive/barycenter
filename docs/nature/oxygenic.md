# Oxygenic life

What oxygenic life makes, what of it decays or is buried, and where the low state of oxygen ends. When life begins, ends and comes back is in [life](life.md), life without oxygen and the organic store in [organic](organic.md); the evidence of all three is in [evidence](evidence/life.md).
Code: `packages/nature/src/life.ts` (those named below), `redox.ts` (`breathOf`), `shaped.ts` (`breathingFor`, `carbonAt`), `types.ts` (`Biota`).
Tests: `packages/nature/test/biota.test.ts`, `life.test.ts`, `redox.test.ts`.

## Rules

### L6 Oxygenic life (`lightOf`, `litOf`, `makingOf`, `fixedOf`)

- While life lives, oxygenic life begins as in `life.md` L2 at a rate λ from the fair prior of Kipping (2020, his equation 12): u even in [0,1), f = sin²(πu/2) the chance of onset in T, λ = −ln(1 − f)/T, T 4.4 billion years (`LIGHT_WINDOW`), his window from the oldest water (chosen for play, after him), in lit time, when its sea is open part of the year under a star (`litOf`). It ends with life and moves no draw of L2.
- A sea frozen all year is dark: no ice over about 100 m passes the 5·10^-6 of full sunlight photosynthesis needs; bare sea ice under air below −12 °C is thicker (Warren and others 2002).
- It makes 3.75·10^15 mol of carbon and oxygen a year (`MAKING_NOW`), the 45 Gt of carbon of the sea now (Field and others 1998, as Ozaki and others 2018 give it), times the share under sea open part of its year over 0.71 (`MAKING_SEA`) and its photons of 400 to 700 nm over the Sun's on the Earth, at the top of its air in the last step (chosen for play).
- Its carbon dioxide bounds it: times f(p)/f(320 µbar), at most 1, f(p) = (p − p_min)/(p½ + p − p_min) and 0 under p_min, p the partial pressure of carbon dioxide by moles in the last step, p_min 10 µbar (`DIOXIDE_LEAST`) and p½ 210.8 µbar (`DIOXIDE_HALF`) (Caldeira and Kasting 1992, box 1, equation 8; Franck and others 2006, equation 14 and table 1), who set p½ by today's productivity at 320 µbar (`DIOXIDE_NOW`). Over it the sea is bound by phosphorus, not carbon dioxide (Kharecha and others 2005, discussion).

### L7 What it makes decays (`livedOf`, `omegaOf`)

- From its onset, making or not (`Biota.oxygenic`), the biosphere of Goldblatt and others (2006, supplement, equations 1 to 3) stands in the balance of the step (`oxygen.md` O1), oxygen not paying first: N made, r all the gas that reduces of O1 with rock's methane, a carbon for two hydrogen, s the sulfur a sea lays (O6), w what the store weathers (`organic.md` L5).
- It buries B, 0.2 (`ORGANIC_SHARE`) of the carbon coming into air and sea in the step (Kasting 2013, equation 17; Archean 0.14, Hayes and Waldbauer 2006): what mantle, arcs and stored carbonate give or weather (`carbon.md` C3, C4), with what the step lays and gives back or stores within it, the store heated and w; at most N + r.
- Of the rest respiration takes γ = O/(dγ + O), dγ = 1.36·10^19 mol (`PASTEUR`), the rest makes half a methane a carbon, and methanotrophs take δ = O/(dδ + O) of it, dδ = 2.73·10^17 mol (`METHANOTROPHS`); O in mol as M5 takes it, Ω = (1 − γ)(1 − δ).
- Of Ω(N + r + ½s − B) pyrite takes 1.75 an atom first, the methane of the rest goes to `methane.md` M1, the hydrogen light frees joining r; oxygen ΩN − (1 − Ω)(r + ½s − B) less w, B weathered in the step (`organic.md` L5), what M5 burns and one for each methane that escapes (M2). The step's oxygen is where this meets what it starts with, sought from there: of two balances, the nearer.
- Under 10^-5 of today's oxygen (`OXIC_LEAST`), the low state of Goldblatt and others (2006), the store weathers next to nothing (`organic.md` L5). In their balance, the store settled, the methane that escapes takes what reduces (their supplement, equation 10); here it takes what reduces past burial and pyrite. The low state ends where r + ½s + w falls to B + 1.75p and that escape, about 0.2 Tmol of oxygen a year: r about B + 1.25p, the K of Kasting (2013, equation 15) about 0.95 (computed here).

## How close is close enough

In [evidence](evidence/life.md), with what life makes. In `biota.test.ts`, "an Earth oxygenic from 3.0 billion years ago buries and keeps K": B and K at detail 1 within 5 percent of their mean at detail 8 over the step, at 2.94 and 1.93 billion years ago and now, where they are 0.6 to 4.2 percent apart, as a step lays at the weathering it starts with (computed here).

In `biota.test.ts`, "an Earth oxygenic from 3.0 billion years ago leaves its low state of oxygen": at the steps of detail 1 nearest 2.94 and 1.93 billion years ago, the r at which the balance at 10^-5 of today's oxygen turns, the store weathered at that oxygen, within 5 percent of B + 1.75p, the 5 percent to which a step holds B and K; it lies 1.5 to 2.4 percent over it at detail 1 and 8 (computed here).

## Known wrong

- Oxygenic life makes nothing under 10 µbar of carbon dioxide, the least Caldeira and Kasting (1992) take, conservatively, for plants of C4; they note that food chains of microbes in water may flourish at less. The limit of the cyanobacteria and algae that concentrate carbon is not traced here; the probe Earth with drawn life has 6.5 µbar now and makes nothing (computed here): issue #322; burial fed by the gas that reduces holds it there whatever oxygenic life makes, issue #323.
- Store, burial, biosphere: Lenton and others (2018), Kasting (2013), Goldblatt and others (2006), unfitted; Goldblatt's r is net of plates and of the iron and sulfide buried; the iron reaches the air here.
- No Great Oxidation, issue #71. The lone Earth at the Earth's mantle, which its sunk crust and gas oxidize to 3.75 and 3.9 decades over iron–wüstite at 2.94 billion years ago and now, has K about 0.96, 0.57 and 0.69 at 2.94 and 1.93 billion years ago and now, its r 1.0 to 1.7 times the threshold of L7, about 1.5 to 1.7 from 2.7 to 1.9 billion years ago (computed here; `evidence/oxygen.md` E10). At 2.94 K is about 0.85 at detail 8, as a step heats what it buries only in the next (computed here; issue #329).
- The store heated (`organic.md` L5) is a clock that runs the wrong way. It gives all its power to r and grows as the store fills without oxygen, so burial less it falls from about 4 to 5 Tmol a year after the onset to 0.2 to 0.3 by 1.9 billion years ago. Settled, it gives back what is buried, and the low state ends only where r less it falls to 1.25p and the escape, about 0.4 Tmol a year, against 1.7 to 3.5: oxygen can rise only while the store fills, near the onset, as it does there (computed here; `life.md`, Known wrong).
- The test "an Earth whose organic store is settled" holds the oxic regime only: its store weathers by oxygen what it buries at every oxygen, which L5 gives only where oxygen is ample. Its window, the low state from about 0.25 Tmol of oxygen a year and the high one to about 1 (computed here), is not the walk's, whose store fills under 10^-5 of today's oxygen.
- The store, little weathered, keeps twice the 0.13 to 0.2 of carbon over the mantle of Hayes and Waldbauer (2006), and the probe Earth with drawn life a third of its lifeless twin's carbon dioxide, three quarters weathered at today's oxygen (`evidence/carbon.md` E6). Issue #71.
- The balance takes its oxygen share from the last air kept.
