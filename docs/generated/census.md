Made by `pnpm census` from `packages/nature/src` 7c019f87e81c8c22, by the rows of `packages/nature/census` af1c6b586e33f498: 1500 systems of the set first (seeds 1 and up) in the process layout.

Counted: 1500 of 1500 systems.

| Row | Number | Of | What is counted |
| --- | ---: | ---: | --- |
| `systems` | 1 500 |  | Systems made, each read at its own age. |
| `systems-sea` | 419 | 1 500 `systems` | Systems that hold a body counted in `sea`. |
| `bodies` | 24 011 |  | Bodies of those systems, stars, brown dwarfs and remnants among them. |
| `gas` | 2 163 | 24 011 `bodies` | Bodies with iron, rock or ice in them whose gas from the disk presses on what lies under it with 1000 bar or more: gas giants, ice giants and gas dwarfs, hot or not. |
| `solid` | 19 691 | 24 011 `bodies` | Bodies with iron, rock or ice in them that are not in `gas`: planets, moons and lumps. |
| `moons` | 8 288 | 19 691 `solid` | Solid bodies that circle a body with iron, rock or ice in it. |
| `sea` | 551 | 19 691 `solid` | Solid bodies with open water now: those whose class is ocean, sea, eyeball or living world. |
| `ocean` | 428 | 551 `sea` | Those whose class is ocean world. |
| `eyeball` | 110 | 551 `sea` | Those whose class is eyeball world. |
| `sea-m` | 423 | 551 `sea` | Bodies in `sea` that go round a star, brown dwarf or remnant under 3900 K, themselves or with their planet. |
| `sea-k` | 59 | 551 `sea` | Bodies in `sea` that go round a star, brown dwarf or remnant from 3900 to 5300 K, themselves or with their planet. |
| `sea-g` | 19 | 551 `sea` | Bodies in `sea` that go round a star, brown dwarf or remnant from 5300 to 6000 K, themselves or with their planet. |
| `sea-f` | 31 | 551 `sea` | Bodies in `sea` that go round a star, brown dwarf or remnant from 6000 to 7500 K, themselves or with their planet. |
| `sea-hotter` | 19 | 551 `sea` | Bodies in `sea` that go round a star, brown dwarf or remnant of 7500 K or more, themselves or with their planet. |
| `frozen-sea` | 27 | 19 691 `solid` | Solid bodies whose class is frozen sea world. |
| `snowball` | 108 | 19 691 `solid` | Solid bodies whose class is snowball world. |
| `steam` | 2 158 | 19 691 `solid` | Solid bodies whose class is steam world, steam body or steam lump. |
| `steam-m` | 958 | 2 158 `steam` | Bodies in `steam` that go round a star, brown dwarf or remnant under 3900 K, themselves or with their planet. |
| `steam-k` | 481 | 2 158 `steam` | Bodies in `steam` that go round a star, brown dwarf or remnant from 3900 to 5300 K, themselves or with their planet. |
| `steam-g` | 171 | 2 158 `steam` | Bodies in `steam` that go round a star, brown dwarf or remnant from 5300 to 6000 K, themselves or with their planet. |
| `steam-f` | 310 | 2 158 `steam` | Bodies in `steam` that go round a star, brown dwarf or remnant from 6000 to 7500 K, themselves or with their planet. |
| `steam-hotter` | 238 | 2 158 `steam` | Bodies in `steam` that go round a star, brown dwarf or remnant of 7500 K or more, themselves or with their planet. |
| `steam-bar` | 2 133 | 2 158 `steam` | Bodies in `steam` under more than 1 bar of air. |
| `steam-mantle` | 55 | 2 133 `steam-bar` | Those within 1 K of the ground over a mantle of 2000 K (`rockHeatAt`) at the pressure of their air. |
| `steam-unwalked` | 1 835 | 2 133 `steam-bar` | Those whose climate is not followed through a past. |
| `veiled` | 661 | 19 691 `solid` | Solid bodies under more than 10 atmospheres of air whose class is named by the gas that leads it by mass, or is veiled world. |
| `lava` | 304 | 19 691 `solid` | Solid bodies whose class is lava world, lava body or lava lump. |
| `ice` | 10 200 | 19 691 `solid` | Solid bodies whose class is ice world, ice body or ice lump. |
| `desert` | 359 | 19 691 `solid` | Solid bodies whose class is desert world, desert body or desert lump. |
| `barren` | 5 323 | 19 691 `solid` | Solid bodies whose class is barren world, barren body or barren lump. |
| `molten-some` | 2 337 | 19 691 `solid` | Solid bodies with some of their ground molten (`moltenOf` over 0). |
| `molten-half` | 2 011 | 19 691 `solid` | Solid bodies with half of their ground molten or more. |
| `oxygen-0.2` | 161 | 19 691 `solid` | Solid bodies under more than 0.2 bar of oxygen. |
| `oxygen-1` | 146 | 19 691 `solid` | Solid bodies under more than 1 bar of oxygen. |
| `oxygen-10` | 121 | 19 691 `solid` | Solid bodies under more than 10 bar of oxygen. |
| `oxygen-100` | 96 | 19 691 `solid` | Solid bodies under more than 100 bar of oxygen. |
| `oxygen-1000` | 56 | 19 691 `solid` | Solid bodies under more than 1000 bar of oxygen. |
| `oxygen-10000` | 7 | 19 691 `solid` | Solid bodies under more than 10000 bar of oxygen. |
| `oxygen-0.2-sea` | 2 | 161 `oxygen-0.2` | Those that are in `sea`. |
| `methane-1` | 298 | 19 691 `solid` | Solid bodies whose rock gave gas that reduces, holding more than 1 in a million of methane by mole, from their rock and the life in it. |
| `methane-10` | 268 | 19 691 `solid` | Solid bodies whose rock gave gas that reduces, holding more than 10 in a million of methane by mole, from their rock and the life in it. |
| `dioxide-0.1` | 1 291 | 19 691 `solid` | Solid bodies under more than 0.1 bar of carbon dioxide. |
| `capped` | 73 | 19 691 `solid` | Solid bodies whose cap of carbon dioxide covers the coldest tenth of them (`CAPPED`) over a cage of clathrate, so what it cannot hold there sinks. |
| `thin` | 14 246 | 19 691 `solid` | Solid bodies under less than 10 mbar of air. |
| `thin-100m` | 8 714 | 14 246 `thin` | Those with more than 100 m of water outside their rock, laid over them as ice of 917 kg/m³. |
| `thin-100m-iced` | 8 608 | 8 714 `thin-100m` | Those of them with ice over 0.95 of their face or more. |
| `thin-100m-warm` | 19 | 8 714 `thin-100m` | Those of them whose warmest band is over 273.15 K in the mean of the year. |
| `thin-1km` | 8 627 | 14 246 `thin` | Those with more than 1 km of water outside their rock, laid over them as ice of 917 kg/m³. |
| `thin-1km-iced` | 8 577 | 8 627 `thin-1km` | Those of them with ice over 0.95 of their face or more. |
| `thin-1km-warm` | 5 | 8 627 `thin-1km` | Those of them whose warmest band is over 273.15 K in the mean of the year. |
| `thin-10km` | 7 967 | 14 246 `thin` | Those with more than 10 km of water outside their rock, laid over them as ice of 917 kg/m³. |
| `thin-10km-iced` | 7 959 | 7 967 `thin-10km` | Those of them with ice over 0.95 of their face or more. |
| `thin-10km-warm` | 1 | 7 967 `thin-10km` | Those of them whose warmest band is over 273.15 K in the mean of the year. |
| `walked` | 3 400 | 19 691 `solid` | Solid bodies whose climate is followed through a past of one step or more; that of the others is found at the age read alone. |
| `zone` | 490 | 19 691 `solid` | Solid bodies of 0.1 to 10 Earths with 10^-5 of their mass or more as water outside their rock, between the runaway greenhouse for their mass and the maximum greenhouse of Kopparapu and others (2014) of a star on the main sequence of 2600 to 7200 K. |
| `zone-open` | 159 | 490 `zone` | Those with 10 mbar of air or more and open water, below 330 K. |
| `zone-hot` | 147 | 490 `zone` | Those with 10 mbar of air or more at 330 K or more. |
| `zone-cycling` | 0 | 490 `zone` | Those with 10 mbar of air or more and no open water, below 330 K, whose last step of the past takes turns between frozen and open. |
| `zone-frozen` | 75 | 490 `zone` | Those with 10 mbar of air or more and no open water, below 330 K, that do not cycle. |
| `zone-thin` | 109 | 490 `zone` | Those under less than 10 mbar of air. |
| `braked` | 6 202 | 19 691 `solid` | Solid bodies that circle a star, brown dwarf or remnant and whose spin it has braked to a whole or half number of turns an orbit. |
| `braked-1` | 6 116 | 6 202 `braked` | Those that turn once an orbit. |
| `braked-3:2` | 73 | 6 202 `braked` | Those that turn three times in two orbits. |
| `living` | 79 | 19 691 `solid` | Solid bodies alive at their age. |
| `living-m` | 65 | 79 `living` | Bodies in `living` that go round a star, brown dwarf or remnant under 3900 K, themselves or with their planet. |
| `living-k` | 2 | 79 `living` | Bodies in `living` that go round a star, brown dwarf or remnant from 3900 to 5300 K, themselves or with their planet. |
| `living-g` | 0 | 79 `living` | Bodies in `living` that go round a star, brown dwarf or remnant from 5300 to 6000 K, themselves or with their planet. |
| `living-f` | 5 | 79 `living` | Bodies in `living` that go round a star, brown dwarf or remnant from 6000 to 7500 K, themselves or with their planet. |
| `living-hotter` | 7 | 79 `living` | Bodies in `living` that go round a star, brown dwarf or remnant of 7500 K or more, themselves or with their planet. |
| `living-methane-10` | 17 | 79 `living` | Those holding more than 10 in a million of methane by mole. |
| `living-methane-100` | 12 | 79 `living` | Those holding more than 100 in a million of methane by mole, the least of the Archean. |
| `living-haze-due` | 3 | 12 `living-methane-100` | Those whose methane is at least a tenth of their carbon dioxide by mole, where haze would form; haze is not made. |
| `living-oxygen` | 0 | 79 `living` | Those whose oxygen is over 10^-5 of the Earth's now, 0.2095 by mole, from life or not. |
| `living-oxygenic` | 4 | 79 `living` | Those whose life makes oxygen at their age. |
| `living-oxygenic-risen` | 0 | 4 `living-oxygenic` | Those whose oxygen is over 10^-5 of the Earth's now. |
| `living-ever` | 102 | 19 691 `solid` | Solid bodies in which life began at least once. |
| `living-again` | 34 | 102 `living-ever` | Those in which it began again after an end. |
| `living-ended-dry` | 5 | 102 `living-ever` | Those not alive at their age whose life last ended as their sea dried away. |
| `living-ended-hot` | 9 | 102 `living-ever` | Those not alive at their age whose life last ended as their coldest band passed 395 K. |
| `window` | 200 | 19 691 `solid` | Solid bodies whose window to life was ever open, by the surface or by vents. |
| `window-surface` | 0 | 200 `window` | Those open by the surface alone. |
| `window-vents` | 178 | 200 `window` | Those open by vents alone. |
| `window-both` | 22 | 200 `window` | Those open by both, at one time or another. |
| `habitable-lifeless` | 35 | 19 691 `solid` | Solid bodies with a billion years or more open to life under 395 K in which life never began. |
| `stars` | 1 985 | 24 011 `bodies` | Bodies born as stars of 0.075 Suns or more, remnants among them. |
| `stars-poor` | 433 | 1 985 `stars` | Those with [Fe/H] under −0.2, the iron of the cloud of their system. |
| `stars-rich` | 210 | 1 985 `stars` | Those with [Fe/H] of +0.2 or more. |
| `stars-white` | 121 | 1 985 `stars` | Those whose class is white dwarf. |
| `stars-giant` | 31 | 1 985 `stars` | Those whose class is a giant of any shade, supergiants and subgiants not among them. |
| `stars-subgiant` | 13 | 1 985 `stars` | Those whose class is a subgiant of any shade. |
| `stars-prime` | 1 702 | 1 985 `stars` | Those in their prime, on the main sequence. |
| `suns` | 237 | 1 702 `stars-prime` | Those of 0.8 to 1.25 Suns. |
| `suns-giant` | 30 | 237 `suns` | Those with a body of M sin i under 13 Jupiters inside 2.5 AU that moves them by more than 20 m/s along the sight. |
| `suns-hot` | 21 | 237 `suns` | Those with a body of M sin i from 0.1 to 13 Jupiters on an orbit shorter than 10 days. |
| `suns-poor` | 124 | 237 `suns` | Those with [Fe/H] from −0.5 to 0. |
| `suns-rich` | 20 | 237 `suns` | Those with [Fe/H] from +0.25 to +0.5. |
| `suns-fischer` | 21 | 237 `suns` | Those with a body of M sin i under 13 Jupiters on an orbit shorter than 4 years that moves them by more than 30 m/s along the sight. |
| `suns-fischer-poor` | 9 | 21 `suns-fischer` | Those with [Fe/H] from −0.5 to 0. |
| `suns-fischer-rich` | 1 | 21 `suns-fischer` | Those with [Fe/H] from +0.25 to +0.5. |
| `stars-light` | 568 | 1 702 `stars-prime` | Those of 0.2 to 0.6 Suns. |
| `stars-light-giant` | 13 | 568 `stars-light` | Those with a body of M sin i under 13 Jupiters inside 2.5 AU that moves them by more than 20 m/s along the sight. |
| `stars-heavy` | 6 | 1 985 `stars` | Those of 1.3 to 2.0 Suns whose class is a subgiant. |
| `stars-heavy-giant` | 1 | 6 `stars-heavy` | Those with a body of M sin i under 13 Jupiters inside 2.5 AU that moves them by more than 20 m/s along the sight. |
| `stars-surveyed` | 930 | 1 702 `stars-prime` | Those of 0.2 to 5 Suns with no other star giving a hundredth of their light or more 0.02 to 3 arcseconds from them on the sky at 45.2 parsecs. |
| `stars-surveyed-weighed` | 2464.8 | 930 `stars-surveyed` | Those weighed each by their mass over 1.75 Suns to the power −0.85, as equation 7 of Nielsen and others (2019) weighs brown dwarfs by the mass of their star. |
| `stars-imaging` | 173 | 930 `stars-surveyed` | Those of 1.5 to 5 Suns. |
| `stars-m` | 540 | 1 702 `stars-prime` | Those of 0.1 to 0.64 Suns whose every other star leaves an orbit of 30 AU round them stable by Holman and Wiegert (1999) at a stretch of 0.5. |
| `stars-m-light` | 421 | 540 `stars-m` | Those of 0.41 Suns or less. |
| `stars-m-light-giant` | 0 | 421 `stars-m-light` | Those with a planet of 1 to 13 Jupiters inside 20 AU. |
| `stars-m-heavy` | 119 | 540 `stars-m` | Those of over 0.41 Suns. |
| `stars-m-heavy-giant` | 0 | 119 `stars-m-heavy` | Those with a planet of 1 to 13 Jupiters inside 20 AU. |
| `stars-low` | 1 016 | 1 702 `stars-prime` | Those of 0.088 to 0.71 Suns. |
| `stars-low-hot` | 0 | 1 016 `stars-low` | Those with a planet of 0.6 to 2 Jupiter radii on an orbit of 1 to 10 days. |
| `fgk` | 368 | 1 702 `stars-prime` | Those from 3900 to 7500 K with no other star giving three quarters of their light or more. |
| `hab` | 245 | 1 702 `stars-prime` | Those from 4800 to 6300 K. |
| `hab-alone` | 87 | 245 `hab` | Those with no other star. |
| `lenses` | 820 | 1 702 `stars-prime` | Those of 0.1 to 1.1 Suns with no body of 0.03 of their mass or more, or that they are 0.03 of, at a separation on the sky of 0.1 to 10 times 8.1 AU times their mass in Suns. |
| `planets` | 13 381 | 24 011 `bodies` | Bodies with iron, rock or ice in them under 13 Jupiters that circle a star, brown dwarf or remnant. |
| `imaged` | 0 | 13 381 `planets` | Planets of 5 to 13 Jupiters from 10 to 100 AU around a star in `stars-imaging`, each counted. |
| `dwarfs` | 19 | 24 011 `bodies` | Bodies of 13 to 80 Jupiters from 10 to 100 AU around a star in `stars-surveyed`, born as a star or in the disk, each counted. |
| `giants` | 299 | 24 011 `bodies` | Bodies but stars of 0.075 Suns or more around a star, brown dwarf or remnant, of M sin i from 30 to 6000 Earths. |
| `giants-stretch-0` | 256 | 299 `giants` | Those with a stretch from 0 to 0.1. |
| `giants-stretch-0.1` | 25 | 299 `giants` | Those with a stretch from 0.1 to 0.3. |
| `giants-stretch-0.3` | 5 | 299 `giants` | Those with a stretch from 0.3 to 0.5. |
| `giants-stretch-0.5` | 13 | 299 `giants` | Those with a stretch from 0.5 to 1. |
| `giants-sun` | 67 | 299 `giants` | Those that circle a star in `suns`. |
| `giants-sun-0.03` | 22 | 67 `giants-sun` | Those from 0.03 to 0.105 AU. |
| `giants-sun-0.1` | 6 | 67 `giants-sun` | Those from 0.105 to 0.37 AU. |
| `giants-sun-0.4` | 6 | 67 `giants-sun` | Those from 0.37 to 1.3 AU. |
| `giants-sun-1.3` | 10 | 67 `giants-sun` | Those from 1.3 to 4.6 AU. |
| `giants-sun-4.6` | 8 | 67 `giants-sun` | Those from 4.6 to 16 AU. |
| `giants-sun-16` | 3 | 67 `giants-sun` | Those from 16 to 30 AU. |
| `small-fgk` | 951 | 13 381 `planets` | Planets of 1 to 4 Earth radii on orbits of 0.5 to 128 days around a star in `fgk`. |
| `small-fgk-1-0.5` | 174 | 951 `small-fgk` | Those of 1 to 2 Earth radii on orbits of 0.5 to 8 days. |
| `small-fgk-1-8` | 169 | 951 `small-fgk` | Those of 1 to 2 Earth radii on orbits of 8 to 32 days. |
| `small-fgk-1-32` | 161 | 951 `small-fgk` | Those of 1 to 2 Earth radii on orbits of 32 to 128 days. |
| `small-fgk-2-0.5` | 260 | 951 `small-fgk` | Those of 2 to 4 Earth radii on orbits of 0.5 to 8 days. |
| `small-fgk-2-8` | 117 | 951 `small-fgk` | Those of 2 to 4 Earth radii on orbits of 8 to 32 days. |
| `small-fgk-2-32` | 70 | 951 `small-fgk` | Those of 2 to 4 Earth radii on orbits of 32 to 128 days. |
| `hab-zone` | 18 | 13 381 `planets` | Planets of 0.5 to 1.5 Earth radii around a star in `hab` whose light at their half-axis lies between the runaway greenhouse of an Earth and the maximum greenhouse of Kopparapu and others (2014). |
| `hab-zone-alone` | 7 | 18 `hab-zone` | Those whose star has no other star. |
| `lenses-cold` | 33 | 13 381 `planets` | Planets around a star in `lenses` of 5·10^-5 to 0.03 of its mass whose separation on the sky over 8.1 AU times its mass in Suns, the separation of Suzuki and others (2016), is from 0.3 to 5. |
| `pairs` | 2 378 | 13 381 `planets` | Planets of 1 Earth radius or more on orbits shorter than 100 days with another such planet next inside them around their star: each pair counted by its outer planet. |
| `pairs-hill-10` | 15 | 2 378 `pairs` | Those whose orbits lie under 10 mutual Hill radii apart. |
| `pairs-hill-20` | 634 | 2 378 `pairs` | Those whose orbits lie 10 to 20 mutual Hill radii apart. |
| `pairs-hill-wide` | 1 729 | 2 378 `pairs` | Those whose orbits lie 20 or more mutual Hill radii apart. |
| `pairs-like` | 1 655 | 2 378 `pairs` | Those whose outer planet is under 1.14 times as wide as the inner one. |
| `pairs-larger` | 1 332 | 2 378 `pairs` | Those whose outer planet is the larger. |
| `inner-many` | 3 331 | 13 381 `planets` | Planets of 1 Earth radius or more on orbits shorter than 100 days with another such planet around their star. |
| `inner-many-round` | 2 853 | 3 331 `inner-many` | Those with a stretch under 0.05. |
| `inner-many-stretched` | 174 | 3 331 `inner-many` | Those with a stretch of 0.1 or more. |
| `rocky` | 185 | 13 381 `planets` | Planets of 0.5 to 10 Earths under 2 Earth radii with no gas from the disk and under 0.05 of ice around a star in its prime of 4500 to 6500 K. |
| `rocky-poor` | 1 | 185 `rocky` | Those whose iron is under 0.25 of their iron and rock. |
| `rocky-rich` | 0 | 185 `rocky` | Those whose iron is of 0.40 or more of their iron and rock. |
| `rocky-below` | 0 | 185 `rocky` | Those whose iron share is under that of the solids of their cloud by more than 0.05 inside the sulfur line. |
| `rocky-own` | 185 | 185 `rocky` | Those whose iron share is within 0.05 of that of the solids of their cloud inside the sulfur line. |
| `rocky-above` | 0 | 185 `rocky` | Those whose iron share is over that of the solids of their cloud by 0.05 or more inside the sulfur line. |
| `young-3` | 36 | 1 985 `stars` | Stars of 0.13 Suns or more read at under 3 million years. |
| `young-3-gas` | 16 | 36 `young-3` | Those with a disk that holds gas and dust and reaches in to where dust is 900 K or hotter, the square of 1500 K over 900 K times the edge where it is 1500 K. |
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
| 0.1 to 0.18 | 202 | 90 |
| 0.18 to 0.32 | 204 | 137 |
| 0.32 to 0.56 | 186 | 141 |
| 0.56 to 0.8 | 118 | 108 |
| 0.8 to 1 | 70 | 65 |
| 1 to 1.25 | 89 | 74 |
| 1.25 to 1.6 | 97 | 77 |
| 1.6 to 2 | 72 | 56 |

