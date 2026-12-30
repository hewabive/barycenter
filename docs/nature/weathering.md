# Weathering

How land and sea floor take the carbon dioxide of the air, and where none is taken, in the cycle of [carbon](carbon.md) C9. Comparisons: `evidence/carbon.md`.
Code: `packages/nature/src/carbon.ts` (`weatheredOf`, `washedOf`, `sinksOf`, `facesOf`, `halfwayWash`, `EARTH_WASH`, `CLOSED_FLOOR`), `shaped.ts` (`carbonAt`, `breathAt`), `pour.ts` (`seaLaid`), `physics.ts` (`CRITICAL`).
Tests: `packages/nature/test/carbon.test.ts`, `rain.test.ts`; gate `solar`, `venus` (`rows.ts`).

## Rules

### C5 Land weathering (`weatheredOf`, `washedOf`)

- 6.15·10^12 mol a year on the Earth (`LAND_WEATHERING`), the 6.6·10^12 its volcanoes give off less what its floor takes (Krissansen-Totton and Catling 2017, tables 1 and 2), in proportion to its land's runoff over its whole surface (Krissansen-Totton and others 2018a scale it by land), times the partial pressure of carbon dioxide by moles over the Earth's (`EARTH_DIOXIDE`) to the power 0.33 (`CARBON_POWER`; Krissansen-Totton and Catling 2017, equation 2) and e to the warmth above the Earth's, 287.9 K (`EARTH_HEAT`), over what the runoff leaves of their 34 K (`FOLDING`, below).
- It grows with the surface of the body over the Earth's (`facesOf`), so a square meter weathers alike on each, as Graham and Pierrehumbert (2020, table 1, equations 38 to 40) and Foley (2015, equations 9, 10 and 13) reckon it and Rushby and others (2018, equations 2 and 4, table 1) scale it with the radius squared. Oosterloo and others (2021, equations B.6 and B.8) put the surface on the supply of fresh rock alone, so part of the carbon dioxide they find rising with mass is that (derived here).
- Each band adds the runoff of its own land (`band-year.md`) times the share of the year free of snow; a river carries runoff times a concentration that falls off past e² times 0.03 m a year (`WASH_LIMIT`; Maher and Chamberlain 2014, equation 3, Damköhler coefficient of section S6), so climate feels warmth mostly through runoff (Graham and Pierrehumbert 2020).
- The Earth's wash (`EARTH_WASH`) is fit so that the Earth given as data, on its own land by band (`EARTH_BED`, `skeleton.md`) under the Sun with 420 parts in a million of carbon dioxide, weathers the 6.15·10^12 (a fit to the Earth; `rain.test.ts`).
- Within a step the runoff of each band grows with the warmth as the rain of the whole body does over the kelvin above the warmth it was read at (`Wash.gain`, [evaporation](evaporation.md)), or under it where a sea near its critical point has no rain above (`rain.test.ts`; derived here), from the bands of the last step, then halfway to those found (`carbon.md` C9). A climate with no rain, or none yet, gives no runoff, and its land weathers nothing, carbonate (`carbon.md` C3) included.
- A round is given the runoff halfway between what the last was given and what it found, each taken by its own growth to the warmth found, and it grows on as it does there (`halfwayWash`): held to the growth of another climate, what a round is given stays up to three times off what its land sheds, however many follow (computed here). A climate found with no rain has no scale (`rain.md`), so there the warmth and growth given stay.
- Rounds in which land sheds under a millionth of the Earth's wash (`WASH_LEAST`; a numerical setting) agree on it, whatever part one is of the other: through 4.5 billion years so little takes what the Earth's takes in 4500 (derived here). Ground at 170 K tells 10^-31 to 10^-45 kg/m² a second, and no round gives what the one before it gave (computed here).
- Where a round freezes the sea the last step left open and the next opens it again, no more rounds are run: the carbon is sought at which the open sea draws what the step gives (`balancedFrom`). Each try is a climate with its carbon held, its runoff, cold trap and the heat of its sea settled in up to 8 rounds (`SETTLE_ROUNDS`). A colder trap makes a warmer sea and that a warmer trap, so both are sought by the slope between two rounds; handed on as found they swing by 7 K (computed here).
  - A sea that cools takes carbon dioxide out of its air, and one frozen over gives it back. Where a round freezes the sea or opens it, the next goes on from the ice of that round: begun each time from the first ice they swing between the two, and the last round decides (computed here). Where they swing all the same, as under a red star, the first round that changed the sea is taken.
  - It lies between the carbon of the frozen round, 2 percent lower at least (`EDGE_STRIDE`), and that of the open one, and is found by the slope between the two, or halfway, in at most 24 tries (`EDGE_ROUNDS`), to half a percent (`EDGE_CLOSES`; all numerical settings, chosen for play). The climate found is laid once more with its carbon free, so that its books close.
  - Where no open sea has a balance the step goes by its branches ([glacials](glacials.md)): it freezes over for once or in turns, or stands at the balance they find, though the step before stood on the other side of the melting point (`glacials.test.ts`, "bare land rains on it"). Only where they find no way through the step does it keep a climate laid from the lower side of the search.
  - A sea near its edge turns once it has no balance left. On 0.65 Earths at 0.594 to 0.607 AU of 0.7 Suns the coldest open sea draws a quarter to a half of what it is given after 1 billion years, up to 0.8 in single steps, and 0.85 to 1.13 of it by 3, at detail 1, 2 and 4 (computed here; `glacials-edge.test.ts`, "a given sea stands open").
