# Heavy air lost to space

Owns: the heavy air of a solid body formed inside the frost line, all of it but water, hydrogen and helium, lost as the hard light of its stars heats the top of its air; how that light is shared with the hydrogen.
Not here: gas a wind of its own takes at once `grip.md` G9; hydrogen and what it drags `water-loss.md` W3, W4; the leak past the cold trap `moist-leak.md`; hard light of a star `star-field.md`; oxygen taken by rock `oxygen.md`, `sinks.md`; nitrogen and carbon given off `nitrogen.md`, `carbon.md`; what lies on the ground `frost.md`; bodies from beyond the frost line `gases.md` G10.
Comparisons, E1 to E5: `evidence/air-escape.md`. Counts: `../generated/census.md`, `dioxide-0.1`, `thin`, `barren`.
Code: `packages/nature/src/physics.ts` (`fledBetween`, `shoreOf`, `cooledOf`, `fledApart`), `water.ts` (`spareOf`), `shaped.ts` (`fleeOf`).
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

## How close is close enough

- `world.test.ts` "the hard light takes", in bar: the Earth loses under 0.1 of air a third carbon dioxide, Venus under 10, TRAPPIST-1 c and LTT 1445 A b over 100 of carbon dioxide, LHS 1140 b under 5 of nitrogen. At 60 times the hard light of now an Earth of nitrogen loses between the 48 and 1.8·10^6 kg/s of published work (E1, where they are in g/s).
- `outflow.test.ts` "the hard light of a step": what leaves never exceeds what the light could lift. "steam rains out once": the three worlds of the pick `rainedIce`, whose light over their past comes at least 0.9 (`OWN_LIGHT`; chosen for play) from their own star, rain out once as ice and stay frozen at detail 1; the other bodies of its list are gone with the thinning of issue #454 and stand as todos of issue #437.
- `stores.test.ts` "hard light takes": what lies on the ground stays, none leaves under a pascal. "heavy air lost in one step": one step and the same step in two halves lose the same air to 2 percent over seas holding 0.8 to 52 times the carbon dioxide of the air (chosen: a numerical setting).
- Gate `measured`: 13 planets with a ten-thousandth to a fiftieth of their mass in water, 11 with a bound (not LHS 1478 b and TRAPPIST-1 f). Their water is not known, so each is bare from at least one water: at most 1 bar (10 for LHS 3844 b) on each water that meets it.
  - The others are guards with no target, held at the air they give: LTT 1445 A b at 0.01 and 0.02 and LHS 1140 c at 0.02 (Known wrong), TOI-1468 b at 0.005 (issue #45).
- Gate `solar`: Mercury and the Moon airless, measured at a ten-thousandth of their mass in water and chosen at a hundredth, beyond any published; Mars 210 to 220 K. `venus` "free 3.36 oceans": 70 to 115 bar of carbon dioxide, a partial pressure.
- TRAPPIST-1 f, whose own light is not measured, LHS 1478 b, LHS 1140 b (E3), the air of bodies like Mars (E4): none.

## Known wrong

- Of the planets measured bare, three hold air given off late under a quiet star where they hold the most water (`measured` in the [gate sheet](../generated/gate.md); E2). LTT 1445 A b with 0.01 and 0.02 of water and LHS 1140 c with 0.02 hold 1.04, 4.84 and 11.1 bar from water their rock keeps as its magma ocean freezes under steam once the heat of its impact is spent ([growth](growth.md)), where Hamano and others (2013) keep it molten till the water is lost (issue #339).
- The crust of those three, laid at the share of a mantle that took the oxygen of their steam, 0.23 to 0.40 ferric, gives a third to a ninth of the gas that reduces, and leaves their late carbon dioxide and oxygen (computed here).
- TOI-1468 b with 0.005 holds none to 11 bar by the step, as its gas lies frozen on its night or stands (issue #45).
- The Mars of the gate is in its bound, 210 to 220 K, for a wrong reason: its ice is read as a sea, whose floor holds its air at 999.4 Pa, just under the 10 mbar below which none weathers ([weathering](weathering.md)); without that sea its air swings between 9 and 25 mbar and it reads 199 K. No carbon dioxide is lost to space, where Hu and others (2015) find 138 to 382 mbar sputtered from Mars and 3.2 to 36 lost by light, against the 25 mbar it ends with (computed here). Issue #419.

## Left out

- The field of a body plays no part (chosen for play). What the wind of a star wears away, at most the wind a body meets: about 10 bar over the life of Proxima b, or under 1 bar scaled from Venus (Zahnle and Catling 2017, section 6.7), two to three orders below what hard light does to air of hydrogen or steam, though perhaps the worst threat to air of carbon dioxide later on.
- Atoms knocked out by ions of the wind or made hot by light (E4). What the young Sun and impacts take from a first air (Constantinou and others 2026, section 4.1) and what the wind of the Sun wears from Mars.
- Escape by the whole light of a star, the insolation shoreline of Zahnle and Catling (2017): under a giant star 10^4 to 10^5 W/m² reach solid bodies (computed here), and no made body with over 1 bar of air there is checked against it.
