Made by `pnpm census --layout empirical` from `packages/nature/src` 358033aadf400056, by the rows of `packages/nature/census` 83e66fb96287987d: 1500 systems of the set first (seeds 1 and up) in the empirical layout.

Counted: 1500 of 1500 systems.

| Row | Number | Of | What is counted |
| --- | ---: | ---: | --- |
| `systems` | 1 500 |  | Systems made, each read at its own age. |
| `systems-sea` | 79 | 1 500 `systems` | Systems that hold a body counted in `sea`. |
| `bodies` | 14 536 |  | Bodies of those systems, stars, brown dwarfs and remnants among them. |
| `gas` | 4 398 | 14 536 `bodies` | Bodies with iron, rock or ice in them whose gas from the disk presses on what lies under it with 1000 bar or more: gas giants, ice giants and gas dwarfs, hot or not. |
| `solid` | 7 981 | 14 536 `bodies` | Bodies with iron, rock or ice in them that are not in `gas`: planets, moons and lumps. |
| `moons` | 5 652 | 7 981 `solid` | Solid bodies that circle a body with iron, rock or ice in it. |
| `sea` | 88 | 7 981 `solid` | Solid bodies with open water now: those whose class is ocean, sea, eyeball or living world. |
| `ocean` | 47 | 88 `sea` | Those whose class is ocean world. |
| `eyeball` | 1 | 88 `sea` | Those whose class is eyeball world. |
| `sea-m` | 24 | 88 `sea` | Bodies in `sea` that go round a star, brown dwarf or remnant under 3900 K, themselves or with their planet. |
| `sea-k` | 17 | 88 `sea` | Bodies in `sea` that go round a star, brown dwarf or remnant from 3900 to 5300 K, themselves or with their planet. |
| `sea-g` | 18 | 88 `sea` | Bodies in `sea` that go round a star, brown dwarf or remnant from 5300 to 6000 K, themselves or with their planet. |
| `sea-f` | 29 | 88 `sea` | Bodies in `sea` that go round a star, brown dwarf or remnant from 6000 to 7500 K, themselves or with their planet. |
| `sea-hotter` | 0 | 88 `sea` | Bodies in `sea` that go round a star, brown dwarf or remnant of 7500 K or more, themselves or with their planet. |
| `frozen-sea` | 27 | 7 981 `solid` | Solid bodies whose class is frozen sea world. |
| `snowball` | 121 | 7 981 `solid` | Solid bodies whose class is snowball world. |
| `steam` | 189 | 7 981 `solid` | Solid bodies whose class is steam world, steam body or steam lump. |
| `steam-m` | 58 | 189 `steam` | Bodies in `steam` that go round a star, brown dwarf or remnant under 3900 K, themselves or with their planet. |
| `steam-k` | 31 | 189 `steam` | Bodies in `steam` that go round a star, brown dwarf or remnant from 3900 to 5300 K, themselves or with their planet. |
| `steam-g` | 18 | 189 `steam` | Bodies in `steam` that go round a star, brown dwarf or remnant from 5300 to 6000 K, themselves or with their planet. |
| `steam-f` | 48 | 189 `steam` | Bodies in `steam` that go round a star, brown dwarf or remnant from 6000 to 7500 K, themselves or with their planet. |
| `steam-hotter` | 34 | 189 `steam` | Bodies in `steam` that go round a star, brown dwarf or remnant of 7500 K or more, themselves or with their planet. |
| `steam-bar` | 181 | 189 `steam` | Bodies in `steam` under more than 1 bar of air. |
| `steam-mantle` | 0 | 181 `steam-bar` | Those within 1 K of the ground over a mantle of 2000 K (`rockHeatAt`) at the pressure of their air. |
| `steam-unwalked` | 22 | 181 `steam-bar` | Those whose climate is not followed through a past. |
| `veiled` | 240 | 7 981 `solid` | Solid bodies under more than 10 atmospheres of air whose class is named by the gas that leads it by mass, or is veiled world. |
| `lava` | 51 | 7 981 `solid` | Solid bodies whose class is lava world, lava body or lava lump. |
| `ice` | 3 171 | 7 981 `solid` | Solid bodies whose class is ice world, ice body or ice lump. |
| `desert` | 227 | 7 981 `solid` | Solid bodies whose class is desert world, desert body or desert lump. |
| `barren` | 3 867 | 7 981 `solid` | Solid bodies whose class is barren world, barren body or barren lump. |
| `molten-some` | 248 | 7 981 `solid` | Solid bodies with some of their ground molten (`moltenOf` over 0). |
| `molten-half` | 184 | 7 981 `solid` | Solid bodies with half of their ground molten or more. |
| `oxygen-0.2` | 164 | 7 981 `solid` | Solid bodies under more than 0.2 bar of oxygen. |
| `oxygen-1` | 148 | 7 981 `solid` | Solid bodies under more than 1 bar of oxygen. |
| `oxygen-10` | 126 | 7 981 `solid` | Solid bodies under more than 10 bar of oxygen. |
| `oxygen-100` | 109 | 7 981 `solid` | Solid bodies under more than 100 bar of oxygen. |
| `oxygen-1000` | 64 | 7 981 `solid` | Solid bodies under more than 1000 bar of oxygen. |
| `oxygen-10000` | 15 | 7 981 `solid` | Solid bodies under more than 10000 bar of oxygen. |
| `oxygen-0.2-sea` | 8 | 164 `oxygen-0.2` | Those that are in `sea`. |
| `methane-1` | 326 | 7 981 `solid` | Solid bodies whose rock gave gas that reduces, holding more than 1 in a million of methane by mole, from their rock and the life in it. |
| `methane-10` | 294 | 7 981 `solid` | Solid bodies whose rock gave gas that reduces, holding more than 10 in a million of methane by mole, from their rock and the life in it. |
| `dioxide-0.1` | 552 | 7 981 `solid` | Solid bodies under more than 0.1 bar of carbon dioxide. |
| `capped` | 101 | 7 981 `solid` | Solid bodies whose cap of carbon dioxide covers the coldest tenth of them (`CAPPED`) over a cage of clathrate, so what it cannot hold there sinks. |
| `thin` | 6 822 | 7 981 `solid` | Solid bodies under less than 10 mbar of air. |
| `thin-100m` | 2 930 | 6 822 `thin` | Those with more than 100 m of water outside their rock, laid over them as ice of 917 kg/m³. |
| `thin-100m-iced` | 2 883 | 2 930 `thin-100m` | Those of them with ice over 0.95 of their face or more. |
| `thin-100m-warm` | 3 | 2 930 `thin-100m` | Those of them whose warmest band is over 273.15 K in the mean of the year. |
| `thin-1km` | 2 902 | 6 822 `thin` | Those with more than 1 km of water outside their rock, laid over them as ice of 917 kg/m³. |
| `thin-1km-iced` | 2 874 | 2 902 `thin-1km` | Those of them with ice over 0.95 of their face or more. |
| `thin-1km-warm` | 2 | 2 902 `thin-1km` | Those of them whose warmest band is over 273.15 K in the mean of the year. |
| `thin-10km` | 2 489 | 6 822 `thin` | Those with more than 10 km of water outside their rock, laid over them as ice of 917 kg/m³. |
| `thin-10km-iced` | 2 482 | 2 489 `thin-10km` | Those of them with ice over 0.95 of their face or more. |
| `thin-10km-warm` | 1 | 2 489 `thin-10km` | Those of them whose warmest band is over 273.15 K in the mean of the year. |
| `walked` | 1 768 | 7 981 `solid` | Solid bodies whose climate is followed through a past of one step or more; that of the others is found at the age read alone. |
| `zone` | 118 | 7 981 `solid` | Solid bodies of 0.1 to 10 Earths with 10^-5 of their mass or more as water outside their rock, between the runaway greenhouse for their mass and the maximum greenhouse of Kopparapu and others (2014) of a star on the main sequence of 2600 to 7200 K. |
| `zone-open` | 34 | 118 `zone` | Those with 10 mbar of air or more and open water, below 330 K. |
| `zone-hot` | 13 | 118 `zone` | Those with 10 mbar of air or more at 330 K or more. |
| `zone-cycling` | 7 | 118 `zone` | Those with 10 mbar of air or more and no open water, below 330 K, whose last step of the past takes turns between frozen and open. |
| `zone-frozen` | 38 | 118 `zone` | Those with 10 mbar of air or more and no open water, below 330 K, that do not cycle. |
| `zone-thin` | 26 | 118 `zone` | Those under less than 10 mbar of air. |
| `braked` | 1 073 | 7 981 `solid` | Solid bodies that circle a star, brown dwarf or remnant and whose spin it has braked to a whole or half number of turns an orbit. |
| `braked-1` | 1 021 | 1 073 `braked` | Those that turn once an orbit. |
| `braked-3:2` | 36 | 1 073 `braked` | Those that turn three times in two orbits. |
| `living` | 98 | 7 981 `solid` | Solid bodies alive at their age. |
| `living-m` | 16 | 98 `living` | Bodies in `living` that go round a star, brown dwarf or remnant under 3900 K, themselves or with their planet. |
| `living-k` | 34 | 98 `living` | Bodies in `living` that go round a star, brown dwarf or remnant from 3900 to 5300 K, themselves or with their planet. |
| `living-g` | 22 | 98 `living` | Bodies in `living` that go round a star, brown dwarf or remnant from 5300 to 6000 K, themselves or with their planet. |
| `living-f` | 25 | 98 `living` | Bodies in `living` that go round a star, brown dwarf or remnant from 6000 to 7500 K, themselves or with their planet. |
| `living-hotter` | 1 | 98 `living` | Bodies in `living` that go round a star, brown dwarf or remnant of 7500 K or more, themselves or with their planet. |
| `living-methane-10` | 70 | 98 `living` | Those holding more than 10 in a million of methane by mole. |
| `living-methane-100` | 67 | 98 `living` | Those holding more than 100 in a million of methane by mole, the least of the Archean. |
| `living-haze-due` | 13 | 67 `living-methane-100` | Those whose methane is at least a tenth of their carbon dioxide by mole, where haze would form; haze is not made. |
| `living-oxygen` | 1 | 98 `living` | Those whose oxygen is over 10^-5 of the Earth's now, 0.2095 by mole, from life or not. |
| `living-oxygenic` | 7 | 98 `living` | Those whose life makes oxygen at their age. |
| `living-oxygenic-risen` | 0 | 7 `living-oxygenic` | Those whose oxygen is over 10^-5 of the Earth's now. |
| `living-ever` | 137 | 7 981 `solid` | Solid bodies in which life began at least once. |
| `living-again` | 79 | 137 `living-ever` | Those in which it began again after an end. |
| `living-ended-dry` | 14 | 137 `living-ever` | Those not alive at their age whose life last ended as their sea dried away. |
| `living-ended-hot` | 9 | 137 `living-ever` | Those not alive at their age whose life last ended as their coldest band passed 395 K. |
| `window` | 261 | 7 981 `solid` | Solid bodies whose window to life was ever open, by the surface or by vents. |
| `window-surface` | 4 | 261 `window` | Those open by the surface alone. |
| `window-vents` | 167 | 261 `window` | Those open by vents alone. |
| `window-both` | 90 | 261 `window` | Those open by both, at one time or another. |
| `habitable-lifeless` | 48 | 7 981 `solid` | Solid bodies with a billion years or more open to life under 395 K in which life never began. |
| `stars` | 1 985 | 14 536 `bodies` | Bodies born as stars of 0.075 Suns or more, remnants among them. |
| `stars-poor` | 433 | 1 985 `stars` | Those with [Fe/H] under −0.2, the iron of the cloud of their system. |
| `stars-rich` | 210 | 1 985 `stars` | Those with [Fe/H] of +0.2 or more. |
| `stars-white` | 121 | 1 985 `stars` | Those whose class is white dwarf. |
| `stars-giant` | 31 | 1 985 `stars` | Those whose class is a giant of any shade, supergiants and subgiants not among them. |
| `stars-subgiant` | 13 | 1 985 `stars` | Those whose class is a subgiant of any shade. |
| `stars-prime` | 1 702 | 1 985 `stars` | Those in their prime, on the main sequence. |
| `suns` | 237 | 1 702 `stars-prime` | Those of 0.8 to 1.25 Suns. |
| `suns-giant` | 10 | 237 `suns` | Those with a body of M sin i under 13 Jupiters inside 2.5 AU that moves them by more than 20 m/s along the sight. |
| `suns-hot` | 0 | 237 `suns` | Those with a body of M sin i from 0.1 to 13 Jupiters on an orbit shorter than 10 days. |
| `suns-poor` | 124 | 237 `suns` | Those with [Fe/H] from −0.5 to 0. |
| `suns-rich` | 20 | 237 `suns` | Those with [Fe/H] from +0.25 to +0.5. |
| `suns-fischer` | 8 | 237 `suns` | Those with a body of M sin i under 13 Jupiters on an orbit shorter than 4 years that moves them by more than 30 m/s along the sight. |
| `suns-fischer-poor` | 1 | 8 `suns-fischer` | Those with [Fe/H] from −0.5 to 0. |
| `suns-fischer-rich` | 2 | 8 `suns-fischer` | Those with [Fe/H] from +0.25 to +0.5. |
| `stars-light` | 568 | 1 702 `stars-prime` | Those of 0.2 to 0.6 Suns. |
| `stars-light-giant` | 19 | 568 `stars-light` | Those with a body of M sin i under 13 Jupiters inside 2.5 AU that moves them by more than 20 m/s along the sight. |
| `stars-heavy` | 6 | 1 985 `stars` | Those of 1.3 to 2.0 Suns whose class is a subgiant. |
| `stars-heavy-giant` | 0 | 6 `stars-heavy` | Those with a body of M sin i under 13 Jupiters inside 2.5 AU that moves them by more than 20 m/s along the sight. |
| `stars-surveyed` | 917 | 1 702 `stars-prime` | Those of 0.2 to 5 Suns with no other star giving a hundredth of their light or more 0.02 to 3 arcseconds from them on the sky at 45.2 parsecs. |
| `stars-surveyed-weighed` | 2407.4 | 917 `stars-surveyed` | Those weighed each by their mass over 1.75 Suns to the power −0.85, as equation 7 of Nielsen and others (2019) weighs brown dwarfs by the mass of their star. |
| `stars-imaging` | 173 | 917 `stars-surveyed` | Those of 1.5 to 5 Suns. |
| `stars-m` | 540 | 1 702 `stars-prime` | Those of 0.1 to 0.64 Suns whose every other star leaves an orbit of 30 AU round them stable by Holman and Wiegert (1999) at a stretch of 0.5. |
| `stars-m-light` | 421 | 540 `stars-m` | Those of 0.41 Suns or less. |
| `stars-m-light-giant` | 8 | 421 `stars-m-light` | Those with a planet of 1 to 13 Jupiters inside 20 AU. |
| `stars-m-heavy` | 119 | 540 `stars-m` | Those of over 0.41 Suns. |
| `stars-m-heavy-giant` | 11 | 119 `stars-m-heavy` | Those with a planet of 1 to 13 Jupiters inside 20 AU. |
| `stars-low` | 1 016 | 1 702 `stars-prime` | Those of 0.088 to 0.71 Suns. |
| `stars-low-hot` | 1 | 1 016 `stars-low` | Those with a planet of 0.6 to 2 Jupiter radii on an orbit of 1 to 10 days. |
| `fgk` | 368 | 1 702 `stars-prime` | Those from 3900 to 7500 K with no other star giving three quarters of their light or more. |
| `hab` | 245 | 1 702 `stars-prime` | Those from 4800 to 6300 K. |
| `hab-alone` | 87 | 245 `hab` | Those with no other star. |
| `lenses` | 795 | 1 702 `stars-prime` | Those of 0.1 to 1.1 Suns with no body of 0.03 of their mass or more, or that they are 0.03 of, at a separation on the sky of 0.1 to 10 times 8.1 AU times their mass in Suns. |
| `planets` | 6 665 | 14 536 `bodies` | Bodies with iron, rock or ice in them under 13 Jupiters that circle a star, brown dwarf or remnant. |
| `imaged` | 2 | 6 665 `planets` | Planets of 5 to 13 Jupiters from 10 to 100 AU around a star in `stars-imaging`, each counted. |
| `dwarfs` | 28 | 14 536 `bodies` | Bodies of 13 to 80 Jupiters from 10 to 100 AU around a star in `stars-surveyed`, born as a star or in the disk, each counted. |
| `giants` | 310 | 14 536 `bodies` | Bodies but stars of 0.075 Suns or more around a star, brown dwarf or remnant, of M sin i from 30 to 6000 Earths. |
| `giants-near` | 160 | 310 `giants` | Those within 5 AU. |
| `giants-stretch-0` | 56 | 160 `giants-near` | Those with a stretch from 0 to 0.1. |
| `giants-stretch-0.1` | 61 | 160 `giants-near` | Those with a stretch from 0.1 to 0.3. |
| `giants-stretch-0.3` | 28 | 160 `giants-near` | Those with a stretch from 0.3 to 0.5. |
| `giants-stretch-0.5` | 15 | 160 `giants-near` | Those with a stretch from 0.5 to 1. |
| `giants-sun` | 54 | 310 `giants` | Those that circle a star in `suns`. |
| `giants-sun-0.03` | 0 | 54 `giants-sun` | Those from 0.03 to 0.105 AU. |
| `giants-sun-0.1` | 6 | 54 `giants-sun` | Those from 0.105 to 0.37 AU. |
| `giants-sun-0.4` | 11 | 54 `giants-sun` | Those from 0.37 to 1.3 AU. |
| `giants-sun-1.3` | 19 | 54 `giants-sun` | Those from 1.3 to 4.6 AU. |
| `giants-sun-4.6` | 13 | 54 `giants-sun` | Those from 4.6 to 16 AU. |
| `giants-sun-16` | 2 | 54 `giants-sun` | Those from 16 to 30 AU. |
| `small-fgk` | 337 | 6 665 `planets` | Planets of 1 to 4 Earth radii on orbits of 0.5 to 128 days around a star in `fgk`. |
| `small-fgk-1-0.5` | 20 | 337 `small-fgk` | Those of 1 to 2 Earth radii on orbits of 0.5 to 8 days. |
| `small-fgk-1-8` | 56 | 337 `small-fgk` | Those of 1 to 2 Earth radii on orbits of 8 to 32 days. |
| `small-fgk-1-32` | 102 | 337 `small-fgk` | Those of 1 to 2 Earth radii on orbits of 32 to 128 days. |
| `small-fgk-2-0.5` | 17 | 337 `small-fgk` | Those of 2 to 4 Earth radii on orbits of 0.5 to 8 days. |
| `small-fgk-2-8` | 47 | 337 `small-fgk` | Those of 2 to 4 Earth radii on orbits of 8 to 32 days. |
| `small-fgk-2-32` | 95 | 337 `small-fgk` | Those of 2 to 4 Earth radii on orbits of 32 to 128 days. |
| `hab-zone` | 86 | 6 665 `planets` | Planets of 0.5 to 1.5 Earth radii around a star in `hab` whose light at their half-axis lies between the runaway greenhouse of an Earth and the maximum greenhouse of Kopparapu and others (2014). |
| `hab-zone-alone` | 42 | 86 `hab-zone` | Those whose star has no other star. |
| `lenses-cold` | 325 | 6 665 `planets` | Planets around a star in `lenses` of 5·10^-5 to 0.03 of its mass whose separation on the sky over 8.1 AU times its mass in Suns, the separation of Suzuki and others (2016), is from 0.3 to 5. |
| `pairs` | 2 207 | 6 665 `planets` | Planets of 1 Earth radius or more on orbits shorter than 100 days with another such planet next inside them around their star: each pair counted by its outer planet. |
| `pairs-hill-10` | 6 | 2 207 `pairs` | Those whose orbits lie under 10 mutual Hill radii apart. |
| `pairs-hill-20` | 1 522 | 2 207 `pairs` | Those whose orbits lie 10 to 20 mutual Hill radii apart. |
| `pairs-hill-wide` | 679 | 2 207 `pairs` | Those whose orbits lie 20 or more mutual Hill radii apart. |
| `pairs-like` | 1 367 | 2 207 `pairs` | Those whose outer planet is under 1.14 times as wide as the inner one. |
| `pairs-larger` | 1 143 | 2 207 `pairs` | Those whose outer planet is the larger. |
| `inner-many` | 2 988 | 6 665 `planets` | Planets of 1 Earth radius or more on orbits shorter than 100 days with another such planet around their star. |
| `inner-many-round` | 2 093 | 2 988 `inner-many` | Those with a stretch under 0.05. |
| `inner-many-stretched` | 322 | 2 988 `inner-many` | Those with a stretch of 0.1 or more. |
| `rocky` | 261 | 6 665 `planets` | Planets of 0.5 to 10 Earths under 2 Earth radii with no gas from the disk and under 0.05 of ice around a star in its prime of 4500 to 6500 K. |
| `rocky-poor` | 1 | 261 `rocky` | Those whose iron is under 0.25 of their iron and rock. |
| `rocky-rich` | 4 | 261 `rocky` | Those whose iron is of 0.40 or more of their iron and rock. |
| `rocky-below` | 0 | 261 `rocky` | Those whose iron share is under that of the solids of their cloud by more than 0.05 inside the sulfur line. |
| `rocky-own` | 210 | 261 `rocky` | Those whose iron share is within 0.05 of that of the solids of their cloud inside the sulfur line. |
| `rocky-above` | 51 | 261 `rocky` | Those whose iron share is over that of the solids of their cloud by 0.05 or more inside the sulfur line. |
| `young-3` | 36 | 1 985 `stars` | Stars of 0.13 Suns or more read at under 3 million years. |
| `young-3-gas` | 19 | 36 `young-3` | Those with a disk that holds gas and dust and reaches in to where dust is 900 K or hotter, the square of 1500 K over 900 K times the edge where it is 1500 K. |
| `young-10` | 29 | 1 985 `stars` | Stars of 0.85 Suns or more read at from 3 to 10 million years. |
| `young-10-gas` | 0 | 29 `young-10` | Those with a disk that holds gas and dust and reaches in to where dust is 900 K or hotter, the square of 1500 K over 900 K times the edge where it is 1500 K. |
| `slow-empirical` | 0 |  | Systems ended as over their time, which no other row counts. |

