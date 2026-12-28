# Carbon

Owns: the carbon of a solid body formed inside the frost line, in its mantle, crust, continents, air and sea; weathering; the balance of each step.
Parts: weathering of land and sea floor and where none weathers (C5 to C7) in [weathering](weathering.md).
Not here: nitrogen `nitrogen.md`; melt, its gas and plates `gases.md`, `heat.md`; caps `caps.md` and clathrate `frost.md`; rain and runoff `rain.md`; when ice opens and steam ends `steam.md`.
Comparisons: `evidence/carbon.md`, `evidence/carbon-melt.md`. Counts: `../generated/census.md`, `zone` and `dioxide-0.1`.
Code: `packages/nature/src/carbon.ts`, `heat.ts` (`DECARBONATION`, `CARBON_PARTITION`), `lid.ts` (`metIn`), `frames.ts` (`hoarded`), `shaped.ts` (`carbonAt`, `breathAt`, `zonedFor`), `settle.ts` (`settledOf`), `pour.ts` (`pressOn`).
Tests: `packages/nature/test/carbon.test.ts`, `heat.test.ts`, `detail.test.ts`, `life.test.ts`; gate `solar`, `venus` (`rows.ts`).

## Rules

### C1 Carbon that comes with the water of a body (`CARBON_PER_WATER`, `CARBON_KEPT`)

- 0.073 kg of carbon (`CARBON_PER_WATER`) for each kilogram of water gathered out of its core, times a draw spread evenly in the logarithm over 0.4 decades (`CARBON_SPREAD`) either way, so 0.029 to 0.18 (the spread chosen for play): the carbon that cycles, not the deep's (Known wrong).
- It is chosen for play in the Earth's 0.059 to 0.13, 8 percent under the 0.079 of Marty (2012; E1), which gives the gate's Venus about a tenth more carbon dioxide (computed here), as an Earth keeps 1.9 oceans out of its core where 1.57 cycle.
- Never more than 10^-4 (`CARBON_KEPT`) of the body's mass, as less than 100 parts in a million stay out of the core even of an Earth a fiftieth carbon (Kite and Ford 2018, section 3.1).
- It lies in mantle, crust and surface (air and sea together), starts in the mantle and grows with the body (Foley and Smye 2018), until its last impact.
- A body formed beyond the frost line keeps its ice's carbon dioxide in air and sea and weathers none (chosen for play).

### C2 Magma ocean (`meltHolds`)

- Over the last magma ocean melt and air share it at each step: the melt holds 0.457 parts in a million by weight for each bar (4.57·10^-12 a pascal, `MELT_DIOXIDE`), the basalt law of Dixon and others (1995) as Bower and others (2022, equations 2 and 3) take it.
- The melt is what the last impact still keeps molten (`growth.md`), at least the 0.3 (`TRAPPED`) that freezing rock traps (`nitrogen.md` N2). So gas comes as it freezes: 0.74 of an Earth's is aloft over a whole melt and 0.90 at the end, 0.39 and 0.68 at five Earths (computed here; E2).
- Where a sea or its ice lies by the end of the step that freezes the rock, the trapped melt takes its share of all the carbon first, sea and air the rest (`soakedIn`).
- One that cannot hold the gas gives it as that freezes (chosen for play).
- Carbon gathered before the last giant impact goes to the core (Kite and Ford 2018): the cap of C1.

### C3 Mantle, plates and continents (`carriedOf`, `laidOf`)