- Land weathers e times more for each 34 K (`WEATHERED_FOLDING`), the middle of the 22 to 45 K that Krissansen-Totton and Catling (2017, table 1) leave for the warmth of the rate and of the runoff together, which their equation 2 holds in one exponent.
  - The runoff of the Earth as data washes out e times more for each 36.8 K between half and twice its carbon dioxide (`WASHED_FOLDING`; computed here). The rate of the rock has the rest of the 34 (`FOLDING`), and `rain.test.ts` holds both parts to 1.5 K.
  - That rest is open. Their 22 K leaves e for each 55 K, and from 36.8 K on the runoff alone is steeper than the whole and leaves the rock none. An Earth under 0.85 of the light comes to rest at 271.8 K with the first, 268.4 with the middle and 268.0 with none (computed here).
- No faster than it can be worn down, 10 mm a year (`EROSION`) of regolith of 2500 kg/m³ (`REGOLITH`) whose 0.08 of magnesium, calcium, sodium and potassium weigh 32 g/mol, the most Foley (2015, table 2) takes, and nears that as his equation 14 does.
- The mean rate of a step (`carbon.md` C9) is a power of the carbon left between the rate of its start, read with the cold trap of the start, and that of its end (`drawnThrough`), both under the light of the end.

### C6 Sea floor (`weatheredOf`)

