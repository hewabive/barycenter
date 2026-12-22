# Heavy air lost to space

Owns: the heavy air of a solid body formed inside the frost line, all of it but water, hydrogen and helium, lost as the hard light of its stars heats the top of its air, as their wind wears it and as their ionizing light makes atoms hot; how that light is shared with the hydrogen.
Not here: gas a wind of its own takes at once `grip.md` G9; hydrogen and what it drags `water-loss.md` W3, W4; the leak past the cold trap `moist-leak.md`; hard light and wind of a star `star-field.md`; oxygen taken by rock `oxygen.md`, `sinks.md`; nitrogen and carbon given off `nitrogen.md`, `carbon.md`; what lies on the ground `frost.md`; bodies from beyond the frost line `gases.md` G10.
Comparisons, E1 to E7: `evidence/air-escape.md`. Counts: `../generated/census.md`, `dioxide-0.1`, `thin`, `barren`.
Code: `packages/nature/src/physics.ts` (`fledBetween`, `shoreOf`, `cooledOf`, `fledApart`, `wornBetween`, `recombinedBetween`), `glare.ts` (`windOf`, `ionizingOf`), `water.ts` (`spareOf`), `shaped.ts` (`fleeOf`).
Tests: `packages/nature/test/world.test.ts`, `outflow.test.ts`, `stores.test.ts`; gate `measured`, `solar`, `venus` (`rows.ts`).

## Rules

### A1 When and how much (`fledBetween`, `liftable`)

- At each step of its past from when its disk is gone and its last magma ocean has frozen (`water.md` W6), before which its magma holds most of its gas (chosen for play), it loses the tenth (`XUV_SHARE`; origin `water.md` W3 and `composition.md`) of the energy of the light set against the depth of its pull, 0.1πR³/(GM) kilograms for each joule on a square meter: the rate set by energy of Zahnle and Catling (2017, equation 28), times x⁴/(1 + x⁴) (`SHORE_STEEP`), x being the light over the flux of A2 at which the air starts to flow away (chosen for play).

### A2 Flux at which air flows away (`shoreOf`)

- It grows with the fourth power (`SHORE_POWER`) of the escape speed, as the line Zahnle and Catling (2017, Figure 2) draw by eye between bodies with air and without in the hard light they took in, and as Pass and others (2025) draw it through Mars; a rate set by energy alone would draw it with the cube of the escape speed times the root of the density (Zahnle and Catling 2017, section 4.1).
- For nitrogen it is 1 W/m² (`SHORE`) at the escape speed of the Earth, 209 times the hard light that reaches the Earth now (chosen for play against the planets measured, E2). A share c of carbon dioxide among the heavy gases by number raises it by 1 + 5.5 c^0.6 (`SHORE_COOLED`, `SHORE_COOLED_POWER`), to a power of 1 at the escape speed of the Earth and 0 at that of Mars and below and at that of ten Earths as dense as the Earth, 24.1 km/s, and above (`SHORE_UNCOOLED`), straight in the logarithm of the speed between (chosen for play).
- Carbon dioxide cools the top of an air (Johnstone and others 2018, section 4.1). The factor is measured at the Earth alone, which loses a tenth of a bar every million years above 2 erg/cm²/s of X-rays with a thousandth of it and about 13 with nothing else (Johnstone and others 2021b, Figure 5); it follows their curve within 8 percent.
- At Mars hard light breaks the gas that cools: little leaves at 10 times the light of now and 83 mbar in a million years at 20 (Tian and others 2009, one model, read at second hand in Scherf and Lammer 2021), by the rule 3 and 49 (computed here). At ten Earths ten times the cooling lowers the loss by a fifth (Tian 2009).
- A peak at the one mass where it is measured is a sign of what is not known on both sides, not a finding; no work found has carbon dioxide together with cooling by lines of atoms (E1).

### A3 Which gas and which air (`fledApart`, `fleeOf`)