Metals: [Fe/H] of the bodies in `stars`, the iron of the cloud of their system, each star counted once, to the nearest 0.001. Beside it what Casagrande and others (2011, their table 1) find for the stars near the Sun.

| Row | Value | Measured | What it is |
| --- | ---: | ---: | --- |
| `metals-mean` | −0.060 | −0.04 to −0.02 | Their mean. |
| `metals-median` | −0.051 | −0.02 to −0.01 | Their median. |
| `metals-spread` | 0.223 | 0.19 to 0.21 | The root of the mean square of what each is off their mean. |

S_bin: stars of 0.1 to 2 Suns in their prime, alone in their system or at least as heavy as each star of at least 0.075 Suns they circle or that circles them. A star hosts when a body under 13 Jupiters of at least 1 Earth goes round it inside its nearest companion in under 300 days.

| Mass (Suns) | Stars | Hosts |
| --- | ---: | ---: |
| 0.1 to 0.18 | 202 | 180 |
| 0.18 to 0.32 | 204 | 149 |
| 0.32 to 0.56 | 186 | 107 |
| 0.56 to 0.8 | 118 | 74 |
| 0.8 to 1 | 70 | 45 |
| 1 to 1.25 | 89 | 37 |
| 1.25 to 1.6 | 97 | 36 |
| 1.6 to 2 | 72 | 15 |

