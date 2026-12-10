# Life

Owns: when life may begin on a solid body, begins, ends and comes back, makes oxygen and what that does, and its record.
Not here: what a step keeps `heat.md`, `bands.md`; methane held `methane.md`; the gas that reduces `oxygen.md`; the look `../client.md`; the stub `system.md`.
Code: `packages/nature/src/life.ts` (those named below, `blowsOf`, `plantedOf`, `livingOf`), `redox.ts` (`breathOf`), `methane.ts` and `carbon.ts` (those of L4 and L5), `lots.ts` (`lifeSeedOf`), `shaped.ts` (`bodyOf`, `stockOf`, `breathingFor`, `carbonAt`), `types.ts` (`Lineage`, `Biota`).
Tests: `packages/nature/test/life.test.ts`, `biota.test.ts`, `redox.test.ts`.

## Rules

### L1 The window (`windowOf`, `surfaceNeed`, `ventsNeed`, `fedOf`)

- A step is open to life where a published path has what it needs, feedstock made and gathered in a small place, not a sea (Benner and others 2020); either will do (chosen for play), under 395 K (`HOTTEST_LIFE`) in the yearly mean of the coldest band, the 122 °C where _Methanopyrus kandleri_ strain 116 grows under pressure (Takai and others 2008).
- The surface (Patel and others 2015; Pearce and others 2017; Rimmer and others 2018) asks:
  - any land above the sea (chosen for play) and open water for all or part of the year;
  - 0.045 W/m² (`LIGHT_LEAST`) from 200 to 280 nm at the top of the air, taken for the ground (chosen for play), where light outpaces the dark at 0 °C (Rimmer and others 2018, their equation 33, converted in the evidence); flares open nothing (the evidence);
  - a band whose coldest is under 293 K (`COLD_PLACE`), their place under about 20 °C;
  - feedstock: methane over 0.1 (`REDUCED_LEAST`) of carbon dioxide by mole, over which the air rains 10^9 molecules of cyanide a cm² a second, under it 10^5 (Wogan and others 2023), or an impactor of 4·10^20 kg (`FEEDING_LEAST`) or more, the least making such an air in their most hopeful case (5·10^21 in their least), for 10^6 years (`FEEDING_YEARS`; their figure 6) from the start of its step, used as it rains (chosen for play).
- Vents (Martin and others 2008; Russell and others 2014; Lane and Martin 2012) ask a sea, open or under ice, its pores gathering from however wide (Baaske and others 2007); serpentine under plates (`oxygen.md` O3), not bared by impacts (chosen for play); carbon dioxide in the air; oxygen under 10^-5 of the Earth's 0.2095 by mole (`OXIC_LEAST`), as E31.
- The walk feeds the surface by air alone, after the record (`impacts.md`, `system.ts`) by impacts too.
- A step holds its state until the next (`heat.md`).

### L2 The origin (`originOf`)

- Life begins as an event of fixed rate in the time the window is open (Spiegel and Turner 2012, their equations 1 and 2; Kipping 2020, his equation 1), when the rate times that time reaches a drawn wait E = −ln(1 − u), within its step.
- Its rate is drawn evenly in its logarithm between 10^-3 and 10^3 a billion years (`RATE_LEAST`, `RATE_MOST`; `chanceOf`), the prior of Spiegel and Turner (2012, their fig. 1), Chen and Kipping (2018, their equation 10) and Kipping (2020, his fig. 2): chosen for play after them, data leaving it free.
- Rate and waits come from their own stream, seeded by the body's vigor (`lifeSeedOf`), moving no other draw.

### L3 The end and the return (`endOf`, `woundOf`)

- Life ends at the first step with no sea, open or frozen (dry), or whose coldest band is at 395 K or more (hot). A sea frozen over keeps its life, as the Earth's outlasted its frozen ages (unchecked); under it life begins only by vents (L1).
- Life may begin on a growing body (L1); the impact finishing it (`growth.md`) ends it (struck) and no time is open until its magma ocean freezes and its steam rains out, when its record of impacts begins (`impacts.md`).
- Of that record the largest impact of a step ends life (struck) if it melts the crust, the one sure to sterilise (Citron and Stewart 2022). One that boils off the sea or its top 200 m ends life by light, its wait drawn again (L6), as Sleep and others (1989, through Citron and Stewart 2022) find; life under the top kilometer they sterilise goes on, outliving bombardment as Abramov and Mojzsis (2009, and supplement) find, and returns as the sea rains back (`impacts.md`).
- After an end a fresh wait is drawn, open time counted anew at the same rate (chosen for play).

