Made by `pnpm census` from `packages/nature/src` 1dcd0db7ca3d5a6a, by the rows of `packages/nature/census` 37d288599975d768: 1500 systems of the set first (seeds 1 and up) in the process layout.

| Row | Number | Of | What is counted |
| --- | ---: | ---: | --- |
| `systems` | 1 500 |  | Systems made, each read at its own age. |
| `systems-sea` | 400 | 1 500 `systems` | Systems that hold a body counted in `sea`. |
| `bodies` | 23 827 |  | Bodies of those systems, stars, brown dwarfs and remnants among them. |
| `gas` | 2 330 | 23 827 `bodies` | Bodies with iron, rock or ice in them whose gas from the disk presses on what lies under it with 1000 bar or more: gas giants, ice giants and gas dwarfs, hot or not. |
| `solid` | 19 340 | 23 827 `bodies` | Bodies with iron, rock or ice in them that are not in `gas`: planets, moons and lumps. |
| `moons` | 7 636 | 19 340 `solid` | Solid bodies that circle a body with iron, rock or ice in it. |
| `sea` | 564 | 19 340 `solid` | Solid bodies with open water now: those whose class is ocean, sea, eyeball or living world. |
| `ocean` | 452 | 564 `sea` | Those whose class is ocean world. |
| `eyeball` | 101 | 564 `sea` | Those whose class is eyeball world. |
| `sea-m` | 444 | 564 `sea` | Bodies in `sea` that go round a star, brown dwarf or remnant under 3900 K, themselves or with their planet. |
| `sea-k` | 62 | 564 `sea` | Bodies in `sea` that go round a star, brown dwarf or remnant from 3900 to 5300 K, themselves or with their planet. |
| `sea-g` | 25 | 564 `sea` | Bodies in `sea` that go round a star, brown dwarf or remnant from 5300 to 6000 K, themselves or with their planet. |
| `sea-f` | 26 | 564 `sea` | Bodies in `sea` that go round a star, brown dwarf or remnant from 6000 to 7500 K, themselves or with their planet. |
| `sea-hotter` | 7 | 564 `sea` | Bodies in `sea` that go round a star, brown dwarf or remnant of 7500 K or more, themselves or with their planet. |
| `frozen-sea` | 14 | 19 340 `solid` | Solid bodies whose class is frozen sea world. |
| `snowball` | 104 | 19 340 `solid` | Solid bodies whose class is snowball world. |
| `steam` | 2 300 | 19 340 `solid` | Solid bodies whose class is steam world, steam body or steam lump. |
| `steam-m` | 1 028 | 2 300 `steam` | Bodies in `steam` that go round a star, brown dwarf or remnant under 3900 K, themselves or with their planet. |
| `steam-k` | 499 | 2 300 `steam` | Bodies in `steam` that go round a star, brown dwarf or remnant from 3900 to 5300 K, themselves or with their planet. |
| `steam-g` | 176 | 2 300 `steam` | Bodies in `steam` that go round a star, brown dwarf or remnant from 5300 to 6000 K, themselves or with their planet. |
| `steam-f` | 333 | 2 300 `steam` | Bodies in `steam` that go round a star, brown dwarf or remnant from 6000 to 7500 K, themselves or with their planet. |
| `steam-hotter` | 264 | 2 300 `steam` | Bodies in `steam` that go round a star, brown dwarf or remnant of 7500 K or more, themselves or with their planet. |
| `steam-bar` | 2 262 | 2 300 `steam` | Bodies in `steam` under more than 1 bar of air. |
| `steam-mantle` | 63 | 2 262 `steam-bar` | Those within 1 K of the ground over a mantle of 2000 K (`rockHeatAt`) at the pressure of their air. |
| `steam-unwalked` | 1 931 | 2 262 `steam-bar` | Those whose climate is not followed through a past. |
| `veiled` | 584 | 19 340 `solid` | Solid bodies under more than 10 atmospheres of air whose class is named by the gas that leads it by mass, or is veiled world. |
| `lava` | 336 | 19 340 `solid` | Solid bodies whose class is lava world, lava body or lava lump. |
| `ice` | 8 729 | 19 340 `solid` | Solid bodies whose class is ice world, ice body or ice lump. |
| `desert` | 367 | 19 340 `solid` | Solid bodies whose class is desert world, desert body or desert lump. |
| `barren` | 6 342 | 19 340 `solid` | Solid bodies whose class is barren world, barren body or barren lump. |
| `molten-some` | 2 465 | 19 340 `solid` | Solid bodies with some of their ground molten (`moltenOf` over 0). |
| `molten-half` | 2 093 | 19 340 `solid` | Solid bodies with half of their ground molten or more. |
| `oxygen-0.2` | 139 | 19 340 `solid` | Solid bodies under more than 0.2 bar of oxygen. |
| `oxygen-1` | 129 | 19 340 `solid` | Solid bodies under more than 1 bar of oxygen. |
| `oxygen-10` | 113 | 19 340 `solid` | Solid bodies under more than 10 bar of oxygen. |
| `oxygen-100` | 101 | 19 340 `solid` | Solid bodies under more than 100 bar of oxygen. |
| `oxygen-1000` | 72 | 19 340 `solid` | Solid bodies under more than 1000 bar of oxygen. |
| `oxygen-10000` | 10 | 19 340 `solid` | Solid bodies under more than 10000 bar of oxygen. |
| `oxygen-0.2-sea` | 2 | 139 `oxygen-0.2` | Those that are in `sea`. |
| `methane-1` | 293 | 19 340 `solid` | Solid bodies whose rock gave gas that reduces, holding more than 1 in a million of methane by mole, from their rock and the life in it. |
| `methane-10` | 272 | 19 340 `solid` | Solid bodies whose rock gave gas that reduces, holding more than 10 in a million of methane by mole, from their rock and the life in it. |
| `dioxide-0.1` | 1 290 | 19 340 `solid` | Solid bodies under more than 0.1 bar of carbon dioxide. |
| `capped` | 81 | 19 340 `solid` | Solid bodies whose cap of carbon dioxide covers the coldest tenth of them (`CAPPED`) over a cage of clathrate, so what it cannot hold there sinks. |
| `thin` | 13 828 | 19 340 `solid` | Solid bodies under less than 10 mbar of air. |
| `thin-100m` | 7 206 | 13 828 `thin` | Those with more than 100 m of water outside their rock, laid over them as ice of 917 kg/m³. |
| `thin-100m-iced` | 7 154 | 7 206 `thin-100m` | Those of them with ice over 0.95 of their face or more. |
| `thin-100m-warm` | 10 | 7 206 `thin-100m` | Those of them whose warmest band is over 273.15 K in the mean of the year. |
| `thin-1km` | 7 162 | 13 828 `thin` | Those with more than 1 km of water outside their rock, laid over them as ice of 917 kg/m³. |
| `thin-1km-iced` | 7 132 | 7 162 `thin-1km` | Those of them with ice over 0.95 of their face or more. |
| `thin-1km-warm` | 2 | 7 162 `thin-1km` | Those of them whose warmest band is over 273.15 K in the mean of the year. |
| `thin-10km` | 6 636 | 13 828 `thin` | Those with more than 10 km of water outside their rock, laid over them as ice of 917 kg/m³. |
| `thin-10km-iced` | 6 627 | 6 636 `thin-10km` | Those of them with ice over 0.95 of their face or more. |
| `thin-10km-warm` | 2 | 6 636 `thin-10km` | Those of them whose warmest band is over 273.15 K in the mean of the year. |
| `walked` | 4 117 | 19 340 `solid` | Solid bodies whose climate is followed through a past of one step or more; that of the others is found at the age read alone. |
| `zone` | 528 | 19 340 `solid` | Solid bodies of 0.1 to 10 Earths with 10^-5 of their mass or more as water outside their rock, between the runaway greenhouse for their mass and the maximum greenhouse of Kopparapu and others (2014) of a star on the main sequence of 2600 to 7200 K. |
| `zone-open` | 176 | 528 `zone` | Those with 10 mbar of air or more and open water, below 330 K. |
| `zone-hot` | 137 | 528 `zone` | Those with 10 mbar of air or more at 330 K or more. |
| `zone-cycling` | 0 | 528 `zone` | Those with 10 mbar of air or more and no open water, below 330 K, whose last step of the past takes turns between frozen and open. |
| `zone-frozen` | 87 | 528 `zone` | Those with 10 mbar of air or more and no open water, below 330 K, that do not cycle. |
| `zone-thin` | 128 | 528 `zone` | Those under less than 10 mbar of air. |
| `braked` | 7 090 | 19 340 `solid` | Solid bodies that circle a star, brown dwarf or remnant and whose spin it has braked to a whole or half number of turns an orbit. |
| `braked-1` | 6 885 | 7 090 `braked` | Those that turn once an orbit. |
| `braked-3:2` | 177 | 7 090 `braked` | Those that turn three times in two orbits. |
| `living` | 67 | 19 340 `solid` | Solid bodies alive at their age. |
| `living-m` | 54 | 67 `living` | Bodies in `living` that go round a star, brown dwarf or remnant under 3900 K, themselves or with their planet. |
| `living-k` | 9 | 67 `living` | Bodies in `living` that go round a star, brown dwarf or remnant from 3900 to 5300 K, themselves or with their planet. |
| `living-g` | 0 | 67 `living` | Bodies in `living` that go round a star, brown dwarf or remnant from 5300 to 6000 K, themselves or with their planet. |
| `living-f` | 3 | 67 `living` | Bodies in `living` that go round a star, brown dwarf or remnant from 6000 to 7500 K, themselves or with their planet. |
| `living-hotter` | 1 | 67 `living` | Bodies in `living` that go round a star, brown dwarf or remnant of 7500 K or more, themselves or with their planet. |
| `living-methane-10` | 18 | 67 `living` | Those holding more than 10 in a million of methane by mole. |
| `living-methane-100` | 17 | 67 `living` | Those holding more than 100 in a million of methane by mole, the least of the Archean. |
| `living-haze-due` | 4 | 17 `living-methane-100` | Those whose methane is at least a tenth of their carbon dioxide by mole, where haze would form; haze is not made. |
| `living-oxygen` | 0 | 67 `living` | Those whose oxygen is over 10^-5 of the Earth's now, 0.2095 by mole, from life or not. |
| `living-oxygenic` | 4 | 67 `living` | Those whose life makes oxygen at their age. |
| `living-oxygenic-risen` | 0 | 4 `living-oxygenic` | Those whose oxygen is over 10^-5 of the Earth's now. |
| `living-ever` | 78 | 19 340 `solid` | Solid bodies in which life began at least once. |
| `living-again` | 21 | 78 `living-ever` | Those in which it began again after an end. |
| `living-ended-dry` | 5 | 78 `living-ever` | Those not alive at their age whose life last ended as their sea dried away. |
| `living-ended-hot` | 1 | 78 `living-ever` | Those not alive at their age whose life last ended as their coldest band passed 395 K. |
| `window` | 148 | 19 340 `solid` | Solid bodies whose window to life was ever open, by the surface or by vents. |
| `window-surface` | 0 | 148 `window` | Those open by the surface alone. |
| `window-vents` | 137 | 148 `window` | Those open by vents alone. |
| `window-both` | 11 | 148 `window` | Those open by both, at one time or another. |
| `habitable-lifeless` | 33 | 19 340 `solid` | Solid bodies with a billion years or more open to life under 395 K in which life never began. |
| `stars` | 1 985 | 23 827 `bodies` | Bodies born as stars of 0.075 Suns or more, remnants among them. |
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
| `lenses` | 816 | 1 702 `stars-prime` | Those of 0.1 to 1.1 Suns with no body of 0.03 of their mass or more, or that they are 0.03 of, at a separation on the sky of 0.1 to 10 times 8.1 AU times their mass in Suns. |
| `planets` | 13 841 | 23 827 `bodies` | Bodies with iron, rock or ice in them under 13 Jupiters that circle a star, brown dwarf or remnant. |
| `imaged` | 0 | 13 841 `planets` | Planets of 5 to 13 Jupiters from 10 to 100 AU around a star in `stars-imaging`, each counted. |
| `dwarfs` | 23 | 23 827 `bodies` | Bodies of 13 to 80 Jupiters from 10 to 100 AU around a star in `stars-surveyed`, born as a star or in the disk, each counted. |
| `giants` | 305 | 23 827 `bodies` | Bodies but stars of 0.075 Suns or more around a star, brown dwarf or remnant, of M sin i from 30 to 6000 Earths. |
| `giants-stretch-0` | 260 | 305 `giants` | Those with a stretch from 0 to 0.1. |
| `giants-stretch-0.1` | 22 | 305 `giants` | Those with a stretch from 0.1 to 0.3. |
| `giants-stretch-0.3` | 7 | 305 `giants` | Those with a stretch from 0.3 to 0.5. |
| `giants-stretch-0.5` | 16 | 305 `giants` | Those with a stretch from 0.5 to 1. |
| `giants-sun` | 70 | 305 `giants` | Those that circle a star in `suns`. |
| `giants-sun-0.03` | 21 | 70 `giants-sun` | Those from 0.03 to 0.105 AU. |
| `giants-sun-0.1` | 7 | 70 `giants-sun` | Those from 0.105 to 0.37 AU. |
| `giants-sun-0.4` | 5 | 70 `giants-sun` | Those from 0.37 to 1.3 AU. |
| `giants-sun-1.3` | 10 | 70 `giants-sun` | Those from 1.3 to 4.6 AU. |
| `giants-sun-4.6` | 8 | 70 `giants-sun` | Those from 4.6 to 16 AU. |
| `giants-sun-16` | 3 | 70 `giants-sun` | Those from 16 to 30 AU. |
| `small-fgk` | 994 | 13 841 `planets` | Planets of 1 to 4 Earth radii on orbits of 0.5 to 128 days around a star in `fgk`. |
| `small-fgk-1-0.5` | 188 | 994 `small-fgk` | Those of 1 to 2 Earth radii on orbits of 0.5 to 8 days. |
| `small-fgk-1-8` | 194 | 994 `small-fgk` | Those of 1 to 2 Earth radii on orbits of 8 to 32 days. |
| `small-fgk-1-32` | 175 | 994 `small-fgk` | Those of 1 to 2 Earth radii on orbits of 32 to 128 days. |
| `small-fgk-2-0.5` | 258 | 994 `small-fgk` | Those of 2 to 4 Earth radii on orbits of 0.5 to 8 days. |
| `small-fgk-2-8` | 109 | 994 `small-fgk` | Those of 2 to 4 Earth radii on orbits of 8 to 32 days. |
| `small-fgk-2-32` | 70 | 994 `small-fgk` | Those of 2 to 4 Earth radii on orbits of 32 to 128 days. |
| `hab-zone` | 26 | 13 841 `planets` | Planets of 0.5 to 1.5 Earth radii around a star in `hab` whose light at their half-axis lies between the runaway greenhouse of an Earth and the maximum greenhouse of Kopparapu and others (2014). |
| `hab-zone-alone` | 13 | 26 `hab-zone` | Those whose star has no other star. |
| `lenses-cold` | 38 | 13 841 `planets` | Planets around a star in `lenses` of 5·10^-5 to 0.03 of its mass whose separation on the sky over 8.1 AU times its mass in Suns, the separation of Suzuki and others (2016), is from 0.3 to 5. |
| `pairs` | 2 615 | 13 841 `planets` | Planets of 1 Earth radius or more on orbits shorter than 100 days with another such planet next inside them around their star: each pair counted by its outer planet. |
| `pairs-hill-10` | 11 | 2 615 `pairs` | Those whose orbits lie under 10 mutual Hill radii apart. |
| `pairs-hill-20` | 755 | 2 615 `pairs` | Those whose orbits lie 10 to 20 mutual Hill radii apart. |
| `pairs-hill-wide` | 1 849 | 2 615 `pairs` | Those whose orbits lie 20 or more mutual Hill radii apart. |
| `pairs-like` | 1 853 | 2 615 `pairs` | Those whose outer planet is under 1.14 times as wide as the inner one. |
| `pairs-larger` | 1 438 | 2 615 `pairs` | Those whose outer planet is the larger. |
| `inner-many` | 3 552 | 13 841 `planets` | Planets of 1 Earth radius or more on orbits shorter than 100 days with another such planet around their star. |
| `inner-many-round` | 3 058 | 3 552 `inner-many` | Those with a stretch under 0.05. |
| `inner-many-stretched` | 179 | 3 552 `inner-many` | Those with a stretch of 0.1 or more. |
| `rocky` | 219 | 13 841 `planets` | Planets of 0.5 to 10 Earths under 2 Earth radii with no gas from the disk and under 0.05 of ice around a star in its prime of 4500 to 6500 K. |
| `rocky-poor` | 1 | 219 `rocky` | Those whose iron is under 0.25 of their iron and rock. |
| `rocky-rich` | 0 | 219 `rocky` | Those whose iron is of 0.40 or more of their iron and rock. |
| `rocky-below` | 0 | 219 `rocky` | Those whose iron share is under that of the solids of their cloud by more than 0.05 inside the sulfur line. |
| `rocky-own` | 217 | 219 `rocky` | Those whose iron share is within 0.05 of that of the solids of their cloud inside the sulfur line. |
| `rocky-above` | 2 | 219 `rocky` | Those whose iron share is over that of the solids of their cloud by 0.05 or more inside the sulfur line. |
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
| read from the table | 2 002 |
| lighter than its lightest | 0 |
| next to a share of gas at which the full track finds no width | 1 |

