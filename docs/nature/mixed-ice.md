# The light sent back by ice with rock in it

How bright the ground of an icy body is while its ice and rock lie mixed, and once the ice has risen clear. How far that has gone is in [parting](parting.md), the light clear ice sends back in [ice](ice.md).

Code: `packages/nature/src/whiteness.ts` (`iceAlbedo`, `brightWith`, `BRIGHT_MIX`), `parted.ts` (`risenIn`), `physics.ts` (`frozenBright`), `bands.ts`.
Tests: `packages/nature/test/iceball.test.ts`, `parted.test.ts`, `bands.test.ts`.

## Rules

- The ground of a frozen body with thin air or none sends back what clear ice does in the light of its star, 0.53 round the Sun ([ice](ice.md)), where its ice has risen clear of its rock. Where the two are still one mix it sends back 0.11 (`BRIGHT_MIX`), as Callisto does (Squyres and Veverka 1982), round every star (chosen for play). Both are over the whole spectrum and all angles, as a climate asks.
- Between them it goes evenly by the share of its ice that has risen (`brightWith`, `risenIn`; chosen for play), at every time of its past. Frost of other gases adds to it ([frost](frost.md)).
- One rule holds for a ball of ice and for a sea frozen from above, so bodies on either side of a tenth of ice are as warm, within a percent (`iceball.test.ts`).
- Its 0.53 lies within what is measured on Europa, 0.62 ± 0.14 (Buratti and Veverka 1983), on Mimas, 0.49 (+0.05, −0.14; Howett and others 2010), and on Dione, 0.44 ± 0.13, and Rhea, 0.58 ± 0.12 (Howett and others 2014). Tethys, with 0.67 ± 0.11, lies over it (Howett and others 2010).
- A body without a record counts as risen, so moons and dwarfs are bright, unless it is told how far it has parted (`parted` in `solar.ts`).
- Callisto is told 0.18: it has 18 ± 4 percent of its rock in a core some 900 km wide from its middle, if it is at rest (Schubert and others 2004). By our layers that core has 825 km, and the moment of inertia is 0.351, where they find 0.3549 ± 0.0042 (`parted.test.ts`).
- Ganymede has parted whole, as its moment tells (Schubert and others 2004). That of Titan, 0.342, fits a body that parted by a part as well as one that parted whole with water in its rock (Fortes 2012, read in part), so Titan is told nothing.

## Known bodies

| body              | here, K | known, K      | by                                                 |
| ----------------- | ------- | ------------- | -------------------------------------------------- |
| Europa            | 100     | 95, 84 to 103 | its light, 0.62 ± 0.14                             |
| Callisto          | 115     | 118           | its light, 0.11                                    |
| Triton, its frost | 37.2    | 37.5 ± 1      | its nitrogen (as Bertrand and others 2022 give it) |
| Pluto             | 37.2    | 37            | its ground (Stern and others 2026)                 |

- The heats here are of run R0 of [solar-system](solar-system.md), and those by light are computed here. Europa comes out warm, as it is brighter than most clear ice.
- The whole ground of Triton has 42.1 K, the heat of bare ice of water: its nitrogen lies on two parts in ten thousand of it, where some 200 m over all of it fit best (Bertrand and others 2022), which send back 0.7 to 0.8.

## Known wrong

- Titan has 77 K here, where 93.65 ± 0.25 is measured (Jennings and others 2016). It is lit here as clear ice, 0.53, as its air stays under 10 mbar; it sends back 0.21 (Pierrehumbert 2010, his chapter 3), which alone gives 85 K. The rest is the warmth of 1.5 bar of air.
- Ganymede sends back 0.35 (Squyres and Veverka 1982), as dust from outside darkens old ice (unchecked). Rhea has not parted, by the table of [parting](parting.md), and is bright.
