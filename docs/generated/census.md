Made by `pnpm census` from `packages/nature/src` 1ab1eb13254bbb36, by the rows of `packages/nature/census` 36c4857d6781ad63: 1500 systems of the set first (seeds 1 and up) in the process layout.

Counted: 1500 of 1500 systems.

| Row | Number | Of | What is counted |
| --- | ---: | ---: | --- |
| `systems` | 1 500 |  | Systems made, each read at its own age. |
| `systems-sea` | 300 | 1 500 `systems` | Systems that hold a body counted in `sea`. |
| `bodies` | 31 533 |  | Bodies of those systems, stars, brown dwarfs and remnants among them. |
| `gas` | 2 194 | 31 533 `bodies` | Bodies with iron, rock or ice in them whose gas from the disk presses on what lies under it with 1000 bar or more: gas giants, ice giants and gas dwarfs, hot or not. |
| `solid` | 27 182 | 31 533 `bodies` | Bodies with iron, rock or ice in them that are not in `gas`: planets, moons and lumps. |
| `moons` | 13 051 | 27 182 `solid` | Solid bodies that circle a body with iron, rock or ice in it. |
| `sea` | 479 | 27 182 `solid` | Solid bodies with open water now: those whose class is ocean, sea, eyeball or living world. |
| `ocean` | 402 | 479 `sea` | Those whose class is ocean world. |
| `eyeball` | 21 | 479 `sea` | Those whose class is eyeball world. |
| `sea-m` | 237 | 479 `sea` | Bodies in `sea` that go round a star, brown dwarf or remnant under 3900 K, themselves or with their planet. |
| `sea-k` | 49 | 479 `sea` | Bodies in `sea` that go round a star, brown dwarf or remnant from 3900 to 5300 K, themselves or with their planet. |
| `sea-g` | 22 | 479 `sea` | Bodies in `sea` that go round a star, brown dwarf or remnant from 5300 to 6000 K, themselves or with their planet. |
| `sea-f` | 52 | 479 `sea` | Bodies in `sea` that go round a star, brown dwarf or remnant from 6000 to 7500 K, themselves or with their planet. |
| `sea-hotter` | 119 | 479 `sea` | Bodies in `sea` that go round a star, brown dwarf or remnant of 7500 K or more, themselves or with their planet. |
| `frozen-sea` | 62 | 27 182 `solid` | Solid bodies whose class is frozen sea world. |
| `snowball` | 273 | 27 182 `solid` | Solid bodies whose class is snowball world. |
| `steam` | 1 427 | 27 182 `solid` | Solid bodies whose class is steam world, steam body or steam lump. |
| `steam-m` | 667 | 1 427 `steam` | Bodies in `steam` that go round a star, brown dwarf or remnant under 3900 K, themselves or with their planet. |
| `steam-k` | 227 | 1 427 `steam` | Bodies in `steam` that go round a star, brown dwarf or remnant from 3900 to 5300 K, themselves or with their planet. |
| `steam-g` | 125 | 1 427 `steam` | Bodies in `steam` that go round a star, brown dwarf or remnant from 5300 to 6000 K, themselves or with their planet. |
| `steam-f` | 204 | 1 427 `steam` | Bodies in `steam` that go round a star, brown dwarf or remnant from 6000 to 7500 K, themselves or with their planet. |
| `steam-hotter` | 204 | 1 427 `steam` | Bodies in `steam` that go round a star, brown dwarf or remnant of 7500 K or more, themselves or with their planet. |
| `steam-bar` | 1 420 | 1 427 `steam` | Bodies in `steam` under more than 1 bar of air. |
| `steam-mantle` | 196 | 1 420 `steam-bar` | Those within 1 K of the ground over a mantle of 2000 K (`rockHeatAt`) at the pressure of their air. |
| `steam-unwalked` | 1 238 | 1 420 `steam-bar` | Those whose climate is not followed through a past. |
| `veiled` | 710 | 27 182 `solid` | Solid bodies under more than 10 atmospheres of air whose class is named by the gas that leads it by mass, or is veiled world. |
| `lava` | 30 | 27 182 `solid` | Solid bodies whose class is lava world, lava body or lava lump. |
| `ice` | 20 014 | 27 182 `solid` | Solid bodies whose class is ice world, ice body or ice lump. |
| `desert` | 197 | 27 182 `solid` | Solid bodies whose class is desert world, desert body or desert lump. |
| `barren` | 3 990 | 27 182 `solid` | Solid bodies whose class is barren world, barren body or barren lump. |
| `molten-some` | 1 335 | 27 182 `solid` | Solid bodies with some of their ground molten (`moltenOf` over 0). |
| `molten-half` | 1 285 | 27 182 `solid` | Solid bodies with half of their ground molten or more. |
| `oxygen-0.2` | 88 | 27 182 `solid` | Solid bodies under more than 0.2 bar of oxygen. |
| `oxygen-1` | 82 | 27 182 `solid` | Solid bodies under more than 1 bar of oxygen. |
| `oxygen-10` | 77 | 27 182 `solid` | Solid bodies under more than 10 bar of oxygen. |
| `oxygen-100` | 76 | 27 182 `solid` | Solid bodies under more than 100 bar of oxygen. |
| `oxygen-1000` | 57 | 27 182 `solid` | Solid bodies under more than 1000 bar of oxygen. |
| `oxygen-10000` | 9 | 27 182 `solid` | Solid bodies under more than 10000 bar of oxygen. |
| `oxygen-0.2-sea` | 1 | 88 `oxygen-0.2` | Those that are in `sea`. |
| `methane-1` | 388 | 27 182 `solid` | Solid bodies whose rock gave gas that reduces, holding more than 1 in a million of methane by mole, from their rock and the life in it. |
| `methane-10` | 303 | 27 182 `solid` | Solid bodies whose rock gave gas that reduces, holding more than 10 in a million of methane by mole, from their rock and the life in it. |
| `dioxide-0.1` | 907 | 27 182 `solid` | Solid bodies under more than 0.1 bar of carbon dioxide. |
| `capped` | 371 | 27 182 `solid` | Solid bodies whose cap of carbon dioxide covers the coldest tenth of them (`CAPPED`) over a cage of clathrate, so what it cannot hold there sinks. |
| `thin` | 21 509 | 27 182 `solid` | Solid bodies under less than 10 mbar of air. |
| `thin-100m` | 18 055 | 21 509 `thin` | Those with more than 100 m of water outside their rock, laid over them as ice of 917 kg/m³. |
| `thin-100m-iced` | 17 446 | 18 055 `thin-100m` | Those of them with ice over 0.95 of their face or more. |
| `thin-100m-warm` | 10 | 18 055 `thin-100m` | Those of them whose warmest band is over 273.15 K in the mean of the year. |
| `thin-1km` | 17 614 | 21 509 `thin` | Those with more than 1 km of water outside their rock, laid over them as ice of 917 kg/m³. |
| `thin-1km-iced` | 17 265 | 17 614 `thin-1km` | Those of them with ice over 0.95 of their face or more. |
| `thin-1km-warm` | 6 | 17 614 `thin-1km` | Those of them whose warmest band is over 273.15 K in the mean of the year. |
| `thin-10km` | 16 242 | 21 509 `thin` | Those with more than 10 km of water outside their rock, laid over them as ice of 917 kg/m³. |
| `thin-10km-iced` | 16 227 | 16 242 `thin-10km` | Those of them with ice over 0.95 of their face or more. |
| `thin-10km-warm` | 4 | 16 242 `thin-10km` | Those of them whose warmest band is over 273.15 K in the mean of the year. |
| `walked` | 3 934 | 27 182 `solid` | Solid bodies whose climate is followed through a past of one step or more; that of the others is found at the age read alone. |
| `zone` | 162 | 27 182 `solid` | Solid bodies of 0.1 to 10 Earths with 10^-5 of their mass or more as water outside their rock, between the runaway greenhouse for their mass and the maximum greenhouse of Kopparapu and others (2014) of a star on the main sequence of 2600 to 7200 K. |
| `zone-open` | 46 | 162 `zone` | Those with 10 mbar of air or more and open water, below 330 K. |
| `zone-hot` | 37 | 162 `zone` | Those with 10 mbar of air or more at 330 K or more. |
| `zone-cycling` | 0 | 162 `zone` | Those with 10 mbar of air or more and no open water, below 330 K, whose last step of the past takes turns between frozen and open. |
| `zone-frozen` | 22 | 162 `zone` | Those with 10 mbar of air or more and no open water, below 330 K, that do not cycle. |
| `zone-thin` | 57 | 162 `zone` | Those under less than 10 mbar of air. |
| `braked` | 2 349 | 27 182 `solid` | Solid bodies that circle a star, brown dwarf or remnant and whose spin it has braked to a whole or half number of turns an orbit. |
| `braked-1` | 2 330 | 2 349 `braked` | Those that turn once an orbit. |
| `braked-3:2` | 16 | 2 349 `braked` | Those that turn three times in two orbits. |
| `living` | 155 | 27 182 `solid` | Solid bodies alive at their age. |
| `living-m` | 61 | 155 `living` | Bodies in `living` that go round a star, brown dwarf or remnant under 3900 K, themselves or with their planet. |
| `living-k` | 22 | 155 `living` | Bodies in `living` that go round a star, brown dwarf or remnant from 3900 to 5300 K, themselves or with their planet. |
| `living-g` | 11 | 155 `living` | Bodies in `living` that go round a star, brown dwarf or remnant from 5300 to 6000 K, themselves or with their planet. |
| `living-f` | 14 | 155 `living` | Bodies in `living` that go round a star, brown dwarf or remnant from 6000 to 7500 K, themselves or with their planet. |
| `living-hotter` | 47 | 155 `living` | Bodies in `living` that go round a star, brown dwarf or remnant of 7500 K or more, themselves or with their planet. |
| `living-methane-10` | 83 | 155 `living` | Those holding more than 10 in a million of methane by mole. |
| `living-methane-100` | 79 | 155 `living` | Those holding more than 100 in a million of methane by mole, the least of the Archean. |
| `living-haze-due` | 61 | 79 `living-methane-100` | Those whose methane is at least a tenth of their carbon dioxide by mole, where haze would form; haze is not made. |
| `living-oxygen` | 1 | 155 `living` | Those whose oxygen is over 10^-5 of the Earth's now, 0.2095 by mole, from life or not. |
| `living-oxygenic` | 3 | 155 `living` | Those whose life makes oxygen at their age. |
| `living-oxygenic-risen` | 1 | 3 `living-oxygenic` | Those whose oxygen is over 10^-5 of the Earth's now. |
| `living-ever` | 480 | 27 182 `solid` | Solid bodies in which life began at least once. |
| `living-again` | 195 | 480 `living-ever` | Those in which it began again after an end. |
| `living-ended-dry` | 246 | 480 `living-ever` | Those not alive at their age whose life last ended as their sea dried away. |
| `living-ended-hot` | 49 | 480 `living-ever` | Those not alive at their age whose life last ended as their coldest band passed 395 K. |
| `window` | 1 131 | 27 182 `solid` | Solid bodies whose window to life was ever open, by the surface or by vents. |
| `window-surface` | 1 | 1 131 `window` | Those open by the surface alone. |
| `window-vents` | 1 117 | 1 131 `window` | Those open by vents alone. |
| `window-both` | 13 | 1 131 `window` | Those open by both, at one time or another. |
| `habitable-lifeless` | 90 | 27 182 `solid` | Solid bodies with a billion years or more open to life under 395 K in which life never began. |
| `stars` | 1 985 | 31 533 `bodies` | Bodies born as stars of 0.075 Suns or more, remnants among them. |
| `stars-poor` | 433 | 1 985 `stars` | Those with [Fe/H] under −0.2, the iron of the cloud of their system. |
| `stars-rich` | 210 | 1 985 `stars` | Those with [Fe/H] of +0.2 or more. |
| `stars-white` | 121 | 1 985 `stars` | Those whose class is white dwarf. |
| `stars-giant` | 31 | 1 985 `stars` | Those whose class is a giant of any shade, supergiants and subgiants not among them. |
| `stars-subgiant` | 13 | 1 985 `stars` | Those whose class is a subgiant of any shade. |
| `stars-prime` | 1 702 | 1 985 `stars` | Those in their prime, on the main sequence. |
| `suns` | 237 | 1 702 `stars-prime` | Those of 0.8 to 1.25 Suns. |
| `suns-giant` | 2 | 237 `suns` | Those with a body of M sin i under 13 Jupiters inside 2.5 AU that moves them by more than 20 m/s along the sight. |
| `suns-hot` | 0 | 237 `suns` | Those with a body of M sin i from 0.1 to 13 Jupiters on an orbit shorter than 10 days. |
| `suns-poor` | 124 | 237 `suns` | Those with [Fe/H] from −0.5 to 0. |
| `suns-rich` | 20 | 237 `suns` | Those with [Fe/H] from +0.25 to +0.5. |
| `suns-fischer` | 1 | 237 `suns` | Those with a body of M sin i under 13 Jupiters on an orbit shorter than 4 years that moves them by more than 30 m/s along the sight. |
| `suns-fischer-poor` | 0 | 1 `suns-fischer` | Those with [Fe/H] from −0.5 to 0. |
| `suns-fischer-rich` | 0 | 1 `suns-fischer` | Those with [Fe/H] from +0.25 to +0.5. |
| `stars-light` | 568 | 1 702 `stars-prime` | Those of 0.2 to 0.6 Suns. |
| `stars-light-giant` | 8 | 568 `stars-light` | Those with a body of M sin i under 13 Jupiters inside 2.5 AU that moves them by more than 20 m/s along the sight. |
| `stars-heavy` | 6 | 1 985 `stars` | Those of 1.3 to 2.0 Suns whose class is a subgiant. |
| `stars-heavy-giant` | 0 | 6 `stars-heavy` | Those with a body of M sin i under 13 Jupiters inside 2.5 AU that moves them by more than 20 m/s along the sight. |
| `stars-surveyed` | 919 | 1 702 `stars-prime` | Those of 0.2 to 5 Suns with no other star giving a hundredth of their light or more 0.02 to 3 arcseconds from them on the sky at 45.2 parsecs. |
| `stars-surveyed-weighed` | 2431.3 | 919 `stars-surveyed` | Those weighed each by their mass over 1.75 Suns to the power −0.85, as equation 7 of Nielsen and others (2019) weighs brown dwarfs by the mass of their star. |
| `stars-imaging` | 170 | 919 `stars-surveyed` | Those of 1.5 to 5 Suns. |
| `stars-m` | 540 | 1 702 `stars-prime` | Those of 0.1 to 0.64 Suns whose every other star leaves an orbit of 30 AU round them stable by Holman and Wiegert (1999) at a stretch of 0.5. |
| `stars-m-light` | 421 | 540 `stars-m` | Those of 0.41 Suns or less. |
| `stars-m-light-giant` | 28 | 421 `stars-m-light` | Those with a planet of 1 to 13 Jupiters inside 20 AU. |
| `stars-m-heavy` | 119 | 540 `stars-m` | Those of over 0.41 Suns. |
| `stars-m-heavy-giant` | 26 | 119 `stars-m-heavy` | Those with a planet of 1 to 13 Jupiters inside 20 AU. |
| `stars-low` | 1 016 | 1 702 `stars-prime` | Those of 0.088 to 0.71 Suns. |
| `stars-low-hot` | 1 | 1 016 `stars-low` | Those with a planet of 0.6 to 2 Jupiter radii on an orbit of 1 to 10 days. |
| `fgk` | 368 | 1 702 `stars-prime` | Those from 3900 to 7500 K with no other star giving three quarters of their light or more. |
| `hab` | 245 | 1 702 `stars-prime` | Those from 4800 to 6300 K. |
| `hab-alone` | 87 | 245 `hab` | Those with no other star. |
| `lenses` | 833 | 1 702 `stars-prime` | Those of 0.1 to 1.1 Suns with no body of 0.03 of their mass or more, or that they are 0.03 of, at a separation on the sky of 0.1 to 10 times 8.1 AU times their mass in Suns. |
| `planets` | 16 261 | 31 533 `bodies` | Bodies with iron, rock or ice in them under 13 Jupiters that circle a star, brown dwarf or remnant. |
| `imaged` | 15 | 16 261 `planets` | Planets of 5 to 13 Jupiters from 10 to 100 AU around a star in `stars-imaging`, each counted. |
| `dwarfs` | 19 | 31 533 `bodies` | Bodies of 13 to 80 Jupiters from 10 to 100 AU around a star in `stars-surveyed`, born as a star or in the disk, each counted. |
| `giants` | 377 | 31 533 `bodies` | Bodies but stars of 0.075 Suns or more around a star, brown dwarf or remnant, of M sin i from 30 to 6000 Earths. |
| `giants-near` | 102 | 377 `giants` | Those within 5 AU. |
| `giants-stretch-0` | 88 | 102 `giants-near` | Those with a stretch from 0 to 0.1. |
| `giants-stretch-0.1` | 8 | 102 `giants-near` | Those with a stretch from 0.1 to 0.3. |
| `giants-stretch-0.3` | 5 | 102 `giants-near` | Those with a stretch from 0.3 to 0.5. |
| `giants-stretch-0.5` | 1 | 102 `giants-near` | Those with a stretch from 0.5 to 1. |
| `giants-sun` | 48 | 377 `giants` | Those that circle a star in `suns`. |
| `giants-sun-0.03` | 0 | 48 `giants-sun` | Those from 0.03 to 0.105 AU. |
| `giants-sun-0.1` | 2 | 48 `giants-sun` | Those from 0.105 to 0.37 AU. |
| `giants-sun-0.4` | 3 | 48 `giants-sun` | Those from 0.37 to 1.3 AU. |
| `giants-sun-1.3` | 4 | 48 `giants-sun` | Those from 1.3 to 4.6 AU. |
| `giants-sun-4.6` | 25 | 48 `giants-sun` | Those from 4.6 to 16 AU. |
| `giants-sun-16` | 10 | 48 `giants-sun` | Those from 16 to 30 AU. |
| `small-fgk` | 424 | 16 261 `planets` | Planets of 1 to 4 Earth radii on orbits of 0.5 to 128 days around a star in `fgk`. |
| `small-fgk-1-0.5` | 64 | 424 `small-fgk` | Those of 1 to 2 Earth radii on orbits of 0.5 to 8 days. |
| `small-fgk-1-8` | 168 | 424 `small-fgk` | Those of 1 to 2 Earth radii on orbits of 8 to 32 days. |
| `small-fgk-1-32` | 47 | 424 `small-fgk` | Those of 1 to 2 Earth radii on orbits of 32 to 128 days. |
| `small-fgk-2-0.5` | 45 | 424 `small-fgk` | Those of 2 to 4 Earth radii on orbits of 0.5 to 8 days. |
| `small-fgk-2-8` | 63 | 424 `small-fgk` | Those of 2 to 4 Earth radii on orbits of 8 to 32 days. |
| `small-fgk-2-32` | 37 | 424 `small-fgk` | Those of 2 to 4 Earth radii on orbits of 32 to 128 days. |
| `hab-zone` | 32 | 16 261 `planets` | Planets of 0.5 to 1.5 Earth radii around a star in `hab` whose light at their half-axis lies between the runaway greenhouse of an Earth and the maximum greenhouse of Kopparapu and others (2014). |
| `hab-zone-alone` | 16 | 32 `hab-zone` | Those whose star has no other star. |
| `lenses-cold` | 252 | 16 261 `planets` | Planets around a star in `lenses` of 5·10^-5 to 0.03 of its mass whose separation on the sky over 8.1 AU times its mass in Suns, the separation of Suzuki and others (2016), is from 0.3 to 5. |
| `pairs` | 1 252 | 16 261 `planets` | Planets of 1 Earth radius or more on orbits shorter than 100 days with another such planet next inside them around their star: each pair counted by its outer planet. |
| `pairs-hill-10` | 213 | 1 252 `pairs` | Those whose orbits lie under 10 mutual Hill radii apart. |
| `pairs-hill-20` | 745 | 1 252 `pairs` | Those whose orbits lie 10 to 20 mutual Hill radii apart. |
| `pairs-hill-wide` | 294 | 1 252 `pairs` | Those whose orbits lie 20 or more mutual Hill radii apart. |
| `pairs-like` | 857 | 1 252 `pairs` | Those whose outer planet is under 1.14 times as wide as the inner one. |
| `pairs-larger` | 693 | 1 252 `pairs` | Those whose outer planet is the larger. |
| `inner-many` | 1 780 | 16 261 `planets` | Planets of 1 Earth radius or more on orbits shorter than 100 days with another such planet around their star. |
| `inner-many-round` | 1 659 | 1 780 `inner-many` | Those with a stretch under 0.05. |
| `inner-many-stretched` | 45 | 1 780 `inner-many` | Those with a stretch of 0.1 or more. |
| `rocky` | 17 | 16 261 `planets` | Planets of 0.5 to 10 Earths under 2 Earth radii with no gas from the disk and under 0.05 of ice around a star in its prime of 4500 to 6500 K. |
| `rocky-poor` | 0 | 17 `rocky` | Those whose iron is under 0.25 of their iron and rock. |
| `rocky-rich` | 0 | 17 `rocky` | Those whose iron is of 0.40 or more of their iron and rock. |
| `rocky-below` | 0 | 17 `rocky` | Those whose iron share is under that of the solids of their cloud by more than 0.05 inside the sulfur line. |
| `rocky-own` | 17 | 17 `rocky` | Those whose iron share is within 0.05 of that of the solids of their cloud inside the sulfur line. |
| `rocky-above` | 0 | 17 `rocky` | Those whose iron share is over that of the solids of their cloud by 0.05 or more inside the sulfur line. |
| `young-3` | 36 | 1 985 `stars` | Stars of 0.13 Suns or more read at under 3 million years. |
| `young-3-gas` | 20 | 36 `young-3` | Those with a disk that holds gas and dust and reaches in to where dust is 900 K or hotter, the square of 1500 K over 900 K times the edge where it is 1500 K. |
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
| 0.1 to 0.18 | 202 | 57 |
| 0.18 to 0.32 | 204 | 93 |
| 0.32 to 0.56 | 186 | 74 |
| 0.56 to 0.8 | 118 | 44 |
| 0.8 to 1 | 70 | 33 |
| 1 to 1.25 | 89 | 28 |
| 1.25 to 1.6 | 97 | 35 |
| 1.6 to 2 | 72 | 25 |