### L4 Life without oxygen (`methaneEaten`)

- A living body turns the hydrogen its air would keep (`oxygen.md` O12) into methane, 4 H2 + CO2 → CH4 + 2 H2O, burying 0.02 (`BURIED`) of what it takes (Ozaki and others 2018, their Fig. 2 and Methods). Its air keeps no hydrogen, as their surface sea holds none.
- It takes again the four hydrogen light frees from each methane it breaks and the two water gives back for each that escapes (`methane.md` M2, M3; their Fig. 1).
- What reduces leaves as methane's hydrogen escapes and as the buried share (L5; the evidence); where oxygen pays first (O1) none is left for it. `Biota.eating` marks it; `Biota.methane` is a rate a test may give.

### L5 Organic carbon in the crust (`organicPaceOf`, `organicHeated`, `organicBack`, `organicStaying`)

- Life buries organic carbon, a carbon for two hydrogen, taken as carbon dioxide from air and sea in the balance of the step (`carbon.md` C9); oxygenic life too (L7).
- Heat gives it back, 1.25·10^12 mol a year (`HEATING`) for 1.25·10^21 mol (`ORGANIC_EARTH`) and the Earth's melt (COPSE, Lenton and others 2018, equation 8, tables 1 and 2), as carbon dioxide and all its power to the gas that reduces (Daines and others 2017, table 1), as methane, as `oxygen.md` O4 (chosen for play).
- Oxygen weathers it, 3.75·10^12 mol a year (`OXIDATIVE`) for that store times oxygen over 0.2095 (`OXYGEN_NOW`) to the 0.5 (`OXIDATIVE_POWER`; COPSE, equation 22, table 2, after the fit of Daines and others 2017) and land over the Earth's for uplift (chosen for play), an oxygen a carbon, then to air and sea.
- Both go as the store, the same under a lid (chosen for play); a step keeps e^(−hm), m its melt, then e^(−wt) at its oxygen (O1), and (1 − e^(−wt))/(wt) of its burial.
- A living body pays air and sea for the carbon its air holds as methane, a lifeless rock from itself (chosen for play).

### L6 Oxygenic life (`lightOf`, `litOf`, `makingOf`)

- While life lives, oxygenic life begins as in L2 at a rate λ from the fair prior of Kipping (2020, his equation 12): u even in [0,1), f = sin²(πu/2) the chance of onset in T, λ = −ln(1 − f)/T, T 4.4 billion years (`LIGHT_WINDOW`), his window from the oldest water (chosen for play, after him), in lit time, when its sea is open part of the year under a star (`litOf`). It ends with life and moves no draw of L2.
- A sea frozen all year is dark: no ice over about 100 m passes the 5·10^-6 of full sunlight photosynthesis needs; bare sea ice under air below −12 °C is thicker (Warren and others 2002).
- It makes 3.75·10^15 mol of carbon and oxygen a year (`MAKING_NOW`), the 45 Gt of carbon of the sea now (Field and others 1998, as Ozaki and others 2018 give it), times the share under sea open part of its year over 0.71 (`MAKING_SEA`) and its photons of 400 to 700 nm over the Sun's on the Earth, at the top of its air in the last step (chosen for play).

### L7 What it makes decays (`livedOf`, `omegaOf`)

