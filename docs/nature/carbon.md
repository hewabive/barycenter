# Carbon

Owns: the carbon of a solid body formed inside the frost line, in its mantle, crust, continents, air and sea; weathering; the cycle of each step.
Not here: nitrogen `nitrogen.md`; melt, its gas and plates `gases.md`, `heat.md`; caps and clathrate `frost.md`; rain and runoff `rain.md`; when ice opens and steam ends `steam.md`.
Comparisons, E1 to E8: `evidence/carbon.md`. Counts: `../generated/census.md`, `zone` and `dioxide-0.1`.
Code: `packages/nature/src/carbon.ts` (`carriedOf`, `weatheredOf`, `balancedOf`), `heat.ts` (`DECARBONATION`, `CARBON_PARTITION`), `frames.ts` (`hoarded`), `shaped.ts` (`carbonAt`).
Tests: `packages/nature/test/carbon.test.ts`, `rain.test.ts`, `bands.test.ts`; gate `solar`, `venus` (`rows.ts`).

## Rules

### C1 Carbon that comes with the water of a body (`CARBON_PER_WATER`, `CARBON_KEPT`)

- 0.073 kg of carbon (`CARBON_PER_WATER`) for each kilogram of water gathered out of its core, times a draw spread evenly in the logarithm over 0.4 decades (`CARBON_SPREAD`) either way, so 0.029 to 0.18 (the spread chosen for play): the carbon that cycles, not the deep's (Known wrong).
- It is chosen for play in the Earth's 0.059 to 0.13, 8 percent under the 0.079 of Marty (2012; E1), which gives the gate's Venus 134 bar of carbon dioxide (computed here; #79), as an Earth keeps 1.9 oceans out of its core where 1.57 cycle.
- Never more than 10^-4 (`CARBON_KEPT`) of the body's mass, as Kite and Ford (2018, section 3.1) take less than 100 parts in a million to stay out of the core even when a fiftieth of an Earth is carbon.
- It lies in mantle, crust and surface (air and sea together), starts in the mantle and grows with the body (Foley and Smye 2018), until the last magma ocean freezes (`water.md` W6).
- A body formed beyond the frost line keeps its ice's carbon dioxide in air and sea and weathers none (chosen for play).

### C2 Magma ocean (`freedOf`)

- The rock keeps only the carbon dioxide in the 0.3 (`TRAPPED`) of melt it traps, as it keeps nitrogen (`nitrogen.md` N2): 0.457 parts in a million by weight for each bar over it (4.57·10^-12 a pascal, `MELT_DIOXIDE`), the basalt law of Dixon and others (1995, as Bower and others 2022 give it) that they take for a magma ocean (equations 2 and 3). The rest goes to the surface: 0.90 of the carbon of an Earth, 0.98 of a Mars and 0.68 of a body of five Earths (computed here; E2).
- Carbon gathered before the last giant impact goes to the core (Kite and Ford 2018), which the cap of C1 stands for.

### C3 Mantle, plates and continents (`carriedOf`, `laidOf`)

- The mantle gives off the carbon of all rock that rises through the depth where it melts (`gases.md` G3), all but the share left by a partition of 10^-4 (`CARBON_PARTITION`) between rock and melt (Foley and Smye 2018, equation 24): 1.8·10^-10 of its mantle a year for an Earth under plates (E1).
- Plates go down as fast as they renew the ground; 0.27 (`ARC_SHARE`) of what goes down comes back through arcs (Plank and Manning 2019, box 1), the rest goes into the mantle (Foley 2015). On the plates lies the carbonate the sea floor weathers and 0.41 of what land weathers, which settles on the deep floor.
- The other 0.59 (`SHELF_SHARE`) waits on continents and shelves and comes back at 6.65·10^12 mol a year (`STORE_GIVING`) times what they keep over 5.0·10^21 mol (`STORE_EARTH`) and the melt over the Earth's (COPSE, Lenton and others 2018, equation 7 and tables 1 and 2, the values of GEOCARB), so it stays 0.75 billion years at the Earth's melt.
- The 0.59 is chosen for play so that an Earth gives off from its mantle the 2.2·10^12 mol a year of ridges, arcs and plumes (Hayes and Waldbauer 2006, section 3; E1).
- Between two steps mantle, plates and lid move carbon, and carbonate laid in a span goes down within it, at the pace the heat of that span sets.
- Land weathers the store at 8·10^12 mol a year (`CARBONATE_WEATHERING`) times the store over 5.0·10^21 mol and its land's runoff over the Earth's, summed as in C5 without limit, of the last step (`carbonateWeatheredOf`): COPSE's equation 20 and value (Lenton and others 2018, table 2), runoff and geography the body's own, uplift and plants left out. The sea lays it again on the store, as COPSE lays all carbonate (their table 1): no carbon moves, but it comes in (`life.md` L7).
- Left out: organic carbon, `life.md` L5.

### C4 Still lid (`DECARBONATION`)

- All carbonate lies in the crust. Crust gives it back as new crust buries it below the depth where it breaks down, 835.5 K and 3.125 K more for each kilometer (`DECARBONATION`; Foley and Smye 2018, equation 20), at the pace crust is made over the crust above that depth (equation 26). The depth is where the heat leaving the ground, less what the crust makes, meets that line; crust that reaches the foot of the lid before it gets that hot sinks with its carbon.

### C5 Land weathering (`weatheredOf`, `washedOf`)

- 6.15·10^12 mol a year on the Earth (`LAND_WEATHERING`), the 6.6·10^12 its volcanoes give off less what its floor takes (Krissansen-Totton and Catling 2017, tables 1 and 2), in proportion to its land's runoff over its whole surface (Krissansen-Totton and others 2018a scale it by land), times the carbon dioxide over the Earth's (`EARTH_DIOXIDE`) to the power 0.33 (`CARBON_POWER`; Krissansen-Totton and Catling 2017, equation 2) and e to the warmth above the Earth's, 287.9 K (`EARTH_HEAT`), over 58 K (`FOLDING`, unchecked).
- Each band adds the runoff of its land times the share of the year free of snow; a river carries runoff times a concentration that falls off past e² times 0.03 m a year (`WASH_LIMIT`; Maher and Chamberlain 2014, equation 3, Damköhler coefficient of section S6), so climate feels warmth mostly through runoff (Graham and Pierrehumbert 2020).
- Within a step the runoff of each band grows as the rain of the whole body with its warmth, from the bands of the last step, then halfway to those found (C9); a body that never rained weathers as the Earth's land would with its share free of snow (chosen for play).
- About the Earth's warmth runoff grows by 1.2 percent a kelvin (derived here), so between half and twice its carbon dioxide land weathers e times more for each 35 K (E3).
- No faster than it can be worn down, 10 mm a year (`EROSION`) of regolith of 2500 kg/m³ (`REGOLITH`) whose 0.08 of magnesium, calcium, sodium and potassium weigh 32 g/mol, the most Foley (2015, table 2) takes, and nears that as his equation 14 does.

### C6 Sea floor (`weatheredOf`)

- 0.45·10^12 mol a year on the Earth (`SEA_WEATHERING`; Krissansen-Totton and Catling 2017, table 1), times the melt over the Earth's to the power 0.47 (`SPREAD_POWER`), e to 75 kJ/mol (`BASALT_ENERGY`) over the gas constant times (1/Earth's pores − 1/its own) and the carbon dioxide ratio to the power 0.2 (`SEA_CARBON_POWER`): their 0.27 over the 1.34 decades by which the pH of the pores falls for each decade (Krissansen-Totton and others 2018a, equation S22).
- Deep sea: 1.02 K warmer (`DEEP_SLOPE`) for each kelvin of ground (Krissansen-Totton and Catling 2017, equation 12), never under 270 K (`DEEP_LEAST`; Foley 2019, equation 23), 274 K on the Earth (`DEEP_EARTH`, unchecked); pores 9 K warmer (`PORE_WARMER`; Krissansen-Totton and Catling 2017).

