# What each gas holds

Owns: the depth each gas of the air adds to the heat it holds; the light taken in aloft and what it does to the ground; the checks of the warmth of known bodies and of published models.
Not here: the balance, pressure, hot ground that shines out `warmth.md`; light sent back, light oxygen takes `albedo.md`; what stays in the air and the steam over a sea `vapor.md`; ground under runaway steam `steam-ground.md`; what carbon stands in the air `carbon.md`; hydrogen left in it `oxygen.md` O12; the cold trap `moist-leak.md`; nights and frost `held-bands.md`, `frost.md`.
Comparisons, E1 to E11: `evidence/greenhouse.md`.
Code: `packages/nature/src/physics.ts` (`warmed`, `wideOf`, `pairedDepth`, `oxygenDepth`, `carbonDepth`, `carbonAmount`, `crowded`, `reckonedClimate`).
Tests: `packages/nature/test/world.test.ts`, `steam.test.ts`, `bands.test.ts`, `nights.test.ts`; gate `solar`, `venus`, `twins` (`rows.ts`).

## Rules

### H1 Depth (`warmed`)

- The fourth power of the ground is what the light taken in and the heat of the body alone would keep, times 1 + ¾τ, as a gray air of depth τ in balance does (`warmth.md` T2). τ is the sum of what the gases below add, each by the pressure it adds. The path of a gas is its pressure times the pull of the Earth over that of the body, as the column of a gas is its pressure over the pull (Jeevanjee and others 2021). Pressures are in atmospheres unless a rule says bar.
- Water counts only where its steam has not run away (`runaway.md`).

### H2 Water, methane and ammonia (`LINES`)

- Each adds its gain times its path to the power 0.3 (unchecked): 2.31 for water, set against the Earth, 0.96 for methane, set against Titan with its pull of 1.35 m/s² (a check against the Earth and Titan), 3 for ammonia (unchecked).

### H3 Lines of water in other air (`wideOf`, `WIDENED`)

- The lines of water widen with the air around them above an atmosphere, by all the air over its steam, so that steam is not widened again by itself, as its power is set on the Earth (chosen for play). Carbon dioxide still widens them by the power 0.3 of the pressure, set by thick carbon dioxide over a sea (E9; chosen for play).
- With a gas other than carbon dioxide they stop widening as they come to overlap: the depth grows with p, that air, as p((1 + x/p)^½ − 1)/((1 + x)^½ − 1), the band model of Malkmus (1967, not read, as Lacis and others 1979 write it, read in their equation 2) with the width of its lines as the pressure, x being 8 (`WIDENED`), set here by the 3.3 and 5.3 K of E2. So water holds at most twice as much.

### H4 Nitrogen (`NITROGEN_PAIRED`)

- It holds heat as pairs of its molecules collide, which grows with the square of the pressure over the pull, so its pressure counts times the root of the pull of the Earth over that of the body.
- It holds 0.0362 times (200 K/T)^2.087 times that pressure to the power 1.438, over one and that pressure over 5.405 to the power 0.954: our fit, within a fifth on its logarithm from 150 to 330 K and 1 to 100 bar, to the light a dry column of nitrogen that turns over as it rises sends out through the absorption of colliding nitrogen listed in HITRAN (Karman and others 2019), computed here across its spectrum.

### H5 Hydrogen (`HYDROGEN_PAIRED`)

- It holds 6.56 times its pressure, counted like that of nitrogen, to the power 1.16, set so that 40 bar of it keep 280 K 10 AU from a star of 6000 K on a body pulling at 17 m/s², as Pierrehumbert and Gaidos (2011) find.

### H6 Oxygen (`OXYGEN_HELD`, `OXYGEN_HIDDEN`)

