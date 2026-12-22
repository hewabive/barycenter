# Light sent back

Owns: the share of the light of its stars a solid body sends back, from its ground, its air and its steam; the light its oxygen takes in; the rust that colours its ground.
Not here: the balance `warmth.md`; ice and snow in the bands `ice.md`, `bands.md`; frost `frost.md`; the deck of cloud over a sea of a slow body `cloud-deck.md`; gas bodies `gas-bodies.md`; the light taken in aloft, what it does to the ground `greenhouse.md` H7.
Comparisons, E1 to E5: `evidence/albedo.md`.
Code: `packages/nature/src/physics.ts` (`brightOf`, `acidShare`, `scatterDepth`, `scatteredOf`, `overOf`, `tintOf`, `oxygenTaken`, `pairsTaking`, `throughSteam`, `reckonedClimate`), `rust.ts` (`rustOf`, `COAT_OXYGEN`).
Tests: `packages/nature/test/steam.test.ts`, `world.test.ts`, `rust.test.ts`, `bands.test.ts`; gate `solar`, `venus` (`rows.ts`).

## Rules

### L1 Ground and thin air

- Under thick air (over 10 mbar, `THICK_AIR`; chosen for play, `warmth.md` T1) 0.3 (`BRIGHT_AIR`), under thin air 0.25 (`BRIGHT_DUST`) from its dust, with none 0.12 (`BRIGHT_ROCK`) from bare rock, as the Earth, Mars and the Moon do (a check against them), the Earth with its ice, which its bands add or take away, as they do the snow over ice covering a body with no sea, at any air (`bands.md`, `ice.md`). A frozen body, with over 0.1 (`ICY_SHARE`) of its mass ice and far enough from its star (`frozen` in `shaped.ts`), sends back 0.55 (`BRIGHT_ICE`; unchecked) under thin air or none.
- A body with a sea (`seaLit`) sends back that 0.3 under thin air and none too, and its bands add its ice and snow. For the cloud of an open sea under thin air that is chosen for play. In `bands.test.ts`, "a sea frozen over": over a whole body, with no air, 100 and 900 Pa, it sends back within a quarter of what snow adds to ice of what ice with no sea does, as snow lies elsewhere on the two, and stands within 1 percent of the heat of the light it takes in.
- Frost of gases on the ground adds to it (`frost.md`). At most 0.95 (`BRIGHT_MOST`) is sent back, a cap that acts on the sum with frost (unchecked).

### L2 Depth of an air (`SCATTERING`)

- Thick air scatters by its column: the sum over gases of the pressure each adds over the pull of the body, times its cross section at 0.55 µm. Nitrogen, carbon dioxide and methane as Sneep and Ubachs (2005) compute them from their refractive index, hydrogen by the formula of Dalgarno and Williams (1962), water as Pierrehumbert (2010) gives it in the form of Graham and others (2022), oxygen as what the air of Bucholtz (1995) leaves after its nitrogen; helium and ammonia are unchecked. The air of the Earth comes to a depth of 0.097 (`SCATTERED_EARTH`), as Bucholtz (1995) finds.

### L3 The layer (`scatteredOf`, `overOf`)

- It sends back as a layer that only scatters, over a black ground and in two streams (Pierrehumbert 2010, as written by Graham and Pierrehumbert 2020), weighed over the light of a black body, which our fit (`SCATTER_CURVE`) follows within 0.003 from a depth of 0.003 to 100. Over a ground that sends back 0.3 the two add as reflecting layers do.
- Only what an air scatters beyond the air of the Earth brightens a body, as its 0.3 holds that already (chosen for play).
- A sea keeps the 0.3 of its cloud and ground whatever steam is over it, as the runaway of Leconte and others (2013) holds already how it darkens (`runaway.md`), so only what its air adds counts.

### L4 The colour of the star (`tintOf`)

