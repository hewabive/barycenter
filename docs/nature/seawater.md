# Seawater

Owns: the state of one sea by its heat, the carbon it holds and the pressure over it: its pH, its calcium, and how far limestone stands over its rest.
Not here: how air and sea share carbon [carbon](carbon.md) C8; carbon under ice [frozen-sea](frozen-sea.md); the limestone that settles [weathering](weathering.md) C7; the bound the vents set [life](life.md) L1; the salt by which a sea freezes [sea](sea.md) S6.
Code: `packages/nature/src/limestone.ts` (those named below, `Dissolved`), `vapor.ts` (`henryIn`), `shaped.ts` (`shaped`).
Tests: `packages/nature/test/life.test.ts`.

## Rules

### One state (`dissolvedOf`)

- One sea has one state. Its heat, the carbon it holds and the pressure of carbon dioxide that carbon stands for, both by C8, fix its pH. With open water that pressure is the one at which air and sea share, before any falls as frost, under ice that of the sea alone, as frost may leave the air almost none.
- The heat is that of the surface, where air and sea meet, and never under freezing. Carbon and alkali go down with the water, so what the vents read does not hang on their depth. The weight of 3 km of water on the constants is left out, under a tenth of a unit of pH (Pierrehumbert 2010, table 8.2).
- Its calcium is what then meets the charge of its ions. That of all but calcium and carbon is held at the −0.0168 mol/kg of the Earth's sea (Holland 1984, table 9.3) in every sea, as Krissansen-Totton and others (2018a, equation S17) let calcium go with the alkali alone. Limestone rests with it at the constant of Pierrehumbert (2010, table 8.2), which hardly changes from 0 to 30 °C.
- A sea is never read under rest with limestone. That is right where its floor carries some to dissolve. A young sea with little carbon on fresh lava has none, and there the basalt is taken to give the calcium instead (chosen for play). In a cold sea under thick air the hold covers a gap of C8 (Known wrong).
- Where the carbon is not followed, as on a body formed beyond the frost line, the sea is at rest with limestone under the carbon dioxide of the air.

### The constants (`brewAt`)

- They are those of sea water in Dickson and others (2007, chapter 5, section 7), measured from 2 to 35 °C (Millero and others 2002, table 1), and are held at 308.15 K (`SEA_HOTTEST`) in a hotter sea.
- There only the gas goes on, by Henry's law for fresh water (IAPWS G7-04; `dioxideHenry`), joined at that heat. With little carbonate the gas is nearly all that a hot sea under thick air holds.

### As read by the vents (`readOf`)

- The vents compare a sea as its water reads at 295.15 K (`READ_AT`), 22 °C, the heat at which the pH of their own water was measured (life L1), with its carbon and alkali unchanged. That is the `acidity` a step keeps.
- At rest with limestone a sea reads 9 under 0.0083 Pa of carbon dioxide at 0 °C, 0.062 Pa at 288 K and 0.53 Pa at 35 °C. Under 0.1 to 1 bar it reads 6.4 to 5.8 at 288 K (computed here), where Lane and Martin (2012) have an early sea at 5.5 to 6.

## How close is close enough

- The constants give the values printed for checking them to the last digit: equations 30, 40, 43 and 62 of Dickson and others (2007), table 6 of IAPWS G7-04.
- A degree at 15 °C raises the pressure over a sea by 4.5 percent (computed here), where 4.2 is measured (Dickson and others 2007, note 14 of procedure 5): within a tenth of it.
- The sea of the Earth now within 0.3 of its 8.17 (Pierrehumbert 2010, section 8.4; the width chosen for play), and its early sea within the spans of Krissansen-Totton and others (2018a) at 2σ, 6.6 (+0.6, −0.4) four billion years ago and 7.0 (+0.7, −0.5) 2.5 billion years ago. The lone Earth of [evidence](evidence/carbon.md) gives 8.1, 6.4 and 6.8 (computed here).
- An Earth whose air ends with other carbon dioxide has another pH: 8.35 in run R1 of the [Solar System](solar-system.md), under 10 Pa and with 0.86 of our ocean, 7.4 in R2, under 460 Pa and with 4.9 oceans, 7.9 to 8.0 in the others (computed here).
- Limestone stands 3 to 9 times over its rest in the seas of these Earths through the last 4 billion years (computed here).

## Known wrong

- The charge of our sea is a guess for a sea over cool rock or a closed floor, over 1 GPa. The sea of Enceladus has 0.04 to 0.20 mol of carbon a liter and a pH of 9.0 to 10.5, as Postberg and others (2023) give them from earlier works. With that carbon the rule gives 8.5 to 7.0 for a sea 10 to 50 km deep, and limestone 80 to 690 times over its rest (computed here): the sodium of such a sea is not followed.
- C8 has one solubility for every heat, that of a sea at 305 K. At 273 K it leaves a sea less carbon than its gas alone would be over 0.14 MPa of carbon dioxide, 0.31 mol/kg for 0.62 at 1 MPa over the Earth's ocean, and at 288 K over 0.48 MPa. The pH there is that of rest with limestone, under 6, and how far limestone stands over its rest cannot be read (computed here).
