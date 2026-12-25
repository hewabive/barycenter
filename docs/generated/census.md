Made by `pnpm census` from `packages/nature/src` e37d71dd4432d0e7, by the rows of `packages/nature/census` 81db57ddcb12b073: 1500 systems of the set first (seeds 1 and up) in the process layout.

| Row | Number | Of | What is counted |
| --- | ---: | ---: | --- |
| `systems` | 1 500 |  | Systems made, each read at its own age. |
| `systems-sea` | 389 | 1 500 `systems` | Systems that hold a body counted in `sea`. |
| `bodies` | 23 799 |  | Bodies of those systems, stars, brown dwarfs and remnants among them. |
| `gas` | 2 301 | 23 799 `bodies` | Bodies with iron, rock or ice in them whose gas from the disk presses on what lies under it with 1000 bar or more: gas giants, ice giants and gas dwarfs, hot or not. |
| `solid` | 19 341 | 23 799 `bodies` | Bodies with iron, rock or ice in them that are not in `gas`: planets, moons and lumps. |
| `moons` | 7 618 | 19 341 `solid` | Solid bodies that circle a body with iron, rock or ice in it. |
| `sea` | 549 | 19 341 `solid` | Solid bodies with open water now: those whose class is ocean, sea, eyeball or living world. |
| `ocean` | 441 | 549 `sea` | Those whose class is ocean world. |
| `eyeball` | 99 | 549 `sea` | Those whose class is eyeball world. |
| `sea-m` | 435 | 549 `sea` | Bodies in `sea` that go round a star, brown dwarf or remnant under 3900 K, themselves or with their planet. |
| `sea-k` | 59 | 549 `sea` | Bodies in `sea` that go round a star, brown dwarf or remnant from 3900 to 5300 K, themselves or with their planet. |
| `sea-g` | 23 | 549 `sea` | Bodies in `sea` that go round a star, brown dwarf or remnant from 5300 to 6000 K, themselves or with their planet. |
| `sea-f` | 26 | 549 `sea` | Bodies in `sea` that go round a star, brown dwarf or remnant from 6000 to 7500 K, themselves or with their planet. |
| `sea-hotter` | 6 | 549 `sea` | Bodies in `sea` that go round a star, brown dwarf or remnant of 7500 K or more, themselves or with their planet. |
| `frozen-sea` | 14 | 19 341 `solid` | Solid bodies whose class is frozen sea world. |
| `snowball` | 107 | 19 341 `solid` | Solid bodies whose class is snowball world. |
| `steam` | 2 297 | 19 341 `solid` | Solid bodies whose class is steam world, steam body or steam lump. |
| `steam-m` | 1 016 | 2 297 `steam` | Bodies in `steam` that go round a star, brown dwarf or remnant under 3900 K, themselves or with their planet. |
| `steam-k` | 497 | 2 297 `steam` | Bodies in `steam` that go round a star, brown dwarf or remnant from 3900 to 5300 K, themselves or with their planet. |
| `steam-g` | 175 | 2 297 `steam` | Bodies in `steam` that go round a star, brown dwarf or remnant from 5300 to 6000 K, themselves or with their planet. |
| `steam-f` | 335 | 2 297 `steam` | Bodies in `steam` that go round a star, brown dwarf or remnant from 6000 to 7500 K, themselves or with their planet. |
| `steam-hotter` | 274 | 2 297 `steam` | Bodies in `steam` that go round a star, brown dwarf or remnant of 7500 K or more, themselves or with their planet. |
| `steam-bar` | 2 265 | 2 297 `steam` | Bodies in `steam` under more than 1 bar of air. |
| `steam-mantle` | 107 | 2 265 `steam-bar` | Those within 1 K of the ground over a mantle of 2000 K (`rockHeatAt`) at the pressure of their air. |
| `steam-unwalked` | 1 925 | 2 265 `steam-bar` | Those whose climate is not followed through a past. |
| `veiled` | 567 | 19 341 `solid` | Solid bodies under more than 10 atmospheres of air whose class is named by the gas that leads it by mass, or is veiled world. |
| `lava` | 324 | 19 341 `solid` | Solid bodies whose class is lava world, lava body or lava lump. |
| `ice` | 8 810 | 19 341 `solid` | Solid bodies whose class is ice world, ice body or ice lump. |
| `desert` | 366 | 19 341 `solid` | Solid bodies whose class is desert world, desert body or desert lump. |
| `barren` | 6 307 | 19 341 `solid` | Solid bodies whose class is barren world, barren body or barren lump. |
| `molten-some` | 2 465 | 19 341 `solid` | Solid bodies with some of their ground molten (`moltenOf` over 0). |
| `molten-half` | 2 102 | 19 341 `solid` | Solid bodies with half of their ground molten or more. |
| `oxygen-0.2` | 114 | 19 341 `solid` | Solid bodies under more than 0.2 bar of oxygen. |
| `oxygen-1` | 102 | 19 341 `solid` | Solid bodies under more than 1 bar of oxygen. |
| `oxygen-10` | 92 | 19 341 `solid` | Solid bodies under more than 10 bar of oxygen. |
| `oxygen-100` | 80 | 19 341 `solid` | Solid bodies under more than 100 bar of oxygen. |
| `oxygen-1000` | 67 | 19 341 `solid` | Solid bodies under more than 1000 bar of oxygen. |
| `oxygen-10000` | 10 | 19 341 `solid` | Solid bodies under more than 10000 bar of oxygen. |
| `oxygen-0.2-sea` | 1 | 114 `oxygen-0.2` | Those that are in `sea`. |
| `methane-1` | 305 | 19 341 `solid` | Solid bodies whose rock gave gas that reduces, holding more than 1 in a million of methane by mole, from their rock and the life in it. |
| `methane-10` | 295 | 19 341 `solid` | Solid bodies whose rock gave gas that reduces, holding more than 10 in a million of methane by mole, from their rock and the life in it. |
| `dioxide-0.1` | 1 399 | 19 341 `solid` | Solid bodies under more than 0.1 bar of carbon dioxide. |
| `capped` | 64 | 19 341 `solid` | Solid bodies whose cap of carbon dioxide covers the coldest tenth of them (`CAPPED`) over a cage of clathrate, so what it cannot hold there sinks. |
| `thin` | 13 865 | 19 341 `solid` | Solid bodies under less than 10 mbar of air. |
| `thin-100m` | 7 297 | 13 865 `thin` | Those with more than 100 m of water outside their rock, laid over them as ice of 917 kg/m³. |
| `thin-100m-iced` | 7 236 | 7 297 `thin-100m` | Those of them with ice over 0.95 of their face or more. |
| `thin-100m-warm` | 24 | 7 297 `thin-100m` | Those of them whose warmest band is over 273.15 K in the mean of the year. |
| `thin-1km` | 7 238 | 13 865 `thin` | Those with more than 1 km of water outside their rock, laid over them as ice of 917 kg/m³. |
| `thin-1km-iced` | 7 211 | 7 238 `thin-1km` | Those of them with ice over 0.95 of their face or more. |
| `thin-1km-warm` | 4 | 7 238 `thin-1km` | Those of them whose warmest band is over 273.15 K in the mean of the year. |
| `thin-10km` | 6 718 | 13 865 `thin` | Those with more than 10 km of water outside their rock, laid over them as ice of 917 kg/m³. |
| `thin-10km-iced` | 6 713 | 6 718 `thin-10km` | Those of them with ice over 0.95 of their face or more. |
| `thin-10km-warm` | 1 | 6 718 `thin-10km` | Those of them whose warmest band is over 273.15 K in the mean of the year. |
| `walked` | 4 126 | 19 341 `solid` | Solid bodies whose climate is followed through a past of one step or more; that of the others is found at the age read alone. |
| `zone` | 530 | 19 341 `solid` | Solid bodies of 0.1 to 10 Earths with 10^-5 of their mass or more as water outside their rock, between the runaway greenhouse for their mass and the maximum greenhouse of Kopparapu and others (2014) of a star on the main sequence of 2600 to 7200 K. |
| `zone-open` | 175 | 530 `zone` | Those with 10 mbar of air or more and open water, below 330 K. |
| `zone-hot` | 137 | 530 `zone` | Those with 10 mbar of air or more at 330 K or more. |
| `zone-cycling` | 0 | 530 `zone` | Those with 10 mbar of air or more and no open water, below 330 K, whose last step of the past takes turns between frozen and open. |
| `zone-frozen` | 84 | 530 `zone` | Those with 10 mbar of air or more and no open water, below 330 K, that do not cycle. |
| `zone-thin` | 134 | 530 `zone` | Those under less than 10 mbar of air. |
| `braked` | 7 100 | 19 341 `solid` | Solid bodies that circle a star, brown dwarf or remnant and whose spin it has braked to a whole or half number of turns an orbit. |
| `braked-1` | 6 894 | 7 100 `braked` | Those that turn once an orbit. |
| `braked-3:2` | 178 | 7 100 `braked` | Those that turn three times in two orbits. |
| `living` | 63 | 19 341 `solid` | Solid bodies alive at their age. |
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
| `living-ever` | 74 | 19 341 `solid` | Solid bodies in which life began at least once. |
| `living-again` | 20 | 74 `living-ever` | Those in which it began again after an end. |
| `living-ended-dry` | 3 | 74 `living-ever` | Those not alive at their age whose life last ended as their sea dried away. |
| `living-ended-hot` | 1 | 74 `living-ever` | Those not alive at their age whose life last ended as their coldest band passed 395 K. |
| `window` | 150 | 19 341 `solid` | Solid bodies whose window to life was ever open, by the surface or by vents. |
| `window-surface` | 0 | 150 `window` | Those open by the surface alone. |
| `window-vents` | 135 | 150 `window` | Those open by vents alone. |
| `window-both` | 15 | 150 `window` | Those open by both, at one time or another. |
| `habitable-lifeless` | 33 | 19 341 `solid` | Solid bodies with a billion years or more open to life under 395 K in which life never began. |
| `stars` | 1 985 | 23 799 `bodies` | Bodies born as stars of 0.075 Suns or more, remnants among them. |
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
| `planets` | 13 831 | 23 799 `bodies` | Bodies with iron, rock or ice in them under 13 Jupiters that circle a star, brown dwarf or remnant. |
| `imaged` | 0 | 13 831 `planets` | Planets of 5 to 13 Jupiters from 10 to 100 AU around a star in `stars-imaging`, each counted. |
| `dwarfs` | 23 | 23 799 `bodies` | Bodies of 13 to 80 Jupiters from 10 to 100 AU around a star in `stars-surveyed`, born as a star or in the disk, each counted. |
| `giants` | 306 | 23 799 `bodies` | Bodies but stars of 0.075 Suns or more around a star, brown dwarf or remnant, of M sin i from 30 to 6000 Earths. |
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
| its own age | 1 500 | 19 341 | 0 |
| 0.03 billion years | 1 000 | 12 505 | 0 |

