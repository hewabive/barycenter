Made by `pnpm census` from `packages/nature/src` 9b908bfa7ca68df7, by the rows of `packages/nature/census` 731ce27e2385a69a: 1500 systems of the set first (seeds 1 and up).

| Row | Number | Of | What is counted |
| --- | ---: | ---: | --- |
| `systems` | 1 500 |  | Systems made, each read at its own age. |
| `systems-sea` | 140 | 1 500 `systems` | Systems that hold a body counted in `sea`. |
| `bodies` | 24 559 |  | Bodies of those systems, stars, brown dwarfs and remnants among them. |
| `gas` | 2 866 | 24 559 `bodies` | Bodies with iron, rock or ice in them whose gas from the disk presses on what lies under it with 1000 bar or more: gas giants, ice giants and gas dwarfs, hot or not. |
| `solid` | 19 536 | 24 559 `bodies` | Bodies with iron, rock or ice in them that are not in `gas`: planets, moons and lumps. |
| `moons` | 11 571 | 19 536 `solid` | Solid bodies that circle a body with iron, rock or ice in it. |
| `sea` | 150 | 19 536 `solid` | Solid bodies with open water now: those whose class is ocean, sea, eyeball or living world. |
| `ocean` | 68 | 150 `sea` | Those whose class is ocean world. |
| `eyeball` | 1 | 150 `sea` | Those whose class is eyeball world. |
| `sea-m` | 60 | 150 `sea` | Bodies in `sea` that go round a star, brown dwarf or remnant under 3900 K, themselves or with their planet. |
| `sea-k` | 18 | 150 `sea` | Bodies in `sea` that go round a star, brown dwarf or remnant from 3900 to 5300 K, themselves or with their planet. |
| `sea-g` | 13 | 150 `sea` | Bodies in `sea` that go round a star, brown dwarf or remnant from 5300 to 6000 K, themselves or with their planet. |
| `sea-f` | 30 | 150 `sea` | Bodies in `sea` that go round a star, brown dwarf or remnant from 6000 to 7500 K, themselves or with their planet. |
| `sea-hotter` | 29 | 150 `sea` | Bodies in `sea` that go round a star, brown dwarf or remnant of 7500 K or more, themselves or with their planet. |
| `frozen-sea` | 8 | 19 536 `solid` | Solid bodies whose class is frozen sea world. |
| `snowball` | 219 | 19 536 `solid` | Solid bodies whose class is snowball world. |
| `steam` | 636 | 19 536 `solid` | Solid bodies whose class is steam world, steam body or steam lump. |
| `steam-m` | 125 | 636 `steam` | Bodies in `steam` that go round a star, brown dwarf or remnant under 3900 K, themselves or with their planet. |
| `steam-k` | 66 | 636 `steam` | Bodies in `steam` that go round a star, brown dwarf or remnant from 3900 to 5300 K, themselves or with their planet. |
| `steam-g` | 27 | 636 `steam` | Bodies in `steam` that go round a star, brown dwarf or remnant from 5300 to 6000 K, themselves or with their planet. |
| `steam-f` | 144 | 636 `steam` | Bodies in `steam` that go round a star, brown dwarf or remnant from 6000 to 7500 K, themselves or with their planet. |
| `steam-hotter` | 274 | 636 `steam` | Bodies in `steam` that go round a star, brown dwarf or remnant of 7500 K or more, themselves or with their planet. |
| `steam-bar` | 608 | 636 `steam` | Bodies in `steam` under more than 1 bar of air. |
| `steam-mantle` | 174 | 608 `steam-bar` | Those within 1 K of the ground over a mantle of 2000 K (`rockHeatAt`) at the pressure of their air or of their steam alone. |
| `steam-unwalked` | 34 | 608 `steam-bar` | Those whose climate is not followed through a past. |
| `veiled` | 450 | 19 536 `solid` | Solid bodies whose class is veiled world. |
| `lava` | 84 | 19 536 `solid` | Solid bodies whose class is lava world, lava body or lava lump. |
| `ice` | 10 605 | 19 536 `solid` | Solid bodies whose class is ice world, ice body or ice lump. |
| `desert` | 545 | 19 536 `solid` | Solid bodies whose class is desert world, desert body or desert lump. |
| `barren` | 6 839 | 19 536 `solid` | Solid bodies whose class is barren world, barren body or barren lump. |
| `molten-some` | 683 | 19 536 `solid` | Solid bodies with some of their ground molten (`moltenOf` over 0). |
| `molten-half` | 530 | 19 536 `solid` | Solid bodies with half of their ground molten or more. |
| `oxygen-0.2` | 277 | 19 536 `solid` | Solid bodies under more than 0.2 bar of oxygen. |
| `oxygen-1` | 266 | 19 536 `solid` | Solid bodies under more than 1 bar of oxygen. |
| `oxygen-10` | 241 | 19 536 `solid` | Solid bodies under more than 10 bar of oxygen. |
| `oxygen-100` | 188 | 19 536 `solid` | Solid bodies under more than 100 bar of oxygen. |
| `oxygen-1000` | 117 | 19 536 `solid` | Solid bodies under more than 1000 bar of oxygen. |
| `oxygen-10000` | 42 | 19 536 `solid` | Solid bodies under more than 10000 bar of oxygen. |
| `oxygen-0.2-sea` | 4 | 277 `oxygen-0.2` | Those that are in `sea`. |
| `methane-1` | 1 137 | 19 536 `solid` | Solid bodies whose rock gave gas that reduces, holding more than 1 in a million of methane by mole, from their rock and the life in it. |
| `methane-10` | 898 | 19 536 `solid` | Solid bodies whose rock gave gas that reduces, holding more than 10 in a million of methane by mole, from their rock and the life in it. |
| `dioxide-0.1` | 1 422 | 19 536 `solid` | Solid bodies under more than 0.1 bar of carbon dioxide. |
| `thin` | 16 231 | 19 536 `solid` | Solid bodies under less than 10 mbar of air. |
| `thin-100m` | 9 426 | 16 231 `thin` | Those with more than 100 m of water outside their rock, laid over them as ice of 917 kg/m³. |
| `thin-100m-iced` | 9 276 | 9 426 `thin-100m` | Those of them with ice over 0.95 of their face or more. |
| `thin-100m-warm` | 8 | 9 426 `thin-100m` | Those of them whose warmest band is over 273.15 K in the mean of the year. |
| `thin-1km` | 9 347 | 16 231 `thin` | Those with more than 1 km of water outside their rock, laid over them as ice of 917 kg/m³. |
| `thin-1km-iced` | 9 257 | 9 347 `thin-1km` | Those of them with ice over 0.95 of their face or more. |
| `thin-1km-warm` | 4 | 9 347 `thin-1km` | Those of them whose warmest band is over 273.15 K in the mean of the year. |
| `thin-10km` | 8 415 | 16 231 `thin` | Those with more than 10 km of water outside their rock, laid over them as ice of 917 kg/m³. |
| `thin-10km-iced` | 8 401 | 8 415 `thin-10km` | Those of them with ice over 0.95 of their face or more. |
| `thin-10km-warm` | 0 | 8 415 `thin-10km` | Those of them whose warmest band is over 273.15 K in the mean of the year. |
| `walked` | 4 836 | 19 536 `solid` | Solid bodies whose climate is followed through a past of one step or more; that of the others is found at the age read alone. |
| `zone` | 225 | 19 536 `solid` | Solid bodies of 0.1 to 10 Earths with 10^-5 of their mass or more as water outside their rock, between the runaway greenhouse for their mass and the maximum greenhouse of Kopparapu and others (2014) of a star on the main sequence of 2600 to 7200 K. |
| `zone-open` | 77 | 225 `zone` | Those with 10 mbar of air or more and open water, below 330 K. |
| `zone-hot` | 36 | 225 `zone` | Those with 10 mbar of air or more at 330 K or more. |
| `zone-cycling` | 8 | 225 `zone` | Those with 10 mbar of air or more and no open water, below 330 K, whose last step of the past takes turns between frozen and open. |
| `zone-frozen` | 54 | 225 `zone` | Those with 10 mbar of air or more and no open water, below 330 K, that do not cycle. |
| `zone-thin` | 50 | 225 `zone` | Those under less than 10 mbar of air. |
| `braked` | 3 354 | 19 536 `solid` | Solid bodies that circle a star, brown dwarf or remnant and whose spin it has braked to a whole or half number of turns an orbit. |
| `braked-1` | 2 996 | 3 354 `braked` | Those that turn once an orbit. |
| `braked-3:2` | 275 | 3 354 `braked` | Those that turn three times in two orbits. |
| `living` | 164 | 19 536 `solid` | Solid bodies alive at their age. |
| `living-m` | 40 | 164 `living` | Bodies in `living` that go round a star, brown dwarf or remnant under 3900 K, themselves or with their planet. |
| `living-k` | 27 | 164 `living` | Bodies in `living` that go round a star, brown dwarf or remnant from 3900 to 5300 K, themselves or with their planet. |
| `living-g` | 16 | 164 `living` | Bodies in `living` that go round a star, brown dwarf or remnant from 5300 to 6000 K, themselves or with their planet. |
| `living-f` | 48 | 164 `living` | Bodies in `living` that go round a star, brown dwarf or remnant from 6000 to 7500 K, themselves or with their planet. |
| `living-hotter` | 33 | 164 `living` | Bodies in `living` that go round a star, brown dwarf or remnant of 7500 K or more, themselves or with their planet. |
| `living-methane-10` | 162 | 164 `living` | Those holding more than 10 in a million of methane by mole. |
| `living-methane-100` | 130 | 164 `living` | Those holding more than 100 in a million of methane by mole, the least of the Archean. |
| `living-haze-due` | 57 | 164 `living` | Those whose methane is at least a tenth of their carbon dioxide by mole, where haze would form; haze is not made. |
| `living-oxygen` | 0 | 164 `living` | Those whose oxygen is over 10^-5 of the Earth's now, 0.2095 by mole, from life or not. |
| `living-oxygenic` | 36 | 164 `living` | Those whose life makes oxygen at their age. |
| `living-oxygenic-risen` | 0 | 36 `living-oxygenic` | Those whose oxygen is over 10^-5 of the Earth's now. |
| `living-ever` | 276 | 19 536 `solid` | Solid bodies in which life began at least once. |
| `living-again` | 125 | 276 `living-ever` | Those in which it began again after an end. |
| `living-ended-dry` | 52 | 276 `living-ever` | Those not alive at their age whose life last ended as their sea dried away. |
| `living-ended-hot` | 44 | 276 `living-ever` | Those not alive at their age whose life last ended as their coldest band passed 395 K. |
| `window` | 692 | 19 536 `solid` | Solid bodies whose window to life was ever open, by the surface or by vents. |
| `window-surface` | 4 | 692 `window` | Those open by the surface alone. |
| `window-vents` | 586 | 692 `window` | Those open by vents alone. |
| `window-both` | 102 | 692 `window` | Those open by both, at one time or another. |
| `habitable-lifeless` | 90 | 19 536 `solid` | Solid bodies with a billion years or more open to life under 395 K in which life never began. |
| `stars` | 1 985 | 24 559 `bodies` | Bodies born as stars of 0.075 Suns or more, remnants among them. |
| `stars-poor` | 0 | 1 985 `stars` | Those with [Fe/H] under −0.2; the generator gives every star the metals of the Sun, [Fe/H] 0. |
| `stars-rich` | 0 | 1 985 `stars` | Those with [Fe/H] of +0.2 or more. |
| `stars-prime` | 1 699 | 1 985 `stars` | Those in their prime, on the main sequence. |
| `suns` | 235 | 1 699 `stars-prime` | Those of 0.8 to 1.25 Suns. |
| `suns-giant` | 13 | 235 `suns` | Those with a planet inside 2.5 AU that moves them by more than 20 m/s, seen edge on. |
| `suns-hot` | 1 | 235 `suns` | Those with a planet of 0.1 Jupiters to 13 on an orbit shorter than 10 days. |
| `suns-poor` | 0 | 235 `suns` | Those with [Fe/H] from −0.5 to 0. |
| `suns-rich` | 0 | 235 `suns` | Those with [Fe/H] from +0.25 to +0.5. |
| `suns-fischer` | 11 | 235 `suns` | Those with a planet on an orbit shorter than 4 years that moves them by more than 30 m/s, seen edge on. |
| `suns-fischer-poor` | 0 | 11 `suns-fischer` | Those with [Fe/H] from −0.5 to 0. |
| `suns-fischer-rich` | 0 | 11 `suns-fischer` | Those with [Fe/H] from +0.25 to +0.5. |
| `stars-light` | 568 | 1 699 `stars-prime` | Those of 0.2 to 0.6 Suns. |
| `stars-light-giant` | 29 | 568 `stars-light` | Those with a planet inside 2.5 AU that moves them by more than 20 m/s, seen edge on. |
| `stars-heavy` | 176 | 1 699 `stars-prime` | Those of 1.3 to 1.9 Suns. |
| `stars-heavy-giant` | 6 | 176 `stars-heavy` | Those with a planet inside 2.5 AU that moves them by more than 20 m/s, seen edge on. |
| `stars-surveyed` | 1 269 | 1 699 `stars-prime` | Those of 0.2 to 5 Suns. |
| `stars-surveyed-dwarf` | 30 | 1 269 `stars-surveyed` | Those with a body of 13 to 80 Jupiters from 10 to 100 AU, born as a star or in the disk. |
| `stars-imaging` | 229 | 1 269 `stars-surveyed` | Those of 1.5 to 5 Suns. |
| `stars-imaging-far` | 6 | 229 `stars-imaging` | Those with a planet of 5 to 13 Jupiters from 10 to 100 AU. |
| `fgk` | 541 | 1 699 `stars-prime` | Those from 3900 to 7500 K. |
| `fgk-inner-1` | 139 | 541 `fgk` | Those with one planet of 1 Earth radius or more on orbits shorter than 100 days. |
| `fgk-inner-2` | 47 | 541 `fgk` | Those with two or three planets of 1 Earth radius or more on orbits shorter than 100 days. |
| `fgk-inner-4` | 1 | 541 `fgk` | Those with four or more planets of 1 Earth radius or more on orbits shorter than 100 days. |
| `planets` | 10 783 | 24 559 `bodies` | Bodies with iron, rock or ice in them under 13 Jupiters that circle a star, brown dwarf or remnant. |
| `giants` | 424 | 10 783 `planets` | Planets of 30 to 6000 Earths. |
| `giants-stretch-0` | 213 | 424 `giants` | Those with a stretch from 0 to 0.1. |
| `giants-stretch-0.1` | 146 | 424 `giants` | Those with a stretch from 0.1 to 0.3. |
| `giants-stretch-0.3` | 41 | 424 `giants` | Those with a stretch from 0.3 to 0.5. |
| `giants-stretch-0.5` | 24 | 424 `giants` | Those with a stretch from 0.5 to 1. |
| `giants-sun` | 62 | 424 `giants` | Those that circle a star in `suns`. |
| `giants-sun-0.03` | 1 | 62 `giants-sun` | Those from 0.03 to 0.105 AU. |
| `giants-sun-0.1` | 6 | 62 `giants-sun` | Those from 0.105 to 0.37 AU. |
| `giants-sun-0.4` | 8 | 62 `giants-sun` | Those from 0.37 to 1.3 AU. |
| `giants-sun-1.3` | 20 | 62 `giants-sun` | Those from 1.3 to 4.6 AU. |
| `giants-sun-4.6` | 19 | 62 `giants-sun` | Those from 4.6 to 16 AU. |
| `giants-sun-16` | 7 | 62 `giants-sun` | Those from 16 to 30 AU. |
| `small-fgk` | 251 | 10 783 `planets` | Planets of 1 to 4 Earth radii on orbits of 0.5 to 128 days around a star in `fgk`. |
| `small-fgk-1-0.5` | 19 | 251 `small-fgk` | Those of 1 to 2 Earth radii on orbits of 0.5 to 8 days. |
| `small-fgk-1-8` | 64 | 251 `small-fgk` | Those of 1 to 2 Earth radii on orbits of 8 to 32 days. |
| `small-fgk-1-32` | 133 | 251 `small-fgk` | Those of 1 to 2 Earth radii on orbits of 32 to 128 days. |
| `small-fgk-2-0.5` | 0 | 251 `small-fgk` | Those of 2 to 4 Earth radii on orbits of 0.5 to 8 days. |
| `small-fgk-2-8` | 13 | 251 `small-fgk` | Those of 2 to 4 Earth radii on orbits of 8 to 32 days. |
| `small-fgk-2-32` | 22 | 251 `small-fgk` | Those of 2 to 4 Earth radii on orbits of 32 to 128 days. |
| `pairs` | 512 | 10 783 `planets` | Planets of 1 Earth radius or more on orbits shorter than 100 days with another such planet next inside them around their star: each pair counted by its outer planet. |
| `pairs-ratio-1` | 0 | 512 `pairs` | Those whose period over that of the inner one is from 1 to 1.5. |
| `pairs-ratio-1.5` | 36 | 512 `pairs` | Those whose period over that of the inner one is from 1.5 to 2. |
| `pairs-ratio-2` | 258 | 512 `pairs` | Those whose period over that of the inner one is from 2 to 3. |
| `pairs-ratio-3` | 218 | 512 `pairs` | Those whose period over that of the inner one is from 3 up. |
| `pairs-hill-10` | 71 | 512 `pairs` | Those whose orbits lie under 10 mutual Hill radii apart. |
| `pairs-hill-20` | 196 | 512 `pairs` | Those whose orbits lie 10 to 20 mutual Hill radii apart. |
| `pairs-hill-wide` | 245 | 512 `pairs` | Those whose orbits lie 20 or more mutual Hill radii apart. |
| `pairs-like` | 276 | 512 `pairs` | Those whose outer planet is under 1.14 times as wide as the inner one. |
| `pairs-larger` | 307 | 512 `pairs` | Those whose outer planet is the larger. |
| `inner-many` | 905 | 10 783 `planets` | Planets of 1 Earth radius or more on orbits shorter than 100 days with another such planet around their star. |
| `inner-many-round` | 726 | 905 `inner-many` | Those with a stretch under 0.05. |
| `inner-many-stretched` | 91 | 905 `inner-many` | Those with a stretch of 0.1 or more. |
| `rocky` | 1 689 | 10 783 `planets` | Planets of 0.5 to 10 Earths with no gas from the disk and under 0.05 of ice. |
| `rocky-poor` | 678 | 1 689 `rocky` | Those whose iron is under 0.25 of their iron and rock. |
| `rocky-rich` | 104 | 1 689 `rocky` | Those whose iron is of 0.40 or more of their iron and rock. |
| `young-3` | 45 | 1 985 `stars` | Stars read at under 3 million years. |
| `young-3-gas` | 28 | 45 `young-3` | Those with a disk that holds gas. |
| `young-10` | 32 | 1 985 `stars` | Stars read at from 3 to 10 million years. |
| `young-10-gas` | 5 | 32 `young-10` | Those with a disk that holds gas. |
