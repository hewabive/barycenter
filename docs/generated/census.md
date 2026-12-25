Made by `pnpm census` from `packages/nature/src` 430edc38cf70faa9, by the rows of `packages/nature/census` a4428043c7065b9c: 1500 systems of the set first (seeds 1 and up) in the process layout.

| Row | Number | Of | What is counted |
| --- | ---: | ---: | --- |
| `systems` | 1 500 |  | Systems made, each read at its own age. |
| `systems-sea` | 389 | 1 500 `systems` | Systems that hold a body counted in `sea`. |
| `bodies` | 23 798 |  | Bodies of those systems, stars, brown dwarfs and remnants among them. |
| `gas` | 2 301 | 23 798 `bodies` | Bodies with iron, rock or ice in them whose gas from the disk presses on what lies under it with 1000 bar or more: gas giants, ice giants and gas dwarfs, hot or not. |
| `solid` | 19 340 | 23 798 `bodies` | Bodies with iron, rock or ice in them that are not in `gas`: planets, moons and lumps. |
| `moons` | 7 617 | 19 340 `solid` | Solid bodies that circle a body with iron, rock or ice in it. |
| `sea` | 549 | 19 340 `solid` | Solid bodies with open water now: those whose class is ocean, sea, eyeball or living world. |
| `ocean` | 441 | 549 `sea` | Those whose class is ocean world. |
| `eyeball` | 99 | 549 `sea` | Those whose class is eyeball world. |
| `sea-m` | 435 | 549 `sea` | Bodies in `sea` that go round a star, brown dwarf or remnant under 3900 K, themselves or with their planet. |
| `sea-k` | 59 | 549 `sea` | Bodies in `sea` that go round a star, brown dwarf or remnant from 3900 to 5300 K, themselves or with their planet. |
| `sea-g` | 23 | 549 `sea` | Bodies in `sea` that go round a star, brown dwarf or remnant from 5300 to 6000 K, themselves or with their planet. |
| `sea-f` | 26 | 549 `sea` | Bodies in `sea` that go round a star, brown dwarf or remnant from 6000 to 7500 K, themselves or with their planet. |
| `sea-hotter` | 6 | 549 `sea` | Bodies in `sea` that go round a star, brown dwarf or remnant of 7500 K or more, themselves or with their planet. |
| `frozen-sea` | 14 | 19 340 `solid` | Solid bodies whose class is frozen sea world. |
| `snowball` | 107 | 19 340 `solid` | Solid bodies whose class is snowball world. |
| `steam` | 2 297 | 19 340 `solid` | Solid bodies whose class is steam world, steam body or steam lump. |
| `steam-m` | 1 016 | 2 297 `steam` | Bodies in `steam` that go round a star, brown dwarf or remnant under 3900 K, themselves or with their planet. |
| `steam-k` | 497 | 2 297 `steam` | Bodies in `steam` that go round a star, brown dwarf or remnant from 3900 to 5300 K, themselves or with their planet. |
| `steam-g` | 175 | 2 297 `steam` | Bodies in `steam` that go round a star, brown dwarf or remnant from 5300 to 6000 K, themselves or with their planet. |
| `steam-f` | 335 | 2 297 `steam` | Bodies in `steam` that go round a star, brown dwarf or remnant from 6000 to 7500 K, themselves or with their planet. |
| `steam-hotter` | 274 | 2 297 `steam` | Bodies in `steam` that go round a star, brown dwarf or remnant of 7500 K or more, themselves or with their planet. |
| `steam-bar` | 2 265 | 2 297 `steam` | Bodies in `steam` under more than 1 bar of air. |
| `steam-mantle` | 107 | 2 265 `steam-bar` | Those within 1 K of the ground over a mantle of 2000 K (`rockHeatAt`) at the pressure of their air. |
| `steam-unwalked` | 1 925 | 2 265 `steam-bar` | Those whose climate is not followed through a past. |
| `veiled` | 568 | 19 340 `solid` | Solid bodies under more than 10 atmospheres of air whose class is named by the gas that leads it by mass, or is veiled world. |
| `lava` | 324 | 19 340 `solid` | Solid bodies whose class is lava world, lava body or lava lump. |
| `ice` | 8 810 | 19 340 `solid` | Solid bodies whose class is ice world, ice body or ice lump. |
| `desert` | 367 | 19 340 `solid` | Solid bodies whose class is desert world, desert body or desert lump. |
| `barren` | 6 304 | 19 340 `solid` | Solid bodies whose class is barren world, barren body or barren lump. |
| `molten-some` | 2 466 | 19 340 `solid` | Solid bodies with some of their ground molten (`moltenOf` over 0). |
| `molten-half` | 2 104 | 19 340 `solid` | Solid bodies with half of their ground molten or more. |
| `oxygen-0.2` | 115 | 19 340 `solid` | Solid bodies under more than 0.2 bar of oxygen. |
| `oxygen-1` | 103 | 19 340 `solid` | Solid bodies under more than 1 bar of oxygen. |
| `oxygen-10` | 93 | 19 340 `solid` | Solid bodies under more than 10 bar of oxygen. |
| `oxygen-100` | 81 | 19 340 `solid` | Solid bodies under more than 100 bar of oxygen. |
| `oxygen-1000` | 67 | 19 340 `solid` | Solid bodies under more than 1000 bar of oxygen. |
| `oxygen-10000` | 10 | 19 340 `solid` | Solid bodies under more than 10000 bar of oxygen. |
| `oxygen-0.2-sea` | 1 | 115 `oxygen-0.2` | Those that are in `sea`. |
| `methane-1` | 304 | 19 340 `solid` | Solid bodies whose rock gave gas that reduces, holding more than 1 in a million of methane by mole, from their rock and the life in it. |
| `methane-10` | 294 | 19 340 `solid` | Solid bodies whose rock gave gas that reduces, holding more than 10 in a million of methane by mole, from their rock and the life in it. |
| `dioxide-0.1` | 1 401 | 19 340 `solid` | Solid bodies under more than 0.1 bar of carbon dioxide. |
| `capped` | 64 | 19 340 `solid` | Solid bodies whose cap of carbon dioxide covers the coldest tenth of them (`CAPPED`) over a cage of clathrate, so what it cannot hold there sinks. |
| `thin` | 13 861 | 19 340 `solid` | Solid bodies under less than 10 mbar of air. |
| `thin-100m` | 7 296 | 13 861 `thin` | Those with more than 100 m of water outside their rock, laid over them as ice of 917 kg/m³. |
| `thin-100m-iced` | 7 235 | 7 296 `thin-100m` | Those of them with ice over 0.95 of their face or more. |
| `thin-100m-warm` | 24 | 7 296 `thin-100m` | Those of them whose warmest band is over 273.15 K in the mean of the year. |
| `thin-1km` | 7 237 | 13 861 `thin` | Those with more than 1 km of water outside their rock, laid over them as ice of 917 kg/m³. |
| `thin-1km-iced` | 7 210 | 7 237 `thin-1km` | Those of them with ice over 0.95 of their face or more. |
| `thin-1km-warm` | 4 | 7 237 `thin-1km` | Those of them whose warmest band is over 273.15 K in the mean of the year. |
| `thin-10km` | 6 717 | 13 861 `thin` | Those with more than 10 km of water outside their rock, laid over them as ice of 917 kg/m³. |
| `thin-10km-iced` | 6 712 | 6 717 `thin-10km` | Those of them with ice over 0.95 of their face or more. |
| `thin-10km-warm` | 1 | 6 717 `thin-10km` | Those of them whose warmest band is over 273.15 K in the mean of the year. |
| `walked` | 4 126 | 19 340 `solid` | Solid bodies whose climate is followed through a past of one step or more; that of the others is found at the age read alone. |
| `zone` | 530 | 19 340 `solid` | Solid bodies of 0.1 to 10 Earths with 10^-5 of their mass or more as water outside their rock, between the runaway greenhouse for their mass and the maximum greenhouse of Kopparapu and others (2014) of a star on the main sequence of 2600 to 7200 K. |
| `zone-open` | 175 | 530 `zone` | Those with 10 mbar of air or more and open water, below 330 K. |
| `zone-hot` | 137 | 530 `zone` | Those with 10 mbar of air or more at 330 K or more. |
| `zone-cycling` | 0 | 530 `zone` | Those with 10 mbar of air or more and no open water, below 330 K, whose last step of the past takes turns between frozen and open. |
| `zone-frozen` | 85 | 530 `zone` | Those with 10 mbar of air or more and no open water, below 330 K, that do not cycle. |
| `zone-thin` | 133 | 530 `zone` | Those under less than 10 mbar of air. |
| `braked` | 7 100 | 19 340 `solid` | Solid bodies that circle a star, brown dwarf or remnant and whose spin it has braked to a whole or half number of turns an orbit. |
| `braked-1` | 6 894 | 7 100 `braked` | Those that turn once an orbit. |
| `braked-3:2` | 178 | 7 100 `braked` | Those that turn three times in two orbits. |
| `living` | 63 | 19 340 `solid` | Solid bodies alive at their age. |
| `living-m` | 51 | 63 `living` | Bodies in `living` that go round a star, brown dwarf or remnant under 3900 K, themselves or with their planet. |
| `living-k` | 7 | 63 `living` | Bodies in `living` that go round a star, brown dwarf or remnant from 3900 to 5300 K, themselves or with their planet. |
| `living-g` | 0 | 63 `living` | Bodies in `living` that go round a star, brown dwarf or remnant from 5300 to 6000 K, themselves or with their planet. |
| `living-f` | 3 | 63 `living` | Bodies in `living` that go round a star, brown dwarf or remnant from 6000 to 7500 K, themselves or with their planet. |
| `living-hotter` | 2 | 63 `living` | Bodies in `living` that go round a star, brown dwarf or remnant of 7500 K or more, themselves or with their planet. |
| `living-methane-10` | 19 | 63 `living` | Those holding more than 10 in a million of methane by mole. |
| `living-methane-100` | 16 | 63 `living` | Those holding more than 100 in a million of methane by mole, the least of the Archean. |
| `living-haze-due` | 4 | 16 `living-methane-100` | Those whose methane is at least a tenth of their carbon dioxide by mole, where haze would form; haze is not made. |
| `living-oxygen` | 0 | 63 `living` | Those whose oxygen is over 10^-5 of the Earth's now, 0.2095 by mole, from life or not. |
| `living-oxygenic` | 3 | 63 `living` | Those whose life makes oxygen at their age. |
| `living-oxygenic-risen` | 0 | 3 `living-oxygenic` | Those whose oxygen is over 10^-5 of the Earth's now. |
| `living-ever` | 74 | 19 340 `solid` | Solid bodies in which life began at least once. |
| `living-again` | 20 | 74 `living-ever` | Those in which it began again after an end. |
| `living-ended-dry` | 3 | 74 `living-ever` | Those not alive at their age whose life last ended as their sea dried away. |
| `living-ended-hot` | 1 | 74 `living-ever` | Those not alive at their age whose life last ended as their coldest band passed 395 K. |
| `window` | 150 | 19 340 `solid` | Solid bodies whose window to life was ever open, by the surface or by vents. |
| `window-surface` | 0 | 150 `window` | Those open by the surface alone. |
| `window-vents` | 135 | 150 `window` | Those open by vents alone. |
| `window-both` | 15 | 150 `window` | Those open by both, at one time or another. |
| `habitable-lifeless` | 33 | 19 340 `solid` | Solid bodies with a billion years or more open to life under 395 K in which life never began. |
| `stars` | 1 985 | 23 798 `bodies` | Bodies born as stars of 0.075 Suns or more, remnants among them. |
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
| `planets` | 13 831 | 23 798 `bodies` | Bodies with iron, rock or ice in them under 13 Jupiters that circle a star, brown dwarf or remnant. |
| `imaged` | 0 | 13 831 `planets` | Planets of 5 to 13 Jupiters from 10 to 100 AU around a star in `stars-imaging`, each counted. |
| `dwarfs` | 23 | 23 798 `bodies` | Bodies of 13 to 80 Jupiters from 10 to 100 AU around a star in `stars-surveyed`, born as a star or in the disk, each counted. |
| `giants` | 306 | 23 798 `bodies` | Bodies but stars of 0.075 Suns or more around a star, brown dwarf or remnant, of M sin i from 30 to 6000 Earths. |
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
| `small-fgk` | 993 | 13 831 `planets` | Planets of 1 to 4 Earth radii on orbits of 0.5 to 128 days around a star in `fgk`. |
| `small-fgk-1-0.5` | 189 | 993 `small-fgk` | Those of 1 to 2 Earth radii on orbits of 0.5 to 8 days. |
| `small-fgk-1-8` | 192 | 993 `small-fgk` | Those of 1 to 2 Earth radii on orbits of 8 to 32 days. |
| `small-fgk-1-32` | 173 | 993 `small-fgk` | Those of 1 to 2 Earth radii on orbits of 32 to 128 days. |
| `small-fgk-2-0.5` | 258 | 993 `small-fgk` | Those of 2 to 4 Earth radii on orbits of 0.5 to 8 days. |
| `small-fgk-2-8` | 110 | 993 `small-fgk` | Those of 2 to 4 Earth radii on orbits of 8 to 32 days. |
| `small-fgk-2-32` | 71 | 993 `small-fgk` | Those of 2 to 4 Earth radii on orbits of 32 to 128 days. |
| `hab-zone` | 26 | 13 831 `planets` | Planets of 0.5 to 1.5 Earth radii around a star in `hab` whose light at their half-axis lies between the runaway greenhouse of an Earth and the maximum greenhouse of Kopparapu and others (2014). |
| `hab-zone-alone` | 13 | 26 `hab-zone` | Those whose star has no other star. |
| `lenses-cold` | 37 | 13 831 `planets` | Planets around a star in `lenses` of 5·10^-5 to 0.03 of its mass whose separation on the sky over 8.1 AU times its mass in Suns, the separation of Suzuki and others (2016), is from 0.3 to 5. |
| `pairs` | 2 604 | 13 831 `planets` | Planets of 1 Earth radius or more on orbits shorter than 100 days with another such planet next inside them around their star: each pair counted by its outer planet. |
| `pairs-hill-10` | 11 | 2 604 `pairs` | Those whose orbits lie under 10 mutual Hill radii apart. |
| `pairs-hill-20` | 750 | 2 604 `pairs` | Those whose orbits lie 10 to 20 mutual Hill radii apart. |
| `pairs-hill-wide` | 1 843 | 2 604 `pairs` | Those whose orbits lie 20 or more mutual Hill radii apart. |
| `pairs-like` | 1 856 | 2 604 `pairs` | Those whose outer planet is under 1.14 times as wide as the inner one. |
| `pairs-larger` | 1 437 | 2 604 `pairs` | Those whose outer planet is the larger. |
| `inner-many` | 3 539 | 13 831 `planets` | Planets of 1 Earth radius or more on orbits shorter than 100 days with another such planet around their star. |
| `inner-many-round` | 3 047 | 3 539 `inner-many` | Those with a stretch under 0.05. |
| `inner-many-stretched` | 178 | 3 539 `inner-many` | Those with a stretch of 0.1 or more. |
| `rocky` | 219 | 13 831 `planets` | Planets of 0.5 to 10 Earths under 2 Earth radii with no gas from the disk and under 0.05 of ice around a star in its prime of 4500 to 6500 K. |
| `rocky-poor` | 1 | 219 `rocky` | Those whose iron is under 0.25 of their iron and rock. |
| `rocky-rich` | 0 | 219 `rocky` | Those whose iron is of 0.40 or more of their iron and rock. |
| `rocky-below` | 0 | 219 `rocky` | Those whose iron share is under that of the solids of their cloud by more than 0.05 inside the sulfur line. |
| `rocky-own` | 217 | 219 `rocky` | Those whose iron share is within 0.05 of that of the solids of their cloud inside the sulfur line. |
| `rocky-above` | 2 | 219 `rocky` | Those whose iron share is over that of the solids of their cloud by 0.05 or more inside the sulfur line. |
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
| 0.1 to 0.18 | 202 | 69 |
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
| 0 to 1 | half-axis | 60 | 0 | 44.70 | 0.00 ± 0.02 | 0, their model |
| 1 to 3.2 | half-axis | 46 | 10 | 32.14 | 0.31 ± 0.10 | under 0.07 |
| 3.2 to 10 | half-axis | 52 | 25 | 35.63 | 0.70 ± 0.14 | 0.14 (0.06 to 0.25) |
| 10 to 32 | half-axis | 51 | 30 | 35.59 | 0.84 ± 0.15 | 0.29 (0.19 to 0.48) |
| 32 to 100 | sky | 39 | 32 | 30.55 | 1.05 ± 0.19 | 0.62 (0.39 to 0.85) |
| 100 to 320 | sky | 29 | 24 | 22.03 | 1.09 ± 0.22 | 0.87 (0.65 to 1.09) |

