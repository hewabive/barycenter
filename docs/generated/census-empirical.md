Made by `pnpm census --layout empirical` from `packages/nature/src` 54c39cad0708cd50, by the rows of `packages/nature/census` a6cd0d0643535770: 1500 systems of the set first (seeds 1 and up) in the empirical layout.

| Row | Number | Of | What is counted |
| --- | ---: | ---: | --- |
| `systems` | 1 500 |  | Systems made, each read at its own age. |
| `systems-sea` | 55 | 1 500 `systems` | Systems that hold a body counted in `sea`. |
| `bodies` | 17 284 |  | Bodies of those systems, stars, brown dwarfs and remnants among them. |
| `gas` | 5 064 | 17 284 `bodies` | Bodies with iron, rock or ice in them whose gas from the disk presses on what lies under it with 1000 bar or more: gas giants, ice giants and gas dwarfs, hot or not. |
| `solid` | 10 063 | 17 284 `bodies` | Bodies with iron, rock or ice in them that are not in `gas`: planets, moons and lumps. |
| `moons` | 8 830 | 10 063 `solid` | Solid bodies that circle a body with iron, rock or ice in it. |
| `sea` | 59 | 10 063 `solid` | Solid bodies with open water now: those whose class is ocean, sea, eyeball or living world. |
| `ocean` | 35 | 59 `sea` | Those whose class is ocean world. |
| `eyeball` | 0 | 59 `sea` | Those whose class is eyeball world. |
| `sea-m` | 14 | 59 `sea` | Bodies in `sea` that go round a star, brown dwarf or remnant under 3900 K, themselves or with their planet. |
| `sea-k` | 14 | 59 `sea` | Bodies in `sea` that go round a star, brown dwarf or remnant from 3900 to 5300 K, themselves or with their planet. |
| `sea-g` | 11 | 59 `sea` | Bodies in `sea` that go round a star, brown dwarf or remnant from 5300 to 6000 K, themselves or with their planet. |
| `sea-f` | 20 | 59 `sea` | Bodies in `sea` that go round a star, brown dwarf or remnant from 6000 to 7500 K, themselves or with their planet. |
| `sea-hotter` | 0 | 59 `sea` | Bodies in `sea` that go round a star, brown dwarf or remnant of 7500 K or more, themselves or with their planet. |
| `frozen-sea` | 1 | 10 063 `solid` | Solid bodies whose class is frozen sea world. |
| `snowball` | 97 | 10 063 `solid` | Solid bodies whose class is snowball world. |
| `steam` | 127 | 10 063 `solid` | Solid bodies whose class is steam world, steam body or steam lump. |
| `steam-m` | 34 | 127 `steam` | Bodies in `steam` that go round a star, brown dwarf or remnant under 3900 K, themselves or with their planet. |
| `steam-k` | 21 | 127 `steam` | Bodies in `steam` that go round a star, brown dwarf or remnant from 3900 to 5300 K, themselves or with their planet. |
| `steam-g` | 11 | 127 `steam` | Bodies in `steam` that go round a star, brown dwarf or remnant from 5300 to 6000 K, themselves or with their planet. |
| `steam-f` | 16 | 127 `steam` | Bodies in `steam` that go round a star, brown dwarf or remnant from 6000 to 7500 K, themselves or with their planet. |
| `steam-hotter` | 45 | 127 `steam` | Bodies in `steam` that go round a star, brown dwarf or remnant of 7500 K or more, themselves or with their planet. |
| `steam-bar` | 114 | 127 `steam` | Bodies in `steam` under more than 1 bar of air. |
| `steam-mantle` | 25 | 114 `steam-bar` | Those within 1 K of the ground over a mantle of 2000 K (`rockHeatAt`) at the pressure of their air or of their steam alone. |
| `steam-unwalked` | 23 | 114 `steam-bar` | Those whose climate is not followed through a past. |
| `veiled` | 69 | 10 063 `solid` | Solid bodies whose class is veiled world. |
| `lava` | 92 | 10 063 `solid` | Solid bodies whose class is lava world, lava body or lava lump. |
| `ice` | 4 054 | 10 063 `solid` | Solid bodies whose class is ice world, ice body or ice lump. |
| `desert` | 285 | 10 063 `solid` | Solid bodies whose class is desert world, desert body or desert lump. |
| `barren` | 5 279 | 10 063 `solid` | Solid bodies whose class is barren world, barren body or barren lump. |
| `molten-some` | 208 | 10 063 `solid` | Solid bodies with some of their ground molten (`moltenOf` over 0). |
| `molten-half` | 106 | 10 063 `solid` | Solid bodies with half of their ground molten or more. |
| `oxygen-0.2` | 47 | 10 063 `solid` | Solid bodies under more than 0.2 bar of oxygen. |
| `oxygen-1` | 46 | 10 063 `solid` | Solid bodies under more than 1 bar of oxygen. |
| `oxygen-10` | 40 | 10 063 `solid` | Solid bodies under more than 10 bar of oxygen. |
| `oxygen-100` | 32 | 10 063 `solid` | Solid bodies under more than 100 bar of oxygen. |
| `oxygen-1000` | 18 | 10 063 `solid` | Solid bodies under more than 1000 bar of oxygen. |
| `oxygen-10000` | 3 | 10 063 `solid` | Solid bodies under more than 10000 bar of oxygen. |
| `oxygen-0.2-sea` | 0 | 47 `oxygen-0.2` | Those that are in `sea`. |
| `methane-1` | 368 | 10 063 `solid` | Solid bodies whose rock gave gas that reduces, holding more than 1 in a million of methane by mole, from their rock and the life in it. |
| `methane-10` | 290 | 10 063 `solid` | Solid bodies whose rock gave gas that reduces, holding more than 10 in a million of methane by mole, from their rock and the life in it. |
| `dioxide-0.1` | 384 | 10 063 `solid` | Solid bodies under more than 0.1 bar of carbon dioxide. |
| `thin` | 9 281 | 10 063 `solid` | Solid bodies under less than 10 mbar of air. |
| `thin-100m` | 3 962 | 9 281 `thin` | Those with more than 100 m of water outside their rock, laid over them as ice of 917 kg/m³. |
| `thin-100m-iced` | 3 879 | 3 962 `thin-100m` | Those of them with ice over 0.95 of their face or more. |
| `thin-100m-warm` | 1 | 3 962 `thin-100m` | Those of them whose warmest band is over 273.15 K in the mean of the year. |
| `thin-1km` | 3 930 | 9 281 `thin` | Those with more than 1 km of water outside their rock, laid over them as ice of 917 kg/m³. |
| `thin-1km-iced` | 3 873 | 3 930 `thin-1km` | Those of them with ice over 0.95 of their face or more. |
| `thin-1km-warm` | 0 | 3 930 `thin-1km` | Those of them whose warmest band is over 273.15 K in the mean of the year. |
| `thin-10km` | 3 340 | 9 281 `thin` | Those with more than 10 km of water outside their rock, laid over them as ice of 917 kg/m³. |
| `thin-10km-iced` | 3 330 | 3 340 `thin-10km` | Those of them with ice over 0.95 of their face or more. |
| `thin-10km-warm` | 0 | 3 340 `thin-10km` | Those of them whose warmest band is over 273.15 K in the mean of the year. |
| `walked` | 1 432 | 10 063 `solid` | Solid bodies whose climate is followed through a past of one step or more; that of the others is found at the age read alone. |
| `zone` | 79 | 10 063 `solid` | Solid bodies of 0.1 to 10 Earths with 10^-5 of their mass or more as water outside their rock, between the runaway greenhouse for their mass and the maximum greenhouse of Kopparapu and others (2014) of a star on the main sequence of 2600 to 7200 K. |
| `zone-open` | 25 | 79 `zone` | Those with 10 mbar of air or more and open water, below 330 K. |
| `zone-hot` | 3 | 79 `zone` | Those with 10 mbar of air or more at 330 K or more. |
| `zone-cycling` | 2 | 79 `zone` | Those with 10 mbar of air or more and no open water, below 330 K, whose last step of the past takes turns between frozen and open. |
| `zone-frozen` | 28 | 79 `zone` | Those with 10 mbar of air or more and no open water, below 330 K, that do not cycle. |
| `zone-thin` | 21 | 79 `zone` | Those under less than 10 mbar of air. |
| `braked` | 479 | 10 063 `solid` | Solid bodies that circle a star, brown dwarf or remnant and whose spin it has braked to a whole or half number of turns an orbit. |
| `braked-1` | 424 | 479 `braked` | Those that turn once an orbit. |
| `braked-3:2` | 34 | 479 `braked` | Those that turn three times in two orbits. |
| `living` | 70 | 10 063 `solid` | Solid bodies alive at their age. |
| `living-m` | 1 | 70 `living` | Bodies in `living` that go round a star, brown dwarf or remnant under 3900 K, themselves or with their planet. |
| `living-k` | 29 | 70 `living` | Bodies in `living` that go round a star, brown dwarf or remnant from 3900 to 5300 K, themselves or with their planet. |
| `living-g` | 19 | 70 `living` | Bodies in `living` that go round a star, brown dwarf or remnant from 5300 to 6000 K, themselves or with their planet. |
| `living-f` | 18 | 70 `living` | Bodies in `living` that go round a star, brown dwarf or remnant from 6000 to 7500 K, themselves or with their planet. |
| `living-hotter` | 3 | 70 `living` | Bodies in `living` that go round a star, brown dwarf or remnant of 7500 K or more, themselves or with their planet. |
| `living-methane-10` | 67 | 70 `living` | Those holding more than 10 in a million of methane by mole. |
| `living-methane-100` | 60 | 70 `living` | Those holding more than 100 in a million of methane by mole, the least of the Archean. |
| `living-haze-due` | 33 | 70 `living` | Those whose methane is at least a tenth of their carbon dioxide by mole, where haze would form; haze is not made. |
| `living-oxygen` | 0 | 70 `living` | Those whose oxygen is over 10^-5 of the Earth's now, 0.2095 by mole, from life or not. |
| `living-oxygenic` | 21 | 70 `living` | Those whose life makes oxygen at their age. |
| `living-oxygenic-risen` | 0 | 21 `living-oxygenic` | Those whose oxygen is over 10^-5 of the Earth's now. |
| `living-ever` | 116 | 10 063 `solid` | Solid bodies in which life began at least once. |
| `living-again` | 63 | 116 `living-ever` | Those in which it began again after an end. |
| `living-ended-dry` | 25 | 116 `living-ever` | Those not alive at their age whose life last ended as their sea dried away. |
| `living-ended-hot` | 5 | 116 `living-ever` | Those not alive at their age whose life last ended as their coldest band passed 395 K. |
| `window` | 213 | 10 063 `solid` | Solid bodies whose window to life was ever open, by the surface or by vents. |
| `window-surface` | 0 | 213 `window` | Those open by the surface alone. |
| `window-vents` | 169 | 213 `window` | Those open by vents alone. |
| `window-both` | 44 | 213 `window` | Those open by both, at one time or another. |
| `habitable-lifeless` | 34 | 10 063 `solid` | Solid bodies with a billion years or more open to life under 395 K in which life never began. |
| `stars` | 1 985 | 17 284 `bodies` | Bodies born as stars of 0.075 Suns or more, remnants among them. |
| `stars-poor` | 433 | 1 985 `stars` | Those with [Fe/H] under −0.2, the iron of the cloud of their system. |
| `stars-rich` | 210 | 1 985 `stars` | Those with [Fe/H] of +0.2 or more. |
| `stars-prime` | 1 702 | 1 985 `stars` | Those in their prime, on the main sequence. |
| `suns` | 237 | 1 702 `stars-prime` | Those of 0.8 to 1.25 Suns. |
| `suns-giant` | 15 | 237 `suns` | Those with a planet inside 2.5 AU that moves them by more than 20 m/s, seen edge on. |
| `suns-hot` | 1 | 237 `suns` | Those with a planet of 0.1 Jupiters to 13 on an orbit shorter than 10 days. |
| `suns-poor` | 124 | 237 `suns` | Those with [Fe/H] from −0.5 to 0. |
| `suns-rich` | 20 | 237 `suns` | Those with [Fe/H] from +0.25 to +0.5. |
| `suns-fischer` | 13 | 237 `suns` | Those with a planet on an orbit shorter than 4 years that moves them by more than 30 m/s, seen edge on. |
| `suns-fischer-poor` | 2 | 13 `suns-fischer` | Those with [Fe/H] from −0.5 to 0. |
| `suns-fischer-rich` | 3 | 13 `suns-fischer` | Those with [Fe/H] from +0.25 to +0.5. |
| `stars-light` | 568 | 1 702 `stars-prime` | Those of 0.2 to 0.6 Suns. |
| `stars-light-giant` | 20 | 568 `stars-light` | Those with a planet inside 2.5 AU that moves them by more than 20 m/s, seen edge on. |
| `stars-heavy` | 176 | 1 702 `stars-prime` | Those of 1.3 to 1.9 Suns. |
| `stars-heavy-giant` | 16 | 176 `stars-heavy` | Those with a planet inside 2.5 AU that moves them by more than 20 m/s, seen edge on. |
| `stars-surveyed` | 1 272 | 1 702 `stars-prime` | Those of 0.2 to 5 Suns. |
| `stars-surveyed-dwarf` | 31 | 1 272 `stars-surveyed` | Those with a body of 13 to 80 Jupiters from 10 to 100 AU, born as a star or in the disk. |
| `stars-imaging` | 230 | 1 272 `stars-surveyed` | Those of 1.5 to 5 Suns. |
| `stars-imaging-far` | 2 | 230 `stars-imaging` | Those with a planet of 5 to 13 Jupiters from 10 to 100 AU. |
| `fgk` | 527 | 1 702 `stars-prime` | Those from 3900 to 7500 K. |
| `fgk-inner-1` | 81 | 527 `fgk` | Those with one planet of 1 Earth radius or more on orbits shorter than 100 days. |
| `fgk-inner-2` | 91 | 527 `fgk` | Those with two or three planets of 1 Earth radius or more on orbits shorter than 100 days. |
| `fgk-inner-4` | 22 | 527 `fgk` | Those with four or more planets of 1 Earth radius or more on orbits shorter than 100 days. |
| `hab` | 245 | 1 702 `stars-prime` | Those from 4800 to 6300 K. |
| `lenses` | 1 190 | 1 702 `stars-prime` | Those of 0.1 to 1.1 Suns. |
| `planets` | 6 229 | 17 284 `bodies` | Bodies with iron, rock or ice in them under 13 Jupiters that circle a star, brown dwarf or remnant. |
| `giants` | 439 | 6 229 `planets` | Planets of 30 to 6000 Earths. |
| `giants-stretch-0` | 198 | 439 `giants` | Those with a stretch from 0 to 0.1. |
| `giants-stretch-0.1` | 147 | 439 `giants` | Those with a stretch from 0.1 to 0.3. |
| `giants-stretch-0.3` | 65 | 439 `giants` | Those with a stretch from 0.3 to 0.5. |
| `giants-stretch-0.5` | 29 | 439 `giants` | Those with a stretch from 0.5 to 1. |
| `giants-sun` | 62 | 439 `giants` | Those that circle a star in `suns`. |
| `giants-sun-0.03` | 1 | 62 `giants-sun` | Those from 0.03 to 0.105 AU. |
| `giants-sun-0.1` | 5 | 62 `giants-sun` | Those from 0.105 to 0.37 AU. |
| `giants-sun-0.4` | 11 | 62 `giants-sun` | Those from 0.37 to 1.3 AU. |
| `giants-sun-1.3` | 21 | 62 `giants-sun` | Those from 1.3 to 4.6 AU. |
| `giants-sun-4.6` | 18 | 62 `giants-sun` | Those from 4.6 to 16 AU. |
| `giants-sun-16` | 1 | 62 `giants-sun` | Those from 16 to 30 AU. |
| `small-fgk` | 248 | 6 229 `planets` | Planets of 1 to 4 Earth radii on orbits of 0.5 to 128 days around a star in `fgk`. |
| `small-fgk-1-0.5` | 19 | 248 `small-fgk` | Those of 1 to 2 Earth radii on orbits of 0.5 to 8 days. |
| `small-fgk-1-8` | 26 | 248 `small-fgk` | Those of 1 to 2 Earth radii on orbits of 8 to 32 days. |
| `small-fgk-1-32` | 37 | 248 `small-fgk` | Those of 1 to 2 Earth radii on orbits of 32 to 128 days. |
| `small-fgk-2-0.5` | 3 | 248 `small-fgk` | Those of 2 to 4 Earth radii on orbits of 0.5 to 8 days. |
| `small-fgk-2-8` | 39 | 248 `small-fgk` | Those of 2 to 4 Earth radii on orbits of 8 to 32 days. |
| `small-fgk-2-32` | 124 | 248 `small-fgk` | Those of 2 to 4 Earth radii on orbits of 32 to 128 days. |
| `hab-zone` | 62 | 6 229 `planets` | Planets of 0.5 to 1.5 Earth radii around a star in `hab` whose light, the mean over their orbit, lies between the runaway greenhouse of an Earth and the maximum greenhouse of Kopparapu and others (2014). |
| `lenses-cold` | 350 | 6 229 `planets` | Planets around a star in `lenses` of 5·10^-5 to 0.03 of its mass whose half-axis over 8.1 AU times its mass in Suns, the separation of Suzuki and others (2016), is from 0.3 to 5. |
| `pairs` | 2 038 | 6 229 `planets` | Planets of 1 Earth radius or more on orbits shorter than 100 days with another such planet next inside them around their star: each pair counted by its outer planet. |
| `pairs-ratio-1` | 212 | 2 038 `pairs` | Those whose period over that of the inner one is from 1 to 1.5. |
| `pairs-ratio-1.5` | 700 | 2 038 `pairs` | Those whose period over that of the inner one is from 1.5 to 2. |
| `pairs-ratio-2` | 667 | 2 038 `pairs` | Those whose period over that of the inner one is from 2 to 3. |
| `pairs-ratio-3` | 459 | 2 038 `pairs` | Those whose period over that of the inner one is from 3 up. |
| `pairs-hill-10` | 7 | 2 038 `pairs` | Those whose orbits lie under 10 mutual Hill radii apart. |
| `pairs-hill-20` | 1 399 | 2 038 `pairs` | Those whose orbits lie 10 to 20 mutual Hill radii apart. |
| `pairs-hill-wide` | 632 | 2 038 `pairs` | Those whose orbits lie 20 or more mutual Hill radii apart. |
| `pairs-like` | 1 443 | 2 038 `pairs` | Those whose outer planet is under 1.14 times as wide as the inner one. |
| `pairs-larger` | 950 | 2 038 `pairs` | Those whose outer planet is the larger. |
| `inner-many` | 2 762 | 6 229 `planets` | Planets of 1 Earth radius or more on orbits shorter than 100 days with another such planet around their star. |
| `inner-many-round` | 1 876 | 2 762 `inner-many` | Those with a stretch under 0.05. |
| `inner-many-stretched` | 339 | 2 762 `inner-many` | Those with a stretch of 0.1 or more. |
| `rocky` | 373 | 6 229 `planets` | Planets of 0.5 to 10 Earths with no gas from the disk and under 0.05 of ice. |
| `rocky-poor` | 1 | 373 `rocky` | Those whose iron is under 0.25 of their iron and rock. |
| `rocky-rich` | 1 | 373 `rocky` | Those whose iron is of 0.40 or more of their iron and rock. |
| `rocky-below` | 0 | 373 `rocky` | Those whose iron share is under that of the solids of their cloud by more than 0.05 inside the sulfur line. |
| `rocky-own` | 369 | 373 `rocky` | Those whose iron share is within 0.05 of that of the solids of their cloud inside the sulfur line. |
| `rocky-above` | 4 | 373 `rocky` | Those whose iron share is over that of the solids of their cloud by 0.05 or more inside the sulfur line. |
| `young-3` | 45 | 1 985 `stars` | Stars read at under 3 million years. |
| `young-3-gas` | 29 | 45 `young-3` | Those with a disk that holds gas. |
| `young-10` | 32 | 1 985 `stars` | Stars read at from 3 to 10 million years. |
| `young-10-gas` | 7 | 32 `young-10` | Those with a disk that holds gas. |
