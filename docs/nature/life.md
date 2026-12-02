# Life

Owns: when life may begin on a solid body, begins, ends and comes back, when it makes oxygen and what that does, and its record.
Not here: what a step keeps `heat.md`, `bands.md`; methane held `methane.md`; the gas that reduces `oxygen.md`; the look `../client.md`; the stub `system.md`.
Code: `packages/nature/src/life.ts` (`windowOf`, `endOf`, `woundOf`, `blowsOf`, `chanceOf`, `lightOf`, `originOf`, `plantedOf`, `lineageOf`, `makingOf`, `omegaOf`, `livedOf`, `livingOf`), `redox.ts` (`breathOf`), `methane.ts` (`methaneEaten`), `carbon.ts` (`organicBack`, `organicStaying`), `lots.ts` (`lifeSeedOf`), `shaped.ts` (`bodyOf`, `stockOf`, `breathingFor`, `carbonAt`), `types.ts` (`Lineage`, `Biota`).
Tests: `packages/nature/test/life.test.ts`, `biota.test.ts` (what life makes), `redox.test.ts` (the store weathered).

## Rules

### L1 The window (`windowOf`)

- A step is open to life while some of its surface lies under open water for all or part of its year and the yearly temperature of its coldest band is under 395 K (`HOTTEST_LIFE`), the 122 °C at which _Methanopyrus kandleri_ strain 116 still grows under pressure, the most any life bears (Takai and others 2008).
- Land is not asked, nor any gas, light or salt (chosen for play). A sea under ice or in the crust is not open.
- A step holds its state until the next (`heat.md`).

### L2 The origin (`originOf`)

- Life begins as an event of fixed rate in the time the window is open (Spiegel and Turner 2012, their equations 1 and 2; Kipping 2020, his equation 1): it begins where the rate times the open time reaches a drawn wait E = −ln(1 − u), within its step.
- Its rate is drawn evenly in its logarithm between 10^-3 and 10^3 a billion years (`RATE_LEAST`, `RATE_MOST`; `chanceOf`), the prior of Spiegel and Turner (2012, their fig. 1), Chen and Kipping (2018, their equation 10) and Kipping (2020, his fig. 2): chosen for play, after them, as data leave it free.
- Rate and waits come from a stream seeded by the vigor of the body apart from every other draw (`lifeSeedOf`), so they move nothing else.

### L3 The end and the return (`endOf`, `woundOf`)

- Life ends at the first step with no sea, open or frozen (dry), or whose coldest band is at 395 K or more (hot). A sea frozen over keeps its life, as the Earth's outlasted its frozen ages (unchecked), but none begins under it.
- Life may begin on a body still growing (L1). The impact that finishes it (`growth.md`) ends its life (struck) and no time is open until its magma ocean has frozen and its steam rained out, when its record of impacts begins (`impacts.md`).
- Of that record the largest impact of each step ends life in that step (struck) if it melts the crust, the one impact that surely sterilises (Citron and Stewart 2022). One that boils off the sea or its top 200 m ends life that lives by light, whose wait is drawn again (L6), as Sleep and others (1989, through Citron and Stewart 2022) find; life goes on under the top kilometer such impacts sterilise, as Abramov and Mojzsis (2009, and their supplement) find life in the crust outlives a bombardment, and comes back to the sea as it rains back (`impacts.md`).
- After an end a fresh wait is drawn and the open time counted again: life may begin again at the same rate, keeping nothing (chosen for play).

### L4 Life without oxygen (`methaneEaten`)

- A living body turns the hydrogen its air would keep (`oxygen.md` O12) into methane, 4 H2 + CO2 → CH4 + 2 H2O, burying 0.02 (`BURIED`) of what it takes (Ozaki and others 2018, their Fig. 2 and Methods). Its air keeps no hydrogen, as their surface sea holds none.
- It takes again the four hydrogen light frees from each methane it breaks and the two water gives back for each that escapes (`methane.md` M2, M3; their Fig. 1).
- What reduces leaves by the escape of the hydrogen of methane and as the buried share (L5): 0.92 to 0.94 and the rest of 12 to 25 Tmol a year of hydrogen and 0.375 of methane of rock, where Goldblatt and others (2006) give back what is buried (computed here). Where oxygen pays first (O1) none is left for it. `Biota.eating` says it eats; `Biota.methane` is a rate a test may give.