S_bin as Moe and Kratter (2021) define it: the share of hosts with a companion of at least 0.075 Suns in a range over that share of the stars of their masses, each bin of mass weighed by its hosts, with the Poisson error of the hosts. Within 32 AU the range is of the half-axis, as radial velocities find it; from 32 to 320 AU of the separation on the sky, as imaging finds it, and of companions in their prime only. Beside it the measured S_bin.

| Range (AU) | By | Stars with one | Hosts with one | Hosts with one if as the stars | S_bin | Measured |
| --- | --- | ---: | ---: | ---: | ---: | --- |
| 0 to 1 | half-axis | 60 | 0 | 33.76 | 0.00 ± 0.03 | 0, their model |
| 1 to 3.2 | half-axis | 46 | 3 | 26.75 | 0.11 ± 0.06 | under 0.07 |
| 3.2 to 10 | half-axis | 52 | 6 | 29.93 | 0.20 ± 0.08 | 0.14 (0.06 to 0.25) |
| 10 to 32 | half-axis | 51 | 10 | 30.34 | 0.33 ± 0.10 | 0.29 (0.19 to 0.48) |
| 32 to 100 | sky | 37 | 11 | 17.64 | 0.62 ± 0.19 | 0.62 (0.39 to 0.85) |
| 100 to 320 | sky | 28 | 15 | 14.43 | 1.04 ± 0.27 | 0.87 (0.65 to 1.09) |

