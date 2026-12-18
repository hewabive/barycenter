# Heavy air lost to space

Owns: the heavy air of a solid body formed inside the frost line, all of it but water, hydrogen and helium, lost as the hard light of its stars heats the top of its air and as their wind wears it; how that light is shared with the hydrogen.
Not here: gas a wind of its own takes at once `grip.md` G9; hydrogen and what it drags `water-loss.md` W3, W4; the leak past the cold trap `moist-leak.md`; hard light and wind of a star `star-field.md`; oxygen taken by rock `oxygen.md`, `sinks.md`; nitrogen and carbon given off `nitrogen.md`, `carbon.md`; what lies on the ground `frost.md`; bodies from beyond the frost line `gases.md` G10.
Comparisons, E1 to E6: `evidence/air-escape.md`. Counts: `../generated/census.md`, `dioxide-0.1`, `thin`, `barren`.
Code: `packages/nature/src/physics.ts` (`fledBetween`, `shoreOf`, `cooledOf`, `fledApart`, `wornBetween`), `glare.ts` (`windOf`), `water.ts` (`spareOf`), `shaped.ts` (`fleeOf`).
Tests: `packages/nature/test/world.test.ts`, `outflow.test.ts`, `stores.test.ts`; gate `measured`, `solar`, `venus` (`rows.ts`).

## Rules

### A1 When and how much (`fledBetween`, `liftable`)

- At each step of its past from when its disk is gone and its last magma ocean has frozen (`water.md` W6), before which its magma holds most of its gas (chosen for play), it loses the tenth (`XUV_SHARE`; origin `water.md` W3 and `composition.md`) of the energy of the light set against the depth of its pull, 0.1πR³/(GM) kilograms for each joule on a square meter: the rate set by energy of Zahnle and Catling (2017, equation 28), times x⁴/(1 + x⁴) (`SHORE_STEEP`), x being the light over the flux of A2 at which the air starts to flow away (chosen for play).

### A2 Flux at which air flows away (`shoreOf`)

- It grows with the fourth power (`SHORE_POWER`) of the escape speed, as the line Zahnle and Catling (2017, Figure 2) draw by eye between bodies with air and without in the hard light they took in, and as Pass and others (2025) draw it through Mars; a rate set by energy alone would draw it with the cube of the escape speed times the root of the density (Zahnle and Catling 2017, section 4.1).
- It is 1 W/m² (`SHORE`) at the escape speed of the Earth, 179 times the hard light that reaches the Earth now, for air with no more than a thousandth of carbon dioxide among its heavy gases by number (chosen for play against the planets measured, A4, E2), and 6.5 times (`SHORE_COOLED`) that for carbon dioxide alone, straight in the logarithm of the share between (`SHORE_COOLING`; chosen for play).
- Carbon dioxide cools the top of an air: a thousand times the Earth's keeps it near 300 K (Johnstone and others 2018, section 4.1), and Johnstone and others (2021b, Figure 5) find an Earth losing a tenth of a bar every million years above 2 erg/cm²/s of X-rays at 1 AU with a thousandth of carbon dioxide and above about 13 with carbon dioxide alone.

### A3 Which gas and which air (`fledApart`, `fleeOf`)

- The loss is taken from each heavy gas by its share of their mass in the air, as the coldest band of the step before holds them, the carbon dioxide from the carbon of the surface (`carbon.md` C9). What lies on the ground stays, and where the vapor over it comes to less than a pascal (`TRACE_AIR`) nothing leaves (chosen for play).
- Within a step all heavy gases leave together, what A1 takes and what the steam drags (`water-loss.md` W4), in parts of at most a tenth (`FLED_AIR_PART`) of the heavy air, with the carbon dioxide that sea and ice hold, and a fifth (`FLED_GAS_PART`) of each gas over a thousandth of that (chosen: a numerical setting).
- Before each part the mix over the cold trap, and with it how much the carbon dioxide cools (A2), is read again; after it the carbon dioxide of sea and ice is shared again with the air (`carbon.md` C8). The light of the step and what the steam drags are spent once over all parts, so the air lost does not hang on the length of the step.
- The rock fills the air again at each step (`gases.md` G5).

### A4 The light of a step is spent once, on hydrogen first (`spareOf`)

- The heavy air loses the lesser of A1 and of what hydrogen leaves of the most the light could lift, 0.1πR³/(GM) of the dose less what hydrogen took. Steam (`water.md` W4) takes the share of the light its flow has and, of the rest, the part that the rate of its diffusion is of the fastest it could be; the leak past a cold trap (`moist-leak.md`) that part alone. This rule has what is left, (1 − that share) times A1, all of it once the steam is gone, so a heavy gas leaves with the flow as much as the flow has the light.
- Both take the same light over the same span, with the mass, the radius and the orbit of the middle of the step, and neither takes nitrogen or carbon dioxide before the magma ocean has frozen.
- The 1 W/m² of A2 was set with this: of 0.5, 1, 2 and 4 W/m² it is the largest that leaves TRAPPIST-1 c bare with a hundredth of its mass in water, and every rocky planet of a red dwarf measured in its own light bare or with a few millibar with a ten-thousandth and a thousandth (a check against those planets, E2).

### A5 The wind of a star wears the air (`wornBetween`)

