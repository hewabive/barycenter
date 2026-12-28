Made by `pnpm census` from `packages/nature/src` 97947c1be209fc12, by the rows of `packages/nature/census` 458b30eabb0dbe51: 1500 systems of the set first (seeds 1 and up) in the process layout.

Counted: 1500 of 1500 systems.

| Row | Number | Of | What is counted |
| --- | ---: | ---: | --- |
| `systems` | 1 500 |  | Systems made, each read at its own age. |
| `systems-sea` | 375 | 1 500 `systems` | Systems that hold a body counted in `sea`. |
| `bodies` | 43 938 |  | Bodies of those systems, stars, brown dwarfs and remnants among them. |
| `gas` | 1 629 | 43 938 `bodies` | Bodies with iron, rock or ice in them whose gas from the disk presses on what lies under it with 1000 bar or more: gas giants, ice giants and gas dwarfs, hot or not. |
| `solid` | 40 152 | 43 938 `bodies` | Bodies with iron, rock or ice in them that are not in `gas`: planets, moons and lumps. |
| `moons` | 16 378 | 40 152 `solid` | Solid bodies that circle a body with iron, rock or ice in it. |
| `sea` | 589 | 40 152 `solid` | Solid bodies with open water now: those whose class is ocean, sea, eyeball or living world. |
| `ocean` | 481 | 589 `sea` | Those whose class is ocean world. |
| `eyeball` | 16 | 589 `sea` | Those whose class is eyeball world. |
| `sea-m` | 194 | 589 `sea` | Bodies in `sea` that go round a star, brown dwarf or remnant under 3900 K, themselves or with their planet. |
| `sea-k` | 94 | 589 `sea` | Bodies in `sea` that go round a star, brown dwarf or remnant from 3900 to 5300 K, themselves or with their planet. |
| `sea-g` | 69 | 589 `sea` | Bodies in `sea` that go round a star, brown dwarf or remnant from 5300 to 6000 K, themselves or with their planet. |
| `sea-f` | 154 | 589 `sea` | Bodies in `sea` that go round a star, brown dwarf or remnant from 6000 to 7500 K, themselves or with their planet. |
| `sea-hotter` | 78 | 589 `sea` | Bodies in `sea` that go round a star, brown dwarf or remnant of 7500 K or more, themselves or with their planet. |
| `frozen-sea` | 166 | 40 152 `solid` | Solid bodies whose class is frozen sea world. |
| `snowball` | 1 484 | 40 152 `solid` | Solid bodies whose class is snowball world. |
| `steam` | 1 842 | 40 152 `solid` | Solid bodies whose class is steam world, steam body or steam lump. |
| `steam-m` | 367 | 1 842 `steam` | Bodies in `steam` that go round a star, brown dwarf or remnant under 3900 K, themselves or with their planet. |
| `steam-k` | 340 | 1 842 `steam` | Bodies in `steam` that go round a star, brown dwarf or remnant from 3900 to 5300 K, themselves or with their planet. |
| `steam-g` | 182 | 1 842 `steam` | Bodies in `steam` that go round a star, brown dwarf or remnant from 5300 to 6000 K, themselves or with their planet. |
| `steam-f` | 429 | 1 842 `steam` | Bodies in `steam` that go round a star, brown dwarf or remnant from 6000 to 7500 K, themselves or with their planet. |
| `steam-hotter` | 524 | 1 842 `steam` | Bodies in `steam` that go round a star, brown dwarf or remnant of 7500 K or more, themselves or with their planet. |
| `steam-bar` | 1 793 | 1 842 `steam` | Bodies in `steam` under more than 1 bar of air. |
| `steam-mantle` | 122 | 1 793 `steam-bar` | Those within 1 K of the ground over a mantle of 2000 K (`rockHeatAt`) at the pressure of their air. |
| `steam-unwalked` | 1 130 | 1 793 `steam-bar` | Those whose climate is not followed through a past. |
| `veiled` | 1 161 | 40 152 `solid` | Solid bodies under more than 10 atmospheres of air whose class is named by the gas that leads it by mass, or is veiled world. |
| `lava` | 155 | 40 152 `solid` | Solid bodies whose class is lava world, lava body or lava lump. |
| `ice` | 27 224 | 40 152 `solid` | Solid bodies whose class is ice world, ice body or ice lump. |
| `desert` | 269 | 40 152 `solid` | Solid bodies whose class is desert world, desert body or desert lump. |
| `barren` | 7 262 | 40 152 `solid` | Solid bodies whose class is barren world, barren body or barren lump. |
| `molten-some` | 1 815 | 40 152 `solid` | Solid bodies with some of their ground molten (`moltenOf` over 0). |
| `molten-half` | 1 591 | 40 152 `solid` | Solid bodies with half of their ground molten or more. |
| `oxygen-0.2` | 274 | 40 152 `solid` | Solid bodies under more than 0.2 bar of oxygen. |
| `oxygen-1` | 263 | 40 152 `solid` | Solid bodies under more than 1 bar of oxygen. |
| `oxygen-10` | 229 | 40 152 `solid` | Solid bodies under more than 10 bar of oxygen. |
| `oxygen-100` | 201 | 40 152 `solid` | Solid bodies under more than 100 bar of oxygen. |
| `oxygen-1000` | 121 | 40 152 `solid` | Solid bodies under more than 1000 bar of oxygen. |
| `oxygen-10000` | 31 | 40 152 `solid` | Solid bodies under more than 10000 bar of oxygen. |
| `oxygen-0.2-sea` | 6 | 274 `oxygen-0.2` | Those that are in `sea`. |
| `methane-1` | 1 222 | 40 152 `solid` | Solid bodies whose rock gave gas that reduces, holding more than 1 in a million of methane by mole, from their rock and the life in it. |
| `methane-10` | 1 027 | 40 152 `solid` | Solid bodies whose rock gave gas that reduces, holding more than 10 in a million of methane by mole, from their rock and the life in it. |
| `dioxide-0.1` | 1 069 | 40 152 `solid` | Solid bodies under more than 0.1 bar of carbon dioxide. |
| `capped` | 441 | 40 152 `solid` | Solid bodies whose cap of carbon dioxide covers the coldest tenth of them (`CAPPED`) over a cage of clathrate, so what it cannot hold there sinks. |
| `thin` | 31 903 | 40 152 `solid` | Solid bodies under less than 10 mbar of air. |
| `thin-100m` | 25 428 | 31 903 `thin` | Those with more than 100 m of water outside their rock, laid over them as ice of 917 kg/m³. |
| `thin-100m-iced` | 24 358 | 25 428 `thin-100m` | Those of them with ice over 0.95 of their face or more. |
| `thin-100m-warm` | 67 | 25 428 `thin-100m` | Those of them whose warmest band is over 273.15 K in the mean of the year. |
| `thin-1km` | 24 847 | 31 903 `thin` | Those with more than 1 km of water outside their rock, laid over them as ice of 917 kg/m³. |
| `thin-1km-iced` | 24 286 | 24 847 `thin-1km` | Those of them with ice over 0.95 of their face or more. |
| `thin-1km-warm` | 18 | 24 847 `thin-1km` | Those of them whose warmest band is over 273.15 K in the mean of the year. |
| `thin-10km` | 23 102 | 31 903 `thin` | Those with more than 10 km of water outside their rock, laid over them as ice of 917 kg/m³. |
| `thin-10km-iced` | 23 088 | 23 102 `thin-10km` | Those of them with ice over 0.95 of their face or more. |
| `thin-10km-warm` | 1 | 23 102 `thin-10km` | Those of them whose warmest band is over 273.15 K in the mean of the year. |
| `walked` | 8 884 | 40 152 `solid` | Solid bodies whose climate is followed through a past of one step or more; that of the others is found at the age read alone. |
| `zone` | 403 | 40 152 `solid` | Solid bodies of 0.1 to 10 Earths with 10^-5 of their mass or more as water outside their rock, between the runaway greenhouse for their mass and the maximum greenhouse of Kopparapu and others (2014) of a star on the main sequence of 2600 to 7200 K. |
| `zone-open` | 87 | 403 `zone` | Those with 10 mbar of air or more and open water, below 330 K. |
| `zone-hot` | 51 | 403 `zone` | Those with 10 mbar of air or more at 330 K or more. |
| `zone-cycling` | 6 | 403 `zone` | Those with 10 mbar of air or more and no open water, below 330 K, whose last step of the past takes turns between frozen and open. |
| `zone-frozen` | 44 | 403 `zone` | Those with 10 mbar of air or more and no open water, below 330 K, that do not cycle. |
| `zone-thin` | 215 | 403 `zone` | Those under less than 10 mbar of air. |
| `braked` | 4 690 | 40 152 `solid` | Solid bodies that circle a star, brown dwarf or remnant and whose spin it has braked to a whole or half number of turns an orbit. |
| `braked-1` | 4 652 | 4 690 `braked` | Those that turn once an orbit. |
| `braked-3:2` | 32 | 4 690 `braked` | Those that turn three times in two orbits. |
| `living` | 811 | 40 152 `solid` | Solid bodies alive at their age. |
| `living-m` | 563 | 811 `living` | Bodies in `living` that go round a star, brown dwarf or remnant under 3900 K, themselves or with their planet. |
| `living-k` | 90 | 811 `living` | Bodies in `living` that go round a star, brown dwarf or remnant from 3900 to 5300 K, themselves or with their planet. |
| `living-g` | 32 | 811 `living` | Bodies in `living` that go round a star, brown dwarf or remnant from 5300 to 6000 K, themselves or with their planet. |
| `living-f` | 60 | 811 `living` | Bodies in `living` that go round a star, brown dwarf or remnant from 6000 to 7500 K, themselves or with their planet. |
| `living-hotter` | 66 | 811 `living` | Bodies in `living` that go round a star, brown dwarf or remnant of 7500 K or more, themselves or with their planet. |
| `living-methane-10` | 400 | 811 `living` | Those holding more than 10 in a million of methane by mole. |
| `living-methane-100` | 366 | 811 `living` | Those holding more than 100 in a million of methane by mole, the least of the Archean. |
| `living-haze-due` | 278 | 366 `living-methane-100` | Those whose methane is at least a tenth of their carbon dioxide by mole, where haze would form; haze is not made. |
| `living-oxygen` | 8 | 811 `living` | Those whose oxygen is over 10^-5 of the Earth's now, 0.2095 by mole, from life or not. |
| `living-oxygenic` | 20 | 811 `living` | Those whose life makes oxygen at their age. |
| `living-oxygenic-risen` | 2 | 20 `living-oxygenic` | Those whose oxygen is over 10^-5 of the Earth's now. |
| `living-ever` | 1 404 | 40 152 `solid` | Solid bodies in which life began at least once. |
| `living-again` | 668 | 1 404 `living-ever` | Those in which it began again after an end. |
| `living-ended-dry` | 389 | 1 404 `living-ever` | Those not alive at their age whose life last ended as their sea dried away. |
| `living-ended-hot` | 91 | 1 404 `living-ever` | Those not alive at their age whose life last ended as their coldest band passed 395 K. |
| `window` | 3 123 | 40 152 `solid` | Solid bodies whose window to life was ever open, by the surface or by vents. |
| `window-surface` | 3 | 3 123 `window` | Those open by the surface alone. |
| `window-vents` | 3 057 | 3 123 `window` | Those open by vents alone. |
| `window-both` | 63 | 3 123 `window` | Those open by both, at one time or another. |
| `habitable-lifeless` | 391 | 40 152 `solid` | Solid bodies with a billion years or more open to life under 395 K in which life never began. |
| `stars` | 1 985 | 43 938 `bodies` | Bodies born as stars of 0.075 Suns or more, remnants among them. |
| `stars-poor` | 433 | 1 985 `stars` | Those with [Fe/H] under −0.2, the iron of the cloud of their system. |
| `stars-rich` | 210 | 1 985 `stars` | Those with [Fe/H] of +0.2 or more. |
| `stars-white` | 121 | 1 985 `stars` | Those whose class is white dwarf. |
| `stars-giant` | 31 | 1 985 `stars` | Those whose class is a giant of any shade, supergiants and subgiants not among them. |
| `stars-subgiant` | 13 | 1 985 `stars` | Those whose class is a subgiant of any shade. |
| `stars-prime` | 1 702 | 1 985 `stars` | Those in their prime, on the main sequence. |
| `suns` | 237 | 1 702 `stars-prime` | Those of 0.8 to 1.25 Suns. |
| `suns-giant` | 4 | 237 `suns` | Those with a body of M sin i under 13 Jupiters inside 2.5 AU that moves them by more than 20 m/s along the sight. |
| `suns-hot` | 1 | 237 `suns` | Those with a body of M sin i from 0.1 to 13 Jupiters on an orbit shorter than 10 days. |
| `suns-poor` | 124 | 237 `suns` | Those with [Fe/H] from −0.5 to 0. |
| `suns-rich` | 20 | 237 `suns` | Those with [Fe/H] from +0.25 to +0.5. |
| `suns-fischer` | 4 | 237 `suns` | Those with a body of M sin i under 13 Jupiters on an orbit shorter than 4 years that moves them by more than 30 m/s along the sight. |
| `suns-fischer-poor` | 3 | 4 `suns-fischer` | Those with [Fe/H] from −0.5 to 0. |
| `suns-fischer-rich` | 1 | 4 `suns-fischer` | Those with [Fe/H] from +0.25 to +0.5. |
| `stars-light` | 568 | 1 702 `stars-prime` | Those of 0.2 to 0.6 Suns. |
| `stars-light-giant` | 5 | 568 `stars-light` | Those with a body of M sin i under 13 Jupiters inside 2.5 AU that moves them by more than 20 m/s along the sight. |
| `stars-heavy` | 6 | 1 985 `stars` | Those of 1.3 to 2.0 Suns whose class is a subgiant. |
| `stars-heavy-giant` | 0 | 6 `stars-heavy` | Those with a body of M sin i under 13 Jupiters inside 2.5 AU that moves them by more than 20 m/s along the sight. |
| `stars-surveyed` | 913 | 1 702 `stars-prime` | Those of 0.2 to 5 Suns with no other star giving a hundredth of their light or more 0.02 to 3 arcseconds from them on the sky at 45.2 parsecs. |
| `stars-surveyed-weighed` | 2418.2 | 913 `stars-surveyed` | Those weighed each by their mass over 1.75 Suns to the power −0.85, as equation 7 of Nielsen and others (2019) weighs brown dwarfs by the mass of their star. |
| `stars-imaging` | 168 | 913 `stars-surveyed` | Those of 1.5 to 5 Suns. |
| `stars-m` | 540 | 1 702 `stars-prime` | Those of 0.1 to 0.64 Suns whose every other star leaves an orbit of 30 AU round them stable by Holman and Wiegert (1999) at a stretch of 0.5. |
| `stars-m-light` | 421 | 540 `stars-m` | Those of 0.41 Suns or less. |
| `stars-m-light-giant` | 15 | 421 `stars-m-light` | Those with a planet of 1 to 13 Jupiters inside 20 AU. |
| `stars-m-heavy` | 119 | 540 `stars-m` | Those of over 0.41 Suns. |
| `stars-m-heavy-giant` | 28 | 119 `stars-m-heavy` | Those with a planet of 1 to 13 Jupiters inside 20 AU. |
| `stars-low` | 1 016 | 1 702 `stars-prime` | Those of 0.088 to 0.71 Suns. |
| `stars-low-hot` | 0 | 1 016 `stars-low` | Those with a planet of 0.6 to 2 Jupiter radii on an orbit of 1 to 10 days. |
| `fgk` | 368 | 1 702 `stars-prime` | Those from 3900 to 7500 K with no other star giving three quarters of their light or more. |
| `hab` | 245 | 1 702 `stars-prime` | Those from 4800 to 6300 K. |
| `hab-alone` | 87 | 245 `hab` | Those with no other star. |
| `lenses` | 818 | 1 702 `stars-prime` | Those of 0.1 to 1.1 Suns with no body of 0.03 of their mass or more, or that they are 0.03 of, at a separation on the sky of 0.1 to 10 times 8.1 AU times their mass in Suns. |
| `planets` | 25 325 | 43 938 `bodies` | Bodies with iron, rock or ice in them under 13 Jupiters that circle a star, brown dwarf or remnant. |
| `imaged` | 14 | 25 325 `planets` | Planets of 5 to 13 Jupiters from 10 to 100 AU around a star in `stars-imaging`, each counted. |
| `dwarfs` | 17 | 43 938 `bodies` | Bodies of 13 to 80 Jupiters from 10 to 100 AU around a star in `stars-surveyed`, born as a star or in the disk, each counted. |
| `giants` | 366 | 43 938 `bodies` | Bodies but stars of 0.075 Suns or more around a star, brown dwarf or remnant, of M sin i from 30 to 6000 Earths. |
| `giants-near` | 131 | 366 `giants` | Those within 5 AU. |
| `giants-stretch-0` | 119 | 131 `giants-near` | Those with a stretch from 0 to 0.1. |
| `giants-stretch-0.1` | 4 | 131 `giants-near` | Those with a stretch from 0.1 to 0.3. |
| `giants-stretch-0.3` | 4 | 131 `giants-near` | Those with a stretch from 0.3 to 0.5. |
| `giants-stretch-0.5` | 4 | 131 `giants-near` | Those with a stretch from 0.5 to 1. |
| `giants-sun` | 58 | 366 `giants` | Those that circle a star in `suns`. |
| `giants-sun-0.03` | 1 | 58 `giants-sun` | Those from 0.03 to 0.105 AU. |
| `giants-sun-0.1` | 4 | 58 `giants-sun` | Those from 0.105 to 0.37 AU. |
| `giants-sun-0.4` | 2 | 58 `giants-sun` | Those from 0.37 to 1.3 AU. |
| `giants-sun-1.3` | 12 | 58 `giants-sun` | Those from 1.3 to 4.6 AU. |
| `giants-sun-4.6` | 24 | 58 `giants-sun` | Those from 4.6 to 16 AU. |
| `giants-sun-16` | 11 | 58 `giants-sun` | Those from 16 to 30 AU. |
| `small-fgk` | 757 | 25 325 `planets` | Planets of 1 to 4 Earth radii on orbits of 0.5 to 128 days around a star in `fgk`. |
| `small-fgk-1-0.5` | 329 | 757 `small-fgk` | Those of 1 to 2 Earth radii on orbits of 0.5 to 8 days. |
| `small-fgk-1-8` | 217 | 757 `small-fgk` | Those of 1 to 2 Earth radii on orbits of 8 to 32 days. |
| `small-fgk-1-32` | 67 | 757 `small-fgk` | Those of 1 to 2 Earth radii on orbits of 32 to 128 days. |
| `small-fgk-2-0.5` | 92 | 757 `small-fgk` | Those of 2 to 4 Earth radii on orbits of 0.5 to 8 days. |
| `small-fgk-2-8` | 41 | 757 `small-fgk` | Those of 2 to 4 Earth radii on orbits of 8 to 32 days. |
| `small-fgk-2-32` | 11 | 757 `small-fgk` | Those of 2 to 4 Earth radii on orbits of 32 to 128 days. |
| `hab-zone` | 69 | 25 325 `planets` | Planets of 0.5 to 1.5 Earth radii around a star in `hab` whose light at their half-axis lies between the runaway greenhouse of an Earth and the maximum greenhouse of Kopparapu and others (2014). |
| `hab-zone-alone` | 24 | 69 `hab-zone` | Those whose star has no other star. |
| `lenses-cold` | 202 | 25 325 `planets` | Planets around a star in `lenses` of 5·10^-5 to 0.03 of its mass whose separation on the sky over 8.1 AU times its mass in Suns, the separation of Suzuki and others (2016), is from 0.3 to 5. |
| `pairs` | 1 471 | 25 325 `planets` | Planets of 1 Earth radius or more on orbits shorter than 100 days with another such planet next inside them around their star: each pair counted by its outer planet. |
| `pairs-hill-10` | 208 | 1 471 `pairs` | Those whose orbits lie under 10 mutual Hill radii apart. |
| `pairs-hill-20` | 683 | 1 471 `pairs` | Those whose orbits lie 10 to 20 mutual Hill radii apart. |
| `pairs-hill-wide` | 580 | 1 471 `pairs` | Those whose orbits lie 20 or more mutual Hill radii apart. |
| `pairs-like` | 1 042 | 1 471 `pairs` | Those whose outer planet is under 1.14 times as wide as the inner one. |
| `pairs-larger` | 754 | 1 471 `pairs` | Those whose outer planet is the larger. |
| `inner-many` | 2 076 | 25 325 `planets` | Planets of 1 Earth radius or more on orbits shorter than 100 days with another such planet around their star. |
| `inner-many-round` | 1 933 | 2 076 `inner-many` | Those with a stretch under 0.05. |
| `inner-many-stretched` | 54 | 2 076 `inner-many` | Those with a stretch of 0.1 or more. |
| `rocky` | 407 | 25 325 `planets` | Planets of 0.5 to 10 Earths under 2 Earth radii with no gas from the disk and under 0.05 of ice around a star in its prime of 4500 to 6500 K. |
| `rocky-poor` | 0 | 407 `rocky` | Those whose iron is under 0.25 of their iron and rock. |
| `rocky-rich` | 0 | 407 `rocky` | Those whose iron is of 0.40 or more of their iron and rock. |
| `rocky-below` | 0 | 407 `rocky` | Those whose iron share is under that of the solids of their cloud by more than 0.05 inside the sulfur line. |
| `rocky-own` | 402 | 407 `rocky` | Those whose iron share is within 0.05 of that of the solids of their cloud inside the sulfur line. |
| `rocky-above` | 5 | 407 `rocky` | Those whose iron share is over that of the solids of their cloud by 0.05 or more inside the sulfur line. |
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
| 0.1 to 0.18 | 202 | 10 |
| 0.18 to 0.32 | 204 | 49 |
| 0.32 to 0.56 | 186 | 69 |
| 0.56 to 0.8 | 118 | 62 |
| 0.8 to 1 | 70 | 45 |
| 1 to 1.25 | 89 | 54 |
| 1.25 to 1.6 | 97 | 72 |
| 1.6 to 2 | 72 | 55 |