S_bin as Moe and Kratter (2021) define it: the share of hosts with a companion of at least 0.075 Suns in a range over that share of the stars of their masses, each bin of mass weighed by its hosts, with the Poisson error of the hosts. Within 32 AU the range is of the half-axis, as radial velocities find it; from 32 to 320 AU of the separation on the sky, as imaging finds it, and of companions in their prime only. Beside it the measured S_bin.

| Range (AU) | By | Stars with one | Hosts with one | Hosts with one if as the stars | S_bin | Measured |
| --- | --- | ---: | ---: | ---: | ---: | --- |
| 0 to 1 | half-axis | 60 | 0 | 23.02 | 0.00 ± 0.04 | 0, their model |
| 1 to 3.2 | half-axis | 46 | 0 | 17.67 | 0.00 ± 0.06 | under 0.07 |
| 3.2 to 10 | half-axis | 52 | 0 | 19.78 | 0.00 ± 0.05 | 0.14 (0.06 to 0.25) |
| 10 to 32 | half-axis | 51 | 0 | 19.30 | 0.00 ± 0.05 | 0.29 (0.19 to 0.48) |
| 32 to 100 | sky | 33 | 1 | 12.73 | 0.08 ± 0.08 | 0.62 (0.39 to 0.85) |
| 100 to 320 | sky | 32 | 7 | 11.97 | 0.58 ± 0.22 | 0.87 (0.65 to 1.09) |

