# Life

Owns: when life may begin on a solid body, when it begins, when it ends and when it comes back, and the record of it a body keeps.
Not here: what each step keeps for life `heat.md`, `bands.md`; how the air holds the methane life makes `methane.md` M1 to M4; the gas that reduces `oxygen.md` O1, O12; the look of a living body `../client.md`; the stub `system.md`.
Code: `packages/nature/src/life.ts` (`windowOf`, `endOf`, `chanceOf`, `originOf`, `lineageOf`, `livingOf`), `methane.ts` (`methaneEaten`), `carbon.ts` (`organicBack`, `organicStaying`), `lots.ts` (`lifeSeedOf`: the seed of its own stream), `shaped.ts` (`bodyOf`: the record; `stockOf`: what life makes; `carbonAt`: the store), `types.ts` (`Lineage`, `Biota`).
Tests: `packages/nature/test/life.test.ts`, `biota.test.ts` (what life makes), `redox.test.ts` (the store weathered).

## Rules

### L1 The window (`windowOf`)

- A step of the past of a body is open to life while some of its surface lies under open water for all or part of its year and the yearly temperature of its coldest band is under 395 K (`HOTTEST_LIFE`), the 122 °C at which _Methanopyrus kandleri_ strain 116 still grows under high pressure, the most any life is known to bear (Takai and others 2008, read in their abstract).
- Land is not asked, nor any gas, light or salt (chosen for play): the sea alone is where life may begin. A sea under ice or in the crust is not.
- A step holds its state until the next, as the heat of the body takes the climate of the last step it has reached (`heat.md`).

### L2 The origin (`originOf`)

- Life begins as an event of fixed rate in the time the window is open, a Poisson process (Spiegel and Turner 2012, their equations 1 and 2; Kipping 2020, his equation 1): its first wait is drawn as E = −ln(1 − u), and life begins when the rate times the time the window has been open reaches E, within the step it falls in. The time of the origin so follows the summed open time, not the length of the steps.
- The rate is drawn for each body evenly in its logarithm between 10^-3 and 10^3 a billion years (`RATE_LEAST`, `RATE_MOST`; `chanceOf`), the prior of Spiegel and Turner (2012, their fig. 1), Chen and Kipping (2018, their equation 10) and Kipping (2020, his fig. 2): chosen for play, after them, as the data leave the rate free and its bounds are their choice. Half the bodies so draw a rate under one in a billion years.
- The rate and every wait come from the stream of the body seeded by its vigor apart from every other draw (`lifeSeedOf`), so that drawing them moves nothing else and a body has the same life whenever it is made.

### L3 The end and the return (`endOf`)

- Life ends at the first step with no sea, open or frozen (dry), or whose coldest band is at 395 K or more (hot), as a steam world is.
- A sea frozen over keeps the life it has, as the life of the Earth outlasted its frozen ages (unchecked): it waits under the ice, where no new life begins.
- After an end a fresh wait is drawn from the same stream and the open time is counted again from the next step open to life: life may begin again, at the same rate, with nothing kept from the life before (chosen for play). No life passes between bodies.

### L4 Life without oxygen (`methaneEaten`)

- At each step it lives a body turns the gas that reduces, which its air would keep as hydrogen (`oxygen.md` O12), into methane, as producers that live on hydrogen and the methanogens that eat what they make do: 4 H2 + CO2 → CH4 + 2 H2O. Of what it takes, 0.02 (`BURIED`) is buried as organic matter and the rest made methane, a quarter of its hydrogen (Ozaki and others 2018, their Fig. 2 and Methods). Its air keeps no hydrogen, as they take the hydrogen of the surface sea to be none for its uptake.
- It takes again the two hydrogen light frees from each methane it breaks (`methane.md` M3), as their methane is turned back into hydrogen in the air (their Fig. 1). The methane held is so found where its escape, what light breaks less what life makes again of it and the oxygen that burns it meet what life and rock give (`methane.md` M1).
- What reduces so leaves as methane that escapes, four hydrogen each, as the buried share, and as the two hydrogen each broken methane leaves in its carbon, which the water that would oxidize it does not give back (`methane.md`, Left out). Goldblatt and others (2006, their supplement, equations 10 and 11) find that at steady state it all leaves by escape, burial being given back by weathering.
- The buried share goes to the store of organic carbon in the crust (L5).
- Life does this whatever the air holds; where oxygen pays for the gas that reduces (`oxygen.md` O1), none is left for it. What it makes is found in the balance of the step, not given at a rate (`Biota.eating`); `Biota.methane` stays a rate a test may give beside it.

### L5 Organic carbon in the crust (`organicBack`, `organicStaying`)

- What life buries is organic carbon, a carbon for each two hydrogen, taken as carbon dioxide from air and sea in the balance of the step (`carbon.md` C9) beside weathering. The store gives back 6·10^-9 of itself a year (`ORGANIC_PACE`), the w of Goldblatt and others (2006, their supplement, equations 3 and 7): fitted to the Earth now, whose store of 1.66·10^21 mol is at steady state with the 10^13 mol a year it buries. The same on every body, under plates or a lid (chosen for play).
- Over a step it falls as e^(−wt). Of what life buries in it the share (1 − e^(−wt))/(wt) is still there at its end; the rest weathers within the step and life takes it again with its hydrogen, so the store does not hang on the length of a step.
- What weathers gives back its carbon as carbon dioxide and two hydrogen for each carbon to the gas that reduces (`oxygen.md` O1). Oxygen that pays takes one for each carbon, their (1 − Ω)wC at Ω = 0; where none pays life makes methane of it, (1 − x)/2 for each carbon where their ½ΩwC at Ω = 1 gives a half. Without life and oxygen it stays hydrogen (chosen for play). Their Ω, respiration under the Pasteur point and methanotrophs, waits for oxygenic life.
- Methanogens take their carbon dioxide from air and sea, and every sink of methane gives it back (`methane.md` M2, M3, M5): a living body pays at each step for the carbon its air holds as methane and has it back when its life ends. A lifeless rock takes the carbon of its methane from itself (chosen for play).
- Plates do not carry the store down, nor does metamorphism burn it: Goldblatt and others put both in their net gas that reduces. `METAMORPHIC` (`oxygen.md` O4) is the gas of the iron of buried crust, of no life, so no carbon is counted twice.