### C7 Where nothing weathers

- Under a still lid land and floor together no faster than the fifth of the melt that erupts (`ERUPTED`) takes up 5.8 mol of carbon dioxide a kilogram (`BASALT_DEMAND`; Foley 2019, equation 22).
- None in air under 10 mbar (`TRIPLE_AIR`) or at 647 K or more (`CRITICAL`). None is traded under a floor over 10^9 Pa (`CLOSED_FLOOR`), where Kite and Ford (2018, section 2.4) stop volcanism and the trade, so such a sea keeps its carbon.

### C8 Air and sea (`partitionOf`, `closedPartitionOf`)

- The air holds 0.78 (`AIR_MOST`) of the carbon of air and sea, less that of caps and clathrate (`frost.md`), times that carbon over itself and 10^20 mol (`OCEAN_HELD`), 5.3 times that (`ICE_HELD`) under a sea frozen over (Foley 2019, equation 25, section 3.2), for the Earth's ocean; the 10^20 grows and the 0.78 falls with the water (chosen for play; E5).
- A floor over 1 GPa: the 10^20 is replaced by as much bicarbonate and carbonate as the charge its rock gave (Kite and Ford 2018, section 3.1, equation 4): the fifth of its crust (`EXTRUDED`) gives all its sodium, 0.028 of its mass, and calcium, 10 percent as lime, 4.8 mol of charge a kilogram (`CRUST_CHARGE`).
- Left out: calcium carbonate settling, the warmth of the sea (section 4.1), the salt that balances part of the charge.

