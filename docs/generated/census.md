Made by `pnpm census` from `packages/nature/src` f3279dd32021db04, by the rows of `packages/nature/census` 998f5cf0698aecbd: 1500 systems of the set first (seeds 1 and up) in the process layout.

| Row | Number | Of | What is counted |
| --- | ---: | ---: | --- |
| `systems` | 1 500 |  | Systems made, each read at its own age. |
| `systems-sea` | 334 | 1 500 `systems` | Systems that hold a body counted in `sea`. |
| `bodies` | 25 383 |  | Bodies of those systems, stars, brown dwarfs and remnants among them. |
| `gas` | 3 001 | 25 383 `bodies` | Bodies with iron, rock or ice in them whose gas from the disk presses on what lies under it with 1000 bar or more: gas giants, ice giants and gas dwarfs, hot or not. |
| `solid` | 20 225 | 25 383 `bodies` | Bodies with iron, rock or ice in them that are not in `gas`: planets, moons and lumps. |
| `moons` | 8 918 | 20 225 `solid` | Solid bodies that circle a body with iron, rock or ice in it. |
| `sea` | 405 | 20 225 `solid` | Solid bodies with open water now: those whose class is ocean, sea, eyeball or living world. |
| `ocean` | 297 | 405 `sea` | Those whose class is ocean world. |
| `eyeball` | 78 | 405 `sea` | Those whose class is eyeball world. |
| `sea-m` | 291 | 405 `sea` | Bodies in `sea` that go round a star, brown dwarf or remnant under 3900 K, themselves or with their planet. |
| `sea-k` | 55 | 405 `sea` | Bodies in `sea` that go round a star, brown dwarf or remnant from 3900 to 5300 K, themselves or with their planet. |
| `sea-g` | 17 | 405 `sea` | Bodies in `sea` that go round a star, brown dwarf or remnant from 5300 to 6000 K, themselves or with their planet. |
| `sea-f` | 28 | 405 `sea` | Bodies in `sea` that go round a star, brown dwarf or remnant from 6000 to 7500 K, themselves or with their planet. |
| `sea-hotter` | 14 | 405 `sea` | Bodies in `sea` that go round a star, brown dwarf or remnant of 7500 K or more, themselves or with their planet. |
| `frozen-sea` | 0 | 20 225 `solid` | Solid bodies whose class is frozen sea world. |
| `snowball` | 102 | 20 225 `solid` | Solid bodies whose class is snowball world. |
| `steam` | 2 137 | 20 225 `solid` | Solid bodies whose class is steam world, steam body or steam lump. |
| `steam-m` | 905 | 2 137 `steam` | Bodies in `steam` that go round a star, brown dwarf or remnant under 3900 K, themselves or with their planet. |
| `steam-k` | 470 | 2 137 `steam` | Bodies in `steam` that go round a star, brown dwarf or remnant from 3900 to 5300 K, themselves or with their planet. |
| `steam-g` | 183 | 2 137 `steam` | Bodies in `steam` that go round a star, brown dwarf or remnant from 5300 to 6000 K, themselves or with their planet. |
| `steam-f` | 319 | 2 137 `steam` | Bodies in `steam` that go round a star, brown dwarf or remnant from 6000 to 7500 K, themselves or with their planet. |
| `steam-hotter` | 260 | 2 137 `steam` | Bodies in `steam` that go round a star, brown dwarf or remnant of 7500 K or more, themselves or with their planet. |
| `steam-bar` | 2 110 | 2 137 `steam` | Bodies in `steam` under more than 1 bar of air. |
| `steam-mantle` | 108 | 2 110 `steam-bar` | Those within 1 K of the ground over a mantle of 2000 K (`rockHeatAt`) at the pressure of their air. |
| `steam-unwalked` | 1 794 | 2 110 `steam-bar` | Those whose climate is not followed through a past. |
| `veiled` | 428 | 20 225 `solid` | Solid bodies under more than 10 atmospheres of air whose class is named by the gas that leads it by mass, or is veiled world. |
| `lava` | 297 | 20 225 `solid` | Solid bodies whose class is lava world, lava body or lava lump. |
| `ice` | 9 474 | 20 225 `solid` | Solid bodies whose class is ice world, ice body or ice lump. |
| `desert` | 346 | 20 225 `solid` | Solid bodies whose class is desert world, desert body or desert lump. |
| `barren` | 7 036 | 20 225 `solid` | Solid bodies whose class is barren world, barren body or barren lump. |
| `molten-some` | 2 375 | 20 225 `solid` | Solid bodies with some of their ground molten (`moltenOf` over 0). |
| `molten-half` | 2 046 | 20 225 `solid` | Solid bodies with half of their ground molten or more. |
| `oxygen-0.2` | 132 | 20 225 `solid` | Solid bodies under more than 0.2 bar of oxygen. |
| `oxygen-1` | 123 | 20 225 `solid` | Solid bodies under more than 1 bar of oxygen. |
| `oxygen-10` | 111 | 20 225 `solid` | Solid bodies under more than 10 bar of oxygen. |
| `oxygen-100` | 93 | 20 225 `solid` | Solid bodies under more than 100 bar of oxygen. |
| `oxygen-1000` | 63 | 20 225 `solid` | Solid bodies under more than 1000 bar of oxygen. |
| `oxygen-10000` | 12 | 20 225 `solid` | Solid bodies under more than 10000 bar of oxygen. |
| `oxygen-0.2-sea` | 0 | 132 `oxygen-0.2` | Those that are in `sea`. |
| `methane-1` | 342 | 20 225 `solid` | Solid bodies whose rock gave gas that reduces, holding more than 1 in a million of methane by mole, from their rock and the life in it. |
| `methane-10` | 308 | 20 225 `solid` | Solid bodies whose rock gave gas that reduces, holding more than 10 in a million of methane by mole, from their rock and the life in it. |
| `dioxide-0.1` | 1 337 | 20 225 `solid` | Solid bodies under more than 0.1 bar of carbon dioxide. |
| `capped` | 79 | 20 225 `solid` | Solid bodies whose cap of carbon dioxide covers the coldest tenth of them (`CAPPED`) over a cage of clathrate, so what it cannot hold there sinks. |
| `thin` | 15 184 | 20 225 `solid` | Solid bodies under less than 10 mbar of air. |
| `thin-100m` | 7 947 | 15 184 `thin` | Those with more than 100 m of water outside their rock, laid over them as ice of 917 kg/m³. |
| `thin-100m-iced` | 7 858 | 7 947 `thin-100m` | Those of them with ice over 0.95 of their face or more. |
| `thin-100m-warm` | 29 | 7 947 `thin-100m` | Those of them whose warmest band is over 273.15 K in the mean of the year. |
| `thin-1km` | 7 898 | 15 184 `thin` | Those with more than 1 km of water outside their rock, laid over them as ice of 917 kg/m³. |
| `thin-1km-iced` | 7 842 | 7 898 `thin-1km` | Those of them with ice over 0.95 of their face or more. |
| `thin-1km-warm` | 10 | 7 898 `thin-1km` | Those of them whose warmest band is over 273.15 K in the mean of the year. |
| `thin-10km` | 7 258 | 15 184 `thin` | Those with more than 10 km of water outside their rock, laid over them as ice of 917 kg/m³. |
| `thin-10km-iced` | 7 238 | 7 258 `thin-10km` | Those of them with ice over 0.95 of their face or more. |
| `thin-10km-warm` | 9 | 7 258 `thin-10km` | Those of them whose warmest band is over 273.15 K in the mean of the year. |
| `walked` | 4 352 | 20 225 `solid` | Solid bodies whose climate is followed through a past of one step or more; that of the others is found at the age read alone. |
| `zone` | 511 | 20 225 `solid` | Solid bodies of 0.1 to 10 Earths with 10^-5 of their mass or more as water outside their rock, between the runaway greenhouse for their mass and the maximum greenhouse of Kopparapu and others (2014) of a star on the main sequence of 2600 to 7200 K. |
| `zone-open` | 156 | 511 `zone` | Those with 10 mbar of air or more and open water, below 330 K. |
| `zone-hot` | 127 | 511 `zone` | Those with 10 mbar of air or more at 330 K or more. |
| `zone-cycling` | 0 | 511 `zone` | Those with 10 mbar of air or more and no open water, below 330 K, whose last step of the past takes turns between frozen and open. |
| `zone-frozen` | 87 | 511 `zone` | Those with 10 mbar of air or more and no open water, below 330 K, that do not cycle. |
| `zone-thin` | 141 | 511 `zone` | Those under less than 10 mbar of air. |
| `braked` | 6 790 | 20 225 `solid` | Solid bodies that circle a star, brown dwarf or remnant and whose spin it has braked to a whole or half number of turns an orbit. |
| `braked-1` | 6 604 | 6 790 `braked` | Those that turn once an orbit. |
| `braked-3:2` | 163 | 6 790 `braked` | Those that turn three times in two orbits. |
| `living` | 83 | 20 225 `solid` | Solid bodies alive at their age. |
| `living-m` | 70 | 83 `living` | Bodies in `living` that go round a star, brown dwarf or remnant under 3900 K, themselves or with their planet. |
| `living-k` | 5 | 83 `living` | Bodies in `living` that go round a star, brown dwarf or remnant from 3900 to 5300 K, themselves or with their planet. |
| `living-g` | 0 | 83 `living` | Bodies in `living` that go round a star, brown dwarf or remnant from 5300 to 6000 K, themselves or with their planet. |
| `living-f` | 5 | 83 `living` | Bodies in `living` that go round a star, brown dwarf or remnant from 6000 to 7500 K, themselves or with their planet. |
| `living-hotter` | 3 | 83 `living` | Bodies in `living` that go round a star, brown dwarf or remnant of 7500 K or more, themselves or with their planet. |
| `living-methane-10` | 41 | 83 `living` | Those holding more than 10 in a million of methane by mole. |
| `living-methane-100` | 26 | 83 `living` | Those holding more than 100 in a million of methane by mole, the least of the Archean. |
| `living-haze-due` | 16 | 83 `living` | Those whose methane is at least a tenth of their carbon dioxide by mole, where haze would form; haze is not made. |
| `living-oxygen` | 1 | 83 `living` | Those whose oxygen is over 10^-5 of the Earth's now, 0.2095 by mole, from life or not. |
| `living-oxygenic` | 8 | 83 `living` | Those whose life makes oxygen at their age. |
| `living-oxygenic-risen` | 0 | 8 `living-oxygenic` | Those whose oxygen is over 10^-5 of the Earth's now. |
| `living-ever` | 94 | 20 225 `solid` | Solid bodies in which life began at least once. |
| `living-again` | 24 | 94 `living-ever` | Those in which it began again after an end. |
| `living-ended-dry` | 8 | 94 `living-ever` | Those not alive at their age whose life last ended as their sea dried away. |
| `living-ended-hot` | 1 | 94 `living-ever` | Those not alive at their age whose life last ended as their coldest band passed 395 K. |
| `window` | 180 | 20 225 `solid` | Solid bodies whose window to life was ever open, by the surface or by vents. |
| `window-surface` | 0 | 180 `window` | Those open by the surface alone. |
| `window-vents` | 167 | 180 `window` | Those open by vents alone. |
| `window-both` | 13 | 180 `window` | Those open by both, at one time or another. |
| `habitable-lifeless` | 32 | 20 225 `solid` | Solid bodies with a billion years or more open to life under 395 K in which life never began. |
| `stars` | 1 985 | 25 383 `bodies` | Bodies born as stars of 0.075 Suns or more, remnants among them. |
| `stars-poor` | 433 | 1 985 `stars` | Those with [Fe/H] under −0.2, the iron of the cloud of their system. |
| `stars-rich` | 210 | 1 985 `stars` | Those with [Fe/H] of +0.2 or more. |
| `stars-white` | 121 | 1 985 `stars` | Those whose class is white dwarf. |
| `stars-giant` | 31 | 1 985 `stars` | Those whose class is a giant of any shade, supergiants and subgiants not among them. |
| `stars-subgiant` | 13 | 1 985 `stars` | Those whose class is a subgiant of any shade. |
| `stars-prime` | 1 702 | 1 985 `stars` | Those in their prime, on the main sequence. |
| `suns` | 237 | 1 702 `stars-prime` | Those of 0.8 to 1.25 Suns. |
| `suns-giant` | 34 | 237 `suns` | Those with a body of M sin i under 13 Jupiters inside 2.5 AU that moves them by more than 20 m/s along the sight. |
| `suns-hot` | 18 | 237 `suns` | Those with a body of M sin i from 0.1 to 13 Jupiters on an orbit shorter than 10 days. |
| `suns-poor` | 124 | 237 `suns` | Those with [Fe/H] from −0.5 to 0. |
| `suns-rich` | 20 | 237 `suns` | Those with [Fe/H] from +0.25 to +0.5. |
| `suns-fischer` | 24 | 237 `suns` | Those with a body of M sin i under 13 Jupiters on an orbit shorter than 4 years that moves them by more than 30 m/s along the sight. |
| `suns-fischer-poor` | 5 | 24 `suns-fischer` | Those with [Fe/H] from −0.5 to 0. |
| `suns-fischer-rich` | 4 | 24 `suns-fischer` | Those with [Fe/H] from +0.25 to +0.5. |
| `stars-light` | 568 | 1 702 `stars-prime` | Those of 0.2 to 0.6 Suns. |
| `stars-light-giant` | 17 | 568 `stars-light` | Those with a body of M sin i under 13 Jupiters inside 2.5 AU that moves them by more than 20 m/s along the sight. |
| `stars-heavy` | 6 | 1 985 `stars` | Those of 1.3 to 2.0 Suns whose class is a subgiant. |
| `stars-heavy-giant` | 1 | 6 `stars-heavy` | Those with a body of M sin i under 13 Jupiters inside 2.5 AU that moves them by more than 20 m/s along the sight. |
| `stars-surveyed` | 922 | 1 702 `stars-prime` | Those of 0.2 to 5 Suns with no other star giving a hundredth of their light or more 0.02 to 3 arcseconds from them on the sky at 45.2 parsecs. |
| `stars-surveyed-weighed` | 2420.6 | 922 `stars-surveyed` | Those weighed each by their mass over 1.75 Suns to the power −0.85, as equation 7 of Nielsen and others (2019) weighs brown dwarfs by the mass of their star. |
| `stars-imaging` | 172 | 922 `stars-surveyed` | Those of 1.5 to 5 Suns. |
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
| `lenses` | 825 | 1 702 `stars-prime` | Those of 0.1 to 1.1 Suns with no body of 0.03 of their mass or more, or that they are 0.03 of, at a separation on the sky of 0.1 to 10 times 8.1 AU times their mass in Suns. |
| `planets` | 14 120 | 25 383 `bodies` | Bodies with iron, rock or ice in them under 13 Jupiters that circle a star, brown dwarf or remnant. |
| `imaged` | 1 | 14 120 `planets` | Planets of 5 to 13 Jupiters from 10 to 100 AU around a star in `stars-imaging`, each counted. |
| `dwarfs` | 25 | 25 383 `bodies` | Bodies of 13 to 80 Jupiters from 10 to 100 AU around a star in `stars-surveyed`, born as a star or in the disk, each counted. |
| `giants` | 383 | 25 383 `bodies` | Bodies but stars of 0.075 Suns or more around a star, brown dwarf or remnant, of M sin i from 30 to 6000 Earths. |
| `giants-stretch-0` | 318 | 383 `giants` | Those with a stretch from 0 to 0.1. |
| `giants-stretch-0.1` | 24 | 383 `giants` | Those with a stretch from 0.1 to 0.3. |
| `giants-stretch-0.3` | 12 | 383 `giants` | Those with a stretch from 0.3 to 0.5. |
| `giants-stretch-0.5` | 29 | 383 `giants` | Those with a stretch from 0.5 to 1. |
| `giants-sun` | 94 | 383 `giants` | Those that circle a star in `suns`. |
| `giants-sun-0.03` | 15 | 94 `giants-sun` | Those from 0.03 to 0.105 AU. |
| `giants-sun-0.1` | 10 | 94 `giants-sun` | Those from 0.105 to 0.37 AU. |
| `giants-sun-0.4` | 15 | 94 `giants-sun` | Those from 0.37 to 1.3 AU. |
| `giants-sun-1.3` | 20 | 94 `giants-sun` | Those from 1.3 to 4.6 AU. |
| `giants-sun-4.6` | 13 | 94 `giants-sun` | Those from 4.6 to 16 AU. |
| `giants-sun-16` | 3 | 94 `giants-sun` | Those from 16 to 30 AU. |
| `small-fgk` | 1 006 | 14 120 `planets` | Planets of 1 to 4 Earth radii on orbits of 0.5 to 128 days around a star in `fgk`. |
| `small-fgk-1-0.5` | 200 | 1 006 `small-fgk` | Those of 1 to 2 Earth radii on orbits of 0.5 to 8 days. |
| `small-fgk-1-8` | 180 | 1 006 `small-fgk` | Those of 1 to 2 Earth radii on orbits of 8 to 32 days. |
| `small-fgk-1-32` | 182 | 1 006 `small-fgk` | Those of 1 to 2 Earth radii on orbits of 32 to 128 days. |
| `small-fgk-2-0.5` | 266 | 1 006 `small-fgk` | Those of 2 to 4 Earth radii on orbits of 0.5 to 8 days. |
| `small-fgk-2-8` | 106 | 1 006 `small-fgk` | Those of 2 to 4 Earth radii on orbits of 8 to 32 days. |
| `small-fgk-2-32` | 72 | 1 006 `small-fgk` | Those of 2 to 4 Earth radii on orbits of 32 to 128 days. |
| `hab-zone` | 29 | 14 120 `planets` | Planets of 0.5 to 1.5 Earth radii around a star in `hab` whose light at their half-axis lies between the runaway greenhouse of an Earth and the maximum greenhouse of Kopparapu and others (2014). |
| `hab-zone-alone` | 15 | 29 `hab-zone` | Those whose star has no other star. |
| `lenses-cold` | 80 | 14 120 `planets` | Planets around a star in `lenses` of 5·10^-5 to 0.03 of its mass whose separation on the sky over 8.1 AU times its mass in Suns, the separation of Suzuki and others (2016), is from 0.3 to 5. |
| `pairs` | 2 814 | 14 120 `planets` | Planets of 1 Earth radius or more on orbits shorter than 100 days with another such planet next inside them around their star: each pair counted by its outer planet. |
| `pairs-hill-10` | 9 | 2 814 `pairs` | Those whose orbits lie under 10 mutual Hill radii apart. |
| `pairs-hill-20` | 1 058 | 2 814 `pairs` | Those whose orbits lie 10 to 20 mutual Hill radii apart. |
| `pairs-hill-wide` | 1 747 | 2 814 `pairs` | Those whose orbits lie 20 or more mutual Hill radii apart. |
| `pairs-like` | 2 043 | 2 814 `pairs` | Those whose outer planet is under 1.14 times as wide as the inner one. |
| `pairs-larger` | 1 474 | 2 814 `pairs` | Those whose outer planet is the larger. |
| `inner-many` | 3 764 | 14 120 `planets` | Planets of 1 Earth radius or more on orbits shorter than 100 days with another such planet around their star. |
| `inner-many-round` | 3 215 | 3 764 `inner-many` | Those with a stretch under 0.05. |
| `inner-many-stretched` | 148 | 3 764 `inner-many` | Those with a stretch of 0.1 or more. |
| `rocky` | 229 | 14 120 `planets` | Planets of 0.5 to 10 Earths under 2 Earth radii with no gas from the disk and under 0.05 of ice around a star in its prime of 4500 to 6500 K. |
| `rocky-poor` | 3 | 229 `rocky` | Those whose iron is under 0.25 of their iron and rock. |
| `rocky-rich` | 0 | 229 `rocky` | Those whose iron is of 0.40 or more of their iron and rock. |
| `rocky-below` | 0 | 229 `rocky` | Those whose iron share is under that of the solids of their cloud by more than 0.05 inside the sulfur line. |
| `rocky-own` | 228 | 229 `rocky` | Those whose iron share is within 0.05 of that of the solids of their cloud inside the sulfur line. |
| `rocky-above` | 1 | 229 `rocky` | Those whose iron share is over that of the solids of their cloud by 0.05 or more inside the sulfur line. |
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
| 0.1 to 0.18 | 202 | 59 |
| 0.18 to 0.32 | 204 | 118 |
| 0.32 to 0.56 | 186 | 134 |
| 0.56 to 0.8 | 118 | 108 |
| 0.8 to 1 | 70 | 62 |
| 1 to 1.25 | 89 | 72 |
| 1.25 to 1.6 | 97 | 69 |
| 1.6 to 2 | 72 | 51 |