### L6 The record (`lineageOf`)

- Each body with a past keeps, from all its steps to its age, since when the life it has now lives (`since`, none if it has none), when life last ended and why (`ended`, `cause`), how often it began (`origins`) and how long its window was open (`window`).
- Its look and the name of a living world follow `life` alone, which the stub keeps at one and a made body at none, until the client shows the record. The bodies of the Solar System made again (`solar-system.md`) and the lifeless Earth of the gate are given no life.

## How close is close enough

In `life.test.ts`, on an Earth under the Sun at 4.5 billion years:

- "life begins at the same time however finely the past is followed": at rates of 10^3, 10, 1 and 0.3 a billion years and for the drawn rate the origin agrees at detail 1 and 8 within a step of detail 1. They differ by 0.97 million years at every rate: the first opening of its sea, shorter than a step, is held open longer by the coarser past (L1).
- "a quick rate starts life soon after water opens": at 10^3 under 10 million years of open water, in a step open to life; at 10^-3 none in 4 billion years after water opens for the fixed draw.
- "life ends when its water dries or runs away": the end falls on the first dry or hot step, exact; a frozen sea keeps life; at 10^3 it begins again within the first step of the next window.
- The rate is not compared with data: life on the Earth from 3.465 billion years ago at the latest gives odds of at least 2.8 to one for a quick rate over a slow one, 8.7 if it began by 4.1, with the window open from 4.404 billion years ago (Kipping 2020), and leaves the rate within the prior.

In `biota.test.ts`, on an Earth of 0.53 bar now under the Sun:

- "each methane life makes takes four hydrogen": the hydrogen taken is four for each methane and the buried share, and what is given leaves by escape, light and burial, to 10^-9.
- "life without oxygen from 3.8 billion years ago": methane 10^-4 to 10^-2 of the air at the steps read 3.0 and 2.7 billion years ago (Krissansen-Totton and others 2018b, table 1; over 20 ppmv, Catling and Zahnle 2020), and hydrogen under 10^-4 at 2.7 (Krissansen-Totton and others 2018b; at most 10^-2 bar, Catling and Zahnle 2020). It holds 4.5·10^-4 and 3.9·10^-4 of methane, five times the methane of its lifeless rock, from 26 and 22 Tmol a year of the gas that reduces, and no hydrogen where the lifeless one keeps 2.3·10^-3; its ground warms by 0.2 K.
- "carbon is kept across": air, sea, crust, mantle, the store and methane to 10^-9 at every step, the same each time; the store holds about 4.5·10^19 mol 3 billion years ago, not compared with data. "the organic store grows": after life ends it falls as e^(−wt) to 10^-9; 1.66·10^21 mol gives back 10^13 a year.

In `redox.test.ts`, "weathering of the organic store": one oxygen for each carbon where oxygen pays, the gas that reduces where none, to 10^-9.

## Known wrong

- The rate is the same in every sea, under any star and at any time, where Spiegel and Turner (2012) note it may change with time and conditions.
- A sea frozen over is held to keep liquid under its ice however cold its body grows; how deep it freezes is not read.
- Impacts that boil the sea do not end life (`impacts.md`); they come after the past.
- A life given to a body by a test (`livingOf` replaced) does not change its record, which follows the drawn rate.
- 1 to 10 Tmol a year of hydrogen in an Earth's air of a bar make 0.39 to 3.8 Tmol a year of methane, 9.7 times, where Ozaki and others (2018) find about 4 times: outside a factor of two. Were the four hydrogen of each broken methane taken again, 7.5 times (computed here). That their sea takes hydrogen only as fast as it crosses its surface, so that more stays in the air and escapes as the flux grows, is not tested.
- Of the gas that reduces of an Archean Earth, 0.43 to 0.51 leaves in the carbon of broken methane, where Goldblatt and others (2006) have it all escape (computed here, 12 to 25 Tmol a year).
- The air keeps no hydrogen: their sea, taking it through its surface at 0.013 cm a second, would leave about 2·10^-5 of an air of a bar at 20 Tmol a year (computed here).
- The store takes what the balance of a step removes in the share of what life buries, and that balance is met to 10^-3 of what the step gives and weathers (`carbon.md` C9), not of the burial: the hydrogen buried and twice the carbon stored may differ by more (not measured).

## Left out

- Life beginning on land or at vents under ice, life in the crust, life passing between bodies, oxygenic life, the iron life of the sea takes (Ozaki and others 2018), and what life does to its ground and its weathering.
- The organic carbon metamorphism gives off as it buries the store, 1.25·10^12 mol a year on the Earth (Lenton and others 2018, equation 8 and table 1); the store plates take down; kerogen that neither life nor oxygen breaks.
