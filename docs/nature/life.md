# Life

Parts: life without oxygen and the organic carbon of the crust, L4 and L5, in [organic](organic.md); oxygenic life, what it makes and what of it decays, L6 and L7, in [oxygenic](oxygenic.md).

Owns: when life may begin on a solid body, begins, ends and comes back, and its record.
Not here: what a step keeps `heat.md`, `bands.md`; methane held `methane.md`; the gas that reduces `oxygen.md`; the look `../client.md`; the stub `system.md`.
Code: `packages/nature/src/life.ts` (those named below, `blowsOf`, `plantedOf`, `livingOf`), `lots.ts` (`lifeSeedOf`), `physics.ts` (`aliveOf`), `shaped.ts` (`biotaAt`, `bodyOf`), `types.ts` (`Lineage`).
Tests: `packages/nature/test/life.test.ts`, `biota.test.ts`.

## Rules

### L1 The window (`windowOf`, `surfaceNeed`, `ventsNeed`, `fedOf`)

- A step is open to life where a published path has what it needs, feedstock made and gathered in a small place, not a sea (Benner and others 2020); either will do (chosen for play), under 395 K (`HOTTEST_LIFE`) in the yearly mean of the coldest band, the 122 °C where _Methanopyrus kandleri_ strain 116 grows under pressure (Takai and others 2008).
- The surface (Patel and others 2015; Pearce and others 2017; Rimmer and others 2018) asks:
  - any land above the sea (chosen for play) and open water for all or part of the year;
  - 0.045 W/m² (`LIGHT_LEAST`) from 200 to 280 nm at the top of the air, taken for the ground (chosen for play), where light outpaces the dark at 0 °C (Rimmer and others 2018, their equation 33, converted in the evidence); flares open nothing (the evidence);
  - a band whose coldest is under 293 K (`COLD_PLACE`), their place under about 20 °C;
  - feedstock: methane over 0.1 (`REDUCED_LEAST`) of carbon dioxide by mole, over which the air rains 10^9 molecules of cyanide a cm² a second, under it 10^5 (Wogan and others 2023), or an impactor of 4·10^20 kg (`FEEDING_LEAST`) or more, the least making such an air in their most hopeful case (5·10^21 in their least), for 10^6 years (`FEEDING_YEARS`; their figure 6) from the start of its step, used as it rains (chosen for play).
- Vents (Martin and others 2008; Russell and others 2014; Lane and Martin 2012) ask a sea, open or under ice, its pores gathering from however wide (Baaske and others 2007); serpentine under plates (`serpentine.md` O3), not bared by impacts (chosen for play); carbon dioxide in the air; oxygen under 10^-5 of the Earth's 0.2095 by mole (`OXIC_LEAST`), as E31.
- The walk feeds the surface by air alone, after the record (`impacts.md`, `system.ts`) by impacts too.
- A step holds its state until the next (`heat.md`).

### L2 The origin (`originOf`)

- Life begins as an event of fixed rate in the time the window is open (Spiegel and Turner 2012, their equations 1 and 2; Kipping 2020, his equation 1), when the rate times that time reaches a drawn wait E = −ln(1 − u), within its step.
- Its rate is drawn evenly in its logarithm between 10^-3 and 10^3 a billion years (`RATE_LEAST`, `RATE_MOST`; `chanceOf`), the prior of Spiegel and Turner (2012, their fig. 1), Chen and Kipping (2018, their equation 10) and Kipping (2020, his fig. 2): chosen for play after them, data leaving it free.
- Rate and waits come from their own stream, seeded by the body's vigor (`lifeSeedOf`), moving no other draw.

### L3 The end and the return (`endOf`, `woundOf`)