- The loss is taken from each heavy gas by its share of their mass in the air, as the coldest band of the step before holds them, the carbon dioxide from the carbon of the surface (`carbon.md` C9). What lies on the ground stays, and where the vapor over it comes to less than a pascal (`TRACE_AIR`) nothing leaves (chosen for play).
- Within a step all heavy gases leave together, what A1 takes and what the steam drags (`water-loss.md` W4), in parts of at most a tenth (`FLED_AIR_PART`) of the heavy air, with the carbon dioxide that sea and ice hold, and a fifth (`FLED_GAS_PART`) of each gas over a thousandth of that (chosen: a numerical setting).
- Before each part the mix over the cold trap, and with it how much the carbon dioxide cools (A2), is read again; after it the carbon dioxide of sea and ice is shared again with the air (`carbon.md` C8). The light of the step and what the steam drags are spent once over all parts, so the air lost does not hang on the length of the step.
- The rock fills the air again at each step (`gases.md` G5).

### A4 The light of a step is spent once, on hydrogen first (`spareOf`)

- The heavy air loses the lesser of A1 and of what hydrogen leaves of the most the light could lift, 0.1πR³/(GM) of the dose less what hydrogen took. Steam (`water.md` W4) takes the share of the light its flow has and, of the rest, the part that the rate of its diffusion is of the fastest it could be; the leak past a cold trap (`moist-leak.md`) that part alone. This rule has what is left, (1 − that share) times A1, all of it once the steam is gone, so a heavy gas leaves with the flow as much as the flow has the light.
- Both take the same light over the same span, with the mass, the radius and the orbit of the middle of the step.

### A5 The wind of a star wears the air (`wornBetween`)

- Over the span of A1 a body loses as much as the wind of its stars it meets, πR²/(4πd²) of the mass they lose (Zahnle and Catling 2017, equation 42; the wind of `star-field.md`), times the escape speed of Mars over its own to the fourth power (`WORN_ESCAPE`, 5.03 km/s; `SHORE_POWER`), at most 1 (chosen for play: Zahnle and Catling take Mars at the bound, say the loss hangs on the escape speed and that their lines of A2 stand for wind as well).
- It stands for ions the wind picks up and atoms it knocks out, taken from the heavy gases as A3 says; it spends no light, so it shares none with hydrogen (A4).
- Their own rates, 300 g/s met by Mars and 4000 by Venus, are 4 times their equation; the rule keeps the equation: Mars meets 72 g/s now and Venus 1020, of which Venus loses 0.056 of what Mars does, by their rates 0.07 (computed here; a check against Venus).
- The field of a body plays no part, and a moon meets the wind as if its planet did not hold it off (chosen for play).

### A6 Light makes atoms hot (`recombinedBetween`)

- Over the span of A1, ions of oxygen that meet electrons send atoms off a body: 4.3·10^25 oxygen atoms a second from Mars now (`RECOMBINED`), the mean of the modern era Lillis and others (2017, section 4.4) find from MAVEN, with bounds of 1.9 and 9.6·10^25, and a fiftieth as many atoms of carbon (`RECOMBINED_CARBON`), the 10^24 against 5·10^25 of Gronoff and others (2020, Table 3).
- It grows straight with the ionizing light of its stars over the Sun's now (`star-field.md`) and as πR² of the body (Cravens and others 2017, equation 17), the light falling as the square of the distance; straight is the lowest growth Lillis and others (2017, Table 4) extrapolate.
- A recombination gives its two atoms 6.96, 5.00, 3.02 or 0.80 eV, 0.22, 0.42, 0.31 and 0.05 of the time (`RECOMBINING`; Cravens and others 2017, equation 1), half each. The loss is that of Mars times the atoms it sends over the escape energy of oxygen, over Mars's 1.28 (computed here): none from Venus or the Earth, as Cravens and others (2017) find.
- It takes the share of carbon dioxide among the heavy gases by number, of which the ions are made, within the parts of A3 and none under a pascal; oxygen only as free oxygen and no more than the air holds, and carbon as carbon dioxide, as the model keeps no carbon monoxide (both chosen for play).

## How close is close enough

