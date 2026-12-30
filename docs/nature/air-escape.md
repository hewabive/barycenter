# Heavy air lost to space

Owns: how a solid body formed inside the frost line loses its heavy air, all but water, hydrogen and helium, to the hard light, the wind and the ionizing light of its stars; how hydrogen shares that light.
Not here: gas a wind of its own takes at once `grip.md` G9; hydrogen and what it drags `water-loss.md` W3, W4; the leak past the cold trap `moist-leak.md`; hard light and wind of a star `star-field.md`; oxygen taken by rock `oxygen.md`, `sinks.md`; nitrogen and carbon given off `nitrogen.md`, `carbon.md`; what lies on the ground `frost.md`; bodies from beyond the frost line `gases.md` G10.
Comparisons, E1 to E7: `evidence/air-escape.md`; of the share of light `evidence/air-escape-share.md`. Counts: `../generated/census.md`, `dioxide-0.1`, `thin`, `barren`.
Code: `packages/nature/src/physics.ts` (`cooledOf` and what the rules name), `glare.ts` (`windOf`, `ionizingOf`), `water.ts`, `shaped.ts`.
Tests: `packages/nature/test/world.test.ts`, `outflow.test.ts`, `stores.test.ts`; gate `measured`, `solar`, `venus` (`rows.ts`).

## Rules

### A1 When and how much (`fledBetween`, `liftable`)

- At each step once its disk is gone and its last impact past, over its last magma ocean too (`carbon.md` C2), the hard light over the flux of A2 lifts 0.1πR³/(GM) kilograms for each joule on a square meter: the tenth (`XUV_SHARE`; origin `water.md` W3 and `composition.md`) of its energy set against the depth of the pull, the rate set by energy of Zahnle and Catling (2017, equation 28).
- Light up to that flux lifts nothing: energy sets the rate for the heat left over what air radiates and carries down (Johnson and others 2013), as runs for a Mars and ten Earths show (E1). That it sheds as much under any light is chosen for play.
- Under the start wind and hot atoms (A5, A6) still take air.

### A2 Flux at which air flows away (`shoreOf`)

- It grows with the fourth power (`SHORE_POWER`) of the escape speed, as the line Zahnle and Catling (2017, Figure 2) draw by eye between bodies with air and without, and Pass and others (2025) through Mars; energy alone would give its cube times the root of the density (section 4.1 of the first).
- From a Mars air flows over 0.0215 W/m² (`SHORE`), 10.5 times its hard light now, where the line through the runs of Tian and others (2009, Figure 4) meets none (computed here): for nitrogen 0.53 W/m² at the escape speed of the Earth, 110 times its light now.
- Below the escape speed of Mars it falls with the 2.4th power (`SHORE_SLOW_POWER`): still air there is taken to shed heat only by conducting it down, as the 1.7th power of its warmth (Erkaev and others 2020, equation 4), so as the 3.4th of the speed over the radius, here that of a body as dense as Mars (chosen for play; E1).
- A share c of carbon dioxide among the heavy gases by number raises it by 1 + 5.5 c^0.6 (`SHORE_COOLED`, `SHORE_COOLED_POWER`), to a power of 1 at the escape speed of the Earth and 0 at that of Mars and below and at that of ten Earths as dense as the Earth, 24.1 km/s, and above (`SHORE_UNCOOLED`), straight in the logarithm of the speed between (chosen for play).
- Carbon dioxide cools the top of an air (Johnstone and others 2018, section 4.1). It is measured at the Earth alone, which loses a tenth of a bar every million years above 2 erg/cm²/s of X-rays with a thousandth of it and about 13 with nothing else (Johnstone and others 2021b, Figure 5).
- At Mars hard light breaks the gas that cools (Tian and others 2009); at ten Earths ten times the cooling lowers the loss by a fifth (Tian 2009). No work found cools it by lines of atoms, so the peak at the one mass measured is no finding (E1).

### A3 Which gas and which air (`fledApart`, `fleeOf`)

