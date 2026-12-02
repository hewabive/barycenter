# Water

Owns: the water of a solid body from birth to its age, in its rock, outside it or lost; what hard light drags off; what that does to moons.
Not here: water gathered and what a core takes `composition.md`; when a body runs away and when steam ends `steam.md`; the leak past the cold trap `moist-leak.md`; heavy air lost `air-escape.md`; oxygen left `oxygen.md`; melt `gases.md`; when there is sea `sea.md`.
Comparisons, E1 to E8: `evidence/water.md`. Counts: `../generated/census.md`, `steam`, `sea` and `zone`.
Code: `packages/nature/src/water.ts` (`walkOf`, `pastOf`), `outflow.ts` (`outflowOf`, `drainedOf`), `physics.ts` (`holdsSteam`, `liftable`), `heat.ts` (`subductedOf`, `keptInMelt`), `shaped.ts` (`shaped`, the pass).
Tests: `packages/nature/test/water.test.ts`, `outflow.test.ts`, `past.test.ts`; gate `solar`, `venus` (`rows.ts`).

## Rules

### W1 Steps of the past (`nodesTo`, `walkOf`)

- Every kilogram is in the rock, outside it or listed as lost; only what is outside is lost by W2 to W7.
- Steps of an eighth of a power of ten (`NODES`) from 100 000 years (`FIRST`); besides, when each star it circles settles, at half, 0.9, 0.99 and the end of each later stage, at the marks of its record (`record.ts`), and at each least of its stars' light a hundredth (`LEAST_DEPTH`) under a step to each side (chosen: a numerical setting).
- After a step at which a body whose climate is followed holds a sea, open or under ice, the next comes at most 2.5·10^8 years (`WET_STEP`) later, the span between two moments above cut evenly (chosen for play; E1).
- `NODES`, `WET_STEP`, `WARMING_LEAST` and the heat's steps (`heat.md`) are finer by the plan's `detail`, 1 unless told, which a body keeps and is read at; these pages are of detail 1.
- Light at a step is that of every lamp (`light.md`) at its stars' warmth then; the orbit widens as its center sheds mass, and the light of what falls on a body gathering gas is added. A growing body's radius goes as its mass to the power 1/3.7 (`WIDTH_POWER`), the fit of Zeng and others (2016) to rocky planets.

### W2 Which bodies hold steam (`holdsSteam`)

- One rule, for the air and for the water: the weight of a molecule of water times the square of the escape speed, over twice Boltzmann's constant and the warmth of a black body under its lamps' strongest light over the orbit, is 34.6 or more, an escape speed of 4.8 times that of steam (0.8, `LOOSE_GRIP`, of the 6 of `ESCAPE_MARGIN`; E2). The grip of `gases.md` G10 plays no part.
- Under it and over 260 K (`BARE_ICE`): all water outside the rock is lost at each step; what is gathered once it is cold or heavy enough is kept. Under it and colder: ice, no vapor in the air. Over it: steam is kept however hot the top of the air, and goes only with the hydrogen that light lifts (W3).

### W3 Water past the runaway (`outflowOf`, `liftable`)

- In a body past the runaway (`steam.md`) water is in the upper air and its hydrogen goes as fast as hard light (`star-spin-field.md`) can lift it (Watson and others 1981), with 0.1 (`XUV_SHARE`) of that light taken, as in `composition.md` (Hamano and others 2013, Moore and others 2023; E4).
- Oxygen goes as W4 says; what stays of it, 8/9 (`OXYGEN_IN_WATER`) of the water lost less what is dragged, goes to magma or air (`oxygen.md` O7).
- None is lifted while the gas of the disk is around the body (Bolmont and others 2017; Luger and Barnes 2015 start at ten million years). Steam of a body too light to hold it leaves by W2 with the disk or not, as moons lose it in the disk of their planet (Bierson and Nimmo 2020).
- Below the runaway water is kept, but for the leak (`moist-leak.md`) and the 2·10^6 years (`STEAM_YEARS`) of steam after the impact that finishes a body, in which hard light lifts its hydrogen the same way.
- The ground freezes or not as its steam lets light and heat through (`steam.md`, "The ground under steam"; E5).

### W4 Dragging of heavy gas (`flowOf`)

