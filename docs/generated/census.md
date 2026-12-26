Made by `pnpm census` from `packages/nature/src` 270e05b49d0fb66b, by the rows of `packages/nature/census` af1d393a3d032296: 1500 systems of the set first (seeds 1 and up) in the process layout.

| Row | Number | Of | What is counted |
| --- | ---: | ---: | --- |
| `systems` | 1 500 |  | Systems made, each read at its own age. |
| `systems-sea` | 456 | 1 500 `systems` | Systems that hold a body counted in `sea`. |
| `bodies` | 26 519 |  | Bodies of those systems, stars, brown dwarfs and remnants among them. |
| `gas` | 2 407 | 26 519 `bodies` | Bodies with iron, rock or ice in them whose gas from the disk presses on what lies under it with 1000 bar or more: gas giants, ice giants and gas dwarfs, hot or not. |
| `solid` | 21 955 | 26 519 `bodies` | Bodies with iron, rock or ice in them that are not in `gas`: planets, moons and lumps. |
| `moons` | 8 651 | 21 955 `solid` | Solid bodies that circle a body with iron, rock or ice in it. |
| `sea` | 647 | 21 955 `solid` | Solid bodies with open water now: those whose class is ocean, sea, eyeball or living world. |
| `ocean` | 519 | 647 `sea` | Those whose class is ocean world. |
| `eyeball` | 115 | 647 `sea` | Those whose class is eyeball world. |
| `sea-m` | 497 | 647 `sea` | Bodies in `sea` that go round a star, brown dwarf or remnant under 3900 K, themselves or with their planet. |
| `sea-k` | 75 | 647 `sea` | Bodies in `sea` that go round a star, brown dwarf or remnant from 3900 to 5300 K, themselves or with their planet. |
| `sea-g` | 25 | 647 `sea` | Bodies in `sea` that go round a star, brown dwarf or remnant from 5300 to 6000 K, themselves or with their planet. |
| `sea-f` | 34 | 647 `sea` | Bodies in `sea` that go round a star, brown dwarf or remnant from 6000 to 7500 K, themselves or with their planet. |
| `sea-hotter` | 16 | 647 `sea` | Bodies in `sea` that go round a star, brown dwarf or remnant of 7500 K or more, themselves or with their planet. |
| `frozen-sea` | 24 | 21 955 `solid` | Solid bodies whose class is frozen sea world. |
| `snowball` | 136 | 21 955 `solid` | Solid bodies whose class is snowball world. |
| `steam` | 2 358 | 21 955 `solid` | Solid bodies whose class is steam world, steam body or steam lump. |
| `steam-m` | 1 066 | 2 358 `steam` | Bodies in `steam` that go round a star, brown dwarf or remnant under 3900 K, themselves or with their planet. |
| `steam-k` | 528 | 2 358 `steam` | Bodies in `steam` that go round a star, brown dwarf or remnant from 3900 to 5300 K, themselves or with their planet. |
| `steam-g` | 180 | 2 358 `steam` | Bodies in `steam` that go round a star, brown dwarf or remnant from 5300 to 6000 K, themselves or with their planet. |
| `steam-f` | 317 | 2 358 `steam` | Bodies in `steam` that go round a star, brown dwarf or remnant from 6000 to 7500 K, themselves or with their planet. |
| `steam-hotter` | 267 | 2 358 `steam` | Bodies in `steam` that go round a star, brown dwarf or remnant of 7500 K or more, themselves or with their planet. |
| `steam-bar` | 2 332 | 2 358 `steam` | Bodies in `steam` under more than 1 bar of air. |
| `steam-mantle` | 59 | 2 332 `steam-bar` | Those within 1 K of the ground over a mantle of 2000 K (`rockHeatAt`) at the pressure of their air. |
| `steam-unwalked` | 2 015 | 2 332 `steam-bar` | Those whose climate is not followed through a past. |
| `veiled` | 702 | 21 955 `solid` | Solid bodies under more than 10 atmospheres of air whose class is named by the gas that leads it by mass, or is veiled world. |
| `lava` | 344 | 21 955 `solid` | Solid bodies whose class is lava world, lava body or lava lump. |
| `ice` | 11 056 | 21 955 `solid` | Solid bodies whose class is ice world, ice body or ice lump. |
| `desert` | 374 | 21 955 `solid` | Solid bodies whose class is desert world, desert body or desert lump. |
| `barren` | 6 314 | 21 955 `solid` | Solid bodies whose class is barren world, barren body or barren lump. |
| `molten-some` | 2 535 | 21 955 `solid` | Solid bodies with some of their ground molten (`moltenOf` over 0). |
| `molten-half` | 2 168 | 21 955 `solid` | Solid bodies with half of their ground molten or more. |
| `oxygen-0.2` | 165 | 21 955 `solid` | Solid bodies under more than 0.2 bar of oxygen. |
| `oxygen-1` | 153 | 21 955 `solid` | Solid bodies under more than 1 bar of oxygen. |
| `oxygen-10` | 129 | 21 955 `solid` | Solid bodies under more than 10 bar of oxygen. |
| `oxygen-100` | 114 | 21 955 `solid` | Solid bodies under more than 100 bar of oxygen. |
| `oxygen-1000` | 72 | 21 955 `solid` | Solid bodies under more than 1000 bar of oxygen. |
| `oxygen-10000` | 12 | 21 955 `solid` | Solid bodies under more than 10000 bar of oxygen. |
| `oxygen-0.2-sea` | 3 | 165 `oxygen-0.2` | Those that are in `sea`. |
| `methane-1` | 313 | 21 955 `solid` | Solid bodies whose rock gave gas that reduces, holding more than 1 in a million of methane by mole, from their rock and the life in it. |
| `methane-10` | 283 | 21 955 `solid` | Solid bodies whose rock gave gas that reduces, holding more than 10 in a million of methane by mole, from their rock and the life in it. |
| `dioxide-0.1` | 1 306 | 21 955 `solid` | Solid bodies under more than 0.1 bar of carbon dioxide. |
| `capped` | 86 | 21 955 `solid` | Solid bodies whose cap of carbon dioxide covers the coldest tenth of them (`CAPPED`) over a cage of clathrate, so what it cannot hold there sinks. |
| `thin` | 15 843 | 21 955 `solid` | Solid bodies under less than 10 mbar of air. |
| `thin-100m` | 9 295 | 15 843 `thin` | Those with more than 100 m of water outside their rock, laid over them as ice of 917 kg/m³. |
| `thin-100m-iced` | 9 177 | 9 295 `thin-100m` | Those of them with ice over 0.95 of their face or more. |
| `thin-100m-warm` | 46 | 9 295 `thin-100m` | Those of them whose warmest band is over 273.15 K in the mean of the year. |
| `thin-1km` | 9 206 | 15 843 `thin` | Those with more than 1 km of water outside their rock, laid over them as ice of 917 kg/m³. |
| `thin-1km-iced` | 9 148 | 9 206 `thin-1km` | Those of them with ice over 0.95 of their face or more. |
| `thin-1km-warm` | 20 | 9 206 `thin-1km` | Those of them whose warmest band is over 273.15 K in the mean of the year. |
| `thin-10km` | 8 551 | 15 843 `thin` | Those with more than 10 km of water outside their rock, laid over them as ice of 917 kg/m³. |
| `thin-10km-iced` | 8 544 | 8 551 `thin-10km` | Those of them with ice over 0.95 of their face or more. |
| `thin-10km-warm` | 1 | 8 551 `thin-10km` | Those of them whose warmest band is over 273.15 K in the mean of the year. |
| `walked` | 4 208 | 21 955 `solid` | Solid bodies whose climate is followed through a past of one step or more; that of the others is found at the age read alone. |
| `zone` | 557 | 21 955 `solid` | Solid bodies of 0.1 to 10 Earths with 10^-5 of their mass or more as water outside their rock, between the runaway greenhouse for their mass and the maximum greenhouse of Kopparapu and others (2014) of a star on the main sequence of 2600 to 7200 K. |
| `zone-open` | 188 | 557 `zone` | Those with 10 mbar of air or more and open water, below 330 K. |
| `zone-hot` | 140 | 557 `zone` | Those with 10 mbar of air or more at 330 K or more. |
| `zone-cycling` | 0 | 557 `zone` | Those with 10 mbar of air or more and no open water, below 330 K, whose last step of the past takes turns between frozen and open. |
| `zone-frozen` | 95 | 557 `zone` | Those with 10 mbar of air or more and no open water, below 330 K, that do not cycle. |
| `zone-thin` | 134 | 557 `zone` | Those under less than 10 mbar of air. |
| `braked` | 7 264 | 21 955 `solid` | Solid bodies that circle a star, brown dwarf or remnant and whose spin it has braked to a whole or half number of turns an orbit. |
| `braked-1` | 7 081 | 7 264 `braked` | Those that turn once an orbit. |
| `braked-3:2` | 162 | 7 264 `braked` | Those that turn three times in two orbits. |
| `living` | 98 | 21 955 `solid` | Solid bodies alive at their age. |
| `living-m` | 79 | 98 `living` | Bodies in `living` that go round a star, brown dwarf or remnant under 3900 K, themselves or with their planet. |
| `living-k` | 8 | 98 `living` | Bodies in `living` that go round a star, brown dwarf or remnant from 3900 to 5300 K, themselves or with their planet. |
| `living-g` | 0 | 98 `living` | Bodies in `living` that go round a star, brown dwarf or remnant from 5300 to 6000 K, themselves or with their planet. |
| `living-f` | 6 | 98 `living` | Bodies in `living` that go round a star, brown dwarf or remnant from 6000 to 7500 K, themselves or with their planet. |
| `living-hotter` | 5 | 98 `living` | Bodies in `living` that go round a star, brown dwarf or remnant of 7500 K or more, themselves or with their planet. |
| `living-methane-10` | 18 | 98 `living` | Those holding more than 10 in a million of methane by mole. |
| `living-methane-100` | 16 | 98 `living` | Those holding more than 100 in a million of methane by mole, the least of the Archean. |
| `living-haze-due` | 4 | 16 `living-methane-100` | Those whose methane is at least a tenth of their carbon dioxide by mole, where haze would form; haze is not made. |
| `living-oxygen` | 0 | 98 `living` | Those whose oxygen is over 10^-5 of the Earth's now, 0.2095 by mole, from life or not. |
| `living-oxygenic` | 2 | 98 `living` | Those whose life makes oxygen at their age. |
| `living-oxygenic-risen` | 0 | 2 `living-oxygenic` | Those whose oxygen is over 10^-5 of the Earth's now. |
| `living-ever` | 127 | 21 955 `solid` | Solid bodies in which life began at least once. |
| `living-again` | 39 | 127 `living-ever` | Those in which it began again after an end. |
| `living-ended-dry` | 13 | 127 `living-ever` | Those not alive at their age whose life last ended as their sea dried away. |
| `living-ended-hot` | 8 | 127 `living-ever` | Those not alive at their age whose life last ended as their coldest band passed 395 K. |
| `window` | 240 | 21 955 `solid` | Solid bodies whose window to life was ever open, by the surface or by vents. |
| `window-surface` | 1 | 240 `window` | Those open by the surface alone. |
| `window-vents` | 221 | 240 `window` | Those open by vents alone. |
| `window-both` | 18 | 240 `window` | Those open by both, at one time or another. |
| `habitable-lifeless` | 44 | 21 955 `solid` | Solid bodies with a billion years or more open to life under 395 K in which life never began. |
| `stars` | 1 985 | 26 519 `bodies` | Bodies born as stars of 0.075 Suns or more, remnants among them. |
| `stars-poor` | 433 | 1 985 `stars` | Those with [Fe/H] under −0.2, the iron of the cloud of their system. |
| `stars-rich` | 210 | 1 985 `stars` | Those with [Fe/H] of +0.2 or more. |
| `stars-white` | 121 | 1 985 `stars` | Those whose class is white dwarf. |
| `stars-giant` | 31 | 1 985 `stars` | Those whose class is a giant of any shade, supergiants and subgiants not among them. |
| `stars-subgiant` | 13 | 1 985 `stars` | Those whose class is a subgiant of any shade. |
| `stars-prime` | 1 702 | 1 985 `stars` | Those in their prime, on the main sequence. |
| `suns` | 237 | 1 702 `stars-prime` | Those of 0.8 to 1.25 Suns. |
| `suns-giant` | 27 | 237 `suns` | Those with a body of M sin i under 13 Jupiters inside 2.5 AU that moves them by more than 20 m/s along the sight. |
| `suns-hot` | 22 | 237 `suns` | Those with a body of M sin i from 0.1 to 13 Jupiters on an orbit shorter than 10 days. |
| `suns-poor` | 124 | 237 `suns` | Those with [Fe/H] from −0.5 to 0. |
| `suns-rich` | 20 | 237 `suns` | Those with [Fe/H] from +0.25 to +0.5. |
| `suns-fischer` | 17 | 237 `suns` | Those with a body of M sin i under 13 Jupiters on an orbit shorter than 4 years that moves them by more than 30 m/s along the sight. |
| `suns-fischer-poor` | 6 | 17 `suns-fischer` | Those with [Fe/H] from −0.5 to 0. |
| `suns-fischer-rich` | 1 | 17 `suns-fischer` | Those with [Fe/H] from +0.25 to +0.5. |
| `stars-light` | 568 | 1 702 `stars-prime` | Those of 0.2 to 0.6 Suns. |
| `stars-light-giant` | 14 | 568 `stars-light` | Those with a body of M sin i under 13 Jupiters inside 2.5 AU that moves them by more than 20 m/s along the sight. |
| `stars-heavy` | 6 | 1 985 `stars` | Those of 1.3 to 2.0 Suns whose class is a subgiant. |
| `stars-heavy-giant` | 1 | 6 `stars-heavy` | Those with a body of M sin i under 13 Jupiters inside 2.5 AU that moves them by more than 20 m/s along the sight. |
| `stars-surveyed` | 919 | 1 702 `stars-prime` | Those of 0.2 to 5 Suns with no other star giving a hundredth of their light or more 0.02 to 3 arcseconds from them on the sky at 45.2 parsecs. |
| `stars-surveyed-weighed` | 2426.1 | 919 `stars-surveyed` | Those weighed each by their mass over 1.75 Suns to the power −0.85, as equation 7 of Nielsen and others (2019) weighs brown dwarfs by the mass of their star. |
| `stars-imaging` | 171 | 919 `stars-surveyed` | Those of 1.5 to 5 Suns. |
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
| `planets` | 15 520 | 26 519 `bodies` | Bodies with iron, rock or ice in them under 13 Jupiters that circle a star, brown dwarf or remnant. |
| `imaged` | 0 | 15 520 `planets` | Planets of 5 to 13 Jupiters from 10 to 100 AU around a star in `stars-imaging`, each counted. |
| `dwarfs` | 17 | 26 519 `bodies` | Bodies of 13 to 80 Jupiters from 10 to 100 AU around a star in `stars-surveyed`, born as a star or in the disk, each counted. |
| `giants` | 304 | 26 519 `bodies` | Bodies but stars of 0.075 Suns or more around a star, brown dwarf or remnant, of M sin i from 30 to 6000 Earths. |
| `giants-stretch-0` | 262 | 304 `giants` | Those with a stretch from 0 to 0.1. |
| `giants-stretch-0.1` | 22 | 304 `giants` | Those with a stretch from 0.1 to 0.3. |
| `giants-stretch-0.3` | 5 | 304 `giants` | Those with a stretch from 0.3 to 0.5. |
| `giants-stretch-0.5` | 15 | 304 `giants` | Those with a stretch from 0.5 to 1. |
| `giants-sun` | 70 | 304 `giants` | Those that circle a star in `suns`. |
| `giants-sun-0.03` | 22 | 70 `giants-sun` | Those from 0.03 to 0.105 AU. |
| `giants-sun-0.1` | 6 | 70 `giants-sun` | Those from 0.105 to 0.37 AU. |
| `giants-sun-0.4` | 5 | 70 `giants-sun` | Those from 0.37 to 1.3 AU. |
| `giants-sun-1.3` | 10 | 70 `giants-sun` | Those from 1.3 to 4.6 AU. |
| `giants-sun-4.6` | 8 | 70 `giants-sun` | Those from 4.6 to 16 AU. |
| `giants-sun-16` | 3 | 70 `giants-sun` | Those from 16 to 30 AU. |
| `small-fgk` | 1 014 | 15 520 `planets` | Planets of 1 to 4 Earth radii on orbits of 0.5 to 128 days around a star in `fgk`. |
| `small-fgk-1-0.5` | 198 | 1 014 `small-fgk` | Those of 1 to 2 Earth radii on orbits of 0.5 to 8 days. |
| `small-fgk-1-8` | 192 | 1 014 `small-fgk` | Those of 1 to 2 Earth radii on orbits of 8 to 32 days. |
| `small-fgk-1-32` | 182 | 1 014 `small-fgk` | Those of 1 to 2 Earth radii on orbits of 32 to 128 days. |
| `small-fgk-2-0.5` | 264 | 1 014 `small-fgk` | Those of 2 to 4 Earth radii on orbits of 0.5 to 8 days. |
| `small-fgk-2-8` | 108 | 1 014 `small-fgk` | Those of 2 to 4 Earth radii on orbits of 8 to 32 days. |
| `small-fgk-2-32` | 70 | 1 014 `small-fgk` | Those of 2 to 4 Earth radii on orbits of 32 to 128 days. |
| `hab-zone` | 27 | 15 520 `planets` | Planets of 0.5 to 1.5 Earth radii around a star in `hab` whose light at their half-axis lies between the runaway greenhouse of an Earth and the maximum greenhouse of Kopparapu and others (2014). |
| `hab-zone-alone` | 14 | 27 `hab-zone` | Those whose star has no other star. |
| `lenses-cold` | 32 | 15 520 `planets` | Planets around a star in `lenses` of 5·10^-5 to 0.03 of its mass whose separation on the sky over 8.1 AU times its mass in Suns, the separation of Suzuki and others (2016), is from 0.3 to 5. |
| `pairs` | 2 712 | 15 520 `planets` | Planets of 1 Earth radius or more on orbits shorter than 100 days with another such planet next inside them around their star: each pair counted by its outer planet. |
| `pairs-hill-10` | 12 | 2 712 `pairs` | Those whose orbits lie under 10 mutual Hill radii apart. |
| `pairs-hill-20` | 823 | 2 712 `pairs` | Those whose orbits lie 10 to 20 mutual Hill radii apart. |
| `pairs-hill-wide` | 1 877 | 2 712 `pairs` | Those whose orbits lie 20 or more mutual Hill radii apart. |
| `pairs-like` | 1 916 | 2 712 `pairs` | Those whose outer planet is under 1.14 times as wide as the inner one. |
| `pairs-larger` | 1 500 | 2 712 `pairs` | Those whose outer planet is the larger. |
| `inner-many` | 3 674 | 15 520 `planets` | Planets of 1 Earth radius or more on orbits shorter than 100 days with another such planet around their star. |
| `inner-many-round` | 3 190 | 3 674 `inner-many` | Those with a stretch under 0.05. |
| `inner-many-stretched` | 159 | 3 674 `inner-many` | Those with a stretch of 0.1 or more. |
| `rocky` | 209 | 15 520 `planets` | Planets of 0.5 to 10 Earths under 2 Earth radii with no gas from the disk and under 0.05 of ice around a star in its prime of 4500 to 6500 K. |
| `rocky-poor` | 1 | 209 `rocky` | Those whose iron is under 0.25 of their iron and rock. |
| `rocky-rich` | 0 | 209 `rocky` | Those whose iron is of 0.40 or more of their iron and rock. |
| `rocky-below` | 0 | 209 `rocky` | Those whose iron share is under that of the solids of their cloud by more than 0.05 inside the sulfur line. |
| `rocky-own` | 207 | 209 `rocky` | Those whose iron share is within 0.05 of that of the solids of their cloud inside the sulfur line. |
| `rocky-above` | 2 | 209 `rocky` | Those whose iron share is over that of the solids of their cloud by 0.05 or more inside the sulfur line. |
| `young-3` | 36 | 1 985 `stars` | Stars of 0.13 Suns or more read at under 3 million years. |
| `young-3-gas` | 16 | 36 `young-3` | Those with a disk that holds gas and dust and reaches in to where dust is 900 K or hotter, the square of 1500 K over 900 K times the edge where it is 1500 K. |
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
| 0.1 to 0.18 | 202 | 73 |
| 0.18 to 0.32 | 204 | 121 |
| 0.32 to 0.56 | 186 | 131 |
| 0.56 to 0.8 | 118 | 108 |
| 0.8 to 1 | 70 | 62 |
| 1 to 1.25 | 89 | 73 |
| 1.25 to 1.6 | 97 | 72 |
| 1.6 to 2 | 72 | 49 |

