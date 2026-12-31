Made by `pnpm census` from `packages/nature/src` 19b6f95b6ab70af3, by the rows of `packages/nature/census` 535158b30e5fbfaf: 1500 systems of the set first (seeds 1 and up) in the process layout.

Counted: 1500 of 1500 systems.

| Row | Number | Of | What is counted |
| --- | ---: | ---: | --- |
| `systems` | 1 500 |  | Systems made, each read at its own age. |
| `systems-sea` | 417 | 1 500 `systems` | Systems that hold a body counted in `sea`. |
| `bodies` | 31 006 |  | Bodies of those systems, stars, brown dwarfs and remnants among them. |
| `gas` | 2 359 | 31 006 `bodies` | Bodies with iron, rock or ice in them whose gas from the disk presses on what lies under it with 1000 bar or more: gas giants, ice giants and gas dwarfs, hot or not. |
| `solid` | 26 490 | 31 006 `bodies` | Bodies with iron, rock or ice in them that are not in `gas`: planets, moons and lumps. |
| `moons` | 12 798 | 26 490 `solid` | Solid bodies that circle a body with iron, rock or ice in it. |
| `sea` | 653 | 26 490 `solid` | Solid bodies with open water now: those whose class is ocean, sea, eyeball or living world. |
| `ocean` | 508 | 653 `sea` | Those whose class is ocean world. |
| `eyeball` | 46 | 653 `sea` | Those whose class is eyeball world. |
| `sea-m` | 331 | 653 `sea` | Bodies in `sea` that go round a star, brown dwarf or remnant under 3900 K, themselves or with their planet. |
| `sea-k` | 51 | 653 `sea` | Bodies in `sea` that go round a star, brown dwarf or remnant from 3900 to 5300 K, themselves or with their planet. |
| `sea-g` | 57 | 653 `sea` | Bodies in `sea` that go round a star, brown dwarf or remnant from 5300 to 6000 K, themselves or with their planet. |
| `sea-f` | 76 | 653 `sea` | Bodies in `sea` that go round a star, brown dwarf or remnant from 6000 to 7500 K, themselves or with their planet. |
| `sea-hotter` | 138 | 653 `sea` | Bodies in `sea` that go round a star, brown dwarf or remnant of 7500 K or more, themselves or with their planet. |
| `frozen-sea` | 95 | 26 490 `solid` | Solid bodies whose class is frozen sea world. |
| `snowball` | 459 | 26 490 `solid` | Solid bodies whose class is snowball world. |
| `steam` | 2 164 | 26 490 `solid` | Solid bodies whose class is steam world, steam body or steam lump. |
| `steam-m` | 1 020 | 2 164 `steam` | Bodies in `steam` that go round a star, brown dwarf or remnant under 3900 K, themselves or with their planet. |
| `steam-k` | 317 | 2 164 `steam` | Bodies in `steam` that go round a star, brown dwarf or remnant from 3900 to 5300 K, themselves or with their planet. |
| `steam-g` | 145 | 2 164 `steam` | Bodies in `steam` that go round a star, brown dwarf or remnant from 5300 to 6000 K, themselves or with their planet. |
| `steam-f` | 294 | 2 164 `steam` | Bodies in `steam` that go round a star, brown dwarf or remnant from 6000 to 7500 K, themselves or with their planet. |
| `steam-hotter` | 388 | 2 164 `steam` | Bodies in `steam` that go round a star, brown dwarf or remnant of 7500 K or more, themselves or with their planet. |
| `steam-bar` | 2 149 | 2 164 `steam` | Bodies in `steam` under more than 1 bar of air. |
| `steam-mantle` | 244 | 2 149 `steam-bar` | Those within 1 K of the ground over a mantle of 2000 K (`rockHeatAt`) at the pressure of their air. |
| `steam-unwalked` | 1 563 | 2 149 `steam-bar` | Those whose climate is not followed through a past. |
| `veiled` | 910 | 26 490 `solid` | Solid bodies under more than 10 atmospheres of air whose class is named by the gas that leads it by mass, or is veiled world. |
| `lava` | 71 | 26 490 `solid` | Solid bodies whose class is lava world, lava body or lava lump. |
| `ice` | 17 527 | 26 490 `solid` | Solid bodies whose class is ice world, ice body or ice lump. |
| `desert` | 170 | 26 490 `solid` | Solid bodies whose class is desert world, desert body or desert lump. |
| `barren` | 4 441 | 26 490 `solid` | Solid bodies whose class is barren world, barren body or barren lump. |
| `molten-some` | 2 106 | 26 490 `solid` | Solid bodies with some of their ground molten (`moltenOf` over 0). |
| `molten-half` | 1 998 | 26 490 `solid` | Solid bodies with half of their ground molten or more. |
| `oxygen-0.2` | 299 | 26 490 `solid` | Solid bodies under more than 0.2 bar of oxygen. |
| `oxygen-1` | 284 | 26 490 `solid` | Solid bodies under more than 1 bar of oxygen. |
| `oxygen-10` | 264 | 26 490 `solid` | Solid bodies under more than 10 bar of oxygen. |
| `oxygen-100` | 238 | 26 490 `solid` | Solid bodies under more than 100 bar of oxygen. |
| `oxygen-1000` | 195 | 26 490 `solid` | Solid bodies under more than 1000 bar of oxygen. |
| `oxygen-10000` | 65 | 26 490 `solid` | Solid bodies under more than 10000 bar of oxygen. |
| `oxygen-0.2-sea` | 7 | 299 `oxygen-0.2` | Those that are in `sea`. |
| `methane-1` | 780 | 26 490 `solid` | Solid bodies whose rock gave gas that reduces, holding more than 1 in a million of methane by mole, from their rock and the life in it. |
| `methane-10` | 645 | 26 490 `solid` | Solid bodies whose rock gave gas that reduces, holding more than 10 in a million of methane by mole, from their rock and the life in it. |
| `dioxide-0.1` | 1 644 | 26 490 `solid` | Solid bodies under more than 0.1 bar of carbon dioxide. |
| `capped` | 551 | 26 490 `solid` | Solid bodies whose cap of carbon dioxide covers the coldest tenth of them (`CAPPED`) over a cage of clathrate, so what it cannot hold there sinks. |
| `thin` | 19 706 | 26 490 `solid` | Solid bodies under less than 10 mbar of air. |
| `thin-100m` | 15 813 | 19 706 `thin` | Those with more than 100 m of water outside their rock, laid over them as ice of 917 kg/m³. |
| `thin-100m-iced` | 15 127 | 15 813 `thin-100m` | Those of them with ice over 0.95 of their face or more. |
| `thin-100m-warm` | 8 | 15 813 `thin-100m` | Those of them whose warmest band is over 273.15 K in the mean of the year. |
| `thin-1km` | 15 239 | 19 706 `thin` | Those with more than 1 km of water outside their rock, laid over them as ice of 917 kg/m³. |
| `thin-1km-iced` | 14 935 | 15 239 `thin-1km` | Those of them with ice over 0.95 of their face or more. |
| `thin-1km-warm` | 4 | 15 239 `thin-1km` | Those of them whose warmest band is over 273.15 K in the mean of the year. |
| `thin-10km` | 13 953 | 19 706 `thin` | Those with more than 10 km of water outside their rock, laid over them as ice of 917 kg/m³. |
| `thin-10km-iced` | 13 933 | 13 953 `thin-10km` | Those of them with ice over 0.95 of their face or more. |
| `thin-10km-warm` | 1 | 13 953 `thin-10km` | Those of them whose warmest band is over 273.15 K in the mean of the year. |
| `walked` | 5 331 | 26 490 `solid` | Solid bodies whose climate is followed through a past of one step or more; that of the others is found at the age read alone. |
| `zone` | 305 | 26 490 `solid` | Solid bodies of 0.1 to 10 Earths with 10^-5 of their mass or more as water outside their rock, between the runaway greenhouse for their mass and the maximum greenhouse of Kopparapu and others (2014) of a star on the main sequence of 2600 to 7200 K. |
| `zone-open` | 100 | 305 `zone` | Those with 10 mbar of air or more and open water, below 330 K. |
| `zone-hot` | 105 | 305 `zone` | Those with 10 mbar of air or more at 330 K or more. |
| `zone-cycling` | 1 | 305 `zone` | Those with 10 mbar of air or more and no open water, below 330 K, whose last step of the past takes turns between frozen and open. |
| `zone-frozen` | 48 | 305 `zone` | Those with 10 mbar of air or more and no open water, below 330 K, that do not cycle. |
| `zone-thin` | 51 | 305 `zone` | Those under less than 10 mbar of air. |
| `braked` | 3 250 | 26 490 `solid` | Solid bodies that circle a star, brown dwarf or remnant and whose spin it has braked to a whole or half number of turns an orbit. |
| `braked-1` | 3 232 | 3 250 `braked` | Those that turn once an orbit. |
| `braked-3:2` | 10 | 3 250 `braked` | Those that turn three times in two orbits. |
| `living` | 277 | 26 490 `solid` | Solid bodies alive at their age. |
| `living-m` | 108 | 277 `living` | Bodies in `living` that go round a star, brown dwarf or remnant under 3900 K, themselves or with their planet. |
| `living-k` | 50 | 277 `living` | Bodies in `living` that go round a star, brown dwarf or remnant from 3900 to 5300 K, themselves or with their planet. |
| `living-g` | 18 | 277 `living` | Bodies in `living` that go round a star, brown dwarf or remnant from 5300 to 6000 K, themselves or with their planet. |
| `living-f` | 37 | 277 `living` | Bodies in `living` that go round a star, brown dwarf or remnant from 6000 to 7500 K, themselves or with their planet. |
| `living-hotter` | 64 | 277 `living` | Bodies in `living` that go round a star, brown dwarf or remnant of 7500 K or more, themselves or with their planet. |
| `living-methane-10` | 175 | 277 `living` | Those holding more than 10 in a million of methane by mole. |
| `living-methane-100` | 168 | 277 `living` | Those holding more than 100 in a million of methane by mole, the least of the Archean. |
| `living-haze-due` | 112 | 168 `living-methane-100` | Those whose methane is at least a tenth of their carbon dioxide by mole, where haze would form; haze is not made. |
| `living-oxygen` | 2 | 277 `living` | Those whose oxygen is over 10^-5 of the Earth's now, 0.2095 by mole, from life or not. |
| `living-oxygenic` | 8 | 277 `living` | Those whose life makes oxygen at their age. |
| `living-oxygenic-risen` | 0 | 8 `living-oxygenic` | Those whose oxygen is over 10^-5 of the Earth's now. |
| `living-ever` | 898 | 26 490 `solid` | Solid bodies in which life began at least once. |
| `living-again` | 414 | 898 `living-ever` | Those in which it began again after an end. |
| `living-ended-dry` | 457 | 898 `living-ever` | Those not alive at their age whose life last ended as their sea dried away. |
| `living-ended-hot` | 83 | 898 `living-ever` | Those not alive at their age whose life last ended as their coldest band passed 395 K. |
| `window` | 2 160 | 26 490 `solid` | Solid bodies whose window to life was ever open, by the surface or by vents. |
| `window-surface` | 10 | 2 160 `window` | Those open by the surface alone. |
| `window-vents` | 2 076 | 2 160 `window` | Those open by vents alone. |
| `window-both` | 74 | 2 160 `window` | Those open by both, at one time or another. |
| `habitable-lifeless` | 169 | 26 490 `solid` | Solid bodies with a billion years or more open to life under 395 K in which life never began. |
| `stars` | 1 985 | 31 006 `bodies` | Bodies born as stars of 0.075 Suns or more, remnants among them. |
| `stars-poor` | 433 | 1 985 `stars` | Those with [Fe/H] under −0.2, the iron of the cloud of their system. |
| `stars-rich` | 210 | 1 985 `stars` | Those with [Fe/H] of +0.2 or more. |
| `stars-white` | 121 | 1 985 `stars` | Those whose class is white dwarf. |
| `stars-giant` | 31 | 1 985 `stars` | Those whose class is a giant of any shade, supergiants and subgiants not among them. |
| `stars-subgiant` | 13 | 1 985 `stars` | Those whose class is a subgiant of any shade. |
| `stars-prime` | 1 702 | 1 985 `stars` | Those in their prime, on the main sequence. |
| `suns` | 237 | 1 702 `stars-prime` | Those of 0.8 to 1.25 Suns. |
| `suns-giant` | 2 | 237 `suns` | Those with a body of M sin i under 13 Jupiters inside 2.5 AU that moves them by more than 20 m/s along the sight. |
| `suns-hot` | 2 | 237 `suns` | Those with a body of M sin i from 0.1 to 13 Jupiters on an orbit shorter than 10 days. |
| `suns-poor` | 124 | 237 `suns` | Those with [Fe/H] from −0.5 to 0. |
| `suns-rich` | 20 | 237 `suns` | Those with [Fe/H] from +0.25 to +0.5. |
| `suns-fischer` | 1 | 237 `suns` | Those with a body of M sin i under 13 Jupiters on an orbit shorter than 4 years that moves them by more than 30 m/s along the sight. |
| `suns-fischer-poor` | 0 | 1 `suns-fischer` | Those with [Fe/H] from −0.5 to 0. |
| `suns-fischer-rich` | 0 | 1 `suns-fischer` | Those with [Fe/H] from +0.25 to +0.5. |
| `stars-light` | 568 | 1 702 `stars-prime` | Those of 0.2 to 0.6 Suns. |
| `stars-light-giant` | 8 | 568 `stars-light` | Those with a body of M sin i under 13 Jupiters inside 2.5 AU that moves them by more than 20 m/s along the sight. |
| `stars-heavy` | 6 | 1 985 `stars` | Those of 1.3 to 2.0 Suns whose class is a subgiant. |
| `stars-heavy-giant` | 0 | 6 `stars-heavy` | Those with a body of M sin i under 13 Jupiters inside 2.5 AU that moves them by more than 20 m/s along the sight. |
| `stars-surveyed` | 927 | 1 702 `stars-prime` | Those of 0.2 to 5 Suns with no other star giving a hundredth of their light or more 0.02 to 3 arcseconds from them on the sky at 45.2 parsecs. |
| `stars-surveyed-weighed` | 2437.2 | 927 `stars-surveyed` | Those weighed each by their mass over 1.75 Suns to the power −0.85, as equation 7 of Nielsen and others (2019) weighs brown dwarfs by the mass of their star. |
| `stars-imaging` | 174 | 927 `stars-surveyed` | Those of 1.5 to 5 Suns. |
| `stars-m` | 540 | 1 702 `stars-prime` | Those of 0.1 to 0.64 Suns whose every other star leaves an orbit of 30 AU round them stable by Holman and Wiegert (1999) at a stretch of 0.5. |
| `stars-m-light` | 421 | 540 `stars-m` | Those of 0.41 Suns or less. |
| `stars-m-light-giant` | 22 | 421 `stars-m-light` | Those with a planet of 1 to 13 Jupiters inside 20 AU. |
| `stars-m-heavy` | 119 | 540 `stars-m` | Those of over 0.41 Suns. |
| `stars-m-heavy-giant` | 27 | 119 `stars-m-heavy` | Those with a planet of 1 to 13 Jupiters inside 20 AU. |
| `stars-low` | 1 016 | 1 702 `stars-prime` | Those of 0.088 to 0.71 Suns. |
| `stars-low-hot` | 0 | 1 016 `stars-low` | Those with a planet of 0.6 to 2 Jupiter radii on an orbit of 1 to 10 days. |
| `fgk` | 368 | 1 702 `stars-prime` | Those from 3900 to 7500 K with no other star giving three quarters of their light or more. |
| `hab` | 245 | 1 702 `stars-prime` | Those from 4800 to 6300 K. |
| `hab-alone` | 87 | 245 `hab` | Those with no other star. |
| `lenses` | 826 | 1 702 `stars-prime` | Those of 0.1 to 1.1 Suns with no body of 0.03 of their mass or more, or that they are 0.03 of, at a separation on the sky of 0.1 to 10 times 8.1 AU times their mass in Suns. |
| `planets` | 15 988 | 31 006 `bodies` | Bodies with iron, rock or ice in them under 13 Jupiters that circle a star, brown dwarf or remnant. |
| `imaged` | 13 | 15 988 `planets` | Planets of 5 to 13 Jupiters from 10 to 100 AU around a star in `stars-imaging`, each counted. |
| `dwarfs` | 19 | 31 006 `bodies` | Bodies of 13 to 80 Jupiters from 10 to 100 AU around a star in `stars-surveyed`, born as a star or in the disk, each counted. |
| `giants` | 348 | 31 006 `bodies` | Bodies but stars of 0.075 Suns or more around a star, brown dwarf or remnant, of M sin i from 30 to 6000 Earths. |
| `giants-near` | 103 | 348 `giants` | Those within 5 AU. |
| `giants-stretch-0` | 92 | 103 `giants-near` | Those with a stretch from 0 to 0.1. |
| `giants-stretch-0.1` | 7 | 103 `giants-near` | Those with a stretch from 0.1 to 0.3. |
| `giants-stretch-0.3` | 3 | 103 `giants-near` | Those with a stretch from 0.3 to 0.5. |
| `giants-stretch-0.5` | 1 | 103 `giants-near` | Those with a stretch from 0.5 to 1. |
| `giants-sun` | 44 | 348 `giants` | Those that circle a star in `suns`. |
| `giants-sun-0.03` | 3 | 44 `giants-sun` | Those from 0.03 to 0.105 AU. |
| `giants-sun-0.1` | 2 | 44 `giants-sun` | Those from 0.105 to 0.37 AU. |
| `giants-sun-0.4` | 3 | 44 `giants-sun` | Those from 0.37 to 1.3 AU. |
| `giants-sun-1.3` | 2 | 44 `giants-sun` | Those from 1.3 to 4.6 AU. |
| `giants-sun-4.6` | 20 | 44 `giants-sun` | Those from 4.6 to 16 AU. |
| `giants-sun-16` | 10 | 44 `giants-sun` | Those from 16 to 30 AU. |
| `small-fgk` | 611 | 15 988 `planets` | Planets of 1 to 4 Earth radii on orbits of 0.5 to 128 days around a star in `fgk`. |
| `small-fgk-1-0.5` | 91 | 611 `small-fgk` | Those of 1 to 2 Earth radii on orbits of 0.5 to 8 days. |
| `small-fgk-1-8` | 254 | 611 `small-fgk` | Those of 1 to 2 Earth radii on orbits of 8 to 32 days. |
| `small-fgk-1-32` | 74 | 611 `small-fgk` | Those of 1 to 2 Earth radii on orbits of 32 to 128 days. |
| `small-fgk-2-0.5` | 61 | 611 `small-fgk` | Those of 2 to 4 Earth radii on orbits of 0.5 to 8 days. |
| `small-fgk-2-8` | 104 | 611 `small-fgk` | Those of 2 to 4 Earth radii on orbits of 8 to 32 days. |
| `small-fgk-2-32` | 27 | 611 `small-fgk` | Those of 2 to 4 Earth radii on orbits of 32 to 128 days. |
| `hab-zone` | 44 | 15 988 `planets` | Planets of 0.5 to 1.5 Earth radii around a star in `hab` whose light at their half-axis lies between the runaway greenhouse of an Earth and the maximum greenhouse of Kopparapu and others (2014). |
| `hab-zone-alone` | 9 | 44 `hab-zone` | Those whose star has no other star. |
| `lenses-cold` | 246 | 15 988 `planets` | Planets around a star in `lenses` of 5·10^-5 to 0.03 of its mass whose separation on the sky over 8.1 AU times its mass in Suns, the separation of Suzuki and others (2016), is from 0.3 to 5. |
| `pairs` | 1 734 | 15 988 `planets` | Planets of 1 Earth radius or more on orbits shorter than 100 days with another such planet next inside them around their star: each pair counted by its outer planet. |
| `pairs-hill-10` | 364 | 1 734 `pairs` | Those whose orbits lie under 10 mutual Hill radii apart. |
| `pairs-hill-20` | 916 | 1 734 `pairs` | Those whose orbits lie 10 to 20 mutual Hill radii apart. |
| `pairs-hill-wide` | 454 | 1 734 `pairs` | Those whose orbits lie 20 or more mutual Hill radii apart. |
| `pairs-like` | 1 217 | 1 734 `pairs` | Those whose outer planet is under 1.14 times as wide as the inner one. |
| `pairs-larger` | 922 | 1 734 `pairs` | Those whose outer planet is the larger. |
| `inner-many` | 2 505 | 15 988 `planets` | Planets of 1 Earth radius or more on orbits shorter than 100 days with another such planet around their star. |
| `inner-many-round` | 2 341 | 2 505 `inner-many` | Those with a stretch under 0.05. |
| `inner-many-stretched` | 65 | 2 505 `inner-many` | Those with a stretch of 0.1 or more. |
| `rocky` | 197 | 15 988 `planets` | Planets of 0.5 to 10 Earths under 2 Earth radii with no gas from the disk and under 0.05 of ice around a star in its prime of 4500 to 6500 K. |
| `rocky-poor` | 0 | 197 `rocky` | Those whose iron is under 0.25 of their iron and rock. |
| `rocky-rich` | 1 | 197 `rocky` | Those whose iron is of 0.40 or more of their iron and rock. |
| `rocky-below` | 0 | 197 `rocky` | Those whose iron share is under that of the solids of their cloud by more than 0.05 inside the sulfur line. |
| `rocky-own` | 179 | 197 `rocky` | Those whose iron share is within 0.05 of that of the solids of their cloud inside the sulfur line. |
| `rocky-above` | 18 | 197 `rocky` | Those whose iron share is over that of the solids of their cloud by 0.05 or more inside the sulfur line. |
| `young-3` | 36 | 1 985 `stars` | Stars of 0.13 Suns or more read at under 3 million years. |
| `young-3-gas` | 18 | 36 `young-3` | Those with a disk that holds gas and dust and reaches in to where dust is 900 K or hotter, the square of 1500 K over 900 K times the edge where it is 1500 K. |
| `young-10` | 29 | 1 985 `stars` | Stars of 0.85 Suns or more read at from 3 to 10 million years. |
| `young-10-gas` | 0 | 29 `young-10` | Those with a disk that holds gas and dust and reaches in to where dust is 900 K or hotter, the square of 1500 K over 900 K times the edge where it is 1500 K. |
| `slow` | 0 |  | Systems ended as over their time, which no other row counts. |