- The flow drags the air's oxygen, nitrogen and carbon dioxide, the 0.1 of W3 lifting all (Odert and others 2018, equations 2 and 6). Each is dragged as a heavy gas in a slow flow of atomic hydrogen of 400 K (`ALOFT`; Luger and Barnes 2015): g(m − m_H)/kT over the flow of hydrogen equals (1 − x)/b_H + Σ f′(1 − x′)/b′_H − Σ f′(x − x′)/b′ over the gases that move, itself in the first sum; x is its speed over hydrogen's, f its molecules per atom of hydrogen, b_H and b diffusion through hydrogen and another gas.
- This is equations 4 and 5 of Odert and others (2018), after Zahnle and Kasting (1986) and Zahnle and others (1990), carried to any number of gases (derived here). A gas with x under zero stays and leaves the sums.
- Oxygen moves as atoms, one for each two of hydrogen from water and two more for each molecule of it in the air; the others as molecules (Odert and others 2018; Krissansen-Totton and others 2021, A.9).
- Through hydrogen, per cm and s, b is 4.8·10^17 T^0.75 for oxygen and 8.4·10^17 T^0.6 for carbon dioxide, and 7.86·10^16 T^0.776 between those two (Zahnle and Kasting 1986, as Odert and others 2018 give them); hydrogen through nitrogen 1.111 (T/300 K)^1.801 e^(36.49 K/T) cm²/s at 1 atm (Jasper and others 2014, equation 8); oxygen and carbon dioxide through nitrogen 1.32·10^-5 T^1.774 and 3.15·10^-5 T^1.57 e^(−113.6 K/T) (Marrero and Mason 1972, table 13), times the molecules there.
- As steam runs out hydrogen passes from flow to diffusion, weighed X^4 and (2/3 − X)^4, X = 2 steam/(3 steam + 2 oxygen + nitrogen + carbon dioxide) (Krissansen-Totton and others 2021, A.9, equations 36 to 38; power 4 (`HANDOVER_POWER`) as coded, 3 printed); diffusion by 1 (`HANDOVER`; chosen for play), middle of their 10^-2 to 10^2. Diffusion (Odert and others 2018, equation 4) is at most the flow and drags nothing; the light the flow leaves goes to `air-escape.md` A1.
- What is dragged comes from the air of the step before; nitrogen and carbon dioxide only once the last magma ocean has frozen (W6). A step goes in parts of at most a tenth of the steam (`STEAM_STEP`) and half of a dragged gas (`DRAGGED_STEP`), the oxygen left joining the air (chosen for play).

### W5 What the mass lost does

- The mass lost is listed with the body. The room a planet keeps from its neighbors is drawn for the mass it was born with, so it is wider in Hill radii than drawn (chosen for play).
- Moons are laid around the mass a body has at the first step of its past once whole, and follow its mass at each later step. A planet around a star is laid with the mass its water leaves it; that water is walked to 13 billion years (`READ_MOST`) for its moons by these rules without the climate of each step and the gas its steam drags, with a width that goes as in W1 (chosen for play).
- Water leaves over many turns of a moon, so it keeps its stretch and its distance times the mass of the two (Veras and others 2011, equation 2), as their index (equation 15) is at most 1.3·10^-10 here, far under the 0.1 where it fails (equation 22). Its hold shrinks with the cube root of the planet's mass.
- A moon whose far point passes 0.40 (`MOON_HOLD`) of the hold (Rosario-Franco and others 2020) is torn away at that step and circles the star on its own, as the moons of a planet drawn in are (`star-tides.md`), or is lost around a planet that circles a group of stars (chosen for play).

### W6 Water frozen in with the magma (`KEPT_FROZEN`, `ROCK_WATER_MOST`)

- When the magma ocean after its last impact freezes, as the steam after it ends (W3) or as a body is gathered from a ring, the rock keeps a fifth (`KEPT_FROZEN`) of the water the body then holds (chosen for play; E6).
- It holds no more than 0.007 of the mass of its rock (`ROCK_WATER_MOST`) at any mass, from the dozen oceans Cowan and Abbot (2014) take for the mantle of the Earth, who find that a bound growing as the area, or none, changes little; Komacek and Abbot (2016) leave open how it grows.
- What the rock holds is out of reach of hard light and of the warmth that bares ice. Each step of the heat of a body that keeps its air at any step moves water between rock and surface with its climate; one that never keeps air keeps what it froze with.