S_bin as Moe and Kratter (2021) define it: the share of hosts with a companion of at least 0.075 Suns in a range over that share of the stars of their masses, each bin of mass weighed by its hosts, with the Poisson error of the hosts. Within 32 AU the range is of the half-axis, as radial velocities find it; from 32 to 320 AU of the separation on the sky, as imaging finds it, and of companions in their prime only. Beside it the measured S_bin.

| Range (AU) | By | Stars with one | Hosts with one | Hosts with one if as the stars | S_bin | Measured |
| --- | --- | ---: | ---: | ---: | ---: | --- |
| 0 to 1 | half-axis | 60 | 0 | 43.64 | 0.00 ± 0.02 | 0, their model |
| 1 to 3.2 | half-axis | 46 | 10 | 31.16 | 0.32 ± 0.10 | under 0.07 |
| 3.2 to 10 | half-axis | 52 | 23 | 34.71 | 0.66 ± 0.14 | 0.14 (0.06 to 0.25) |
| 10 to 32 | half-axis | 51 | 29 | 34.58 | 0.84 ± 0.16 | 0.29 (0.19 to 0.48) |
| 32 to 100 | sky | 37 | 29 | 27.82 | 1.04 ± 0.19 | 0.62 (0.39 to 0.85) |
| 100 to 320 | sky | 28 | 23 | 21.84 | 1.05 ± 0.22 | 0.87 (0.65 to 1.09) |

