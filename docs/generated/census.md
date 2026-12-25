Made by `pnpm census` from `packages/nature/src` b7d79c80bc5b95e7, by the rows of `packages/nature/census` 0460e6e80b70cab2: 1500 systems of the set first (seeds 1 and up) in the process layout.

| Row | Number | Of | What is counted |
| --- | ---: | ---: | --- |
| `systems` | 1 500 |  | Systems made, each read at its own age. |
| `systems-sea` | 406 | 1 500 `systems` | Systems that hold a body counted in `sea`. |
| `bodies` | 23 491 |  | Bodies of those systems, stars, brown dwarfs and remnants among them. |
| `gas` | 2 323 | 23 491 `bodies` | Bodies with iron, rock or ice in them whose gas from the disk presses on what lies under it with 1000 bar or more: gas giants, ice giants and gas dwarfs, hot or not. |
| `solid` | 19 011 | 23 491 `bodies` | Bodies with iron, rock or ice in them that are not in `gas`: planets, moons and lumps. |
| `moons` | 7 355 | 19 011 `solid` | Solid bodies that circle a body with iron, rock or ice in it. |
| `sea` | 567 | 19 011 `solid` | Solid bodies with open water now: those whose class is ocean, sea, eyeball or living world. |
| `ocean` | 449 | 567 `sea` | Those whose class is ocean world. |
| `eyeball` | 103 | 567 `sea` | Those whose class is eyeball world. |
| `sea-m` | 451 | 567 `sea` | Bodies in `sea` that go round a star, brown dwarf or remnant under 3900 K, themselves or with their planet. |
| `sea-k` | 58 | 567 `sea` | Bodies in `sea` that go round a star, brown dwarf or remnant from 3900 to 5300 K, themselves or with their planet. |
| `sea-g` | 25 | 567 `sea` | Bodies in `sea` that go round a star, brown dwarf or remnant from 5300 to 6000 K, themselves or with their planet. |
| `sea-f` | 26 | 567 `sea` | Bodies in `sea` that go round a star, brown dwarf or remnant from 6000 to 7500 K, themselves or with their planet. |
| `sea-hotter` | 7 | 567 `sea` | Bodies in `sea` that go round a star, brown dwarf or remnant of 7500 K or more, themselves or with their planet. |
| `frozen-sea` | 15 | 19 011 `solid` | Solid bodies whose class is frozen sea world. |
| `snowball` | 130 | 19 011 `solid` | Solid bodies whose class is snowball world. |
| `steam` | 2 308 | 19 011 `solid` | Solid bodies whose class is steam world, steam body or steam lump. |
| `steam-m` | 1 060 | 2 308 `steam` | Bodies in `steam` that go round a star, brown dwarf or remnant under 3900 K, themselves or with their planet. |
| `steam-k` | 518 | 2 308 `steam` | Bodies in `steam` that go round a star, brown dwarf or remnant from 3900 to 5300 K, themselves or with their planet. |
| `steam-g` | 177 | 2 308 `steam` | Bodies in `steam` that go round a star, brown dwarf or remnant from 5300 to 6000 K, themselves or with their planet. |
| `steam-f` | 310 | 2 308 `steam` | Bodies in `steam` that go round a star, brown dwarf or remnant from 6000 to 7500 K, themselves or with their planet. |
| `steam-hotter` | 243 | 2 308 `steam` | Bodies in `steam` that go round a star, brown dwarf or remnant of 7500 K or more, themselves or with their planet. |
| `steam-bar` | 2 281 | 2 308 `steam` | Bodies in `steam` under more than 1 bar of air. |
| `steam-mantle` | 60 | 2 281 `steam-bar` | Those within 1 K of the ground over a mantle of 2000 K (`rockHeatAt`) at the pressure of their air. |
| `steam-unwalked` | 1 966 | 2 281 `steam-bar` | Those whose climate is not followed through a past. |
| `veiled` | 586 | 19 011 `solid` | Solid bodies under more than 10 atmospheres of air whose class is named by the gas that leads it by mass, or is veiled world. |
| `lava` | 339 | 19 011 `solid` | Solid bodies whose class is lava world, lava body or lava lump. |
| `ice` | 8 547 | 19 011 `solid` | Solid bodies whose class is ice world, ice body or ice lump. |
| `desert` | 369 | 19 011 `solid` | Solid bodies whose class is desert world, desert body or desert lump. |
| `barren` | 6 150 | 19 011 `solid` | Solid bodies whose class is barren world, barren body or barren lump. |
| `molten-some` | 2 501 | 19 011 `solid` | Solid bodies with some of their ground molten (`moltenOf` over 0). |
| `molten-half` | 2 137 | 19 011 `solid` | Solid bodies with half of their ground molten or more. |
| `oxygen-0.2` | 160 | 19 011 `solid` | Solid bodies under more than 0.2 bar of oxygen. |
| `oxygen-1` | 147 | 19 011 `solid` | Solid bodies under more than 1 bar of oxygen. |
| `oxygen-10` | 123 | 19 011 `solid` | Solid bodies under more than 10 bar of oxygen. |
| `oxygen-100` | 108 | 19 011 `solid` | Solid bodies under more than 100 bar of oxygen. |
| `oxygen-1000` | 77 | 19 011 `solid` | Solid bodies under more than 1000 bar of oxygen. |
| `oxygen-10000` | 10 | 19 011 `solid` | Solid bodies under more than 10000 bar of oxygen. |
| `oxygen-0.2-sea` | 4 | 160 `oxygen-0.2` | Those that are in `sea`. |
| `methane-1` | 313 | 19 011 `solid` | Solid bodies whose rock gave gas that reduces, holding more than 1 in a million of methane by mole, from their rock and the life in it. |
| `methane-10` | 285 | 19 011 `solid` | Solid bodies whose rock gave gas that reduces, holding more than 10 in a million of methane by mole, from their rock and the life in it. |
| `dioxide-0.1` | 1 238 | 19 011 `solid` | Solid bodies under more than 0.1 bar of carbon dioxide. |
| `capped` | 82 | 19 011 `solid` | Solid bodies whose cap of carbon dioxide covers the coldest tenth of them (`CAPPED`) over a cage of clathrate, so what it cannot hold there sinks. |
| `thin` | 13 464 | 19 011 `solid` | Solid bodies under less than 10 mbar of air. |
| `thin-100m` | 7 082 | 13 464 `thin` | Those with more than 100 m of water outside their rock, laid over them as ice of 917 kg/m³. |
| `thin-100m-iced` | 6 977 | 7 082 `thin-100m` | Those of them with ice over 0.95 of their face or more. |
| `thin-100m-warm` | 47 | 7 082 `thin-100m` | Those of them whose warmest band is over 273.15 K in the mean of the year. |
| `thin-1km` | 7 010 | 13 464 `thin` | Those with more than 1 km of water outside their rock, laid over them as ice of 917 kg/m³. |
| `thin-1km-iced` | 6 953 | 7 010 `thin-1km` | Those of them with ice over 0.95 of their face or more. |
| `thin-1km-warm` | 17 | 7 010 `thin-1km` | Those of them whose warmest band is over 273.15 K in the mean of the year. |
| `thin-10km` | 6 457 | 13 464 `thin` | Those with more than 10 km of water outside their rock, laid over them as ice of 917 kg/m³. |
| `thin-10km-iced` | 6 445 | 6 457 `thin-10km` | Those of them with ice over 0.95 of their face or more. |
| `thin-10km-warm` | 3 | 6 457 `thin-10km` | Those of them whose warmest band is over 273.15 K in the mean of the year. |
| `walked` | 4 105 | 19 011 `solid` | Solid bodies whose climate is followed through a past of one step or more; that of the others is found at the age read alone. |
| `zone` | 537 | 19 011 `solid` | Solid bodies of 0.1 to 10 Earths with 10^-5 of their mass or more as water outside their rock, between the runaway greenhouse for their mass and the maximum greenhouse of Kopparapu and others (2014) of a star on the main sequence of 2600 to 7200 K. |
| `zone-open` | 174 | 537 `zone` | Those with 10 mbar of air or more and open water, below 330 K. |
| `zone-hot` | 138 | 537 `zone` | Those with 10 mbar of air or more at 330 K or more. |
| `zone-cycling` | 0 | 537 `zone` | Those with 10 mbar of air or more and no open water, below 330 K, whose last step of the past takes turns between frozen and open. |
| `zone-frozen` | 92 | 537 `zone` | Those with 10 mbar of air or more and no open water, below 330 K, that do not cycle. |
| `zone-thin` | 133 | 537 `zone` | Those under less than 10 mbar of air. |
| `braked` | 7 155 | 19 011 `solid` | Solid bodies that circle a star, brown dwarf or remnant and whose spin it has braked to a whole or half number of turns an orbit. |
| `braked-1` | 6 966 | 7 155 `braked` | Those that turn once an orbit. |
| `braked-3:2` | 162 | 7 155 `braked` | Those that turn three times in two orbits. |
| `living` | 100 | 19 011 `solid` | Solid bodies alive at their age. |
| `living-m` | 87 | 100 `living` | Bodies in `living` that go round a star, brown dwarf or remnant under 3900 K, themselves or with their planet. |
| `living-k` | 8 | 100 `living` | Bodies in `living` that go round a star, brown dwarf or remnant from 3900 to 5300 K, themselves or with their planet. |
| `living-g` | 0 | 100 `living` | Bodies in `living` that go round a star, brown dwarf or remnant from 5300 to 6000 K, themselves or with their planet. |
| `living-f` | 4 | 100 `living` | Bodies in `living` that go round a star, brown dwarf or remnant from 6000 to 7500 K, themselves or with their planet. |
| `living-hotter` | 1 | 100 `living` | Bodies in `living` that go round a star, brown dwarf or remnant of 7500 K or more, themselves or with their planet. |
| `living-methane-10` | 19 | 100 `living` | Those holding more than 10 in a million of methane by mole. |
| `living-methane-100` | 19 | 100 `living` | Those holding more than 100 in a million of methane by mole, the least of the Archean. |
| `living-haze-due` | 4 | 19 `living-methane-100` | Those whose methane is at least a tenth of their carbon dioxide by mole, where haze would form; haze is not made. |
| `living-oxygen` | 0 | 100 `living` | Those whose oxygen is over 10^-5 of the Earth's now, 0.2095 by mole, from life or not. |
| `living-oxygenic` | 2 | 100 `living` | Those whose life makes oxygen at their age. |
| `living-oxygenic-risen` | 0 | 2 `living-oxygenic` | Those whose oxygen is over 10^-5 of the Earth's now. |
| `living-ever` | 121 | 19 011 `solid` | Solid bodies in which life began at least once. |
| `living-again` | 37 | 121 `living-ever` | Those in which it began again after an end. |
| `living-ended-dry` | 12 | 121 `living-ever` | Those not alive at their age whose life last ended as their sea dried away. |
| `living-ended-hot` | 2 | 121 `living-ever` | Those not alive at their age whose life last ended as their coldest band passed 395 K. |
| `window` | 218 | 19 011 `solid` | Solid bodies whose window to life was ever open, by the surface or by vents. |
| `window-surface` | 0 | 218 `window` | Those open by the surface alone. |
| `window-vents` | 206 | 218 `window` | Those open by vents alone. |
| `window-both` | 12 | 218 `window` | Those open by both, at one time or another. |
| `habitable-lifeless` | 43 | 19 011 `solid` | Solid bodies with a billion years or more open to life under 395 K in which life never began. |
| `stars` | 1 985 | 23 491 `bodies` | Bodies born as stars of 0.075 Suns or more, remnants among them. |
| `stars-poor` | 433 | 1 985 `stars` | Those with [Fe/H] under −0.2, the iron of the cloud of their system. |
| `stars-rich` | 210 | 1 985 `stars` | Those with [Fe/H] of +0.2 or more. |
| `stars-white` | 121 | 1 985 `stars` | Those whose class is white dwarf. |
| `stars-giant` | 31 | 1 985 `stars` | Those whose class is a giant of any shade, supergiants and subgiants not among them. |
| `stars-subgiant` | 13 | 1 985 `stars` | Those whose class is a subgiant of any shade. |
| `stars-prime` | 1 702 | 1 985 `stars` | Those in their prime, on the main sequence. |
| `suns` | 237 | 1 702 `stars-prime` | Those of 0.8 to 1.25 Suns. |
| `suns-giant` | 28 | 237 `suns` | Those with a body of M sin i under 13 Jupiters inside 2.5 AU that moves them by more than 20 m/s along the sight. |
| `suns-hot` | 21 | 237 `suns` | Those with a body of M sin i from 0.1 to 13 Jupiters on an orbit shorter than 10 days. |
| `suns-poor` | 124 | 237 `suns` | Those with [Fe/H] from −0.5 to 0. |
| `suns-rich` | 20 | 237 `suns` | Those with [Fe/H] from +0.25 to +0.5. |
| `suns-fischer` | 18 | 237 `suns` | Those with a body of M sin i under 13 Jupiters on an orbit shorter than 4 years that moves them by more than 30 m/s along the sight. |
| `suns-fischer-poor` | 7 | 18 `suns-fischer` | Those with [Fe/H] from −0.5 to 0. |
| `suns-fischer-rich` | 1 | 18 `suns-fischer` | Those with [Fe/H] from +0.25 to +0.5. |
| `stars-light` | 568 | 1 702 `stars-prime` | Those of 0.2 to 0.6 Suns. |
| `stars-light-giant` | 14 | 568 `stars-light` | Those with a body of M sin i under 13 Jupiters inside 2.5 AU that moves them by more than 20 m/s along the sight. |
| `stars-heavy` | 6 | 1 985 `stars` | Those of 1.3 to 2.0 Suns whose class is a subgiant. |
| `stars-heavy-giant` | 1 | 6 `stars-heavy` | Those with a body of M sin i under 13 Jupiters inside 2.5 AU that moves them by more than 20 m/s along the sight. |
| `stars-surveyed` | 918 | 1 702 `stars-prime` | Those of 0.2 to 5 Suns with no other star giving a hundredth of their light or more 0.02 to 3 arcseconds from them on the sky at 45.2 parsecs. |
| `stars-surveyed-weighed` | 2424.7 | 918 `stars-surveyed` | Those weighed each by their mass over 1.75 Suns to the power −0.85, as equation 7 of Nielsen and others (2019) weighs brown dwarfs by the mass of their star. |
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
| `lenses` | 816 | 1 702 `stars-prime` | Those of 0.1 to 1.1 Suns with no body of 0.03 of their mass or more, or that they are 0.03 of, at a separation on the sky of 0.1 to 10 times 8.1 AU times their mass in Suns. |
| `planets` | 13 789 | 23 491 `bodies` | Bodies with iron, rock or ice in them under 13 Jupiters that circle a star, brown dwarf or remnant. |
| `imaged` | 0 | 13 789 `planets` | Planets of 5 to 13 Jupiters from 10 to 100 AU around a star in `stars-imaging`, each counted. |
| `dwarfs` | 24 | 23 491 `bodies` | Bodies of 13 to 80 Jupiters from 10 to 100 AU around a star in `stars-surveyed`, born as a star or in the disk, each counted. |
| `giants` | 305 | 23 491 `bodies` | Bodies but stars of 0.075 Suns or more around a star, brown dwarf or remnant, of M sin i from 30 to 6000 Earths. |
| `giants-stretch-0` | 261 | 305 `giants` | Those with a stretch from 0 to 0.1. |
| `giants-stretch-0.1` | 22 | 305 `giants` | Those with a stretch from 0.1 to 0.3. |
| `giants-stretch-0.3` | 7 | 305 `giants` | Those with a stretch from 0.3 to 0.5. |
| `giants-stretch-0.5` | 15 | 305 `giants` | Those with a stretch from 0.5 to 1. |
| `giants-sun` | 71 | 305 `giants` | Those that circle a star in `suns`. |
| `giants-sun-0.03` | 23 | 71 `giants-sun` | Those from 0.03 to 0.105 AU. |
| `giants-sun-0.1` | 6 | 71 `giants-sun` | Those from 0.105 to 0.37 AU. |
| `giants-sun-0.4` | 5 | 71 `giants-sun` | Those from 0.37 to 1.3 AU. |
| `giants-sun-1.3` | 10 | 71 `giants-sun` | Those from 1.3 to 4.6 AU. |
| `giants-sun-4.6` | 8 | 71 `giants-sun` | Those from 4.6 to 16 AU. |
| `giants-sun-16` | 3 | 71 `giants-sun` | Those from 16 to 30 AU. |
| `small-fgk` | 990 | 13 789 `planets` | Planets of 1 to 4 Earth radii on orbits of 0.5 to 128 days around a star in `fgk`. |
| `small-fgk-1-0.5` | 191 | 990 `small-fgk` | Those of 1 to 2 Earth radii on orbits of 0.5 to 8 days. |
| `small-fgk-1-8` | 194 | 990 `small-fgk` | Those of 1 to 2 Earth radii on orbits of 8 to 32 days. |
| `small-fgk-1-32` | 173 | 990 `small-fgk` | Those of 1 to 2 Earth radii on orbits of 32 to 128 days. |
| `small-fgk-2-0.5` | 260 | 990 `small-fgk` | Those of 2 to 4 Earth radii on orbits of 0.5 to 8 days. |
| `small-fgk-2-8` | 104 | 990 `small-fgk` | Those of 2 to 4 Earth radii on orbits of 8 to 32 days. |
| `small-fgk-2-32` | 68 | 990 `small-fgk` | Those of 2 to 4 Earth radii on orbits of 32 to 128 days. |
| `hab-zone` | 26 | 13 789 `planets` | Planets of 0.5 to 1.5 Earth radii around a star in `hab` whose light at their half-axis lies between the runaway greenhouse of an Earth and the maximum greenhouse of Kopparapu and others (2014). |
| `hab-zone-alone` | 13 | 26 `hab-zone` | Those whose star has no other star. |
| `lenses-cold` | 37 | 13 789 `planets` | Planets around a star in `lenses` of 5·10^-5 to 0.03 of its mass whose separation on the sky over 8.1 AU times its mass in Suns, the separation of Suzuki and others (2016), is from 0.3 to 5. |
| `pairs` | 2 637 | 13 789 `planets` | Planets of 1 Earth radius or more on orbits shorter than 100 days with another such planet next inside them around their star: each pair counted by its outer planet. |
| `pairs-hill-10` | 11 | 2 637 `pairs` | Those whose orbits lie under 10 mutual Hill radii apart. |
| `pairs-hill-20` | 772 | 2 637 `pairs` | Those whose orbits lie 10 to 20 mutual Hill radii apart. |
| `pairs-hill-wide` | 1 854 | 2 637 `pairs` | Those whose orbits lie 20 or more mutual Hill radii apart. |
| `pairs-like` | 1 858 | 2 637 `pairs` | Those whose outer planet is under 1.14 times as wide as the inner one. |
| `pairs-larger` | 1 458 | 2 637 `pairs` | Those whose outer planet is the larger. |
| `inner-many` | 3 587 | 13 789 `planets` | Planets of 1 Earth radius or more on orbits shorter than 100 days with another such planet around their star. |
| `inner-many-round` | 3 086 | 3 587 `inner-many` | Those with a stretch under 0.05. |
| `inner-many-stretched` | 183 | 3 587 `inner-many` | Those with a stretch of 0.1 or more. |
| `rocky` | 218 | 13 789 `planets` | Planets of 0.5 to 10 Earths under 2 Earth radii with no gas from the disk and under 0.05 of ice around a star in its prime of 4500 to 6500 K. |
| `rocky-poor` | 1 | 218 `rocky` | Those whose iron is under 0.25 of their iron and rock. |
| `rocky-rich` | 0 | 218 `rocky` | Those whose iron is of 0.40 or more of their iron and rock. |
| `rocky-below` | 0 | 218 `rocky` | Those whose iron share is under that of the solids of their cloud by more than 0.05 inside the sulfur line. |
| `rocky-own` | 216 | 218 `rocky` | Those whose iron share is within 0.05 of that of the solids of their cloud inside the sulfur line. |
| `rocky-above` | 2 | 218 `rocky` | Those whose iron share is over that of the solids of their cloud by 0.05 or more inside the sulfur line. |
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
| 0.1 to 0.18 | 202 | 70 |
| 0.18 to 0.32 | 204 | 127 |
| 0.32 to 0.56 | 186 | 135 |
| 0.56 to 0.8 | 118 | 108 |
| 0.8 to 1 | 70 | 63 |
| 1 to 1.25 | 89 | 73 |
| 1.25 to 1.6 | 97 | 71 |
| 1.6 to 2 | 72 | 49 |

