Made by `pnpm census` from `packages/nature/src` 79def247cac97149, by the rows of `packages/nature/census` 01ff76fdbf77d804: 1500 systems of the set first (seeds 1 and up) in the process layout.

| Row | Number | Of | What is counted |
| --- | ---: | ---: | --- |
| `systems` | 1 500 |  | Systems made, each read at its own age. |
| `systems-sea` | 479 | 1 500 `systems` | Systems that hold a body counted in `sea`. |
| `bodies` | 26 924 |  | Bodies of those systems, stars, brown dwarfs and remnants among them. |
| `gas` | 2 186 | 26 924 `bodies` | Bodies with iron, rock or ice in them whose gas from the disk presses on what lies under it with 1000 bar or more: gas giants, ice giants and gas dwarfs, hot or not. |
| `solid` | 22 581 | 26 924 `bodies` | Bodies with iron, rock or ice in them that are not in `gas`: planets, moons and lumps. |
| `moons` | 9 019 | 22 581 `solid` | Solid bodies that circle a body with iron, rock or ice in it. |
| `sea` | 675 | 22 581 `solid` | Solid bodies with open water now: those whose class is ocean, sea, eyeball or living world. |
| `ocean` | 530 | 675 `sea` | Those whose class is ocean world. |
| `eyeball` | 132 | 675 `sea` | Those whose class is eyeball world. |
| `sea-m` | 520 | 675 `sea` | Bodies in `sea` that go round a star, brown dwarf or remnant under 3900 K, themselves or with their planet. |
| `sea-k` | 81 | 675 `sea` | Bodies in `sea` that go round a star, brown dwarf or remnant from 3900 to 5300 K, themselves or with their planet. |
| `sea-g` | 25 | 675 `sea` | Bodies in `sea` that go round a star, brown dwarf or remnant from 5300 to 6000 K, themselves or with their planet. |
| `sea-f` | 32 | 675 `sea` | Bodies in `sea` that go round a star, brown dwarf or remnant from 6000 to 7500 K, themselves or with their planet. |
| `sea-hotter` | 17 | 675 `sea` | Bodies in `sea` that go round a star, brown dwarf or remnant of 7500 K or more, themselves or with their planet. |
| `frozen-sea` | 30 | 22 581 `solid` | Solid bodies whose class is frozen sea world. |
| `snowball` | 134 | 22 581 `solid` | Solid bodies whose class is snowball world. |
| `steam` | 2 465 | 22 581 `solid` | Solid bodies whose class is steam world, steam body or steam lump. |
| `steam-m` | 1 106 | 2 465 `steam` | Bodies in `steam` that go round a star, brown dwarf or remnant under 3900 K, themselves or with their planet. |
| `steam-k` | 554 | 2 465 `steam` | Bodies in `steam` that go round a star, brown dwarf or remnant from 3900 to 5300 K, themselves or with their planet. |
| `steam-g` | 193 | 2 465 `steam` | Bodies in `steam` that go round a star, brown dwarf or remnant from 5300 to 6000 K, themselves or with their planet. |
| `steam-f` | 338 | 2 465 `steam` | Bodies in `steam` that go round a star, brown dwarf or remnant from 6000 to 7500 K, themselves or with their planet. |
| `steam-hotter` | 274 | 2 465 `steam` | Bodies in `steam` that go round a star, brown dwarf or remnant of 7500 K or more, themselves or with their planet. |
| `steam-bar` | 2 439 | 2 465 `steam` | Bodies in `steam` under more than 1 bar of air. |
| `steam-mantle` | 62 | 2 439 `steam-bar` | Those within 1 K of the ground over a mantle of 2000 K (`rockHeatAt`) at the pressure of their air. |
| `steam-unwalked` | 2 117 | 2 439 `steam-bar` | Those whose climate is not followed through a past. |
| `veiled` | 727 | 22 581 `solid` | Solid bodies under more than 10 atmospheres of air whose class is named by the gas that leads it by mass, or is veiled world. |
| `lava` | 340 | 22 581 `solid` | Solid bodies whose class is lava world, lava body or lava lump. |
| `ice` | 11 589 | 22 581 `solid` | Solid bodies whose class is ice world, ice body or ice lump. |
| `desert` | 388 | 22 581 `solid` | Solid bodies whose class is desert world, desert body or desert lump. |
| `barren` | 6 233 | 22 581 `solid` | Solid bodies whose class is barren world, barren body or barren lump. |
| `molten-some` | 2 637 | 22 581 `solid` | Solid bodies with some of their ground molten (`moltenOf` over 0). |
| `molten-half` | 2 273 | 22 581 `solid` | Solid bodies with half of their ground molten or more. |
| `oxygen-0.2` | 169 | 22 581 `solid` | Solid bodies under more than 0.2 bar of oxygen. |
| `oxygen-1` | 154 | 22 581 `solid` | Solid bodies under more than 1 bar of oxygen. |
| `oxygen-10` | 130 | 22 581 `solid` | Solid bodies under more than 10 bar of oxygen. |
| `oxygen-100` | 116 | 22 581 `solid` | Solid bodies under more than 100 bar of oxygen. |
| `oxygen-1000` | 73 | 22 581 `solid` | Solid bodies under more than 1000 bar of oxygen. |
| `oxygen-10000` | 12 | 22 581 `solid` | Solid bodies under more than 10000 bar of oxygen. |
| `oxygen-0.2-sea` | 4 | 169 `oxygen-0.2` | Those that are in `sea`. |
| `methane-1` | 316 | 22 581 `solid` | Solid bodies whose rock gave gas that reduces, holding more than 1 in a million of methane by mole, from their rock and the life in it. |
| `methane-10` | 287 | 22 581 `solid` | Solid bodies whose rock gave gas that reduces, holding more than 10 in a million of methane by mole, from their rock and the life in it. |
| `dioxide-0.1` | 1 390 | 22 581 `solid` | Solid bodies under more than 0.1 bar of carbon dioxide. |
| `capped` | 83 | 22 581 `solid` | Solid bodies whose cap of carbon dioxide covers the coldest tenth of them (`CAPPED`) over a cage of clathrate, so what it cannot hold there sinks. |
| `thin` | 16 228 | 22 581 `solid` | Solid bodies under less than 10 mbar of air. |
| `thin-100m` | 9 764 | 16 228 `thin` | Those with more than 100 m of water outside their rock, laid over them as ice of 917 kg/m³. |
| `thin-100m-iced` | 9 629 | 9 764 `thin-100m` | Those of them with ice over 0.95 of their face or more. |
| `thin-100m-warm` | 46 | 9 764 `thin-100m` | Those of them whose warmest band is over 273.15 K in the mean of the year. |
| `thin-1km` | 9 671 | 16 228 `thin` | Those with more than 1 km of water outside their rock, laid over them as ice of 917 kg/m³. |
| `thin-1km-iced` | 9 602 | 9 671 `thin-1km` | Those of them with ice over 0.95 of their face or more. |
| `thin-1km-warm` | 19 | 9 671 `thin-1km` | Those of them whose warmest band is over 273.15 K in the mean of the year. |
| `thin-10km` | 8 954 | 16 228 `thin` | Those with more than 10 km of water outside their rock, laid over them as ice of 917 kg/m³. |
| `thin-10km-iced` | 8 946 | 8 954 `thin-10km` | Those of them with ice over 0.95 of their face or more. |
| `thin-10km-warm` | 1 | 8 954 `thin-10km` | Those of them whose warmest band is over 273.15 K in the mean of the year. |
| `walked` | 4 218 | 22 581 `solid` | Solid bodies whose climate is followed through a past of one step or more; that of the others is found at the age read alone. |
| `zone` | 596 | 22 581 `solid` | Solid bodies of 0.1 to 10 Earths with 10^-5 of their mass or more as water outside their rock, between the runaway greenhouse for their mass and the maximum greenhouse of Kopparapu and others (2014) of a star on the main sequence of 2600 to 7200 K. |
| `zone-open` | 215 | 596 `zone` | Those with 10 mbar of air or more and open water, below 330 K. |
| `zone-hot` | 157 | 596 `zone` | Those with 10 mbar of air or more at 330 K or more. |
| `zone-cycling` | 0 | 596 `zone` | Those with 10 mbar of air or more and no open water, below 330 K, whose last step of the past takes turns between frozen and open. |
| `zone-frozen` | 92 | 596 `zone` | Those with 10 mbar of air or more and no open water, below 330 K, that do not cycle. |
| `zone-thin` | 132 | 596 `zone` | Those under less than 10 mbar of air. |
| `braked` | 7 380 | 22 581 `solid` | Solid bodies that circle a star, brown dwarf or remnant and whose spin it has braked to a whole or half number of turns an orbit. |
| `braked-1` | 7 298 | 7 380 `braked` | Those that turn once an orbit. |
| `braked-3:2` | 70 | 7 380 `braked` | Those that turn three times in two orbits. |
| `living` | 99 | 22 581 `solid` | Solid bodies alive at their age. |
| `living-m` | 80 | 99 `living` | Bodies in `living` that go round a star, brown dwarf or remnant under 3900 K, themselves or with their planet. |
| `living-k` | 9 | 99 `living` | Bodies in `living` that go round a star, brown dwarf or remnant from 3900 to 5300 K, themselves or with their planet. |
| `living-g` | 0 | 99 `living` | Bodies in `living` that go round a star, brown dwarf or remnant from 5300 to 6000 K, themselves or with their planet. |
| `living-f` | 6 | 99 `living` | Bodies in `living` that go round a star, brown dwarf or remnant from 6000 to 7500 K, themselves or with their planet. |
| `living-hotter` | 4 | 99 `living` | Bodies in `living` that go round a star, brown dwarf or remnant of 7500 K or more, themselves or with their planet. |
| `living-methane-10` | 21 | 99 `living` | Those holding more than 10 in a million of methane by mole. |
| `living-methane-100` | 19 | 99 `living` | Those holding more than 100 in a million of methane by mole, the least of the Archean. |
| `living-haze-due` | 5 | 19 `living-methane-100` | Those whose methane is at least a tenth of their carbon dioxide by mole, where haze would form; haze is not made. |
| `living-oxygen` | 0 | 99 `living` | Those whose oxygen is over 10^-5 of the Earth's now, 0.2095 by mole, from life or not. |
| `living-oxygenic` | 3 | 99 `living` | Those whose life makes oxygen at their age. |
| `living-oxygenic-risen` | 0 | 3 `living-oxygenic` | Those whose oxygen is over 10^-5 of the Earth's now. |
| `living-ever` | 125 | 22 581 `solid` | Solid bodies in which life began at least once. |
| `living-again` | 42 | 125 `living-ever` | Those in which it began again after an end. |
| `living-ended-dry` | 9 | 125 `living-ever` | Those not alive at their age whose life last ended as their sea dried away. |
| `living-ended-hot` | 8 | 125 `living-ever` | Those not alive at their age whose life last ended as their coldest band passed 395 K. |
| `window` | 242 | 22 581 `solid` | Solid bodies whose window to life was ever open, by the surface or by vents. |
| `window-surface` | 1 | 242 `window` | Those open by the surface alone. |
| `window-vents` | 219 | 242 `window` | Those open by vents alone. |
| `window-both` | 22 | 242 `window` | Those open by both, at one time or another. |
| `habitable-lifeless` | 43 | 22 581 `solid` | Solid bodies with a billion years or more open to life under 395 K in which life never began. |
| `stars` | 1 985 | 26 924 `bodies` | Bodies born as stars of 0.075 Suns or more, remnants among them. |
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
| `stars-surveyed` | 927 | 1 702 `stars-prime` | Those of 0.2 to 5 Suns with no other star giving a hundredth of their light or more 0.02 to 3 arcseconds from them on the sky at 45.2 parsecs. |
| `stars-surveyed-weighed` | 2458.3 | 927 `stars-surveyed` | Those weighed each by their mass over 1.75 Suns to the power −0.85, as equation 7 of Nielsen and others (2019) weighs brown dwarfs by the mass of their star. |
| `stars-imaging` | 174 | 927 `stars-surveyed` | Those of 1.5 to 5 Suns. |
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
| `planets` | 15 557 | 26 924 `bodies` | Bodies with iron, rock or ice in them under 13 Jupiters that circle a star, brown dwarf or remnant. |
| `imaged` | 0 | 15 557 `planets` | Planets of 5 to 13 Jupiters from 10 to 100 AU around a star in `stars-imaging`, each counted. |
| `dwarfs` | 17 | 26 924 `bodies` | Bodies of 13 to 80 Jupiters from 10 to 100 AU around a star in `stars-surveyed`, born as a star or in the disk, each counted. |
| `giants` | 302 | 26 924 `bodies` | Bodies but stars of 0.075 Suns or more around a star, brown dwarf or remnant, of M sin i from 30 to 6000 Earths. |
| `giants-stretch-0` | 258 | 302 `giants` | Those with a stretch from 0 to 0.1. |
| `giants-stretch-0.1` | 24 | 302 `giants` | Those with a stretch from 0.1 to 0.3. |
| `giants-stretch-0.3` | 5 | 302 `giants` | Those with a stretch from 0.3 to 0.5. |
| `giants-stretch-0.5` | 15 | 302 `giants` | Those with a stretch from 0.5 to 1. |
| `giants-sun` | 70 | 302 `giants` | Those that circle a star in `suns`. |
| `giants-sun-0.03` | 22 | 70 `giants-sun` | Those from 0.03 to 0.105 AU. |
| `giants-sun-0.1` | 6 | 70 `giants-sun` | Those from 0.105 to 0.37 AU. |
| `giants-sun-0.4` | 5 | 70 `giants-sun` | Those from 0.37 to 1.3 AU. |
| `giants-sun-1.3` | 10 | 70 `giants-sun` | Those from 1.3 to 4.6 AU. |
| `giants-sun-4.6` | 8 | 70 `giants-sun` | Those from 4.6 to 16 AU. |
| `giants-sun-16` | 3 | 70 `giants-sun` | Those from 16 to 30 AU. |
| `small-fgk` | 1 025 | 15 557 `planets` | Planets of 1 to 4 Earth radii on orbits of 0.5 to 128 days around a star in `fgk`. |
| `small-fgk-1-0.5` | 197 | 1 025 `small-fgk` | Those of 1 to 2 Earth radii on orbits of 0.5 to 8 days. |
| `small-fgk-1-8` | 197 | 1 025 `small-fgk` | Those of 1 to 2 Earth radii on orbits of 8 to 32 days. |
| `small-fgk-1-32` | 186 | 1 025 `small-fgk` | Those of 1 to 2 Earth radii on orbits of 32 to 128 days. |
| `small-fgk-2-0.5` | 272 | 1 025 `small-fgk` | Those of 2 to 4 Earth radii on orbits of 0.5 to 8 days. |
| `small-fgk-2-8` | 106 | 1 025 `small-fgk` | Those of 2 to 4 Earth radii on orbits of 8 to 32 days. |
| `small-fgk-2-32` | 67 | 1 025 `small-fgk` | Those of 2 to 4 Earth radii on orbits of 32 to 128 days. |
| `hab-zone` | 27 | 15 557 `planets` | Planets of 0.5 to 1.5 Earth radii around a star in `hab` whose light at their half-axis lies between the runaway greenhouse of an Earth and the maximum greenhouse of Kopparapu and others (2014). |
| `hab-zone-alone` | 14 | 27 `hab-zone` | Those whose star has no other star. |
| `lenses-cold` | 36 | 15 557 `planets` | Planets around a star in `lenses` of 5·10^-5 to 0.03 of its mass whose separation on the sky over 8.1 AU times its mass in Suns, the separation of Suzuki and others (2016), is from 0.3 to 5. |
| `pairs` | 2 712 | 15 557 `planets` | Planets of 1 Earth radius or more on orbits shorter than 100 days with another such planet next inside them around their star: each pair counted by its outer planet. |
| `pairs-hill-10` | 12 | 2 712 `pairs` | Those whose orbits lie under 10 mutual Hill radii apart. |
| `pairs-hill-20` | 818 | 2 712 `pairs` | Those whose orbits lie 10 to 20 mutual Hill radii apart. |
| `pairs-hill-wide` | 1 882 | 2 712 `pairs` | Those whose orbits lie 20 or more mutual Hill radii apart. |
| `pairs-like` | 1 969 | 2 712 `pairs` | Those whose outer planet is under 1.14 times as wide as the inner one. |
| `pairs-larger` | 1 447 | 2 712 `pairs` | Those whose outer planet is the larger. |
| `inner-many` | 3 673 | 15 557 `planets` | Planets of 1 Earth radius or more on orbits shorter than 100 days with another such planet around their star. |
| `inner-many-round` | 3 184 | 3 673 `inner-many` | Those with a stretch under 0.05. |
| `inner-many-stretched` | 162 | 3 673 `inner-many` | Those with a stretch of 0.1 or more. |
| `rocky` | 214 | 15 557 `planets` | Planets of 0.5 to 10 Earths under 2 Earth radii with no gas from the disk and under 0.05 of ice around a star in its prime of 4500 to 6500 K. |
| `rocky-poor` | 1 | 214 `rocky` | Those whose iron is under 0.25 of their iron and rock. |
| `rocky-rich` | 0 | 214 `rocky` | Those whose iron is of 0.40 or more of their iron and rock. |
| `rocky-below` | 0 | 214 `rocky` | Those whose iron share is under that of the solids of their cloud by more than 0.05 inside the sulfur line. |
| `rocky-own` | 212 | 214 `rocky` | Those whose iron share is within 0.05 of that of the solids of their cloud inside the sulfur line. |
| `rocky-above` | 2 | 214 `rocky` | Those whose iron share is over that of the solids of their cloud by 0.05 or more inside the sulfur line. |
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
| 32 to 100 | sky | 39 | 31 | 30.13 | 1.03 ± 0.18 | 0.62 (0.39 to 0.85) |
| 100 to 320 | sky | 27 | 20 | 20.81 | 0.96 ± 0.21 | 0.87 (0.65 to 1.09) |

