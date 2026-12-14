# Evidence for `../solar-system.md`

The score card of the Solar System made again: a line a row, with its id, what is observed, its value and source, its tolerance and its status. `CARD` in `packages/nature/solar/card.ts` holds the same rows; `pnpm solar` scores them into `docs/generated/solar.md`.

## How to read it

- Status: CS, a check whose value set or chose a number of the model, so a pass is a regression and never evidence; C, a check seen but not set on; H, held out, never compared and written only by `pnpm solar --sealed` to a file no agent opens; R, recorded and not scored; N, not represented, and why.
- A row passes in a run when each of its parts lies inside its tolerance; a joint row is one of several parts. It is held when it passes in 6 to 8 of the runs R0 to R7, fragile in 2 to 5 and failed in 0 or 1. A row read in any run is held when one passes, else failed. `tuned` is shown beside them, never counted.
- Tolerances are wide, as a young model asks (chosen for play). A value marked unchecked was not read from a published work.
- Bodies are read at 4567 million years, each laid alone by `remadeBody` ([solar-system](../solar-system.md)), their moving over the last thousand years, the Moon in mean radii of the Earth; the moons of Jupiter and Saturn are read with their planet, and all see the Sun at the distance of their planet.
- A row of the past reads its body laid at that age (`../system.md`). Ages are in billions of years ago, a part with no bounds says yes or no.

## Earth

- E1, the mean ground: 288 K (unchecked); 278 to 298 K (chosen for play); CS, as the gain of water is set on it.
- E2, the nitrogen of a lifeless Earth: 0.78 bar, the 4·10^18 kg in the air with life (Johnson and Goldblatt 2015); 0.3 to 2 bar (chosen for play); C.
- E3, carbon dioxide before industry: 278 ppmv (unchecked); 30 to 3000 (chosen for play); CS, as the carbon of the Earth is set on it.
- E4, water outside the rock: 1.4·10^21 kg, an ocean (unchecked); 0.3 to 3 oceans (chosen for play); CS, as the water a body gathers is set on it.
- E5, land: 0.29 of the face (unchecked); 0.1 to 0.5 (chosen for play); CS, as the land of the sea is set on it.
- E6, heat flow: 47 ± 2 TW (Davies and Davies 2010); 25 to 70 TW (chosen for play); C.
- E7, the mantle where it turns over: 1623 ± 50 K (Herzberg and others 2010); 1473 to 1773 K (chosen for play); CS.
- E8, the inner core: 1221 km (Dziewonski and Anderson 1981); 0 to 1800 km (chosen for play); CS.
- E9, the dipole: 7.7·10^22 A m² (Alken and others 2021); a factor of 3 (chosen for play); C.
- E10, the day: 23.93 h (unchecked); 16 to 30 h (chosen for play); C; short, as one yield of solid rock stands for all time (`../moon-tides.md`).
- E11, the Moon: 60.3 Earth radii (unchecked); 50 to 66 (chosen for play); C. E12, its moving out: 38.3 mm a year (unchecked); 5 to 50 (chosen for play); C.
- E13 and E14, the day and the Moon at 1.4: 18.70 ± 0.25 h and 53.27 ± 0.41 Earth radii (Farhat and others 2022, their table D.1); 3 h and 3 radii either way (chosen for play); H.
- E15 and E16, the Moon and the day at 2.46: 50.2 ± 1 Earth radii and 16.9 ± 0.2 h (Farhat and others 2022, table D.1); 4 radii and 2.5 h either way (chosen for play); H.
- E17, the Moon at 3.2: 46.5 ± 1.5 Earth radii, weakly bound (Farhat and others 2022, table D.2); 6 either way (chosen for play); H. E18, at 4.35: 19 ± 3, inferred (Nimmo and others 2024); 10 to 30 (chosen for play); H.
- E19, all air at 2.7: 0.23 ± 0.23 bar (unchecked); under 1.5 bar (chosen for play); H.
- E20, ground and sea at 3.5 to 2.5: 273 to 313 K and open (unchecked); 268 to 325 K and open at 3.5, 3 and 2.5 (chosen for play); C.
- E21, carbon dioxide at 2.8 to 2.46: 0.003 to 0.015 bar from a soil 2.69 billion years old and 0.05 to 0.15 from one 2.46 old (Catling and Zahnle 2020); 0.001 to 1 bar at 2.8 and 2.5 (chosen for play); C.
- E22, an open sea by 4.4, from zircons (unchecked); open at 4.2 (chosen for play); C.
- E23, the oxygen of a lifeless Earth: under a millionth of the present level before 2.4 billion years ago (unchecked); under 10^-6 bar (chosen for play); C.
- E25, a field from 3.4 at least (unchecked); a stirred core at 3.4 and now; C.
- E26, water lost since the start: 0 to 0.3 ocean (unchecked); under 0.5 (chosen for play); C.
- E27, methane of a lifeless Earth: 1 to 10 ppmv (Guzmán-Marmolejo and others 2013); C.
- E28 to E35, a living Earth beside the lifeless one: in [evidence of life](life.md).

