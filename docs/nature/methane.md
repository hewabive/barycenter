# Methane

Owns: the methane a solid body formed inside the frost line holds for the rate life and its rock give, in air with or without oxygen, and what its sinks do with it.
Not here: methane drawn beyond the frost line `gases.md` G1; held or lost by grip `gases.md`; its vapor `vapor.md`; what it warms `greenhouse.md` H2; the gas that reduces and the hydrogen of the air `oxygen.md` O1, O12.
Comparisons, E1 to E6: `evidence/methane.md`.
Code: `packages/nature/src/methane.ts` (`methaneHeld`, `burningOf`, `firingOf`, `methaneEaten`: what life makes, `organic.md` L4), `redox.ts` (`escapeOf`: the escape it shares with hydrogen; `breathOf`: the oxygen it takes; `methaneOf`: what rock gives), `shaped.ts` (`stockOf`: what a step holds; `burningFor`).
Tests: `packages/nature/test/methane.test.ts`, `biota.test.ts`, `redox.test.ts`.
In mol a year; the code counts a second.

## Rules

### M1 Steady methane (`methaneHeld`)

- A rate of methane is held where it meets its three sinks: the escape of its hydrogen (M2), the light that breaks it (M3) and the oxygen that burns it (M5). All are fast to a step, from under a year to 24000 years for an Earth (E2, E5), so the share is that balance at each step, not a stock carried on.
- The three are summed at every share of oxygen, as Goldblatt and others (2006) sum escape and burning; burning falls as the oxygen to none, so the sum is M2 and M3 alone in air without oxygen and has no jump.
- The share is against the heavy air it is in and never more than it (`SHARE_MOST`), as hydrogen (`oxygen.md` O12; chosen for play).

### M2 Escape of its hydrogen (`escapeOf`)

- Methane counts twice its share in the share of hydrogen that escapes as fast as it diffuses up, 2.5·10^13 molecules a second on a square centimeter of an Earth (Catling and others 2001, their equation 1), scaled as `oxygen.md` O12 scales it. Each methane lost so sends its four hydrogen to space: 6690 Tmol a year of methane on an Earth at a share of one, 6.7 at 10^-3.
- Its carbon is oxidized by one oxygen in air with oxygen (CH4 + O2 → CO2 + 4 H to space; Catling and others 2001, their abstract; Goldblatt and others 2006, their supplement), by water in air without, freeing two hydrogen (`freed`). No sink of methane makes or loses gas that reduces.
- This is the line by which Krissansen-Totton and others (2018b, their section S6, equations S1 to S4) bound the methane of air without oxygen from below: no rate holds more methane than its escape alone allows.

### M3 Light breaks it (`burningOf`)

- What escape does not take is broken in the air at 11.8 Tmol a year (`BURNING_MOST`) on the face of an Earth times its share over the share plus 5.6·10^-4 (`BURNING_HALF`): fitted to the line Kasting and Brown (1998) compute for the early Earth under the Sun, as Krissansen-Totton and others (2018b, fig. S3) draw it, less the escape of M2, read at 0.03 to 27 Tmol a year (E1). It lasts 8400 years at a trace and grows no faster than 11.8 Tmol a year, as the light and the oxygen of water that break it run short.
- It is the same on every face, whatever the star and its distance (chosen for play): their work gives the Sun alone.
- Water oxidizes its carbon, with oxygen or without, CH4 + 2 H2O → CO2 + 4 H2 (`freed`), as Krissansen-Totton and others (2018b, equations S1 to S3) count all the hydrogen of methane to escape.

### M4 Life (`stockOf`)

- Life gives methane at a rate (`Biota.methane`), and a living body makes it of the hydrogen its air would keep (`organic.md` L4), an oxygenic one of half of what decays (`life.md` L7). A body that holds methane by its grip (`gases.md`) holds at each step what M1 balances for it and the rate of its rock (M6), against the heavy air above its cold trap and the oxygen in it, and the hydrogen of M3 joins what is left of the gas that reduces (`oxygen.md` O12).
- The oxygen M5 burns is taken in the balance of the step (`oxygen.md` O1): what the step leaves after the gas that reduces and lava is found where it burns at that rate through the step, its share taken against the heavy air of the step before (chosen for play).
- Beyond the frost line the drawn stock stays as it is and life adds none (`gases.md` G1; below).