S_bin as Moe and Kratter (2021) define it: the share of hosts with a companion of at least 0.075 Suns in a range over that share of the stars of their masses, each bin of mass weighed by its hosts, with the Poisson error of the hosts. Within 32 AU the range is of the half-axis, as radial velocities find it; from 32 to 320 AU of the separation on the sky, as imaging finds it, and of companions in their prime only. Beside it the measured S_bin.

| Range (AU) | By | Stars with one | Hosts with one | Hosts with one if as the stars | S_bin | Measured |
| --- | --- | ---: | ---: | ---: | ---: | --- |
| 0 to 1 | half-axis | 60 | 0 | 44.09 | 0.00 ± 0.02 | 0, their model |
| 1 to 3.2 | half-axis | 46 | 10 | 31.63 | 0.32 ± 0.10 | under 0.07 |
| 3.2 to 10 | half-axis | 52 | 24 | 35.17 | 0.68 ± 0.14 | 0.14 (0.06 to 0.25) |
| 10 to 32 | half-axis | 51 | 29 | 35.20 | 0.82 ± 0.15 | 0.29 (0.19 to 0.48) |
| 32 to 100 | sky | 39 | 32 | 29.77 | 1.07 ± 0.19 | 0.62 (0.39 to 0.85) |
| 100 to 320 | sky | 28 | 22 | 21.76 | 1.01 ± 0.22 | 0.87 (0.65 to 1.09) |