### L5 Organic carbon in the crust (`organicBack`, `organicStaying`)

- What life buries is organic carbon, a carbon for two hydrogen, taken as carbon dioxide from air and sea in the balance of the step (`carbon.md` C9), and so is what oxygenic life buries (L7). The store gives back 6·10^-9 of itself a year (`ORGANIC_PACE`), the w of Goldblatt and others (2006, their supplement, equations 3 and 7), fitted to the Earth's store now, 1.66·10^21 mol, steady under 10^13 mol a year; the same under a lid (chosen for play).
- Over a step it falls as e^(−wt); of what is buried in it (1 − e^(−wt))/(wt) is left and the rest weathers within the step.
- What weathers gives back carbon dioxide and two hydrogen for each carbon to the gas that reduces (`oxygen.md` O1): oxygen that pays takes one for each carbon, their (1 − Ω)wC at Ω = 0; where none pays life makes (1 − x)/2 methane of each, their ½ΩwC at Ω = 1. Without life and oxygen it stays hydrogen (chosen for play). An oxygenic body takes their Ω (L7).
- A living body pays air and sea for the carbon its air holds as methane; a lifeless rock pays it from itself (chosen for play).
- Plates do not take the store down nor metamorphism burn it, both in their net gas that reduces; `METAMORPHIC` (`oxygen.md` O4) is of no life, so no carbon counts twice.

### L6 Oxygenic life (`lightOf`, `makingOf`)

- While life lives, oxygenic life begins as in L2 at a rate λ from the fair prior of Kipping (2020, his equation 12): u even in [0,1), f = sin²(πu/2) the chance of onset in T, λ = −ln(1 − f)/T, T 4.4 billion years (`LIGHT_WINDOW`), his window from the oldest water (chosen for play, after him). It ends with life and moves no draw of L2.
- No least time: published ones differ, 7 million years (Miller and Lazcano 1996) against 100 million or more at known protein rates (Cardona and others 2019), and 3 percent of onsets are sooner. L2 keeps its own by intent: the Earth's quick start is typical under it; no work gives it a least time.
- It makes 3.75·10^15 mol of carbon and oxygen a year (`MAKING_NOW`), the 45 Gt of carbon of the sea now (Field and others 1998, as Ozaki and others 2018 give it), times the share under sea open for part of its year over 0.71 (`MAKING_SEA`) and its photons of 400 to 700 nm over the Sun's on the Earth, at the top of its air in the last step (chosen for play).

### L7 What it makes decays (`livedOf`, `omegaOf`)

- From its onset the biosphere of Goldblatt and others (2006, their supplement, equations 1 to 3) stands in the balance of the step (`oxygen.md` O1) and oxygen no longer pays first: N made, r all the gas that reduces of O1, rock's methane among it, a carbon for two hydrogen, and w what the store weathers (L5).
- β = 2.67·10^-3 (`MAKING_BURIED`) of N + r is buried, derived from their 10^13 mol a year now over N. Of the rest and w respiration takes γ = O/(dγ + O), dγ = 1.36·10^19 mol (`PASTEUR`), the rest makes half a methane a carbon, and methanotrophs take δ = O/(dδ + O) of it, dδ = 2.73·10^17 mol (`METHANOTROPHS`); O in mol as M5 takes it, Ω = (1 − γ)(1 − δ).
- Methane ½Ω((1 − β)(N + r) + w) goes to `methane.md` M1, the hydrogen light frees joining r; oxygen ΩN − (1 − Ω)r + β(1 − Ω)(N + r) − (1 − Ω)w less what M5 burns and one for each methane that escapes (M2). The oxygen of the step is where this meets what it starts with, sought from where it starts: of two balances it keeps the nearer.

