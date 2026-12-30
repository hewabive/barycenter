Made by `pnpm census` from `packages/nature/src` 50e439d05a50350b, by the rows of `packages/nature/census` 7af3309a401c7093: 1500 systems of the set first (seeds 1 and up) in the process layout.

Counted: 1500 of 1500 systems.

| Row | Number | Of | What is counted |
| --- | ---: | ---: | --- |
| `systems` | 1 500 |  | Systems made, each read at its own age. |
| `systems-sea` | 341 | 1 500 `systems` | Systems that hold a body counted in `sea`. |
| `bodies` | 31 407 |  | Bodies of those systems, stars, brown dwarfs and remnants among them. |
| `gas` | 2 169 | 31 407 `bodies` | Bodies with iron, rock or ice in them whose gas from the disk presses on what lies under it with 1000 bar or more: gas giants, ice giants and gas dwarfs, hot or not. |
| `solid` | 27 081 | 31 407 `bodies` | Bodies with iron, rock or ice in them that are not in `gas`: planets, moons and lumps. |
| `moons` | 12 356 | 27 081 `solid` | Solid bodies that circle a body with iron, rock or ice in it. |
| `sea` | 542 | 27 081 `solid` | Solid bodies with open water now: those whose class is ocean, sea, eyeball or living world. |
| `ocean` | 412 | 542 `sea` | Those whose class is ocean world. |
| `eyeball` | 44 | 542 `sea` | Those whose class is eyeball world. |
| `sea-m` | 271 | 542 `sea` | Bodies in `sea` that go round a star, brown dwarf or remnant under 3900 K, themselves or with their planet. |
| `sea-k` | 34 | 542 `sea` | Bodies in `sea` that go round a star, brown dwarf or remnant from 3900 to 5300 K, themselves or with their planet. |
| `sea-g` | 25 | 542 `sea` | Bodies in `sea` that go round a star, brown dwarf or remnant from 5300 to 6000 K, themselves or with their planet. |
| `sea-f` | 66 | 542 `sea` | Bodies in `sea` that go round a star, brown dwarf or remnant from 6000 to 7500 K, themselves or with their planet. |
| `sea-hotter` | 146 | 542 `sea` | Bodies in `sea` that go round a star, brown dwarf or remnant of 7500 K or more, themselves or with their planet. |
| `frozen-sea` | 60 | 27 081 `solid` | Solid bodies whose class is frozen sea world. |
| `snowball` | 351 | 27 081 `solid` | Solid bodies whose class is snowball world. |
| `steam` | 1 764 | 27 081 `solid` | Solid bodies whose class is steam world, steam body or steam lump. |
| `steam-m` | 884 | 1 764 `steam` | Bodies in `steam` that go round a star, brown dwarf or remnant under 3900 K, themselves or with their planet. |
| `steam-k` | 264 | 1 764 `steam` | Bodies in `steam` that go round a star, brown dwarf or remnant from 3900 to 5300 K, themselves or with their planet. |
| `steam-g` | 139 | 1 764 `steam` | Bodies in `steam` that go round a star, brown dwarf or remnant from 5300 to 6000 K, themselves or with their planet. |
| `steam-f` | 218 | 1 764 `steam` | Bodies in `steam` that go round a star, brown dwarf or remnant from 6000 to 7500 K, themselves or with their planet. |
| `steam-hotter` | 259 | 1 764 `steam` | Bodies in `steam` that go round a star, brown dwarf or remnant of 7500 K or more, themselves or with their planet. |
| `steam-bar` | 1 750 | 1 764 `steam` | Bodies in `steam` under more than 1 bar of air. |
| `steam-mantle` | 131 | 1 750 `steam-bar` | Those within 1 K of the ground over a mantle of 2000 K (`rockHeatAt`) at the pressure of their air. |
| `steam-unwalked` | 1 375 | 1 750 `steam-bar` | Those whose climate is not followed through a past. |
| `veiled` | 758 | 27 081 `solid` | Solid bodies under more than 10 atmospheres of air whose class is named by the gas that leads it by mass, or is veiled world. |
| `lava` | 52 | 27 081 `solid` | Solid bodies whose class is lava world, lava body or lava lump. |
| `ice` | 18 804 | 27 081 `solid` | Solid bodies whose class is ice world, ice body or ice lump. |
| `desert` | 255 | 27 081 `solid` | Solid bodies whose class is desert world, desert body or desert lump. |
| `barren` | 4 495 | 27 081 `solid` | Solid bodies whose class is barren world, barren body or barren lump. |
| `molten-some` | 1 733 | 27 081 `solid` | Solid bodies with some of their ground molten (`moltenOf` over 0). |
| `molten-half` | 1 659 | 27 081 `solid` | Solid bodies with half of their ground molten or more. |
| `oxygen-0.2` | 283 | 27 081 `solid` | Solid bodies under more than 0.2 bar of oxygen. |
| `oxygen-1` | 271 | 27 081 `solid` | Solid bodies under more than 1 bar of oxygen. |
| `oxygen-10` | 250 | 27 081 `solid` | Solid bodies under more than 10 bar of oxygen. |
| `oxygen-100` | 236 | 27 081 `solid` | Solid bodies under more than 100 bar of oxygen. |
| `oxygen-1000` | 199 | 27 081 `solid` | Solid bodies under more than 1000 bar of oxygen. |
| `oxygen-10000` | 61 | 27 081 `solid` | Solid bodies under more than 10000 bar of oxygen. |
| `oxygen-0.2-sea` | 9 | 283 `oxygen-0.2` | Those that are in `sea`. |
| `methane-1` | 533 | 27 081 `solid` | Solid bodies whose rock gave gas that reduces, holding more than 1 in a million of methane by mole, from their rock and the life in it. |
| `methane-10` | 422 | 27 081 `solid` | Solid bodies whose rock gave gas that reduces, holding more than 10 in a million of methane by mole, from their rock and the life in it. |
| `dioxide-0.1` | 1 398 | 27 081 `solid` | Solid bodies under more than 0.1 bar of carbon dioxide. |
| `capped` | 449 | 27 081 `solid` | Solid bodies whose cap of carbon dioxide covers the coldest tenth of them (`CAPPED`) over a cage of clathrate, so what it cannot hold there sinks. |
| `thin` | 20 844 | 27 081 `solid` | Solid bodies under less than 10 mbar of air. |
| `thin-100m` | 16 874 | 20 844 `thin` | Those with more than 100 m of water outside their rock, laid over them as ice of 917 kg/m³. |
| `thin-100m-iced` | 16 260 | 16 874 `thin-100m` | Those of them with ice over 0.95 of their face or more. |
| `thin-100m-warm` | 21 | 16 874 `thin-100m` | Those of them whose warmest band is over 273.15 K in the mean of the year. |
| `thin-1km` | 16 405 | 20 844 `thin` | Those with more than 1 km of water outside their rock, laid over them as ice of 917 kg/m³. |
| `thin-1km-iced` | 16 079 | 16 405 `thin-1km` | Those of them with ice over 0.95 of their face or more. |
| `thin-1km-warm` | 4 | 16 405 `thin-1km` | Those of them whose warmest band is over 273.15 K in the mean of the year. |
| `thin-10km` | 15 164 | 20 844 `thin` | Those with more than 10 km of water outside their rock, laid over them as ice of 917 kg/m³. |
| `thin-10km-iced` | 15 145 | 15 164 `thin-10km` | Those of them with ice over 0.95 of their face or more. |
| `thin-10km-warm` | 2 | 15 164 `thin-10km` | Those of them whose warmest band is over 273.15 K in the mean of the year. |
| `walked` | 5 076 | 27 081 `solid` | Solid bodies whose climate is followed through a past of one step or more; that of the others is found at the age read alone. |
| `zone` | 249 | 27 081 `solid` | Solid bodies of 0.1 to 10 Earths with 10^-5 of their mass or more as water outside their rock, between the runaway greenhouse for their mass and the maximum greenhouse of Kopparapu and others (2014) of a star on the main sequence of 2600 to 7200 K. |
| `zone-open` | 80 | 249 `zone` | Those with 10 mbar of air or more and open water, below 330 K. |
| `zone-hot` | 75 | 249 `zone` | Those with 10 mbar of air or more at 330 K or more. |
| `zone-cycling` | 0 | 249 `zone` | Those with 10 mbar of air or more and no open water, below 330 K, whose last step of the past takes turns between frozen and open. |
| `zone-frozen` | 29 | 249 `zone` | Those with 10 mbar of air or more and no open water, below 330 K, that do not cycle. |
| `zone-thin` | 65 | 249 `zone` | Those under less than 10 mbar of air. |
| `braked` | 3 184 | 27 081 `solid` | Solid bodies that circle a star, brown dwarf or remnant and whose spin it has braked to a whole or half number of turns an orbit. |
| `braked-1` | 3 167 | 3 184 `braked` | Those that turn once an orbit. |
| `braked-3:2` | 13 | 3 184 `braked` | Those that turn three times in two orbits. |
| `living` | 210 | 27 081 `solid` | Solid bodies alive at their age. |
| `living-m` | 94 | 210 `living` | Bodies in `living` that go round a star, brown dwarf or remnant under 3900 K, themselves or with their planet. |
| `living-k` | 28 | 210 `living` | Bodies in `living` that go round a star, brown dwarf or remnant from 3900 to 5300 K, themselves or with their planet. |
| `living-g` | 14 | 210 `living` | Bodies in `living` that go round a star, brown dwarf or remnant from 5300 to 6000 K, themselves or with their planet. |
| `living-f` | 25 | 210 `living` | Bodies in `living` that go round a star, brown dwarf or remnant from 6000 to 7500 K, themselves or with their planet. |
| `living-hotter` | 49 | 210 `living` | Bodies in `living` that go round a star, brown dwarf or remnant of 7500 K or more, themselves or with their planet. |
| `living-methane-10` | 118 | 210 `living` | Those holding more than 10 in a million of methane by mole. |
| `living-methane-100` | 108 | 210 `living` | Those holding more than 100 in a million of methane by mole, the least of the Archean. |
| `living-haze-due` | 69 | 108 `living-methane-100` | Those whose methane is at least a tenth of their carbon dioxide by mole, where haze would form; haze is not made. |
| `living-oxygen` | 2 | 210 `living` | Those whose oxygen is over 10^-5 of the Earth's now, 0.2095 by mole, from life or not. |
| `living-oxygenic` | 5 | 210 `living` | Those whose life makes oxygen at their age. |
| `living-oxygenic-risen` | 0 | 5 `living-oxygenic` | Those whose oxygen is over 10^-5 of the Earth's now. |
| `living-ever` | 694 | 27 081 `solid` | Solid bodies in which life began at least once. |
| `living-again` | 279 | 694 `living-ever` | Those in which it began again after an end. |
| `living-ended-dry` | 373 | 694 `living-ever` | Those not alive at their age whose life last ended as their sea dried away. |
| `living-ended-hot` | 62 | 694 `living-ever` | Those not alive at their age whose life last ended as their coldest band passed 395 K. |
| `window` | 1 551 | 27 081 `solid` | Solid bodies whose window to life was ever open, by the surface or by vents. |
| `window-surface` | 1 | 1 551 `window` | Those open by the surface alone. |
| `window-vents` | 1 517 | 1 551 `window` | Those open by vents alone. |
| `window-both` | 33 | 1 551 `window` | Those open by both, at one time or another. |
| `habitable-lifeless` | 130 | 27 081 `solid` | Solid bodies with a billion years or more open to life under 395 K in which life never began. |
| `stars` | 1 985 | 31 407 `bodies` | Bodies born as stars of 0.075 Suns or more, remnants among them. |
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
| `stars-light-giant` | 7 | 568 `stars-light` | Those with a body of M sin i under 13 Jupiters inside 2.5 AU that moves them by more than 20 m/s along the sight. |
| `stars-heavy` | 6 | 1 985 `stars` | Those of 1.3 to 2.0 Suns whose class is a subgiant. |
| `stars-heavy-giant` | 0 | 6 `stars-heavy` | Those with a body of M sin i under 13 Jupiters inside 2.5 AU that moves them by more than 20 m/s along the sight. |
| `stars-surveyed` | 923 | 1 702 `stars-prime` | Those of 0.2 to 5 Suns with no other star giving a hundredth of their light or more 0.02 to 3 arcseconds from them on the sky at 45.2 parsecs. |
| `stars-surveyed-weighed` | 2440.2 | 923 `stars-surveyed` | Those weighed each by their mass over 1.75 Suns to the power −0.85, as equation 7 of Nielsen and others (2019) weighs brown dwarfs by the mass of their star. |
| `stars-imaging` | 172 | 923 `stars-surveyed` | Those of 1.5 to 5 Suns. |
| `stars-m` | 540 | 1 702 `stars-prime` | Those of 0.1 to 0.64 Suns whose every other star leaves an orbit of 30 AU round them stable by Holman and Wiegert (1999) at a stretch of 0.5. |
| `stars-m-light` | 421 | 540 `stars-m` | Those of 0.41 Suns or less. |
| `stars-m-light-giant` | 19 | 421 `stars-m-light` | Those with a planet of 1 to 13 Jupiters inside 20 AU. |
| `stars-m-heavy` | 119 | 540 `stars-m` | Those of over 0.41 Suns. |
| `stars-m-heavy-giant` | 23 | 119 `stars-m-heavy` | Those with a planet of 1 to 13 Jupiters inside 20 AU. |
| `stars-low` | 1 016 | 1 702 `stars-prime` | Those of 0.088 to 0.71 Suns. |
| `stars-low-hot` | 0 | 1 016 `stars-low` | Those with a planet of 0.6 to 2 Jupiter radii on an orbit of 1 to 10 days. |
| `fgk` | 368 | 1 702 `stars-prime` | Those from 3900 to 7500 K with no other star giving three quarters of their light or more. |
| `hab` | 245 | 1 702 `stars-prime` | Those from 4800 to 6300 K. |
| `hab-alone` | 87 | 245 `hab` | Those with no other star. |
| `lenses` | 815 | 1 702 `stars-prime` | Those of 0.1 to 1.1 Suns with no body of 0.03 of their mass or more, or that they are 0.03 of, at a separation on the sky of 0.1 to 10 times 8.1 AU times their mass in Suns. |
| `planets` | 16 831 | 31 407 `bodies` | Bodies with iron, rock or ice in them under 13 Jupiters that circle a star, brown dwarf or remnant. |
| `imaged` | 18 | 16 831 `planets` | Planets of 5 to 13 Jupiters from 10 to 100 AU around a star in `stars-imaging`, each counted. |
| `dwarfs` | 17 | 31 407 `bodies` | Bodies of 13 to 80 Jupiters from 10 to 100 AU around a star in `stars-surveyed`, born as a star or in the disk, each counted. |
| `giants` | 352 | 31 407 `bodies` | Bodies but stars of 0.075 Suns or more around a star, brown dwarf or remnant, of M sin i from 30 to 6000 Earths. |
| `giants-near` | 99 | 352 `giants` | Those within 5 AU. |
| `giants-stretch-0` | 81 | 99 `giants-near` | Those with a stretch from 0 to 0.1. |
| `giants-stretch-0.1` | 9 | 99 `giants-near` | Those with a stretch from 0.1 to 0.3. |
| `giants-stretch-0.3` | 5 | 99 `giants-near` | Those with a stretch from 0.3 to 0.5. |
| `giants-stretch-0.5` | 4 | 99 `giants-near` | Those with a stretch from 0.5 to 1. |
| `giants-sun` | 47 | 352 `giants` | Those that circle a star in `suns`. |
| `giants-sun-0.03` | 2 | 47 `giants-sun` | Those from 0.03 to 0.105 AU. |
| `giants-sun-0.1` | 3 | 47 `giants-sun` | Those from 0.105 to 0.37 AU. |
| `giants-sun-0.4` | 1 | 47 `giants-sun` | Those from 0.37 to 1.3 AU. |
| `giants-sun-1.3` | 2 | 47 `giants-sun` | Those from 1.3 to 4.6 AU. |
| `giants-sun-4.6` | 23 | 47 `giants-sun` | Those from 4.6 to 16 AU. |
| `giants-sun-16` | 12 | 47 `giants-sun` | Those from 16 to 30 AU. |
| `small-fgk` | 532 | 16 831 `planets` | Planets of 1 to 4 Earth radii on orbits of 0.5 to 128 days around a star in `fgk`. |
| `small-fgk-1-0.5` | 78 | 532 `small-fgk` | Those of 1 to 2 Earth radii on orbits of 0.5 to 8 days. |
| `small-fgk-1-8` | 217 | 532 `small-fgk` | Those of 1 to 2 Earth radii on orbits of 8 to 32 days. |
| `small-fgk-1-32` | 68 | 532 `small-fgk` | Those of 1 to 2 Earth radii on orbits of 32 to 128 days. |
| `small-fgk-2-0.5` | 51 | 532 `small-fgk` | Those of 2 to 4 Earth radii on orbits of 0.5 to 8 days. |
| `small-fgk-2-8` | 81 | 532 `small-fgk` | Those of 2 to 4 Earth radii on orbits of 8 to 32 days. |
| `small-fgk-2-32` | 37 | 532 `small-fgk` | Those of 2 to 4 Earth radii on orbits of 32 to 128 days. |
| `hab-zone` | 31 | 16 831 `planets` | Planets of 0.5 to 1.5 Earth radii around a star in `hab` whose light at their half-axis lies between the runaway greenhouse of an Earth and the maximum greenhouse of Kopparapu and others (2014). |
| `hab-zone-alone` | 14 | 31 `hab-zone` | Those whose star has no other star. |
| `lenses-cold` | 199 | 16 831 `planets` | Planets around a star in `lenses` of 5·10^-5 to 0.03 of its mass whose separation on the sky over 8.1 AU times its mass in Suns, the separation of Suzuki and others (2016), is from 0.3 to 5. |
| `pairs` | 1 602 | 16 831 `planets` | Planets of 1 Earth radius or more on orbits shorter than 100 days with another such planet next inside them around their star: each pair counted by its outer planet. |
| `pairs-hill-10` | 288 | 1 602 `pairs` | Those whose orbits lie under 10 mutual Hill radii apart. |
| `pairs-hill-20` | 918 | 1 602 `pairs` | Those whose orbits lie 10 to 20 mutual Hill radii apart. |
| `pairs-hill-wide` | 396 | 1 602 `pairs` | Those whose orbits lie 20 or more mutual Hill radii apart. |
| `pairs-like` | 1 073 | 1 602 `pairs` | Those whose outer planet is under 1.14 times as wide as the inner one. |
| `pairs-larger` | 885 | 1 602 `pairs` | Those whose outer planet is the larger. |
| `inner-many` | 2 313 | 16 831 `planets` | Planets of 1 Earth radius or more on orbits shorter than 100 days with another such planet around their star. |
| `inner-many-round` | 2 156 | 2 313 `inner-many` | Those with a stretch under 0.05. |
| `inner-many-stretched` | 65 | 2 313 `inner-many` | Those with a stretch of 0.1 or more. |
| `rocky` | 94 | 16 831 `planets` | Planets of 0.5 to 10 Earths under 2 Earth radii with no gas from the disk and under 0.05 of ice around a star in its prime of 4500 to 6500 K. |
| `rocky-poor` | 0 | 94 `rocky` | Those whose iron is under 0.25 of their iron and rock. |
| `rocky-rich` | 0 | 94 `rocky` | Those whose iron is of 0.40 or more of their iron and rock. |
| `rocky-below` | 0 | 94 `rocky` | Those whose iron share is under that of the solids of their cloud by more than 0.05 inside the sulfur line. |
| `rocky-own` | 91 | 94 `rocky` | Those whose iron share is within 0.05 of that of the solids of their cloud inside the sulfur line. |
| `rocky-above` | 3 | 94 `rocky` | Those whose iron share is over that of the solids of their cloud by 0.05 or more inside the sulfur line. |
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
| 0.1 to 0.18 | 202 | 94 |
| 0.18 to 0.32 | 204 | 111 |
| 0.32 to 0.56 | 186 | 98 |
| 0.56 to 0.8 | 118 | 64 |
| 0.8 to 1 | 70 | 37 |
| 1 to 1.25 | 89 | 35 |
| 1.25 to 1.6 | 97 | 40 |
| 1.6 to 2 | 72 | 31 |