- The loss is taken from each heavy gas by its share of their mass in the air, as the coldest band of the step before or the edge of its night (`caps.md`) holds them, the carbon dioxide from the carbon of the surface (`carbon.md` C9). What lies stays.
- Of what A1, A5 and A6 take, thin air loses 1 − e^(−σN), the part of the hard light it takes in: N is its heavy molecules over a square metre and σ 3·10^-21 m² (`LIGHT_TAKEN`), that of carbon dioxide at 50 nm (Cravens and others 2017, equation 12, rough by their words), else chosen for play. On Mars it is half under 6·10^-5 Pa (E7).
- Within a step the heavy gases leave together, by A1 and dragged by steam (`water-loss.md` W4), in parts whose own hours take at most a tenth (`FLED_AIR_PART`) of the heavy air and the carbon dioxide of sea and ice, and a fifth (`FLED_GAS_PART`) of each gas over a thousandth of the air and 10^-9 of its start (numerical settings), but for carbon that doubles in a part.
- Before each part the mix over the cold trap, its cooling (A2) and the carbon in sea and ice (`carbon.md` C8, `frozen-sea.md`) are reread; carbon comes and weathers over the parts (C9), less what fled, read at a part's end where it rises, a tenth at most; other gas of rock (`gases.md` G5) is there at once. What steam drags is spent but once.

### A4 The light of a step is spent once, on hydrogen first (`spareOf`, `liftingOf`)

- The heavy air loses the lesser of A1 and of what hydrogen leaves of the most the light could lift, 0.1πR³/(GM) of the dose less what hydrogen took. Steam (`water.md` W4) takes the share of the light its flow has and, of the rest, the part its rate of diffusion is of the fastest it could be; so does the leak past a cold trap (`moist-leak.md`). A1 has (1 − that share).
- Both take the light of one span, with the body and orbit of its middle. What lifts heavy air is spent by the light over A2 at 9 times of the span (`LIT_HOURS`; numerical setting), evenly if none is over it, as the rest. Evenly, light falling below what the ground gives would take it all, and long steps hold ice short ones open (derived here).

### A5 The wind of a star wears the air (`wornBetween`)

- Over the span of A1 a body loses as much as the wind of its stars it meets, πR²/(4πd²) of the mass they lose (Zahnle and Catling 2017, equation 42; the wind of `star-field.md`), times the escape speed of Mars over its own to the fourth power (`WORN_ESCAPE`, 5.03 km/s; `SHORE_POWER`), at most 1 (chosen for play: Zahnle and Catling take Mars at the bound, say the loss hangs on the escape speed and their lines of A2 stand for wind too).
- It stands for ions picked up and atoms knocked out, and spends no light (A4).
- Their own rates, 300 g/s met by Mars and 4000 by Venus, are 4 times their equation, which the rule keeps: Mars meets 72 g/s now and Venus 1020, of which Venus loses 0.056 of what Mars does, by their rates 0.07 (computed here; a check against Venus).
- Fields play no part, and no planet shields its moon (chosen for play).

### A6 Light makes atoms hot (`recombinedBetween`)

- Over the span of A1, ions of oxygen that meet electrons send atoms off a body: 4.3·10^25 oxygen atoms a second from Mars now (`RECOMBINED`), the mean of the modern era Lillis and others (2017, section 4.4) find from MAVEN, and a fiftieth as many atoms of carbon (`RECOMBINED_CARBON`), the 10^24 against 5·10^25 of Gronoff and others (2020, Table 3).
- It grows straight with the ionizing light of its stars over the Sun's now (`star-field.md`) and as πR² of the body (Cravens and others 2017, equation 17), the light falling as the square of the distance; straight is the lowest growth Lillis and others (2017, Table 4) extrapolate.
- A recombination gives its two atoms 6.96, 5.00, 3.02 or 0.80 eV, 0.22, 0.42, 0.31 and 0.05 of the time (`RECOMBINING`; Cravens and others 2017, equation 1), half each. The loss is that of Mars times the atoms it sends over the escape energy of oxygen, over Mars's 1.28 (computed here): none from Venus or the Earth, as Cravens and others (2017) find.
- It takes the share of carbon dioxide among the heavy gases by number, of which the ions are made; oxygen only as free oxygen and no more than the air holds, and carbon as carbon dioxide, as the model keeps no carbon monoxide (both chosen for play).

