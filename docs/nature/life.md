# Life

Parts: life without oxygen and the organic carbon of the crust, L4 and L5, in [organic](organic.md); oxygenic life, what it makes and what of it decays, L6 and L7, in [oxygenic](oxygenic.md); the phosphorus that bounds what it buries, L9, in [phosphorus](phosphorus.md).

Owns: when life may begin on a solid body, begins, ends and comes back, and its record.
Not here: what a step keeps `heat.md`, `bands.md`; methane held `methane.md`; the gas that reduces `oxygen.md`; the look `../view/ground.md`; the stub `system.md`.
Code: `packages/nature/src/life.ts` (those named below, `blowsOf`, `plantedOf`, `livingOf`), `lots.ts` (`lifeSeedOf`), `physics.ts` (`aliveOf`), `shaped.ts` (`biotaAt`, `bodyOf`), `types.ts` (`Lineage`).
Tests: `packages/nature/test/life.test.ts`, `biota.test.ts`.

## Rules

### L1 The window (`windowOf`, `surfaceNeed`, `ventsNeed`, `fedOf`)

- A step that turns between ice and open sea ([glacials](glacials.md) U5) is open for the share of each state that has what a path needs, whichever of the two it shows (`spellsOf`).
- A step is open to life where a published path has what it needs, feedstock made and gathered in a small place, not a sea (Benner and others 2020); either will do (chosen for play), under 395 K (`HOTTEST_LIFE`) in the yearly mean of the coldest band, the 122 °C where _Methanopyrus kandleri_ strain 116 grows under pressure (Takai and others 2008).
- The surface (Patel and others 2015; Pearce and others 2017; Rimmer and others 2018) asks:
  - any land above the sea (chosen for play) and open water for all or part of the year;
  - 0.045 W/m² (`LIGHT_LEAST`) from 200 to 280 nm at the top of the air, taken for the ground (chosen for play), where light outpaces the dark at 0 °C (Rimmer and others 2018, their equation 33, converted in the evidence); flares open nothing (the evidence);
  - a band whose coldest is under 293 K (`COLD_PLACE`), their place under about 20 °C;
  - feedstock: methane over 0.1 (`REDUCED_LEAST`) of carbon dioxide by mole, over which the air rains 10^9 molecules of cyanide a cm² a second, under it 10^5 (Wogan and others 2023), or an impactor of 4·10^20 kg (`FEEDING_LEAST`) or more, the least making such an air in their most hopeful case (5·10^21 in their least), for 10^6 years (`FEEDING_YEARS`; their figure 6) from the impact, used as it rains (chosen for play).
- Vents (Martin and others 2008; Russell and others 2014; Lane and Martin 2012) ask a sea, open or under ice but not frozen through (`sea.md` S7), its pores gathering from however wide (Baaske and others 2007); serpentine under plates (`serpentine.md` O3), not bared by impacts (chosen for play); a sea under pH 9; oxygen under 10^-5 of the Earth's 0.2095 by mole (`OXIC_LEAST`), as E31.
- Under pH 9 (`VENT_ACIDITY`) a sea is less alkaline than the water of its vents, which comes out at pH 9 to 11. Against a sea at 5 to 6 that is a gradient of 3 to 5, and it drives the first cells by this view (Martin and others 2008; Lane and Martin 2012; Russell and others 2014). At 9 the last of it is gone, the loosest bound their numbers allow.
- Their pH was read at 22 °C. On deck the fluids of Lost City give 9.0 to 10.8 there, at their own 55 to 96 °C 7.9 to 9.3 (Aquino and others 2022, table 2, the fluids without sea water at their own heat). So the sea is taken as its water reads at 22 °C too (`acidity`; [seawater](seawater.md)): at rest with limestone one of pH 9.2 at 0 °C reads 8.7 (computed here).
- Ice between the sea and the rock shuts no vent. Vents stand on new floor, and the heat of new floor falls as one over the root of its age, so there ice always melts (Nakayama and others 2019, their equations 11 and 12): over all the floor of an Earth to 139 oceans and about 0.2 of it at 200 (their section 3.1). Whether that water stays there is open: it rises through the ice as it melts (Kalousová and Sotin 2018), or it lies under it for several million years at a time, where life could still live (Noack and others 2016, sections 3.1.1 and 4.1.1).
- The walk feeds the surface by air alone, after the record (`impacts.md`, `system.ts`) by impacts too.
- A step holds its state until the next (`heat.md`).

### L2 The origin (`originOf`)