### W7 Rock gives off and takes back (`heat.ts`)

- Of the mantle that rises into its top layer (`gases.md` G2) the share through the depth where it melts gives its melt F/(0.01 + 0.99F) (`WATER_PARTITION`; Schaefer and Sasselov 2015) of its water for a mean share F molten: under plates that depth, from where its adiabat crosses the solidus up to the ground, over the thickness of the layer (Cowan and Abbot 2014); under a still lid all of it (the pace of Kite and others 2009).
- Plates: a ridge gives the sea 0.9 (`RIDGE_VENTING`) of that water at 4·10^7 Pa (`SEAFLOOR`) of the Earth's floor, less as one over the pressure on its own floor, all of it under 0.9 of that; the rest goes back with the crust (Cowan and Abbot 2014, equation 4). Plates carry down 5 percent of water in 3000 kg/m³ of crust hydrated 3 km deep at that pressure and deeper with it, to 6 km (`HYDRATED_DEPTH`; their equations 2 and 5), under the sea's share of the surface, as fast as the plates renew the ground (`gases.md`).
- Of that 0.34 (`SUBDUCTED`) goes deep under a mantle of 1623 K (`EARTH_MANTLE`), 1350 °C (Herzberg and others 2010), 0.0017 less for each kelvin hotter, none above 1823 K. The slope is chosen for play near Magni and others (2014); the 0.34 is set so that an Earth holds half an ocean more 2.5 billion years ago (E7).
- Still lid: only the fifth that erupts (`ERUPTED`) gives off its water, as far as the air lets it (`WATER_HELD`, 10^4 to 10^6 Pa; `gases.md` G8), and nothing goes down but what crust binds: while a sea stands 1250 kg/m² a million years (`CRUST_SOAKING`; Scheller and others 2021) until 4.5·10^5 kg/m² (`CRUST_SOAKED`), 5 percent of 3 km of crust of 3000 kg/m³ (Cowan and Abbot 2014). That water stays with the rock, gives off as the rest, and goes down with the crust once plates move (chosen for play).
- Salt goes with the water between sea and rock, so only what is lost and frozen makes a sea saltier (chosen for play). Continents are as large as now at any age (E7).

## How close is close enough

In `water.test.ts` by the start of its test's name: "steam is held where a wind": 34.6 ± 0.1, the wind's within 12 percent at 260 to 350 K, eight bodies. "the water of a solid body": 10^-4 of its water at every age. "steam stays with a body": ten named worlds. "a sea and the cloud": at most 2 turns in a row.

In `outflow.test.ts`: "pure steam": 0.01 of the oxygen's share, 3 percent of the water, 0.1 to 100 W/m². "steam drags": 0.01 of carbon dioxide's share, threshold light of oxygen within 15, others 4 percent. "a minor gas": 10^-6. "carbon dioxide leaves": 5 percent. "hands its hydrogen": 10^-3 a decade. "split in two": 2 percent.

Gate `venus` "free 2.5 oceans": 690 to 780 K, 70 to 115 bar of carbon dioxide; `solar` "Earth lifeless" 285 to 291 K; airless rows. `KEPT_FROZEN` is held only by these rows. No test: exchange, still lid (E7), dwarfs (E8), a giant's moons (E3).

## Known wrong

- Around red dwarfs an Earth loses 2.5 to 7 times what Moore and others (2023) find at 0.09 and 0.13 Suns, edges and start untested (E8). No issue yet.
- The carbon dioxide of an Earth now and 2.5 billion years ago hangs on `WET_STEP` by 6 and 1 percent (E1). Issue #45.
- 0.007 of the rock of an Earth is 20 oceans, not a dozen (W6). No issue yet.
- Europa keeps all its ice where 8 percent is measured (Ronnet and others 2017; E3). No issue yet.

## Left out

- Water the core takes after it forms (the Earth may hold up to about a hundred oceans of hydrogen there, Korenaga and others 2017); how fast continents grew (E7); the heat of what falls on a growing moon (chosen for play; E3).
- What a body swollen past its pull loses beyond what hard light lifts (Turbet and others 2020); deep water under the crust of slabs (Magni and others 2014).