- Life ends at the first step with no sea, open or frozen (dry), or whose coldest band is at 395 K or more (hot). A sea frozen over keeps its life, as the Earth's outlasted its frozen ages (unchecked); under it life begins only by vents (L1).
- Life may begin on a growing body (L1); the impact finishing it (`growth.md`) ends it (struck) and no time is open until its magma ocean freezes and its steam rains out, when its record of impacts begins (`impacts.md`).
- Of that record the largest impact of a step ends life (struck) if it melts the crust, the one sure to sterilise (Citron and Stewart 2022). One that boils off the sea or its top 200 m ends life by light, its wait drawn again (`oxygenic.md` L6), as Sleep and others (1989, through Citron and Stewart 2022) find; life under the top kilometer they sterilise goes on, outliving bombardment as Abramov and Mojzsis (2009, and supplement) find, and returns as the sea rains back (`impacts.md`).
- After an end a fresh wait is drawn, open time counted anew at the same rate (chosen for play).

### L8 The record (`lineageOf`)

- Each body with a past keeps since when life lives (`since`) and makes oxygen (`oxygenic`), or none, when it last ended and why (`ended`, `cause`: dry, hot or struck), how often it began (`origins`) and how long its window was open (`window`), by path (`surface`, `vents`).
- A body with open water is a living world, in name and look, while its record says it lives (`aliveOf`); the stub, with none, while its `life` is one. A body given life keeps none; the Solar System's living Earth made again is planted (`plantedOf`): life and oxygenic life from set times, ending dry or hot, never back.

## How close is close enough

In [evidence](evidence/life.md).

## Known wrong

- The rate is the same in every sea, star and time; Spiegel and Turner (2012) note it may change. A sea frozen over keeps liquid however cold and is dark however warm: ice has no thickness here; thin ice and refugia (Campbell and others 2011) are left out.
- A step's air is made before the record's impacts: life, or oxygenic life, one ends makes its gases there, life its cyanide starts does not; record, name and look follow them. Issue #73.
- Ultraviolet is taken at the top of the air, Rimmer and others (2018, their figure 2) at the ground under a bar of nitrogen and carbon dioxide, which their K5 of 4400 K meets: the surface opens for quiet stars to about 3650 K (the evidence).
- Left out: the cold path of Miyakawa and others (2002), cyanide gathered by freezing, and the sulfite and phosphate the surface asks; cyanide is not followed. Every body takes the bounds Wogan and others (2023) set for the Earth.
- Oxygen passes 10^-5 of today's in the steps oxygenic life begins, while the organic store heated (`organic.md` L5) is near empty and burial by phosphorus (`oxygenic.md` L7) starts at once, K 1.04 to 1.22: 0.85, 0.84, 0.79 and 0.67 of today's on the lone Earth of `biota.test.ts` at detail 1, 2, 4 and 8, over 1, 1, 3 and 4 steps from 2.99 to 2.85 billion years ago, not settled by detail 8; on the card's Earth 0.37 to 0.57 in the step to 2.79 billion years ago in six runs and 1.5 in `tuned`, none in R2 and R6 (solar sheet E31, E28, E33). Issue #362.
- After that pulse oxygen falls under 10^-6 as the store fills, within about 200 million years (computed here; `evidence/oxygen.md` E10).
- That pulse needs a store near empty: life without oxygen buries 0.42 to 0.50·10^12 mol of carbon a year before the onset (`organic.md` L4); only where it buries from about 2.5 at detail 1 and 2.3 at detail 8 does oxygen stay under 10^-5 (computed here). Published burial spans 0.04 to 1.8, a net making of 2 to 9·10^13 mol a year times 0.2 to 2 percent (Kharecha and others 2005), and about 0.8 in Kasting (2013, section 4.1); the iron life of the sea, which would bury more, is left out (issue #371).
- Iron that takes no phosphorus without oxygen (`oxygenic.md` L7) may carry the pulse (issue #379).
- A growing body is quiet: no heat of growth, no giant impact before the last, none before its record, where Zahnle and others (2007) find the Earth habitable 10 to 20 million years after its last at the soonest (issue #33; the evidence).

## Left out

- Life in the crust but as refuge (L3), life passing between bodies, the iron life of the sea takes (Ozaki and others 2018), the phosphorus that bounds what is made, but for what it buries (`oxygenic.md` L7), ozone and the light of red dwarfs, land plants, and what life does to its ground and weathering.