### M5 Oxygen burns it (`firingOf`)

- In air with oxygen it burns at Ψ·M^0.7 mol a year, M the methane in mol and the logarithm to ten of Ψ a quartic in that of the oxygen O in mol, both on the Earth: Goldblatt and others (2006, their supplement) fit it to photochemical models and the sink of now for 10^8 to 10^20 mol of oxygen, 5.5·10^-13 to 0.55 of the air of an Earth. Below that it falls as the oxygen, the line of slope one they give under 10^14; above it holds its value at 10^20 (chosen for play).
- The quartic is the line they draw, refit here to its path in their figure to 0.009 in the logarithm (`FIRING`; E5). The coefficients they print put it 0.28 higher at 10^8 and 0.66 lower at the oxygen of now, under the models and the sink of now it is drawn through.
- Ψ·M^0.7 is the methane burnt, as the sink of now in their figure counts it, and each takes two oxygen (CH4 + 2 O2 → CO2 + 2 H2O), where their equations take half of it from the methane (E5). Its hydrogen goes into water and joins no gas left.
- The oxygen and the methane of a body are taken as shares of its heavy air times the 1.82·10^20 mol of an air of the Earth's weight, and burn on each face as on the Earth's (chosen for play), as M3.

### M6 Rock (`methaneOf`)

- Serpentine (`oxygen.md` O3) gives 1/16 (`SERPENTINE_METHANE`) of the hydrogen it makes as methane: fluids of ultramafic rock hold 12 hydrogen for each methane, whose four are gone into it, the lower bound of Krissansen-Totton and others (2018b, equation 6), who call all of it, their upper bound, an overestimate; Guzmán-Marmolejo and others (2013) find about 13, as the carbon dioxide in the water bounds it. Under a still lid none, as O3.
- Crust buried and heated (O4) gives all its gas as methane, four hydrogen to each: 0.3·10^12 mol a year for an Earth (Fiebig and others 2007, as Kasting 2013 gives it). An Earth so gives 0.375·10^12; the organic store heated gives methane too (`organic.md` L5).
- All stay in the gas that reduces (`oxygen.md` O1), each methane as four hydrogen: oxygen pays for them first, and what it leaves goes up as methane and hydrogen in the shares rock gave them (chosen for play). That methane joins the methane of life in M1, and M5 takes no oxygen for it again.

## How close is close enough

In `methane.test.ts`, an Earth under the Sun, without oxygen unless named, by the start of its test's name:

- "an Earth without oxygen holds": 7 Tmol a year 2 to 8·10^-4, a factor of two about the 4.0·10^-4 of Kasting and Brown (1998) and under the 1.05·10^-3 of escape alone (Krissansen-Totton and others 2018b); 50 Tmol a year 0.5 to 2·10^-2, where they need 50 for 10^-2.
- "the life of the Archean": a third to 2.5 times the 30 Tmol a year of now (Kharecha and others 2005; Krissansen-Totton and others 2018b, section S6), 10 to 75, holds 10^-4 to 3.5·10^-2 (Kharecha and others 2005).
- "the methane of serpentine": 0.18 Tmol a year 1.05 to 12.2 ppmv, from half the 2.1 of Guzmán-Marmolejo and others (2013) to twice the 6.1 of Kasting and Brown (1998): the two models differ by 2.6 times.
- "the rock of a lifeless Earth": 0.375 Tmol a year, inside the 0.015 to 0.4 of hydrothermal fields now (Thompson and others 2022); 0.3 under a still lid. It holds 0.5 to 20 ppmv: the 1 to 10 of Guzmán-Marmolejo and others (2013), 2.1 to 2.5 from the most serpentine gives and 10 the least that tells of life, within the factor of two of a lone check (`../aims.md`). The rule holds 13.8, as the line of Kasting and Brown (1998) does (E6).
- "methane at 10^-3 lasts": 2000 to 20000 years (Thompson and others 2022).
- "each methane lost by escape": four hydrogen to space and, without oxygen, two back from water, exact; "no flux holds more": escape and light take all that is given, to 10^-9.
- "the methane of life now": 36 Tmol a year, the 576 Tg of Saunois and others (2020), under 0.2095 of oxygen holds 0.9 to 3.6 ppmv and lasts 5 to 18 years, a factor of two about the 1.86 ppmv of 2018 and the 9 years of 2010 they give; the rule holds 1.45 ppmv for 7.3 years. Not a free check: the line of M5 is drawn through the sink of now.
- "the methane held moves without a jump": from no oxygen to 10^-3 of the air, at a hundredth of a decade apart, the share moves by under 6 percent. "each methane burnt by oxygen": two oxygen, and one for each that escapes, exact; the three sinks take all that is given, to 10^-9.
- In `redox.test.ts`, "the hydrogen rock gives as methane": the hydrogen left and four for each methane are the gas that reduces, to 10^-9; under oxygen neither stays.
- In `redox.test.ts`, "methane burnt takes two oxygen": the oxygen of the step falls by what burns, to 10^-9; 1000 Tmol a year leaves under 10^-5 of the oxygen of now, the low state of Goldblatt and others (2006), here none, never more than there is.
- In `biota.test.ts`, "methane life warms the air": 30 Tmol a year from a billion years on holds 10^-3 to 10^-2 on an Earth, where Krissansen-Totton and others (2018b, fig. S3) draw about 3·10^-3, and 0.18 adds 1 to 20 ppmv to what its rock holds. "oxygen of life burns its methane": 1.6 Tmol a year of methane beside 9.5 of oxygen holds some, under 10^-6, and less oxygen stays; as much methane as oxygen leaves under 10^-5 of the oxygen of now and over 10^-4 of methane.

## Known wrong

- Thompson and others (2022) find that 10^-3 needs more than the 30 Tmol a year of life now, where the rule needs 14 and Kasting and Brown (1998) 15: a factor of two or more in the rate, not mended (E3).
- A body far from its star or around a red dwarf breaks methane as the Earth under the Sun does (M3); Thompson and others (2022) find less near ultraviolet around red dwarfs lets more methane stay.
- Beyond the frost line life adds none to the drawn stock, whose own loss is not followed (`gases.md` G1).
- One source of methane and oxygen does not give the two steady states of Goldblatt and others (2006), oxygen under 10^-5 and over 5·10^-3 of now: life gives both at fixed rates and nearly all its methane burns over about 10^-8 of oxygen, so what it takes does not fall past the hump of M5, and the oxygen settles low where life gives less than twice its methane and climbs where it gives more. Their two states hold the methane by its escape against the gas that reduces and make both gases of the same carbon, as the biosphere does not yet (E5).
- With M5 methane lasts under a year at 10^-7 to 10^-4 of oxygen, against 7 years now (E5), not compared with a photochemical model; Jaziri and others (2022) find that the power 0.7 does not follow how methane moves with oxygen in theirs.
- The hydrogen of what light breaks in air with oxygen joins the gas left rather than burning: 36 Tmol a year under the oxygen of now keep 18 ppmv of hydrogen by it (computed here).
- Escape asking more oxygen than a step holds leaves none; the air at its end takes that carbon from water too (given methane).

- The Earth of `solar-system.md` holds over the 10 ppmv of Guzmán-Marmolejo and others (2013), [solar sheet](../generated/solar.md) E27: its crust gives twice the methane of O4 (`oxygen.md` O5), from its rock nearly twice the 0.4·10^12 mol a year of Thompson and others (2022), and light breaks it as Kasting and Brown (1998), 2.6 times slower than in their model (E3, E6). Issue #320.
- Methane is held over ground of any heat, where hot air would turn it to carbon monoxide: a hot steam world keeps it (gate `twins`, "Norath 0.98").

## Left out

- Haze; the shortwave methane takes aloft; what the light leaves on the ground as haze or rained out; methane that impacts give off and that volcanoes give off over a reduced mantle, which Wogan and others (2020) find unlikely to come near the methane of life, left for the gas of the melt (`gases.md` G7).
