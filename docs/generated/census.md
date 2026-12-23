Made by `pnpm census` from `packages/nature/src` 5aca78aeaeed650b, by the rows of `packages/nature/census` 64343237cef906b8: 1500 systems of the set first (seeds 1 and up) in the process layout.

| Row | Number | Of | What is counted |
| --- | ---: | ---: | --- |
| `systems` | 1 500 |  | Systems made, each read at its own age. |
| `systems-sea` | 356 | 1 500 `systems` | Systems that hold a body counted in `sea`. |
| `bodies` | 24 527 |  | Bodies of those systems, stars, brown dwarfs and remnants among them. |
| `gas` | 2 237 | 24 527 `bodies` | Bodies with iron, rock or ice in them whose gas from the disk presses on what lies under it with 1000 bar or more: gas giants, ice giants and gas dwarfs, hot or not. |
| `solid` | 20 133 | 24 527 `bodies` | Bodies with iron, rock or ice in them that are not in `gas`: planets, moons and lumps. |
| `moons` | 8 084 | 20 133 `solid` | Solid bodies that circle a body with iron, rock or ice in it. |
| `sea` | 430 | 20 133 `solid` | Solid bodies with open water now: those whose class is ocean, sea, eyeball or living world. |
| `ocean` | 332 | 430 `sea` | Those whose class is ocean world. |
| `eyeball` | 80 | 430 `sea` | Those whose class is eyeball world. |
| `sea-m` | 320 | 430 `sea` | Bodies in `sea` that go round a star, brown dwarf or remnant under 3900 K, themselves or with their planet. |
| `sea-k` | 53 | 430 `sea` | Bodies in `sea` that go round a star, brown dwarf or remnant from 3900 to 5300 K, themselves or with their planet. |
| `sea-g` | 16 | 430 `sea` | Bodies in `sea` that go round a star, brown dwarf or remnant from 5300 to 6000 K, themselves or with their planet. |
| `sea-f` | 28 | 430 `sea` | Bodies in `sea` that go round a star, brown dwarf or remnant from 6000 to 7500 K, themselves or with their planet. |
| `sea-hotter` | 13 | 430 `sea` | Bodies in `sea` that go round a star, brown dwarf or remnant of 7500 K or more, themselves or with their planet. |
| `frozen-sea` | 3 | 20 133 `solid` | Solid bodies whose class is frozen sea world. |
| `snowball` | 127 | 20 133 `solid` | Solid bodies whose class is snowball world. |
| `steam` | 2 152 | 20 133 `solid` | Solid bodies whose class is steam world, steam body or steam lump. |
| `steam-m` | 928 | 2 152 `steam` | Bodies in `steam` that go round a star, brown dwarf or remnant under 3900 K, themselves or with their planet. |
| `steam-k` | 471 | 2 152 `steam` | Bodies in `steam` that go round a star, brown dwarf or remnant from 3900 to 5300 K, themselves or with their planet. |
| `steam-g` | 183 | 2 152 `steam` | Bodies in `steam` that go round a star, brown dwarf or remnant from 5300 to 6000 K, themselves or with their planet. |
| `steam-f` | 317 | 2 152 `steam` | Bodies in `steam` that go round a star, brown dwarf or remnant from 6000 to 7500 K, themselves or with their planet. |
| `steam-hotter` | 253 | 2 152 `steam` | Bodies in `steam` that go round a star, brown dwarf or remnant of 7500 K or more, themselves or with their planet. |
| `steam-bar` | 2 126 | 2 152 `steam` | Bodies in `steam` under more than 1 bar of air. |
| `steam-mantle` | 99 | 2 126 `steam-bar` | Those within 1 K of the ground over a mantle of 2000 K (`rockHeatAt`) at the pressure of their air. |
| `steam-unwalked` | 1 814 | 2 126 `steam-bar` | Those whose climate is not followed through a past. |
| `veiled` | 496 | 20 133 `solid` | Solid bodies under more than 10 atmospheres of air whose class is named by the gas that leads it by mass, or is veiled world. |
| `lava` | 314 | 20 133 `solid` | Solid bodies whose class is lava world, lava body or lava lump. |
| `ice` | 9 819 | 20 133 `solid` | Solid bodies whose class is ice world, ice body or ice lump. |
| `desert` | 348 | 20 133 `solid` | Solid bodies whose class is desert world, desert body or desert lump. |
| `barren` | 6 444 | 20 133 `solid` | Solid bodies whose class is barren world, barren body or barren lump. |
| `molten-some` | 2 394 | 20 133 `solid` | Solid bodies with some of their ground molten (`moltenOf` over 0). |
| `molten-half` | 2 054 | 20 133 `solid` | Solid bodies with half of their ground molten or more. |
| `oxygen-0.2` | 124 | 20 133 `solid` | Solid bodies under more than 0.2 bar of oxygen. |
| `oxygen-1` | 115 | 20 133 `solid` | Solid bodies under more than 1 bar of oxygen. |
| `oxygen-10` | 107 | 20 133 `solid` | Solid bodies under more than 10 bar of oxygen. |
| `oxygen-100` | 95 | 20 133 `solid` | Solid bodies under more than 100 bar of oxygen. |
| `oxygen-1000` | 70 | 20 133 `solid` | Solid bodies under more than 1000 bar of oxygen. |
| `oxygen-10000` | 17 | 20 133 `solid` | Solid bodies under more than 10000 bar of oxygen. |
| `oxygen-0.2-sea` | 1 | 124 `oxygen-0.2` | Those that are in `sea`. |
| `methane-1` | 315 | 20 133 `solid` | Solid bodies whose rock gave gas that reduces, holding more than 1 in a million of methane by mole, from their rock and the life in it. |
| `methane-10` | 287 | 20 133 `solid` | Solid bodies whose rock gave gas that reduces, holding more than 10 in a million of methane by mole, from their rock and the life in it. |
| `dioxide-0.1` | 1 377 | 20 133 `solid` | Solid bodies under more than 0.1 bar of carbon dioxide. |
| `capped` | 88 | 20 133 `solid` | Solid bodies whose cap of carbon dioxide covers the coldest tenth of them (`CAPPED`) over a cage of clathrate, so what it cannot hold there sinks. |
| `thin` | 14 831 | 20 133 `solid` | Solid bodies under less than 10 mbar of air. |
| `thin-100m` | 8 161 | 14 831 `thin` | Those with more than 100 m of water outside their rock, laid over them as ice of 917 kg/m³. |
| `thin-100m-iced` | 8 085 | 8 161 `thin-100m` | Those of them with ice over 0.95 of their face or more. |
| `thin-100m-warm` | 21 | 8 161 `thin-100m` | Those of them whose warmest band is over 273.15 K in the mean of the year. |
| `thin-1km` | 8 114 | 14 831 `thin` | Those with more than 1 km of water outside their rock, laid over them as ice of 917 kg/m³. |
| `thin-1km-iced` | 8 072 | 8 114 `thin-1km` | Those of them with ice over 0.95 of their face or more. |
| `thin-1km-warm` | 3 | 8 114 `thin-1km` | Those of them whose warmest band is over 273.15 K in the mean of the year. |
| `thin-10km` | 7 534 | 14 831 `thin` | Those with more than 10 km of water outside their rock, laid over them as ice of 917 kg/m³. |
| `thin-10km-iced` | 7 525 | 7 534 `thin-10km` | Those of them with ice over 0.95 of their face or more. |
| `thin-10km-warm` | 1 | 7 534 `thin-10km` | Those of them whose warmest band is over 273.15 K in the mean of the year. |
| `walked` | 4 513 | 20 133 `solid` | Solid bodies whose climate is followed through a past of one step or more; that of the others is found at the age read alone. |
| `zone` | 520 | 20 133 `solid` | Solid bodies of 0.1 to 10 Earths with 10^-5 of their mass or more as water outside their rock, between the runaway greenhouse for their mass and the maximum greenhouse of Kopparapu and others (2014) of a star on the main sequence of 2600 to 7200 K. |
| `zone-open` | 147 | 520 `zone` | Those with 10 mbar of air or more and open water, below 330 K. |
| `zone-hot` | 129 | 520 `zone` | Those with 10 mbar of air or more at 330 K or more. |
| `zone-cycling` | 0 | 520 `zone` | Those with 10 mbar of air or more and no open water, below 330 K, whose last step of the past takes turns between frozen and open. |
| `zone-frozen` | 93 | 520 `zone` | Those with 10 mbar of air or more and no open water, below 330 K, that do not cycle. |
| `zone-thin` | 151 | 520 `zone` | Those under less than 10 mbar of air. |
| `braked` | 7 289 | 20 133 `solid` | Solid bodies that circle a star, brown dwarf or remnant and whose spin it has braked to a whole or half number of turns an orbit. |
| `braked-1` | 7 081 | 7 289 `braked` | Those that turn once an orbit. |
| `braked-3:2` | 178 | 7 289 `braked` | Those that turn three times in two orbits. |
| `living` | 93 | 20 133 `solid` | Solid bodies alive at their age. |
| `living-m` | 81 | 93 `living` | Bodies in `living` that go round a star, brown dwarf or remnant under 3900 K, themselves or with their planet. |
| `living-k` | 6 | 93 `living` | Bodies in `living` that go round a star, brown dwarf or remnant from 3900 to 5300 K, themselves or with their planet. |
| `living-g` | 0 | 93 `living` | Bodies in `living` that go round a star, brown dwarf or remnant from 5300 to 6000 K, themselves or with their planet. |
| `living-f` | 2 | 93 `living` | Bodies in `living` that go round a star, brown dwarf or remnant from 6000 to 7500 K, themselves or with their planet. |
| `living-hotter` | 4 | 93 `living` | Bodies in `living` that go round a star, brown dwarf or remnant of 7500 K or more, themselves or with their planet. |
| `living-methane-10` | 32 | 93 `living` | Those holding more than 10 in a million of methane by mole. |
| `living-methane-100` | 29 | 93 `living` | Those holding more than 100 in a million of methane by mole, the least of the Archean. |
| `living-haze-due` | 13 | 93 `living` | Those whose methane is at least a tenth of their carbon dioxide by mole, where haze would form; haze is not made. |
| `living-oxygen` | 0 | 93 `living` | Those whose oxygen is over 10^-5 of the Earth's now, 0.2095 by mole, from life or not. |
| `living-oxygenic` | 6 | 93 `living` | Those whose life makes oxygen at their age. |
| `living-oxygenic-risen` | 0 | 6 `living-oxygenic` | Those whose oxygen is over 10^-5 of the Earth's now. |
| `living-ever` | 105 | 20 133 `solid` | Solid bodies in which life began at least once. |
| `living-again` | 33 | 105 `living-ever` | Those in which it began again after an end. |
| `living-ended-dry` | 8 | 105 `living-ever` | Those not alive at their age whose life last ended as their sea dried away. |
| `living-ended-hot` | 1 | 105 `living-ever` | Those not alive at their age whose life last ended as their coldest band passed 395 K. |
| `window` | 186 | 20 133 `solid` | Solid bodies whose window to life was ever open, by the surface or by vents. |
| `window-surface` | 0 | 186 `window` | Those open by the surface alone. |
| `window-vents` | 171 | 186 `window` | Those open by vents alone. |
| `window-both` | 15 | 186 `window` | Those open by both, at one time or another. |
| `habitable-lifeless` | 45 | 20 133 `solid` | Solid bodies with a billion years or more open to life under 395 K in which life never began. |
| `stars` | 1 985 | 24 527 `bodies` | Bodies born as stars of 0.075 Suns or more, remnants among them. |
| `stars-poor` | 433 | 1 985 `stars` | Those with [Fe/H] under −0.2, the iron of the cloud of their system. |
| `stars-rich` | 210 | 1 985 `stars` | Those with [Fe/H] of +0.2 or more. |
| `stars-white` | 121 | 1 985 `stars` | Those whose class is white dwarf. |
| `stars-giant` | 31 | 1 985 `stars` | Those whose class is a giant of any shade, supergiants and subgiants not among them. |
| `stars-subgiant` | 13 | 1 985 `stars` | Those whose class is a subgiant of any shade. |
| `stars-prime` | 1 702 | 1 985 `stars` | Those in their prime, on the main sequence. |
| `suns` | 237 | 1 702 `stars-prime` | Those of 0.8 to 1.25 Suns. |
| `suns-giant` | 35 | 237 `suns` | Those with a body of M sin i under 13 Jupiters inside 2.5 AU that moves them by more than 20 m/s along the sight. |
| `suns-hot` | 19 | 237 `suns` | Those with a body of M sin i from 0.1 to 13 Jupiters on an orbit shorter than 10 days. |
| `suns-poor` | 124 | 237 `suns` | Those with [Fe/H] from −0.5 to 0. |
| `suns-rich` | 20 | 237 `suns` | Those with [Fe/H] from +0.25 to +0.5. |
| `suns-fischer` | 25 | 237 `suns` | Those with a body of M sin i under 13 Jupiters on an orbit shorter than 4 years that moves them by more than 30 m/s along the sight. |
| `suns-fischer-poor` | 6 | 25 `suns-fischer` | Those with [Fe/H] from −0.5 to 0. |
| `suns-fischer-rich` | 4 | 25 `suns-fischer` | Those with [Fe/H] from +0.25 to +0.5. |
| `stars-light` | 568 | 1 702 `stars-prime` | Those of 0.2 to 0.6 Suns. |
| `stars-light-giant` | 17 | 568 `stars-light` | Those with a body of M sin i under 13 Jupiters inside 2.5 AU that moves them by more than 20 m/s along the sight. |
| `stars-heavy` | 6 | 1 985 `stars` | Those of 1.3 to 2.0 Suns whose class is a subgiant. |
| `stars-heavy-giant` | 1 | 6 `stars-heavy` | Those with a body of M sin i under 13 Jupiters inside 2.5 AU that moves them by more than 20 m/s along the sight. |
| `stars-surveyed` | 918 | 1 702 `stars-prime` | Those of 0.2 to 5 Suns with no other star giving a hundredth of their light or more 0.02 to 3 arcseconds from them on the sky at 45.2 parsecs. |
| `stars-surveyed-weighed` | 2415.5 | 918 `stars-surveyed` | Those weighed each by their mass over 1.75 Suns to the power −0.85, as equation 7 of Nielsen and others (2019) weighs brown dwarfs by the mass of their star. |
| `stars-imaging` | 170 | 918 `stars-surveyed` | Those of 1.5 to 5 Suns. |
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
| `lenses` | 819 | 1 702 `stars-prime` | Those of 0.1 to 1.1 Suns with no body of 0.03 of their mass or more, or that they are 0.03 of, at a separation on the sky of 0.1 to 10 times 8.1 AU times their mass in Suns. |
| `planets` | 14 098 | 24 527 `bodies` | Bodies with iron, rock or ice in them under 13 Jupiters that circle a star, brown dwarf or remnant. |
| `imaged` | 0 | 14 098 `planets` | Planets of 5 to 13 Jupiters from 10 to 100 AU around a star in `stars-imaging`, each counted. |
| `dwarfs` | 24 | 24 527 `bodies` | Bodies of 13 to 80 Jupiters from 10 to 100 AU around a star in `stars-surveyed`, born as a star or in the disk, each counted. |
| `giants` | 384 | 24 527 `bodies` | Bodies but stars of 0.075 Suns or more around a star, brown dwarf or remnant, of M sin i from 30 to 6000 Earths. |
| `giants-stretch-0` | 319 | 384 `giants` | Those with a stretch from 0 to 0.1. |
| `giants-stretch-0.1` | 24 | 384 `giants` | Those with a stretch from 0.1 to 0.3. |
| `giants-stretch-0.3` | 12 | 384 `giants` | Those with a stretch from 0.3 to 0.5. |
| `giants-stretch-0.5` | 29 | 384 `giants` | Those with a stretch from 0.5 to 1. |
| `giants-sun` | 96 | 384 `giants` | Those that circle a star in `suns`. |
| `giants-sun-0.03` | 16 | 96 `giants-sun` | Those from 0.03 to 0.105 AU. |
| `giants-sun-0.1` | 10 | 96 `giants-sun` | Those from 0.105 to 0.37 AU. |
| `giants-sun-0.4` | 15 | 96 `giants-sun` | Those from 0.37 to 1.3 AU. |
| `giants-sun-1.3` | 20 | 96 `giants-sun` | Those from 1.3 to 4.6 AU. |
| `giants-sun-4.6` | 13 | 96 `giants-sun` | Those from 4.6 to 16 AU. |
| `giants-sun-16` | 3 | 96 `giants-sun` | Those from 16 to 30 AU. |
| `small-fgk` | 1 012 | 14 098 `planets` | Planets of 1 to 4 Earth radii on orbits of 0.5 to 128 days around a star in `fgk`. |
| `small-fgk-1-0.5` | 199 | 1 012 `small-fgk` | Those of 1 to 2 Earth radii on orbits of 0.5 to 8 days. |
| `small-fgk-1-8` | 180 | 1 012 `small-fgk` | Those of 1 to 2 Earth radii on orbits of 8 to 32 days. |
| `small-fgk-1-32` | 177 | 1 012 `small-fgk` | Those of 1 to 2 Earth radii on orbits of 32 to 128 days. |
| `small-fgk-2-0.5` | 271 | 1 012 `small-fgk` | Those of 2 to 4 Earth radii on orbits of 0.5 to 8 days. |
| `small-fgk-2-8` | 108 | 1 012 `small-fgk` | Those of 2 to 4 Earth radii on orbits of 8 to 32 days. |
| `small-fgk-2-32` | 77 | 1 012 `small-fgk` | Those of 2 to 4 Earth radii on orbits of 32 to 128 days. |
| `hab-zone` | 29 | 14 098 `planets` | Planets of 0.5 to 1.5 Earth radii around a star in `hab` whose light at their half-axis lies between the runaway greenhouse of an Earth and the maximum greenhouse of Kopparapu and others (2014). |
| `hab-zone-alone` | 15 | 29 `hab-zone` | Those whose star has no other star. |
| `lenses-cold` | 78 | 14 098 `planets` | Planets around a star in `lenses` of 5·10^-5 to 0.03 of its mass whose separation on the sky over 8.1 AU times its mass in Suns, the separation of Suzuki and others (2016), is from 0.3 to 5. |
| `pairs` | 2 549 | 14 098 `planets` | Planets of 1 Earth radius or more on orbits shorter than 100 days with another such planet next inside them around their star: each pair counted by its outer planet. |
| `pairs-hill-10` | 9 | 2 549 `pairs` | Those whose orbits lie under 10 mutual Hill radii apart. |
| `pairs-hill-20` | 813 | 2 549 `pairs` | Those whose orbits lie 10 to 20 mutual Hill radii apart. |
| `pairs-hill-wide` | 1 727 | 2 549 `pairs` | Those whose orbits lie 20 or more mutual Hill radii apart. |
| `pairs-like` | 1 801 | 2 549 `pairs` | Those whose outer planet is under 1.14 times as wide as the inner one. |
| `pairs-larger` | 1 390 | 2 549 `pairs` | Those whose outer planet is the larger. |
| `inner-many` | 3 464 | 14 098 `planets` | Planets of 1 Earth radius or more on orbits shorter than 100 days with another such planet around their star. |
| `inner-many-round` | 3 033 | 3 464 `inner-many` | Those with a stretch under 0.05. |
| `inner-many-stretched` | 141 | 3 464 `inner-many` | Those with a stretch of 0.1 or more. |
| `rocky` | 229 | 14 098 `planets` | Planets of 0.5 to 10 Earths under 2 Earth radii with no gas from the disk and under 0.05 of ice around a star in its prime of 4500 to 6500 K. |
| `rocky-poor` | 3 | 229 `rocky` | Those whose iron is under 0.25 of their iron and rock. |
| `rocky-rich` | 0 | 229 `rocky` | Those whose iron is of 0.40 or more of their iron and rock. |
| `rocky-below` | 0 | 229 `rocky` | Those whose iron share is under that of the solids of their cloud by more than 0.05 inside the sulfur line. |
| `rocky-own` | 228 | 229 `rocky` | Those whose iron share is within 0.05 of that of the solids of their cloud inside the sulfur line. |
| `rocky-above` | 1 | 229 `rocky` | Those whose iron share is over that of the solids of their cloud by 0.05 or more inside the sulfur line. |
| `young-3` | 36 | 1 985 `stars` | Stars of 0.13 Suns or more read at under 3 million years. |
| `young-3-gas` | 14 | 36 `young-3` | Those with a disk that holds gas and dust and reaches in to where dust is 900 K or hotter, the square of 1500 K over 900 K times the edge where it is 1500 K. |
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
| 0.1 to 0.18 | 202 | 59 |
| 0.18 to 0.32 | 204 | 117 |
| 0.32 to 0.56 | 186 | 135 |
| 0.56 to 0.8 | 118 | 108 |
| 0.8 to 1 | 70 | 62 |
| 1 to 1.25 | 89 | 72 |
| 1.25 to 1.6 | 97 | 69 |
| 1.6 to 2 | 72 | 51 |

