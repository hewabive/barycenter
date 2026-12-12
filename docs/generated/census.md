Made by `pnpm census` from `packages/nature/src` 04ddcba94a5c9d3e, by the rows of `packages/nature/census` 7f31c8b97edad959: 1500 systems of the set first (seeds 1 and up) in the process layout.

| Row | Number | Of | What is counted |
| --- | ---: | ---: | --- |
| `systems` | 1 500 |  | Systems made, each read at its own age. |
| `systems-sea` | 407 | 1 500 `systems` | Systems that hold a body counted in `sea`. |
| `bodies` | 34 230 |  | Bodies of those systems, stars, brown dwarfs and remnants among them. |
| `gas` | 3 562 | 34 230 `bodies` | Bodies with iron, rock or ice in them whose gas from the disk presses on what lies under it with 1000 bar or more: gas giants, ice giants and gas dwarfs, hot or not. |
| `solid` | 28 511 | 34 230 `bodies` | Bodies with iron, rock or ice in them that are not in `gas`: planets, moons and lumps. |
| `moons` | 11 861 | 28 511 `solid` | Solid bodies that circle a body with iron, rock or ice in it. |
| `sea` | 547 | 28 511 `solid` | Solid bodies with open water now: those whose class is ocean, sea, eyeball or living world. |
| `ocean` | 425 | 547 `sea` | Those whose class is ocean world. |
| `eyeball` | 57 | 547 `sea` | Those whose class is eyeball world. |
| `sea-m` | 368 | 547 `sea` | Bodies in `sea` that go round a star, brown dwarf or remnant under 3900 K, themselves or with their planet. |
| `sea-k` | 65 | 547 `sea` | Bodies in `sea` that go round a star, brown dwarf or remnant from 3900 to 5300 K, themselves or with their planet. |
| `sea-g` | 29 | 547 `sea` | Bodies in `sea` that go round a star, brown dwarf or remnant from 5300 to 6000 K, themselves or with their planet. |
| `sea-f` | 52 | 547 `sea` | Bodies in `sea` that go round a star, brown dwarf or remnant from 6000 to 7500 K, themselves or with their planet. |
| `sea-hotter` | 33 | 547 `sea` | Bodies in `sea` that go round a star, brown dwarf or remnant of 7500 K or more, themselves or with their planet. |
| `frozen-sea` | 4 | 28 511 `solid` | Solid bodies whose class is frozen sea world. |
| `snowball` | 291 | 28 511 `solid` | Solid bodies whose class is snowball world. |
| `steam` | 2 301 | 28 511 `solid` | Solid bodies whose class is steam world, steam body or steam lump. |
| `steam-m` | 952 | 2 301 `steam` | Bodies in `steam` that go round a star, brown dwarf or remnant under 3900 K, themselves or with their planet. |
| `steam-k` | 351 | 2 301 `steam` | Bodies in `steam` that go round a star, brown dwarf or remnant from 3900 to 5300 K, themselves or with their planet. |
| `steam-g` | 182 | 2 301 `steam` | Bodies in `steam` that go round a star, brown dwarf or remnant from 5300 to 6000 K, themselves or with their planet. |
| `steam-f` | 374 | 2 301 `steam` | Bodies in `steam` that go round a star, brown dwarf or remnant from 6000 to 7500 K, themselves or with their planet. |
| `steam-hotter` | 442 | 2 301 `steam` | Bodies in `steam` that go round a star, brown dwarf or remnant of 7500 K or more, themselves or with their planet. |
| `steam-bar` | 2 281 | 2 301 `steam` | Bodies in `steam` under more than 1 bar of air. |
| `steam-mantle` | 112 | 2 281 `steam-bar` | Those within 1 K of the ground over a mantle of 2000 K (`rockHeatAt`) at the pressure of their air or of their steam alone. |
| `steam-unwalked` | 1 475 | 2 281 `steam-bar` | Those whose climate is not followed through a past. |
| `veiled` | 668 | 28 511 `solid` | Solid bodies whose class is veiled world. |
| `lava` | 1 149 | 28 511 `solid` | Solid bodies whose class is lava world, lava body or lava lump. |
| `ice` | 11 598 | 28 511 `solid` | Solid bodies whose class is ice world, ice body or ice lump. |
| `desert` | 537 | 28 511 `solid` | Solid bodies whose class is desert world, desert body or desert lump. |
| `barren` | 11 416 | 28 511 `solid` | Solid bodies whose class is barren world, barren body or barren lump. |
| `molten-some` | 3 324 | 28 511 `solid` | Solid bodies with some of their ground molten (`moltenOf` over 0). |
| `molten-half` | 2 117 | 28 511 `solid` | Solid bodies with half of their ground molten or more. |
| `oxygen-0.2` | 260 | 28 511 `solid` | Solid bodies under more than 0.2 bar of oxygen. |
| `oxygen-1` | 239 | 28 511 `solid` | Solid bodies under more than 1 bar of oxygen. |
| `oxygen-10` | 213 | 28 511 `solid` | Solid bodies under more than 10 bar of oxygen. |
| `oxygen-100` | 182 | 28 511 `solid` | Solid bodies under more than 100 bar of oxygen. |
| `oxygen-1000` | 127 | 28 511 `solid` | Solid bodies under more than 1000 bar of oxygen. |
| `oxygen-10000` | 34 | 28 511 `solid` | Solid bodies under more than 10000 bar of oxygen. |
| `oxygen-0.2-sea` | 3 | 260 `oxygen-0.2` | Those that are in `sea`. |
| `methane-1` | 619 | 28 511 `solid` | Solid bodies whose rock gave gas that reduces, holding more than 1 in a million of methane by mole, from their rock and the life in it. |
| `methane-10` | 536 | 28 511 `solid` | Solid bodies whose rock gave gas that reduces, holding more than 10 in a million of methane by mole, from their rock and the life in it. |
| `dioxide-0.1` | 2 355 | 28 511 `solid` | Solid bodies under more than 0.1 bar of carbon dioxide. |
| `thin` | 22 156 | 28 511 `solid` | Solid bodies under less than 10 mbar of air. |
| `thin-100m` | 9 780 | 22 156 `thin` | Those with more than 100 m of water outside their rock, laid over them as ice of 917 kg/m³. |
| `thin-100m-iced` | 9 580 | 9 780 `thin-100m` | Those of them with ice over 0.95 of their face or more. |
| `thin-100m-warm` | 11 | 9 780 `thin-100m` | Those of them whose warmest band is over 273.15 K in the mean of the year. |
| `thin-1km` | 9 662 | 22 156 `thin` | Those with more than 1 km of water outside their rock, laid over them as ice of 917 kg/m³. |
| `thin-1km-iced` | 9 553 | 9 662 `thin-1km` | Those of them with ice over 0.95 of their face or more. |
| `thin-1km-warm` | 3 | 9 662 `thin-1km` | Those of them whose warmest band is over 273.15 K in the mean of the year. |
| `thin-10km` | 8 725 | 22 156 `thin` | Those with more than 10 km of water outside their rock, laid over them as ice of 917 kg/m³. |
| `thin-10km-iced` | 8 712 | 8 725 `thin-10km` | Those of them with ice over 0.95 of their face or more. |
| `thin-10km-warm` | 0 | 8 725 `thin-10km` | Those of them whose warmest band is over 273.15 K in the mean of the year. |
| `walked` | 7 908 | 28 511 `solid` | Solid bodies whose climate is followed through a past of one step or more; that of the others is found at the age read alone. |
| `zone` | 482 | 28 511 `solid` | Solid bodies of 0.1 to 10 Earths with 10^-5 of their mass or more as water outside their rock, between the runaway greenhouse for their mass and the maximum greenhouse of Kopparapu and others (2014) of a star on the main sequence of 2600 to 7200 K. |
| `zone-open` | 157 | 482 `zone` | Those with 10 mbar of air or more and open water, below 330 K. |
| `zone-hot` | 103 | 482 `zone` | Those with 10 mbar of air or more at 330 K or more. |
| `zone-cycling` | 2 | 482 `zone` | Those with 10 mbar of air or more and no open water, below 330 K, whose last step of the past takes turns between frozen and open. |
| `zone-frozen` | 110 | 482 `zone` | Those with 10 mbar of air or more and no open water, below 330 K, that do not cycle. |
| `zone-thin` | 110 | 482 `zone` | Those under less than 10 mbar of air. |
| `braked` | 9 257 | 28 511 `solid` | Solid bodies that circle a star, brown dwarf or remnant and whose spin it has braked to a whole or half number of turns an orbit. |
| `braked-1` | 9 085 | 9 257 `braked` | Those that turn once an orbit. |
| `braked-3:2` | 149 | 9 257 `braked` | Those that turn three times in two orbits. |
| `living` | 118 | 28 511 `solid` | Solid bodies alive at their age. |
| `living-m` | 12 | 118 `living` | Bodies in `living` that go round a star, brown dwarf or remnant under 3900 K, themselves or with their planet. |
| `living-k` | 20 | 118 `living` | Bodies in `living` that go round a star, brown dwarf or remnant from 3900 to 5300 K, themselves or with their planet. |
| `living-g` | 15 | 118 `living` | Bodies in `living` that go round a star, brown dwarf or remnant from 5300 to 6000 K, themselves or with their planet. |
| `living-f` | 30 | 118 `living` | Bodies in `living` that go round a star, brown dwarf or remnant from 6000 to 7500 K, themselves or with their planet. |
| `living-hotter` | 41 | 118 `living` | Bodies in `living` that go round a star, brown dwarf or remnant of 7500 K or more, themselves or with their planet. |
| `living-methane-10` | 108 | 118 `living` | Those holding more than 10 in a million of methane by mole. |
| `living-methane-100` | 90 | 118 `living` | Those holding more than 100 in a million of methane by mole, the least of the Archean. |
| `living-haze-due` | 34 | 118 `living` | Those whose methane is at least a tenth of their carbon dioxide by mole, where haze would form; haze is not made. |
| `living-oxygen` | 0 | 118 `living` | Those whose oxygen is over 10^-5 of the Earth's now, 0.2095 by mole, from life or not. |
| `living-oxygenic` | 6 | 118 `living` | Those whose life makes oxygen at their age. |
| `living-oxygenic-risen` | 0 | 6 `living-oxygenic` | Those whose oxygen is over 10^-5 of the Earth's now. |
| `living-ever` | 218 | 28 511 `solid` | Solid bodies in which life began at least once. |
| `living-again` | 87 | 218 `living-ever` | Those in which it began again after an end. |
| `living-ended-dry` | 49 | 218 `living-ever` | Those not alive at their age whose life last ended as their sea dried away. |
| `living-ended-hot` | 32 | 218 `living-ever` | Those not alive at their age whose life last ended as their coldest band passed 395 K. |
| `window` | 532 | 28 511 `solid` | Solid bodies whose window to life was ever open, by the surface or by vents. |
| `window-surface` | 1 | 532 `window` | Those open by the surface alone. |
| `window-vents` | 476 | 532 `window` | Those open by vents alone. |
| `window-both` | 55 | 532 `window` | Those open by both, at one time or another. |
| `habitable-lifeless` | 49 | 28 511 `solid` | Solid bodies with a billion years or more open to life under 395 K in which life never began. |
| `stars` | 1 985 | 34 230 `bodies` | Bodies born as stars of 0.075 Suns or more, remnants among them. |
| `stars-poor` | 433 | 1 985 `stars` | Those with [Fe/H] under −0.2, the iron of the cloud of their system. |
| `stars-rich` | 210 | 1 985 `stars` | Those with [Fe/H] of +0.2 or more. |
| `stars-white` | 121 | 1 985 `stars` | Those whose class is white dwarf. |
| `stars-giant` | 31 | 1 985 `stars` | Those whose class is a giant of any shade, supergiants and subgiants not among them. |
| `stars-subgiant` | 13 | 1 985 `stars` | Those whose class is a subgiant of any shade. |
| `stars-prime` | 1 702 | 1 985 `stars` | Those in their prime, on the main sequence. |
| `suns` | 237 | 1 702 `stars-prime` | Those of 0.8 to 1.25 Suns. |
| `suns-giant` | 13 | 237 `suns` | Those with a planet inside 2.5 AU that moves them by more than 20 m/s, seen edge on. |
| `suns-hot` | 2 | 237 `suns` | Those with a planet of 0.1 Jupiters to 13 on an orbit shorter than 10 days. |
| `suns-poor` | 124 | 237 `suns` | Those with [Fe/H] from −0.5 to 0. |
| `suns-rich` | 20 | 237 `suns` | Those with [Fe/H] from +0.25 to +0.5. |
| `suns-fischer` | 12 | 237 `suns` | Those with a planet on an orbit shorter than 4 years that moves them by more than 30 m/s, seen edge on. |
| `suns-fischer-poor` | 1 | 12 `suns-fischer` | Those with [Fe/H] from −0.5 to 0. |
| `suns-fischer-rich` | 5 | 12 `suns-fischer` | Those with [Fe/H] from +0.25 to +0.5. |
| `stars-light` | 568 | 1 702 `stars-prime` | Those of 0.2 to 0.6 Suns. |
| `stars-light-giant` | 8 | 568 `stars-light` | Those with a planet inside 2.5 AU that moves them by more than 20 m/s, seen edge on. |
| `stars-heavy` | 176 | 1 702 `stars-prime` | Those of 1.3 to 1.9 Suns. |
| `stars-heavy-giant` | 21 | 176 `stars-heavy` | Those with a planet inside 2.5 AU that moves them by more than 20 m/s, seen edge on. |
| `stars-surveyed` | 1 272 | 1 702 `stars-prime` | Those of 0.2 to 5 Suns. |
| `stars-surveyed-dwarf` | 20 | 1 272 `stars-surveyed` | Those with a body of 13 to 80 Jupiters from 10 to 100 AU, born as a star or in the disk. |
| `stars-imaging` | 230 | 1 272 `stars-surveyed` | Those of 1.5 to 5 Suns. |
| `stars-imaging-far` | 2 | 230 `stars-imaging` | Those with a planet of 5 to 13 Jupiters from 10 to 100 AU. |
| `stars-m` | 907 | 1 702 `stars-prime` | Those of 0.1 to 0.64 Suns. |
| `stars-m-giant` | 5 | 907 `stars-m` | Those with a planet of 1 to 13 Jupiters inside 20 AU. |
| `stars-low` | 1 016 | 1 702 `stars-prime` | Those of 0.088 to 0.71 Suns. |
| `stars-low-hot` | 4 | 1 016 `stars-low` | Those with a planet of 0.6 to 2 Jupiter radii on an orbit of 1 to 10 days. |
| `fgk` | 527 | 1 702 `stars-prime` | Those from 3900 to 7500 K. |
| `fgk-inner-1` | 60 | 527 `fgk` | Those with one planet of 1 Earth radius or more on orbits shorter than 100 days. |
| `fgk-inner-2` | 108 | 527 `fgk` | Those with two or three planets of 1 Earth radius or more on orbits shorter than 100 days. |
| `fgk-inner-4` | 144 | 527 `fgk` | Those with four or more planets of 1 Earth radius or more on orbits shorter than 100 days. |
| `hab` | 245 | 1 702 `stars-prime` | Those from 4800 to 6300 K. |
| `lenses` | 1 190 | 1 702 `stars-prime` | Those of 0.1 to 1.1 Suns. |
| `planets` | 20 146 | 34 230 `bodies` | Bodies with iron, rock or ice in them under 13 Jupiters that circle a star, brown dwarf or remnant. |
| `giants` | 310 | 20 146 `planets` | Planets of 30 to 6000 Earths. |
| `giants-stretch-0` | 177 | 310 `giants` | Those with a stretch from 0 to 0.1. |
| `giants-stretch-0.1` | 39 | 310 `giants` | Those with a stretch from 0.1 to 0.3. |
| `giants-stretch-0.3` | 32 | 310 `giants` | Those with a stretch from 0.3 to 0.5. |
| `giants-stretch-0.5` | 62 | 310 `giants` | Those with a stretch from 0.5 to 1. |
| `giants-sun` | 64 | 310 `giants` | Those that circle a star in `suns`. |
| `giants-sun-0.03` | 3 | 64 `giants-sun` | Those from 0.03 to 0.105 AU. |
| `giants-sun-0.1` | 4 | 64 `giants-sun` | Those from 0.105 to 0.37 AU. |
| `giants-sun-0.4` | 6 | 64 `giants-sun` | Those from 0.37 to 1.3 AU. |
| `giants-sun-1.3` | 22 | 64 `giants-sun` | Those from 1.3 to 4.6 AU. |
| `giants-sun-4.6` | 13 | 64 `giants-sun` | Those from 4.6 to 16 AU. |
| `giants-sun-16` | 3 | 64 `giants-sun` | Those from 16 to 30 AU. |
| `small-fgk` | 1 069 | 20 146 `planets` | Planets of 1 to 4 Earth radii on orbits of 0.5 to 128 days around a star in `fgk`. |
| `small-fgk-1-0.5` | 431 | 1 069 `small-fgk` | Those of 1 to 2 Earth radii on orbits of 0.5 to 8 days. |
| `small-fgk-1-8` | 259 | 1 069 `small-fgk` | Those of 1 to 2 Earth radii on orbits of 8 to 32 days. |
| `small-fgk-1-32` | 194 | 1 069 `small-fgk` | Those of 1 to 2 Earth radii on orbits of 32 to 128 days. |
| `small-fgk-2-0.5` | 20 | 1 069 `small-fgk` | Those of 2 to 4 Earth radii on orbits of 0.5 to 8 days. |
| `small-fgk-2-8` | 60 | 1 069 `small-fgk` | Those of 2 to 4 Earth radii on orbits of 8 to 32 days. |
| `small-fgk-2-32` | 105 | 1 069 `small-fgk` | Those of 2 to 4 Earth radii on orbits of 32 to 128 days. |
| `hab-zone` | 83 | 20 146 `planets` | Planets of 0.5 to 1.5 Earth radii around a star in `hab` whose light, the mean over their orbit, lies between the runaway greenhouse of an Earth and the maximum greenhouse of Kopparapu and others (2014). |
| `lenses-cold` | 85 | 20 146 `planets` | Planets around a star in `lenses` of 5·10^-5 to 0.03 of its mass whose half-axis over 8.1 AU times its mass in Suns, the separation of Suzuki and others (2016), is from 0.3 to 5. |
| `pairs` | 2 069 | 20 146 `planets` | Planets of 1 Earth radius or more on orbits shorter than 100 days with another such planet next inside them around their star: each pair counted by its outer planet. |
| `pairs-ratio-1` | 103 | 2 069 `pairs` | Those whose period over that of the inner one is from 1 to 1.5. |
| `pairs-ratio-1.5` | 571 | 2 069 `pairs` | Those whose period over that of the inner one is from 1.5 to 2. |
| `pairs-ratio-2` | 876 | 2 069 `pairs` | Those whose period over that of the inner one is from 2 to 3. |
| `pairs-ratio-3` | 519 | 2 069 `pairs` | Those whose period over that of the inner one is from 3 up. |
| `pairs-hill-10` | 1 | 2 069 `pairs` | Those whose orbits lie under 10 mutual Hill radii apart. |
| `pairs-hill-20` | 786 | 2 069 `pairs` | Those whose orbits lie 10 to 20 mutual Hill radii apart. |
| `pairs-hill-wide` | 1 282 | 2 069 `pairs` | Those whose orbits lie 20 or more mutual Hill radii apart. |
| `pairs-like` | 1 416 | 2 069 `pairs` | Those whose outer planet is under 1.14 times as wide as the inner one. |
| `pairs-larger` | 1 160 | 2 069 `pairs` | Those whose outer planet is the larger. |
| `inner-many` | 2 820 | 20 146 `planets` | Planets of 1 Earth radius or more on orbits shorter than 100 days with another such planet around their star. |
| `inner-many-round` | 2 318 | 2 820 `inner-many` | Those with a stretch under 0.05. |
| `inner-many-stretched` | 177 | 2 820 `inner-many` | Those with a stretch of 0.1 or more. |
| `rocky` | 1 634 | 20 146 `planets` | Planets of 0.5 to 10 Earths with no gas from the disk and under 0.05 of ice. |
| `rocky-poor` | 10 | 1 634 `rocky` | Those whose iron is under 0.25 of their iron and rock. |
| `rocky-rich` | 0 | 1 634 `rocky` | Those whose iron is of 0.40 or more of their iron and rock. |
| `rocky-below` | 0 | 1 634 `rocky` | Those whose iron share is under that of the solids of their cloud by more than 0.05 inside the sulfur line. |
| `rocky-own` | 1 627 | 1 634 `rocky` | Those whose iron share is within 0.05 of that of the solids of their cloud inside the sulfur line. |
| `rocky-above` | 7 | 1 634 `rocky` | Those whose iron share is over that of the solids of their cloud by 0.05 or more inside the sulfur line. |
| `young-3` | 45 | 1 985 `stars` | Stars read at under 3 million years. |
| `young-3-gas` | 24 | 45 `young-3` | Those with a disk that holds gas. |
| `young-10` | 32 | 1 985 `stars` | Stars read at from 3 to 10 million years. |
| `young-10-gas` | 7 | 32 `young-10` | Those with a disk that holds gas. |