## Moon, Mercury and the moons of Galileo

- M1, heat flow of the Moon: 12 to 21 mW/m² (Langseth and others 1976; Warren and Rasmussen 1987); 5 to 30 (chosen for play); C.
- M2, the air of the Moon: none (unchecked); under 10^-9 bar (chosen for play); CS.
- M3, its field: 20 to 110 µT until 3.56 (Tikoo and others 2017); a stirred core at 4.0; C.
- M4, its youngest basalt: 2.03 billion years old (Li and others 2021); erupting at 3 and not at 1 (chosen for play); C.
- M5, its maria: 2 to 7·10^6 km³ (unchecked), against the crust its melt has left; a factor of 10 (chosen for play); C; issue #62.
- M6, the Moon held: its day its month (unchecked); 0.99 to 1.01 of it (chosen for play); CS, as its probe turns at its month.
- H1, the dipole of Mercury: 2.8·10^19 A m² (Anderson and others 2012); a factor of 10 (chosen for play); C.
- H2, Mercury held at 3:2 (unchecked); passed by a run that holds it so, a share over runs as its lock is drawn: 2 in 3 for its make, stretch and year ([spin-lock](../spin-lock.md)); C.
- H3, the air of Mercury: none (unchecked); under 10^-6 bar (chosen for play); CS.
- H4, its moment of inertia: 0.346 ± 0.009 (Margot and others 2018); 0.31 to 0.38 (chosen for play); C.
- H5, the end of its lava plains: about 3.5 (Byrne and others 2016); erupting at 4.2 and not at 2.5 (chosen for play); C.
- J5, the tide heat of Io: 0.93 to 1.05·10^14 W (Lainey and others 2009; Veeder and others 2012); 2·10^13 to 4·10^14 W (chosen for play); C.
- J6, Io and Europa, and Europa and Ganymede, caught at 2:1 (unchecked); CS, as R0 to R6 start them so. J7, Io moving in now (Lainey and others 2009); H.
- J8, the ice over the sea of Europa: 29 ± 10 km (Levin and others 2026); 10 to 70 km (chosen for play); C. J9, a field of Ganymede (unchecked); a stirred core; C.
- J10, the moment of inertia of Callisto: 0.355 (Schubert and others 2004); 0.33 to 0.37 (chosen for play); C; its rock and ice part wholly here (`../heat-left-out.md`).
- J11, the air of Io, Europa, Ganymede and Callisto: none (unchecked); each under 10^-6 bar (chosen for play); CS.

## Venus

- V1, its carbon dioxide: 92 to 93 bar (unchecked); 30 to 300 bar (chosen for play); CS.
- V2, its mean ground: 737 K (unchecked); 650 to 850 K (chosen for play); CS.
- V3, its nitrogen: 1.1·10^19 kg, about 3.2 bar (Johnson and Goldblatt 2015); 1 to 8 bar (chosen for play); C; the model holds about a third, issue #78.
- V4, its oxygen: under 3 ppmv (unchecked); under 1 bar (chosen for play) in any run, as Krissansen-Totton and others (2021) reach Venus from at least one water; C.
- V5, its steam: 30 ppmv (unchecked); under 0.05 bar (chosen for play); C.
- V6, water lost: deuterium 150 ± 30 times the Earth's share, at least 0.15 percent of an ocean (unchecked); 0.003 ocean or more lost and under a tenth of the water outside the rock left (chosen for play); H.
- V7, its field: none (unchecked); no stirred core; C.
- V9, its crust: 8 to 25 km (James and others 2013); 5 to 80 km (chosen for play); C.
- V10, its lava: 0.1 to 10 km³ a year (unchecked), its magma taken as basalt of 3000 kg/m³ (chosen for play); 0.01 to 100 (chosen for play); C.
- V11, its Bond albedo: 0.76 (Haus and others 2016); 0.68 to 0.84 (chosen for play) in any run, as oxygen thins its deck of acid (`../albedo.md`); C.

## Mars