S_bin as Moe and Kratter (2021) define it: the share of hosts with a companion of at least 0.075 Suns in a range over that share of the stars of their masses, each bin of mass weighed by its hosts, with the Poisson error of the hosts. Within 32 AU the range is of the half-axis, as radial velocities find it; from 32 to 320 AU of the separation on the sky, as imaging finds it, and of companions in their prime only. Beside it the measured S_bin.

| Range (AU) | By | Stars with one | Hosts with one | Hosts with one if as the stars | S_bin | Measured |
| --- | --- | ---: | ---: | ---: | ---: | --- |
| 0 to 1 | half-axis | 60 | 0 | 43.69 | 0.00 ± 0.02 | 0, their model |
| 1 to 3.2 | half-axis | 46 | 10 | 31.17 | 0.32 ± 0.10 | under 0.07 |
| 3.2 to 10 | half-axis | 52 | 23 | 34.72 | 0.66 ± 0.14 | 0.14 (0.06 to 0.25) |
| 10 to 32 | half-axis | 51 | 28 | 34.59 | 0.81 ± 0.15 | 0.29 (0.19 to 0.48) |
| 32 to 100 | sky | 37 | 30 | 28.04 | 1.07 ± 0.20 | 0.62 (0.39 to 0.85) |
| 100 to 320 | sky | 29 | 24 | 22.66 | 1.06 ± 0.22 | 0.87 (0.65 to 1.09) |