Tracks: the planets in gas under 0.3 Jupiters, whose heat from inside is read from the table of tracks of cooling (`GAS_COOLINGS` in `src/coolings.ts`), and those of them past where it was made. Each of these reads the value the table has at its edge.

| Planets | Number |
| --- | ---: |
| read from the table | 1 842 |
| lighter than its lightest | 0 |
| next to a share of gas at which the full track finds no width | 2 |

Flaws: solid bodies whose parts disagree with each other by `flawsOf`, the flaws `pnpm consistency` finds, in each system above at its own age and in the first 1 000 made again at 0.03 billion years. A flaw fails the census, naming its seed, body and flaw, and no sheet is written, so each count of flawed bodies here is 0.

| Read at | Systems | Solid bodies | Flawed |
| --- | ---: | ---: | ---: |
| its own age | 1 500 | 27 182 | 0 |
| 0.03 billion years | 1 000 | 13 318 | 0 |

Detail: the solid bodies of the first 200 systems, each made again at details 2 and 4 right after detail 1, its answer at each read by the name of the body (issue #45). An answer that hangs on the length of a step is a fault of the model.

| Row | Number | Of | What is counted |
| --- | ---: | ---: | --- |
| `detail-bodies` | 3 546 |  | Solid bodies found by their name in their system at detail 1 and at 2. |
| `detail-lone` | 0 |  | Solid bodies found at detail 1 or at 2 but not at both. |
| `detail-heat` | 11 | 3 546 `detail-bodies` | Those whose heat differs by more than 5 K between detail 1 and 2. |
| `detail-class` | 5 | 3 546 `detail-bodies` | Those of another class at detail 2 than at 1. |
| `detail-life` | 2 | 3 546 `detail-bodies` | Those that hold life at detail 1 or at 2 but not at both. |
| `detail-oxygen` | 0 | 3 546 `detail-bodies` | Those whose oxygen differs by more than a factor of 2 between detail 1 and 2, less than 0.01 bar counting as that. |
| `detail-unsettled` | 5 | 3 546 `detail-bodies` | Those whose heat at detail 4 is more than 5 K from that at 2 and further from it than 0.5 of the gap between 1 and 2, or whose class at 4 is not that at 2, or that are not found at 4. |

Turns: the past each solid body of the first 200 systems keeps (`vent.past`), at each detail above, read step by step (issue #530). A body counts once in a row. Those of the turned rows and of the spikes for another cause are named below with the steps that put them there, the first shown with its neighbours. `docs/held.json` in `packages/nature` holds the counts of turns, of spikes for another cause and of issue #45 above; a count over the one held fails the census.

| Row | Number | What is counted |
| --- | ---: | --- |
| `detail-turned-1` | 2 | Bodies whose state of a step, laid, frozen through, flooded or open, differs from both its neighbours at two steps in a row, at detail 1. |
| `detail-spiked-other-1` | 26 | Bodies with a step after 10 million years more than 10 K from both its neighbours the same way, for another cause, at detail 1. |
| `detail-spiked-star-1` | 25 | Bodies with a step after 10 million years more than 10 K from both its neighbours the same way, where the light of the step stands more than a tenth from a neighbour's, at detail 1. |
| `detail-spiked-impact-1` | 3 | Bodies with a step after 10 million years more than 10 K from both its neighbours the same way, on the step where its record of impacts begins, at detail 1. |
| `detail-turned-2` | 1 | Bodies whose state of a step, laid, frozen through, flooded or open, differs from both its neighbours at two steps in a row, at detail 2. |
| `detail-spiked-other-2` | 28 | Bodies with a step after 10 million years more than 10 K from both its neighbours the same way, for another cause, at detail 2. |
| `detail-spiked-star-2` | 22 | Bodies with a step after 10 million years more than 10 K from both its neighbours the same way, where the light of the step stands more than a tenth from a neighbour's, at detail 2. |
| `detail-spiked-impact-2` | 6 | Bodies with a step after 10 million years more than 10 K from both its neighbours the same way, on the step where its record of impacts begins, at detail 2. |
| `detail-turned-4` | 3 | Bodies whose state of a step, laid, frozen through, flooded or open, differs from both its neighbours at two steps in a row, at detail 4. |
| `detail-spiked-other-4` | 27 | Bodies with a step after 10 million years more than 10 K from both its neighbours the same way, for another cause, at detail 4. |
| `detail-spiked-star-4` | 20 | Bodies with a step after 10 million years more than 10 K from both its neighbours the same way, where the light of the step stands more than a tenth from a neighbour's, at detail 4. |
| `detail-spiked-impact-4` | 6 | Bodies with a step after 10 million years more than 10 K from both its neighbours the same way, on the step where its record of impacts begins, at detail 4. |

- `detail-turned-1`: seed 37 Elmix, snowball world: 2 from 786 Myr, laid+flooded+open / bare / laid+flooded+open / bare
- `detail-turned-1`: seed 37 Vishax, frozen sea world: 1 from 787 Myr, bare / laid+flooded / laid+flooded+open / laid+flooded
- `detail-spiked-other-1`: seed 11 Tadom, snowball world: 1 from 5007 Myr, 1527 / 52 / 65 K
- `detail-spiked-other-1`: seed 25 Olx, living world: 1 from 182 Myr, 205 / 324 / 309 K
- `detail-spiked-other-1`: seed 35 Vilil, barren world: 3 from 562 Myr, 1763 / 1781 / 1723 K
- `detail-spiked-other-1`: seed 37 Ardois, carbon dioxide world: 1 from 785 Myr, 462 / 591 / 280 K
- `detail-spiked-other-1`: seed 44 Suliis, barren world: 1 from 316 Myr, 1317 / 1362 / 1112 K
- `detail-spiked-other-1`: seed 59 Arvel, desert world: 1 from 16.3 Myr, 652 / 630 / 649 K
- `detail-spiked-other-1`: seed 91 Taraon, snowball world: 1 from 8825 Myr, 1548 / 38 / 49 K
- `detail-spiked-other-1`: seed 115 Armith, ice world: 1 from 286 Myr, 224 / 245 / 225 K
- `detail-spiked-other-1`: seed 115 Molion, frozen sea world: 2 from 132 Myr, 179 / 254 / 193 K
- `detail-spiked-other-1`: seed 115 Rinox, desert world: 2 from 149 Myr, 420 / 615 / 308 K
- `detail-spiked-other-1`: seed 125 Arm, ice world: 1 from 316 Myr, 499 / 646 / 399 K
- `detail-spiked-other-1`: seed 125 Hashaon, snowball world: 2 from 91.6 Myr, 206 / 316 / 297 K
- `detail-spiked-other-1`: seed 125 Haves, barren world: 1 from 316 Myr, 477 / 533 / 489 K
- `detail-spiked-other-1`: seed 125 Sunom, barren world: 3 from 117 Myr, 1041 / 1221 / 1185 K
- `detail-spiked-other-1`: seed 153 Zetul, oxygen world: 1 from 2371 Myr, 1488 / 1565 / 1519 K
- `detail-spiked-other-1`: seed 158 Arnoon, steam world: 1 from 152 Myr, 562 / 646 / 511 K
- `detail-spiked-other-1`: seed 158 Elven, desert world: 1 from 75.7 Myr, 403 / 383 / 395 K
- `detail-spiked-other-1`: seed 158 Hashais, desert world: 1 from 309 Myr, 514 / 532 / 520 K
- `detail-spiked-other-1`: seed 158 Olveis, carbon dioxide world: 8 from 35.7 Myr, 1769 / 1271 / 1301 K
- `detail-spiked-other-1`: seed 158 Sumil, desert world: 1 from 269 Myr, 402 / 302 / 385 K
- `detail-spiked-other-1`: seed 158 Tamix, steam world: 2 from 237 Myr, 1297 / 1081 / 1092 K
- `detail-spiked-other-1`: seed 158 Vimiis, desert world: 6 from 74.2 Myr, 642 / 615 / 629 K
- `detail-spiked-other-1`: seed 164 Hanoon, oxygen world: 1 from 1778 Myr, 1447 / 1476 / 1337 K
- `detail-spiked-other-1`: seed 169 Ken, steam world: 2 from 23.7 Myr, 1619 / 1345 / 1587 K
- `detail-spiked-other-1`: seed 169 Olmix, desert world: 3 from 12.6 Myr, 545 / 574 / 563 K
- `detail-spiked-other-1`: seed 173 Elmiis, barren world: 1 from 1678 Myr, 865 / 1076 / 570 K
- `detail-turned-2`: seed 37 Vishax, frozen sea world: 1 from 787 Myr, bare / laid+flooded / laid+flooded+open / laid+flooded
- `detail-spiked-other-2`: seed 11 Tadom, snowball world: 1 from 5007 Myr, 1527 / 52 / 65 K
- `detail-spiked-other-2`: seed 25 Olx, living world: 1 from 157 Myr, 205 / 316 / 302 K
- `detail-spiked-other-2`: seed 35 Vilil, barren world: 2 from 1124 Myr, 1545 / 1443 / 1462 K
- `detail-spiked-other-2`: seed 37 Ardois, carbon dioxide world: 1 from 785 Myr, 461 / 588 / 280 K
- `detail-spiked-other-2`: seed 37 Elmix, snowball world: 1 from 787 Myr, 556 / 646 / 603 K
- `detail-spiked-other-2`: seed 44 Suliis, barren world: 1 from 316 Myr, 1317 / 1363 / 1225 K
- `detail-spiked-other-2`: seed 59 Arvel, desert world: 1 from 16.3 Myr, 652 / 630 / 649 K
- `detail-spiked-other-2`: seed 91 Taraon, snowball world: 1 from 8825 Myr, 1548 / 38 / 49 K
- `detail-spiked-other-2`: seed 115 Molion, frozen sea world: 2 from 266 Myr, 230 / 246 / 235 K
- `detail-spiked-other-2`: seed 115 Rinox, desert world: 2 from 149 Myr, 420 / 615 / 308 K
- `detail-spiked-other-2`: seed 125 Arm, ice world: 1 from 316 Myr, 483 / 646 / 400 K
- `detail-spiked-other-2`: seed 125 Elnoth, barren world: 1 from 181 Myr, 497 / 510 / 486 K
- `detail-spiked-other-2`: seed 125 Hashaon, snowball world: 2 from 87.3 Myr, 206 / 311 / 290 K
- `detail-spiked-other-2`: seed 125 Haves, barren world: 1 from 316 Myr, 479 / 507 / 492 K
- `detail-spiked-other-2`: seed 125 Sunom, barren world: 2 from 174 Myr, 497 / 866 / 802 K
- `detail-spiked-other-2`: seed 137 Elnol, barren world: 1 from 145 Myr, 1657 / 381 / 392 K
- `detail-spiked-other-2`: seed 139 Vitul, barren world: 1 from 205 Myr, 1310 / 1408 / 1317 K
- `detail-spiked-other-2`: seed 144 Kelim, barren world: 3 from 365 Myr, 1292 / 1403 / 1334 K
- `detail-spiked-other-2`: seed 153 Zetul, oxygen world: 3 from 2054 Myr, 1490 / 1631 / 1565 K
- `detail-spiked-other-2`: seed 158 Elven, desert world: 1 from 75.7 Myr, 403 / 383 / 395 K
- `detail-spiked-other-2`: seed 158 Olveis, carbon dioxide world: 8 from 35.7 Myr, 1770 / 1271 / 1301 K
- `detail-spiked-other-2`: seed 158 Sumil, desert world: 1 from 269 Myr, 403 / 302 / 329 K
- `detail-spiked-other-2`: seed 158 Tamix, steam world: 2 from 237 Myr, 1295 / 1080 / 1092 K
- `detail-spiked-other-2`: seed 158 Vimiis, desert world: 7 from 74.2 Myr, 642 / 616 / 630 K
- `detail-spiked-other-2`: seed 164 Hanoon, oxygen world: 1 from 1778 Myr, 1448 / 1479 / 1442 K
- `detail-spiked-other-2`: seed 169 Ken, steam world: 1 from 23.7 Myr, 1576 / 1349 / 1590 K
- `detail-spiked-other-2`: seed 169 Olmix, desert world: 2 from 12.6 Myr, 565 / 575 / 564 K
- `detail-spiked-other-2`: seed 173 Elmiis, barren world: 1 from 1678 Myr, 865 / 1081 / 566 K
- `detail-turned-4`: seed 37 Vishax, frozen sea world: 1 from 787 Myr, bare / laid+flooded / laid+flooded+open / laid+flooded
- `detail-turned-4`: seed 105 Zedom, snowball world: 1 from 2.73 Myr, bare / laid+flooded+open / laid+flooded / laid+flooded+open
- `detail-turned-4`: seed 125 Arm, ice world: 1 from 79.9 Myr, laid+flooded / laid+flooded+open / laid+flooded / laid+flooded+open
- `detail-spiked-other-4`: seed 11 Tadom, snowball world: 1 from 5007 Myr, 1527 / 52 / 65 K
- `detail-spiked-other-4`: seed 25 Olx, living world: 1 from 145 Myr, 205 / 305 / 293 K
- `detail-spiked-other-4`: seed 37 Ardois, carbon dioxide world: 2 from 785 Myr, 461 / 587 / 280 K
- `detail-spiked-other-4`: seed 37 Elmix, snowball world: 1 from 787 Myr, 551 / 646 / 596 K
- `detail-spiked-other-4`: seed 37 Vishax, frozen sea world: 1 from 786 Myr, 348 / 283 / 293 K
- `detail-spiked-other-4`: seed 39 Nodor, barren world: 1 from 17.8 Myr, 329 / 354 / 333 K
- `detail-spiked-other-4`: seed 44 Suliis, barren world: 1 from 316 Myr, 1317 / 1362 / 1310 K
- `detail-spiked-other-4`: seed 66 Moras, carbon dioxide world: 3 from 10.7 Myr, 1601 / 611 / 626 K
- `detail-spiked-other-4`: seed 91 Taraon, snowball world: 1 from 8825 Myr, 1548 / 38 / 49 K
- `detail-spiked-other-4`: seed 115 Kenor, steam world: 2 from 327 Myr, 1514 / 1410 / 1493 K
- `detail-spiked-other-4`: seed 115 Molion, frozen sea world: 2 from 298 Myr, 251 / 239 / 252 K
- `detail-spiked-other-4`: seed 115 Rinox, desert world: 2 from 149 Myr, 420 / 615 / 308 K
- `detail-spiked-other-4`: seed 125 Arm, ice world: 2 from 80.6 Myr, 272 / 291 / 277 K
- `detail-spiked-other-4`: seed 125 Elnoth, barren world: 1 from 274 Myr, 523 / 576 / 537 K
- `detail-spiked-other-4`: seed 125 Hashaon, snowball world: 2 from 87.3 Myr, 206 / 311 / 290 K
- `detail-spiked-other-4`: seed 125 Sunom, barren world: 1 from 175 Myr, 502 / 879 / 826 K
- `detail-spiked-other-4`: seed 125 Vilin, ice world: 1 from 317 Myr, 444 / 646 / 384 K
- `detail-spiked-other-4`: seed 139 Vitul, barren world: 1 from 205 Myr, 1309 / 1403 / 1342 K
- `detail-spiked-other-4`: seed 144 Kelim, barren world: 2 from 365 Myr, 1292 / 1403 / 1353 K
- `detail-spiked-other-4`: seed 153 Zetul, oxygen world: 1 from 2054 Myr, 1492 / 1634 / 1617 K
- `detail-spiked-other-4`: seed 158 Elven, desert world: 1 from 75.7 Myr, 403 / 383 / 395 K
- `detail-spiked-other-4`: seed 158 Olveis, carbon dioxide world: 5 from 35.7 Myr, 1770 / 1271 / 1287 K
- `detail-spiked-other-4`: seed 158 Sumil, desert world: 1 from 269 Myr, 403 / 302 / 329 K
- `detail-spiked-other-4`: seed 158 Vimiis, desert world: 3 from 93.3 Myr, 538 / 551 / 535 K
- `detail-spiked-other-4`: seed 166 Olvea, barren world: 1 from 13.3 Myr, 1562 / 437 / 449 K
- `detail-spiked-other-4`: seed 169 Ken, steam world: 1 from 23.7 Myr, 1479 / 1324 / 1532 K
- `detail-spiked-other-4`: seed 173 Elmiis, barren world: 1 from 1676 Myr, 956 / 1118 / 1082 K

Unconverged: the systems in which each solver (`SOLVERS` in `src/solve.ts`) ran out of rounds before its tolerance, `rounds` without coming back to a round it had, in what the steps rest on that the past of a body shown keeps, by itself or by a body it was before a blow, at detail 1 for every system and at details 1, 2, 4 for the first 200. The row `number` is no solver: it counts the systems in which a value that is not a number was read, also in a step that was left, and stays 0. `rise-jump` closed round a jump of the climate itself, which no more rounds would meet. A result taken from a store carries the solvers that missed in it, so a system counts once however often it reads one. The count is a record: no answer reads it. A solver that seldom misses, any but `rounds`, `width`, `event`, `cold-trap`, `rime`, `rise`, `rise-jump`, is named below with the systems it missed in.

| Solver | detail 1, 1 500 systems | detail 1, first 200 | detail 2, first 200 | detail 4, first 200 |
| --- | ---: | ---: | ---: | ---: |
| `rounds` | 20 | 2 | 2 | 3 |
| `laying` | 0 | 0 | 0 | 0 |
| `leaving` | 0 | 0 | 0 | 0 |
| `width` | 10 | 1 | 2 | 3 |
| `walk-width` | 0 | 0 | 0 | 0 |
| `crossing` | 0 | 0 | 0 | 0 |
| `event` | 47 | 7 | 5 | 6 |
| `sending` | 0 | 0 | 0 | 0 |
| `root` | 0 | 0 | 0 | 0 |
| `relax` | 0 | 0 | 0 | 0 |
| `stirring` | 0 | 0 | 0 | 0 |
| `sharing` | 0 | 0 | 0 | 0 |
| `cold-trap` | 199 | 25 | 25 | 26 |
| `rime` | 482 | 55 | 55 | 54 |
| `rise` | 4 | 0 | 0 | 0 |
| `rise-jump` | 187 | 18 | 19 | 21 |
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
| `fled-nitrogen` | 0 | 0 | 0 | 0 |
| `nights` | 0 | 0 | 0 | 0 |
| `number` | 0 | 0 | 0 | 0 |
| `mantle-oxygen` | 0 | 0 | 0 | 0 |
| `sea-heat` | 11 | 1 | 2 | 1 |
| `steps` | 1 | 0 | 0 | 0 |
| `heat-balance` | 0 | 0 | 0 | 0 |
| `wind` | 0 | 0 | 0 | 0 |
| `warmth` | 2 | 0 | 0 | 0 |
| `face` | 0 | 0 | 0 | 0 |
| `climate` | 0 | 0 | 0 | 0 |
| `outflow` | 5 | 0 | 0 | 0 |
| `envelope` | 37 | 7 | 7 | 7 |
| `held-carbon` | 19 | 1 | 1 | 1 |
| `held-turning` | 1 | 0 | 0 | 1 |
| `deck` | 0 | 0 | 0 | 0 |

- `sea-heat`: seed 25 at detail 2
- `sea-heat`: seed 125 at detail 1
- `sea-heat`: seed 125 at detail 2
- `sea-heat`: seed 125 at detail 4
- `sea-heat`: seed 236 at detail 1
- `sea-heat`: seed 329 at detail 1
- `sea-heat`: seed 409 at detail 1
- `sea-heat`: seed 424 at detail 1
- `sea-heat`: seed 484 at detail 1
- `sea-heat`: seed 747 at detail 1
- `sea-heat`: seed 894 at detail 1
- `sea-heat`: seed 1087 at detail 1
- `sea-heat`: seed 1314 at detail 1
- `sea-heat`: seed 1361 at detail 1
- `steps`: seed 691 at detail 1
- `warmth`: seed 1313 at detail 1
- `warmth`: seed 1385 at detail 1
- `outflow`: seed 231 at detail 1
- `outflow`: seed 261 at detail 1
- `outflow`: seed 893 at detail 1
- `outflow`: seed 962 at detail 1
- `outflow`: seed 1482 at detail 1
- `envelope`: seed 1 at detail 1
- `envelope`: seed 1 at detail 2
- `envelope`: seed 1 at detail 4
- `envelope`: seed 29 at detail 1
- `envelope`: seed 29 at detail 2
- `envelope`: seed 29 at detail 4
- `envelope`: seed 49 at detail 1
- `envelope`: seed 49 at detail 2
- `envelope`: seed 49 at detail 4
- `envelope`: seed 102 at detail 1
- `envelope`: seed 102 at detail 2
- `envelope`: seed 102 at detail 4
- `envelope`: seed 106 at detail 1
- `envelope`: seed 106 at detail 2
- `envelope`: seed 106 at detail 4
- `envelope`: seed 151 at detail 1
- `envelope`: seed 151 at detail 2
- `envelope`: seed 151 at detail 4
- `envelope`: seed 185 at detail 1
- `envelope`: seed 185 at detail 2
- `envelope`: seed 185 at detail 4
- `envelope`: seed 238 at detail 1
- `envelope`: seed 267 at detail 1
- `envelope`: seed 296 at detail 1
- `envelope`: seed 303 at detail 1
- `envelope`: seed 352 at detail 1
- `envelope`: seed 399 at detail 1
- `envelope`: seed 450 at detail 1
- `envelope`: seed 567 at detail 1
- `envelope`: seed 614 at detail 1
- `envelope`: seed 648 at detail 1
- `envelope`: seed 753 at detail 1
- `envelope`: seed 765 at detail 1
- `envelope`: seed 874 at detail 1
- `envelope`: seed 920 at detail 1
- `envelope`: seed 951 at detail 1
- `envelope`: seed 1014 at detail 1
- `envelope`: seed 1051 at detail 1
- `envelope`: seed 1077 at detail 1
- `envelope`: seed 1082 at detail 1
- `envelope`: seed 1141 at detail 1
- `envelope`: seed 1243 at detail 1
- `envelope`: seed 1246 at detail 1
- `envelope`: seed 1275 at detail 1
- `envelope`: seed 1277 at detail 1
- `envelope`: seed 1286 at detail 1
- `envelope`: seed 1289 at detail 1
- `envelope`: seed 1319 at detail 1
- `envelope`: seed 1329 at detail 1
- `envelope`: seed 1401 at detail 1
- `envelope`: seed 1472 at detail 1
- `held-carbon`: seed 105 at detail 1
- `held-carbon`: seed 105 at detail 2
- `held-carbon`: seed 105 at detail 4
- `held-carbon`: seed 236 at detail 1
- `held-carbon`: seed 285 at detail 1
- `held-carbon`: seed 329 at detail 1
- `held-carbon`: seed 380 at detail 1
- `held-carbon`: seed 424 at detail 1
- `held-carbon`: seed 486 at detail 1
- `held-carbon`: seed 815 at detail 1
- `held-carbon`: seed 939 at detail 1
- `held-carbon`: seed 1015 at detail 1
- `held-carbon`: seed 1052 at detail 1
- `held-carbon`: seed 1125 at detail 1
- `held-carbon`: seed 1300 at detail 1
- `held-carbon`: seed 1314 at detail 1
- `held-carbon`: seed 1317 at detail 1
- `held-carbon`: seed 1338 at detail 1
- `held-carbon`: seed 1361 at detail 1
- `held-carbon`: seed 1451 at detail 1
- `held-carbon`: seed 1487 at detail 1
- `held-turning`: seed 105 at detail 4
- `held-turning`: seed 1314 at detail 1
