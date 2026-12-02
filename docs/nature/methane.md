# Methane

Owns: the methane a solid body formed inside the frost line holds in air without oxygen for the rate life gives, and what its sinks do with it.
Not here: methane drawn beyond the frost line `gases.md` G1; held or lost by grip `gases.md`; its vapor `vapor.md`; what it warms `greenhouse.md` H2; the gas that reduces and the hydrogen of the air `oxygen.md` O1, O12.
Comparisons, E1 to E3: `evidence/methane.md`.
Code: `packages/nature/src/methane.ts` (`methaneHeld`, `burningOf`), `redox.ts` (`escapeOf`: the escape it shares with hydrogen), `shaped.ts` (`stockOf`: what a step holds).
Tests: `packages/nature/test/methane.test.ts`, `biota.test.ts` (methane of life).
In mol a year; the code counts a second.

## Rules

### M1 Steady methane (`methaneHeld`)

- A rate of methane is held where it meets its two sinks: the escape of its hydrogen (M2) and the light that breaks it (M3). Both are fast to a step, from 6600 to 24000 years for an Earth (E2), so the share is that balance at each step, not a stock carried from the one before.
- The share is against the heavy air it is in and never more than it (`SHARE_MOST`), as hydrogen (`oxygen.md` O12; chosen for play).

### M2 Escape of its hydrogen (`escapeOf`)

- Methane counts twice its share in the share of hydrogen that escapes as fast as it diffuses up, 2.5·10^13 molecules a second on a square centimeter of an Earth (Catling and others 2001, their equation 1), scaled as `oxygen.md` O12 scales it. Each methane lost so sends its four hydrogen to space: 6690 Tmol a year of methane on an Earth at a share of one, 6.7 at 10^-3.
- This is the line by which Krissansen-Totton and others (2018b, their section S6, equations S1 to S4) bound the methane of air without oxygen from below: no rate holds more methane than its escape alone allows.

### M3 Light breaks it (`burningOf`)

- What escape does not take is broken in the air at 11.8 Tmol a year (`BURNING_MOST`) on the face of an Earth times its share over the share plus 5.6·10^-4 (`BURNING_HALF`): fitted to the line Kasting and Brown (1998) compute for the early Earth under the Sun, as Krissansen-Totton and others (2018b, fig. S3) draw it, less the escape of M2, read at 0.03 to 27 Tmol a year (E1). It lasts 8400 years at a trace and grows no faster than 11.8 Tmol a year, as the light and the oxygen of water that break it run short.
- It is the same on every face, whatever the star and its distance (chosen for play): their work gives the Sun alone.
- Its four hydrogen go up as two molecules of hydrogen (`freed`), as Krissansen-Totton and others (2018b, equations S1 to S3) count all the hydrogen of methane to escape.

### M4 Life (`stockOf`)

- Life gives methane at a rate (`Biota.methane`). A body that holds methane by its grip (`gases.md`) and whose air holds no oxygen holds at each step what M1 balances, against the heavy air above its cold trap, and the hydrogen of M3 joins what is left of the gas that reduces (`oxygen.md` O12).
- Air with any oxygen holds none of it (chosen for play), and beyond the frost line the drawn stock stays as it is and life adds none (`gases.md` G1): both below.

## How close is close enough

In `methane.test.ts`, an Earth without oxygen under the Sun, by the start of its test's name:

- "an Earth without oxygen holds": 7 Tmol a year 2 to 8·10^-4, a factor of two about the 4.0·10^-4 of Kasting and Brown (1998) and under the 1.05·10^-3 of escape alone (Krissansen-Totton and others 2018b); 50 Tmol a year 0.5 to 2·10^-2, where they need 50 for 10^-2.
- "the life of the Archean": a third to 2.5 times the 30 Tmol a year of now (Kharecha and others 2005; Krissansen-Totton and others 2018b, section S6), 10 to 75, holds 10^-4 to 3.5·10^-2 (Kharecha and others 2005).
- "the methane of serpentine": 0.18 Tmol a year 1.05 to 12.2 ppmv, from half the 2.1 of Guzmán-Marmolejo and others (2013) to twice the 6.1 of Kasting and Brown (1998): the two models differ by 2.6 times.
- "methane at 10^-3 lasts": 2000 to 20000 years (Thompson and others 2022).
- "each methane lost by escape": four hydrogen, exact; "no flux holds more": escape and light take all that is given, to 10^-9.
- In `biota.test.ts`, "methane life warms the air": 30 Tmol a year from a billion years on holds 10^-3 to 10^-2 on an Earth, where Krissansen-Totton and others (2018b, fig. S3) draw about 3·10^-3, and 0.18 holds 1 to 20 ppmv.

## Known wrong

- Thompson and others (2022) find that 10^-3 needs more than the 30 Tmol a year of life now, where the rule needs 14 and Kasting and Brown (1998) 15: a factor of two or more in the rate, not mended (E3).
- A body far from its star or around a red dwarf breaks methane as the Earth under the Sun does (M3); Thompson and others (2022) find less near ultraviolet around red dwarfs lets more methane stay.
- Air with oxygen holds no methane of life, where the Earth holds 1.7 ppmv of it (Catling and others 2001); beyond the frost line life adds none to the drawn stock, whose own loss is not followed (`gases.md` G1).

## Left out

- Methane in air with oxygen, which takes it within about ten years (Thompson and others 2022); haze; the shortwave methane takes aloft; what the light leaves on the ground as haze or rained out; the hydrogen of the water that oxidizes the carbon of broken methane; methane that rock, volcanoes and impacts give off.