Tracks: the planets in gas under 0.3 Jupiters, whose heat from inside is read from the table of tracks of cooling (`GAS_COOLINGS` in `src/coolings.ts`), and those of them past where it was made. Each of these reads the value the table has at its edge.

| Planets | Number |
| --- | ---: |
| read from the table | 1 837 |
| lighter than its lightest | 0 |
| next to a share of gas at which the full track finds no width | 1 |

Flaws: solid bodies whose parts disagree with each other by `flawsOf`, the flaws `pnpm consistency` finds, in each system above at its own age and in the first 1 000 made again at 0.03 billion years. A flaw fails the census, naming its seed, body and flaw, and no sheet is written, so each count of flawed bodies here is 0.

| Read at | Systems | Solid bodies | Flawed |
| --- | ---: | ---: | ---: |
| its own age | 1 500 | 20 133 | 0 |
| 0.03 billion years | 1 000 | 13 288 | 0 |

Detail: the solid bodies of the first 200 systems, each made again at details 2 and 4 right after detail 1, its answer at each read by the name of the body (issue #45). An answer that hangs on the length of a step is a fault of the model.

| Row | Number | Of | What is counted |
| --- | ---: | ---: | --- |
| `detail-bodies` | 2 705 |  | Solid bodies found by their name in their system at detail 1 and at 2. |
| `detail-lone` | 0 |  | Solid bodies found at detail 1 or at 2 but not at both. |
| `detail-heat` | 140 | 2 705 `detail-bodies` | Those whose heat differs by more than 5 K between detail 1 and 2. |
| `detail-class` | 8 | 2 705 `detail-bodies` | Those of another class at detail 2 than at 1. |
| `detail-life` | 1 | 2 705 `detail-bodies` | Those that hold life at detail 1 or at 2 but not at both. |
| `detail-oxygen` | 2 | 2 705 `detail-bodies` | Those whose oxygen differs by more than a factor of 2 between detail 1 and 2, less than 0.01 bar counting as that. |
| `detail-unsettled` | 38 | 2 705 `detail-bodies` | Those whose heat at detail 4 is more than 5 K from that at 2 and further from it than 0.5 of the gap between 1 and 2, or whose class at 4 is not that at 2, or that are not found at 4. |

Turns: the past each solid body of the first 200 systems keeps (`vent.past`), at each detail above, read step by step (issue #530). A body counts once in a row. Those of the turned rows and of the spikes for another cause are named below with the steps that put them there, the first shown with its neighbours. `docs/held.json` in `packages/nature` holds the counts of turns, of spikes for another cause and of issue #45 above; a count over the one held fails the census.

| Row | Number | What is counted |
| --- | ---: | --- |
| `detail-turned-1` | 0 | Bodies whose state of a step, laid, frozen through, flooded or open, differs from both its neighbours at two steps in a row, at detail 1. |
| `detail-spiked-other-1` | 90 | Bodies with a step after 10 million years more than 10 K from both its neighbours the same way, for another cause, at detail 1. |
| `detail-spiked-star-1` | 74 | Bodies with a step after 10 million years more than 10 K from both its neighbours the same way, where the light of the step stands more than a tenth from a neighbour's, at detail 1. |
| `detail-spiked-impact-1` | 28 | Bodies with a step after 10 million years more than 10 K from both its neighbours the same way, on the step where its record of impacts begins, at detail 1. |
| `detail-turned-2` | 0 | Bodies whose state of a step, laid, frozen through, flooded or open, differs from both its neighbours at two steps in a row, at detail 2. |
| `detail-spiked-other-2` | 95 | Bodies with a step after 10 million years more than 10 K from both its neighbours the same way, for another cause, at detail 2. |
| `detail-spiked-star-2` | 35 | Bodies with a step after 10 million years more than 10 K from both its neighbours the same way, where the light of the step stands more than a tenth from a neighbour's, at detail 2. |
| `detail-spiked-impact-2` | 42 | Bodies with a step after 10 million years more than 10 K from both its neighbours the same way, on the step where its record of impacts begins, at detail 2. |
| `detail-turned-4` | 3 | Bodies whose state of a step, laid, frozen through, flooded or open, differs from both its neighbours at two steps in a row, at detail 4. |
| `detail-spiked-other-4` | 85 | Bodies with a step after 10 million years more than 10 K from both its neighbours the same way, for another cause, at detail 4. |
| `detail-spiked-star-4` | 32 | Bodies with a step after 10 million years more than 10 K from both its neighbours the same way, where the light of the step stands more than a tenth from a neighbour's, at detail 4. |
| `detail-spiked-impact-4` | 40 | Bodies with a step after 10 million years more than 10 K from both its neighbours the same way, on the step where its record of impacts begins, at detail 4. |

- `detail-spiked-other-1`: seed 6 Oll, barren world: 1 from 17.3 Myr, 647 / 393 / 407 K
- `detail-spiked-other-1`: seed 6 Riral, barren world: 1 from 16.5 Myr, 1901 / 5632 / 2922 K
- `detail-spiked-other-1`: seed 13 Armion, steam world: 1 from 60.4 Myr, 1675 / 2726 / 2180 K
- `detail-spiked-other-1`: seed 13 Hamil, carbon dioxide world: 1 from 34.4 Myr, 1752 / 3831 / 1756 K
- `detail-spiked-other-1`: seed 13 Vidon, steam world: 1 from 33.9 Myr, 2255 / 4002 / 3807 K
- `detail-spiked-other-1`: seed 14 Zem, steam world: 1 from 11.1 Myr, 1994 / 5281 / 4883 K
- `detail-spiked-other-1`: seed 15 Zelil, oxygen world: 2 from 4023 Myr, 1668 / 1462 / 1480 K
- `detail-spiked-other-1`: seed 34 Noshas, steam world: 1 from 100 Myr, 2524 / 3146 / 2548 K
- `detail-spiked-other-1`: seed 34 Olvea, steam world: 1 from 100 Myr, 2252 / 3401 / 2629 K
- `detail-spiked-other-1`: seed 34 Rinox, lava world: 2 from 100.0 Myr, 2580 / 2570 / 5527 K
- `detail-spiked-other-1`: seed 34 Rishaa, lava world: 2 from 100 Myr, 1679 / 989 / 1057 K
- `detail-spiked-other-1`: seed 34 Zedom, steam world: 1 from 100 Myr, 2134 / 4064 / 2159 K
- `detail-spiked-other-1`: seed 37 Ardois, lava world: 2 from 100 Myr, 2196 / 5324 / 2211 K
- `detail-spiked-other-1`: seed 37 Movea, lava world: 1 from 100 Myr, 2332 / 3628 / 2347 K
- `detail-spiked-other-1`: seed 37 Sun, steam world: 1 from 100 Myr, 2224 / 5296 / 2653 K
- `detail-spiked-other-1`: seed 37 Vishan, steam world: 1 from 100 Myr, 2572 / 13941 / 2586 K
- `detail-spiked-other-1`: seed 47 Artus, oxygen world: 1 from 4217 Myr, 791 / 734 / 759 K
- `detail-spiked-other-1`: seed 60 Rituth, barren world: 1 from 13.3 Myr, 2223 / 2536 / 816 K
- `detail-spiked-other-1`: seed 62 Kemion, carbon dioxide world: 1 from 237 Myr, 1885 / 1726 / 1759 K
- `detail-spiked-other-1`: seed 62 Suver, carbon dioxide world: 1 from 100 Myr, 2005 / 21291 / 2360 K
- `detail-spiked-other-1`: seed 62 Vidos, oxygen world: 3 from 20.8 Myr, 1344 / 2980 / 2387 K
- `detail-spiked-other-1`: seed 64 Arlis, barren world: 1 from 15.1 Myr, 753 / 740 / 905 K
- `detail-spiked-other-1`: seed 72 Arvem, desert world: 1 from 22.9 Myr, 210 / 3931 / 1392 K
- `detail-spiked-other-1`: seed 72 Modox, steam world: 1 from 100 Myr, 2901 / 6472 / 3258 K
- `detail-spiked-other-1`: seed 72 Oldol, lava world: 1 from 100 Myr, 2410 / 3668 / 2423 K
- `detail-spiked-other-1`: seed 72 Tanol, steam world: 1 from 61.7 Myr, 1598 / 3581 / 1611 K
- `detail-spiked-other-1`: seed 72 Tashaon, ocean world: 3 from 13.3 Myr, 1546 / 1599 / 299 K
- `detail-spiked-other-1`: seed 83 Ardos, barren world: 2 from 100 Myr, 1401 / 1336 / 1360 K
- `detail-spiked-other-1`: seed 83 Modos, carbon dioxide world: 3 from 102 Myr, 1531 / 903 / 1587 K
- `detail-spiked-other-1`: seed 87 Hanon, snowball world: 2 from 88.0 Myr, 274 / 221 / 239 K
- `detail-spiked-other-1`: seed 88 Elveon, ice world: 1 from 1354 Myr, 179 / 213 / 200 K
- `detail-spiked-other-1`: seed 95 Sua, lava world: 3 from 75.0 Myr, 1372 / 1336 / 53410 K
- `detail-spiked-other-1`: seed 102 Zelith, lava world: 1 from 750 Myr, 1296 / 1344 / 1246 K
- `detail-spiked-other-1`: seed 107 Arvem, steam world: 1 from 100 Myr, 2185 / 6984 / 2192 K
- `detail-spiked-other-1`: seed 107 Has, steam world: 2 from 13.3 Myr, 1663 / 1645 / 2995 K
- `detail-spiked-other-1`: seed 107 Kedom, steam world: 1 from 100 Myr, 2453 / 3640 / 2463 K
- `detail-spiked-other-1`: seed 107 Keshais, steam world: 1 from 100 Myr, 2065 / 3980 / 2087 K
- `detail-spiked-other-1`: seed 107 Tadol, steam world: 1 from 100 Myr, 2076 / 5773 / 2091 K
- `detail-spiked-other-1`: seed 107 Tar, steam world: 1 from 100 Myr, 2820 / 3358 / 2859 K
- `detail-spiked-other-1`: seed 107 Tatum, steam world: 1 from 100 Myr, 2493 / 8280 / 2504 K
- `detail-spiked-other-1`: seed 109 Momin, snowball world: 2 from 279 Myr, 1790 / 1932 / 1890 K
- `detail-spiked-other-1`: seed 116 Noran, desert world: 1 from 21.4 Myr, 268 / 2796 / 1381 K
- `detail-spiked-other-1`: seed 121 Ardois, steam world: 1 from 92.3 Myr, 2000 / 2591 / 2557 K
- `detail-spiked-other-1`: seed 121 Armia, steam world: 1 from 77.7 Myr, 1978 / 5860 / 2188 K
- `detail-spiked-other-1`: seed 121 Arraa, carbon dioxide world: 2 from 31.6 Myr, 542 / 566 / 556 K
- `detail-spiked-other-1`: seed 121 Arrath, steam world: 1 from 100 Myr, 2884 / 7704 / 5145 K
- `detail-spiked-other-1`: seed 121 Eldoth, steam world: 1 from 62.3 Myr, 2075 / 3605 / 2707 K
- `detail-spiked-other-1`: seed 121 Ketul, steam world: 3 from 23.7 Myr, 2624 / 2642 / 2629 K
- `detail-spiked-other-1`: seed 121 Molir, steam world: 1 from 23.7 Myr, 3032 / 3065 / 3050 K
- `detail-spiked-other-1`: seed 121 Ritur, steam world: 1 from 100 Myr, 2420 / 2985 / 2444 K
- `detail-spiked-other-1`: seed 121 Rix, steam world: 1 from 94.0 Myr, 2310 / 3052 / 2355 K
- `detail-spiked-other-1`: seed 121 Sumil, steam world: 1 from 100 Myr, 2194 / 4093 / 2195 K
- `detail-spiked-other-1`: seed 121 Tamiis, steam world: 1 from 53.7 Myr, 1972 / 3342 / 3287 K
- `detail-spiked-other-1`: seed 121 Tamix, barren world: 1 from 99.9 Myr, 1515 / 1599 / 1458 K
- `detail-spiked-other-1`: seed 121 Vinoon, steam world: 1 from 100 Myr, 2767 / 4104 / 2794 K
- `detail-spiked-other-1`: seed 125 Ridom, barren world: 1 from 319 Myr, 836 / 851 / 833 K
- `detail-spiked-other-1`: seed 126 Armion, carbon dioxide world: 2 from 100 Myr, 3025 / 19216 / 3621 K
- `detail-spiked-other-1`: seed 126 Sunox, steam world: 1 from 100 Myr, 2241 / 4499 / 2251 K
- `detail-spiked-other-1`: seed 126 Tais, desert world: 2 from 100 Myr, 2293 / 8337 / 2333 K
- `detail-spiked-other-1`: seed 126 Zenor, steam world: 3 from 11.2 Myr, 1071 / 1085 / 1054 K
- `detail-spiked-other-1`: seed 127 Sulir, carbon dioxide world: 7 from 185 Myr, 979 / 1005 / 962 K
- `detail-spiked-other-1`: seed 131 Nolion, barren world: 1 from 100 Myr, 1291 / 1401 / 802 K
- `detail-spiked-other-1`: seed 137 Halix, barren world: 1 from 93.4 Myr, 672 / 2000 / 1905 K
- `detail-spiked-other-1`: seed 143 Sulith, snowball world: 1 from 64.2 Myr, 262 / 308 / 258 K
- `detail-spiked-other-1`: seed 146 Zemix, barren world: 3 from 101 Myr, 1581 / 1640 / 1380 K
- `detail-spiked-other-1`: seed 151 Kenol, snowball world: 1 from 93.4 Myr, 191 / 3502 / 1302 K
- `detail-spiked-other-1`: seed 151 Viveon, barren world: 2 from 562 Myr, 2061 / 2045 / 2072 K
- `detail-spiked-other-1`: seed 161 Suveth, barren world: 1 from 24.7 Myr, 1994 / 8987 / 8860 K
- `detail-spiked-other-1`: seed 180 Halir, barren world: 1 from 1334 Myr, 2014 / 2094 / 1395 K
- `detail-spiked-other-1`: seed 181 Haver, steam world: 1 from 59.2 Myr, 2400 / 3285 / 2964 K
- `detail-spiked-other-1`: seed 181 Motua, steam world: 1 from 100 Myr, 1997 / 3726 / 3325 K
- `detail-spiked-other-1`: seed 181 Nol, carbon dioxide world: 1 from 25.4 Myr, 1068 / 3812 / 1401 K
- `detail-spiked-other-1`: seed 181 Sutun, carbon dioxide world: 1 from 31.0 Myr, 2292 / 3660 / 2623 K
- `detail-spiked-other-1`: seed 181 Tadois, lava world: 1 from 23.7 Myr, 1969 / 1982 / 1935 K
- `detail-spiked-other-1`: seed 181 Talith, desert world: 1 from 100 Myr, 1212 / 1351 / 870 K
- `detail-spiked-other-1`: seed 181 Taran, steam world: 2 from 100 Myr, 3228 / 12921 / 2983 K
- `detail-spiked-other-1`: seed 181 Viraa, steam world: 1 from 78.2 Myr, 2361 / 5833 / 5128 K
- `detail-spiked-other-1`: seed 181 Zenos, steam world: 1 from 100 Myr, 1679 / 5498 / 2097 K
- `detail-spiked-other-1`: seed 185 Elsham, frozen sea world: 1 from 24.7 Myr, 157 / 2673 / 1361 K
- `detail-spiked-other-1`: seed 185 Hatum, living world: 1 from 23.2 Myr, 194 / 2974 / 2638 K
- `detail-spiked-other-1`: seed 185 Ketus, barren world: 1 from 47.4 Myr, 2327 / 2338 / 359 K
- `detail-spiked-other-1`: seed 185 Norath, desert world: 1 from 15.7 Myr, 1580 / 3252 / 2775 K
- `detail-spiked-other-1`: seed 185 Suth, snowball world: 1 from 36.9 Myr, 139 / 3320 / 1346 K
- `detail-spiked-other-1`: seed 185 Vitus, oxygen world: 2 from 82.8 Myr, 1170 / 1291 / 1250 K
- `detail-spiked-other-1`: seed 191 Keras, steam world: 1 from 44.4 Myr, 2788 / 7445 / 5380 K
- `detail-spiked-other-1`: seed 191 Vivex, barren world: 1 from 21.4 Myr, 2135 / 4248 / 2189 K
- `detail-spiked-other-1`: seed 191 Zevex, carbon dioxide world: 1 from 26.9 Myr, 1870 / 5851 / 2736 K
- `detail-spiked-other-1`: seed 193 Olx, lava world: 1 from 3162 Myr, 1024 / 1045 / 1011 K
- `detail-spiked-other-1`: seed 194 Ellir, barren world: 1 from 14.7 Myr, 1542 / 911 / 1073 K
- `detail-spiked-other-1`: seed 194 Ken, oxygen world: 1 from 3162 Myr, 2035 / 2048 / 2034 K
- `detail-spiked-other-2`: seed 6 Oll, barren world: 1 from 17.3 Myr, 647 / 393 / 407 K
- `detail-spiked-other-2`: seed 6 Riral, barren world: 1 from 16.5 Myr, 1902 / 5633 / 2927 K
- `detail-spiked-other-2`: seed 13 Armion, steam world: 1 from 60.4 Myr, 1676 / 2726 / 2404 K
- `detail-spiked-other-2`: seed 13 Hamil, carbon dioxide world: 1 from 34.4 Myr, 1752 / 3831 / 2172 K
- `detail-spiked-other-2`: seed 13 Vidon, steam world: 1 from 33.9 Myr, 2255 / 4002 / 3887 K
- `detail-spiked-other-2`: seed 13 Zex, desert world: 1 from 86.6 Myr, 881 / 857 / 1395 K
- `detail-spiked-other-2`: seed 14 Zem, steam world: 1 from 11.1 Myr, 1994 / 5281 / 4977 K
- `detail-spiked-other-2`: seed 34 Noshas, steam world: 1 from 100 Myr, 2525 / 3146 / 2548 K
- `detail-spiked-other-2`: seed 34 Olvea, steam world: 1 from 100 Myr, 2253 / 3401 / 2629 K
- `detail-spiked-other-2`: seed 34 Rinox, lava world: 4 from 100.0 Myr, 2581 / 2570 / 5527 K
- `detail-spiked-other-2`: seed 34 Rishaa, lava world: 1 from 100 Myr, 1679 / 989 / 1056 K
- `detail-spiked-other-2`: seed 34 Zedom, steam world: 1 from 100 Myr, 2134 / 4064 / 2159 K
- `detail-spiked-other-2`: seed 37 Ardois, lava world: 2 from 100 Myr, 2204 / 5324 / 2211 K
- `detail-spiked-other-2`: seed 37 Movea, lava world: 1 from 100 Myr, 2338 / 3628 / 2345 K
- `detail-spiked-other-2`: seed 37 Sun, steam world: 1 from 100 Myr, 2226 / 5296 / 2829 K
- `detail-spiked-other-2`: seed 37 Vishan, steam world: 1 from 100 Myr, 2574 / 13941 / 2585 K
- `detail-spiked-other-2`: seed 47 Artus, oxygen world: 1 from 3652 Myr, 758 / 672 / 753 K
- `detail-spiked-other-2`: seed 55 Zetus, barren world: 1 from 36.5 Myr, 543 / 597 / 587 K
- `detail-spiked-other-2`: seed 60 Rituth, barren world: 2 from 13.2 Myr, 1539 / 1518 / 2223 K
- `detail-spiked-other-2`: seed 62 Kemion, carbon dioxide world: 2 from 28.5 Myr, 1990 / 5929 / 3767 K
- `detail-spiked-other-2`: seed 62 Suver, carbon dioxide world: 1 from 100 Myr, 2001 / 21291 / 2357 K
- `detail-spiked-other-2`: seed 62 Vidos, oxygen world: 2 from 20.8 Myr, 1354 / 2980 / 2387 K
- `detail-spiked-other-2`: seed 64 Arlis, barren world: 2 from 15.1 Myr, 752 / 739 / 905 K
- `detail-spiked-other-2`: seed 72 Arvem, desert world: 1 from 22.9 Myr, 208 / 3931 / 1392 K
- `detail-spiked-other-2`: seed 72 Modox, steam world: 1 from 100 Myr, 2901 / 6472 / 3261 K
- `detail-spiked-other-2`: seed 72 Oldol, lava world: 1 from 100 Myr, 2416 / 3668 / 2423 K
- `detail-spiked-other-2`: seed 72 Tanol, steam world: 1 from 61.7 Myr, 1598 / 3581 / 1610 K
- `detail-spiked-other-2`: seed 72 Tashaon, ocean world: 2 from 13.3 Myr, 1578 / 1603 / 298 K
- `detail-spiked-other-2`: seed 76 Tashaa, snowball world: 1 from 89.1 Myr, 196 / 210 / 198 K
- `detail-spiked-other-2`: seed 83 Ardos, barren world: 3 from 100 Myr, 1401 / 1337 / 1360 K
- `detail-spiked-other-2`: seed 83 Modos, carbon dioxide world: 3 from 102 Myr, 1531 / 903 / 1601 K
- `detail-spiked-other-2`: seed 87 Hanon, barren world: 1 from 132 Myr, 201 / 334 / 303 K
- `detail-spiked-other-2`: seed 88 Elveon, ice world: 1 from 1346 Myr, 179 / 213 / 200 K
- `detail-spiked-other-2`: seed 95 Sua, lava world: 3 from 86.6 Myr, 1335 / 1322 / 53410 K
- `detail-spiked-other-2`: seed 102 Zelith, lava world: 1 from 866 Myr, 1344 / 1369 / 1335 K
- `detail-spiked-other-2`: seed 107 Arvem, steam world: 1 from 100 Myr, 2190 / 6984 / 2202 K
- `detail-spiked-other-2`: seed 107 Has, steam world: 1 from 100 Myr, 3069 / 4124 / 3055 K
- `detail-spiked-other-2`: seed 107 Kedom, steam world: 1 from 100 Myr, 2455 / 3640 / 2463 K
- `detail-spiked-other-2`: seed 107 Keshais, steam world: 1 from 100 Myr, 2065 / 3980 / 2088 K
- `detail-spiked-other-2`: seed 107 Tadol, steam world: 1 from 100 Myr, 2084 / 5773 / 2091 K
- `detail-spiked-other-2`: seed 107 Tar, steam world: 1 from 100 Myr, 2820 / 3358 / 2860 K
- `detail-spiked-other-2`: seed 107 Tatum, steam world: 1 from 100 Myr, 2499 / 8280 / 2505 K
- `detail-spiked-other-2`: seed 109 Momin, snowball world: 2 from 279 Myr, 1960 / 1989 / 1920 K
- `detail-spiked-other-2`: seed 116 Noran, desert world: 1 from 21.4 Myr, 269 / 2796 / 1381 K
- `detail-spiked-other-2`: seed 121 Ardois, steam world: 1 from 92.3 Myr, 2000 / 2592 / 2557 K
- `detail-spiked-other-2`: seed 121 Armia, steam world: 1 from 77.7 Myr, 1978 / 5860 / 2366 K
- `detail-spiked-other-2`: seed 121 Arraa, carbon dioxide world: 2 from 23.7 Myr, 532 / 548 / 534 K
- `detail-spiked-other-2`: seed 121 Arrath, steam world: 1 from 100 Myr, 2884 / 7708 / 5189 K
- `detail-spiked-other-2`: seed 121 Eldoth, steam world: 1 from 62.3 Myr, 2075 / 3604 / 3051 K
- `detail-spiked-other-2`: seed 121 Ketul, steam world: 1 from 87.5 Myr, 2593 / 5326 / 3781 K
- `detail-spiked-other-2`: seed 121 Ritur, steam world: 1 from 100 Myr, 2421 / 2985 / 2444 K
- `detail-spiked-other-2`: seed 121 Rix, steam world: 1 from 94.0 Myr, 2310 / 3052 / 2355 K
- `detail-spiked-other-2`: seed 121 Sumil, steam world: 1 from 100 Myr, 2193 / 4093 / 2198 K
- `detail-spiked-other-2`: seed 121 Tamiis, steam world: 1 from 53.7 Myr, 1974 / 3342 / 3287 K
- `detail-spiked-other-2`: seed 121 Tamix, barren world: 1 from 99.9 Myr, 1568 / 1614 / 1458 K
- `detail-spiked-other-2`: seed 121 Vinoon, steam world: 1 from 100 Myr, 2769 / 4104 / 2794 K
- `detail-spiked-other-2`: seed 125 Armia, barren world: 2 from 20.5 Myr, 1973 / 1936 / 1955 K
- `detail-spiked-other-2`: seed 125 Ridom, barren world: 1 from 319 Myr, 836 / 851 / 833 K
- `detail-spiked-other-2`: seed 126 Armion, carbon dioxide world: 1 from 100 Myr, 3024 / 19217 / 3619 K
- `detail-spiked-other-2`: seed 126 Sunox, steam world: 1 from 100 Myr, 2241 / 4499 / 2251 K
- `detail-spiked-other-2`: seed 126 Tais, desert world: 1 from 100 Myr, 2312 / 8337 / 2332 K
- `detail-spiked-other-2`: seed 126 Zenor, steam world: 2 from 13.3 Myr, 1080 / 1054 / 2183 K
- `detail-spiked-other-2`: seed 127 Sulir, carbon dioxide world: 8 from 185 Myr, 979 / 1005 / 962 K
- `detail-spiked-other-2`: seed 131 Nolion, barren world: 1 from 100 Myr, 1286 / 1401 / 803 K
- `detail-spiked-other-2`: seed 137 Halix, barren world: 1 from 93.4 Myr, 672 / 2000 / 1905 K
- `detail-spiked-other-2`: seed 143 Sulith, snowball world: 1 from 13.8 Myr, 235 / 2248 / 2034 K
- `detail-spiked-other-2`: seed 146 Zemix, barren world: 3 from 101 Myr, 1592 / 1605 / 1263 K
- `detail-spiked-other-2`: seed 151 Kenol, snowball world: 1 from 93.4 Myr, 191 / 3502 / 1302 K
- `detail-spiked-other-2`: seed 151 Rilix, oxygen world: 1 from 16.4 Myr, 1934 / 5952 / 4322 K
- `detail-spiked-other-2`: seed 151 Vinois, oxygen world: 3 from 11.2 Myr, 1667 / 3986 / 3478 K
- `detail-spiked-other-2`: seed 151 Viveon, barren world: 1 from 750 Myr, 2060 / 2076 / 1931 K
- `detail-spiked-other-2`: seed 161 Suveth, barren world: 1 from 24.7 Myr, 1994 / 8987 / 8860 K
- `detail-spiked-other-2`: seed 172 Tashax, ice world: 2 from 205 Myr, 208 / 198 / 213 K
- `detail-spiked-other-2`: seed 180 Halir, steam world: 1 from 1540 Myr, 2024 / 2049 / 1944 K
- `detail-spiked-other-2`: seed 181 Haver, steam world: 1 from 59.2 Myr, 2400 / 3285 / 3121 K
- `detail-spiked-other-2`: seed 181 Motua, steam world: 1 from 100 Myr, 1997 / 3726 / 3461 K
- `detail-spiked-other-2`: seed 181 Nol, carbon dioxide world: 1 from 25.4 Myr, 1063 / 3812 / 1401 K
- `detail-spiked-other-2`: seed 181 Sutun, carbon dioxide world: 1 from 31.0 Myr, 2310 / 3660 / 2623 K
- `detail-spiked-other-2`: seed 181 Tadois, lava world: 2 from 62.6 Myr, 1761 / 1673 / 1812 K
- `detail-spiked-other-2`: seed 181 Talith, desert world: 1 from 100 Myr, 1217 / 1351 / 869 K
- `detail-spiked-other-2`: seed 181 Taran, steam world: 3 from 100 Myr, 3227 / 12921 / 2982 K
- `detail-spiked-other-2`: seed 181 Viraa, steam world: 1 from 78.2 Myr, 2361 / 5833 / 5359 K
- `detail-spiked-other-2`: seed 181 Zenos, steam world: 1 from 100 Myr, 1697 / 5498 / 2245 K
- `detail-spiked-other-2`: seed 185 Elsham, frozen sea world: 1 from 24.7 Myr, 157 / 2673 / 1361 K
- `detail-spiked-other-2`: seed 185 Hatum, living world: 1 from 23.2 Myr, 194 / 2974 / 2638 K
- `detail-spiked-other-2`: seed 185 Norath, desert world: 1 from 15.7 Myr, 1594 / 3253 / 2771 K
- `detail-spiked-other-2`: seed 185 Suth, snowball world: 1 from 36.9 Myr, 141 / 3320 / 1346 K
- `detail-spiked-other-2`: seed 185 Vitus, oxygen world: 1 from 24.3 Myr, 326 / 4066 / 2388 K
- `detail-spiked-other-2`: seed 191 Arvea, barren world: 1 from 248 Myr, 1578 / 272 / 1401 K
- `detail-spiked-other-2`: seed 191 Keras, steam world: 1 from 44.4 Myr, 2789 / 7447 / 5733 K
- `detail-spiked-other-2`: seed 191 Vivex, barren world: 1 from 21.4 Myr, 2158 / 4248 / 2189 K
- `detail-spiked-other-2`: seed 191 Zevex, carbon dioxide world: 1 from 26.9 Myr, 1870 / 5851 / 3553 K
- `detail-spiked-other-2`: seed 193 Olx, lava world: 1 from 3162 Myr, 1034 / 1045 / 1011 K
- `detail-spiked-other-2`: seed 194 Ellir, barren world: 2 from 14.7 Myr, 1541 / 911 / 1086 K
- `detail-spiked-other-2`: seed 194 Nonom, barren world: 1 from 27.4 Myr, 688 / 807 / 795 K
- `detail-turned-4`: seed 87 Hanon, barren world: 1 from 134 Myr, laid+flooded+open / laid+flooded / laid+flooded+open / laid+flooded
- `detail-turned-4`: seed 116 Noran, desert world: 1 from 80.6 Myr, laid+through+flooded / bare / laid+through+flooded / bare
- `detail-turned-4`: seed 143 Sulith, snowball world: 1 from 65.8 Myr, laid+flooded+open / laid+flooded / laid+flooded+open / laid+flooded
- `detail-spiked-other-4`: seed 6 Oll, barren world: 1 from 17.3 Myr, 647 / 393 / 407 K
- `detail-spiked-other-4`: seed 6 Riral, barren world: 1 from 16.5 Myr, 1902 / 5633 / 4166 K
- `detail-spiked-other-4`: seed 13 Hamil, carbon dioxide world: 1 from 34.4 Myr, 1755 / 3831 / 2171 K
- `detail-spiked-other-4`: seed 13 Zex, desert world: 1 from 86.6 Myr, 872 / 858 / 1395 K
- `detail-spiked-other-4`: seed 14 Zem, steam world: 1 from 11.1 Myr, 1994 / 5281 / 4977 K
- `detail-spiked-other-4`: seed 34 Noshas, steam world: 1 from 100 Myr, 2525 / 3146 / 2548 K
- `detail-spiked-other-4`: seed 34 Olvea, steam world: 1 from 100 Myr, 2253 / 3401 / 2699 K
- `detail-spiked-other-4`: seed 34 Rinox, lava world: 3 from 100 Myr, 2571 / 5527 / 2349 K
- `detail-spiked-other-4`: seed 34 Rishaa, lava world: 1 from 100 Myr, 1679 / 989 / 1056 K
- `detail-spiked-other-4`: seed 34 Zedom, steam world: 1 from 100 Myr, 2134 / 4064 / 2179 K
- `detail-spiked-other-4`: seed 37 Ardois, lava world: 2 from 100 Myr, 2207 / 5324 / 2210 K
- `detail-spiked-other-4`: seed 37 Movea, lava world: 1 from 100 Myr, 2342 / 3628 / 2345 K
- `detail-spiked-other-4`: seed 37 Sun, steam world: 1 from 100 Myr, 2227 / 5296 / 2979 K
- `detail-spiked-other-4`: seed 37 Vishan, steam world: 1 from 100 Myr, 2575 / 13941 / 2586 K
- `detail-spiked-other-4`: seed 60 Rituth, barren world: 1 from 13.3 Myr, 2223 / 2536 / 816 K
- `detail-spiked-other-4`: seed 62 Kemion, carbon dioxide world: 1 from 28.5 Myr, 1991 / 5929 / 3768 K
- `detail-spiked-other-4`: seed 62 Suver, carbon dioxide world: 3 from 100 Myr, 2000 / 21291 / 2361 K
- `detail-spiked-other-4`: seed 62 Vidos, oxygen world: 1 from 20.8 Myr, 1353 / 2980 / 2588 K
- `detail-spiked-other-4`: seed 64 Arlis, barren world: 1 from 15.2 Myr, 739 / 905 / 499 K
- `detail-spiked-other-4`: seed 69 Zetum, barren world: 2 from 750 Myr, 324 / 312 / 326 K
- `detail-spiked-other-4`: seed 72 Arvem, desert world: 1 from 22.9 Myr, 207 / 3931 / 1392 K
- `detail-spiked-other-4`: seed 72 Modox, steam world: 1 from 100 Myr, 2901 / 6472 / 3261 K
- `detail-spiked-other-4`: seed 72 Oldol, lava world: 1 from 100 Myr, 2420 / 3668 / 2423 K
- `detail-spiked-other-4`: seed 72 Tanol, steam world: 1 from 61.7 Myr, 1607 / 3581 / 1610 K
- `detail-spiked-other-4`: seed 72 Tashaon, ocean world: 2 from 13.3 Myr, 1587 / 1599 / 298 K
- `detail-spiked-other-4`: seed 76 Tashaa, snowball world: 1 from 89.2 Myr, 196 / 210 / 197 K
- `detail-spiked-other-4`: seed 83 Ardos, barren world: 2 from 100 Myr, 1401 / 1337 / 1361 K
- `detail-spiked-other-4`: seed 83 Modos, lava world: 4 from 102 Myr, 1531 / 903 / 1634 K
- `detail-spiked-other-4`: seed 87 Hanon, barren world: 7 from 132 Myr, 195 / 307 / 244 K
- `detail-spiked-other-4`: seed 88 Elveon, ice world: 1 from 1344 Myr, 179 / 215 / 200 K
- `detail-spiked-other-4`: seed 95 Sua, lava world: 2 from 100 Myr, 1315 / 53410 / 1530 K
- `detail-spiked-other-4`: seed 102 Zelith, lava world: 1 from 931 Myr, 1369 / 1381 / 1341 K
- `detail-spiked-other-4`: seed 107 Arvem, steam world: 1 from 100 Myr, 2193 / 6984 / 2202 K
- `detail-spiked-other-4`: seed 107 Has, steam world: 1 from 100 Myr, 3070 / 4124 / 3055 K
- `detail-spiked-other-4`: seed 107 Kedom, steam world: 1 from 100 Myr, 2455 / 3640 / 2463 K
- `detail-spiked-other-4`: seed 107 Keshais, steam world: 1 from 100 Myr, 2064 / 3980 / 2088 K
- `detail-spiked-other-4`: seed 107 Tadol, steam world: 1 from 100 Myr, 2087 / 5773 / 2091 K
- `detail-spiked-other-4`: seed 107 Tar, steam world: 1 from 100 Myr, 2820 / 3358 / 2860 K
- `detail-spiked-other-4`: seed 107 Tatum, steam world: 1 from 100 Myr, 2502 / 8280 / 2505 K
- `detail-spiked-other-4`: seed 109 Momin, snowball world: 2 from 279 Myr, 1971 / 1999 / 1930 K
- `detail-spiked-other-4`: seed 116 Noran, desert world: 2 from 21.4 Myr, 269 / 2796 / 1381 K
- `detail-spiked-other-4`: seed 121 Armia, steam world: 1 from 77.7 Myr, 1979 / 5860 / 2641 K
- `detail-spiked-other-4`: seed 121 Arrath, steam world: 1 from 100 Myr, 2884 / 7706 / 5236 K
- `detail-spiked-other-4`: seed 121 Eldoth, steam world: 1 from 62.3 Myr, 2073 / 3604 / 3051 K
- `detail-spiked-other-4`: seed 121 Ketul, steam world: 1 from 87.5 Myr, 2593 / 5326 / 3781 K
- `detail-spiked-other-4`: seed 121 Ritur, steam world: 2 from 15.4 Myr, 1134 / 1114 / 1133 K
- `detail-spiked-other-4`: seed 121 Rix, steam world: 1 from 94.0 Myr, 2310 / 3052 / 2355 K
- `detail-spiked-other-4`: seed 121 Sumil, steam world: 1 from 100 Myr, 2193 / 4093 / 2224 K
- `detail-spiked-other-4`: seed 121 Tamiis, steam world: 1 from 53.7 Myr, 1976 / 3342 / 3287 K
- `detail-spiked-other-4`: seed 121 Tamix, barren world: 1 from 99.9 Myr, 1600 / 1622 / 1458 K
- `detail-spiked-other-4`: seed 121 Vinoon, steam world: 2 from 15.4 Myr, 1469 / 1444 / 1474 K
- `detail-spiked-other-4`: seed 125 Ridom, barren world: 1 from 319 Myr, 836 / 851 / 833 K
- `detail-spiked-other-4`: seed 126 Armion, carbon dioxide world: 1 from 100 Myr, 3023 / 19217 / 3618 K
- `detail-spiked-other-4`: seed 126 Sunox, steam world: 1 from 100 Myr, 2240 / 4499 / 2251 K
- `detail-spiked-other-4`: seed 126 Tais, desert world: 3 from 100 Myr, 2322 / 8337 / 2332 K
- `detail-spiked-other-4`: seed 126 Zenor, steam world: 1 from 100 Myr, 2354 / 4712 / 2358 K
- `detail-spiked-other-4`: seed 127 Sulir, carbon dioxide world: 8 from 185 Myr, 979 / 1005 / 962 K
- `detail-spiked-other-4`: seed 131 Nolion, barren world: 1 from 100 Myr, 1281 / 1401 / 803 K
- `detail-spiked-other-4`: seed 137 Halix, barren world: 1 from 93.4 Myr, 672 / 2000 / 1905 K
- `detail-spiked-other-4`: seed 143 Sulith, snowball world: 4 from 13.8 Myr, 235 / 2248 / 2179 K
- `detail-spiked-other-4`: seed 144 Kelim, barren world: 1 from 698 Myr, 576 / 637 / 439 K
- `detail-spiked-other-4`: seed 146 Zemix, barren world: 3 from 101 Myr, 1483 / 1599 / 1580 K
- `detail-spiked-other-4`: seed 151 Kenol, snowball world: 1 from 93.4 Myr, 191 / 3502 / 1302 K
- `detail-spiked-other-4`: seed 151 Rilix, oxygen world: 1 from 16.4 Myr, 1933 / 5951 / 5302 K
- `detail-spiked-other-4`: seed 151 Vinois, oxygen world: 1 from 11.2 Myr, 1673 / 3986 / 3480 K
- `detail-spiked-other-4`: seed 157 Nover, barren world: 2 from 1075 Myr, 2037 / 2016 / 2033 K
- `detail-spiked-other-4`: seed 161 Suveth, barren world: 1 from 24.7 Myr, 1994 / 8987 / 8860 K
- `detail-spiked-other-4`: seed 181 Haver, steam world: 1 from 59.2 Myr, 2400 / 3285 / 3239 K
- `detail-spiked-other-4`: seed 181 Motua, steam world: 1 from 100 Myr, 1996 / 3726 / 3566 K
- `detail-spiked-other-4`: seed 181 Nol, carbon dioxide world: 1 from 25.4 Myr, 1906 / 3811 / 2100 K
- `detail-spiked-other-4`: seed 181 Sutun, carbon dioxide world: 1 from 31.0 Myr, 2312 / 3660 / 2622 K
- `detail-spiked-other-4`: seed 181 Tadois, lava world: 2 from 62.6 Myr, 1765 / 1675 / 1812 K
- `detail-spiked-other-4`: seed 181 Talith, desert world: 3 from 27.4 Myr, 1176 / 1186 / 1175 K
- `detail-spiked-other-4`: seed 181 Taran, steam world: 2 from 100 Myr, 3227 / 12921 / 2981 K
- `detail-spiked-other-4`: seed 181 Viraa, steam world: 1 from 78.2 Myr, 2361 / 5833 / 5611 K
- `detail-spiked-other-4`: seed 181 Zenos, steam world: 1 from 100 Myr, 1707 / 5498 / 2479 K
- `detail-spiked-other-4`: seed 185 Elsham, frozen sea world: 1 from 24.7 Myr, 157 / 2673 / 2159 K
- `detail-spiked-other-4`: seed 185 Hatum, living world: 1 from 23.2 Myr, 194 / 2974 / 2639 K
- `detail-spiked-other-4`: seed 185 Norath, desert world: 3 from 15.7 Myr, 1594 / 3253 / 2967 K
- `detail-spiked-other-4`: seed 185 Suth, snowball world: 1 from 36.9 Myr, 141 / 3320 / 1346 K
- `detail-spiked-other-4`: seed 185 Vitus, oxygen world: 2 from 24.3 Myr, 326 / 4067 / 2731 K
- `detail-spiked-other-4`: seed 191 Keras, steam world: 1 from 44.4 Myr, 2789 / 7447 / 6419 K
- `detail-spiked-other-4`: seed 191 Vivex, barren world: 3 from 21.4 Myr, 2159 / 4247 / 2293 K
- `detail-spiked-other-4`: seed 191 Zevex, carbon dioxide world: 1 from 26.9 Myr, 1879 / 5851 / 3553 K
- `detail-spiked-other-4`: seed 194 Ellir, barren world: 1 from 14.7 Myr, 1541 / 911 / 1086 K

Unconverged: the systems in which each solver (`SOLVERS` in `src/solve.ts`) ran out of rounds before its tolerance, `rounds` without coming back to a round it had, in what they rest on while they were laid, at detail 1 for every system and at details 1, 2, 4 for the first 200. The row `number` is no solver: it counts the systems in which a value that is not a number was read, and stays 0. A result taken from a store carries the solvers that missed in it, so a system counts once however often it reads one. The count is a record: no answer reads it.

| Solver | detail 1, 1 500 systems | detail 1, first 200 | detail 2, first 200 | detail 4, first 200 |
| --- | ---: | ---: | ---: | ---: |
| `rounds` | 15 | 4 | 5 | 4 |
| `laying` | 0 | 0 | 0 | 0 |
| `leaving` | 0 | 0 | 0 | 0 |
| `width` | 33 | 5 | 5 | 5 |
| `walk-width` | 0 | 0 | 0 | 0 |
| `crossing` | 0 | 0 | 0 | 0 |
| `event` | 22 | 5 | 3 | 3 |
| `settle` | 155 | 19 | 19 | 18 |
| `sending` | 0 | 0 | 0 | 0 |
| `root` | 0 | 0 | 0 | 0 |
| `relax` | 1 | 0 | 0 | 0 |
| `stirring` | 0 | 0 | 0 | 0 |
| `sharing` | 31 | 4 | 3 | 4 |
| `cold-trap` | 424 | 57 | 55 | 59 |
| `rime` | 309 | 38 | 41 | 38 |
| `rise` | 75 | 8 | 10 | 13 |
| `reach` | 0 | 0 | 0 | 0 |
| `loss-heat` | 48 | 6 | 7 | 4 |
| `orbit` | 0 | 0 | 0 | 0 |
| `vapor-heat` | 0 | 0 | 0 | 0 |
| `frost` | 3 | 0 | 0 | 0 |
| `peak` | 0 | 0 | 0 | 0 |
| `ice-sending` | 15 | 1 | 1 | 1 |
| `shooting` | 0 | 0 | 0 | 0 |
| `filling` | 0 | 0 | 0 | 0 |
| `escape` | 0 | 0 | 0 | 0 |
| `fled-share` | 2 | 0 | 0 | 0 |
| `fled-nitrogen` | 0 | 0 | 0 | 0 |
| `nights` | 0 | 0 | 0 | 0 |
| `number` | 0 | 0 | 0 | 0 |