- The mantle gives off the carbon of all rock that rises through the depth where it melts (`gases.md` G3), all but the share left by a partition of 10^-4 (`CARBON_PARTITION`) between rock and melt (Foley and Smye 2018, equation 24).
- Up to IW+1.7 (`GRAPHITE_UNDER`) melt takes up no more than it holds over graphite; the rest stays in the mantle (`meltCarbon`). It holds the greater of 85·10^(0.55 ΔIW) parts in a million (`CARBONATED`) and 676·X^0.96·10^(−0.25 ΔIW) (`METHANATED`), X its water in moles, up to 2.4 percent by weight (`WETTEST`; Li and others 2017, equations 12 and 14; `evidence/carbon-melt.md` E2).
- Plates go down as fast as they renew the ground; 0.27 (`ARC_SHARE`) of what goes down comes back through arcs (Plank and Manning 2019, box 1), the rest goes into the mantle (Foley 2015). On the plates lies the carbonate the sea floor weathers and 0.41 of what land weathers, which settles on the deep floor.
- The other 0.59 (`SHELF_SHARE`) waits on continents and shelves and comes back at 6.65·10^12 mol a year (`STORE_GIVING`) times what they keep over 5.0·10^21 mol (`STORE_EARTH`) and the melt on each square meter over the Earth's (`facesOf`; COPSE, Lenton and others 2018, equation 7 and tables 1 and 2, the values of GEOCARB).
- The 0.59 is chosen for play so that an Earth gives off from its mantle the 2.2·10^12 mol a year of ridges, arcs and plumes (Hayes and Waldbauer 2006, section 3; E1).
- Of what a step lays at a steady pace, arcs and shelves give back within it 1 − (1 − e^(−k))/k of what they would in all, k their pace times the span, and its shelves hold over it (k − 1 + e^(−k))/k² of what they take in it on average. The balance of the step (C9) counts that return at its mean weathering; the carbon coming in, against which burial is held (`oxygenic.md` L7), counts it and that store at the last step's, with oxygenic life at the mean of `phosphorus.md` L9 (`returningOf`, `storedOf`).
- Land weathers the store at 8·10^12 mol a year (`CARBONATE_WEATHERING`) times the store over 5.0·10^21 mol and its land's runoff over the Earth's, summed as in `weathering.md` C5 without limit, of the last step (`carbonateWeatheredOf`): COPSE's equation 20 and value (Lenton and others 2018, table 2), its own runoff and geography, no uplift or plants. The sea lays it again on the store, as COPSE lays all carbonate (their table 1): no carbon moves, but it comes in, and sends phosphorus to the sea (`oxygenic.md` L7).
- Organic carbon: `organic.md` L5.

### C4 Still lid (`DECARBONATION`)

- All carbonate lies in the crust, which gives it back as new crust buries it below the depth where it breaks down, 835.5 K and 3.125 K more for each kilometer (`DECARBONATION`; Foley and Smye 2018, equation 20), at the pace crust is made over the crust above that depth (equation 26). The depth is where the lid, by the heat its shells hold ([page](rock-lid.md)) and what the crust makes, meets that line (`metIn`), and not by the heat that leaves the ground, which falls away while the ground warms; crust that reaches the foot of the lid before it gets that hot sinks with its carbon.

### C8 Air and sea (`Partition`)

- Air and sea share their carbon by the chemistry of one sea ([seawater](seawater.md)), less that of caps (`caps.md`), clathrate and dry ground (`frost.md`). Only a sea laid (`sea.md` S7) and not frozen through holds carbon, as ice keeps out salt and gas. All share at once (`aloftOf`), not under ice ([page](frozen-sea.md)).
- A step whose read turns where its water lies, or freezes its sea through, is read again with the state that leads to (`sea.md` S7), so breath and carbon read that sea. Where neither state holds, as when the carbon a sea gives up in freezing through opens it again, the step keeps the order of S7: the sea and its carbon (chosen for play).
- The floor bears all the water outside the rock, liquid or frozen, by its layer ([layers](layers.md)), poured into its heights as a sea (`pressOn`), laid or not (derived here).
- A floor under more than 1 GPa is closed: no carbonate settles, its sea holds carbon by the charge its rock gave ([closed-floor](closed-floor.md)).

### C9 Balance of a step (`balancedOf`)