- The cooler a star, the redder its light and the less it scatters: the depth counts as if times the temperature of the star over 5800 K to the power 6.41 (`SCATTER_HUE`), and a layer keeps 0.969 (`SCATTER_KEPT`) of what it scatters.
- Carbon dioxide takes in, in its share of the depth, the part 3147 K over the temperature of the star to the power 5.91 (`SCATTER_SOAKED`) of what it would scatter, as it takes in the red light of cool stars, and all of it around a star cooler than that.
- These four are fitted here to 52 albedos (E1). The temperature of a star counts as no more than 7200 K, where the stars fitted end: the power 6.41 would have steam send back 0.61 at 10 000 K, where the light at which a planet there runs away calls for 0.44 (Ramirez 2018, computed here).
- The temperature of the light is that of its stars, weighed by their light, then as now (chosen for play).

### L5 Light taken before it is scattered (`STEAM_SOAKED`, `CARBON_SOAKED`)

- Steam and carbon dioxide take in the near infrared before it is scattered. A layer scatters as one of its depth over (1 + 3.62 times the depth of its steam (`STEAM_SOAKED`) + 0.04 times that of its carbon dioxide times (its ground/273 K)^2.8), the ground counted up to the 730 K of Venus, the hottest fitted (`CARBON_SOAKED`). The colour of the star (L4) is applied to this.
- 0.04 and 2.8 are fitted here to 159 albedos together with 3.62, which is set by the 0.182 of a Sun under deep steam (E2, E3). Under deep steam a layer comes to a depth of 0.276, whatever scatters.

### L6 Cloud of acid

- A deck of cloud brings an air to the 0.76 (`BRIGHT_DECK`) of Venus (Haus and others 2016) as it thickens from 3 to 30 bar (`DECK_AIR`), but only in its share of carbon dioxide above 450 to 550 K (`DECK_HEAT`), as the clouds of Venus are of acid in a hot air (chosen for play).
- It is seen through the share of steam in a bar of the air (`DECK_TOP`), as the clouds of Venus lie from some hundredths to about a bar (chosen for play). So it fades as steam grows in it, run away or not, as no work read here finds one over such an air. Over its sea, a body that turns slowly has the deck of `cloud-deck.md`.

### L7 Steam that has run away (`throughSteam`)

- It keeps no deck of its own and takes in light. What lies under, the 0.3 of ground and cloud, is seen through it by 1/(1 + (p/0.07 bar)^0.58) (`STEAM_VEIL`), p its pressure times the pull of the Earth over that of the body, set here by the 0.15 to 0.18 left of what Turbet and others (2021) find under 1 to 30 bar once the 0.017 of cloud they have at 500 W/m² is taken away (computed here) and by the fall from 0.24 to 0.15 that Goldblatt and others (2013, as Chaverot and others 2023 draw them) find from 300 to 390 K.
- Clear sky: E3.

### L8 Light that oxygen takes in (`oxygenTaken`, `OXYGEN_TAKEN`)

- Oxygen takes in light as its molecules collide, from 0.34 to 1.4 µm (HITRAN sets of 2024, Karman and others 2019): at most 0.456 of what a black body as hot as the star sends out there, 0.175 of all its light at 2500 K, 0.274 at 3400 and 0.364 for a Sun, times x^1.4/(1 + x^1.4), x being its pressure over 3.6 bar, its pressure counted times the root of the pull of the Earth over that of the body (fitted here to the light a column of oxygen over a ground of 0.3 takes in from 2500 to 7000 K and 0.2 to 100 bar, within 0.006 of the most and 0.019 along the pressure). Its lines are left out.
- What it takes beyond the 0.21 bar of the Earth (chosen for play, as the 0.3 holds that) is not sent back. It warms the air and not the ground, but over open water (`greenhouse.md` H7). What dry ground sends back is times one less that share; a sea keeps the 0.3 of its cloud and ground, so there it is taken only from what the air scatters; under steam that has run away it is taken as far as what lies under is seen through the steam (L7; chosen for play). Thin air holds far too little oxygen to take any.

### L9 Rust of the ground (`rustOf`)