S_bin as Moe and Kratter (2021) define it: the share of hosts with a companion of at least 0.075 Suns in a range over that share of the stars of their masses, each bin of mass weighed by its hosts, with the Poisson error of the hosts. Within 32 AU the range is of the half-axis, as radial velocities find it; from 32 to 320 AU of the separation on the sky, as imaging finds it, and of companions in their prime only. Beside it the measured S_bin.

| Range (AU) | By | Stars with one | Hosts with one | Hosts with one if as the stars | S_bin | Measured |
| --- | --- | ---: | ---: | ---: | ---: | --- |
| 0 to 1 | half-axis | 60 | 0 | 29.24 | 0.00 ± 0.03 | 0, their model |
| 1 to 3.2 | half-axis | 46 | 0 | 22.58 | 0.00 ± 0.04 | under 0.07 |
| 3.2 to 10 | half-axis | 52 | 0 | 25.43 | 0.00 ± 0.04 | 0.14 (0.06 to 0.25) |
| 10 to 32 | half-axis | 51 | 2 | 25.08 | 0.08 ± 0.06 | 0.29 (0.19 to 0.48) |
| 32 to 100 | sky | 30 | 3 | 13.98 | 0.21 ± 0.12 | 0.62 (0.39 to 0.85) |
| 100 to 320 | sky | 32 | 14 | 15.34 | 0.91 ± 0.24 | 0.87 (0.65 to 1.09) |

