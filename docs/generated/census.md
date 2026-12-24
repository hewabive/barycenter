Made by `pnpm census` from `packages/nature/src` a5511c6f949dccef, by the rows of `packages/nature/census` 464070080abf98b1: 1500 systems of the set first (seeds 1 and up) in the process layout.

| Row | Number | Of | What is counted |
| --- | ---: | ---: | --- |
| `systems` | 1 500 |  | Systems made, each read at its own age. |
| `systems-sea` | 396 | 1 500 `systems` | Systems that hold a body counted in `sea`. |
| `bodies` | 23 994 |  | Bodies of those systems, stars, brown dwarfs and remnants among them. |
| `gas` | 2 300 | 23 994 `bodies` | Bodies with iron, rock or ice in them whose gas from the disk presses on what lies under it with 1000 bar or more: gas giants, ice giants and gas dwarfs, hot or not. |
| `solid` | 19 537 | 23 994 `bodies` | Bodies with iron, rock or ice in them that are not in `gas`: planets, moons and lumps. |
| `moons` | 7 809 | 19 537 `solid` | Solid bodies that circle a body with iron, rock or ice in it. |
| `sea` | 556 | 19 537 `solid` | Solid bodies with open water now: those whose class is ocean, sea, eyeball or living world. |
| `ocean` | 443 | 556 `sea` | Those whose class is ocean world. |
| `eyeball` | 102 | 556 `sea` | Those whose class is eyeball world. |
| `sea-m` | 441 | 556 `sea` | Bodies in `sea` that go round a star, brown dwarf or remnant under 3900 K, themselves or with their planet. |
| `sea-k` | 60 | 556 `sea` | Bodies in `sea` that go round a star, brown dwarf or remnant from 3900 to 5300 K, themselves or with their planet. |
| `sea-g` | 23 | 556 `sea` | Bodies in `sea` that go round a star, brown dwarf or remnant from 5300 to 6000 K, themselves or with their planet. |
| `sea-f` | 26 | 556 `sea` | Bodies in `sea` that go round a star, brown dwarf or remnant from 6000 to 7500 K, themselves or with their planet. |
| `sea-hotter` | 6 | 556 `sea` | Bodies in `sea` that go round a star, brown dwarf or remnant of 7500 K or more, themselves or with their planet. |
| `frozen-sea` | 13 | 19 537 `solid` | Solid bodies whose class is frozen sea world. |
| `snowball` | 96 | 19 537 `solid` | Solid bodies whose class is snowball world. |
| `steam` | 2 298 | 19 537 `solid` | Solid bodies whose class is steam world, steam body or steam lump. |
| `steam-m` | 1 011 | 2 298 `steam` | Bodies in `steam` that go round a star, brown dwarf or remnant under 3900 K, themselves or with their planet. |
| `steam-k` | 507 | 2 298 `steam` | Bodies in `steam` that go round a star, brown dwarf or remnant from 3900 to 5300 K, themselves or with their planet. |
| `steam-g` | 176 | 2 298 `steam` | Bodies in `steam` that go round a star, brown dwarf or remnant from 5300 to 6000 K, themselves or with their planet. |
| `steam-f` | 335 | 2 298 `steam` | Bodies in `steam` that go round a star, brown dwarf or remnant from 6000 to 7500 K, themselves or with their planet. |
| `steam-hotter` | 269 | 2 298 `steam` | Bodies in `steam` that go round a star, brown dwarf or remnant of 7500 K or more, themselves or with their planet. |
| `steam-bar` | 2 280 | 2 298 `steam` | Bodies in `steam` under more than 1 bar of air. |
| `steam-mantle` | 106 | 2 280 `steam-bar` | Those within 1 K of the ground over a mantle of 2000 K (`rockHeatAt`) at the pressure of their air. |
| `steam-unwalked` | 1 946 | 2 280 `steam-bar` | Those whose climate is not followed through a past. |
| `veiled` | 579 | 19 537 `solid` | Solid bodies under more than 10 atmospheres of air whose class is named by the gas that leads it by mass, or is veiled world. |
| `lava` | 323 | 19 537 `solid` | Solid bodies whose class is lava world, lava body or lava lump. |
| `ice` | 9 230 | 19 537 `solid` | Solid bodies whose class is ice world, ice body or ice lump. |
| `desert` | 318 | 19 537 `solid` | Solid bodies whose class is desert world, desert body or desert lump. |
| `barren` | 6 124 | 19 537 `solid` | Solid bodies whose class is barren world, barren body or barren lump. |
| `molten-some` | 2 478 | 19 537 `solid` | Solid bodies with some of their ground molten (`moltenOf` over 0). |
| `molten-half` | 2 136 | 19 537 `solid` | Solid bodies with half of their ground molten or more. |
| `oxygen-0.2` | 114 | 19 537 `solid` | Solid bodies under more than 0.2 bar of oxygen. |
| `oxygen-1` | 105 | 19 537 `solid` | Solid bodies under more than 1 bar of oxygen. |
| `oxygen-10` | 93 | 19 537 `solid` | Solid bodies under more than 10 bar of oxygen. |
| `oxygen-100` | 86 | 19 537 `solid` | Solid bodies under more than 100 bar of oxygen. |
| `oxygen-1000` | 70 | 19 537 `solid` | Solid bodies under more than 1000 bar of oxygen. |
| `oxygen-10000` | 10 | 19 537 `solid` | Solid bodies under more than 10000 bar of oxygen. |
| `oxygen-0.2-sea` | 1 | 114 `oxygen-0.2` | Those that are in `sea`. |
| `methane-1` | 275 | 19 537 `solid` | Solid bodies whose rock gave gas that reduces, holding more than 1 in a million of methane by mole, from their rock and the life in it. |
| `methane-10` | 256 | 19 537 `solid` | Solid bodies whose rock gave gas that reduces, holding more than 10 in a million of methane by mole, from their rock and the life in it. |
| `dioxide-0.1` | 1 416 | 19 537 `solid` | Solid bodies under more than 0.1 bar of carbon dioxide. |
| `capped` | 66 | 19 537 `solid` | Solid bodies whose cap of carbon dioxide covers the coldest tenth of them (`CAPPED`) over a cage of clathrate, so what it cannot hold there sinks. |
| `thin` | 14 005 | 19 537 `solid` | Solid bodies under less than 10 mbar of air. |
| `thin-100m` | 7 624 | 14 005 `thin` | Those with more than 100 m of water outside their rock, laid over them as ice of 917 kg/m³. |
| `thin-100m-iced` | 7 575 | 7 624 `thin-100m` | Those of them with ice over 0.95 of their face or more. |
| `thin-100m-warm` | 11 | 7 624 `thin-100m` | Those of them whose warmest band is over 273.15 K in the mean of the year. |
| `thin-1km` | 7 574 | 14 005 `thin` | Those with more than 1 km of water outside their rock, laid over them as ice of 917 kg/m³. |
| `thin-1km-iced` | 7 555 | 7 574 `thin-1km` | Those of them with ice over 0.95 of their face or more. |
| `thin-1km-warm` | 2 | 7 574 `thin-1km` | Those of them whose warmest band is over 273.15 K in the mean of the year. |
| `thin-10km` | 7 037 | 14 005 `thin` | Those with more than 10 km of water outside their rock, laid over them as ice of 917 kg/m³. |
| `thin-10km-iced` | 7 033 | 7 037 `thin-10km` | Those of them with ice over 0.95 of their face or more. |
| `thin-10km-warm` | 1 | 7 037 `thin-10km` | Those of them whose warmest band is over 273.15 K in the mean of the year. |
| `walked` | 4 119 | 19 537 `solid` | Solid bodies whose climate is followed through a past of one step or more; that of the others is found at the age read alone. |
| `zone` | 534 | 19 537 `solid` | Solid bodies of 0.1 to 10 Earths with 10^-5 of their mass or more as water outside their rock, between the runaway greenhouse for their mass and the maximum greenhouse of Kopparapu and others (2014) of a star on the main sequence of 2600 to 7200 K. |
| `zone-open` | 179 | 534 `zone` | Those with 10 mbar of air or more and open water, below 330 K. |
| `zone-hot` | 140 | 534 `zone` | Those with 10 mbar of air or more at 330 K or more. |
| `zone-cycling` | 0 | 534 `zone` | Those with 10 mbar of air or more and no open water, below 330 K, whose last step of the past takes turns between frozen and open. |
| `zone-frozen` | 89 | 534 `zone` | Those with 10 mbar of air or more and no open water, below 330 K, that do not cycle. |
| `zone-thin` | 126 | 534 `zone` | Those under less than 10 mbar of air. |
| `braked` | 7 105 | 19 537 `solid` | Solid bodies that circle a star, brown dwarf or remnant and whose spin it has braked to a whole or half number of turns an orbit. |
| `braked-1` | 6 900 | 7 105 `braked` | Those that turn once an orbit. |
| `braked-3:2` | 177 | 7 105 `braked` | Those that turn three times in two orbits. |
| `living` | 69 | 19 537 `solid` | Solid bodies alive at their age. |
| `living-m` | 55 | 69 `living` | Bodies in `living` that go round a star, brown dwarf or remnant under 3900 K, themselves or with their planet. |
| `living-k` | 9 | 69 `living` | Bodies in `living` that go round a star, brown dwarf or remnant from 3900 to 5300 K, themselves or with their planet. |
| `living-g` | 0 | 69 `living` | Bodies in `living` that go round a star, brown dwarf or remnant from 5300 to 6000 K, themselves or with their planet. |
| `living-f` | 3 | 69 `living` | Bodies in `living` that go round a star, brown dwarf or remnant from 6000 to 7500 K, themselves or with their planet. |
| `living-hotter` | 2 | 69 `living` | Bodies in `living` that go round a star, brown dwarf or remnant of 7500 K or more, themselves or with their planet. |
| `living-methane-10` | 20 | 69 `living` | Those holding more than 10 in a million of methane by mole. |
| `living-methane-100` | 17 | 69 `living` | Those holding more than 100 in a million of methane by mole, the least of the Archean. |
| `living-haze-due` | 9 | 69 `living` | Those whose methane is at least a tenth of their carbon dioxide by mole, where haze would form; haze is not made. |
| `living-oxygen` | 0 | 69 `living` | Those whose oxygen is over 10^-5 of the Earth's now, 0.2095 by mole, from life or not. |
| `living-oxygenic` | 4 | 69 `living` | Those whose life makes oxygen at their age. |
| `living-oxygenic-risen` | 0 | 4 `living-oxygenic` | Those whose oxygen is over 10^-5 of the Earth's now. |
| `living-ever` | 78 | 19 537 `solid` | Solid bodies in which life began at least once. |
| `living-again` | 21 | 78 `living-ever` | Those in which it began again after an end. |
| `living-ended-dry` | 2 | 78 `living-ever` | Those not alive at their age whose life last ended as their sea dried away. |
| `living-ended-hot` | 1 | 78 `living-ever` | Those not alive at their age whose life last ended as their coldest band passed 395 K. |
| `window` | 140 | 19 537 `solid` | Solid bodies whose window to life was ever open, by the surface or by vents. |
| `window-surface` | 0 | 140 `window` | Those open by the surface alone. |
| `window-vents` | 125 | 140 `window` | Those open by vents alone. |
| `window-both` | 15 | 140 `window` | Those open by both, at one time or another. |
| `habitable-lifeless` | 33 | 19 537 `solid` | Solid bodies with a billion years or more open to life under 395 K in which life never began. |
| `stars` | 1 985 | 23 994 `bodies` | Bodies born as stars of 0.075 Suns or more, remnants among them. |
| `stars-poor` | 433 | 1 985 `stars` | Those with [Fe/H] under −0.2, the iron of the cloud of their system. |
| `stars-rich` | 210 | 1 985 `stars` | Those with [Fe/H] of +0.2 or more. |
| `stars-white` | 121 | 1 985 `stars` | Those whose class is white dwarf. |
| `stars-giant` | 31 | 1 985 `stars` | Those whose class is a giant of any shade, supergiants and subgiants not among them. |
| `stars-subgiant` | 13 | 1 985 `stars` | Those whose class is a subgiant of any shade. |
| `stars-prime` | 1 702 | 1 985 `stars` | Those in their prime, on the main sequence. |
| `suns` | 237 | 1 702 `stars-prime` | Those of 0.8 to 1.25 Suns. |
| `suns-giant` | 26 | 237 `suns` | Those with a body of M sin i under 13 Jupiters inside 2.5 AU that moves them by more than 20 m/s along the sight. |
| `suns-hot` | 21 | 237 `suns` | Those with a body of M sin i from 0.1 to 13 Jupiters on an orbit shorter than 10 days. |
| `suns-poor` | 124 | 237 `suns` | Those with [Fe/H] from −0.5 to 0. |
| `suns-rich` | 20 | 237 `suns` | Those with [Fe/H] from +0.25 to +0.5. |
| `suns-fischer` | 18 | 237 `suns` | Those with a body of M sin i under 13 Jupiters on an orbit shorter than 4 years that moves them by more than 30 m/s along the sight. |
| `suns-fischer-poor` | 7 | 18 `suns-fischer` | Those with [Fe/H] from −0.5 to 0. |
| `suns-fischer-rich` | 1 | 18 `suns-fischer` | Those with [Fe/H] from +0.25 to +0.5. |
| `stars-light` | 568 | 1 702 `stars-prime` | Those of 0.2 to 0.6 Suns. |
| `stars-light-giant` | 11 | 568 `stars-light` | Those with a body of M sin i under 13 Jupiters inside 2.5 AU that moves them by more than 20 m/s along the sight. |
| `stars-heavy` | 6 | 1 985 `stars` | Those of 1.3 to 2.0 Suns whose class is a subgiant. |
| `stars-heavy-giant` | 1 | 6 `stars-heavy` | Those with a body of M sin i under 13 Jupiters inside 2.5 AU that moves them by more than 20 m/s along the sight. |
| `stars-surveyed` | 920 | 1 702 `stars-prime` | Those of 0.2 to 5 Suns with no other star giving a hundredth of their light or more 0.02 to 3 arcseconds from them on the sky at 45.2 parsecs. |
| `stars-surveyed-weighed` | 2432.1 | 920 `stars-surveyed` | Those weighed each by their mass over 1.75 Suns to the power −0.85, as equation 7 of Nielsen and others (2019) weighs brown dwarfs by the mass of their star. |
| `stars-imaging` | 170 | 920 `stars-surveyed` | Those of 1.5 to 5 Suns. |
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
| `lenses` | 817 | 1 702 `stars-prime` | Those of 0.1 to 1.1 Suns with no body of 0.03 of their mass or more, or that they are 0.03 of, at a separation on the sky of 0.1 to 10 times 8.1 AU times their mass in Suns. |
| `planets` | 13 835 | 23 994 `bodies` | Bodies with iron, rock or ice in them under 13 Jupiters that circle a star, brown dwarf or remnant. |
| `imaged` | 0 | 13 835 `planets` | Planets of 5 to 13 Jupiters from 10 to 100 AU around a star in `stars-imaging`, each counted. |
| `dwarfs` | 23 | 23 994 `bodies` | Bodies of 13 to 80 Jupiters from 10 to 100 AU around a star in `stars-surveyed`, born as a star or in the disk, each counted. |
| `giants` | 306 | 23 994 `bodies` | Bodies but stars of 0.075 Suns or more around a star, brown dwarf or remnant, of M sin i from 30 to 6000 Earths. |
| `giants-stretch-0` | 260 | 306 `giants` | Those with a stretch from 0 to 0.1. |
| `giants-stretch-0.1` | 23 | 306 `giants` | Those with a stretch from 0.1 to 0.3. |
| `giants-stretch-0.3` | 7 | 306 `giants` | Those with a stretch from 0.3 to 0.5. |
| `giants-stretch-0.5` | 16 | 306 `giants` | Those with a stretch from 0.5 to 1. |
| `giants-sun` | 70 | 306 `giants` | Those that circle a star in `suns`. |
| `giants-sun-0.03` | 21 | 70 `giants-sun` | Those from 0.03 to 0.105 AU. |
| `giants-sun-0.1` | 7 | 70 `giants-sun` | Those from 0.105 to 0.37 AU. |
| `giants-sun-0.4` | 5 | 70 `giants-sun` | Those from 0.37 to 1.3 AU. |
| `giants-sun-1.3` | 10 | 70 `giants-sun` | Those from 1.3 to 4.6 AU. |
| `giants-sun-4.6` | 8 | 70 `giants-sun` | Those from 4.6 to 16 AU. |
| `giants-sun-16` | 3 | 70 `giants-sun` | Those from 16 to 30 AU. |
| `small-fgk` | 1 002 | 13 835 `planets` | Planets of 1 to 4 Earth radii on orbits of 0.5 to 128 days around a star in `fgk`. |
| `small-fgk-1-0.5` | 187 | 1 002 `small-fgk` | Those of 1 to 2 Earth radii on orbits of 0.5 to 8 days. |
| `small-fgk-1-8` | 192 | 1 002 `small-fgk` | Those of 1 to 2 Earth radii on orbits of 8 to 32 days. |
| `small-fgk-1-32` | 169 | 1 002 `small-fgk` | Those of 1 to 2 Earth radii on orbits of 32 to 128 days. |
| `small-fgk-2-0.5` | 269 | 1 002 `small-fgk` | Those of 2 to 4 Earth radii on orbits of 0.5 to 8 days. |
| `small-fgk-2-8` | 111 | 1 002 `small-fgk` | Those of 2 to 4 Earth radii on orbits of 8 to 32 days. |
| `small-fgk-2-32` | 74 | 1 002 `small-fgk` | Those of 2 to 4 Earth radii on orbits of 32 to 128 days. |
| `hab-zone` | 26 | 13 835 `planets` | Planets of 0.5 to 1.5 Earth radii around a star in `hab` whose light at their half-axis lies between the runaway greenhouse of an Earth and the maximum greenhouse of Kopparapu and others (2014). |
| `hab-zone-alone` | 13 | 26 `hab-zone` | Those whose star has no other star. |
| `lenses-cold` | 37 | 13 835 `planets` | Planets around a star in `lenses` of 5·10^-5 to 0.03 of its mass whose separation on the sky over 8.1 AU times its mass in Suns, the separation of Suzuki and others (2016), is from 0.3 to 5. |
| `pairs` | 2 667 | 13 835 `planets` | Planets of 1 Earth radius or more on orbits shorter than 100 days with another such planet next inside them around their star: each pair counted by its outer planet. |
| `pairs-hill-10` | 12 | 2 667 `pairs` | Those whose orbits lie under 10 mutual Hill radii apart. |
| `pairs-hill-20` | 768 | 2 667 `pairs` | Those whose orbits lie 10 to 20 mutual Hill radii apart. |
| `pairs-hill-wide` | 1 887 | 2 667 `pairs` | Those whose orbits lie 20 or more mutual Hill radii apart. |
| `pairs-like` | 1 895 | 2 667 `pairs` | Those whose outer planet is under 1.14 times as wide as the inner one. |
| `pairs-larger` | 1 449 | 2 667 `pairs` | Those whose outer planet is the larger. |
| `inner-many` | 3 616 | 13 835 `planets` | Planets of 1 Earth radius or more on orbits shorter than 100 days with another such planet around their star. |
| `inner-many-round` | 3 119 | 3 616 `inner-many` | Those with a stretch under 0.05. |
| `inner-many-stretched` | 180 | 3 616 `inner-many` | Those with a stretch of 0.1 or more. |
| `rocky` | 217 | 13 835 `planets` | Planets of 0.5 to 10 Earths under 2 Earth radii with no gas from the disk and under 0.05 of ice around a star in its prime of 4500 to 6500 K. |
| `rocky-poor` | 1 | 217 `rocky` | Those whose iron is under 0.25 of their iron and rock. |
| `rocky-rich` | 0 | 217 `rocky` | Those whose iron is of 0.40 or more of their iron and rock. |
| `rocky-below` | 0 | 217 `rocky` | Those whose iron share is under that of the solids of their cloud by more than 0.05 inside the sulfur line. |
| `rocky-own` | 215 | 217 `rocky` | Those whose iron share is within 0.05 of that of the solids of their cloud inside the sulfur line. |
| `rocky-above` | 2 | 217 `rocky` | Those whose iron share is over that of the solids of their cloud by 0.05 or more inside the sulfur line. |
| `young-3` | 36 | 1 985 `stars` | Stars of 0.13 Suns or more read at under 3 million years. |
| `young-3-gas` | 15 | 36 `young-3` | Those with a disk that holds gas and dust and reaches in to where dust is 900 K or hotter, the square of 1500 K over 900 K times the edge where it is 1500 K. |
| `young-10` | 29 | 1 985 `stars` | Stars of 0.85 Suns or more read at from 3 to 10 million years. |
| `young-10-gas` | 0 | 29 `young-10` | Those with a disk that holds gas and dust and reaches in to where dust is 900 K or hotter, the square of 1500 K over 900 K times the edge where it is 1500 K. |