- It holds the heat of the ground by the band of its pairs from 1150 to 1950 cm⁻¹: of the share of a black body's light that lies there at the heat of the ground, p/(p + 9 bar) does not pass, p counted like the pressure of nitrogen, and a share b that does not pass holds as a depth of 4/3 b/(1 − b) does.
- That is fitted here to the ground a column of oxygen keeps that balances and turns over, light only at its ground, from 1 to 300 bar and 250 to 500 K, within 0.16 on the logarithm of its depth and 6 K at the most, through the absorption listed in HITRAN in its sets of 2024 (Karman and others 2019), measured at 193 to 353 K and held at its ends beyond. It comes to 0.14, 0.28 and 0.56 at 10, 100 and 300 bar and 308, 313 and 401 K.
- Steam holds that band before the pairs do, so under w kg/m² of it they hold 1/(1 + (w/0.05)^0.6) of that (fitted here to the lines of water of Gordon and others 2022 from 0.001 to 30 kg/m² under 1 to 100 bar, within 0.1). Its light: `albedo.md` L8.

### H7 Light taken in aloft (`reckonedClimate`)

- Where no open water lies under it, a share γ of the light taken in that is taken high up (`albedo.md` L8) leaves the ground, to the fourth power, at (1 − γ)(1 + ¾τ) + γ/2 of what the light alone would keep, where it is 1 + ¾τ with all of it at the ground. In a gray air light that does not come down past a level does not go back up past it as heat (derived), with the limits McKay and others (1991, read in full) give: a half under a thin air that takes in all of it and no gradient under a thick one. The heat the body gives off itself passes the whole depth.
- Over open water the air turns over with its steam and brings the heat down, so none of it counts as taken aloft there (chosen for play, after the 320 K that Meadows and others 2018 find under 10 bar of oxygen over a sea and the 257 K over dry ground).

### H8 Amount of carbon dioxide (`carbonAmount`, `crowded`)

- Its pressure times the sum of it and of what the other dry gases widen its lines by, times the pull of the Earth over that of the body, as the lines of a gas widen with the pressure around it and its column grows as the pull weakens (Jeevanjee and others 2021). So the same carbon dioxide holds more under a thick air and less under a thin one. Steam does not widen its lines.
- The other gases widen them as their pressure up to about an atmosphere and less and less beyond: as 3.11 times the hyperbolic tangent of it over 3 (`CROWDED`), and by 3.11 (1/tanh(1/3)) at the most. Between lines of one strength and one spacing a gas takes in as that strength over the spacing times the hyperbolic tangent of π times their width over the spacing (Elsasser 1938, not read; derived here from the sum of such lines), as lines that overlap leave no gap to widen into.
- The 3 atmospheres are the spacing over π and the width of an atmosphere, 2.6 to 3.05 for the lines from 900 to 1100 cm⁻¹ in HITRAN (Gordon and others 2022), in whose windows the ground still sends out light: a mean width of 0.074 cm⁻¹ and a spacing of 0.60 to 0.71, weighed as the square of the sum of the roots of their strengths times their widths (computed here; the bands at 15 µm, where they lie closer, give 1.2 to 1.5). How it fares against columns: E7.
- The pressure of carbon dioxide on itself counts in full, as its pairs and its own widening are one law here (chosen for play).

### H9 Two parts of it (`CARBON_LOG`, `CARBON_THICK`)

- It holds 0.0536 (`CARBON_LOG`) times the logarithm of one and the amount over 8.6·10^-6 (`CARBON_ONSET`), and 1.38 times the amount to the power 0.5501 (`CARBON_THICK`).
- 0.0536 gives a doubling at the Earth the 3.93 W/m² of Forster and others (2021) in the balance at 288 K. 8.6·10^-6, 5.7 parts in a million by volume, was set so that all of it on the Earth holds 6.8 times what a doubling adds, as Schmidt and others (2010) find; it holds 5.2 to 6.0 times (E8).
- The power was fitted with the floor of H10, and 1.38 set so that Venus lies at 737 K without the near infrared its carbon dioxide takes in (`albedo.md` L4, L5); with it 730 (a check against it).

### H10 Floor of the heat it holds (`CARBON_FROST`, `CARBON_WET`)

- Carbon dioxide cannot make a body send out its light as if from colder than 180 K (`CARBON_FROST`), as it frosts out above a cold ground and the air there follows its frost, as in the models of Kopparapu and others (2013). Its depth is the plain one over one and the plain one over the most that leaves the light of 180 K, so none at 180 K. That floor is fitted to the fit of Kadoya and Tajika (2019) and lies at the frost point of carbon dioxide under a quarter of a bar.
- In wet air it rises by 80 K times the steam in the air, in atmospheres, to the power 0.7, up to 265 K (`CARBON_WET`), as the heat steam gives up as it condenses keeps warm the high air from which carbon dioxide sends out its light. It so holds less the hotter and wetter a body is (fitted here, E8). 265 K is where a body sends out the 282 W/m² that Goldblatt and others (2013, read in full) find the most a wet air can send out (chosen for play).