S_bin as Moe and Kratter (2021) define it: the share of hosts with a companion of at least 0.075 Suns in a range over that share of the stars of their masses, each bin of mass weighed by its hosts, with the Poisson error of the hosts. Within 32 AU the range is of the half-axis, as radial velocities find it; from 32 to 320 AU of the separation on the sky, as imaging finds it, and of companions in their prime only. Beside it the measured S_bin.

| Range (AU) | By | Stars with one | Hosts with one | Hosts with one if as the stars | S_bin | Measured |
| --- | --- | ---: | ---: | ---: | ---: | --- |
| 0 to 1 | half-axis | 60 | 0 | 28.65 | 0.00 ± 0.03 | 0, their model |
| 1 to 3.2 | half-axis | 46 | 0 | 19.79 | 0.00 ± 0.05 | under 0.07 |
| 3.2 to 10 | half-axis | 52 | 4 | 22.99 | 0.17 ± 0.09 | 0.14 (0.06 to 0.25) |
| 10 to 32 | half-axis | 51 | 13 | 22.11 | 0.59 ± 0.16 | 0.29 (0.19 to 0.48) |
| 32 to 100 | sky | 34 | 15 | 20.20 | 0.74 ± 0.19 | 0.62 (0.39 to 0.85) |
| 100 to 320 | sky | 28 | 20 | 15.60 | 1.28 ± 0.29 | 0.87 (0.65 to 1.09) |