### C9 Balance of a step (`balancedOf`)

- The surface takes what mantle and crust gave since the last step and loses what weathers by its end, found by false position on the logarithm of its carbon: it settles at balance once a step outlasts the half million years in which the Earth's surface turns over.
- A climate is found with the last step's ice, runoff and cold trap, then with those found until any found weathering and cold trap agree to 0.02 (`WASH_AGREE`, `COLD_AGREE`), at most 6 times (`ROUNDS_MOST`; chosen: a numerical setting). Its ice is kept; the next step finds a freeze or thaw.
- It is met to 10^-3 (`BALANCE_EXACT`, chosen: a numerical setting) of what the step gives and weathers, not of the stock; with nothing weathering all given stays.
- A step starting with its sea frozen over weathers no land under snow, so carbon dioxide builds up (Walker and others 1981); the first round opening the sea under that ice ends it open, the ice going in about 2000 years (Hoffman and others 2017).
- Otherwise rounds that thaw over a quarter (`THAWING`) more, then freeze, end the step frozen, its carbon drawn down (chosen for play). With no warm balance a body turns between frozen and open steps; Menou (2015) finds cycles of 70 to 517 million years, warm 0.8 to 28 percent of them (E6).
- A ground at 647 K or more, past the runaway or not, gives crust and continents back to the air at once (`baked`): carbonate does not last at the ground of Venus (Gillmann and others 2022, section 2.4.2) and a Venus that had a sea gives back about 20 bar within tens of millions of years (Constantinou and others 2026). A body that gives off more than it can weather, or has no sea, builds up and heats (Foley 2015; Foley and Smye 2018).
- Carbon dioxide fleeing the air (`air-escape.md` A3) or dragged by steam (`water.md` W4) is taken from the surface.
- Life, which speeds land weathering two to tenfold (Graham and others 2024), enters only by its given factor (`Biota`). Left out: the chemistry of the sea, clouds of frozen carbon dioxide.

## How close is close enough

In `carbon.test.ts`, by the start of its test's name: "the Earth weathers": 6.5 to 6.7·10^12 in all, floor 0.44 to 0.46, at twice the carbon dioxide 1.2 to 1.3 times. "weathering runs into": supply of plates 9000 to 9300·10^12. "the sea holds": 4.5 to 5.5·10^16 mol aloft, 40 to 65 parts. "a freezing magma ocean": 0.88 to 0.92. "a sea too deep": 1.0 to 1.2 mol of charge a kilogram of sea, under 70 bar a kilometer. "carbon leaves the mantle", "carbonate laid on land": conservation, shelves 6.6 to 6.7·10^12. "carbonate weathers": 8.0·10^12 at the Earth's store and runoff.

In `rain.test.ts`, "land weathers by its runoff": 6 to 6.3·10^12, e-folding 22 to 45 K.

Gate `solar`: "Earth lifeless" 285 to 325 K, 0.83 to 0.95 bar of nitrogen (#78, E9); "Earth living" 0.9 to 1.1 bar, 285 to 291 K; "Mars" 210 to 220 K. Earth's carbon and past (E1, E4), still lid (E7): none.

## Known wrong

- The deep is left out: the Earth holds 530 ± 210 parts in a million of carbon (Marty 2012), 20 to 52 of which cycle (E1). Issue #80.
- 0.125 bar of carbon dioxide 2.5 billion years ago is over the 0.004 to 0.03 of Catling and Zahnle (2020); within their 0.05 to 0.15 from a soil of 2.46 (E4). Issue #85.
- Under 1 and 10 bar of carbon dioxide beside steam the ground is colder than in Turbet and others (2021). Issue #60.