- A1, its air: 6.1 mbar (unchecked); 1 to 100 mbar (chosen for play); CS.
- A2, its nitrogen: 2.7 percent of it, 0.17 mbar (unchecked); 0.005 to 5 mbar (chosen for play); C.
- A3, its mean ground: 210 to 215 K (unchecked); 200 to 230 K (chosen for play); CS.
- A4, frost of a season to about 50° (unchecked); N, as frost of one season is left out (`../frost.md`).
- A5, water outside its rock: 20 to 40 m over its face (unchecked); 3 to 300 m (chosen for play); H.
- A6, water lost: over 25 m (unchecked); 5 to 500 m (chosen for play); H.
- A7, water held in its crust: 30 to 99 percent (Scheller and others 2021); 10 to 99 percent of all outside the core (chosen for play); CS, as its pace is taken from it.
- A8, its air at 4.0 to 3.6: 0.5 bar or more (unchecked); 0.05 to 2.5 bar at 4.0 and 3.6 (chosen for play); H.
- A9, the end of its field: 4.1 to 3.7 (Lillis and others 2013; Mittelholz and others 2020); stirred at 4.3 and not at 3.5 (chosen for play); C.
- A10, heat flow: 14 to 25 mW/m² (Parro and others 2017); 10 to 40 (chosen for play); C.
- A11, its core and moment of inertia: 1830 ± 40 km (Stähler and others 2021) and 0.3639 (Kahan and others 2021); a tenth either way (chosen for play); C.
- A12, lava younger than 0.2 (unchecked); erupting now; C.
- A13, a warm time at 3.8 to 3.6, from its valleys (unchecked); 273 K or more at 3.8, 3.7 or 3.6 (chosen for play); C.

## Giants

- J1, the own heat of Jupiter: 7.49 ± 0.16 W/m² (Li and others 2018); a factor of 2 (chosen for play); CS, as its heat is set on it.
- J2, Jupiter at 1 bar: 165 ± 5 K (Lindal 1992); 20 K either way (chosen for play); CS, as its opacity is set on it.
- J3, its radius: 69 911 km (unchecked); 64 300 to 75 500 km (chosen for play); C.
- J4, its field: 4.18 G (Connerney and others 2022); a factor of 3 (chosen for play); C.
- S1, the own heat of Saturn: 2.0 to 2.8 W/m² (unchecked); 1 to 5.6 (chosen for play); CS, as its heat is kept by its law.
- S2, Saturn at 1 bar: 134 ± 4 K (Lindal 1992); 20 K either way (chosen for play); C.
- S3, its field: 0.21 G (Dougherty and others 2018); a factor of 3 (chosen for play); C.
- U1, the own heat of Uranus: 0.078 ± 0.018 W/m² (unchecked); under 0.3 (chosen for play); CS, as its `vigor` is set on it.
- N1, the own heat of Neptune: 0.43 ± 0.05 W/m² (unchecked); a factor of 3 (chosen for play); CS, as its `vigor` is set on it.
- U2, Uranus and Neptune at 1 bar: 76 ± 2 and 72 ± 2 K (Lindal 1992); 30 K either way (chosen for play); C.
- U3, their fields: 0.23 and 0.14 G (Connerney and others 1987, 1991); a factor of 3 (chosen for play); C.

## Titan, Triton and Pluto

- S5, the air and ground of Titan: 1.467 bar and 93.7 K (unchecked); 0.5 to 4 bar and 85 to 105 K (chosen for play); CS, as its methane is set against the share Niemann and others (2010) measure and the gain of methane against Titan.
- S6, the stretch of Titan: 0.029 (unchecked); 0.005 to 0.06 (chosen for play); H. S7, Titan moving out: 11 cm a year (Lainey and others 2020); a factor of 10 (chosen for play); C.
- S8 to S10, the heat, ice and catch of Enceladus, U4, no catch among the moons of Uranus, and P2, Pluto and Charon held: N, as Dione and the moons of Uranus are not laid and Charon rides its given orbit.
- T1, the air of Triton: 1.41 Pa (Marques Oliveira and others 2022); 0.2 to 10 Pa (chosen for play); C.
- P1, the air of Pluto: 1.1 Pa (Bertrand and others 2018); 0.05 to 20 Pa (chosen for play); C. The model reads its year at its mean distance.

## Joint

- X1, the Earth, Venus and Mars from one rule of what they gather: E1, E4, V1, V2 and A1 at once; H.
- X2, the order by air: Venus, Titan, the Earth, Mars, and none on Mercury and the Moon, from V1, S5, A1, H3, M2 and the 1.01 bar of the Earth (unchecked); each over the next, the last two under 10^-6 bar (chosen for play); C.
- X3, seas now: open on the Earth, under ice on Europa, Ganymede, Callisto, Titan and Enceladus, none on Venus, Mars, Mercury and the Moon (unchecked); nine of the ten right (chosen for play); C.
- X4, heat flow: Io 2.5 W/m² (Veeder and others 2012), the Earth 92, Mars 20 and the Moon 15 mW/m² (unchecked); a factor of 3 each, in that order (chosen for play); C.