- `world.test.ts` "the hard light takes", in bar: the Earth loses under 0.1 of air a third carbon dioxide, Venus under 10, TRAPPIST-1 c and LTT 1445 A b over 100 of carbon dioxide, LHS 1140 b under 5 of nitrogen. At 60 times the hard light of now an Earth of nitrogen loses between the 48 and 1.8·10^6 kg/s of published work (E1).
- There "carbon dioxide raises": the factor of A2 within a tenth of the curve at the Earth, none at Mars and over ten Earths. "a Mars loses": within twice either way of the 83 mbar at 20 times the hard light of now and under a tenth of that at 10; a Titan within twice of the nitrogen of Erkaev and others (2020) at 400 (E1).
- `world.test.ts` "the wind of the Sun wears": Mars loses 40 to 640 g/s now and Venus 37 to 600, within the factor 4 of A5 of the 160 and 150 g/s of oxygen ions measured (Zahnle and Catling 2017, section 6.7); Venus 0.035 to 0.14 of what Mars does of the wind met, twice either way of 0.07.
- The same: Mars 1 to 600 mbar since 3.8 billion years, the span published for ions and sputtering since about 4 (E6). A5 gives 6.6, 21 to 86 times under two of them.
- `world.test.ts` "light makes atoms hot": Mars loses 1.9 to 9.6·10^25 oxygen atoms a second now, the span of Lillis and others (2017), and by its carbon 3.2 to 36 mbar of carbon dioxide since 3.8 billion years, that of Hu and others (2015) for growth to the first to third power of the light (E7). Venus and the Earth lose none.
- `outflow.test.ts` "the hard light of a step": what leaves never exceeds what the light could lift. "steam rains out once": the three worlds of the pick `rainedIce`, whose light over their past comes at least 0.9 (`OWN_LIGHT`; chosen for play) from their own star, rain out once as ice and stay frozen at detail 1; the other bodies of its list are todos of issue #437.
- `stores.test.ts` "hard light takes": what lies on the ground stays, none leaves under a pascal. "heavy air lost in one step": one step and the same step in two halves lose the same air to 2 percent over seas holding 0.8 to 52 times the carbon dioxide of the air (chosen: a numerical setting).
- Gate `measured`: 13 planets with a ten-thousandth to a fiftieth of their mass in water, 10 with a bound: at each water, as their own is not known, under the air and carbon dioxide their work rules out (E2), but for LTT 1445 A b at 0.02, a guard with no target held at the air it gives.
- Gate `solar`: Mercury and the Moon airless (`grip.md`), measured at a ten-thousandth of their mass in water and chosen at a hundredth, beyond any published; Mars 181.8 to 222.2 K (`greenhouse.md`). `venus` "free 3.36 oceans": 44.4 to 178 bar of carbon dioxide, a partial pressure (`evidence/carbon.md` E9).
- TRAPPIST-1 f, whose own light is not measured, LHS 1478 b, GJ 357 b, LHS 1140 b (E3), the air of bodies like Mars (E4): none.

## Known wrong

- The crust of LTT 1445 A b with 0.02 of water, laid at the share of a mantle that took the oxygen of its steam, 0.23 to 0.40 ferric, gives a third to a ninth of the gas that reduces, and leaves it bars of oxygen given off late, where it is measured bare (computed here; E2).
- The flow starts more gently (`SHORE_STEEP`) than published: at 6 times the hard light of now it takes 0.24 mbar in a million years from a Mars, some 300 times a manuscript of Tian and others (2009), and at 100 times 8 times the nitrogen of a Titan (E1). Under the Sun of middle luck it could take 104 mbar since 3.5 billion years ago (computed here), where theirs lets dense air gather by 3.7 to 3.9.
- Oxygen made hot by light leaves only free oxygen (A6), and the air of a Mars holds none, so A6 takes none of the 107 mbar it could over 4 billion years (computed here), where published work gives 68 to 2250 (E7).

## Left out

- What the young Sun and impacts take from a first air (Constantinou and others 2026, section 4.1).
- Escape by the whole light of a star (Zahnle and Catling 2017): under a giant star 10^4 to 10^5 W/m² reach solid bodies (computed here), and no made body with over 1 bar of air there is checked against it.
