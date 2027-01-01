Made by `pnpm census` from `packages/nature/src` aebe9f71577dafff, by the rows of `packages/nature/census` 06557b5f31ad1414: 1500 systems of the set first (seeds 1 and up) in the process layout.

Counted: 1500 of 1500 systems.

| Row | Number | Of | What is counted |
| --- | ---: | ---: | --- |
| `systems` | 1 500 |  | Systems made, each read at its own age. |
| `systems-sea` | 409 | 1 500 `systems` | Systems that hold a body counted in `sea`. |
| `bodies` | 30 162 |  | Bodies of those systems, stars, brown dwarfs and remnants among them. |
| `gas` | 2 311 | 30 162 `bodies` | Bodies with iron, rock or ice in them whose gas from the disk presses on what lies under it with 1000 bar or more: gas giants, ice giants and gas dwarfs, hot or not. |
| `solid` | 25 694 | 30 162 `bodies` | Bodies with iron, rock or ice in them that are not in `gas`: planets, moons and lumps. |
| `moons` | 12 705 | 25 694 `solid` | Solid bodies that circle a body with iron, rock or ice in it. |
| `sea` | 655 | 25 694 `solid` | Solid bodies with open water now: those whose class is ocean, sea, eyeball or living world. |
| `ocean` | 528 | 655 `sea` | Those whose class is ocean world. |
| `eyeball` | 37 | 655 `sea` | Those whose class is eyeball world. |
| `sea-m` | 315 | 655 `sea` | Bodies in `sea` that go round a star, brown dwarf or remnant under 3900 K, themselves or with their planet. |
| `sea-k` | 70 | 655 `sea` | Bodies in `sea` that go round a star, brown dwarf or remnant from 3900 to 5300 K, themselves or with their planet. |
| `sea-g` | 55 | 655 `sea` | Bodies in `sea` that go round a star, brown dwarf or remnant from 5300 to 6000 K, themselves or with their planet. |
| `sea-f` | 79 | 655 `sea` | Bodies in `sea` that go round a star, brown dwarf or remnant from 6000 to 7500 K, themselves or with their planet. |
| `sea-hotter` | 136 | 655 `sea` | Bodies in `sea` that go round a star, brown dwarf or remnant of 7500 K or more, themselves or with their planet. |
| `frozen-sea` | 103 | 25 694 `solid` | Solid bodies whose class is frozen sea world. |
| `snowball` | 468 | 25 694 `solid` | Solid bodies whose class is snowball world. |
| `steam` | 1 820 | 25 694 `solid` | Solid bodies whose class is steam world, steam body or steam lump. |
| `steam-m` | 756 | 1 820 `steam` | Bodies in `steam` that go round a star, brown dwarf or remnant under 3900 K, themselves or with their planet. |
| `steam-k` | 258 | 1 820 `steam` | Bodies in `steam` that go round a star, brown dwarf or remnant from 3900 to 5300 K, themselves or with their planet. |
| `steam-g` | 136 | 1 820 `steam` | Bodies in `steam` that go round a star, brown dwarf or remnant from 5300 to 6000 K, themselves or with their planet. |
| `steam-f` | 286 | 1 820 `steam` | Bodies in `steam` that go round a star, brown dwarf or remnant from 6000 to 7500 K, themselves or with their planet. |
| `steam-hotter` | 384 | 1 820 `steam` | Bodies in `steam` that go round a star, brown dwarf or remnant of 7500 K or more, themselves or with their planet. |
| `steam-bar` | 1 800 | 1 820 `steam` | Bodies in `steam` under more than 1 bar of air. |
| `steam-mantle` | 62 | 1 800 `steam-bar` | Those within 1 K of the ground over a mantle of 2000 K (`rockHeatAt`) at the pressure of their air. |
| `steam-unwalked` | 1 232 | 1 800 `steam-bar` | Those whose climate is not followed through a past. |
| `veiled` | 892 | 25 694 `solid` | Solid bodies under more than 10 atmospheres of air whose class is named by the gas that leads it by mass, or is veiled world. |
| `lava` | 74 | 25 694 `solid` | Solid bodies whose class is lava world, lava body or lava lump. |
| `ice` | 17 396 | 25 694 `solid` | Solid bodies whose class is ice world, ice body or ice lump. |
| `desert` | 157 | 25 694 `solid` | Solid bodies whose class is desert world, desert body or desert lump. |
| `barren` | 4 129 | 25 694 `solid` | Solid bodies whose class is barren world, barren body or barren lump. |
| `molten-some` | 1 748 | 25 694 `solid` | Solid bodies with some of their ground molten (`moltenOf` over 0). |
| `molten-half` | 1 643 | 25 694 `solid` | Solid bodies with half of their ground molten or more. |
| `oxygen-0.2` | 303 | 25 694 `solid` | Solid bodies under more than 0.2 bar of oxygen. |
| `oxygen-1` | 281 | 25 694 `solid` | Solid bodies under more than 1 bar of oxygen. |
| `oxygen-10` | 257 | 25 694 `solid` | Solid bodies under more than 10 bar of oxygen. |
| `oxygen-100` | 235 | 25 694 `solid` | Solid bodies under more than 100 bar of oxygen. |
| `oxygen-1000` | 191 | 25 694 `solid` | Solid bodies under more than 1000 bar of oxygen. |
| `oxygen-10000` | 79 | 25 694 `solid` | Solid bodies under more than 10000 bar of oxygen. |
| `oxygen-0.2-sea` | 9 | 303 `oxygen-0.2` | Those that are in `sea`. |
| `methane-1` | 787 | 25 694 `solid` | Solid bodies whose rock gave gas that reduces, holding more than 1 in a million of methane by mole, from their rock and the life in it. |
| `methane-10` | 605 | 25 694 `solid` | Solid bodies whose rock gave gas that reduces, holding more than 10 in a million of methane by mole, from their rock and the life in it. |
| `dioxide-0.1` | 1 533 | 25 694 `solid` | Solid bodies under more than 0.1 bar of carbon dioxide. |
| `capped` | 496 | 25 694 `solid` | Solid bodies whose cap of carbon dioxide covers the coldest tenth of them (`CAPPED`) over a cage of clathrate, so what it cannot hold there sinks. |
| `thin` | 19 321 | 25 694 `solid` | Solid bodies under less than 10 mbar of air. |
| `thin-100m` | 15 719 | 19 321 `thin` | Those with more than 100 m of water outside their rock, laid over them as ice of 917 kg/m³. |
| `thin-100m-iced` | 15 035 | 15 719 `thin-100m` | Those of them with ice over 0.95 of their face or more. |
| `thin-100m-warm` | 7 | 15 719 `thin-100m` | Those of them whose warmest band is over 273.15 K in the mean of the year. |
| `thin-1km` | 15 146 | 19 321 `thin` | Those with more than 1 km of water outside their rock, laid over them as ice of 917 kg/m³. |
| `thin-1km-iced` | 14 847 | 15 146 `thin-1km` | Those of them with ice over 0.95 of their face or more. |
| `thin-1km-warm` | 5 | 15 146 `thin-1km` | Those of them whose warmest band is over 273.15 K in the mean of the year. |
| `thin-10km` | 13 865 | 19 321 `thin` | Those with more than 10 km of water outside their rock, laid over them as ice of 917 kg/m³. |
| `thin-10km-iced` | 13 843 | 13 865 `thin-10km` | Those of them with ice over 0.95 of their face or more. |
| `thin-10km-warm` | 4 | 13 865 `thin-10km` | Those of them whose warmest band is over 273.15 K in the mean of the year. |
| `walked` | 5 061 | 25 694 `solid` | Solid bodies whose climate is followed through a past of one step or more; that of the others is found at the age read alone. |
| `zone` | 282 | 25 694 `solid` | Solid bodies of 0.1 to 10 Earths with 10^-5 of their mass or more as water outside their rock, between the runaway greenhouse for their mass and the maximum greenhouse of Kopparapu and others (2014) of a star on the main sequence of 2600 to 7200 K. |
| `zone-open` | 82 | 282 `zone` | Those with 10 mbar of air or more and open water, below 330 K. |
| `zone-hot` | 91 | 282 `zone` | Those with 10 mbar of air or more at 330 K or more. |
| `zone-cycling` | 0 | 282 `zone` | Those with 10 mbar of air or more and no open water, below 330 K, whose last step of the past takes turns between frozen and open. |
| `zone-frozen` | 54 | 282 `zone` | Those with 10 mbar of air or more and no open water, below 330 K, that do not cycle. |
| `zone-thin` | 55 | 282 `zone` | Those under less than 10 mbar of air. |
| `braked` | 2 626 | 25 694 `solid` | Solid bodies that circle a star, brown dwarf or remnant and whose spin it has braked to a whole or half number of turns an orbit. |
| `braked-1` | 2 605 | 2 626 `braked` | Those that turn once an orbit. |
| `braked-3:2` | 16 | 2 626 `braked` | Those that turn three times in two orbits. |
| `living` | 273 | 25 694 `solid` | Solid bodies alive at their age. |
| `living-m` | 107 | 273 `living` | Bodies in `living` that go round a star, brown dwarf or remnant under 3900 K, themselves or with their planet. |
| `living-k` | 44 | 273 `living` | Bodies in `living` that go round a star, brown dwarf or remnant from 3900 to 5300 K, themselves or with their planet. |
| `living-g` | 17 | 273 `living` | Bodies in `living` that go round a star, brown dwarf or remnant from 5300 to 6000 K, themselves or with their planet. |
| `living-f` | 37 | 273 `living` | Bodies in `living` that go round a star, brown dwarf or remnant from 6000 to 7500 K, themselves or with their planet. |
| `living-hotter` | 68 | 273 `living` | Bodies in `living` that go round a star, brown dwarf or remnant of 7500 K or more, themselves or with their planet. |
| `living-methane-10` | 164 | 273 `living` | Those holding more than 10 in a million of methane by mole. |
| `living-methane-100` | 157 | 273 `living` | Those holding more than 100 in a million of methane by mole, the least of the Archean. |
| `living-haze-due` | 103 | 157 `living-methane-100` | Those whose methane is at least a tenth of their carbon dioxide by mole, where haze would form; haze is not made. |
| `living-oxygen` | 3 | 273 `living` | Those whose oxygen is over 10^-5 of the Earth's now, 0.2095 by mole, from life or not. |
| `living-oxygenic` | 6 | 273 `living` | Those whose life makes oxygen at their age. |
| `living-oxygenic-risen` | 0 | 6 `living-oxygenic` | Those whose oxygen is over 10^-5 of the Earth's now. |
| `living-ever` | 1 158 | 25 694 `solid` | Solid bodies in which life began at least once. |
| `living-again` | 508 | 1 158 `living-ever` | Those in which it began again after an end. |
| `living-ended-dry` | 698 | 1 158 `living-ever` | Those not alive at their age whose life last ended as their sea dried away. |
| `living-ended-hot` | 86 | 1 158 `living-ever` | Those not alive at their age whose life last ended as their coldest band passed 395 K. |
| `window` | 2 640 | 25 694 `solid` | Solid bodies whose window to life was ever open, by the surface or by vents. |
| `window-surface` | 7 | 2 640 `window` | Those open by the surface alone. |
| `window-vents` | 2 500 | 2 640 `window` | Those open by vents alone. |
| `window-both` | 133 | 2 640 `window` | Those open by both, at one time or another. |
| `habitable-lifeless` | 188 | 25 694 `solid` | Solid bodies with a billion years or more open to life under 395 K in which life never began. |
| `stars` | 1 985 | 30 162 `bodies` | Bodies born as stars of 0.075 Suns or more, remnants among them. |
| `stars-poor` | 433 | 1 985 `stars` | Those with [Fe/H] under −0.2, the iron of the cloud of their system. |
| `stars-rich` | 210 | 1 985 `stars` | Those with [Fe/H] of +0.2 or more. |
| `stars-white` | 121 | 1 985 `stars` | Those whose class is white dwarf. |
| `stars-giant` | 31 | 1 985 `stars` | Those whose class is a giant of any shade, supergiants and subgiants not among them. |
| `stars-subgiant` | 13 | 1 985 `stars` | Those whose class is a subgiant of any shade. |
| `stars-prime` | 1 702 | 1 985 `stars` | Those in their prime, on the main sequence. |
| `suns` | 237 | 1 702 `stars-prime` | Those of 0.8 to 1.25 Suns. |
| `suns-giant` | 1 | 237 `suns` | Those with a body of M sin i under 13 Jupiters inside 2.5 AU that moves them by more than 20 m/s along the sight. |
| `suns-hot` | 0 | 237 `suns` | Those with a body of M sin i from 0.1 to 13 Jupiters on an orbit shorter than 10 days. |
| `suns-poor` | 124 | 237 `suns` | Those with [Fe/H] from −0.5 to 0. |
| `suns-rich` | 20 | 237 `suns` | Those with [Fe/H] from +0.25 to +0.5. |
| `suns-fischer` | 1 | 237 `suns` | Those with a body of M sin i under 13 Jupiters on an orbit shorter than 4 years that moves them by more than 30 m/s along the sight. |
| `suns-fischer-poor` | 0 | 1 `suns-fischer` | Those with [Fe/H] from −0.5 to 0. |
| `suns-fischer-rich` | 0 | 1 `suns-fischer` | Those with [Fe/H] from +0.25 to +0.5. |
| `stars-light` | 568 | 1 702 `stars-prime` | Those of 0.2 to 0.6 Suns. |
| `stars-light-giant` | 10 | 568 `stars-light` | Those with a body of M sin i under 13 Jupiters inside 2.5 AU that moves them by more than 20 m/s along the sight. |
| `stars-heavy` | 6 | 1 985 `stars` | Those of 1.3 to 2.0 Suns whose class is a subgiant. |
| `stars-heavy-giant` | 0 | 6 `stars-heavy` | Those with a body of M sin i under 13 Jupiters inside 2.5 AU that moves them by more than 20 m/s along the sight. |
| `stars-surveyed` | 916 | 1 702 `stars-prime` | Those of 0.2 to 5 Suns with no other star giving a hundredth of their light or more 0.02 to 3 arcseconds from them on the sky at 45.2 parsecs. |
| `stars-surveyed-weighed` | 2411.2 | 916 `stars-surveyed` | Those weighed each by their mass over 1.75 Suns to the power −0.85, as equation 7 of Nielsen and others (2019) weighs brown dwarfs by the mass of their star. |
| `stars-imaging` | 175 | 916 `stars-surveyed` | Those of 1.5 to 5 Suns. |
| `stars-m` | 540 | 1 702 `stars-prime` | Those of 0.1 to 0.64 Suns whose every other star leaves an orbit of 30 AU round them stable by Holman and Wiegert (1999) at a stretch of 0.5. |
| `stars-m-light` | 421 | 540 `stars-m` | Those of 0.41 Suns or less. |
| `stars-m-light-giant` | 20 | 421 `stars-m-light` | Those with a planet of 1 to 13 Jupiters inside 20 AU. |
| `stars-m-heavy` | 119 | 540 `stars-m` | Those of over 0.41 Suns. |
| `stars-m-heavy-giant` | 27 | 119 `stars-m-heavy` | Those with a planet of 1 to 13 Jupiters inside 20 AU. |
| `stars-low` | 1 016 | 1 702 `stars-prime` | Those of 0.088 to 0.71 Suns. |
| `stars-low-hot` | 0 | 1 016 `stars-low` | Those with a planet of 0.6 to 2 Jupiter radii on an orbit of 1 to 10 days. |
| `fgk` | 368 | 1 702 `stars-prime` | Those from 3900 to 7500 K with no other star giving three quarters of their light or more. |
| `hab` | 245 | 1 702 `stars-prime` | Those from 4800 to 6300 K. |
| `hab-alone` | 87 | 245 `hab` | Those with no other star. |
| `lenses` | 818 | 1 702 `stars-prime` | Those of 0.1 to 1.1 Suns with no body of 0.03 of their mass or more, or that they are 0.03 of, at a separation on the sky of 0.1 to 10 times 8.1 AU times their mass in Suns. |
| `planets` | 15 235 | 30 162 `bodies` | Bodies with iron, rock or ice in them under 13 Jupiters that circle a star, brown dwarf or remnant. |
| `imaged` | 13 | 15 235 `planets` | Planets of 5 to 13 Jupiters from 10 to 100 AU around a star in `stars-imaging`, each counted. |
| `dwarfs` | 17 | 30 162 `bodies` | Bodies of 13 to 80 Jupiters from 10 to 100 AU around a star in `stars-surveyed`, born as a star or in the disk, each counted. |
| `giants` | 361 | 30 162 `bodies` | Bodies but stars of 0.075 Suns or more around a star, brown dwarf or remnant, of M sin i from 30 to 6000 Earths. |
| `giants-near` | 112 | 361 `giants` | Those within 5 AU. |
| `giants-stretch-0` | 100 | 112 `giants-near` | Those with a stretch from 0 to 0.1. |
| `giants-stretch-0.1` | 7 | 112 `giants-near` | Those with a stretch from 0.1 to 0.3. |
| `giants-stretch-0.3` | 4 | 112 `giants-near` | Those with a stretch from 0.3 to 0.5. |
| `giants-stretch-0.5` | 1 | 112 `giants-near` | Those with a stretch from 0.5 to 1. |
| `giants-sun` | 47 | 361 `giants` | Those that circle a star in `suns`. |
| `giants-sun-0.03` | 1 | 47 `giants-sun` | Those from 0.03 to 0.105 AU. |
| `giants-sun-0.1` | 4 | 47 `giants-sun` | Those from 0.105 to 0.37 AU. |
| `giants-sun-0.4` | 3 | 47 `giants-sun` | Those from 0.37 to 1.3 AU. |
| `giants-sun-1.3` | 2 | 47 `giants-sun` | Those from 1.3 to 4.6 AU. |
| `giants-sun-4.6` | 23 | 47 `giants-sun` | Those from 4.6 to 16 AU. |
| `giants-sun-16` | 10 | 47 `giants-sun` | Those from 16 to 30 AU. |
| `small-fgk` | 541 | 15 235 `planets` | Planets of 1 to 4 Earth radii on orbits of 0.5 to 128 days around a star in `fgk`. |
| `small-fgk-1-0.5` | 50 | 541 `small-fgk` | Those of 1 to 2 Earth radii on orbits of 0.5 to 8 days. |
| `small-fgk-1-8` | 242 | 541 `small-fgk` | Those of 1 to 2 Earth radii on orbits of 8 to 32 days. |
| `small-fgk-1-32` | 68 | 541 `small-fgk` | Those of 1 to 2 Earth radii on orbits of 32 to 128 days. |
| `small-fgk-2-0.5` | 39 | 541 `small-fgk` | Those of 2 to 4 Earth radii on orbits of 0.5 to 8 days. |
| `small-fgk-2-8` | 116 | 541 `small-fgk` | Those of 2 to 4 Earth radii on orbits of 8 to 32 days. |
| `small-fgk-2-32` | 26 | 541 `small-fgk` | Those of 2 to 4 Earth radii on orbits of 32 to 128 days. |
| `hab-zone` | 54 | 15 235 `planets` | Planets of 0.5 to 1.5 Earth radii around a star in `hab` whose light at their half-axis lies between the runaway greenhouse of an Earth and the maximum greenhouse of Kopparapu and others (2014). |
| `hab-zone-alone` | 13 | 54 `hab-zone` | Those whose star has no other star. |
| `lenses-cold` | 243 | 15 235 `planets` | Planets around a star in `lenses` of 5·10^-5 to 0.03 of its mass whose separation on the sky over 8.1 AU times its mass in Suns, the separation of Suzuki and others (2016), is from 0.3 to 5. |
| `pairs` | 1 349 | 15 235 `planets` | Planets of 1 Earth radius or more on orbits shorter than 100 days with another such planet next inside them around their star: each pair counted by its outer planet. |
| `pairs-hill-10` | 240 | 1 349 `pairs` | Those whose orbits lie under 10 mutual Hill radii apart. |
| `pairs-hill-20` | 675 | 1 349 `pairs` | Those whose orbits lie 10 to 20 mutual Hill radii apart. |
| `pairs-hill-wide` | 434 | 1 349 `pairs` | Those whose orbits lie 20 or more mutual Hill radii apart. |
| `pairs-like` | 914 | 1 349 `pairs` | Those whose outer planet is under 1.14 times as wide as the inner one. |
| `pairs-larger` | 706 | 1 349 `pairs` | Those whose outer planet is the larger. |
| `inner-many` | 2 101 | 15 235 `planets` | Planets of 1 Earth radius or more on orbits shorter than 100 days with another such planet around their star. |
| `inner-many-round` | 1 903 | 2 101 `inner-many` | Those with a stretch under 0.05. |
| `inner-many-stretched` | 79 | 2 101 `inner-many` | Those with a stretch of 0.1 or more. |
| `rocky` | 182 | 15 235 `planets` | Planets of 0.5 to 10 Earths under 2 Earth radii with no gas from the disk and under 0.05 of ice around a star in its prime of 4500 to 6500 K. |
| `rocky-poor` | 0 | 182 `rocky` | Those whose iron is under 0.25 of their iron and rock. |
| `rocky-rich` | 0 | 182 `rocky` | Those whose iron is of 0.40 or more of their iron and rock. |
| `rocky-below` | 0 | 182 `rocky` | Those whose iron share is under that of the solids of their cloud by more than 0.05 inside the sulfur line. |
| `rocky-own` | 161 | 182 `rocky` | Those whose iron share is within 0.05 of that of the solids of their cloud inside the sulfur line. |
| `rocky-above` | 21 | 182 `rocky` | Those whose iron share is over that of the solids of their cloud by 0.05 or more inside the sulfur line. |
| `young-3` | 36 | 1 985 `stars` | Stars of 0.13 Suns or more read at under 3 million years. |
| `young-3-gas` | 19 | 36 `young-3` | Those with a disk that holds gas and dust and reaches in to where dust is 900 K or hotter, the square of 1500 K over 900 K times the edge where it is 1500 K. |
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
| 0.1 to 0.18 | 202 | 126 |
| 0.18 to 0.32 | 204 | 132 |
| 0.32 to 0.56 | 186 | 107 |
| 0.56 to 0.8 | 118 | 75 |
| 0.8 to 1 | 70 | 42 |
| 1 to 1.25 | 89 | 40 |
| 1.25 to 1.6 | 97 | 51 |
| 1.6 to 2 | 72 | 40 |

