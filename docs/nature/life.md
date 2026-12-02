# Life

Owns: when life may begin on a solid body, begins, ends and comes back, when it makes oxygen and what that does, and its record.
Not here: what a step keeps `heat.md`, `bands.md`; methane held `methane.md`; the gas that reduces `oxygen.md`; the look `../client.md`; the stub `system.md`.
Code: `packages/nature/src/life.ts` (`windowOf`, `endOf`, `chanceOf`, `lightOf`, `originOf`, `plantedOf`, `lineageOf`, `makingOf`, `omegaOf`, `livedOf`, `livingOf`), `redox.ts` (`breathOf`), `methane.ts` (`methaneEaten`), `carbon.ts` (`organicBack`, `organicStaying`), `lots.ts` (`lifeSeedOf`), `shaped.ts` (`bodyOf`, `stockOf`, `breathingFor`, `carbonAt`), `types.ts` (`Lineage`, `Biota`).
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

### L3 The end and the return (`endOf`)

- Life ends at the first step with no sea, open or frozen (dry), or whose coldest band is at 395 K or more (hot). A sea frozen over keeps its life, as the Earth's outlasted its frozen ages (unchecked), but none begins under it.
- After an end a fresh wait is drawn and the open time counted again: life may begin again at the same rate, keeping nothing (chosen for play).

### L4 Life without oxygen (`methaneEaten`)

- A living body turns the hydrogen its air would keep (`oxygen.md` O12) into methane, 4 H2 + CO2 → CH4 + 2 H2O, burying 0.02 (`BURIED`) of what it takes (Ozaki and others 2018, their Fig. 2 and Methods). Its air keeps no hydrogen, as their surface sea holds none.
- It takes again the two hydrogen light frees from each methane it breaks (`methane.md` M3; their Fig. 1).
- What reduces leaves as methane that escapes, four hydrogen each, as the buried share (L5) and as the two hydrogen a broken methane leaves in its carbon (`methane.md`, Left out). Where oxygen pays first (O1) none is left for it. `Biota.eating` says it eats; `Biota.methane` is a rate a test may give.

### L5 Organic carbon in the crust (`organicBack`, `organicStaying`)

- What life buries is organic carbon, a carbon for two hydrogen, taken as carbon dioxide from air and sea in the balance of the step (`carbon.md` C9), and so is what oxygenic life buries (L7). The store gives back 6·10^-9 of itself a year (`ORGANIC_PACE`), the w of Goldblatt and others (2006, their supplement, equations 3 and 7), fitted to the Earth's store now, 1.66·10^21 mol, steady under 10^13 mol a year; the same under a lid (chosen for play).
- Over a step it falls as e^(−wt); of what is buried in it (1 − e^(−wt))/(wt) is left and the rest weathers within the step.
- What weathers gives back carbon dioxide and two hydrogen for each carbon to the gas that reduces (`oxygen.md` O1): oxygen that pays takes one for each carbon, their (1 − Ω)wC at Ω = 0; where none pays life makes (1 − x)/2 methane of each, their ½ΩwC at Ω = 1. Without life and oxygen it stays hydrogen (chosen for play). An oxygenic body takes their Ω (L7).
- A living body pays air and sea for the carbon its air holds as methane; a lifeless rock pays it from itself (chosen for play).
- Plates do not take the store down nor metamorphism burn it, both in their net gas that reduces; `METAMORPHIC` (`oxygen.md` O4) is of no life, so no carbon counts twice.

### L6 Oxygenic life (`lightOf`, `makingOf`)

- From each origin life that splits water begins as L2 begins life, in the time it lives, at a rate drawn evenly in its logarithm between 2·10^-3 and 2·10^3 a billion years (`LIGHT_LEAST`, `LIGHT_MOST`): chosen for play, with the Earth's 0.3 to 1 billion years in the middle, oxygenic by 3.0 to 2.7 billion years ago (Catling and Zahnle 2020). Its stream is its own, seeded from that of life, so no draw of L2 moves; it ends with life.
- It makes 3.75·10^15 mol of carbon and oxygen a year (`MAKING_NOW`), the 45 Gt of carbon of the sea now (Field and others 1998, as Ozaki and others 2018 give it), times the share under sea open for part of its year over 0.71 (`MAKING_SEA`) and its photons of 400 to 700 nm over the Sun's on the Earth, at the top of its air in the last step (chosen for play).

### L7 What it makes decays (`livedOf`, `omegaOf`)

- From its onset the biosphere of Goldblatt and others (2006, their supplement, equations 1 to 3) stands in the balance of the step (`oxygen.md` O1) and oxygen no longer pays first: N made, r all the gas that reduces of O1, rock's methane among it, a carbon for two hydrogen, and w what the store weathers (L5).
- β = 2.67·10^-3 (`MAKING_BURIED`) of N + r is buried, derived from their 10^13 mol a year now over N. Of the rest and w respiration takes γ = O/(dγ + O), dγ = 1.36·10^19 mol (`PASTEUR`), the rest makes half a methane a carbon, and methanotrophs take δ = O/(dδ + O) of it, dδ = 2.73·10^17 mol (`METHANOTROPHS`); O in mol as M5 takes it, Ω = (1 − γ)(1 − δ).
- Methane ½Ω((1 − β)(N + r) + w) goes to `methane.md` M1, the hydrogen light frees joining r; oxygen ΩN − (1 − Ω)r + β(1 − Ω)(N + r) − (1 − Ω)w less what M5 burns. The oxygen of the step is where this meets what it starts with, sought from where it starts: of two balances it keeps the nearer.

### L8 The record (`lineageOf`)