Tracks: the planets in gas under 0.3 Jupiters, whose heat from inside is read from the table of tracks of cooling (`GAS_COOLINGS` in `src/coolings.ts`), and those of them past where it was made. Each of these reads the value the table has at its edge.

| Planets | Number |
| --- | ---: |
| read from the table | 4 144 |
| lighter than its lightest | 8 |
| next to a share of gas at which the full track finds no width | 571 |

Unconverged: the systems in which each solver (`SOLVERS` in `src/solve.ts`) ran out of rounds before its tolerance, `rounds` without coming back to a round it had, in what the steps rest on that the past of a body shown keeps, by itself or by a body it was before a blow, at detail 1. The row `number` is no solver: it counts the systems in which a value that is not a number was read, also in a step that was left, and stays 0. `rise-jump` closed round a jump of the climate itself, which no more rounds would meet. A result taken from a store carries the solvers that missed in it, so a system counts once however often it reads one. The count is a record: no answer reads it. A solver that seldom misses, any but `rounds`, `width`, `event`, `cold-trap`, `rime`, `rise`, `rise-jump`, is named below with the systems it missed in.

| Solver | detail 1, 1 500 systems |
| --- | ---: |
| `rounds` | 18 |
| `laying` | 0 |
| `leaving` | 0 |
| `width` | 0 |
| `walk-width` | 0 |
| `crossing` | 0 |
| `event` | 9 |
| `sending` | 0 |
| `root` | 0 |
| `relax` | 0 |
| `stirring` | 0 |
| `sharing` | 0 |
| `cold-trap` | 77 |
| `rime` | 166 |
| `rise` | 1 |
| `rise-jump` | 27 |
| `reach` | 0 |
| `loss-heat` | 0 |
| `orbit` | 0 |
| `vapor-heat` | 0 |
| `peak` | 0 |
| `ice-sending` | 0 |
| `vapor-flow` | 0 |
| `filling` | 0 |
| `escape` | 0 |
| `fled-share` | 0 |
| `fled-nitrogen` | 0 |
| `nights` | 0 |
| `number` | 0 |
| `mantle-oxygen` | 0 |
| `sea-heat` | 8 |
| `steps` | 0 |
| `heat-balance` | 0 |
| `wind` | 0 |
| `warmth` | 1 346 |
| `face` | 0 |
| `climate` | 0 |
| `outflow` | 0 |
| `envelope` | 0 |
| `held-carbon` | 22 |
| `held-turning` | 15 |
| `deck` | 0 |