Flaws: solid bodies whose parts disagree with each other by `flawsOf`, the flaws `pnpm consistency` finds, in each system above at its own age and in the first 1 000 made again at 0.03 billion years. A flaw fails the census, naming its seed, body and flaw, and no sheet is written, so each count of flawed bodies here is 0.

| Read at | Systems | Solid bodies | Flawed |
| --- | ---: | ---: | ---: |
| its own age | 1 500 | 19 340 | 0 |
| 0.03 billion years | 1 000 | 12 816 | 0 |

Detail: the solid bodies of the first 200 systems, each made again at details 2 and 4 right after detail 1, its answer at each read by the name of the body (issue #45). An answer that hangs on the length of a step is a fault of the model.

| Row | Number | Of | What is counted |
| --- | ---: | ---: | --- |
| `detail-bodies` | 2 500 |  | Solid bodies found by their name in their system at detail 1 and at 2. |
| `detail-lone` | 0 |  | Solid bodies found at detail 1 or at 2 but not at both. |
| `detail-heat` | 35 | 2 500 `detail-bodies` | Those whose heat differs by more than 5 K between detail 1 and 2. |
| `detail-class` | 2 | 2 500 `detail-bodies` | Those of another class at detail 2 than at 1. |
| `detail-life` | 1 | 2 500 `detail-bodies` | Those that hold life at detail 1 or at 2 but not at both. |
| `detail-oxygen` | 0 | 2 500 `detail-bodies` | Those whose oxygen differs by more than a factor of 2 between detail 1 and 2, less than 0.01 bar counting as that. |
| `detail-unsettled` | 10 | 2 500 `detail-bodies` | Those whose heat at detail 4 is more than 5 K from that at 2 and further from it than 0.5 of the gap between 1 and 2, or whose class at 4 is not that at 2, or that are not found at 4. |

Turns: the past each solid body of the first 200 systems keeps (`vent.past`), at each detail above, read step by step (issue #530). A body counts once in a row. Those of the turned rows and of the spikes for another cause are named below with the steps that put them there, the first shown with its neighbours. `docs/held.json` in `packages/nature` holds the counts of turns, of spikes for another cause and of issue #45 above; a count over the one held fails the census.

| Row | Number | What is counted |
| --- | ---: | --- |
| `detail-turned-1` | 0 | Bodies whose state of a step, laid, frozen through, flooded or open, differs from both its neighbours at two steps in a row, at detail 1. |
| `detail-spiked-other-1` | 80 | Bodies with a step after 10 million years more than 10 K from both its neighbours the same way, for another cause, at detail 1. |
| `detail-spiked-star-1` | 82 | Bodies with a step after 10 million years more than 10 K from both its neighbours the same way, where the light of the step stands more than a tenth from a neighbour's, at detail 1. |
| `detail-spiked-impact-1` | 44 | Bodies with a step after 10 million years more than 10 K from both its neighbours the same way, on the step where its record of impacts begins, at detail 1. |
| `detail-turned-2` | 0 | Bodies whose state of a step, laid, frozen through, flooded or open, differs from both its neighbours at two steps in a row, at detail 2. |
| `detail-spiked-other-2` | 95 | Bodies with a step after 10 million years more than 10 K from both its neighbours the same way, for another cause, at detail 2. |
| `detail-spiked-star-2` | 39 | Bodies with a step after 10 million years more than 10 K from both its neighbours the same way, where the light of the step stands more than a tenth from a neighbour's, at detail 2. |
| `detail-spiked-impact-2` | 59 | Bodies with a step after 10 million years more than 10 K from both its neighbours the same way, on the step where its record of impacts begins, at detail 2. |
| `detail-turned-4` | 0 | Bodies whose state of a step, laid, frozen through, flooded or open, differs from both its neighbours at two steps in a row, at detail 4. |
| `detail-spiked-other-4` | 84 | Bodies with a step after 10 million years more than 10 K from both its neighbours the same way, for another cause, at detail 4. |
| `detail-spiked-star-4` | 34 | Bodies with a step after 10 million years more than 10 K from both its neighbours the same way, where the light of the step stands more than a tenth from a neighbour's, at detail 4. |
| `detail-spiked-impact-4` | 57 | Bodies with a step after 10 million years more than 10 K from both its neighbours the same way, on the step where its record of impacts begins, at detail 4. |

- `detail-spiked-other-1`: seed 6 Riral, barren world: 1 from 1334 Myr, 428 / 1131 / 429 K
- `detail-spiked-other-1`: seed 12 Sushar, oxygen world: 1 from 7499 Myr, 1793 / 1811 / 1743 K
- `detail-spiked-other-1`: seed 13 Armion, steam world: 1 from 28.3 Myr, 1702 / 3841 / 3686 K
- `detail-spiked-other-1`: seed 13 Nonom, carbon dioxide world: 2 from 90.7 Myr, 1954 / 2689 / 1952 K
- `detail-spiked-other-1`: seed 13 Tatus, carbon dioxide world: 1 from 33.1 Myr, 2330 / 2661 / 2331 K
- `detail-spiked-other-1`: seed 13 Vidon, oxygen world: 2 from 35.2 Myr, 2090 / 2397 / 2358 K
- `detail-spiked-other-1`: seed 15 Sumin, oxygen world: 2 from 316 Myr, 1743 / 1754 / 1738 K
- `detail-spiked-other-1`: seed 34 Notux, steam world: 1 from 100 Myr, 2413 / 3358 / 3078 K
- `detail-spiked-other-1`: seed 34 Olvea, steam world: 1 from 100 Myr, 2287 / 3178 / 2299 K
- `detail-spiked-other-1`: seed 34 Rinox, steam world: 1 from 100 Myr, 2749 / 2848 / 2804 K
- `detail-spiked-other-1`: seed 34 Rishaa, lava world: 1 from 56.2 Myr, 2817 / 2827 / 2808 K
- `detail-spiked-other-1`: seed 37 Rituis, lava world: 1 from 100 Myr, 2832 / 3239 / 2833 K
- `detail-spiked-other-1`: seed 42 Zenor, snowball world: 3 from 43.2 Myr, 246 / 306 / 246 K
- `detail-spiked-other-1`: seed 47 Hax, oxygen world: 2 from 1778 Myr, 1028 / 705 / 760 K
- `detail-spiked-other-1`: seed 48 Keshath, barren world: 1 from 1334 Myr, 1967 / 1989 / 1801 K
- `detail-spiked-other-1`: seed 52 Tadois, barren world: 2 from 20.3 Myr, 1820 / 1807 / 2841 K
- `detail-spiked-other-1`: seed 58 Ridoon, lava world: 1 from 178 Myr, 2006 / 1589 / 1602 K
- `detail-spiked-other-1`: seed 59 Hanoth, desert world: 1 from 562 Myr, 304 / 326 / 315 K
- `detail-spiked-other-1`: seed 59 Olis, desert world: 1 from 750 Myr, 381 / 429 / 324 K
- `detail-spiked-other-1`: seed 60 Elon, barren world: 1 from 12.0 Myr, 1391 / 644 / 743 K
- `detail-spiked-other-1`: seed 60 Rituth, barren world: 1 from 13.8 Myr, 1781 / 6232 / 881 K
- `detail-spiked-other-1`: seed 62 Artux, carbon dioxide world: 1 from 18.3 Myr, 1725 / 4716 / 3890 K
- `detail-spiked-other-1`: seed 62 Eltul, oxygen world: 2 from 20.9 Myr, 1268 / 2967 / 2382 K
- `detail-spiked-other-1`: seed 62 Suver, barren world: 1 from 95.2 Myr, 2143 / 3473 / 2856 K
- `detail-spiked-other-1`: seed 72 Modois, living world: 2 from 25.5 Myr, 303 / 283 / 3159 K
- `detail-spiked-other-1`: seed 72 Oldol, steam world: 1 from 91.0 Myr, 2573 / 3102 / 3000 K
- `detail-spiked-other-1`: seed 78 Armim, barren world: 1 from 14.2 Myr, 972 / 781 / 792 K
- `detail-spiked-other-1`: seed 81 Olmia, barren world: 2 from 14.7 Myr, 1896 / 7326 / 7085 K
- `detail-spiked-other-1`: seed 83 Modos, barren world: 1 from 75.0 Myr, 1130 / 1066 / 1424 K
- `detail-spiked-other-1`: seed 102 Zelith, barren world: 1 from 23.9 Myr, 752 / 737 / 816 K
- `detail-spiked-other-1`: seed 107 Has, steam world: 1 from 100 Myr, 3055 / 3749 / 3692 K
- `detail-spiked-other-1`: seed 107 Molil, steam world: 2 from 10.7 Myr, 1544 / 916 / 2196 K
- `detail-spiked-other-1`: seed 107 Tar, steam world: 1 from 100 Myr, 2821 / 2839 / 2821 K
- `detail-spiked-other-1`: seed 107 Tatum, steam world: 1 from 100 Myr, 2616 / 2889 / 2617 K
- `detail-spiked-other-1`: seed 121 Kerax, barren world: 1 from 100 Myr, 1220 / 1257 / 448 K
- `detail-spiked-other-1`: seed 121 Moliis, steam world: 1 from 100 Myr, 2210 / 5594 / 4216 K
- `detail-spiked-other-1`: seed 121 Molir, steam world: 1 from 67.8 Myr, 3217 / 3387 / 3192 K
- `detail-spiked-other-1`: seed 121 Olvem, steam world: 1 from 88.5 Myr, 2567 / 4234 / 3559 K
- `detail-spiked-other-1`: seed 121 Ria, steam world: 1 from 100 Myr, 2173 / 3168 / 2175 K
- `detail-spiked-other-1`: seed 121 Rix, steam world: 1 from 100 Myr, 2421 / 2498 / 2421 K
- `detail-spiked-other-1`: seed 121 Sumil, steam world: 1 from 84.4 Myr, 2296 / 2805 / 2299 K
- `detail-spiked-other-1`: seed 121 Zelis, steam world: 1 from 48.3 Myr, 1996 / 3189 / 3139 K
- `detail-spiked-other-1`: seed 125 Ridoon, barren world: 4 from 23.7 Myr, 2184 / 2160 / 2172 K
- `detail-spiked-other-1`: seed 125 Vishan, barren world: 1 from 319 Myr, 808 / 824 / 805 K
- `detail-spiked-other-1`: seed 126 Elvex, steam world: 1 from 100 Myr, 2132 / 2541 / 2134 K
- `detail-spiked-other-1`: seed 126 Hamin, lava world: 1 from 100 Myr, 3143 / 5301 / 3878 K
- `detail-spiked-other-1`: seed 126 Sunox, steam world: 1 from 100 Myr, 2339 / 2663 / 2342 K
- `detail-spiked-other-1`: seed 126 Tais, barren world: 2 from 101 Myr, 2368 / 1828 / 1893 K
- `detail-spiked-other-1`: seed 126 Zenor, barren world: 1 from 75.0 Myr, 1134 / 1098 / 1137 K
- `detail-spiked-other-1`: seed 127 Sulir, lava world: 2 from 100 Myr, 1678 / 1784 / 950 K
- `detail-spiked-other-1`: seed 146 Zemix, carbon dioxide world: 3 from 100 Myr, 2567 / 3426 / 2864 K
- `detail-spiked-other-1`: seed 151 Hanor, barren world: 4 from 12.7 Myr, 1858 / 3862 / 2917 K
- `detail-spiked-other-1`: seed 151 Nomil, barren world: 1 from 51.7 Myr, 393 / 728 / 425 K
- `detail-spiked-other-1`: seed 151 Riis, carbon dioxide world: 3 from 27.0 Myr, 1457 / 2790 / 2255 K
- `detail-spiked-other-1`: seed 151 Zenoon, barren world: 3 from 49.4 Myr, 2181 / 451 / 1403 K
- `detail-spiked-other-1`: seed 157 Zeras, barren world: 1 from 562 Myr, 2102 / 273 / 1404 K
- `detail-spiked-other-1`: seed 161 Olnom, barren world: 1 from 750 Myr, 2907 / 383 / 1407 K
- `detail-spiked-other-1`: seed 165 Olves, barren world: 1 from 19.3 Myr, 1716 / 4796 / 4767 K
- `detail-spiked-other-1`: seed 171 Zedox, barren world: 1 from 42.2 Myr, 584 / 570 / 580 K
- `detail-spiked-other-1`: seed 180 Halir, barren world: 2 from 562 Myr, 1921 / 2002 / 278 K
- `detail-spiked-other-1`: seed 181 Haver, steam world: 1 from 59.3 Myr, 2470 / 3286 / 3053 K
- `detail-spiked-other-1`: seed 181 Nol, steam world: 1 from 100 Myr, 1817 / 3725 / 3357 K
- `detail-spiked-other-1`: seed 181 Tamion, lava world: 3 from 31.0 Myr, 2425 / 3284 / 2607 K
- `detail-spiked-other-1`: seed 181 Viraa, steam world: 1 from 100 Myr, 1642 / 3565 / 2294 K
- `detail-spiked-other-1`: seed 181 Zemia, steam world: 1 from 78.3 Myr, 2153 / 5816 / 5214 K
- `detail-spiked-other-1`: seed 181 Zenos, carbon dioxide world: 1 from 29.8 Myr, 1280 / 1960 / 1392 K
- `detail-spiked-other-1`: seed 185 Momim, ice world: 1 from 11.6 Myr, 154 / 2100 / 2088 K
- `detail-spiked-other-1`: seed 185 Norath, carbon dioxide world: 2 from 28.8 Myr, 1234 / 3397 / 2488 K
- `detail-spiked-other-1`: seed 185 Zenos, carbon dioxide world: 2 from 16.5 Myr, 1297 / 3153 / 2539 K
- `detail-spiked-other-1`: seed 185 Zeveon, living world: 1 from 61.4 Myr, 227 / 3774 / 2863 K
- `detail-spiked-other-1`: seed 190 Elshath, barren world: 2 from 21.3 Myr, 1400 / 574 / 790 K
- `detail-spiked-other-1`: seed 191 Elnom, steam world: 1 from 100 Myr, 1654 / 8097 / 3458 K
- `detail-spiked-other-1`: seed 191 Kemith, snowball world: 7 from 2741 Myr, 213 / 278 / 250 K
- `detail-spiked-other-1`: seed 191 Kenon, barren world: 1 from 237 Myr, 1923 / 273 / 1401 K
- `detail-spiked-other-1`: seed 191 Morar, carbon dioxide world: 1 from 56.2 Myr, 2359 / 559 / 1403 K
- `detail-spiked-other-1`: seed 191 Surath, oxygen world: 3 from 97.9 Myr, 1791 / 5013 / 3518 K
- `detail-spiked-other-1`: seed 191 Surax, carbon dioxide world: 5 from 18.0 Myr, 2036 / 5090 / 3277 K
- `detail-spiked-other-1`: seed 191 Vitur, snowball world: 1 from 10.1 Myr, 300 / 288 / 2452 K
- `detail-spiked-other-1`: seed 194 Ellir, barren world: 2 from 14.7 Myr, 1426 / 845 / 1023 K
- `detail-spiked-other-1`: seed 198 Haven, steam world: 1 from 100 Myr, 1982 / 7323 / 3287 K
- `detail-spiked-other-2`: seed 5 Haveis, barren world: 1 from 13.3 Myr, 425 / 415 / 1400 K
- `detail-spiked-other-2`: seed 6 Riral, barren world: 2 from 10.0 Myr, 2647 / 627 / 1408 K
- `detail-spiked-other-2`: seed 12 Sushar, oxygen world: 1 from 6494 Myr, 1792 / 1807 / 1786 K
- `detail-spiked-other-2`: seed 13 Armion, steam world: 1 from 28.3 Myr, 1702 / 3841 / 3686 K
- `detail-spiked-other-2`: seed 13 Havex, carbon dioxide world: 1 from 18.0 Myr, 1400 / 908 / 921 K
- `detail-spiked-other-2`: seed 13 Nonom, carbon dioxide world: 1 from 90.7 Myr, 1954 / 2694 / 1952 K
- `detail-spiked-other-2`: seed 13 Tatus, carbon dioxide world: 1 from 33.1 Myr, 2334 / 2716 / 2334 K
- `detail-spiked-other-2`: seed 13 Vidon, oxygen world: 1 from 1778 Myr, 2139 / 2169 / 2104 K
- `detail-spiked-other-2`: seed 15 Sumin, oxygen world: 1 from 3162 Myr, 1423 / 1454 / 1431 K
- `detail-spiked-other-2`: seed 17 Hais, snowball world: 1 from 38.2 Myr, 315 / 273 / 296 K
- `detail-spiked-other-2`: seed 34 Notux, steam world: 1 from 100 Myr, 2413 / 3358 / 3078 K
- `detail-spiked-other-2`: seed 34 Olvea, steam world: 1 from 100 Myr, 2287 / 3178 / 2299 K
- `detail-spiked-other-2`: seed 34 Rinox, steam world: 1 from 100 Myr, 2749 / 2848 / 2804 K
- `detail-spiked-other-2`: seed 37 Rituis, lava world: 1 from 100 Myr, 2832 / 3240 / 2834 K
- `detail-spiked-other-2`: seed 42 Zenor, snowball world: 3 from 43.2 Myr, 249 / 324 / 242 K
- `detail-spiked-other-2`: seed 47 Hax, oxygen world: 1 from 1778 Myr, 783 / 701 / 758 K
- `detail-spiked-other-2`: seed 48 Keshath, barren world: 1 from 1334 Myr, 1977 / 1989 / 1874 K
- `detail-spiked-other-2`: seed 52 Tadois, barren world: 1 from 20.3 Myr, 1820 / 1807 / 2840 K
- `detail-spiked-other-2`: seed 55 Zetus, barren world: 1 from 42.2 Myr, 551 / 597 / 514 K
- `detail-spiked-other-2`: seed 59 Hanoth, desert world: 1 from 562 Myr, 315 / 325 / 312 K
- `detail-spiked-other-2`: seed 59 Olis, desert world: 1 from 750 Myr, 414 / 429 / 407 K
- `detail-spiked-other-2`: seed 60 Elon, barren world: 2 from 12.0 Myr, 1391 / 644 / 743 K
- `detail-spiked-other-2`: seed 60 Rituth, barren world: 1 from 13.8 Myr, 1782 / 6232 / 881 K
- `detail-spiked-other-2`: seed 62 Artux, carbon dioxide world: 2 from 18.3 Myr, 1725 / 4716 / 3890 K
- `detail-spiked-other-2`: seed 62 Eltul, oxygen world: 2 from 20.9 Myr, 1268 / 2967 / 2382 K
- `detail-spiked-other-2`: seed 62 Suver, barren world: 1 from 95.2 Myr, 2144 / 3466 / 2850 K
- `detail-spiked-other-2`: seed 62 Virais, carbon dioxide world: 3 from 64.9 Myr, 671 / 656 / 1407 K
- `detail-spiked-other-2`: seed 72 Ellin, barren world: 1 from 17.8 Myr, 1699 / 378 / 1402 K
- `detail-spiked-other-2`: seed 72 Modois, living world: 1 from 25.5 Myr, 287 / 3159 / 3136 K
- `detail-spiked-other-2`: seed 72 Oldol, steam world: 1 from 91.0 Myr, 2573 / 3102 / 3000 K
- `detail-spiked-other-2`: seed 81 Olmia, barren world: 3 from 13.3 Myr, 1911 / 1896 / 7326 K
- `detail-spiked-other-2`: seed 83 Modos, barren world: 1 from 86.6 Myr, 1065 / 1040 / 1425 K
- `detail-spiked-other-2`: seed 102 Zelith, barren world: 2 from 23.7 Myr, 737 / 752 / 737 K
- `detail-spiked-other-2`: seed 107 Has, steam world: 1 from 100 Myr, 3055 / 3749 / 3692 K
- `detail-spiked-other-2`: seed 107 Molil, steam world: 2 from 10.7 Myr, 1531 / 916 / 2119 K
- `detail-spiked-other-2`: seed 107 Tar, steam world: 1 from 100 Myr, 2821 / 2839 / 2821 K
- `detail-spiked-other-2`: seed 107 Tatum, steam world: 1 from 100 Myr, 2617 / 2889 / 2617 K
- `detail-spiked-other-2`: seed 110 Elmiis, barren world: 1 from 15.4 Myr, 403 / 393 / 1400 K
- `detail-spiked-other-2`: seed 116 Taraa, barren world: 1 from 75.0 Myr, 167 / 1040 / 162 K
- `detail-spiked-other-2`: seed 117 Vishar, barren world: 2 from 27.4 Myr, 2574 / 2585 / 2569 K
- `detail-spiked-other-2`: seed 118 Noves, barren world: 1 from 64.9 Myr, 2334 / 391 / 1402 K
- `detail-spiked-other-2`: seed 121 Moliis, steam world: 1 from 100 Myr, 2211 / 5594 / 4216 K
- `detail-spiked-other-2`: seed 121 Molir, steam world: 1 from 67.8 Myr, 3211 / 3387 / 3193 K
- `detail-spiked-other-2`: seed 121 Olvem, steam world: 1 from 88.5 Myr, 2567 / 4234 / 3559 K
- `detail-spiked-other-2`: seed 121 Ria, steam world: 1 from 100 Myr, 2173 / 3168 / 2178 K
- `detail-spiked-other-2`: seed 121 Rix, steam world: 1 from 100 Myr, 2422 / 2498 / 2422 K
- `detail-spiked-other-2`: seed 121 Sumil, steam world: 1 from 84.4 Myr, 2297 / 2806 / 2419 K
- `detail-spiked-other-2`: seed 125 Ridoon, barren world: 3 from 36.5 Myr, 2020 / 690 / 1404 K
- `detail-spiked-other-2`: seed 125 Vishan, barren world: 1 from 319 Myr, 808 / 824 / 805 K
- `detail-spiked-other-2`: seed 126 Elvex, steam world: 1 from 100 Myr, 2132 / 2541 / 2133 K
- `detail-spiked-other-2`: seed 126 Hamin, lava world: 1 from 100 Myr, 3143 / 5286 / 3866 K
- `detail-spiked-other-2`: seed 126 Sunox, steam world: 1 from 100 Myr, 2339 / 2663 / 2340 K
- `detail-spiked-other-2`: seed 126 Tais, barren world: 2 from 237 Myr, 1826 / 2312 / 2286 K
- `detail-spiked-other-2`: seed 127 Sulir, lava world: 2 from 100 Myr, 1675 / 1717 / 950 K
- `detail-spiked-other-2`: seed 140 Sumiis, barren world: 1 from 11.5 Myr, 798 / 783 / 932 K
- `detail-spiked-other-2`: seed 144 Kelim, barren world: 1 from 866 Myr, 551 / 693 / 170 K
- `detail-spiked-other-2`: seed 146 Zemix, carbon dioxide world: 6 from 48.7 Myr, 1178 / 1165 / 2501 K
- `detail-spiked-other-2`: seed 149 Vis, barren world: 3 from 11.5 Myr, 565 / 553 / 1400 K
- `detail-spiked-other-2`: seed 151 Hanor, barren world: 7 from 12.7 Myr, 1869 / 1858 / 3862 K
- `detail-spiked-other-2`: seed 151 Nomil, barren world: 2 from 27.4 Myr, 665 / 653 / 1400 K
- `detail-spiked-other-2`: seed 151 Riis, carbon dioxide world: 1 from 27.0 Myr, 1455 / 2790 / 2676 K
- `detail-spiked-other-2`: seed 151 Zedos, barren world: 1 from 17.8 Myr, 555 / 544 / 1401 K
- `detail-spiked-other-2`: seed 151 Zenoon, barren world: 5 from 42.2 Myr, 2177 / 2159 / 2177 K
- `detail-spiked-other-2`: seed 153 Sunois, oxygen world: 3 from 1334 Myr, 2021 / 1991 / 2006 K
- `detail-spiked-other-2`: seed 161 Olnom, barren world: 2 from 13.3 Myr, 1829 / 1813 / 3755 K
- `detail-spiked-other-2`: seed 165 Olves, barren world: 2 from 19.3 Myr, 1716 / 4796 / 4767 K
- `detail-spiked-other-2`: seed 172 Sututh, barren world: 1 from 205 Myr, 165 / 282 / 253 K
- `detail-spiked-other-2`: seed 176 Rimith, barren world: 1 from 27.4 Myr, 2629 / 480 / 1403 K
- `detail-spiked-other-2`: seed 176 Zel, barren world: 3 from 17.8 Myr, 2150 / 2172 / 444 K
- `detail-spiked-other-2`: seed 180 Halir, barren world: 2 from 649 Myr, 2002 / 2062 / 278 K
- `detail-spiked-other-2`: seed 181 Haver, steam world: 1 from 59.3 Myr, 2470 / 3286 / 3125 K
- `detail-spiked-other-2`: seed 181 Nol, steam world: 1 from 100 Myr, 1817 / 3725 / 3483 K
- `detail-spiked-other-2`: seed 181 Tamion, carbon dioxide world: 3 from 31.0 Myr, 2425 / 3284 / 2606 K
- `detail-spiked-other-2`: seed 181 Viraa, steam world: 1 from 100 Myr, 1642 / 3565 / 2486 K
- `detail-spiked-other-2`: seed 181 Zemia, steam world: 1 from 78.3 Myr, 2150 / 5816 / 5410 K
- `detail-spiked-other-2`: seed 181 Zenos, carbon dioxide world: 2 from 29.8 Myr, 1280 / 2000 / 1397 K
- `detail-spiked-other-2`: seed 185 Ketus, barren world: 1 from 47.4 Myr, 2204 / 364 / 1401 K
- `detail-spiked-other-2`: seed 185 Momim, ice world: 1 from 11.6 Myr, 154 / 2100 / 2088 K
- `detail-spiked-other-2`: seed 185 Norath, carbon dioxide world: 2 from 28.8 Myr, 1235 / 3397 / 2488 K
- `detail-spiked-other-2`: seed 185 Zenos, carbon dioxide world: 3 from 16.5 Myr, 1296 / 3153 / 2540 K
- `detail-spiked-other-2`: seed 185 Zeveon, living world: 1 from 61.4 Myr, 226 / 3774 / 2863 K
- `detail-spiked-other-2`: seed 186 Armis, barren world: 1 from 48.7 Myr, 330 / 841 / 339 K
- `detail-spiked-other-2`: seed 190 Elshath, barren world: 2 from 21.3 Myr, 1400 / 574 / 790 K
- `detail-spiked-other-2`: seed 191 Elnom, steam world: 1 from 100 Myr, 1654 / 8097 / 3748 K
- `detail-spiked-other-2`: seed 191 Kemith, living world: 5 from 2723 Myr, 213 / 277 / 249 K
- `detail-spiked-other-2`: seed 191 Kenon, barren world: 1 from 237 Myr, 1713 / 273 / 1401 K
- `detail-spiked-other-2`: seed 191 Morar, carbon dioxide world: 1 from 56.2 Myr, 2328 / 559 / 1408 K
- `detail-spiked-other-2`: seed 191 Surath, oxygen world: 2 from 97.9 Myr, 1791 / 5012 / 3518 K
- `detail-spiked-other-2`: seed 191 Surax, carbon dioxide world: 2 from 18.0 Myr, 2036 / 5091 / 3278 K
- `detail-spiked-other-2`: seed 191 Vitur, snowball world: 1 from 10.1 Myr, 300 / 288 / 2452 K
- `detail-spiked-other-2`: seed 194 Ellir, barren world: 1 from 14.7 Myr, 1423 / 845 / 1023 K
- `detail-spiked-other-2`: seed 194 Nonom, barren world: 2 from 24.1 Myr, 1085 / 656 / 759 K
- `detail-spiked-other-2`: seed 194 Zenoa, barren world: 1 from 42.2 Myr, 798 / 784 / 1400 K
- `detail-spiked-other-2`: seed 198 Haven, steam world: 1 from 100 Myr, 1982 / 7323 / 3558 K
- `detail-spiked-other-2`: seed 198 Kerath, steam world: 1 from 10.5 Myr, 1616 / 6006 / 3296 K
- `detail-spiked-other-4`: seed 6 Riral, barren world: 1 from 1334 Myr, 428 / 1131 / 429 K
- `detail-spiked-other-4`: seed 13 Armion, steam world: 1 from 28.3 Myr, 1702 / 3841 / 3777 K
- `detail-spiked-other-4`: seed 13 Nonom, carbon dioxide world: 1 from 90.7 Myr, 1954 / 2694 / 1984 K
- `detail-spiked-other-4`: seed 13 Tatus, carbon dioxide world: 1 from 33.1 Myr, 2334 / 2728 / 2334 K
- `detail-spiked-other-4`: seed 13 Vidon, carbon dioxide world: 1 from 1778 Myr, 2144 / 2163 / 2108 K
- `detail-spiked-other-4`: seed 17 Hais, snowball world: 2 from 38.2 Myr, 315 / 273 / 338 K
- `detail-spiked-other-4`: seed 34 Notux, steam world: 1 from 100 Myr, 2413 / 3358 / 3078 K
- `detail-spiked-other-4`: seed 34 Olvea, steam world: 1 from 100 Myr, 2287 / 3179 / 2302 K
- `detail-spiked-other-4`: seed 34 Rinox, steam world: 1 from 100 Myr, 2749 / 2848 / 2805 K
- `detail-spiked-other-4`: seed 34 Rishaa, lava world: 1 from 93.1 Myr, 2687 / 1519 / 1570 K
- `detail-spiked-other-4`: seed 37 Rituis, lava world: 1 from 100 Myr, 2832 / 3240 / 2833 K
- `detail-spiked-other-4`: seed 42 Zenor, snowball world: 3 from 43.2 Myr, 250 / 329 / 241 K
- `detail-spiked-other-4`: seed 47 Hax, oxygen world: 2 from 698 Myr, 2025 / 2007 / 2018 K
- `detail-spiked-other-4`: seed 52 Tadois, barren world: 1 from 487 Myr, 1722 / 356 / 1405 K
- `detail-spiked-other-4`: seed 55 Zetus, barren world: 1 from 42.2 Myr, 566 / 597 / 521 K
- `detail-spiked-other-4`: seed 60 Elon, barren world: 1 from 13.3 Myr, 647 / 892 / 626 K
- `detail-spiked-other-4`: seed 60 Rituth, barren world: 1 from 13.8 Myr, 1782 / 6232 / 881 K
- `detail-spiked-other-4`: seed 62 Artux, carbon dioxide world: 1 from 18.3 Myr, 1725 / 4716 / 3890 K
- `detail-spiked-other-4`: seed 62 Eltul, oxygen world: 2 from 20.9 Myr, 1268 / 2967 / 2584 K
- `detail-spiked-other-4`: seed 62 Suver, barren world: 2 from 95.2 Myr, 2145 / 3465 / 2849 K
- `detail-spiked-other-4`: seed 72 Ellin, barren world: 1 from 17.8 Myr, 1668 / 378 / 1402 K
- `detail-spiked-other-4`: seed 72 Modois, living world: 1 from 25.5 Myr, 282 / 3159 / 3135 K
- `detail-spiked-other-4`: seed 72 Oldol, steam world: 2 from 10.7 Myr, 2334 / 1178 / 2404 K
- `detail-spiked-other-4`: seed 81 Olmia, barren world: 2 from 14.7 Myr, 1888 / 7326 / 7085 K
- `detail-spiked-other-4`: seed 83 Modos, barren world: 2 from 93.1 Myr, 1040 / 1029 / 1425 K
- `detail-spiked-other-4`: seed 102 Zelith, barren world: 1 from 23.9 Myr, 752 / 737 / 816 K
- `detail-spiked-other-4`: seed 107 Has, steam world: 1 from 100 Myr, 3055 / 3749 / 3692 K
- `detail-spiked-other-4`: seed 107 Molil, steam world: 2 from 10.7 Myr, 1503 / 914 / 1820 K
- `detail-spiked-other-4`: seed 107 Tar, steam world: 1 from 100 Myr, 2821 / 2839 / 2821 K
- `detail-spiked-other-4`: seed 107 Tatum, steam world: 1 from 100 Myr, 2617 / 2889 / 2617 K
- `detail-spiked-other-4`: seed 116 Taraa, barren world: 1 from 75.0 Myr, 165 / 1040 / 165 K
- `detail-spiked-other-4`: seed 117 Vishar, barren world: 1 from 39.2 Myr, 2418 / 472 / 1403 K
- `detail-spiked-other-4`: seed 118 Noves, barren world: 1 from 64.9 Myr, 2194 / 391 / 1402 K
- `detail-spiked-other-4`: seed 121 Ketul, steam world: 1 from 15.4 Myr, 1357 / 1333 / 2358 K
- `detail-spiked-other-4`: seed 121 Moliis, steam world: 1 from 100 Myr, 2211 / 5597 / 4218 K
- `detail-spiked-other-4`: seed 121 Molir, steam world: 2 from 15.4 Myr, 1764 / 1726 / 2986 K
- `detail-spiked-other-4`: seed 121 Olvem, steam world: 1 from 88.5 Myr, 2567 / 4234 / 3559 K
- `detail-spiked-other-4`: seed 121 Ria, steam world: 1 from 100 Myr, 2173 / 3168 / 2211 K
- `detail-spiked-other-4`: seed 121 Rix, steam world: 2 from 15.4 Myr, 1034 / 1018 / 2218 K
- `detail-spiked-other-4`: seed 121 Sumil, steam world: 1 from 84.4 Myr, 2297 / 2806 / 2419 K
- `detail-spiked-other-4`: seed 125 Ridoon, barren world: 4 from 34.0 Myr, 2010 / 2021 / 690 K
- `detail-spiked-other-4`: seed 125 Vishan, barren world: 1 from 319 Myr, 808 / 824 / 805 K
- `detail-spiked-other-4`: seed 126 Elvex, steam world: 1 from 100 Myr, 2132 / 2541 / 2133 K
- `detail-spiked-other-4`: seed 126 Hamin, lava world: 1 from 100 Myr, 3142 / 5308 / 3884 K
- `detail-spiked-other-4`: seed 126 Sunox, steam world: 1 from 100 Myr, 2339 / 2663 / 2340 K
- `detail-spiked-other-4`: seed 126 Tais, barren world: 2 from 294 Myr, 1966 / 2249 / 2225 K
- `detail-spiked-other-4`: seed 127 Sulir, lava world: 2 from 100 Myr, 1691 / 1708 / 950 K
- `detail-spiked-other-4`: seed 137 Halix, barren world: 1 from 46.3 Myr, 758 / 724 / 855 K
- `detail-spiked-other-4`: seed 144 Kelim, barren world: 1 from 866 Myr, 573 / 697 / 524 K
- `detail-spiked-other-4`: seed 146 Zemix, barren world: 4 from 100 Myr, 2567 / 3429 / 2867 K
- `detail-spiked-other-4`: seed 149 Vis, barren world: 1 from 16.5 Myr, 340 / 448 / 408 K
- `detail-spiked-other-4`: seed 151 Hanor, barren world: 9 from 12.7 Myr, 1858 / 3864 / 2920 K
- `detail-spiked-other-4`: seed 151 Nomil, barren world: 1 from 45.3 Myr, 393 / 658 / 423 K
- `detail-spiked-other-4`: seed 151 Riis, carbon dioxide world: 1 from 27.0 Myr, 1457 / 2790 / 2676 K
- `detail-spiked-other-4`: seed 151 Zenoon, barren world: 4 from 42.2 Myr, 2163 / 2149 / 2162 K
- `detail-spiked-other-4`: seed 157 Zeras, barren world: 2 from 403 Myr, 2096 / 2078 / 2106 K
- `detail-spiked-other-4`: seed 161 Olnom, barren world: 1 from 750 Myr, 2496 / 383 / 1407 K
- `detail-spiked-other-4`: seed 165 Olves, barren world: 2 from 19.3 Myr, 1716 / 4796 / 4767 K
- `detail-spiked-other-4`: seed 176 Rimith, barren world: 1 from 29.4 Myr, 2312 / 475 / 1403 K
- `detail-spiked-other-4`: seed 176 Zel, barren world: 1 from 20.5 Myr, 1724 / 444 / 1403 K
- `detail-spiked-other-4`: seed 180 Halir, barren world: 2 from 698 Myr, 2063 / 2112 / 278 K
- `detail-spiked-other-4`: seed 181 Haver, steam world: 1 from 59.3 Myr, 2470 / 3286 / 3245 K
- `detail-spiked-other-4`: seed 181 Nol, steam world: 1 from 100 Myr, 1817 / 3725 / 3580 K
- `detail-spiked-other-4`: seed 181 Tamion, carbon dioxide world: 3 from 31.0 Myr, 2425 / 3283 / 2606 K
- `detail-spiked-other-4`: seed 181 Viraa, steam world: 1 from 100 Myr, 1642 / 3565 / 2682 K
- `detail-spiked-other-4`: seed 181 Zemia, steam world: 1 from 78.3 Myr, 2151 / 5816 / 5631 K
- `detail-spiked-other-4`: seed 181 Zenos, carbon dioxide world: 1 from 29.8 Myr, 1284 / 2135 / 1415 K
- `detail-spiked-other-4`: seed 183 Vinor, barren world: 2 from 133 Myr, 2137 / 2108 / 2122 K
- `detail-spiked-other-4`: seed 185 Ketus, barren world: 1 from 45.3 Myr, 2078 / 362 / 1401 K
- `detail-spiked-other-4`: seed 185 Momim, ice world: 1 from 11.6 Myr, 154 / 2100 / 2088 K
- `detail-spiked-other-4`: seed 185 Norath, carbon dioxide world: 1 from 28.8 Myr, 1236 / 3397 / 2923 K
- `detail-spiked-other-4`: seed 185 Zenos, carbon dioxide world: 2 from 16.5 Myr, 1296 / 3153 / 3102 K
- `detail-spiked-other-4`: seed 185 Zeveon, living world: 1 from 61.4 Myr, 226 / 3774 / 2863 K
- `detail-spiked-other-4`: seed 186 Armis, barren world: 1 from 48.7 Myr, 339 / 831 / 342 K
- `detail-spiked-other-4`: seed 190 Elshath, barren world: 2 from 21.3 Myr, 1400 / 574 / 795 K
- `detail-spiked-other-4`: seed 191 Elnom, steam world: 1 from 100 Myr, 1654 / 8097 / 4059 K
- `detail-spiked-other-4`: seed 191 Kemith, living world: 2 from 2732 Myr, 226 / 278 / 254 K
- `detail-spiked-other-4`: seed 191 Morar, carbon dioxide world: 2 from 14.0 Myr, 2274 / 4529 / 3796 K
- `detail-spiked-other-4`: seed 191 Surath, oxygen world: 2 from 97.9 Myr, 1791 / 5013 / 3518 K
- `detail-spiked-other-4`: seed 191 Surax, carbon dioxide world: 1 from 18.0 Myr, 2036 / 5092 / 3294 K
- `detail-spiked-other-4`: seed 194 Ellir, barren world: 1 from 14.7 Myr, 1423 / 847 / 1023 K
- `detail-spiked-other-4`: seed 194 Nonom, barren world: 1 from 24.1 Myr, 1085 / 656 / 765 K
- `detail-spiked-other-4`: seed 198 Haven, steam world: 1 from 100 Myr, 1982 / 7323 / 3879 K
- `detail-spiked-other-4`: seed 198 Kerath, steam world: 1 from 10.5 Myr, 1616 / 6006 / 4056 K

Unconverged: the systems in which each solver (`SOLVERS` in `src/solve.ts`) ran out of rounds before its tolerance, `rounds` without coming back to a round it had, in what they rest on while they were laid, at detail 1 for every system and at details 1, 2, 4 for the first 200. The row `number` is no solver: it counts the systems in which a value that is not a number was read, and stays 0. `rise-jump` closed round a jump of the climate itself, which no more rounds would meet. A result taken from a store carries the solvers that missed in it, so a system counts once however often it reads one. The count is a record: no answer reads it. A solver that seldom misses, any but `rounds`, `width`, `event`, `cold-trap`, `rime`, `rise`, `rise-jump`, is named below with the systems it missed in.

| Solver | detail 1, 1 500 systems | detail 1, first 200 | detail 2, first 200 | detail 4, first 200 |
| --- | ---: | ---: | ---: | ---: |
| `rounds` | 14 | 2 | 2 | 1 |
| `laying` | 0 | 0 | 0 | 0 |
| `leaving` | 0 | 0 | 0 | 0 |
| `width` | 37 | 5 | 5 | 5 |
| `walk-width` | 0 | 0 | 0 | 0 |
| `crossing` | 0 | 0 | 0 | 0 |
| `event` | 32 | 6 | 4 | 4 |
| `sending` | 0 | 0 | 0 | 0 |
| `root` | 0 | 0 | 0 | 0 |
| `relax` | 0 | 0 | 0 | 0 |
| `stirring` | 0 | 0 | 0 | 0 |
| `sharing` | 0 | 0 | 0 | 0 |
| `cold-trap` | 227 | 34 | 35 | 37 |
| `rime` | 294 | 38 | 39 | 39 |
| `rise` | 0 | 0 | 0 | 1 |
| `rise-jump` | 52 | 5 | 6 | 5 |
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
| `sea-heat` | 5 | 0 | 0 | 1 |
| `steps` | 9 | 2 | 2 | 2 |
| `wind` | 0 | 0 | 0 | 0 |

- `escape`: seed 407 at detail 1
- `fled-nitrogen`: seed 1232 at detail 1
- `sea-heat`: seed 191 at detail 4
- `sea-heat`: seed 289 at detail 1
- `sea-heat`: seed 707 at detail 1
- `sea-heat`: seed 732 at detail 1
- `sea-heat`: seed 1372 at detail 1
- `sea-heat`: seed 1414 at detail 1
- `steps`: seed 65 at detail 1
- `steps`: seed 65 at detail 2
- `steps`: seed 65 at detail 4
- `steps`: seed 162 at detail 1
- `steps`: seed 162 at detail 2
- `steps`: seed 162 at detail 4
- `steps`: seed 541 at detail 1
- `steps`: seed 630 at detail 1
- `steps`: seed 819 at detail 1
- `steps`: seed 941 at detail 1
- `steps`: seed 953 at detail 1
- `steps`: seed 1083 at detail 1
- `steps`: seed 1357 at detail 1