Tracks: the planets in gas under 0.3 Jupiters, whose heat from inside is read from the table of tracks of cooling (`GAS_COOLINGS` in `src/coolings.ts`), and those of them past where it was made. Each of these reads the value the table has at its edge.

| Planets | Number |
| --- | ---: |
| read from the table | 1 863 |
| lighter than its lightest | 0 |
| next to a share of gas at which the full track finds no width | 1 |

Flaws: solid bodies whose parts disagree with each other by `flawsOf`, the flaws `pnpm consistency` finds, in each system above at its own age and in the first 1 000 made again at 0.03 billion years. A flaw fails the census, naming its seed, body and flaw, and no sheet is written, so each count of flawed bodies here is 0.

| Read at | Systems | Solid bodies | Flawed |
| --- | ---: | ---: | ---: |
| its own age | 1 500 | 22 581 | 0 |
| 0.03 billion years | 1 000 | 14 605 | 0 |

Detail: the solid bodies of the first 200 systems, each made again at details 2 and 4 right after detail 1, its answer at each read by the name of the body (issue #45). An answer that hangs on the length of a step is a fault of the model.

| Row | Number | Of | What is counted |
| --- | ---: | ---: | --- |
| `detail-bodies` | 2 989 |  | Solid bodies found by their name in their system at detail 1 and at 2. |
| `detail-lone` | 0 |  | Solid bodies found at detail 1 or at 2 but not at both. |
| `detail-heat` | 34 | 2 989 `detail-bodies` | Those whose heat differs by more than 5 K between detail 1 and 2. |
| `detail-class` | 7 | 2 989 `detail-bodies` | Those of another class at detail 2 than at 1. |
| `detail-life` | 2 | 2 989 `detail-bodies` | Those that hold life at detail 1 or at 2 but not at both. |
| `detail-oxygen` | 3 | 2 989 `detail-bodies` | Those whose oxygen differs by more than a factor of 2 between detail 1 and 2, less than 0.01 bar counting as that. |
| `detail-unsettled` | 23 | 2 989 `detail-bodies` | Those whose heat at detail 4 is more than 5 K from that at 2 and further from it than 0.5 of the gap between 1 and 2, or whose class at 4 is not that at 2, or that are not found at 4. |

Turns: the past each solid body of the first 200 systems keeps (`vent.past`), at each detail above, read step by step (issue #530). A body counts once in a row. Those of the turned rows and of the spikes for another cause are named below with the steps that put them there, the first shown with its neighbours. `docs/held.json` in `packages/nature` holds the counts of turns, of spikes for another cause and of issue #45 above; a count over the one held fails the census.

| Row | Number | What is counted |
| --- | ---: | --- |
| `detail-turned-1` | 1 | Bodies whose state of a step, laid, frozen through, flooded or open, differs from both its neighbours at two steps in a row, at detail 1. |
| `detail-spiked-other-1` | 91 | Bodies with a step after 10 million years more than 10 K from both its neighbours the same way, for another cause, at detail 1. |
| `detail-spiked-star-1` | 73 | Bodies with a step after 10 million years more than 10 K from both its neighbours the same way, where the light of the step stands more than a tenth from a neighbour's, at detail 1. |
| `detail-spiked-impact-1` | 25 | Bodies with a step after 10 million years more than 10 K from both its neighbours the same way, on the step where its record of impacts begins, at detail 1. |
| `detail-turned-2` | 1 | Bodies whose state of a step, laid, frozen through, flooded or open, differs from both its neighbours at two steps in a row, at detail 2. |
| `detail-spiked-other-2` | 102 | Bodies with a step after 10 million years more than 10 K from both its neighbours the same way, for another cause, at detail 2. |
| `detail-spiked-star-2` | 42 | Bodies with a step after 10 million years more than 10 K from both its neighbours the same way, where the light of the step stands more than a tenth from a neighbour's, at detail 2. |
| `detail-spiked-impact-2` | 26 | Bodies with a step after 10 million years more than 10 K from both its neighbours the same way, on the step where its record of impacts begins, at detail 2. |
| `detail-turned-4` | 1 | Bodies whose state of a step, laid, frozen through, flooded or open, differs from both its neighbours at two steps in a row, at detail 4. |
| `detail-spiked-other-4` | 102 | Bodies with a step after 10 million years more than 10 K from both its neighbours the same way, for another cause, at detail 4. |
| `detail-spiked-star-4` | 32 | Bodies with a step after 10 million years more than 10 K from both its neighbours the same way, where the light of the step stands more than a tenth from a neighbour's, at detail 4. |
| `detail-spiked-impact-4` | 27 | Bodies with a step after 10 million years more than 10 K from both its neighbours the same way, on the step where its record of impacts begins, at detail 4. |

- `detail-turned-1`: seed 116 Noran, snowball world: 7 from 2327 Myr, laid+flooded+open / laid+flooded / laid+flooded+open / laid+flooded
- `detail-spiked-other-1`: seed 1 Keras, barren world: 1 from 1000 Myr, 325 / 1017 / 318 K
- `detail-spiked-other-1`: seed 1 Riran, barren world: 1 from 422 Myr, 1523 / 1603 / 1459 K
- `detail-spiked-other-1`: seed 1 Zenox, barren world: 1 from 48.3 Myr, 1466 / 334 / 347 K
- `detail-spiked-other-1`: seed 3 Ollin, barren world: 1 from 1334 Myr, 1499 / 1576 / 962 K
- `detail-spiked-other-1`: seed 12 Sushar, oxygen world: 1 from 7499 Myr, 1880 / 1825 / 1839 K
- `detail-spiked-other-1`: seed 13 Zex, desert world: 3 from 21.4 Myr, 513 / 523 / 509 K
- `detail-spiked-other-1`: seed 19 Ris, snowball world: 3 from 71.2 Myr, 1114 / 242 / 332 K
- `detail-spiked-other-1`: seed 28 Hashaa, barren world: 2 from 397 Myr, 1248 / 732 / 747 K
- `detail-spiked-other-1`: seed 28 Olshath, snowball world: 11 from 60.7 Myr, 952 / 266 / 409 K
- `detail-spiked-other-1`: seed 28 Zedom, barren world: 1 from 581 Myr, 208 / 220 / 209 K
- `detail-spiked-other-1`: seed 29 Arr, snowball world: 13 from 91.2 Myr, 1605 / 1622 / 1568 K
- `detail-spiked-other-1`: seed 34 Olvea, barren world: 2 from 11.5 Myr, 804 / 821 / 488 K
- `detail-spiked-other-1`: seed 37 Movea, lava world: 1 from 237 Myr, 1093 / 1048 / 1062 K
- `detail-spiked-other-1`: seed 42 Ars, barren world: 1 from 383 Myr, 1046 / 1088 / 1057 K
- `detail-spiked-other-1`: seed 47 Hax, oxygen world: 2 from 1334 Myr, 1393 / 1744 / 861 K
- `detail-spiked-other-1`: seed 49 Keshais, snowball world: 2 from 71.1 Myr, 335 / 295 / 491 K
- `detail-spiked-other-1`: seed 52 Tadois, barren world: 1 from 2371 Myr, 2218 / 349 / 1403 K
- `detail-spiked-other-1`: seed 54 Elnol, barren world: 2 from 199 Myr, 1008 / 773 / 817 K
- `detail-spiked-other-1`: seed 54 Rinom, barren world: 1 from 15.1 Myr, 1458 / 421 / 448 K
- `detail-spiked-other-1`: seed 54 Sur, barren world: 1 from 562 Myr, 273 / 914 / 266 K
- `detail-spiked-other-1`: seed 55 Arvem, barren world: 2 from 248 Myr, 694 / 605 / 695 K
- `detail-spiked-other-1`: seed 58 Ridoon, lava world: 1 from 178 Myr, 2009 / 1589 / 1602 K
- `detail-spiked-other-1`: seed 59 Riven, desert world: 1 from 750 Myr, 374 / 424 / 314 K
- `detail-spiked-other-1`: seed 62 Suver, barren world: 1 from 100 Myr, 2184 / 547 / 1418 K
- `detail-spiked-other-1`: seed 62 Vion, oxygen world: 2 from 237 Myr, 761 / 751 / 789 K
- `detail-spiked-other-1`: seed 62 Virais, carbon dioxide world: 1 from 25.7 Myr, 1405 / 1127 / 1138 K
- `detail-spiked-other-1`: seed 63 Surax, barren world: 1 from 1778 Myr, 2180 / 467 / 1400 K
- `detail-spiked-other-1`: seed 72 Modox, lava world: 3 from 422 Myr, 2456 / 2399 / 2865 K
- `detail-spiked-other-1`: seed 72 Tanol, desert world: 1 from 422 Myr, 576 / 558 / 582 K
- `detail-spiked-other-1`: seed 76 Zel, snowball world: 3 from 301 Myr, 327 / 268 / 283 K
- `detail-spiked-other-1`: seed 78 Armim, barren world: 2 from 98.4 Myr, 2438 / 1135 / 1618 K
- `detail-spiked-other-1`: seed 81 Olmia, barren world: 1 from 178 Myr, 3100 / 435 / 1408 K
- `detail-spiked-other-1`: seed 83 Modos, lava world: 2 from 2371 Myr, 1111 / 1125 / 1098 K
- `detail-spiked-other-1`: seed 83 Surax, barren world: 2 from 75.0 Myr, 2749 / 827 / 1509 K
- `detail-spiked-other-1`: seed 89 Riram, ice world: 1 from 198 Myr, 288 / 269 / 280 K
- `detail-spiked-other-1`: seed 90 Moshas, barren world: 2 from 4566 Myr, 1588 / 318 / 982 K
- `detail-spiked-other-1`: seed 104 Morax, barren world: 2 from 237 Myr, 530 / 549 / 521 K
- `detail-spiked-other-1`: seed 104 Moth, barren world: 1 from 269 Myr, 312 / 275 / 288 K
- `detail-spiked-other-1`: seed 104 Notuis, barren world: 2 from 18.9 Myr, 813 / 1598 / 596 K
- `detail-spiked-other-1`: seed 104 Olth, barren world: 2 from 237 Myr, 4308 / 435 / 1401 K
- `detail-spiked-other-1`: seed 110 Elmiis, barren world: 1 from 4594 Myr, 244 / 159 / 173 K
- `detail-spiked-other-1`: seed 116 Haral, barren world: 1 from 1778 Myr, 294 / 962 / 286 K
- `detail-spiked-other-1`: seed 116 Noran, snowball world: 57 from 2285 Myr, 254 / 302 / 272 K
- `detail-spiked-other-1`: seed 116 Ola, barren world: 1 from 65.7 Myr, 1509 / 367 / 388 K
- `detail-spiked-other-1`: seed 116 Vinoon, barren world: 2 from 51.2 Myr, 1590 / 422 / 444 K
- `detail-spiked-other-1`: seed 116 Zedos, barren world: 1 from 826 Myr, 1395 / 266 / 276 K
- `detail-spiked-other-1`: seed 117 Novex, barren world: 2 from 3021 Myr, 1612 / 453 / 468 K
- `detail-spiked-other-1`: seed 117 Vishar, barren world: 1 from 3021 Myr, 381 / 1092 / 431 K
- `detail-spiked-other-1`: seed 118 Modos, barren world: 1 from 419 Myr, 398 / 294 / 336 K
- `detail-spiked-other-1`: seed 118 Nodor, barren world: 2 from 316 Myr, 435 / 448 / 381 K
- `detail-spiked-other-1`: seed 118 Noves, barren world: 3 from 64.4 Myr, 2527 / 556 / 1402 K
- `detail-spiked-other-1`: seed 121 Ria, desert world: 2 from 15.4 Myr, 900 / 866 / 898 K
- `detail-spiked-other-1`: seed 125 Armia, barren world: 1 from 319 Myr, 808 / 824 / 805 K
- `detail-spiked-other-1`: seed 125 Vilin, barren world: 2 from 39.8 Myr, 2021 / 693 / 1404 K
- `detail-spiked-other-1`: seed 126 Tais, barren world: 2 from 519 Myr, 2212 / 1696 / 2207 K
- `detail-spiked-other-1`: seed 126 Talil, lava world: 2 from 18.2 Myr, 1163 / 1080 / 1098 K
- `detail-spiked-other-1`: seed 127 Sulir, carbon dioxide world: 2 from 185 Myr, 979 / 1005 / 962 K
- `detail-spiked-other-1`: seed 140 Sumiis, barren world: 2 from 212 Myr, 1396 / 899 / 1374 K
- `detail-spiked-other-1`: seed 146 Zemix, oxygen world: 1 from 8212 Myr, 2817 / 2806 / 2879 K
- `detail-spiked-other-1`: seed 151 Haa, barren world: 3 from 17.8 Myr, 3986 / 697 / 1417 K
- `detail-spiked-other-1`: seed 151 Kel, barren world: 1 from 48.9 Myr, 2219 / 594 / 1400 K
- `detail-spiked-other-1`: seed 151 Ria, barren world: 1 from 5446 Myr, 572 / 219 / 231 K
- `detail-spiked-other-1`: seed 151 Riis, carbon dioxide world: 2 from 1050 Myr, 1459 / 1445 / 1490 K
- `detail-spiked-other-1`: seed 151 Zedos, carbon dioxide world: 1 from 2371 Myr, 1622 / 301 / 1400 K
- `detail-spiked-other-1`: seed 151 Zenoon, barren world: 3 from 60.2 Myr, 1971 / 458 / 1400 K
- `detail-spiked-other-1`: seed 151 Zesham, barren world: 1 from 133 Myr, 5218 / 708 / 1460 K
- `detail-spiked-other-1`: seed 153 Sudois, barren world: 1 from 750 Myr, 246 / 869 / 246 K
- `detail-spiked-other-1`: seed 161 Olnom, barren world: 1 from 750 Myr, 2880 / 383 / 1407 K
- `detail-spiked-other-1`: seed 167 Elsham, barren world: 1 from 47.8 Myr, 894 / 365 / 380 K
- `detail-spiked-other-1`: seed 168 Rilir, barren world: 1 from 4217 Myr, 163 / 519 / 165 K
- `detail-spiked-other-1`: seed 171 Zedox, barren world: 1 from 42.2 Myr, 584 / 570 / 580 K
- `detail-spiked-other-1`: seed 172 Moshaa, barren world: 3 from 87.5 Myr, 171 / 355 / 231 K
- `detail-spiked-other-1`: seed 172 Rishan, barren world: 1 from 7499 Myr, 1575 / 1639 / 289 K
- `detail-spiked-other-1`: seed 176 Rimith, barren world: 1 from 178 Myr, 393 / 1039 / 396 K
- `detail-spiked-other-1`: seed 176 Zel, barren world: 3 from 178 Myr, 3564 / 336 / 1401 K
- `detail-spiked-other-1`: seed 178 Elnon, barren world: 1 from 316 Myr, 1585 / 1687 / 270 K
- `detail-spiked-other-1`: seed 180 Halir, barren world: 1 from 1000 Myr, 2609 / 278 / 1402 K
- `detail-spiked-other-1`: seed 181 Eldoth, carbon dioxide world: 1 from 42.2 Myr, 726 / 715 / 759 K
- `detail-spiked-other-1`: seed 181 Tamion, lava world: 1 from 1000 Myr, 694 / 1531 / 1509 K
- `detail-spiked-other-1`: seed 183 Vinor, barren world: 1 from 207 Myr, 341 / 301 / 845 K
- `detail-spiked-other-1`: seed 185 Ketus, barren world: 1 from 47.4 Myr, 2251 / 363 / 1401 K
- `detail-spiked-other-1`: seed 185 Momim, snowball world: 2 from 15.7 Myr, 339 / 300 / 310 K
- `detail-spiked-other-1`: seed 185 Tashath, barren world: 1 from 37.2 Myr, 456 / 466 / 287 K
- `detail-spiked-other-1`: seed 185 Viras, barren world: 1 from 464 Myr, 2188 / 548 / 1401 K
- `detail-spiked-other-1`: seed 186 Armis, barren world: 2 from 100 Myr, 2743 / 322 / 1401 K
- `detail-spiked-other-1`: seed 191 Elnom, oxygen world: 2 from 1000 Myr, 1875 / 1824 / 1835 K
- `detail-spiked-other-1`: seed 191 Hanol, barren world: 1 from 1334 Myr, 2127 / 302 / 1400 K
- `detail-spiked-other-1`: seed 191 Olmiis, barren world: 1 from 562 Myr, 2118 / 275 / 1401 K
- `detail-spiked-other-1`: seed 191 Olvea, carbon dioxide world: 1 from 422 Myr, 2372 / 570 / 1405 K
- `detail-spiked-other-1`: seed 194 Ellir, barren world: 1 from 2153 Myr, 3156 / 3232 / 771 K
- `detail-spiked-other-1`: seed 195 Ollion, barren world: 2 from 3054 Myr, 1332 / 1276 / 1324 K
- `detail-turned-2`: seed 116 Noran, snowball world: 4 from 2403 Myr, laid+flooded+open / laid+flooded / laid+flooded+open / laid+flooded
- `detail-spiked-other-2`: seed 1 Keras, barren world: 1 from 866 Myr, 325 / 1028 / 328 K
- `detail-spiked-other-2`: seed 1 Zenox, barren world: 1 from 48.3 Myr, 1466 / 334 / 347 K
- `detail-spiked-other-2`: seed 3 Ollin, barren world: 1 from 1334 Myr, 1499 / 1576 / 1506 K
- `detail-spiked-other-2`: seed 12 Harar, barren world: 1 from 11.5 Myr, 422 / 498 / 473 K
- `detail-spiked-other-2`: seed 12 Sushar, oxygen world: 1 from 6494 Myr, 1841 / 1807 / 1824 K
- `detail-spiked-other-2`: seed 13 Zex, desert world: 1 from 1617 Myr, 727 / 703 / 715 K
- `detail-spiked-other-2`: seed 17 Nodoth, snowball world: 2 from 178 Myr, 171 / 444 / 318 K
- `detail-spiked-other-2`: seed 17 Zenoa, barren world: 2 from 20.5 Myr, 319 / 259 / 301 K
- `detail-spiked-other-2`: seed 19 Ris, snowball world: 3 from 71.2 Myr, 1114 / 242 / 332 K
- `detail-spiked-other-2`: seed 28 Nomix, barren world: 2 from 1778 Myr, 1610 / 1598 / 1736 K
- `detail-spiked-other-2`: seed 28 Olshath, snowball world: 9 from 60.7 Myr, 952 / 266 / 409 K
- `detail-spiked-other-2`: seed 28 Zedom, barren world: 1 from 581 Myr, 208 / 220 / 209 K
- `detail-spiked-other-2`: seed 29 Arr, snowball world: 9 from 95.0 Myr, 273 / 285 / 272 K
- `detail-spiked-other-2`: seed 29 Mom, barren world: 1 from 75.0 Myr, 1313 / 1336 / 1303 K
- `detail-spiked-other-2`: seed 34 Notux, barren world: 2 from 11.5 Myr, 2501 / 555 / 1405 K
- `detail-spiked-other-2`: seed 34 Olvea, barren world: 2 from 11.5 Myr, 804 / 821 / 485 K
- `detail-spiked-other-2`: seed 42 Ars, barren world: 1 from 383 Myr, 1046 / 1088 / 1057 K
- `detail-spiked-other-2`: seed 47 Hax, oxygen world: 2 from 1155 Myr, 1905 / 2000 / 1877 K
- `detail-spiked-other-2`: seed 49 Keshais, snowball world: 3 from 56.2 Myr, 1229 / 1241 / 1229 K
- `detail-spiked-other-2`: seed 51 Zeshais, barren world: 1 from 154 Myr, 1228 / 1259 / 1221 K
- `detail-spiked-other-2`: seed 52 Kenoon, barren world: 1 from 31.6 Myr, 1567 / 325 / 1400 K
- `detail-spiked-other-2`: seed 54 Elnol, barren world: 2 from 199 Myr, 997 / 762 / 807 K
- `detail-spiked-other-2`: seed 54 Rinom, barren world: 1 from 15.1 Myr, 1458 / 421 / 447 K
- `detail-spiked-other-2`: seed 54 Sur, barren world: 2 from 362 Myr, 1575 / 267 / 277 K
- `detail-spiked-other-2`: seed 55 Arvem, barren world: 1 from 248 Myr, 694 / 605 / 695 K
- `detail-spiked-other-2`: seed 59 Riven, desert world: 1 from 750 Myr, 409 / 425 / 400 K
- `detail-spiked-other-2`: seed 62 Suver, barren world: 2 from 75.0 Myr, 2160 / 2174 / 547 K
- `detail-spiked-other-2`: seed 62 Vion, oxygen world: 1 from 274 Myr, 752 / 696 / 789 K
- `detail-spiked-other-2`: seed 62 Virais, carbon dioxide world: 5 from 13.3 Myr, 1862 / 1821 / 1850 K
- `detail-spiked-other-2`: seed 72 Eltun, barren world: 1 from 487 Myr, 831 / 811 / 822 K
- `detail-spiked-other-2`: seed 72 Modox, lava world: 2 from 422 Myr, 2433 / 2399 / 2865 K
- `detail-spiked-other-2`: seed 72 Tashaa, barren world: 1 from 11.5 Myr, 1722 / 393 / 1402 K
- `detail-spiked-other-2`: seed 72 Zeves, barren world: 1 from 365 Myr, 887 / 320 / 333 K
- `detail-spiked-other-2`: seed 76 Zel, snowball world: 2 from 301 Myr, 326 / 266 / 301 K
- `detail-spiked-other-2`: seed 78 Armim, barren world: 2 from 98.4 Myr, 2438 / 1135 / 1618 K
- `detail-spiked-other-2`: seed 81 Olmia, barren world: 1 from 154 Myr, 3100 / 627 / 1408 K
- `detail-spiked-other-2`: seed 83 Modos, lava world: 3 from 13.3 Myr, 1095 / 1115 / 926 K
- `detail-spiked-other-2`: seed 83 Surax, barren world: 1 from 64.9 Myr, 2749 / 844 / 1509 K
- `detail-spiked-other-2`: seed 89 Olrar, barren world: 1 from 422 Myr, 1691 / 1719 / 1653 K
- `detail-spiked-other-2`: seed 89 Riram, ice world: 1 from 198 Myr, 288 / 269 / 280 K
- `detail-spiked-other-2`: seed 90 Moshas, barren world: 1 from 5623 Myr, 318 / 983 / 319 K
- `detail-spiked-other-2`: seed 104 Morax, barren world: 2 from 64.9 Myr, 614 / 659 / 647 K
- `detail-spiked-other-2`: seed 104 Moth, barren world: 1 from 269 Myr, 312 / 275 / 288 K
- `detail-spiked-other-2`: seed 104 Notuis, barren world: 2 from 18.9 Myr, 813 / 1601 / 596 K
- `detail-spiked-other-2`: seed 104 Olth, barren world: 2 from 237 Myr, 4308 / 435 / 1401 K
- `detail-spiked-other-2`: seed 110 Elmiis, barren world: 1 from 4594 Myr, 244 / 159 / 173 K
- `detail-spiked-other-2`: seed 116 Arlis, snowball world: 1 from 61.8 Myr, 333 / 273 / 339 K
- `detail-spiked-other-2`: seed 116 Haral, barren world: 1 from 1540 Myr, 294 / 963 / 300 K
- `detail-spiked-other-2`: seed 116 Noran, snowball world: 69 from 2272 Myr, 265 / 254 / 302 K
- `detail-spiked-other-2`: seed 116 Ola, barren world: 1 from 65.7 Myr, 1509 / 367 / 388 K
- `detail-spiked-other-2`: seed 116 Vinoon, barren world: 3 from 51.2 Myr, 1590 / 422 / 444 K
- `detail-spiked-other-2`: seed 116 Zedos, barren world: 1 from 826 Myr, 1395 / 266 / 276 K
- `detail-spiked-other-2`: seed 117 Novex, barren world: 2 from 3021 Myr, 1612 / 453 / 468 K
- `detail-spiked-other-2`: seed 117 Vishar, barren world: 2 from 36.5 Myr, 2663 / 477 / 1402 K
- `detail-spiked-other-2`: seed 118 Nodor, barren world: 3 from 205 Myr, 389 / 430 / 399 K
- `detail-spiked-other-2`: seed 118 Noves, barren world: 5 from 64.4 Myr, 2401 / 556 / 1402 K
- `detail-spiked-other-2`: seed 121 Ria, desert world: 2 from 15.4 Myr, 900 / 866 / 897 K
- `detail-spiked-other-2`: seed 125 Armia, barren world: 1 from 319 Myr, 808 / 824 / 805 K
- `detail-spiked-other-2`: seed 125 Vilin, barren world: 3 from 36.5 Myr, 2018 / 690 / 1404 K
- `detail-spiked-other-2`: seed 126 Tais, barren world: 2 from 519 Myr, 2212 / 1696 / 2207 K
- `detail-spiked-other-2`: seed 126 Talil, lava world: 6 from 11.5 Myr, 1242 / 1207 / 1226 K
- `detail-spiked-other-2`: seed 127 Sulir, carbon dioxide world: 4 from 10.0 Myr, 2634 / 799 / 1449 K
- `detail-spiked-other-2`: seed 140 Sumiis, barren world: 2 from 212 Myr, 1396 / 899 / 1374 K
- `detail-spiked-other-2`: seed 144 Kelim, barren world: 1 from 866 Myr, 551 / 694 / 170 K
- `detail-spiked-other-2`: seed 146 Zemix, lava world: 2 from 8212 Myr, 2817 / 2806 / 2865 K
- `detail-spiked-other-2`: seed 151 Haa, barren world: 3 from 17.8 Myr, 3986 / 697 / 1417 K
- `detail-spiked-other-2`: seed 151 Hanor, carbon dioxide world: 2 from 2054 Myr, 2566 / 1809 / 1823 K
- `detail-spiked-other-2`: seed 151 Kel, barren world: 1 from 48.9 Myr, 2219 / 594 / 1400 K
- `detail-spiked-other-2`: seed 151 Ria, barren world: 1 from 5446 Myr, 572 / 219 / 231 K
- `detail-spiked-other-2`: seed 151 Riis, carbon dioxide world: 2 from 1050 Myr, 1459 / 1445 / 1485 K
- `detail-spiked-other-2`: seed 151 Zedos, carbon dioxide world: 1 from 2371 Myr, 1622 / 301 / 1400 K
- `detail-spiked-other-2`: seed 151 Zenoon, barren world: 2 from 60.2 Myr, 1971 / 458 / 1400 K
- `detail-spiked-other-2`: seed 151 Zesham, barren world: 1 from 133 Myr, 3572 / 708 / 1460 K
- `detail-spiked-other-2`: seed 153 Sudois, barren world: 3 from 11.4 Myr, 1431 / 342 / 359 K
- `detail-spiked-other-2`: seed 157 Zeras, barren world: 1 from 1540 Myr, 2222 / 272 / 1402 K
- `detail-spiked-other-2`: seed 161 Olnom, barren world: 1 from 750 Myr, 2658 / 383 / 1407 K
- `detail-spiked-other-2`: seed 165 Olves, barren world: 1 from 133 Myr, 2377 / 392 / 1405 K
- `detail-spiked-other-2`: seed 167 Elsham, barren world: 2 from 47.8 Myr, 894 / 366 / 380 K
- `detail-spiked-other-2`: seed 168 Rilir, barren world: 1 from 4217 Myr, 163 / 519 / 165 K
- `detail-spiked-other-2`: seed 172 Elraon, barren world: 1 from 86.6 Myr, 288 / 898 / 275 K
- `detail-spiked-other-2`: seed 172 Haran, barren world: 2 from 68.7 Myr, 1351 / 275 / 303 K
- `detail-spiked-other-2`: seed 172 Rishan, oxygen world: 2 from 7499 Myr, 1575 / 1639 / 1130 K
- `detail-spiked-other-2`: seed 172 Rituth, snowball world: 4 from 154 Myr, 169 / 453 / 250 K
- `detail-spiked-other-2`: seed 176 Rimith, barren world: 2 from 75.0 Myr, 2513 / 420 / 1401 K
- `detail-spiked-other-2`: seed 176 Suth, barren world: 1 from 31.6 Myr, 573 / 617 / 554 K
- `detail-spiked-other-2`: seed 176 Zel, barren world: 2 from 154 Myr, 3564 / 2162 / 2209 K
- `detail-spiked-other-2`: seed 178 Elnon, barren world: 1 from 316 Myr, 1609 / 1687 / 1648 K
- `detail-spiked-other-2`: seed 181 Eldoth, carbon dioxide world: 1 from 36.5 Myr, 727 / 700 / 715 K
- `detail-spiked-other-2`: seed 181 Tamion, carbon dioxide world: 1 from 866 Myr, 1447 / 1513 / 1483 K
- `detail-spiked-other-2`: seed 183 Vinor, barren world: 2 from 206 Myr, 350 / 281 / 299 K
- `detail-spiked-other-2`: seed 185 Elshaon, barren world: 1 from 27.4 Myr, 1103 / 1113 / 1101 K
- `detail-spiked-other-2`: seed 185 Ketus, barren world: 1 from 47.4 Myr, 2198 / 363 / 1401 K
- `detail-spiked-other-2`: seed 185 Momim, snowball world: 1 from 15.7 Myr, 297 / 308 / 257 K
- `detail-spiked-other-2`: seed 185 Viras, barren world: 1 from 464 Myr, 2188 / 548 / 1401 K
- `detail-spiked-other-2`: seed 186 Armis, barren world: 2 from 100 Myr, 1493 / 322 / 1401 K
- `detail-spiked-other-2`: seed 191 Elnom, oxygen world: 1 from 2054 Myr, 1857 / 1899 / 1752 K
- `detail-spiked-other-2`: seed 191 Hanol, barren world: 1 from 1155 Myr, 2127 / 302 / 1400 K
- `detail-spiked-other-2`: seed 191 Olvea, carbon dioxide world: 2 from 306 Myr, 2346 / 2362 / 568 K
- `detail-spiked-other-2`: seed 194 Ellir, barren world: 1 from 2153 Myr, 3156 / 3232 / 771 K
- `detail-spiked-other-2`: seed 194 Nonom, barren world: 1 from 17.8 Myr, 693 / 866 / 756 K
- `detail-spiked-other-2`: seed 195 Ollion, barren world: 3 from 1155 Myr, 1963 / 1926 / 1938 K
- `detail-spiked-other-2`: seed 200 Via, barren world: 4 from 11.5 Myr, 418 / 1105 / 402 K
- `detail-turned-4`: seed 116 Noran, snowball world: 4 from 2280 Myr, laid+flooded+open / laid+flooded / laid+flooded+open / laid+flooded
- `detail-spiked-other-4`: seed 1 Keras, barren world: 1 from 866 Myr, 325 / 1028 / 328 K
- `detail-spiked-other-4`: seed 1 Moveon, barren world: 1 from 34.0 Myr, 224 / 234 / 222 K
- `detail-spiked-other-4`: seed 1 Riran, barren world: 1 from 453 Myr, 1575 / 1589 / 1578 K
- `detail-spiked-other-4`: seed 1 Zenox, barren world: 1 from 48.3 Myr, 1466 / 334 / 347 K
- `detail-spiked-other-4`: seed 3 Ollin, barren world: 1 from 1433 Myr, 1576 / 1586 / 1507 K
- `detail-spiked-other-4`: seed 6 Riral, barren world: 1 from 1000 Myr, 2148 / 430 / 1404 K
- `detail-spiked-other-4`: seed 12 Harar, barren world: 1 from 10.7 Myr, 422 / 493 / 481 K
- `detail-spiked-other-4`: seed 13 Olth, carbon dioxide world: 1 from 1433 Myr, 2130 / 2143 / 2104 K
- `detail-spiked-other-4`: seed 19 Ris, snowball world: 1 from 71.3 Myr, 333 / 239 / 270 K
- `detail-spiked-other-4`: seed 28 Nomix, barren world: 2 from 1778 Myr, 1610 / 1598 / 1642 K
- `detail-spiked-other-4`: seed 28 Olshath, snowball world: 7 from 60.8 Myr, 267 / 254 / 283 K
- `detail-spiked-other-4`: seed 28 Zedom, barren world: 1 from 581 Myr, 208 / 220 / 209 K
- `detail-spiked-other-4`: seed 29 Arr, snowball world: 9 from 95.1 Myr, 273 / 285 / 272 K
- `detail-spiked-other-4`: seed 29 Mom, barren world: 1 from 75.0 Myr, 1322 / 1339 / 1328 K
- `detail-spiked-other-4`: seed 34 Notux, barren world: 2 from 11.5 Myr, 2398 / 555 / 1405 K
- `detail-spiked-other-4`: seed 34 Olvea, barren world: 1 from 11.5 Myr, 821 / 486 / 497 K
- `detail-spiked-other-4`: seed 36 Arran, barren world: 1 from 34.0 Myr, 258 / 293 / 252 K
- `detail-spiked-other-4`: seed 39 Nodor, barren world: 1 from 13.3 Myr, 330 / 596 / 350 K
- `detail-spiked-other-4`: seed 42 Ars, barren world: 1 from 392 Myr, 1088 / 1174 / 1072 K
- `detail-spiked-other-4`: seed 47 Hax, oxygen world: 1 from 1655 Myr, 760 / 744 / 762 K
- `detail-spiked-other-4`: seed 49 Keshais, snowball world: 2 from 71.1 Myr, 292 / 281 / 504 K
- `detail-spiked-other-4`: seed 51 Zeshais, barren world: 1 from 154 Myr, 1228 / 1259 / 1246 K
- `detail-spiked-other-4`: seed 52 Kenoon, barren world: 1 from 29.4 Myr, 1567 / 327 / 1400 K
- `detail-spiked-other-4`: seed 54 Elnol, barren world: 2 from 199 Myr, 868 / 769 / 787 K
- `detail-spiked-other-4`: seed 54 Rinom, barren world: 1 from 15.1 Myr, 1458 / 421 / 447 K
- `detail-spiked-other-4`: seed 54 Sur, barren world: 2 from 362 Myr, 1575 / 267 / 277 K
- `detail-spiked-other-4`: seed 55 Arvem, barren world: 1 from 248 Myr, 694 / 605 / 695 K
- `detail-spiked-other-4`: seed 60 Rituth, barren world: 1 from 12.4 Myr, 815 / 827 / 810 K
- `detail-spiked-other-4`: seed 61 Rimia, barren world: 2 from 316 Myr, 2120 / 2095 / 2114 K
- `detail-spiked-other-4`: seed 62 Virais, carbon dioxide world: 2 from 12.4 Myr, 1820 / 1797 / 1821 K
- `detail-spiked-other-4`: seed 72 Modox, lava world: 2 from 453 Myr, 2399 / 2377 / 2860 K
- `detail-spiked-other-4`: seed 72 Olnos, barren world: 1 from 562 Myr, 385 / 282 / 293 K
- `detail-spiked-other-4`: seed 72 Tanol, desert world: 1 from 11.5 Myr, 920 / 935 / 903 K
- `detail-spiked-other-4`: seed 72 Tashaa, barren world: 1 from 10.7 Myr, 1704 / 394 / 1402 K
- `detail-spiked-other-4`: seed 76 Zel, snowball world: 2 from 301 Myr, 324 / 268 / 291 K
- `detail-spiked-other-4`: seed 78 Armim, barren world: 2 from 98.4 Myr, 2438 / 1135 / 1618 K
- `detail-spiked-other-4`: seed 81 Olmia, barren world: 1 from 154 Myr, 3100 / 627 / 1404 K
- `detail-spiked-other-4`: seed 83 Modos, lava world: 1 from 10.7 Myr, 1391 / 1085 / 1095 K
- `detail-spiked-other-4`: seed 83 Surax, barren world: 1 from 60.4 Myr, 2726 / 844 / 1509 K
- `detail-spiked-other-4`: seed 89 Moran, barren world: 1 from 80.6 Myr, 187 / 320 / 183 K
- `detail-spiked-other-4`: seed 89 Riram, ice world: 1 from 198 Myr, 288 / 269 / 280 K
- `detail-spiked-other-4`: seed 89 Rishais, barren world: 2 from 237 Myr, 1603 / 1583 / 1612 K
- `detail-spiked-other-4`: seed 90 Moshas, barren world: 2 from 4558 Myr, 1451 / 308 / 318 K
- `detail-spiked-other-4`: seed 104 Morax, barren world: 1 from 237 Myr, 553 / 569 / 525 K
- `detail-spiked-other-4`: seed 104 Moth, barren world: 1 from 191 Myr, 302 / 285 / 316 K
- `detail-spiked-other-4`: seed 104 Notuis, barren world: 1 from 18.9 Myr, 813 / 1601 / 595 K
- `detail-spiked-other-4`: seed 104 Olth, barren world: 2 from 237 Myr, 2993 / 435 / 1401 K
- `detail-spiked-other-4`: seed 110 Elmiis, barren world: 1 from 4594 Myr, 244 / 159 / 173 K
- `detail-spiked-other-4`: seed 116 Arlis, snowball world: 1 from 61.8 Myr, 310 / 272 / 339 K
- `detail-spiked-other-4`: seed 116 Haral, barren world: 1 from 1433 Myr, 294 / 948 / 299 K
- `detail-spiked-other-4`: seed 116 Noran, snowball world: 95 from 2181 Myr, 262 / 248 / 294 K
- `detail-spiked-other-4`: seed 116 Ola, barren world: 3 from 65.7 Myr, 1509 / 367 / 388 K
- `detail-spiked-other-4`: seed 116 Vinoon, barren world: 3 from 51.2 Myr, 1590 / 422 / 444 K
- `detail-spiked-other-4`: seed 116 Zedos, barren world: 1 from 826 Myr, 1395 / 266 / 276 K
- `detail-spiked-other-4`: seed 117 Novex, barren world: 2 from 3021 Myr, 1612 / 453 / 468 K
- `detail-spiked-other-4`: seed 117 Vishar, barren world: 2 from 34.0 Myr, 2572 / 482 / 1402 K
- `detail-spiked-other-4`: seed 118 Noves, barren world: 4 from 64.4 Myr, 2204 / 555 / 1402 K
- `detail-spiked-other-4`: seed 121 Armia, desert world: 1 from 15.4 Myr, 788 / 756 / 766 K
- `detail-spiked-other-4`: seed 121 Molir, lava world: 1 from 15.4 Myr, 1050 / 1027 / 1037 K
- `detail-spiked-other-4`: seed 121 Ria, desert world: 2 from 15.4 Myr, 900 / 866 / 881 K
- `detail-spiked-other-4`: seed 121 Vinoon, carbon dioxide world: 2 from 16.5 Myr, 897 / 871 / 885 K
- `detail-spiked-other-4`: seed 125 Armia, barren world: 1 from 319 Myr, 808 / 824 / 805 K
- `detail-spiked-other-4`: seed 125 Vilin, barren world: 3 from 34.0 Myr, 2010 / 689 / 1404 K
- `detail-spiked-other-4`: seed 126 Tais, barren world: 1 from 562 Myr, 1690 / 2201 / 2126 K
- `detail-spiked-other-4`: seed 127 Sulir, carbon dioxide world: 4 from 185 Myr, 979 / 1005 / 962 K
- `detail-spiked-other-4`: seed 140 Sumiis, barren world: 2 from 212 Myr, 1396 / 899 / 1374 K
- `detail-spiked-other-4`: seed 144 Kelim, barren world: 1 from 866 Myr, 567 / 699 / 526 K
- `detail-spiked-other-4`: seed 146 Zemix, lava world: 2 from 8212 Myr, 2817 / 2806 / 2865 K
- `detail-spiked-other-4`: seed 151 Hanor, carbon dioxide world: 3 from 2054 Myr, 2566 / 1809 / 1823 K
- `detail-spiked-other-4`: seed 151 Kel, barren world: 1 from 48.9 Myr, 2219 / 594 / 1400 K
- `detail-spiked-other-4`: seed 151 Ria, barren world: 1 from 5446 Myr, 572 / 219 / 231 K
- `detail-spiked-other-4`: seed 151 Riis, carbon dioxide world: 1 from 1155 Myr, 1451 / 1471 / 1405 K
- `detail-spiked-other-4`: seed 151 Zedos, carbon dioxide world: 1 from 2371 Myr, 1621 / 301 / 1400 K
- `detail-spiked-other-4`: seed 151 Zenoon, barren world: 3 from 60.2 Myr, 1971 / 458 / 1400 K
- `detail-spiked-other-4`: seed 151 Zesham, barren world: 1 from 124 Myr, 3542 / 712 / 1460 K
- `detail-spiked-other-4`: seed 153 Sudois, barren world: 3 from 11.4 Myr, 1431 / 342 / 359 K
- `detail-spiked-other-4`: seed 161 Olnom, barren world: 1 from 698 Myr, 2558 / 383 / 1407 K
- `detail-spiked-other-4`: seed 165 Olves, barren world: 1 from 124 Myr, 2284 / 396 / 1405 K
- `detail-spiked-other-4`: seed 167 Elsham, barren world: 2 from 47.8 Myr, 894 / 366 / 380 K
- `detail-spiked-other-4`: seed 168 Rilir, barren world: 1 from 3924 Myr, 163 / 519 / 170 K
- `detail-spiked-other-4`: seed 172 Elraon, barren world: 1 from 86.6 Myr, 285 / 898 / 276 K
- `detail-spiked-other-4`: seed 172 Haran, barren world: 2 from 68.7 Myr, 1351 / 275 / 300 K
- `detail-spiked-other-4`: seed 172 Moshaa, barren world: 1 from 80.6 Myr, 171 / 394 / 166 K
- `detail-spiked-other-4`: seed 172 Rishan, desert world: 1 from 7499 Myr, 1603 / 1626 / 1557 K
- `detail-spiked-other-4`: seed 172 Rituth, barren world: 5 from 154 Myr, 168 / 449 / 250 K
- `detail-spiked-other-4`: seed 176 Rimith, barren world: 2 from 69.8 Myr, 2417 / 424 / 1401 K
- `detail-spiked-other-4`: seed 176 Zel, barren world: 2 from 165 Myr, 2162 / 388 / 1401 K
- `detail-spiked-other-4`: seed 178 Elnon, barren world: 1 from 340 Myr, 1678 / 1704 / 1646 K
- `detail-spiked-other-4`: seed 180 Halir, barren world: 1 from 866 Myr, 2332 / 278 / 1401 K
- `detail-spiked-other-4`: seed 181 Tamion, carbon dioxide world: 1 from 750 Myr, 1428 / 1528 / 1510 K
- `detail-spiked-other-4`: seed 183 Vinor, barren world: 1 from 221 Myr, 294 / 700 / 323 K
- `detail-spiked-other-4`: seed 185 Ketus, barren world: 1 from 45.3 Myr, 2135 / 361 / 1401 K
- `detail-spiked-other-4`: seed 185 Momim, snowball world: 1 from 15.7 Myr, 294 / 306 / 270 K
- `detail-spiked-other-4`: seed 185 Viras, barren world: 1 from 464 Myr, 2188 / 548 / 1401 K
- `detail-spiked-other-4`: seed 186 Armis, barren world: 2 from 93.1 Myr, 1493 / 326 / 1401 K
- `detail-spiked-other-4`: seed 191 Elnom, oxygen world: 1 from 2054 Myr, 1865 / 1883 / 1592 K
- `detail-spiked-other-4`: seed 191 Hanol, barren world: 1 from 1155 Myr, 1832 / 302 / 1400 K
- `detail-spiked-other-4`: seed 191 Olvea, carbon dioxide world: 2 from 294 Myr, 2337 / 2348 / 568 K
- `detail-spiked-other-4`: seed 194 Ellir, barren world: 1 from 2153 Myr, 3156 / 3232 / 771 K
- `detail-spiked-other-4`: seed 194 Nonom, barren world: 1 from 17.8 Myr, 693 / 870 / 760 K
- `detail-spiked-other-4`: seed 195 Ollion, barren world: 2 from 3051 Myr, 1245 / 1113 / 1144 K
- `detail-spiked-other-4`: seed 200 Via, barren world: 7 from 10.7 Myr, 418 / 1035 / 409 K

Unconverged: the systems in which each solver (`SOLVERS` in `src/solve.ts`) ran out of rounds before its tolerance, `rounds` without coming back to a round it had, in what they rest on while they were laid, at detail 1 for every system and at details 1, 2, 4 for the first 200. The row `number` is no solver: it counts the systems in which a value that is not a number was read, and stays 0. `rise-jump` closed round a jump of the climate itself, which no more rounds would meet. A result taken from a store carries the solvers that missed in it, so a system counts once however often it reads one. The count is a record: no answer reads it. A solver that seldom misses, any but `rounds`, `width`, `event`, `cold-trap`, `rime`, `rise`, `rise-jump`, is named below with the systems it missed in.

| Solver | detail 1, 1 500 systems | detail 1, first 200 | detail 2, first 200 | detail 4, first 200 |
| --- | ---: | ---: | ---: | ---: |
| `rounds` | 20 | 2 | 2 | 3 |
| `laying` | 0 | 0 | 0 | 0 |
| `leaving` | 0 | 0 | 0 | 0 |
| `width` | 70 | 7 | 7 | 7 |
| `walk-width` | 0 | 0 | 0 | 0 |
| `crossing` | 0 | 0 | 0 | 0 |
| `event` | 53 | 9 | 8 | 9 |
| `sending` | 0 | 0 | 0 | 0 |
| `root` | 0 | 0 | 0 | 0 |
| `relax` | 0 | 0 | 0 | 0 |
| `stirring` | 4 | 0 | 0 | 0 |
| `sharing` | 0 | 0 | 0 | 0 |
| `cold-trap` | 157 | 22 | 20 | 24 |
| `rime` | 497 | 61 | 58 | 57 |
| `rise` | 7 | 2 | 1 | 1 |
| `rise-jump` | 88 | 16 | 14 | 16 |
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
| `sea-heat` | 8 | 1 | 1 | 1 |
| `steps` | 13 | 3 | 3 | 3 |
| `wind` | 0 | 0 | 0 | 0 |

- `stirring`: seed 289 at detail 1
- `stirring`: seed 703 at detail 1
- `stirring`: seed 750 at detail 1
- `stirring`: seed 1243 at detail 1
- `fled-nitrogen`: seed 1232 at detail 1
- `sea-heat`: seed 116 at detail 1
- `sea-heat`: seed 116 at detail 2
- `sea-heat`: seed 116 at detail 4
- `sea-heat`: seed 221 at detail 1
- `sea-heat`: seed 620 at detail 1
- `sea-heat`: seed 760 at detail 1
- `sea-heat`: seed 857 at detail 1
- `sea-heat`: seed 1162 at detail 1
- `sea-heat`: seed 1232 at detail 1
- `sea-heat`: seed 1338 at detail 1
- `steps`: seed 7 at detail 1
- `steps`: seed 7 at detail 2
- `steps`: seed 7 at detail 4
- `steps`: seed 65 at detail 1
- `steps`: seed 65 at detail 2
- `steps`: seed 65 at detail 4
- `steps`: seed 162 at detail 1
- `steps`: seed 162 at detail 2
- `steps`: seed 162 at detail 4
- `steps`: seed 541 at detail 1
- `steps`: seed 544 at detail 1
- `steps`: seed 630 at detail 1
- `steps`: seed 659 at detail 1
- `steps`: seed 819 at detail 1
- `steps`: seed 953 at detail 1
- `steps`: seed 1200 at detail 1
- `steps`: seed 1355 at detail 1
- `steps`: seed 1357 at detail 1
- `steps`: seed 1405 at detail 1