- Each body with a past keeps since when its life lives (`since`) and makes oxygen (`oxygenic`), none if it does not, when life last ended and why (`ended`, `cause`), how often it began (`origins`) and how long its window was open (`window`).
- Its look and the name of a living world follow `life` alone, one on the stub and none on a made body, until the client shows the record. The gate's lifeless Earth and the Solar System made again have no life but its living Earth, planted (`plantedOf`): life and oxygenic life from set times, ending as L3, never back.

## How close is close enough

In `life.test.ts`, on an Earth under the Sun at 4.5 billion years:

- "life begins at the same time however finely": at 10^3, 10, 1 and 0.3 a billion years and the drawn rate the origin agrees at detail 1 and 8, 0.97 million years apart at every rate: the first opening of its sea, shorter than a step, is held longer by the coarser past (L1). "oxygenic life begins at the same time": at 30, 2 and 0.5 the same 0.97.
- "a quick rate starts life soon": at 10^3 within 10 million years of open water; at 10^-3 none in 4 billion.
- "life ends when its water dries or runs away": on the first dry or hot step, exact; a frozen sea keeps life; at 10^3 it begins again in the first step of the next window.
- The rate is not compared with data: life on the Earth by 3.465 billion years ago gives odds of 2.8 for a quick rate over a slow one (Kipping 2020), within the prior.

In `biota.test.ts`, on an Earth of 0.99 bar now under the Sun, its mantle the Earth's (`EARTH_REDOX`, `gases.md` G6):

- "each methane life makes takes four hydrogen": four for each methane and the buried share; what is given leaves by escape, light and burial, to 10^-9.
- "life without oxygen from 3.8 billion years ago": methane 10^-4 to 10^-2 of the air at the steps read 3.0 and 2.7 billion years ago (Krissansen-Totton and others 2018b, table 1; over 20 ppmv, Catling and Zahnle 2020), hydrogen under 10^-4 at 2.7 (the same): 2.5·10^-4 and 2.1·10^-4, 2.7 times its lifeless rock, from 15 and 12 Tmol a year of the gas that reduces, and no hydrogen where the lifeless one keeps 1.2·10^-3.
- "carbon is kept across": air, sea, crust, mantle, the store and methane to 10^-9 at every step; the store 2.2·10^19 mol 3 billion years ago, not compared with data. "the organic store grows": after life ends it falls as e^(−wt) to 10^-9.
- "oxygenic life from 3.0 billion years ago": oxygen under 10^-5 of now at the steps read 3.0 and 2.6 (Goldblatt and others 2006, supplementary figure 1; Catling and Zahnle 2020) and methane 10^-4 to 10^-2 at 2.7: none (before the onset), 3.0·10^-7 and 1.7·10^-4. "... oxidizes the air": oxygen first over 10^-5 of now between 2.7 and 1.8, and 10^-4 to 0.03 of the air at 2.0 and 1.0 (Krissansen-Totton and others 2018b, table 1): not met, a test to do.
- "an Earth whose organic store is settled": N now, w = β(N + r), r 10, 3 and 1 Tmol of oxygen a year: one balance under 10^-5 of now (2·10^-7), both (10^-6, 0.018), one over 5·10^-3 (0.063), their two states.
- "what oxygenic life makes and buries": r and w leave by burial, two oxygen a methane escaping, one a methane broken and the oxygen kept, to 10^-9; carbon too.

In `redox.test.ts`, "weathering of the organic store": one oxygen for each carbon where oxygen pays, the gas that reduces where none, to 10^-9.

## Known wrong

- The rate is the same in every sea, star and time, where Spiegel and Turner (2012) note it may change. A sea frozen over keeps liquid however cold.
- Impacts that boil the sea do not end life (`impacts.md`). A life a test gives does not change the record.
- 1 to 10 Tmol a year of hydrogen make 9.7 times the methane on an Earth, where Ozaki and others (2018) find about 4: outside a factor of two (computed here). Their sea taking hydrogen only as fast as it crosses its surface is not tested.
- Of the gas that reduces of an Archean Earth 0.43 to 0.51 leaves in the carbon of broken methane, where Goldblatt and others (2006) have it all escape (computed here).
- The air keeps no hydrogen, where their sea, taking it at 0.013 cm a second, would leave 2·10^-5 bar at 20 Tmol a year (computed here).
- The store takes its share of what the balance of a step removes, met to 10^-3 of what the step gives and weathers (`carbon.md` C9), not of the burial: hydrogen buried and twice the carbon stored may differ by more (not measured).
- An Earth oxygenic from 3.0 billion years ago never oxidizes, its oxygen 3.0·10^-7 to 1.4·10^-6 of now to its age: its gas that reduces, 6.7 Tmol of oxygen a year then, 2.1 now, stays over the 1.3 under which a settled store has no low state (computed here). Their r is net of what plates and the iron and sulfide the sea buries take, which O1 counts as reaching the air.
- Escaping methane takes no oxygen (M2), theirs one (CH4 + O2 → CO2 + 4 H): their low state holds twice the methane for an r (derived here). The balance takes its oxygen share from the last air kept.

## Left out

- Life beginning on land or at vents under ice, life in the crust, life passing between bodies, the iron life of the sea takes (Ozaki and others 2018), the phosphorus that bounds what is made, ozone and the light of red dwarfs, land plants, and what life does to its ground and its weathering.
- The organic carbon metamorphism gives off as it buries the store, 1.25·10^12 mol a year on the Earth (Lenton and others 2018, equation 8 and table 1); the store plates take down; kerogen that neither life nor oxygen breaks.