- The share of the dry ground that dust with ferric oxide colours, read from the past a body keeps (`Vent`) and kept nowhere. It moves no heat: under thin air rusted ground and gray send back the same (L1).
- A coat of dust hides rock in red light by 1 − e^(−4τ√(1 − w)), τ its depth and w the 0.877 (`DUST_SCATTERS`) of that light a grain on Mars scatters (Kinch and others 2015, equations 3 to 5 and table 3). Each depth is as much solid rock as 4/3 of a grain's radius (their equation 11), 1.5 µm (`DUST_GRAIN`; theirs), of 2900 kg/m³ (`DUST_DENSE`; that of the crust, `gases.md`) and 0.185 (`DUST_OXIDE`) ferric oxide, amid the 17 to 20 percent of Martian fines (Valantinas and others 2025): 0.0034 mol of oxygen a square metre (computed here).
- The ground gains the oxygen that leaving hydrogen leaves behind, by the greater of two roads of `moist-leak.md`: H2 out of thin cold air of carbon dioxide, held to Mars, and steam that diffuses up under 10 mbar, whose leak the books leave out. What is over half the reducing gas (`oxygen.md` O1) rusts dust, each step at the air it ends with. By the first a coat takes 60 years (computed here), so its reducing gas decides when a Mars reddens.
- So Mars reddens here by the dry road, where Valantinas and others (2025) hold a wet one likelier, brief cold water some 3 billion years ago; the colour is the same.
- Free oxygen rusts ground under any air: none up to 10^-6 (`RUST_FROM`) of the Earth's, the most before its first red beds, all from 3·10^-3 (`RUST_FULL`), the least that lasts (Catling and Zahnle 2020). Between them it goes straight with the logarithm, as no work read measures it there and oxygen does not stay there for long (chosen for play). The most of any step counts, as rust outlasts its oxygen.
- Ground as hot as molten rock starts anew. A body with no air has none: impacts darken bare ground with fine metallic iron (Wadhwa 2008).

## How close is close enough

In `steam.test.ts`, by the start of its test's name:

- "steam in clear sky": light taken in from 341 W/m² by 270 bar of steam within 3 percent of the 286 W/m² of Goldblatt and others (2013, corrigendum); 270 bar around six stars within 0.045 of Selsis and others (2023); 1 to 30 bar over a bar of nitrogen within 0.02 of Turbet and others (2021; E3).
- "thick carbon dioxide over a sea": under 50 bar less than 0.5, growing from 1 to 10 to 50 bar. Kasting and Ackerman (1986) send back 0.37 there (E4).
- "oxygen takes light": air and dry ground within 0.05 of a column under 3 to 30 bar around stars of 2500 to 5800 K; 0.2 bar takes none.

In `rust.test.ts`: Mars over 0.99 rusted in runs R0 to R7 at detail 1, 2 and 4, todos for R6 at detail 1 and R1 at 2, which end with no air; the Moon, Mercury and Io not at all; the coat within the 17 to 20 percent of L9.

Elsewhere:

- `world.test.ts` "the air of a body": Venus 710 to 765 K. Gate `venus` "free 3.36 oceans": 661.5 to 808.5 K. The fits themselves (E1, E2) and the colour of hot stars: none.

## Known wrong

- The Solar System's Venus sends back 0.38 of its light in run R0 (row V11 of the [solar sheet](../generated/solar.md)), where its Bond albedo is 0.76 (Haus and others 2016): the run keeps 265 bar of oxygen beside 80 of carbon dioxide, and the deck of acid (L6) counts only in the share of carbon dioxide, 0.23. In the share measured, 0.965, the rule gives about 0.74 (derived here). A run that keeps no oxygen meets it.
- A body formed beyond the frost line, and a moon whose climate is not walked, keep no past, so their ground is gray under any air, oxygen too (L9).
- Ground that rusted under air turns gray in the step that takes the air (L9). Wadhwa (2008) tells of ground that never had air, gives no time for the darkening and does not speak of red ground, so the rule claims more than its source holds; how long such rust lasts was not found in published work.

## Left out

- The 0.3 of ground and cloud does not change with the star: a bar of carbon dioxide over one of nitrogen sends back 0.302 and 0.300 around stars of 3400 and 2600 K, where a cloudless air of that sends back 0.14 to 0.2, against 0.32 around a Sun (Kopparapu and others 2013; E5).
- Near the light at which steam condenses whole air sends back up to 0.26, as cloud comes back to its day side.
- The lines of oxygen; the pairs its gases make with one another `greenhouse.md`.
- Rust that later lava buries or reducing gas takes back; oxygen lava takes with none left aloft.
- Clouds of frozen carbon dioxide, as Kopparapu and others (2014) leave them out.