Metals: [Fe/H] of the bodies in `stars`, the iron of the cloud of their system, each star counted once, to the nearest 0.001. Beside it what Casagrande and others (2011, their table 1) find for the stars near the Sun.

| Row | Value | Measured | What it is |
| --- | ---: | ---: | --- |
| `metals-mean` | −0.060 | −0.04 to −0.02 | Their mean. |
| `metals-median` | −0.051 | −0.02 to −0.01 | Their median. |
| `metals-spread` | 0.223 | 0.19 to 0.21 | The root of the mean square of what each is off their mean. |

S_bin: stars of 0.1 to 2 Suns in their prime, alone in their system or at least as heavy as each star of at least 0.075 Suns they circle or that circles them. A star hosts when a body under 13 Jupiters of at least 1 Earth goes round it inside its nearest companion in under 300 days.

| Mass (Suns) | Stars | Hosts |
| --- | ---: | ---: |
| 0.1 to 0.18 | 202 | 113 |
| 0.18 to 0.32 | 204 | 127 |
| 0.32 to 0.56 | 186 | 101 |
| 0.56 to 0.8 | 118 | 73 |
| 0.8 to 1 | 70 | 42 |
| 1 to 1.25 | 89 | 38 |
| 1.25 to 1.6 | 97 | 52 |
| 1.6 to 2 | 72 | 40 |