S_bin as Moe and Kratter (2021) define it: the share of hosts with a companion of at least 0.075 Suns in a range over that share of the stars of their masses, each bin of mass weighed by its hosts, with the Poisson error of the hosts. Within 32 AU the range is of the half-axis, as radial velocities find it; from 32 to 320 AU of the separation on the sky, as imaging finds it, and of companions in their prime only. Beside it the measured S_bin.

| Range (AU) | By | Stars with one | Hosts with one | Hosts with one if as the stars | S_bin | Measured |
| --- | --- | ---: | ---: | ---: | ---: | --- |
| 0 to 1 | half-axis | 60 | 0 | 34.13 | 0.00 ± 0.03 | 0, their model |
| 1 to 3.2 | half-axis | 46 | 0 | 26.70 | 0.00 ± 0.04 | under 0.07 |
| 3.2 to 10 | half-axis | 52 | 0 | 30.42 | 0.00 ± 0.03 | 0.14 (0.06 to 0.25) |
| 10 to 32 | half-axis | 51 | 1 | 29.91 | 0.03 ± 0.03 | 0.29 (0.19 to 0.48) |
| 32 to 100 | sky | 42 | 19 | 23.66 | 0.80 ± 0.18 | 0.62 (0.39 to 0.85) |
| 100 to 320 | sky | 22 | 16 | 12.41 | 1.29 ± 0.32 | 0.87 (0.65 to 1.09) |

