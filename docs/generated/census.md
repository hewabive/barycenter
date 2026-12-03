Made by `pnpm census` from `packages/nature/src` 6eeadad7944c929f, by the rows of `packages/nature/census` a3069e8ce59c684a: 1500 systems of the set first (seeds 1 and up).

| Row | Number | Of | What is counted |
| --- | ---: | ---: | --- |
| `systems` | 1 500 |  | Systems made, each read at its own age. |
| `systems-sea` | 138 | 1 500 `systems` | Systems that hold a body counted in `sea`. |
| `bodies` | 24 550 |  | Bodies of those systems, stars, brown dwarfs and remnants among them. |
| `gas` | 2 868 | 24 550 `bodies` | Bodies with iron, rock or ice in them whose gas from the disk presses on what lies under it with 1000 bar or more: gas giants, ice giants and gas dwarfs, hot or not. |
| `solid` | 19 525 | 24 550 `bodies` | Bodies with iron, rock or ice in them that are not in `gas`: planets, moons and lumps. |
| `moons` | 11 560 | 19 525 `solid` | Solid bodies that circle a body with iron, rock or ice in it. |
| `sea` | 145 | 19 525 `solid` | Solid bodies with open water now: those whose class is ocean, sea, eyeball or living world. |
| `ocean` | 63 | 145 `sea` | Those whose class is ocean world. |
| `eyeball` | 0 | 145 `sea` | Those whose class is eyeball world. |
| `sea-m` | 59 | 145 `sea` | Bodies in `sea` that go round a star, brown dwarf or remnant under 3900 K, themselves or with their planet. |
| `sea-k` | 18 | 145 `sea` | Bodies in `sea` that go round a star, brown dwarf or remnant from 3900 to 5300 K, themselves or with their planet. |
| `sea-g` | 8 | 145 `sea` | Bodies in `sea` that go round a star, brown dwarf or remnant from 5300 to 6000 K, themselves or with their planet. |
| `sea-f` | 26 | 145 `sea` | Bodies in `sea` that go round a star, brown dwarf or remnant from 6000 to 7500 K, themselves or with their planet. |
| `sea-hotter` | 34 | 145 `sea` | Bodies in `sea` that go round a star, brown dwarf or remnant of 7500 K or more, themselves or with their planet. |
| `frozen-sea` | 10 | 19 525 `solid` | Solid bodies whose class is frozen sea world. |
| `snowball` | 211 | 19 525 `solid` | Solid bodies whose class is snowball world. |
| `steam` | 667 | 19 525 `solid` | Solid bodies whose class is steam world, steam body or steam lump. |
| `steam-m` | 125 | 667 `steam` | Bodies in `steam` that go round a star, brown dwarf or remnant under 3900 K, themselves or with their planet. |
| `steam-k` | 66 | 667 `steam` | Bodies in `steam` that go round a star, brown dwarf or remnant from 3900 to 5300 K, themselves or with their planet. |
| `steam-g` | 30 | 667 `steam` | Bodies in `steam` that go round a star, brown dwarf or remnant from 5300 to 6000 K, themselves or with their planet. |
| `steam-f` | 147 | 667 `steam` | Bodies in `steam` that go round a star, brown dwarf or remnant from 6000 to 7500 K, themselves or with their planet. |
| `steam-hotter` | 299 | 667 `steam` | Bodies in `steam` that go round a star, brown dwarf or remnant of 7500 K or more, themselves or with their planet. |
| `steam-bar` | 634 | 667 `steam` | Bodies in `steam` under more than 1 bar of air. |
| `steam-mantle` | 178 | 634 `steam-bar` | Those within 1 K of the ground over a mantle of 2000 K (`rockHeatAt`) at the pressure of their air or of their steam alone. |
| `steam-unwalked` | 34 | 634 `steam-bar` | Those whose climate is not followed through a past. |
| `veiled` | 431 | 19 525 `solid` | Solid bodies whose class is veiled world. |
| `lava` | 86 | 19 525 `solid` | Solid bodies whose class is lava world, lava body or lava lump. |
| `ice` | 10 578 | 19 525 `solid` | Solid bodies whose class is ice world, ice body or ice lump. |
| `desert` | 563 | 19 525 `solid` | Solid bodies whose class is desert world, desert body or desert lump. |
| `barren` | 6 834 | 19 525 `solid` | Solid bodies whose class is barren world, barren body or barren lump. |
| `molten-some` | 705 | 19 525 `solid` | Solid bodies with some of their ground molten (`moltenOf` over 0). |
| `molten-half` | 541 | 19 525 `solid` | Solid bodies with half of their ground molten or more. |
| `oxygen-0.2` | 262 | 19 525 `solid` | Solid bodies under more than 0.2 bar of oxygen. |
| `oxygen-1` | 250 | 19 525 `solid` | Solid bodies under more than 1 bar of oxygen. |
| `oxygen-10` | 229 | 19 525 `solid` | Solid bodies under more than 10 bar of oxygen. |
| `oxygen-100` | 186 | 19 525 `solid` | Solid bodies under more than 100 bar of oxygen. |
| `oxygen-1000` | 113 | 19 525 `solid` | Solid bodies under more than 1000 bar of oxygen. |
| `oxygen-10000` | 42 | 19 525 `solid` | Solid bodies under more than 10000 bar of oxygen. |
| `oxygen-0.2-sea` | 1 | 262 `oxygen-0.2` | Those that are in `sea`. |
| `methane-1` | 1 133 | 19 525 `solid` | Solid bodies whose rock gave gas that reduces, holding more than 1 in a million of methane by mole, from their rock and the life in it. |
| `methane-10` | 884 | 19 525 `solid` | Solid bodies whose rock gave gas that reduces, holding more than 10 in a million of methane by mole, from their rock and the life in it. |
| `dioxide-0.1` | 1 428 | 19 525 `solid` | Solid bodies under more than 0.1 bar of carbon dioxide. |
| `thin` | 16 211 | 19 525 `solid` | Solid bodies under less than 10 mbar of air. |
| `thin-100m` | 9 399 | 16 211 `thin` | Those with more than 100 m of water outside their rock, laid over them as ice of 917 kg/m³. |
| `thin-100m-iced` | 9 247 | 9 399 `thin-100m` | Those of them with ice over 0.95 of their face or more. |
| `thin-100m-warm` | 7 | 9 399 `thin-100m` | Those of them whose warmest band is over 273.15 K in the mean of the year. |
| `thin-1km` | 9 318 | 16 211 `thin` | Those with more than 1 km of water outside their rock, laid over them as ice of 917 kg/m³. |
| `thin-1km-iced` | 9 227 | 9 318 `thin-1km` | Those of them with ice over 0.95 of their face or more. |
| `thin-1km-warm` | 3 | 9 318 `thin-1km` | Those of them whose warmest band is over 273.15 K in the mean of the year. |
| `thin-10km` | 8 393 | 16 211 `thin` | Those with more than 10 km of water outside their rock, laid over them as ice of 917 kg/m³. |
| `thin-10km-iced` | 8 377 | 8 393 `thin-10km` | Those of them with ice over 0.95 of their face or more. |
| `thin-10km-warm` | 0 | 8 393 `thin-10km` | Those of them whose warmest band is over 273.15 K in the mean of the year. |
| `walked` | 4 831 | 19 525 `solid` | Solid bodies whose climate is followed through a past of one step or more; that of the others is found at the age read alone. |
| `zone` | 222 | 19 525 `solid` | Solid bodies of 0.1 to 10 Earths with 10^-5 of their mass or more as water outside their rock, between the runaway greenhouse for their mass and the maximum greenhouse of Kopparapu and others (2014) of a star on the main sequence of 2600 to 7200 K. |
| `zone-open` | 77 | 222 `zone` | Those with 10 mbar of air or more and open water, below 330 K. |
| `zone-hot` | 31 | 222 `zone` | Those with 10 mbar of air or more at 330 K or more. |
| `zone-cycling` | 6 | 222 `zone` | Those with 10 mbar of air or more and no open water, below 330 K, whose last step of the past takes turns between frozen and open. |
| `zone-frozen` | 56 | 222 `zone` | Those with 10 mbar of air or more and no open water, below 330 K, that do not cycle. |
| `zone-thin` | 52 | 222 `zone` | Those under less than 10 mbar of air. |
| `braked` | 3 348 | 19 525 `solid` | Solid bodies that circle a star, brown dwarf or remnant and whose spin it has braked to a whole or half number of turns an orbit. |
| `braked-1` | 2 991 | 3 348 `braked` | Those that turn once an orbit. |
| `braked-3:2` | 274 | 3 348 `braked` | Those that turn three times in two orbits. |
| `living` | 166 | 19 525 `solid` | Solid bodies alive at their age. |
| `living-m` | 42 | 166 `living` | Bodies in `living` that go round a star, brown dwarf or remnant under 3900 K, themselves or with their planet. |
| `living-k` | 27 | 166 `living` | Bodies in `living` that go round a star, brown dwarf or remnant from 3900 to 5300 K, themselves or with their planet. |
| `living-g` | 19 | 166 `living` | Bodies in `living` that go round a star, brown dwarf or remnant from 5300 to 6000 K, themselves or with their planet. |
| `living-f` | 43 | 166 `living` | Bodies in `living` that go round a star, brown dwarf or remnant from 6000 to 7500 K, themselves or with their planet. |
| `living-hotter` | 35 | 166 `living` | Bodies in `living` that go round a star, brown dwarf or remnant of 7500 K or more, themselves or with their planet. |
| `living-methane-10` | 162 | 166 `living` | Those holding more than 10 in a million of methane by mole. |
| `living-methane-100` | 128 | 166 `living` | Those holding more than 100 in a million of methane by mole, the least of the Archean. |
| `living-haze-due` | 62 | 166 `living` | Those whose methane is at least a tenth of their carbon dioxide by mole, where haze would form; haze is not made. |
| `living-oxygen` | 2 | 166 `living` | Those whose oxygen is over 10^-5 of the Earth's now, 0.2095 by mole, from life or not. |
| `living-oxygenic` | 40 | 166 `living` | Those whose life makes oxygen at their age. |
| `living-oxygenic-risen` | 2 | 40 `living-oxygenic` | Those whose oxygen is over 10^-5 of the Earth's now. |
| `living-ever` | 279 | 19 525 `solid` | Solid bodies in which life began at least once. |
| `living-again` | 122 | 279 `living-ever` | Those in which it began again after an end. |
| `living-ended-dry` | 59 | 279 `living-ever` | Those not alive at their age whose life last ended as their sea dried away. |
| `living-ended-hot` | 40 | 279 `living-ever` | Those not alive at their age whose life last ended as their coldest band passed 395 K. |
| `window` | 691 | 19 525 `solid` | Solid bodies whose window to life was ever open, by the surface or by vents. |
| `window-surface` | 7 | 691 `window` | Those open by the surface alone. |
| `window-vents` | 581 | 691 `window` | Those open by vents alone. |
| `window-both` | 103 | 691 `window` | Those open by both, at one time or another. |
| `habitable-lifeless` | 89 | 19 525 `solid` | Solid bodies with a billion years or more open to life under 395 K in which life never began. |
| `stars` | 1 985 | 24 550 `bodies` | Bodies born as stars of 0.075 Suns or more, remnants among them. |
| `stars-poor` | 433 | 1 985 `stars` | Those with [Fe/H] under −0.2, the iron of the cloud of their system. |
| `stars-rich` | 210 | 1 985 `stars` | Those with [Fe/H] of +0.2 or more. |
| `stars-prime` | 1 702 | 1 985 `stars` | Those in their prime, on the main sequence. |
| `suns` | 237 | 1 702 `stars-prime` | Those of 0.8 to 1.25 Suns. |
| `suns-giant` | 13 | 237 `suns` | Those with a planet inside 2.5 AU that moves them by more than 20 m/s, seen edge on. |
| `suns-hot` | 1 | 237 `suns` | Those with a planet of 0.1 Jupiters to 13 on an orbit shorter than 10 days. |
| `suns-poor` | 124 | 237 `suns` | Those with [Fe/H] from −0.5 to 0. |
| `suns-rich` | 20 | 237 `suns` | Those with [Fe/H] from +0.25 to +0.5. |
| `suns-fischer` | 11 | 237 `suns` | Those with a planet on an orbit shorter than 4 years that moves them by more than 30 m/s, seen edge on. |
| `suns-fischer-poor` | 6 | 11 `suns-fischer` | Those with [Fe/H] from −0.5 to 0. |
| `suns-fischer-rich` | 1 | 11 `suns-fischer` | Those with [Fe/H] from +0.25 to +0.5. |
| `stars-light` | 568 | 1 702 `stars-prime` | Those of 0.2 to 0.6 Suns. |
| `stars-light-giant` | 29 | 568 `stars-light` | Those with a planet inside 2.5 AU that moves them by more than 20 m/s, seen edge on. |
| `stars-heavy` | 176 | 1 702 `stars-prime` | Those of 1.3 to 1.9 Suns. |
| `stars-heavy-giant` | 6 | 176 `stars-heavy` | Those with a planet inside 2.5 AU that moves them by more than 20 m/s, seen edge on. |
| `stars-surveyed` | 1 272 | 1 702 `stars-prime` | Those of 0.2 to 5 Suns. |
| `stars-surveyed-dwarf` | 30 | 1 272 `stars-surveyed` | Those with a body of 13 to 80 Jupiters from 10 to 100 AU, born as a star or in the disk. |
| `stars-imaging` | 230 | 1 272 `stars-surveyed` | Those of 1.5 to 5 Suns. |
| `stars-imaging-far` | 6 | 230 `stars-imaging` | Those with a planet of 5 to 13 Jupiters from 10 to 100 AU. |
| `fgk` | 527 | 1 702 `stars-prime` | Those from 3900 to 7500 K. |
| `fgk-inner-1` | 142 | 527 `fgk` | Those with one planet of 1 Earth radius or more on orbits shorter than 100 days. |
| `fgk-inner-2` | 47 | 527 `fgk` | Those with two or three planets of 1 Earth radius or more on orbits shorter than 100 days. |
| `fgk-inner-4` | 1 | 527 `fgk` | Those with four or more planets of 1 Earth radius or more on orbits shorter than 100 days. |
| `planets` | 10 785 | 24 550 `bodies` | Bodies with iron, rock or ice in them under 13 Jupiters that circle a star, brown dwarf or remnant. |
| `giants` | 426 | 10 785 `planets` | Planets of 30 to 6000 Earths. |
| `giants-stretch-0` | 214 | 426 `giants` | Those with a stretch from 0 to 0.1. |
| `giants-stretch-0.1` | 149 | 426 `giants` | Those with a stretch from 0.1 to 0.3. |
| `giants-stretch-0.3` | 40 | 426 `giants` | Those with a stretch from 0.3 to 0.5. |
| `giants-stretch-0.5` | 23 | 426 `giants` | Those with a stretch from 0.5 to 1. |
| `giants-sun` | 63 | 426 `giants` | Those that circle a star in `suns`. |
| `giants-sun-0.03` | 1 | 63 `giants-sun` | Those from 0.03 to 0.105 AU. |
| `giants-sun-0.1` | 6 | 63 `giants-sun` | Those from 0.105 to 0.37 AU. |
| `giants-sun-0.4` | 8 | 63 `giants-sun` | Those from 0.37 to 1.3 AU. |
| `giants-sun-1.3` | 21 | 63 `giants-sun` | Those from 1.3 to 4.6 AU. |
| `giants-sun-4.6` | 19 | 63 `giants-sun` | Those from 4.6 to 16 AU. |
| `giants-sun-16` | 7 | 63 `giants-sun` | Those from 16 to 30 AU. |
| `small-fgk` | 255 | 10 785 `planets` | Planets of 1 to 4 Earth radii on orbits of 0.5 to 128 days around a star in `fgk`. |
| `small-fgk-1-0.5` | 22 | 255 `small-fgk` | Those of 1 to 2 Earth radii on orbits of 0.5 to 8 days. |
| `small-fgk-1-8` | 68 | 255 `small-fgk` | Those of 1 to 2 Earth radii on orbits of 8 to 32 days. |
| `small-fgk-1-32` | 128 | 255 `small-fgk` | Those of 1 to 2 Earth radii on orbits of 32 to 128 days. |
| `small-fgk-2-0.5` | 1 | 255 `small-fgk` | Those of 2 to 4 Earth radii on orbits of 0.5 to 8 days. |
| `small-fgk-2-8` | 14 | 255 `small-fgk` | Those of 2 to 4 Earth radii on orbits of 8 to 32 days. |
| `small-fgk-2-32` | 22 | 255 `small-fgk` | Those of 2 to 4 Earth radii on orbits of 32 to 128 days. |
| `pairs` | 512 | 10 785 `planets` | Planets of 1 Earth radius or more on orbits shorter than 100 days with another such planet next inside them around their star: each pair counted by its outer planet. |
| `pairs-ratio-1` | 0 | 512 `pairs` | Those whose period over that of the inner one is from 1 to 1.5. |
| `pairs-ratio-1.5` | 36 | 512 `pairs` | Those whose period over that of the inner one is from 1.5 to 2. |
| `pairs-ratio-2` | 258 | 512 `pairs` | Those whose period over that of the inner one is from 2 to 3. |
| `pairs-ratio-3` | 218 | 512 `pairs` | Those whose period over that of the inner one is from 3 up. |
| `pairs-hill-10` | 71 | 512 `pairs` | Those whose orbits lie under 10 mutual Hill radii apart. |
| `pairs-hill-20` | 196 | 512 `pairs` | Those whose orbits lie 10 to 20 mutual Hill radii apart. |
| `pairs-hill-wide` | 245 | 512 `pairs` | Those whose orbits lie 20 or more mutual Hill radii apart. |
| `pairs-like` | 276 | 512 `pairs` | Those whose outer planet is under 1.14 times as wide as the inner one. |
| `pairs-larger` | 305 | 512 `pairs` | Those whose outer planet is the larger. |
| `inner-many` | 905 | 10 785 `planets` | Planets of 1 Earth radius or more on orbits shorter than 100 days with another such planet around their star. |
| `inner-many-round` | 725 | 905 `inner-many` | Those with a stretch under 0.05. |
| `inner-many-stretched` | 93 | 905 `inner-many` | Those with a stretch of 0.1 or more. |
| `rocky` | 1 691 | 10 785 `planets` | Planets of 0.5 to 10 Earths with no gas from the disk and under 0.05 of ice. |
| `rocky-poor` | 675 | 1 691 `rocky` | Those whose iron is under 0.25 of their iron and rock. |
| `rocky-rich` | 104 | 1 691 `rocky` | Those whose iron is of 0.40 or more of their iron and rock. |
| `young-3` | 45 | 1 985 `stars` | Stars read at under 3 million years. |
| `young-3-gas` | 28 | 45 `young-3` | Those with a disk that holds gas. |
| `young-10` | 32 | 1 985 `stars` | Stars read at from 3 to 10 million years. |
| `young-10-gas` | 5 | 32 `young-10` | Those with a disk that holds gas. |