Flaws: solid bodies whose parts disagree with each other by `flawsOf`, the flaws `pnpm consistency` finds, in each system above at its own age and in the first 1 000 made again at 0.03 billion years. A flaw fails the census, naming its seed, body and flaw, and no sheet is written, so each count of flawed bodies here is 0.

| Read at | Systems | Solid bodies | Flawed |
| --- | ---: | ---: | ---: |
| its own age | 1 500 | 20 225 | 0 |
| 0.03 billion years | 1 000 | 13 328 | 0 |

Detail: the solid bodies of the first 200 systems, each made again at details 2 and 4 right after detail 1, its answer at each read by the name of the body (issue #45). An answer that hangs on the length of a step is a fault of the model.

| Row | Number | Of | What is counted |
| --- | ---: | ---: | --- |
| `detail-bodies` | 2 738 |  | Solid bodies found by their name in their system at detail 1 and at 2. |
| `detail-lone` | 0 |  | Solid bodies found at detail 1 or at 2 but not at both. |
| `detail-heat` | 147 | 2 738 `detail-bodies` | Those whose heat differs by more than 5 K between detail 1 and 2. |
| `detail-class` | 7 | 2 738 `detail-bodies` | Those of another class at detail 2 than at 1. |
| `detail-unsettled` | 43 | 2 738 `detail-bodies` | Those whose heat at detail 4 is more than 5 K from that at 2 and further from it than 0.5 of the gap between 1 and 2, or whose class at 4 is not that at 2, or that are not found at 4. |

Turns: the past each solid body of the first 200 systems keeps (`vent.past`), at each detail above, read step by step (issue #530). A body counts once in a row. Those of the turned rows and of the spikes for another cause are named below with the steps that put them there, the first shown with its neighbours. `docs/held.json` in `packages/nature` holds the counts of turns, of spikes for another cause and of issue #45 above; a count over the one held fails the census.

| Row | Number | What is counted |
| --- | ---: | --- |
| `detail-turned-1` | 3 | Bodies whose state of a step, laid, frozen through, flooded or open, differs from both its neighbours at two steps in a row, at detail 1. |
| `detail-spiked-other-1` | 85 | Bodies with a step after 10 million years more than 10 K from both its neighbours the same way, for another cause, at detail 1. |
| `detail-spiked-star-1` | 80 | Bodies with a step after 10 million years more than 10 K from both its neighbours the same way, where the light of the step stands more than a tenth from a neighbour's, at detail 1. |
| `detail-spiked-impact-1` | 26 | Bodies with a step after 10 million years more than 10 K from both its neighbours the same way, on the step where its record of impacts begins, at detail 1. |
| `detail-turned-2` | 5 | Bodies whose state of a step, laid, frozen through, flooded or open, differs from both its neighbours at two steps in a row, at detail 2. |
| `detail-spiked-other-2` | 105 | Bodies with a step after 10 million years more than 10 K from both its neighbours the same way, for another cause, at detail 2. |
| `detail-spiked-star-2` | 32 | Bodies with a step after 10 million years more than 10 K from both its neighbours the same way, where the light of the step stands more than a tenth from a neighbour's, at detail 2. |
| `detail-spiked-impact-2` | 42 | Bodies with a step after 10 million years more than 10 K from both its neighbours the same way, on the step where its record of impacts begins, at detail 2. |
| `detail-turned-4` | 4 | Bodies whose state of a step, laid, frozen through, flooded or open, differs from both its neighbours at two steps in a row, at detail 4. |
| `detail-spiked-other-4` | 100 | Bodies with a step after 10 million years more than 10 K from both its neighbours the same way, for another cause, at detail 4. |
| `detail-spiked-star-4` | 33 | Bodies with a step after 10 million years more than 10 K from both its neighbours the same way, where the light of the step stands more than a tenth from a neighbour's, at detail 4. |
| `detail-spiked-impact-4` | 41 | Bodies with a step after 10 million years more than 10 K from both its neighbours the same way, on the step where its record of impacts begins, at detail 4. |

- `detail-turned-1`: seed 16 Hasham, barren world: 1 from 3.75 Myr, bare / laid+flooded+open / laid+flooded / bare
- `detail-turned-1`: seed 65 Harar, barren world: 1 from 4.30 Myr, bare / laid+flooded+open / laid+flooded / bare
- `detail-turned-1`: seed 191 Nomix, snowball world: 18 from 2581 Myr, laid+flooded / laid+flooded+open / laid+flooded / laid+flooded+open
- `detail-spiked-other-1`: seed 13 Armion, steam world: 1 from 60.4 Myr, 1674 / 2726 / 2179 K
- `detail-spiked-other-1`: seed 13 Hamil, carbon dioxide world: 1 from 34.4 Myr, 1751 / 3831 / 1756 K
- `detail-spiked-other-1`: seed 13 Rilim, barren world: 1 from 562 Myr, 353 / 341 / 355 K
- `detail-spiked-other-1`: seed 13 Rimion, barren world: 1 from 562 Myr, 288 / 278 / 289 K
- `detail-spiked-other-1`: seed 13 Sudom, barren world: 1 from 1334 Myr, 323 / 312 / 326 K
- `detail-spiked-other-1`: seed 13 Vidon, steam world: 1 from 33.9 Myr, 2255 / 4002 / 3752 K
- `detail-spiked-other-1`: seed 15 Zelil, oxygen world: 2 from 4016 Myr, 1671 / 1446 / 1466 K
- `detail-spiked-other-1`: seed 34 Noshas, steam world: 1 from 100 Myr, 2529 / 3146 / 2527 K
- `detail-spiked-other-1`: seed 34 Olvea, steam world: 3 from 11.6 Myr, 903 / 941 / 928 K
- `detail-spiked-other-1`: seed 34 Rinox, lava world: 1 from 100 Myr, 2418 / 5527 / 1193 K
- `detail-spiked-other-1`: seed 34 Zedom, steam world: 1 from 100 Myr, 2132 / 4063 / 2158 K
- `detail-spiked-other-1`: seed 37 Ardois, lava world: 3 from 100 Myr, 2196 / 5324 / 2212 K
- `detail-spiked-other-1`: seed 37 Movea, lava world: 1 from 100 Myr, 2332 / 3628 / 2347 K
- `detail-spiked-other-1`: seed 37 Sun, steam world: 1 from 100 Myr, 2220 / 5295 / 2652 K
- `detail-spiked-other-1`: seed 37 Vishan, steam world: 1 from 100 Myr, 2561 / 13940 / 2584 K
- `detail-spiked-other-1`: seed 47 Artus, desert world: 2 from 1000 Myr, 2092 / 2029 / 2050 K
- `detail-spiked-other-1`: seed 48 Keshath, barren world: 3 from 1000 Myr, 2002 / 1981 / 2004 K
- `detail-spiked-other-1`: seed 62 Kemion, carbon dioxide world: 1 from 237 Myr, 1885 / 1726 / 1759 K
- `detail-spiked-other-1`: seed 62 Suver, carbon dioxide world: 1 from 100 Myr, 1978 / 21287 / 10025 K
- `detail-spiked-other-1`: seed 62 Vidos, oxygen world: 2 from 316 Myr, 754 / 691 / 782 K
- `detail-spiked-other-1`: seed 72 Modox, steam world: 1 from 100 Myr, 2815 / 6468 / 2928 K
- `detail-spiked-other-1`: seed 72 Oldol, lava world: 1 from 100 Myr, 2323 / 3668 / 2343 K
- `detail-spiked-other-1`: seed 72 Tanol, steam world: 1 from 61.7 Myr, 1598 / 3581 / 1611 K
- `detail-spiked-other-1`: seed 83 Elnox, barren world: 1 from 12.0 Myr, 698 / 654 / 678 K
- `detail-spiked-other-1`: seed 83 Modos, lava world: 4 from 75.0 Myr, 1623 / 1610 / 10478 K
- `detail-spiked-other-1`: seed 87 Hanon, snowball world: 1 from 1000 Myr, 178 / 148 / 190 K
- `detail-spiked-other-1`: seed 95 Sua, lava world: 1 from 100 Myr, 1197 / 53410 / 938 K
- `detail-spiked-other-1`: seed 107 Arvem, steam world: 1 from 100 Myr, 2156 / 6984 / 2165 K
- `detail-spiked-other-1`: seed 107 Has, steam world: 1 from 100 Myr, 3050 / 5357 / 3053 K
- `detail-spiked-other-1`: seed 107 Kedom, steam world: 1 from 100 Myr, 2451 / 3640 / 2462 K
- `detail-spiked-other-1`: seed 107 Keshais, steam world: 1 from 100 Myr, 2065 / 3980 / 2087 K
- `detail-spiked-other-1`: seed 107 Tadol, steam world: 1 from 100 Myr, 2076 / 5773 / 2091 K
- `detail-spiked-other-1`: seed 107 Tar, steam world: 1 from 100 Myr, 2817 / 3358 / 2846 K
- `detail-spiked-other-1`: seed 107 Tatum, steam world: 1 from 100 Myr, 2388 / 8280 / 2406 K
- `detail-spiked-other-1`: seed 121 Ardois, steam world: 1 from 92.3 Myr, 2000 / 2591 / 2557 K
- `detail-spiked-other-1`: seed 121 Armia, steam world: 1 from 77.7 Myr, 1978 / 5860 / 2188 K
- `detail-spiked-other-1`: seed 121 Arrath, steam world: 1 from 100 Myr, 2882 / 7713 / 5145 K
- `detail-spiked-other-1`: seed 121 Eldoth, steam world: 1 from 62.3 Myr, 2074 / 3605 / 2707 K
- `detail-spiked-other-1`: seed 121 Ketul, steam world: 3 from 23.7 Myr, 2628 / 2643 / 2629 K
- `detail-spiked-other-1`: seed 121 Molir, steam world: 3 from 23.7 Myr, 3033 / 3065 / 3050 K
- `detail-spiked-other-1`: seed 121 Ritur, steam world: 1 from 100 Myr, 2419 / 2985 / 2443 K
- `detail-spiked-other-1`: seed 121 Rix, steam world: 2 from 11.5 Myr, 1085 / 980 / 1001 K
- `detail-spiked-other-1`: seed 121 Sumil, steam world: 1 from 100 Myr, 2175 / 4091 / 2193 K
- `detail-spiked-other-1`: seed 121 Tamiis, steam world: 1 from 53.7 Myr, 1973 / 3342 / 3287 K
- `detail-spiked-other-1`: seed 121 Vinoon, steam world: 2 from 75.0 Myr, 2778 / 2765 / 4104 K
- `detail-spiked-other-1`: seed 125 Armia, barren world: 4 from 319 Myr, 778 / 796 / 775 K
- `detail-spiked-other-1`: seed 125 Ridom, barren world: 4 from 319 Myr, 836 / 851 / 833 K
- `detail-spiked-other-1`: seed 126 Armion, carbon dioxide world: 3 from 23.7 Myr, 2340 / 2119 / 2518 K
- `detail-spiked-other-1`: seed 126 Sunox, steam world: 1 from 100 Myr, 2241 / 4499 / 2251 K
- `detail-spiked-other-1`: seed 126 Tais, desert world: 3 from 100 Myr, 2313 / 8337 / 2346 K
- `detail-spiked-other-1`: seed 126 Zenor, steam world: 5 from 11.2 Myr, 1071 / 1085 / 1054 K
- `detail-spiked-other-1`: seed 127 Sulir, lava world: 7 from 185 Myr, 979 / 1005 / 962 K
- `detail-spiked-other-1`: seed 130 Rishax, ice world: 1 from 166 Myr, 2524 / 2105 / 2172 K
- `detail-spiked-other-1`: seed 143 Sulith, snowball world: 1 from 1083 Myr, 155 / 102 / 156 K
- `detail-spiked-other-1`: seed 146 Zemix, barren world: 2 from 75.0 Myr, 1464 / 1431 / 1445 K
- `detail-spiked-other-1`: seed 151 Kenol, snowball world: 1 from 93.4 Myr, 305 / 3501 / 1304 K
- `detail-spiked-other-1`: seed 151 Sumix, barren world: 2 from 178 Myr, 1756 / 1671 / 1683 K
- `detail-spiked-other-1`: seed 151 Tamir, barren world: 1 from 422 Myr, 234 / 257 / 235 K
- `detail-spiked-other-1`: seed 151 Viveon, oxygen world: 2 from 562 Myr, 2061 / 2045 / 2072 K
- `detail-spiked-other-1`: seed 162 Halis, barren world: 1 from 750 Myr, 463 / 453 / 470 K
- `detail-spiked-other-1`: seed 162 Hamiis, barren world: 5 from 178 Myr, 462 / 449 / 462 K
- `detail-spiked-other-1`: seed 162 Viven, barren world: 9 from 56.2 Myr, 445 / 459 / 445 K
- `detail-spiked-other-1`: seed 172 Tashax, ice world: 1 from 2767 Myr, 167 / 108 / 167 K
- `detail-spiked-other-1`: seed 180 Halir, barren world: 1 from 1000 Myr, 1998 / 2016 / 300 K
- `detail-spiked-other-1`: seed 181 Haver, steam world: 1 from 59.2 Myr, 2400 / 3286 / 2955 K
- `detail-spiked-other-1`: seed 181 Motua, steam world: 1 from 100 Myr, 1997 / 3726 / 3325 K
- `detail-spiked-other-1`: seed 181 Nol, carbon dioxide world: 1 from 25.4 Myr, 1029 / 3812 / 1401 K
- `detail-spiked-other-1`: seed 181 Sutun, carbon dioxide world: 1 from 31.0 Myr, 2288 / 3660 / 2623 K
- `detail-spiked-other-1`: seed 181 Taran, steam world: 1 from 100 Myr, 3091 / 12921 / 3047 K
- `detail-spiked-other-1`: seed 181 Viraa, steam world: 1 from 78.2 Myr, 2361 / 5833 / 5128 K
- `detail-spiked-other-1`: seed 181 Zenos, steam world: 1 from 100 Myr, 1676 / 5497 / 2095 K
- `detail-spiked-other-1`: seed 185 Elsham, desert world: 1 from 24.7 Myr, 157 / 2673 / 1361 K
- `detail-spiked-other-1`: seed 185 Hatum, living world: 1 from 23.2 Myr, 307 / 2974 / 2637 K
- `detail-spiked-other-1`: seed 185 Ketus, barren world: 1 from 47.4 Myr, 2327 / 2338 / 359 K
- `detail-spiked-other-1`: seed 185 Norath, desert world: 1 from 15.7 Myr, 1582 / 3252 / 2775 K
- `detail-spiked-other-1`: seed 185 Suth, ice world: 1 from 36.9 Myr, 139 / 3320 / 1346 K
- `detail-spiked-other-1`: seed 185 Vitus, oxygen world: 3 from 47.4 Myr, 331 / 311 / 337 K
- `detail-spiked-other-1`: seed 191 Keras, steam world: 1 from 44.4 Myr, 2788 / 7445 / 5380 K
- `detail-spiked-other-1`: seed 191 Nomix, snowball world: 20 from 2581 Myr, 207 / 293 / 206 K
- `detail-spiked-other-1`: seed 191 Vivex, barren world: 1 from 21.4 Myr, 2127 / 4249 / 2191 K
- `detail-spiked-other-1`: seed 191 Zevex, carbon dioxide world: 1 from 26.9 Myr, 1867 / 5850 / 2737 K
- `detail-spiked-other-1`: seed 193 Eldoa, barren world: 3 from 133 Myr, 476 / 459 / 471 K
- `detail-spiked-other-1`: seed 193 Halis, desert world: 2 from 26.8 Myr, 479 / 468 / 478 K
- `detail-spiked-other-1`: seed 193 Olx, lava world: 6 from 133 Myr, 1739 / 968 / 1640 K
- `detail-spiked-other-1`: seed 194 Ellir, barren world: 1 from 14.7 Myr, 1067 / 5353 / 896 K
- `detail-turned-2`: seed 16 Hasham, barren world: 1 from 3.75 Myr, bare / laid+flooded+open / laid+flooded / bare
- `detail-turned-2`: seed 17 Hais, snowball world: 10 from 322 Myr, laid+flooded / laid+flooded+open / laid+flooded / laid+flooded+open
- `detail-turned-2`: seed 87 Hanon, snowball world: 2 from 182 Myr, laid+flooded / laid+flooded+open / laid+flooded / laid+flooded+open
- `detail-turned-2`: seed 143 Sulith, snowball world: 3 from 63.8 Myr, laid+flooded+open / laid+flooded / laid+flooded+open / laid+flooded
- `detail-turned-2`: seed 191 Nomix, barren world: 1 from 3043 Myr, laid+flooded / laid+flooded+open / laid+flooded / bare
- `detail-spiked-other-2`: seed 6 Riral, barren world: 3 from 11.5 Myr, 1949 / 2000 / 1964 K
- `detail-spiked-other-2`: seed 13 Armion, steam world: 1 from 60.4 Myr, 1675 / 2726 / 2403 K
- `detail-spiked-other-2`: seed 13 Hamil, carbon dioxide world: 1 from 34.4 Myr, 1752 / 3831 / 2172 K
- `detail-spiked-other-2`: seed 13 Rilim, barren world: 1 from 866 Myr, 355 / 342 / 355 K
- `detail-spiked-other-2`: seed 13 Rimion, barren world: 1 from 750 Myr, 289 / 279 / 290 K
- `detail-spiked-other-2`: seed 13 Sudom, barren world: 1 from 1155 Myr, 323 / 311 / 324 K
- `detail-spiked-other-2`: seed 13 Vidon, steam world: 1 from 33.9 Myr, 2255 / 4002 / 3887 K
- `detail-spiked-other-2`: seed 13 Zex, desert world: 1 from 86.6 Myr, 881 / 857 / 1395 K
- `detail-spiked-other-2`: seed 14 Zem, steam world: 1 from 11.1 Myr, 1994 / 5281 / 4977 K
- `detail-spiked-other-2`: seed 17 Hais, snowball world: 11 from 322 Myr, 207 / 172 / 207 K
- `detail-spiked-other-2`: seed 34 Noshas, steam world: 1 from 100 Myr, 2524 / 3146 / 2527 K
- `detail-spiked-other-2`: seed 34 Olvea, steam world: 2 from 11.6 Myr, 938 / 923 / 965 K
- `detail-spiked-other-2`: seed 34 Rinox, lava world: 2 from 86.6 Myr, 2419 / 2394 / 5527 K
- `detail-spiked-other-2`: seed 34 Zedom, steam world: 1 from 100 Myr, 2128 / 4063 / 2158 K
- `detail-spiked-other-2`: seed 37 Ardois, lava world: 2 from 100 Myr, 2204 / 5324 / 2211 K
- `detail-spiked-other-2`: seed 37 Movea, lava world: 1 from 100 Myr, 2338 / 3628 / 2346 K
- `detail-spiked-other-2`: seed 37 Sun, steam world: 1 from 100 Myr, 2221 / 5295 / 2828 K
- `detail-spiked-other-2`: seed 37 Vishan, steam world: 1 from 100 Myr, 2562 / 13940 / 2584 K
- `detail-spiked-other-2`: seed 47 Artus, desert world: 3 from 1000 Myr, 2049 / 2008 / 2023 K
- `detail-spiked-other-2`: seed 48 Keshath, barren world: 3 from 1000 Myr, 1999 / 1977 / 1987 K
- `detail-spiked-other-2`: seed 54 Vishax, snowball world: 3 from 251 Myr, 212 / 191 / 208 K
- `detail-spiked-other-2`: seed 60 Rituth, barren world: 2 from 11.5 Myr, 1720 / 1683 / 3058 K
- `detail-spiked-other-2`: seed 62 Kemion, carbon dioxide world: 2 from 28.5 Myr, 1996 / 5929 / 3084 K
- `detail-spiked-other-2`: seed 62 Suver, carbon dioxide world: 1 from 100 Myr, 1975 / 21287 / 2100 K
- `detail-spiked-other-2`: seed 62 Vidos, oxygen world: 2 from 20.8 Myr, 1355 / 2980 / 2387 K
- `detail-spiked-other-2`: seed 62 Zelir, desert world: 2 from 42.2 Myr, 381 / 397 / 362 K
- `detail-spiked-other-2`: seed 64 Arlis, barren world: 1 from 13.3 Myr, 625 / 609 / 1400 K
- `detail-spiked-other-2`: seed 72 Arvem, desert world: 1 from 22.9 Myr, 208 / 3931 / 1392 K
- `detail-spiked-other-2`: seed 72 Modox, steam world: 1 from 100 Myr, 2819 / 6468 / 2928 K
- `detail-spiked-other-2`: seed 72 Oldol, lava world: 1 from 100 Myr, 2330 / 3668 / 2340 K
- `detail-spiked-other-2`: seed 72 Tanol, steam world: 1 from 61.7 Myr, 1598 / 3581 / 1610 K
- `detail-spiked-other-2`: seed 72 Tashaon, ocean world: 3 from 13.3 Myr, 1580 / 1605 / 298 K
- `detail-spiked-other-2`: seed 83 Elnox, barren world: 1 from 12.0 Myr, 696 / 652 / 676 K
- `detail-spiked-other-2`: seed 83 Modos, lava world: 2 from 237 Myr, 906 / 1587 / 908 K
- `detail-spiked-other-2`: seed 87 Hanon, snowball world: 5 from 182 Myr, 214 / 238 / 213 K
- `detail-spiked-other-2`: seed 95 Sua, lava world: 1 from 100 Myr, 1199 / 53410 / 938 K
- `detail-spiked-other-2`: seed 104 Morax, barren world: 1 from 274 Myr, 487 / 1175 / 474 K
- `detail-spiked-other-2`: seed 107 Arvem, steam world: 1 from 100 Myr, 2161 / 6984 / 2198 K
- `detail-spiked-other-2`: seed 107 Has, steam world: 1 from 100 Myr, 3053 / 5357 / 3054 K
- `detail-spiked-other-2`: seed 107 Kedom, steam world: 1 from 100 Myr, 2452 / 3640 / 2463 K
- `detail-spiked-other-2`: seed 107 Keshais, steam world: 1 from 100 Myr, 2065 / 3980 / 2088 K
- `detail-spiked-other-2`: seed 107 Tadol, steam world: 1 from 100 Myr, 2084 / 5773 / 2091 K
- `detail-spiked-other-2`: seed 107 Tar, steam world: 1 from 100 Myr, 2818 / 3358 / 2847 K
- `detail-spiked-other-2`: seed 107 Tatum, steam world: 1 from 100 Myr, 2394 / 8280 / 2403 K
- `detail-spiked-other-2`: seed 116 Noran, desert world: 4 from 16.7 Myr, 269 / 280 / 233 K
- `detail-spiked-other-2`: seed 116 Zeshal, snowball world: 1 from 1155 Myr, 190 / 150 / 190 K
- `detail-spiked-other-2`: seed 121 Ardois, steam world: 1 from 92.3 Myr, 2000 / 2591 / 2557 K
- `detail-spiked-other-2`: seed 121 Armia, steam world: 1 from 77.7 Myr, 1978 / 5860 / 2366 K
- `detail-spiked-other-2`: seed 121 Arraa, carbon dioxide world: 3 from 23.7 Myr, 534 / 552 / 541 K
- `detail-spiked-other-2`: seed 121 Arrath, steam world: 1 from 100 Myr, 2883 / 7717 / 5189 K
- `detail-spiked-other-2`: seed 121 Eldoth, steam world: 1 from 62.3 Myr, 2075 / 3604 / 3051 K
- `detail-spiked-other-2`: seed 121 Ketul, steam world: 1 from 87.5 Myr, 2593 / 5326 / 2836 K
- `detail-spiked-other-2`: seed 121 Molir, steam world: 1 from 39.5 Myr, 3045 / 3447 / 3258 K
- `detail-spiked-other-2`: seed 121 Ritur, steam world: 1 from 100 Myr, 2419 / 2985 / 2443 K
- `detail-spiked-other-2`: seed 121 Rix, steam world: 1 from 94.0 Myr, 2310 / 3052 / 2355 K
- `detail-spiked-other-2`: seed 121 Sumil, steam world: 1 from 100 Myr, 2174 / 4091 / 2196 K
- `detail-spiked-other-2`: seed 121 Tamiis, steam world: 1 from 53.7 Myr, 1975 / 3342 / 3287 K
- `detail-spiked-other-2`: seed 121 Vinoon, steam world: 1 from 100 Myr, 2764 / 4104 / 2791 K
- `detail-spiked-other-2`: seed 125 Armia, barren world: 6 from 20.5 Myr, 1973 / 1936 / 1955 K
- `detail-spiked-other-2`: seed 125 Ridom, barren world: 4 from 319 Myr, 836 / 851 / 833 K
- `detail-spiked-other-2`: seed 126 Armion, carbon dioxide world: 3 from 17.8 Myr, 2311 / 2353 / 2338 K
- `detail-spiked-other-2`: seed 126 Sunox, steam world: 1 from 100 Myr, 2241 / 4499 / 2251 K
- `detail-spiked-other-2`: seed 126 Tais, desert world: 4 from 100 Myr, 2332 / 8337 / 2350 K
- `detail-spiked-other-2`: seed 126 Zenor, steam world: 3 from 13.3 Myr, 1080 / 1054 / 2183 K
- `detail-spiked-other-2`: seed 127 Sulir, carbon dioxide world: 13 from 100 Myr, 1627 / 12294 / 953 K
- `detail-spiked-other-2`: seed 130 Rishax, ice world: 1 from 166 Myr, 2597 / 2105 / 2174 K
- `detail-spiked-other-2`: seed 143 Sulith, snowball world: 4 from 13.8 Myr, 235 / 2248 / 2036 K
- `detail-spiked-other-2`: seed 146 Zemix, carbon dioxide world: 2 from 86.6 Myr, 1434 / 1420 / 1445 K
- `detail-spiked-other-2`: seed 151 Kenol, snowball world: 1 from 93.4 Myr, 304 / 3501 / 1303 K
- `detail-spiked-other-2`: seed 151 Olnom, barren world: 1 from 36.5 Myr, 421 / 766 / 408 K
- `detail-spiked-other-2`: seed 151 Rilix, oxygen world: 1 from 16.4 Myr, 1938 / 5952 / 4322 K
- `detail-spiked-other-2`: seed 151 Vinois, oxygen world: 3 from 11.2 Myr, 1669 / 3986 / 3478 K
- `detail-spiked-other-2`: seed 151 Viveon, oxygen world: 1 from 750 Myr, 2060 / 2076 / 1932 K
- `detail-spiked-other-2`: seed 157 Nover, barren world: 1 from 11.7 Myr, 1956 / 3371 / 3348 K
- `detail-spiked-other-2`: seed 161 Suveth, oxygen world: 2 from 24.7 Myr, 1994 / 8987 / 4542 K
- `detail-spiked-other-2`: seed 162 Halis, barren world: 1 from 750 Myr, 465 / 453 / 468 K
- `detail-spiked-other-2`: seed 162 Hamiis, barren world: 10 from 274 Myr, 462 / 449 / 462 K
- `detail-spiked-other-2`: seed 162 Viven, barren world: 24 from 36.5 Myr, 454 / 444 / 458 K
- `detail-spiked-other-2`: seed 172 Tashax, ice world: 3 from 2950 Myr, 167 / 108 / 167 K
- `detail-spiked-other-2`: seed 180 Halir, barren world: 1 from 1155 Myr, 1999 / 2031 / 300 K
- `detail-spiked-other-2`: seed 181 Haver, steam world: 1 from 59.2 Myr, 2400 / 3285 / 3122 K
- `detail-spiked-other-2`: seed 181 Motua, steam world: 1 from 100 Myr, 1997 / 3726 / 3461 K
- `detail-spiked-other-2`: seed 181 Nol, carbon dioxide world: 1 from 25.4 Myr, 1023 / 3812 / 1401 K
- `detail-spiked-other-2`: seed 181 Sutun, carbon dioxide world: 1 from 31.0 Myr, 2305 / 3660 / 2623 K
- `detail-spiked-other-2`: seed 181 Tadois, lava world: 1 from 62.6 Myr, 1715 / 11256 / 1710 K
- `detail-spiked-other-2`: seed 181 Taran, steam world: 1 from 100 Myr, 3085 / 12921 / 3054 K
- `detail-spiked-other-2`: seed 181 Viraa, steam world: 1 from 78.2 Myr, 2361 / 5833 / 5359 K
- `detail-spiked-other-2`: seed 181 Zenos, steam world: 1 from 100 Myr, 1695 / 5497 / 2244 K
- `detail-spiked-other-2`: seed 185 Elsham, desert world: 1 from 24.7 Myr, 157 / 2673 / 1361 K
- `detail-spiked-other-2`: seed 185 Hatum, living world: 1 from 23.2 Myr, 307 / 2974 / 2637 K
- `detail-spiked-other-2`: seed 185 Norath, desert world: 1 from 15.7 Myr, 1597 / 3253 / 2771 K
- `detail-spiked-other-2`: seed 185 Suth, ice world: 1 from 36.9 Myr, 141 / 3320 / 1346 K
- `detail-spiked-other-2`: seed 185 Vitus, oxygen world: 1 from 24.3 Myr, 325 / 4066 / 2388 K
- `detail-spiked-other-2`: seed 191 Hanol, barren world: 1 from 11.5 Myr, 375 / 396 / 378 K
- `detail-spiked-other-2`: seed 191 Keras, steam world: 1 from 44.4 Myr, 2789 / 7447 / 5733 K
- `detail-spiked-other-2`: seed 191 Nomix, barren world: 3 from 2620 Myr, 207 / 321 / 250 K
- `detail-spiked-other-2`: seed 191 Olmiis, barren world: 1 from 11.5 Myr, 356 / 372 / 359 K
- `detail-spiked-other-2`: seed 191 Vilim, barren world: 1 from 11.5 Myr, 437 / 451 / 439 K
- `detail-spiked-other-2`: seed 191 Vivex, barren world: 1 from 21.4 Myr, 2150 / 4251 / 2194 K
- `detail-spiked-other-2`: seed 191 Zevex, carbon dioxide world: 1 from 26.9 Myr, 1867 / 5851 / 3552 K
- `detail-spiked-other-2`: seed 193 Eldoa, barren world: 5 from 115 Myr, 476 / 461 / 473 K
- `detail-spiked-other-2`: seed 193 Halis, desert world: 15 from 11.5 Myr, 471 / 457 / 471 K
- `detail-spiked-other-2`: seed 193 Olx, lava world: 5 from 154 Myr, 968 / 1640 / 970 K
- `detail-spiked-other-2`: seed 194 Ellir, barren world: 2 from 13.3 Myr, 1090 / 1064 / 5353 K
- `detail-spiked-other-2`: seed 194 Zenoa, barren world: 1 from 42.2 Myr, 786 / 772 / 1400 K
- `detail-turned-4`: seed 17 Hais, snowball world: 8 from 322 Myr, laid+flooded / laid+flooded+open / laid+flooded / laid+flooded+open
- `detail-turned-4`: seed 87 Hanon, barren world: 5 from 167 Myr, laid+flooded / laid+flooded+open / laid+flooded / laid+flooded+open
- `detail-turned-4`: seed 143 Sulith, snowball world: 17 from 63.5 Myr, laid+flooded+open / laid+flooded / laid+flooded+open / laid+flooded
- `detail-turned-4`: seed 191 Nomix, snowball world: 34 from 2802 Myr, laid+flooded / laid+flooded+open / laid+flooded / laid+flooded+open
- `detail-spiked-other-4`: seed 6 Riral, barren world: 1 from 16.5 Myr, 1949 / 5752 / 4161 K
- `detail-spiked-other-4`: seed 13 Hamil, carbon dioxide world: 1 from 34.4 Myr, 1755 / 3831 / 2171 K
- `detail-spiked-other-4`: seed 13 Rilim, barren world: 1 from 523 Myr, 354 / 341 / 354 K
- `detail-spiked-other-4`: seed 13 Rimion, barren world: 1 from 487 Myr, 288 / 278 / 289 K
- `detail-spiked-other-4`: seed 13 Sudom, barren world: 1 from 453 Myr, 321 / 310 / 321 K
- `detail-spiked-other-4`: seed 13 Zex, desert world: 1 from 86.6 Myr, 872 / 858 / 1395 K
- `detail-spiked-other-4`: seed 14 Zem, steam world: 1 from 11.1 Myr, 1994 / 5281 / 4977 K
- `detail-spiked-other-4`: seed 17 Hais, snowball world: 11 from 322 Myr, 207 / 172 / 207 K
- `detail-spiked-other-4`: seed 34 Noshas, steam world: 1 from 100 Myr, 2524 / 3146 / 2526 K
- `detail-spiked-other-4`: seed 34 Olvea, steam world: 2 from 11.6 Myr, 935 / 919 / 939 K
- `detail-spiked-other-4`: seed 34 Rinox, lava world: 2 from 93.1 Myr, 2394 / 2376 / 5527 K
- `detail-spiked-other-4`: seed 34 Zedom, steam world: 1 from 100 Myr, 2128 / 4063 / 2179 K
- `detail-spiked-other-4`: seed 37 Ardois, lava world: 1 from 100 Myr, 2207 / 5324 / 2211 K
- `detail-spiked-other-4`: seed 37 Movea, lava world: 1 from 100 Myr, 2342 / 3628 / 2345 K
- `detail-spiked-other-4`: seed 37 Sun, steam world: 1 from 100 Myr, 2222 / 5295 / 2978 K
- `detail-spiked-other-4`: seed 37 Vishan, steam world: 1 from 100 Myr, 2562 / 13941 / 2585 K
- `detail-spiked-other-4`: seed 47 Artus, desert world: 1 from 1155 Myr, 2009 / 2023 / 1822 K
- `detail-spiked-other-4`: seed 54 Vishax, snowball world: 1 from 340 Myr, 197 / 161 / 206 K
- `detail-spiked-other-4`: seed 60 Rituth, barren world: 2 from 12.4 Myr, 1685 / 1667 / 3058 K
- `detail-spiked-other-4`: seed 61 Rimia, barren world: 1 from 294 Myr, 230 / 406 / 226 K
- `detail-spiked-other-4`: seed 62 Kemion, carbon dioxide world: 1 from 28.5 Myr, 1997 / 5929 / 3542 K
- `detail-spiked-other-4`: seed 62 Suver, carbon dioxide world: 1 from 100 Myr, 1973 / 21288 / 2129 K
- `detail-spiked-other-4`: seed 62 Vidos, oxygen world: 1 from 20.8 Myr, 1354 / 2980 / 2588 K
- `detail-spiked-other-4`: seed 62 Zelir, desert world: 2 from 42.2 Myr, 385 / 396 / 357 K
- `detail-spiked-other-4`: seed 67 Suran, barren world: 1 from 25.5 Myr, 546 / 525 / 536 K
- `detail-spiked-other-4`: seed 69 Zetum, barren world: 2 from 698 Myr, 323 / 311 / 325 K
- `detail-spiked-other-4`: seed 72 Arvem, desert world: 1 from 22.9 Myr, 207 / 3931 / 1392 K
- `detail-spiked-other-4`: seed 72 Modox, steam world: 1 from 100 Myr, 2821 / 6468 / 2928 K
- `detail-spiked-other-4`: seed 72 Oldol, lava world: 1 from 100 Myr, 2333 / 3668 / 2339 K
- `detail-spiked-other-4`: seed 72 Tanol, steam world: 1 from 61.7 Myr, 1607 / 3581 / 1610 K
- `detail-spiked-other-4`: seed 72 Tashaon, ocean world: 3 from 13.3 Myr, 1589 / 1601 / 298 K
- `detail-spiked-other-4`: seed 76 Tashaa, snowball world: 6 from 45.3 Myr, 1867 / 1658 / 1740 K
- `detail-spiked-other-4`: seed 83 Modos, carbon dioxide world: 2 from 205 Myr, 906 / 1585 / 906 K
- `detail-spiked-other-4`: seed 87 Hanon, barren world: 13 from 179 Myr, 214 / 239 / 214 K
- `detail-spiked-other-4`: seed 95 Sua, lava world: 1 from 100 Myr, 1199 / 53410 / 937 K
- `detail-spiked-other-4`: seed 104 Morax, barren world: 1 from 274 Myr, 483 / 1175 / 477 K
- `detail-spiked-other-4`: seed 107 Arvem, steam world: 1 from 100 Myr, 2164 / 6984 / 2195 K
- `detail-spiked-other-4`: seed 107 Has, steam world: 1 from 100 Myr, 3054 / 5357 / 3055 K
- `detail-spiked-other-4`: seed 107 Kedom, steam world: 1 from 100 Myr, 2453 / 3640 / 2463 K
- `detail-spiked-other-4`: seed 107 Keshais, steam world: 1 from 100 Myr, 2065 / 3980 / 2088 K
- `detail-spiked-other-4`: seed 107 Tadol, steam world: 1 from 100 Myr, 2087 / 5773 / 2091 K
- `detail-spiked-other-4`: seed 107 Tar, steam world: 1 from 100 Myr, 2818 / 3358 / 2847 K
- `detail-spiked-other-4`: seed 107 Tatum, steam world: 1 from 100 Myr, 2397 / 8280 / 2402 K
- `detail-spiked-other-4`: seed 116 Noran, desert world: 3 from 17.0 Myr, 265 / 290 / 272 K
- `detail-spiked-other-4`: seed 116 Zeshal, snowball world: 1 from 1655 Myr, 190 / 150 / 191 K
- `detail-spiked-other-4`: seed 121 Armia, steam world: 1 from 77.7 Myr, 1979 / 5860 / 2641 K
- `detail-spiked-other-4`: seed 121 Arrath, steam world: 1 from 100 Myr, 2883 / 7715 / 5236 K
- `detail-spiked-other-4`: seed 121 Eldoth, steam world: 1 from 62.3 Myr, 2072 / 3604 / 3051 K
- `detail-spiked-other-4`: seed 121 Ketul, steam world: 1 from 87.5 Myr, 2594 / 5326 / 3010 K
- `detail-spiked-other-4`: seed 121 Molir, steam world: 1 from 39.5 Myr, 3042 / 3447 / 3259 K
- `detail-spiked-other-4`: seed 121 Ritur, steam world: 2 from 15.4 Myr, 628 / 615 / 967 K
- `detail-spiked-other-4`: seed 121 Rix, steam world: 1 from 94.0 Myr, 2310 / 3052 / 2355 K
- `detail-spiked-other-4`: seed 121 Sumil, steam world: 1 from 100 Myr, 2174 / 4092 / 2223 K
- `detail-spiked-other-4`: seed 121 Tamiis, steam world: 1 from 53.7 Myr, 1977 / 3342 / 3287 K
- `detail-spiked-other-4`: seed 121 Vinoon, steam world: 2 from 15.4 Myr, 818 / 800 / 1210 K
- `detail-spiked-other-4`: seed 125 Armia, barren world: 4 from 319 Myr, 778 / 796 / 775 K
- `detail-spiked-other-4`: seed 125 Ridom, barren world: 4 from 319 Myr, 836 / 851 / 833 K
- `detail-spiked-other-4`: seed 126 Armion, carbon dioxide world: 3 from 17.8 Myr, 2332 / 2352 / 2341 K
- `detail-spiked-other-4`: seed 126 Nonol, desert world: 1 from 93.1 Myr, 559 / 546 / 1400 K
- `detail-spiked-other-4`: seed 126 Sunox, steam world: 1 from 100 Myr, 2240 / 4499 / 2251 K
- `detail-spiked-other-4`: seed 126 Tais, desert world: 2 from 100 Myr, 2342 / 8337 / 2351 K
- `detail-spiked-other-4`: seed 126 Zenor, steam world: 3 from 15.8 Myr, 2107 / 2148 / 2025 K
- `detail-spiked-other-4`: seed 127 Sulir, carbon dioxide world: 22 from 100 Myr, 1627 / 12294 / 951 K
- `detail-spiked-other-4`: seed 130 Rishax, ice world: 2 from 165 Myr, 2597 / 2106 / 2180 K
- `detail-spiked-other-4`: seed 137 Halix, barren world: 2 from 15.4 Myr, 791 / 778 / 793 K
- `detail-spiked-other-4`: seed 139 Virath, snowball world: 2 from 562 Myr, 272 / 238 / 269 K
- `detail-spiked-other-4`: seed 143 Sulith, snowball world: 18 from 13.8 Myr, 235 / 2248 / 2180 K
- `detail-spiked-other-4`: seed 146 Zemix, barren world: 2 from 205 Myr, 730 / 1406 / 730 K
- `detail-spiked-other-4`: seed 151 Kenol, snowball world: 1 from 93.4 Myr, 304 / 3501 / 1303 K
- `detail-spiked-other-4`: seed 151 Olnom, barren world: 1 from 34.0 Myr, 421 / 767 / 414 K
- `detail-spiked-other-4`: seed 151 Rilix, oxygen world: 1 from 16.4 Myr, 1937 / 5951 / 5302 K
- `detail-spiked-other-4`: seed 151 Vinois, oxygen world: 2 from 11.2 Myr, 1674 / 3986 / 3480 K
- `detail-spiked-other-4`: seed 157 Nover, barren world: 1 from 11.7 Myr, 1955 / 3372 / 3361 K
- `detail-spiked-other-4`: seed 161 Suveth, oxygen world: 1 from 24.7 Myr, 1994 / 8987 / 5172 K
- `detail-spiked-other-4`: seed 162 Halis, barren world: 1 from 750 Myr, 465 / 453 / 467 K
- `detail-spiked-other-4`: seed 162 Hamiis, barren world: 22 from 237 Myr, 462 / 449 / 462 K
- `detail-spiked-other-4`: seed 162 Viven, barren world: 38 from 34.0 Myr, 454 / 443 / 457 K
- `detail-spiked-other-4`: seed 172 Tashax, ice world: 14 from 649 Myr, 169 / 111 / 168 K
- `detail-spiked-other-4`: seed 180 Halir, barren world: 1 from 1241 Myr, 2024 / 2082 / 300 K
- `detail-spiked-other-4`: seed 181 Haver, steam world: 1 from 59.2 Myr, 2401 / 3284 / 3239 K
- `detail-spiked-other-4`: seed 181 Motua, steam world: 1 from 100 Myr, 1996 / 3726 / 3566 K
- `detail-spiked-other-4`: seed 181 Nol, carbon dioxide world: 1 from 25.4 Myr, 1885 / 3811 / 2100 K
- `detail-spiked-other-4`: seed 181 Sutun, carbon dioxide world: 1 from 31.0 Myr, 2308 / 3660 / 2621 K
- `detail-spiked-other-4`: seed 181 Tadois, lava world: 3 from 62.6 Myr, 1713 / 11256 / 1709 K
- `detail-spiked-other-4`: seed 181 Taran, steam world: 2 from 93.1 Myr, 3081 / 3070 / 12921 K
- `detail-spiked-other-4`: seed 181 Viraa, steam world: 1 from 78.2 Myr, 2361 / 5833 / 5611 K
- `detail-spiked-other-4`: seed 181 Zenos, steam world: 1 from 100 Myr, 1705 / 5497 / 2479 K
- `detail-spiked-other-4`: seed 185 Elsham, desert world: 1 from 24.7 Myr, 157 / 2673 / 2159 K
- `detail-spiked-other-4`: seed 185 Hatum, living world: 1 from 23.2 Myr, 308 / 2974 / 2638 K
- `detail-spiked-other-4`: seed 185 Norath, desert world: 3 from 15.7 Myr, 1596 / 3253 / 2967 K
- `detail-spiked-other-4`: seed 185 Suth, ice world: 1 from 36.9 Myr, 141 / 3320 / 1346 K
- `detail-spiked-other-4`: seed 185 Vitus, oxygen world: 1 from 24.3 Myr, 325 / 4067 / 2731 K
- `detail-spiked-other-4`: seed 191 Keras, steam world: 1 from 44.4 Myr, 2789 / 7447 / 6419 K
- `detail-spiked-other-4`: seed 191 Nomix, snowball world: 39 from 2645 Myr, 207 / 335 / 206 K
- `detail-spiked-other-4`: seed 191 Vivex, barren world: 3 from 21.4 Myr, 2159 / 4247 / 2294 K
- `detail-spiked-other-4`: seed 191 Zevex, carbon dioxide world: 1 from 26.9 Myr, 1876 / 5851 / 3552 K
- `detail-spiked-other-4`: seed 193 Eldoa, barren world: 5 from 124 Myr, 474 / 460 / 473 K
- `detail-spiked-other-4`: seed 193 Halis, desert world: 41 from 11.5 Myr, 471 / 457 / 471 K
- `detail-spiked-other-4`: seed 193 Olx, lava world: 6 from 154 Myr, 969 / 1641 / 970 K
- `detail-spiked-other-4`: seed 194 Ellir, barren world: 1 from 14.7 Myr, 1059 / 5353 / 909 K

Unconverged: the systems in which each solver (`SOLVERS` in `src/solve.ts`) ran out of rounds before its tolerance in what they rest on while they were laid, at detail 1 for every system and at details 1, 2, 4 for the first 200. A result taken from a store carries the solvers that missed in it, so a system counts once however often it reads one. The count is a record: no answer reads it.

| Solver | detail 1, 1 500 systems | detail 1, first 200 | detail 2, first 200 | detail 4, first 200 |
| --- | ---: | ---: | ---: | ---: |
| `rounds` | 63 | 9 | 11 | 12 |
| `laying` | 0 | 0 | 0 | 0 |
| `width` | 447 | 55 | 55 | 55 |
| `walk-width` | 0 | 0 | 0 | 0 |
| `crossing` | 0 | 0 | 0 | 0 |
| `event` | 7 | 2 | 1 | 1 |
| `settle` | 121 | 15 | 16 | 16 |
| `sending` | 0 | 0 | 0 | 0 |
| `root` | 0 | 0 | 0 | 0 |
| `relax` | 0 | 0 | 0 | 0 |
| `stirring` | 0 | 0 | 0 | 0 |
| `sharing` | 295 | 40 | 38 | 41 |
| `cold-trap` | 369 | 43 | 48 | 48 |
| `rime` | 396 | 47 | 48 | 49 |
| `rise` | 68 | 5 | 7 | 7 |
| `reach` | 0 | 0 | 0 | 0 |
| `loss-heat` | 55 | 6 | 7 | 7 |
| `orbit` | 0 | 0 | 0 | 0 |
| `vapor-heat` | 0 | 0 | 0 | 0 |
| `frost` | 1 | 0 | 0 | 0 |
| `peak` | 0 | 0 | 0 | 0 |
| `ice-sending` | 1 | 0 | 0 | 0 |
| `shooting` | 0 | 0 | 0 | 0 |
