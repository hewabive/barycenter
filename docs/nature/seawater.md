# Seawater

Owns: the state of one sea by its heat, the carbon it holds and the pressure over it: its pH, its calcium, how far limestone stands over its rest, and by it how much carbon the sea holds for what its air holds.
Not here: which carbon air and sea share [carbon](carbon.md) C8; the charge of a sea over a closed floor [closed-floor](closed-floor.md); carbon under ice [frozen-sea](frozen-sea.md); what rock sends to settle [weathering](weathering.md); the bound the vents set [life](life.md) L1; the salt by which a sea freezes [sea](sea.md) S6.
Code: `packages/nature/src/limestone.ts` (those named below, `Dissolved`), `pool.ts` (`Pool`), `carbon.ts` (`saturationOf`), `vapor.ts` (`henryIn`), `shaped.ts` (`carbonAt`).
Tests: `packages/nature/test/carbon.test.ts`, `life.test.ts`.

## Rules

### One state (`dissolvedOf`)

- One sea has one state. Its heat, the carbon it holds and the pressure of carbon dioxide that carbon stands for fix its pH. With open water that pressure is the one at which air and sea share, before any falls as frost, under ice that of the sea alone, as frost may leave the air almost none.
- The heat is that of the surface, where air and sea meet, and never under freezing. Carbon and alkali go down with the water, so what the vents read does not hang on their depth. The weight of 3 km of water on the constants is left out, under a tenth of a unit of pH (Pierrehumbert 2010, table 8.2).
- Its calcium is what then meets the charge of its ions. That of all but calcium and carbon is held at the −0.0168 mol/kg of the Earth's sea (Holland 1984, table 9.3; `EARTH_CHARGE`) in every sea whose floor has never closed, as Krissansen-Totton and others (2018a, equation S17) let calcium go with the alkali alone. Limestone rests with it at the constant of Pierrehumbert (2010, table 8.2), which hardly changes from 0 to 30 °C.
- A sea is never read under rest with limestone. That is right where its floor carries some to dissolve. A young sea with little carbon on fresh lava has none, and there the basalt is taken to give the calcium instead (chosen for play).
- Where the carbon is not followed, as on a body formed beyond the frost line, the sea is at rest with limestone under the carbon dioxide of the air.

### The constants (`brewAt`)

- They are those of sea water in Dickson and others (2007, chapter 5, section 7), measured from 2 to 35 °C (Millero and others 2002, table 1), and are held at 308.15 K (`SEA_HOTTEST`) in a hotter sea.
- There only the gas goes on, by Henry's law for fresh water (IAPWS G7-04; `dioxideHenry`), joined at that heat. With little carbonate the gas is nearly all that a hot sea under thick air holds.

### What air and sea share (`pooledWith`, `soakedUnder`)

- The carbon of air and sea is shared so that the gas over the sea stands at one pressure, the charge is met and limestone stands as far over its rest as its settling asks. So a kilogram of sea at one heat holds the same in a sea of any size.
- The pressure is the partial one, by moles, beside the other gases of the air. In the air of the Earth it is two thirds of what the carbon dioxide weighs.
- Limestone settles on the shelves and in the pores of the floor as the saturation less one, to a power, on each by its share of the surface (Krissansen-Totton and others 2018a, equation S19). The power is 1.75 (`SETTLING_POWER`), the middle of the 1 to 2.5 they take. Shelf and floor are read at one saturation (chosen for play).
- What settles is what rock sends, read at once in every step (`saturationOf`). The sea of an Earth comes nearer to it by e in 0.01 to 0.1 million years, by the balance of its alkali (Krissansen-Totton and others 2018a, equation S1; computed here), and most steps are longer.
- The Earth sends 14.6·10^12 mol a year by land, limestone and floor ([weathering](weathering.md)), and its sea stands at 3.9 times its rest, by its pH of 8.17 under 28.4 Pa at 288 K (`seaSaturation`). Ten times as much on the same shelves and floor asks for 11.8 (`saturationOf`; computed here).
- Heat, other gases and what is sent are read at the climate the last step ends with, and in each later round of the step (`carbon.md` C9) at that of the round before. The heat is read anew only while it is over a degree off (`SEA_AGREE`; chosen for play), 5 percent of the pressure. So a sea is shared at its own heat from the step that first lays it on hot ground, and under its own steam: with the 109 Pa that stood beside it at 248 K, a sea that came to 227 K gave 15 percent too much (computed here).
- Where the search closes on a jump of the climate past the critical point of water, the sea stands on the side below it (chosen for play), as no sea stands above.
- A sea that cools draws in its gas and so cools on. Over a floor shut off from it this is the main feedback of climate, and usually works against its steadiness (Kite and Ford 2018, sections 4.1 and 6.2). Carbonate that dissolves as a sea warms would steady it; they leave that out, and so do we over a closed floor.
- So under one light a sea may stand warm or frozen, and as light or gas falls the warm state can end within a step (computed here). The rounds go from the heat the last step left to the first heat at which the sea gives what it is read at, as far as each round gives or 5 K (`HEADING_MOST`; chosen for play).
- Once past it they stay between the two sides, and a side that stands while the other comes closer counts half as much each round, so they do not creep. A side found on the cold trap or runoff of the last step may no longer hold: where the two have closed in to a degree and the heat given is over a degree off, the search starts once more from there (`reopenedBy`). Where the heat given jumps past the heat read there is no such state: the two sides close in to a degree, and rounds that repeat there are a cycle (`carbon.md` C9).
- A round opens the sea or freezes it over only once its sea is read at the heat it gives (`met`). Read at the 318 K of the open state it left, a sea just frozen at 261 K drew all the carbon dioxide of its air in one step, and light took nine tenths of the nitrogen (computed here).
- The degree of a round is that to where the rounds head, by the last two. The first round knows of none and has to agree to a twentieth of it (`HEADING_FLAT`; chosen for play). Rounds that still go one way are not among the 12 of `carbon.md` C9, up to 40 (`SLIDE_MOST`; chosen for play).
- As the warm state ends, open water under the star of a held world may be a third state between warm and frozen, and come only later. For a time only ice is left, and a sea stays frozen from then. So a step in which the mean heat of the open sea of a held world passes freezing is cut there, and of no other (`WARM_HELD`; [heat](heat.md), The walk), and no long step passes over that time (computed here).
- What rock draws as a step begins (`carbon.md` C9) is read off the sea as the last step left it, by its heat, its gases and what it was sent, and not off the sea of the step's end. A young sea can cool by 50 K within one step, and at the colder heat its start would stand under too little carbon dioxide.
- No sea is more alkaline than pH 10.5 (`SWEETEST`). Pure water of 1 to 500 times the mass of the rock beside it, rock of CI chondrites at 25 °C, stands at 10.1 to 10.6 (Zolotov 2012, figure 1a, read off). A sea with too little carbon to stand at what is asked is held there, and lets settle what the same equation gives for the saturation it has (`settlingOf`).