S_bin as Moe and Kratter (2021) define it: the share of hosts with a companion of at least 0.075 Suns in a range over that share of the stars of their masses, each bin of mass weighed by its hosts, with the Poisson error of the hosts. Within 32 AU the range is of the half-axis, as radial velocities find it; from 32 to 320 AU of the separation on the sky, as imaging finds it, and of companions in their prime only. Beside it the measured S_bin.

| Range (AU) | By | Stars with one | Hosts with one | Hosts with one if as the stars | S_bin | Measured |
| --- | --- | ---: | ---: | ---: | ---: | --- |
| 0 to 1 | half-axis | 60 | 0 | 44.63 | 0.00 ± 0.02 | 0, their model |
| 1 to 3.2 | half-axis | 46 | 10 | 32.09 | 0.31 ± 0.10 | under 0.07 |
| 3.2 to 10 | half-axis | 52 | 25 | 35.60 | 0.70 ± 0.14 | 0.14 (0.06 to 0.25) |
| 10 to 32 | half-axis | 51 | 30 | 35.57 | 0.84 ± 0.15 | 0.29 (0.19 to 0.48) |
| 32 to 100 | sky | 40 | 33 | 31.26 | 1.06 ± 0.18 | 0.62 (0.39 to 0.85) |
| 100 to 320 | sky | 27 | 22 | 20.60 | 1.07 ± 0.23 | 0.87 (0.65 to 1.09) |