Tracks: the planets in gas under 0.3 Jupiters, whose heat from inside is read from the table of tracks of cooling (`GAS_COOLINGS` in `src/coolings.ts`), and those of them past where it was made. Each of these reads the value the table has at its edge.

| Planets | Number |
| --- | ---: |
| read from the table | 1 985 |
| lighter than its lightest | 2 |
| next to a share of gas at which the full track finds no width | 2 |

Flaws: solid bodies whose parts disagree with each other by `flawsOf`, the flaws `pnpm consistency` finds, in each system above at its own age and in the first 1 000 made again at 0.03 billion years. A flaw fails the census, naming its seed, body and flaw, and no sheet is written, so each count of flawed bodies here is 0.

| Read at | Systems | Solid bodies | Flawed |
| --- | ---: | ---: | ---: |
| its own age | 1 500 | 25 694 | 0 |
| 0.03 billion years | 1 000 | 14 063 | 0 |

Detail: the solid bodies of the first 200 systems, each made again at details 2 and 4 right after detail 1, its answer at each read by the name of the body (issue #45). An answer that hangs on the length of a step is a fault of the model.

| Row | Number | Of | What is counted |
| --- | ---: | ---: | --- |
| `detail-bodies` | 3 336 |  | Solid bodies found by their name in their system at detail 1 and at 2. |
| `detail-lone` | 1 |  | Solid bodies found at detail 1 or at 2 but not at both. |
| `detail-heat` | 26 | 3 336 `detail-bodies` | Those whose heat differs by more than 5 K between detail 1 and 2. |
| `detail-class` | 9 | 3 336 `detail-bodies` | Those of another class at detail 2 than at 1. |
| `detail-life` | 4 | 3 336 `detail-bodies` | Those that hold life at detail 1 or at 2 but not at both. |
| `detail-oxygen` | 2 | 3 336 `detail-bodies` | Those whose oxygen differs by more than a factor of 2 between detail 1 and 2, less than 0.01 bar counting as that. |
| `detail-unsettled` | 20 | 3 336 `detail-bodies` | Those whose heat at detail 4 is more than 5 K from that at 2 and further from it than 0.5 of the gap between 1 and 2, or whose class at 4 is not that at 2, or that are not found at 4. |

Turns: the past each solid body of the first 200 systems keeps (`vent.past`), at each detail above, read step by step (issue #530). A body counts once in a row. Those of the turned rows and of the spikes for another cause are named below with the steps that put them there, the first shown with its neighbours. `docs/held.json` in `packages/nature` holds the counts of turns, of spikes for another cause and of issue #45 above; a count over the one held fails the census.

| Row | Number | What is counted |
| --- | ---: | --- |
| `detail-turned-1` | 2 | Bodies whose state of a step, laid, frozen through, flooded or open, differs from both its neighbours at two steps in a row, at detail 1. |
| `detail-spiked-other-1` | 51 | Bodies with a step after 10 million years more than 10 K from both its neighbours the same way, for another cause, at detail 1. |
| `detail-spiked-star-1` | 60 | Bodies with a step after 10 million years more than 10 K from both its neighbours the same way, where the light of the step stands more than a tenth from a neighbour's, at detail 1. |
| `detail-spiked-impact-1` | 6 | Bodies with a step after 10 million years more than 10 K from both its neighbours the same way, on the step where its record of impacts begins, at detail 1. |
| `detail-turned-2` | 4 | Bodies whose state of a step, laid, frozen through, flooded or open, differs from both its neighbours at two steps in a row, at detail 2. |
| `detail-spiked-other-2` | 51 | Bodies with a step after 10 million years more than 10 K from both its neighbours the same way, for another cause, at detail 2. |
| `detail-spiked-star-2` | 52 | Bodies with a step after 10 million years more than 10 K from both its neighbours the same way, where the light of the step stands more than a tenth from a neighbour's, at detail 2. |
| `detail-spiked-impact-2` | 8 | Bodies with a step after 10 million years more than 10 K from both its neighbours the same way, on the step where its record of impacts begins, at detail 2. |
| `detail-turned-4` | 3 | Bodies whose state of a step, laid, frozen through, flooded or open, differs from both its neighbours at two steps in a row, at detail 4. |
| `detail-spiked-other-4` | 57 | Bodies with a step after 10 million years more than 10 K from both its neighbours the same way, for another cause, at detail 4. |
| `detail-spiked-star-4` | 49 | Bodies with a step after 10 million years more than 10 K from both its neighbours the same way, where the light of the step stands more than a tenth from a neighbour's, at detail 4. |
| `detail-spiked-impact-4` | 11 | Bodies with a step after 10 million years more than 10 K from both its neighbours the same way, on the step where its record of impacts begins, at detail 4. |

- `detail-turned-1`: seed 108 Monoon, carbon dioxide world: 1 from 182 Myr, bare / laid+flooded+open / turning / laid+flooded+open
- `detail-turned-1`: seed 108 Sushal, barren world: 2 from 366 Myr, bare / laid+flooded+open / turning / laid+flooded
- `detail-spiked-other-1`: seed 3 Artua, barren world: 1 from 178 Myr, 1421 / 1471 / 282 K
- `detail-spiked-other-1`: seed 5 Haveis, oxygen world: 1 from 2829 Myr, 779 / 653 / 786 K
- `detail-spiked-other-1`: seed 32 Mos, barren world: 1 from 11.3 Myr, 399 / 351 / 395 K
- `detail-spiked-other-1`: seed 34 Rinox, ocean world: 1 from 57.4 Myr, 206 / 339 / 306 K
- `detail-spiked-other-1`: seed 37 Vishan, steam world: 3 from 762 Myr, 324 / 646 / 330 K
- `detail-spiked-other-1`: seed 37 Vith, frozen sea world: 3 from 786 Myr, 390 / 643 / 619 K
- `detail-spiked-other-1`: seed 42 Olvel, snowball world: 1 from 2125 Myr, 1488 / 46 / 57 K
- `detail-spiked-other-1`: seed 45 Nomith, ocean world: 5 from 178 Myr, 573 / 545 / 566 K
- `detail-spiked-other-1`: seed 55 Kelith, snowball world: 1 from 45.4 Myr, 309 / 298 / 326 K
- `detail-spiked-other-1`: seed 60 Rituth, oxygen world: 2 from 3591 Myr, 1115 / 1043 / 1085 K
- `detail-spiked-other-1`: seed 62 Vilir, oxygen world: 1 from 3459 Myr, 1141 / 1100 / 1136 K
- `detail-spiked-other-1`: seed 81 Hashax, barren world: 2 from 75.0 Myr, 1454 / 1387 / 1431 K
- `detail-spiked-other-1`: seed 92 Havea, living world: 1 from 237 Myr, 283 / 323 / 312 K
- `detail-spiked-other-1`: seed 95 Zeshax, barren world: 1 from 100 Myr, 2282 / 2329 / 2028 K
- `detail-spiked-other-1`: seed 108 Elshar, carbon dioxide world: 1 from 815 Myr, 422 / 773 / 658 K
- `detail-spiked-other-1`: seed 108 Halin, steam world: 1 from 237 Myr, 1447 / 1565 / 1547 K
- `detail-spiked-other-1`: seed 108 Ketul, carbon dioxide world: 2 from 796 Myr, 443 / 646 / 542 K
- `detail-spiked-other-1`: seed 108 Monoon, carbon dioxide world: 2 from 797 Myr, 331 / 630 / 619 K
- `detail-spiked-other-1`: seed 108 Monos, carbon dioxide world: 1 from 788 Myr, 383 / 799 / 720 K
- `detail-spiked-other-1`: seed 108 Mor, carbon dioxide world: 1 from 665 Myr, 397 / 911 / 856 K
- `detail-spiked-other-1`: seed 108 Non, carbon dioxide world: 1 from 178 Myr, 1409 / 1464 / 1446 K
- `detail-spiked-other-1`: seed 116 Oldol, snowball world: 1 from 1413 Myr, 1659 / 57 / 68 K
- `detail-spiked-other-1`: seed 118 Sunon, steam world: 1 from 2220 Myr, 692 / 715 / 691 K
- `detail-spiked-other-1`: seed 125 Rion, desert world: 2 from 11.4 Myr, 915 / 893 / 906 K
- `detail-spiked-other-1`: seed 126 Elvex, steam world: 2 from 859 Myr, 384 / 646 / 508 K
- `detail-spiked-other-1`: seed 126 Nonoth, snowball world: 1 from 1000 Myr, 242 / 256 / 222 K
- `detail-spiked-other-1`: seed 126 Norath, ice world: 1 from 209 Myr, 172 / 185 / 173 K
- `detail-spiked-other-1`: seed 126 Vim, desert world: 1 from 394 Myr, 403 / 322 / 366 K
- `detail-spiked-other-1`: seed 139 Tamion, ice world: 1 from 455 Myr, 67 / 97 / 73 K
- `detail-spiked-other-1`: seed 139 Vitul, ocean world: 1 from 1291 Myr, 374 / 420 / 390 K
- `detail-spiked-other-1`: seed 143 Keraa, barren world: 1 from 1228 Myr, 41 / 56 / 44 K
- `detail-spiked-other-1`: seed 160 Monos, living world: 1 from 2123 Myr, 299 / 317 / 302 K
- `detail-spiked-other-1`: seed 160 Zeshan, oxygen world: 3 from 546 Myr, 307 / 278 / 501 K
- `detail-spiked-other-1`: seed 165 Vilim, snowball world: 1 from 96.3 Myr, 287 / 274 / 287 K
- `detail-spiked-other-1`: seed 167 Tath, snowball world: 2 from 3085 Myr, 1565 / 229 / 363 K
- `detail-spiked-other-1`: seed 173 Elmiis, barren world: 1 from 1000 Myr, 693 / 838 / 197 K
- `detail-spiked-other-1`: seed 181 Taran, steam world: 1 from 580 Myr, 1461 / 1473 / 1451 K
- `detail-spiked-other-1`: seed 186 Armis, barren world: 1 from 957 Myr, 1424 / 1440 / 321 K
- `detail-spiked-other-1`: seed 187 Nomiis, snowball world: 2 from 3975 Myr, 1516 / 36 / 52 K
- `detail-spiked-other-1`: seed 191 Zevex, barren world: 1 from 316 Myr, 1742 / 1758 / 1684 K
- `detail-spiked-other-1`: seed 193 Nonos, barren world: 1 from 2371 Myr, 458 / 446 / 470 K
- `detail-spiked-other-1`: seed 195 Taraa, oxygen world: 1 from 1778 Myr, 1696 / 1829 / 1680 K
- `detail-spiked-other-1`: seed 197 Vinoa, barren world: 1 from 42.2 Myr, 2360 / 2425 / 2380 K
- `detail-spiked-other-1`: seed 198 Arver, living world: 1 from 144 Myr, 193 / 269 / 237 K
- `detail-spiked-other-1`: seed 198 Arvex, snowball world: 1 from 42.2 Myr, 189 / 263 / 229 K
- `detail-spiked-other-1`: seed 198 Kerath, ocean world: 1 from 144 Myr, 318 / 356 / 325 K
- `detail-spiked-other-1`: seed 198 Nonom, snowball world: 1 from 93.7 Myr, 194 / 284 / 223 K
- `detail-spiked-other-1`: seed 198 Notuis, living world: 5 from 75.0 Myr, 380 / 342 / 366 K
- `detail-spiked-other-1`: seed 198 Riran, ocean world: 1 from 135 Myr, 201 / 342 / 315 K
- `detail-spiked-other-1`: seed 198 Tatuis, living world: 2 from 31.5 Myr, 206 / 311 / 288 K
- `detail-spiked-other-1`: seed 200 Kever, snowball world: 1 from 30.0 Myr, 434 / 378 / 396 K
- `detail-turned-2`: seed 108 Elshar, carbon dioxide world: 2 from 279 Myr, bare / laid+flooded+open / turning / laid+flooded
- `detail-turned-2`: seed 108 Sushal, barren world: 1 from 395 Myr, laid+flooded+open / turning / laid+flooded / turning
- `detail-turned-2`: seed 121 Vinoon, steam world: 1 from 0.91 Myr, laid+flooded+open / bare / laid+flooded+open / bare
- `detail-turned-2`: seed 141 Oldoon, ocean world: 2 from 2.05 Myr, laid+flooded+open / laid+through+flooded / laid+flooded / laid+flooded+open
- `detail-spiked-other-2`: seed 3 Artua, barren world: 1 from 178 Myr, 1415 / 1476 / 282 K
- `detail-spiked-other-2`: seed 5 Haveis, oxygen world: 2 from 1155 Myr, 1530 / 1411 / 1468 K
- `detail-spiked-other-2`: seed 32 Mos, barren world: 4 from 11.0 Myr, 1066 / 1008 / 1027 K
- `detail-spiked-other-2`: seed 34 Kemil, ice world: 1 from 56.2 Myr, 58 / 87 / 70 K
- `detail-spiked-other-2`: seed 34 Rinox, ocean world: 1 from 49.2 Myr, 207 / 331 / 304 K
- `detail-spiked-other-2`: seed 35 Rinoth, barren world: 1 from 27.4 Myr, 1491 / 2183 / 1986 K
- `detail-spiked-other-2`: seed 37 Vishan, steam world: 3 from 762 Myr, 323 / 646 / 371 K
- `detail-spiked-other-2`: seed 37 Vith, frozen sea world: 3 from 786 Myr, 390 / 643 / 620 K
- `detail-spiked-other-2`: seed 42 Olvel, snowball world: 1 from 2125 Myr, 1488 / 46 / 57 K
- `detail-spiked-other-2`: seed 43 Elrar, barren world: 1 from 86.6 Myr, 1903 / 543 / 555 K
- `detail-spiked-other-2`: seed 45 Nomith, ocean world: 7 from 178 Myr, 576 / 547 / 568 K
- `detail-spiked-other-2`: seed 55 Arvem, barren world: 1 from 237 Myr, 1331 / 380 / 394 K
- `detail-spiked-other-2`: seed 60 Rituth, oxygen world: 1 from 4217 Myr, 1046 / 1084 / 1067 K
- `detail-spiked-other-2`: seed 95 Zeshax, barren world: 1 from 100 Myr, 2306 / 2329 / 2019 K
- `detail-spiked-other-2`: seed 108 Elshar, carbon dioxide world: 1 from 815 Myr, 420 / 772 / 657 K
- `detail-spiked-other-2`: seed 108 Halin, steam world: 1 from 178 Myr, 1447 / 1613 / 1597 K
- `detail-spiked-other-2`: seed 108 Ketul, carbon dioxide world: 4 from 795 Myr, 443 / 643 / 490 K
- `detail-spiked-other-2`: seed 108 Monoon, carbon dioxide world: 3 from 180 Myr, 208 / 327 / 274 K
- `detail-spiked-other-2`: seed 108 Monos, carbon dioxide world: 1 from 788 Myr, 383 / 799 / 719 K
- `detail-spiked-other-2`: seed 108 Mor, carbon dioxide world: 2 from 661 Myr, 411 / 397 / 911 K
- `detail-spiked-other-2`: seed 108 Non, carbon dioxide world: 1 from 154 Myr, 1408 / 1488 / 1465 K
- `detail-spiked-other-2`: seed 108 Sushal, barren world: 1 from 362 Myr, 262 / 334 / 320 K
- `detail-spiked-other-2`: seed 112 Kemiis, barren world: 2 from 20.5 Myr, 1411 / 594 / 647 K
- `detail-spiked-other-2`: seed 116 Oldol, snowball world: 1 from 1413 Myr, 1659 / 57 / 68 K
- `detail-spiked-other-2`: seed 118 Sunon, steam world: 1 from 2220 Myr, 692 / 715 / 691 K
- `detail-spiked-other-2`: seed 122 Motuis, barren world: 1 from 15.4 Myr, 1899 / 481 / 504 K
- `detail-spiked-other-2`: seed 125 Rion, desert world: 1 from 11.4 Myr, 912 / 890 / 903 K
- `detail-spiked-other-2`: seed 126 Elvex, steam world: 1 from 859 Myr, 384 / 646 / 448 K
- `detail-spiked-other-2`: seed 126 Talion, ice world: 1 from 651 Myr, 180 / 194 / 179 K
- `detail-spiked-other-2`: seed 126 Vim, desert world: 1 from 394 Myr, 403 / 322 / 366 K
- `detail-spiked-other-2`: seed 134 Hatux, barren world: 2 from 11.4 Myr, 1065 / 635 / 658 K
- `detail-spiked-other-2`: seed 139 Tamion, ice world: 1 from 455 Myr, 67 / 97 / 74 K
- `detail-spiked-other-2`: seed 139 Vitul, ocean world: 1 from 1291 Myr, 374 / 420 / 390 K
- `detail-spiked-other-2`: seed 143 Keraa, barren world: 1 from 1228 Myr, 41 / 56 / 44 K
- `detail-spiked-other-2`: seed 144 Kelim, barren world: 3 from 365 Myr, 1292 / 1403 / 1334 K
- `detail-spiked-other-2`: seed 160 Zeshan, oxygen world: 3 from 546 Myr, 307 / 278 / 406 K
- `detail-spiked-other-2`: seed 165 Vilim, snowball world: 2 from 96.3 Myr, 289 / 275 / 287 K
- `detail-spiked-other-2`: seed 167 Tath, snowball world: 2 from 3085 Myr, 1565 / 229 / 362 K
- `detail-spiked-other-2`: seed 173 Elmiis, barren world: 2 from 365 Myr, 1283 / 1346 / 1281 K
- `detail-spiked-other-2`: seed 181 Taran, steam world: 1 from 580 Myr, 1470 / 1481 / 1470 K
- `detail-spiked-other-2`: seed 187 Nomiis, snowball world: 2 from 3975 Myr, 1516 / 36 / 51 K
- `detail-spiked-other-2`: seed 195 Taraa, oxygen world: 1 from 1778 Myr, 1578 / 1873 / 1769 K
- `detail-spiked-other-2`: seed 197 Vinoa, barren world: 1 from 42.2 Myr, 2388 / 2425 / 594 K
- `detail-spiked-other-2`: seed 198 Arver, living world: 1 from 142 Myr, 193 / 288 / 230 K
- `detail-spiked-other-2`: seed 198 Arvex, snowball world: 1 from 42.2 Myr, 189 / 264 / 228 K
- `detail-spiked-other-2`: seed 198 Kerath, ocean world: 1 from 144 Myr, 319 / 358 / 326 K
- `detail-spiked-other-2`: seed 198 Nonom, snowball world: 1 from 83.0 Myr, 194 / 284 / 221 K
- `detail-spiked-other-2`: seed 198 Notuis, sea world: 1 from 115 Myr, 350 / 365 / 346 K
- `detail-spiked-other-2`: seed 198 Riran, ocean world: 1 from 118 Myr, 200 / 331 / 310 K
- `detail-spiked-other-2`: seed 198 Tatuis, living world: 2 from 31.5 Myr, 206 / 311 / 288 K
- `detail-spiked-other-2`: seed 200 Kever, snowball world: 1 from 30.5 Myr, 404 / 352 / 375 K
- `detail-turned-4`: seed 121 Vinoon, steam world: 1 from 0.91 Myr, laid+flooded+open / bare / laid+flooded+open / bare
- `detail-turned-4`: seed 141 Oldoon, ocean world: 2 from 2.05 Myr, laid+flooded+open / laid+through+flooded / laid+flooded / laid+flooded+open
- `detail-turned-4`: seed 192 Noshais, barren world: 2 from 0.61 Myr, bare / laid+flooded / bare / laid+flooded+open
- `detail-spiked-other-4`: seed 3 Artua, barren world: 1 from 165 Myr, 1421 / 1720 / 1564 K
- `detail-spiked-other-4`: seed 32 Mos, barren world: 2 from 11.2 Myr, 421 / 356 / 391 K
- `detail-spiked-other-4`: seed 34 Kemil, ice world: 1 from 56.2 Myr, 58 / 87 / 76 K
- `detail-spiked-other-4`: seed 34 Rinox, ocean world: 1 from 45.7 Myr, 207 / 322 / 299 K
- `detail-spiked-other-4`: seed 35 Rinoth, barren world: 3 from 25.5 Myr, 1546 / 2196 / 2105 K
- `detail-spiked-other-4`: seed 37 Artuon, ocean world: 1 from 786 Myr, 347 / 282 / 414 K
- `detail-spiked-other-4`: seed 37 Sudox, ocean world: 1 from 784 Myr, 374 / 280 / 348 K
- `detail-spiked-other-4`: seed 37 Vishan, steam world: 3 from 762 Myr, 323 / 646 / 372 K
- `detail-spiked-other-4`: seed 37 Vith, frozen sea world: 3 from 786 Myr, 390 / 643 / 619 K
- `detail-spiked-other-4`: seed 39 Nodor, barren world: 1 from 17.8 Myr, 329 / 354 / 333 K
- `detail-spiked-other-4`: seed 42 Olvel, snowball world: 1 from 2125 Myr, 1488 / 46 / 57 K
- `detail-spiked-other-4`: seed 43 Elrar, barren world: 1 from 80.6 Myr, 1536 / 544 / 555 K
- `detail-spiked-other-4`: seed 45 Nomith, ocean world: 14 from 178 Myr, 575 / 547 / 569 K
- `detail-spiked-other-4`: seed 48 Keshath, barren world: 1 from 1075 Myr, 1314 / 1365 / 1297 K
- `detail-spiked-other-4`: seed 66 Moras, carbon dioxide world: 3 from 10.7 Myr, 1601 / 611 / 626 K
- `detail-spiked-other-4`: seed 69 Nonos, barren world: 1 from 316 Myr, 1323 / 1342 / 1138 K
- `detail-spiked-other-4`: seed 81 Hashax, barren world: 2 from 69.8 Myr, 1424 / 1367 / 1408 K
- `detail-spiked-other-4`: seed 95 Zeshax, barren world: 1 from 100 Myr, 2319 / 2330 / 2308 K
- `detail-spiked-other-4`: seed 105 Movea, ice world: 1 from 39.2 Myr, 165 / 185 / 173 K
- `detail-spiked-other-4`: seed 108 Arnoa, carbon dioxide world: 1 from 133 Myr, 1417 / 1455 / 1413 K
- `detail-spiked-other-4`: seed 108 Elshar, carbon dioxide world: 3 from 279 Myr, 268 / 340 / 286 K
- `detail-spiked-other-4`: seed 108 Halin, steam world: 1 from 165 Myr, 1448 / 1667 / 1632 K
- `detail-spiked-other-4`: seed 108 Ketul, carbon dioxide world: 2 from 796 Myr, 443 / 646 / 533 K
- `detail-spiked-other-4`: seed 108 Monoon, carbon dioxide world: 3 from 179 Myr, 208 / 331 / 284 K
- `detail-spiked-other-4`: seed 108 Monos, carbon dioxide world: 1 from 788 Myr, 383 / 799 / 719 K
- `detail-spiked-other-4`: seed 108 Mor, carbon dioxide world: 3 from 649 Myr, 386 / 411 / 398 K
- `detail-spiked-other-4`: seed 108 Non, carbon dioxide world: 1 from 133 Myr, 1408 / 1541 / 1512 K
- `detail-spiked-other-4`: seed 112 Kemiis, barren world: 2 from 20.5 Myr, 1631 / 495 / 829 K
- `detail-spiked-other-4`: seed 116 Oldol, snowball world: 1 from 1413 Myr, 1659 / 57 / 68 K
- `detail-spiked-other-4`: seed 118 Sunon, steam world: 1 from 2220 Myr, 692 / 715 / 691 K
- `detail-spiked-other-4`: seed 122 Motuis, barren world: 1 from 15.4 Myr, 1752 / 481 / 502 K
- `detail-spiked-other-4`: seed 125 Moon, barren world: 1 from 195 Myr, 374 / 288 / 300 K
- `detail-spiked-other-4`: seed 126 Elvex, steam world: 1 from 858 Myr, 474 / 646 / 507 K
- `detail-spiked-other-4`: seed 126 Talion, ice world: 1 from 651 Myr, 180 / 194 / 179 K
- `detail-spiked-other-4`: seed 126 Vim, desert world: 1 from 394 Myr, 403 / 322 / 366 K
- `detail-spiked-other-4`: seed 131 Ardoa, barren world: 2 from 45.3 Myr, 1689 / 1623 / 1643 K
- `detail-spiked-other-4`: seed 134 Hatux, barren world: 1 from 11.4 Myr, 1065 / 642 / 658 K
- `detail-spiked-other-4`: seed 134 Vituth, barren world: 1 from 31.6 Myr, 1496 / 624 / 638 K
- `detail-spiked-other-4`: seed 139 Vitul, ocean world: 1 from 1291 Myr, 374 / 420 / 390 K
- `detail-spiked-other-4`: seed 140 Rilim, barren world: 1 from 392 Myr, 1310 / 1380 / 1308 K
- `detail-spiked-other-4`: seed 144 Kelim, barren world: 2 from 365 Myr, 1292 / 1403 / 1353 K
- `detail-spiked-other-4`: seed 160 Zeshan, oxygen world: 2 from 546 Myr, 307 / 278 / 340 K
- `detail-spiked-other-4`: seed 165 Vilim, snowball world: 3 from 45.3 Myr, 1651 / 1602 / 1615 K
- `detail-spiked-other-4`: seed 167 Elsham, barren world: 2 from 2548 Myr, 1521 / 1440 / 1481 K
- `detail-spiked-other-4`: seed 167 Tath, snowball world: 2 from 3085 Myr, 1565 / 229 / 361 K
- `detail-spiked-other-4`: seed 168 Vilil, barren body: 1 from 698 Myr, 34 / 58 / 47 K
- `detail-spiked-other-4`: seed 173 Elmiis, barren world: 2 from 340 Myr, 1283 / 1402 / 1378 K
- `detail-spiked-other-4`: seed 187 Nomiis, snowball world: 2 from 3975 Myr, 1516 / 36 / 51 K
- `detail-spiked-other-4`: seed 195 Taraa, oxygen world: 1 from 1778 Myr, 1495 / 1875 / 1791 K
- `detail-spiked-other-4`: seed 197 Vinoa, barren world: 1 from 42.2 Myr, 2407 / 2425 / 1400 K
- `detail-spiked-other-4`: seed 198 Arver, living world: 1 from 133 Myr, 193 / 283 / 228 K
- `detail-spiked-other-4`: seed 198 Arvex, snowball world: 1 from 41.6 Myr, 189 / 239 / 221 K
- `detail-spiked-other-4`: seed 198 Kerath, ocean world: 1 from 144 Myr, 319 / 350 / 327 K
- `detail-spiked-other-4`: seed 198 Nonom, snowball world: 1 from 78.8 Myr, 194 / 286 / 220 K
- `detail-spiked-other-4`: seed 198 Riran, ocean world: 1 from 109 Myr, 200 / 323 / 304 K
- `detail-spiked-other-4`: seed 198 Tatuis, living world: 2 from 31.5 Myr, 206 / 311 / 288 K
- `detail-spiked-other-4`: seed 200 Kever, snowball world: 1 from 30.1 Myr, 420 / 367 / 389 K

Unconverged: the systems in which each solver (`SOLVERS` in `src/solve.ts`) ran out of rounds before its tolerance, `rounds` without coming back to a round it had, in what the steps rest on that the past of a body shown keeps, by itself or by a body it was before a blow, at detail 1 for every system and at details 1, 2, 4 for the first 200. The row `number` is no solver: it counts the systems in which a value that is not a number was read, also in a step that was left, and stays 0. `rise-jump` closed round a jump of the climate itself, which no more rounds would meet. A result taken from a store carries the solvers that missed in it, so a system counts once however often it reads one. The count is a record: no answer reads it. A solver that seldom misses, any but `rounds`, `width`, `event`, `cold-trap`, `rime`, `rise`, `rise-jump`, is named below with the systems it missed in.

| Solver | detail 1, 1 500 systems | detail 1, first 200 | detail 2, first 200 | detail 4, first 200 |
| --- | ---: | ---: | ---: | ---: |
| `rounds` | 94 | 11 | 12 | 21 |
| `laying` | 1 | 0 | 0 | 0 |
| `leaving` | 0 | 0 | 0 | 0 |
| `width` | 66 | 10 | 14 | 23 |
| `walk-width` | 0 | 0 | 0 | 0 |
| `crossing` | 0 | 0 | 0 | 0 |
| `event` | 93 | 12 | 10 | 8 |
| `sending` | 0 | 0 | 0 | 0 |
| `root` | 0 | 0 | 0 | 0 |
| `relax` | 0 | 0 | 0 | 0 |
| `stirring` | 0 | 0 | 0 | 0 |
| `sharing` | 0 | 0 | 0 | 0 |
| `cold-trap` | 289 | 34 | 38 | 44 |
| `rime` | 560 | 62 | 63 | 64 |
| `rise` | 7 | 1 | 1 | 1 |
| `rise-jump` | 251 | 30 | 38 | 37 |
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
| `fled-nitrogen` | 2 | 0 | 0 | 0 |
| `nights` | 0 | 0 | 0 | 0 |
| `number` | 0 | 0 | 0 | 0 |
| `mantle-oxygen` | 0 | 0 | 0 | 0 |
| `sea-heat` | 93 | 12 | 19 | 26 |
| `steps` | 2 | 0 | 0 | 0 |
| `heat-balance` | 0 | 0 | 0 | 0 |
| `wind` | 0 | 0 | 0 | 0 |
| `warmth` | 4 | 0 | 0 | 0 |
| `face` | 0 | 0 | 0 | 0 |
| `climate` | 0 | 0 | 0 | 0 |
| `outflow` | 0 | 0 | 0 | 0 |
| `envelope` | 0 | 0 | 0 | 0 |
| `held-carbon` | 58 | 4 | 6 | 7 |
| `held-turning` | 12 | 0 | 0 | 1 |
| `deck` | 0 | 0 | 0 | 0 |

- `laying`: seed 1225 at detail 1
- `fled-nitrogen`: seed 773 at detail 1
- `fled-nitrogen`: seed 1323 at detail 1
- `sea-heat`: seed 25 at detail 1
- `sea-heat`: seed 25 at detail 2
- `sea-heat`: seed 25 at detail 4
- `sea-heat`: seed 34 at detail 1
- `sea-heat`: seed 34 at detail 2
- `sea-heat`: seed 34 at detail 4
- `sea-heat`: seed 37 at detail 4
- `sea-heat`: seed 52 at detail 4
- `sea-heat`: seed 53 at detail 1
- `sea-heat`: seed 57 at detail 4
- `sea-heat`: seed 79 at detail 1
- `sea-heat`: seed 79 at detail 2
- `sea-heat`: seed 79 at detail 4
- `sea-heat`: seed 80 at detail 4
- `sea-heat`: seed 81 at detail 4
- `sea-heat`: seed 83 at detail 4
- `sea-heat`: seed 92 at detail 1
- `sea-heat`: seed 92 at detail 2
- `sea-heat`: seed 92 at detail 4
- `sea-heat`: seed 95 at detail 1
- `sea-heat`: seed 95 at detail 2
- `sea-heat`: seed 105 at detail 4
- `sea-heat`: seed 107 at detail 2
- `sea-heat`: seed 107 at detail 4
- `sea-heat`: seed 108 at detail 1
- `sea-heat`: seed 108 at detail 2
- `sea-heat`: seed 108 at detail 4
- `sea-heat`: seed 111 at detail 4
- `sea-heat`: seed 115 at detail 4
- `sea-heat`: seed 122 at detail 4
- `sea-heat`: seed 124 at detail 1
- `sea-heat`: seed 124 at detail 2
- `sea-heat`: seed 124 at detail 4
- `sea-heat`: seed 126 at detail 1
- `sea-heat`: seed 126 at detail 2
- `sea-heat`: seed 126 at detail 4
- `sea-heat`: seed 134 at detail 1
- `sea-heat`: seed 134 at detail 2
- `sea-heat`: seed 134 at detail 4
- `sea-heat`: seed 138 at detail 1
- `sea-heat`: seed 138 at detail 2
- `sea-heat`: seed 141 at detail 2
- `sea-heat`: seed 141 at detail 4
- `sea-heat`: seed 155 at detail 2
- `sea-heat`: seed 155 at detail 4
- `sea-heat`: seed 156 at detail 2
- `sea-heat`: seed 160 at detail 2
- `sea-heat`: seed 170 at detail 4
- `sea-heat`: seed 174 at detail 4
- `sea-heat`: seed 184 at detail 2
- `sea-heat`: seed 184 at detail 4
- `sea-heat`: seed 197 at detail 2
- `sea-heat`: seed 197 at detail 4
- `sea-heat`: seed 198 at detail 1
- `sea-heat`: seed 198 at detail 2
- `sea-heat`: seed 199 at detail 4
- `sea-heat`: seed 200 at detail 2
- `sea-heat`: seed 205 at detail 1
- `sea-heat`: seed 225 at detail 1
- `sea-heat`: seed 235 at detail 1
- `sea-heat`: seed 260 at detail 1
- `sea-heat`: seed 285 at detail 1
- `sea-heat`: seed 287 at detail 1
- `sea-heat`: seed 288 at detail 1
- `sea-heat`: seed 306 at detail 1
- `sea-heat`: seed 314 at detail 1
- `sea-heat`: seed 324 at detail 1
- `sea-heat`: seed 347 at detail 1
- `sea-heat`: seed 348 at detail 1
- `sea-heat`: seed 394 at detail 1
- `sea-heat`: seed 404 at detail 1
- `sea-heat`: seed 416 at detail 1
- `sea-heat`: seed 417 at detail 1
- `sea-heat`: seed 424 at detail 1
- `sea-heat`: seed 444 at detail 1
- `sea-heat`: seed 462 at detail 1
- `sea-heat`: seed 479 at detail 1
- `sea-heat`: seed 484 at detail 1
- `sea-heat`: seed 524 at detail 1
- `sea-heat`: seed 535 at detail 1
- `sea-heat`: seed 556 at detail 1
- `sea-heat`: seed 563 at detail 1
- `sea-heat`: seed 583 at detail 1
- `sea-heat`: seed 617 at detail 1
- `sea-heat`: seed 634 at detail 1
- `sea-heat`: seed 678 at detail 1
- `sea-heat`: seed 729 at detail 1
- `sea-heat`: seed 740 at detail 1
- `sea-heat`: seed 747 at detail 1
- `sea-heat`: seed 751 at detail 1
- `sea-heat`: seed 752 at detail 1
- `sea-heat`: seed 755 at detail 1
- `sea-heat`: seed 761 at detail 1
- `sea-heat`: seed 848 at detail 1
- `sea-heat`: seed 884 at detail 1
- `sea-heat`: seed 887 at detail 1
- `sea-heat`: seed 888 at detail 1
- `sea-heat`: seed 894 at detail 1
- `sea-heat`: seed 908 at detail 1
- `sea-heat`: seed 923 at detail 1
- `sea-heat`: seed 935 at detail 1
- `sea-heat`: seed 962 at detail 1
- `sea-heat`: seed 995 at detail 1
- `sea-heat`: seed 996 at detail 1
- `sea-heat`: seed 1015 at detail 1
- `sea-heat`: seed 1037 at detail 1
- `sea-heat`: seed 1045 at detail 1
- `sea-heat`: seed 1048 at detail 1
- `sea-heat`: seed 1052 at detail 1
- `sea-heat`: seed 1059 at detail 1
- `sea-heat`: seed 1060 at detail 1
- `sea-heat`: seed 1087 at detail 1
- `sea-heat`: seed 1102 at detail 1
- `sea-heat`: seed 1117 at detail 1
- `sea-heat`: seed 1125 at detail 1
- `sea-heat`: seed 1133 at detail 1
- `sea-heat`: seed 1167 at detail 1
- `sea-heat`: seed 1183 at detail 1
- `sea-heat`: seed 1207 at detail 1
- `sea-heat`: seed 1214 at detail 1
- `sea-heat`: seed 1228 at detail 1
- `sea-heat`: seed 1236 at detail 1
- `sea-heat`: seed 1279 at detail 1
- `sea-heat`: seed 1299 at detail 1
- `sea-heat`: seed 1300 at detail 1
- `sea-heat`: seed 1314 at detail 1
- `sea-heat`: seed 1323 at detail 1
- `sea-heat`: seed 1333 at detail 1
- `sea-heat`: seed 1347 at detail 1
- `sea-heat`: seed 1361 at detail 1
- `sea-heat`: seed 1407 at detail 1
- `sea-heat`: seed 1411 at detail 1
- `sea-heat`: seed 1420 at detail 1
- `sea-heat`: seed 1444 at detail 1
- `sea-heat`: seed 1451 at detail 1
- `sea-heat`: seed 1455 at detail 1
- `sea-heat`: seed 1467 at detail 1
- `sea-heat`: seed 1482 at detail 1
- `steps`: seed 869 at detail 1
- `steps`: seed 1380 at detail 1
- `warmth`: seed 857 at detail 1
- `warmth`: seed 1136 at detail 1
- `warmth`: seed 1313 at detail 1
- `warmth`: seed 1385 at detail 1
- `held-carbon`: seed 19 at detail 1
- `held-carbon`: seed 19 at detail 2
- `held-carbon`: seed 19 at detail 4
- `held-carbon`: seed 108 at detail 1
- `held-carbon`: seed 108 at detail 2
- `held-carbon`: seed 108 at detail 4
- `held-carbon`: seed 126 at detail 1
- `held-carbon`: seed 126 at detail 2
- `held-carbon`: seed 126 at detail 4
- `held-carbon`: seed 160 at detail 2
- `held-carbon`: seed 160 at detail 4
- `held-carbon`: seed 168 at detail 4
- `held-carbon`: seed 178 at detail 2
- `held-carbon`: seed 198 at detail 1
- `held-carbon`: seed 198 at detail 2
- `held-carbon`: seed 198 at detail 4
- `held-carbon`: seed 199 at detail 4
- `held-carbon`: seed 225 at detail 1
- `held-carbon`: seed 235 at detail 1
- `held-carbon`: seed 236 at detail 1
- `held-carbon`: seed 348 at detail 1
- `held-carbon`: seed 359 at detail 1
- `held-carbon`: seed 371 at detail 1
- `held-carbon`: seed 404 at detail 1
- `held-carbon`: seed 410 at detail 1
- `held-carbon`: seed 418 at detail 1
- `held-carbon`: seed 426 at detail 1
- `held-carbon`: seed 457 at detail 1
- `held-carbon`: seed 466 at detail 1
- `held-carbon`: seed 479 at detail 1
- `held-carbon`: seed 486 at detail 1
- `held-carbon`: seed 496 at detail 1
- `held-carbon`: seed 579 at detail 1
- `held-carbon`: seed 632 at detail 1
- `held-carbon`: seed 661 at detail 1
- `held-carbon`: seed 666 at detail 1
- `held-carbon`: seed 678 at detail 1
- `held-carbon`: seed 683 at detail 1
- `held-carbon`: seed 710 at detail 1
- `held-carbon`: seed 729 at detail 1
- `held-carbon`: seed 733 at detail 1
- `held-carbon`: seed 740 at detail 1
- `held-carbon`: seed 760 at detail 1
- `held-carbon`: seed 797 at detail 1
- `held-carbon`: seed 811 at detail 1
- `held-carbon`: seed 843 at detail 1
- `held-carbon`: seed 847 at detail 1
- `held-carbon`: seed 873 at detail 1
- `held-carbon`: seed 904 at detail 1
- `held-carbon`: seed 1015 at detail 1
- `held-carbon`: seed 1016 at detail 1
- `held-carbon`: seed 1021 at detail 1
- `held-carbon`: seed 1037 at detail 1
- `held-carbon`: seed 1057 at detail 1
- `held-carbon`: seed 1086 at detail 1
- `held-carbon`: seed 1225 at detail 1
- `held-carbon`: seed 1228 at detail 1
- `held-carbon`: seed 1229 at detail 1
- `held-carbon`: seed 1269 at detail 1
- `held-carbon`: seed 1280 at detail 1
- `held-carbon`: seed 1287 at detail 1
- `held-carbon`: seed 1300 at detail 1
- `held-carbon`: seed 1314 at detail 1
- `held-carbon`: seed 1317 at detail 1
- `held-carbon`: seed 1323 at detail 1
- `held-carbon`: seed 1338 at detail 1
- `held-carbon`: seed 1361 at detail 1
- `held-carbon`: seed 1407 at detail 1
- `held-carbon`: seed 1451 at detail 1
- `held-carbon`: seed 1467 at detail 1
- `held-carbon`: seed 1487 at detail 1
- `held-turning`: seed 37 at detail 4
- `held-turning`: seed 380 at detail 1
- `held-turning`: seed 404 at detail 1
- `held-turning`: seed 424 at detail 1
- `held-turning`: seed 465 at detail 1
- `held-turning`: seed 631 at detail 1
- `held-turning`: seed 634 at detail 1
- `held-turning`: seed 1048 at detail 1
- `held-turning`: seed 1192 at detail 1
- `held-turning`: seed 1225 at detail 1
- `held-turning`: seed 1228 at detail 1
- `held-turning`: seed 1420 at detail 1
- `held-turning`: seed 1467 at detail 1