S_bin as Moe and Kratter (2021) define it: the share of hosts with a companion of at least 0.075 Suns in a range over that share of the stars of their masses, each bin of mass weighed by its hosts, with the Poisson error of the hosts. Within 32 AU the range is of the half-axis, as radial velocities find it; from 32 to 320 AU of the separation on the sky, as imaging finds it, and of companions in their prime only. Beside it the measured S_bin.

| Range (AU) | By | Stars with one | Hosts with one | Hosts with one if as the stars | S_bin | Measured |
| --- | --- | ---: | ---: | ---: | ---: | --- |
| 0 to 1 | half-axis | 60 | 0 | 46.80 | 0.00 ± 0.02 | 0, their model |
| 1 to 3.2 | half-axis | 46 | 10 | 34.13 | 0.29 ± 0.09 | under 0.07 |
| 3.2 to 10 | half-axis | 52 | 27 | 38.29 | 0.71 ± 0.14 | 0.14 (0.06 to 0.25) |
| 10 to 32 | half-axis | 51 | 33 | 37.91 | 0.87 ± 0.15 | 0.29 (0.19 to 0.48) |
| 32 to 100 | sky | 36 | 29 | 29.43 | 0.99 ± 0.18 | 0.62 (0.39 to 0.85) |
| 100 to 320 | sky | 27 | 24 | 22.17 | 1.08 ± 0.22 | 0.87 (0.65 to 1.09) |