Tracks: the planets in gas under 0.3 Jupiters, whose heat from inside is read from the table of tracks of cooling (`GAS_COOLINGS` in `src/coolings.ts`), and those of them past where it was made. Each of these reads the value the table has at its edge.

| Planets | Number |
| --- | ---: |
| read from the table | 1 273 |
| lighter than its lightest | 0 |
| next to a share of gas at which the full track finds no width | 2 |

Flaws: solid bodies whose parts disagree with each other by `flawsOf`, the flaws `pnpm consistency` finds, in each system above at its own age and in the first 1 000 made again at 0.03 billion years. A flaw fails the census, naming its seed, body and flaw, and no sheet is written, so each count of flawed bodies here is 0.

| Read at | Systems | Solid bodies | Flawed |
| --- | ---: | ---: | ---: |
| its own age | 1 500 | 40 152 | 0 |
| 0.03 billion years | 1 000 | 23 825 | 0 |

Detail: the solid bodies of the first 200 systems, each made again at details 2 and 4 right after detail 1, its answer at each read by the name of the body (issue #45). An answer that hangs on the length of a step is a fault of the model.

| Row | Number | Of | What is counted |
| --- | ---: | ---: | --- |
| `detail-bodies` | 4 757 |  | Solid bodies found by their name in their system at detail 1 and at 2. |
| `detail-lone` | 0 |  | Solid bodies found at detail 1 or at 2 but not at both. |
| `detail-heat` | 89 | 4 757 `detail-bodies` | Those whose heat differs by more than 5 K between detail 1 and 2. |
| `detail-class` | 24 | 4 757 `detail-bodies` | Those of another class at detail 2 than at 1. |
| `detail-life` | 5 | 4 757 `detail-bodies` | Those that hold life at detail 1 or at 2 but not at both. |
| `detail-oxygen` | 2 | 4 757 `detail-bodies` | Those whose oxygen differs by more than a factor of 2 between detail 1 and 2, less than 0.01 bar counting as that. |
| `detail-unsettled` | 43 | 4 757 `detail-bodies` | Those whose heat at detail 4 is more than 5 K from that at 2 and further from it than 0.5 of the gap between 1 and 2, or whose class at 4 is not that at 2, or that are not found at 4. |

Turns: the past each solid body of the first 200 systems keeps (`vent.past`), at each detail above, read step by step (issue #530). A body counts once in a row. Those of the turned rows and of the spikes for another cause are named below with the steps that put them there, the first shown with its neighbours. `docs/held.json` in `packages/nature` holds the counts of turns, of spikes for another cause and of issue #45 above; a count over the one held fails the census.

| Row | Number | What is counted |
| --- | ---: | --- |
| `detail-turned-1` | 1 | Bodies whose state of a step, laid, frozen through, flooded or open, differs from both its neighbours at two steps in a row, at detail 1. |
| `detail-spiked-other-1` | 84 | Bodies with a step after 10 million years more than 10 K from both its neighbours the same way, for another cause, at detail 1. |
| `detail-spiked-star-1` | 96 | Bodies with a step after 10 million years more than 10 K from both its neighbours the same way, where the light of the step stands more than a tenth from a neighbour's, at detail 1. |
| `detail-spiked-impact-1` | 15 | Bodies with a step after 10 million years more than 10 K from both its neighbours the same way, on the step where its record of impacts begins, at detail 1. |
| `detail-turned-2` | 2 | Bodies whose state of a step, laid, frozen through, flooded or open, differs from both its neighbours at two steps in a row, at detail 2. |
| `detail-spiked-other-2` | 113 | Bodies with a step after 10 million years more than 10 K from both its neighbours the same way, for another cause, at detail 2. |
| `detail-spiked-star-2` | 50 | Bodies with a step after 10 million years more than 10 K from both its neighbours the same way, where the light of the step stands more than a tenth from a neighbour's, at detail 2. |
| `detail-spiked-impact-2` | 33 | Bodies with a step after 10 million years more than 10 K from both its neighbours the same way, on the step where its record of impacts begins, at detail 2. |
| `detail-turned-4` | 2 | Bodies whose state of a step, laid, frozen through, flooded or open, differs from both its neighbours at two steps in a row, at detail 4. |
| `detail-spiked-other-4` | 104 | Bodies with a step after 10 million years more than 10 K from both its neighbours the same way, for another cause, at detail 4. |
| `detail-spiked-star-4` | 44 | Bodies with a step after 10 million years more than 10 K from both its neighbours the same way, where the light of the step stands more than a tenth from a neighbour's, at detail 4. |
| `detail-spiked-impact-4` | 22 | Bodies with a step after 10 million years more than 10 K from both its neighbours the same way, on the step where its record of impacts begins, at detail 4. |

- `detail-turned-1`: seed 8 Nolith, snowball world: 1 from 4.77 Myr, bare / laid+flooded+open / bare / laid+flooded+open
- `detail-spiked-other-1`: seed 3 Kedoon, snowball world: 2 from 27.2 Myr, 461 / 386 / 419 K
- `detail-spiked-other-1`: seed 5 Olveth, snowball world: 2 from 2716 Myr, 1491 / 29 / 53 K
- `detail-spiked-other-1`: seed 7 Ketun, barren world: 1 from 422 Myr, 2566 / 407 / 1407 K
- `detail-spiked-other-1`: seed 8 Arx, oxygen world: 1 from 3429 Myr, 1000 / 965 / 978 K
- `detail-spiked-other-1`: seed 8 Ell, barren world: 3 from 100 Myr, 2511 / 498 / 1415 K
- `detail-spiked-other-1`: seed 12 Oltua, carbon dioxide world: 2 from 382 Myr, 970 / 841 / 884 K
- `detail-spiked-other-1`: seed 14 Zemith, barren world: 1 from 750 Myr, 3866 / 624 / 1404 K
- `detail-spiked-other-1`: seed 17 Sumia, snowball world: 2 from 119 Myr, 272 / 258 / 301 K
- `detail-spiked-other-1`: seed 29 Zemim, barren world: 1 from 13.0 Myr, 897 / 908 / 891 K
- `detail-spiked-other-1`: seed 34 Nodoth, ice world: 1 from 70.3 Myr, 221 / 231 / 206 K
- `detail-spiked-other-1`: seed 34 Rinox, desert world: 1 from 23.2 Myr, 829 / 640 / 651 K
- `detail-spiked-other-1`: seed 34 Sul, living world: 2 from 25.7 Myr, 259 / 293 / 226 K
- `detail-spiked-other-1`: seed 43 Arraa, barren world: 1 from 56.2 Myr, 2223 / 544 / 1406 K
- `detail-spiked-other-1`: seed 43 Olrath, carbon dioxide world: 1 from 237 Myr, 2780 / 484 / 1414 K
- `detail-spiked-other-1`: seed 44 Harath, snowball world: 1 from 54.1 Myr, 1910 / 72 / 83 K
- `detail-spiked-other-1`: seed 44 Mom, snowball world: 1 from 393 Myr, 1622 / 30 / 50 K
- `detail-spiked-other-1`: seed 46 Sus, ocean world: 1 from 1778 Myr, 561 / 457 / 482 K
- `detail-spiked-other-1`: seed 48 Vishais, ice world: 1 from 1407 Myr, 34 / 68 / 37 K
- `detail-spiked-other-1`: seed 52 Zevem, ice world: 1 from 78.0 Myr, 123 / 136 / 122 K
- `detail-spiked-other-1`: seed 55 Talix, snowball world: 1 from 151 Myr, 1917 / 44 / 58 K
- `detail-spiked-other-1`: seed 55 Vis, snowball world: 2 from 117 Myr, 1913 / 174 / 210 K
- `detail-spiked-other-1`: seed 67 Olmiis, steam world: 1 from 11.2 Myr, 218 / 197 / 211 K
- `detail-spiked-other-1`: seed 69 Monoth, oxygen world: 1 from 562 Myr, 639 / 821 / 797 K
- `detail-spiked-other-1`: seed 71 Sunox, carbon dioxide world: 1 from 633 Myr, 1634 / 1746 / 394 K
- `detail-spiked-other-1`: seed 78 Ketul, snowball world: 1 from 106 Myr, 315 / 285 / 378 K
- `detail-spiked-other-1`: seed 78 Ris, ice world: 1 from 28.0 Myr, 54 / 77 / 66 K
- `detail-spiked-other-1`: seed 79 Riral, ice world: 1 from 141 Myr, 47 / 68 / 55 K
- `detail-spiked-other-1`: seed 80 Aron, carbon dioxide world: 1 from 316 Myr, 790 / 772 / 791 K
- `detail-spiked-other-1`: seed 80 Moon, barren world: 1 from 23.7 Myr, 1404 / 433 / 449 K
- `detail-spiked-other-1`: seed 82 Vimin, snowball world: 7 from 126 Myr, 334 / 292 / 344 K
- `detail-spiked-other-1`: seed 91 Kedom, barren world: 5 from 23.0 Myr, 840 / 860 / 549 K
- `detail-spiked-other-1`: seed 91 Rishas, ice world: 1 from 1457 Myr, 47 / 60 / 46 K
- `detail-spiked-other-1`: seed 92 Artua, steam world: 2 from 520 Myr, 553 / 606 / 595 K
- `detail-spiked-other-1`: seed 92 Ellis, lava world: 1 from 79.6 Myr, 1210 / 1124 / 1149 K
- `detail-spiked-other-1`: seed 92 Hamix, ocean world: 1 from 36.8 Myr, 187 / 238 / 224 K
- `detail-spiked-other-1`: seed 92 Oltua, ocean world: 1 from 372 Myr, 572 / 529 / 540 K
- `detail-spiked-other-1`: seed 92 Surar, desert world: 1 from 407 Myr, 929 / 940 / 744 K
- `detail-spiked-other-1`: seed 92 Viram, living world: 1 from 23.2 Myr, 204 / 326 / 312 K
- `detail-spiked-other-1`: seed 92 Zerath, lava world: 2 from 367 Myr, 1109 / 1120 / 1087 K
- `detail-spiked-other-1`: seed 95 Kea, desert world: 2 from 248 Myr, 1374 / 864 / 883 K
- `detail-spiked-other-1`: seed 95 Olrais, living world: 1 from 1219 Myr, 322 / 282 / 302 K
- `detail-spiked-other-1`: seed 108 Arnox, barren world: 1 from 820 Myr, 320 / 332 / 291 K
- `detail-spiked-other-1`: seed 108 Elshar, barren world: 1 from 177 Myr, 376 / 297 / 315 K
- `detail-spiked-other-1`: seed 108 Ketul, barren world: 2 from 59.0 Myr, 427 / 312 / 352 K
- `detail-spiked-other-1`: seed 108 Mol, barren world: 3 from 107 Myr, 246 / 319 / 303 K
- `detail-spiked-other-1`: seed 108 Monoon, barren world: 3 from 74.7 Myr, 361 / 408 / 359 K
- `detail-spiked-other-1`: seed 108 Monoth, steam world: 2 from 404 Myr, 295 / 335 / 324 K
- `detail-spiked-other-1`: seed 108 Norath, barren world: 1 from 312 Myr, 388 / 303 / 321 K
- `detail-spiked-other-1`: seed 108 Oldoth, barren world: 1 from 333 Myr, 423 / 320 / 433 K
- `detail-spiked-other-1`: seed 108 Sumis, carbon dioxide world: 2 from 797 Myr, 367 / 646 / 379 K
- `detail-spiked-other-1`: seed 108 Vidon, desert world: 3 from 77.2 Myr, 201 / 339 / 317 K
- `detail-spiked-other-1`: seed 108 Vimis, desert world: 1 from 797 Myr, 411 / 506 / 453 K
- `detail-spiked-other-1`: seed 116 Ola, carbon dioxide world: 3 from 147 Myr, 813 / 758 / 778 K
- `detail-spiked-other-1`: seed 118 Modos, living world: 2 from 1157 Myr, 244 / 273 / 258 K
- `detail-spiked-other-1`: seed 121 Kemith, snowball world: 1 from 237 Myr, 256 / 315 / 292 K
- `detail-spiked-other-1`: seed 121 Oldoa, snowball world: 1 from 283 Myr, 247 / 360 / 295 K
- `detail-spiked-other-1`: seed 122 Moshal, oxygen world: 2 from 316 Myr, 1659 / 1671 / 1647 K
- `detail-spiked-other-1`: seed 122 Motuis, carbon dioxide world: 2 from 562 Myr, 2708 / 814 / 1595 K
- `detail-spiked-other-1`: seed 122 Vimim, carbon dioxide world: 4 from 100 Myr, 1637 / 1655 / 1395 K
- `detail-spiked-other-1`: seed 123 Notul, barren world: 1 from 1778 Myr, 650 / 1401 / 654 K
- `detail-spiked-other-1`: seed 126 Arl, ocean world: 2 from 384 Myr, 331 / 568 / 352 K
- `detail-spiked-other-1`: seed 126 Halin, lava world: 2 from 42.2 Myr, 1868 / 810 / 860 K
- `detail-spiked-other-1`: seed 126 Nolion, barren world: 1 from 100 Myr, 1261 / 504 / 525 K
- `detail-spiked-other-1`: seed 126 Tais, carbon dioxide world: 1 from 133 Myr, 1341 / 1398 / 1379 K
- `detail-spiked-other-1`: seed 130 Nomir, snowball world: 1 from 54.7 Myr, 354 / 330 / 366 K
- `detail-spiked-other-1`: seed 135 Arshaon, desert world: 1 from 11.3 Myr, 1327 / 1348 / 1222 K
- `detail-spiked-other-1`: seed 139 Tamion, snowball world: 2 from 63.4 Myr, 270 / 341 / 238 K
- `detail-spiked-other-1`: seed 139 Zerath, snowball world: 3 from 126 Myr, 259 / 332 / 236 K
- `detail-spiked-other-1`: seed 142 Sudon, barren world: 1 from 100 Myr, 2104 / 434 / 1402 K
- `detail-spiked-other-1`: seed 142 Zemin, oxygen world: 1 from 1000 Myr, 1414 / 869 / 879 K
- `detail-spiked-other-1`: seed 160 Zedom, snowball world: 1 from 211 Myr, 222 / 379 / 308 K
- `detail-spiked-other-1`: seed 162 Sumis, barren world: 1 from 316 Myr, 2738 / 797 / 1582 K
- `detail-spiked-other-1`: seed 176 Kenom, barren body: 1 from 31.6 Myr, 64 / 77 / 67 K
- `detail-spiked-other-1`: seed 176 Suth, eyeball world: 1 from 1156 Myr, 217 / 351 / 232 K
- `detail-spiked-other-1`: seed 176 Zel, snowball world: 1 from 1556 Myr, 131 / 147 / 114 K
- `detail-spiked-other-1`: seed 181 Zenos, desert world: 1 from 28.0 Myr, 465 / 369 / 379 K
- `detail-spiked-other-1`: seed 184 Hadol, ocean world: 2 from 1551 Myr, 266 / 252 / 289 K
- `detail-spiked-other-1`: seed 185 Zetuth, barren world: 1 from 133 Myr, 1898 / 365 / 1406 K
- `detail-spiked-other-1`: seed 187 Ardos, snowball world: 1 from 18.3 Myr, 459 / 331 / 361 K
- `detail-spiked-other-1`: seed 187 Mos, snowball world: 1 from 44.4 Myr, 336 / 308 / 386 K
- `detail-spiked-other-1`: seed 193 Olx, carbon dioxide world: 3 from 422 Myr, 2716 / 797 / 1576 K
- `detail-spiked-other-1`: seed 193 Zedoon, carbon dioxide world: 2 from 75.0 Myr, 2633 / 769 / 1541 K
- `detail-spiked-other-1`: seed 197 Hanoth, barren world: 1 from 27.4 Myr, 1400 / 492 / 504 K
- `detail-spiked-other-1`: seed 198 Harath, living world: 2 from 21.3 Myr, 262 / 218 / 330 K
- `detail-turned-2`: seed 8 Nolith, snowball world: 1 from 4.77 Myr, bare / laid+flooded+open / bare / laid+flooded+open
- `detail-turned-2`: seed 191 Vivex, desert world: 7 from 48.8 Myr, bare / laid+through+flooded / bare / laid+through+flooded
- `detail-spiked-other-2`: seed 3 Kedoon, snowball world: 2 from 27.1 Myr, 461 / 387 / 415 K
- `detail-spiked-other-2`: seed 5 Olveth, snowball world: 2 from 2716 Myr, 1491 / 29 / 53 K
- `detail-spiked-other-2`: seed 7 Ketun, barren world: 1 from 365 Myr, 2560 / 407 / 1407 K
- `detail-spiked-other-2`: seed 8 Arx, oxygen world: 1 from 3308 Myr, 981 / 967 / 980 K
- `detail-spiked-other-2`: seed 8 Ell, barren world: 3 from 100 Myr, 2228 / 498 / 1415 K
- `detail-spiked-other-2`: seed 8 Tatum, barren world: 1 from 1778 Myr, 1565 / 1681 / 371 K
- `detail-spiked-other-2`: seed 12 Oltua, carbon dioxide world: 3 from 178 Myr, 2046 / 2057 / 1634 K
- `detail-spiked-other-2`: seed 12 Sushar, barren world: 1 from 27.4 Myr, 1680 / 348 / 1402 K
- `detail-spiked-other-2`: seed 14 Rirais, barren world: 1 from 42.2 Myr, 660 / 649 / 662 K
- `detail-spiked-other-2`: seed 14 Zem, barren world: 1 from 42.2 Myr, 719 / 708 / 722 K
- `detail-spiked-other-2`: seed 14 Zemith, barren world: 1 from 750 Myr, 3426 / 624 / 1404 K
- `detail-spiked-other-2`: seed 17 Arver, eyeball world: 1 from 178 Myr, 166 / 1894 / 1595 K
- `detail-spiked-other-2`: seed 17 Sumia, snowball world: 2 from 118 Myr, 300 / 274 / 297 K
- `detail-spiked-other-2`: seed 29 Suraon, barren world: 1 from 11.5 Myr, 1644 / 359 / 1403 K
- `detail-spiked-other-2`: seed 34 Notux, desert world: 1 from 20.5 Myr, 774 / 752 / 783 K
- `detail-spiked-other-2`: seed 34 Rinox, desert world: 3 from 20.6 Myr, 827 / 796 / 829 K
- `detail-spiked-other-2`: seed 34 Sul, living world: 2 from 25.7 Myr, 259 / 293 / 226 K
- `detail-spiked-other-2`: seed 43 Arraa, barren world: 1 from 56.2 Myr, 2224 / 544 / 1406 K
- `detail-spiked-other-2`: seed 43 Olrath, carbon dioxide world: 1 from 237 Myr, 2365 / 484 / 1414 K
- `detail-spiked-other-2`: seed 44 Harath, snowball world: 1 from 54.1 Myr, 1910 / 72 / 83 K
- `detail-spiked-other-2`: seed 44 Mom, snowball world: 1 from 393 Myr, 1622 / 30 / 50 K
- `detail-spiked-other-2`: seed 46 Sus, ocean world: 1 from 1710 Myr, 561 / 464 / 478 K
- `detail-spiked-other-2`: seed 48 Vishais, ice world: 1 from 1407 Myr, 34 / 68 / 37 K
- `detail-spiked-other-2`: seed 52 Zevem, ice world: 1 from 78.0 Myr, 123 / 136 / 124 K
- `detail-spiked-other-2`: seed 54 Keraon, oxygen world: 1 from 133 Myr, 744 / 832 / 809 K
- `detail-spiked-other-2`: seed 55 Talix, snowball world: 1 from 151 Myr, 1917 / 44 / 58 K
- `detail-spiked-other-2`: seed 55 Vis, snowball world: 2 from 117 Myr, 1913 / 174 / 210 K
- `detail-spiked-other-2`: seed 60 Elon, barren world: 1 from 86.6 Myr, 2875 / 441 / 1401 K
- `detail-spiked-other-2`: seed 60 Kenol, barren world: 1 from 42.2 Myr, 2362 / 404 / 1401 K
- `detail-spiked-other-2`: seed 62 Vimim, barren world: 1 from 12.9 Myr, 1554 / 412 / 1403 K
- `detail-spiked-other-2`: seed 64 Hamith, oxygen world: 2 from 2738 Myr, 1931 / 1885 / 1897 K
- `detail-spiked-other-2`: seed 67 Olmiis, steam world: 2 from 11.2 Myr, 218 / 197 / 211 K
- `detail-spiked-other-2`: seed 69 Monoth, oxygen world: 1 from 562 Myr, 655 / 821 / 810 K
- `detail-spiked-other-2`: seed 71 Sunox, carbon dioxide world: 1 from 633 Myr, 1632 / 1667 / 593 K
- `detail-spiked-other-2`: seed 78 Ketul, snowball world: 2 from 107 Myr, 267 / 381 / 236 K
- `detail-spiked-other-2`: seed 78 Olver, barren world: 1 from 237 Myr, 162 / 735 / 158 K
- `detail-spiked-other-2`: seed 78 Ritus, steam world: 1 from 13.8 Myr, 2721 / 2710 / 2745 K
- `detail-spiked-other-2`: seed 79 Keon, ocean world: 1 from 276 Myr, 285 / 271 / 281 K
- `detail-spiked-other-2`: seed 79 Riral, ice world: 1 from 141 Myr, 47 / 68 / 55 K
- `detail-spiked-other-2`: seed 80 Moon, barren world: 2 from 17.8 Myr, 2011 / 2033 / 1962 K
- `detail-spiked-other-2`: seed 82 Vimin, snowball world: 5 from 127 Myr, 272 / 261 / 347 K
- `detail-spiked-other-2`: seed 91 Kedom, barren world: 7 from 22.9 Myr, 918 / 844 / 858 K
- `detail-spiked-other-2`: seed 91 Rishas, ice world: 1 from 1457 Myr, 47 / 60 / 48 K
- `detail-spiked-other-2`: seed 92 Artua, steam world: 2 from 520 Myr, 507 / 546 / 535 K
- `detail-spiked-other-2`: seed 92 Hamix, ocean world: 1 from 36.8 Myr, 187 / 266 / 224 K
- `detail-spiked-other-2`: seed 92 Oltua, ocean world: 1 from 372 Myr, 572 / 529 / 540 K
- `detail-spiked-other-2`: seed 92 Suveon, ocean world: 1 from 120 Myr, 269 / 304 / 286 K
- `detail-spiked-other-2`: seed 92 Viram, living world: 1 from 20.9 Myr, 204 / 319 / 300 K
- `detail-spiked-other-2`: seed 92 Zerath, lava world: 1 from 367 Myr, 1122 / 1090 / 1101 K
- `detail-spiked-other-2`: seed 95 Kea, desert world: 2 from 248 Myr, 1374 / 864 / 883 K
- `detail-spiked-other-2`: seed 99 Noven, barren world: 1 from 15.4 Myr, 2161 / 371 / 1401 K
- `detail-spiked-other-2`: seed 104 Olth, barren world: 1 from 56.2 Myr, 2955 / 567 / 1408 K
- `detail-spiked-other-2`: seed 108 Arnox, barren world: 1 from 820 Myr, 320 / 332 / 291 K
- `detail-spiked-other-2`: seed 108 Elshar, barren world: 1 from 158 Myr, 367 / 317 / 336 K
- `detail-spiked-other-2`: seed 108 Ketul, barren world: 1 from 55.5 Myr, 427 / 312 / 351 K
- `detail-spiked-other-2`: seed 108 Mol, barren world: 2 from 107 Myr, 246 / 318 / 303 K
- `detail-spiked-other-2`: seed 108 Monoon, barren world: 4 from 27.4 Myr, 383 / 316 / 331 K
- `detail-spiked-other-2`: seed 108 Monoth, steam world: 1 from 786 Myr, 509 / 646 / 370 K
- `detail-spiked-other-2`: seed 108 Norath, barren world: 1 from 309 Myr, 388 / 298 / 326 K
- `detail-spiked-other-2`: seed 108 Oldoth, barren world: 1 from 325 Myr, 422 / 305 / 414 K
- `detail-spiked-other-2`: seed 108 Sumis, carbon dioxide world: 1 from 797 Myr, 367 / 646 / 379 K
- `detail-spiked-other-2`: seed 108 Vidon, desert world: 1 from 66.8 Myr, 201 / 329 / 315 K
- `detail-spiked-other-2`: seed 108 Vimis, desert world: 1 from 797 Myr, 411 / 506 / 452 K
- `detail-spiked-other-2`: seed 111 Kelith, barren world: 1 from 31.6 Myr, 1713 / 373 / 1404 K
- `detail-spiked-other-2`: seed 112 Kemiis, carbon dioxide world: 1 from 316 Myr, 1656 / 360 / 1415 K
- `detail-spiked-other-2`: seed 116 Ola, carbon dioxide world: 3 from 147 Myr, 810 / 755 / 773 K
- `detail-spiked-other-2`: seed 116 Zedos, barren world: 1 from 15.4 Myr, 1357 / 1374 / 1339 K
- `detail-spiked-other-2`: seed 121 Kemith, snowball world: 1 from 205 Myr, 255 / 310 / 289 K
- `detail-spiked-other-2`: seed 121 Oldoa, snowball world: 1 from 283 Myr, 247 / 359 / 294 K
- `detail-spiked-other-2`: seed 122 Ardor, carbon dioxide world: 1 from 23.7 Myr, 2175 / 434 / 1407 K
- `detail-spiked-other-2`: seed 122 Moshal, oxygen world: 1 from 2371 Myr, 591 / 547 / 566 K
- `detail-spiked-other-2`: seed 122 Vimim, carbon dioxide world: 5 from 115 Myr, 1395 / 828 / 840 K
- `detail-spiked-other-2`: seed 123 Notul, barren world: 1 from 1540 Myr, 650 / 1399 / 653 K
- `detail-spiked-other-2`: seed 126 Arl, ocean world: 1 from 384 Myr, 331 / 568 / 352 K
- `detail-spiked-other-2`: seed 126 Halin, carbon dioxide world: 2 from 42.2 Myr, 1868 / 810 / 840 K
- `detail-spiked-other-2`: seed 127 Olshar, barren world: 1 from 17.8 Myr, 780 / 304 / 320 K
- `detail-spiked-other-2`: seed 130 Nomir, snowball world: 1 from 54.7 Myr, 347 / 328 / 366 K
- `detail-spiked-other-2`: seed 130 Rishax, barren world: 1 from 13.3 Myr, 1824 / 375 / 1402 K
- `detail-spiked-other-2`: seed 130 Zeshaon, barren world: 2 from 31.4 Myr, 1130 / 252 / 267 K
- `detail-spiked-other-2`: seed 135 Arshaon, desert world: 1 from 11.3 Myr, 1326 / 1348 / 1325 K
- `detail-spiked-other-2`: seed 135 Ria, barren world: 1 from 100 Myr, 1451 / 347 / 1403 K
- `detail-spiked-other-2`: seed 137 Elnol, barren world: 1 from 10.0 Myr, 1627 / 365 / 1401 K
- `detail-spiked-other-2`: seed 137 Riliis, barren world: 1 from 15.4 Myr, 1384 / 1138 / 1157 K
- `detail-spiked-other-2`: seed 139 Tamion, snowball world: 2 from 63.4 Myr, 266 / 341 / 238 K
- `detail-spiked-other-2`: seed 139 Zerath, snowball world: 6 from 115 Myr, 1334 / 1345 / 1228 K
- `detail-spiked-other-2`: seed 142 Sudon, barren world: 2 from 73.7 Myr, 2111 / 2088 / 2103 K
- `detail-spiked-other-2`: seed 144 Kelim, barren world: 2 from 801 Myr, 557 / 547 / 582 K
- `detail-spiked-other-2`: seed 152 Havea, barren world: 1 from 17.8 Myr, 1583 / 355 / 1404 K
- `detail-spiked-other-2`: seed 152 Rishaa, barren world: 1 from 13.3 Myr, 1656 / 337 / 1402 K
- `detail-spiked-other-2`: seed 153 Sudois, barren world: 1 from 64.9 Myr, 257 / 295 / 270 K
- `detail-spiked-other-2`: seed 153 Zetul, barren world: 1 from 36.5 Myr, 254 / 270 / 235 K
- `detail-spiked-other-2`: seed 155 Olm, barren world: 1 from 15.4 Myr, 1113 / 1125 / 1099 K
- `detail-spiked-other-2`: seed 160 Zedom, snowball world: 1 from 211 Myr, 222 / 379 / 308 K
- `detail-spiked-other-2`: seed 162 Sumis, barren world: 1 from 274 Myr, 2722 / 796 / 1581 K
- `detail-spiked-other-2`: seed 174 Armir, barren world: 1 from 31.5 Myr, 870 / 825 / 835 K
- `detail-spiked-other-2`: seed 174 Tatul, barren world: 1 from 64.9 Myr, 253 / 321 / 245 K
- `detail-spiked-other-2`: seed 176 Kenom, barren body: 1 from 31.6 Myr, 64 / 77 / 67 K
- `detail-spiked-other-2`: seed 176 Suth, eyeball world: 1 from 1155 Myr, 218 / 372 / 246 K
- `detail-spiked-other-2`: seed 178 Elnon, barren world: 1 from 48.7 Myr, 1558 / 280 / 1403 K
- `detail-spiked-other-2`: seed 178 Olnox, barren world: 1 from 15.4 Myr, 1666 / 348 / 1404 K
- `detail-spiked-other-2`: seed 181 Nol, desert world: 1 from 20.5 Myr, 415 / 400 / 415 K
- `detail-spiked-other-2`: seed 184 Hadol, ocean world: 3 from 1536 Myr, 266 / 252 / 288 K
- `detail-spiked-other-2`: seed 185 Zetuth, barren world: 3 from 86.6 Myr, 2019 / 1866 / 1879 K
- `detail-spiked-other-2`: seed 187 Ardos, snowball world: 1 from 17.4 Myr, 1385 / 1399 / 1363 K
- `detail-spiked-other-2`: seed 187 Mos, snowball world: 1 from 44.1 Myr, 329 / 306 / 395 K
- `detail-spiked-other-2`: seed 193 Olx, carbon dioxide world: 2 from 365 Myr, 2700 / 796 / 1575 K
- `detail-spiked-other-2`: seed 193 Zedoon, carbon dioxide world: 3 from 75.0 Myr, 2637 / 769 / 1541 K
- `detail-spiked-other-2`: seed 197 Hanoth, barren world: 3 from 20.5 Myr, 2125 / 2154 / 2135 K
- `detail-spiked-other-2`: seed 197 Ollion, barren world: 1 from 17.8 Myr, 2212 / 2245 / 2108 K
- `detail-spiked-other-2`: seed 197 Talir, barren world: 2 from 13.3 Myr, 2189 / 2224 / 1730 K
- `detail-spiked-other-2`: seed 198 Harath, sea world: 1 from 21.3 Myr, 262 / 218 / 330 K
- `detail-spiked-other-2`: seed 198 Olnol, ocean world: 1 from 31.8 Myr, 262 / 299 / 248 K
- `detail-spiked-other-2`: seed 198 Rishan, living world: 2 from 115 Myr, 362 / 547 / 389 K
- `detail-turned-4`: seed 80 Motul, barren world: 7 from 430 Myr, laid+through+flooded / bare / laid+through+flooded / bare
- `detail-turned-4`: seed 191 Vivex, desert world: 2 from 48.8 Myr, bare / laid+through+flooded / bare / laid+through+flooded
- `detail-spiked-other-4`: seed 5 Olveth, snowball world: 2 from 2716 Myr, 1491 / 29 / 53 K
- `detail-spiked-other-4`: seed 7 Ketun, barren world: 1 from 365 Myr, 2374 / 407 / 1407 K
- `detail-spiked-other-4`: seed 8 Ell, barren world: 4 from 94.4 Myr, 2191 / 498 / 1415 K
- `detail-spiked-other-4`: seed 8 Tatum, barren world: 2 from 1540 Myr, 1621 / 1587 / 1633 K
- `detail-spiked-other-4`: seed 12 Oltua, carbon dioxide world: 1 from 392 Myr, 860 / 844 / 871 K
- `detail-spiked-other-4`: seed 12 Sushar, barren world: 1 from 25.5 Myr, 1605 / 352 / 1402 K
- `detail-spiked-other-4`: seed 14 Zem, barren world: 1 from 13.3 Myr, 816 / 827 / 811 K
- `detail-spiked-other-4`: seed 14 Zemith, barren world: 1 from 750 Myr, 2927 / 624 / 1404 K
- `detail-spiked-other-4`: seed 17 Arver, barren world: 1 from 178 Myr, 164 / 1894 / 1277 K
- `detail-spiked-other-4`: seed 17 Sumia, snowball world: 2 from 118 Myr, 303 / 279 / 298 K
- `detail-spiked-other-4`: seed 34 Notux, desert world: 1 from 20.5 Myr, 774 / 754 / 771 K
- `detail-spiked-other-4`: seed 34 Rinox, desert world: 2 from 20.6 Myr, 827 / 796 / 827 K
- `detail-spiked-other-4`: seed 34 Sul, living world: 3 from 22.4 Myr, 237 / 253 / 238 K
- `detail-spiked-other-4`: seed 35 Olshais, oxygen world: 2 from 294 Myr, 555 / 578 / 553 K
- `detail-spiked-other-4`: seed 39 Nodor, barren world: 1 from 16.5 Myr, 324 / 657 / 339 K
- `detail-spiked-other-4`: seed 43 Arraa, barren world: 1 from 56.2 Myr, 2224 / 544 / 1406 K
- `detail-spiked-other-4`: seed 44 Harath, snowball world: 1 from 54.1 Myr, 1910 / 72 / 83 K
- `detail-spiked-other-4`: seed 44 Mom, snowball world: 1 from 393 Myr, 1622 / 30 / 50 K
- `detail-spiked-other-4`: seed 44 Suliis, barren world: 1 from 20.5 Myr, 1325 / 1370 / 1352 K
- `detail-spiked-other-4`: seed 48 Vishais, ice world: 1 from 1407 Myr, 34 / 68 / 42 K
- `detail-spiked-other-4`: seed 52 Zevem, ice world: 1 from 78.0 Myr, 123 / 136 / 126 K
- `detail-spiked-other-4`: seed 55 Eldoon, barren world: 3 from 649 Myr, 2096 / 2041 / 2060 K
- `detail-spiked-other-4`: seed 55 Talix, snowball world: 1 from 151 Myr, 1917 / 44 / 58 K
- `detail-spiked-other-4`: seed 55 Vis, snowball world: 2 from 117 Myr, 1913 / 174 / 210 K
- `detail-spiked-other-4`: seed 60 Elon, barren world: 1 from 80.6 Myr, 2875 / 444 / 1401 K
- `detail-spiked-other-4`: seed 60 Kenol, barren world: 1 from 42.2 Myr, 1785 / 404 / 1401 K
- `detail-spiked-other-4`: seed 72 Kedom, desert world: 1 from 11.5 Myr, 636 / 646 / 624 K
- `detail-spiked-other-4`: seed 78 Ketul, snowball world: 4 from 107 Myr, 339 / 286 / 369 K
- `detail-spiked-other-4`: seed 79 Keon, ocean world: 3 from 143 Myr, 273 / 263 / 316 K
- `detail-spiked-other-4`: seed 79 Riral, ice world: 1 from 141 Myr, 47 / 68 / 55 K
- `detail-spiked-other-4`: seed 80 Moon, barren world: 2 from 17.8 Myr, 2022 / 2033 / 1943 K
- `detail-spiked-other-4`: seed 80 Motul, barren world: 8 from 430 Myr, 143 / 155 / 143 K
- `detail-spiked-other-4`: seed 82 Vimin, snowball world: 10 from 126 Myr, 272 / 261 / 348 K
- `detail-spiked-other-4`: seed 91 Kedom, barren world: 4 from 23.7 Myr, 321 / 296 / 413 K
- `detail-spiked-other-4`: seed 91 Rishas, ice world: 1 from 1457 Myr, 47 / 60 / 48 K
- `detail-spiked-other-4`: seed 92 Artua, steam world: 2 from 520 Myr, 507 / 546 / 535 K
- `detail-spiked-other-4`: seed 92 Hamix, ocean world: 1 from 36.8 Myr, 187 / 266 / 224 K
- `detail-spiked-other-4`: seed 92 Nodoth, snowball world: 1 from 178 Myr, 194 / 205 / 190 K
- `detail-spiked-other-4`: seed 92 Sutuon, snowball world: 1 from 103 Myr, 193 / 295 / 279 K
- `detail-spiked-other-4`: seed 92 Suveon, ocean world: 1 from 120 Myr, 269 / 304 / 285 K
- `detail-spiked-other-4`: seed 92 Viram, living world: 2 from 19.4 Myr, 204 / 313 / 291 K
- `detail-spiked-other-4`: seed 95 Kea, desert world: 2 from 248 Myr, 1374 / 864 / 884 K
- `detail-spiked-other-4`: seed 99 Noven, barren world: 1 from 15.4 Myr, 1878 / 371 / 1401 K
- `detail-spiked-other-4`: seed 104 Olth, barren world: 1 from 56.2 Myr, 2660 / 567 / 1408 K
- `detail-spiked-other-4`: seed 108 Armil, lava world: 1 from 800 Myr, 1073 / 1089 / 1067 K
- `detail-spiked-other-4`: seed 108 Arnox, barren world: 1 from 820 Myr, 320 / 332 / 291 K
- `detail-spiked-other-4`: seed 108 Elshar, barren world: 1 from 154 Myr, 389 / 298 / 426 K
- `detail-spiked-other-4`: seed 108 Ketul, barren world: 1 from 53.5 Myr, 426 / 309 / 511 K
- `detail-spiked-other-4`: seed 108 Modois, carbon dioxide world: 1 from 555 Myr, 466 / 1118 / 1105 K
- `detail-spiked-other-4`: seed 108 Mol, barren world: 3 from 107 Myr, 246 / 318 / 302 K
- `detail-spiked-other-4`: seed 108 Monoon, barren world: 3 from 25.5 Myr, 383 / 311 / 324 K
- `detail-spiked-other-4`: seed 108 Monoth, steam world: 1 from 786 Myr, 509 / 646 / 370 K
- `detail-spiked-other-4`: seed 108 Norath, barren world: 1 from 310 Myr, 388 / 300 / 323 K
- `detail-spiked-other-4`: seed 108 Oldoth, barren world: 1 from 324 Myr, 422 / 305 / 379 K
- `detail-spiked-other-4`: seed 108 Sumis, carbon dioxide world: 2 from 328 Myr, 194 / 307 / 295 K
- `detail-spiked-other-4`: seed 108 Vimis, desert world: 1 from 797 Myr, 411 / 506 / 448 K
- `detail-spiked-other-4`: seed 112 Kemiis, carbon dioxide world: 1 from 1778 Myr, 361 / 1048 / 361 K
- `detail-spiked-other-4`: seed 116 Ola, carbon dioxide world: 1 from 340 Myr, 631 / 699 / 674 K
- `detail-spiked-other-4`: seed 116 Zedos, barren world: 1 from 14.3 Myr, 1357 / 1390 / 1379 K
- `detail-spiked-other-4`: seed 117 Nolix, snowball world: 4 from 60.4 Myr, 265 / 330 / 242 K
- `detail-spiked-other-4`: seed 121 Kemith, snowball world: 1 from 191 Myr, 255 / 302 / 291 K
- `detail-spiked-other-4`: seed 121 Oldoa, snowball world: 1 from 281 Myr, 247 / 359 / 314 K
- `detail-spiked-other-4`: seed 122 Ardor, carbon dioxide world: 1 from 23.7 Myr, 1905 / 434 / 1407 K
- `detail-spiked-other-4`: seed 122 Moshal, oxygen world: 1 from 2548 Myr, 550 / 521 / 546 K
- `detail-spiked-other-4`: seed 122 Motuis, carbon dioxide world: 3 from 453 Myr, 2668 / 812 / 1592 K
- `detail-spiked-other-4`: seed 122 Noveth, snowball world: 1 from 36.5 Myr, 219 / 242 / 196 K
- `detail-spiked-other-4`: seed 122 Vimim, carbon dioxide world: 4 from 221 Myr, 875 / 889 / 305 K
- `detail-spiked-other-4`: seed 123 Notul, barren world: 1 from 1540 Myr, 651 / 1399 / 653 K
- `detail-spiked-other-4`: seed 126 Arl, steam world: 2 from 384 Myr, 331 / 568 / 345 K
- `detail-spiked-other-4`: seed 126 Halin, carbon dioxide world: 1 from 42.2 Myr, 1868 / 810 / 828 K
- `detail-spiked-other-4`: seed 127 Olshar, barren world: 1 from 17.8 Myr, 890 / 304 / 318 K
- `detail-spiked-other-4`: seed 130 Nomir, snowball world: 1 from 54.7 Myr, 346 / 328 / 366 K
- `detail-spiked-other-4`: seed 130 Rishax, barren world: 1 from 12.4 Myr, 1761 / 379 / 1402 K
- `detail-spiked-other-4`: seed 135 Arshaon, desert world: 1 from 11.3 Myr, 1326 / 1348 / 1325 K
- `detail-spiked-other-4`: seed 135 Ria, barren world: 3 from 86.6 Myr, 1463 / 1449 / 1465 K
- `detail-spiked-other-4`: seed 137 Elnol, barren world: 1 from 10.0 Myr, 1602 / 365 / 1401 K
- `detail-spiked-other-4`: seed 137 Riliis, barren world: 1 from 17.8 Myr, 1123 / 1144 / 763 K
- `detail-spiked-other-4`: seed 139 Tamion, snowball world: 4 from 63.3 Myr, 263 / 342 / 240 K
- `detail-spiked-other-4`: seed 139 Zerath, snowball world: 4 from 127 Myr, 272 / 261 / 334 K
- `detail-spiked-other-4`: seed 144 Kelim, barren world: 1 from 931 Myr, 616 / 678 / 505 K
- `detail-spiked-other-4`: seed 152 Havea, barren world: 1 from 16.5 Myr, 1520 / 359 / 1404 K
- `detail-spiked-other-4`: seed 152 Rishaa, barren world: 1 from 13.3 Myr, 1468 / 337 / 1402 K
- `detail-spiked-other-4`: seed 153 Kedoon, barren world: 1 from 19.1 Myr, 253 / 287 / 247 K
- `detail-spiked-other-4`: seed 153 Vishan, ice world: 1 from 23.7 Myr, 148 / 128 / 142 K
- `detail-spiked-other-4`: seed 153 Zetul, barren world: 1 from 36.5 Myr, 252 / 270 / 237 K
- `detail-spiked-other-4`: seed 155 Olm, barren world: 1 from 14.3 Myr, 1113 / 1150 / 1127 K
- `detail-spiked-other-4`: seed 160 Zedom, snowball world: 1 from 211 Myr, 222 / 379 / 308 K
- `detail-spiked-other-4`: seed 162 Sumis, barren world: 1 from 237 Myr, 2683 / 796 / 1580 K
- `detail-spiked-other-4`: seed 174 Tatul, barren world: 1 from 64.9 Myr, 251 / 321 / 247 K
- `detail-spiked-other-4`: seed 176 Suth, eyeball world: 1 from 1152 Myr, 218 / 324 / 226 K
- `detail-spiked-other-4`: seed 178 Arvea, barren world: 2 from 649 Myr, 795 / 780 / 826 K
- `detail-spiked-other-4`: seed 178 Elnon, barren world: 1 from 48.7 Myr, 1456 / 280 / 1403 K
- `detail-spiked-other-4`: seed 178 Olnox, barren world: 1 from 14.3 Myr, 1651 / 352 / 1404 K
- `detail-spiked-other-4`: seed 184 Ellin, barren world: 1 from 255 Myr, 889 / 301 / 313 K
- `detail-spiked-other-4`: seed 184 Hadol, ocean world: 2 from 1778 Myr, 523 / 646 / 283 K
- `detail-spiked-other-4`: seed 187 Mos, snowball world: 1 from 45.3 Myr, 396 / 343 / 369 K
- `detail-spiked-other-4`: seed 191 Ollil, barren world: 1 from 10.5 Myr, 883 / 537 / 547 K
- `detail-spiked-other-4`: seed 193 Olx, carbon dioxide world: 1 from 1433 Myr, 811 / 1575 / 816 K
- `detail-spiked-other-4`: seed 193 Zedoon, carbon dioxide world: 3 from 11.5 Myr, 2266 / 2254 / 2287 K
- `detail-spiked-other-4`: seed 197 Hanoth, barren world: 1 from 22.1 Myr, 2154 / 2167 / 2089 K
- `detail-spiked-other-4`: seed 197 Ollion, barren world: 1 from 17.8 Myr, 2228 / 2245 / 2203 K
- `detail-spiked-other-4`: seed 197 Talir, barren world: 2 from 14.3 Myr, 2224 / 2239 / 2112 K
- `detail-spiked-other-4`: seed 198 Olnol, ocean world: 1 from 31.6 Myr, 259 / 297 / 246 K
- `detail-spiked-other-4`: seed 198 Rishan, living world: 1 from 107 Myr, 361 / 525 / 389 K

Unconverged: the systems in which each solver (`SOLVERS` in `src/solve.ts`) ran out of rounds before its tolerance, `rounds` without coming back to a round it had, in what they rest on while they were laid, at detail 1 for every system and at details 1, 2, 4 for the first 200. The row `number` is no solver: it counts the systems in which a value that is not a number was read, and stays 0. `rise-jump` closed round a jump of the climate itself, which no more rounds would meet. A result taken from a store carries the solvers that missed in it, so a system counts once however often it reads one. The count is a record: no answer reads it. A solver that seldom misses, any but `rounds`, `width`, `event`, `cold-trap`, `rime`, `rise`, `rise-jump`, is named below with the systems it missed in.

| Solver | detail 1, 1 500 systems | detail 1, first 200 | detail 2, first 200 | detail 4, first 200 |
| --- | ---: | ---: | ---: | ---: |
| `rounds` | 121 | 12 | 14 | 12 |
| `laying` | 1 | 0 | 0 | 0 |
| `leaving` | 0 | 0 | 0 | 0 |
| `width` | 45 | 4 | 4 | 4 |
| `walk-width` | 0 | 0 | 0 | 0 |
| `crossing` | 0 | 0 | 0 | 0 |
| `event` | 147 | 13 | 12 | 13 |
| `sending` | 1 | 0 | 0 | 0 |
| `root` | 2 | 0 | 1 | 0 |
| `relax` | 0 | 0 | 0 | 0 |
| `stirring` | 0 | 0 | 0 | 0 |
| `sharing` | 0 | 0 | 0 | 0 |
| `cold-trap` | 464 | 59 | 57 | 59 |
| `rime` | 768 | 93 | 94 | 93 |
| `rise` | 77 | 7 | 7 | 7 |
| `rise-jump` | 392 | 46 | 44 | 47 |
| `reach` | 0 | 0 | 0 | 0 |
| `loss-heat` | 0 | 0 | 0 | 0 |
| `orbit` | 0 | 0 | 0 | 0 |
| `vapor-heat` | 0 | 0 | 0 | 0 |
| `peak` | 0 | 0 | 0 | 0 |
| `ice-sending` | 0 | 0 | 0 | 0 |
| `vapor-flow` | 0 | 0 | 0 | 0 |
| `filling` | 0 | 0 | 0 | 0 |
| `escape` | 1 | 0 | 0 | 0 |
| `fled-share` | 1 | 0 | 0 | 0 |
| `fled-nitrogen` | 0 | 0 | 0 | 0 |
| `nights` | 0 | 0 | 0 | 0 |
| `number` | 0 | 0 | 0 | 0 |
| `mantle-oxygen` | 0 | 0 | 0 | 0 |
| `sea-heat` | 33 | 3 | 4 | 5 |
| `steps` | 3 | 1 | 1 | 1 |
| `heat-balance` | 0 | 0 | 0 | 0 |
| `wind` | 0 | 0 | 0 | 0 |
| `warmth` | 0 | 0 | 0 | 0 |
| `face` | 0 | 0 | 0 | 0 |
| `climate` | 0 | 0 | 0 | 0 |
| `outflow` | 21 | 1 | 1 | 1 |
| `envelope` | 0 | 0 | 0 | 0 |

- `laying`: seed 922 at detail 1
- `sending`: seed 778 at detail 1
- `root`: seed 62 at detail 2
- `root`: seed 543 at detail 1
- `root`: seed 1337 at detail 1
- `escape`: seed 476 at detail 1
- `fled-share`: seed 553 at detail 1
- `sea-heat`: seed 3 at detail 1
- `sea-heat`: seed 91 at detail 2
- `sea-heat`: seed 92 at detail 4
- `sea-heat`: seed 108 at detail 1
- `sea-heat`: seed 108 at detail 4
- `sea-heat`: seed 130 at detail 2
- `sea-heat`: seed 130 at detail 4
- `sea-heat`: seed 151 at detail 4
- `sea-heat`: seed 155 at detail 2
- `sea-heat`: seed 155 at detail 4
- `sea-heat`: seed 198 at detail 1
- `sea-heat`: seed 198 at detail 2
- `sea-heat`: seed 256 at detail 1
- `sea-heat`: seed 301 at detail 1
- `sea-heat`: seed 325 at detail 1
- `sea-heat`: seed 348 at detail 1
- `sea-heat`: seed 371 at detail 1
- `sea-heat`: seed 457 at detail 1
- `sea-heat`: seed 466 at detail 1
- `sea-heat`: seed 479 at detail 1
- `sea-heat`: seed 563 at detail 1
- `sea-heat`: seed 617 at detail 1
- `sea-heat`: seed 620 at detail 1
- `sea-heat`: seed 707 at detail 1
- `sea-heat`: seed 716 at detail 1
- `sea-heat`: seed 772 at detail 1
- `sea-heat`: seed 797 at detail 1
- `sea-heat`: seed 824 at detail 1
- `sea-heat`: seed 904 at detail 1
- `sea-heat`: seed 934 at detail 1
- `sea-heat`: seed 1021 at detail 1
- `sea-heat`: seed 1057 at detail 1
- `sea-heat`: seed 1059 at detail 1
- `sea-heat`: seed 1179 at detail 1
- `sea-heat`: seed 1226 at detail 1
- `sea-heat`: seed 1279 at detail 1
- `sea-heat`: seed 1312 at detail 1
- `sea-heat`: seed 1338 at detail 1
- `sea-heat`: seed 1379 at detail 1
- `sea-heat`: seed 1407 at detail 1
- `sea-heat`: seed 1413 at detail 1
- `sea-heat`: seed 1467 at detail 1
- `steps`: seed 55 at detail 1
- `steps`: seed 55 at detail 2
- `steps`: seed 55 at detail 4
- `steps`: seed 625 at detail 1
- `steps`: seed 963 at detail 1
- `outflow`: seed 152 at detail 1
- `outflow`: seed 152 at detail 2
- `outflow`: seed 152 at detail 4
- `outflow`: seed 307 at detail 1
- `outflow`: seed 313 at detail 1
- `outflow`: seed 394 at detail 1
- `outflow`: seed 481 at detail 1
- `outflow`: seed 598 at detail 1
- `outflow`: seed 604 at detail 1
- `outflow`: seed 691 at detail 1
- `outflow`: seed 693 at detail 1
- `outflow`: seed 755 at detail 1
- `outflow`: seed 902 at detail 1
- `outflow`: seed 914 at detail 1
- `outflow`: seed 996 at detail 1
- `outflow`: seed 1015 at detail 1
- `outflow`: seed 1099 at detail 1
- `outflow`: seed 1186 at detail 1
- `outflow`: seed 1211 at detail 1
- `outflow`: seed 1212 at detail 1
- `outflow`: seed 1260 at detail 1
- `outflow`: seed 1320 at detail 1
- `outflow`: seed 1440 at detail 1