## How close is close enough

In `world.test.ts` "the air of a body":

- Earth 280 to 295 K and 288 ± 1 K, a doubling of carbon dioxide 2 to 2.4 K, air within 5 percent; Venus 710 to 765 K; Mars 200 to 225 K by its bands; Titan 94 ± 1.5 K and 1.37 to 1.57 bar with 4 to 8 percent of methane.
- Seas at 273 K: 10 bar of carbon dioxide keep one at 0.38 of the light of the Earth and not at 0.32; the most of 1 to 32 bar does at 0.37 and not at 0.33 (Sun), at 0.27 (3400 K), not at 0.37 (7200 K). 10 bar: 380 to 420 K under the Sun, 345 to 385 under 0.7 of it. Hydrogen: 270 to 290 K at 10 AU, 265 to 290 at 1.5 AU from a red dwarf, over 1000 K at 1.4 AU.

In `steam.test.ts`:

- "thick carbon dioxide over a sea": 1 to 50 bar within 4 percent of the mean of two models; "the most carbon dioxide can do": the least light for 273 K is 0.356 within 3 percent (Sun), 0.29 within 3 (4600 K), 0.244 within 5 (3400 K) and 0.436 within 10 (7200 K) (Kopparapu and others 2014).
- "more air warms a sea": ten times the air 1 to 30 K, thirty times under 1.5 of that. "nitrogen widens": under 46.4 bar within 8 K of 1 bar, 10 bar under 5 K over 1, and 100 bar cooler than 30 and 10.
- "thick oxygen takes light": seven planets within 7.5 percent under 10 bar and 12 under 100, Proxima b within 4 percent of 257 and 342 K (10 bar, dry).

Outside 10 percent of one work, where other works or our columns spread as much: Proxima b under 10 bar of oxygen over a sea and 90 bar, TRAPPIST-1 under 100 bar of oxygen, dry carbon dioxide of 6 bar on Proxima b (E6), 10 bar of nitrogen around a red dwarf (E3), the light for a sea at 2600 K (E10).

Gate `solar` and `venus`: 10 percent either way of what is measured, the default of `docs/aims.md`, as no work gives a spread:

- The Earth with life 259.2 to 316.8 K, about 288 K (Lécuyer and others 2000): the gate holds the Earth made whole, its carbon and life young, `world.test.ts` 288 ± 1 K under its given air. Without life 259.2 to 325 (`evidence/carbon.md` E9).
- Mars 181.8 to 222.2 K, about 202 K, its ground on the mean over face and year as `heat` is, not 214 K by fourth powers (Haberle 2013 as Méndez and Rivera-Valentín 2017 give it).
- Titan to 103 K about 93.65 ± 0.25 K from Huygens (Jennings and others 2016), held down to 73 K by #68.
- `venus` "free 3.36 oceans" 661.5 to 808.5 K, about 735 K (Lécuyer and others 2000), on the Earth's water for its mass (E9 there). The power 0.3, ammonia, nitrogen over the whole range, the 6.8 of H9 and young Mars (E11, inside 10 percent): none. Triton and Pluto are checked with their frost (`caps.md`).

## Known wrong

- Thin water vapor holds too much heat over a frozen world: a sea at 273 K under its own vapor alone sends out 229 W/m², where Ding and Pierrehumbert (2018) find 269, about 11 K of it.
## Left out

- Pairs of oxygen in the far infrared, of which HITRAN lists none, pairs oxygen makes with other gases, pairs of nitrogen and hydrogen with other gases. Dense oxygen: nothing published reaches past 100 bar, so the dry ground of a Venus whose steam has escaped is held to no work; what it holds in the windows between its bands and the light it takes there are left out.
- The near infrared that carbon dioxide takes in aloft (E6).
- Clouds of frozen carbon dioxide, as Kopparapu and others (2014) leave them out.