Tracks: the planets in gas under 0.3 Jupiters, whose heat from inside is read from the table of tracks of cooling (`GAS_COOLINGS` in `src/coolings.ts`), and those of them past where it was made. Each of these reads the value the table has at its edge.

| Planets | Number |
| --- | ---: |
| read from the table | 1 846 |
| lighter than its lightest | 0 |
| next to a share of gas at which the full track finds no width | 3 |

Flaws: solid bodies whose parts disagree with each other by `flawsOf`, the flaws `pnpm consistency` finds, in each system above at its own age and in the first 1 000 made again at 0.03 billion years. A flaw fails the census, naming its seed, body and flaw, and no sheet is written, so each count of flawed bodies here is 0.

| Read at | Systems | Solid bodies | Flawed |
| --- | ---: | ---: | ---: |
| its own age | 1 500 | 27 081 | 0 |
| 0.03 billion years | 1 000 | 13 587 | 0 |

Detail: the solid bodies of the first 200 systems, each made again at details 2 and 4 right after detail 1, its answer at each read by the name of the body (issue #45). An answer that hangs on the length of a step is a fault of the model.

| Row | Number | Of | What is counted |
| --- | ---: | ---: | --- |
| `detail-bodies` | 3 490 |  | Solid bodies found by their name in their system at detail 1 and at 2. |
| `detail-lone` | 18 |  | Solid bodies found at detail 1 or at 2 but not at both. |
| `detail-heat` | 66 | 3 490 `detail-bodies` | Those whose heat differs by more than 5 K between detail 1 and 2. |
| `detail-class` | 31 | 3 490 `detail-bodies` | Those of another class at detail 2 than at 1. |
| `detail-life` | 6 | 3 490 `detail-bodies` | Those that hold life at detail 1 or at 2 but not at both. |
| `detail-oxygen` | 0 | 3 490 `detail-bodies` | Those whose oxygen differs by more than a factor of 2 between detail 1 and 2, less than 0.01 bar counting as that. |
| `detail-unsettled` | 38 | 3 490 `detail-bodies` | Those whose heat at detail 4 is more than 5 K from that at 2 and further from it than 0.5 of the gap between 1 and 2, or whose class at 4 is not that at 2, or that are not found at 4. |

Turns: the past each solid body of the first 200 systems keeps (`vent.past`), at each detail above, read step by step (issue #530). A body counts once in a row. Those of the turned rows and of the spikes for another cause are named below with the steps that put them there, the first shown with its neighbours. `docs/held.json` in `packages/nature` holds the counts of turns, of spikes for another cause and of issue #45 above; a count over the one held fails the census.

| Row | Number | What is counted |
| --- | ---: | --- |
| `detail-turned-1` | 2 | Bodies whose state of a step, laid, frozen through, flooded or open, differs from both its neighbours at two steps in a row, at detail 1. |
| `detail-spiked-other-1` | 49 | Bodies with a step after 10 million years more than 10 K from both its neighbours the same way, for another cause, at detail 1. |
| `detail-spiked-star-1` | 44 | Bodies with a step after 10 million years more than 10 K from both its neighbours the same way, where the light of the step stands more than a tenth from a neighbour's, at detail 1. |
| `detail-spiked-impact-1` | 4 | Bodies with a step after 10 million years more than 10 K from both its neighbours the same way, on the step where its record of impacts begins, at detail 1. |
| `detail-turned-2` | 1 | Bodies whose state of a step, laid, frozen through, flooded or open, differs from both its neighbours at two steps in a row, at detail 2. |
| `detail-spiked-other-2` | 52 | Bodies with a step after 10 million years more than 10 K from both its neighbours the same way, for another cause, at detail 2. |
| `detail-spiked-star-2` | 31 | Bodies with a step after 10 million years more than 10 K from both its neighbours the same way, where the light of the step stands more than a tenth from a neighbour's, at detail 2. |
| `detail-spiked-impact-2` | 5 | Bodies with a step after 10 million years more than 10 K from both its neighbours the same way, on the step where its record of impacts begins, at detail 2. |
| `detail-turned-4` | 4 | Bodies whose state of a step, laid, frozen through, flooded or open, differs from both its neighbours at two steps in a row, at detail 4. |
| `detail-spiked-other-4` | 52 | Bodies with a step after 10 million years more than 10 K from both its neighbours the same way, for another cause, at detail 4. |
| `detail-spiked-star-4` | 28 | Bodies with a step after 10 million years more than 10 K from both its neighbours the same way, where the light of the step stands more than a tenth from a neighbour's, at detail 4. |
| `detail-spiked-impact-4` | 7 | Bodies with a step after 10 million years more than 10 K from both its neighbours the same way, on the step where its record of impacts begins, at detail 4. |

- `detail-turned-1`: seed 80 Norar, barren world: 3 from 1417 Myr, laid+through+flooded / bare / laid+through+flooded / bare
- `detail-turned-1`: seed 125 Momim, snowball world: 51 from 371 Myr, bare / laid+flooded / laid+through+flooded / laid+flooded
- `detail-spiked-other-1`: seed 11 Noven, snowball world: 1 from 1411 Myr, 1536 / 56 / 67 K
- `detail-spiked-other-1`: seed 19 Vilim, snowball world: 2 from 2282 Myr, 1503 / 38 / 53 K
- `detail-spiked-other-1`: seed 32 Momis, oxygen world: 1 from 4217 Myr, 1748 / 1579 / 1590 K
- `detail-spiked-other-1`: seed 34 Noshas, ice world: 2 from 56.2 Myr, 210 / 199 / 213 K
- `detail-spiked-other-1`: seed 35 Tarar, snowball world: 1 from 277 Myr, 171 / 295 / 279 K
- `detail-spiked-other-1`: seed 35 Vilil, barren world: 1 from 1334 Myr, 1748 / 1859 / 373 K
- `detail-spiked-other-1`: seed 37 Kemion, snowball world: 1 from 787 Myr, 640 / 708 / 642 K
- `detail-spiked-other-1`: seed 37 Rituis, steam world: 4 from 379 Myr, 251 / 261 / 242 K
- `detail-spiked-other-1`: seed 37 Sun, desert world: 1 from 786 Myr, 450 / 470 / 312 K
- `detail-spiked-other-1`: seed 37 Vishax, frozen sea world: 1 from 787 Myr, 646 / 1431 / 604 K
- `detail-spiked-other-1`: seed 43 Novea, barren world: 1 from 30.5 Myr, 1897 / 402 / 420 K
- `detail-spiked-other-1`: seed 48 Keshath, barren world: 1 from 6111 Myr, 1387 / 368 / 392 K
- `detail-spiked-other-1`: seed 52 Tadois, snowball world: 2 from 25.7 Myr, 396 / 300 / 347 K
- `detail-spiked-other-1`: seed 53 Zemith, barren world: 1 from 178 Myr, 1571 / 536 / 549 K
- `detail-spiked-other-1`: seed 80 Norar, barren world: 4 from 1417 Myr, 133 / 146 / 133 K
- `detail-spiked-other-1`: seed 83 Tatun, lava world: 1 from 1778 Myr, 1808 / 673 / 1067 K
- `detail-spiked-other-1`: seed 91 Kedom, barren world: 1 from 1778 Myr, 813 / 875 / 743 K
- `detail-spiked-other-1`: seed 91 Ker, oxygen world: 1 from 5623 Myr, 1612 / 1626 / 1580 K
- `detail-spiked-other-1`: seed 91 Modor, snowball world: 2 from 5077 Myr, 1497 / 37 / 51 K
- `detail-spiked-other-1`: seed 92 Hador, carbon dioxide world: 1 from 56.2 Myr, 1546 / 1714 / 1506 K
- `detail-spiked-other-1`: seed 92 Halion, steam world: 1 from 493 Myr, 1254 / 1372 / 1358 K
- `detail-spiked-other-1`: seed 92 Hanoth, snowball world: 1 from 275 Myr, 268 / 334 / 289 K
- `detail-spiked-other-1`: seed 92 Hashath, living world: 1 from 309 Myr, 326 / 338 / 327 K
- `detail-spiked-other-1`: seed 92 Hatuon, ocean world: 2 from 514 Myr, 245 / 317 / 304 K
- `detail-spiked-other-1`: seed 92 Rinox, living world: 1 from 136 Myr, 203 / 351 / 304 K
- `detail-spiked-other-1`: seed 92 Sul, frozen sea world: 1 from 277 Myr, 267 / 317 / 286 K
- `detail-spiked-other-1`: seed 92 Virar, carbon dioxide world: 1 from 316 Myr, 1541 / 1574 / 1398 K
- `detail-spiked-other-1`: seed 101 Keran, snowball world: 1 from 233 Myr, 422 / 268 / 284 K
- `detail-spiked-other-1`: seed 105 Aron, ocean world: 1 from 106 Myr, 243 / 302 / 286 K
- `detail-spiked-other-1`: seed 105 Mol, ice world: 1 from 62.0 Myr, 227 / 238 / 202 K
- `detail-spiked-other-1`: seed 108 Motuis, desert world: 2 from 397 Myr, 237 / 294 / 269 K
- `detail-spiked-other-1`: seed 108 Vishas, desert world: 2 from 189 Myr, 197 / 322 / 285 K
- `detail-spiked-other-1`: seed 117 Novex, barren world: 1 from 750 Myr, 1840 / 1883 / 1420 K
- `detail-spiked-other-1`: seed 121 Eldois, oxygen world: 1 from 178 Myr, 1784 / 1768 / 1778 K
- `detail-spiked-other-1`: seed 121 Molir, desert world: 2 from 20.7 Myr, 555 / 679 / 649 K
- `detail-spiked-other-1`: seed 121 Rix, ocean world: 1 from 20.7 Myr, 302 / 367 / 323 K
- `detail-spiked-other-1`: seed 125 Momim, snowball world: 43 from 193 Myr, 360 / 338 / 349 K
- `detail-spiked-other-1`: seed 125 Rion, barren world: 2 from 71.5 Myr, 400 / 347 / 395 K
- `detail-spiked-other-1`: seed 125 Sututh, barren world: 4 from 171 Myr, 351 / 369 / 353 K
- `detail-spiked-other-1`: seed 125 Viran, snowball world: 2 from 64.5 Myr, 213 / 251 / 219 K
- `detail-spiked-other-1`: seed 139 Sulith, living world: 1 from 6327 Myr, 283 / 297 / 272 K
- `detail-spiked-other-1`: seed 157 Zeras, barren world: 1 from 562 Myr, 1802 / 1832 / 1797 K
- `detail-spiked-other-1`: seed 158 Kelin, living world: 1 from 106 Myr, 203 / 314 / 292 K
- `detail-spiked-other-1`: seed 164 Elshax, barren world: 2 from 1000 Myr, 1784 / 1706 / 1796 K
- `detail-spiked-other-1`: seed 173 Kedor, oxygen world: 1 from 1334 Myr, 1986 / 2013 / 1996 K
- `detail-spiked-other-1`: seed 176 Suth, oxygen world: 7 from 309 Myr, 1521 / 1556 / 1540 K
- `detail-spiked-other-1`: seed 186 Tam, barren world: 5 from 237 Myr, 1754 / 1768 / 1672 K
- `detail-spiked-other-1`: seed 191 Nomion, barren world: 1 from 178 Myr, 1711 / 1726 / 1713 K
- `detail-spiked-other-1`: seed 191 Zetun, oxygen world: 1 from 3143 Myr, 1774 / 1915 / 1890 K
- `detail-turned-2`: seed 80 Norar, barren world: 4 from 1275 Myr, laid+through+flooded / bare / laid+through+flooded / bare
- `detail-spiked-other-2`: seed 11 Noven, snowball world: 1 from 1411 Myr, 1536 / 56 / 66 K
- `detail-spiked-other-2`: seed 19 Vilim, snowball world: 2 from 2282 Myr, 1503 / 38 / 53 K
- `detail-spiked-other-2`: seed 20 Ardoth, barren world: 1 from 14.0 Myr, 705 / 694 / 705 K
- `detail-spiked-other-2`: seed 20 Eltua, barren world: 1 from 14.0 Myr, 841 / 828 / 841 K
- `detail-spiked-other-2`: seed 20 Molith, steam world: 1 from 14.0 Myr, 2099 / 2084 / 2100 K
- `detail-spiked-other-2`: seed 35 Tarar, snowball world: 1 from 284 Myr, 163 / 292 / 278 K
- `detail-spiked-other-2`: seed 35 Vilil, barren world: 2 from 1155 Myr, 1762 / 1700 / 1814 K
- `detail-spiked-other-2`: seed 37 Kemion, snowball world: 1 from 787 Myr, 640 / 708 / 642 K
- `detail-spiked-other-2`: seed 37 Rituis, steam world: 3 from 763 Myr, 335 / 646 / 317 K
- `detail-spiked-other-2`: seed 37 Sun, desert world: 1 from 786 Myr, 450 / 470 / 312 K
- `detail-spiked-other-2`: seed 37 Vishax, frozen sea world: 1 from 787 Myr, 646 / 1466 / 603 K
- `detail-spiked-other-2`: seed 43 Elrar, barren world: 1 from 75.0 Myr, 1961 / 518 / 528 K
- `detail-spiked-other-2`: seed 43 Novea, barren world: 2 from 27.4 Myr, 1869 / 1899 / 1618 K
- `detail-spiked-other-2`: seed 48 Keshath, barren world: 1 from 6111 Myr, 1387 / 368 / 392 K
- `detail-spiked-other-2`: seed 52 Tadois, snowball world: 1 from 25.7 Myr, 400 / 291 / 350 K
- `detail-spiked-other-2`: seed 64 Monon, barren world: 2 from 131 Myr, 1470 / 388 / 398 K
- `detail-spiked-other-2`: seed 76 Olr, barren world: 1 from 2054 Myr, 611 / 755 / 180 K
- `detail-spiked-other-2`: seed 80 Norar, barren world: 8 from 1275 Myr, 139 / 152 / 139 K
- `detail-spiked-other-2`: seed 80 Zetus, barren world: 1 from 422 Myr, 1029 / 405 / 421 K
- `detail-spiked-other-2`: seed 91 Kedom, barren world: 1 from 1540 Myr, 809 / 896 / 874 K
- `detail-spiked-other-2`: seed 91 Ker, oxygen world: 2 from 6494 Myr, 1644 / 1589 / 1615 K
- `detail-spiked-other-2`: seed 91 Modor, snowball world: 2 from 5077 Myr, 1497 / 37 / 51 K
- `detail-spiked-other-2`: seed 92 Hador, carbon dioxide world: 1 from 48.7 Myr, 1547 / 1788 / 1729 K
- `detail-spiked-other-2`: seed 92 Moshax, frozen sea world: 3 from 274 Myr, 267 / 318 / 278 K
- `detail-spiked-other-2`: seed 92 Oltua, living world: 1 from 309 Myr, 326 / 338 / 327 K
- `detail-spiked-other-2`: seed 92 Sul, living world: 1 from 118 Myr, 203 / 340 / 314 K
- `detail-spiked-other-2`: seed 92 Sutuon, snowball world: 1 from 276 Myr, 268 / 334 / 289 K
- `detail-spiked-other-2`: seed 92 Suveth, desert world: 1 from 483 Myr, 485 / 495 / 484 K
- `detail-spiked-other-2`: seed 92 Tamith, ocean world: 1 from 550 Myr, 319 / 308 / 326 K
- `detail-spiked-other-2`: seed 92 Virar, carbon dioxide world: 1 from 316 Myr, 1546 / 1573 / 1445 K
- `detail-spiked-other-2`: seed 105 Mol, ice world: 1 from 62.0 Myr, 203 / 224 / 198 K
- `detail-spiked-other-2`: seed 108 Motuis, desert world: 2 from 397 Myr, 237 / 294 / 269 K
- `detail-spiked-other-2`: seed 108 Surais, desert world: 1 from 794 Myr, 310 / 291 / 301 K
- `detail-spiked-other-2`: seed 108 Vishas, desert world: 2 from 186 Myr, 197 / 315 / 291 K
- `detail-spiked-other-2`: seed 115 Hamion, steam world: 1 from 11.0 Myr, 2480 / 2504 / 2493 K
- `detail-spiked-other-2`: seed 117 Novex, barren world: 2 from 487 Myr, 1847 / 1817 / 1838 K
- `detail-spiked-other-2`: seed 121 Molir, barren world: 1 from 11.4 Myr, 1034 / 598 / 616 K
- `detail-spiked-other-2`: seed 121 Rix, ocean world: 1 from 15.4 Myr, 248 / 310 / 251 K
- `detail-spiked-other-2`: seed 124 Kelia, snowball world: 1 from 178 Myr, 231 / 247 / 217 K
- `detail-spiked-other-2`: seed 124 Zelin, living world: 1 from 113 Myr, 261 / 280 / 221 K
- `detail-spiked-other-2`: seed 125 Momim, frozen sea world: 1 from 193 Myr, 360 / 338 / 349 K
- `detail-spiked-other-2`: seed 125 Sututh, barren world: 4 from 171 Myr, 351 / 368 / 353 K
- `detail-spiked-other-2`: seed 125 Viran, snowball world: 2 from 64.5 Myr, 213 / 251 / 220 K
- `detail-spiked-other-2`: seed 139 Sulith, living world: 2 from 88.1 Myr, 1642 / 1612 / 1628 K
- `detail-spiked-other-2`: seed 144 Kelim, barren world: 3 from 365 Myr, 1292 / 1403 / 1334 K
- `detail-spiked-other-2`: seed 158 Kelin, living world: 1 from 89.9 Myr, 203 / 307 / 284 K
- `detail-spiked-other-2`: seed 164 Elshax, barren world: 2 from 1000 Myr, 1787 / 1708 / 1799 K
- `detail-spiked-other-2`: seed 173 Arnos, barren world: 1 from 237 Myr, 1496 / 1485 / 1515 K
- `detail-spiked-other-2`: seed 176 Suth, oxygen world: 3 from 562 Myr, 1601 / 1625 / 1578 K
- `detail-spiked-other-2`: seed 186 Tam, barren world: 6 from 511 Myr, 1179 / 317 / 368 K
- `detail-spiked-other-2`: seed 191 Zetun, oxygen world: 1 from 3143 Myr, 1777 / 1915 / 1890 K
- `detail-spiked-other-2`: seed 198 Rilim, ocean world: 1 from 233 Myr, 260 / 313 / 291 K
- `detail-turned-4`: seed 80 Norar, barren world: 1 from 1544 Myr, bare / laid+through+flooded / bare / laid+through+flooded
- `detail-turned-4`: seed 92 Monois, frozen sea world: 3 from 528 Myr, bare / laid+flooded+open / turning / laid+flooded+open
- `detail-turned-4`: seed 108 Surais, desert world: 2 from 455 Myr, bare / laid+flooded+open / turning / laid+flooded
- `detail-turned-4`: seed 125 Momim, snowball world: 51 from 371 Myr, bare / laid+flooded / laid+through+flooded / laid+flooded
- `detail-spiked-other-4`: seed 3 Sulia, barren world: 1 from 143 Myr, 1353 / 1380 / 298 K
- `detail-spiked-other-4`: seed 6 Oll, barren world: 3 from 124 Myr, 1954 / 1935 / 1949 K
- `detail-spiked-other-4`: seed 11 Noven, snowball world: 1 from 1411 Myr, 1536 / 56 / 66 K
- `detail-spiked-other-4`: seed 19 Vilim, snowball world: 2 from 2282 Myr, 1503 / 38 / 53 K
- `detail-spiked-other-4`: seed 34 Moshar, barren world: 1 from 11.4 Myr, 217 / 340 / 298 K
- `detail-spiked-other-4`: seed 35 Vilil, barren world: 1 from 1305 Myr, 1690 / 1754 / 373 K
- `detail-spiked-other-4`: seed 37 Kemion, snowball world: 1 from 787 Myr, 640 / 708 / 642 K
- `detail-spiked-other-4`: seed 37 Rituis, steam world: 3 from 763 Myr, 334 / 646 / 317 K
- `detail-spiked-other-4`: seed 37 Sun, carbon dioxide world: 3 from 786 Myr, 450 / 470 / 312 K
- `detail-spiked-other-4`: seed 37 Vishax, frozen sea world: 1 from 787 Myr, 646 / 1476 / 603 K
- `detail-spiked-other-4`: seed 39 Nodor, barren world: 1 from 17.8 Myr, 329 / 354 / 333 K
- `detail-spiked-other-4`: seed 43 Elrar, barren world: 1 from 69.8 Myr, 1965 / 517 / 530 K
- `detail-spiked-other-4`: seed 43 Novea, barren world: 2 from 29.4 Myr, 1899 / 1915 / 1651 K
- `detail-spiked-other-4`: seed 48 Keshath, barren world: 1 from 6111 Myr, 1387 / 368 / 392 K
- `detail-spiked-other-4`: seed 60 Rituth, barren world: 2 from 1433 Myr, 1391 / 1293 / 1304 K
- `detail-spiked-other-4`: seed 61 Rimia, barren world: 1 from 866 Myr, 1327 / 1438 / 1404 K
- `detail-spiked-other-4`: seed 64 Monon, barren world: 1 from 131 Myr, 1471 / 388 / 399 K
- `detail-spiked-other-4`: seed 66 Moras, carbon dioxide world: 3 from 10.7 Myr, 1601 / 611 / 626 K
- `detail-spiked-other-4`: seed 76 Olr, barren world: 2 from 931 Myr, 1422 / 1438 / 1419 K
- `detail-spiked-other-4`: seed 76 Zel, barren world: 1 from 11.5 Myr, 406 / 428 / 407 K
- `detail-spiked-other-4`: seed 80 Norar, barren world: 4 from 1274 Myr, 139 / 152 / 139 K
- `detail-spiked-other-4`: seed 80 Zetus, barren world: 1 from 422 Myr, 995 / 406 / 421 K
- `detail-spiked-other-4`: seed 91 Kedom, oxygen world: 1 from 1655 Myr, 887 / 900 / 881 K
- `detail-spiked-other-4`: seed 91 Ker, oxygen world: 1 from 4870 Myr, 1625 / 1678 / 1660 K
- `detail-spiked-other-4`: seed 91 Modor, snowball world: 1 from 5077 Myr, 1497 / 37 / 51 K
- `detail-spiked-other-4`: seed 92 Moshax, frozen sea world: 1 from 275 Myr, 270 / 339 / 307 K
- `detail-spiked-other-4`: seed 92 Sul, living world: 1 from 117 Myr, 203 / 340 / 316 K
- `detail-spiked-other-4`: seed 92 Sutuon, snowball world: 1 from 273 Myr, 266 / 328 / 313 K
- `detail-spiked-other-4`: seed 92 Suveth, desert world: 1 from 483 Myr, 485 / 495 / 485 K
- `detail-spiked-other-4`: seed 92 Tamith, ocean world: 1 from 550 Myr, 319 / 308 / 326 K
- `detail-spiked-other-4`: seed 92 Virar, carbon dioxide world: 1 from 294 Myr, 1546 / 1612 / 1572 K
- `detail-spiked-other-4`: seed 105 Aron, ocean world: 1 from 105 Myr, 263 / 300 / 286 K
- `detail-spiked-other-4`: seed 108 Motuis, desert world: 2 from 393 Myr, 237 / 288 / 275 K
- `detail-spiked-other-4`: seed 108 Surais, desert world: 1 from 794 Myr, 310 / 293 / 307 K
- `detail-spiked-other-4`: seed 108 Vishas, desert world: 1 from 815 Myr, 402 / 437 / 300 K
- `detail-spiked-other-4`: seed 111 Tanox, barren world: 1 from 17.8 Myr, 1568 / 428 / 439 K
- `detail-spiked-other-4`: seed 121 Molir, barren world: 1 from 11.4 Myr, 1034 / 598 / 620 K
- `detail-spiked-other-4`: seed 121 Rix, ocean world: 1 from 15.4 Myr, 248 / 310 / 252 K
- `detail-spiked-other-4`: seed 124 Zelin, living world: 1 from 112 Myr, 265 / 282 / 266 K
- `detail-spiked-other-4`: seed 125 Momim, snowball world: 43 from 193 Myr, 361 / 337 / 349 K
- `detail-spiked-other-4`: seed 125 Rion, barren world: 1 from 221 Myr, 689 / 700 / 667 K
- `detail-spiked-other-4`: seed 125 Sututh, barren world: 3 from 171 Myr, 356 / 390 / 357 K
- `detail-spiked-other-4`: seed 125 Viran, snowball world: 2 from 64.5 Myr, 213 / 251 / 220 K
- `detail-spiked-other-4`: seed 139 Sulith, living world: 4 from 89.1 Myr, 1662 / 1650 / 1660 K
- `detail-spiked-other-4`: seed 144 Kelim, barren world: 2 from 365 Myr, 1292 / 1403 / 1353 K
- `detail-spiked-other-4`: seed 158 Kelin, living world: 1 from 82.5 Myr, 203 / 293 / 223 K
- `detail-spiked-other-4`: seed 164 Elshax, barren world: 2 from 1000 Myr, 1753 / 1708 / 1764 K
- `detail-spiked-other-4`: seed 167 Zemil, barren world: 1 from 100 Myr, 1498 / 1474 / 1485 K
- `detail-spiked-other-4`: seed 176 Suth, oxygen world: 2 from 143 Myr, 1467 / 1483 / 1472 K
- `detail-spiked-other-4`: seed 186 Tam, barren world: 8 from 510 Myr, 1173 / 317 / 338 K
- `detail-spiked-other-4`: seed 191 Zetun, oxygen world: 1 from 3143 Myr, 1779 / 1915 / 1890 K
- `detail-spiked-other-4`: seed 198 Nom, carbon dioxide world: 1 from 17.8 Myr, 218 / 239 / 229 K

Unconverged: the systems in which each solver (`SOLVERS` in `src/solve.ts`) ran out of rounds before its tolerance, `rounds` without coming back to a round it had, in what the steps rest on that the past of a body shown keeps, by itself or by a body it was before a blow, at detail 1 for every system and at details 1, 2, 4 for the first 200. The row `number` is no solver: it counts the systems in which a value that is not a number was read, also in a step that was left, and stays 0. `rise-jump` closed round a jump of the climate itself, which no more rounds would meet. A result taken from a store carries the solvers that missed in it, so a system counts once however often it reads one. The count is a record: no answer reads it. A solver that seldom misses, any but `rounds`, `width`, `event`, `cold-trap`, `rime`, `rise`, `rise-jump`, is named below with the systems it missed in.

| Solver | detail 1, 1 500 systems | detail 1, first 200 | detail 2, first 200 | detail 4, first 200 |
| --- | ---: | ---: | ---: | ---: |
| `rounds` | 24 | 3 | 4 | 2 |
| `laying` | 2 | 1 | 1 | 2 |
| `leaving` | 0 | 0 | 0 | 0 |
| `width` | 9 | 3 | 3 | 2 |
| `walk-width` | 0 | 0 | 0 | 0 |
| `crossing` | 0 | 0 | 0 | 0 |
| `event` | 82 | 9 | 9 | 8 |
| `sending` | 0 | 0 | 0 | 0 |
| `root` | 0 | 0 | 0 | 0 |
| `relax` | 0 | 0 | 0 | 0 |
| `stirring` | 0 | 0 | 0 | 0 |
| `sharing` | 0 | 0 | 0 | 0 |
| `cold-trap` | 260 | 29 | 31 | 34 |
| `rime` | 592 | 71 | 71 | 69 |
| `rise` | 18 | 4 | 1 | 2 |
| `rise-jump` | 249 | 27 | 26 | 28 |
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
| `sea-heat` | 26 | 2 | 2 | 2 |
| `steps` | 3 | 0 | 0 | 0 |
| `heat-balance` | 0 | 0 | 0 | 0 |
| `wind` | 0 | 0 | 0 | 0 |
| `warmth` | 4 | 0 | 0 | 0 |
| `face` | 0 | 0 | 0 | 0 |
| `climate` | 0 | 0 | 0 | 0 |
| `outflow` | 5 | 0 | 0 | 0 |
| `envelope` | 0 | 0 | 0 | 0 |
| `held-carbon` | 43 | 6 | 6 | 2 |
| `held-turning` | 6 | 1 | 1 | 0 |
| `deck` | 0 | 0 | 0 | 0 |

- `laying`: seed 108 at detail 1
- `laying`: seed 108 at detail 2
- `laying`: seed 108 at detail 4
- `laying`: seed 139 at detail 4
- `laying`: seed 410 at detail 1
- `sea-heat`: seed 92 at detail 1
- `sea-heat`: seed 92 at detail 2
- `sea-heat`: seed 92 at detail 4
- `sea-heat`: seed 108 at detail 2
- `sea-heat`: seed 139 at detail 1
- `sea-heat`: seed 139 at detail 4
- `sea-heat`: seed 235 at detail 1
- `sea-heat`: seed 236 at detail 1
- `sea-heat`: seed 254 at detail 1
- `sea-heat`: seed 289 at detail 1
- `sea-heat`: seed 347 at detail 1
- `sea-heat`: seed 486 at detail 1
- `sea-heat`: seed 610 at detail 1
- `sea-heat`: seed 641 at detail 1
- `sea-heat`: seed 663 at detail 1
- `sea-heat`: seed 710 at detail 1
- `sea-heat`: seed 755 at detail 1
- `sea-heat`: seed 769 at detail 1
- `sea-heat`: seed 827 at detail 1
- `sea-heat`: seed 1045 at detail 1
- `sea-heat`: seed 1226 at detail 1
- `sea-heat`: seed 1266 at detail 1
- `sea-heat`: seed 1314 at detail 1
- `sea-heat`: seed 1317 at detail 1
- `sea-heat`: seed 1343 at detail 1
- `sea-heat`: seed 1405 at detail 1
- `sea-heat`: seed 1411 at detail 1
- `sea-heat`: seed 1467 at detail 1
- `sea-heat`: seed 1482 at detail 1
- `sea-heat`: seed 1487 at detail 1
- `steps`: seed 631 at detail 1
- `steps`: seed 669 at detail 1
- `steps`: seed 1265 at detail 1
- `warmth`: seed 857 at detail 1
- `warmth`: seed 1136 at detail 1
- `warmth`: seed 1313 at detail 1
- `warmth`: seed 1385 at detail 1
- `outflow`: seed 233 at detail 1
- `outflow`: seed 245 at detail 1
- `outflow`: seed 425 at detail 1
- `outflow`: seed 625 at detail 1
- `outflow`: seed 735 at detail 1
- `held-carbon`: seed 11 at detail 1
- `held-carbon`: seed 80 at detail 1
- `held-carbon`: seed 92 at detail 1
- `held-carbon`: seed 92 at detail 2
- `held-carbon`: seed 92 at detail 4
- `held-carbon`: seed 105 at detail 2
- `held-carbon`: seed 108 at detail 1
- `held-carbon`: seed 108 at detail 2
- `held-carbon`: seed 108 at detail 4
- `held-carbon`: seed 115 at detail 1
- `held-carbon`: seed 115 at detail 2
- `held-carbon`: seed 126 at detail 2
- `held-carbon`: seed 160 at detail 1
- `held-carbon`: seed 168 at detail 2
- `held-carbon`: seed 236 at detail 1
- `held-carbon`: seed 247 at detail 1
- `held-carbon`: seed 254 at detail 1
- `held-carbon`: seed 278 at detail 1
- `held-carbon`: seed 285 at detail 1
- `held-carbon`: seed 347 at detail 1
- `held-carbon`: seed 358 at detail 1
- `held-carbon`: seed 371 at detail 1
- `held-carbon`: seed 404 at detail 1
- `held-carbon`: seed 418 at detail 1
- `held-carbon`: seed 465 at detail 1
- `held-carbon`: seed 486 at detail 1
- `held-carbon`: seed 556 at detail 1
- `held-carbon`: seed 583 at detail 1
- `held-carbon`: seed 634 at detail 1
- `held-carbon`: seed 641 at detail 1
- `held-carbon`: seed 666 at detail 1
- `held-carbon`: seed 689 at detail 1
- `held-carbon`: seed 769 at detail 1
- `held-carbon`: seed 917 at detail 1
- `held-carbon`: seed 977 at detail 1
- `held-carbon`: seed 1015 at detail 1
- `held-carbon`: seed 1021 at detail 1
- `held-carbon`: seed 1052 at detail 1
- `held-carbon`: seed 1086 at detail 1
- `held-carbon`: seed 1228 at detail 1
- `held-carbon`: seed 1259 at detail 1
- `held-carbon`: seed 1314 at detail 1
- `held-carbon`: seed 1317 at detail 1
- `held-carbon`: seed 1323 at detail 1
- `held-carbon`: seed 1336 at detail 1
- `held-carbon`: seed 1343 at detail 1
- `held-carbon`: seed 1407 at detail 1
- `held-carbon`: seed 1455 at detail 1
- `held-carbon`: seed 1467 at detail 1
- `held-carbon`: seed 1482 at detail 1
- `held-carbon`: seed 1487 at detail 1
- `held-turning`: seed 108 at detail 1
- `held-turning`: seed 108 at detail 2
- `held-turning`: seed 404 at detail 1
- `held-turning`: seed 465 at detail 1
- `held-turning`: seed 1226 at detail 1
- `held-turning`: seed 1228 at detail 1
- `held-turning`: seed 1467 at detail 1