Detail: the solid bodies of the first 200 systems, each made again at details 2 and 4 right after detail 1, its answer at each read by the name of the body (issue #45). An answer that hangs on the length of a step is a fault of the model.

| Row | Number | Of | What is counted |
| --- | ---: | ---: | --- |
| `detail-bodies` | 2 490 |  | Solid bodies found by their name in their system at detail 1 and at 2. |
| `detail-lone` | 0 |  | Solid bodies found at detail 1 or at 2 but not at both. |
| `detail-heat` | 26 | 2 490 `detail-bodies` | Those whose heat differs by more than 5 K between detail 1 and 2. |
| `detail-class` | 3 | 2 490 `detail-bodies` | Those of another class at detail 2 than at 1. |
| `detail-life` | 0 | 2 490 `detail-bodies` | Those that hold life at detail 1 or at 2 but not at both. |
| `detail-oxygen` | 0 | 2 490 `detail-bodies` | Those whose oxygen differs by more than a factor of 2 between detail 1 and 2, less than 0.01 bar counting as that. |
| `detail-unsettled` | 9 | 2 490 `detail-bodies` | Those whose heat at detail 4 is more than 5 K from that at 2 and further from it than 0.5 of the gap between 1 and 2, or whose class at 4 is not that at 2, or that are not found at 4. |

Turns: the past each solid body of the first 200 systems keeps (`vent.past`), at each detail above, read step by step (issue #530). A body counts once in a row. Those of the turned rows and of the spikes for another cause are named below with the steps that put them there, the first shown with its neighbours. `docs/held.json` in `packages/nature` holds the counts of turns, of spikes for another cause and of issue #45 above; a count over the one held fails the census.

| Row | Number | What is counted |
| --- | ---: | --- |
| `detail-turned-1` | 0 | Bodies whose state of a step, laid, frozen through, flooded or open, differs from both its neighbours at two steps in a row, at detail 1. |
| `detail-spiked-other-1` | 77 | Bodies with a step after 10 million years more than 10 K from both its neighbours the same way, for another cause, at detail 1. |
| `detail-spiked-star-1` | 87 | Bodies with a step after 10 million years more than 10 K from both its neighbours the same way, where the light of the step stands more than a tenth from a neighbour's, at detail 1. |
| `detail-spiked-impact-1` | 25 | Bodies with a step after 10 million years more than 10 K from both its neighbours the same way, on the step where its record of impacts begins, at detail 1. |
| `detail-turned-2` | 0 | Bodies whose state of a step, laid, frozen through, flooded or open, differs from both its neighbours at two steps in a row, at detail 2. |
| `detail-spiked-other-2` | 86 | Bodies with a step after 10 million years more than 10 K from both its neighbours the same way, for another cause, at detail 2. |
| `detail-spiked-star-2` | 38 | Bodies with a step after 10 million years more than 10 K from both its neighbours the same way, where the light of the step stands more than a tenth from a neighbour's, at detail 2. |
| `detail-spiked-impact-2` | 39 | Bodies with a step after 10 million years more than 10 K from both its neighbours the same way, on the step where its record of impacts begins, at detail 2. |
| `detail-turned-4` | 0 | Bodies whose state of a step, laid, frozen through, flooded or open, differs from both its neighbours at two steps in a row, at detail 4. |
| `detail-spiked-other-4` | 86 | Bodies with a step after 10 million years more than 10 K from both its neighbours the same way, for another cause, at detail 4. |
| `detail-spiked-star-4` | 34 | Bodies with a step after 10 million years more than 10 K from both its neighbours the same way, where the light of the step stands more than a tenth from a neighbour's, at detail 4. |
| `detail-spiked-impact-4` | 41 | Bodies with a step after 10 million years more than 10 K from both its neighbours the same way, on the step where its record of impacts begins, at detail 4. |

- `detail-spiked-other-1`: seed 13 Armion, steam world: 1 from 28.2 Myr, 1695 / 3840 / 3686 K
- `detail-spiked-other-1`: seed 13 Nonom, carbon dioxide world: 1 from 90.6 Myr, 1955 / 2953 / 1953 K
- `detail-spiked-other-1`: seed 13 Tatus, carbon dioxide world: 1 from 33.0 Myr, 2310 / 6779 / 2331 K
- `detail-spiked-other-1`: seed 13 Vidon, carbon dioxide world: 2 from 35.2 Myr, 2094 / 2397 / 2358 K
- `detail-spiked-other-1`: seed 34 Notux, steam world: 1 from 100 Myr, 2410 / 3401 / 3075 K
- `detail-spiked-other-1`: seed 34 Olvea, steam world: 1 from 100 Myr, 2284 / 4061 / 2300 K
- `detail-spiked-other-1`: seed 34 Rinox, steam world: 1 from 100 Myr, 2751 / 3147 / 2849 K
- `detail-spiked-other-1`: seed 34 Rishaa, lava world: 1 from 133 Myr, 1621 / 1218 / 1243 K
- `detail-spiked-other-1`: seed 37 Rituis, carbon dioxide world: 1 from 100 Myr, 2809 / 4525 / 2830 K
- `detail-spiked-other-1`: seed 37 Vishan, lava world: 2 from 100 Myr, 2974 / 3627 / 2988 K
- `detail-spiked-other-1`: seed 47 Hax, oxygen world: 2 from 1778 Myr, 1172 / 719 / 769 K
- `detail-spiked-other-1`: seed 60 Rituth, barren world: 1 from 13.8 Myr, 1785 / 6230 / 863 K
- `detail-spiked-other-1`: seed 62 Artux, carbon dioxide world: 1 from 18.3 Myr, 1855 / 4835 / 3877 K
- `detail-spiked-other-1`: seed 62 Eltul, oxygen world: 2 from 20.8 Myr, 1278 / 2980 / 2383 K
- `detail-spiked-other-1`: seed 62 Suver, barren world: 1 from 95.1 Myr, 2059 / 13280 / 2817 K
- `detail-spiked-other-1`: seed 72 Eltun, lava world: 1 from 60.0 Myr, 2666 / 6890 / 2670 K
- `detail-spiked-other-1`: seed 72 Kedom, lava world: 2 from 64.1 Myr, 2126 / 2848 / 2136 K
- `detail-spiked-other-1`: seed 72 Modois, living world: 1 from 25.5 Myr, 329 / 3160 / 2142 K
- `detail-spiked-other-1`: seed 72 Modox, steam world: 1 from 100 Myr, 2906 / 6527 / 2919 K
- `detail-spiked-other-1`: seed 72 Momin, desert world: 1 from 14.0 Myr, 222 / 3465 / 1391 K
- `detail-spiked-other-1`: seed 72 Oldol, steam world: 1 from 91.0 Myr, 2568 / 3103 / 3002 K
- `detail-spiked-other-1`: seed 81 Olmia, barren world: 1 from 14.7 Myr, 1998 / 7326 / 6106 K
- `detail-spiked-other-1`: seed 83 Surax, barren world: 1 from 237 Myr, 572 / 1333 / 573 K
- `detail-spiked-other-1`: seed 102 Zelith, barren world: 2 from 23.9 Myr, 752 / 728 / 775 K
- `detail-spiked-other-1`: seed 107 Arvem, steam world: 1 from 100 Myr, 2284 / 8080 / 2302 K
- `detail-spiked-other-1`: seed 107 Has, steam world: 1 from 100 Myr, 3053 / 5597 / 3680 K
- `detail-spiked-other-1`: seed 107 Molil, steam world: 2 from 10.7 Myr, 1616 / 1001 / 2210 K
- `detail-spiked-other-1`: seed 107 Sunor, steam world: 1 from 100 Myr, 1914 / 5844 / 1935 K
- `detail-spiked-other-1`: seed 107 Tadol, steam world: 2 from 10.7 Myr, 840 / 824 / 1681 K
- `detail-spiked-other-1`: seed 107 Tar, steam world: 1 from 100 Myr, 2818 / 4975 / 2823 K
- `detail-spiked-other-1`: seed 107 Tatum, steam world: 1 from 100 Myr, 2590 / 3280 / 2617 K
- `detail-spiked-other-1`: seed 116 Morar, ice world: 2 from 16.2 Myr, 272 / 230 / 3472 K
- `detail-spiked-other-1`: seed 121 Kerax, barren world: 2 from 75.0 Myr, 1400 / 1204 / 1220 K
- `detail-spiked-other-1`: seed 121 Ketul, steam world: 2 from 75.0 Myr, 2755 / 2740 / 4173 K
- `detail-spiked-other-1`: seed 121 Moliis, steam world: 1 from 100 Myr, 2214 / 7310 / 4214 K
- `detail-spiked-other-1`: seed 121 Molir, steam world: 3 from 56.2 Myr, 3235 / 3221 / 3375 K
- `detail-spiked-other-1`: seed 121 Olvem, steam world: 2 from 75.0 Myr, 2581 / 2568 / 4958 K
- `detail-spiked-other-1`: seed 121 Ria, steam world: 1 from 100 Myr, 2177 / 3998 / 2178 K
- `detail-spiked-other-1`: seed 121 Rix, steam world: 2 from 75.0 Myr, 2412 / 2402 / 2949 K
- `detail-spiked-other-1`: seed 121 Sumil, steam world: 2 from 75.0 Myr, 2305 / 2294 / 2866 K
- `detail-spiked-other-1`: seed 121 Vimion, barren world: 4 from 133 Myr, 1672 / 873 / 1644 K
- `detail-spiked-other-1`: seed 121 Vinoon, steam world: 1 from 42.2 Myr, 3026 / 3015 / 3305 K
- `detail-spiked-other-1`: seed 121 Zelis, steam world: 1 from 48.3 Myr, 2000 / 3185 / 3143 K
- `detail-spiked-other-1`: seed 125 Ridoon, barren world: 1 from 319 Myr, 794 / 811 / 791 K
- `detail-spiked-other-1`: seed 125 Vishan, barren world: 1 from 319 Myr, 808 / 824 / 805 K
- `detail-spiked-other-1`: seed 126 Elvex, steam world: 1 from 100 Myr, 2111 / 4607 / 2133 K
- `detail-spiked-other-1`: seed 126 Kever, lava world: 2 from 99.9 Myr, 3008 / 2941 / 5274 K
- `detail-spiked-other-1`: seed 126 Olnoon, steam world: 1 from 100 Myr, 2010 / 5562 / 3188 K
- `detail-spiked-other-1`: seed 126 Sunox, steam world: 1 from 100 Myr, 2333 / 4500 / 2342 K
- `detail-spiked-other-1`: seed 126 Tais, lava world: 3 from 100 Myr, 2344 / 20260 / 2385 K
- `detail-spiked-other-1`: seed 127 Sulir, lava world: 6 from 185 Myr, 979 / 1005 / 962 K
- `detail-spiked-other-1`: seed 137 Halix, barren world: 1 from 46.4 Myr, 878 / 2096 / 673 K
- `detail-spiked-other-1`: seed 140 Sumiis, barren world: 1 from 12.4 Myr, 937 / 1315 / 668 K
- `detail-spiked-other-1`: seed 146 Zemix, barren world: 4 from 75.0 Myr, 2560 / 2549 / 15733 K
- `detail-spiked-other-1`: seed 151 Hanor, barren world: 3 from 66.0 Myr, 371 / 912 / 377 K
- `detail-spiked-other-1`: seed 151 Riis, carbon dioxide world: 2 from 27.0 Myr, 1499 / 2800 / 2251 K
- `detail-spiked-other-1`: seed 153 Sunois, oxygen world: 4 from 2352 Myr, 1736 / 1627 / 1642 K
- `detail-spiked-other-1`: seed 171 Zedox, barren world: 1 from 42.2 Myr, 584 / 571 / 582 K
- `detail-spiked-other-1`: seed 180 Halir, barren world: 1 from 750 Myr, 1999 / 2078 / 278 K
- `detail-spiked-other-1`: seed 181 Haver, steam world: 1 from 59.2 Myr, 2468 / 3287 / 3054 K
- `detail-spiked-other-1`: seed 181 Nol, steam world: 2 from 17.8 Myr, 1904 / 1833 / 1930 K
- `detail-spiked-other-1`: seed 181 Tamion, lava world: 3 from 31.0 Myr, 2362 / 3667 / 2602 K
- `detail-spiked-other-1`: seed 181 Taran, steam world: 1 from 100 Myr, 3216 / 12921 / 3231 K
- `detail-spiked-other-1`: seed 181 Viraa, steam world: 1 from 100 Myr, 1745 / 3640 / 2285 K
- `detail-spiked-other-1`: seed 181 Zemia, steam world: 1 from 78.2 Myr, 2360 / 5829 / 5205 K
- `detail-spiked-other-1`: seed 181 Zenos, carbon dioxide world: 1 from 29.7 Myr, 1117 / 3649 / 1398 K
- `detail-spiked-other-1`: seed 185 Momim, ice world: 1 from 11.6 Myr, 159 / 2101 / 1775 K
- `detail-spiked-other-1`: seed 185 Norath, carbon dioxide world: 1 from 237 Myr, 751 / 562 / 725 K
- `detail-spiked-other-1`: seed 185 Zeveon, living world: 1 from 61.3 Myr, 288 / 3834 / 1357 K
- `detail-spiked-other-1`: seed 191 Elnom, steam world: 1 from 67.1 Myr, 1995 / 13063 / 3998 K
- `detail-spiked-other-1`: seed 191 Morar, barren world: 1 from 237 Myr, 565 / 1320 / 567 K
- `detail-spiked-other-1`: seed 191 Surath, carbon dioxide world: 4 from 23.7 Myr, 1821 / 1834 / 1781 K
- `detail-spiked-other-1`: seed 191 Surax, carbon dioxide world: 2 from 18.0 Myr, 2039 / 5739 / 3268 K
- `detail-spiked-other-1`: seed 194 Ellir, barren world: 2 from 14.7 Myr, 1436 / 849 / 1007 K
- `detail-spiked-other-1`: seed 194 Tatua, barren world: 1 from 1334 Myr, 2296 / 2309 / 2238 K
- `detail-spiked-other-1`: seed 198 Haven, steam world: 1 from 100 Myr, 1998 / 10500 / 3257 K
- `detail-spiked-other-1`: seed 198 Kerath, steam world: 1 from 100 Myr, 1851 / 10234 / 2080 K
- `detail-spiked-other-2`: seed 13 Armion, steam world: 1 from 28.2 Myr, 1707 / 3840 / 3686 K
- `detail-spiked-other-2`: seed 13 Havex, carbon dioxide world: 2 from 11.5 Myr, 519 / 509 / 532 K
- `detail-spiked-other-2`: seed 13 Nonom, carbon dioxide world: 1 from 90.6 Myr, 1952 / 2953 / 1953 K
- `detail-spiked-other-2`: seed 13 Tatus, carbon dioxide world: 1 from 33.0 Myr, 2311 / 6779 / 2335 K
- `detail-spiked-other-2`: seed 13 Vidon, carbon dioxide world: 1 from 1778 Myr, 2141 / 2173 / 1405 K
- `detail-spiked-other-2`: seed 15 Sumin, oxygen world: 4 from 100 Myr, 1752 / 1922 / 1849 K
- `detail-spiked-other-2`: seed 17 Hais, snowball world: 1 from 39.0 Myr, 332 / 281 / 301 K
- `detail-spiked-other-2`: seed 34 Notux, steam world: 1 from 100 Myr, 2410 / 3402 / 3075 K
- `detail-spiked-other-2`: seed 34 Olvea, steam world: 1 from 100 Myr, 2284 / 4061 / 2300 K
- `detail-spiked-other-2`: seed 34 Rinox, steam world: 1 from 100 Myr, 2752 / 3147 / 2849 K
- `detail-spiked-other-2`: seed 34 Rishaa, lava world: 1 from 115 Myr, 1620 / 1201 / 1217 K
- `detail-spiked-other-2`: seed 37 Rituis, carbon dioxide world: 1 from 100 Myr, 2811 / 4525 / 2830 K
- `detail-spiked-other-2`: seed 37 Vishan, lava world: 2 from 11.5 Myr, 1533 / 1522 / 1535 K
- `detail-spiked-other-2`: seed 47 Hax, oxygen world: 4 from 750 Myr, 2039 / 2011 / 2034 K
- `detail-spiked-other-2`: seed 55 Arvem, barren world: 1 from 23.7 Myr, 758 / 1103 / 739 K
- `detail-spiked-other-2`: seed 55 Zetus, barren world: 1 from 42.2 Myr, 533 / 597 / 515 K
- `detail-spiked-other-2`: seed 60 Rituth, barren world: 1 from 13.8 Myr, 1785 / 6230 / 868 K
- `detail-spiked-other-2`: seed 62 Artux, carbon dioxide world: 3 from 18.3 Myr, 1999 / 4835 / 3877 K
- `detail-spiked-other-2`: seed 62 Eltul, oxygen world: 3 from 20.8 Myr, 1279 / 2980 / 2383 K
- `detail-spiked-other-2`: seed 62 Suver, barren world: 1 from 95.1 Myr, 2059 / 13280 / 2811 K
- `detail-spiked-other-2`: seed 72 Eltun, lava world: 1 from 60.0 Myr, 2667 / 6890 / 2670 K
- `detail-spiked-other-2`: seed 72 Kedom, lava world: 2 from 64.1 Myr, 2127 / 2848 / 2140 K
- `detail-spiked-other-2`: seed 72 Modois, living world: 1 from 25.5 Myr, 329 / 3160 / 2530 K
- `detail-spiked-other-2`: seed 72 Modox, steam world: 1 from 100 Myr, 2913 / 6527 / 2919 K
- `detail-spiked-other-2`: seed 72 Momin, desert world: 1 from 14.0 Myr, 221 / 3465 / 1391 K
- `detail-spiked-other-2`: seed 72 Oldol, steam world: 1 from 91.0 Myr, 2569 / 3103 / 3002 K
- `detail-spiked-other-2`: seed 81 Olmia, barren world: 1 from 14.7 Myr, 1998 / 7326 / 6106 K
- `detail-spiked-other-2`: seed 83 Surax, barren world: 1 from 237 Myr, 572 / 1333 / 571 K
- `detail-spiked-other-2`: seed 102 Zelith, barren world: 3 from 23.7 Myr, 737 / 752 / 728 K
- `detail-spiked-other-2`: seed 107 Arvem, steam world: 1 from 100 Myr, 2293 / 8080 / 2302 K
- `detail-spiked-other-2`: seed 107 Has, steam world: 1 from 100 Myr, 3053 / 5597 / 3680 K
- `detail-spiked-other-2`: seed 107 Molil, steam world: 2 from 10.7 Myr, 1585 / 999 / 2136 K
- `detail-spiked-other-2`: seed 107 Sunor, steam world: 1 from 100 Myr, 1924 / 5844 / 1935 K
- `detail-spiked-other-2`: seed 107 Tadol, steam world: 2 from 10.7 Myr, 839 / 824 / 1516 K
- `detail-spiked-other-2`: seed 107 Tar, steam world: 1 from 100 Myr, 2821 / 4975 / 2823 K
- `detail-spiked-other-2`: seed 107 Tatum, steam world: 1 from 100 Myr, 2590 / 3280 / 2617 K
- `detail-spiked-other-2`: seed 116 Arlis, snowball world: 1 from 27.4 Myr, 2105 / 1642 / 1714 K
- `detail-spiked-other-2`: seed 116 Morar, ice world: 3 from 15.4 Myr, 1182 / 1207 / 286 K
- `detail-spiked-other-2`: seed 121 Kerax, barren world: 2 from 75.0 Myr, 1400 / 1204 / 1220 K
- `detail-spiked-other-2`: seed 121 Ketul, steam world: 1 from 100 Myr, 2740 / 4173 / 2765 K
- `detail-spiked-other-2`: seed 121 Moliis, steam world: 1 from 100 Myr, 2214 / 7310 / 4215 K
- `detail-spiked-other-2`: seed 121 Molir, steam world: 1 from 67.8 Myr, 3213 / 3375 / 3190 K
- `detail-spiked-other-2`: seed 121 Olvem, steam world: 1 from 88.4 Myr, 2567 / 4958 / 3569 K
- `detail-spiked-other-2`: seed 121 Ria, steam world: 1 from 100 Myr, 2177 / 3998 / 2181 K
- `detail-spiked-other-2`: seed 121 Rix, steam world: 1 from 100 Myr, 2402 / 2949 / 2426 K
- `detail-spiked-other-2`: seed 121 Sumil, steam world: 1 from 84.3 Myr, 2294 / 2866 / 2418 K
- `detail-spiked-other-2`: seed 121 Vimion, barren world: 3 from 154 Myr, 874 / 1643 / 873 K
- `detail-spiked-other-2`: seed 125 Ridoon, barren world: 4 from 23.7 Myr, 2184 / 2157 / 2168 K
- `detail-spiked-other-2`: seed 125 Vishan, barren world: 1 from 319 Myr, 808 / 824 / 805 K
- `detail-spiked-other-2`: seed 126 Elvex, steam world: 1 from 100 Myr, 2113 / 4607 / 2133 K
- `detail-spiked-other-2`: seed 126 Kever, lava world: 2 from 99.9 Myr, 2975 / 2939 / 5259 K
- `detail-spiked-other-2`: seed 126 Olnoon, steam world: 1 from 100 Myr, 2011 / 5562 / 3389 K
- `detail-spiked-other-2`: seed 126 Sunox, steam world: 1 from 100 Myr, 2332 / 4500 / 2342 K
- `detail-spiked-other-2`: seed 126 Tais, lava world: 3 from 100 Myr, 2364 / 20260 / 2385 K
- `detail-spiked-other-2`: seed 127 Sulir, lava world: 8 from 185 Myr, 979 / 1005 / 962 K
- `detail-spiked-other-2`: seed 137 Halix, barren world: 1 from 46.4 Myr, 877 / 2096 / 680 K
- `detail-spiked-other-2`: seed 140 Sumiis, barren world: 2 from 11.5 Myr, 826 / 810 / 937 K
- `detail-spiked-other-2`: seed 144 Kelim, barren world: 2 from 687 Myr, 593 / 570 / 625 K
- `detail-spiked-other-2`: seed 146 Zemix, barren world: 6 from 36.5 Myr, 1141 / 1165 / 1142 K
- `detail-spiked-other-2`: seed 149 Vis, barren world: 1 from 11.5 Myr, 587 / 576 / 1400 K
- `detail-spiked-other-2`: seed 151 Hanor, barren world: 10 from 11.5 Myr, 1892 / 1875 / 4330 K
- `detail-spiked-other-2`: seed 151 Riis, carbon dioxide world: 3 from 27.0 Myr, 1501 / 2800 / 2675 K
- `detail-spiked-other-2`: seed 153 Sunois, oxygen world: 1 from 4217 Myr, 813 / 703 / 723 K
- `detail-spiked-other-2`: seed 165 Olves, barren world: 2 from 11.5 Myr, 1909 / 1802 / 1999 K
- `detail-spiked-other-2`: seed 176 Zel, barren world: 1 from 17.8 Myr, 2132 / 2146 / 2000 K
- `detail-spiked-other-2`: seed 180 Halir, barren world: 1 from 750 Myr, 2006 / 2078 / 278 K
- `detail-spiked-other-2`: seed 181 Haver, steam world: 1 from 59.2 Myr, 2468 / 3287 / 3126 K
- `detail-spiked-other-2`: seed 181 Nol, steam world: 5 from 17.8 Myr, 1843 / 1905 / 1871 K
- `detail-spiked-other-2`: seed 181 Tamion, lava world: 1 from 31.0 Myr, 2416 / 3667 / 2601 K
- `detail-spiked-other-2`: seed 181 Taran, steam world: 1 from 100 Myr, 3222 / 12921 / 3230 K
- `detail-spiked-other-2`: seed 181 Viraa, steam world: 1 from 100 Myr, 1754 / 3640 / 2477 K
- `detail-spiked-other-2`: seed 181 Zemia, steam world: 2 from 36.5 Myr, 2066 / 2041 / 2208 K
- `detail-spiked-other-2`: seed 181 Zenos, carbon dioxide world: 2 from 29.7 Myr, 1207 / 3649 / 1404 K
- `detail-spiked-other-2`: seed 185 Momim, ice world: 1 from 11.6 Myr, 154 / 2101 / 1365 K
- `detail-spiked-other-2`: seed 185 Norath, carbon dioxide world: 2 from 28.8 Myr, 1258 / 3448 / 2490 K
- `detail-spiked-other-2`: seed 185 Sulin, snowball world: 1 from 13.2 Myr, 176 / 2324 / 2253 K
- `detail-spiked-other-2`: seed 185 Zenos, desert world: 3 from 16.5 Myr, 1300 / 3177 / 2543 K
- `detail-spiked-other-2`: seed 185 Zeveon, living world: 1 from 61.3 Myr, 288 / 3834 / 1357 K
- `detail-spiked-other-2`: seed 191 Elnom, steam world: 1 from 67.1 Myr, 1995 / 13063 / 3998 K
- `detail-spiked-other-2`: seed 191 Morar, carbon dioxide world: 3 from 75.0 Myr, 1626 / 1376 / 1389 K
- `detail-spiked-other-2`: seed 191 Surath, carbon dioxide world: 2 from 97.8 Myr, 1999 / 7495 / 3494 K
- `detail-spiked-other-2`: seed 191 Surax, carbon dioxide world: 1 from 18.0 Myr, 2039 / 5739 / 3269 K
- `detail-spiked-other-2`: seed 191 Vitur, snowball world: 1 from 10.1 Myr, 304 / 2452 / 2209 K
- `detail-spiked-other-2`: seed 194 Ellir, barren world: 2 from 14.7 Myr, 1435 / 849 / 1019 K
- `detail-spiked-other-2`: seed 198 Haven, steam world: 1 from 100 Myr, 1997 / 10500 / 3523 K
- `detail-spiked-other-2`: seed 198 Kerath, steam world: 1 from 100 Myr, 1865 / 10234 / 2230 K
- `detail-spiked-other-4`: seed 12 Sushar, steam world: 2 from 237 Myr, 1744 / 1980 / 1963 K
- `detail-spiked-other-4`: seed 13 Armion, steam world: 1 from 28.2 Myr, 1707 / 3840 / 3777 K
- `detail-spiked-other-4`: seed 13 Nonom, carbon dioxide world: 2 from 12.5 Myr, 633 / 659 / 642 K
- `detail-spiked-other-4`: seed 13 Tatus, carbon dioxide world: 1 from 33.0 Myr, 2311 / 6779 / 2336 K
- `detail-spiked-other-4`: seed 13 Vidon, carbon dioxide world: 1 from 1778 Myr, 2147 / 2166 / 1405 K
- `detail-spiked-other-4`: seed 15 Sumin, oxygen world: 2 from 93.1 Myr, 1752 / 1890 / 1835 K
- `detail-spiked-other-4`: seed 29 Rinon, snowball world: 1 from 22.1 Myr, 1818 / 1637 / 1711 K
- `detail-spiked-other-4`: seed 34 Notux, steam world: 1 from 100 Myr, 2411 / 3401 / 3076 K
- `detail-spiked-other-4`: seed 34 Olvea, steam world: 1 from 100 Myr, 2284 / 4061 / 2303 K
- `detail-spiked-other-4`: seed 34 Rinox, steam world: 1 from 100 Myr, 2752 / 3147 / 2850 K
- `detail-spiked-other-4`: seed 37 Rituis, carbon dioxide world: 1 from 100 Myr, 2812 / 4525 / 2830 K
- `detail-spiked-other-4`: seed 37 Vishan, lava world: 1 from 100 Myr, 2984 / 3627 / 2988 K
- `detail-spiked-other-4`: seed 42 Zenor, snowball world: 1 from 52.3 Myr, 229 / 269 / 247 K
- `detail-spiked-other-4`: seed 47 Hax, oxygen world: 2 from 806 Myr, 2011 / 2023 / 1902 K
- `detail-spiked-other-4`: seed 55 Arvem, barren world: 1 from 23.7 Myr, 757 / 1103 / 749 K
- `detail-spiked-other-4`: seed 60 Rituth, barren world: 1 from 13.8 Myr, 1785 / 6230 / 877 K
- `detail-spiked-other-4`: seed 62 Artux, carbon dioxide world: 2 from 16.5 Myr, 1867 / 1772 / 1999 K
- `detail-spiked-other-4`: seed 62 Eltul, oxygen world: 2 from 20.8 Myr, 1281 / 2980 / 2585 K
- `detail-spiked-other-4`: seed 62 Suver, barren world: 1 from 95.1 Myr, 2059 / 13281 / 2810 K
- `detail-spiked-other-4`: seed 72 Eltun, lava world: 1 from 60.0 Myr, 2667 / 6890 / 2670 K
- `detail-spiked-other-4`: seed 72 Kedom, lava world: 1 from 64.1 Myr, 2134 / 2848 / 2139 K
- `detail-spiked-other-4`: seed 72 Modois, living world: 1 from 25.5 Myr, 328 / 3160 / 2527 K
- `detail-spiked-other-4`: seed 72 Modox, steam world: 1 from 100 Myr, 2916 / 6527 / 2919 K
- `detail-spiked-other-4`: seed 72 Momin, desert world: 1 from 14.0 Myr, 221 / 3465 / 1391 K
- `detail-spiked-other-4`: seed 72 Oldol, steam world: 1 from 91.0 Myr, 2569 / 3103 / 3036 K
- `detail-spiked-other-4`: seed 72 Zeves, barren world: 1 from 392 Myr, 794 / 322 / 332 K
- `detail-spiked-other-4`: seed 81 Olmia, barren world: 1 from 14.7 Myr, 1998 / 7326 / 6106 K
- `detail-spiked-other-4`: seed 83 Surax, barren world: 1 from 221 Myr, 572 / 1334 / 570 K
- `detail-spiked-other-4`: seed 102 Zelith, barren world: 1 from 23.9 Myr, 752 / 728 / 775 K
- `detail-spiked-other-4`: seed 107 Arvem, steam world: 1 from 100 Myr, 2297 / 8080 / 2302 K
- `detail-spiked-other-4`: seed 107 Has, steam world: 1 from 100 Myr, 3054 / 5597 / 3680 K
- `detail-spiked-other-4`: seed 107 Molil, steam world: 2 from 10.7 Myr, 1564 / 998 / 1837 K
- `detail-spiked-other-4`: seed 107 Sunor, steam world: 1 from 100 Myr, 1929 / 5844 / 1935 K
- `detail-spiked-other-4`: seed 107 Tadol, steam world: 2 from 10.7 Myr, 838 / 824 / 1125 K
- `detail-spiked-other-4`: seed 107 Tar, steam world: 1 from 100 Myr, 2823 / 4975 / 2824 K
- `detail-spiked-other-4`: seed 107 Tatum, steam world: 1 from 100 Myr, 2590 / 3280 / 2617 K
- `detail-spiked-other-4`: seed 116 Arlis, snowball world: 1 from 27.4 Myr, 2005 / 1670 / 1698 K
- `detail-spiked-other-4`: seed 116 Morar, ice world: 2 from 15.4 Myr, 1187 / 1200 / 286 K
- `detail-spiked-other-4`: seed 121 Kerax, barren world: 1 from 75.0 Myr, 1400 / 1204 / 1220 K
- `detail-spiked-other-4`: seed 121 Ketul, steam world: 2 from 15.4 Myr, 1471 / 1453 / 1942 K
- `detail-spiked-other-4`: seed 121 Moliis, steam world: 1 from 100 Myr, 2214 / 7310 / 4215 K
- `detail-spiked-other-4`: seed 121 Molir, steam world: 2 from 15.4 Myr, 1898 / 1866 / 2630 K
- `detail-spiked-other-4`: seed 121 Olvem, steam world: 1 from 88.4 Myr, 2567 / 4958 / 3569 K
- `detail-spiked-other-4`: seed 121 Ria, steam world: 1 from 100 Myr, 2177 / 3998 / 2210 K
- `detail-spiked-other-4`: seed 121 Rix, steam world: 2 from 15.4 Myr, 1117 / 1105 / 2246 K
- `detail-spiked-other-4`: seed 121 Sumil, steam world: 1 from 84.3 Myr, 2293 / 2866 / 2418 K
- `detail-spiked-other-4`: seed 121 Vimion, barren world: 4 from 143 Myr, 874 / 1644 / 870 K
- `detail-spiked-other-4`: seed 125 Ridoon, barren world: 2 from 56.2 Myr, 1168 / 1201 / 696 K
- `detail-spiked-other-4`: seed 125 Vishan, barren world: 1 from 319 Myr, 808 / 824 / 805 K
- `detail-spiked-other-4`: seed 126 Elvex, steam world: 1 from 100 Myr, 2113 / 4607 / 2111 K
- `detail-spiked-other-4`: seed 126 Kever, lava world: 2 from 99.9 Myr, 2961 / 2943 / 5281 K
- `detail-spiked-other-4`: seed 126 Olnoon, steam world: 1 from 100 Myr, 2012 / 5562 / 3632 K
- `detail-spiked-other-4`: seed 126 Sunox, steam world: 1 from 100 Myr, 2331 / 4500 / 2342 K
- `detail-spiked-other-4`: seed 126 Tais, lava world: 3 from 100 Myr, 2374 / 20260 / 2384 K
- `detail-spiked-other-4`: seed 127 Sulir, lava world: 6 from 185 Myr, 979 / 1005 / 962 K
- `detail-spiked-other-4`: seed 137 Halix, barren world: 1 from 46.4 Myr, 870 / 2096 / 680 K
- `detail-spiked-other-4`: seed 140 Sumiis, barren world: 1 from 12.4 Myr, 936 / 1315 / 682 K
- `detail-spiked-other-4`: seed 144 Kelim, barren world: 1 from 750 Myr, 572 / 633 / 409 K
- `detail-spiked-other-4`: seed 146 Zemix, barren world: 4 from 45.3 Myr, 1141 / 1128 / 2506 K
- `detail-spiked-other-4`: seed 149 Vis, barren world: 1 from 13.3 Myr, 557 / 408 / 419 K
- `detail-spiked-other-4`: seed 151 Hanor, barren world: 8 from 12.7 Myr, 1866 / 4330 / 2910 K
- `detail-spiked-other-4`: seed 151 Riis, carbon dioxide world: 2 from 27.0 Myr, 1503 / 2800 / 2675 K
- `detail-spiked-other-4`: seed 165 Olves, barren world: 1 from 19.3 Myr, 1999 / 4795 / 4023 K
- `detail-spiked-other-4`: seed 180 Halir, barren world: 1 from 806 Myr, 2080 / 2129 / 278 K
- `detail-spiked-other-4`: seed 181 Haver, steam world: 1 from 59.2 Myr, 2468 / 3286 / 3245 K
- `detail-spiked-other-4`: seed 181 Nol, steam world: 5 from 17.8 Myr, 1878 / 1909 / 1894 K
- `detail-spiked-other-4`: seed 181 Tamion, lava world: 1 from 31.0 Myr, 2421 / 3667 / 2601 K
- `detail-spiked-other-4`: seed 181 Taran, steam world: 1 from 100 Myr, 3226 / 12921 / 3229 K
- `detail-spiked-other-4`: seed 181 Viraa, steam world: 1 from 100 Myr, 1890 / 3640 / 2673 K
- `detail-spiked-other-4`: seed 181 Zemia, steam world: 1 from 78.2 Myr, 2360 / 5829 / 5630 K
- `detail-spiked-other-4`: seed 181 Zenos, carbon dioxide world: 1 from 29.7 Myr, 1283 / 3649 / 1422 K
- `detail-spiked-other-4`: seed 183 Vinor, barren world: 2 from 133 Myr, 2138 / 2094 / 2106 K
- `detail-spiked-other-4`: seed 185 Momim, ice world: 1 from 11.6 Myr, 155 / 2101 / 1780 K
- `detail-spiked-other-4`: seed 185 Norath, carbon dioxide world: 2 from 28.8 Myr, 1259 / 3448 / 2924 K
- `detail-spiked-other-4`: seed 185 Sulin, snowball world: 1 from 13.2 Myr, 173 / 2324 / 2253 K
- `detail-spiked-other-4`: seed 185 Zenos, desert world: 3 from 16.5 Myr, 1300 / 3177 / 3102 K
- `detail-spiked-other-4`: seed 185 Zeveon, living world: 2 from 32.7 Myr, 250 / 281 / 268 K
- `detail-spiked-other-4`: seed 191 Elnom, steam world: 3 from 19.1 Myr, 1915 / 1951 / 1933 K
- `detail-spiked-other-4`: seed 191 Kenon, barren world: 1 from 286 Myr, 1532 / 273 / 1400 K
- `detail-spiked-other-4`: seed 191 Morar, carbon dioxide world: 1 from 178 Myr, 565 / 1326 / 564 K
- `detail-spiked-other-4`: seed 191 Surath, carbon dioxide world: 3 from 29.4 Myr, 1850 / 1829 / 1977 K
- `detail-spiked-other-4`: seed 191 Surax, carbon dioxide world: 1 from 18.0 Myr, 2039 / 5739 / 3285 K
- `detail-spiked-other-4`: seed 191 Vitur, snowball world: 1 from 10.1 Myr, 301 / 2452 / 2324 K
- `detail-spiked-other-4`: seed 194 Ellir, barren world: 1 from 14.7 Myr, 1434 / 849 / 1019 K
- `detail-spiked-other-4`: seed 198 Haven, steam world: 1 from 100 Myr, 1997 / 10500 / 3844 K
- `detail-spiked-other-4`: seed 198 Kerath, steam world: 1 from 100 Myr, 1873 / 10234 / 2455 K

Unconverged: the systems in which each solver (`SOLVERS` in `src/solve.ts`) ran out of rounds before its tolerance, `rounds` without coming back to a round it had, in what they rest on while they were laid, at detail 1 for every system and at details 1, 2, 4 for the first 200. The row `number` is no solver: it counts the systems in which a value that is not a number was read, and stays 0. `rise-jump` closed round a jump of the climate itself, which no more rounds would meet. A result taken from a store carries the solvers that missed in it, so a system counts once however often it reads one. The count is a record: no answer reads it.

| Solver | detail 1, 1 500 systems | detail 1, first 200 | detail 2, first 200 | detail 4, first 200 |
| --- | ---: | ---: | ---: | ---: |
| `rounds` | 11 | 3 | 1 | 1 |
| `laying` | 0 | 0 | 0 | 0 |
| `leaving` | 0 | 0 | 0 | 0 |
| `width` | 48 | 6 | 6 | 6 |
| `walk-width` | 0 | 0 | 0 | 0 |
| `crossing` | 0 | 0 | 0 | 0 |
| `event` | 18 | 3 | 2 | 2 |
| `sending` | 0 | 0 | 0 | 0 |
| `root` | 0 | 0 | 0 | 0 |
| `relax` | 0 | 0 | 0 | 0 |
| `stirring` | 0 | 0 | 0 | 0 |
| `sharing` | 0 | 0 | 0 | 0 |
| `cold-trap` | 253 | 32 | 33 | 33 |
| `rime` | 303 | 41 | 37 | 38 |
| `rise` | 6 | 0 | 0 | 1 |
| `rise-jump` | 54 | 5 | 4 | 6 |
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
| `sea-heat` | 2 | 0 | 0 | 0 |