Tracks: the planets in gas under 0.3 Jupiters, whose heat from inside is read from the table of tracks of cooling (`GAS_COOLINGS` in `src/coolings.ts`), and those of them past where it was made. Each of these reads the value the table has at its edge.

| Planets | Number |
| --- | ---: |
| read from the table | 1 849 |
| lighter than its lightest | 0 |
| next to a share of gas at which the full track finds no width | 1 |

Flaws: solid bodies whose parts disagree with each other by `flawsOf`, the flaws `pnpm consistency` finds, in each system above at its own age and in the first 1 000 made again at 0.03 billion years. A flaw fails the census, naming its seed, body and flaw, and no sheet is written, so each count of flawed bodies here is 0.

| Read at | Systems | Solid bodies | Flawed |
| --- | ---: | ---: | ---: |
| its own age | 1 500 | 19 691 | 0 |
| 0.03 billion years | 1 000 | 12 746 | 0 |

Detail: the solid bodies of the first 200 systems, each made again at details 2 and 4 right after detail 1, its answer at each read by the name of the body (issue #45). An answer that hangs on the length of a step is a fault of the model.

| Row | Number | Of | What is counted |
| --- | ---: | ---: | --- |
| `detail-bodies` | 2 538 |  | Solid bodies found by their name in their system at detail 1 and at 2. |
| `detail-lone` | 0 |  | Solid bodies found at detail 1 or at 2 but not at both. |
| `detail-heat` | 28 | 2 538 `detail-bodies` | Those whose heat differs by more than 5 K between detail 1 and 2. |
| `detail-class` | 4 | 2 538 `detail-bodies` | Those of another class at detail 2 than at 1. |
| `detail-life` | 0 | 2 538 `detail-bodies` | Those that hold life at detail 1 or at 2 but not at both. |
| `detail-oxygen` | 1 | 2 538 `detail-bodies` | Those whose oxygen differs by more than a factor of 2 between detail 1 and 2, less than 0.01 bar counting as that. |
| `detail-unsettled` | 13 | 2 538 `detail-bodies` | Those whose heat at detail 4 is more than 5 K from that at 2 and further from it than 0.5 of the gap between 1 and 2, or whose class at 4 is not that at 2, or that are not found at 4. |

Turns: the past each solid body of the first 200 systems keeps (`vent.past`), at each detail above, read step by step (issue #530). A body counts once in a row. Those of the turned rows and of the spikes for another cause are named below with the steps that put them there, the first shown with its neighbours. `docs/held.json` in `packages/nature` holds the counts of turns, of spikes for another cause and of issue #45 above; a count over the one held fails the census.

| Row | Number | What is counted |
| --- | ---: | --- |
| `detail-turned-1` | 0 | Bodies whose state of a step, laid, frozen through, flooded or open, differs from both its neighbours at two steps in a row, at detail 1. |
| `detail-spiked-other-1` | 82 | Bodies with a step after 10 million years more than 10 K from both its neighbours the same way, for another cause, at detail 1. |
| `detail-spiked-star-1` | 62 | Bodies with a step after 10 million years more than 10 K from both its neighbours the same way, where the light of the step stands more than a tenth from a neighbour's, at detail 1. |
| `detail-spiked-impact-1` | 21 | Bodies with a step after 10 million years more than 10 K from both its neighbours the same way, on the step where its record of impacts begins, at detail 1. |
| `detail-turned-2` | 0 | Bodies whose state of a step, laid, frozen through, flooded or open, differs from both its neighbours at two steps in a row, at detail 2. |
| `detail-spiked-other-2` | 82 | Bodies with a step after 10 million years more than 10 K from both its neighbours the same way, for another cause, at detail 2. |
| `detail-spiked-star-2` | 40 | Bodies with a step after 10 million years more than 10 K from both its neighbours the same way, where the light of the step stands more than a tenth from a neighbour's, at detail 2. |
| `detail-spiked-impact-2` | 25 | Bodies with a step after 10 million years more than 10 K from both its neighbours the same way, on the step where its record of impacts begins, at detail 2. |
| `detail-turned-4` | 0 | Bodies whose state of a step, laid, frozen through, flooded or open, differs from both its neighbours at two steps in a row, at detail 4. |
| `detail-spiked-other-4` | 76 | Bodies with a step after 10 million years more than 10 K from both its neighbours the same way, for another cause, at detail 4. |
| `detail-spiked-star-4` | 31 | Bodies with a step after 10 million years more than 10 K from both its neighbours the same way, where the light of the step stands more than a tenth from a neighbour's, at detail 4. |
| `detail-spiked-impact-4` | 22 | Bodies with a step after 10 million years more than 10 K from both its neighbours the same way, on the step where its record of impacts begins, at detail 4. |

- `detail-spiked-other-1`: seed 1 Momion, barren world: 3 from 415 Myr, 1588 / 301 / 321 K
- `detail-spiked-other-1`: seed 1 Zenox, steam world: 1 from 4217 Myr, 1607 / 1841 / 731 K
- `detail-spiked-other-1`: seed 2 Rirath, oxygen world: 1 from 4217 Myr, 1710 / 1515 / 1532 K
- `detail-spiked-other-1`: seed 3 Artua, barren world: 1 from 562 Myr, 235 / 795 / 234 K
- `detail-spiked-other-1`: seed 4 Zetum, barren world: 1 from 1000 Myr, 382 / 407 / 381 K
- `detail-spiked-other-1`: seed 5 Haveis, barren world: 1 from 1334 Myr, 180 / 257 / 226 K
- `detail-spiked-other-1`: seed 11 Monon, barren world: 1 from 100 Myr, 512 / 663 / 507 K
- `detail-spiked-other-1`: seed 12 Harar, barren world: 1 from 589 Myr, 359 / 344 / 359 K
- `detail-spiked-other-1`: seed 13 Hamil, desert world: 1 from 21.5 Myr, 524 / 535 / 520 K
- `detail-spiked-other-1`: seed 13 Haran, barren world: 1 from 750 Myr, 1901 / 239 / 1400 K
- `detail-spiked-other-1`: seed 15 Hadoa, barren world: 1 from 178 Myr, 1608 / 1639 / 1551 K
- `detail-spiked-other-1`: seed 15 Sudos, barren world: 1 from 237 Myr, 1586 / 1680 / 269 K
- `detail-spiked-other-1`: seed 17 Nom, barren world: 1 from 484 Myr, 271 / 407 / 294 K
- `detail-spiked-other-1`: seed 18 Hanoth, barren world: 1 from 750 Myr, 2913 / 338 / 1400 K
- `detail-spiked-other-1`: seed 28 Elveis, barren world: 2 from 1633 Myr, 1612 / 1602 / 1623 K
- `detail-spiked-other-1`: seed 28 Notul, barren world: 2 from 2371 Myr, 534 / 267 / 288 K
- `detail-spiked-other-1`: seed 29 Suraon, barren world: 1 from 750 Myr, 1688 / 1805 / 237 K
- `detail-spiked-other-1`: seed 34 Olvea, barren world: 2 from 11.5 Myr, 804 / 821 / 488 K
- `detail-spiked-other-1`: seed 34 Rishaa, lava world: 1 from 56.2 Myr, 1544 / 1556 / 1165 K
- `detail-spiked-other-1`: seed 36 Kenor, snowball world: 2 from 44.3 Myr, 1226 / 1238 / 1065 K
- `detail-spiked-other-1`: seed 36 Morais, barren world: 1 from 1053 Myr, 1178 / 1192 / 239 K
- `detail-spiked-other-1`: seed 36 Ridoon, barren world: 1 from 1046 Myr, 273 / 284 / 190 K
- `detail-spiked-other-1`: seed 51 Elnoth, barren world: 1 from 316 Myr, 1529 / 1856 / 240 K
- `detail-spiked-other-1`: seed 54 Hashaon, barren world: 1 from 20.6 Myr, 1591 / 376 / 405 K
- `detail-spiked-other-1`: seed 54 Rion, barren world: 1 from 10.7 Myr, 1559 / 989 / 1012 K
- `detail-spiked-other-1`: seed 54 Tatus, barren world: 1 from 422 Myr, 252 / 819 / 251 K
- `detail-spiked-other-1`: seed 58 Ridoon, lava world: 1 from 178 Myr, 2033 / 1586 / 1598 K
- `detail-spiked-other-1`: seed 59 Oldos, desert world: 1 from 750 Myr, 374 / 424 / 314 K
- `detail-spiked-other-1`: seed 62 Artux, carbon dioxide world: 2 from 75.0 Myr, 1576 / 1598 / 1554 K
- `detail-spiked-other-1`: seed 62 Suver, carbon dioxide world: 1 from 3162 Myr, 2184 / 562 / 1404 K
- `detail-spiked-other-1`: seed 62 Vimim, carbon dioxide world: 1 from 1334 Myr, 825 / 810 / 940 K
- `detail-spiked-other-1`: seed 62 Zeral, oxygen world: 2 from 237 Myr, 761 / 751 / 789 K
- `detail-spiked-other-1`: seed 64 Arlis, barren world: 3 from 304 Myr, 2284 / 4412 / 3729 K
- `detail-spiked-other-1`: seed 72 Keves, barren world: 2 from 879 Myr, 1393 / 444 / 458 K
- `detail-spiked-other-1`: seed 72 Modox, steam world: 2 from 562 Myr, 2158 / 2124 / 2443 K
- `detail-spiked-other-1`: seed 74 Rinor, ice world: 3 from 189 Myr, 1153 / 245 / 365 K
- `detail-spiked-other-1`: seed 74 Rishax, snowball world: 8 from 51.7 Myr, 288 / 272 / 298 K
- `detail-spiked-other-1`: seed 78 Armim, barren world: 1 from 190 Myr, 1395 / 593 / 605 K
- `detail-spiked-other-1`: seed 81 Olmia, barren world: 1 from 422 Myr, 2832 / 438 / 1400 K
- `detail-spiked-other-1`: seed 83 Modos, carbon dioxide world: 2 from 1334 Myr, 985 / 1757 / 1013 K
- `detail-spiked-other-1`: seed 83 Surax, carbon dioxide world: 3 from 100 Myr, 3811 / 774 / 1556 K
- `detail-spiked-other-1`: seed 83 Tatun, barren world: 1 from 178 Myr, 2663 / 576 / 1404 K
- `detail-spiked-other-1`: seed 89 Olnoa, barren world: 1 from 178 Myr, 1625 / 1696 / 1679 K
- `detail-spiked-other-1`: seed 90 Moshas, barren world: 3 from 1000 Myr, 2671 / 308 / 1401 K
- `detail-spiked-other-1`: seed 90 Motua, barren world: 1 from 750 Myr, 1553 / 1754 / 239 K
- `detail-spiked-other-1`: seed 104 Morax, barren world: 1 from 1000 Myr, 3346 / 483 / 1400 K
- `detail-spiked-other-1`: seed 104 Olth, barren world: 2 from 562 Myr, 374 / 412 / 359 K
- `detail-spiked-other-1`: seed 109 Tax, ocean world: 1 from 615 Myr, 280 / 236 / 260 K
- `detail-spiked-other-1`: seed 116 Hamion, barren world: 2 from 63.7 Myr, 1600 / 409 / 1203 K
- `detail-spiked-other-1`: seed 116 Vinoon, barren world: 1 from 63.8 Myr, 1523 / 325 / 348 K
- `detail-spiked-other-1`: seed 117 Novex, barren world: 1 from 1000 Myr, 351 / 1031 / 355 K
- `detail-spiked-other-1`: seed 118 Modos, barren world: 1 from 1334 Myr, 263 / 275 / 251 K
- `detail-spiked-other-1`: seed 118 Noves, barren world: 1 from 1334 Myr, 318 / 892 / 319 K
- `detail-spiked-other-1`: seed 121 Ria, desert world: 2 from 15.4 Myr, 900 / 866 / 898 K
- `detail-spiked-other-1`: seed 125 Arm, barren world: 2 from 39.8 Myr, 2020 / 692 / 1404 K
- `detail-spiked-other-1`: seed 125 Ridom, barren world: 1 from 319 Myr, 818 / 833 / 815 K
- `detail-spiked-other-1`: seed 126 Monol, oxygen world: 2 from 750 Myr, 3048 / 2963 / 3081 K
- `detail-spiked-other-1`: seed 127 Sulir, carbon dioxide world: 2 from 185 Myr, 979 / 1005 / 962 K
- `detail-spiked-other-1`: seed 151 Olnol, barren world: 1 from 1417 Myr, 2794 / 691 / 1403 K
- `detail-spiked-other-1`: seed 151 Vinois, barren world: 1 from 1778 Myr, 2019 / 413 / 1401 K
- `detail-spiked-other-1`: seed 157 Zeras, barren world: 1 from 562 Myr, 2093 / 274 / 1404 K
- `detail-spiked-other-1`: seed 165 Tados, barren world: 1 from 2371 Myr, 239 / 276 / 253 K
- `detail-spiked-other-1`: seed 165 Tanom, carbon dioxide world: 2 from 1778 Myr, 1619 / 342 / 1402 K
- `detail-spiked-other-1`: seed 167 Elsham, barren world: 1 from 2371 Myr, 2969 / 227 / 1400 K
- `detail-spiked-other-1`: seed 171 Zedox, barren world: 1 from 42.2 Myr, 584 / 570 / 580 K
- `detail-spiked-other-1`: seed 172 Sunom, snowball world: 8 from 300 Myr, 265 / 424 / 252 K
- `detail-spiked-other-1`: seed 178 Keshath, barren world: 2 from 422 Myr, 226 / 255 / 241 K
- `detail-spiked-other-1`: seed 178 Olnox, barren world: 1 from 1334 Myr, 326 / 1043 / 327 K
- `detail-spiked-other-1`: seed 180 Halir, barren world: 1 from 1000 Myr, 2644 / 282 / 1401 K
- `detail-spiked-other-1`: seed 181 Tamion, lava world: 1 from 1000 Myr, 694 / 1531 / 1510 K
- `detail-spiked-other-1`: seed 183 Vinor, barren world: 1 from 422 Myr, 271 / 357 / 268 K
- `detail-spiked-other-1`: seed 185 Elshaon, barren world: 2 from 56.2 Myr, 2155 / 2118 / 2136 K
- `detail-spiked-other-1`: seed 185 Norath, oxygen world: 1 from 237 Myr, 549 / 427 / 534 K
- `detail-spiked-other-1`: seed 185 Tashath, barren world: 1 from 56.2 Myr, 2229 / 363 / 1400 K
- `detail-spiked-other-1`: seed 191 Arlin, barren world: 1 from 75.0 Myr, 2417 / 578 / 1406 K
- `detail-spiked-other-1`: seed 191 Surath, oxygen world: 1 from 237 Myr, 1390 / 776 / 812 K
- `detail-spiked-other-1`: seed 191 Tanoa, barren world: 1 from 316 Myr, 1956 / 321 / 1400 K
- `detail-spiked-other-1`: seed 191 Zem, oxygen world: 2 from 316 Myr, 1838 / 1856 / 1844 K
- `detail-spiked-other-1`: seed 191 Zetun, carbon dioxide world: 2 from 56.2 Myr, 2151 / 2087 / 2104 K
- `detail-spiked-other-1`: seed 194 Nodoa, barren world: 1 from 1334 Myr, 2274 / 324 / 1402 K
- `detail-spiked-other-1`: seed 194 Nonom, barren world: 2 from 1393 Myr, 684 / 641 / 685 K
- `detail-spiked-other-1`: seed 200 Kever, snowball world: 4 from 108 Myr, 273 / 407 / 269 K
- `detail-spiked-other-2`: seed 1 Momion, barren world: 3 from 415 Myr, 1588 / 301 / 321 K
- `detail-spiked-other-2`: seed 1 Zenox, barren world: 1 from 4217 Myr, 1607 / 1841 / 1593 K
- `detail-spiked-other-2`: seed 3 Artua, barren world: 1 from 562 Myr, 235 / 796 / 234 K
- `detail-spiked-other-2`: seed 3 Eltua, barren world: 1 from 2738 Myr, 2575 / 187 / 1400 K
- `detail-spiked-other-2`: seed 3 Haves, barren world: 1 from 11.5 Myr, 1170 / 1260 / 1235 K
- `detail-spiked-other-2`: seed 4 Zetum, barren world: 1 from 1000 Myr, 382 / 407 / 381 K
- `detail-spiked-other-2`: seed 6 Riral, barren world: 1 from 17.8 Myr, 2368 / 537 / 1404 K
- `detail-spiked-other-2`: seed 11 Monon, barren world: 1 from 100 Myr, 512 / 663 / 512 K
- `detail-spiked-other-2`: seed 12 Harar, barren world: 1 from 589 Myr, 359 / 344 / 359 K
- `detail-spiked-other-2`: seed 13 Elnox, lava world: 1 from 562 Myr, 571 / 551 / 585 K
- `detail-spiked-other-2`: seed 15 Sudos, barren world: 1 from 237 Myr, 1614 / 1644 / 1332 K
- `detail-spiked-other-2`: seed 17 Nom, barren world: 1 from 484 Myr, 271 / 411 / 294 K
- `detail-spiked-other-2`: seed 18 Hanoth, barren world: 1 from 649 Myr, 2693 / 341 / 1400 K
- `detail-spiked-other-2`: seed 28 Elveis, barren world: 1 from 2054 Myr, 1628 / 1714 / 292 K
- `detail-spiked-other-2`: seed 28 Notul, barren world: 2 from 2054 Myr, 459 / 267 / 306 K
- `detail-spiked-other-2`: seed 29 Suraon, barren world: 1 from 750 Myr, 1770 / 1805 / 1650 K
- `detail-spiked-other-2`: seed 34 Notux, barren world: 2 from 11.5 Myr, 2501 / 555 / 1405 K
- `detail-spiked-other-2`: seed 34 Olvea, barren world: 2 from 11.5 Myr, 804 / 821 / 485 K
- `detail-spiked-other-2`: seed 36 Kenor, snowball world: 2 from 44.3 Myr, 1226 / 1238 / 1065 K
- `detail-spiked-other-2`: seed 36 Morais, barren world: 1 from 1053 Myr, 1178 / 1192 / 239 K
- `detail-spiked-other-2`: seed 36 Ridoon, barren world: 1 from 1046 Myr, 273 / 284 / 190 K
- `detail-spiked-other-2`: seed 49 Novel, barren world: 1 from 154 Myr, 249 / 735 / 247 K
- `detail-spiked-other-2`: seed 51 Elnoth, barren world: 1 from 365 Myr, 1782 / 2000 / 240 K
- `detail-spiked-other-2`: seed 54 Hashaon, barren world: 1 from 20.6 Myr, 1591 / 376 / 405 K
- `detail-spiked-other-2`: seed 54 Tatus, barren world: 1 from 422 Myr, 251 / 820 / 250 K
- `detail-spiked-other-2`: seed 59 Oldos, desert world: 1 from 750 Myr, 409 / 425 / 400 K
- `detail-spiked-other-2`: seed 60 Elon, barren world: 2 from 17.8 Myr, 701 / 721 / 633 K
- `detail-spiked-other-2`: seed 60 Rituth, barren world: 1 from 42.2 Myr, 3398 / 678 / 1402 K
- `detail-spiked-other-2`: seed 62 Artux, carbon dioxide world: 1 from 2371 Myr, 893 / 864 / 1020 K
- `detail-spiked-other-2`: seed 62 Suver, carbon dioxide world: 1 from 2738 Myr, 2184 / 566 / 1404 K
- `detail-spiked-other-2`: seed 62 Zeral, oxygen world: 1 from 274 Myr, 752 / 696 / 789 K
- `detail-spiked-other-2`: seed 64 Arlis, barren world: 3 from 304 Myr, 2284 / 4412 / 3729 K
- `detail-spiked-other-2`: seed 72 Keves, barren world: 2 from 879 Myr, 1393 / 444 / 458 K
- `detail-spiked-other-2`: seed 72 Modox, steam world: 2 from 649 Myr, 2124 / 2076 / 2443 K
- `detail-spiked-other-2`: seed 74 Rinor, ice world: 3 from 189 Myr, 1150 / 245 / 365 K
- `detail-spiked-other-2`: seed 74 Rishax, snowball world: 51 from 51.7 Myr, 286 / 271 / 365 K
- `detail-spiked-other-2`: seed 74 Tasham, barren world: 1 from 178 Myr, 1723 / 1745 / 1733 K
- `detail-spiked-other-2`: seed 78 Armim, barren world: 1 from 190 Myr, 1395 / 593 / 606 K
- `detail-spiked-other-2`: seed 81 Olmia, barren world: 1 from 365 Myr, 2832 / 552 / 1400 K
- `detail-spiked-other-2`: seed 83 Modos, carbon dioxide world: 1 from 1155 Myr, 985 / 1740 / 996 K
- `detail-spiked-other-2`: seed 83 Surax, carbon dioxide world: 2 from 100 Myr, 3350 / 774 / 1556 K
- `detail-spiked-other-2`: seed 83 Tatun, barren world: 1 from 154 Myr, 2663 / 575 / 1404 K
- `detail-spiked-other-2`: seed 89 Olnoa, barren world: 1 from 205 Myr, 1683 / 1740 / 1675 K
- `detail-spiked-other-2`: seed 89 Suven, snowball world: 6 from 327 Myr, 291 / 268 / 415 K
- `detail-spiked-other-2`: seed 90 Moshas, barren world: 1 from 866 Myr, 2585 / 308 / 1401 K
- `detail-spiked-other-2`: seed 90 Motua, barren world: 1 from 866 Myr, 1754 / 1791 / 239 K
- `detail-spiked-other-2`: seed 104 Morax, barren world: 1 from 866 Myr, 3346 / 483 / 1400 K
- `detail-spiked-other-2`: seed 104 Notuis, barren world: 1 from 23.7 Myr, 411 / 501 / 469 K
- `detail-spiked-other-2`: seed 104 Olth, barren world: 1 from 562 Myr, 374 / 412 / 360 K
- `detail-spiked-other-2`: seed 109 Tax, ocean world: 1 from 606 Myr, 282 / 236 / 260 K
- `detail-spiked-other-2`: seed 116 Hamion, barren world: 2 from 63.7 Myr, 1600 / 409 / 1203 K
- `detail-spiked-other-2`: seed 116 Vinoon, barren world: 3 from 63.8 Myr, 1523 / 325 / 347 K
- `detail-spiked-other-2`: seed 117 Novex, barren world: 2 from 316 Myr, 2401 / 354 / 1403 K
- `detail-spiked-other-2`: seed 118 Noves, barren world: 1 from 1155 Myr, 318 / 882 / 340 K
- `detail-spiked-other-2`: seed 121 Ria, desert world: 2 from 15.4 Myr, 900 / 866 / 897 K
- `detail-spiked-other-2`: seed 125 Arm, barren world: 3 from 36.5 Myr, 2018 / 690 / 1404 K
- `detail-spiked-other-2`: seed 125 Ridom, barren world: 1 from 319 Myr, 818 / 833 / 815 K
- `detail-spiked-other-2`: seed 126 Monol, lava world: 2 from 750 Myr, 3048 / 2963 / 3041 K
- `detail-spiked-other-2`: seed 126 Tais, lava world: 1 from 866 Myr, 1986 / 1406 / 1423 K
- `detail-spiked-other-2`: seed 127 Sulir, carbon dioxide world: 4 from 10.0 Myr, 2634 / 799 / 1449 K
- `detail-spiked-other-2`: seed 144 Kelim, barren world: 1 from 866 Myr, 551 / 694 / 170 K
- `detail-spiked-other-2`: seed 146 Zemix, carbon dioxide world: 1 from 1540 Myr, 776 / 749 / 1457 K
- `detail-spiked-other-2`: seed 151 Hanor, carbon dioxide world: 1 from 316 Myr, 1397 / 950 / 1103 K
- `detail-spiked-other-2`: seed 151 Olnol, barren world: 1 from 1417 Myr, 2794 / 691 / 1403 K
- `detail-spiked-other-2`: seed 151 Vinois, barren world: 1 from 1540 Myr, 2019 / 443 / 1401 K
- `detail-spiked-other-2`: seed 165 Tados, barren world: 1 from 2371 Myr, 239 / 276 / 252 K
- `detail-spiked-other-2`: seed 167 Elsham, barren world: 1 from 2054 Myr, 2969 / 249 / 1400 K
- `detail-spiked-other-2`: seed 176 Rimith, barren world: 2 from 36.5 Myr, 2180 / 391 / 1401 K
- `detail-spiked-other-2`: seed 176 Suth, barren world: 1 from 100 Myr, 2672 / 428 / 1404 K
- `detail-spiked-other-2`: seed 178 Olnox, barren world: 1 from 1334 Myr, 326 / 1044 / 327 K
- `detail-spiked-other-2`: seed 181 Olvem, carbon dioxide world: 1 from 36.5 Myr, 740 / 727 / 741 K
- `detail-spiked-other-2`: seed 181 Tamion, carbon dioxide world: 1 from 866 Myr, 1444 / 1514 / 1484 K
- `detail-spiked-other-2`: seed 183 Vinor, barren world: 1 from 422 Myr, 271 / 357 / 271 K
- `detail-spiked-other-2`: seed 185 Elshaon, barren world: 2 from 75.0 Myr, 2126 / 2136 / 2118 K
- `detail-spiked-other-2`: seed 185 Norath, oxygen world: 1 from 237 Myr, 492 / 422 / 507 K
- `detail-spiked-other-2`: seed 185 Tashath, barren world: 1 from 56.2 Myr, 2098 / 363 / 1400 K
- `detail-spiked-other-2`: seed 191 Arlin, barren world: 1 from 75.0 Myr, 2371 / 578 / 1406 K
- `detail-spiked-other-2`: seed 191 Surath, oxygen world: 1 from 205 Myr, 1391 / 740 / 776 K
- `detail-spiked-other-2`: seed 191 Tanoa, barren world: 1 from 316 Myr, 1672 / 321 / 1400 K
- `detail-spiked-other-2`: seed 194 Nodoa, barren world: 1 from 1155 Myr, 2156 / 324 / 1402 K
- `detail-spiked-other-2`: seed 194 Nonom, barren world: 1 from 1393 Myr, 684 / 641 / 684 K
- `detail-spiked-other-2`: seed 200 Kever, snowball world: 7 from 108 Myr, 272 / 257 / 404 K
- `detail-spiked-other-4`: seed 1 Momion, barren world: 2 from 415 Myr, 1588 / 301 / 321 K
- `detail-spiked-other-4`: seed 1 Zenox, barren world: 1 from 4217 Myr, 1845 / 1999 / 1855 K
- `detail-spiked-other-4`: seed 3 Artua, barren world: 1 from 562 Myr, 235 / 796 / 233 K
- `detail-spiked-other-4`: seed 3 Eltua, barren world: 1 from 2738 Myr, 2026 / 187 / 1400 K
- `detail-spiked-other-4`: seed 4 Zetum, barren world: 1 from 1000 Myr, 382 / 407 / 381 K
- `detail-spiked-other-4`: seed 6 Riral, barren world: 1 from 16.5 Myr, 2197 / 546 / 1404 K
- `detail-spiked-other-4`: seed 12 Harar, barren world: 1 from 589 Myr, 359 / 343 / 359 K
- `detail-spiked-other-4`: seed 13 Elnox, lava world: 1 from 562 Myr, 572 / 551 / 576 K
- `detail-spiked-other-4`: seed 17 Harath, snowball world: 2 from 191 Myr, 169 / 453 / 342 K
- `detail-spiked-other-4`: seed 17 Nom, barren world: 1 from 453 Myr, 271 / 416 / 293 K
- `detail-spiked-other-4`: seed 18 Hanoth, barren world: 1 from 604 Myr, 2485 / 341 / 1400 K
- `detail-spiked-other-4`: seed 28 Elveis, barren world: 1 from 1655 Myr, 1612 / 1599 / 1617 K
- `detail-spiked-other-4`: seed 28 Notul, desert world: 4 from 1911 Myr, 389 / 267 / 295 K
- `detail-spiked-other-4`: seed 34 Notux, barren world: 2 from 11.5 Myr, 2398 / 555 / 1405 K
- `detail-spiked-other-4`: seed 34 Olvea, barren world: 1 from 11.5 Myr, 821 / 486 / 497 K
- `detail-spiked-other-4`: seed 36 Kenor, snowball world: 2 from 44.3 Myr, 1228 / 1240 / 1066 K
- `detail-spiked-other-4`: seed 36 Morais, barren world: 1 from 1053 Myr, 1178 / 1192 / 1092 K
- `detail-spiked-other-4`: seed 36 Ridoon, barren world: 1 from 1046 Myr, 273 / 284 / 190 K
- `detail-spiked-other-4`: seed 39 Nodor, barren world: 1 from 13.3 Myr, 330 / 596 / 350 K
- `detail-spiked-other-4`: seed 49 Novel, barren world: 3 from 154 Myr, 249 / 737 / 249 K
- `detail-spiked-other-4`: seed 54 Hashaon, barren world: 1 from 20.6 Myr, 1591 / 376 / 405 K
- `detail-spiked-other-4`: seed 54 Tatus, barren world: 1 from 392 Myr, 251 / 808 / 250 K
- `detail-spiked-other-4`: seed 60 Elon, barren world: 1 from 15.4 Myr, 662 / 764 / 728 K
- `detail-spiked-other-4`: seed 60 Rituth, barren world: 1 from 39.2 Myr, 3152 / 685 / 1402 K
- `detail-spiked-other-4`: seed 62 Artux, carbon dioxide world: 1 from 2371 Myr, 883 / 867 / 1007 K
- `detail-spiked-other-4`: seed 62 Suver, carbon dioxide world: 2 from 2371 Myr, 2531 / 2184 / 2230 K
- `detail-spiked-other-4`: seed 64 Arlis, barren world: 3 from 304 Myr, 2284 / 4412 / 3729 K
- `detail-spiked-other-4`: seed 72 Keves, barren world: 2 from 879 Myr, 1393 / 444 / 458 K
- `detail-spiked-other-4`: seed 72 Modox, steam world: 4 from 649 Myr, 2102 / 2076 / 2173 K
- `detail-spiked-other-4`: seed 74 Rishax, snowball world: 51 from 51.7 Myr, 286 / 271 / 360 K
- `detail-spiked-other-4`: seed 78 Armim, barren world: 1 from 190 Myr, 1395 / 593 / 606 K
- `detail-spiked-other-4`: seed 81 Olmia, barren world: 1 from 340 Myr, 2832 / 552 / 1400 K
- `detail-spiked-other-4`: seed 83 Modos, carbon dioxide world: 6 from 10.0 Myr, 2617 / 814 / 1570 K
- `detail-spiked-other-4`: seed 83 Surax, carbon dioxide world: 3 from 93.1 Myr, 3162 / 774 / 1556 K
- `detail-spiked-other-4`: seed 83 Tatun, barren world: 1 from 143 Myr, 2568 / 575 / 1404 K
- `detail-spiked-other-4`: seed 89 Elshaon, barren world: 2 from 165 Myr, 1738 / 254 / 666 K
- `detail-spiked-other-4`: seed 89 Suven, snowball world: 1 from 328 Myr, 290 / 268 / 279 K
- `detail-spiked-other-4`: seed 90 Moshas, barren world: 1 from 866 Myr, 2406 / 308 / 1401 K
- `detail-spiked-other-4`: seed 90 Motua, barren world: 1 from 866 Myr, 1756 / 1790 / 239 K
- `detail-spiked-other-4`: seed 104 Morax, barren world: 1 from 806 Myr, 3346 / 483 / 1400 K
- `detail-spiked-other-4`: seed 104 Notuis, barren world: 1 from 23.7 Myr, 411 / 501 / 473 K
- `detail-spiked-other-4`: seed 109 Tax, ocean world: 1 from 604 Myr, 263 / 235 / 260 K
- `detail-spiked-other-4`: seed 116 Hamion, barren world: 2 from 63.7 Myr, 1600 / 409 / 1204 K
- `detail-spiked-other-4`: seed 116 Vinoon, barren world: 5 from 63.8 Myr, 1523 / 325 / 347 K
- `detail-spiked-other-4`: seed 117 Novex, barren world: 2 from 316 Myr, 2181 / 354 / 1403 K
- `detail-spiked-other-4`: seed 118 Noves, barren world: 1 from 1155 Myr, 318 / 882 / 340 K
- `detail-spiked-other-4`: seed 121 Armia, desert world: 1 from 15.4 Myr, 788 / 756 / 766 K
- `detail-spiked-other-4`: seed 121 Molir, lava world: 1 from 15.4 Myr, 1050 / 1027 / 1037 K
- `detail-spiked-other-4`: seed 121 Ria, desert world: 2 from 15.4 Myr, 900 / 866 / 881 K
- `detail-spiked-other-4`: seed 121 Vinoon, barren world: 1 from 16.5 Myr, 897 / 871 / 885 K
- `detail-spiked-other-4`: seed 125 Arm, barren world: 3 from 34.0 Myr, 2009 / 689 / 1404 K
- `detail-spiked-other-4`: seed 125 Ridom, barren world: 1 from 319 Myr, 818 / 833 / 815 K
- `detail-spiked-other-4`: seed 126 Monol, lava world: 1 from 750 Myr, 3048 / 2963 / 2986 K
- `detail-spiked-other-4`: seed 127 Sulir, carbon dioxide world: 4 from 185 Myr, 979 / 1005 / 962 K
- `detail-spiked-other-4`: seed 144 Kelim, barren world: 1 from 866 Myr, 567 / 699 / 526 K
- `detail-spiked-other-4`: seed 151 Hanor, carbon dioxide world: 1 from 294 Myr, 1242 / 1061 / 1105 K
- `detail-spiked-other-4`: seed 151 Olnol, barren world: 3 from 1417 Myr, 2794 / 691 / 1403 K
- `detail-spiked-other-4`: seed 157 Zeras, barren world: 1 from 422 Myr, 2083 / 2098 / 1671 K
- `detail-spiked-other-4`: seed 165 Tados, barren world: 1 from 2371 Myr, 239 / 276 / 252 K
- `detail-spiked-other-4`: seed 167 Elsham, barren world: 1 from 2054 Myr, 2131 / 249 / 1400 K
- `detail-spiked-other-4`: seed 176 Rimith, barren world: 2 from 34.0 Myr, 1854 / 395 / 1401 K
- `detail-spiked-other-4`: seed 176 Suth, barren world: 1 from 100 Myr, 2450 / 428 / 1404 K
- `detail-spiked-other-4`: seed 178 Olnox, barren world: 1 from 1241 Myr, 326 / 1046 / 326 K
- `detail-spiked-other-4`: seed 181 Tadois, barren world: 1 from 19.1 Myr, 1217 / 1228 / 924 K
- `detail-spiked-other-4`: seed 181 Tamion, carbon dioxide world: 1 from 750 Myr, 1422 / 1529 / 1511 K
- `detail-spiked-other-4`: seed 183 Vinor, barren world: 1 from 422 Myr, 271 / 357 / 273 K
- `detail-spiked-other-4`: seed 185 Elshaon, barren world: 1 from 115 Myr, 1621 / 280 / 1403 K
- `detail-spiked-other-4`: seed 185 Norath, oxygen world: 1 from 237 Myr, 496 / 427 / 468 K
- `detail-spiked-other-4`: seed 185 Tashath, barren world: 1 from 52.3 Myr, 2058 / 363 / 1400 K
- `detail-spiked-other-4`: seed 191 Arlin, barren world: 1 from 64.9 Myr, 2352 / 2363 / 1404 K
- `detail-spiked-other-4`: seed 191 Surath, oxygen world: 1 from 205 Myr, 809 / 740 / 762 K
- `detail-spiked-other-4`: seed 191 Tanoa, barren world: 1 from 294 Myr, 1672 / 321 / 1400 K
- `detail-spiked-other-4`: seed 191 Zetus, oxygen world: 2 from 2054 Myr, 710 / 637 / 680 K
- `detail-spiked-other-4`: seed 194 Nodoa, barren world: 1 from 1075 Myr, 1839 / 324 / 1402 K
- `detail-spiked-other-4`: seed 194 Nonom, barren world: 1 from 1393 Myr, 684 / 641 / 684 K
- `detail-spiked-other-4`: seed 200 Kever, snowball world: 1 from 107 Myr, 297 / 273 / 283 K

Unconverged: the systems in which each solver (`SOLVERS` in `src/solve.ts`) ran out of rounds before its tolerance, `rounds` without coming back to a round it had, in what they rest on while they were laid, at detail 1 for every system and at details 1, 2, 4 for the first 200. The row `number` is no solver: it counts the systems in which a value that is not a number was read, and stays 0. `rise-jump` closed round a jump of the climate itself, which no more rounds would meet. A result taken from a store carries the solvers that missed in it, so a system counts once however often it reads one. The count is a record: no answer reads it. A solver that seldom misses, any but `rounds`, `width`, `event`, `cold-trap`, `rime`, `rise`, `rise-jump`, is named below with the systems it missed in.

| Solver | detail 1, 1 500 systems | detail 1, first 200 | detail 2, first 200 | detail 4, first 200 |
| --- | ---: | ---: | ---: | ---: |
| `rounds` | 27 | 2 | 2 | 2 |
| `laying` | 0 | 0 | 0 | 0 |
| `leaving` | 0 | 0 | 0 | 0 |
| `width` | 62 | 4 | 4 | 4 |
| `walk-width` | 0 | 0 | 0 | 0 |
| `crossing` | 0 | 0 | 0 | 0 |
| `event` | 44 | 3 | 5 | 3 |
| `sending` | 0 | 0 | 0 | 0 |
| `root` | 0 | 0 | 0 | 0 |
| `relax` | 0 | 0 | 0 | 0 |
| `stirring` | 0 | 0 | 0 | 0 |
| `sharing` | 0 | 0 | 0 | 0 |
| `cold-trap` | 121 | 12 | 13 | 17 |
| `rime` | 447 | 55 | 51 | 52 |
| `rise` | 8 | 0 | 0 | 0 |
| `rise-jump` | 79 | 9 | 12 | 10 |
| `reach` | 0 | 0 | 0 | 0 |
| `loss-heat` | 0 | 0 | 0 | 0 |
| `orbit` | 0 | 0 | 0 | 0 |
| `vapor-heat` | 0 | 0 | 0 | 0 |
| `peak` | 0 | 0 | 0 | 0 |
| `ice-sending` | 0 | 0 | 0 | 0 |
| `vapor-flow` | 0 | 0 | 0 | 0 |
| `filling` | 0 | 0 | 0 | 0 |
| `escape` | 2 | 0 | 0 | 0 |
| `fled-share` | 0 | 0 | 0 | 0 |
| `fled-nitrogen` | 0 | 0 | 0 | 0 |
| `nights` | 0 | 0 | 0 | 0 |
| `number` | 0 | 0 | 0 | 0 |
| `mantle-oxygen` | 0 | 0 | 0 | 0 |
| `sea-heat` | 10 | 2 | 1 | 2 |
| `steps` | 13 | 3 | 3 | 3 |
| `wind` | 0 | 0 | 0 | 0 |

- `escape`: seed 234 at detail 1
- `escape`: seed 1101 at detail 1
- `sea-heat`: seed 36 at detail 1
- `sea-heat`: seed 36 at detail 4
- `sea-heat`: seed 185 at detail 1
- `sea-heat`: seed 185 at detail 2
- `sea-heat`: seed 185 at detail 4
- `sea-heat`: seed 221 at detail 1
- `sea-heat`: seed 286 at detail 1
- `sea-heat`: seed 289 at detail 1
- `sea-heat`: seed 620 at detail 1
- `sea-heat`: seed 857 at detail 1
- `sea-heat`: seed 1232 at detail 1
- `sea-heat`: seed 1236 at detail 1
- `sea-heat`: seed 1372 at detail 1
- `steps`: seed 7 at detail 1
- `steps`: seed 7 at detail 2
- `steps`: seed 7 at detail 4
- `steps`: seed 65 at detail 1
- `steps`: seed 65 at detail 2
- `steps`: seed 65 at detail 4
- `steps`: seed 162 at detail 1
- `steps`: seed 162 at detail 2
- `steps`: seed 162 at detail 4
- `steps`: seed 278 at detail 1
- `steps`: seed 541 at detail 1
- `steps`: seed 544 at detail 1
- `steps`: seed 630 at detail 1
- `steps`: seed 819 at detail 1
- `steps`: seed 953 at detail 1
- `steps`: seed 1083 at detail 1
- `steps`: seed 1132 at detail 1
- `steps`: seed 1332 at detail 1
- `steps`: seed 1357 at detail 1