- The surface takes what mantle and crust gave since the last step and loses what weathers in it, met to 10^-3 (`BALANCE_EXACT`) of both. Of several balances it takes the first on its way from what stood, by strides of two (`BALANCE_STRIDE`; both chosen: numerical settings).
- Rock draws at its mean rate on that way (`drawnThrough`, `weathering.md` C5). A step whose carbon falls to a tenth (`FALL_FAR`) in its first three quarters (`FALL_SOON`) ends there, unless that lies closer to its start than a ten-thousandth of its time (`SWITCHING`), which is one step (chosen: numerical settings). Where less than half of that fall, on its logarithm, is met there, as when only the state at the end of the step draws fast, the next cut lies at least twice as far on (`fallingBy`), so few cuts end a step (derived here).
- A climate is found with the last step's ice, runoff and cold trap, then, where they can change it, with those it gives, the runoff halfway, until weathering and cold trap agree to 10^-3 (`WASH_AGREE`, `COLD_AGREE`) and a sea's heat to a degree ([seawater](seawater.md)), at most 12 times (`ROUNDS_MOST`). Its ice stays; a freeze or thaw cuts the step.
- Rounds back at one they had, after others apart, have no balance (`ringOf`): the step ends on the coldest of them reckoned on the runoff and cold trap of the last step's branch, as a frozen sea could else never open in one; 12 rounds without one end on the last such whose sea is read at its own heat, a step with no past on the first of all (chosen for play).
- A step that starts frozen over weathers no land under snow, so carbon dioxide builds up (Walker and others 1981).
- A round leaves the last step's ice where it opens a sea frozen over, on that step's runoff and cold trap till it is read at its own heat, or thaws over a quarter (`THAWING`) more snow; an open sea freezes over where its rounds end so (Hoffman and others 2017, figure 1).
- Where that leaves a sea not in the last step's state, the body is asked for a steady climate: one without freezes over and thaws in turns within the step ([glacials](glacials.md)). Its ice goes in about 2000 years, its carbon in about 10 million (same figure).
- A ground at 647 K or more gives crust and continents back at once (`baked`): carbonate does not last on Venus (Gillmann and others 2022, section 2.4.2) and one that had a sea gives back about 20 bar in tens of millions of years (Constantinou and others 2026).
- Carbon dioxide fleeing the air (`air-escape.md` A3) or dragged by steam (`water-loss.md` W4) is a sink of it: its parts read the surface on that way (`surfaceWithin`), less what has fled.
- Life, which speeds land weathering two to tenfold (Graham and others 2024), enters only by its factor (`Biota`). Left out: clouds of frozen carbon dioxide.

## How close is close enough

In `carbon.test.ts`, by the start of its test's name: "the sea holds": 4.5 to 5.5·10^16 mol aloft, 40 to 65 parts. "a freezing magma ocean": 0.88 to 0.92. "rock that freezes": a twentieth. "a sea too deep": 1.0 to 1.2 mol of charge a kilogram of sea, under 70 bar a kilometer. "carbon leaves the mantle", "rock whose melt", "carbonate laid on land": conservation, shelves 6.6 to 6.7·10^12. "melt over graphite": a tenth of Li and others. "carbonate weathers": 8.0·10^12 at the Earth's store and runoff.

At detail 1 and 8: "the lifeless Earth of the gate is given": at its age within 1 percent; "... holds the same carbon dioxide": 3 percent, three times that as land weathers by its cube root, its heat 0.2 percent. At 1, 2 and 4 against 8 (chosen for play): "a young world whose land": its air a fifth, its heat 1 percent; "a hot young sea": its age at freezing, a twentieth, "... of" a thirtieth. "the carbon escape reads": a step against 2000.

Gate `solar`: "Earth lifeless" 259.2 to 325 K, 0.82 to 0.95 bar of nitrogen (#78, E9); "Earth living" 0.507 to 2.03 bar, a factor of two either way (`docs/aims.md`) of the 1.014 bar of Johnson and Goldblatt (2015), and 259.2 to 316.8 K; "Mars" 181.8 to 222.2 K (`greenhouse.md`). Earth's carbon and past (E1, E4), still lid (E7): none.

## Known wrong

- The deep is left out: the Earth holds 530 ± 210 parts in a million of carbon (Marty 2012), 20 to 52 of which cycle (E1).
- An Earth's carbon dioxide 2.5 billion years ago is several times the 0.004 to 0.03 bar of Catling and Zahnle (2020), within their 0.05 to 0.15 from a soil of 2.46 (E4).
- C2 lays down no graphite, where works disagree tenfold in how many bodies would (`evidence/carbon-melt.md`).
- Rounds that come back with the sea in one state all along end on their coldest (C9), true or not. For 0.6 Earths, half a percent water and 0.373 of its light, the rounds of 24 such steps lie 1.2 to 12 K apart (computed here).