## How close is close enough

- `world.test.ts` "the hard light takes", in bar: the Earth loses under 0.1 of air a third carbon dioxide, Venus under 10, TRAPPIST-1 c and, by luck 0.25, LTT 1445 A b over 100 of carbon dioxide, by the middle star a todo; LHS 1140 b under 5 of nitrogen. At 60 times the hard light of now an Earth of nitrogen loses under 1.8·10^6 kg/s by one work; over 48 by another is a todo (E1).
- There "carbon dioxide raises": the factor of A2 within a tenth of the curve at the Earth, none at Mars and over ten Earths. "a Mars loses": within twice either way of the 86 mbar Tian and others (2009) state at 20 times the hard light of now, none at 10, the six runs they draw a todo; a Titan within twice of the nitrogen of Erkaev and others (2020) at 100 and 400 (E1).
- There "the wind of the Sun wears": Mars loses 40 to 640 g/s now and Venus 37 to 600, within the factor 4 of A5 of the 160 and 150 g/s of oxygen ions measured (Zahnle and Catling 2017, section 6.7); Venus 0.035 to 0.14 of what Mars does of the wind met, twice either way of 0.07; Mars 1 to 600 mbar since 3.8 billion years, as published for ions and sputtering since about 4 (E6).
- There "light makes atoms hot": Mars loses 1.9 to 9.6·10^25 oxygen atoms a second now, the span of Lillis and others (2017), and by its carbon 3.2 to 36 mbar of carbon dioxide since 3.8 billion years, that of Hu and others (2015) for growth to the first to third power of the light (E7). Venus and the Earth lose none.
- `outflow.test.ts` "the hard light of a step": never over what it could lift. "steam that rains out as ice": given worlds of 0.108 to 1 Earths round stars of 0.125 to 0.7 Suns rain out once and stay frozen to 12 billion years at detail 1.
- `stores.test.ts` "hard light takes": what lies on the ground stays. "heavy air too thin": the part of A3 within a thousandth. "heavy air lost in one step": one step and its halves lose as much to 2 percent, thin or over seas of 0.8 to 52 times its carbon dioxide; "carbon drawn down": to 5; "carbon that comes", "light takes all": to 2. "a frozen world whose ground": one step and ten keep what comes once light lifts it no more, to 2; "air that hard light lifts": after dark hours too, one step to 10 (all chosen).
- Gate `measured`: 13 planets at six waters, their own unknown, 10 under the air their work rules out, but for LTT 1445 A b at the three from 0.005 of its mass on, as around a faster star (E2).
- Gate `solar`: Mercury and the Moon airless (`grip.md`), measured at 0.0001 of their mass in water and chosen at 0.01, beyond any published; Mars 181.8 to 222.2 K (`greenhouse.md`). `venus` "free 3.36 oceans": 44.4 to 178 bar of carbon dioxide, a partial pressure (`evidence/carbon.md` E9).
- TRAPPIST-1 f, LHS 1478 b, GJ 357 b, LHS 1140 b (E3), the air of bodies like Mars (E4): none.

## Known wrong

- Carbon that weathers far faster than a step, none coming, reads up to twice too thick.
- By light no air leaves under the start, in times the hard light of now (E1): an Earth of nitrogen keeps all at 60, where Nakayama and others (2022) take 0.3 bar in a billion years.
- Past it a Mars loses 2.4 times less than Tian and others (2009) draw at 14.7 to 33, as one share (`XUV_SHARE`) lifts every air; theirs stops at 13, A1 at 10.
- Ten Earths of carbon dioxide lose air from 2370 on and 5.9 from 1800, where Tian (2009) has 513 and 156.
- A6 takes only free oxygen, which the air of a Mars lacks: none of the 107 mbar it could over 4 billion years (computed here), where published work gives 68 to 2250 (E7).

## Left out

- Escape from a body whose past is not walked (`gases.md` G10): a trace frozen on it stays.
- What the young Sun and impacts take from a first air (Constantinou and others 2026, section 4.1).
- Escape by the whole light of a star (Zahnle and Catling 2017): under a giant star 10^4 to 10^5 W/m² reach solid bodies (computed here), none checked with over 1 bar of air.