- From its onset the biosphere of Goldblatt and others (2006, supplement, equations 1 to 3) stands in the balance of the step (`oxygen.md` O1), oxygen not paying first: N made, r all the gas that reduces of O1 with rock's methane, a carbon for two hydrogen, s the sulfur a sea lays (O6), w what the store weathers (L5).
- It buries B, 0.2 (`ORGANIC_SHARE`) of the carbon coming into air and sea in the step (Kasting 2013, equation 17; Archean 0.14, Hayes and Waldbauer 2006): what mantle, arcs and stored carbonate give or weather (`carbon.md` C3, C4), the store heated and w; at most N + r.
- Of the rest respiration takes γ = O/(dγ + O), dγ = 1.36·10^19 mol (`PASTEUR`), the rest makes half a methane a carbon, and methanotrophs take δ = O/(dδ + O) of it, dδ = 2.73·10^17 mol (`METHANOTROPHS`); O in mol as M5 takes it, Ω = (1 − γ)(1 − δ).
- Of Ω(N + r + ½s − B) pyrite takes 1.75 an atom first, the methane of the rest goes to `methane.md` M1, the hydrogen light frees joining r; oxygen ΩN − (1 − Ω)(r + ½s − B) less w, B weathered in the step (L5), what M5 burns and one for each methane that escapes (M2). The step's oxygen is where this meets what it starts with, sought from there: of two balances, the nearer.

### L8 The record (`lineageOf`)

- Each body with a past keeps since when life lives (`since`) and makes oxygen (`oxygenic`), or none, when it last ended and why (`ended`, `cause`: dry, hot or struck), how often it began (`origins`) and how long its window was open (`window`), by path (`surface`, `vents`).
- A body with open water is a living world, in name and look, while its record says it lives (`aliveOf`); the stub, with none, while its `life` is one. A body given life keeps none; the Solar System's living Earth made again is planted (`plantedOf`): life and oxygenic life from set times, ending dry or hot, never back.

## How close is close enough

In [evidence](evidence/life.md), with what life makes.

## Known wrong

- The rate is the same in every sea, star and time; Spiegel and Turner (2012) note it may change. A sea frozen over keeps liquid however cold and is dark however warm: ice has no thickness here; thin ice and refugia (Campbell and others 2011) are left out.
- A step's air is made before the record's impacts: life, or oxygenic life, one ends makes its gases there, life its cyanide starts does not; record, name and look follow them. Issue #73.
- Ultraviolet is taken at the top of the air, Rimmer and others (2018, their figure 2) at the ground under a bar of nitrogen and carbon dioxide, which their K5 of 4400 K meets: the surface opens for quiet stars to about 3650 K (the evidence).
- Left out: the cold path of Miyakawa and others (2002), cyanide gathered by freezing, and the sulfite and phosphate the surface asks; cyanide is not followed. Every body takes the bounds Wogan and others (2023) set for the Earth.
- A growing body is quiet: no heat of growth, no giant impact before the last, none before its record, where Zahnle and others (2007) find the Earth habitable 10 to 20 million years after its last at the soonest (issue #33; the evidence).
- The air keeps no hydrogen, where the sea of Ozaki and others (2018), taking it at 0.013 cm a second, leaves 2·10^-5 bar at 20 Tmol a year (computed here).
- The store takes its share of what a step's balance removes, met to 10^-3 of what the step gives and weathers (`carbon.md` C9), not of the burial: hydrogen buried and twice the carbon stored may differ more (not measured).
- Store, burial, biosphere: Lenton and others (2018), Kasting (2013), Goldblatt and others (2006), unfitted; Goldblatt's r is net of plates and of the iron and sulfide buried; the iron reaches the air here.
- No Great Oxidation by itself: sources, sinks and burial grow with melt, so K (Kasting 2013) stays near flat (`evidence/oxygen.md` E10). The store, hardly weathered, keeps 0.43 to 0.47 of the carbon over the mantle, not 0.13 to 0.2 (Hayes and Waldbauer 2006), and the probe Earth with drawn life a third of its lifeless twin's carbon dioxide, 1/1.3 if weathered at today's oxygen (`evidence/carbon.md` E6). Issue #71.
- The balance takes its oxygen share from the last air kept.

## Left out

- Life in the crust but as refuge (L3), life passing between bodies, the iron life of the sea takes (Ozaki and others 2018), the phosphorus that bounds what is made, ozone and the light of red dwarfs, land plants, and what life does to its ground and weathering.
- The store plates take down, 0.2·10^12 mol a year, a fortieth of what goes to continents (Hayes and Waldbauer 2006, section 5a), and what oxygen leaves as land wears fast (Daines and others 2017).