- `sea-heat`: seed 333 at detail 1
- `sea-heat`: seed 524 at detail 1
- `sea-heat`: seed 537 at detail 1
- `sea-heat`: seed 574 at detail 1
- `sea-heat`: seed 763 at detail 1
- `sea-heat`: seed 1042 at detail 1
- `sea-heat`: seed 1126 at detail 1
- `sea-heat`: seed 1242 at detail 1
- `warmth`: seed 1 at detail 1
- `warmth`: seed 2 at detail 1
- `warmth`: seed 3 at detail 1
- `warmth`: seed 4 at detail 1
- `warmth`: seed 5 at detail 1
- `warmth`: seed 6 at detail 1
- `warmth`: seed 7 at detail 1
- `warmth`: seed 8 at detail 1
- `warmth`: seed 9 at detail 1
- `warmth`: seed 10 at detail 1
- `warmth`: seed 11 at detail 1
- `warmth`: seed 12 at detail 1
- `warmth`: seed 14 at detail 1
- `warmth`: seed 15 at detail 1
- `warmth`: seed 16 at detail 1
- `warmth`: seed 17 at detail 1
- `warmth`: seed 18 at detail 1
- `warmth`: seed 19 at detail 1
- `warmth`: seed 20 at detail 1
- `warmth`: seed 22 at detail 1
- `warmth`: seed 23 at detail 1
- `warmth`: seed 24 at detail 1
- `warmth`: seed 25 at detail 1
- `warmth`: seed 27 at detail 1
- `warmth`: seed 28 at detail 1
- `warmth`: seed 29 at detail 1
- `warmth`: seed 30 at detail 1
- `warmth`: seed 31 at detail 1
- `warmth`: seed 32 at detail 1
- `warmth`: seed 33 at detail 1
- `warmth`: seed 34 at detail 1
- `warmth`: seed 35 at detail 1
- `warmth`: seed 36 at detail 1
- `warmth`: seed 37 at detail 1
- `warmth`: seed 38 at detail 1
- `warmth`: seed 39 at detail 1
- `warmth`: seed 41 at detail 1
- `warmth`: seed 43 at detail 1
- `warmth`: seed 44 at detail 1
- `warmth`: seed 45 at detail 1
- `warmth`: seed 46 at detail 1
- `warmth`: seed 48 at detail 1
- `warmth`: seed 50 at detail 1
- `warmth`: seed 51 at detail 1
- `warmth`: seed 52 at detail 1
- `warmth`: seed 53 at detail 1
- `warmth`: seed 55 at detail 1
- `warmth`: seed 56 at detail 1
- `warmth`: seed 57 at detail 1
- `warmth`: seed 58 at detail 1
- `warmth`: seed 59 at detail 1
- `warmth`: seed 60 at detail 1
- `warmth`: seed 61 at detail 1
- `warmth`: seed 62 at detail 1
- `warmth`: seed 63 at detail 1
- `warmth`: seed 64 at detail 1
- `warmth`: seed 65 at detail 1
- `warmth`: seed 66 at detail 1
- `warmth`: seed 67 at detail 1
- `warmth`: seed 69 at detail 1
- `warmth`: seed 71 at detail 1
- `warmth`: seed 73 at detail 1
- `warmth`: seed 74 at detail 1
- `warmth`: seed 75 at detail 1
- `warmth`: seed 76 at detail 1
- `warmth`: seed 77 at detail 1
- `warmth`: seed 78 at detail 1
- `warmth`: seed 79 at detail 1
- `warmth`: seed 80 at detail 1
- `warmth`: seed 81 at detail 1
- `warmth`: seed 82 at detail 1
- `warmth`: seed 83 at detail 1
- `warmth`: seed 84 at detail 1
- `warmth`: seed 85 at detail 1
- `warmth`: seed 86 at detail 1
- `warmth`: seed 87 at detail 1
- `warmth`: seed 88 at detail 1
- `warmth`: seed 89 at detail 1
- `warmth`: seed 90 at detail 1
- `warmth`: seed 91 at detail 1
- `warmth`: seed 93 at detail 1
- `warmth`: seed 94 at detail 1
- `warmth`: seed 95 at detail 1
- `warmth`: seed 96 at detail 1
- `warmth`: seed 98 at detail 1
- `warmth`: seed 99 at detail 1
- `warmth`: seed 100 at detail 1
- `warmth`: seed 101 at detail 1
- `warmth`: seed 103 at detail 1
- `warmth`: seed 104 at detail 1
- `warmth`: seed 105 at detail 1
- `warmth`: seed 106 at detail 1
- `warmth`: seed 107 at detail 1
- `warmth`: seed 109 at detail 1
- `warmth`: seed 110 at detail 1
- `warmth`: seed 111 at detail 1
- `warmth`: seed 112 at detail 1
- `warmth`: seed 113 at detail 1
- `warmth`: seed 114 at detail 1
- `warmth`: seed 115 at detail 1
- `warmth`: seed 117 at detail 1
- `warmth`: seed 118 at detail 1
- `warmth`: seed 119 at detail 1
- `warmth`: seed 120 at detail 1
- `warmth`: seed 121 at detail 1
- `warmth`: seed 122 at detail 1
- `warmth`: seed 123 at detail 1
- `warmth`: seed 124 at detail 1
- `warmth`: seed 125 at detail 1
- `warmth`: seed 126 at detail 1
- `warmth`: seed 128 at detail 1
- `warmth`: seed 129 at detail 1
- `warmth`: seed 130 at detail 1
- `warmth`: seed 131 at detail 1
- `warmth`: seed 132 at detail 1
- `warmth`: seed 133 at detail 1
- `warmth`: seed 134 at detail 1
- `warmth`: seed 136 at detail 1
- `warmth`: seed 137 at detail 1
- `warmth`: seed 138 at detail 1
- `warmth`: seed 139 at detail 1
- `warmth`: seed 140 at detail 1
- `warmth`: seed 141 at detail 1
- `warmth`: seed 142 at detail 1
- `warmth`: seed 143 at detail 1
- `warmth`: seed 144 at detail 1
- `warmth`: seed 145 at detail 1
- `warmth`: seed 146 at detail 1
- `warmth`: seed 147 at detail 1
- `warmth`: seed 148 at detail 1
- `warmth`: seed 149 at detail 1
- `warmth`: seed 150 at detail 1
- `warmth`: seed 151 at detail 1
- `warmth`: seed 152 at detail 1
- `warmth`: seed 153 at detail 1
- `warmth`: seed 154 at detail 1
- `warmth`: seed 155 at detail 1
- `warmth`: seed 156 at detail 1
- `warmth`: seed 157 at detail 1
- `warmth`: seed 158 at detail 1
- `warmth`: seed 159 at detail 1
- `warmth`: seed 160 at detail 1
- `warmth`: seed 161 at detail 1
- `warmth`: seed 162 at detail 1
- `warmth`: seed 163 at detail 1
- `warmth`: seed 164 at detail 1
- `warmth`: seed 165 at detail 1
- `warmth`: seed 166 at detail 1
- `warmth`: seed 167 at detail 1
- `warmth`: seed 168 at detail 1
- `warmth`: seed 169 at detail 1
- `warmth`: seed 170 at detail 1
- `warmth`: seed 171 at detail 1
- `warmth`: seed 173 at detail 1
- `warmth`: seed 174 at detail 1
- `warmth`: seed 175 at detail 1
- `warmth`: seed 176 at detail 1
- `warmth`: seed 177 at detail 1
- `warmth`: seed 178 at detail 1
- `warmth`: seed 179 at detail 1
- `warmth`: seed 180 at detail 1
- `warmth`: seed 181 at detail 1
- `warmth`: seed 182 at detail 1
- `warmth`: seed 183 at detail 1
- `warmth`: seed 184 at detail 1
- `warmth`: seed 186 at detail 1
- `warmth`: seed 187 at detail 1
- `warmth`: seed 188 at detail 1
- `warmth`: seed 189 at detail 1
- `warmth`: seed 190 at detail 1
- `warmth`: seed 191 at detail 1
- `warmth`: seed 192 at detail 1
- `warmth`: seed 193 at detail 1
- `warmth`: seed 195 at detail 1
- `warmth`: seed 196 at detail 1
- `warmth`: seed 197 at detail 1
- `warmth`: seed 199 at detail 1
- `warmth`: seed 200 at detail 1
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
- `warmth`: seed 318 at detail 1
- `warmth`: seed 319 at detail 1
- `warmth`: seed 320 at detail 1
- `warmth`: seed 321 at detail 1
- `warmth`: seed 322 at detail 1
- `warmth`: seed 324 at detail 1
- `warmth`: seed 325 at detail 1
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
- `held-carbon`: seed 134 at detail 1
- `held-carbon`: seed 230 at detail 1
- `held-carbon`: seed 248 at detail 1
- `held-carbon`: seed 269 at detail 1
- `held-carbon`: seed 291 at detail 1
- `held-carbon`: seed 295 at detail 1
- `held-carbon`: seed 446 at detail 1
- `held-carbon`: seed 514 at detail 1
- `held-carbon`: seed 525 at detail 1
- `held-carbon`: seed 684 at detail 1
- `held-carbon`: seed 732 at detail 1
- `held-carbon`: seed 795 at detail 1
- `held-carbon`: seed 872 at detail 1
- `held-carbon`: seed 882 at detail 1
- `held-carbon`: seed 887 at detail 1
- `held-carbon`: seed 982 at detail 1
- `held-carbon`: seed 1042 at detail 1
- `held-carbon`: seed 1095 at detail 1
- `held-carbon`: seed 1126 at detail 1
- `held-carbon`: seed 1142 at detail 1
- `held-carbon`: seed 1216 at detail 1
- `held-carbon`: seed 1280 at detail 1
- `held-turning`: seed 146 at detail 1
- `held-turning`: seed 378 at detail 1
- `held-turning`: seed 394 at detail 1
- `held-turning`: seed 470 at detail 1
- `held-turning`: seed 525 at detail 1
- `held-turning`: seed 709 at detail 1
- `held-turning`: seed 732 at detail 1
- `held-turning`: seed 746 at detail 1
- `held-turning`: seed 872 at detail 1
- `held-turning`: seed 882 at detail 1
- `held-turning`: seed 938 at detail 1
- `held-turning`: seed 1299 at detail 1
- `held-turning`: seed 1343 at detail 1
- `held-turning`: seed 1378 at detail 1
- `held-turning`: seed 1379 at detail 1
