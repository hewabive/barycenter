Made by `pnpm census` from `packages/nature/src` 8cf6859fb0dbba5d, by the rows of `packages/nature/census` d2e38d249bd56766: 1500 systems of the set first (seeds 1 and up).

| Row | Number | Of | What is counted |
| --- | ---: | ---: | --- |
| `systems` | 1 500 |  | Systems made, each read at its own age. |
| `systems-sea` | 144 | 1 500 `systems` | Systems that hold a body counted in `sea`. |
| `bodies` | 24 520 |  | Bodies of those systems, stars, brown dwarfs and remnants among them. |
| `gas` | 2 866 | 24 520 `bodies` | Bodies with iron, rock or ice in them whose gas from the disk presses on what lies under it with 1000 bar or more: gas giants, ice giants and gas dwarfs, hot or not. |
| `solid` | 19 497 | 24 520 `bodies` | Bodies with iron, rock or ice in them that are not in `gas`: planets, moons and lumps. |
| `moons` | 11 528 | 19 497 `solid` | Solid bodies that circle a body with iron, rock or ice in it. |
| `sea` | 152 | 19 497 `solid` | Solid bodies with open water now: those whose class is ocean, sea, eyeball or living world. |
| `ocean` | 67 | 152 `sea` | Those whose class is ocean world. |
| `eyeball` | 0 | 152 `sea` | Those whose class is eyeball world. |
| `sea-m` | 59 | 152 `sea` | Bodies in `sea` that go round a star, brown dwarf or remnant under 3900 K, themselves or with their planet. |
| `sea-k` | 20 | 152 `sea` | Bodies in `sea` that go round a star, brown dwarf or remnant from 3900 to 5300 K, themselves or with their planet. |
| `sea-g` | 10 | 152 `sea` | Bodies in `sea` that go round a star, brown dwarf or remnant from 5300 to 6000 K, themselves or with their planet. |
| `sea-f` | 28 | 152 `sea` | Bodies in `sea` that go round a star, brown dwarf or remnant from 6000 to 7500 K, themselves or with their planet. |
| `sea-hotter` | 35 | 152 `sea` | Bodies in `sea` that go round a star, brown dwarf or remnant of 7500 K or more, themselves or with their planet. |
| `frozen-sea` | 9 | 19 497 `solid` | Solid bodies whose class is frozen sea world. |
| `snowball` | 207 | 19 497 `solid` | Solid bodies whose class is snowball world. |
| `steam` | 654 | 19 497 `solid` | Solid bodies whose class is steam world, steam body or steam lump. |
| `steam-m` | 121 | 654 `steam` | Bodies in `steam` that go round a star, brown dwarf or remnant under 3900 K, themselves or with their planet. |
| `steam-k` | 66 | 654 `steam` | Bodies in `steam` that go round a star, brown dwarf or remnant from 3900 to 5300 K, themselves or with their planet. |
| `steam-g` | 28 | 654 `steam` | Bodies in `steam` that go round a star, brown dwarf or remnant from 5300 to 6000 K, themselves or with their planet. |
| `steam-f` | 144 | 654 `steam` | Bodies in `steam` that go round a star, brown dwarf or remnant from 6000 to 7500 K, themselves or with their planet. |
| `steam-hotter` | 295 | 654 `steam` | Bodies in `steam` that go round a star, brown dwarf or remnant of 7500 K or more, themselves or with their planet. |
| `steam-bar` | 620 | 654 `steam` | Bodies in `steam` under more than 1 bar of air. |
| `steam-mantle` | 178 | 620 `steam-bar` | Those within 1 K of the ground over a mantle of 2000 K (`rockHeatAt`) at the pressure of their air or of their steam alone. |
| `steam-unwalked` | 37 | 620 `steam-bar` | Those whose climate is not followed through a past. |
| `veiled` | 444 | 19 497 `solid` | Solid bodies whose class is veiled world. |
| `lava` | 85 | 19 497 `solid` | Solid bodies whose class is lava world, lava body or lava lump. |
| `ice` | 10 336 | 19 497 `solid` | Solid bodies whose class is ice world, ice body or ice lump. |
| `desert` | 559 | 19 497 `solid` | Solid bodies whose class is desert world, desert body or desert lump. |
| `barren` | 7 051 | 19 497 `solid` | Solid bodies whose class is barren world, barren body or barren lump. |
| `molten-some` | 686 | 19 497 `solid` | Solid bodies with some of their ground molten (`moltenOf` over 0). |
| `molten-half` | 538 | 19 497 `solid` | Solid bodies with half of their ground molten or more. |
| `oxygen-0.2` | 262 | 19 497 `solid` | Solid bodies under more than 0.2 bar of oxygen. |
| `oxygen-1` | 247 | 19 497 `solid` | Solid bodies under more than 1 bar of oxygen. |
| `oxygen-10` | 228 | 19 497 `solid` | Solid bodies under more than 10 bar of oxygen. |
| `oxygen-100` | 188 | 19 497 `solid` | Solid bodies under more than 100 bar of oxygen. |
| `oxygen-1000` | 120 | 19 497 `solid` | Solid bodies under more than 1000 bar of oxygen. |
| `oxygen-10000` | 45 | 19 497 `solid` | Solid bodies under more than 10000 bar of oxygen. |
| `oxygen-0.2-sea` | 3 | 262 `oxygen-0.2` | Those that are in `sea`. |
| `methane-1` | 1 129 | 19 497 `solid` | Solid bodies whose rock gave gas that reduces, holding more than 1 in a million of methane by mole, from their rock and the life in it. |
| `methane-10` | 877 | 19 497 `solid` | Solid bodies whose rock gave gas that reduces, holding more than 10 in a million of methane by mole, from their rock and the life in it. |
| `dioxide-0.1` | 1 446 | 19 497 `solid` | Solid bodies under more than 0.1 bar of carbon dioxide. |
| `thin` | 16 176 | 19 497 `solid` | Solid bodies under less than 10 mbar of air. |
| `thin-100m` | 9 146 | 16 176 `thin` | Those with more than 100 m of water outside their rock, laid over them as ice of 917 kg/m³. |
| `thin-100m-iced` | 8 999 | 9 146 `thin-100m` | Those of them with ice over 0.95 of their face or more. |
| `thin-100m-warm` | 8 | 9 146 `thin-100m` | Those of them whose warmest band is over 273.15 K in the mean of the year. |
| `thin-1km` | 9 074 | 16 176 `thin` | Those with more than 1 km of water outside their rock, laid over them as ice of 917 kg/m³. |
| `thin-1km-iced` | 8 984 | 9 074 `thin-1km` | Those of them with ice over 0.95 of their face or more. |
| `thin-1km-warm` | 5 | 9 074 `thin-1km` | Those of them whose warmest band is over 273.15 K in the mean of the year. |
| `thin-10km` | 8 146 | 16 176 `thin` | Those with more than 10 km of water outside their rock, laid over them as ice of 917 kg/m³. |
| `thin-10km-iced` | 8 130 | 8 146 `thin-10km` | Those of them with ice over 0.95 of their face or more. |
| `thin-10km-warm` | 0 | 8 146 `thin-10km` | Those of them whose warmest band is over 273.15 K in the mean of the year. |
| `walked` | 4 823 | 19 497 `solid` | Solid bodies whose climate is followed through a past of one step or more; that of the others is found at the age read alone. |
| `zone` | 224 | 19 497 `solid` | Solid bodies of 0.1 to 10 Earths with 10^-5 of their mass or more as water outside their rock, between the runaway greenhouse for their mass and the maximum greenhouse of Kopparapu and others (2014) of a star on the main sequence of 2600 to 7200 K. |
| `zone-open` | 80 | 224 `zone` | Those with 10 mbar of air or more and open water, below 330 K. |
| `zone-hot` | 32 | 224 `zone` | Those with 10 mbar of air or more at 330 K or more. |
| `zone-cycling` | 6 | 224 `zone` | Those with 10 mbar of air or more and no open water, below 330 K, whose last step of the past takes turns between frozen and open. |
| `zone-frozen` | 55 | 224 `zone` | Those with 10 mbar of air or more and no open water, below 330 K, that do not cycle. |
| `zone-thin` | 51 | 224 `zone` | Those under less than 10 mbar of air. |
| `braked` | 3 353 | 19 497 `solid` | Solid bodies that circle a star, brown dwarf or remnant and whose spin it has braked to a whole or half number of turns an orbit. |
| `braked-1` | 2 997 | 3 353 `braked` | Those that turn once an orbit. |
| `braked-3:2` | 271 | 3 353 `braked` | Those that turn three times in two orbits. |
| `living` | 162 | 19 497 `solid` | Solid bodies alive at their age. |
| `living-m` | 41 | 162 `living` | Bodies in `living` that go round a star, brown dwarf or remnant under 3900 K, themselves or with their planet. |
| `living-k` | 25 | 162 `living` | Bodies in `living` that go round a star, brown dwarf or remnant from 3900 to 5300 K, themselves or with their planet. |
| `living-g` | 18 | 162 `living` | Bodies in `living` that go round a star, brown dwarf or remnant from 5300 to 6000 K, themselves or with their planet. |
| `living-f` | 42 | 162 `living` | Bodies in `living` that go round a star, brown dwarf or remnant from 6000 to 7500 K, themselves or with their planet. |
| `living-hotter` | 36 | 162 `living` | Bodies in `living` that go round a star, brown dwarf or remnant of 7500 K or more, themselves or with their planet. |
| `living-methane-10` | 159 | 162 `living` | Those holding more than 10 in a million of methane by mole. |
| `living-methane-100` | 125 | 162 `living` | Those holding more than 100 in a million of methane by mole, the least of the Archean. |
| `living-haze-due` | 63 | 162 `living` | Those whose methane is at least a tenth of their carbon dioxide by mole, where haze would form; haze is not made. |
| `living-oxygen` | 2 | 162 `living` | Those whose oxygen is over 10^-5 of the Earth's now, 0.2095 by mole, from life or not. |
| `living-oxygenic` | 38 | 162 `living` | Those whose life makes oxygen at their age. |
| `living-oxygenic-risen` | 2 | 38 `living-oxygenic` | Those whose oxygen is over 10^-5 of the Earth's now. |
| `living-ever` | 274 | 19 497 `solid` | Solid bodies in which life began at least once. |
| `living-again` | 122 | 274 `living-ever` | Those in which it began again after an end. |
| `living-ended-dry` | 60 | 274 `living-ever` | Those not alive at their age whose life last ended as their sea dried away. |
| `living-ended-hot` | 35 | 274 `living-ever` | Those not alive at their age whose life last ended as their coldest band passed 395 K. |
| `window` | 693 | 19 497 `solid` | Solid bodies whose window to life was ever open, by the surface or by vents. |
| `window-surface` | 9 | 693 `window` | Those open by the surface alone. |
| `window-vents` | 583 | 693 `window` | Those open by vents alone. |
| `window-both` | 101 | 693 `window` | Those open by both, at one time or another. |
| `habitable-lifeless` | 91 | 19 497 `solid` | Solid bodies with a billion years or more open to life under 395 K in which life never began. |
| `stars` | 1 985 | 24 520 `bodies` | Bodies born as stars of 0.075 Suns or more, remnants among them. |
| `stars-poor` | 433 | 1 985 `stars` | Those with [Fe/H] under −0.2, the iron of the cloud of their system. |
| `stars-rich` | 210 | 1 985 `stars` | Those with [Fe/H] of +0.2 or more. |
| `stars-prime` | 1 702 | 1 985 `stars` | Those in their prime, on the main sequence. |
| `suns` | 237 | 1 702 `stars-prime` | Those of 0.8 to 1.25 Suns. |
| `suns-giant` | 13 | 237 `suns` | Those with a planet inside 2.5 AU that moves them by more than 20 m/s, seen edge on. |
| `suns-hot` | 1 | 237 `suns` | Those with a planet of 0.1 Jupiters to 13 on an orbit shorter than 10 days. |
| `suns-poor` | 124 | 237 `suns` | Those with [Fe/H] from −0.5 to 0. |
| `suns-rich` | 20 | 237 `suns` | Those with [Fe/H] from +0.25 to +0.5. |
| `suns-fischer` | 10 | 237 `suns` | Those with a planet on an orbit shorter than 4 years that moves them by more than 30 m/s, seen edge on. |
| `suns-fischer-poor` | 5 | 10 `suns-fischer` | Those with [Fe/H] from −0.5 to 0. |
| `suns-fischer-rich` | 1 | 10 `suns-fischer` | Those with [Fe/H] from +0.25 to +0.5. |
| `stars-light` | 568 | 1 702 `stars-prime` | Those of 0.2 to 0.6 Suns. |
| `stars-light-giant` | 29 | 568 `stars-light` | Those with a planet inside 2.5 AU that moves them by more than 20 m/s, seen edge on. |
| `stars-heavy` | 176 | 1 702 `stars-prime` | Those of 1.3 to 1.9 Suns. |
| `stars-heavy-giant` | 6 | 176 `stars-heavy` | Those with a planet inside 2.5 AU that moves them by more than 20 m/s, seen edge on. |
| `stars-surveyed` | 1 272 | 1 702 `stars-prime` | Those of 0.2 to 5 Suns. |
| `stars-surveyed-dwarf` | 30 | 1 272 `stars-surveyed` | Those with a body of 13 to 80 Jupiters from 10 to 100 AU, born as a star or in the disk. |
| `stars-imaging` | 230 | 1 272 `stars-surveyed` | Those of 1.5 to 5 Suns. |
| `stars-imaging-far` | 6 | 230 `stars-imaging` | Those with a planet of 5 to 13 Jupiters from 10 to 100 AU. |
| `fgk` | 527 | 1 702 `stars-prime` | Those from 3900 to 7500 K. |
| `fgk-inner-1` | 140 | 527 `fgk` | Those with one planet of 1 Earth radius or more on orbits shorter than 100 days. |
| `fgk-inner-2` | 46 | 527 `fgk` | Those with two or three planets of 1 Earth radius or more on orbits shorter than 100 days. |
| `fgk-inner-4` | 1 | 527 `fgk` | Those with four or more planets of 1 Earth radius or more on orbits shorter than 100 days. |
| `planets` | 10 788 | 24 520 `bodies` | Bodies with iron, rock or ice in them under 13 Jupiters that circle a star, brown dwarf or remnant. |
| `giants` | 421 | 10 788 `planets` | Planets of 30 to 6000 Earths. |
| `giants-stretch-0` | 212 | 421 `giants` | Those with a stretch from 0 to 0.1. |
| `giants-stretch-0.1` | 146 | 421 `giants` | Those with a stretch from 0.1 to 0.3. |
| `giants-stretch-0.3` | 41 | 421 `giants` | Those with a stretch from 0.3 to 0.5. |
| `giants-stretch-0.5` | 22 | 421 `giants` | Those with a stretch from 0.5 to 1. |
| `giants-sun` | 64 | 421 `giants` | Those that circle a star in `suns`. |
| `giants-sun-0.03` | 1 | 64 `giants-sun` | Those from 0.03 to 0.105 AU. |
| `giants-sun-0.1` | 5 | 64 `giants-sun` | Those from 0.105 to 0.37 AU. |
| `giants-sun-0.4` | 9 | 64 `giants-sun` | Those from 0.37 to 1.3 AU. |
| `giants-sun-1.3` | 22 | 64 `giants-sun` | Those from 1.3 to 4.6 AU. |
| `giants-sun-4.6` | 20 | 64 `giants-sun` | Those from 4.6 to 16 AU. |
| `giants-sun-16` | 6 | 64 `giants-sun` | Those from 16 to 30 AU. |
| `small-fgk` | 252 | 10 788 `planets` | Planets of 1 to 4 Earth radii on orbits of 0.5 to 128 days around a star in `fgk`. |
| `small-fgk-1-0.5` | 22 | 252 `small-fgk` | Those of 1 to 2 Earth radii on orbits of 0.5 to 8 days. |
| `small-fgk-1-8` | 66 | 252 `small-fgk` | Those of 1 to 2 Earth radii on orbits of 8 to 32 days. |
| `small-fgk-1-32` | 127 | 252 `small-fgk` | Those of 1 to 2 Earth radii on orbits of 32 to 128 days. |
| `small-fgk-2-0.5` | 0 | 252 `small-fgk` | Those of 2 to 4 Earth radii on orbits of 0.5 to 8 days. |
| `small-fgk-2-8` | 13 | 252 `small-fgk` | Those of 2 to 4 Earth radii on orbits of 8 to 32 days. |
| `small-fgk-2-32` | 24 | 252 `small-fgk` | Those of 2 to 4 Earth radii on orbits of 32 to 128 days. |
| `pairs` | 504 | 10 788 `planets` | Planets of 1 Earth radius or more on orbits shorter than 100 days with another such planet next inside them around their star: each pair counted by its outer planet. |
| `pairs-ratio-1` | 0 | 504 `pairs` | Those whose period over that of the inner one is from 1 to 1.5. |
| `pairs-ratio-1.5` | 31 | 504 `pairs` | Those whose period over that of the inner one is from 1.5 to 2. |
| `pairs-ratio-2` | 257 | 504 `pairs` | Those whose period over that of the inner one is from 2 to 3. |
| `pairs-ratio-3` | 216 | 504 `pairs` | Those whose period over that of the inner one is from 3 up. |
| `pairs-hill-10` | 74 | 504 `pairs` | Those whose orbits lie under 10 mutual Hill radii apart. |
| `pairs-hill-20` | 193 | 504 `pairs` | Those whose orbits lie 10 to 20 mutual Hill radii apart. |
| `pairs-hill-wide` | 237 | 504 `pairs` | Those whose orbits lie 20 or more mutual Hill radii apart. |
| `pairs-like` | 273 | 504 `pairs` | Those whose outer planet is under 1.14 times as wide as the inner one. |
| `pairs-larger` | 301 | 504 `pairs` | Those whose outer planet is the larger. |
| `inner-many` | 893 | 10 788 `planets` | Planets of 1 Earth radius or more on orbits shorter than 100 days with another such planet around their star. |
| `inner-many-round` | 718 | 893 `inner-many` | Those with a stretch under 0.05. |
| `inner-many-stretched` | 89 | 893 `inner-many` | Those with a stretch of 0.1 or more. |
| `rocky` | 1 686 | 10 788 `planets` | Planets of 0.5 to 10 Earths with no gas from the disk and under 0.05 of ice. |
| `rocky-poor` | 29 | 1 686 `rocky` | Those whose iron is under 0.25 of their iron and rock. |
| `rocky-rich` | 2 | 1 686 `rocky` | Those whose iron is of 0.40 or more of their iron and rock. |
| `rocky-below` | 0 | 1 686 `rocky` | Those whose iron share is under that of the solids of their cloud by more than 0.05 inside the sulfur line. |
| `rocky-own` | 1 679 | 1 686 `rocky` | Those whose iron share is within 0.05 of that of the solids of their cloud inside the sulfur line. |
| `rocky-above` | 7 | 1 686 `rocky` | Those whose iron share is over that of the solids of their cloud by 0.05 or more inside the sulfur line. |
| `young-3` | 45 | 1 985 `stars` | Stars read at under 3 million years. |
| `young-3-gas` | 31 | 45 `young-3` | Those with a disk that holds gas. |
| `young-10` | 32 | 1 985 `stars` | Stars read at from 3 to 10 million years. |
| `young-10-gas` | 3 | 32 `young-10` | Those with a disk that holds gas. |