- 0.45·10^12 mol a year on the Earth (`SEA_WEATHERING`; Krissansen-Totton and Catling 2017, table 1), times the surface over the Earth's and the melt on each square meter over the Earth's to the power 0.47 (`SPREAD_POWER`), e to 75 kJ/mol (`BASALT_ENERGY`) over the gas constant times (1/Earth's pores − 1/its own) and the partial pressure ratio of carbon dioxide (C5) to the power 0.2 (`SEA_CARBON_POWER`): their 0.27 over the 1.34 decades by which the pH of the pores falls for each decade (Krissansen-Totton and others 2018a, equation S22).
- So a body of twice the surface with as much melt on each square meter, opening twice the sea floor at the same pace, takes twice as much, whatever the power (derived here).
- Deep sea: 1.02 K warmer (`DEEP_SLOPE`) for each kelvin of ground (Krissansen-Totton and Catling 2017, equation 12), never under 270 K (`DEEP_LEAST`; Foley 2019, equation 23), 274 K on the Earth (`DEEP_EARTH`, unchecked); pores 9 K warmer (`PORE_WARMER`; Krissansen-Totton and Catling 2017).

### C7 Where nothing weathers

- Under a still lid land and floor together no faster than the fifth of the melt that erupts (`ERUPTED`) takes up 5.8 mol of carbon dioxide a kilogram (`BASALT_DEMAND`; Foley 2019, equation 22).
- Each sink is read at the air the balance tries, where the water lies as a sea (`sea.md` S7): the floor under the share of the surface its climate would flood there (`seaLaid`, `sea.md` S3), the land of each band with the runoff of its climate. So none weathers where the water lies as ice, as its climate has no rain, under a sea frozen through, at 647 K or more (`CRITICAL`) or under steam.
- Limestone settles by the saturation of the sea ([seawater](seawater.md)): all that the rock sends, but from a sea with too little carbon to stand as far over its rest as that asks, and none at 5.6·10^-5 mol/kg at 0 °C or 5.0·10^-5 at 288 K (`settlingOf`; computed here).
- None is traded while over 10^9 Pa (`CLOSED_FLOOR`) presses the rock, under its water (`carbon.md` C8) or, under steam, its air: Kite and Ford (2018, section 2.4) stop volcanism and trade by the weight of water; it keeps its carbon.
- A step that starts with no carbon in air and sea has no first rate to walk from (`drawnThrough`, `carbon.md` C9): what it is given in it weathers at the rate of its end.

## How close is close enough

In `carbon.test.ts`, by the start of its test's name: "the Earth weathers": 6.5 to 6.7·10^12 in all, floor 0.44 to 0.46, at twice the carbon dioxide 1.2 to 1.3 times. "weathering runs into": supply of plates 9000 to 9300·10^12.

In `carbon.test.ts`, "a body of half and of twice the Earth's surface": as warm, as wet and with as much melt on each square meter it weathers land, sea floor and carbonate, gives its stores back, sends phosphorus and iron, lays oxide, buries and keeps carbon aloft half and twice as much, to 10^-12.

In `rain.test.ts`, "land weathers by its runoff": 6 to 6.3·10^12, e-folding 34 ± 1.5 K, of its runoff alone 36.8 ± 1.5.

## Known wrong

- A step that starts with no carbon (C7) weathers more than many short ones: where rock draws by a power of 0.5 to 4 of the carbon left, up to 21 percent less is left at its end and up to a third less halfway (computed here).
- A step reads the rate of its start under the light of its end, and the carbon the ground gives as steady (C5, `carbon.md` C3). A given world of half an Earth under a young star of 0.8 Suns ends 1.6 K colder at detail 1 than at 8 (computed here).
- That the 0.47 of C6 holds on a body of another size is not checked: Krissansen-Totton and Catling (2017, equation 13) fit it to one Earth, between 0 and 1. Twice the surface with the melt of one Earth takes 1.44 times as much by it, where 0 would give 2 and 1 would give 1 (derived here).
- The cations of rock are the Earth's: the 0.08 of regolith (C5), the 5.8 mol a kilogram of basalt (C7) and the sodium and lime of a crust under a deep sea (`carbon.md` C8). Spaargaren and others (2023, table 2) give mantles 0.61 to 1.66 times the Earth's share of calcium, aluminium and sodium among their cations at 2σ, and 0.73 to 2.2 times its sodium.
  - At those ends the lone Earth, R0 and R2 do not move, meeting none of these limits (computed here).
- Space draws a sea below what it keeps with limestone (C7), though rock does not. No limestone dissolves to make up for what flees, with open water (`carbon.md` C8) or through what lies open in ice ([frozen-sea](frozen-sea.md)). A small world whose ice opens while its air flees can so be left with under 10^-10 Pa of carbon dioxide, over a sea thousands of times short of its 5·10^-5 mol/kg or more (computed here).
