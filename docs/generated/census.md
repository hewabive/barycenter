Made by `pnpm census` from `packages/nature/src` 358033aadf400056, by the rows of `packages/nature/census` 83e66fb96287987d: 1500 systems of the set first (seeds 1 and up) in the process layout.

Counted: 1500 of 1500 systems.

| Row | Number | Of | What is counted |
| --- | ---: | ---: | --- |
| `systems` | 1 500 |  | Systems made, each read at its own age. |
| `systems-sea` | 358 | 1 500 `systems` | Systems that hold a body counted in `sea`. |
| `bodies` | 31 701 |  | Bodies of those systems, stars, brown dwarfs and remnants among them. |
| `gas` | 2 213 | 31 701 `bodies` | Bodies with iron, rock or ice in them whose gas from the disk presses on what lies under it with 1000 bar or more: gas giants, ice giants and gas dwarfs, hot or not. |
| `solid` | 27 331 | 31 701 `bodies` | Bodies with iron, rock or ice in them that are not in `gas`: planets, moons and lumps. |
| `moons` | 12 521 | 27 331 `solid` | Solid bodies that circle a body with iron, rock or ice in it. |
| `sea` | 556 | 27 331 `solid` | Solid bodies with open water now: those whose class is ocean, sea, eyeball or living world. |
| `ocean` | 418 | 556 `sea` | Those whose class is ocean world. |
| `eyeball` | 50 | 556 `sea` | Those whose class is eyeball world. |
| `sea-m` | 277 | 556 `sea` | Bodies in `sea` that go round a star, brown dwarf or remnant under 3900 K, themselves or with their planet. |
| `sea-k` | 42 | 556 `sea` | Bodies in `sea` that go round a star, brown dwarf or remnant from 3900 to 5300 K, themselves or with their planet. |
| `sea-g` | 26 | 556 `sea` | Bodies in `sea` that go round a star, brown dwarf or remnant from 5300 to 6000 K, themselves or with their planet. |
| `sea-f` | 64 | 556 `sea` | Bodies in `sea` that go round a star, brown dwarf or remnant from 6000 to 7500 K, themselves or with their planet. |
| `sea-hotter` | 147 | 556 `sea` | Bodies in `sea` that go round a star, brown dwarf or remnant of 7500 K or more, themselves or with their planet. |
| `frozen-sea` | 73 | 27 331 `solid` | Solid bodies whose class is frozen sea world. |
| `snowball` | 359 | 27 331 `solid` | Solid bodies whose class is snowball world. |
| `steam` | 1 724 | 27 331 `solid` | Solid bodies whose class is steam world, steam body or steam lump. |
| `steam-m` | 842 | 1 724 `steam` | Bodies in `steam` that go round a star, brown dwarf or remnant under 3900 K, themselves or with their planet. |
| `steam-k` | 257 | 1 724 `steam` | Bodies in `steam` that go round a star, brown dwarf or remnant from 3900 to 5300 K, themselves or with their planet. |
| `steam-g` | 144 | 1 724 `steam` | Bodies in `steam` that go round a star, brown dwarf or remnant from 5300 to 6000 K, themselves or with their planet. |
| `steam-f` | 218 | 1 724 `steam` | Bodies in `steam` that go round a star, brown dwarf or remnant from 6000 to 7500 K, themselves or with their planet. |
| `steam-hotter` | 263 | 1 724 `steam` | Bodies in `steam` that go round a star, brown dwarf or remnant of 7500 K or more, themselves or with their planet. |
| `steam-bar` | 1 705 | 1 724 `steam` | Bodies in `steam` under more than 1 bar of air. |
| `steam-mantle` | 126 | 1 705 `steam-bar` | Those within 1 K of the ground over a mantle of 2000 K (`rockHeatAt`) at the pressure of their air. |
| `steam-unwalked` | 1 330 | 1 705 `steam-bar` | Those whose climate is not followed through a past. |
| `veiled` | 778 | 27 331 `solid` | Solid bodies under more than 10 atmospheres of air whose class is named by the gas that leads it by mass, or is veiled world. |
| `lava` | 64 | 27 331 `solid` | Solid bodies whose class is lava world, lava body or lava lump. |
| `ice` | 19 052 | 27 331 `solid` | Solid bodies whose class is ice world, ice body or ice lump. |
| `desert` | 249 | 27 331 `solid` | Solid bodies whose class is desert world, desert body or desert lump. |
| `barren` | 4 476 | 27 331 `solid` | Solid bodies whose class is barren world, barren body or barren lump. |
| `molten-some` | 1 727 | 27 331 `solid` | Solid bodies with some of their ground molten (`moltenOf` over 0). |
| `molten-half` | 1 629 | 27 331 `solid` | Solid bodies with half of their ground molten or more. |
| `oxygen-0.2` | 299 | 27 331 `solid` | Solid bodies under more than 0.2 bar of oxygen. |
| `oxygen-1` | 288 | 27 331 `solid` | Solid bodies under more than 1 bar of oxygen. |
| `oxygen-10` | 266 | 27 331 `solid` | Solid bodies under more than 10 bar of oxygen. |
| `oxygen-100` | 254 | 27 331 `solid` | Solid bodies under more than 100 bar of oxygen. |
| `oxygen-1000` | 220 | 27 331 `solid` | Solid bodies under more than 1000 bar of oxygen. |
| `oxygen-10000` | 66 | 27 331 `solid` | Solid bodies under more than 10000 bar of oxygen. |
| `oxygen-0.2-sea` | 6 | 299 `oxygen-0.2` | Those that are in `sea`. |
| `methane-1` | 543 | 27 331 `solid` | Solid bodies whose rock gave gas that reduces, holding more than 1 in a million of methane by mole, from their rock and the life in it. |
| `methane-10` | 431 | 27 331 `solid` | Solid bodies whose rock gave gas that reduces, holding more than 10 in a million of methane by mole, from their rock and the life in it. |
| `dioxide-0.1` | 1 436 | 27 331 `solid` | Solid bodies under more than 0.1 bar of carbon dioxide. |
| `capped` | 454 | 27 331 `solid` | Solid bodies whose cap of carbon dioxide covers the coldest tenth of them (`CAPPED`) over a cage of clathrate, so what it cannot hold there sinks. |
| `thin` | 21 120 | 27 331 `solid` | Solid bodies under less than 10 mbar of air. |
| `thin-100m` | 17 199 | 21 120 `thin` | Those with more than 100 m of water outside their rock, laid over them as ice of 917 kg/m³. |
| `thin-100m-iced` | 16 546 | 17 199 `thin-100m` | Those of them with ice over 0.95 of their face or more. |
| `thin-100m-warm` | 22 | 17 199 `thin-100m` | Those of them whose warmest band is over 273.15 K in the mean of the year. |
| `thin-1km` | 16 720 | 21 120 `thin` | Those with more than 1 km of water outside their rock, laid over them as ice of 917 kg/m³. |
| `thin-1km-iced` | 16 375 | 16 720 `thin-1km` | Those of them with ice over 0.95 of their face or more. |
| `thin-1km-warm` | 5 | 16 720 `thin-1km` | Those of them whose warmest band is over 273.15 K in the mean of the year. |
| `thin-10km` | 15 448 | 21 120 `thin` | Those with more than 10 km of water outside their rock, laid over them as ice of 917 kg/m³. |
| `thin-10km-iced` | 15 429 | 15 448 `thin-10km` | Those of them with ice over 0.95 of their face or more. |
| `thin-10km-warm` | 2 | 15 448 `thin-10km` | Those of them whose warmest band is over 273.15 K in the mean of the year. |
| `walked` | 5 082 | 27 331 `solid` | Solid bodies whose climate is followed through a past of one step or more; that of the others is found at the age read alone. |
| `zone` | 254 | 27 331 `solid` | Solid bodies of 0.1 to 10 Earths with 10^-5 of their mass or more as water outside their rock, between the runaway greenhouse for their mass and the maximum greenhouse of Kopparapu and others (2014) of a star on the main sequence of 2600 to 7200 K. |
| `zone-open` | 86 | 254 `zone` | Those with 10 mbar of air or more and open water, below 330 K. |
| `zone-hot` | 71 | 254 `zone` | Those with 10 mbar of air or more at 330 K or more. |
| `zone-cycling` | 0 | 254 `zone` | Those with 10 mbar of air or more and no open water, below 330 K, whose last step of the past takes turns between frozen and open. |
| `zone-frozen` | 35 | 254 `zone` | Those with 10 mbar of air or more and no open water, below 330 K, that do not cycle. |
| `zone-thin` | 62 | 254 `zone` | Those under less than 10 mbar of air. |
| `braked` | 3 135 | 27 331 `solid` | Solid bodies that circle a star, brown dwarf or remnant and whose spin it has braked to a whole or half number of turns an orbit. |
| `braked-1` | 3 121 | 3 135 `braked` | Those that turn once an orbit. |
| `braked-3:2` | 11 | 3 135 `braked` | Those that turn three times in two orbits. |
| `living` | 247 | 27 331 `solid` | Solid bodies alive at their age. |
| `living-m` | 113 | 247 `living` | Bodies in `living` that go round a star, brown dwarf or remnant under 3900 K, themselves or with their planet. |
| `living-k` | 35 | 247 `living` | Bodies in `living` that go round a star, brown dwarf or remnant from 3900 to 5300 K, themselves or with their planet. |
| `living-g` | 16 | 247 `living` | Bodies in `living` that go round a star, brown dwarf or remnant from 5300 to 6000 K, themselves or with their planet. |
| `living-f` | 29 | 247 `living` | Bodies in `living` that go round a star, brown dwarf or remnant from 6000 to 7500 K, themselves or with their planet. |
| `living-hotter` | 54 | 247 `living` | Bodies in `living` that go round a star, brown dwarf or remnant of 7500 K or more, themselves or with their planet. |
| `living-methane-10` | 143 | 247 `living` | Those holding more than 10 in a million of methane by mole. |
| `living-methane-100` | 131 | 247 `living` | Those holding more than 100 in a million of methane by mole, the least of the Archean. |
| `living-haze-due` | 84 | 131 `living-methane-100` | Those whose methane is at least a tenth of their carbon dioxide by mole, where haze would form; haze is not made. |
| `living-oxygen` | 1 | 247 `living` | Those whose oxygen is over 10^-5 of the Earth's now, 0.2095 by mole, from life or not. |
| `living-oxygenic` | 6 | 247 `living` | Those whose life makes oxygen at their age. |
| `living-oxygenic-risen` | 0 | 6 `living-oxygenic` | Those whose oxygen is over 10^-5 of the Earth's now. |
| `living-ever` | 729 | 27 331 `solid` | Solid bodies in which life began at least once. |
| `living-again` | 291 | 729 `living-ever` | Those in which it began again after an end. |
| `living-ended-dry` | 374 | 729 `living-ever` | Those not alive at their age whose life last ended as their sea dried away. |
| `living-ended-hot` | 63 | 729 `living-ever` | Those not alive at their age whose life last ended as their coldest band passed 395 K. |
| `window` | 1 593 | 27 331 `solid` | Solid bodies whose window to life was ever open, by the surface or by vents. |
| `window-surface` | 1 | 1 593 `window` | Those open by the surface alone. |
| `window-vents` | 1 561 | 1 593 `window` | Those open by vents alone. |
| `window-both` | 31 | 1 593 `window` | Those open by both, at one time or another. |
| `habitable-lifeless` | 113 | 27 331 `solid` | Solid bodies with a billion years or more open to life under 395 K in which life never began. |
| `stars` | 1 985 | 31 701 `bodies` | Bodies born as stars of 0.075 Suns or more, remnants among them. |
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
| `suns-fischer` | 2 | 237 `suns` | Those with a body of M sin i under 13 Jupiters on an orbit shorter than 4 years that moves them by more than 30 m/s along the sight. |
| `suns-fischer-poor` | 1 | 2 `suns-fischer` | Those with [Fe/H] from −0.5 to 0. |
| `suns-fischer-rich` | 0 | 2 `suns-fischer` | Those with [Fe/H] from +0.25 to +0.5. |
| `stars-light` | 568 | 1 702 `stars-prime` | Those of 0.2 to 0.6 Suns. |
| `stars-light-giant` | 9 | 568 `stars-light` | Those with a body of M sin i under 13 Jupiters inside 2.5 AU that moves them by more than 20 m/s along the sight. |
| `stars-heavy` | 6 | 1 985 `stars` | Those of 1.3 to 2.0 Suns whose class is a subgiant. |
| `stars-heavy-giant` | 0 | 6 `stars-heavy` | Those with a body of M sin i under 13 Jupiters inside 2.5 AU that moves them by more than 20 m/s along the sight. |
| `stars-surveyed` | 919 | 1 702 `stars-prime` | Those of 0.2 to 5 Suns with no other star giving a hundredth of their light or more 0.02 to 3 arcseconds from them on the sky at 45.2 parsecs. |
| `stars-surveyed-weighed` | 2417.8 | 919 `stars-surveyed` | Those weighed each by their mass over 1.75 Suns to the power −0.85, as equation 7 of Nielsen and others (2019) weighs brown dwarfs by the mass of their star. |
| `stars-imaging` | 172 | 919 `stars-surveyed` | Those of 1.5 to 5 Suns. |
| `stars-m` | 540 | 1 702 `stars-prime` | Those of 0.1 to 0.64 Suns whose every other star leaves an orbit of 30 AU round them stable by Holman and Wiegert (1999) at a stretch of 0.5. |
| `stars-m-light` | 421 | 540 `stars-m` | Those of 0.41 Suns or less. |
| `stars-m-light-giant` | 19 | 421 `stars-m-light` | Those with a planet of 1 to 13 Jupiters inside 20 AU. |
| `stars-m-heavy` | 119 | 540 `stars-m` | Those of over 0.41 Suns. |
| `stars-m-heavy-giant` | 24 | 119 `stars-m-heavy` | Those with a planet of 1 to 13 Jupiters inside 20 AU. |
| `stars-low` | 1 016 | 1 702 `stars-prime` | Those of 0.088 to 0.71 Suns. |
| `stars-low-hot` | 0 | 1 016 `stars-low` | Those with a planet of 0.6 to 2 Jupiter radii on an orbit of 1 to 10 days. |
| `fgk` | 368 | 1 702 `stars-prime` | Those from 3900 to 7500 K with no other star giving three quarters of their light or more. |
| `hab` | 245 | 1 702 `stars-prime` | Those from 4800 to 6300 K. |
| `hab-alone` | 87 | 245 `hab` | Those with no other star. |
| `lenses` | 820 | 1 702 `stars-prime` | Those of 0.1 to 1.1 Suns with no body of 0.03 of their mass or more, or that they are 0.03 of, at a separation on the sky of 0.1 to 10 times 8.1 AU times their mass in Suns. |
| `planets` | 16 960 | 31 701 `bodies` | Bodies with iron, rock or ice in them under 13 Jupiters that circle a star, brown dwarf or remnant. |
| `imaged` | 16 | 16 960 `planets` | Planets of 5 to 13 Jupiters from 10 to 100 AU around a star in `stars-imaging`, each counted. |
| `dwarfs` | 17 | 31 701 `bodies` | Bodies of 13 to 80 Jupiters from 10 to 100 AU around a star in `stars-surveyed`, born as a star or in the disk, each counted. |
| `giants` | 343 | 31 701 `bodies` | Bodies but stars of 0.075 Suns or more around a star, brown dwarf or remnant, of M sin i from 30 to 6000 Earths. |
| `giants-near` | 98 | 343 `giants` | Those within 5 AU. |
| `giants-stretch-0` | 77 | 98 `giants-near` | Those with a stretch from 0 to 0.1. |
| `giants-stretch-0.1` | 12 | 98 `giants-near` | Those with a stretch from 0.1 to 0.3. |
| `giants-stretch-0.3` | 5 | 98 `giants-near` | Those with a stretch from 0.3 to 0.5. |
| `giants-stretch-0.5` | 4 | 98 `giants-near` | Those with a stretch from 0.5 to 1. |
| `giants-sun` | 47 | 343 `giants` | Those that circle a star in `suns`. |
| `giants-sun-0.03` | 2 | 47 `giants-sun` | Those from 0.03 to 0.105 AU. |
| `giants-sun-0.1` | 1 | 47 `giants-sun` | Those from 0.105 to 0.37 AU. |
| `giants-sun-0.4` | 3 | 47 `giants-sun` | Those from 0.37 to 1.3 AU. |
| `giants-sun-1.3` | 2 | 47 `giants-sun` | Those from 1.3 to 4.6 AU. |
| `giants-sun-4.6` | 23 | 47 `giants-sun` | Those from 4.6 to 16 AU. |
| `giants-sun-16` | 12 | 47 `giants-sun` | Those from 16 to 30 AU. |
| `small-fgk` | 542 | 16 960 `planets` | Planets of 1 to 4 Earth radii on orbits of 0.5 to 128 days around a star in `fgk`. |
| `small-fgk-1-0.5` | 75 | 542 `small-fgk` | Those of 1 to 2 Earth radii on orbits of 0.5 to 8 days. |
| `small-fgk-1-8` | 231 | 542 `small-fgk` | Those of 1 to 2 Earth radii on orbits of 8 to 32 days. |
| `small-fgk-1-32` | 65 | 542 `small-fgk` | Those of 1 to 2 Earth radii on orbits of 32 to 128 days. |
| `small-fgk-2-0.5` | 51 | 542 `small-fgk` | Those of 2 to 4 Earth radii on orbits of 0.5 to 8 days. |
| `small-fgk-2-8` | 86 | 542 `small-fgk` | Those of 2 to 4 Earth radii on orbits of 8 to 32 days. |
| `small-fgk-2-32` | 34 | 542 `small-fgk` | Those of 2 to 4 Earth radii on orbits of 32 to 128 days. |
| `hab-zone` | 30 | 16 960 `planets` | Planets of 0.5 to 1.5 Earth radii around a star in `hab` whose light at their half-axis lies between the runaway greenhouse of an Earth and the maximum greenhouse of Kopparapu and others (2014). |
| `hab-zone-alone` | 11 | 30 `hab-zone` | Those whose star has no other star. |
| `lenses-cold` | 240 | 16 960 `planets` | Planets around a star in `lenses` of 5·10^-5 to 0.03 of its mass whose separation on the sky over 8.1 AU times its mass in Suns, the separation of Suzuki and others (2016), is from 0.3 to 5. |
| `pairs` | 1 619 | 16 960 `planets` | Planets of 1 Earth radius or more on orbits shorter than 100 days with another such planet next inside them around their star: each pair counted by its outer planet. |
| `pairs-hill-10` | 310 | 1 619 `pairs` | Those whose orbits lie under 10 mutual Hill radii apart. |
| `pairs-hill-20` | 931 | 1 619 `pairs` | Those whose orbits lie 10 to 20 mutual Hill radii apart. |
| `pairs-hill-wide` | 378 | 1 619 `pairs` | Those whose orbits lie 20 or more mutual Hill radii apart. |
| `pairs-like` | 1 086 | 1 619 `pairs` | Those whose outer planet is under 1.14 times as wide as the inner one. |
| `pairs-larger` | 872 | 1 619 `pairs` | Those whose outer planet is the larger. |
| `inner-many` | 2 322 | 16 960 `planets` | Planets of 1 Earth radius or more on orbits shorter than 100 days with another such planet around their star. |
| `inner-many-round` | 2 174 | 2 322 `inner-many` | Those with a stretch under 0.05. |
| `inner-many-stretched` | 58 | 2 322 `inner-many` | Those with a stretch of 0.1 or more. |
| `rocky` | 87 | 16 960 `planets` | Planets of 0.5 to 10 Earths under 2 Earth radii with no gas from the disk and under 0.05 of ice around a star in its prime of 4500 to 6500 K. |
| `rocky-poor` | 0 | 87 `rocky` | Those whose iron is under 0.25 of their iron and rock. |
| `rocky-rich` | 0 | 87 `rocky` | Those whose iron is of 0.40 or more of their iron and rock. |
| `rocky-below` | 0 | 87 `rocky` | Those whose iron share is under that of the solids of their cloud by more than 0.05 inside the sulfur line. |
| `rocky-own` | 83 | 87 `rocky` | Those whose iron share is within 0.05 of that of the solids of their cloud inside the sulfur line. |
| `rocky-above` | 4 | 87 `rocky` | Those whose iron share is over that of the solids of their cloud by 0.05 or more inside the sulfur line. |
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
| 0.1 to 0.18 | 202 | 96 |
| 0.18 to 0.32 | 204 | 113 |
| 0.32 to 0.56 | 186 | 96 |
| 0.56 to 0.8 | 118 | 63 |
| 0.8 to 1 | 70 | 37 |
| 1 to 1.25 | 89 | 36 |
| 1.25 to 1.6 | 97 | 40 |
| 1.6 to 2 | 72 | 31 |