Tracks: the planets in gas under 0.3 Jupiters, whose heat from inside is read from the table of tracks of cooling (`GAS_COOLINGS` in `src/coolings.ts`), and those of them past where it was made. Each of these reads the value the table has at its edge.

| Planets | Number |
| --- | ---: |
| read from the table | 1 999 |
| lighter than its lightest | 0 |
| next to a share of gas at which the full track finds no width | 1 |

Flaws: solid bodies whose parts disagree with each other by `flawsOf`, the flaws `pnpm consistency` finds, in each system above at its own age and in the first 1 000 made again at 0.03 billion years. A flaw fails the census, naming its seed, body and flaw, and no sheet is written, so each count of flawed bodies here is 0.

| Read at | Systems | Solid bodies | Flawed |
| --- | ---: | ---: | ---: |
| its own age | 1 500 | 19 011 | 0 |
| 0.03 billion years | 1 000 | 12 694 | 0 |

Detail: the solid bodies of the first 200 systems, each made again at details 2 and 4 right after detail 1, its answer at each read by the name of the body (issue #45). An answer that hangs on the length of a step is a fault of the model.

| Row | Number | Of | What is counted |
| --- | ---: | ---: | --- |
| `detail-bodies` | 2 474 |  | Solid bodies found by their name in their system at detail 1 and at 2. |
| `detail-lone` | 0 |  | Solid bodies found at detail 1 or at 2 but not at both. |
| `detail-heat` | 34 | 2 474 `detail-bodies` | Those whose heat differs by more than 5 K between detail 1 and 2. |
| `detail-class` | 8 | 2 474 `detail-bodies` | Those of another class at detail 2 than at 1. |
| `detail-life` | 1 | 2 474 `detail-bodies` | Those that hold life at detail 1 or at 2 but not at both. |
| `detail-oxygen` | 2 | 2 474 `detail-bodies` | Those whose oxygen differs by more than a factor of 2 between detail 1 and 2, less than 0.01 bar counting as that. |
| `detail-unsettled` | 20 | 2 474 `detail-bodies` | Those whose heat at detail 4 is more than 5 K from that at 2 and further from it than 0.5 of the gap between 1 and 2, or whose class at 4 is not that at 2, or that are not found at 4. |

Turns: the past each solid body of the first 200 systems keeps (`vent.past`), at each detail above, read step by step (issue #530). A body counts once in a row. Those of the turned rows and of the spikes for another cause are named below with the steps that put them there, the first shown with its neighbours. `docs/held.json` in `packages/nature` holds the counts of turns, of spikes for another cause and of issue #45 above; a count over the one held fails the census.

| Row | Number | What is counted |
| --- | ---: | --- |
| `detail-turned-1` | 0 | Bodies whose state of a step, laid, frozen through, flooded or open, differs from both its neighbours at two steps in a row, at detail 1. |
| `detail-spiked-other-1` | 91 | Bodies with a step after 10 million years more than 10 K from both its neighbours the same way, for another cause, at detail 1. |
| `detail-spiked-star-1` | 67 | Bodies with a step after 10 million years more than 10 K from both its neighbours the same way, where the light of the step stands more than a tenth from a neighbour's, at detail 1. |
| `detail-spiked-impact-1` | 22 | Bodies with a step after 10 million years more than 10 K from both its neighbours the same way, on the step where its record of impacts begins, at detail 1. |
| `detail-turned-2` | 1 | Bodies whose state of a step, laid, frozen through, flooded or open, differs from both its neighbours at two steps in a row, at detail 2. |
| `detail-spiked-other-2` | 107 | Bodies with a step after 10 million years more than 10 K from both its neighbours the same way, for another cause, at detail 2. |
| `detail-spiked-star-2` | 40 | Bodies with a step after 10 million years more than 10 K from both its neighbours the same way, where the light of the step stands more than a tenth from a neighbour's, at detail 2. |
| `detail-spiked-impact-2` | 30 | Bodies with a step after 10 million years more than 10 K from both its neighbours the same way, on the step where its record of impacts begins, at detail 2. |
| `detail-turned-4` | 1 | Bodies whose state of a step, laid, frozen through, flooded or open, differs from both its neighbours at two steps in a row, at detail 4. |
| `detail-spiked-other-4` | 106 | Bodies with a step after 10 million years more than 10 K from both its neighbours the same way, for another cause, at detail 4. |
| `detail-spiked-star-4` | 32 | Bodies with a step after 10 million years more than 10 K from both its neighbours the same way, where the light of the step stands more than a tenth from a neighbour's, at detail 4. |
| `detail-spiked-impact-4` | 29 | Bodies with a step after 10 million years more than 10 K from both its neighbours the same way, on the step where its record of impacts begins, at detail 4. |

- `detail-spiked-other-1`: seed 1 Keras, barren world: 1 from 1000 Myr, 325 / 1017 / 318 K
- `detail-spiked-other-1`: seed 1 Riran, barren world: 1 from 422 Myr, 1523 / 1603 / 1460 K
- `detail-spiked-other-1`: seed 1 Zenox, barren world: 1 from 48.2 Myr, 1467 / 334 / 347 K
- `detail-spiked-other-1`: seed 3 Haves, barren world: 1 from 1334 Myr, 1500 / 1549 / 1106 K
- `detail-spiked-other-1`: seed 5 Haveis, barren world: 1 from 108 Myr, 313 / 300 / 312 K
- `detail-spiked-other-1`: seed 12 Sushar, oxygen world: 1 from 7499 Myr, 1881 / 1825 / 1839 K
- `detail-spiked-other-1`: seed 13 Havex, desert world: 2 from 1616 Myr, 705 / 727 / 703 K
- `detail-spiked-other-1`: seed 17 Elral, barren world: 1 from 293 Myr, 193 / 232 / 193 K
- `detail-spiked-other-1`: seed 19 Ris, snowball world: 2 from 73.2 Myr, 270 / 322 / 248 K
- `detail-spiked-other-1`: seed 22 Nomith, barren world: 1 from 7499 Myr, 243 / 263 / 244 K
- `detail-spiked-other-1`: seed 28 Hashaa, barren world: 2 from 397 Myr, 1247 / 734 / 751 K
- `detail-spiked-other-1`: seed 29 Suraon, barren world: 1 from 562 Myr, 1603 / 1658 / 1209 K
- `detail-spiked-other-1`: seed 29 Tamion, barren world: 1 from 750 Myr, 272 / 898 / 273 K
- `detail-spiked-other-1`: seed 29 Zemim, barren world: 1 from 133 Myr, 1289 / 1301 / 1290 K
- `detail-spiked-other-1`: seed 34 Olvea, barren world: 2 from 11.5 Myr, 798 / 815 / 488 K
- `detail-spiked-other-1`: seed 37 Vishan, lava world: 1 from 237 Myr, 1093 / 1048 / 1062 K
- `detail-spiked-other-1`: seed 42 Ars, barren world: 1 from 383 Myr, 1047 / 1089 / 1058 K
- `detail-spiked-other-1`: seed 47 Hax, oxygen world: 2 from 1778 Myr, 1292 / 722 / 757 K
- `detail-spiked-other-1`: seed 49 Keshais, snowball world: 2 from 71.0 Myr, 331 / 295 / 493 K
- `detail-spiked-other-1`: seed 54 Kemia, barren world: 1 from 15.1 Myr, 1458 / 421 / 448 K
- `detail-spiked-other-1`: seed 54 Sur, barren world: 1 from 562 Myr, 273 / 914 / 266 K
- `detail-spiked-other-1`: seed 55 Arvem, barren world: 2 from 238 Myr, 690 / 605 / 691 K
- `detail-spiked-other-1`: seed 58 Ridoon, lava world: 1 from 178 Myr, 2009 / 1589 / 1602 K
- `detail-spiked-other-1`: seed 59 Riven, desert world: 1 from 750 Myr, 374 / 424 / 314 K
- `detail-spiked-other-1`: seed 62 Artux, carbon dioxide world: 2 from 412 Myr, 1782 / 1717 / 1734 K
- `detail-spiked-other-1`: seed 62 Eltul, oxygen world: 2 from 237 Myr, 762 / 751 / 789 K
- `detail-spiked-other-1`: seed 62 Suver, barren world: 1 from 100 Myr, 2185 / 547 / 1418 K
- `detail-spiked-other-1`: seed 62 Virais, carbon dioxide world: 1 from 25.7 Myr, 1405 / 1127 / 1138 K
- `detail-spiked-other-1`: seed 72 Kedom, desert world: 1 from 422 Myr, 576 / 558 / 582 K
- `detail-spiked-other-1`: seed 72 Modox, lava world: 3 from 422 Myr, 2457 / 2400 / 2865 K
- `detail-spiked-other-1`: seed 78 Armim, barren world: 2 from 1355 Myr, 2819 / 3889 / 1395 K
- `detail-spiked-other-1`: seed 81 Olmia, barren world: 1 from 178 Myr, 2949 / 435 / 1408 K
- `detail-spiked-other-1`: seed 83 Modos, barren world: 1 from 75.0 Myr, 2736 / 826 / 1509 K
- `detail-spiked-other-1`: seed 83 Surax, barren world: 1 from 75.0 Myr, 3041 / 569 / 1404 K
- `detail-spiked-other-1`: seed 89 Molir, barren world: 1 from 1000 Myr, 1605 / 1659 / 277 K
- `detail-spiked-other-1`: seed 89 Surar, barren world: 1 from 1334 Myr, 1601 / 1698 / 227 K
- `detail-spiked-other-1`: seed 89 Zemis, steam world: 1 from 1778 Myr, 1571 / 1608 / 1512 K
- `detail-spiked-other-1`: seed 89 Zeven, snowball world: 3 from 102 Myr, 288 / 390 / 269 K
- `detail-spiked-other-1`: seed 90 Moshas, barren world: 2 from 4566 Myr, 1587 / 318 / 982 K
- `detail-spiked-other-1`: seed 102 Zelith, barren world: 2 from 23.9 Myr, 752 / 725 / 753 K
- `detail-spiked-other-1`: seed 104 Morax, barren world: 1 from 562 Myr, 5056 / 474 / 1401 K
- `detail-spiked-other-1`: seed 104 Notuis, barren world: 1 from 18.9 Myr, 809 / 1597 / 596 K
- `detail-spiked-other-1`: seed 104 Olth, barren world: 1 from 562 Myr, 396 / 431 / 396 K
- `detail-spiked-other-1`: seed 110 Elmiis, desert world: 1 from 6686 Myr, 274 / 300 / 259 K
- `detail-spiked-other-1`: seed 116 Haral, barren world: 2 from 470 Myr, 1530 / 283 / 296 K
- `detail-spiked-other-1`: seed 116 Ola, barren world: 2 from 81.6 Myr, 1591 / 397 / 417 K
- `detail-spiked-other-1`: seed 116 Sushaa, barren world: 1 from 300 Myr, 1599 / 319 / 335 K
- `detail-spiked-other-1`: seed 117 Novex, barren world: 3 from 3020 Myr, 1612 / 1999 / 468 K
- `detail-spiked-other-1`: seed 117 Vishar, barren world: 1 from 3023 Myr, 381 / 1093 / 431 K
- `detail-spiked-other-1`: seed 121 Sumil, desert world: 2 from 15.4 Myr, 893 / 866 / 898 K
- `detail-spiked-other-1`: seed 125 Ridoon, barren world: 2 from 39.8 Myr, 2021 / 693 / 1404 K
- `detail-spiked-other-1`: seed 125 Vishan, barren world: 1 from 319 Myr, 808 / 824 / 805 K
- `detail-spiked-other-1`: seed 126 Hamin, lava world: 2 from 18.2 Myr, 1162 / 1079 / 1097 K
- `detail-spiked-other-1`: seed 126 Tais, barren world: 2 from 518 Myr, 2212 / 1696 / 2207 K
- `detail-spiked-other-1`: seed 127 Sulir, carbon dioxide world: 2 from 185 Myr, 979 / 1005 / 962 K
- `detail-spiked-other-1`: seed 130 Vimion, barren world: 2 from 35.0 Myr, 747 / 436 / 451 K
- `detail-spiked-other-1`: seed 140 Sumiis, barren world: 2 from 202 Myr, 1396 / 902 / 1374 K
- `detail-spiked-other-1`: seed 149 Vis, barren world: 1 from 1778 Myr, 236 / 303 / 286 K
- `detail-spiked-other-1`: seed 151 Arth, barren world: 1 from 5446 Myr, 572 / 219 / 231 K
- `detail-spiked-other-1`: seed 151 Haa, barren world: 1 from 48.9 Myr, 2218 / 594 / 1400 K
- `detail-spiked-other-1`: seed 151 Kenol, barren world: 1 from 133 Myr, 5220 / 708 / 1460 K
- `detail-spiked-other-1`: seed 151 Riis, carbon dioxide world: 2 from 1050 Myr, 1459 / 1445 / 1487 K
- `detail-spiked-other-1`: seed 151 Zedos, carbon dioxide world: 1 from 2371 Myr, 1622 / 301 / 1400 K
- `detail-spiked-other-1`: seed 151 Zenoon, barren world: 3 from 60.1 Myr, 1962 / 458 / 1400 K
- `detail-spiked-other-1`: seed 151 Zesham, barren world: 3 from 17.8 Myr, 3987 / 696 / 1417 K
- `detail-spiked-other-1`: seed 153 Sunois, oxygen world: 1 from 5916 Myr, 727 / 702 / 836 K
- `detail-spiked-other-1`: seed 161 Olnom, barren world: 1 from 750 Myr, 2880 / 383 / 1407 K
- `detail-spiked-other-1`: seed 171 Zedox, barren world: 1 from 42.2 Myr, 584 / 570 / 580 K
- `detail-spiked-other-1`: seed 172 Rishan, barren world: 1 from 7499 Myr, 1575 / 1638 / 607 K
- `detail-spiked-other-1`: seed 176 Rimith, barren world: 1 from 178 Myr, 393 / 1039 / 396 K
- `detail-spiked-other-1`: seed 176 Zel, barren world: 2 from 178 Myr, 3022 / 320 / 1401 K
- `detail-spiked-other-1`: seed 178 Elnon, barren world: 1 from 316 Myr, 1585 / 1688 / 270 K
- `detail-spiked-other-1`: seed 180 Halir, barren world: 1 from 1000 Myr, 2610 / 278 / 1402 K
- `detail-spiked-other-1`: seed 181 Tamion, lava world: 1 from 1000 Myr, 694 / 1531 / 1509 K
- `detail-spiked-other-1`: seed 181 Zenos, carbon dioxide world: 1 from 42.2 Myr, 733 / 715 / 763 K
- `detail-spiked-other-1`: seed 183 Vinor, barren world: 1 from 1000 Myr, 266 / 326 / 266 K
- `detail-spiked-other-1`: seed 185 Ketus, barren world: 1 from 47.4 Myr, 2244 / 363 / 1401 K
- `detail-spiked-other-1`: seed 185 Morax, barren world: 1 from 391 Myr, 1395 / 408 / 420 K
- `detail-spiked-other-1`: seed 185 Norath, carbon dioxide world: 1 from 237 Myr, 739 / 570 / 730 K
- `detail-spiked-other-1`: seed 185 Viras, barren world: 1 from 463 Myr, 2188 / 542 / 1401 K
- `detail-spiked-other-1`: seed 185 Zenos, carbon dioxide world: 1 from 750 Myr, 1402 / 871 / 893 K
- `detail-spiked-other-1`: seed 185 Zeveon, living world: 1 from 36.2 Myr, 242 / 280 / 253 K
- `detail-spiked-other-1`: seed 186 Armis, barren world: 2 from 100 Myr, 2745 / 322 / 1401 K
- `detail-spiked-other-1`: seed 191 Kemith, snowball world: 3 from 2792 Myr, 230 / 280 / 250 K
- `detail-spiked-other-1`: seed 191 Morar, carbon dioxide world: 1 from 422 Myr, 2372 / 570 / 1405 K
- `detail-spiked-other-1`: seed 191 Ridon, steam world: 1 from 75.0 Myr, 431 / 300 / 367 K
- `detail-spiked-other-1`: seed 191 Surath, oxygen world: 2 from 1000 Myr, 1875 / 1824 / 1835 K
- `detail-spiked-other-1`: seed 191 Sutul, barren world: 1 from 2371 Myr, 1976 / 306 / 1400 K
- `detail-spiked-other-1`: seed 194 Ellir, barren world: 1 from 2081 Myr, 3156 / 3232 / 766 K
- `detail-spiked-other-1`: seed 200 Ela, barren world: 1 from 41.0 Myr, 1473 / 288 / 300 K
- `detail-spiked-other-1`: seed 200 Via, barren world: 2 from 21.2 Myr, 1612 / 353 / 399 K
- `detail-turned-2`: seed 185 Sulin, snowball world: 1 from 11.4 Myr, laid+flooded+open / laid+flooded / laid+flooded+open / laid+flooded
- `detail-spiked-other-2`: seed 1 Keras, barren world: 1 from 866 Myr, 325 / 1029 / 328 K
- `detail-spiked-other-2`: seed 1 Zenox, barren world: 1 from 48.2 Myr, 1467 / 334 / 347 K
- `detail-spiked-other-2`: seed 3 Haves, barren world: 1 from 1334 Myr, 1500 / 1549 / 1531 K
- `detail-spiked-other-2`: seed 5 Haveis, barren world: 2 from 108 Myr, 313 / 300 / 318 K
- `detail-spiked-other-2`: seed 12 Harar, barren world: 1 from 11.5 Myr, 420 / 497 / 473 K
- `detail-spiked-other-2`: seed 12 Sushar, oxygen world: 1 from 6494 Myr, 1842 / 1808 / 1824 K
- `detail-spiked-other-2`: seed 13 Havex, desert world: 1 from 1617 Myr, 727 / 703 / 715 K
- `detail-spiked-other-2`: seed 15 Sumin, oxygen world: 1 from 4870 Myr, 1433 / 1473 / 1448 K
- `detail-spiked-other-2`: seed 17 Elral, barren world: 2 from 56.2 Myr, 226 / 247 / 218 K
- `detail-spiked-other-2`: seed 17 Nover, barren world: 2 from 178 Myr, 171 / 444 / 344 K
- `detail-spiked-other-2`: seed 19 Ris, snowball world: 2 from 73.2 Myr, 270 / 322 / 248 K
- `detail-spiked-other-2`: seed 28 Nomix, barren world: 2 from 1778 Myr, 1610 / 1598 / 1737 K
- `detail-spiked-other-2`: seed 29 Suraon, barren world: 2 from 487 Myr, 1608 / 1593 / 1628 K
- `detail-spiked-other-2`: seed 29 Tamion, barren world: 1 from 649 Myr, 272 / 888 / 273 K
- `detail-spiked-other-2`: seed 29 Zemim, barren world: 1 from 133 Myr, 1289 / 1301 / 1290 K
- `detail-spiked-other-2`: seed 34 Notux, barren world: 2 from 11.5 Myr, 2511 / 555 / 1405 K
- `detail-spiked-other-2`: seed 34 Olvea, barren world: 2 from 11.5 Myr, 798 / 815 / 485 K
- `detail-spiked-other-2`: seed 42 Ars, barren world: 1 from 383 Myr, 1047 / 1089 / 1058 K
- `detail-spiked-other-2`: seed 47 Hax, oxygen world: 2 from 1133 Myr, 1303 / 1322 / 1248 K
- `detail-spiked-other-2`: seed 48 Keshath, barren world: 2 from 1155 Myr, 1986 / 1975 / 1987 K
- `detail-spiked-other-2`: seed 49 Keshais, snowball world: 3 from 56.2 Myr, 1230 / 1242 / 1230 K
- `detail-spiked-other-2`: seed 52 Tadois, barren world: 1 from 750 Myr, 2159 / 356 / 1403 K
- `detail-spiked-other-2`: seed 54 Elvel, barren world: 2 from 487 Myr, 225 / 209 / 221 K
- `detail-spiked-other-2`: seed 54 Kemia, barren world: 1 from 15.1 Myr, 1458 / 421 / 448 K
- `detail-spiked-other-2`: seed 54 Sur, barren world: 1 from 487 Myr, 273 / 894 / 270 K
- `detail-spiked-other-2`: seed 55 Arvem, barren world: 1 from 238 Myr, 690 / 605 / 691 K
- `detail-spiked-other-2`: seed 59 Riven, desert world: 1 from 750 Myr, 409 / 425 / 400 K
- `detail-spiked-other-2`: seed 61 Rimia, barren world: 1 from 178 Myr, 319 / 401 / 314 K
- `detail-spiked-other-2`: seed 62 Artux, carbon dioxide world: 1 from 412 Myr, 1777 / 1716 / 1733 K
- `detail-spiked-other-2`: seed 62 Eltul, oxygen world: 1 from 274 Myr, 752 / 697 / 789 K
- `detail-spiked-other-2`: seed 62 Suver, barren world: 2 from 75.0 Myr, 2160 / 2175 / 547 K
- `detail-spiked-other-2`: seed 62 Virais, carbon dioxide world: 5 from 13.3 Myr, 1859 / 1821 / 1850 K
- `detail-spiked-other-2`: seed 72 Ellin, barren world: 1 from 11.5 Myr, 1722 / 393 / 1402 K
- `detail-spiked-other-2`: seed 72 Eltun, barren world: 2 from 487 Myr, 831 / 811 / 822 K
- `detail-spiked-other-2`: seed 72 Modox, lava world: 2 from 422 Myr, 2433 / 2400 / 2865 K
- `detail-spiked-other-2`: seed 72 Zeves, barren world: 1 from 365 Myr, 920 / 322 / 332 K
- `detail-spiked-other-2`: seed 76 Zel, snowball world: 2 from 294 Myr, 268 / 479 / 252 K
- `detail-spiked-other-2`: seed 78 Armim, barren world: 2 from 1355 Myr, 2819 / 3889 / 1395 K
- `detail-spiked-other-2`: seed 81 Olmia, barren world: 1 from 154 Myr, 2949 / 518 / 1408 K
- `detail-spiked-other-2`: seed 83 Modos, barren world: 1 from 64.9 Myr, 2736 / 844 / 1509 K
- `detail-spiked-other-2`: seed 83 Surax, barren world: 1 from 64.9 Myr, 3041 / 569 / 1404 K
- `detail-spiked-other-2`: seed 89 Molir, barren world: 1 from 1000 Myr, 1605 / 1658 / 1031 K
- `detail-spiked-other-2`: seed 89 Zemis, steam world: 1 from 1778 Myr, 1716 / 1808 / 1353 K
- `detail-spiked-other-2`: seed 89 Zeven, snowball world: 3 from 102 Myr, 288 / 390 / 269 K
- `detail-spiked-other-2`: seed 90 Moshas, barren world: 1 from 5623 Myr, 318 / 982 / 319 K
- `detail-spiked-other-2`: seed 102 Zelith, barren world: 2 from 23.7 Myr, 737 / 752 / 725 K
- `detail-spiked-other-2`: seed 104 Morax, barren world: 1 from 487 Myr, 5056 / 509 / 1401 K
- `detail-spiked-other-2`: seed 104 Moth, barren world: 1 from 23.7 Myr, 405 / 424 / 400 K
- `detail-spiked-other-2`: seed 104 Notuis, barren world: 1 from 18.9 Myr, 809 / 1600 / 595 K
- `detail-spiked-other-2`: seed 104 Olth, barren world: 1 from 20.5 Myr, 658 / 676 / 664 K
- `detail-spiked-other-2`: seed 110 Elmiis, desert world: 1 from 6686 Myr, 274 / 300 / 258 K
- `detail-spiked-other-2`: seed 116 Haral, barren world: 2 from 470 Myr, 1530 / 283 / 296 K
- `detail-spiked-other-2`: seed 116 Ola, barren world: 3 from 81.6 Myr, 1591 / 397 / 417 K
- `detail-spiked-other-2`: seed 116 Sushaa, barren world: 1 from 300 Myr, 1599 / 319 / 335 K
- `detail-spiked-other-2`: seed 116 Taraa, snowball world: 1 from 61.8 Myr, 334 / 269 / 337 K
- `detail-spiked-other-2`: seed 117 Novex, barren world: 3 from 3020 Myr, 1612 / 1999 / 468 K
- `detail-spiked-other-2`: seed 117 Vishar, barren world: 2 from 36.5 Myr, 2659 / 477 / 1402 K
- `detail-spiked-other-2`: seed 118 Noves, barren world: 1 from 64.9 Myr, 2444 / 389 / 1402 K
- `detail-spiked-other-2`: seed 121 Sumil, desert world: 2 from 15.4 Myr, 893 / 866 / 897 K
- `detail-spiked-other-2`: seed 125 Ridoon, barren world: 3 from 36.5 Myr, 2019 / 690 / 1404 K
- `detail-spiked-other-2`: seed 125 Vishan, barren world: 1 from 319 Myr, 808 / 824 / 805 K
- `detail-spiked-other-2`: seed 126 Hamin, lava world: 6 from 11.5 Myr, 1241 / 1206 / 1225 K
- `detail-spiked-other-2`: seed 126 Tais, barren world: 2 from 518 Myr, 2212 / 1696 / 2207 K
- `detail-spiked-other-2`: seed 127 Sulir, carbon dioxide world: 4 from 10.0 Myr, 2634 / 799 / 1449 K
- `detail-spiked-other-2`: seed 130 Vimion, barren world: 2 from 35.0 Myr, 747 / 436 / 451 K
- `detail-spiked-other-2`: seed 140 Sumiis, barren world: 2 from 202 Myr, 1396 / 902 / 1374 K
- `detail-spiked-other-2`: seed 144 Kelim, barren world: 1 from 866 Myr, 551 / 693 / 170 K
- `detail-spiked-other-2`: seed 149 Vis, barren world: 1 from 1778 Myr, 236 / 303 / 285 K
- `detail-spiked-other-2`: seed 151 Arth, barren world: 1 from 5446 Myr, 572 / 219 / 231 K
- `detail-spiked-other-2`: seed 151 Haa, barren world: 1 from 48.9 Myr, 2218 / 594 / 1400 K
- `detail-spiked-other-2`: seed 151 Hanor, carbon dioxide world: 2 from 2054 Myr, 2573 / 1810 / 1824 K
- `detail-spiked-other-2`: seed 151 Kenol, barren world: 1 from 133 Myr, 3572 / 708 / 1460 K
- `detail-spiked-other-2`: seed 151 Riis, carbon dioxide world: 2 from 1050 Myr, 1459 / 1445 / 1485 K
- `detail-spiked-other-2`: seed 151 Zedos, carbon dioxide world: 1 from 2371 Myr, 1622 / 301 / 1400 K
- `detail-spiked-other-2`: seed 151 Zenoon, barren world: 2 from 60.1 Myr, 1962 / 458 / 1400 K
- `detail-spiked-other-2`: seed 151 Zesham, barren world: 3 from 17.8 Myr, 3987 / 696 / 1417 K
- `detail-spiked-other-2`: seed 153 Sunois, oxygen world: 2 from 6004 Myr, 703 / 683 / 761 K
- `detail-spiked-other-2`: seed 157 Zeras, barren world: 1 from 1540 Myr, 2221 / 272 / 1402 K
- `detail-spiked-other-2`: seed 161 Olnom, barren world: 1 from 750 Myr, 2658 / 383 / 1407 K
- `detail-spiked-other-2`: seed 165 Olves, barren world: 1 from 154 Myr, 2189 / 363 / 1404 K
- `detail-spiked-other-2`: seed 172 Elraon, barren world: 1 from 86.6 Myr, 288 / 898 / 275 K
- `detail-spiked-other-2`: seed 172 Hadol, barren world: 3 from 422 Myr, 167 / 431 / 345 K
- `detail-spiked-other-2`: seed 172 Haran, barren world: 2 from 68.7 Myr, 1350 / 275 / 303 K
- `detail-spiked-other-2`: seed 172 Rishan, oxygen world: 2 from 7499 Myr, 1575 / 1638 / 1048 K
- `detail-spiked-other-2`: seed 176 Rimith, barren world: 2 from 75.0 Myr, 2511 / 420 / 1401 K
- `detail-spiked-other-2`: seed 176 Suth, barren world: 1 from 31.6 Myr, 573 / 617 / 554 K
- `detail-spiked-other-2`: seed 176 Zel, barren world: 3 from 154 Myr, 3022 / 2162 / 2209 K
- `detail-spiked-other-2`: seed 178 Elnon, barren world: 1 from 316 Myr, 1610 / 1688 / 1660 K
- `detail-spiked-other-2`: seed 181 Tamion, carbon dioxide world: 1 from 866 Myr, 1447 / 1513 / 1483 K
- `detail-spiked-other-2`: seed 181 Zenos, carbon dioxide world: 1 from 36.5 Myr, 734 / 701 / 715 K
- `detail-spiked-other-2`: seed 183 Vinor, barren world: 1 from 1000 Myr, 266 / 327 / 266 K
- `detail-spiked-other-2`: seed 185 Ketus, barren world: 1 from 47.4 Myr, 2205 / 363 / 1401 K
- `detail-spiked-other-2`: seed 185 Morax, barren world: 1 from 391 Myr, 1395 / 408 / 420 K
- `detail-spiked-other-2`: seed 185 Norath, carbon dioxide world: 1 from 237 Myr, 656 / 571 / 655 K
- `detail-spiked-other-2`: seed 185 Sulin, snowball world: 2 from 11.4 Myr, 317 / 260 / 283 K
- `detail-spiked-other-2`: seed 185 Viras, barren world: 1 from 463 Myr, 2188 / 542 / 1401 K
- `detail-spiked-other-2`: seed 185 Zeveon, living world: 1 from 35.3 Myr, 238 / 275 / 262 K
- `detail-spiked-other-2`: seed 186 Armis, barren world: 2 from 100 Myr, 1476 / 322 / 1401 K
- `detail-spiked-other-2`: seed 191 Kemith, living world: 4 from 2724 Myr, 225 / 275 / 256 K
- `detail-spiked-other-2`: seed 191 Morar, carbon dioxide world: 2 from 306 Myr, 2346 / 2362 / 568 K
- `detail-spiked-other-2`: seed 191 Ridon, steam world: 1 from 75.0 Myr, 431 / 297 / 364 K
- `detail-spiked-other-2`: seed 191 Surath, oxygen world: 1 from 2054 Myr, 1857 / 1900 / 1720 K
- `detail-spiked-other-2`: seed 191 Sutul, barren world: 1 from 2054 Myr, 1976 / 305 / 1400 K
- `detail-spiked-other-2`: seed 194 Ellir, barren world: 1 from 2081 Myr, 3156 / 3232 / 766 K
- `detail-spiked-other-2`: seed 194 Nonom, barren world: 1 from 17.8 Myr, 693 / 868 / 756 K
- `detail-spiked-other-2`: seed 200 Ela, barren world: 2 from 41.0 Myr, 1473 / 288 / 300 K
- `detail-spiked-other-2`: seed 200 Via, barren world: 2 from 21.2 Myr, 1612 / 353 / 397 K
- `detail-turned-4`: seed 185 Sulin, snowball world: 1 from 11.4 Myr, laid+flooded+open / laid+flooded / laid+flooded+open / laid+flooded
- `detail-spiked-other-4`: seed 1 Keras, barren world: 1 from 866 Myr, 325 / 1029 / 328 K
- `detail-spiked-other-4`: seed 1 Riran, barren world: 1 from 453 Myr, 1575 / 1589 / 1577 K
- `detail-spiked-other-4`: seed 1 Zenox, barren world: 1 from 48.2 Myr, 1467 / 334 / 347 K
- `detail-spiked-other-4`: seed 3 Haves, barren world: 1 from 1433 Myr, 1549 / 1597 / 1533 K
- `detail-spiked-other-4`: seed 5 Haveis, barren world: 1 from 108 Myr, 313 / 300 / 318 K
- `detail-spiked-other-4`: seed 6 Riral, barren world: 1 from 1000 Myr, 2153 / 430 / 1404 K
- `detail-spiked-other-4`: seed 12 Harar, barren world: 1 from 10.7 Myr, 420 / 496 / 481 K
- `detail-spiked-other-4`: seed 13 Nonom, carbon dioxide world: 2 from 11.0 Myr, 1750 / 1738 / 1748 K
- `detail-spiked-other-4`: seed 13 Vidon, carbon dioxide world: 1 from 1433 Myr, 2130 / 2143 / 2106 K
- `detail-spiked-other-4`: seed 15 Armis, oxygen world: 1 from 3652 Myr, 1519 / 1625 / 1584 K
- `detail-spiked-other-4`: seed 15 Sumin, oxygen world: 1 from 4870 Myr, 1494 / 1504 / 1491 K
- `detail-spiked-other-4`: seed 17 Elral, barren world: 3 from 86.6 Myr, 212 / 232 / 209 K
- `detail-spiked-other-4`: seed 17 Zenoa, snowball world: 1 from 10.7 Myr, 293 / 270 / 283 K
- `detail-spiked-other-4`: seed 28 Nomix, barren world: 2 from 1778 Myr, 1610 / 1598 / 1642 K
- `detail-spiked-other-4`: seed 29 Suraon, barren world: 1 from 649 Myr, 1648 / 1695 / 1621 K
- `detail-spiked-other-4`: seed 29 Tamion, barren world: 2 from 294 Myr, 1573 / 1588 / 1577 K
- `detail-spiked-other-4`: seed 29 Zemim, barren world: 1 from 124 Myr, 1289 / 1321 / 1307 K
- `detail-spiked-other-4`: seed 34 Notux, barren world: 2 from 11.5 Myr, 2404 / 555 / 1405 K
- `detail-spiked-other-4`: seed 34 Olvea, barren world: 1 from 11.5 Myr, 815 / 486 / 497 K
- `detail-spiked-other-4`: seed 36 Vivem, barren world: 2 from 12.4 Myr, 856 / 890 / 300 K
- `detail-spiked-other-4`: seed 42 Ars, barren world: 1 from 392 Myr, 1089 / 1174 / 1074 K
- `detail-spiked-other-4`: seed 47 Hax, oxygen world: 1 from 1778 Myr, 732 / 699 / 721 K
- `detail-spiked-other-4`: seed 49 Keshais, snowball world: 2 from 71.1 Myr, 292 / 281 / 503 K
- `detail-spiked-other-4`: seed 52 Tadois, barren world: 1 from 698 Myr, 1962 / 356 / 1403 K
- `detail-spiked-other-4`: seed 54 Elvel, barren world: 2 from 487 Myr, 225 / 209 / 221 K
- `detail-spiked-other-4`: seed 54 Kemia, barren world: 1 from 15.1 Myr, 1458 / 421 / 447 K
- `detail-spiked-other-4`: seed 54 Sur, barren world: 1 from 453 Myr, 273 / 884 / 270 K
- `detail-spiked-other-4`: seed 55 Arvem, barren world: 1 from 238 Myr, 690 / 605 / 691 K
- `detail-spiked-other-4`: seed 60 Rituth, barren world: 1 from 12.4 Myr, 815 / 827 / 810 K
- `detail-spiked-other-4`: seed 61 Rimia, barren world: 1 from 178 Myr, 319 / 389 / 318 K
- `detail-spiked-other-4`: seed 62 Artux, carbon dioxide world: 3 from 412 Myr, 1818 / 1719 / 1734 K
- `detail-spiked-other-4`: seed 62 Suver, barren world: 1 from 75.0 Myr, 2173 / 2185 / 1417 K
- `detail-spiked-other-4`: seed 62 Virais, carbon dioxide world: 2 from 12.4 Myr, 1819 / 1797 / 1821 K
- `detail-spiked-other-4`: seed 72 Ellin, barren world: 1 from 10.7 Myr, 1704 / 394 / 1402 K
- `detail-spiked-other-4`: seed 72 Kedom, desert world: 1 from 11.5 Myr, 915 / 930 / 903 K
- `detail-spiked-other-4`: seed 72 Modox, lava world: 2 from 453 Myr, 2400 / 2377 / 2861 K
- `detail-spiked-other-4`: seed 76 Zel, snowball world: 2 from 294 Myr, 268 / 478 / 252 K
- `detail-spiked-other-4`: seed 78 Armim, barren world: 2 from 1355 Myr, 2819 / 3889 / 1395 K
- `detail-spiked-other-4`: seed 81 Olmia, barren world: 1 from 154 Myr, 2949 / 518 / 1404 K
- `detail-spiked-other-4`: seed 83 Modos, barren world: 1 from 60.4 Myr, 2714 / 844 / 1509 K
- `detail-spiked-other-4`: seed 83 Surax, barren world: 1 from 64.9 Myr, 2704 / 569 / 1404 K
- `detail-spiked-other-4`: seed 89 Elshaon, barren world: 1 from 80.6 Myr, 187 / 284 / 183 K
- `detail-spiked-other-4`: seed 89 Molir, barren world: 2 from 931 Myr, 1579 / 1565 / 1607 K
- `detail-spiked-other-4`: seed 89 Surar, barren world: 1 from 1241 Myr, 1703 / 1724 / 1693 K
- `detail-spiked-other-4`: seed 89 Zemis, steam world: 1 from 1778 Myr, 1773 / 1798 / 1685 K
- `detail-spiked-other-4`: seed 89 Zeven, snowball world: 3 from 102 Myr, 288 / 390 / 269 K
- `detail-spiked-other-4`: seed 90 Moshas, barren world: 1 from 5233 Myr, 318 / 983 / 319 K
- `detail-spiked-other-4`: seed 102 Zelith, barren world: 1 from 23.9 Myr, 752 / 725 / 753 K
- `detail-spiked-other-4`: seed 104 Morax, barren world: 1 from 487 Myr, 3350 / 508 / 1401 K
- `detail-spiked-other-4`: seed 104 Moth, barren world: 1 from 23.7 Myr, 403 / 424 / 404 K
- `detail-spiked-other-4`: seed 104 Notuis, barren world: 1 from 18.9 Myr, 809 / 1601 / 596 K
- `detail-spiked-other-4`: seed 110 Elmiis, desert world: 1 from 6686 Myr, 274 / 300 / 259 K
- `detail-spiked-other-4`: seed 116 Haral, barren world: 2 from 470 Myr, 1530 / 283 / 296 K
- `detail-spiked-other-4`: seed 116 Ola, barren world: 3 from 81.6 Myr, 1591 / 397 / 417 K
- `detail-spiked-other-4`: seed 116 Sushaa, barren world: 1 from 300 Myr, 1599 / 319 / 335 K
- `detail-spiked-other-4`: seed 116 Taraa, snowball world: 1 from 61.9 Myr, 310 / 268 / 338 K
- `detail-spiked-other-4`: seed 117 Novex, barren world: 3 from 3020 Myr, 1612 / 1999 / 468 K
- `detail-spiked-other-4`: seed 117 Vishar, barren world: 2 from 34.0 Myr, 2566 / 482 / 1402 K
- `detail-spiked-other-4`: seed 118 Noves, barren world: 1 from 64.9 Myr, 2243 / 389 / 1402 K
- `detail-spiked-other-4`: seed 121 Molir, lava world: 1 from 15.4 Myr, 1050 / 1027 / 1037 K
- `detail-spiked-other-4`: seed 121 Ria, desert world: 1 from 15.4 Myr, 783 / 756 / 767 K
- `detail-spiked-other-4`: seed 121 Sumil, desert world: 2 from 15.4 Myr, 893 / 866 / 881 K
- `detail-spiked-other-4`: seed 121 Vinoon, barren world: 1 from 16.5 Myr, 897 / 871 / 885 K
- `detail-spiked-other-4`: seed 125 Ridoon, barren world: 3 from 34.0 Myr, 2010 / 689 / 1404 K
- `detail-spiked-other-4`: seed 125 Vishan, barren world: 1 from 319 Myr, 808 / 824 / 805 K
- `detail-spiked-other-4`: seed 126 Tais, barren world: 1 from 562 Myr, 1701 / 2198 / 2122 K
- `detail-spiked-other-4`: seed 127 Sulir, carbon dioxide world: 4 from 185 Myr, 979 / 1005 / 962 K
- `detail-spiked-other-4`: seed 130 Vimion, barren world: 2 from 35.0 Myr, 747 / 436 / 451 K
- `detail-spiked-other-4`: seed 140 Sumiis, barren world: 2 from 202 Myr, 1396 / 902 / 1374 K
- `detail-spiked-other-4`: seed 144 Kelim, barren world: 1 from 866 Myr, 574 / 696 / 523 K
- `detail-spiked-other-4`: seed 149 Vis, barren world: 1 from 1778 Myr, 238 / 304 / 285 K
- `detail-spiked-other-4`: seed 151 Arth, barren world: 1 from 5446 Myr, 572 / 219 / 231 K
- `detail-spiked-other-4`: seed 151 Haa, barren world: 1 from 48.9 Myr, 2218 / 594 / 1400 K
- `detail-spiked-other-4`: seed 151 Hanor, carbon dioxide world: 3 from 2054 Myr, 2573 / 1810 / 1824 K
- `detail-spiked-other-4`: seed 151 Kenol, barren world: 1 from 124 Myr, 3540 / 712 / 1460 K
- `detail-spiked-other-4`: seed 151 Riis, carbon dioxide world: 1 from 1155 Myr, 1452 / 1471 / 1405 K
- `detail-spiked-other-4`: seed 151 Zedos, carbon dioxide world: 1 from 2371 Myr, 1621 / 301 / 1400 K
- `detail-spiked-other-4`: seed 151 Zenoon, barren world: 3 from 60.1 Myr, 1962 / 458 / 1400 K
- `detail-spiked-other-4`: seed 153 Sunois, oxygen world: 1 from 4217 Myr, 1305 / 1337 / 1205 K
- `detail-spiked-other-4`: seed 161 Olnom, barren world: 1 from 698 Myr, 2558 / 383 / 1407 K
- `detail-spiked-other-4`: seed 165 Olves, barren world: 1 from 154 Myr, 1671 / 363 / 1404 K
- `detail-spiked-other-4`: seed 172 Elraon, barren world: 1 from 86.6 Myr, 285 / 898 / 276 K
- `detail-spiked-other-4`: seed 172 Hadol, barren world: 3 from 392 Myr, 167 / 437 / 303 K
- `detail-spiked-other-4`: seed 172 Haran, barren world: 2 from 68.7 Myr, 1350 / 275 / 301 K
- `detail-spiked-other-4`: seed 172 Rishan, barren world: 1 from 7499 Myr, 1603 / 1625 / 1549 K
- `detail-spiked-other-4`: seed 176 Rimith, barren world: 2 from 69.8 Myr, 2414 / 424 / 1401 K
- `detail-spiked-other-4`: seed 176 Zel, barren world: 1 from 165 Myr, 2163 / 357 / 1401 K
- `detail-spiked-other-4`: seed 178 Elnon, barren world: 1 from 340 Myr, 1679 / 1704 / 1658 K
- `detail-spiked-other-4`: seed 181 Tadois, desert world: 1 from 931 Myr, 866 / 854 / 872 K
- `detail-spiked-other-4`: seed 181 Tamion, carbon dioxide world: 1 from 750 Myr, 1428 / 1528 / 1510 K
- `detail-spiked-other-4`: seed 183 Vinor, barren world: 1 from 1000 Myr, 266 / 327 / 267 K
- `detail-spiked-other-4`: seed 185 Ketus, barren world: 1 from 45.3 Myr, 2084 / 361 / 1401 K
- `detail-spiked-other-4`: seed 185 Morax, barren world: 1 from 391 Myr, 1395 / 408 / 420 K
- `detail-spiked-other-4`: seed 185 Norath, carbon dioxide world: 1 from 237 Myr, 593 / 571 / 606 K
- `detail-spiked-other-4`: seed 185 Viras, barren world: 1 from 463 Myr, 2188 / 542 / 1401 K
- `detail-spiked-other-4`: seed 185 Zeveon, living world: 1 from 36.5 Myr, 247 / 274 / 259 K
- `detail-spiked-other-4`: seed 186 Armis, barren world: 2 from 93.1 Myr, 1472 / 326 / 1401 K
- `detail-spiked-other-4`: seed 191 Kemith, snowball world: 3 from 2834 Myr, 246 / 276 / 259 K
- `detail-spiked-other-4`: seed 191 Morar, carbon dioxide world: 2 from 294 Myr, 2337 / 2348 / 568 K
- `detail-spiked-other-4`: seed 191 Ridon, steam world: 1 from 75.0 Myr, 406 / 301 / 368 K
- `detail-spiked-other-4`: seed 191 Surath, oxygen world: 1 from 2054 Myr, 1865 / 1883 / 1486 K
- `detail-spiked-other-4`: seed 191 Sutul, barren world: 1 from 2054 Myr, 1650 / 305 / 1400 K
- `detail-spiked-other-4`: seed 194 Ellir, barren world: 1 from 2081 Myr, 3156 / 3232 / 766 K
- `detail-spiked-other-4`: seed 194 Nonom, barren world: 1 from 17.8 Myr, 693 / 865 / 760 K
- `detail-spiked-other-4`: seed 200 Ela, barren world: 1 from 41.0 Myr, 1473 / 288 / 300 K
- `detail-spiked-other-4`: seed 200 Via, barren world: 2 from 21.2 Myr, 1612 / 353 / 396 K

Unconverged: the systems in which each solver (`SOLVERS` in `src/solve.ts`) ran out of rounds before its tolerance, `rounds` without coming back to a round it had, in what they rest on while they were laid, at detail 1 for every system and at details 1, 2, 4 for the first 200. The row `number` is no solver: it counts the systems in which a value that is not a number was read, and stays 0. `rise-jump` closed round a jump of the climate itself, which no more rounds would meet. A result taken from a store carries the solvers that missed in it, so a system counts once however often it reads one. The count is a record: no answer reads it. A solver that seldom misses, any but `rounds`, `width`, `event`, `cold-trap`, `rime`, `rise`, `rise-jump`, is named below with the systems it missed in.

| Solver | detail 1, 1 500 systems | detail 1, first 200 | detail 2, first 200 | detail 4, first 200 |
| --- | ---: | ---: | ---: | ---: |
| `rounds` | 18 | 3 | 3 | 4 |
| `laying` | 0 | 0 | 0 | 0 |
| `leaving` | 0 | 0 | 0 | 0 |
| `width` | 76 | 6 | 6 | 6 |
| `walk-width` | 0 | 0 | 0 | 0 |
| `crossing` | 0 | 0 | 0 | 0 |
| `event` | 49 | 7 | 7 | 8 |
| `sending` | 0 | 0 | 0 | 0 |
| `root` | 1 | 0 | 0 | 0 |
| `relax` | 0 | 0 | 0 | 0 |
| `stirring` | 0 | 0 | 0 | 0 |
| `sharing` | 0 | 0 | 0 | 0 |
| `cold-trap` | 128 | 18 | 18 | 22 |
| `rime` | 455 | 54 | 53 | 52 |
| `rise` | 4 | 0 | 0 | 0 |
| `rise-jump` | 85 | 15 | 14 | 12 |
| `reach` | 0 | 0 | 0 | 0 |
| `loss-heat` | 0 | 0 | 0 | 0 |
| `orbit` | 0 | 0 | 0 | 0 |
| `vapor-heat` | 0 | 0 | 0 | 0 |
| `peak` | 0 | 0 | 0 | 0 |
| `ice-sending` | 0 | 0 | 0 | 0 |
| `vapor-flow` | 0 | 0 | 0 | 0 |
| `filling` | 0 | 0 | 0 | 0 |
| `escape` | 1 | 0 | 0 | 0 |
| `fled-share` | 0 | 0 | 0 | 0 |
| `fled-nitrogen` | 1 | 0 | 0 | 0 |
| `nights` | 0 | 0 | 0 | 0 |
| `number` | 0 | 0 | 0 | 0 |
| `mantle-oxygen` | 0 | 0 | 0 | 0 |
| `sea-heat` | 6 | 1 | 2 | 1 |
| `steps` | 11 | 2 | 2 | 2 |
| `wind` | 0 | 0 | 0 | 0 |

- `root`: seed 1336 at detail 1
- `escape`: seed 869 at detail 1
- `fled-nitrogen`: seed 1232 at detail 1
- `sea-heat`: seed 36 at detail 1
- `sea-heat`: seed 185 at detail 2
- `sea-heat`: seed 185 at detail 4
- `sea-heat`: seed 191 at detail 2
- `sea-heat`: seed 205 at detail 1
- `sea-heat`: seed 289 at detail 1
- `sea-heat`: seed 707 at detail 1
- `sea-heat`: seed 732 at detail 1
- `sea-heat`: seed 964 at detail 1
- `steps`: seed 65 at detail 1
- `steps`: seed 65 at detail 2
- `steps`: seed 65 at detail 4
- `steps`: seed 162 at detail 1
- `steps`: seed 162 at detail 2
- `steps`: seed 162 at detail 4
- `steps`: seed 541 at detail 1
- `steps`: seed 544 at detail 1
- `steps`: seed 630 at detail 1
- `steps`: seed 819 at detail 1
- `steps`: seed 953 at detail 1
- `steps`: seed 1059 at detail 1
- `steps`: seed 1083 at detail 1
- `steps`: seed 1200 at detail 1
- `steps`: seed 1357 at detail 1