Tracks: the planets in gas under 0.3 Jupiters, whose heat from inside is read from the table of tracks of cooling (`GAS_COOLINGS` in `src/coolings.ts`), and those of them past where it was made. Each of these reads the value the table has at its edge.

| Planets | Number |
| --- | ---: |
| read from the table | 1 973 |
| lighter than its lightest | 0 |
| next to a share of gas at which the full track finds no width | 0 |

Flaws: solid bodies whose parts disagree with each other by `flawsOf`, the flaws `pnpm consistency` finds, in each system above at its own age and in the first 1 000 made again at 0.03 billion years. A flaw fails the census, naming its seed, body and flaw, and no sheet is written, so each count of flawed bodies here is 0.

| Read at | Systems | Solid bodies | Flawed |
| --- | ---: | ---: | ---: |
| its own age | 1 500 | 19 340 | 0 |
| 0.03 billion years | 1 000 | 12 505 | 0 |

Detail: the solid bodies of the first 200 systems, each made again at details 2 and 4 right after detail 1, its answer at each read by the name of the body (issue #45). An answer that hangs on the length of a step is a fault of the model.

| Row | Number | Of | What is counted |
| --- | ---: | ---: | --- |
| `detail-bodies` | 2 490 |  | Solid bodies found by their name in their system at detail 1 and at 2. |
| `detail-lone` | 0 |  | Solid bodies found at detail 1 or at 2 but not at both. |
| `detail-heat` | 28 | 2 490 `detail-bodies` | Those whose heat differs by more than 5 K between detail 1 and 2. |
| `detail-class` | 2 | 2 490 `detail-bodies` | Those of another class at detail 2 than at 1. |
| `detail-life` | 0 | 2 490 `detail-bodies` | Those that hold life at detail 1 or at 2 but not at both. |
| `detail-oxygen` | 0 | 2 490 `detail-bodies` | Those whose oxygen differs by more than a factor of 2 between detail 1 and 2, less than 0.01 bar counting as that. |
| `detail-unsettled` | 9 | 2 490 `detail-bodies` | Those whose heat at detail 4 is more than 5 K from that at 2 and further from it than 0.5 of the gap between 1 and 2, or whose class at 4 is not that at 2, or that are not found at 4. |

Turns: the past each solid body of the first 200 systems keeps (`vent.past`), at each detail above, read step by step (issue #530). A body counts once in a row. Those of the turned rows and of the spikes for another cause are named below with the steps that put them there, the first shown with its neighbours. `docs/held.json` in `packages/nature` holds the counts of turns, of spikes for another cause and of issue #45 above; a count over the one held fails the census.

| Row | Number | What is counted |
| --- | ---: | --- |
| `detail-turned-1` | 0 | Bodies whose state of a step, laid, frozen through, flooded or open, differs from both its neighbours at two steps in a row, at detail 1. |
| `detail-spiked-other-1` | 72 | Bodies with a step after 10 million years more than 10 K from both its neighbours the same way, for another cause, at detail 1. |
| `detail-spiked-star-1` | 80 | Bodies with a step after 10 million years more than 10 K from both its neighbours the same way, where the light of the step stands more than a tenth from a neighbour's, at detail 1. |
| `detail-spiked-impact-1` | 41 | Bodies with a step after 10 million years more than 10 K from both its neighbours the same way, on the step where its record of impacts begins, at detail 1. |
| `detail-turned-2` | 0 | Bodies whose state of a step, laid, frozen through, flooded or open, differs from both its neighbours at two steps in a row, at detail 2. |
| `detail-spiked-other-2` | 81 | Bodies with a step after 10 million years more than 10 K from both its neighbours the same way, for another cause, at detail 2. |
| `detail-spiked-star-2` | 39 | Bodies with a step after 10 million years more than 10 K from both its neighbours the same way, where the light of the step stands more than a tenth from a neighbour's, at detail 2. |
| `detail-spiked-impact-2` | 51 | Bodies with a step after 10 million years more than 10 K from both its neighbours the same way, on the step where its record of impacts begins, at detail 2. |
| `detail-turned-4` | 0 | Bodies whose state of a step, laid, frozen through, flooded or open, differs from both its neighbours at two steps in a row, at detail 4. |
| `detail-spiked-other-4` | 79 | Bodies with a step after 10 million years more than 10 K from both its neighbours the same way, for another cause, at detail 4. |
| `detail-spiked-star-4` | 34 | Bodies with a step after 10 million years more than 10 K from both its neighbours the same way, where the light of the step stands more than a tenth from a neighbour's, at detail 4. |
| `detail-spiked-impact-4` | 52 | Bodies with a step after 10 million years more than 10 K from both its neighbours the same way, on the step where its record of impacts begins, at detail 4. |

- `detail-spiked-other-1`: seed 13 Armion, steam world: 1 from 28.3 Myr, 1709 / 3838 / 3689 K
- `detail-spiked-other-1`: seed 13 Nonom, carbon dioxide world: 1 from 90.7 Myr, 1952 / 2689 / 1953 K
- `detail-spiked-other-1`: seed 13 Tatus, carbon dioxide world: 1 from 33.1 Myr, 2317 / 2660 / 2331 K
- `detail-spiked-other-1`: seed 13 Vidon, carbon dioxide world: 2 from 35.2 Myr, 2097 / 2397 / 2359 K
- `detail-spiked-other-1`: seed 34 Notux, steam world: 1 from 100 Myr, 2410 / 3357 / 3080 K
- `detail-spiked-other-1`: seed 34 Olvea, steam world: 1 from 100 Myr, 2285 / 3179 / 2304 K
- `detail-spiked-other-1`: seed 34 Rinox, steam world: 1 from 100 Myr, 2750 / 2854 / 2812 K
- `detail-spiked-other-1`: seed 34 Rishaa, lava world: 1 from 100 Myr, 1621 / 1188 / 1220 K
- `detail-spiked-other-1`: seed 37 Rituis, carbon dioxide world: 1 from 100 Myr, 2810 / 3240 / 2830 K
- `detail-spiked-other-1`: seed 47 Hax, oxygen world: 2 from 1778 Myr, 1172 / 719 / 769 K
- `detail-spiked-other-1`: seed 60 Elon, barren world: 1 from 12.0 Myr, 1391 / 693 / 743 K
- `detail-spiked-other-1`: seed 60 Rituth, barren world: 2 from 13.8 Myr, 1785 / 6232 / 818 K
- `detail-spiked-other-1`: seed 62 Artux, carbon dioxide world: 3 from 18.3 Myr, 1999 / 4716 / 3890 K
- `detail-spiked-other-1`: seed 62 Eltul, oxygen world: 2 from 20.9 Myr, 1280 / 2967 / 2383 K
- `detail-spiked-other-1`: seed 62 Suver, barren world: 1 from 95.2 Myr, 2053 / 3466 / 2847 K
- `detail-spiked-other-1`: seed 72 Modois, living world: 1 from 25.5 Myr, 329 / 3159 / 3135 K
- `detail-spiked-other-1`: seed 72 Oldol, steam world: 1 from 91.0 Myr, 2569 / 3099 / 3004 K
- `detail-spiked-other-1`: seed 81 Olmia, barren world: 2 from 14.7 Myr, 1998 / 7326 / 7085 K
- `detail-spiked-other-1`: seed 83 Surax, barren world: 1 from 237 Myr, 572 / 1333 / 573 K
- `detail-spiked-other-1`: seed 102 Zelith, barren world: 2 from 23.9 Myr, 752 / 728 / 775 K
- `detail-spiked-other-1`: seed 107 Has, steam world: 1 from 100 Myr, 3054 / 3752 / 3695 K
- `detail-spiked-other-1`: seed 107 Molil, steam world: 2 from 10.7 Myr, 1616 / 1001 / 2210 K
- `detail-spiked-other-1`: seed 107 Tadol, steam world: 1 from 10.7 Myr, 840 / 824 / 1681 K
- `detail-spiked-other-1`: seed 107 Tar, steam world: 1 from 100 Myr, 2823 / 2844 / 2823 K
- `detail-spiked-other-1`: seed 107 Tatum, steam world: 1 from 100 Myr, 2586 / 2890 / 2617 K
- `detail-spiked-other-1`: seed 121 Moliis, steam world: 1 from 100 Myr, 2214 / 5626 / 4241 K
- `detail-spiked-other-1`: seed 121 Molir, steam world: 2 from 56.2 Myr, 3235 / 3221 / 3383 K
- `detail-spiked-other-1`: seed 121 Olvem, steam world: 1 from 88.5 Myr, 2566 / 4255 / 3585 K
- `detail-spiked-other-1`: seed 121 Ria, steam world: 1 from 100 Myr, 2177 / 3169 / 2178 K
- `detail-spiked-other-1`: seed 121 Rix, steam world: 1 from 100 Myr, 2401 / 2504 / 2425 K
- `detail-spiked-other-1`: seed 121 Sumil, steam world: 1 from 84.4 Myr, 2292 / 2805 / 2305 K
- `detail-spiked-other-1`: seed 121 Vimion, barren world: 4 from 133 Myr, 1658 / 873 / 1644 K
- `detail-spiked-other-1`: seed 121 Zelis, steam world: 1 from 48.3 Myr, 2003 / 3185 / 3144 K
- `detail-spiked-other-1`: seed 125 Ridoon, barren world: 2 from 39.8 Myr, 2042 / 693 / 1404 K
- `detail-spiked-other-1`: seed 125 Vishan, barren world: 1 from 319 Myr, 808 / 824 / 805 K
- `detail-spiked-other-1`: seed 126 Elvex, steam world: 1 from 100 Myr, 2111 / 2541 / 2133 K
- `detail-spiked-other-1`: seed 126 Kever, lava world: 2 from 99.9 Myr, 3008 / 2941 / 5292 K
- `detail-spiked-other-1`: seed 126 Olnoon, steam world: 1 from 100 Myr, 2012 / 5305 / 3204 K
- `detail-spiked-other-1`: seed 126 Sunox, steam world: 1 from 100 Myr, 2329 / 2665 / 2342 K
- `detail-spiked-other-1`: seed 126 Tais, lava world: 4 from 101 Myr, 2385 / 1821 / 1836 K
- `detail-spiked-other-1`: seed 127 Sulir, lava world: 8 from 185 Myr, 979 / 1005 / 962 K
- `detail-spiked-other-1`: seed 146 Zemix, barren world: 4 from 100 Myr, 2549 / 2496 / 3416 K
- `detail-spiked-other-1`: seed 151 Hanor, barren world: 4 from 12.7 Myr, 1864 / 3863 / 2918 K
- `detail-spiked-other-1`: seed 151 Nomil, barren world: 2 from 30.5 Myr, 1104 / 1068 / 1113 K
- `detail-spiked-other-1`: seed 151 Riis, carbon dioxide world: 3 from 27.0 Myr, 1501 / 2790 / 2255 K
- `detail-spiked-other-1`: seed 153 Sunois, oxygen world: 4 from 2352 Myr, 1736 / 1627 / 1642 K
- `detail-spiked-other-1`: seed 157 Zeras, barren world: 1 from 562 Myr, 2086 / 274 / 1400 K
- `detail-spiked-other-1`: seed 161 Olnom, barren world: 1 from 750 Myr, 2907 / 384 / 1402 K
- `detail-spiked-other-1`: seed 165 Olves, barren world: 1 from 19.3 Myr, 1999 / 4795 / 4761 K
- `detail-spiked-other-1`: seed 171 Zedox, barren world: 1 from 42.2 Myr, 584 / 571 / 582 K
- `detail-spiked-other-1`: seed 180 Halir, barren world: 2 from 750 Myr, 1999 / 2078 / 278 K
- `detail-spiked-other-1`: seed 181 Haver, steam world: 1 from 59.3 Myr, 2468 / 3284 / 3058 K
- `detail-spiked-other-1`: seed 181 Nol, steam world: 2 from 17.8 Myr, 1904 / 1833 / 1930 K
- `detail-spiked-other-1`: seed 181 Tamion, lava world: 3 from 31.0 Myr, 2422 / 3285 / 2609 K
- `detail-spiked-other-1`: seed 181 Viraa, steam world: 1 from 100 Myr, 1751 / 3564 / 2294 K
- `detail-spiked-other-1`: seed 181 Zemia, steam world: 1 from 78.3 Myr, 2596 / 5820 / 5219 K
- `detail-spiked-other-1`: seed 181 Zenos, carbon dioxide world: 1 from 29.8 Myr, 1284 / 1964 / 1398 K
- `detail-spiked-other-1`: seed 185 Ketus, barren world: 1 from 75.0 Myr, 2264 / 361 / 1401 K
- `detail-spiked-other-1`: seed 185 Momim, ice world: 1 from 11.6 Myr, 155 / 2100 / 2087 K
- `detail-spiked-other-1`: seed 185 Norath, carbon dioxide world: 2 from 28.8 Myr, 1268 / 3397 / 2490 K
- `detail-spiked-other-1`: seed 185 Zenos, desert world: 2 from 16.5 Myr, 1299 / 3153 / 2542 K
- `detail-spiked-other-1`: seed 185 Zeveon, living world: 1 from 61.4 Myr, 289 / 3773 / 2863 K
- `detail-spiked-other-1`: seed 191 Elnom, steam world: 1 from 67.1 Myr, 1994 / 8950 / 4036 K
- `detail-spiked-other-1`: seed 191 Kemith, snowball world: 1 from 2915 Myr, 223 / 278 / 248 K
- `detail-spiked-other-1`: seed 191 Kenon, barren world: 1 from 316 Myr, 1950 / 273 / 1400 K
- `detail-spiked-other-1`: seed 191 Morar, carbon dioxide world: 1 from 75.0 Myr, 2350 / 562 / 1406 K
- `detail-spiked-other-1`: seed 191 Surath, carbon dioxide world: 4 from 23.7 Myr, 1821 / 1834 / 1781 K
- `detail-spiked-other-1`: seed 191 Surax, carbon dioxide world: 1 from 18.0 Myr, 2041 / 5097 / 3287 K
- `detail-spiked-other-1`: seed 194 Ellir, barren world: 2 from 14.7 Myr, 1436 / 849 / 1023 K
- `detail-spiked-other-1`: seed 194 Tatua, barren world: 1 from 1334 Myr, 2296 / 2309 / 2240 K
- `detail-spiked-other-1`: seed 198 Haven, steam world: 1 from 100 Myr, 1997 / 7328 / 3289 K
- `detail-spiked-other-1`: seed 198 Kerath, steam world: 1 from 100 Myr, 1880 / 4461 / 2080 K
- `detail-spiked-other-2`: seed 13 Armion, steam world: 1 from 28.3 Myr, 1709 / 3838 / 3689 K
- `detail-spiked-other-2`: seed 13 Havex, carbon dioxide world: 2 from 11.5 Myr, 519 / 509 / 532 K
- `detail-spiked-other-2`: seed 13 Nonom, carbon dioxide world: 1 from 90.7 Myr, 1952 / 2694 / 1953 K
- `detail-spiked-other-2`: seed 13 Tatus, carbon dioxide world: 1 from 33.1 Myr, 2318 / 2717 / 2335 K
- `detail-spiked-other-2`: seed 13 Vidon, carbon dioxide world: 1 from 1778 Myr, 2141 / 2173 / 2121 K
- `detail-spiked-other-2`: seed 15 Sumin, oxygen world: 4 from 100 Myr, 1752 / 1922 / 1849 K
- `detail-spiked-other-2`: seed 17 Hais, snowball world: 1 from 39.0 Myr, 332 / 281 / 294 K
- `detail-spiked-other-2`: seed 34 Notux, steam world: 1 from 100 Myr, 2410 / 3357 / 3080 K
- `detail-spiked-other-2`: seed 34 Olvea, steam world: 1 from 100 Myr, 2285 / 3179 / 2304 K
- `detail-spiked-other-2`: seed 34 Rinox, steam world: 1 from 100 Myr, 2751 / 2854 / 2812 K
- `detail-spiked-other-2`: seed 34 Rishaa, lava world: 1 from 100 Myr, 1620 / 1186 / 1202 K
- `detail-spiked-other-2`: seed 37 Rituis, carbon dioxide world: 1 from 100 Myr, 2811 / 3240 / 2830 K
- `detail-spiked-other-2`: seed 37 Vishan, lava world: 1 from 11.5 Myr, 1533 / 1522 / 1535 K
- `detail-spiked-other-2`: seed 47 Hax, oxygen world: 4 from 750 Myr, 2039 / 2011 / 2034 K
- `detail-spiked-other-2`: seed 60 Elon, barren world: 2 from 12.0 Myr, 1391 / 693 / 743 K
- `detail-spiked-other-2`: seed 60 Rituth, barren world: 3 from 13.8 Myr, 1785 / 6232 / 818 K
- `detail-spiked-other-2`: seed 62 Artux, carbon dioxide world: 2 from 18.3 Myr, 1999 / 4716 / 3890 K
- `detail-spiked-other-2`: seed 62 Eltul, oxygen world: 3 from 20.9 Myr, 1281 / 2967 / 2383 K
- `detail-spiked-other-2`: seed 62 Suver, barren world: 1 from 95.2 Myr, 2056 / 3459 / 2842 K
- `detail-spiked-other-2`: seed 72 Ellin, barren world: 1 from 17.8 Myr, 1725 / 378 / 1402 K
- `detail-spiked-other-2`: seed 72 Kedom, lava world: 1 from 119 Myr, 2135 / 2103 / 2114 K
- `detail-spiked-other-2`: seed 72 Modois, living world: 1 from 25.5 Myr, 329 / 3159 / 3135 K
- `detail-spiked-other-2`: seed 72 Oldol, steam world: 1 from 91.0 Myr, 2569 / 3099 / 3004 K
- `detail-spiked-other-2`: seed 81 Olmia, barren world: 2 from 14.7 Myr, 1998 / 7326 / 7085 K
- `detail-spiked-other-2`: seed 83 Surax, barren world: 1 from 237 Myr, 572 / 1333 / 571 K
- `detail-spiked-other-2`: seed 102 Zelith, barren world: 3 from 23.7 Myr, 737 / 752 / 728 K
- `detail-spiked-other-2`: seed 107 Has, steam world: 1 from 100 Myr, 3054 / 3752 / 3695 K
- `detail-spiked-other-2`: seed 107 Molil, steam world: 2 from 10.7 Myr, 1585 / 999 / 2136 K
- `detail-spiked-other-2`: seed 107 Tadol, steam world: 1 from 10.7 Myr, 839 / 824 / 1516 K
- `detail-spiked-other-2`: seed 107 Tar, steam world: 1 from 100 Myr, 2823 / 2844 / 2823 K
- `detail-spiked-other-2`: seed 107 Tatum, steam world: 1 from 100 Myr, 2588 / 2890 / 2617 K
- `detail-spiked-other-2`: seed 116 Arlis, snowball world: 1 from 27.4 Myr, 2105 / 1642 / 1714 K
- `detail-spiked-other-2`: seed 116 Morar, ice world: 1 from 15.4 Myr, 1182 / 1207 / 286 K
- `detail-spiked-other-2`: seed 117 Vishar, barren world: 1 from 42.2 Myr, 2479 / 467 / 1402 K
- `detail-spiked-other-2`: seed 118 Noves, barren world: 1 from 64.9 Myr, 2350 / 391 / 1402 K
- `detail-spiked-other-2`: seed 121 Moliis, steam world: 1 from 100 Myr, 2214 / 5628 / 4242 K
- `detail-spiked-other-2`: seed 121 Molir, steam world: 1 from 67.8 Myr, 3213 / 3383 / 3195 K
- `detail-spiked-other-2`: seed 121 Olvem, steam world: 1 from 88.5 Myr, 2567 / 4255 / 3585 K
- `detail-spiked-other-2`: seed 121 Ria, steam world: 1 from 100 Myr, 2177 / 3169 / 2184 K
- `detail-spiked-other-2`: seed 121 Rix, steam world: 1 from 100 Myr, 2402 / 2504 / 2426 K
- `detail-spiked-other-2`: seed 121 Sumil, steam world: 1 from 84.4 Myr, 2293 / 2805 / 2422 K
- `detail-spiked-other-2`: seed 121 Vimion, barren world: 3 from 154 Myr, 874 / 1643 / 873 K
- `detail-spiked-other-2`: seed 125 Ridoon, barren world: 1 from 319 Myr, 794 / 811 / 791 K
- `detail-spiked-other-2`: seed 125 Vishan, barren world: 1 from 319 Myr, 808 / 824 / 805 K
- `detail-spiked-other-2`: seed 126 Elvex, steam world: 1 from 100 Myr, 2113 / 2543 / 2133 K
- `detail-spiked-other-2`: seed 126 Kever, lava world: 2 from 99.9 Myr, 2975 / 2939 / 5277 K
- `detail-spiked-other-2`: seed 126 Olnoon, steam world: 1 from 100 Myr, 2012 / 5305 / 3406 K
- `detail-spiked-other-2`: seed 126 Sunox, steam world: 1 from 100 Myr, 2330 / 2665 / 2342 K
- `detail-spiked-other-2`: seed 126 Tais, lava world: 3 from 101 Myr, 2385 / 1820 / 1841 K
- `detail-spiked-other-2`: seed 127 Sulir, lava world: 11 from 185 Myr, 979 / 1005 / 962 K
- `detail-spiked-other-2`: seed 140 Sumiis, barren world: 1 from 11.5 Myr, 826 / 810 / 937 K
- `detail-spiked-other-2`: seed 144 Kelim, barren world: 2 from 687 Myr, 593 / 570 / 625 K
- `detail-spiked-other-2`: seed 146 Zemix, barren world: 6 from 36.5 Myr, 1141 / 1165 / 1142 K
- `detail-spiked-other-2`: seed 149 Vis, barren world: 1 from 11.5 Myr, 587 / 576 / 1400 K
- `detail-spiked-other-2`: seed 151 Hanor, barren world: 10 from 12.7 Myr, 1875 / 1864 / 3863 K
- `detail-spiked-other-2`: seed 151 Nomil, barren world: 2 from 30.5 Myr, 1103 / 1068 / 1113 K
- `detail-spiked-other-2`: seed 151 Riis, carbon dioxide world: 3 from 27.0 Myr, 1501 / 2790 / 2676 K
- `detail-spiked-other-2`: seed 153 Sunois, oxygen world: 1 from 4217 Myr, 813 / 703 / 723 K
- `detail-spiked-other-2`: seed 161 Olnom, barren world: 1 from 750 Myr, 2705 / 384 / 1402 K
- `detail-spiked-other-2`: seed 165 Olves, barren world: 2 from 11.5 Myr, 1909 / 1802 / 1999 K
- `detail-spiked-other-2`: seed 176 Rimith, barren world: 1 from 31.6 Myr, 2443 / 471 / 521 K
- `detail-spiked-other-2`: seed 176 Zel, barren world: 2 from 17.8 Myr, 2132 / 2146 / 2000 K
- `detail-spiked-other-2`: seed 180 Halir, barren world: 2 from 750 Myr, 2006 / 2078 / 278 K
- `detail-spiked-other-2`: seed 181 Haver, steam world: 1 from 59.3 Myr, 2468 / 3284 / 3129 K
- `detail-spiked-other-2`: seed 181 Nol, steam world: 5 from 17.8 Myr, 1843 / 1905 / 1871 K
- `detail-spiked-other-2`: seed 181 Tamion, lava world: 1 from 31.0 Myr, 2422 / 3284 / 2609 K
- `detail-spiked-other-2`: seed 181 Viraa, steam world: 1 from 100 Myr, 1889 / 3564 / 2485 K
- `detail-spiked-other-2`: seed 181 Zemia, steam world: 2 from 36.5 Myr, 2066 / 2041 / 2208 K
- `detail-spiked-other-2`: seed 181 Zenos, carbon dioxide world: 2 from 29.8 Myr, 1284 / 2005 / 1403 K
- `detail-spiked-other-2`: seed 185 Ketus, barren world: 1 from 64.9 Myr, 2251 / 361 / 1401 K
- `detail-spiked-other-2`: seed 185 Momim, ice world: 1 from 11.6 Myr, 154 / 2100 / 2087 K
- `detail-spiked-other-2`: seed 185 Norath, carbon dioxide world: 2 from 28.8 Myr, 1270 / 3397 / 2490 K
- `detail-spiked-other-2`: seed 185 Zenos, desert world: 3 from 16.5 Myr, 1299 / 3153 / 2543 K
- `detail-spiked-other-2`: seed 185 Zeveon, living world: 1 from 61.4 Myr, 289 / 3773 / 2863 K
- `detail-spiked-other-2`: seed 191 Elnom, steam world: 1 from 67.1 Myr, 1994 / 8950 / 4036 K
- `detail-spiked-other-2`: seed 191 Morar, carbon dioxide world: 3 from 75.0 Myr, 1626 / 1376 / 1389 K
- `detail-spiked-other-2`: seed 191 Surath, carbon dioxide world: 2 from 97.9 Myr, 1999 / 5015 / 3520 K
- `detail-spiked-other-2`: seed 191 Surax, carbon dioxide world: 1 from 18.0 Myr, 2041 / 5097 / 3287 K
- `detail-spiked-other-2`: seed 194 Ellir, barren world: 1 from 14.7 Myr, 1435 / 849 / 1023 K
- `detail-spiked-other-2`: seed 198 Haven, steam world: 1 from 100 Myr, 1997 / 7328 / 3560 K
- `detail-spiked-other-2`: seed 198 Kerath, steam world: 1 from 100 Myr, 1880 / 4460 / 2264 K
- `detail-spiked-other-4`: seed 13 Armion, steam world: 1 from 28.3 Myr, 1709 / 3838 / 3777 K
- `detail-spiked-other-4`: seed 13 Nonom, carbon dioxide world: 2 from 12.5 Myr, 633 / 659 / 642 K
- `detail-spiked-other-4`: seed 13 Tatus, carbon dioxide world: 1 from 33.1 Myr, 2318 / 2729 / 2336 K
- `detail-spiked-other-4`: seed 13 Vidon, carbon dioxide world: 1 from 1778 Myr, 2147 / 2166 / 2123 K
- `detail-spiked-other-4`: seed 15 Sumin, oxygen world: 2 from 93.1 Myr, 1752 / 1890 / 1835 K
- `detail-spiked-other-4`: seed 29 Rinon, snowball world: 1 from 22.1 Myr, 1818 / 1637 / 1711 K
- `detail-spiked-other-4`: seed 34 Notux, steam world: 1 from 100 Myr, 2410 / 3357 / 3082 K
- `detail-spiked-other-4`: seed 34 Olvea, steam world: 1 from 100 Myr, 2285 / 3180 / 2308 K
- `detail-spiked-other-4`: seed 34 Rinox, steam world: 1 from 100 Myr, 2751 / 2855 / 2813 K
- `detail-spiked-other-4`: seed 37 Rituis, carbon dioxide world: 1 from 100 Myr, 2812 / 3241 / 2830 K
- `detail-spiked-other-4`: seed 47 Hax, oxygen world: 2 from 806 Myr, 2011 / 2023 / 1902 K
- `detail-spiked-other-4`: seed 60 Elon, barren world: 1 from 12.0 Myr, 1391 / 693 / 750 K
- `detail-spiked-other-4`: seed 60 Rituth, barren world: 3 from 13.8 Myr, 1785 / 6232 / 818 K
- `detail-spiked-other-4`: seed 62 Artux, carbon dioxide world: 2 from 16.5 Myr, 1867 / 1772 / 1999 K
- `detail-spiked-other-4`: seed 62 Eltul, oxygen world: 2 from 20.9 Myr, 1282 / 2967 / 2585 K
- `detail-spiked-other-4`: seed 62 Suver, barren world: 1 from 95.2 Myr, 2059 / 3457 / 2841 K
- `detail-spiked-other-4`: seed 63 Viven, barren world: 1 from 11.5 Myr, 1836 / 398 / 1401 K
- `detail-spiked-other-4`: seed 72 Ellin, barren world: 1 from 17.8 Myr, 1683 / 378 / 1402 K
- `detail-spiked-other-4`: seed 72 Modois, living world: 1 from 25.5 Myr, 328 / 3159 / 3135 K
- `detail-spiked-other-4`: seed 72 Oldol, steam world: 1 from 91.0 Myr, 2569 / 3099 / 3037 K
- `detail-spiked-other-4`: seed 72 Zeves, barren world: 1 from 392 Myr, 793 / 322 / 332 K
- `detail-spiked-other-4`: seed 81 Olmia, barren world: 2 from 14.7 Myr, 1998 / 7326 / 7085 K
- `detail-spiked-other-4`: seed 83 Surax, barren world: 2 from 205 Myr, 572 / 1335 / 570 K
- `detail-spiked-other-4`: seed 102 Zelith, barren world: 1 from 23.9 Myr, 752 / 728 / 775 K
- `detail-spiked-other-4`: seed 107 Has, steam world: 1 from 100 Myr, 3054 / 3752 / 3695 K
- `detail-spiked-other-4`: seed 107 Molil, steam world: 2 from 10.7 Myr, 1564 / 998 / 1837 K
- `detail-spiked-other-4`: seed 107 Tadol, steam world: 1 from 10.7 Myr, 838 / 824 / 1125 K
- `detail-spiked-other-4`: seed 107 Tar, steam world: 1 from 100 Myr, 2824 / 2844 / 2824 K
- `detail-spiked-other-4`: seed 107 Tatum, steam world: 1 from 100 Myr, 2589 / 2890 / 2617 K
- `detail-spiked-other-4`: seed 116 Arlis, snowball world: 1 from 27.4 Myr, 2005 / 1670 / 1698 K
- `detail-spiked-other-4`: seed 116 Morar, ice world: 1 from 15.4 Myr, 1187 / 1200 / 286 K
- `detail-spiked-other-4`: seed 117 Vishar, barren world: 1 from 39.2 Myr, 2403 / 472 / 1402 K
- `detail-spiked-other-4`: seed 118 Noves, barren world: 1 from 64.9 Myr, 2191 / 391 / 1402 K
- `detail-spiked-other-4`: seed 121 Ketul, steam world: 1 from 15.4 Myr, 1471 / 1453 / 1942 K
- `detail-spiked-other-4`: seed 121 Moliis, steam world: 1 from 100 Myr, 2214 / 5629 / 4242 K
- `detail-spiked-other-4`: seed 121 Molir, steam world: 2 from 15.4 Myr, 1898 / 1866 / 2630 K
- `detail-spiked-other-4`: seed 121 Olvem, steam world: 1 from 88.5 Myr, 2567 / 4255 / 3585 K
- `detail-spiked-other-4`: seed 121 Ria, steam world: 1 from 100 Myr, 2177 / 3169 / 2216 K
- `detail-spiked-other-4`: seed 121 Rix, steam world: 2 from 15.4 Myr, 1117 / 1105 / 2246 K
- `detail-spiked-other-4`: seed 121 Sumil, steam world: 1 from 84.4 Myr, 2293 / 2805 / 2422 K
- `detail-spiked-other-4`: seed 121 Vimion, barren world: 4 from 143 Myr, 874 / 1644 / 870 K
- `detail-spiked-other-4`: seed 125 Ridoon, barren world: 2 from 56.2 Myr, 1168 / 1196 / 696 K
- `detail-spiked-other-4`: seed 125 Vishan, barren world: 1 from 319 Myr, 808 / 824 / 805 K
- `detail-spiked-other-4`: seed 126 Elvex, steam world: 1 from 100 Myr, 2113 / 2543 / 2133 K
- `detail-spiked-other-4`: seed 126 Kever, lava world: 2 from 99.9 Myr, 2961 / 2943 / 5299 K
- `detail-spiked-other-4`: seed 126 Olnoon, steam world: 1 from 100 Myr, 2012 / 5305 / 3649 K
- `detail-spiked-other-4`: seed 126 Sunox, steam world: 1 from 100 Myr, 2331 / 2665 / 2342 K
- `detail-spiked-other-4`: seed 126 Tais, lava world: 3 from 101 Myr, 2384 / 1819 / 1835 K
- `detail-spiked-other-4`: seed 127 Sulir, lava world: 19 from 185 Myr, 979 / 1005 / 962 K
- `detail-spiked-other-4`: seed 144 Kelim, barren world: 1 from 750 Myr, 572 / 633 / 409 K
- `detail-spiked-other-4`: seed 146 Zemix, barren world: 4 from 45.3 Myr, 1141 / 1128 / 2506 K
- `detail-spiked-other-4`: seed 151 Hanor, barren world: 8 from 12.7 Myr, 1864 / 3864 / 2920 K
- `detail-spiked-other-4`: seed 151 Nomil, barren world: 2 from 30.5 Myr, 1103 / 1067 / 1113 K
- `detail-spiked-other-4`: seed 151 Riis, carbon dioxide world: 2 from 27.0 Myr, 1504 / 2790 / 2676 K
- `detail-spiked-other-4`: seed 161 Olnom, barren world: 1 from 750 Myr, 2487 / 384 / 1403 K
- `detail-spiked-other-4`: seed 165 Olves, barren world: 1 from 19.3 Myr, 1999 / 4795 / 4761 K
- `detail-spiked-other-4`: seed 176 Rimith, barren world: 1 from 29.4 Myr, 2328 / 476 / 526 K
- `detail-spiked-other-4`: seed 180 Halir, barren world: 2 from 806 Myr, 2080 / 2130 / 278 K
- `detail-spiked-other-4`: seed 181 Haver, steam world: 1 from 59.3 Myr, 2469 / 3284 / 3245 K
- `detail-spiked-other-4`: seed 181 Nol, steam world: 5 from 17.8 Myr, 1878 / 1909 / 1894 K
- `detail-spiked-other-4`: seed 181 Tamion, lava world: 1 from 31.0 Myr, 2422 / 3284 / 2609 K
- `detail-spiked-other-4`: seed 181 Viraa, steam world: 1 from 100 Myr, 1901 / 3564 / 2681 K
- `detail-spiked-other-4`: seed 181 Zemia, steam world: 1 from 78.3 Myr, 2596 / 5820 / 5635 K
- `detail-spiked-other-4`: seed 181 Zenos, carbon dioxide world: 1 from 29.8 Myr, 1289 / 2139 / 1421 K
- `detail-spiked-other-4`: seed 183 Vinor, barren world: 2 from 133 Myr, 2139 / 2094 / 2106 K
- `detail-spiked-other-4`: seed 185 Ketus, barren world: 1 from 64.9 Myr, 2197 / 361 / 1401 K
- `detail-spiked-other-4`: seed 185 Momim, ice world: 1 from 11.6 Myr, 155 / 2100 / 2087 K
- `detail-spiked-other-4`: seed 185 Norath, carbon dioxide world: 2 from 28.8 Myr, 1272 / 3397 / 2924 K
- `detail-spiked-other-4`: seed 185 Zenos, desert world: 3 from 16.5 Myr, 1299 / 3153 / 3102 K
- `detail-spiked-other-4`: seed 185 Zeveon, living world: 2 from 32.7 Myr, 250 / 281 / 268 K
- `detail-spiked-other-4`: seed 190 Elshath, barren world: 1 from 21.3 Myr, 1400 / 696 / 710 K
- `detail-spiked-other-4`: seed 191 Elnom, steam world: 3 from 19.1 Myr, 1915 / 1951 / 1933 K
- `detail-spiked-other-4`: seed 191 Kenon, barren world: 1 from 286 Myr, 1543 / 273 / 1400 K
- `detail-spiked-other-4`: seed 191 Morar, carbon dioxide world: 2 from 14.0 Myr, 2277 / 4530 / 3806 K
- `detail-spiked-other-4`: seed 191 Surath, carbon dioxide world: 3 from 29.4 Myr, 1850 / 1829 / 1977 K
- `detail-spiked-other-4`: seed 191 Surax, carbon dioxide world: 1 from 18.0 Myr, 2041 / 5097 / 3304 K
- `detail-spiked-other-4`: seed 194 Ellir, barren world: 1 from 14.7 Myr, 1434 / 849 / 1023 K
- `detail-spiked-other-4`: seed 198 Haven, steam world: 1 from 100 Myr, 1997 / 7328 / 3881 K
- `detail-spiked-other-4`: seed 198 Kerath, steam world: 1 from 100 Myr, 1880 / 4460 / 2493 K

Unconverged: the systems in which each solver (`SOLVERS` in `src/solve.ts`) ran out of rounds before its tolerance, `rounds` without coming back to a round it had, in what they rest on while they were laid, at detail 1 for every system and at details 1, 2, 4 for the first 200. The row `number` is no solver: it counts the systems in which a value that is not a number was read, and stays 0. `rise-jump` closed round a jump of the climate itself, which no more rounds would meet. A result taken from a store carries the solvers that missed in it, so a system counts once however often it reads one. The count is a record: no answer reads it. A solver that seldom misses, any but `rounds`, `width`, `event`, `cold-trap`, `rime`, `rise`, `rise-jump`, is named below with the systems it missed in.

| Solver | detail 1, 1 500 systems | detail 1, first 200 | detail 2, first 200 | detail 4, first 200 |
| --- | ---: | ---: | ---: | ---: |
| `rounds` | 10 | 2 | 1 | 1 |
| `laying` | 0 | 0 | 0 | 0 |
| `leaving` | 0 | 0 | 0 | 0 |
| `width` | 48 | 6 | 6 | 6 |
| `walk-width` | 0 | 0 | 0 | 0 |
| `crossing` | 0 | 0 | 0 | 0 |
| `event` | 17 | 2 | 2 | 2 |
| `sending` | 0 | 0 | 0 | 0 |
| `root` | 0 | 0 | 0 | 0 |
| `relax` | 0 | 0 | 0 | 0 |
| `stirring` | 0 | 0 | 0 | 0 |
| `sharing` | 0 | 0 | 0 | 0 |
| `cold-trap` | 252 | 32 | 33 | 33 |
| `rime` | 305 | 42 | 40 | 39 |
| `rise` | 5 | 0 | 1 | 1 |
| `rise-jump` | 54 | 6 | 4 | 5 |
| `reach` | 0 | 0 | 0 | 0 |
| `loss-heat` | 0 | 0 | 0 | 0 |
| `orbit` | 0 | 0 | 0 | 0 |
| `vapor-heat` | 0 | 0 | 0 | 0 |
| `peak` | 0 | 0 | 0 | 0 |
| `ice-sending` | 0 | 0 | 0 | 0 |
| `vapor-flow` | 1 | 0 | 0 | 0 |
| `filling` | 0 | 0 | 0 | 0 |
| `escape` | 0 | 0 | 0 | 0 |
| `fled-share` | 0 | 0 | 0 | 0 |
| `fled-nitrogen` | 1 | 0 | 0 | 0 |
| `nights` | 0 | 0 | 0 | 0 |
| `number` | 0 | 0 | 0 | 0 |
| `mantle-oxygen` | 0 | 0 | 0 | 0 |
| `sea-heat` | 3 | 0 | 0 | 1 |
| `steps` | 11 | 2 | 2 | 2 |

- `vapor-flow`: seed 732 at detail 1
- `fled-nitrogen`: seed 1372 at detail 1
- `sea-heat`: seed 185 at detail 4
- `sea-heat`: seed 289 at detail 1
- `sea-heat`: seed 732 at detail 1
- `sea-heat`: seed 1372 at detail 1
- `steps`: seed 65 at detail 1
- `steps`: seed 65 at detail 2
- `steps`: seed 65 at detail 4
- `steps`: seed 162 at detail 1
- `steps`: seed 162 at detail 2
- `steps`: seed 162 at detail 4
- `steps`: seed 541 at detail 1
- `steps`: seed 544 at detail 1
- `steps`: seed 630 at detail 1
- `steps`: seed 732 at detail 1
- `steps`: seed 819 at detail 1
- `steps`: seed 953 at detail 1
- `steps`: seed 976 at detail 1
- `steps`: seed 1083 at detail 1
- `steps`: seed 1357 at detail 1