Metals: [Fe/H] of the bodies in `stars`, the iron of the cloud of their system, each star counted once, to the nearest 0.001. Beside it what Casagrande and others (2011, their table 1) find for the stars near the Sun.

| Row | Value | Measured | What it is |
| --- | ---: | ---: | --- |
| `metals-mean` | −0.060 | −0.04 to −0.02 | Their mean. |
| `metals-median` | −0.051 | −0.02 to −0.01 | Their median. |
| `metals-spread` | 0.223 | 0.19 to 0.21 | The root of the mean square of what each is off their mean. |

S_bin: stars of 0.1 to 2 Suns in their prime, alone in their system or at least as heavy as each star of at least 0.075 Suns they circle or that circles them. A star hosts when a body under 13 Jupiters of at least 1 Earth goes round it inside its nearest companion in under 300 days.

| Mass (Suns) | Stars | Hosts |
| --- | ---: | ---: |
| 0.1 to 0.18 | 202 | 70 |
| 0.18 to 0.32 | 204 | 127 |
| 0.32 to 0.56 | 186 | 136 |
| 0.56 to 0.8 | 118 | 108 |
| 0.8 to 1 | 70 | 63 |
| 1 to 1.25 | 89 | 73 |
| 1.25 to 1.6 | 97 | 71 |
| 1.6 to 2 | 72 | 49 |

