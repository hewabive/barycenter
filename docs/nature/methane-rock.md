# Methane of rock

The methane serpentine and buried crust give, and how it joins the gas that reduces, in the balance of [methane](methane.md). Comparisons: `evidence/methane.md`.
Code: `packages/nature/src/redox.ts` (`methaneOf`, `SERPENTINE_METHANE`, `reductantsOf`).
Tests: `packages/nature/test/methane.test.ts`, `redox.test.ts`; solar E27 ([sheet](../generated/solar.md)).

## Rules

### M6 Rock (`methaneOf`)

- Serpentine (`serpentine.md` O3) gives 1/16 (`SERPENTINE_METHANE`) of the hydrogen it makes as methane: fluids of ultramafic rock hold 12 hydrogen for each methane, whose four are gone into it, the lower bound of Krissansen-Totton and others (2018b, equation 6), who call all of it, their upper bound, an overestimate; Guzmán-Marmolejo and others (2013) find about 13, as the carbon dioxide in the water bounds it. Under a still lid none, as O3.
- Crust buried and heated (O4) gives all its gas as methane, four hydrogen to each: 0.3·10^12 mol a year for an Earth (Fiebig and others 2007, as Kasting 2013 gives it). An Earth so gives 0.375·10^12; the organic store heated gives methane too (`organic.md` L5).
- All stay in the gas that reduces (`oxygen.md` O1), each methane as four hydrogen: oxygen pays for them first, and what it leaves goes up as methane and hydrogen in the shares rock gave them (chosen for play). That methane joins the methane of life in `methane.md` M1, and `methane.md` M5 takes no oxygen for it again.

## How close is close enough

In `methane.test.ts`, an Earth under the Sun, without oxygen, by the start of its test's name:

- "the methane of serpentine": 0.18 Tmol a year 1.05 to 12.2 ppmv, from half the 2.1 of Guzmán-Marmolejo and others (2013) to twice the 6.1 of Kasting and Brown (1998): the two models differ by 2.6 times.
- "the rock of a lifeless Earth": 0.375 Tmol a year, inside the 0.015 to 0.4 of hydrothermal fields now (Thompson and others 2022); 0.3 under a still lid. It holds 0.5 to 20 ppmv: the 1 to 10 of Guzmán-Marmolejo and others (2013), 2.1 to 2.5 from the most serpentine gives and 10 the least that tells of life, within the factor of two of a lone check (`../aims.md`). The rule holds 13.8, as the line of Kasting and Brown (1998) does (E6).
- In `redox.test.ts`, "the hydrogen rock gives as methane": the hydrogen left and four for each methane are the gas that reduces, to 10^-9; under oxygen neither stays.

## Known wrong

- The card's Earth holds 1.65 times the 10 ppmv of Guzmán-Marmolejo and others (2013), [solar sheet](../generated/solar.md) E27: its crust gives 1.3 times the methane of O4 (`oxygen.md` O5), from its rock 1.2 times the 0.4·10^12 mol a year of Thompson and others (2022), and light breaks it as Kasting and Brown (1998), 2.6 times slower than in their model (E3, E6). Issue #320.
