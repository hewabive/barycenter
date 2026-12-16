# Life without oxygen and the organic store

What life without oxygen makes, and the organic carbon life buries in the crust. When life begins and ends is in [life](life.md), what oxygenic life makes in [oxygenic](oxygenic.md); the evidence of all three is in [evidence](evidence/life.md).
Code: `packages/nature/src/methane.ts` (`methaneEaten`), `carbon.ts` (those of L5), `shaped.ts` (`stockOf`).
Tests: `packages/nature/test/biota.test.ts`, `redox.test.ts`.

## Rules

### L4 Life without oxygen (`methaneEaten`)

- A living body turns the hydrogen its air would keep (`oxygen.md` O12) into methane, 4 H2 + CO2 → CH4 + 2 H2O, burying 0.02 (`BURIED`) of what it takes (Ozaki and others 2018, their Fig. 2 and Methods). Its air keeps no hydrogen, as their surface sea holds none.
- It takes again the four hydrogen light frees from each methane it breaks and the two water gives back for each that escapes (`methane.md` M2, M3; their Fig. 1).
- What reduces leaves as methane's hydrogen escapes and as the buried share (L5; the evidence); where oxygen pays first (O1) none is left for it. `Biota.eating` marks it; `Biota.methane` is a rate a test may give.

### L5 Organic carbon in the crust (`organicPaceOf`, `organicHeated`, `organicBack`, `organicStaying`)

- Life buries organic carbon, a carbon for two hydrogen, taken as carbon dioxide from air and sea in the balance of the step (`carbon.md` C9); oxygenic life too (`oxygenic.md` L7).
- Heat gives it back, 1.25·10^12 mol a year (`HEATING`) for 1.25·10^21 mol (`ORGANIC_EARTH`) and the Earth's melt on each square meter (`facesOf`; COPSE, Lenton and others 2018, equation 8, tables 1 and 2), as carbon dioxide and all its power to the gas that reduces, the upper estimate of Daines and others (2017, table 1), who leave out the graphite and sulfide that stay in metamorphic rock and give no share kept, as methane, as `oxygen.md` O4 (chosen for play).
- Oxygen weathers it, 3.75·10^12 mol a year (`OXIDATIVE`) for that store times oxygen over 0.2095 (`OXYGEN_NOW`) to the 0.5 (`OXIDATIVE_POWER`; COPSE, equation 22, table 2, after the fit of Daines and others 2017) and land over the Earth's for uplift (chosen for play), an oxygen a carbon, then to air and sea.
- Both go as the store, the same under a lid (chosen for play); a step keeps e^(−hm), m its melt, then e^(−wt) at its oxygen (O1), and (1 − e^(−wt))/(wt) of its burial.
- A living body pays air and sea for the carbon its air holds as methane, a lifeless rock from itself (chosen for play).

## Known wrong

- The air keeps no hydrogen, where the sea of Ozaki and others (2018), taking it at 0.013 cm a second, leaves 2·10^-5 bar at 20 Tmol a year (computed here).
- Heat gives the store back at the pace of the melt, which on the lone Earth of `biota.test.ts` is about 2.5 times its present 2.5 billion years ago (computed here), where Daines and others (2017) take metamorphism to follow the heat flow and land, about 1.2 times the present. The low state of oxygen would stand with none of that gas ([low-oxygen](low-oxygen.md)).
- The store takes its share of what a step's balance removes, met to 10^-3 of what the step gives and weathers (`carbon.md` C9), not of the burial: hydrogen buried and twice the carbon stored may differ more (not measured).

## Left out

- The store plates take down, 0.2·10^12 mol a year, a fortieth of what goes to continents (Hayes and Waldbauer 2006, section 5a), and what oxygen leaves as land wears fast (Daines and others 2017).