S_bin as Moe and Kratter (2021) define it: the share of hosts with a companion of at least 0.075 Suns in a range over that share of the stars of their masses, each bin of mass weighed by its hosts, with the Poisson error of the hosts. Within 32 AU the range is of the half-axis, as radial velocities find it; from 32 to 320 AU of the separation on the sky, as imaging finds it, and of companions in their prime only. Beside it the measured S_bin.

| Range (AU) | By | Stars with one | Hosts with one | Hosts with one if as the stars | S_bin | Measured |
| --- | --- | ---: | ---: | ---: | ---: | --- |
| 0 to 1 | half-axis | 60 | 0 | 29.24 | 0.00 ± 0.03 | 0, their model |
| 1 to 3.2 | half-axis | 46 | 0 | 22.62 | 0.00 ± 0.04 | under 0.07 |
| 3.2 to 10 | half-axis | 52 | 0 | 25.49 | 0.00 ± 0.04 | 0.14 (0.06 to 0.25) |
| 10 to 32 | half-axis | 51 | 2 | 25.11 | 0.08 ± 0.06 | 0.29 (0.19 to 0.48) |
| 32 to 100 | sky | 38 | 5 | 17.72 | 0.28 ± 0.13 | 0.62 (0.39 to 0.85) |
| 100 to 320 | sky | 28 | 14 | 13.24 | 1.06 ± 0.28 | 0.87 (0.65 to 1.09) |

Tracks: the planets in gas under 0.3 Jupiters, whose heat from inside is read from the table of tracks of cooling (`GAS_COOLINGS` in `src/coolings.ts`), and those of them past where it was made. Each of these reads the value the table has at its edge.

| Planets | Number |
| --- | ---: |
| read from the table | 1 897 |
| lighter than its lightest | 0 |
| next to a share of gas at which the full track finds no width | 3 |

Flaws: solid bodies whose parts disagree with each other by `flawsOf`, the flaws `pnpm consistency` finds, in each system above at its own age and in the first 1 000 made again at 0.03 billion years. A flaw fails the census, naming its seed, body and flaw, and no sheet is written, so each count of flawed bodies here is 0.

| Read at | Systems | Solid bodies | Flawed |
| --- | ---: | ---: | ---: |
| its own age | 1 500 | 27 331 | 0 |
| 0.03 billion years | 1 000 | 13 710 | 0 |