S_bin as Moe and Kratter (2021) define it: the share of hosts with a companion of at least 0.075 Suns in a range over that share of the stars of their masses, each bin of mass weighed by its hosts, with the Poisson error of the hosts. Within 32 AU the range is of the half-axis, as radial velocities find it; from 32 to 320 AU of the separation on the sky, as imaging finds it, and of companions in their prime only. Beside it the measured S_bin.

| Range (AU) | By | Stars with one | Hosts with one | Hosts with one if as the stars | S_bin | Measured |
| --- | --- | ---: | ---: | ---: | ---: | --- |
| 0 to 1 | half-axis | 60 | 0 | 32.95 | 0.00 ± 0.03 | 0, their model |
| 1 to 3.2 | half-axis | 46 | 0 | 25.67 | 0.00 ± 0.04 | under 0.07 |
| 3.2 to 10 | half-axis | 52 | 0 | 29.27 | 0.00 ± 0.03 | 0.14 (0.06 to 0.25) |
| 10 to 32 | half-axis | 51 | 1 | 28.75 | 0.03 ± 0.03 | 0.29 (0.19 to 0.48) |
| 32 to 100 | sky | 35 | 13 | 19.42 | 0.67 ± 0.19 | 0.62 (0.39 to 0.85) |
| 100 to 320 | sky | 28 | 21 | 15.12 | 1.39 ± 0.30 | 0.87 (0.65 to 1.09) |