### As read by the vents (`readOf`)

- The vents compare a sea as its water reads at 295.15 K (`READ_AT`), 22 °C, the heat at which the pH of their own water was measured (life L1), with its carbon and alkali unchanged. That is the `acidity` a step keeps.
- At rest with limestone a sea reads 9 under 0.0083 Pa of carbon dioxide at 0 °C, 0.062 Pa at 288 K and 0.53 Pa at 35 °C. Under 0.1 to 1 bar it reads 6.4 to 5.8 at 288 K (computed here), where Lane and Martin (2012) have an early sea at 5.5 to 6.

## How close is close enough

- The constants give the values printed for checking them to the last digit: equations 30, 40, 43 and 62 of Dickson and others (2007), table 6 of IAPWS G7-04.
- A degree at 15 °C raises the pressure over a sea by 4.5 percent (computed here), where 4.2 is measured (Dickson and others 2007, note 14 of procedure 5): within a tenth of it.
- So the pressure over a sea from 0 to 35 °C is within 5 percent for the carbon it holds, by its heat. By the power of what settles it is less sure: at 1 and at 2.5 the sea of an Earth stands 64 and 11 times over its rest four billion years ago, and 4 times now by both (computed here).
- The sea of the Earth now within 0.3 of its 8.17 (Pierrehumbert 2010, section 8.4; the width chosen for play), and its early sea within the spans of Krissansen-Totton and others (2018a) at 2σ, 6.6 (+0.6, −0.4) four billion years ago and 7.0 (+0.7, −0.5) 2.5 billion years ago. The lone Earth of [evidence](evidence/carbon.md) gives 8.1, 6.5 and 6.9 (computed here). Following every ion of the sea, Halevy and Bachan (2017, figure 1A) find about 6.45 and 6.9 the most likely at those two ages, read off the figure.
- An Earth whose air ends with other carbon dioxide has another pH: 8.4 in run R1 of the [Solar System](solar-system.md), under 10 Pa and with 0.86 of our ocean, 7.6 in R2, under 460 Pa and with 4.9 oceans, 8.0 to 8.1 in the others (computed here).
- Limestone stands 3 to 4 times over its rest in the seas of these Earths now, 6 to 8 2.5 billion years ago and 14 to 19 four billion years ago. In R2, whose sea leaves no land, it stands at 12, 23 and 47, as only the floor takes what the floor sends (computed here).
- A sea over a closed floor with no crust under it holds the gas of Henry's law at the heat and the partial pressure each step ends with to 5 percent, from the step that lays it (test "the sea over a closed floor").

## Known wrong

- The charge of our sea is a guess for a sea over cool rock. The sea of Enceladus has 0.04 to 0.20 mol of carbon a liter (Postberg and others 2023), and a pH of 8.5 to 9 by its salts (Postberg and others 2009), 8.5 to 10.5 by its silica (Hsu and others 2015) and 12.2 ± 1.1 by the carbon dioxide of its plume (Glein and others 2015). With that carbon and limestone at rest the rule reads 6.1 to 5.5 (computed here).
- Most of that gap is the charge. With the 0.07 mol/kg of carbon and the +0.14 of sodium less chlorine of Glein and others (2015, table 3) the constants here give 11.6 at 0 °C, where they have 12.1. Rock and water alone do not give that charge: all the sodium of 7.1·10^19 kg of the rock of CI chondrites (Lodders 2003, table 3) would bring 2 mol/kg to such a sea (computed here), about fourteen times that charge.
- Seas whose rock sends little for what they hold are read at once as well, though they take longer than a step to come to what is asked: about 12 million years on 0.113 Earths with 0.107 of our water, and 26 million on 0.55 Earths late in its warm state. With that time followed, the second freezes over under 0.27 to 0.29 of the light of the Earth, and at once under 0.25 to 0.26 (computed here).
- A sea over an open floor that has lost its carbon reads pH 14 to 15, where 10.5 is the most a sea has. The vents ask only whether it is under 9, so no life hangs on it.