- Over the span of A1 a body loses as much as the wind of its stars it meets, πR²/(4πd²) of the mass they lose (Zahnle and Catling 2017, equation 42; the wind of `star-field.md`), times the escape speed of Mars over its own to the fourth power (`WORN_ESCAPE`, 5.03 km/s; `SHORE_POWER`), at most 1 (chosen for play: Zahnle and Catling take Mars at the bound, say the loss hangs on the escape speed and that their lines of A2 stand for wind as well).
- It stands for ions the wind picks up and atoms it knocks out, taken from the heavy gases as A3 says; it spends no light, so it shares none with hydrogen (A4).
- Their own rates, 300 g/s met by Mars and 4000 by Venus, are R²/d² of the wind, 4 times their equation, and their text names no wider obstacle; the rule keeps the equation, by which Mars meets 70 g/s now and Venus 990 (computed here). By their rates Venus loses 0.07 of what Mars does of the wind met, by the rule 0.056 (a check against Venus).
- The field of a body plays no part, and a moon meets the wind as if its planet did not hold it off (chosen for play).

## How close is close enough

- `world.test.ts` "the hard light takes", in bar: the Earth loses under 0.1 of air a third carbon dioxide, Venus under 10, TRAPPIST-1 c and LTT 1445 A b over 100 of carbon dioxide, LHS 1140 b under 5 of nitrogen. At 60 times the hard light of now an Earth of nitrogen loses between the 48 and 1.8·10^6 kg/s of published work (E1, where they are in g/s).
- `world.test.ts` "the wind of the Sun wears": Mars loses 40 to 640 g/s now and Venus 37 to 600, within the factor 4 of A5 of the 160 and 150 g/s of oxygen ions measured (Zahnle and Catling 2017, section 6.7); Venus 0.035 to 0.14 of what Mars does of the wind met, twice either way of 0.07. Mars loses 70 g/s, a third of the 130 of ions and 80 sputtered of Jakosky and others (2018).
- The same: Mars 1 to 600 mbar since 3.8 billion years, the span published for ions and sputtering since about 4 (E6), wide as the published works part by a hundred times. A5 gives 5, at its low end with Lammer and others (2013, Table 4), 1 to 150; Hu and others (2015) give 138 to 382 and Jakosky and others (2018, Table 2) 567, 27 to 110 times A5.
- `outflow.test.ts` "the hard light of a step": what leaves never exceeds what the light could lift. "steam rains out once": the three worlds of the pick `rainedIce`, whose light over their past comes at least 0.9 (`OWN_LIGHT`; chosen for play) from their own star, rain out once as ice and stay frozen at detail 1; the other bodies of its list are gone with the thinning of issue #454 and stand as todos of issue #437.
- `stores.test.ts` "hard light takes": what lies on the ground stays, none leaves under a pascal. "heavy air lost in one step": one step and the same step in two halves lose the same air to 2 percent over seas holding 0.8 to 52 times the carbon dioxide of the air (chosen: a numerical setting).
- Gate `measured`: 13 planets with a ten-thousandth to a fiftieth of their mass in water, 11 with a bound (not LHS 1478 b and TRAPPIST-1 f). Their water is not known, so each is bare from at least one water: at most 1 bar (10 for LHS 3844 b) on each water that meets it.
  - The others are guards with no target, held at the air they give: LTT 1445 A b at 0.01 and 0.02 and LHS 1140 c at 0.02 (issue #339), TOI-1468 b at 0.005 (issue #45).
- Gate `solar`: Mercury and the Moon airless, measured at a ten-thousandth of their mass in water and chosen at a hundredth, beyond any published; Mars 210 to 220 K. `venus` "free 3.36 oceans": 70 to 115 bar of carbon dioxide, a partial pressure.
- TRAPPIST-1 f, whose own light is not measured, LHS 1478 b, LHS 1140 b (E3), the air of bodies like Mars (E4): none.

## Known wrong

- The crust of the planets measured bare that hold air given off late, LTT 1445 A b with 0.01 and 0.02 of water and LHS 1140 c with 0.02 (`measured` in the [gate sheet](../generated/gate.md); E2), laid at the share of a mantle that took the oxygen of their steam, 0.23 to 0.40 ferric, gives a third to a ninth of the gas that reduces, and leaves their late carbon dioxide and oxygen (computed here).
## Left out

- Atoms made hot by light, freed as ions meet electrons. Oxygen leaves Mars so at 5·10^25 atoms/s, ten times what ions and sputtering take (Jakosky and others 2018); it grows as the ionizing light and R², and none leaves Venus or the Earth, whose escape energy is over what the recombination gives (Cravens and others 2017). It takes oxygen alone, which the air of the model never loses alone, so it is not followed.
- Carbon leaves Mars so at 10^24 atoms/s (Gronoff and others 2020, Table 3), 3.2 to 36 mbar of carbon dioxide since 3.8 billion years by a fit to Mars (Hu and others 2015); no law of it for other bodies is held.
- What the young Sun and impacts take from a first air (Constantinou and others 2026, section 4.1).
- Escape by the whole light of a star, the insolation shoreline of Zahnle and Catling (2017): under a giant star 10^4 to 10^5 W/m² reach solid bodies (computed here), and no made body with over 1 bar of air there is checked against it.