Tracks: the planets in gas under 0.3 Jupiters, whose heat from inside is read from the table of tracks of cooling (`GAS_COOLINGS` in `src/coolings.ts`), and those of them past where it was made. Each of these reads the value the table has at its edge.

| Planets | Number |
| --- | ---: |
| read from the table | 2 039 |
| lighter than its lightest | 1 |
| next to a share of gas at which the full track finds no width | 2 |

Flaws: solid bodies whose parts disagree with each other by `flawsOf`, the flaws `pnpm consistency` finds, in each system above at its own age and in the first 1 000 made again at 0.03 billion years. A flaw fails the census, naming its seed, body and flaw, and no sheet is written, so each count of flawed bodies here is 0.

| Read at | Systems | Solid bodies | Flawed |
| --- | ---: | ---: | ---: |
| its own age | 1 500 | 26 490 | 0 |
| 0.03 billion years | 1 000 | 14 646 | 0 |

Detail: the solid bodies of the first 200 systems, each made again at details 2 and 4 right after detail 1, its answer at each read by the name of the body (issue #45). An answer that hangs on the length of a step is a fault of the model.

| Row | Number | Of | What is counted |
| --- | ---: | ---: | --- |
| `detail-bodies` | 3 459 |  | Solid bodies found by their name in their system at detail 1 and at 2. |
| `detail-lone` | 0 |  | Solid bodies found at detail 1 or at 2 but not at both. |
| `detail-heat` | 45 | 3 459 `detail-bodies` | Those whose heat differs by more than 5 K between detail 1 and 2. |
| `detail-class` | 5 | 3 459 `detail-bodies` | Those of another class at detail 2 than at 1. |
| `detail-life` | 1 | 3 459 `detail-bodies` | Those that hold life at detail 1 or at 2 but not at both. |
| `detail-oxygen` | 2 | 3 459 `detail-bodies` | Those whose oxygen differs by more than a factor of 2 between detail 1 and 2, less than 0.01 bar counting as that. |
| `detail-unsettled` | 32 | 3 459 `detail-bodies` | Those whose heat at detail 4 is more than 5 K from that at 2 and further from it than 0.5 of the gap between 1 and 2, or whose class at 4 is not that at 2, or that are not found at 4. |

Turns: the past each solid body of the first 200 systems keeps (`vent.past`), at each detail above, read step by step (issue #530). A body counts once in a row. Those of the turned rows and of the spikes for another cause are named below with the steps that put them there, the first shown with its neighbours. `docs/held.json` in `packages/nature` holds the counts of turns, of spikes for another cause and of issue #45 above; a count over the one held fails the census.

| Row | Number | What is counted |
| --- | ---: | --- |
| `detail-turned-1` | 5 | Bodies whose state of a step, laid, frozen through, flooded or open, differs from both its neighbours at two steps in a row, at detail 1. |
| `detail-spiked-other-1` | 51 | Bodies with a step after 10 million years more than 10 K from both its neighbours the same way, for another cause, at detail 1. |
| `detail-spiked-star-1` | 66 | Bodies with a step after 10 million years more than 10 K from both its neighbours the same way, where the light of the step stands more than a tenth from a neighbour's, at detail 1. |
| `detail-spiked-impact-1` | 4 | Bodies with a step after 10 million years more than 10 K from both its neighbours the same way, on the step where its record of impacts begins, at detail 1. |
| `detail-turned-2` | 2 | Bodies whose state of a step, laid, frozen through, flooded or open, differs from both its neighbours at two steps in a row, at detail 2. |
| `detail-spiked-other-2` | 42 | Bodies with a step after 10 million years more than 10 K from both its neighbours the same way, for another cause, at detail 2. |
| `detail-spiked-star-2` | 57 | Bodies with a step after 10 million years more than 10 K from both its neighbours the same way, where the light of the step stands more than a tenth from a neighbour's, at detail 2. |
| `detail-spiked-impact-2` | 8 | Bodies with a step after 10 million years more than 10 K from both its neighbours the same way, on the step where its record of impacts begins, at detail 2. |
| `detail-turned-4` | 2 | Bodies whose state of a step, laid, frozen through, flooded or open, differs from both its neighbours at two steps in a row, at detail 4. |
| `detail-spiked-other-4` | 63 | Bodies with a step after 10 million years more than 10 K from both its neighbours the same way, for another cause, at detail 4. |
| `detail-spiked-star-4` | 51 | Bodies with a step after 10 million years more than 10 K from both its neighbours the same way, where the light of the step stands more than a tenth from a neighbour's, at detail 4. |
| `detail-spiked-impact-4` | 11 | Bodies with a step after 10 million years more than 10 K from both its neighbours the same way, on the step where its record of impacts begins, at detail 4. |

- `detail-turned-1`: seed 105 Elmix, snowball world: 2 from 3.06 Myr, bare / laid+flooded+open / laid+flooded / laid+flooded+open
- `detail-turned-1`: seed 108 Monoon, carbon dioxide world: 1 from 182 Myr, bare / laid+flooded+open / turning / laid+flooded+open
- `detail-turned-1`: seed 108 Sushal, barren world: 2 from 361 Myr, bare / laid+flooded+open / turning / laid+flooded
- `detail-turned-1`: seed 136 Elver, frozen sea world: 6 from 705 Myr, laid+through+flooded / bare / laid+through+flooded / bare
- `detail-turned-1`: seed 200 Hatur, snowball world: 1 from 0.34 Myr, laid+flooded+open / bare / laid+flooded+open / bare
- `detail-spiked-other-1`: seed 2 Rirath, oxygen world: 1 from 1778 Myr, 1749 / 1679 / 1785 K
- `detail-spiked-other-1`: seed 8 Ell, barren world: 2 from 1000 Myr, 1735 / 1624 / 1678 K
- `detail-spiked-other-1`: seed 35 Ritul, ice world: 1 from 1291 Myr, 41 / 59 / 45 K
- `detail-spiked-other-1`: seed 35 Vilil, barren world: 1 from 237 Myr, 1821 / 1864 / 394 K
- `detail-spiked-other-1`: seed 35 Zemia, snowball world: 2 from 1293 Myr, 2008 / 122 / 154 K
- `detail-spiked-other-1`: seed 37 Arver, ocean world: 1 from 782 Myr, 262 / 365 / 354 K
- `detail-spiked-other-1`: seed 37 Rituis, steam world: 2 from 750 Myr, 260 / 334 / 306 K
- `detail-spiked-other-1`: seed 37 Sun, snowball world: 1 from 785 Myr, 617 / 646 / 360 K
- `detail-spiked-other-1`: seed 37 Vishan, steam world: 4 from 237 Myr, 247 / 258 / 237 K
- `detail-spiked-other-1`: seed 42 Olvel, snowball world: 1 from 2125 Myr, 1488 / 46 / 57 K
- `detail-spiked-other-1`: seed 43 Elrar, barren world: 1 from 100 Myr, 1855 / 543 / 553 K
- `detail-spiked-other-1`: seed 45 Nomith, ocean world: 5 from 221 Myr, 564 / 549 / 567 K
- `detail-spiked-other-1`: seed 52 Tadois, barren world: 1 from 316 Myr, 1447 / 1480 / 1424 K
- `detail-spiked-other-1`: seed 58 Olnois, barren world: 1 from 31.6 Myr, 498 / 516 / 500 K
- `detail-spiked-other-1`: seed 60 Talir, barren world: 1 from 562 Myr, 1863 / 1887 / 1807 K
- `detail-spiked-other-1`: seed 62 Zeram, oxygen world: 1 from 3162 Myr, 1209 / 1250 / 1139 K
- `detail-spiked-other-1`: seed 81 Hashax, barren world: 1 from 31.6 Myr, 2323 / 2341 / 2312 K
- `detail-spiked-other-1`: seed 108 Halin, steam world: 1 from 237 Myr, 1442 / 1559 / 1546 K
- `detail-spiked-other-1`: seed 108 Ketul, carbon dioxide world: 2 from 795 Myr, 443 / 646 / 528 K
- `detail-spiked-other-1`: seed 108 Monoon, carbon dioxide world: 2 from 797 Myr, 346 / 646 / 435 K
- `detail-spiked-other-1`: seed 108 Monos, carbon dioxide world: 1 from 788 Myr, 383 / 799 / 720 K
- `detail-spiked-other-1`: seed 108 Mor, carbon dioxide world: 1 from 665 Myr, 396 / 932 / 873 K
- `detail-spiked-other-1`: seed 108 Non, carbon dioxide world: 1 from 178 Myr, 1408 / 1461 / 1443 K
- `detail-spiked-other-1`: seed 115 Arveis, steam world: 1 from 11.0 Myr, 2487 / 2510 / 2497 K
- `detail-spiked-other-1`: seed 115 Rinox, frozen sea world: 1 from 291 Myr, 233 / 297 / 278 K
- `detail-spiked-other-1`: seed 116 Morar, snowball world: 1 from 1413 Myr, 1659 / 57 / 68 K
- `detail-spiked-other-1`: seed 125 Rion, desert world: 2 from 11.4 Myr, 912 / 890 / 903 K
- `detail-spiked-other-1`: seed 126 Elvex, steam world: 2 from 859 Myr, 384 / 646 / 516 K
- `detail-spiked-other-1`: seed 126 Nonoth, snowball world: 1 from 1000 Myr, 242 / 256 / 222 K
- `detail-spiked-other-1`: seed 126 Vim, desert world: 1 from 394 Myr, 396 / 305 / 322 K
- `detail-spiked-other-1`: seed 132 Ridon, barren world: 1 from 19.4 Myr, 2390 / 2408 / 2349 K
- `detail-spiked-other-1`: seed 134 Hatux, lava world: 1 from 11.5 Myr, 1075 / 692 / 716 K
- `detail-spiked-other-1`: seed 134 Tashais, barren world: 1 from 31.6 Myr, 2399 / 2409 / 1466 K
- `detail-spiked-other-1`: seed 139 Vitul, steam world: 1 from 4217 Myr, 1946 / 1613 / 1653 K
- `detail-spiked-other-1`: seed 143 Rimiis, barren world: 1 from 422 Myr, 1838 / 1849 / 1836 K
- `detail-spiked-other-1`: seed 146 Zemix, carbon dioxide world: 2 from 1334 Myr, 2205 / 764 / 774 K
- `detail-spiked-other-1`: seed 153 Sudois, oxygen world: 1 from 2103 Myr, 1179 / 1075 / 1097 K
- `detail-spiked-other-1`: seed 160 Rituon, living world: 1 from 3162 Myr, 311 / 340 / 310 K
- `detail-spiked-other-1`: seed 160 Zeshan, barren world: 2 from 564 Myr, 304 / 290 / 336 K
- `detail-spiked-other-1`: seed 164 Kex, oxygen world: 2 from 237 Myr, 1788 / 1776 / 1802 K
- `detail-spiked-other-1`: seed 166 Ell, oxygen world: 1 from 1778 Myr, 846 / 690 / 784 K
- `detail-spiked-other-1`: seed 168 Tashais, ice world: 1 from 650 Myr, 34 / 52 / 39 K
- `detail-spiked-other-1`: seed 171 Vidois, living world: 1 from 1168 Myr, 316 / 289 / 314 K
- `detail-spiked-other-1`: seed 181 Taran, steam world: 1 from 580 Myr, 1461 / 1473 / 1451 K
- `detail-spiked-other-1`: seed 197 Vinoa, barren world: 1 from 42.2 Myr, 2331 / 2345 / 586 K
- `detail-spiked-other-1`: seed 198 Arver, living world: 1 from 143 Myr, 193 / 285 / 230 K
- `detail-spiked-other-1`: seed 198 Arvex, snowball world: 1 from 42.0 Myr, 189 / 233 / 223 K
- `detail-spiked-other-1`: seed 198 Nolix, desert world: 2 from 139 Myr, 415 / 754 / 677 K
- `detail-spiked-other-1`: seed 198 Nom, desert world: 2 from 145 Myr, 389 / 368 / 409 K
- `detail-spiked-other-1`: seed 198 Nonom, snowball world: 1 from 92.2 Myr, 194 / 284 / 222 K
- `detail-spiked-other-1`: seed 198 Tatux, ocean world: 1 from 135 Myr, 201 / 340 / 314 K
- `detail-turned-2`: seed 108 Sushal, barren world: 1 from 395 Myr, laid+flooded+open / turning / laid+flooded / turning
- `detail-turned-2`: seed 136 Elver, frozen sea world: 18 from 568 Myr, laid+through+flooded / bare / laid+through+flooded / bare
- `detail-spiked-other-2`: seed 34 Noliis, ice world: 1 from 56.2 Myr, 58 / 84 / 69 K
- `detail-spiked-other-2`: seed 35 Ritul, ice world: 1 from 1291 Myr, 41 / 59 / 45 K
- `detail-spiked-other-2`: seed 35 Vilil, barren world: 1 from 237 Myr, 1824 / 1857 / 394 K
- `detail-spiked-other-2`: seed 35 Zemia, snowball world: 2 from 1293 Myr, 2008 / 122 / 154 K
- `detail-spiked-other-2`: seed 37 Arver, ocean world: 1 from 782 Myr, 262 / 365 / 354 K
- `detail-spiked-other-2`: seed 37 Rituis, steam world: 3 from 751 Myr, 257 / 332 / 301 K
- `detail-spiked-other-2`: seed 37 Sun, snowball world: 1 from 785 Myr, 617 / 646 / 361 K
- `detail-spiked-other-2`: seed 37 Vishan, steam world: 3 from 762 Myr, 328 / 646 / 319 K
- `detail-spiked-other-2`: seed 42 Olvel, snowball world: 1 from 2125 Myr, 1488 / 46 / 57 K
- `detail-spiked-other-2`: seed 45 Nomith, ocean world: 3 from 221 Myr, 561 / 549 / 567 K
- `detail-spiked-other-2`: seed 61 Notuth, snowball world: 1 from 22.5 Myr, 503 / 386 / 404 K
- `detail-spiked-other-2`: seed 62 Zeram, oxygen world: 1 from 3162 Myr, 1208 / 1252 / 1228 K
- `detail-spiked-other-2`: seed 69 Nonos, barren world: 1 from 274 Myr, 1456 / 1467 / 1409 K
- `detail-spiked-other-2`: seed 108 Halin, steam world: 1 from 178 Myr, 1441 / 1629 / 1585 K
- `detail-spiked-other-2`: seed 108 Ketul, carbon dioxide world: 3 from 795 Myr, 443 / 646 / 528 K
- `detail-spiked-other-2`: seed 108 Monoon, carbon dioxide world: 3 from 180 Myr, 207 / 328 / 274 K
- `detail-spiked-other-2`: seed 108 Monos, carbon dioxide world: 1 from 788 Myr, 383 / 798 / 719 K
- `detail-spiked-other-2`: seed 108 Mor, carbon dioxide world: 2 from 653 Myr, 412 / 398 / 913 K
- `detail-spiked-other-2`: seed 108 Non, carbon dioxide world: 1 from 154 Myr, 1408 / 1485 / 1458 K
- `detail-spiked-other-2`: seed 108 Sushal, barren world: 1 from 362 Myr, 262 / 331 / 316 K
- `detail-spiked-other-2`: seed 115 Arveis, steam world: 1 from 11.0 Myr, 2487 / 2510 / 2498 K
- `detail-spiked-other-2`: seed 116 Morar, snowball world: 1 from 1413 Myr, 1659 / 57 / 68 K
- `detail-spiked-other-2`: seed 121 Ellin, barren world: 1 from 274 Myr, 1473 / 515 / 526 K
- `detail-spiked-other-2`: seed 125 Rion, desert world: 1 from 11.4 Myr, 912 / 890 / 903 K
- `detail-spiked-other-2`: seed 126 Elvex, steam world: 1 from 859 Myr, 384 / 646 / 472 K
- `detail-spiked-other-2`: seed 126 Talion, ice world: 1 from 651 Myr, 180 / 194 / 179 K
- `detail-spiked-other-2`: seed 126 Vim, desert world: 1 from 394 Myr, 396 / 305 / 322 K
- `detail-spiked-other-2`: seed 132 Ridon, barren world: 1 from 23.7 Myr, 1884 / 622 / 632 K
- `detail-spiked-other-2`: seed 139 Vitul, steam world: 1 from 4217 Myr, 1932 / 1619 / 1630 K
- `detail-spiked-other-2`: seed 144 Kelim, barren world: 3 from 365 Myr, 1292 / 1403 / 1334 K
- `detail-spiked-other-2`: seed 157 Nover, steam world: 1 from 649 Myr, 1982 / 1967 / 1978 K
- `detail-spiked-other-2`: seed 164 Kex, oxygen world: 1 from 365 Myr, 1853 / 1837 / 1847 K
- `detail-spiked-other-2`: seed 171 Vidois, living world: 1 from 1168 Myr, 316 / 289 / 314 K
- `detail-spiked-other-2`: seed 180 Halir, barren world: 1 from 15.4 Myr, 285 / 296 / 284 K
- `detail-spiked-other-2`: seed 181 Taran, steam world: 1 from 580 Myr, 1469 / 1481 / 1469 K
- `detail-spiked-other-2`: seed 193 Taveth, carbon dioxide world: 1 from 1540 Myr, 455 / 438 / 452 K
- `detail-spiked-other-2`: seed 198 Arver, frozen sea world: 1 from 140 Myr, 193 / 292 / 231 K
- `detail-spiked-other-2`: seed 198 Arvex, snowball world: 1 from 42.0 Myr, 189 / 233 / 223 K
- `detail-spiked-other-2`: seed 198 Nolix, desert world: 2 from 139 Myr, 415 / 754 / 677 K
- `detail-spiked-other-2`: seed 198 Nom, desert world: 2 from 147 Myr, 364 / 674 / 408 K
- `detail-spiked-other-2`: seed 198 Nonom, snowball world: 1 from 80.8 Myr, 194 / 287 / 222 K
- `detail-spiked-other-2`: seed 198 Tatux, ocean world: 1 from 118 Myr, 200 / 328 / 309 K
- `detail-turned-4`: seed 124 Keves, snowball world: 1 from 3.13 Myr, laid+flooded+open / laid+flooded / laid+flooded+open / laid+flooded
- `detail-turned-4`: seed 136 Elver, barren world: 24 from 565 Myr, laid+through+flooded / bare / laid+through+flooded / bare
- `detail-spiked-other-4`: seed 2 Arliis, barren world: 1 from 294 Myr, 1299 / 1343 / 1266 K
- `detail-spiked-other-4`: seed 2 Rirath, oxygen world: 2 from 4217 Myr, 1749 / 1726 / 1742 K
- `detail-spiked-other-4`: seed 6 Elvea, barren world: 1 from 69.8 Myr, 1338 / 1363 / 1305 K
- `detail-spiked-other-4`: seed 34 Noliis, ice world: 1 from 56.2 Myr, 58 / 85 / 74 K
- `detail-spiked-other-4`: seed 35 Ritul, ice world: 1 from 1291 Myr, 41 / 59 / 45 K
- `detail-spiked-other-4`: seed 35 Vilil, barren world: 2 from 221 Myr, 1828 / 1788 / 1854 K
- `detail-spiked-other-4`: seed 35 Zemia, snowball world: 2 from 1293 Myr, 2008 / 122 / 154 K
- `detail-spiked-other-4`: seed 37 Artuon, snowball world: 1 from 786 Myr, 347 / 282 / 401 K
- `detail-spiked-other-4`: seed 37 Arver, ocean world: 1 from 782 Myr, 262 / 365 / 354 K
- `detail-spiked-other-4`: seed 37 Kemion, desert world: 1 from 786 Myr, 448 / 462 / 354 K
- `detail-spiked-other-4`: seed 37 Sudox, ocean world: 1 from 784 Myr, 381 / 280 / 318 K
- `detail-spiked-other-4`: seed 37 Sun, snowball world: 1 from 785 Myr, 617 / 646 / 361 K
- `detail-spiked-other-4`: seed 37 Vishan, steam world: 4 from 165 Myr, 239 / 255 / 244 K
- `detail-spiked-other-4`: seed 39 Nodor, barren world: 1 from 17.8 Myr, 329 / 354 / 333 K
- `detail-spiked-other-4`: seed 42 Olvel, snowball world: 1 from 2125 Myr, 1488 / 46 / 57 K
- `detail-spiked-other-4`: seed 43 Elrar, barren world: 1 from 86.6 Myr, 2035 / 542 / 555 K
- `detail-spiked-other-4`: seed 52 Tadois, barren world: 2 from 1540 Myr, 637 / 622 / 637 K
- `detail-spiked-other-4`: seed 61 Notuth, snowball world: 1 from 22.5 Myr, 503 / 385 / 404 K
- `detail-spiked-other-4`: seed 65 Tarar, barren world: 1 from 205 Myr, 2097 / 607 / 618 K
- `detail-spiked-other-4`: seed 66 Moras, carbon dioxide world: 3 from 10.7 Myr, 1601 / 611 / 626 K
- `detail-spiked-other-4`: seed 79 Vilion, barren world: 3 from 69.8 Myr, 1501 / 1518 / 1471 K
- `detail-spiked-other-4`: seed 81 Hashax, barren world: 3 from 60.4 Myr, 1434 / 1375 / 1440 K
- `detail-spiked-other-4`: seed 91 Kedom, oxygen world: 1 from 7499 Myr, 1593 / 1562 / 1572 K
- `detail-spiked-other-4`: seed 99 Tanoth, barren world: 1 from 191 Myr, 1973 / 583 / 593 K
- `detail-spiked-other-4`: seed 108 Arnoa, carbon dioxide world: 1 from 133 Myr, 1417 / 1454 / 1413 K
- `detail-spiked-other-4`: seed 108 Elshar, carbon dioxide world: 2 from 279 Myr, 268 / 340 / 286 K
- `detail-spiked-other-4`: seed 108 Halin, steam world: 1 from 165 Myr, 1441 / 1658 / 1613 K
- `detail-spiked-other-4`: seed 108 Ketul, carbon dioxide world: 2 from 795 Myr, 443 / 646 / 528 K
- `detail-spiked-other-4`: seed 108 Monoon, carbon dioxide world: 3 from 179 Myr, 207 / 332 / 285 K
- `detail-spiked-other-4`: seed 108 Monos, carbon dioxide world: 1 from 788 Myr, 383 / 798 / 719 K
- `detail-spiked-other-4`: seed 108 Mor, carbon dioxide world: 3 from 649 Myr, 386 / 411 / 399 K
- `detail-spiked-other-4`: seed 108 Non, carbon dioxide world: 1 from 133 Myr, 1407 / 1534 / 1508 K
- `detail-spiked-other-4`: seed 108 Sushal, barren world: 2 from 360 Myr, 266 / 340 / 326 K
- `detail-spiked-other-4`: seed 114 Nonoa, carbon dioxide world: 3 from 340 Myr, 1285 / 437 / 456 K
- `detail-spiked-other-4`: seed 115 Kenor, barren world: 1 from 274 Myr, 265 / 276 / 266 K
- `detail-spiked-other-4`: seed 116 Morar, snowball world: 1 from 1413 Myr, 1659 / 57 / 68 K
- `detail-spiked-other-4`: seed 125 Moon, barren world: 1 from 195 Myr, 374 / 288 / 300 K
- `detail-spiked-other-4`: seed 126 Elvex, steam world: 1 from 858 Myr, 474 / 646 / 507 K
- `detail-spiked-other-4`: seed 126 Talion, ice world: 1 from 651 Myr, 180 / 194 / 179 K
- `detail-spiked-other-4`: seed 126 Vim, desert world: 1 from 394 Myr, 396 / 305 / 322 K
- `detail-spiked-other-4`: seed 132 Ridon, barren world: 1 from 23.7 Myr, 1945 / 622 / 635 K
- `detail-spiked-other-4`: seed 134 Tashais, barren world: 1 from 36.5 Myr, 1987 / 626 / 641 K
- `detail-spiked-other-4`: seed 136 Zeshal, ice world: 1 from 523 Myr, 180 / 195 / 185 K
- `detail-spiked-other-4`: seed 139 Vitul, steam world: 1 from 3924 Myr, 1917 / 1603 / 1614 K
- `detail-spiked-other-4`: seed 140 Sumiis, barren world: 1 from 2548 Myr, 1262 / 355 / 367 K
- `detail-spiked-other-4`: seed 144 Kelim, barren world: 2 from 365 Myr, 1292 / 1403 / 1353 K
- `detail-spiked-other-4`: seed 160 Rituon, living world: 1 from 3280 Myr, 313 / 337 / 307 K
- `detail-spiked-other-4`: seed 160 Zeshan, barren world: 3 from 455 Myr, 321 / 343 / 326 K
- `detail-spiked-other-4`: seed 164 Kex, oxygen world: 2 from 6494 Myr, 1762 / 1719 / 1747 K
- `detail-spiked-other-4`: seed 165 Vilim, barren world: 1 from 29.4 Myr, 1347 / 1358 / 1238 K
- `detail-spiked-other-4`: seed 166 Ell, oxygen world: 1 from 1911 Myr, 682 / 662 / 766 K
- `detail-spiked-other-4`: seed 171 Vidois, living world: 1 from 1168 Myr, 316 / 289 / 313 K
- `detail-spiked-other-4`: seed 173 Arnos, barren world: 1 from 255 Myr, 1306 / 1340 / 1228 K
- `detail-spiked-other-4`: seed 174 Armir, barren world: 2 from 20.5 Myr, 1502 / 1513 / 1501 K
- `detail-spiked-other-4`: seed 184 Keraa, ice world: 1 from 931 Myr, 61 / 72 / 62 K
- `detail-spiked-other-4`: seed 193 Taveth, barren world: 1 from 523 Myr, 1311 / 431 / 447 K
- `detail-spiked-other-4`: seed 198 Arver, living world: 1 from 132 Myr, 193 / 285 / 229 K
- `detail-spiked-other-4`: seed 198 Arvex, snowball world: 1 from 42.0 Myr, 189 / 233 / 223 K
- `detail-spiked-other-4`: seed 198 Nolix, desert world: 2 from 139 Myr, 415 / 802 / 727 K
- `detail-spiked-other-4`: seed 198 Nom, desert world: 2 from 147 Myr, 365 / 675 / 407 K
- `detail-spiked-other-4`: seed 198 Nonom, ocean world: 1 from 78.5 Myr, 194 / 287 / 221 K
- `detail-spiked-other-4`: seed 198 Ridos, living world: 1 from 32.5 Myr, 206 / 316 / 301 K
- `detail-spiked-other-4`: seed 198 Tatux, ocean world: 1 from 109 Myr, 200 / 317 / 301 K

Unconverged: the systems in which each solver (`SOLVERS` in `src/solve.ts`) ran out of rounds before its tolerance, `rounds` without coming back to a round it had, in what the steps rest on that the past of a body shown keeps, by itself or by a body it was before a blow, at detail 1 for every system and at details 1, 2, 4 for the first 200. The row `number` is no solver: it counts the systems in which a value that is not a number was read, also in a step that was left, and stays 0. `rise-jump` closed round a jump of the climate itself, which no more rounds would meet. A result taken from a store carries the solvers that missed in it, so a system counts once however often it reads one. The count is a record: no answer reads it. A solver that seldom misses, any but `rounds`, `width`, `event`, `cold-trap`, `rime`, `rise`, `rise-jump`, is named below with the systems it missed in.

| Solver | detail 1, 1 500 systems | detail 1, first 200 | detail 2, first 200 | detail 4, first 200 |
| --- | ---: | ---: | ---: | ---: |
| `rounds` | 28 | 3 | 3 | 5 |
| `laying` | 3 | 0 | 0 | 0 |
| `leaving` | 0 | 0 | 0 | 0 |
| `width` | 21 | 3 | 3 | 4 |
| `walk-width` | 0 | 0 | 0 | 0 |
| `crossing` | 0 | 0 | 0 | 0 |
| `event` | 99 | 8 | 6 | 6 |
| `sending` | 0 | 0 | 0 | 0 |
| `root` | 0 | 0 | 0 | 0 |
| `relax` | 0 | 0 | 0 | 0 |
| `stirring` | 0 | 0 | 0 | 0 |
| `sharing` | 0 | 0 | 0 | 0 |
| `cold-trap` | 296 | 37 | 37 | 37 |
| `rime` | 583 | 61 | 63 | 64 |
| `rise` | 8 | 1 | 1 | 0 |
| `rise-jump` | 251 | 27 | 28 | 33 |
| `reach` | 0 | 0 | 0 | 0 |
| `loss-heat` | 0 | 0 | 0 | 0 |
| `orbit` | 0 | 0 | 0 | 0 |
| `vapor-heat` | 0 | 0 | 0 | 0 |
| `peak` | 0 | 0 | 0 | 0 |
| `ice-sending` | 0 | 0 | 0 | 0 |
| `vapor-flow` | 0 | 0 | 0 | 0 |
| `filling` | 0 | 0 | 0 | 0 |
| `escape` | 0 | 0 | 0 | 0 |
| `fled-share` | 0 | 0 | 0 | 0 |
| `fled-nitrogen` | 1 | 0 | 0 | 0 |
| `nights` | 0 | 0 | 0 | 0 |
| `number` | 0 | 0 | 0 | 0 |
| `mantle-oxygen` | 0 | 0 | 0 | 0 |
| `sea-heat` | 36 | 3 | 4 | 3 |
| `steps` | 0 | 0 | 0 | 0 |
| `heat-balance` | 0 | 0 | 0 | 0 |
| `wind` | 0 | 0 | 0 | 0 |
| `warmth` | 4 | 0 | 0 | 0 |
| `face` | 0 | 0 | 0 | 0 |
| `climate` | 0 | 0 | 0 | 0 |
| `outflow` | 0 | 0 | 0 | 0 |
| `envelope` | 0 | 0 | 0 | 0 |
| `held-carbon` | 59 | 6 | 5 | 7 |
| `held-turning` | 11 | 0 | 0 | 0 |
| `deck` | 0 | 0 | 0 | 0 |

- `laying`: seed 371 at detail 1
- `laying`: seed 1225 at detail 1
- `laying`: seed 1228 at detail 1
- `fled-nitrogen`: seed 1323 at detail 1
- `sea-heat`: seed 92 at detail 2
- `sea-heat`: seed 108 at detail 1
- `sea-heat`: seed 108 at detail 2
- `sea-heat`: seed 108 at detail 4
- `sea-heat`: seed 115 at detail 1
- `sea-heat`: seed 115 at detail 2
- `sea-heat`: seed 126 at detail 1
- `sea-heat`: seed 126 at detail 2
- `sea-heat`: seed 126 at detail 4
- `sea-heat`: seed 198 at detail 4
- `sea-heat`: seed 221 at detail 1
- `sea-heat`: seed 235 at detail 1
- `sea-heat`: seed 329 at detail 1
- `sea-heat`: seed 348 at detail 1
- `sea-heat`: seed 371 at detail 1
- `sea-heat`: seed 409 at detail 1
- `sea-heat`: seed 424 at detail 1
- `sea-heat`: seed 427 at detail 1
- `sea-heat`: seed 438 at detail 1
- `sea-heat`: seed 479 at detail 1
- `sea-heat`: seed 480 at detail 1
- `sea-heat`: seed 632 at detail 1
- `sea-heat`: seed 719 at detail 1
- `sea-heat`: seed 740 at detail 1
- `sea-heat`: seed 773 at detail 1
- `sea-heat`: seed 797 at detail 1
- `sea-heat`: seed 843 at detail 1
- `sea-heat`: seed 907 at detail 1
- `sea-heat`: seed 1037 at detail 1
- `sea-heat`: seed 1057 at detail 1
- `sea-heat`: seed 1069 at detail 1
- `sea-heat`: seed 1095 at detail 1
- `sea-heat`: seed 1236 at detail 1
- `sea-heat`: seed 1314 at detail 1
- `sea-heat`: seed 1323 at detail 1
- `sea-heat`: seed 1361 at detail 1
- `sea-heat`: seed 1400 at detail 1
- `sea-heat`: seed 1407 at detail 1
- `sea-heat`: seed 1420 at detail 1
- `sea-heat`: seed 1450 at detail 1
- `sea-heat`: seed 1451 at detail 1
- `sea-heat`: seed 1467 at detail 1
- `sea-heat`: seed 1487 at detail 1
- `warmth`: seed 857 at detail 1
- `warmth`: seed 1136 at detail 1
- `warmth`: seed 1313 at detail 1
- `warmth`: seed 1385 at detail 1
- `held-carbon`: seed 11 at detail 1
- `held-carbon`: seed 19 at detail 1
- `held-carbon`: seed 57 at detail 1
- `held-carbon`: seed 57 at detail 2
- `held-carbon`: seed 95 at detail 2
- `held-carbon`: seed 95 at detail 4
- `held-carbon`: seed 108 at detail 1
- `held-carbon`: seed 108 at detail 2
- `held-carbon`: seed 108 at detail 4
- `held-carbon`: seed 115 at detail 2
- `held-carbon`: seed 115 at detail 4
- `held-carbon`: seed 124 at detail 4
- `held-carbon`: seed 126 at detail 1
- `held-carbon`: seed 126 at detail 2
- `held-carbon`: seed 126 at detail 4
- `held-carbon`: seed 184 at detail 4
- `held-carbon`: seed 199 at detail 1
- `held-carbon`: seed 199 at detail 4
- `held-carbon`: seed 236 at detail 1
- `held-carbon`: seed 247 at detail 1
- `held-carbon`: seed 348 at detail 1
- `held-carbon`: seed 358 at detail 1
- `held-carbon`: seed 368 at detail 1
- `held-carbon`: seed 371 at detail 1
- `held-carbon`: seed 404 at detail 1
- `held-carbon`: seed 410 at detail 1
- `held-carbon`: seed 457 at detail 1
- `held-carbon`: seed 465 at detail 1
- `held-carbon`: seed 479 at detail 1
- `held-carbon`: seed 486 at detail 1
- `held-carbon`: seed 489 at detail 1
- `held-carbon`: seed 496 at detail 1
- `held-carbon`: seed 535 at detail 1
- `held-carbon`: seed 553 at detail 1
- `held-carbon`: seed 623 at detail 1
- `held-carbon`: seed 632 at detail 1
- `held-carbon`: seed 689 at detail 1
- `held-carbon`: seed 811 at detail 1
- `held-carbon`: seed 843 at detail 1
- `held-carbon`: seed 847 at detail 1
- `held-carbon`: seed 861 at detail 1
- `held-carbon`: seed 880 at detail 1
- `held-carbon`: seed 927 at detail 1
- `held-carbon`: seed 961 at detail 1
- `held-carbon`: seed 992 at detail 1
- `held-carbon`: seed 1016 at detail 1
- `held-carbon`: seed 1029 at detail 1
- `held-carbon`: seed 1037 at detail 1
- `held-carbon`: seed 1057 at detail 1
- `held-carbon`: seed 1059 at detail 1
- `held-carbon`: seed 1069 at detail 1
- `held-carbon`: seed 1073 at detail 1
- `held-carbon`: seed 1108 at detail 1
- `held-carbon`: seed 1111 at detail 1
- `held-carbon`: seed 1145 at detail 1
- `held-carbon`: seed 1225 at detail 1
- `held-carbon`: seed 1228 at detail 1
- `held-carbon`: seed 1314 at detail 1
- `held-carbon`: seed 1317 at detail 1
- `held-carbon`: seed 1336 at detail 1
- `held-carbon`: seed 1343 at detail 1
- `held-carbon`: seed 1350 at detail 1
- `held-carbon`: seed 1361 at detail 1
- `held-carbon`: seed 1365 at detail 1
- `held-carbon`: seed 1407 at detail 1
- `held-carbon`: seed 1411 at detail 1
- `held-carbon`: seed 1450 at detail 1
- `held-carbon`: seed 1451 at detail 1
- `held-carbon`: seed 1455 at detail 1
- `held-carbon`: seed 1467 at detail 1
- `held-carbon`: seed 1487 at detail 1
- `held-turning`: seed 371 at detail 1
- `held-turning`: seed 404 at detail 1
- `held-turning`: seed 435 at detail 1
- `held-turning`: seed 905 at detail 1
- `held-turning`: seed 923 at detail 1
- `held-turning`: seed 1037 at detail 1
- `held-turning`: seed 1073 at detail 1
- `held-turning`: seed 1225 at detail 1
- `held-turning`: seed 1228 at detail 1
- `held-turning`: seed 1455 at detail 1
- `held-turning`: seed 1467 at detail 1