S_bin as Moe and Kratter (2021) define it: the share of hosts with a companion of at least 0.075 Suns in a range over that share of the stars of their masses, each bin of mass weighed by its hosts, with the Poisson error of the hosts. Within 32 AU the range is of the half-axis, as radial velocities find it; from 32 to 320 AU of the separation on the sky, as imaging finds it, and of companions in their prime only. Beside it the measured S_bin.

| Range (AU) | By | Stars with one | Hosts with one | Hosts with one if as the stars | S_bin | Measured |
| --- | --- | ---: | ---: | ---: | ---: | --- |
| 0 to 1 | half-axis | 60 | 0 | 44.72 | 0.00 ± 0.02 | 0, their model |
| 1 to 3.2 | half-axis | 46 | 10 | 32.16 | 0.31 ± 0.10 | under 0.07 |
| 3.2 to 10 | half-axis | 52 | 25 | 35.66 | 0.70 ± 0.14 | 0.14 (0.06 to 0.25) |
| 10 to 32 | half-axis | 51 | 30 | 35.62 | 0.84 ± 0.15 | 0.29 (0.19 to 0.48) |
| 32 to 100 | sky | 39 | 32 | 30.56 | 1.05 ± 0.19 | 0.62 (0.39 to 0.85) |
| 100 to 320 | sky | 29 | 24 | 22.03 | 1.09 ± 0.22 | 0.87 (0.65 to 1.09) |

Tracks: the planets in gas under 0.3 Jupiters, whose heat from inside is read from the table of tracks of cooling (`GAS_COOLINGS` in `src/coolings.ts`), and those of them past where it was made. Each of these reads the value the table has at its edge.

| Planets | Number |
| --- | ---: |
| read from the table | 1 972 |
| lighter than its lightest | 0 |
| next to a share of gas at which the full track finds no width | 0 |