- Life begins as an event of fixed rate in the time the window is open (Spiegel and Turner 2012, their equations 1 and 2; Kipping 2020, his equation 1), when the rate times that time reaches a drawn wait E = −ln(1 − u), within its step.
- Its rate is drawn evenly in its logarithm between 10^-3 and 10^3 a billion years (`RATE_LEAST`, `RATE_MOST`; `chanceOf`), the prior of Spiegel and Turner (2012, their fig. 1), Chen and Kipping (2018, their equation 10) and Kipping (2020, his fig. 2): chosen for play after them, data leaving it free.
- Rate and waits come from their own stream, seeded by the body's vigor (`lifeSeedOf`), moving no other draw.

### L3 The end and the return (`endOf`, `woundOf`)

- Life ends at the first step with no sea, open or frozen (dry), or whose coldest band is at 395 K or more (hot). A sea frozen over keeps its life, as the Earth's outlasted its frozen ages (unchecked); under it life begins only by vents (L1).
- Life may begin on a growing body (L1); each merger that melts it (`gathering.md`) ends it (struck) and no time is open until its magma ocean freezes and its steam rains out, when its record of impacts begins anew (`impacts.md`).
- Of that record the largest impact of a step ends life (struck) at its moment if it melts the crust, the one sure to sterilise (Citron and Stewart 2022).
- A step keeps no other impact, so of two in one step that melt the crust life ends at the larger only: a life the smaller would end first lives on to the larger, and one begun after the larger outlives the smaller (test "a step keeps the moment of its largest blow").
- One that boils off the sea or its top 200 m ends life by light at its moment, its wait drawn again (`oxygenic.md` L6), as Sleep and others (1989, through Citron and Stewart 2022) find; life under the top kilometer they sterilise goes on, outliving bombardment as Abramov and Mojzsis (2009, and supplement) find, and returns as the sea rains back (`impacts.md`).
- After an end a fresh wait is drawn, open time counted anew at the same rate (chosen for play).

### L8 The record (`lineageOf`)

- Each body with a past keeps since when life lives (`since`) and makes oxygen (`oxygenic`), or none, when it last ended and why (`ended`, `cause`: dry, hot or struck), how often it began (`origins`) and how long its window was open (`window`), by path (`surface`, `vents`).
- A body with open water is a living world, in name and look, while its record says it lives (`aliveOf`); the stub, with none, while its `life` is one. A body given life keeps none; the Solar System's living Earth made again is planted (`plantedOf`): life and oxygenic life from set times, ending dry or hot, never back.

## How close is close enough

In [evidence](evidence/life.md).

## Known wrong

- The rate is the same in every sea, star and time; Spiegel and Turner (2012) note it may change. A sea frozen over keeps liquid however cold and is dark however warm: ice has no thickness here; thin ice and refugia (Campbell and others 2011) are left out.
- Ultraviolet is taken at the top of the air, Rimmer and others (2018, their figure 2) at the ground under a bar of nitrogen and carbon dioxide, which their K5 of 4400 K meets: the surface opens for quiet stars to about 3650 K (the evidence).
- The bound on the sea's pH rests on one view of how life began. The sea of Enceladus has a pH of 8.5 to 10.5 by its silica (Hsu and others 2015), on both sides of the bound, and is looked to as a place for life all the same (Nimmo and others 2023): life begun elsewhere may live in such a sea, and here life that has begun stays as its sea turns alkaline, but none begins there.
- Life that has begun goes on when its sea freezes through (`endOf`), though that leaves it no water; none begins there. None of the bodies followed has such a sea (computed here).
- Under ice too the vents read the oxygen of the air above, though ice shuts it from the sea. A frozen sea under air with more than 2·10^-6 of oxygen is closed to them, whatever its water holds; to know that asks for what freezing leaves in the sea and what the rock takes up.
- Left out: the cold path of Miyakawa and others (2002), cyanide gathered by freezing, and the sulfite and phosphate the surface asks; cyanide is not followed. Every body takes the bounds Wogan and others (2023) set for the Earth.
- Life without oxygen buries 0.42 to 0.50·10^12 mol of carbon a year before the onset (`organic.md` L4; computed here). Published burial spans 0.04 to 1.8, a net making of 2 to 9·10^13 mol a year times 0.2 to 2 percent (Kharecha and others 2005), and about 0.8 in Kasting (2013, section 4.1); the iron life of the sea, which would bury more, is left out.
## Left out

- Life in the crust but as refuge (L3), life passing between bodies, the iron life of the sea takes (Ozaki and others 2018), the phosphorus that bounds what is made, but for what it buries (`phosphorus.md` L9), ozone and the light of red dwarfs, land plants, and what life does to its ground and weathering.