S_bin: a star of 0.1 to 2 Suns in its prime hosts when a body under 13 Jupiters of at least 1 Earth goes round it inside its nearest companion in under 300 days. A star alone is one with no other star of at least 0.075 Suns in its system; a primary is one at least as heavy as its nearest companion of at least 0.075 Suns, by half-axis.

| Mass of a star alone (Suns) | Stars alone | Hosts | Rate |
| --- | ---: | ---: | ---: |
| 0.1 to 0.18 | 180 | 96 | 0.53 |
| 0.18 to 0.32 | 158 | 119 | 0.75 |
| 0.32 to 0.56 | 129 | 104 | 0.81 |
| 0.56 to 0.8 | 76 | 70 | 0.92 |
| 0.8 to 1 | 42 | 38 | 0.90 |
| 1 to 1.25 | 43 | 41 | 0.95 |
| 1.25 to 1.6 | 45 | 41 | 0.91 |
| 1.6 to 2 | 29 | 27 | 0.93 |

S_bin of primaries is their hosts over the hosts their stars would have alone, at the rate of a star alone of their mass, with the Poisson error of their hosts; beside it the measured S_bin Moe and Kratter (2021) give.

| Half-axis of the companion (AU) | Primaries | Hosts | Hosts if alone | S_bin | Measured |
| --- | ---: | ---: | ---: | ---: | --- |
| 0 to 1 | 84 | 0 | 71.42 | 0.00 ± 0.01 | 0, their model |
| 1 to 3.2 | 49 | 0 | 40.40 | 0.00 ± 0.02 | under 0.07 |
| 3.2 to 10 | 57 | 4 | 46.78 | 0.09 ± 0.04 | 0.14 (0.06 to 0.25) |
| 10 to 32 | 50 | 8 | 40.84 | 0.20 ± 0.07 | 0.29 (0.19 to 0.48) |
| 32 to 100 | 45 | 20 | 39.51 | 0.51 ± 0.11 | 0.62 (0.39 to 0.85) |
| 100 to 320 | 36 | 28 | 32.63 | 0.86 ± 0.16 | 0.87 (0.65 to 1.09) |