Flaws: solid bodies whose parts disagree with each other by `flawsOf`, the flaws `pnpm consistency` finds, in each system above at its own age and in the first 1 000 made again at 0.03 billion years. A flaw fails the census, naming its seed, body and flaw, and no sheet is written, so each count of flawed bodies here is 0.

| Read at | Systems | Solid bodies | Flawed |
| --- | ---: | ---: | ---: |
| its own age | 1 500 | 19 537 | 0 |
| 0.03 billion years | 1 000 | 12 697 | 0 |

Detail: the solid bodies of the first 200 systems, each made again at details 2 and 4 right after detail 1, its answer at each read by the name of the body (issue #45). An answer that hangs on the length of a step is a fault of the model.

| Row | Number | Of | What is counted |
| --- | ---: | ---: | --- |
| `detail-bodies` | 2 511 |  | Solid bodies found by their name in their system at detail 1 and at 2. |
| `detail-lone` | 0 |  | Solid bodies found at detail 1 or at 2 but not at both. |
| `detail-heat` | 152 | 2 511 `detail-bodies` | Those whose heat differs by more than 5 K between detail 1 and 2. |
| `detail-class` | 4 | 2 511 `detail-bodies` | Those of another class at detail 2 than at 1. |
| `detail-life` | 1 | 2 511 `detail-bodies` | Those that hold life at detail 1 or at 2 but not at both. |
| `detail-oxygen` | 0 | 2 511 `detail-bodies` | Those whose oxygen differs by more than a factor of 2 between detail 1 and 2, less than 0.01 bar counting as that. |
| `detail-unsettled` | 57 | 2 511 `detail-bodies` | Those whose heat at detail 4 is more than 5 K from that at 2 and further from it than 0.5 of the gap between 1 and 2, or whose class at 4 is not that at 2, or that are not found at 4. |

Turns: the past each solid body of the first 200 systems keeps (`vent.past`), at each detail above, read step by step (issue #530). A body counts once in a row. Those of the turned rows and of the spikes for another cause are named below with the steps that put them there, the first shown with its neighbours. `docs/held.json` in `packages/nature` holds the counts of turns, of spikes for another cause and of issue #45 above; a count over the one held fails the census.

| Row | Number | What is counted |
| --- | ---: | --- |
| `detail-turned-1` | 0 | Bodies whose state of a step, laid, frozen through, flooded or open, differs from both its neighbours at two steps in a row, at detail 1. |
| `detail-spiked-other-1` | 80 | Bodies with a step after 10 million years more than 10 K from both its neighbours the same way, for another cause, at detail 1. |
| `detail-spiked-star-1` | 84 | Bodies with a step after 10 million years more than 10 K from both its neighbours the same way, where the light of the step stands more than a tenth from a neighbour's, at detail 1. |
| `detail-spiked-impact-1` | 26 | Bodies with a step after 10 million years more than 10 K from both its neighbours the same way, on the step where its record of impacts begins, at detail 1. |
| `detail-turned-2` | 0 | Bodies whose state of a step, laid, frozen through, flooded or open, differs from both its neighbours at two steps in a row, at detail 2. |
| `detail-spiked-other-2` | 80 | Bodies with a step after 10 million years more than 10 K from both its neighbours the same way, for another cause, at detail 2. |
| `detail-spiked-star-2` | 37 | Bodies with a step after 10 million years more than 10 K from both its neighbours the same way, where the light of the step stands more than a tenth from a neighbour's, at detail 2. |
| `detail-spiked-impact-2` | 39 | Bodies with a step after 10 million years more than 10 K from both its neighbours the same way, on the step where its record of impacts begins, at detail 2. |
| `detail-turned-4` | 1 | Bodies whose state of a step, laid, frozen through, flooded or open, differs from both its neighbours at two steps in a row, at detail 4. |
| `detail-spiked-other-4` | 81 | Bodies with a step after 10 million years more than 10 K from both its neighbours the same way, for another cause, at detail 4. |
| `detail-spiked-star-4` | 37 | Bodies with a step after 10 million years more than 10 K from both its neighbours the same way, where the light of the step stands more than a tenth from a neighbour's, at detail 4. |
| `detail-spiked-impact-4` | 38 | Bodies with a step after 10 million years more than 10 K from both its neighbours the same way, on the step where its record of impacts begins, at detail 4. |

- `detail-spiked-other-1`: seed 13 Armion, steam world: 1 from 28.2 Myr, 1942 / 3840 / 3685 K
- `detail-spiked-other-1`: seed 13 Nonom, carbon dioxide world: 1 from 90.6 Myr, 1954 / 2953 / 1953 K
- `detail-spiked-other-1`: seed 13 Tatus, carbon dioxide world: 1 from 33.0 Myr, 2308 / 6781 / 2333 K
- `detail-spiked-other-1`: seed 13 Vidon, carbon dioxide world: 2 from 35.2 Myr, 2094 / 2397 / 2358 K
- `detail-spiked-other-1`: seed 29 Kedoa, snowball world: 1 from 2544 Myr, 189 / 176 / 189 K
- `detail-spiked-other-1`: seed 34 Notux, steam world: 1 from 100 Myr, 2410 / 3402 / 3075 K
- `detail-spiked-other-1`: seed 34 Olvea, steam world: 1 from 100 Myr, 2284 / 4061 / 2301 K
- `detail-spiked-other-1`: seed 34 Rinox, steam world: 1 from 100 Myr, 2751 / 3147 / 2851 K
- `detail-spiked-other-1`: seed 34 Rishaa, lava world: 2 from 56.2 Myr, 2831 / 2843 / 2820 K
- `detail-spiked-other-1`: seed 37 Rituis, carbon dioxide world: 1 from 100 Myr, 2810 / 4525 / 2830 K
- `detail-spiked-other-1`: seed 37 Vishan, lava world: 1 from 100 Myr, 2973 / 3627 / 2988 K
- `detail-spiked-other-1`: seed 47 Hax, oxygen world: 2 from 1723 Myr, 1017 / 770 / 805 K
- `detail-spiked-other-1`: seed 60 Rituth, barren world: 1 from 13.8 Myr, 1785 / 6230 / 863 K
- `detail-spiked-other-1`: seed 62 Artux, carbon dioxide world: 1 from 18.3 Myr, 1999 / 4835 / 3893 K
- `detail-spiked-other-1`: seed 62 Eltul, oxygen world: 2 from 20.8 Myr, 1348 / 2980 / 2383 K
- `detail-spiked-other-1`: seed 62 Suver, barren world: 1 from 95.1 Myr, 2070 / 13281 / 2928 K
- `detail-spiked-other-1`: seed 72 Eltun, lava world: 1 from 60.0 Myr, 2667 / 6890 / 2670 K
- `detail-spiked-other-1`: seed 72 Kedom, lava world: 1 from 64.1 Myr, 2126 / 2848 / 2141 K
- `detail-spiked-other-1`: seed 72 Modois, living world: 1 from 25.5 Myr, 329 / 3161 / 2142 K
- `detail-spiked-other-1`: seed 72 Modox, steam world: 2 from 100 Myr, 2906 / 2919 / 2597 K
- `detail-spiked-other-1`: seed 72 Momin, desert world: 1 from 14.0 Myr, 221 / 3465 / 1391 K
- `detail-spiked-other-1`: seed 72 Oldol, steam world: 1 from 91.0 Myr, 2567 / 3104 / 3001 K
- `detail-spiked-other-1`: seed 81 Olmia, barren world: 1 from 14.7 Myr, 1997 / 7326 / 6181 K
- `detail-spiked-other-1`: seed 83 Surax, barren world: 1 from 422 Myr, 574 / 1337 / 577 K
- `detail-spiked-other-1`: seed 102 Zelith, lava world: 1 from 750 Myr, 1296 / 1344 / 1246 K
- `detail-spiked-other-1`: seed 107 Arvem, steam world: 1 from 100 Myr, 2285 / 8080 / 2302 K
- `detail-spiked-other-1`: seed 107 Has, steam world: 1 from 100 Myr, 3052 / 5597 / 4516 K
- `detail-spiked-other-1`: seed 107 Molil, steam world: 2 from 10.7 Myr, 1734 / 1447 / 2213 K
- `detail-spiked-other-1`: seed 107 Sunor, steam world: 1 from 100 Myr, 1915 / 5844 / 1935 K
- `detail-spiked-other-1`: seed 107 Tadol, steam world: 2 from 10.7 Myr, 825 / 813 / 1681 K
- `detail-spiked-other-1`: seed 107 Tar, steam world: 2 from 13.3 Myr, 1431 / 1415 / 2742 K
- `detail-spiked-other-1`: seed 107 Tatum, steam world: 1 from 100 Myr, 2592 / 3280 / 2617 K
- `detail-spiked-other-1`: seed 109 Momin, snowball world: 1 from 278 Myr, 1801 / 1952 / 1912 K
- `detail-spiked-other-1`: seed 116 Morar, ice world: 2 from 15.4 Myr, 1863 / 234 / 3473 K
- `detail-spiked-other-1`: seed 121 Kerax, barren world: 1 from 75.0 Myr, 1400 / 1204 / 1219 K
- `detail-spiked-other-1`: seed 121 Ketul, steam world: 2 from 75.0 Myr, 2756 / 2742 / 4173 K
- `detail-spiked-other-1`: seed 121 Moliis, steam world: 1 from 100 Myr, 2214 / 7310 / 4245 K
- `detail-spiked-other-1`: seed 121 Molir, steam world: 3 from 67.8 Myr, 3220 / 3210 / 3360 K
- `detail-spiked-other-1`: seed 121 Olvem, steam world: 3 from 23.7 Myr, 2604 / 2617 / 2603 K
- `detail-spiked-other-1`: seed 121 Ria, steam world: 1 from 100 Myr, 2177 / 3998 / 2178 K
- `detail-spiked-other-1`: seed 121 Rix, steam world: 1 from 100 Myr, 2402 / 2950 / 2425 K
- `detail-spiked-other-1`: seed 121 Sumil, steam world: 2 from 75.0 Myr, 2304 / 2294 / 2866 K
- `detail-spiked-other-1`: seed 121 Vimion, barren world: 1 from 237 Myr, 874 / 1648 / 877 K
- `detail-spiked-other-1`: seed 121 Vinoon, steam world: 1 from 23.7 Myr, 3009 / 3041 / 3026 K
- `detail-spiked-other-1`: seed 121 Zelis, steam world: 1 from 48.3 Myr, 2001 / 3187 / 3142 K
- `detail-spiked-other-1`: seed 125 Ridoon, barren world: 3 from 42.2 Myr, 1403 / 1166 / 1193 K
- `detail-spiked-other-1`: seed 125 Vishan, barren world: 1 from 319 Myr, 808 / 824 / 805 K
- `detail-spiked-other-1`: seed 126 Elvex, steam world: 1 from 100 Myr, 2111 / 4607 / 2133 K
- `detail-spiked-other-1`: seed 126 Hamin, lava world: 1 from 100 Myr, 2954 / 5270 / 3846 K
- `detail-spiked-other-1`: seed 126 Olnoon, steam world: 1 from 100 Myr, 2010 / 5562 / 3185 K
- `detail-spiked-other-1`: seed 126 Sunox, steam world: 1 from 100 Myr, 2333 / 4500 / 2342 K
- `detail-spiked-other-1`: seed 126 Tais, lava world: 5 from 100 Myr, 2343 / 20260 / 2384 K
- `detail-spiked-other-1`: seed 126 Zenor, barren world: 1 from 11.2 Myr, 1135 / 1147 / 1124 K
- `detail-spiked-other-1`: seed 127 Sulir, carbon dioxide world: 7 from 185 Myr, 979 / 1005 / 962 K
- `detail-spiked-other-1`: seed 137 Halix, barren world: 1 from 46.3 Myr, 870 / 2204 / 2096 K
- `detail-spiked-other-1`: seed 146 Zemix, barren world: 3 from 100 Myr, 2566 / 15740 / 2958 K
- `detail-spiked-other-1`: seed 149 Vis, barren world: 1 from 13.3 Myr, 600 / 343 / 418 K
- `detail-spiked-other-1`: seed 151 Hanor, barren world: 5 from 66.0 Myr, 370 / 882 / 377 K
- `detail-spiked-other-1`: seed 151 Riis, carbon dioxide world: 2 from 27.0 Myr, 1540 / 2800 / 2251 K
- `detail-spiked-other-1`: seed 153 Sunois, oxygen world: 2 from 4217 Myr, 1095 / 703 / 727 K
- `detail-spiked-other-1`: seed 181 Haver, steam world: 1 from 59.2 Myr, 2468 / 3287 / 3055 K
- `detail-spiked-other-1`: seed 181 Nol, steam world: 1 from 100 Myr, 1997 / 3727 / 3352 K
- `detail-spiked-other-1`: seed 181 Tamion, lava world: 1 from 31.0 Myr, 2376 / 3667 / 2613 K
- `detail-spiked-other-1`: seed 181 Taran, steam world: 2 from 100 Myr, 3229 / 12921 / 2984 K
- `detail-spiked-other-1`: seed 181 Viraa, steam world: 1 from 100 Myr, 1855 / 3640 / 2283 K
- `detail-spiked-other-1`: seed 181 Zemia, steam world: 1 from 78.2 Myr, 2360 / 5826 / 5202 K
- `detail-spiked-other-1`: seed 181 Zenos, carbon dioxide world: 2 from 29.7 Myr, 1062 / 3649 / 1399 K
- `detail-spiked-other-1`: seed 185 Ketus, barren world: 1 from 56.2 Myr, 2308 / 2318 / 361 K
- `detail-spiked-other-1`: seed 185 Momim, ice world: 1 from 11.6 Myr, 159 / 2105 / 1785 K
- `detail-spiked-other-1`: seed 185 Norath, carbon dioxide world: 1 from 237 Myr, 749 / 568 / 726 K
- `detail-spiked-other-1`: seed 185 Zeveon, living world: 1 from 61.3 Myr, 290 / 3834 / 1357 K
- `detail-spiked-other-1`: seed 191 Elnom, steam world: 1 from 67.1 Myr, 1995 / 13064 / 3997 K
- `detail-spiked-other-1`: seed 191 Kemith, snowball world: 1 from 2965 Myr, 220 / 277 / 236 K
- `detail-spiked-other-1`: seed 191 Surath, carbon dioxide world: 2 from 97.8 Myr, 1999 / 7495 / 3492 K
- `detail-spiked-other-1`: seed 191 Surax, carbon dioxide world: 2 from 18.0 Myr, 2040 / 5740 / 3260 K
- `detail-spiked-other-1`: seed 194 Ellir, barren world: 2 from 14.7 Myr, 1436 / 849 / 1007 K
- `detail-spiked-other-1`: seed 194 Tatua, barren world: 1 from 1334 Myr, 2253 / 2274 / 2252 K
- `detail-spiked-other-1`: seed 194 Zenoa, barren world: 1 from 48.2 Myr, 1400 / 478 / 501 K
- `detail-spiked-other-1`: seed 198 Haven, steam world: 1 from 100 Myr, 1998 / 10500 / 3255 K
- `detail-spiked-other-1`: seed 198 Kerath, steam world: 1 from 100 Myr, 1851 / 10235 / 2080 K
- `detail-spiked-other-2`: seed 13 Armion, steam world: 1 from 28.2 Myr, 1951 / 3841 / 3685 K
- `detail-spiked-other-2`: seed 13 Havex, carbon dioxide world: 2 from 11.5 Myr, 519 / 509 / 531 K
- `detail-spiked-other-2`: seed 13 Nonom, carbon dioxide world: 1 from 90.6 Myr, 1952 / 2953 / 1953 K
- `detail-spiked-other-2`: seed 13 Tatus, carbon dioxide world: 1 from 33.0 Myr, 2312 / 6779 / 2336 K
- `detail-spiked-other-2`: seed 13 Vidon, carbon dioxide world: 1 from 1778 Myr, 2141 / 2171 / 1405 K
- `detail-spiked-other-2`: seed 34 Notux, steam world: 1 from 100 Myr, 2411 / 3402 / 3075 K
- `detail-spiked-other-2`: seed 34 Olvea, steam world: 1 from 100 Myr, 2284 / 4061 / 2301 K
- `detail-spiked-other-2`: seed 34 Rinox, steam world: 1 from 100 Myr, 2751 / 3147 / 2851 K
- `detail-spiked-other-2`: seed 37 Rituis, carbon dioxide world: 1 from 100 Myr, 2812 / 4525 / 2830 K
- `detail-spiked-other-2`: seed 37 Vishan, lava world: 1 from 100 Myr, 2980 / 3627 / 2988 K
- `detail-spiked-other-2`: seed 47 Hax, oxygen world: 2 from 1540 Myr, 976 / 731 / 767 K
- `detail-spiked-other-2`: seed 55 Arvem, barren world: 1 from 23.7 Myr, 757 / 1103 / 737 K
- `detail-spiked-other-2`: seed 55 Zetus, barren world: 1 from 42.2 Myr, 532 / 597 / 512 K
- `detail-spiked-other-2`: seed 60 Rituth, barren world: 1 from 13.8 Myr, 1785 / 6230 / 868 K
- `detail-spiked-other-2`: seed 62 Artux, carbon dioxide world: 3 from 18.3 Myr, 1999 / 4835 / 3894 K
- `detail-spiked-other-2`: seed 62 Eltul, oxygen world: 3 from 20.8 Myr, 1356 / 2980 / 2383 K
- `detail-spiked-other-2`: seed 62 Suver, barren world: 1 from 95.1 Myr, 2069 / 13281 / 2923 K
- `detail-spiked-other-2`: seed 72 Eltun, lava world: 1 from 60.0 Myr, 2667 / 6890 / 2670 K
- `detail-spiked-other-2`: seed 72 Kedom, lava world: 1 from 64.1 Myr, 2126 / 2848 / 2140 K
- `detail-spiked-other-2`: seed 72 Modois, living world: 2 from 17.8 Myr, 1235 / 1247 / 325 K
- `detail-spiked-other-2`: seed 72 Momin, desert world: 1 from 14.0 Myr, 221 / 3465 / 1391 K
- `detail-spiked-other-2`: seed 72 Oldol, steam world: 1 from 91.0 Myr, 2569 / 3103 / 3004 K
- `detail-spiked-other-2`: seed 81 Olmia, barren world: 1 from 14.7 Myr, 1997 / 7326 / 6181 K
- `detail-spiked-other-2`: seed 83 Surax, barren world: 1 from 422 Myr, 574 / 1337 / 576 K
- `detail-spiked-other-2`: seed 102 Zelith, lava world: 1 from 866 Myr, 1344 / 1369 / 1335 K
- `detail-spiked-other-2`: seed 107 Arvem, steam world: 1 from 100 Myr, 2293 / 8080 / 2302 K
- `detail-spiked-other-2`: seed 107 Has, steam world: 1 from 100 Myr, 3052 / 5598 / 4496 K
- `detail-spiked-other-2`: seed 107 Molil, steam world: 2 from 10.7 Myr, 1649 / 975 / 2139 K
- `detail-spiked-other-2`: seed 107 Sunor, steam world: 1 from 100 Myr, 1925 / 5844 / 1935 K
- `detail-spiked-other-2`: seed 107 Tadol, steam world: 1 from 100 Myr, 2039 / 6947 / 2054 K
- `detail-spiked-other-2`: seed 107 Tar, steam world: 2 from 11.5 Myr, 1431 / 1417 / 2724 K
- `detail-spiked-other-2`: seed 107 Tatum, steam world: 1 from 100 Myr, 2592 / 3280 / 2617 K
- `detail-spiked-other-2`: seed 109 Momin, snowball world: 1 from 278 Myr, 1962 / 1992 / 1922 K
- `detail-spiked-other-2`: seed 116 Morar, ice world: 4 from 13.3 Myr, 1879 / 1863 / 1887 K
- `detail-spiked-other-2`: seed 121 Kerax, barren world: 1 from 75.0 Myr, 1400 / 1204 / 1219 K
- `detail-spiked-other-2`: seed 121 Ketul, steam world: 1 from 100 Myr, 2741 / 4173 / 2994 K
- `detail-spiked-other-2`: seed 121 Moliis, steam world: 1 from 100 Myr, 2214 / 7310 / 4245 K
- `detail-spiked-other-2`: seed 121 Molir, steam world: 1 from 67.8 Myr, 3213 / 3380 / 3191 K
- `detail-spiked-other-2`: seed 121 Olvem, steam world: 1 from 88.4 Myr, 2567 / 4958 / 3627 K
- `detail-spiked-other-2`: seed 121 Ria, steam world: 1 from 100 Myr, 2177 / 3998 / 2181 K
- `detail-spiked-other-2`: seed 121 Rix, steam world: 1 from 100 Myr, 2402 / 2950 / 2425 K
- `detail-spiked-other-2`: seed 121 Sumil, steam world: 1 from 84.3 Myr, 2294 / 2866 / 2418 K
- `detail-spiked-other-2`: seed 121 Vimion, barren world: 2 from 205 Myr, 874 / 1646 / 875 K
- `detail-spiked-other-2`: seed 125 Ridoon, barren world: 1 from 319 Myr, 794 / 811 / 791 K
- `detail-spiked-other-2`: seed 125 Vishan, barren world: 1 from 319 Myr, 808 / 824 / 805 K
- `detail-spiked-other-2`: seed 126 Elvex, steam world: 1 from 100 Myr, 2114 / 4607 / 2133 K
- `detail-spiked-other-2`: seed 126 Hamin, lava world: 1 from 100 Myr, 2958 / 5273 / 3849 K
- `detail-spiked-other-2`: seed 126 Olnoon, steam world: 1 from 100 Myr, 2011 / 5562 / 3388 K
- `detail-spiked-other-2`: seed 126 Sunox, steam world: 1 from 100 Myr, 2332 / 4500 / 2342 K
- `detail-spiked-other-2`: seed 126 Tais, lava world: 4 from 100 Myr, 2363 / 20260 / 2384 K
- `detail-spiked-other-2`: seed 127 Sulir, carbon dioxide world: 8 from 185 Myr, 979 / 1005 / 962 K
- `detail-spiked-other-2`: seed 137 Halix, barren world: 1 from 46.3 Myr, 870 / 2204 / 2096 K
- `detail-spiked-other-2`: seed 146 Zemix, carbon dioxide world: 17 from 36.5 Myr, 1141 / 1165 / 1142 K
- `detail-spiked-other-2`: seed 149 Vis, barren world: 1 from 13.3 Myr, 600 / 343 / 419 K
- `detail-spiked-other-2`: seed 151 Hanor, barren world: 10 from 11.5 Myr, 1894 / 1879 / 4330 K
- `detail-spiked-other-2`: seed 151 Riis, carbon dioxide world: 3 from 27.0 Myr, 1540 / 2800 / 2675 K
- `detail-spiked-other-2`: seed 153 Sunois, oxygen world: 1 from 4217 Myr, 790 / 703 / 727 K
- `detail-spiked-other-2`: seed 165 Olves, barren world: 1 from 19.3 Myr, 1999 / 4795 / 4024 K
- `detail-spiked-other-2`: seed 176 Zel, barren world: 1 from 17.8 Myr, 2138 / 2154 / 1804 K
- `detail-spiked-other-2`: seed 181 Haver, steam world: 1 from 59.2 Myr, 2469 / 3287 / 3125 K
- `detail-spiked-other-2`: seed 181 Nol, steam world: 1 from 100 Myr, 1997 / 3726 / 3480 K
- `detail-spiked-other-2`: seed 181 Tamion, lava world: 1 from 31.0 Myr, 2418 / 3667 / 2614 K
- `detail-spiked-other-2`: seed 181 Taran, steam world: 3 from 100 Myr, 3228 / 12921 / 2983 K
- `detail-spiked-other-2`: seed 181 Viraa, steam world: 1 from 100 Myr, 1878 / 3640 / 2477 K
- `detail-spiked-other-2`: seed 181 Zemia, steam world: 1 from 78.2 Myr, 2360 / 5828 / 5401 K
- `detail-spiked-other-2`: seed 181 Zenos, carbon dioxide world: 2 from 29.7 Myr, 1187 / 3649 / 1404 K
- `detail-spiked-other-2`: seed 185 Momim, ice world: 1 from 11.6 Myr, 155 / 2105 / 1784 K
- `detail-spiked-other-2`: seed 185 Norath, carbon dioxide world: 2 from 28.8 Myr, 1382 / 3448 / 2488 K
- `detail-spiked-other-2`: seed 185 Sulin, snowball world: 1 from 13.2 Myr, 176 / 2324 / 2254 K
- `detail-spiked-other-2`: seed 185 Zenos, desert world: 3 from 16.5 Myr, 1359 / 3177 / 2540 K
- `detail-spiked-other-2`: seed 185 Zeveon, living world: 1 from 61.3 Myr, 290 / 3834 / 1357 K
- `detail-spiked-other-2`: seed 191 Elnom, steam world: 1 from 67.1 Myr, 1995 / 13064 / 3997 K
- `detail-spiked-other-2`: seed 191 Surath, carbon dioxide world: 2 from 97.8 Myr, 1999 / 7495 / 3492 K
- `detail-spiked-other-2`: seed 191 Surax, carbon dioxide world: 2 from 18.0 Myr, 2040 / 5740 / 3267 K
- `detail-spiked-other-2`: seed 191 Vitur, snowball world: 1 from 10.1 Myr, 307 / 2452 / 2203 K
- `detail-spiked-other-2`: seed 194 Ellir, barren world: 2 from 14.7 Myr, 1435 / 849 / 1019 K
- `detail-spiked-other-2`: seed 194 Nonom, barren world: 2 from 24.1 Myr, 1085 / 643 / 759 K
- `detail-spiked-other-2`: seed 194 Zenoa, barren world: 1 from 48.2 Myr, 1400 / 478 / 508 K
- `detail-spiked-other-2`: seed 198 Haven, steam world: 1 from 100 Myr, 1997 / 10500 / 3522 K
- `detail-spiked-other-2`: seed 198 Kerath, steam world: 1 from 100 Myr, 1865 / 10235 / 2229 K
- `detail-turned-4`: seed 172 Sututh, snowball world: 1 from 316 Myr, laid+flooded / laid+flooded+open / laid+flooded / laid+flooded+open
- `detail-spiked-other-4`: seed 13 Armion, steam world: 1 from 28.2 Myr, 1948 / 3841 / 3777 K
- `detail-spiked-other-4`: seed 13 Nonom, carbon dioxide world: 1 from 90.6 Myr, 1952 / 2953 / 1982 K
- `detail-spiked-other-4`: seed 13 Tatus, carbon dioxide world: 1 from 33.0 Myr, 2312 / 6779 / 2336 K
- `detail-spiked-other-4`: seed 13 Vidon, carbon dioxide world: 1 from 1778 Myr, 2146 / 2164 / 1404 K
- `detail-spiked-other-4`: seed 34 Notux, steam world: 1 from 100 Myr, 2411 / 3401 / 3076 K
- `detail-spiked-other-4`: seed 34 Olvea, steam world: 1 from 100 Myr, 2284 / 4061 / 2303 K
- `detail-spiked-other-4`: seed 34 Rinox, steam world: 1 from 100 Myr, 2752 / 3147 / 2847 K
- `detail-spiked-other-4`: seed 37 Rituis, carbon dioxide world: 1 from 100 Myr, 2813 / 4525 / 2830 K
- `detail-spiked-other-4`: seed 37 Vishan, lava world: 1 from 100 Myr, 2984 / 3627 / 2988 K
- `detail-spiked-other-4`: seed 47 Hax, oxygen world: 1 from 806 Myr, 2018 / 2030 / 1794 K
- `detail-spiked-other-4`: seed 55 Arvem, barren world: 1 from 23.7 Myr, 757 / 1103 / 745 K
- `detail-spiked-other-4`: seed 60 Rituth, barren world: 1 from 13.8 Myr, 1785 / 6230 / 877 K
- `detail-spiked-other-4`: seed 62 Artux, carbon dioxide world: 1 from 18.3 Myr, 1999 / 4835 / 3894 K
- `detail-spiked-other-4`: seed 62 Eltul, oxygen world: 2 from 20.8 Myr, 1355 / 2981 / 2584 K
- `detail-spiked-other-4`: seed 62 Suver, barren world: 1 from 95.1 Myr, 2069 / 13281 / 2922 K
- `detail-spiked-other-4`: seed 72 Eltun, lava world: 1 from 60.0 Myr, 2667 / 6890 / 2670 K
- `detail-spiked-other-4`: seed 72 Kedom, lava world: 1 from 64.1 Myr, 2134 / 2848 / 2140 K
- `detail-spiked-other-4`: seed 72 Modois, living world: 1 from 25.5 Myr, 329 / 3161 / 2526 K
- `detail-spiked-other-4`: seed 72 Momin, desert world: 1 from 14.0 Myr, 221 / 3465 / 1391 K
- `detail-spiked-other-4`: seed 72 Oldol, steam world: 1 from 91.0 Myr, 2569 / 3103 / 3036 K
- `detail-spiked-other-4`: seed 81 Olmia, barren world: 1 from 14.7 Myr, 1997 / 7326 / 6181 K
- `detail-spiked-other-4`: seed 83 Surax, carbon dioxide world: 1 from 365 Myr, 574 / 1336 / 575 K
- `detail-spiked-other-4`: seed 102 Zelith, lava world: 1 from 931 Myr, 1369 / 1381 / 1341 K
- `detail-spiked-other-4`: seed 107 Arvem, steam world: 1 from 100 Myr, 2298 / 8080 / 2302 K
- `detail-spiked-other-4`: seed 107 Has, steam world: 1 from 100 Myr, 3053 / 5597 / 4507 K
- `detail-spiked-other-4`: seed 107 Molil, steam world: 2 from 10.7 Myr, 1670 / 977 / 1849 K
- `detail-spiked-other-4`: seed 107 Sunor, steam world: 1 from 100 Myr, 1930 / 5844 / 1935 K
- `detail-spiked-other-4`: seed 107 Tadol, steam world: 1 from 100 Myr, 2042 / 6947 / 2054 K
- `detail-spiked-other-4`: seed 107 Tar, steam world: 1 from 100 Myr, 2823 / 4975 / 2824 K
- `detail-spiked-other-4`: seed 107 Tatum, steam world: 1 from 100 Myr, 2592 / 3280 / 2617 K
- `detail-spiked-other-4`: seed 109 Momin, snowball world: 1 from 278 Myr, 1989 / 1999 / 1945 K
- `detail-spiked-other-4`: seed 116 Morar, ice world: 2 from 15.4 Myr, 1887 / 234 / 3473 K
- `detail-spiked-other-4`: seed 121 Kerax, barren world: 1 from 75.0 Myr, 1400 / 1204 / 1219 K
- `detail-spiked-other-4`: seed 121 Ketul, steam world: 2 from 15.4 Myr, 1443 / 1424 / 1448 K
- `detail-spiked-other-4`: seed 121 Moliis, steam world: 1 from 100 Myr, 2214 / 7310 / 4245 K
- `detail-spiked-other-4`: seed 121 Molir, steam world: 2 from 15.4 Myr, 1912 / 1882 / 1915 K
- `detail-spiked-other-4`: seed 121 Olvem, steam world: 1 from 88.4 Myr, 2568 / 4958 / 3627 K
- `detail-spiked-other-4`: seed 121 Ria, steam world: 1 from 100 Myr, 2177 / 3998 / 2210 K
- `detail-spiked-other-4`: seed 121 Rix, steam world: 2 from 15.4 Myr, 1090 / 1069 / 1085 K
- `detail-spiked-other-4`: seed 121 Sumil, steam world: 1 from 84.3 Myr, 2293 / 2866 / 2418 K
- `detail-spiked-other-4`: seed 121 Vimion, barren world: 2 from 178 Myr, 874 / 1645 / 874 K
- `detail-spiked-other-4`: seed 125 Ridoon, barren world: 2 from 34.0 Myr, 2016 / 2028 / 1404 K
- `detail-spiked-other-4`: seed 125 Vishan, barren world: 1 from 319 Myr, 808 / 824 / 805 K
- `detail-spiked-other-4`: seed 126 Elvex, steam world: 1 from 100 Myr, 2115 / 4607 / 2112 K
- `detail-spiked-other-4`: seed 126 Hamin, lava world: 1 from 100 Myr, 2962 / 5282 / 3856 K
- `detail-spiked-other-4`: seed 126 Olnoon, steam world: 1 from 100 Myr, 2012 / 5562 / 3630 K
- `detail-spiked-other-4`: seed 126 Sunox, steam world: 1 from 100 Myr, 2332 / 4500 / 2342 K
- `detail-spiked-other-4`: seed 126 Tais, lava world: 4 from 100 Myr, 2373 / 20260 / 2383 K
- `detail-spiked-other-4`: seed 127 Sulir, carbon dioxide world: 8 from 185 Myr, 979 / 1005 / 962 K
- `detail-spiked-other-4`: seed 137 Halix, barren world: 1 from 46.3 Myr, 864 / 2204 / 2096 K
- `detail-spiked-other-4`: seed 144 Kelim, barren world: 1 from 698 Myr, 577 / 638 / 432 K
- `detail-spiked-other-4`: seed 146 Zemix, desert world: 6 from 45.3 Myr, 1141 / 1128 / 2506 K
- `detail-spiked-other-4`: seed 149 Vis, barren world: 1 from 13.3 Myr, 599 / 343 / 419 K
- `detail-spiked-other-4`: seed 151 Hanor, barren world: 9 from 12.7 Myr, 1872 / 4330 / 2911 K
- `detail-spiked-other-4`: seed 151 Riis, carbon dioxide world: 2 from 27.0 Myr, 1543 / 2800 / 2675 K
- `detail-spiked-other-4`: seed 153 Sunois, oxygen world: 1 from 4217 Myr, 722 / 703 / 725 K
- `detail-spiked-other-4`: seed 165 Olves, barren world: 1 from 19.3 Myr, 1999 / 4795 / 4024 K
- `detail-spiked-other-4`: seed 172 Rituth, snowball world: 1 from 143 Myr, 272 / 250 / 261 K
- `detail-spiked-other-4`: seed 181 Haver, steam world: 1 from 59.2 Myr, 2469 / 3288 / 3244 K
- `detail-spiked-other-4`: seed 181 Nol, steam world: 1 from 100 Myr, 1996 / 3727 / 3578 K
- `detail-spiked-other-4`: seed 181 Tamion, lava world: 1 from 31.0 Myr, 2420 / 3667 / 2611 K
- `detail-spiked-other-4`: seed 181 Taran, steam world: 2 from 100 Myr, 3228 / 12921 / 2982 K
- `detail-spiked-other-4`: seed 181 Viraa, steam world: 1 from 100 Myr, 1889 / 3640 / 2673 K
- `detail-spiked-other-4`: seed 181 Zemia, steam world: 1 from 78.2 Myr, 2360 / 5828 / 5628 K
- `detail-spiked-other-4`: seed 181 Zenos, carbon dioxide world: 1 from 29.7 Myr, 1283 / 3649 / 1422 K
- `detail-spiked-other-4`: seed 183 Vinor, barren world: 2 from 133 Myr, 2122 / 2098 / 2110 K
- `detail-spiked-other-4`: seed 185 Ketus, barren world: 2 from 48.7 Myr, 2198 / 2172 / 2190 K
- `detail-spiked-other-4`: seed 185 Momim, ice world: 1 from 11.6 Myr, 155 / 2105 / 1790 K
- `detail-spiked-other-4`: seed 185 Norath, carbon dioxide world: 2 from 28.8 Myr, 1380 / 3448 / 2922 K
- `detail-spiked-other-4`: seed 185 Sulin, snowball world: 1 from 13.2 Myr, 173 / 2324 / 2254 K
- `detail-spiked-other-4`: seed 185 Zenos, desert world: 3 from 16.5 Myr, 1358 / 3177 / 3101 K
- `detail-spiked-other-4`: seed 185 Zeveon, living world: 2 from 31.8 Myr, 251 / 283 / 266 K
- `detail-spiked-other-4`: seed 191 Elnom, steam world: 1 from 67.1 Myr, 1995 / 13064 / 4492 K
- `detail-spiked-other-4`: seed 191 Surath, carbon dioxide world: 2 from 97.8 Myr, 1999 / 7495 / 3493 K
- `detail-spiked-other-4`: seed 191 Surax, carbon dioxide world: 1 from 18.0 Myr, 2040 / 5740 / 3280 K
- `detail-spiked-other-4`: seed 191 Vitur, snowball world: 1 from 10.1 Myr, 302 / 2452 / 2321 K
- `detail-spiked-other-4`: seed 194 Ellir, barren world: 1 from 14.7 Myr, 1435 / 849 / 1019 K
- `detail-spiked-other-4`: seed 194 Nonom, barren world: 1 from 24.1 Myr, 1085 / 643 / 765 K
- `detail-spiked-other-4`: seed 194 Zenoa, barren world: 1 from 48.2 Myr, 1400 / 478 / 508 K
- `detail-spiked-other-4`: seed 198 Haven, steam world: 1 from 100 Myr, 1997 / 10500 / 3843 K
- `detail-spiked-other-4`: seed 198 Kerath, steam world: 1 from 100 Myr, 1872 / 10235 / 2454 K

Unconverged: the systems in which each solver (`SOLVERS` in `src/solve.ts`) ran out of rounds before its tolerance, `rounds` without coming back to a round it had, in what they rest on while they were laid, at detail 1 for every system and at details 1, 2, 4 for the first 200. The row `number` is no solver: it counts the systems in which a value that is not a number was read, and stays 0. `rise-jump` closed round a jump of the climate itself, which no more rounds would meet (#586). A result taken from a store carries the solvers that missed in it, so a system counts once however often it reads one. The count is a record: no answer reads it.

| Solver | detail 1, 1 500 systems | detail 1, first 200 | detail 2, first 200 | detail 4, first 200 |
| --- | ---: | ---: | ---: | ---: |
| `rounds` | 9 | 1 | 3 | 2 |
| `laying` | 0 | 0 | 0 | 0 |
| `leaving` | 0 | 0 | 0 | 0 |
| `width` | 34 | 5 | 5 | 5 |
| `walk-width` | 0 | 0 | 0 | 0 |
| `crossing` | 0 | 0 | 0 | 0 |
| `event` | 19 | 3 | 3 | 3 |
| `sending` | 0 | 0 | 0 | 0 |
| `root` | 0 | 0 | 0 | 0 |
| `relax` | 2 | 0 | 0 | 0 |
| `stirring` | 0 | 0 | 0 | 0 |
| `sharing` | 20 | 5 | 3 | 2 |
| `cold-trap` | 221 | 31 | 34 | 39 |
| `rime` | 250 | 38 | 38 | 40 |
| `rise` | 3 | 0 | 0 | 1 |
| `rise-jump` | 104 | 18 | 17 | 17 |
| `reach` | 0 | 0 | 0 | 0 |
| `loss-heat` | 42 | 7 | 8 | 8 |
| `orbit` | 0 | 0 | 0 | 0 |
| `vapor-heat` | 0 | 0 | 0 | 0 |
| `frost` | 0 | 0 | 0 | 0 |
| `peak` | 0 | 0 | 0 | 0 |
| `ice-sending` | 0 | 0 | 0 | 0 |
| `shooting` | 0 | 0 | 0 | 0 |
| `filling` | 0 | 0 | 0 | 0 |
| `escape` | 1 | 0 | 0 | 0 |
| `fled-share` | 0 | 0 | 0 | 1 |
| `fled-nitrogen` | 1 | 0 | 0 | 0 |
| `nights` | 0 | 0 | 0 | 0 |
| `number` | 0 | 0 | 0 | 0 |
| `mantle-oxygen` | 0 | 0 | 0 | 0 |
| `sea-heat` | 2 | 0 | 0 | 0 |