Tracks: the planets in gas under 0.3 Jupiters, whose heat from inside is read from the table of tracks of cooling (`GAS_COOLINGS` in `src/coolings.ts`), and those of them past where it was made. Each of these reads the value the table has at its edge.

| Planets | Number |
| --- | ---: |
| read from the table | 2 083 |
| lighter than its lightest | 0 |
| next to a share of gas at which the full track finds no width | 1 |

Flaws: solid bodies whose parts disagree with each other by `flawsOf`, the flaws `pnpm consistency` finds, in each system above at its own age and in the first 1 000 made again at 0.03 billion years. A flaw fails the census, naming its seed, body and flaw, and no sheet is written, so each count of flawed bodies here is 0.

| Read at | Systems | Solid bodies | Flawed |
| --- | ---: | ---: | ---: |
| its own age | 1 500 | 21 955 | 0 |
| 0.03 billion years | 1 000 | 14 275 | 0 |

Detail: the solid bodies of the first 200 systems, each made again at details 2 and 4 right after detail 1, its answer at each read by the name of the body (issue #45). An answer that hangs on the length of a step is a fault of the model.

| Row | Number | Of | What is counted |
| --- | ---: | ---: | --- |
| `detail-bodies` | 2 860 |  | Solid bodies found by their name in their system at detail 1 and at 2. |
| `detail-lone` | 2 |  | Solid bodies found at detail 1 or at 2 but not at both. |
| `detail-heat` | 33 | 2 860 `detail-bodies` | Those whose heat differs by more than 5 K between detail 1 and 2. |
| `detail-class` | 7 | 2 860 `detail-bodies` | Those of another class at detail 2 than at 1. |
| `detail-life` | 2 | 2 860 `detail-bodies` | Those that hold life at detail 1 or at 2 but not at both. |
| `detail-oxygen` | 3 | 2 860 `detail-bodies` | Those whose oxygen differs by more than a factor of 2 between detail 1 and 2, less than 0.01 bar counting as that. |
| `detail-unsettled` | 21 | 2 860 `detail-bodies` | Those whose heat at detail 4 is more than 5 K from that at 2 and further from it than 0.5 of the gap between 1 and 2, or whose class at 4 is not that at 2, or that are not found at 4. |

Turns: the past each solid body of the first 200 systems keeps (`vent.past`), at each detail above, read step by step (issue #530). A body counts once in a row. Those of the turned rows and of the spikes for another cause are named below with the steps that put them there, the first shown with its neighbours. `docs/held.json` in `packages/nature` holds the counts of turns, of spikes for another cause and of issue #45 above; a count over the one held fails the census.

| Row | Number | What is counted |
| --- | ---: | --- |
| `detail-turned-1` | 1 | Bodies whose state of a step, laid, frozen through, flooded or open, differs from both its neighbours at two steps in a row, at detail 1. |
| `detail-spiked-other-1` | 89 | Bodies with a step after 10 million years more than 10 K from both its neighbours the same way, for another cause, at detail 1. |
| `detail-spiked-star-1` | 73 | Bodies with a step after 10 million years more than 10 K from both its neighbours the same way, where the light of the step stands more than a tenth from a neighbour's, at detail 1. |
| `detail-spiked-impact-1` | 25 | Bodies with a step after 10 million years more than 10 K from both its neighbours the same way, on the step where its record of impacts begins, at detail 1. |
| `detail-turned-2` | 1 | Bodies whose state of a step, laid, frozen through, flooded or open, differs from both its neighbours at two steps in a row, at detail 2. |
| `detail-spiked-other-2` | 101 | Bodies with a step after 10 million years more than 10 K from both its neighbours the same way, for another cause, at detail 2. |
| `detail-spiked-star-2` | 42 | Bodies with a step after 10 million years more than 10 K from both its neighbours the same way, where the light of the step stands more than a tenth from a neighbour's, at detail 2. |
| `detail-spiked-impact-2` | 26 | Bodies with a step after 10 million years more than 10 K from both its neighbours the same way, on the step where its record of impacts begins, at detail 2. |
| `detail-turned-4` | 1 | Bodies whose state of a step, laid, frozen through, flooded or open, differs from both its neighbours at two steps in a row, at detail 4. |
| `detail-spiked-other-4` | 100 | Bodies with a step after 10 million years more than 10 K from both its neighbours the same way, for another cause, at detail 4. |
| `detail-spiked-star-4` | 32 | Bodies with a step after 10 million years more than 10 K from both its neighbours the same way, where the light of the step stands more than a tenth from a neighbour's, at detail 4. |
| `detail-spiked-impact-4` | 25 | Bodies with a step after 10 million years more than 10 K from both its neighbours the same way, on the step where its record of impacts begins, at detail 4. |

- `detail-turned-1`: seed 116 Kedois, snowball world: 1 from 2403 Myr, laid+flooded+open / laid+flooded / laid+flooded+open / laid+flooded
- `detail-spiked-other-1`: seed 1 Keras, barren world: 1 from 1000 Myr, 325 / 1017 / 318 K
- `detail-spiked-other-1`: seed 1 Riran, barren world: 1 from 422 Myr, 1523 / 1603 / 1460 K
- `detail-spiked-other-1`: seed 1 Zenox, barren world: 1 from 48.3 Myr, 1467 / 334 / 347 K
- `detail-spiked-other-1`: seed 3 Haves, barren world: 1 from 1334 Myr, 1500 / 1576 / 985 K
- `detail-spiked-other-1`: seed 12 Sushar, oxygen world: 1 from 7499 Myr, 1880 / 1825 / 1839 K
- `detail-spiked-other-1`: seed 13 Havex, desert world: 2 from 1616 Myr, 705 / 727 / 703 K
- `detail-spiked-other-1`: seed 17 Elral, barren world: 1 from 263 Myr, 193 / 222 / 193 K
- `detail-spiked-other-1`: seed 19 Ris, snowball world: 3 from 71.2 Myr, 1116 / 242 / 332 K
- `detail-spiked-other-1`: seed 28 Hashaa, barren world: 2 from 397 Myr, 1248 / 732 / 747 K
- `detail-spiked-other-1`: seed 28 Nolin, snowball world: 10 from 60.7 Myr, 1111 / 267 / 410 K
- `detail-spiked-other-1`: seed 28 Suram, barren world: 1 from 581 Myr, 208 / 219 / 209 K
- `detail-spiked-other-1`: seed 29 Olran, snowball world: 1 from 91.2 Myr, 1605 / 1622 / 1567 K
- `detail-spiked-other-1`: seed 34 Olvea, barren world: 2 from 11.5 Myr, 798 / 815 / 488 K
- `detail-spiked-other-1`: seed 37 Vishan, lava world: 1 from 237 Myr, 1093 / 1048 / 1062 K
- `detail-spiked-other-1`: seed 42 Ars, barren world: 1 from 383 Myr, 1047 / 1089 / 1059 K
- `detail-spiked-other-1`: seed 47 Hax, oxygen world: 2 from 1334 Myr, 1417 / 1757 / 764 K
- `detail-spiked-other-1`: seed 49 Keshais, snowball world: 2 from 71.1 Myr, 335 / 295 / 491 K
- `detail-spiked-other-1`: seed 52 Tadois, barren world: 1 from 2371 Myr, 2217 / 349 / 1403 K
- `detail-spiked-other-1`: seed 54 Sur, barren world: 1 from 562 Myr, 273 / 914 / 266 K
- `detail-spiked-other-1`: seed 54 Zedoa, barren world: 1 from 15.1 Myr, 1458 / 421 / 448 K
- `detail-spiked-other-1`: seed 54 Zelix, barren world: 2 from 199 Myr, 1053 / 836 / 878 K
- `detail-spiked-other-1`: seed 58 Ridoon, lava world: 1 from 178 Myr, 2009 / 1589 / 1602 K
- `detail-spiked-other-1`: seed 59 Riven, desert world: 1 from 750 Myr, 374 / 424 / 314 K
- `detail-spiked-other-1`: seed 62 Suver, barren world: 1 from 100 Myr, 2185 / 547 / 1418 K
- `detail-spiked-other-1`: seed 62 Vion, oxygen world: 2 from 237 Myr, 762 / 751 / 789 K
- `detail-spiked-other-1`: seed 62 Virais, carbon dioxide world: 1 from 25.7 Myr, 1405 / 1127 / 1138 K
- `detail-spiked-other-1`: seed 63 Surax, barren world: 1 from 1778 Myr, 2180 / 467 / 1400 K
- `detail-spiked-other-1`: seed 72 Kedom, desert world: 1 from 422 Myr, 576 / 558 / 582 K
- `detail-spiked-other-1`: seed 72 Modox, lava world: 3 from 422 Myr, 2457 / 2400 / 2865 K
- `detail-spiked-other-1`: seed 76 Zel, snowball world: 1 from 301 Myr, 330 / 252 / 266 K
- `detail-spiked-other-1`: seed 78 Armim, barren world: 2 from 98.4 Myr, 2425 / 1136 / 1618 K
- `detail-spiked-other-1`: seed 81 Olmia, barren world: 1 from 178 Myr, 2949 / 435 / 1408 K
- `detail-spiked-other-1`: seed 83 Modos, lava world: 2 from 2371 Myr, 1111 / 1125 / 1098 K
- `detail-spiked-other-1`: seed 83 Surax, barren world: 2 from 75.0 Myr, 2736 / 827 / 1509 K
- `detail-spiked-other-1`: seed 90 Moshas, barren world: 2 from 4566 Myr, 1571 / 318 / 982 K
- `detail-spiked-other-1`: seed 104 Morax, barren world: 2 from 237 Myr, 530 / 549 / 521 K
- `detail-spiked-other-1`: seed 104 Moth, barren world: 1 from 269 Myr, 312 / 275 / 288 K
- `detail-spiked-other-1`: seed 104 Notuis, barren world: 2 from 18.9 Myr, 809 / 1597 / 597 K
- `detail-spiked-other-1`: seed 104 Olth, barren world: 2 from 237 Myr, 4318 / 435 / 1401 K
- `detail-spiked-other-1`: seed 110 Elmiis, desert world: 1 from 4684 Myr, 268 / 294 / 254 K
- `detail-spiked-other-1`: seed 116 Hamion, barren world: 1 from 1778 Myr, 294 / 962 / 286 K
- `detail-spiked-other-1`: seed 116 Kedois, snowball world: 81 from 1156 Myr, 217 / 356 / 277 K
- `detail-spiked-other-1`: seed 116 Olvem, barren world: 1 from 65.7 Myr, 1509 / 367 / 388 K
- `detail-spiked-other-1`: seed 116 Vidon, barren world: 2 from 51.2 Myr, 1590 / 422 / 444 K
- `detail-spiked-other-1`: seed 117 Novex, barren world: 3 from 3018 Myr, 1612 / 1999 / 468 K
- `detail-spiked-other-1`: seed 117 Vishar, barren world: 1 from 3021 Myr, 381 / 1092 / 431 K
- `detail-spiked-other-1`: seed 118 Modos, barren world: 1 from 419 Myr, 398 / 294 / 336 K
- `detail-spiked-other-1`: seed 118 Nodor, barren world: 2 from 316 Myr, 435 / 448 / 381 K
- `detail-spiked-other-1`: seed 118 Noves, barren world: 3 from 64.4 Myr, 2559 / 556 / 1402 K
- `detail-spiked-other-1`: seed 121 Sumil, desert world: 2 from 15.4 Myr, 893 / 866 / 898 K
- `detail-spiked-other-1`: seed 125 Ridoon, barren world: 2 from 39.8 Myr, 2021 / 693 / 1404 K
- `detail-spiked-other-1`: seed 125 Vishan, barren world: 1 from 319 Myr, 808 / 824 / 805 K
- `detail-spiked-other-1`: seed 126 Kemir, lava world: 2 from 18.2 Myr, 1163 / 1080 / 1098 K
- `detail-spiked-other-1`: seed 126 Tais, barren world: 2 from 518 Myr, 2212 / 1696 / 2207 K
- `detail-spiked-other-1`: seed 127 Sulir, carbon dioxide world: 2 from 185 Myr, 979 / 1005 / 962 K
- `detail-spiked-other-1`: seed 130 Vimion, barren world: 2 from 35.3 Myr, 770 / 436 / 451 K
- `detail-spiked-other-1`: seed 140 Sumiis, barren world: 2 from 212 Myr, 1396 / 899 / 1374 K
- `detail-spiked-other-1`: seed 151 Haa, barren world: 1 from 48.9 Myr, 2218 / 594 / 1400 K
- `detail-spiked-other-1`: seed 151 Kenol, barren world: 1 from 133 Myr, 5220 / 708 / 1460 K
- `detail-spiked-other-1`: seed 151 Ria, barren world: 1 from 5446 Myr, 572 / 219 / 231 K
- `detail-spiked-other-1`: seed 151 Riis, carbon dioxide world: 2 from 1050 Myr, 1459 / 1445 / 1487 K
- `detail-spiked-other-1`: seed 151 Zedos, carbon dioxide world: 1 from 2371 Myr, 1622 / 301 / 1400 K
- `detail-spiked-other-1`: seed 151 Zenoon, barren world: 3 from 60.2 Myr, 1971 / 458 / 1400 K
- `detail-spiked-other-1`: seed 151 Zesham, barren world: 3 from 17.8 Myr, 3986 / 697 / 1417 K
- `detail-spiked-other-1`: seed 153 Sudois, barren world: 1 from 750 Myr, 246 / 869 / 246 K
- `detail-spiked-other-1`: seed 161 Olnom, barren world: 1 from 750 Myr, 2880 / 383 / 1407 K
- `detail-spiked-other-1`: seed 167 Elsham, barren world: 1 from 47.8 Myr, 894 / 365 / 380 K
- `detail-spiked-other-1`: seed 168 Zesham, barren world: 1 from 4217 Myr, 163 / 519 / 165 K
- `detail-spiked-other-1`: seed 171 Zedox, barren world: 1 from 42.2 Myr, 584 / 570 / 580 K
- `detail-spiked-other-1`: seed 172 Kedor, barren world: 2 from 87.5 Myr, 171 / 355 / 231 K
- `detail-spiked-other-1`: seed 172 Rishan, barren world: 1 from 7499 Myr, 1575 / 1638 / 183 K
- `detail-spiked-other-1`: seed 176 Rimith, barren world: 1 from 178 Myr, 393 / 1039 / 396 K
- `detail-spiked-other-1`: seed 176 Zel, barren world: 2 from 178 Myr, 3022 / 320 / 1401 K
- `detail-spiked-other-1`: seed 178 Elnon, barren world: 1 from 316 Myr, 1585 / 1688 / 270 K
- `detail-spiked-other-1`: seed 180 Halir, barren world: 1 from 1000 Myr, 2610 / 278 / 1402 K
- `detail-spiked-other-1`: seed 181 Tamion, lava world: 1 from 1000 Myr, 694 / 1531 / 1509 K
- `detail-spiked-other-1`: seed 181 Zenos, carbon dioxide world: 1 from 42.2 Myr, 732 / 716 / 762 K
- `detail-spiked-other-1`: seed 183 Vinor, barren world: 1 from 207 Myr, 339 / 301 / 845 K
- `detail-spiked-other-1`: seed 185 Ketus, barren world: 1 from 47.4 Myr, 2251 / 363 / 1401 K
- `detail-spiked-other-1`: seed 185 Tashath, barren world: 1 from 37.2 Myr, 454 / 465 / 287 K
- `detail-spiked-other-1`: seed 185 Viras, barren world: 1 from 464 Myr, 2188 / 542 / 1401 K
- `detail-spiked-other-1`: seed 185 Zeveon, snowball world: 2 from 15.7 Myr, 338 / 300 / 310 K
- `detail-spiked-other-1`: seed 186 Armis, barren world: 2 from 100 Myr, 2741 / 322 / 1401 K
- `detail-spiked-other-1`: seed 191 Kerax, barren world: 1 from 1334 Myr, 2128 / 302 / 1400 K
- `detail-spiked-other-1`: seed 191 Morar, carbon dioxide world: 1 from 422 Myr, 2371 / 570 / 1405 K
- `detail-spiked-other-1`: seed 191 Surath, oxygen world: 2 from 1000 Myr, 1875 / 1824 / 1835 K
- `detail-spiked-other-1`: seed 191 Sutul, barren world: 1 from 562 Myr, 2118 / 275 / 1401 K
- `detail-spiked-other-1`: seed 194 Ellir, barren world: 1 from 2154 Myr, 3156 / 3232 / 771 K
- `detail-spiked-other-1`: seed 195 Ollion, barren world: 2 from 3054 Myr, 1332 / 1278 / 1332 K
- `detail-turned-2`: seed 116 Kedois, snowball world: 2 from 2290 Myr, laid+flooded+open / laid+flooded / laid+flooded+open / laid+flooded
- `detail-spiked-other-2`: seed 1 Keras, barren world: 1 from 866 Myr, 325 / 1029 / 328 K
- `detail-spiked-other-2`: seed 1 Zenox, barren world: 1 from 48.3 Myr, 1467 / 334 / 347 K
- `detail-spiked-other-2`: seed 3 Haves, barren world: 1 from 1334 Myr, 1500 / 1576 / 1510 K
- `detail-spiked-other-2`: seed 12 Harar, barren world: 1 from 11.5 Myr, 422 / 497 / 473 K
- `detail-spiked-other-2`: seed 12 Sushar, oxygen world: 1 from 6494 Myr, 1841 / 1807 / 1824 K
- `detail-spiked-other-2`: seed 13 Havex, desert world: 1 from 1617 Myr, 727 / 703 / 715 K
- `detail-spiked-other-2`: seed 17 Elral, barren world: 2 from 56.2 Myr, 226 / 246 / 218 K
- `detail-spiked-other-2`: seed 17 Nover, barren world: 1 from 178 Myr, 171 / 444 / 308 K
- `detail-spiked-other-2`: seed 19 Ris, snowball world: 3 from 71.2 Myr, 1116 / 242 / 332 K
- `detail-spiked-other-2`: seed 28 Nolin, snowball world: 6 from 60.7 Myr, 1111 / 267 / 410 K
- `detail-spiked-other-2`: seed 28 Nomix, barren world: 2 from 1778 Myr, 1610 / 1598 / 1737 K
- `detail-spiked-other-2`: seed 28 Suram, barren world: 1 from 581 Myr, 208 / 219 / 209 K
- `detail-spiked-other-2`: seed 29 Mom, barren world: 1 from 75.0 Myr, 1315 / 1337 / 1306 K
- `detail-spiked-other-2`: seed 29 Olran, snowball world: 11 from 95.0 Myr, 273 / 285 / 272 K
- `detail-spiked-other-2`: seed 34 Notux, barren world: 2 from 11.5 Myr, 2511 / 555 / 1405 K
- `detail-spiked-other-2`: seed 34 Olvea, barren world: 2 from 11.5 Myr, 798 / 815 / 485 K
- `detail-spiked-other-2`: seed 42 Ars, barren world: 1 from 383 Myr, 1047 / 1089 / 1059 K
- `detail-spiked-other-2`: seed 47 Hax, oxygen world: 3 from 1334 Myr, 1833 / 1913 / 900 K
- `detail-spiked-other-2`: seed 49 Keshais, snowball world: 3 from 56.2 Myr, 1229 / 1241 / 1229 K
- `detail-spiked-other-2`: seed 51 Elveis, barren world: 1 from 154 Myr, 1230 / 1261 / 1224 K
- `detail-spiked-other-2`: seed 52 Kenoon, barren world: 1 from 31.6 Myr, 1567 / 325 / 1400 K
- `detail-spiked-other-2`: seed 54 Sur, barren world: 2 from 362 Myr, 1575 / 267 / 277 K
- `detail-spiked-other-2`: seed 54 Zedoa, barren world: 1 from 15.1 Myr, 1458 / 421 / 447 K
- `detail-spiked-other-2`: seed 54 Zelix, barren world: 2 from 199 Myr, 1045 / 839 / 881 K
- `detail-spiked-other-2`: seed 59 Riven, desert world: 1 from 750 Myr, 409 / 425 / 400 K
- `detail-spiked-other-2`: seed 62 Suver, barren world: 2 from 75.0 Myr, 2160 / 2175 / 547 K
- `detail-spiked-other-2`: seed 62 Vion, oxygen world: 1 from 274 Myr, 752 / 697 / 789 K
- `detail-spiked-other-2`: seed 62 Virais, carbon dioxide world: 5 from 13.3 Myr, 1862 / 1821 / 1850 K
- `detail-spiked-other-2`: seed 72 Ellin, barren world: 1 from 11.5 Myr, 1722 / 393 / 1402 K
- `detail-spiked-other-2`: seed 72 Eltun, barren world: 2 from 487 Myr, 831 / 811 / 822 K
- `detail-spiked-other-2`: seed 72 Modox, lava world: 2 from 422 Myr, 2433 / 2400 / 2865 K
- `detail-spiked-other-2`: seed 72 Zeves, barren world: 1 from 365 Myr, 903 / 320 / 331 K
- `detail-spiked-other-2`: seed 76 Zel, snowball world: 3 from 301 Myr, 324 / 265 / 318 K
- `detail-spiked-other-2`: seed 78 Armim, barren world: 2 from 98.4 Myr, 2425 / 1136 / 1618 K
- `detail-spiked-other-2`: seed 81 Olmia, barren world: 1 from 154 Myr, 2949 / 519 / 1408 K
- `detail-spiked-other-2`: seed 83 Modos, lava world: 3 from 13.3 Myr, 1089 / 1109 / 926 K
- `detail-spiked-other-2`: seed 83 Surax, barren world: 1 from 64.9 Myr, 2736 / 844 / 1509 K
- `detail-spiked-other-2`: seed 89 Moran, snowball world: 1 from 86.6 Myr, 187 / 301 / 276 K
- `detail-spiked-other-2`: seed 89 Olrar, barren world: 1 from 422 Myr, 1691 / 1719 / 1652 K
- `detail-spiked-other-2`: seed 90 Moshas, barren world: 1 from 5623 Myr, 318 / 982 / 319 K
- `detail-spiked-other-2`: seed 104 Morax, barren world: 2 from 64.9 Myr, 614 / 659 / 647 K
- `detail-spiked-other-2`: seed 104 Moth, barren world: 1 from 269 Myr, 312 / 275 / 288 K
- `detail-spiked-other-2`: seed 104 Notuis, barren world: 2 from 18.9 Myr, 809 / 1600 / 597 K
- `detail-spiked-other-2`: seed 104 Olth, barren world: 2 from 237 Myr, 4318 / 435 / 1401 K
- `detail-spiked-other-2`: seed 110 Elmiis, desert world: 1 from 4684 Myr, 268 / 294 / 254 K
- `detail-spiked-other-2`: seed 116 Hamion, barren world: 1 from 1540 Myr, 294 / 963 / 300 K
- `detail-spiked-other-2`: seed 116 Kedois, snowball world: 111 from 1155 Myr, 218 / 340 / 218 K
- `detail-spiked-other-2`: seed 116 Moves, snowball world: 1 from 61.8 Myr, 333 / 269 / 339 K
- `detail-spiked-other-2`: seed 116 Olvem, barren world: 1 from 65.7 Myr, 1509 / 367 / 388 K
- `detail-spiked-other-2`: seed 116 Vidon, barren world: 3 from 51.2 Myr, 1590 / 422 / 444 K
- `detail-spiked-other-2`: seed 117 Novex, barren world: 3 from 3018 Myr, 1612 / 1999 / 468 K
- `detail-spiked-other-2`: seed 117 Vishar, barren world: 2 from 36.5 Myr, 2663 / 477 / 1402 K
- `detail-spiked-other-2`: seed 118 Nodor, barren world: 3 from 205 Myr, 389 / 430 / 399 K
- `detail-spiked-other-2`: seed 118 Noves, barren world: 5 from 64.4 Myr, 2444 / 556 / 1402 K
- `detail-spiked-other-2`: seed 121 Sumil, desert world: 2 from 15.4 Myr, 893 / 866 / 897 K
- `detail-spiked-other-2`: seed 125 Ridoon, barren world: 3 from 36.5 Myr, 2019 / 690 / 1404 K
- `detail-spiked-other-2`: seed 125 Vishan, barren world: 1 from 319 Myr, 808 / 824 / 805 K
- `detail-spiked-other-2`: seed 126 Kemir, lava world: 6 from 11.5 Myr, 1242 / 1207 / 1226 K
- `detail-spiked-other-2`: seed 126 Tais, barren world: 2 from 518 Myr, 2212 / 1696 / 2207 K
- `detail-spiked-other-2`: seed 127 Sulir, carbon dioxide world: 4 from 10.0 Myr, 2634 / 799 / 1449 K
- `detail-spiked-other-2`: seed 130 Vimion, barren world: 2 from 35.3 Myr, 770 / 436 / 451 K
- `detail-spiked-other-2`: seed 140 Sumiis, barren world: 2 from 212 Myr, 1396 / 899 / 1374 K
- `detail-spiked-other-2`: seed 144 Kelim, barren world: 1 from 866 Myr, 551 / 693 / 170 K
- `detail-spiked-other-2`: seed 146 Zemix, lava world: 1 from 8660 Myr, 2861 / 2880 / 1883 K
- `detail-spiked-other-2`: seed 151 Haa, barren world: 1 from 48.9 Myr, 2218 / 594 / 1400 K
- `detail-spiked-other-2`: seed 151 Hanor, carbon dioxide world: 2 from 2054 Myr, 2573 / 1811 / 1824 K
- `detail-spiked-other-2`: seed 151 Kenol, barren world: 1 from 133 Myr, 3573 / 708 / 1460 K
- `detail-spiked-other-2`: seed 151 Ria, barren world: 1 from 5446 Myr, 572 / 219 / 231 K
- `detail-spiked-other-2`: seed 151 Riis, carbon dioxide world: 2 from 1050 Myr, 1459 / 1445 / 1485 K
- `detail-spiked-other-2`: seed 151 Zedos, carbon dioxide world: 1 from 2371 Myr, 1622 / 301 / 1400 K
- `detail-spiked-other-2`: seed 151 Zenoon, barren world: 2 from 60.2 Myr, 1971 / 458 / 1400 K
- `detail-spiked-other-2`: seed 151 Zesham, barren world: 3 from 17.8 Myr, 3986 / 697 / 1417 K
- `detail-spiked-other-2`: seed 153 Sudois, barren world: 3 from 11.4 Myr, 1431 / 342 / 359 K
- `detail-spiked-other-2`: seed 157 Zeras, barren world: 1 from 1540 Myr, 2222 / 272 / 1402 K
- `detail-spiked-other-2`: seed 161 Olnom, barren world: 1 from 750 Myr, 2658 / 383 / 1407 K
- `detail-spiked-other-2`: seed 165 Olves, barren world: 1 from 133 Myr, 2378 / 392 / 1405 K
- `detail-spiked-other-2`: seed 167 Elsham, barren world: 2 from 47.8 Myr, 894 / 366 / 380 K
- `detail-spiked-other-2`: seed 168 Zesham, barren world: 1 from 4217 Myr, 163 / 519 / 165 K
- `detail-spiked-other-2`: seed 172 Elraon, barren world: 1 from 86.6 Myr, 288 / 898 / 275 K
- `detail-spiked-other-2`: seed 172 Haran, barren world: 2 from 68.7 Myr, 1351 / 275 / 303 K
- `detail-spiked-other-2`: seed 172 Rishan, oxygen world: 2 from 7499 Myr, 1575 / 1638 / 1048 K
- `detail-spiked-other-2`: seed 172 Rituth, snowball world: 5 from 154 Myr, 169 / 454 / 250 K
- `detail-spiked-other-2`: seed 176 Rimith, barren world: 2 from 75.0 Myr, 2512 / 420 / 1401 K
- `detail-spiked-other-2`: seed 176 Suth, barren world: 1 from 31.6 Myr, 573 / 617 / 554 K
- `detail-spiked-other-2`: seed 176 Zel, barren world: 3 from 154 Myr, 3022 / 2162 / 2209 K
- `detail-spiked-other-2`: seed 178 Elnon, barren world: 1 from 316 Myr, 1609 / 1688 / 1661 K
- `detail-spiked-other-2`: seed 181 Tamion, carbon dioxide world: 1 from 866 Myr, 1447 / 1513 / 1483 K
- `detail-spiked-other-2`: seed 181 Zenos, carbon dioxide world: 1 from 36.5 Myr, 732 / 701 / 715 K
- `detail-spiked-other-2`: seed 183 Vinor, barren world: 2 from 206 Myr, 348 / 281 / 299 K
- `detail-spiked-other-2`: seed 185 Ketus, barren world: 1 from 47.4 Myr, 2198 / 363 / 1401 K
- `detail-spiked-other-2`: seed 185 Notul, living world: 1 from 27.2 Myr, 222 / 288 / 259 K
- `detail-spiked-other-2`: seed 185 Viras, barren world: 1 from 464 Myr, 2188 / 542 / 1401 K
- `detail-spiked-other-2`: seed 185 Zeveon, snowball world: 1 from 15.7 Myr, 298 / 309 / 253 K
- `detail-spiked-other-2`: seed 186 Armis, barren world: 2 from 100 Myr, 1492 / 322 / 1401 K
- `detail-spiked-other-2`: seed 191 Kerax, barren world: 1 from 1155 Myr, 2128 / 302 / 1400 K
- `detail-spiked-other-2`: seed 191 Morar, carbon dioxide world: 2 from 306 Myr, 2346 / 2362 / 568 K
- `detail-spiked-other-2`: seed 191 Surath, oxygen world: 1 from 2054 Myr, 1857 / 1899 / 1751 K
- `detail-spiked-other-2`: seed 194 Ellir, barren world: 1 from 2154 Myr, 3156 / 3232 / 771 K
- `detail-spiked-other-2`: seed 194 Nonom, barren world: 1 from 17.8 Myr, 693 / 866 / 756 K
- `detail-spiked-other-2`: seed 195 Ollion, barren world: 3 from 1155 Myr, 1963 / 1926 / 1938 K
- `detail-spiked-other-2`: seed 200 Via, barren world: 4 from 11.5 Myr, 418 / 1106 / 402 K
- `detail-turned-4`: seed 116 Kedois, snowball world: 6 from 1353 Myr, laid+flooded+open / laid+flooded / laid+flooded+open / laid+flooded
- `detail-spiked-other-4`: seed 1 Keras, barren world: 1 from 866 Myr, 325 / 1029 / 328 K
- `detail-spiked-other-4`: seed 1 Riran, barren world: 1 from 453 Myr, 1575 / 1589 / 1578 K
- `detail-spiked-other-4`: seed 1 Zenox, barren world: 1 from 48.3 Myr, 1467 / 334 / 347 K
- `detail-spiked-other-4`: seed 3 Haves, barren world: 1 from 1433 Myr, 1576 / 1589 / 1511 K
- `detail-spiked-other-4`: seed 6 Riral, barren world: 1 from 1000 Myr, 2148 / 430 / 1404 K
- `detail-spiked-other-4`: seed 12 Harar, barren world: 1 from 10.7 Myr, 422 / 493 / 481 K
- `detail-spiked-other-4`: seed 13 Vidon, carbon dioxide world: 1 from 1433 Myr, 2130 / 2142 / 2108 K
- `detail-spiked-other-4`: seed 17 Elral, barren world: 3 from 75.0 Myr, 216 / 237 / 212 K
- `detail-spiked-other-4`: seed 19 Ris, snowball world: 1 from 71.3 Myr, 333 / 239 / 269 K
- `detail-spiked-other-4`: seed 28 Nolin, snowball world: 8 from 60.6 Myr, 267 / 254 / 275 K
- `detail-spiked-other-4`: seed 28 Nomix, barren world: 2 from 1778 Myr, 1610 / 1598 / 1642 K
- `detail-spiked-other-4`: seed 28 Suram, barren world: 1 from 581 Myr, 208 / 219 / 209 K
- `detail-spiked-other-4`: seed 29 Mom, barren world: 1 from 75.0 Myr, 1324 / 1340 / 1330 K
- `detail-spiked-other-4`: seed 29 Olran, snowball world: 9 from 95.1 Myr, 273 / 285 / 272 K
- `detail-spiked-other-4`: seed 29 Olth, snowball world: 8 from 165 Myr, 239 / 202 / 319 K
- `detail-spiked-other-4`: seed 34 Notux, barren world: 2 from 11.5 Myr, 2404 / 555 / 1405 K
- `detail-spiked-other-4`: seed 34 Olvea, barren world: 1 from 11.5 Myr, 815 / 486 / 497 K
- `detail-spiked-other-4`: seed 36 Ridom, barren world: 1 from 34.0 Myr, 258 / 293 / 252 K
- `detail-spiked-other-4`: seed 42 Ars, barren world: 1 from 392 Myr, 1089 / 1174 / 1074 K
- `detail-spiked-other-4`: seed 47 Hax, oxygen world: 2 from 1655 Myr, 794 / 726 / 763 K
- `detail-spiked-other-4`: seed 49 Keshais, snowball world: 2 from 71.1 Myr, 292 / 281 / 504 K
- `detail-spiked-other-4`: seed 51 Elveis, barren world: 1 from 154 Myr, 1230 / 1261 / 1249 K
- `detail-spiked-other-4`: seed 52 Kenoon, barren world: 1 from 29.4 Myr, 1567 / 327 / 1400 K
- `detail-spiked-other-4`: seed 54 Sur, barren world: 2 from 362 Myr, 1575 / 267 / 277 K
- `detail-spiked-other-4`: seed 54 Zedoa, barren world: 1 from 15.1 Myr, 1458 / 421 / 447 K
- `detail-spiked-other-4`: seed 54 Zelix, barren world: 2 from 199 Myr, 936 / 851 / 867 K
- `detail-spiked-other-4`: seed 60 Rituth, barren world: 1 from 12.4 Myr, 815 / 827 / 810 K
- `detail-spiked-other-4`: seed 61 Rimia, barren world: 2 from 316 Myr, 2119 / 2095 / 2113 K
- `detail-spiked-other-4`: seed 62 Suver, barren world: 1 from 75.0 Myr, 2173 / 2184 / 1417 K
- `detail-spiked-other-4`: seed 62 Virais, carbon dioxide world: 2 from 12.4 Myr, 1820 / 1797 / 1821 K
- `detail-spiked-other-4`: seed 72 Ellin, barren world: 1 from 10.7 Myr, 1704 / 394 / 1402 K
- `detail-spiked-other-4`: seed 72 Kedom, desert world: 1 from 11.5 Myr, 915 / 930 / 903 K
- `detail-spiked-other-4`: seed 72 Modox, lava world: 2 from 453 Myr, 2400 / 2377 / 2861 K
- `detail-spiked-other-4`: seed 76 Zel, snowball world: 5 from 301 Myr, 323 / 255 / 503 K
- `detail-spiked-other-4`: seed 78 Armim, barren world: 2 from 98.4 Myr, 2425 / 1136 / 1618 K
- `detail-spiked-other-4`: seed 81 Olmia, barren world: 1 from 154 Myr, 2949 / 519 / 1404 K
- `detail-spiked-other-4`: seed 83 Surax, barren world: 1 from 60.4 Myr, 2714 / 844 / 1509 K
- `detail-spiked-other-4`: seed 89 Moran, barren world: 1 from 80.6 Myr, 187 / 320 / 183 K
- `detail-spiked-other-4`: seed 89 Rishais, barren world: 2 from 237 Myr, 1603 / 1583 / 1612 K
- `detail-spiked-other-4`: seed 90 Moshas, barren world: 1 from 5233 Myr, 318 / 983 / 319 K
- `detail-spiked-other-4`: seed 104 Morax, barren world: 1 from 237 Myr, 553 / 569 / 525 K
- `detail-spiked-other-4`: seed 104 Moth, barren world: 1 from 191 Myr, 302 / 285 / 316 K
- `detail-spiked-other-4`: seed 104 Notuis, barren world: 1 from 18.9 Myr, 809 / 1600 / 595 K
- `detail-spiked-other-4`: seed 104 Olth, barren world: 2 from 237 Myr, 3000 / 435 / 1401 K
- `detail-spiked-other-4`: seed 110 Elmiis, desert world: 1 from 4684 Myr, 268 / 294 / 255 K
- `detail-spiked-other-4`: seed 116 Hamion, barren world: 1 from 1433 Myr, 294 / 948 / 299 K
- `detail-spiked-other-4`: seed 116 Kedois, snowball world: 140 from 1150 Myr, 219 / 331 / 266 K
- `detail-spiked-other-4`: seed 116 Moves, snowball world: 1 from 61.8 Myr, 310 / 268 / 342 K
- `detail-spiked-other-4`: seed 116 Olvem, barren world: 3 from 65.7 Myr, 1509 / 367 / 388 K
- `detail-spiked-other-4`: seed 116 Vidon, barren world: 3 from 51.2 Myr, 1590 / 422 / 444 K
- `detail-spiked-other-4`: seed 117 Novex, barren world: 3 from 3018 Myr, 1612 / 1999 / 468 K
- `detail-spiked-other-4`: seed 117 Vishar, barren world: 1 from 3021 Myr, 381 / 1029 / 431 K
- `detail-spiked-other-4`: seed 118 Noves, barren world: 4 from 64.4 Myr, 2243 / 556 / 1402 K
- `detail-spiked-other-4`: seed 121 Molir, lava world: 1 from 15.4 Myr, 1050 / 1027 / 1037 K
- `detail-spiked-other-4`: seed 121 Ria, desert world: 1 from 15.4 Myr, 783 / 756 / 767 K
- `detail-spiked-other-4`: seed 121 Sumil, desert world: 2 from 15.4 Myr, 893 / 866 / 881 K
- `detail-spiked-other-4`: seed 121 Vinoon, barren world: 1 from 16.5 Myr, 897 / 871 / 885 K
- `detail-spiked-other-4`: seed 125 Ridoon, barren world: 3 from 34.0 Myr, 2010 / 689 / 1404 K
- `detail-spiked-other-4`: seed 125 Vishan, barren world: 1 from 319 Myr, 808 / 824 / 805 K
- `detail-spiked-other-4`: seed 126 Tais, barren world: 1 from 562 Myr, 1699 / 2198 / 2122 K
- `detail-spiked-other-4`: seed 127 Sulir, carbon dioxide world: 4 from 185 Myr, 979 / 1005 / 962 K
- `detail-spiked-other-4`: seed 130 Vimion, barren world: 2 from 35.3 Myr, 770 / 436 / 451 K
- `detail-spiked-other-4`: seed 140 Sumiis, barren world: 2 from 212 Myr, 1396 / 899 / 1374 K
- `detail-spiked-other-4`: seed 144 Kelim, barren world: 1 from 866 Myr, 574 / 696 / 523 K
- `detail-spiked-other-4`: seed 146 Zemix, lava world: 1 from 8660 Myr, 2861 / 2880 / 1883 K
- `detail-spiked-other-4`: seed 151 Haa, barren world: 1 from 48.9 Myr, 2218 / 594 / 1400 K
- `detail-spiked-other-4`: seed 151 Hanor, carbon dioxide world: 3 from 2054 Myr, 2573 / 1811 / 1824 K
- `detail-spiked-other-4`: seed 151 Kenol, barren world: 1 from 124 Myr, 3543 / 712 / 1460 K
- `detail-spiked-other-4`: seed 151 Ria, barren world: 1 from 5446 Myr, 572 / 219 / 231 K
- `detail-spiked-other-4`: seed 151 Riis, carbon dioxide world: 1 from 1155 Myr, 1451 / 1471 / 1405 K
- `detail-spiked-other-4`: seed 151 Zedos, carbon dioxide world: 1 from 2371 Myr, 1621 / 301 / 1400 K
- `detail-spiked-other-4`: seed 151 Zenoon, barren world: 3 from 60.2 Myr, 1971 / 458 / 1400 K
- `detail-spiked-other-4`: seed 153 Sudois, barren world: 3 from 11.4 Myr, 1431 / 342 / 359 K
- `detail-spiked-other-4`: seed 161 Olnom, barren world: 1 from 698 Myr, 2558 / 383 / 1407 K
- `detail-spiked-other-4`: seed 165 Olves, barren world: 1 from 124 Myr, 2284 / 396 / 1405 K
- `detail-spiked-other-4`: seed 167 Elsham, barren world: 2 from 47.8 Myr, 894 / 366 / 380 K
- `detail-spiked-other-4`: seed 168 Zesham, barren world: 1 from 3924 Myr, 163 / 519 / 170 K
- `detail-spiked-other-4`: seed 172 Elraon, barren world: 1 from 86.6 Myr, 285 / 898 / 276 K
- `detail-spiked-other-4`: seed 172 Haran, barren world: 2 from 68.7 Myr, 1351 / 275 / 300 K
- `detail-spiked-other-4`: seed 172 Kedor, barren world: 1 from 80.6 Myr, 171 / 394 / 166 K
- `detail-spiked-other-4`: seed 172 Rishan, barren world: 1 from 7499 Myr, 1603 / 1625 / 1549 K
- `detail-spiked-other-4`: seed 172 Rituth, barren world: 5 from 154 Myr, 168 / 450 / 250 K
- `detail-spiked-other-4`: seed 176 Rimith, barren world: 2 from 69.8 Myr, 2415 / 424 / 1401 K
- `detail-spiked-other-4`: seed 176 Zel, barren world: 1 from 165 Myr, 2162 / 357 / 1401 K
- `detail-spiked-other-4`: seed 178 Elnon, barren world: 1 from 340 Myr, 1679 / 1704 / 1658 K
- `detail-spiked-other-4`: seed 181 Tamion, carbon dioxide world: 1 from 750 Myr, 1428 / 1528 / 1510 K
- `detail-spiked-other-4`: seed 183 Vinor, barren world: 1 from 221 Myr, 294 / 701 / 323 K
- `detail-spiked-other-4`: seed 185 Ketus, barren world: 1 from 45.3 Myr, 2135 / 361 / 1401 K
- `detail-spiked-other-4`: seed 185 Notul, living world: 1 from 27.4 Myr, 228 / 288 / 252 K
- `detail-spiked-other-4`: seed 185 Viras, barren world: 1 from 464 Myr, 2188 / 542 / 1401 K
- `detail-spiked-other-4`: seed 185 Zeveon, snowball world: 1 from 15.7 Myr, 293 / 306 / 272 K
- `detail-spiked-other-4`: seed 186 Armis, barren world: 2 from 93.1 Myr, 1492 / 326 / 1401 K
- `detail-spiked-other-4`: seed 191 Kerax, barren world: 1 from 1155 Myr, 1827 / 302 / 1400 K
- `detail-spiked-other-4`: seed 191 Morar, carbon dioxide world: 2 from 294 Myr, 2337 / 2347 / 568 K
- `detail-spiked-other-4`: seed 191 Nodol, steam world: 2 from 2207 Myr, 2062 / 2014 / 2030 K
- `detail-spiked-other-4`: seed 191 Surath, oxygen world: 1 from 2054 Myr, 1865 / 1883 / 1587 K
- `detail-spiked-other-4`: seed 194 Ellir, barren world: 1 from 2154 Myr, 3156 / 3232 / 771 K
- `detail-spiked-other-4`: seed 194 Nonom, barren world: 1 from 17.8 Myr, 693 / 870 / 760 K
- `detail-spiked-other-4`: seed 195 Ollion, barren world: 2 from 3051 Myr, 1247 / 1114 / 1146 K
- `detail-spiked-other-4`: seed 200 Via, barren world: 8 from 10.7 Myr, 418 / 1036 / 409 K

Unconverged: the systems in which each solver (`SOLVERS` in `src/solve.ts`) ran out of rounds before its tolerance, `rounds` without coming back to a round it had, in what they rest on while they were laid, at detail 1 for every system and at details 1, 2, 4 for the first 200. The row `number` is no solver: it counts the systems in which a value that is not a number was read, and stays 0. `rise-jump` closed round a jump of the climate itself, which no more rounds would meet. A result taken from a store carries the solvers that missed in it, so a system counts once however often it reads one. The count is a record: no answer reads it. A solver that seldom misses, any but `rounds`, `width`, `event`, `cold-trap`, `rime`, `rise`, `rise-jump`, is named below with the systems it missed in.

| Solver | detail 1, 1 500 systems | detail 1, first 200 | detail 2, first 200 | detail 4, first 200 |
| --- | ---: | ---: | ---: | ---: |
| `rounds` | 20 | 2 | 2 | 3 |
| `laying` | 0 | 0 | 0 | 0 |
| `leaving` | 0 | 0 | 0 | 0 |
| `width` | 68 | 7 | 7 | 7 |
| `walk-width` | 0 | 0 | 0 | 0 |
| `crossing` | 0 | 0 | 0 | 0 |
| `event` | 51 | 8 | 7 | 9 |
| `sending` | 0 | 0 | 0 | 0 |
| `root` | 0 | 0 | 0 | 0 |
| `relax` | 0 | 0 | 0 | 0 |
| `stirring` | 0 | 0 | 0 | 0 |
| `sharing` | 0 | 0 | 0 | 0 |
| `cold-trap` | 144 | 18 | 18 | 26 |
| `rime` | 510 | 63 | 63 | 64 |
| `rise` | 4 | 1 | 2 | 2 |
| `rise-jump` | 90 | 13 | 11 | 12 |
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
| `sea-heat` | 10 | 1 | 1 | 1 |
| `steps` | 13 | 2 | 2 | 2 |
| `wind` | 0 | 0 | 0 | 0 |

- `sea-heat`: seed 116 at detail 1
- `sea-heat`: seed 116 at detail 2
- `sea-heat`: seed 116 at detail 4
- `sea-heat`: seed 205 at detail 1
- `sea-heat`: seed 289 at detail 1
- `sea-heat`: seed 620 at detail 1
- `sea-heat`: seed 760 at detail 1
- `sea-heat`: seed 811 at detail 1
- `sea-heat`: seed 857 at detail 1
- `sea-heat`: seed 1086 at detail 1
- `sea-heat`: seed 1162 at detail 1
- `sea-heat`: seed 1338 at detail 1
- `steps`: seed 65 at detail 1
- `steps`: seed 65 at detail 2
- `steps`: seed 65 at detail 4
- `steps`: seed 162 at detail 1
- `steps`: seed 162 at detail 2
- `steps`: seed 162 at detail 4
- `steps`: seed 256 at detail 1
- `steps`: seed 541 at detail 1
- `steps`: seed 544 at detail 1
- `steps`: seed 630 at detail 1
- `steps`: seed 659 at detail 1
- `steps`: seed 819 at detail 1
- `steps`: seed 953 at detail 1
- `steps`: seed 1059 at detail 1
- `steps`: seed 1200 at detail 1
- `steps`: seed 1355 at detail 1
- `steps`: seed 1357 at detail 1