### L8 The record (`lineageOf`)

- Each body with a past keeps since when its life lives (`since`) and makes oxygen (`oxygenic`), none if it does not, when life last ended and why (`ended`, `cause`: dry, hot or struck), how often it began (`origins`) and how long its window was open (`window`).
- A body with open water is a living world, in name and look, while its record says it lives (`aliveOf`); the stub, with none, while its `life` is one. A body given its own life keeps no record: the gate's lifeless Earth and the Solar System made again have none but its living Earth, planted (`plantedOf`): life and oxygenic life from set times, ending dry or hot, never back.

## How close is close enough

In `life.test.ts`, on an Earth under the Sun at 4.5 billion years:

- "life begins at the same time however finely": at 10^3, 10, 1 and 0.3 a billion years, lifeless, and the drawn rate the origin agrees at detail 8 (`SETTLED`) and 16, 0.8 to 0.9 million years apart: the first opening of its sea, shorter than a step, is held longer by the coarser past (L1); at detail 1 its sea freezes from 1.5 billion years (issue #45). "oxygenic life begins at the same time": at 30, 2 and 0.5 the same 0.97.
- "a quick rate starts life soon", lifeless, at detail 8: at 10^3 within 10 million years of open water; at 10^-3 none in 4 billion.
- "life ends when its water dries or runs away": on the first dry or hot step, exact; a frozen sea keeps life; at 10^3 it begins again in the first step of the next window.
- "life may begin on a growing body ...": it ends at the impact that finishes it and begins again after the 20 million years its steam takes in the test, exact; "an impact that melts the crust ..." ends it in its step; "life passes an impact that boils its sea ..." keeps it and draws oxygenic life again; one under the top 200 m changes nothing.
- The rate is not compared with data: life on the Earth by 3.465 billion years ago gives odds of 2.8 for a quick rate over a slow one (Kipping 2020), within the prior.

What life makes, in `biota.test.ts` and `redox.test.ts`, stands in [evidence](evidence/life.md).

## Known wrong

- The rate is the same in every sea, star and time, where Spiegel and Turner (2012) note it may change. A sea frozen over keeps liquid however cold.
- The air of a step is made before the impacts of the record are drawn, so life that one ends, or whose oxygenic life it ends, still makes its gases there; the record, the name and the look follow the impacts.
- A growing body is quiet: no heat of growth, no giant impact before the last, no impact before its record, where Zahnle and others (2007) build the Earth by collisions of embryos over about 50 million years, each leaving it very hot for about a million, and after the last a magma ocean that freezes in about 2 million years under steam that leaves a sea under about 100 bar of CO2 near 500 K, habitable 10 to 20 million years after at the soonest (issue #33).
- The air keeps no hydrogen, where the sea of Ozaki and others (2018), taking it at 0.013 cm a second, would leave 2·10^-5 bar at 20 Tmol a year (computed here).
- The store takes its share of what the balance of a step removes, met to 10^-3 of what the step gives and weathers (`carbon.md` C9), not of the burial: hydrogen buried and twice the carbon stored may differ by more (not measured).
- An Earth oxygenic from 3.0 billion years ago never oxidizes, its oxygen 7.7·10^-8 to 1.9·10^-7 of now to its age: its gas that reduces, 6.7 Tmol of oxygen a year then, 2.1 now, stays over the 0.2 to 0.25 under which a settled store has no low state (computed here). Their r is net of what plates and the iron and sulfide the sea buries take, which O1 counts as reaching the air.
- The balance takes its oxygen share from the last air kept.

## Left out

- Life beginning on land or at vents under ice, life in the crust but as a refuge (L3), life passing between bodies, the iron life of the sea takes (Ozaki and others 2018), the phosphorus that bounds what is made, ozone and the light of red dwarfs, land plants, and what life does to its ground and its weathering.
- The organic carbon metamorphism gives off as it buries the store, 1.25·10^12 mol a year on the Earth (Lenton and others 2018, equation 8 and table 1); the store plates take down; kerogen that neither life nor oxygen breaks.