Detail: the solid bodies of the first 200 systems, each made again at details 2 and 4 right after detail 1, its answer at each read by the name of the body (issue #45). An answer that hangs on the length of a step is a fault of the model.

| Row | Number | Of | What is counted |
| --- | ---: | ---: | --- |
| `detail-bodies` | 3 576 |  | Solid bodies found by their name in their system at detail 1 and at 2. |
| `detail-lone` | 0 |  | Solid bodies found at detail 1 or at 2 but not at both. |
| `detail-heat` | 46 | 3 576 `detail-bodies` | Those whose heat differs by more than 5 K between detail 1 and 2. |
| `detail-class` | 9 | 3 576 `detail-bodies` | Those of another class at detail 2 than at 1. |
| `detail-life` | 1 | 3 576 `detail-bodies` | Those that hold life at detail 1 or at 2 but not at both. |
| `detail-oxygen` | 0 | 3 576 `detail-bodies` | Those whose oxygen differs by more than a factor of 2 between detail 1 and 2, less than 0.01 bar counting as that. |
| `detail-unsettled` | 35 | 3 576 `detail-bodies` | Those whose heat at detail 4 is more than 5 K from that at 2 and further from it than 0.5 of the gap between 1 and 2, or whose class at 4 is not that at 2, or that are not found at 4. |

Turns: the past each solid body of the first 200 systems keeps (`vent.past`), at each detail above, read step by step (issue #530). A body counts once in a row. Those of the turned rows and of the spikes for another cause are named below with the steps that put them there, the first shown with its neighbours. `docs/held.json` in `packages/nature` holds the counts of turns, of spikes for another cause and of issue #45 above; a count over the one held fails the census.

| Row | Number | What is counted |
| --- | ---: | --- |
| `detail-turned-1` | 2 | Bodies whose state of a step, laid, frozen through, flooded or open, differs from both its neighbours at two steps in a row, at detail 1. |
| `detail-spiked-other-1` | 54 | Bodies with a step after 10 million years more than 10 K from both its neighbours the same way, for another cause, at detail 1. |
| `detail-spiked-star-1` | 38 | Bodies with a step after 10 million years more than 10 K from both its neighbours the same way, where the light of the step stands more than a tenth from a neighbour's, at detail 1. |
| `detail-spiked-impact-1` | 4 | Bodies with a step after 10 million years more than 10 K from both its neighbours the same way, on the step where its record of impacts begins, at detail 1. |
| `detail-turned-2` | 2 | Bodies whose state of a step, laid, frozen through, flooded or open, differs from both its neighbours at two steps in a row, at detail 2. |
| `detail-spiked-other-2` | 56 | Bodies with a step after 10 million years more than 10 K from both its neighbours the same way, for another cause, at detail 2. |
| `detail-spiked-star-2` | 27 | Bodies with a step after 10 million years more than 10 K from both its neighbours the same way, where the light of the step stands more than a tenth from a neighbour's, at detail 2. |
| `detail-spiked-impact-2` | 9 | Bodies with a step after 10 million years more than 10 K from both its neighbours the same way, on the step where its record of impacts begins, at detail 2. |
| `detail-turned-4` | 3 | Bodies whose state of a step, laid, frozen through, flooded or open, differs from both its neighbours at two steps in a row, at detail 4. |
| `detail-spiked-other-4` | 55 | Bodies with a step after 10 million years more than 10 K from both its neighbours the same way, for another cause, at detail 4. |
| `detail-spiked-star-4` | 23 | Bodies with a step after 10 million years more than 10 K from both its neighbours the same way, where the light of the step stands more than a tenth from a neighbour's, at detail 4. |
| `detail-spiked-impact-4` | 11 | Bodies with a step after 10 million years more than 10 K from both its neighbours the same way, on the step where its record of impacts begins, at detail 4. |

- `detail-turned-1`: seed 80 Motul, frozen sea world: 1 from 1199 Myr, bare / laid+through+flooded / bare / laid+through+flooded
- `detail-turned-1`: seed 125 Viran, snowball world: 53 from 372 Myr, bare / laid+flooded / laid+through+flooded / laid+flooded
- `detail-spiked-other-1`: seed 11 Hatuon, snowball world: 2 from 1435 Myr, 1528 / 67 / 83 K
- `detail-spiked-other-1`: seed 20 Arraon, barren world: 1 from 10.8 Myr, 1059 / 607 / 637 K
- `detail-spiked-other-1`: seed 32 Momis, oxygen world: 1 from 4217 Myr, 1748 / 1579 / 1590 K
- `detail-spiked-other-1`: seed 34 Noliis, ice world: 1 from 133 Myr, 55 / 73 / 60 K
- `detail-spiked-other-1`: seed 34 Noshas, ice world: 2 from 56.2 Myr, 210 / 199 / 213 K
- `detail-spiked-other-1`: seed 35 Vilil, barren world: 1 from 1334 Myr, 1748 / 1859 / 373 K
- `detail-spiked-other-1`: seed 37 Kemion, snowball world: 1 from 787 Myr, 640 / 708 / 642 K
- `detail-spiked-other-1`: seed 37 Rituis, steam world: 4 from 379 Myr, 251 / 261 / 242 K
- `detail-spiked-other-1`: seed 37 Sun, carbon dioxide world: 1 from 786 Myr, 644 / 1773 / 645 K
- `detail-spiked-other-1`: seed 37 Vishax, frozen sea world: 1 from 787 Myr, 646 / 1504 / 604 K
- `detail-spiked-other-1`: seed 43 Novea, barren world: 1 from 30.5 Myr, 1896 / 402 / 420 K
- `detail-spiked-other-1`: seed 52 Tadois, snowball world: 1 from 29.5 Myr, 418 / 356 / 400 K
- `detail-spiked-other-1`: seed 53 Zemith, barren world: 1 from 178 Myr, 1571 / 536 / 549 K
- `detail-spiked-other-1`: seed 60 Tarais, snowball world: 1 from 2753 Myr, 2076 / 106 / 116 K
- `detail-spiked-other-1`: seed 79 Norath, snowball world: 1 from 1663 Myr, 1500 / 49 / 59 K
- `detail-spiked-other-1`: seed 80 Motul, frozen sea world: 2 from 1199 Myr, 153 / 140 / 153 K
- `detail-spiked-other-1`: seed 91 Haral, snowball world: 1 from 6326 Myr, 1498 / 38 / 51 K
- `detail-spiked-other-1`: seed 91 Kedom, barren world: 1 from 1778 Myr, 813 / 875 / 743 K
- `detail-spiked-other-1`: seed 91 Ker, oxygen world: 1 from 5623 Myr, 1612 / 1626 / 1580 K
- `detail-spiked-other-1`: seed 92 Halion, steam world: 1 from 495 Myr, 1378 / 1418 / 1399 K
- `detail-spiked-other-1`: seed 92 Hanoth, snowball world: 1 from 272 Myr, 264 / 320 / 281 K
- `detail-spiked-other-1`: seed 92 Oltua, ocean world: 2 from 239 Myr, 273 / 259 / 281 K
- `detail-spiked-other-1`: seed 92 Rinox, living world: 1 from 136 Myr, 203 / 351 / 304 K
- `detail-spiked-other-1`: seed 92 Sul, frozen sea world: 1 from 277 Myr, 267 / 317 / 286 K
- `detail-spiked-other-1`: seed 92 Suveth, steam world: 2 from 473 Myr, 1630 / 1482 / 1508 K
- `detail-spiked-other-1`: seed 92 Vidor, desert world: 3 from 477 Myr, 468 / 493 / 482 K
- `detail-spiked-other-1`: seed 92 Virar, carbon dioxide world: 1 from 237 Myr, 1540 / 1564 / 1424 K
- `detail-spiked-other-1`: seed 92 Vishais, carbon dioxide world: 1 from 56.2 Myr, 1548 / 1711 / 1524 K
- `detail-spiked-other-1`: seed 101 Keran, snowball world: 1 from 233 Myr, 422 / 268 / 284 K
- `detail-spiked-other-1`: seed 105 Nonoth, living world: 1 from 40.4 Myr, 174 / 198 / 178 K
- `detail-spiked-other-1`: seed 108 Motuis, desert world: 2 from 397 Myr, 237 / 294 / 269 K
- `detail-spiked-other-1`: seed 108 Vishas, desert world: 2 from 189 Myr, 197 / 318 / 285 K
- `detail-spiked-other-1`: seed 117 Novex, barren world: 1 from 750 Myr, 1840 / 1883 / 1420 K
- `detail-spiked-other-1`: seed 118 Nodor, oxygen world: 2 from 750 Myr, 1032 / 747 / 759 K
- `detail-spiked-other-1`: seed 121 Eldois, oxygen world: 1 from 178 Myr, 1784 / 1768 / 1778 K
- `detail-spiked-other-1`: seed 121 Molir, desert world: 2 from 20.7 Myr, 555 / 679 / 649 K
- `detail-spiked-other-1`: seed 121 Rix, ocean world: 1 from 20.7 Myr, 302 / 367 / 323 K
- `detail-spiked-other-1`: seed 124 Kelia, snowball world: 1 from 125 Myr, 206 / 224 / 213 K
- `detail-spiked-other-1`: seed 124 Zelin, living world: 1 from 119 Myr, 258 / 282 / 269 K
- `detail-spiked-other-1`: seed 125 Arraa, snowball world: 3 from 84.9 Myr, 248 / 278 / 255 K
- `detail-spiked-other-1`: seed 125 Eltua, barren world: 1 from 28.4 Myr, 314 / 341 / 330 K
- `detail-spiked-other-1`: seed 125 Moon, barren world: 2 from 27.2 Myr, 343 / 354 / 343 K
- `detail-spiked-other-1`: seed 125 Sututh, ice world: 1 from 207 Myr, 405 / 391 / 404 K
- `detail-spiked-other-1`: seed 125 Viran, snowball world: 46 from 372 Myr, 95 / 131 / 92 K
- `detail-spiked-other-1`: seed 130 Keshais, barren world: 1 from 466 Myr, 1480 / 1511 / 383 K
- `detail-spiked-other-1`: seed 139 Sulith, living world: 1 from 6327 Myr, 283 / 297 / 272 K
- `detail-spiked-other-1`: seed 157 Zeras, barren world: 1 from 562 Myr, 1801 / 1828 / 1791 K
- `detail-spiked-other-1`: seed 158 Kelin, living world: 1 from 106 Myr, 203 / 314 / 292 K
- `detail-spiked-other-1`: seed 158 Tamix, steam world: 3 from 42.2 Myr, 1672 / 1742 / 1661 K
- `detail-spiked-other-1`: seed 165 Olves, steam world: 1 from 316 Myr, 1860 / 1848 / 1859 K
- `detail-spiked-other-1`: seed 173 Kedor, oxygen world: 1 from 1334 Myr, 1986 / 2013 / 1996 K
- `detail-spiked-other-1`: seed 174 Zeram, snowball world: 2 from 282 Myr, 1560 / 74 / 89 K
- `detail-spiked-other-1`: seed 176 Suth, oxygen world: 2 from 562 Myr, 1643 / 1655 / 1606 K
- `detail-spiked-other-1`: seed 191 Keras, oxygen world: 1 from 3162 Myr, 1554 / 1416 / 1452 K
- `detail-turned-2`: seed 80 Motul, frozen sea world: 11 from 1060 Myr, bare / laid+through+flooded / bare / laid+through+flooded
- `detail-turned-2`: seed 125 Viran, snowball world: 53 from 372 Myr, bare / laid+flooded / laid+through+flooded / laid+flooded
- `detail-spiked-other-2`: seed 11 Hatuon, snowball world: 2 from 1435 Myr, 1528 / 67 / 83 K
- `detail-spiked-other-2`: seed 20 Arraa, barren world: 1 from 14.0 Myr, 670 / 660 / 670 K
- `detail-spiked-other-2`: seed 20 Arraon, barren world: 1 from 10.8 Myr, 1059 / 607 / 637 K
- `detail-spiked-other-2`: seed 20 Virax, barren world: 1 from 14.0 Myr, 836 / 823 / 836 K
- `detail-spiked-other-2`: seed 34 Taram, barren world: 2 from 13.0 Myr, 213 / 296 / 234 K
- `detail-spiked-other-2`: seed 35 Vilil, barren world: 2 from 1155 Myr, 1763 / 1700 / 1814 K
- `detail-spiked-other-2`: seed 37 Kemion, snowball world: 1 from 787 Myr, 640 / 708 / 642 K
- `detail-spiked-other-2`: seed 37 Rituis, steam world: 3 from 763 Myr, 335 / 646 / 317 K
- `detail-spiked-other-2`: seed 37 Sun, carbon dioxide world: 1 from 786 Myr, 644 / 1777 / 645 K
- `detail-spiked-other-2`: seed 37 Vishax, frozen sea world: 1 from 787 Myr, 646 / 1538 / 604 K
- `detail-spiked-other-2`: seed 43 Elrar, barren world: 1 from 75.0 Myr, 1963 / 517 / 528 K
- `detail-spiked-other-2`: seed 43 Novea, barren world: 2 from 27.4 Myr, 1869 / 1898 / 1624 K
- `detail-spiked-other-2`: seed 52 Tadois, snowball world: 1 from 29.5 Myr, 418 / 356 / 400 K
- `detail-spiked-other-2`: seed 60 Tarais, snowball world: 1 from 2753 Myr, 2076 / 106 / 116 K
- `detail-spiked-other-2`: seed 79 Norath, snowball world: 1 from 1663 Myr, 1500 / 49 / 59 K
- `detail-spiked-other-2`: seed 80 Motul, frozen sea world: 13 from 1060 Myr, 153 / 139 / 151 K
- `detail-spiked-other-2`: seed 91 Haral, snowball world: 1 from 6326 Myr, 1498 / 38 / 51 K
- `detail-spiked-other-2`: seed 91 Kedom, barren world: 1 from 1540 Myr, 809 / 895 / 874 K
- `detail-spiked-other-2`: seed 91 Ker, oxygen world: 2 from 6494 Myr, 1644 / 1589 / 1615 K
- `detail-spiked-other-2`: seed 92 Eldoth, carbon dioxide world: 1 from 205 Myr, 1480 / 1527 / 1487 K
- `detail-spiked-other-2`: seed 92 Hanoth, snowball world: 1 from 276 Myr, 268 / 334 / 289 K
- `detail-spiked-other-2`: seed 92 Oltua, ocean world: 2 from 239 Myr, 235 / 265 / 254 K
- `detail-spiked-other-2`: seed 92 Rinox, living world: 1 from 118 Myr, 203 / 340 / 314 K
- `detail-spiked-other-2`: seed 92 Sul, frozen sea world: 3 from 274 Myr, 267 / 318 / 278 K
- `detail-spiked-other-2`: seed 92 Suveth, steam world: 3 from 433 Myr, 1616 / 1629 / 1448 K
- `detail-spiked-other-2`: seed 92 Vidor, desert world: 3 from 477 Myr, 468 / 493 / 482 K
- `detail-spiked-other-2`: seed 92 Virar, carbon dioxide world: 1 from 237 Myr, 1540 / 1564 / 1520 K
- `detail-spiked-other-2`: seed 92 Vishais, carbon dioxide world: 1 from 48.7 Myr, 1548 / 1775 / 1732 K
- `detail-spiked-other-2`: seed 105 Nonoth, living world: 2 from 83.4 Myr, 265 / 296 / 285 K
- `detail-spiked-other-2`: seed 108 Motuis, desert world: 2 from 397 Myr, 237 / 294 / 269 K
- `detail-spiked-other-2`: seed 108 Surais, desert world: 1 from 794 Myr, 309 / 292 / 302 K
- `detail-spiked-other-2`: seed 108 Vishas, desert world: 2 from 186 Myr, 197 / 314 / 291 K
- `detail-spiked-other-2`: seed 115 Haveth, steam world: 1 from 11.0 Myr, 2480 / 2504 / 2493 K
- `detail-spiked-other-2`: seed 117 Novex, barren world: 2 from 487 Myr, 1847 / 1817 / 1838 K
- `detail-spiked-other-2`: seed 118 Nodor, oxygen world: 3 from 422 Myr, 1288 / 1314 / 1235 K
- `detail-spiked-other-2`: seed 121 Molir, barren world: 1 from 11.4 Myr, 1034 / 598 / 616 K
- `detail-spiked-other-2`: seed 121 Rix, ocean world: 1 from 15.4 Myr, 248 / 310 / 252 K
- `detail-spiked-other-2`: seed 124 Kelia, snowball world: 1 from 178 Myr, 232 / 248 / 216 K
- `detail-spiked-other-2`: seed 124 Zelin, living world: 1 from 119 Myr, 266 / 282 / 269 K
- `detail-spiked-other-2`: seed 125 Arraa, snowball world: 1 from 316 Myr, 413 / 646 / 377 K
- `detail-spiked-other-2`: seed 125 Moon, barren world: 1 from 231 Myr, 462 / 853 / 784 K
- `detail-spiked-other-2`: seed 125 Rion, desert world: 1 from 20.5 Myr, 304 / 348 / 294 K
- `detail-spiked-other-2`: seed 125 Sututh, ice world: 1 from 207 Myr, 405 / 391 / 404 K
- `detail-spiked-other-2`: seed 125 Viran, snowball world: 46 from 372 Myr, 95 / 131 / 92 K
- `detail-spiked-other-2`: seed 130 Keshais, barren world: 1 from 430 Myr, 1494 / 1545 / 380 K
- `detail-spiked-other-2`: seed 137 Elnol, steam world: 1 from 866 Myr, 2042 / 2030 / 2047 K
- `detail-spiked-other-2`: seed 139 Sulith, living world: 2 from 88.1 Myr, 1642 / 1612 / 1628 K
- `detail-spiked-other-2`: seed 144 Kelim, barren world: 3 from 365 Myr, 1292 / 1403 / 1334 K
- `detail-spiked-other-2`: seed 158 Kelin, living world: 1 from 89.9 Myr, 203 / 307 / 285 K
- `detail-spiked-other-2`: seed 163 Suram, oxygen world: 2 from 4870 Myr, 1959 / 1621 / 1640 K
- `detail-spiked-other-2`: seed 173 Arnos, barren world: 1 from 237 Myr, 1496 / 1485 / 1515 K
- `detail-spiked-other-2`: seed 174 Zeram, snowball world: 2 from 282 Myr, 1560 / 74 / 88 K
- `detail-spiked-other-2`: seed 176 Suth, oxygen world: 1 from 4217 Myr, 651 / 822 / 812 K
- `detail-spiked-other-2`: seed 191 Keras, oxygen world: 1 from 2738 Myr, 1481 / 1528 / 1412 K
- `detail-spiked-other-2`: seed 192 Vidor, barren world: 1 from 2054 Myr, 1463 / 1510 / 1387 K
- `detail-spiked-other-2`: seed 198 Kerath, ice world: 1 from 56.2 Myr, 179 / 189 / 178 K
- `detail-turned-4`: seed 34 Taram, barren world: 1 from 12.7 Myr, laid+flooded / bare / laid+flooded / bare
- `detail-turned-4`: seed 80 Motul, frozen sea world: 4 from 1130 Myr, laid+through+flooded / bare / laid+through+flooded / bare
- `detail-turned-4`: seed 125 Viran, snowball world: 55 from 372 Myr, bare / laid+flooded / laid+through+flooded / laid+flooded
- `detail-spiked-other-4`: seed 3 Sulia, barren world: 1 from 143 Myr, 1353 / 1380 / 298 K
- `detail-spiked-other-4`: seed 11 Hatuon, snowball world: 2 from 1435 Myr, 1528 / 67 / 83 K
- `detail-spiked-other-4`: seed 20 Arraon, barren world: 1 from 10.8 Myr, 1059 / 606 / 638 K
- `detail-spiked-other-4`: seed 35 Vilil, barren world: 1 from 1305 Myr, 1690 / 1754 / 373 K
- `detail-spiked-other-4`: seed 37 Kemion, snowball world: 1 from 787 Myr, 640 / 708 / 642 K
- `detail-spiked-other-4`: seed 37 Rituis, steam world: 3 from 763 Myr, 334 / 646 / 317 K
- `detail-spiked-other-4`: seed 37 Sun, carbon dioxide world: 1 from 786 Myr, 644 / 1779 / 645 K
- `detail-spiked-other-4`: seed 37 Vishax, frozen sea world: 1 from 787 Myr, 646 / 1548 / 604 K
- `detail-spiked-other-4`: seed 39 Nodor, barren world: 1 from 17.8 Myr, 329 / 354 / 333 K
- `detail-spiked-other-4`: seed 43 Elrar, barren world: 1 from 69.8 Myr, 1971 / 517 / 530 K
- `detail-spiked-other-4`: seed 43 Novea, barren world: 2 from 29.4 Myr, 1898 / 1914 / 1677 K
- `detail-spiked-other-4`: seed 46 Vilia, carbon dioxide world: 3 from 1433 Myr, 1630 / 1485 / 1515 K
- `detail-spiked-other-4`: seed 52 Tadois, snowball world: 1 from 29.4 Myr, 501 / 304 / 353 K
- `detail-spiked-other-4`: seed 55 Arvem, oxygen world: 1 from 1075 Myr, 1414 / 1428 / 1380 K
- `detail-spiked-other-4`: seed 60 Tarais, snowball world: 1 from 2753 Myr, 2076 / 106 / 116 K
- `detail-spiked-other-4`: seed 61 Rimia, barren world: 1 from 866 Myr, 1326 / 1438 / 1404 K
- `detail-spiked-other-4`: seed 66 Moras, carbon dioxide world: 3 from 10.7 Myr, 1601 / 611 / 626 K
- `detail-spiked-other-4`: seed 79 Norath, snowball world: 1 from 1663 Myr, 1500 / 49 / 59 K
- `detail-spiked-other-4`: seed 80 Motul, frozen sea world: 9 from 1100 Myr, 139 / 151 / 139 K
- `detail-spiked-other-4`: seed 80 Zetus, barren world: 1 from 931 Myr, 1614 / 1635 / 1621 K
- `detail-spiked-other-4`: seed 91 Haral, snowball world: 1 from 6326 Myr, 1498 / 38 / 51 K
- `detail-spiked-other-4`: seed 91 Kedom, oxygen world: 1 from 1655 Myr, 887 / 900 / 881 K
- `detail-spiked-other-4`: seed 91 Ker, oxygen world: 1 from 4870 Myr, 1625 / 1678 / 1660 K
- `detail-spiked-other-4`: seed 92 Eldoth, carbon dioxide world: 1 from 205 Myr, 1480 / 1527 / 1487 K
- `detail-spiked-other-4`: seed 92 Halion, steam world: 1 from 453 Myr, 1361 / 1435 / 1413 K
- `detail-spiked-other-4`: seed 92 Hanoth, snowball world: 1 from 273 Myr, 266 / 328 / 313 K
- `detail-spiked-other-4`: seed 92 Rinox, living world: 1 from 117 Myr, 203 / 341 / 316 K
- `detail-spiked-other-4`: seed 92 Sul, frozen sea world: 1 from 275 Myr, 271 / 339 / 307 K
- `detail-spiked-other-4`: seed 92 Suveth, steam world: 3 from 392 Myr, 1749 / 1762 / 1648 K
- `detail-spiked-other-4`: seed 92 Vidor, desert world: 2 from 477 Myr, 472 / 493 / 482 K
- `detail-spiked-other-4`: seed 92 Virar, carbon dioxide world: 1 from 255 Myr, 1564 / 1588 / 1517 K
- `detail-spiked-other-4`: seed 92 Vishais, carbon dioxide world: 1 from 48.7 Myr, 1694 / 1815 / 1768 K
- `detail-spiked-other-4`: seed 105 Nonoth, living world: 1 from 83.2 Myr, 266 / 296 / 285 K
- `detail-spiked-other-4`: seed 108 Motuis, desert world: 2 from 393 Myr, 237 / 288 / 276 K
- `detail-spiked-other-4`: seed 108 Surais, desert world: 1 from 794 Myr, 310 / 293 / 307 K
- `detail-spiked-other-4`: seed 108 Vishas, desert world: 1 from 815 Myr, 403 / 437 / 300 K
- `detail-spiked-other-4`: seed 118 Nodor, oxygen world: 2 from 392 Myr, 1288 / 1372 / 1341 K
- `detail-spiked-other-4`: seed 121 Molir, barren world: 1 from 11.4 Myr, 1034 / 598 / 620 K
- `detail-spiked-other-4`: seed 124 Zelin, living world: 1 from 119 Myr, 266 / 283 / 269 K
- `detail-spiked-other-4`: seed 125 Arraa, snowball world: 2 from 84.9 Myr, 265 / 278 / 256 K
- `detail-spiked-other-4`: seed 125 Eltua, barren world: 2 from 208 Myr, 468 / 955 / 709 K
- `detail-spiked-other-4`: seed 125 Moon, barren world: 1 from 232 Myr, 456 / 890 / 835 K
- `detail-spiked-other-4`: seed 125 Viran, snowball world: 47 from 372 Myr, 95 / 131 / 92 K
- `detail-spiked-other-4`: seed 139 Sulith, living world: 4 from 89.1 Myr, 1662 / 1650 / 1660 K
- `detail-spiked-other-4`: seed 144 Kelim, barren world: 2 from 365 Myr, 1292 / 1403 / 1353 K
- `detail-spiked-other-4`: seed 158 Kelin, living world: 1 from 82.5 Myr, 203 / 295 / 224 K
- `detail-spiked-other-4`: seed 158 Tamix, steam world: 2 from 29.4 Myr, 1672 / 1744 / 1705 K
- `detail-spiked-other-4`: seed 163 Suram, oxygen world: 1 from 4870 Myr, 1962 / 1625 / 1640 K
- `detail-spiked-other-4`: seed 167 Zemil, barren world: 1 from 100 Myr, 1498 / 1474 / 1485 K
- `detail-spiked-other-4`: seed 174 Zeram, snowball world: 2 from 282 Myr, 1560 / 74 / 88 K
- `detail-spiked-other-4`: seed 176 Suth, oxygen world: 2 from 422 Myr, 1585 / 1599 / 1589 K
- `detail-spiked-other-4`: seed 191 Keras, oxygen world: 1 from 2548 Myr, 1449 / 1536 / 1522 K
- `detail-spiked-other-4`: seed 191 Vivex, barren world: 1 from 392 Myr, 1353 / 1367 / 277 K
- `detail-spiked-other-4`: seed 192 Vidor, barren world: 1 from 2054 Myr, 1451 / 1515 / 1462 K
- `detail-spiked-other-4`: seed 198 Nom, carbon dioxide world: 1 from 17.8 Myr, 218 / 238 / 228 K

Unconverged: the systems in which each solver (`SOLVERS` in `src/solve.ts`) ran out of rounds before its tolerance, `rounds` without coming back to a round it had, in what the steps rest on that the past of a body shown keeps, by itself or by a body it was before a blow, at detail 1 for every system and at details 1, 2, 4 for the first 200. The row `number` is no solver: it counts the systems in which a value that is not a number was read, also in a step that was left, and stays 0. `rise-jump` closed round a jump of the climate itself, which no more rounds would meet. A result taken from a store carries the solvers that missed in it, so a system counts once however often it reads one. The count is a record: no answer reads it. A solver that seldom misses, any but `rounds`, `width`, `event`, `cold-trap`, `rime`, `rise`, `rise-jump`, is named below with the systems it missed in.

| Solver | detail 1, 1 500 systems | detail 1, first 200 | detail 2, first 200 | detail 4, first 200 |
| --- | ---: | ---: | ---: | ---: |
| `rounds` | 23 | 4 | 5 | 5 |
| `laying` | 1 | 1 | 1 | 2 |
| `leaving` | 0 | 0 | 0 | 0 |
| `width` | 11 | 2 | 3 | 3 |
| `walk-width` | 0 | 0 | 0 | 0 |
| `crossing` | 0 | 0 | 0 | 0 |
| `event` | 82 | 9 | 7 | 6 |
| `sending` | 0 | 0 | 0 | 0 |
| `root` | 0 | 0 | 0 | 1 |
| `relax` | 0 | 0 | 0 | 0 |
| `stirring` | 0 | 0 | 0 | 0 |
| `sharing` | 0 | 0 | 0 | 0 |
| `cold-trap` | 247 | 34 | 33 | 36 |
| `rime` | 565 | 63 | 64 | 64 |
| `rise` | 9 | 1 | 1 | 1 |
| `rise-jump` | 248 | 28 | 27 | 31 |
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
| `sea-heat` | 30 | 5 | 4 | 5 |
| `steps` | 2 | 0 | 0 | 0 |
| `heat-balance` | 0 | 0 | 0 | 0 |
| `wind` | 0 | 0 | 0 | 0 |
| `warmth` | 1 357 | 179 | 179 | 179 |
| `face` | 0 | 0 | 0 | 0 |
| `climate` | 0 | 0 | 0 | 0 |
| `outflow` | 6 | 3 | 3 | 3 |
| `envelope` | 0 | 0 | 0 | 0 |
| `held-carbon` | 44 | 6 | 8 | 2 |
| `held-turning` | 6 | 1 | 0 | 0 |
| `deck` | 0 | 0 | 0 | 0 |

- `laying`: seed 108 at detail 1
- `laying`: seed 108 at detail 2
- `laying`: seed 108 at detail 4
- `laying`: seed 139 at detail 4
- `root`: seed 80 at detail 4
- `fled-nitrogen`: seed 1238 at detail 1
- `sea-heat`: seed 11 at detail 4
- `sea-heat`: seed 52 at detail 1
- `sea-heat`: seed 52 at detail 2
- `sea-heat`: seed 69 at detail 1
- `sea-heat`: seed 69 at detail 4
- `sea-heat`: seed 92 at detail 1
- `sea-heat`: seed 92 at detail 2
- `sea-heat`: seed 92 at detail 4
- `sea-heat`: seed 108 at detail 2
- `sea-heat`: seed 125 at detail 1
- `sea-heat`: seed 125 at detail 2
- `sea-heat`: seed 125 at detail 4
- `sea-heat`: seed 139 at detail 1
- `sea-heat`: seed 139 at detail 4
- `sea-heat`: seed 235 at detail 1
- `sea-heat`: seed 236 at detail 1
- `sea-heat`: seed 288 at detail 1
- `sea-heat`: seed 289 at detail 1
- `sea-heat`: seed 347 at detail 1
- `sea-heat`: seed 421 at detail 1
- `sea-heat`: seed 486 at detail 1
- `sea-heat`: seed 518 at detail 1
- `sea-heat`: seed 710 at detail 1
- `sea-heat`: seed 732 at detail 1
- `sea-heat`: seed 747 at detail 1
- `sea-heat`: seed 755 at detail 1
- `sea-heat`: seed 769 at detail 1
- `sea-heat`: seed 1015 at detail 1
- `sea-heat`: seed 1145 at detail 1
- `sea-heat`: seed 1226 at detail 1
- `sea-heat`: seed 1228 at detail 1
- `sea-heat`: seed 1266 at detail 1
- `sea-heat`: seed 1314 at detail 1
- `sea-heat`: seed 1317 at detail 1
- `sea-heat`: seed 1343 at detail 1
- `sea-heat`: seed 1411 at detail 1
- `sea-heat`: seed 1451 at detail 1
- `sea-heat`: seed 1457 at detail 1
- `sea-heat`: seed 1467 at detail 1
- `steps`: seed 631 at detail 1
- `steps`: seed 1487 at detail 1
- `warmth`: seed 1 at detail 1
- `warmth`: seed 1 at detail 2
- `warmth`: seed 1 at detail 4
- `warmth`: seed 2 at detail 1
- `warmth`: seed 2 at detail 2
- `warmth`: seed 2 at detail 4
- `warmth`: seed 3 at detail 1
- `warmth`: seed 3 at detail 2
- `warmth`: seed 3 at detail 4
- `warmth`: seed 4 at detail 1
- `warmth`: seed 4 at detail 2
- `warmth`: seed 4 at detail 4
- `warmth`: seed 5 at detail 1
- `warmth`: seed 5 at detail 2
- `warmth`: seed 5 at detail 4
- `warmth`: seed 6 at detail 1
- `warmth`: seed 6 at detail 2
- `warmth`: seed 6 at detail 4
- `warmth`: seed 7 at detail 1
- `warmth`: seed 7 at detail 2
- `warmth`: seed 7 at detail 4
- `warmth`: seed 8 at detail 1
- `warmth`: seed 8 at detail 2
- `warmth`: seed 8 at detail 4
- `warmth`: seed 9 at detail 1
- `warmth`: seed 9 at detail 2
- `warmth`: seed 9 at detail 4
- `warmth`: seed 10 at detail 1
- `warmth`: seed 10 at detail 2
- `warmth`: seed 10 at detail 4
- `warmth`: seed 11 at detail 1
- `warmth`: seed 11 at detail 2
- `warmth`: seed 11 at detail 4
- `warmth`: seed 12 at detail 1
- `warmth`: seed 12 at detail 2
- `warmth`: seed 12 at detail 4
- `warmth`: seed 14 at detail 1
- `warmth`: seed 14 at detail 2
- `warmth`: seed 14 at detail 4
- `warmth`: seed 15 at detail 1
- `warmth`: seed 15 at detail 2
- `warmth`: seed 15 at detail 4
- `warmth`: seed 16 at detail 1
- `warmth`: seed 16 at detail 2
- `warmth`: seed 16 at detail 4
- `warmth`: seed 17 at detail 1
- `warmth`: seed 17 at detail 2
- `warmth`: seed 17 at detail 4
- `warmth`: seed 18 at detail 1
- `warmth`: seed 18 at detail 2
- `warmth`: seed 18 at detail 4
- `warmth`: seed 19 at detail 1
- `warmth`: seed 19 at detail 2
- `warmth`: seed 19 at detail 4
- `warmth`: seed 20 at detail 1
- `warmth`: seed 20 at detail 2
- `warmth`: seed 20 at detail 4
- `warmth`: seed 21 at detail 1
- `warmth`: seed 21 at detail 2
- `warmth`: seed 21 at detail 4
- `warmth`: seed 22 at detail 1
- `warmth`: seed 22 at detail 2
- `warmth`: seed 22 at detail 4
- `warmth`: seed 23 at detail 1
- `warmth`: seed 23 at detail 2
- `warmth`: seed 23 at detail 4
- `warmth`: seed 24 at detail 1
- `warmth`: seed 24 at detail 2
- `warmth`: seed 24 at detail 4
- `warmth`: seed 25 at detail 1
- `warmth`: seed 25 at detail 2
- `warmth`: seed 25 at detail 4
- `warmth`: seed 27 at detail 1
- `warmth`: seed 27 at detail 2
- `warmth`: seed 27 at detail 4
- `warmth`: seed 28 at detail 1
- `warmth`: seed 28 at detail 2
- `warmth`: seed 28 at detail 4
- `warmth`: seed 29 at detail 1
- `warmth`: seed 29 at detail 2
- `warmth`: seed 29 at detail 4
- `warmth`: seed 30 at detail 1
- `warmth`: seed 30 at detail 2
- `warmth`: seed 30 at detail 4
- `warmth`: seed 31 at detail 1
- `warmth`: seed 31 at detail 2
- `warmth`: seed 31 at detail 4
- `warmth`: seed 32 at detail 1
- `warmth`: seed 32 at detail 2
- `warmth`: seed 32 at detail 4
- `warmth`: seed 33 at detail 1
- `warmth`: seed 33 at detail 2
- `warmth`: seed 33 at detail 4
- `warmth`: seed 34 at detail 1
- `warmth`: seed 34 at detail 2
- `warmth`: seed 34 at detail 4
- `warmth`: seed 35 at detail 1
- `warmth`: seed 35 at detail 2
- `warmth`: seed 35 at detail 4
- `warmth`: seed 36 at detail 1
- `warmth`: seed 36 at detail 2
- `warmth`: seed 36 at detail 4
- `warmth`: seed 37 at detail 1
- `warmth`: seed 37 at detail 2
- `warmth`: seed 37 at detail 4
- `warmth`: seed 38 at detail 1
- `warmth`: seed 38 at detail 2
- `warmth`: seed 38 at detail 4
- `warmth`: seed 39 at detail 1
- `warmth`: seed 39 at detail 2
- `warmth`: seed 39 at detail 4
- `warmth`: seed 41 at detail 1
- `warmth`: seed 41 at detail 2
- `warmth`: seed 41 at detail 4
- `warmth`: seed 43 at detail 1
- `warmth`: seed 43 at detail 2
- `warmth`: seed 43 at detail 4
- `warmth`: seed 44 at detail 1
- `warmth`: seed 44 at detail 2
- `warmth`: seed 44 at detail 4
- `warmth`: seed 45 at detail 1
- `warmth`: seed 45 at detail 2
- `warmth`: seed 45 at detail 4
- `warmth`: seed 46 at detail 1
- `warmth`: seed 46 at detail 2
- `warmth`: seed 46 at detail 4
- `warmth`: seed 48 at detail 1
- `warmth`: seed 48 at detail 2
- `warmth`: seed 48 at detail 4
- `warmth`: seed 50 at detail 1
- `warmth`: seed 50 at detail 2
- `warmth`: seed 50 at detail 4
- `warmth`: seed 51 at detail 1
- `warmth`: seed 51 at detail 2
- `warmth`: seed 51 at detail 4
- `warmth`: seed 52 at detail 1
- `warmth`: seed 52 at detail 2
- `warmth`: seed 52 at detail 4
- `warmth`: seed 53 at detail 1
- `warmth`: seed 53 at detail 2
- `warmth`: seed 53 at detail 4
- `warmth`: seed 55 at detail 1
- `warmth`: seed 55 at detail 2
- `warmth`: seed 55 at detail 4
- `warmth`: seed 56 at detail 1
- `warmth`: seed 56 at detail 2
- `warmth`: seed 56 at detail 4
- `warmth`: seed 57 at detail 1
- `warmth`: seed 57 at detail 2
- `warmth`: seed 57 at detail 4
- `warmth`: seed 58 at detail 1
- `warmth`: seed 58 at detail 2
- `warmth`: seed 58 at detail 4
- `warmth`: seed 59 at detail 1
- `warmth`: seed 59 at detail 2
- `warmth`: seed 59 at detail 4
- `warmth`: seed 60 at detail 1
- `warmth`: seed 60 at detail 2
- `warmth`: seed 60 at detail 4
- `warmth`: seed 61 at detail 1
- `warmth`: seed 61 at detail 2
- `warmth`: seed 61 at detail 4
- `warmth`: seed 62 at detail 1
- `warmth`: seed 62 at detail 2
- `warmth`: seed 62 at detail 4
- `warmth`: seed 63 at detail 1
- `warmth`: seed 63 at detail 2
- `warmth`: seed 63 at detail 4
- `warmth`: seed 64 at detail 1
- `warmth`: seed 64 at detail 2
- `warmth`: seed 64 at detail 4
- `warmth`: seed 65 at detail 1
- `warmth`: seed 65 at detail 2
- `warmth`: seed 65 at detail 4
- `warmth`: seed 66 at detail 1
- `warmth`: seed 66 at detail 2
- `warmth`: seed 66 at detail 4
- `warmth`: seed 67 at detail 1
- `warmth`: seed 67 at detail 2
- `warmth`: seed 67 at detail 4
- `warmth`: seed 69 at detail 1
- `warmth`: seed 69 at detail 2
- `warmth`: seed 69 at detail 4
- `warmth`: seed 71 at detail 1
- `warmth`: seed 71 at detail 2
- `warmth`: seed 71 at detail 4
- `warmth`: seed 73 at detail 1
- `warmth`: seed 73 at detail 2
- `warmth`: seed 73 at detail 4
- `warmth`: seed 74 at detail 1
- `warmth`: seed 74 at detail 2
- `warmth`: seed 74 at detail 4
- `warmth`: seed 75 at detail 1
- `warmth`: seed 75 at detail 2
- `warmth`: seed 75 at detail 4
- `warmth`: seed 76 at detail 1
- `warmth`: seed 76 at detail 2
- `warmth`: seed 76 at detail 4
- `warmth`: seed 77 at detail 1
- `warmth`: seed 77 at detail 2
- `warmth`: seed 77 at detail 4
- `warmth`: seed 78 at detail 1
- `warmth`: seed 78 at detail 2
- `warmth`: seed 78 at detail 4
- `warmth`: seed 79 at detail 1
- `warmth`: seed 79 at detail 2
- `warmth`: seed 79 at detail 4
- `warmth`: seed 80 at detail 1
- `warmth`: seed 80 at detail 2
- `warmth`: seed 80 at detail 4
- `warmth`: seed 81 at detail 1
- `warmth`: seed 81 at detail 2
- `warmth`: seed 81 at detail 4
- `warmth`: seed 82 at detail 1
- `warmth`: seed 82 at detail 2
- `warmth`: seed 82 at detail 4
- `warmth`: seed 83 at detail 1
- `warmth`: seed 83 at detail 2
- `warmth`: seed 83 at detail 4
- `warmth`: seed 84 at detail 1
- `warmth`: seed 84 at detail 2
- `warmth`: seed 84 at detail 4
- `warmth`: seed 85 at detail 1
- `warmth`: seed 85 at detail 2
- `warmth`: seed 85 at detail 4
- `warmth`: seed 86 at detail 1
- `warmth`: seed 86 at detail 2
- `warmth`: seed 86 at detail 4
- `warmth`: seed 87 at detail 1
- `warmth`: seed 87 at detail 2
- `warmth`: seed 87 at detail 4
- `warmth`: seed 88 at detail 1
- `warmth`: seed 88 at detail 2
- `warmth`: seed 88 at detail 4
- `warmth`: seed 89 at detail 1
- `warmth`: seed 89 at detail 2
- `warmth`: seed 89 at detail 4
- `warmth`: seed 90 at detail 1
- `warmth`: seed 90 at detail 2
- `warmth`: seed 90 at detail 4
- `warmth`: seed 91 at detail 1
- `warmth`: seed 91 at detail 2
- `warmth`: seed 91 at detail 4
- `warmth`: seed 93 at detail 1
- `warmth`: seed 93 at detail 2
- `warmth`: seed 93 at detail 4
- `warmth`: seed 94 at detail 1
- `warmth`: seed 94 at detail 2
- `warmth`: seed 94 at detail 4
- `warmth`: seed 95 at detail 1
- `warmth`: seed 95 at detail 2
- `warmth`: seed 95 at detail 4
- `warmth`: seed 96 at detail 1
- `warmth`: seed 96 at detail 2
- `warmth`: seed 96 at detail 4
- `warmth`: seed 98 at detail 1
- `warmth`: seed 98 at detail 2
- `warmth`: seed 98 at detail 4
- `warmth`: seed 99 at detail 1
- `warmth`: seed 99 at detail 2
- `warmth`: seed 99 at detail 4
- `warmth`: seed 100 at detail 1
- `warmth`: seed 100 at detail 2
- `warmth`: seed 100 at detail 4
- `warmth`: seed 101 at detail 1
- `warmth`: seed 101 at detail 2
- `warmth`: seed 101 at detail 4
- `warmth`: seed 103 at detail 1
- `warmth`: seed 103 at detail 2
- `warmth`: seed 103 at detail 4
- `warmth`: seed 104 at detail 1
- `warmth`: seed 104 at detail 2
- `warmth`: seed 104 at detail 4
- `warmth`: seed 105 at detail 1
- `warmth`: seed 105 at detail 2
- `warmth`: seed 105 at detail 4
- `warmth`: seed 106 at detail 1
- `warmth`: seed 106 at detail 2
- `warmth`: seed 106 at detail 4
- `warmth`: seed 107 at detail 1
- `warmth`: seed 107 at detail 2
- `warmth`: seed 107 at detail 4
- `warmth`: seed 109 at detail 1
- `warmth`: seed 109 at detail 2
- `warmth`: seed 109 at detail 4
- `warmth`: seed 110 at detail 1
- `warmth`: seed 110 at detail 2
- `warmth`: seed 110 at detail 4
- `warmth`: seed 111 at detail 1
- `warmth`: seed 111 at detail 2
- `warmth`: seed 111 at detail 4
- `warmth`: seed 112 at detail 1
- `warmth`: seed 112 at detail 2
- `warmth`: seed 112 at detail 4
- `warmth`: seed 113 at detail 1
- `warmth`: seed 113 at detail 2
- `warmth`: seed 113 at detail 4
- `warmth`: seed 114 at detail 1
- `warmth`: seed 114 at detail 2
- `warmth`: seed 114 at detail 4
- `warmth`: seed 115 at detail 1
- `warmth`: seed 115 at detail 2
- `warmth`: seed 115 at detail 4
- `warmth`: seed 117 at detail 1
- `warmth`: seed 117 at detail 2
- `warmth`: seed 117 at detail 4
- `warmth`: seed 118 at detail 1
- `warmth`: seed 118 at detail 2
- `warmth`: seed 118 at detail 4
- `warmth`: seed 119 at detail 1
- `warmth`: seed 119 at detail 2
- `warmth`: seed 119 at detail 4
- `warmth`: seed 120 at detail 1
- `warmth`: seed 120 at detail 2
- `warmth`: seed 120 at detail 4
- `warmth`: seed 121 at detail 1
- `warmth`: seed 121 at detail 2
- `warmth`: seed 121 at detail 4
- `warmth`: seed 122 at detail 1
- `warmth`: seed 122 at detail 2
- `warmth`: seed 122 at detail 4
- `warmth`: seed 123 at detail 1
- `warmth`: seed 123 at detail 2
- `warmth`: seed 123 at detail 4
- `warmth`: seed 124 at detail 1
- `warmth`: seed 124 at detail 2
- `warmth`: seed 124 at detail 4
- `warmth`: seed 125 at detail 1
- `warmth`: seed 125 at detail 2
- `warmth`: seed 125 at detail 4
- `warmth`: seed 126 at detail 1
- `warmth`: seed 126 at detail 2
- `warmth`: seed 126 at detail 4
- `warmth`: seed 128 at detail 1
- `warmth`: seed 128 at detail 2
- `warmth`: seed 128 at detail 4
- `warmth`: seed 129 at detail 1
- `warmth`: seed 129 at detail 2
- `warmth`: seed 129 at detail 4
- `warmth`: seed 130 at detail 1
- `warmth`: seed 130 at detail 2
- `warmth`: seed 130 at detail 4
- `warmth`: seed 131 at detail 1
- `warmth`: seed 131 at detail 2
- `warmth`: seed 131 at detail 4
- `warmth`: seed 132 at detail 1
- `warmth`: seed 132 at detail 2
- `warmth`: seed 132 at detail 4
- `warmth`: seed 133 at detail 1
- `warmth`: seed 133 at detail 2
- `warmth`: seed 133 at detail 4
- `warmth`: seed 134 at detail 1
- `warmth`: seed 134 at detail 2
- `warmth`: seed 134 at detail 4
- `warmth`: seed 136 at detail 1
- `warmth`: seed 136 at detail 2
- `warmth`: seed 136 at detail 4
- `warmth`: seed 137 at detail 1
- `warmth`: seed 137 at detail 2
- `warmth`: seed 137 at detail 4
- `warmth`: seed 138 at detail 1
- `warmth`: seed 138 at detail 2
- `warmth`: seed 138 at detail 4
- `warmth`: seed 139 at detail 1
- `warmth`: seed 139 at detail 2
- `warmth`: seed 139 at detail 4
- `warmth`: seed 140 at detail 1
- `warmth`: seed 140 at detail 2
- `warmth`: seed 140 at detail 4
- `warmth`: seed 141 at detail 1
- `warmth`: seed 141 at detail 2
- `warmth`: seed 141 at detail 4
- `warmth`: seed 142 at detail 1
- `warmth`: seed 142 at detail 2
- `warmth`: seed 142 at detail 4
- `warmth`: seed 143 at detail 1
- `warmth`: seed 143 at detail 2
- `warmth`: seed 143 at detail 4
- `warmth`: seed 144 at detail 1
- `warmth`: seed 144 at detail 2
- `warmth`: seed 144 at detail 4
- `warmth`: seed 145 at detail 1
- `warmth`: seed 145 at detail 2
- `warmth`: seed 145 at detail 4
- `warmth`: seed 146 at detail 1
- `warmth`: seed 146 at detail 2
- `warmth`: seed 146 at detail 4
- `warmth`: seed 147 at detail 1
- `warmth`: seed 147 at detail 2
- `warmth`: seed 147 at detail 4
- `warmth`: seed 148 at detail 1
- `warmth`: seed 148 at detail 2
- `warmth`: seed 148 at detail 4
- `warmth`: seed 149 at detail 1
- `warmth`: seed 149 at detail 2
- `warmth`: seed 149 at detail 4
- `warmth`: seed 150 at detail 1
- `warmth`: seed 150 at detail 2
- `warmth`: seed 150 at detail 4
- `warmth`: seed 151 at detail 1
- `warmth`: seed 151 at detail 2
- `warmth`: seed 151 at detail 4
- `warmth`: seed 152 at detail 1
- `warmth`: seed 152 at detail 2
- `warmth`: seed 152 at detail 4
- `warmth`: seed 153 at detail 1
- `warmth`: seed 153 at detail 2
- `warmth`: seed 153 at detail 4
- `warmth`: seed 154 at detail 1
- `warmth`: seed 154 at detail 2
- `warmth`: seed 154 at detail 4
- `warmth`: seed 155 at detail 1
- `warmth`: seed 155 at detail 2
- `warmth`: seed 155 at detail 4
- `warmth`: seed 156 at detail 1
- `warmth`: seed 156 at detail 2
- `warmth`: seed 156 at detail 4
- `warmth`: seed 157 at detail 1
- `warmth`: seed 157 at detail 2
- `warmth`: seed 157 at detail 4
- `warmth`: seed 158 at detail 1
- `warmth`: seed 158 at detail 2
- `warmth`: seed 158 at detail 4
- `warmth`: seed 159 at detail 1
- `warmth`: seed 159 at detail 2
- `warmth`: seed 159 at detail 4
- `warmth`: seed 160 at detail 1
- `warmth`: seed 160 at detail 2
- `warmth`: seed 160 at detail 4
- `warmth`: seed 161 at detail 1
- `warmth`: seed 161 at detail 2
- `warmth`: seed 161 at detail 4
- `warmth`: seed 162 at detail 1
- `warmth`: seed 162 at detail 2
- `warmth`: seed 162 at detail 4
- `warmth`: seed 163 at detail 1
- `warmth`: seed 163 at detail 2
- `warmth`: seed 163 at detail 4
- `warmth`: seed 164 at detail 1
- `warmth`: seed 164 at detail 2
- `warmth`: seed 164 at detail 4
- `warmth`: seed 165 at detail 1
- `warmth`: seed 165 at detail 2
- `warmth`: seed 165 at detail 4
- `warmth`: seed 166 at detail 1
- `warmth`: seed 166 at detail 2
- `warmth`: seed 166 at detail 4
- `warmth`: seed 167 at detail 1
- `warmth`: seed 167 at detail 2
- `warmth`: seed 167 at detail 4
- `warmth`: seed 168 at detail 1
- `warmth`: seed 168 at detail 2
- `warmth`: seed 168 at detail 4
- `warmth`: seed 169 at detail 1
- `warmth`: seed 169 at detail 2
- `warmth`: seed 169 at detail 4
- `warmth`: seed 170 at detail 1
- `warmth`: seed 170 at detail 2
- `warmth`: seed 170 at detail 4
- `warmth`: seed 171 at detail 1
- `warmth`: seed 171 at detail 2
- `warmth`: seed 171 at detail 4
- `warmth`: seed 173 at detail 1
- `warmth`: seed 173 at detail 2
- `warmth`: seed 173 at detail 4
- `warmth`: seed 174 at detail 1
- `warmth`: seed 174 at detail 2
- `warmth`: seed 174 at detail 4
- `warmth`: seed 175 at detail 1
- `warmth`: seed 175 at detail 2
- `warmth`: seed 175 at detail 4
- `warmth`: seed 176 at detail 1
- `warmth`: seed 176 at detail 2
- `warmth`: seed 176 at detail 4
- `warmth`: seed 177 at detail 1
- `warmth`: seed 177 at detail 2
- `warmth`: seed 177 at detail 4
- `warmth`: seed 178 at detail 1
- `warmth`: seed 178 at detail 2
- `warmth`: seed 178 at detail 4
- `warmth`: seed 179 at detail 1
- `warmth`: seed 179 at detail 2
- `warmth`: seed 179 at detail 4
- `warmth`: seed 180 at detail 1
- `warmth`: seed 180 at detail 2
- `warmth`: seed 180 at detail 4
- `warmth`: seed 181 at detail 1
- `warmth`: seed 181 at detail 2
- `warmth`: seed 181 at detail 4
- `warmth`: seed 182 at detail 1
- `warmth`: seed 182 at detail 2
- `warmth`: seed 182 at detail 4
- `warmth`: seed 183 at detail 1
- `warmth`: seed 183 at detail 2
- `warmth`: seed 183 at detail 4
- `warmth`: seed 184 at detail 1
- `warmth`: seed 184 at detail 2
- `warmth`: seed 184 at detail 4
- `warmth`: seed 186 at detail 1
- `warmth`: seed 186 at detail 2
- `warmth`: seed 186 at detail 4
- `warmth`: seed 187 at detail 1
- `warmth`: seed 187 at detail 2
- `warmth`: seed 187 at detail 4
- `warmth`: seed 188 at detail 1
- `warmth`: seed 188 at detail 2
- `warmth`: seed 188 at detail 4
- `warmth`: seed 189 at detail 1
- `warmth`: seed 189 at detail 2
- `warmth`: seed 189 at detail 4
- `warmth`: seed 190 at detail 1
- `warmth`: seed 190 at detail 2
- `warmth`: seed 190 at detail 4
- `warmth`: seed 191 at detail 1
- `warmth`: seed 191 at detail 2
- `warmth`: seed 191 at detail 4
- `warmth`: seed 192 at detail 1
- `warmth`: seed 192 at detail 2
- `warmth`: seed 192 at detail 4
- `warmth`: seed 193 at detail 1
- `warmth`: seed 193 at detail 2
- `warmth`: seed 193 at detail 4
- `warmth`: seed 195 at detail 1
- `warmth`: seed 195 at detail 2
- `warmth`: seed 195 at detail 4
- `warmth`: seed 196 at detail 1
- `warmth`: seed 196 at detail 2
- `warmth`: seed 196 at detail 4
- `warmth`: seed 197 at detail 1
- `warmth`: seed 197 at detail 2
- `warmth`: seed 197 at detail 4
- `warmth`: seed 199 at detail 1
- `warmth`: seed 199 at detail 2
- `warmth`: seed 199 at detail 4
- `warmth`: seed 200 at detail 1
- `warmth`: seed 200 at detail 2
- `warmth`: seed 200 at detail 4
- `warmth`: seed 201 at detail 1
- `warmth`: seed 203 at detail 1
- `warmth`: seed 204 at detail 1
- `warmth`: seed 205 at detail 1
- `warmth`: seed 206 at detail 1
- `warmth`: seed 207 at detail 1
- `warmth`: seed 208 at detail 1
- `warmth`: seed 209 at detail 1
- `warmth`: seed 210 at detail 1
- `warmth`: seed 211 at detail 1
- `warmth`: seed 212 at detail 1
- `warmth`: seed 213 at detail 1
- `warmth`: seed 214 at detail 1
- `warmth`: seed 215 at detail 1
- `warmth`: seed 216 at detail 1
- `warmth`: seed 219 at detail 1
- `warmth`: seed 220 at detail 1
- `warmth`: seed 221 at detail 1
- `warmth`: seed 223 at detail 1
- `warmth`: seed 224 at detail 1
- `warmth`: seed 225 at detail 1
- `warmth`: seed 226 at detail 1
- `warmth`: seed 227 at detail 1
- `warmth`: seed 228 at detail 1
- `warmth`: seed 229 at detail 1
- `warmth`: seed 230 at detail 1
- `warmth`: seed 231 at detail 1
- `warmth`: seed 232 at detail 1
- `warmth`: seed 233 at detail 1
- `warmth`: seed 234 at detail 1
- `warmth`: seed 236 at detail 1
- `warmth`: seed 237 at detail 1
- `warmth`: seed 238 at detail 1
- `warmth`: seed 239 at detail 1
- `warmth`: seed 240 at detail 1
- `warmth`: seed 241 at detail 1
- `warmth`: seed 242 at detail 1
- `warmth`: seed 243 at detail 1
- `warmth`: seed 245 at detail 1
- `warmth`: seed 246 at detail 1
- `warmth`: seed 247 at detail 1
- `warmth`: seed 248 at detail 1
- `warmth`: seed 249 at detail 1
- `warmth`: seed 250 at detail 1
- `warmth`: seed 251 at detail 1
- `warmth`: seed 252 at detail 1
- `warmth`: seed 253 at detail 1
- `warmth`: seed 255 at detail 1
- `warmth`: seed 256 at detail 1
- `warmth`: seed 257 at detail 1
- `warmth`: seed 258 at detail 1
- `warmth`: seed 259 at detail 1
- `warmth`: seed 260 at detail 1
- `warmth`: seed 261 at detail 1
- `warmth`: seed 262 at detail 1
- `warmth`: seed 263 at detail 1
- `warmth`: seed 265 at detail 1
- `warmth`: seed 266 at detail 1
- `warmth`: seed 267 at detail 1
- `warmth`: seed 268 at detail 1
- `warmth`: seed 269 at detail 1
- `warmth`: seed 270 at detail 1
- `warmth`: seed 271 at detail 1
- `warmth`: seed 272 at detail 1
- `warmth`: seed 273 at detail 1
- `warmth`: seed 274 at detail 1
- `warmth`: seed 275 at detail 1
- `warmth`: seed 276 at detail 1
- `warmth`: seed 277 at detail 1
- `warmth`: seed 278 at detail 1
- `warmth`: seed 279 at detail 1
- `warmth`: seed 280 at detail 1
- `warmth`: seed 281 at detail 1
- `warmth`: seed 282 at detail 1
- `warmth`: seed 284 at detail 1
- `warmth`: seed 285 at detail 1
- `warmth`: seed 287 at detail 1
- `warmth`: seed 288 at detail 1
- `warmth`: seed 289 at detail 1
- `warmth`: seed 290 at detail 1
- `warmth`: seed 291 at detail 1
- `warmth`: seed 292 at detail 1
- `warmth`: seed 293 at detail 1
- `warmth`: seed 295 at detail 1
- `warmth`: seed 297 at detail 1
- `warmth`: seed 298 at detail 1
- `warmth`: seed 299 at detail 1
- `warmth`: seed 300 at detail 1
- `warmth`: seed 302 at detail 1
- `warmth`: seed 303 at detail 1
- `warmth`: seed 305 at detail 1
- `warmth`: seed 306 at detail 1
- `warmth`: seed 307 at detail 1
- `warmth`: seed 308 at detail 1
- `warmth`: seed 309 at detail 1
- `warmth`: seed 310 at detail 1
- `warmth`: seed 311 at detail 1
- `warmth`: seed 312 at detail 1
- `warmth`: seed 313 at detail 1
- `warmth`: seed 314 at detail 1
- `warmth`: seed 316 at detail 1
- `warmth`: seed 317 at detail 1
- `warmth`: seed 318 at detail 1
- `warmth`: seed 319 at detail 1
- `warmth`: seed 320 at detail 1
- `warmth`: seed 321 at detail 1
- `warmth`: seed 322 at detail 1
- `warmth`: seed 323 at detail 1
- `warmth`: seed 324 at detail 1
- `warmth`: seed 325 at detail 1
- `warmth`: seed 326 at detail 1
- `warmth`: seed 327 at detail 1
- `warmth`: seed 328 at detail 1
- `warmth`: seed 329 at detail 1
- `warmth`: seed 330 at detail 1
- `warmth`: seed 331 at detail 1
- `warmth`: seed 332 at detail 1
- `warmth`: seed 333 at detail 1
- `warmth`: seed 334 at detail 1
- `warmth`: seed 335 at detail 1
- `warmth`: seed 336 at detail 1
- `warmth`: seed 337 at detail 1
- `warmth`: seed 338 at detail 1
- `warmth`: seed 339 at detail 1
- `warmth`: seed 340 at detail 1
- `warmth`: seed 341 at detail 1
- `warmth`: seed 342 at detail 1
- `warmth`: seed 343 at detail 1
- `warmth`: seed 344 at detail 1
- `warmth`: seed 345 at detail 1
- `warmth`: seed 347 at detail 1
- `warmth`: seed 348 at detail 1
- `warmth`: seed 350 at detail 1
- `warmth`: seed 351 at detail 1
- `warmth`: seed 353 at detail 1
- `warmth`: seed 354 at detail 1
- `warmth`: seed 355 at detail 1
- `warmth`: seed 356 at detail 1
- `warmth`: seed 357 at detail 1
- `warmth`: seed 358 at detail 1
- `warmth`: seed 359 at detail 1
- `warmth`: seed 360 at detail 1
- `warmth`: seed 361 at detail 1
- `warmth`: seed 362 at detail 1
- `warmth`: seed 363 at detail 1
- `warmth`: seed 364 at detail 1
- `warmth`: seed 365 at detail 1
- `warmth`: seed 366 at detail 1
- `warmth`: seed 367 at detail 1
- `warmth`: seed 368 at detail 1
- `warmth`: seed 369 at detail 1
- `warmth`: seed 370 at detail 1
- `warmth`: seed 371 at detail 1
- `warmth`: seed 372 at detail 1
- `warmth`: seed 373 at detail 1
- `warmth`: seed 375 at detail 1
- `warmth`: seed 376 at detail 1
- `warmth`: seed 377 at detail 1
- `warmth`: seed 378 at detail 1
- `warmth`: seed 379 at detail 1
- `warmth`: seed 380 at detail 1
- `warmth`: seed 381 at detail 1
- `warmth`: seed 383 at detail 1
- `warmth`: seed 384 at detail 1
- `warmth`: seed 385 at detail 1
- `warmth`: seed 386 at detail 1
- `warmth`: seed 388 at detail 1
- `warmth`: seed 389 at detail 1
- `warmth`: seed 391 at detail 1
- `warmth`: seed 392 at detail 1
- `warmth`: seed 393 at detail 1
- `warmth`: seed 394 at detail 1
- `warmth`: seed 395 at detail 1
- `warmth`: seed 396 at detail 1
- `warmth`: seed 397 at detail 1
- `warmth`: seed 398 at detail 1
- `warmth`: seed 399 at detail 1
- `warmth`: seed 400 at detail 1
- `warmth`: seed 401 at detail 1
- `warmth`: seed 402 at detail 1
- `warmth`: seed 403 at detail 1
- `warmth`: seed 404 at detail 1
- `warmth`: seed 405 at detail 1
- `warmth`: seed 406 at detail 1
- `warmth`: seed 407 at detail 1
- `warmth`: seed 408 at detail 1
- `warmth`: seed 409 at detail 1
- `warmth`: seed 411 at detail 1
- `warmth`: seed 412 at detail 1
- `warmth`: seed 414 at detail 1
- `warmth`: seed 415 at detail 1
- `warmth`: seed 416 at detail 1
- `warmth`: seed 417 at detail 1
- `warmth`: seed 419 at detail 1
- `warmth`: seed 420 at detail 1
- `warmth`: seed 421 at detail 1
- `warmth`: seed 422 at detail 1
- `warmth`: seed 423 at detail 1
- `warmth`: seed 424 at detail 1
- `warmth`: seed 425 at detail 1
- `warmth`: seed 426 at detail 1
- `warmth`: seed 427 at detail 1
- `warmth`: seed 428 at detail 1
- `warmth`: seed 429 at detail 1
- `warmth`: seed 430 at detail 1
- `warmth`: seed 432 at detail 1
- `warmth`: seed 433 at detail 1
- `warmth`: seed 434 at detail 1
- `warmth`: seed 435 at detail 1
- `warmth`: seed 436 at detail 1
- `warmth`: seed 437 at detail 1
- `warmth`: seed 438 at detail 1
- `warmth`: seed 439 at detail 1
- `warmth`: seed 440 at detail 1
- `warmth`: seed 441 at detail 1
- `warmth`: seed 442 at detail 1
- `warmth`: seed 443 at detail 1
- `warmth`: seed 444 at detail 1
- `warmth`: seed 445 at detail 1
- `warmth`: seed 446 at detail 1
- `warmth`: seed 447 at detail 1
- `warmth`: seed 448 at detail 1
- `warmth`: seed 449 at detail 1
- `warmth`: seed 450 at detail 1
- `warmth`: seed 451 at detail 1
- `warmth`: seed 452 at detail 1
- `warmth`: seed 453 at detail 1
- `warmth`: seed 454 at detail 1
- `warmth`: seed 455 at detail 1
- `warmth`: seed 456 at detail 1
- `warmth`: seed 458 at detail 1
- `warmth`: seed 459 at detail 1
- `warmth`: seed 460 at detail 1
- `warmth`: seed 461 at detail 1
- `warmth`: seed 463 at detail 1
- `warmth`: seed 464 at detail 1
- `warmth`: seed 466 at detail 1
- `warmth`: seed 467 at detail 1
- `warmth`: seed 469 at detail 1
- `warmth`: seed 470 at detail 1
- `warmth`: seed 471 at detail 1
- `warmth`: seed 472 at detail 1
- `warmth`: seed 473 at detail 1
- `warmth`: seed 474 at detail 1
- `warmth`: seed 476 at detail 1
- `warmth`: seed 477 at detail 1
- `warmth`: seed 478 at detail 1
- `warmth`: seed 479 at detail 1
- `warmth`: seed 480 at detail 1
- `warmth`: seed 481 at detail 1
- `warmth`: seed 482 at detail 1
- `warmth`: seed 484 at detail 1
- `warmth`: seed 485 at detail 1
- `warmth`: seed 486 at detail 1
- `warmth`: seed 488 at detail 1
- `warmth`: seed 489 at detail 1
- `warmth`: seed 490 at detail 1
- `warmth`: seed 491 at detail 1
- `warmth`: seed 492 at detail 1
- `warmth`: seed 493 at detail 1
- `warmth`: seed 494 at detail 1
- `warmth`: seed 495 at detail 1
- `warmth`: seed 496 at detail 1
- `warmth`: seed 497 at detail 1
- `warmth`: seed 498 at detail 1
- `warmth`: seed 499 at detail 1
- `warmth`: seed 500 at detail 1
- `warmth`: seed 501 at detail 1
- `warmth`: seed 502 at detail 1
- `warmth`: seed 503 at detail 1
- `warmth`: seed 504 at detail 1
- `warmth`: seed 505 at detail 1
- `warmth`: seed 506 at detail 1
- `warmth`: seed 507 at detail 1
- `warmth`: seed 508 at detail 1
- `warmth`: seed 510 at detail 1
- `warmth`: seed 511 at detail 1
- `warmth`: seed 512 at detail 1
- `warmth`: seed 513 at detail 1
- `warmth`: seed 514 at detail 1
- `warmth`: seed 515 at detail 1
- `warmth`: seed 517 at detail 1
- `warmth`: seed 518 at detail 1
- `warmth`: seed 519 at detail 1
- `warmth`: seed 520 at detail 1
- `warmth`: seed 521 at detail 1
- `warmth`: seed 522 at detail 1
- `warmth`: seed 523 at detail 1
- `warmth`: seed 524 at detail 1
- `warmth`: seed 525 at detail 1
- `warmth`: seed 526 at detail 1
- `warmth`: seed 527 at detail 1
- `warmth`: seed 528 at detail 1
- `warmth`: seed 529 at detail 1
- `warmth`: seed 530 at detail 1
- `warmth`: seed 531 at detail 1
- `warmth`: seed 532 at detail 1
- `warmth`: seed 533 at detail 1
- `warmth`: seed 534 at detail 1
- `warmth`: seed 535 at detail 1
- `warmth`: seed 536 at detail 1
- `warmth`: seed 537 at detail 1
- `warmth`: seed 538 at detail 1
- `warmth`: seed 539 at detail 1
- `warmth`: seed 541 at detail 1
- `warmth`: seed 542 at detail 1
- `warmth`: seed 543 at detail 1
- `warmth`: seed 544 at detail 1
- `warmth`: seed 545 at detail 1
- `warmth`: seed 546 at detail 1
- `warmth`: seed 547 at detail 1
- `warmth`: seed 548 at detail 1
- `warmth`: seed 549 at detail 1
- `warmth`: seed 550 at detail 1
- `warmth`: seed 552 at detail 1
- `warmth`: seed 553 at detail 1
- `warmth`: seed 554 at detail 1
- `warmth`: seed 555 at detail 1
- `warmth`: seed 556 at detail 1
- `warmth`: seed 557 at detail 1
- `warmth`: seed 559 at detail 1
- `warmth`: seed 560 at detail 1
- `warmth`: seed 561 at detail 1
- `warmth`: seed 562 at detail 1
- `warmth`: seed 563 at detail 1
- `warmth`: seed 564 at detail 1
- `warmth`: seed 565 at detail 1
- `warmth`: seed 566 at detail 1
- `warmth`: seed 567 at detail 1
- `warmth`: seed 568 at detail 1
- `warmth`: seed 569 at detail 1
- `warmth`: seed 570 at detail 1
- `warmth`: seed 571 at detail 1
- `warmth`: seed 572 at detail 1
- `warmth`: seed 573 at detail 1
- `warmth`: seed 574 at detail 1
- `warmth`: seed 575 at detail 1
- `warmth`: seed 576 at detail 1
- `warmth`: seed 577 at detail 1
- `warmth`: seed 578 at detail 1
- `warmth`: seed 579 at detail 1
- `warmth`: seed 580 at detail 1
- `warmth`: seed 581 at detail 1
- `warmth`: seed 582 at detail 1
- `warmth`: seed 583 at detail 1
- `warmth`: seed 584 at detail 1
- `warmth`: seed 585 at detail 1
- `warmth`: seed 586 at detail 1
- `warmth`: seed 587 at detail 1
- `warmth`: seed 588 at detail 1
- `warmth`: seed 590 at detail 1
- `warmth`: seed 591 at detail 1
- `warmth`: seed 592 at detail 1
- `warmth`: seed 593 at detail 1
- `warmth`: seed 594 at detail 1
- `warmth`: seed 595 at detail 1
- `warmth`: seed 597 at detail 1
- `warmth`: seed 598 at detail 1
- `warmth`: seed 600 at detail 1
- `warmth`: seed 601 at detail 1
- `warmth`: seed 602 at detail 1
- `warmth`: seed 603 at detail 1
- `warmth`: seed 604 at detail 1
- `warmth`: seed 605 at detail 1
- `warmth`: seed 606 at detail 1
- `warmth`: seed 607 at detail 1
- `warmth`: seed 608 at detail 1
- `warmth`: seed 609 at detail 1
- `warmth`: seed 610 at detail 1
- `warmth`: seed 611 at detail 1
- `warmth`: seed 612 at detail 1
- `warmth`: seed 613 at detail 1
- `warmth`: seed 614 at detail 1
- `warmth`: seed 615 at detail 1
- `warmth`: seed 616 at detail 1
- `warmth`: seed 617 at detail 1
- `warmth`: seed 618 at detail 1
- `warmth`: seed 619 at detail 1
- `warmth`: seed 620 at detail 1
- `warmth`: seed 621 at detail 1
- `warmth`: seed 622 at detail 1
- `warmth`: seed 623 at detail 1
- `warmth`: seed 624 at detail 1
- `warmth`: seed 625 at detail 1
- `warmth`: seed 626 at detail 1
- `warmth`: seed 627 at detail 1
- `warmth`: seed 628 at detail 1
- `warmth`: seed 629 at detail 1
- `warmth`: seed 630 at detail 1
- `warmth`: seed 631 at detail 1
- `warmth`: seed 633 at detail 1
- `warmth`: seed 634 at detail 1
- `warmth`: seed 635 at detail 1
- `warmth`: seed 636 at detail 1
- `warmth`: seed 637 at detail 1
- `warmth`: seed 638 at detail 1
- `warmth`: seed 639 at detail 1
- `warmth`: seed 640 at detail 1
- `warmth`: seed 641 at detail 1
- `warmth`: seed 642 at detail 1
- `warmth`: seed 643 at detail 1
- `warmth`: seed 644 at detail 1
- `warmth`: seed 645 at detail 1
- `warmth`: seed 646 at detail 1
- `warmth`: seed 647 at detail 1
- `warmth`: seed 648 at detail 1
- `warmth`: seed 649 at detail 1
- `warmth`: seed 650 at detail 1
- `warmth`: seed 651 at detail 1
- `warmth`: seed 652 at detail 1
- `warmth`: seed 653 at detail 1
- `warmth`: seed 656 at detail 1
- `warmth`: seed 657 at detail 1
- `warmth`: seed 658 at detail 1
- `warmth`: seed 659 at detail 1
- `warmth`: seed 661 at detail 1
- `warmth`: seed 662 at detail 1
- `warmth`: seed 663 at detail 1
- `warmth`: seed 664 at detail 1
- `warmth`: seed 665 at detail 1
- `warmth`: seed 667 at detail 1
- `warmth`: seed 668 at detail 1
- `warmth`: seed 669 at detail 1
- `warmth`: seed 670 at detail 1
- `warmth`: seed 672 at detail 1
- `warmth`: seed 674 at detail 1
- `warmth`: seed 675 at detail 1
- `warmth`: seed 676 at detail 1
- `warmth`: seed 677 at detail 1
- `warmth`: seed 679 at detail 1
- `warmth`: seed 680 at detail 1
- `warmth`: seed 681 at detail 1
- `warmth`: seed 682 at detail 1
- `warmth`: seed 684 at detail 1
- `warmth`: seed 685 at detail 1
- `warmth`: seed 686 at detail 1
- `warmth`: seed 687 at detail 1
- `warmth`: seed 688 at detail 1
- `warmth`: seed 689 at detail 1
- `warmth`: seed 690 at detail 1
- `warmth`: seed 691 at detail 1
- `warmth`: seed 692 at detail 1
- `warmth`: seed 693 at detail 1
- `warmth`: seed 694 at detail 1
- `warmth`: seed 695 at detail 1
- `warmth`: seed 696 at detail 1
- `warmth`: seed 697 at detail 1
- `warmth`: seed 698 at detail 1
- `warmth`: seed 699 at detail 1
- `warmth`: seed 700 at detail 1
- `warmth`: seed 701 at detail 1
- `warmth`: seed 702 at detail 1
- `warmth`: seed 703 at detail 1
- `warmth`: seed 704 at detail 1
- `warmth`: seed 705 at detail 1
- `warmth`: seed 706 at detail 1
- `warmth`: seed 708 at detail 1
- `warmth`: seed 709 at detail 1
- `warmth`: seed 710 at detail 1
- `warmth`: seed 711 at detail 1
- `warmth`: seed 712 at detail 1
- `warmth`: seed 713 at detail 1
- `warmth`: seed 714 at detail 1
- `warmth`: seed 715 at detail 1
- `warmth`: seed 716 at detail 1
- `warmth`: seed 717 at detail 1
- `warmth`: seed 718 at detail 1
- `warmth`: seed 719 at detail 1
- `warmth`: seed 720 at detail 1
- `warmth`: seed 722 at detail 1
- `warmth`: seed 724 at detail 1
- `warmth`: seed 725 at detail 1
- `warmth`: seed 726 at detail 1
- `warmth`: seed 727 at detail 1
- `warmth`: seed 728 at detail 1
- `warmth`: seed 729 at detail 1
- `warmth`: seed 730 at detail 1
- `warmth`: seed 731 at detail 1
- `warmth`: seed 733 at detail 1
- `warmth`: seed 734 at detail 1
- `warmth`: seed 735 at detail 1
- `warmth`: seed 736 at detail 1
- `warmth`: seed 737 at detail 1
- `warmth`: seed 738 at detail 1
- `warmth`: seed 739 at detail 1
- `warmth`: seed 740 at detail 1
- `warmth`: seed 741 at detail 1
- `warmth`: seed 742 at detail 1
- `warmth`: seed 743 at detail 1
- `warmth`: seed 744 at detail 1
- `warmth`: seed 745 at detail 1
- `warmth`: seed 746 at detail 1
- `warmth`: seed 747 at detail 1
- `warmth`: seed 749 at detail 1
- `warmth`: seed 750 at detail 1
- `warmth`: seed 751 at detail 1
- `warmth`: seed 752 at detail 1
- `warmth`: seed 753 at detail 1
- `warmth`: seed 754 at detail 1
- `warmth`: seed 755 at detail 1
- `warmth`: seed 756 at detail 1
- `warmth`: seed 757 at detail 1
- `warmth`: seed 758 at detail 1
- `warmth`: seed 759 at detail 1
- `warmth`: seed 761 at detail 1
- `warmth`: seed 762 at detail 1
- `warmth`: seed 763 at detail 1
- `warmth`: seed 764 at detail 1
- `warmth`: seed 765 at detail 1
- `warmth`: seed 766 at detail 1
- `warmth`: seed 767 at detail 1
- `warmth`: seed 768 at detail 1
- `warmth`: seed 769 at detail 1
- `warmth`: seed 770 at detail 1
- `warmth`: seed 771 at detail 1
- `warmth`: seed 772 at detail 1
- `warmth`: seed 773 at detail 1
- `warmth`: seed 774 at detail 1
- `warmth`: seed 775 at detail 1
- `warmth`: seed 776 at detail 1
- `warmth`: seed 777 at detail 1
- `warmth`: seed 778 at detail 1
- `warmth`: seed 780 at detail 1
- `warmth`: seed 782 at detail 1
- `warmth`: seed 783 at detail 1
- `warmth`: seed 784 at detail 1
- `warmth`: seed 785 at detail 1
- `warmth`: seed 786 at detail 1
- `warmth`: seed 787 at detail 1
- `warmth`: seed 788 at detail 1
- `warmth`: seed 789 at detail 1
- `warmth`: seed 791 at detail 1
- `warmth`: seed 792 at detail 1
- `warmth`: seed 793 at detail 1
- `warmth`: seed 794 at detail 1
- `warmth`: seed 796 at detail 1
- `warmth`: seed 797 at detail 1
- `warmth`: seed 798 at detail 1
- `warmth`: seed 799 at detail 1
- `warmth`: seed 800 at detail 1
- `warmth`: seed 801 at detail 1
- `warmth`: seed 802 at detail 1
- `warmth`: seed 803 at detail 1
- `warmth`: seed 804 at detail 1
- `warmth`: seed 805 at detail 1
- `warmth`: seed 806 at detail 1
- `warmth`: seed 807 at detail 1
- `warmth`: seed 808 at detail 1
- `warmth`: seed 809 at detail 1
- `warmth`: seed 810 at detail 1
- `warmth`: seed 811 at detail 1
- `warmth`: seed 812 at detail 1
- `warmth`: seed 813 at detail 1
- `warmth`: seed 814 at detail 1
- `warmth`: seed 815 at detail 1
- `warmth`: seed 816 at detail 1
- `warmth`: seed 817 at detail 1
- `warmth`: seed 818 at detail 1
- `warmth`: seed 819 at detail 1
- `warmth`: seed 820 at detail 1
- `warmth`: seed 821 at detail 1
- `warmth`: seed 822 at detail 1
- `warmth`: seed 824 at detail 1
- `warmth`: seed 825 at detail 1
- `warmth`: seed 826 at detail 1
- `warmth`: seed 827 at detail 1
- `warmth`: seed 828 at detail 1
- `warmth`: seed 829 at detail 1
- `warmth`: seed 830 at detail 1
- `warmth`: seed 831 at detail 1
- `warmth`: seed 832 at detail 1
- `warmth`: seed 833 at detail 1
- `warmth`: seed 834 at detail 1
- `warmth`: seed 835 at detail 1
- `warmth`: seed 836 at detail 1
- `warmth`: seed 837 at detail 1
- `warmth`: seed 838 at detail 1
- `warmth`: seed 839 at detail 1
- `warmth`: seed 841 at detail 1
- `warmth`: seed 842 at detail 1
- `warmth`: seed 844 at detail 1
- `warmth`: seed 845 at detail 1
- `warmth`: seed 846 at detail 1
- `warmth`: seed 848 at detail 1
- `warmth`: seed 850 at detail 1
- `warmth`: seed 851 at detail 1
- `warmth`: seed 852 at detail 1
- `warmth`: seed 853 at detail 1
- `warmth`: seed 854 at detail 1
- `warmth`: seed 855 at detail 1
- `warmth`: seed 856 at detail 1
- `warmth`: seed 857 at detail 1
- `warmth`: seed 858 at detail 1
- `warmth`: seed 859 at detail 1
- `warmth`: seed 860 at detail 1
- `warmth`: seed 861 at detail 1
- `warmth`: seed 862 at detail 1
- `warmth`: seed 863 at detail 1
- `warmth`: seed 865 at detail 1
- `warmth`: seed 866 at detail 1
- `warmth`: seed 867 at detail 1
- `warmth`: seed 868 at detail 1
- `warmth`: seed 869 at detail 1
- `warmth`: seed 870 at detail 1
- `warmth`: seed 871 at detail 1
- `warmth`: seed 872 at detail 1
- `warmth`: seed 873 at detail 1
- `warmth`: seed 874 at detail 1
- `warmth`: seed 875 at detail 1
- `warmth`: seed 877 at detail 1
- `warmth`: seed 878 at detail 1
- `warmth`: seed 879 at detail 1
- `warmth`: seed 880 at detail 1
- `warmth`: seed 882 at detail 1
- `warmth`: seed 883 at detail 1
- `warmth`: seed 884 at detail 1
- `warmth`: seed 885 at detail 1
- `warmth`: seed 886 at detail 1
- `warmth`: seed 887 at detail 1
- `warmth`: seed 888 at detail 1
- `warmth`: seed 889 at detail 1
- `warmth`: seed 890 at detail 1
- `warmth`: seed 891 at detail 1
- `warmth`: seed 892 at detail 1
- `warmth`: seed 893 at detail 1
- `warmth`: seed 894 at detail 1
- `warmth`: seed 895 at detail 1
- `warmth`: seed 896 at detail 1
- `warmth`: seed 897 at detail 1
- `warmth`: seed 898 at detail 1
- `warmth`: seed 899 at detail 1
- `warmth`: seed 900 at detail 1
- `warmth`: seed 901 at detail 1
- `warmth`: seed 902 at detail 1
- `warmth`: seed 904 at detail 1
- `warmth`: seed 905 at detail 1
- `warmth`: seed 906 at detail 1
- `warmth`: seed 907 at detail 1
- `warmth`: seed 908 at detail 1
- `warmth`: seed 909 at detail 1
- `warmth`: seed 910 at detail 1
- `warmth`: seed 911 at detail 1
- `warmth`: seed 912 at detail 1
- `warmth`: seed 913 at detail 1
- `warmth`: seed 914 at detail 1
- `warmth`: seed 915 at detail 1
- `warmth`: seed 917 at detail 1
- `warmth`: seed 918 at detail 1
- `warmth`: seed 919 at detail 1
- `warmth`: seed 920 at detail 1
- `warmth`: seed 921 at detail 1
- `warmth`: seed 922 at detail 1
- `warmth`: seed 923 at detail 1
- `warmth`: seed 924 at detail 1
- `warmth`: seed 925 at detail 1
- `warmth`: seed 926 at detail 1
- `warmth`: seed 927 at detail 1
- `warmth`: seed 928 at detail 1
- `warmth`: seed 929 at detail 1
- `warmth`: seed 930 at detail 1
- `warmth`: seed 931 at detail 1
- `warmth`: seed 932 at detail 1
- `warmth`: seed 934 at detail 1
- `warmth`: seed 935 at detail 1
- `warmth`: seed 936 at detail 1
- `warmth`: seed 937 at detail 1
- `warmth`: seed 938 at detail 1
- `warmth`: seed 939 at detail 1
- `warmth`: seed 941 at detail 1
- `warmth`: seed 942 at detail 1
- `warmth`: seed 943 at detail 1
- `warmth`: seed 944 at detail 1
- `warmth`: seed 945 at detail 1
- `warmth`: seed 946 at detail 1
- `warmth`: seed 947 at detail 1
- `warmth`: seed 948 at detail 1
- `warmth`: seed 949 at detail 1
- `warmth`: seed 950 at detail 1
- `warmth`: seed 951 at detail 1
- `warmth`: seed 952 at detail 1
- `warmth`: seed 953 at detail 1
- `warmth`: seed 955 at detail 1
- `warmth`: seed 956 at detail 1
- `warmth`: seed 957 at detail 1
- `warmth`: seed 958 at detail 1
- `warmth`: seed 959 at detail 1
- `warmth`: seed 960 at detail 1
- `warmth`: seed 961 at detail 1
- `warmth`: seed 962 at detail 1
- `warmth`: seed 963 at detail 1
- `warmth`: seed 964 at detail 1
- `warmth`: seed 965 at detail 1
- `warmth`: seed 966 at detail 1
- `warmth`: seed 967 at detail 1
- `warmth`: seed 968 at detail 1
- `warmth`: seed 969 at detail 1
- `warmth`: seed 970 at detail 1
- `warmth`: seed 971 at detail 1
- `warmth`: seed 972 at detail 1
- `warmth`: seed 973 at detail 1
- `warmth`: seed 974 at detail 1
- `warmth`: seed 975 at detail 1
- `warmth`: seed 976 at detail 1
- `warmth`: seed 977 at detail 1
- `warmth`: seed 978 at detail 1
- `warmth`: seed 979 at detail 1
- `warmth`: seed 981 at detail 1
- `warmth`: seed 982 at detail 1
- `warmth`: seed 983 at detail 1
- `warmth`: seed 984 at detail 1
- `warmth`: seed 985 at detail 1
- `warmth`: seed 986 at detail 1
- `warmth`: seed 988 at detail 1
- `warmth`: seed 989 at detail 1
- `warmth`: seed 991 at detail 1
- `warmth`: seed 992 at detail 1
- `warmth`: seed 994 at detail 1
- `warmth`: seed 995 at detail 1
- `warmth`: seed 996 at detail 1
- `warmth`: seed 997 at detail 1
- `warmth`: seed 998 at detail 1
- `warmth`: seed 999 at detail 1
- `warmth`: seed 1001 at detail 1
- `warmth`: seed 1002 at detail 1
- `warmth`: seed 1003 at detail 1
- `warmth`: seed 1004 at detail 1
- `warmth`: seed 1005 at detail 1
- `warmth`: seed 1006 at detail 1
- `warmth`: seed 1007 at detail 1
- `warmth`: seed 1008 at detail 1
- `warmth`: seed 1009 at detail 1
- `warmth`: seed 1010 at detail 1
- `warmth`: seed 1011 at detail 1
- `warmth`: seed 1012 at detail 1
- `warmth`: seed 1013 at detail 1
- `warmth`: seed 1014 at detail 1
- `warmth`: seed 1015 at detail 1
- `warmth`: seed 1017 at detail 1
- `warmth`: seed 1018 at detail 1
- `warmth`: seed 1020 at detail 1
- `warmth`: seed 1022 at detail 1
- `warmth`: seed 1023 at detail 1
- `warmth`: seed 1024 at detail 1
- `warmth`: seed 1025 at detail 1
- `warmth`: seed 1026 at detail 1
- `warmth`: seed 1027 at detail 1
- `warmth`: seed 1029 at detail 1
- `warmth`: seed 1030 at detail 1
- `warmth`: seed 1031 at detail 1
- `warmth`: seed 1032 at detail 1
- `warmth`: seed 1033 at detail 1
- `warmth`: seed 1034 at detail 1
- `warmth`: seed 1035 at detail 1
- `warmth`: seed 1036 at detail 1
- `warmth`: seed 1037 at detail 1
- `warmth`: seed 1038 at detail 1
- `warmth`: seed 1039 at detail 1
- `warmth`: seed 1040 at detail 1
- `warmth`: seed 1041 at detail 1
- `warmth`: seed 1042 at detail 1
- `warmth`: seed 1043 at detail 1
- `warmth`: seed 1044 at detail 1
- `warmth`: seed 1045 at detail 1
- `warmth`: seed 1046 at detail 1
- `warmth`: seed 1047 at detail 1
- `warmth`: seed 1048 at detail 1
- `warmth`: seed 1049 at detail 1
- `warmth`: seed 1050 at detail 1
- `warmth`: seed 1051 at detail 1
- `warmth`: seed 1052 at detail 1
- `warmth`: seed 1054 at detail 1
- `warmth`: seed 1056 at detail 1
- `warmth`: seed 1058 at detail 1
- `warmth`: seed 1059 at detail 1
- `warmth`: seed 1060 at detail 1
- `warmth`: seed 1061 at detail 1
- `warmth`: seed 1062 at detail 1
- `warmth`: seed 1064 at detail 1
- `warmth`: seed 1065 at detail 1
- `warmth`: seed 1066 at detail 1
- `warmth`: seed 1067 at detail 1
- `warmth`: seed 1068 at detail 1
- `warmth`: seed 1070 at detail 1
- `warmth`: seed 1071 at detail 1
- `warmth`: seed 1072 at detail 1
- `warmth`: seed 1073 at detail 1
- `warmth`: seed 1074 at detail 1
- `warmth`: seed 1075 at detail 1
- `warmth`: seed 1076 at detail 1
- `warmth`: seed 1077 at detail 1
- `warmth`: seed 1079 at detail 1
- `warmth`: seed 1080 at detail 1
- `warmth`: seed 1081 at detail 1
- `warmth`: seed 1082 at detail 1
- `warmth`: seed 1083 at detail 1
- `warmth`: seed 1084 at detail 1
- `warmth`: seed 1085 at detail 1
- `warmth`: seed 1087 at detail 1
- `warmth`: seed 1088 at detail 1
- `warmth`: seed 1089 at detail 1
- `warmth`: seed 1090 at detail 1
- `warmth`: seed 1091 at detail 1
- `warmth`: seed 1092 at detail 1
- `warmth`: seed 1093 at detail 1
- `warmth`: seed 1094 at detail 1
- `warmth`: seed 1095 at detail 1
- `warmth`: seed 1096 at detail 1
- `warmth`: seed 1097 at detail 1
- `warmth`: seed 1099 at detail 1
- `warmth`: seed 1100 at detail 1
- `warmth`: seed 1101 at detail 1
- `warmth`: seed 1102 at detail 1
- `warmth`: seed 1103 at detail 1
- `warmth`: seed 1104 at detail 1
- `warmth`: seed 1105 at detail 1
- `warmth`: seed 1106 at detail 1
- `warmth`: seed 1107 at detail 1
- `warmth`: seed 1108 at detail 1
- `warmth`: seed 1109 at detail 1
- `warmth`: seed 1110 at detail 1
- `warmth`: seed 1112 at detail 1
- `warmth`: seed 1113 at detail 1
- `warmth`: seed 1114 at detail 1
- `warmth`: seed 1115 at detail 1
- `warmth`: seed 1116 at detail 1
- `warmth`: seed 1117 at detail 1
- `warmth`: seed 1118 at detail 1
- `warmth`: seed 1120 at detail 1
- `warmth`: seed 1121 at detail 1
- `warmth`: seed 1122 at detail 1
- `warmth`: seed 1123 at detail 1
- `warmth`: seed 1124 at detail 1
- `warmth`: seed 1125 at detail 1
- `warmth`: seed 1126 at detail 1
- `warmth`: seed 1127 at detail 1
- `warmth`: seed 1128 at detail 1
- `warmth`: seed 1130 at detail 1
- `warmth`: seed 1132 at detail 1
- `warmth`: seed 1133 at detail 1
- `warmth`: seed 1134 at detail 1
- `warmth`: seed 1136 at detail 1
- `warmth`: seed 1137 at detail 1
- `warmth`: seed 1138 at detail 1
- `warmth`: seed 1139 at detail 1
- `warmth`: seed 1140 at detail 1
- `warmth`: seed 1141 at detail 1
- `warmth`: seed 1142 at detail 1
- `warmth`: seed 1143 at detail 1
- `warmth`: seed 1144 at detail 1
- `warmth`: seed 1145 at detail 1
- `warmth`: seed 1146 at detail 1
- `warmth`: seed 1147 at detail 1
- `warmth`: seed 1148 at detail 1
- `warmth`: seed 1149 at detail 1
- `warmth`: seed 1150 at detail 1
- `warmth`: seed 1151 at detail 1
- `warmth`: seed 1152 at detail 1
- `warmth`: seed 1153 at detail 1
- `warmth`: seed 1154 at detail 1
- `warmth`: seed 1156 at detail 1
- `warmth`: seed 1157 at detail 1
- `warmth`: seed 1158 at detail 1
- `warmth`: seed 1159 at detail 1
- `warmth`: seed 1160 at detail 1
- `warmth`: seed 1161 at detail 1
- `warmth`: seed 1162 at detail 1
- `warmth`: seed 1164 at detail 1
- `warmth`: seed 1165 at detail 1
- `warmth`: seed 1166 at detail 1
- `warmth`: seed 1167 at detail 1
- `warmth`: seed 1168 at detail 1
- `warmth`: seed 1169 at detail 1
- `warmth`: seed 1170 at detail 1
- `warmth`: seed 1171 at detail 1
- `warmth`: seed 1172 at detail 1
- `warmth`: seed 1173 at detail 1
- `warmth`: seed 1174 at detail 1
- `warmth`: seed 1175 at detail 1
- `warmth`: seed 1176 at detail 1
- `warmth`: seed 1177 at detail 1
- `warmth`: seed 1178 at detail 1
- `warmth`: seed 1179 at detail 1
- `warmth`: seed 1180 at detail 1
- `warmth`: seed 1181 at detail 1
- `warmth`: seed 1182 at detail 1
- `warmth`: seed 1183 at detail 1
- `warmth`: seed 1184 at detail 1
- `warmth`: seed 1185 at detail 1
- `warmth`: seed 1186 at detail 1
- `warmth`: seed 1187 at detail 1
- `warmth`: seed 1188 at detail 1
- `warmth`: seed 1189 at detail 1
- `warmth`: seed 1190 at detail 1
- `warmth`: seed 1191 at detail 1
- `warmth`: seed 1192 at detail 1
- `warmth`: seed 1193 at detail 1
- `warmth`: seed 1194 at detail 1
- `warmth`: seed 1195 at detail 1
- `warmth`: seed 1197 at detail 1
- `warmth`: seed 1198 at detail 1
- `warmth`: seed 1199 at detail 1
- `warmth`: seed 1200 at detail 1
- `warmth`: seed 1201 at detail 1
- `warmth`: seed 1202 at detail 1
- `warmth`: seed 1203 at detail 1
- `warmth`: seed 1204 at detail 1
- `warmth`: seed 1205 at detail 1
- `warmth`: seed 1206 at detail 1
- `warmth`: seed 1207 at detail 1
- `warmth`: seed 1208 at detail 1
- `warmth`: seed 1209 at detail 1
- `warmth`: seed 1210 at detail 1
- `warmth`: seed 1211 at detail 1
- `warmth`: seed 1212 at detail 1
- `warmth`: seed 1213 at detail 1
- `warmth`: seed 1214 at detail 1
- `warmth`: seed 1216 at detail 1
- `warmth`: seed 1217 at detail 1
- `warmth`: seed 1218 at detail 1
- `warmth`: seed 1219 at detail 1
- `warmth`: seed 1220 at detail 1
- `warmth`: seed 1221 at detail 1
- `warmth`: seed 1223 at detail 1
- `warmth`: seed 1224 at detail 1
- `warmth`: seed 1225 at detail 1
- `warmth`: seed 1226 at detail 1
- `warmth`: seed 1228 at detail 1
- `warmth`: seed 1229 at detail 1
- `warmth`: seed 1230 at detail 1
- `warmth`: seed 1231 at detail 1
- `warmth`: seed 1232 at detail 1
- `warmth`: seed 1233 at detail 1
- `warmth`: seed 1234 at detail 1
- `warmth`: seed 1235 at detail 1
- `warmth`: seed 1236 at detail 1
- `warmth`: seed 1237 at detail 1
- `warmth`: seed 1238 at detail 1
- `warmth`: seed 1239 at detail 1
- `warmth`: seed 1240 at detail 1
- `warmth`: seed 1241 at detail 1
- `warmth`: seed 1242 at detail 1
- `warmth`: seed 1244 at detail 1
- `warmth`: seed 1245 at detail 1
- `warmth`: seed 1246 at detail 1
- `warmth`: seed 1247 at detail 1
- `warmth`: seed 1248 at detail 1
- `warmth`: seed 1250 at detail 1
- `warmth`: seed 1251 at detail 1
- `warmth`: seed 1252 at detail 1
- `warmth`: seed 1253 at detail 1
- `warmth`: seed 1254 at detail 1
- `warmth`: seed 1255 at detail 1
- `warmth`: seed 1256 at detail 1
- `warmth`: seed 1257 at detail 1
- `warmth`: seed 1258 at detail 1
- `warmth`: seed 1260 at detail 1
- `warmth`: seed 1261 at detail 1
- `warmth`: seed 1262 at detail 1
- `warmth`: seed 1263 at detail 1
- `warmth`: seed 1264 at detail 1
- `warmth`: seed 1265 at detail 1
- `warmth`: seed 1266 at detail 1
- `warmth`: seed 1267 at detail 1
- `warmth`: seed 1269 at detail 1
- `warmth`: seed 1270 at detail 1
- `warmth`: seed 1271 at detail 1
- `warmth`: seed 1272 at detail 1
- `warmth`: seed 1273 at detail 1
- `warmth`: seed 1274 at detail 1
- `warmth`: seed 1275 at detail 1
- `warmth`: seed 1276 at detail 1
- `warmth`: seed 1277 at detail 1
- `warmth`: seed 1279 at detail 1
- `warmth`: seed 1280 at detail 1
- `warmth`: seed 1281 at detail 1
- `warmth`: seed 1282 at detail 1
- `warmth`: seed 1283 at detail 1
- `warmth`: seed 1284 at detail 1
- `warmth`: seed 1285 at detail 1
- `warmth`: seed 1287 at detail 1
- `warmth`: seed 1288 at detail 1
- `warmth`: seed 1289 at detail 1
- `warmth`: seed 1291 at detail 1
- `warmth`: seed 1292 at detail 1
- `warmth`: seed 1293 at detail 1
- `warmth`: seed 1294 at detail 1
- `warmth`: seed 1295 at detail 1
- `warmth`: seed 1296 at detail 1
- `warmth`: seed 1297 at detail 1
- `warmth`: seed 1298 at detail 1
- `warmth`: seed 1299 at detail 1
- `warmth`: seed 1301 at detail 1
- `warmth`: seed 1302 at detail 1
- `warmth`: seed 1303 at detail 1
- `warmth`: seed 1304 at detail 1
- `warmth`: seed 1305 at detail 1
- `warmth`: seed 1306 at detail 1
- `warmth`: seed 1307 at detail 1
- `warmth`: seed 1308 at detail 1
- `warmth`: seed 1309 at detail 1
- `warmth`: seed 1310 at detail 1
- `warmth`: seed 1311 at detail 1
- `warmth`: seed 1312 at detail 1
- `warmth`: seed 1313 at detail 1
- `warmth`: seed 1314 at detail 1
- `warmth`: seed 1315 at detail 1
- `warmth`: seed 1316 at detail 1
- `warmth`: seed 1317 at detail 1
- `warmth`: seed 1318 at detail 1
- `warmth`: seed 1319 at detail 1
- `warmth`: seed 1320 at detail 1
- `warmth`: seed 1321 at detail 1
- `warmth`: seed 1322 at detail 1
- `warmth`: seed 1323 at detail 1
- `warmth`: seed 1324 at detail 1
- `warmth`: seed 1325 at detail 1
- `warmth`: seed 1327 at detail 1
- `warmth`: seed 1328 at detail 1
- `warmth`: seed 1329 at detail 1
- `warmth`: seed 1330 at detail 1
- `warmth`: seed 1331 at detail 1
- `warmth`: seed 1332 at detail 1
- `warmth`: seed 1333 at detail 1
- `warmth`: seed 1334 at detail 1
- `warmth`: seed 1335 at detail 1
- `warmth`: seed 1336 at detail 1
- `warmth`: seed 1337 at detail 1
- `warmth`: seed 1338 at detail 1
- `warmth`: seed 1339 at detail 1
- `warmth`: seed 1340 at detail 1
- `warmth`: seed 1341 at detail 1
- `warmth`: seed 1342 at detail 1
- `warmth`: seed 1343 at detail 1
- `warmth`: seed 1344 at detail 1
- `warmth`: seed 1345 at detail 1
- `warmth`: seed 1346 at detail 1
- `warmth`: seed 1347 at detail 1
- `warmth`: seed 1348 at detail 1
- `warmth`: seed 1349 at detail 1
- `warmth`: seed 1350 at detail 1
- `warmth`: seed 1352 at detail 1
- `warmth`: seed 1353 at detail 1
- `warmth`: seed 1354 at detail 1
- `warmth`: seed 1355 at detail 1
- `warmth`: seed 1356 at detail 1
- `warmth`: seed 1357 at detail 1
- `warmth`: seed 1358 at detail 1
- `warmth`: seed 1359 at detail 1
- `warmth`: seed 1360 at detail 1
- `warmth`: seed 1361 at detail 1
- `warmth`: seed 1362 at detail 1
- `warmth`: seed 1363 at detail 1
- `warmth`: seed 1365 at detail 1
- `warmth`: seed 1366 at detail 1
- `warmth`: seed 1367 at detail 1
- `warmth`: seed 1368 at detail 1
- `warmth`: seed 1369 at detail 1
- `warmth`: seed 1370 at detail 1
- `warmth`: seed 1371 at detail 1
- `warmth`: seed 1373 at detail 1
- `warmth`: seed 1374 at detail 1
- `warmth`: seed 1375 at detail 1
- `warmth`: seed 1376 at detail 1
- `warmth`: seed 1377 at detail 1
- `warmth`: seed 1378 at detail 1
- `warmth`: seed 1379 at detail 1
- `warmth`: seed 1380 at detail 1
- `warmth`: seed 1381 at detail 1
- `warmth`: seed 1382 at detail 1
- `warmth`: seed 1383 at detail 1
- `warmth`: seed 1384 at detail 1
- `warmth`: seed 1385 at detail 1
- `warmth`: seed 1386 at detail 1
- `warmth`: seed 1387 at detail 1
- `warmth`: seed 1388 at detail 1
- `warmth`: seed 1389 at detail 1
- `warmth`: seed 1390 at detail 1
- `warmth`: seed 1391 at detail 1
- `warmth`: seed 1392 at detail 1
- `warmth`: seed 1394 at detail 1
- `warmth`: seed 1395 at detail 1
- `warmth`: seed 1396 at detail 1
- `warmth`: seed 1397 at detail 1
- `warmth`: seed 1398 at detail 1
- `warmth`: seed 1399 at detail 1
- `warmth`: seed 1400 at detail 1
- `warmth`: seed 1401 at detail 1
- `warmth`: seed 1402 at detail 1
- `warmth`: seed 1403 at detail 1
- `warmth`: seed 1404 at detail 1
- `warmth`: seed 1405 at detail 1
- `warmth`: seed 1406 at detail 1
- `warmth`: seed 1409 at detail 1
- `warmth`: seed 1410 at detail 1
- `warmth`: seed 1411 at detail 1
- `warmth`: seed 1413 at detail 1
- `warmth`: seed 1414 at detail 1
- `warmth`: seed 1415 at detail 1
- `warmth`: seed 1416 at detail 1
- `warmth`: seed 1417 at detail 1
- `warmth`: seed 1418 at detail 1
- `warmth`: seed 1419 at detail 1
- `warmth`: seed 1420 at detail 1
- `warmth`: seed 1421 at detail 1
- `warmth`: seed 1422 at detail 1
- `warmth`: seed 1423 at detail 1
- `warmth`: seed 1424 at detail 1
- `warmth`: seed 1425 at detail 1
- `warmth`: seed 1426 at detail 1
- `warmth`: seed 1427 at detail 1
- `warmth`: seed 1428 at detail 1
- `warmth`: seed 1429 at detail 1
- `warmth`: seed 1430 at detail 1
- `warmth`: seed 1431 at detail 1
- `warmth`: seed 1432 at detail 1
- `warmth`: seed 1433 at detail 1
- `warmth`: seed 1434 at detail 1
- `warmth`: seed 1435 at detail 1
- `warmth`: seed 1436 at detail 1
- `warmth`: seed 1437 at detail 1
- `warmth`: seed 1438 at detail 1
- `warmth`: seed 1439 at detail 1
- `warmth`: seed 1440 at detail 1
- `warmth`: seed 1441 at detail 1
- `warmth`: seed 1442 at detail 1
- `warmth`: seed 1443 at detail 1
- `warmth`: seed 1444 at detail 1
- `warmth`: seed 1445 at detail 1
- `warmth`: seed 1446 at detail 1
- `warmth`: seed 1447 at detail 1
- `warmth`: seed 1448 at detail 1
- `warmth`: seed 1449 at detail 1
- `warmth`: seed 1450 at detail 1
- `warmth`: seed 1451 at detail 1
- `warmth`: seed 1452 at detail 1
- `warmth`: seed 1453 at detail 1
- `warmth`: seed 1454 at detail 1
- `warmth`: seed 1456 at detail 1
- `warmth`: seed 1457 at detail 1
- `warmth`: seed 1459 at detail 1
- `warmth`: seed 1460 at detail 1
- `warmth`: seed 1461 at detail 1
- `warmth`: seed 1462 at detail 1
- `warmth`: seed 1463 at detail 1
- `warmth`: seed 1464 at detail 1
- `warmth`: seed 1465 at detail 1
- `warmth`: seed 1466 at detail 1
- `warmth`: seed 1468 at detail 1
- `warmth`: seed 1469 at detail 1
- `warmth`: seed 1470 at detail 1
- `warmth`: seed 1471 at detail 1
- `warmth`: seed 1472 at detail 1
- `warmth`: seed 1473 at detail 1
- `warmth`: seed 1474 at detail 1
- `warmth`: seed 1475 at detail 1
- `warmth`: seed 1476 at detail 1
- `warmth`: seed 1477 at detail 1
- `warmth`: seed 1478 at detail 1
- `warmth`: seed 1479 at detail 1
- `warmth`: seed 1480 at detail 1
- `warmth`: seed 1481 at detail 1
- `warmth`: seed 1482 at detail 1
- `warmth`: seed 1483 at detail 1
- `warmth`: seed 1484 at detail 1
- `warmth`: seed 1485 at detail 1
- `warmth`: seed 1486 at detail 1
- `warmth`: seed 1487 at detail 1
- `warmth`: seed 1488 at detail 1
- `warmth`: seed 1489 at detail 1
- `warmth`: seed 1490 at detail 1
- `warmth`: seed 1491 at detail 1
- `warmth`: seed 1492 at detail 1
- `warmth`: seed 1493 at detail 1
- `warmth`: seed 1494 at detail 1
- `warmth`: seed 1495 at detail 1
- `warmth`: seed 1498 at detail 1
- `warmth`: seed 1499 at detail 1
- `warmth`: seed 1500 at detail 1
- `outflow`: seed 5 at detail 1
- `outflow`: seed 5 at detail 2
- `outflow`: seed 5 at detail 4
- `outflow`: seed 173 at detail 1
- `outflow`: seed 173 at detail 2
- `outflow`: seed 173 at detail 4
- `outflow`: seed 179 at detail 1
- `outflow`: seed 179 at detail 2
- `outflow`: seed 179 at detail 4
- `outflow`: seed 233 at detail 1
- `outflow`: seed 245 at detail 1
- `outflow`: seed 508 at detail 1
- `held-carbon`: seed 11 at detail 1
- `held-carbon`: seed 19 at detail 1
- `held-carbon`: seed 92 at detail 1
- `held-carbon`: seed 92 at detail 2
- `held-carbon`: seed 92 at detail 4
- `held-carbon`: seed 95 at detail 1
- `held-carbon`: seed 95 at detail 2
- `held-carbon`: seed 105 at detail 2
- `held-carbon`: seed 108 at detail 1
- `held-carbon`: seed 108 at detail 2
- `held-carbon`: seed 108 at detail 4
- `held-carbon`: seed 115 at detail 2
- `held-carbon`: seed 126 at detail 2
- `held-carbon`: seed 168 at detail 2
- `held-carbon`: seed 174 at detail 1
- `held-carbon`: seed 174 at detail 2
- `held-carbon`: seed 236 at detail 1
- `held-carbon`: seed 254 at detail 1
- `held-carbon`: seed 285 at detail 1
- `held-carbon`: seed 308 at detail 1
- `held-carbon`: seed 347 at detail 1
- `held-carbon`: seed 404 at detail 1
- `held-carbon`: seed 418 at detail 1
- `held-carbon`: seed 457 at detail 1
- `held-carbon`: seed 465 at detail 1
- `held-carbon`: seed 486 at detail 1
- `held-carbon`: seed 518 at detail 1
- `held-carbon`: seed 556 at detail 1
- `held-carbon`: seed 583 at detail 1
- `held-carbon`: seed 641 at detail 1
- `held-carbon`: seed 714 at detail 1
- `held-carbon`: seed 732 at detail 1
- `held-carbon`: seed 769 at detail 1
- `held-carbon`: seed 907 at detail 1
- `held-carbon`: seed 917 at detail 1
- `held-carbon`: seed 977 at detail 1
- `held-carbon`: seed 1015 at detail 1
- `held-carbon`: seed 1021 at detail 1
- `held-carbon`: seed 1052 at detail 1
- `held-carbon`: seed 1057 at detail 1
- `held-carbon`: seed 1086 at detail 1
- `held-carbon`: seed 1208 at detail 1
- `held-carbon`: seed 1226 at detail 1
- `held-carbon`: seed 1314 at detail 1
- `held-carbon`: seed 1317 at detail 1
- `held-carbon`: seed 1323 at detail 1
- `held-carbon`: seed 1336 at detail 1
- `held-carbon`: seed 1343 at detail 1
- `held-carbon`: seed 1407 at detail 1
- `held-carbon`: seed 1455 at detail 1
- `held-carbon`: seed 1467 at detail 1
- `held-carbon`: seed 1475 at detail 1
- `held-carbon`: seed 1482 at detail 1
- `held-carbon`: seed 1487 at detail 1
- `held-turning`: seed 92 at detail 1
- `held-turning`: seed 254 at detail 1
- `held-turning`: seed 404 at detail 1
- `held-turning`: seed 1226 at detail 1
- `held-turning`: seed 1228 at detail 1
- `held-turning`: seed 1314 at detail 1
