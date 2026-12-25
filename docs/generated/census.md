Made by `pnpm census` from `packages/nature/src` 2a727bc5bdd36758, by the rows of `packages/nature/census` 37d288599975d768: 1500 systems of the set first (seeds 1 and up) in the process layout.

| Row | Number | Of | What is counted |
| --- | ---: | ---: | --- |
| `systems` | 1 500 |  | Systems made, each read at its own age. |
| `systems-sea` | 391 | 1 500 `systems` | Systems that hold a body counted in `sea`. |
| `bodies` | 23 802 |  | Bodies of those systems, stars, brown dwarfs and remnants among them. |
| `gas` | 2 301 | 23 802 `bodies` | Bodies with iron, rock or ice in them whose gas from the disk presses on what lies under it with 1000 bar or more: gas giants, ice giants and gas dwarfs, hot or not. |
| `solid` | 19 344 | 23 802 `bodies` | Bodies with iron, rock or ice in them that are not in `gas`: planets, moons and lumps. |
| `moons` | 7 621 | 19 344 `solid` | Solid bodies that circle a body with iron, rock or ice in it. |
| `sea` | 551 | 19 344 `solid` | Solid bodies with open water now: those whose class is ocean, sea, eyeball or living world. |
| `ocean` | 442 | 551 `sea` | Those whose class is ocean world. |
| `eyeball` | 99 | 551 `sea` | Those whose class is eyeball world. |
| `sea-m` | 437 | 551 `sea` | Bodies in `sea` that go round a star, brown dwarf or remnant under 3900 K, themselves or with their planet. |
| `sea-k` | 59 | 551 `sea` | Bodies in `sea` that go round a star, brown dwarf or remnant from 3900 to 5300 K, themselves or with their planet. |
| `sea-g` | 23 | 551 `sea` | Bodies in `sea` that go round a star, brown dwarf or remnant from 5300 to 6000 K, themselves or with their planet. |
| `sea-f` | 26 | 551 `sea` | Bodies in `sea` that go round a star, brown dwarf or remnant from 6000 to 7500 K, themselves or with their planet. |
| `sea-hotter` | 6 | 551 `sea` | Bodies in `sea` that go round a star, brown dwarf or remnant of 7500 K or more, themselves or with their planet. |
| `frozen-sea` | 14 | 19 344 `solid` | Solid bodies whose class is frozen sea world. |
| `snowball` | 104 | 19 344 `solid` | Solid bodies whose class is snowball world. |
| `steam` | 2 306 | 19 344 `solid` | Solid bodies whose class is steam world, steam body or steam lump. |
| `steam-m` | 1 024 | 2 306 `steam` | Bodies in `steam` that go round a star, brown dwarf or remnant under 3900 K, themselves or with their planet. |
| `steam-k` | 497 | 2 306 `steam` | Bodies in `steam` that go round a star, brown dwarf or remnant from 3900 to 5300 K, themselves or with their planet. |
| `steam-g` | 176 | 2 306 `steam` | Bodies in `steam` that go round a star, brown dwarf or remnant from 5300 to 6000 K, themselves or with their planet. |
| `steam-f` | 335 | 2 306 `steam` | Bodies in `steam` that go round a star, brown dwarf or remnant from 6000 to 7500 K, themselves or with their planet. |
| `steam-hotter` | 274 | 2 306 `steam` | Bodies in `steam` that go round a star, brown dwarf or remnant of 7500 K or more, themselves or with their planet. |
| `steam-bar` | 2 269 | 2 306 `steam` | Bodies in `steam` under more than 1 bar of air. |
| `steam-mantle` | 104 | 2 269 `steam-bar` | Those within 1 K of the ground over a mantle of 2000 K (`rockHeatAt`) at the pressure of their air. |
| `steam-unwalked` | 1 930 | 2 269 `steam-bar` | Those whose climate is not followed through a past. |
| `veiled` | 569 | 19 344 `solid` | Solid bodies under more than 10 atmospheres of air whose class is named by the gas that leads it by mass, or is veiled world. |
| `lava` | 325 | 19 344 `solid` | Solid bodies whose class is lava world, lava body or lava lump. |
| `ice` | 8 817 | 19 344 `solid` | Solid bodies whose class is ice world, ice body or ice lump. |
| `desert` | 364 | 19 344 `solid` | Solid bodies whose class is desert world, desert body or desert lump. |
| `barren` | 6 294 | 19 344 `solid` | Solid bodies whose class is barren world, barren body or barren lump. |
| `molten-some` | 2 466 | 19 344 `solid` | Solid bodies with some of their ground molten (`moltenOf` over 0). |
| `molten-half` | 2 104 | 19 344 `solid` | Solid bodies with half of their ground molten or more. |
| `oxygen-0.2` | 114 | 19 344 `solid` | Solid bodies under more than 0.2 bar of oxygen. |
| `oxygen-1` | 102 | 19 344 `solid` | Solid bodies under more than 1 bar of oxygen. |
| `oxygen-10` | 91 | 19 344 `solid` | Solid bodies under more than 10 bar of oxygen. |
| `oxygen-100` | 79 | 19 344 `solid` | Solid bodies under more than 100 bar of oxygen. |
| `oxygen-1000` | 66 | 19 344 `solid` | Solid bodies under more than 1000 bar of oxygen. |
| `oxygen-10000` | 10 | 19 344 `solid` | Solid bodies under more than 10000 bar of oxygen. |
| `oxygen-0.2-sea` | 1 | 114 `oxygen-0.2` | Those that are in `sea`. |
| `methane-1` | 305 | 19 344 `solid` | Solid bodies whose rock gave gas that reduces, holding more than 1 in a million of methane by mole, from their rock and the life in it. |
| `methane-10` | 294 | 19 344 `solid` | Solid bodies whose rock gave gas that reduces, holding more than 10 in a million of methane by mole, from their rock and the life in it. |
| `dioxide-0.1` | 1 398 | 19 344 `solid` | Solid bodies under more than 0.1 bar of carbon dioxide. |
| `capped` | 65 | 19 344 `solid` | Solid bodies whose cap of carbon dioxide covers the coldest tenth of them (`CAPPED`) over a cage of clathrate, so what it cannot hold there sinks. |
| `thin` | 13 857 | 19 344 `solid` | Solid bodies under less than 10 mbar of air. |
| `thin-100m` | 7 290 | 13 857 `thin` | Those with more than 100 m of water outside their rock, laid over them as ice of 917 kg/m³. |
| `thin-100m-iced` | 7 238 | 7 290 `thin-100m` | Those of them with ice over 0.95 of their face or more. |
| `thin-100m-warm` | 16 | 7 290 `thin-100m` | Those of them whose warmest band is over 273.15 K in the mean of the year. |
| `thin-1km` | 7 241 | 13 857 `thin` | Those with more than 1 km of water outside their rock, laid over them as ice of 917 kg/m³. |
| `thin-1km-iced` | 7 214 | 7 241 `thin-1km` | Those of them with ice over 0.95 of their face or more. |
| `thin-1km-warm` | 4 | 7 241 `thin-1km` | Those of them whose warmest band is over 273.15 K in the mean of the year. |
| `thin-10km` | 6 721 | 13 857 `thin` | Those with more than 10 km of water outside their rock, laid over them as ice of 917 kg/m³. |
| `thin-10km-iced` | 6 714 | 6 721 `thin-10km` | Those of them with ice over 0.95 of their face or more. |
| `thin-10km-warm` | 2 | 6 721 `thin-10km` | Those of them whose warmest band is over 273.15 K in the mean of the year. |
| `walked` | 4 126 | 19 344 `solid` | Solid bodies whose climate is followed through a past of one step or more; that of the others is found at the age read alone. |
| `zone` | 530 | 19 344 `solid` | Solid bodies of 0.1 to 10 Earths with 10^-5 of their mass or more as water outside their rock, between the runaway greenhouse for their mass and the maximum greenhouse of Kopparapu and others (2014) of a star on the main sequence of 2600 to 7200 K. |
| `zone-open` | 175 | 530 `zone` | Those with 10 mbar of air or more and open water, below 330 K. |
| `zone-hot` | 137 | 530 `zone` | Those with 10 mbar of air or more at 330 K or more. |
| `zone-cycling` | 0 | 530 `zone` | Those with 10 mbar of air or more and no open water, below 330 K, whose last step of the past takes turns between frozen and open. |
| `zone-frozen` | 86 | 530 `zone` | Those with 10 mbar of air or more and no open water, below 330 K, that do not cycle. |
| `zone-thin` | 132 | 530 `zone` | Those under less than 10 mbar of air. |
| `braked` | 7 100 | 19 344 `solid` | Solid bodies that circle a star, brown dwarf or remnant and whose spin it has braked to a whole or half number of turns an orbit. |
| `braked-1` | 6 894 | 7 100 `braked` | Those that turn once an orbit. |
| `braked-3:2` | 178 | 7 100 `braked` | Those that turn three times in two orbits. |
| `living` | 61 | 19 344 `solid` | Solid bodies alive at their age. |
| `living-m` | 50 | 61 `living` | Bodies in `living` that go round a star, brown dwarf or remnant under 3900 K, themselves or with their planet. |
| `living-k` | 7 | 61 `living` | Bodies in `living` that go round a star, brown dwarf or remnant from 3900 to 5300 K, themselves or with their planet. |
| `living-g` | 0 | 61 `living` | Bodies in `living` that go round a star, brown dwarf or remnant from 5300 to 6000 K, themselves or with their planet. |
| `living-f` | 3 | 61 `living` | Bodies in `living` that go round a star, brown dwarf or remnant from 6000 to 7500 K, themselves or with their planet. |
| `living-hotter` | 1 | 61 `living` | Bodies in `living` that go round a star, brown dwarf or remnant of 7500 K or more, themselves or with their planet. |
| `living-methane-10` | 18 | 61 `living` | Those holding more than 10 in a million of methane by mole. |
| `living-methane-100` | 16 | 61 `living` | Those holding more than 100 in a million of methane by mole, the least of the Archean. |
| `living-haze-due` | 4 | 16 `living-methane-100` | Those whose methane is at least a tenth of their carbon dioxide by mole, where haze would form; haze is not made. |
| `living-oxygen` | 0 | 61 `living` | Those whose oxygen is over 10^-5 of the Earth's now, 0.2095 by mole, from life or not. |
| `living-oxygenic` | 4 | 61 `living` | Those whose life makes oxygen at their age. |
| `living-oxygenic-risen` | 0 | 4 `living-oxygenic` | Those whose oxygen is over 10^-5 of the Earth's now. |
| `living-ever` | 73 | 19 344 `solid` | Solid bodies in which life began at least once. |
| `living-again` | 20 | 73 `living-ever` | Those in which it began again after an end. |
| `living-ended-dry` | 3 | 73 `living-ever` | Those not alive at their age whose life last ended as their sea dried away. |
| `living-ended-hot` | 2 | 73 `living-ever` | Those not alive at their age whose life last ended as their coldest band passed 395 K. |
| `window` | 144 | 19 344 `solid` | Solid bodies whose window to life was ever open, by the surface or by vents. |
| `window-surface` | 0 | 144 `window` | Those open by the surface alone. |
| `window-vents` | 132 | 144 `window` | Those open by vents alone. |
| `window-both` | 12 | 144 `window` | Those open by both, at one time or another. |
| `habitable-lifeless` | 33 | 19 344 `solid` | Solid bodies with a billion years or more open to life under 395 K in which life never began. |
| `stars` | 1 985 | 23 802 `bodies` | Bodies born as stars of 0.075 Suns or more, remnants among them. |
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
| `planets` | 13 831 | 23 802 `bodies` | Bodies with iron, rock or ice in them under 13 Jupiters that circle a star, brown dwarf or remnant. |
| `imaged` | 0 | 13 831 `planets` | Planets of 5 to 13 Jupiters from 10 to 100 AU around a star in `stars-imaging`, each counted. |
| `dwarfs` | 23 | 23 802 `bodies` | Bodies of 13 to 80 Jupiters from 10 to 100 AU around a star in `stars-surveyed`, born as a star or in the disk, each counted. |
| `giants` | 306 | 23 802 `bodies` | Bodies but stars of 0.075 Suns or more around a star, brown dwarf or remnant, of M sin i from 30 to 6000 Earths. |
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
| `small-fgk` | 992 | 13 831 `planets` | Planets of 1 to 4 Earth radii on orbits of 0.5 to 128 days around a star in `fgk`. |
| `small-fgk-1-0.5` | 188 | 992 `small-fgk` | Those of 1 to 2 Earth radii on orbits of 0.5 to 8 days. |
| `small-fgk-1-8` | 193 | 992 `small-fgk` | Those of 1 to 2 Earth radii on orbits of 8 to 32 days. |
| `small-fgk-1-32` | 174 | 992 `small-fgk` | Those of 1 to 2 Earth radii on orbits of 32 to 128 days. |
| `small-fgk-2-0.5` | 258 | 992 `small-fgk` | Those of 2 to 4 Earth radii on orbits of 0.5 to 8 days. |
| `small-fgk-2-8` | 109 | 992 `small-fgk` | Those of 2 to 4 Earth radii on orbits of 8 to 32 days. |
| `small-fgk-2-32` | 70 | 992 `small-fgk` | Those of 2 to 4 Earth radii on orbits of 32 to 128 days. |
| `hab-zone` | 26 | 13 831 `planets` | Planets of 0.5 to 1.5 Earth radii around a star in `hab` whose light at their half-axis lies between the runaway greenhouse of an Earth and the maximum greenhouse of Kopparapu and others (2014). |
| `hab-zone-alone` | 13 | 26 `hab-zone` | Those whose star has no other star. |
| `lenses-cold` | 37 | 13 831 `planets` | Planets around a star in `lenses` of 5·10^-5 to 0.03 of its mass whose separation on the sky over 8.1 AU times its mass in Suns, the separation of Suzuki and others (2016), is from 0.3 to 5. |
| `pairs` | 2 609 | 13 831 `planets` | Planets of 1 Earth radius or more on orbits shorter than 100 days with another such planet next inside them around their star: each pair counted by its outer planet. |
| `pairs-hill-10` | 11 | 2 609 `pairs` | Those whose orbits lie under 10 mutual Hill radii apart. |
| `pairs-hill-20` | 749 | 2 609 `pairs` | Those whose orbits lie 10 to 20 mutual Hill radii apart. |
| `pairs-hill-wide` | 1 849 | 2 609 `pairs` | Those whose orbits lie 20 or more mutual Hill radii apart. |
| `pairs-like` | 1 858 | 2 609 `pairs` | Those whose outer planet is under 1.14 times as wide as the inner one. |
| `pairs-larger` | 1 434 | 2 609 `pairs` | Those whose outer planet is the larger. |
| `inner-many` | 3 546 | 13 831 `planets` | Planets of 1 Earth radius or more on orbits shorter than 100 days with another such planet around their star. |
| `inner-many-round` | 3 053 | 3 546 `inner-many` | Those with a stretch under 0.05. |
| `inner-many-stretched` | 179 | 3 546 `inner-many` | Those with a stretch of 0.1 or more. |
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
| read from the table | 1 973 |
| lighter than its lightest | 0 |
| next to a share of gas at which the full track finds no width | 0 |

Flaws: solid bodies whose parts disagree with each other by `flawsOf`, the flaws `pnpm consistency` finds, in each system above at its own age and in the first 1 000 made again at 0.03 billion years. A flaw fails the census, naming its seed, body and flaw, and no sheet is written, so each count of flawed bodies here is 0.

| Read at | Systems | Solid bodies | Flawed |
| --- | ---: | ---: | ---: |
| its own age | 1 500 | 19 344 | 0 |
| 0.03 billion years | 1 000 | 12 508 | 0 |

Detail: the solid bodies of the first 200 systems, each made again at details 2 and 4 right after detail 1, its answer at each read by the name of the body (issue #45). An answer that hangs on the length of a step is a fault of the model.

| Row | Number | Of | What is counted |
| --- | ---: | ---: | --- |
| `detail-bodies` | 2 489 |  | Solid bodies found by their name in their system at detail 1 and at 2. |
| `detail-lone` | 0 |  | Solid bodies found at detail 1 or at 2 but not at both. |
| `detail-heat` | 32 | 2 489 `detail-bodies` | Those whose heat differs by more than 5 K between detail 1 and 2. |
| `detail-class` | 3 | 2 489 `detail-bodies` | Those of another class at detail 2 than at 1. |
| `detail-life` | 0 | 2 489 `detail-bodies` | Those that hold life at detail 1 or at 2 but not at both. |
| `detail-oxygen` | 0 | 2 489 `detail-bodies` | Those whose oxygen differs by more than a factor of 2 between detail 1 and 2, less than 0.01 bar counting as that. |
| `detail-unsettled` | 11 | 2 489 `detail-bodies` | Those whose heat at detail 4 is more than 5 K from that at 2 and further from it than 0.5 of the gap between 1 and 2, or whose class at 4 is not that at 2, or that are not found at 4. |

Turns: the past each solid body of the first 200 systems keeps (`vent.past`), at each detail above, read step by step (issue #530). A body counts once in a row. Those of the turned rows and of the spikes for another cause are named below with the steps that put them there, the first shown with its neighbours. `docs/held.json` in `packages/nature` holds the counts of turns, of spikes for another cause and of issue #45 above; a count over the one held fails the census.

| Row | Number | What is counted |
| --- | ---: | --- |
| `detail-turned-1` | 0 | Bodies whose state of a step, laid, frozen through, flooded or open, differs from both its neighbours at two steps in a row, at detail 1. |
| `detail-spiked-other-1` | 71 | Bodies with a step after 10 million years more than 10 K from both its neighbours the same way, for another cause, at detail 1. |
| `detail-spiked-star-1` | 82 | Bodies with a step after 10 million years more than 10 K from both its neighbours the same way, where the light of the step stands more than a tenth from a neighbour's, at detail 1. |
| `detail-spiked-impact-1` | 39 | Bodies with a step after 10 million years more than 10 K from both its neighbours the same way, on the step where its record of impacts begins, at detail 1. |
| `detail-turned-2` | 0 | Bodies whose state of a step, laid, frozen through, flooded or open, differs from both its neighbours at two steps in a row, at detail 2. |
| `detail-spiked-other-2` | 80 | Bodies with a step after 10 million years more than 10 K from both its neighbours the same way, for another cause, at detail 2. |
| `detail-spiked-star-2` | 38 | Bodies with a step after 10 million years more than 10 K from both its neighbours the same way, where the light of the step stands more than a tenth from a neighbour's, at detail 2. |
| `detail-spiked-impact-2` | 49 | Bodies with a step after 10 million years more than 10 K from both its neighbours the same way, on the step where its record of impacts begins, at detail 2. |
| `detail-turned-4` | 0 | Bodies whose state of a step, laid, frozen through, flooded or open, differs from both its neighbours at two steps in a row, at detail 4. |
| `detail-spiked-other-4` | 81 | Bodies with a step after 10 million years more than 10 K from both its neighbours the same way, for another cause, at detail 4. |
| `detail-spiked-star-4` | 34 | Bodies with a step after 10 million years more than 10 K from both its neighbours the same way, where the light of the step stands more than a tenth from a neighbour's, at detail 4. |
| `detail-spiked-impact-4` | 49 | Bodies with a step after 10 million years more than 10 K from both its neighbours the same way, on the step where its record of impacts begins, at detail 4. |

- `detail-spiked-other-1`: seed 13 Armion, steam world: 1 from 28.3 Myr, 1702 / 3841 / 3686 K
- `detail-spiked-other-1`: seed 13 Nonom, carbon dioxide world: 1 from 90.7 Myr, 1948 / 2688 / 1950 K
- `detail-spiked-other-1`: seed 13 Tatus, carbon dioxide world: 1 from 33.1 Myr, 2313 / 2659 / 2327 K
- `detail-spiked-other-1`: seed 13 Vidon, carbon dioxide world: 2 from 35.2 Myr, 2090 / 2397 / 2358 K
- `detail-spiked-other-1`: seed 17 Hais, snowball world: 1 from 38.8 Myr, 279 / 345 / 301 K
- `detail-spiked-other-1`: seed 34 Notux, steam world: 1 from 100 Myr, 2403 / 3357 / 3076 K
- `detail-spiked-other-1`: seed 34 Olvea, steam world: 1 from 100 Myr, 2278 / 3178 / 2298 K
- `detail-spiked-other-1`: seed 34 Rinox, steam world: 1 from 100 Myr, 2740 / 2847 / 2804 K
- `detail-spiked-other-1`: seed 34 Rishaa, lava world: 2 from 56.2 Myr, 2824 / 2836 / 2816 K
- `detail-spiked-other-1`: seed 37 Rituis, carbon dioxide world: 1 from 100 Myr, 2806 / 3238 / 2826 K
- `detail-spiked-other-1`: seed 47 Hax, oxygen world: 2 from 1778 Myr, 1103 / 746 / 761 K
- `detail-spiked-other-1`: seed 60 Elon, barren world: 1 from 12.0 Myr, 1391 / 693 / 743 K
- `detail-spiked-other-1`: seed 60 Rituth, barren world: 2 from 13.8 Myr, 1785 / 6232 / 818 K
- `detail-spiked-other-1`: seed 62 Artux, carbon dioxide world: 3 from 18.3 Myr, 1999 / 4716 / 3890 K
- `detail-spiked-other-1`: seed 62 Eltul, oxygen world: 2 from 20.9 Myr, 1272 / 2967 / 2382 K
- `detail-spiked-other-1`: seed 62 Suver, barren world: 1 from 95.2 Myr, 2051 / 3465 / 2847 K
- `detail-spiked-other-1`: seed 72 Modois, living world: 1 from 25.5 Myr, 328 / 3159 / 3136 K
- `detail-spiked-other-1`: seed 72 Oldol, steam world: 1 from 91.0 Myr, 2562 / 3101 / 2999 K
- `detail-spiked-other-1`: seed 81 Olmia, barren world: 2 from 14.7 Myr, 1998 / 7326 / 7085 K
- `detail-spiked-other-1`: seed 83 Surax, barren world: 1 from 237 Myr, 572 / 1333 / 573 K
- `detail-spiked-other-1`: seed 102 Zelith, barren world: 2 from 23.9 Myr, 752 / 728 / 775 K
- `detail-spiked-other-1`: seed 107 Has, steam world: 1 from 100 Myr, 3047 / 3749 / 3692 K
- `detail-spiked-other-1`: seed 107 Molil, steam world: 2 from 10.7 Myr, 1563 / 1001 / 2193 K
- `detail-spiked-other-1`: seed 107 Tadol, steam world: 1 from 10.7 Myr, 840 / 824 / 1655 K
- `detail-spiked-other-1`: seed 107 Tar, steam world: 1 from 100 Myr, 2816 / 2839 / 2816 K
- `detail-spiked-other-1`: seed 107 Tatum, steam world: 1 from 100 Myr, 2581 / 2887 / 2611 K
- `detail-spiked-other-1`: seed 109 Momin, snowball world: 1 from 277 Myr, 1841 / 1999 / 1954 K
- `detail-spiked-other-1`: seed 121 Moliis, steam world: 1 from 100 Myr, 2208 / 5593 / 4216 K
- `detail-spiked-other-1`: seed 121 Molir, steam world: 2 from 56.2 Myr, 3219 / 3209 / 3387 K
- `detail-spiked-other-1`: seed 121 Olvem, steam world: 1 from 88.5 Myr, 2556 / 4233 / 3558 K
- `detail-spiked-other-1`: seed 121 Ria, steam world: 1 from 100 Myr, 2171 / 3168 / 2172 K
- `detail-spiked-other-1`: seed 121 Rix, steam world: 1 from 100 Myr, 2393 / 2497 / 2418 K
- `detail-spiked-other-1`: seed 121 Sumil, steam world: 1 from 84.4 Myr, 2285 / 2805 / 2298 K
- `detail-spiked-other-1`: seed 121 Vimion, barren world: 4 from 133 Myr, 1658 / 873 / 1644 K
- `detail-spiked-other-1`: seed 121 Zelis, steam world: 1 from 48.3 Myr, 1995 / 3189 / 3139 K
- `detail-spiked-other-1`: seed 125 Ridoon, barren world: 4 from 23.7 Myr, 2184 / 2160 / 2172 K
- `detail-spiked-other-1`: seed 125 Vishan, barren world: 1 from 319 Myr, 808 / 824 / 805 K
- `detail-spiked-other-1`: seed 126 Elvex, steam world: 1 from 100 Myr, 2108 / 2540 / 2129 K
- `detail-spiked-other-1`: seed 126 Kever, lava world: 2 from 99.9 Myr, 3005 / 2939 / 5292 K
- `detail-spiked-other-1`: seed 126 Olnoon, steam world: 2 from 13.3 Myr, 2002 / 1987 / 2000 K
- `detail-spiked-other-1`: seed 126 Sunox, steam world: 1 from 100 Myr, 2324 / 2663 / 2337 K
- `detail-spiked-other-1`: seed 126 Tais, lava world: 4 from 101 Myr, 2383 / 1820 / 1834 K
- `detail-spiked-other-1`: seed 127 Sulir, lava world: 8 from 185 Myr, 979 / 1005 / 962 K
- `detail-spiked-other-1`: seed 146 Zemix, barren world: 4 from 100 Myr, 2548 / 2495 / 3416 K
- `detail-spiked-other-1`: seed 151 Hanor, barren world: 4 from 12.7 Myr, 1859 / 3862 / 2917 K
- `detail-spiked-other-1`: seed 151 Nomil, barren world: 2 from 30.5 Myr, 1104 / 1068 / 1113 K
- `detail-spiked-other-1`: seed 151 Riis, carbon dioxide world: 3 from 27.0 Myr, 1498 / 2790 / 2255 K
- `detail-spiked-other-1`: seed 153 Sunois, oxygen world: 2 from 4217 Myr, 1057 / 696 / 718 K
- `detail-spiked-other-1`: seed 157 Zeras, barren world: 1 from 562 Myr, 2082 / 274 / 1400 K
- `detail-spiked-other-1`: seed 161 Olnom, barren world: 1 from 750 Myr, 2907 / 384 / 1402 K
- `detail-spiked-other-1`: seed 165 Olves, barren world: 1 from 19.3 Myr, 1999 / 4795 / 4761 K
- `detail-spiked-other-1`: seed 171 Zedox, barren world: 1 from 42.2 Myr, 584 / 571 / 582 K
- `detail-spiked-other-1`: seed 180 Halir, barren world: 1 from 750 Myr, 2001 / 279 / 1400 K
- `detail-spiked-other-1`: seed 181 Haver, steam world: 1 from 59.3 Myr, 2463 / 3285 / 3052 K
- `detail-spiked-other-1`: seed 181 Nol, steam world: 2 from 17.8 Myr, 1878 / 1804 / 1906 K
- `detail-spiked-other-1`: seed 181 Tamion, lava world: 3 from 31.0 Myr, 2415 / 3284 / 2606 K
- `detail-spiked-other-1`: seed 181 Viraa, steam world: 1 from 100 Myr, 1751 / 3564 / 2292 K
- `detail-spiked-other-1`: seed 181 Zemia, steam world: 1 from 78.3 Myr, 2595 / 5816 / 5214 K
- `detail-spiked-other-1`: seed 181 Zenos, carbon dioxide world: 1 from 29.8 Myr, 1278 / 1960 / 1391 K
- `detail-spiked-other-1`: seed 185 Momim, ice world: 1 from 11.6 Myr, 155 / 2100 / 2088 K
- `detail-spiked-other-1`: seed 185 Norath, carbon dioxide world: 2 from 28.8 Myr, 1261 / 3397 / 2488 K
- `detail-spiked-other-1`: seed 185 Zenos, desert world: 2 from 16.5 Myr, 1292 / 3153 / 2539 K
- `detail-spiked-other-1`: seed 185 Zeveon, living world: 1 from 61.4 Myr, 288 / 3773 / 2863 K
- `detail-spiked-other-1`: seed 191 Elnom, steam world: 1 from 67.1 Myr, 1994 / 8947 / 4034 K
- `detail-spiked-other-1`: seed 191 Kemith, snowball world: 1 from 2903 Myr, 223 / 277 / 246 K
- `detail-spiked-other-1`: seed 191 Morar, barren world: 1 from 237 Myr, 565 / 1320 / 567 K
- `detail-spiked-other-1`: seed 191 Surath, carbon dioxide world: 4 from 23.7 Myr, 1809 / 1823 / 1792 K
- `detail-spiked-other-1`: seed 191 Surax, carbon dioxide world: 1 from 18.0 Myr, 2035 / 5090 / 3277 K
- `detail-spiked-other-1`: seed 194 Ellir, barren world: 2 from 14.7 Myr, 1436 / 849 / 1023 K
- `detail-spiked-other-1`: seed 198 Haven, steam world: 1 from 100 Myr, 1997 / 7323 / 3287 K
- `detail-spiked-other-1`: seed 198 Kerath, steam world: 1 from 100 Myr, 1879 / 4460 / 2080 K
- `detail-spiked-other-2`: seed 13 Armion, steam world: 1 from 28.3 Myr, 1702 / 3841 / 3686 K
- `detail-spiked-other-2`: seed 13 Havex, carbon dioxide world: 2 from 11.5 Myr, 519 / 509 / 532 K
- `detail-spiked-other-2`: seed 13 Nonom, carbon dioxide world: 1 from 90.7 Myr, 1948 / 2693 / 1950 K
- `detail-spiked-other-2`: seed 13 Tatus, carbon dioxide world: 1 from 33.1 Myr, 2314 / 2716 / 2332 K
- `detail-spiked-other-2`: seed 13 Vidon, carbon dioxide world: 1 from 1778 Myr, 2134 / 2167 / 2111 K
- `detail-spiked-other-2`: seed 15 Sumin, oxygen world: 2 from 86.6 Myr, 1757 / 1865 / 1826 K
- `detail-spiked-other-2`: seed 34 Notux, steam world: 1 from 100 Myr, 2403 / 3357 / 3076 K
- `detail-spiked-other-2`: seed 34 Olvea, steam world: 1 from 100 Myr, 2278 / 3178 / 2298 K
- `detail-spiked-other-2`: seed 34 Rinox, steam world: 1 from 100 Myr, 2740 / 2847 / 2804 K
- `detail-spiked-other-2`: seed 34 Rishaa, lava world: 1 from 100 Myr, 1620 / 1186 / 1202 K
- `detail-spiked-other-2`: seed 37 Rituis, carbon dioxide world: 1 from 100 Myr, 2807 / 3239 / 2826 K
- `detail-spiked-other-2`: seed 37 Vishan, lava world: 1 from 11.5 Myr, 1533 / 1522 / 2290 K
- `detail-spiked-other-2`: seed 42 Zenor, snowball world: 1 from 43.6 Myr, 257 / 232 / 276 K
- `detail-spiked-other-2`: seed 47 Hax, oxygen world: 1 from 1540 Myr, 1042 / 746 / 756 K
- `detail-spiked-other-2`: seed 60 Elon, barren world: 2 from 12.0 Myr, 1391 / 693 / 743 K
- `detail-spiked-other-2`: seed 60 Rituth, barren world: 3 from 13.8 Myr, 1785 / 6232 / 818 K
- `detail-spiked-other-2`: seed 62 Artux, carbon dioxide world: 2 from 18.3 Myr, 1999 / 4716 / 3890 K
- `detail-spiked-other-2`: seed 62 Eltul, oxygen world: 3 from 20.9 Myr, 1274 / 2967 / 2382 K
- `detail-spiked-other-2`: seed 62 Suver, barren world: 1 from 95.2 Myr, 2055 / 3459 / 2842 K
- `detail-spiked-other-2`: seed 72 Ellin, barren world: 1 from 17.8 Myr, 1699 / 378 / 1402 K
- `detail-spiked-other-2`: seed 72 Kedom, lava world: 1 from 119 Myr, 2126 / 2094 / 2105 K
- `detail-spiked-other-2`: seed 72 Modois, living world: 1 from 25.5 Myr, 328 / 3159 / 3135 K
- `detail-spiked-other-2`: seed 72 Oldol, steam world: 1 from 91.0 Myr, 2562 / 3101 / 2999 K
- `detail-spiked-other-2`: seed 81 Olmia, barren world: 2 from 14.7 Myr, 1998 / 7326 / 7085 K
- `detail-spiked-other-2`: seed 83 Surax, barren world: 1 from 237 Myr, 572 / 1333 / 571 K
- `detail-spiked-other-2`: seed 102 Zelith, barren world: 3 from 23.7 Myr, 737 / 752 / 728 K
- `detail-spiked-other-2`: seed 107 Has, steam world: 1 from 100 Myr, 3047 / 3749 / 3692 K
- `detail-spiked-other-2`: seed 107 Molil, steam world: 2 from 10.7 Myr, 1554 / 999 / 2114 K
- `detail-spiked-other-2`: seed 107 Tadol, steam world: 1 from 10.7 Myr, 839 / 824 / 1485 K
- `detail-spiked-other-2`: seed 107 Tar, steam world: 1 from 100 Myr, 2817 / 2839 / 2817 K
- `detail-spiked-other-2`: seed 107 Tatum, steam world: 1 from 100 Myr, 2582 / 2887 / 2611 K
- `detail-spiked-other-2`: seed 116 Morar, ice world: 2 from 15.4 Myr, 1164 / 1191 / 646 K
- `detail-spiked-other-2`: seed 117 Vishar, barren world: 2 from 27.4 Myr, 2574 / 2585 / 2568 K
- `detail-spiked-other-2`: seed 118 Noves, barren world: 1 from 64.9 Myr, 2331 / 391 / 1402 K
- `detail-spiked-other-2`: seed 121 Moliis, steam world: 1 from 100 Myr, 2208 / 5593 / 4216 K
- `detail-spiked-other-2`: seed 121 Molir, steam world: 1 from 67.8 Myr, 3203 / 3387 / 3186 K
- `detail-spiked-other-2`: seed 121 Olvem, steam world: 1 from 88.5 Myr, 2556 / 4233 / 3558 K
- `detail-spiked-other-2`: seed 121 Ria, steam world: 1 from 100 Myr, 2171 / 3168 / 2178 K
- `detail-spiked-other-2`: seed 121 Rix, steam world: 1 from 100 Myr, 2395 / 2497 / 2418 K
- `detail-spiked-other-2`: seed 121 Sumil, steam world: 1 from 84.4 Myr, 2286 / 2805 / 2418 K
- `detail-spiked-other-2`: seed 121 Vimion, barren world: 3 from 154 Myr, 874 / 1643 / 873 K
- `detail-spiked-other-2`: seed 125 Ridoon, barren world: 3 from 36.5 Myr, 2020 / 690 / 1404 K
- `detail-spiked-other-2`: seed 125 Vishan, barren world: 1 from 319 Myr, 808 / 824 / 805 K
- `detail-spiked-other-2`: seed 126 Elvex, steam world: 1 from 100 Myr, 2109 / 2541 / 2130 K
- `detail-spiked-other-2`: seed 126 Kever, lava world: 2 from 99.9 Myr, 2972 / 2937 / 5277 K
- `detail-spiked-other-2`: seed 126 Olnoon, steam world: 2 from 13.3 Myr, 1998 / 1987 / 1997 K
- `detail-spiked-other-2`: seed 126 Sunox, steam world: 1 from 100 Myr, 2325 / 2663 / 2337 K
- `detail-spiked-other-2`: seed 126 Tais, lava world: 3 from 101 Myr, 2382 / 1818 / 1839 K
- `detail-spiked-other-2`: seed 127 Sulir, lava world: 11 from 185 Myr, 979 / 1005 / 962 K
- `detail-spiked-other-2`: seed 140 Sumiis, barren world: 1 from 11.5 Myr, 826 / 815 / 937 K
- `detail-spiked-other-2`: seed 146 Zemix, barren world: 6 from 36.5 Myr, 1141 / 1165 / 1142 K
- `detail-spiked-other-2`: seed 149 Vis, barren world: 1 from 11.5 Myr, 587 / 576 / 1400 K
- `detail-spiked-other-2`: seed 151 Hanor, barren world: 10 from 12.7 Myr, 1869 / 1859 / 3862 K
- `detail-spiked-other-2`: seed 151 Nomil, barren world: 2 from 30.5 Myr, 1103 / 1068 / 1113 K
- `detail-spiked-other-2`: seed 151 Riis, carbon dioxide world: 3 from 27.0 Myr, 1498 / 2790 / 2676 K
- `detail-spiked-other-2`: seed 153 Sunois, oxygen world: 2 from 4217 Myr, 758 / 697 / 717 K
- `detail-spiked-other-2`: seed 161 Olnom, barren world: 1 from 750 Myr, 2706 / 384 / 1402 K
- `detail-spiked-other-2`: seed 165 Olves, barren world: 2 from 11.5 Myr, 1906 / 1795 / 1999 K
- `detail-spiked-other-2`: seed 172 Sututh, barren world: 1 from 205 Myr, 165 / 978 / 160 K
- `detail-spiked-other-2`: seed 176 Zel, barren world: 1 from 17.8 Myr, 2137 / 2152 / 1838 K
- `detail-spiked-other-2`: seed 180 Halir, barren world: 2 from 649 Myr, 2001 / 2060 / 279 K
- `detail-spiked-other-2`: seed 181 Haver, steam world: 1 from 59.3 Myr, 2463 / 3286 / 3124 K
- `detail-spiked-other-2`: seed 181 Nol, steam world: 7 from 17.8 Myr, 1821 / 1884 / 1849 K
- `detail-spiked-other-2`: seed 181 Tamion, lava world: 1 from 31.0 Myr, 2415 / 3283 / 2606 K
- `detail-spiked-other-2`: seed 181 Viraa, steam world: 1 from 100 Myr, 1887 / 3564 / 2484 K
- `detail-spiked-other-2`: seed 181 Zemia, steam world: 1 from 78.3 Myr, 2595 / 5816 / 5410 K
- `detail-spiked-other-2`: seed 181 Zenos, carbon dioxide world: 2 from 29.8 Myr, 1277 / 2000 / 1397 K
- `detail-spiked-other-2`: seed 185 Ketus, barren world: 1 from 47.4 Myr, 2204 / 361 / 1401 K
- `detail-spiked-other-2`: seed 185 Momim, ice world: 1 from 11.6 Myr, 155 / 2100 / 2088 K
- `detail-spiked-other-2`: seed 185 Norath, carbon dioxide world: 2 from 28.8 Myr, 1262 / 3397 / 2488 K
- `detail-spiked-other-2`: seed 185 Zenos, desert world: 3 from 16.5 Myr, 1292 / 3153 / 2540 K
- `detail-spiked-other-2`: seed 185 Zeveon, living world: 1 from 61.4 Myr, 288 / 3773 / 2863 K
- `detail-spiked-other-2`: seed 191 Elnom, steam world: 1 from 67.1 Myr, 1994 / 8947 / 4034 K
- `detail-spiked-other-2`: seed 191 Kenon, barren world: 1 from 237 Myr, 1713 / 273 / 1401 K
- `detail-spiked-other-2`: seed 191 Morar, carbon dioxide world: 1 from 178 Myr, 565 / 1326 / 565 K
- `detail-spiked-other-2`: seed 191 Surath, carbon dioxide world: 4 from 27.4 Myr, 1824 / 1838 / 1779 K
- `detail-spiked-other-2`: seed 191 Surax, carbon dioxide world: 1 from 18.0 Myr, 2035 / 5091 / 3278 K
- `detail-spiked-other-2`: seed 194 Ellir, barren world: 1 from 14.7 Myr, 1435 / 849 / 1023 K
- `detail-spiked-other-2`: seed 198 Haven, steam world: 2 from 15.4 Myr, 1982 / 1907 / 2000 K
- `detail-spiked-other-2`: seed 198 Kerath, steam world: 1 from 100 Myr, 1879 / 4460 / 2263 K
- `detail-spiked-other-4`: seed 13 Armion, steam world: 1 from 28.3 Myr, 1702 / 3841 / 3777 K
- `detail-spiked-other-4`: seed 13 Nonom, carbon dioxide world: 2 from 12.5 Myr, 633 / 659 / 642 K
- `detail-spiked-other-4`: seed 13 Tatus, carbon dioxide world: 1 from 33.1 Myr, 2314 / 2728 / 2332 K
- `detail-spiked-other-4`: seed 13 Vidon, carbon dioxide world: 1 from 1778 Myr, 2140 / 2160 / 2115 K
- `detail-spiked-other-4`: seed 15 Sumin, oxygen world: 2 from 86.6 Myr, 1757 / 1862 / 1821 K
- `detail-spiked-other-4`: seed 17 Hais, snowball world: 2 from 38.2 Myr, 320 / 278 / 338 K
- `detail-spiked-other-4`: seed 34 Notux, steam world: 1 from 100 Myr, 2403 / 3357 / 3077 K
- `detail-spiked-other-4`: seed 34 Olvea, steam world: 1 from 100 Myr, 2278 / 3179 / 2302 K
- `detail-spiked-other-4`: seed 34 Rinox, steam world: 3 from 20.8 Myr, 1408 / 2227 / 1437 K
- `detail-spiked-other-4`: seed 37 Rituis, carbon dioxide world: 1 from 100 Myr, 2808 / 3239 / 2826 K
- `detail-spiked-other-4`: seed 37 Vishan, lava world: 1 from 11.5 Myr, 1536 / 1520 / 2072 K
- `detail-spiked-other-4`: seed 42 Zenor, snowball world: 5 from 43.1 Myr, 248 / 330 / 243 K
- `detail-spiked-other-4`: seed 47 Hax, oxygen world: 3 from 698 Myr, 2022 / 2004 / 2015 K
- `detail-spiked-other-4`: seed 52 Tadois, barren world: 1 from 12.4 Myr, 1999 / 1891 / 1998 K
- `detail-spiked-other-4`: seed 60 Elon, barren world: 1 from 12.0 Myr, 1391 / 693 / 750 K
- `detail-spiked-other-4`: seed 60 Rituth, barren world: 3 from 13.8 Myr, 1785 / 6232 / 818 K
- `detail-spiked-other-4`: seed 62 Artux, carbon dioxide world: 2 from 16.5 Myr, 1871 / 1803 / 1999 K
- `detail-spiked-other-4`: seed 62 Eltul, oxygen world: 2 from 20.9 Myr, 1275 / 2967 / 2584 K
- `detail-spiked-other-4`: seed 62 Suver, barren world: 1 from 95.2 Myr, 2057 / 3457 / 2841 K
- `detail-spiked-other-4`: seed 72 Ellin, barren world: 1 from 17.8 Myr, 1667 / 378 / 1402 K
- `detail-spiked-other-4`: seed 72 Modois, living world: 1 from 25.5 Myr, 328 / 3159 / 3135 K
- `detail-spiked-other-4`: seed 72 Oldol, steam world: 2 from 10.7 Myr, 2298 / 1567 / 2381 K
- `detail-spiked-other-4`: seed 81 Olmia, barren world: 2 from 14.7 Myr, 1998 / 7326 / 7085 K
- `detail-spiked-other-4`: seed 83 Surax, barren world: 2 from 205 Myr, 572 / 1335 / 570 K
- `detail-spiked-other-4`: seed 102 Zelith, barren world: 1 from 23.9 Myr, 752 / 728 / 775 K
- `detail-spiked-other-4`: seed 107 Has, steam world: 1 from 100 Myr, 3047 / 3749 / 3692 K
- `detail-spiked-other-4`: seed 107 Molil, steam world: 2 from 10.7 Myr, 1533 / 998 / 1803 K
- `detail-spiked-other-4`: seed 107 Tadol, steam world: 1 from 10.7 Myr, 838 / 824 / 1107 K
- `detail-spiked-other-4`: seed 107 Tar, steam world: 1 from 100 Myr, 2818 / 2839 / 2817 K
- `detail-spiked-other-4`: seed 107 Tatum, steam world: 1 from 100 Myr, 2583 / 2887 / 2611 K
- `detail-spiked-other-4`: seed 116 Morar, ice world: 2 from 15.4 Myr, 1170 / 1183 / 960 K
- `detail-spiked-other-4`: seed 116 Taraa, barren world: 1 from 75.0 Myr, 165 / 1040 / 165 K
- `detail-spiked-other-4`: seed 117 Vishar, barren world: 1 from 39.2 Myr, 2416 / 472 / 1402 K
- `detail-spiked-other-4`: seed 118 Noves, barren world: 1 from 64.9 Myr, 2187 / 391 / 1402 K
- `detail-spiked-other-4`: seed 121 Ketul, steam world: 1 from 15.4 Myr, 1471 / 1453 / 2330 K
- `detail-spiked-other-4`: seed 121 Moliis, steam world: 1 from 100 Myr, 2208 / 5596 / 4218 K
- `detail-spiked-other-4`: seed 121 Molir, steam world: 2 from 15.4 Myr, 1898 / 1866 / 2968 K
- `detail-spiked-other-4`: seed 121 Olvem, steam world: 1 from 88.5 Myr, 2557 / 4233 / 3558 K
- `detail-spiked-other-4`: seed 121 Ria, steam world: 1 from 100 Myr, 2171 / 3168 / 2211 K
- `detail-spiked-other-4`: seed 121 Rix, steam world: 2 from 15.4 Myr, 1117 / 1105 / 2207 K
- `detail-spiked-other-4`: seed 121 Sumil, steam world: 1 from 84.4 Myr, 2286 / 2805 / 2418 K
- `detail-spiked-other-4`: seed 121 Vimion, barren world: 4 from 143 Myr, 874 / 1644 / 870 K
- `detail-spiked-other-4`: seed 125 Ridoon, barren world: 4 from 34.0 Myr, 2010 / 2021 / 690 K
- `detail-spiked-other-4`: seed 125 Vishan, barren world: 1 from 319 Myr, 808 / 824 / 805 K
- `detail-spiked-other-4`: seed 126 Elvex, steam world: 1 from 100 Myr, 2110 / 2541 / 2130 K
- `detail-spiked-other-4`: seed 126 Kever, lava world: 2 from 99.9 Myr, 2959 / 2941 / 5299 K
- `detail-spiked-other-4`: seed 126 Olnoon, steam world: 1 from 100 Myr, 2009 / 5303 / 3642 K
- `detail-spiked-other-4`: seed 126 Sunox, steam world: 1 from 100 Myr, 2326 / 2663 / 2337 K
- `detail-spiked-other-4`: seed 126 Tais, lava world: 3 from 101 Myr, 2382 / 1818 / 1833 K
- `detail-spiked-other-4`: seed 127 Sulir, lava world: 19 from 185 Myr, 979 / 1005 / 962 K
- `detail-spiked-other-4`: seed 146 Zemix, barren world: 4 from 45.3 Myr, 1142 / 1129 / 2505 K
- `detail-spiked-other-4`: seed 151 Hanor, barren world: 8 from 12.7 Myr, 1859 / 3864 / 2920 K
- `detail-spiked-other-4`: seed 151 Nomil, barren world: 2 from 30.5 Myr, 1103 / 1068 / 1113 K
- `detail-spiked-other-4`: seed 151 Riis, carbon dioxide world: 2 from 27.0 Myr, 1501 / 2790 / 2676 K
- `detail-spiked-other-4`: seed 151 Zenoon, barren world: 2 from 42.2 Myr, 2152 / 2135 / 2145 K
- `detail-spiked-other-4`: seed 153 Sunois, oxygen world: 1 from 4217 Myr, 708 / 697 / 717 K
- `detail-spiked-other-4`: seed 157 Zeras, barren world: 2 from 403 Myr, 2091 / 2072 / 2099 K
- `detail-spiked-other-4`: seed 161 Olnom, barren world: 1 from 750 Myr, 2490 / 384 / 1403 K
- `detail-spiked-other-4`: seed 165 Olves, barren world: 1 from 19.3 Myr, 1999 / 4795 / 4761 K
- `detail-spiked-other-4`: seed 176 Rimith, barren world: 1 from 29.4 Myr, 2274 / 476 / 526 K
- `detail-spiked-other-4`: seed 180 Halir, barren world: 2 from 698 Myr, 2061 / 2109 / 279 K
- `detail-spiked-other-4`: seed 181 Haver, steam world: 1 from 59.3 Myr, 2463 / 3286 / 3244 K
- `detail-spiked-other-4`: seed 181 Nol, steam world: 5 from 17.8 Myr, 1857 / 1889 / 1874 K
- `detail-spiked-other-4`: seed 181 Tamion, lava world: 1 from 31.0 Myr, 2415 / 3283 / 2605 K
- `detail-spiked-other-4`: seed 181 Viraa, steam world: 1 from 100 Myr, 1899 / 3564 / 2680 K
- `detail-spiked-other-4`: seed 181 Zemia, steam world: 2 from 36.5 Myr, 2071 / 2037 / 2088 K
- `detail-spiked-other-4`: seed 181 Zenos, carbon dioxide world: 1 from 29.8 Myr, 1283 / 2135 / 1415 K
- `detail-spiked-other-4`: seed 183 Vinor, barren world: 2 from 133 Myr, 2128 / 2097 / 2109 K
- `detail-spiked-other-4`: seed 185 Ketus, barren world: 1 from 45.3 Myr, 2078 / 359 / 1401 K
- `detail-spiked-other-4`: seed 185 Momim, ice world: 1 from 11.6 Myr, 155 / 2100 / 2088 K
- `detail-spiked-other-4`: seed 185 Norath, carbon dioxide world: 2 from 28.8 Myr, 1265 / 3397 / 2923 K
- `detail-spiked-other-4`: seed 185 Zenos, desert world: 3 from 16.5 Myr, 1293 / 3153 / 3102 K
- `detail-spiked-other-4`: seed 185 Zeveon, living world: 2 from 32.7 Myr, 250 / 281 / 268 K
- `detail-spiked-other-4`: seed 190 Elshath, barren world: 1 from 21.3 Myr, 1400 / 696 / 710 K
- `detail-spiked-other-4`: seed 191 Elnom, steam world: 3 from 19.1 Myr, 1908 / 1945 / 1926 K
- `detail-spiked-other-4`: seed 191 Morar, carbon dioxide world: 2 from 14.0 Myr, 2273 / 4529 / 3796 K
- `detail-spiked-other-4`: seed 191 Surath, carbon dioxide world: 2 from 97.9 Myr, 1999 / 5011 / 3517 K
- `detail-spiked-other-4`: seed 191 Surax, carbon dioxide world: 1 from 18.0 Myr, 2035 / 5091 / 3294 K
- `detail-spiked-other-4`: seed 194 Ellir, barren world: 1 from 14.7 Myr, 1434 / 849 / 1023 K
- `detail-spiked-other-4`: seed 198 Haven, steam world: 1 from 100 Myr, 1997 / 7323 / 3879 K
- `detail-spiked-other-4`: seed 198 Kerath, steam world: 1 from 100 Myr, 1879 / 4460 / 2492 K

Unconverged: the systems in which each solver (`SOLVERS` in `src/solve.ts`) ran out of rounds before its tolerance, `rounds` without coming back to a round it had, in what they rest on while they were laid, at detail 1 for every system and at details 1, 2, 4 for the first 200. The row `number` is no solver: it counts the systems in which a value that is not a number was read, and stays 0. `rise-jump` closed round a jump of the climate itself, which no more rounds would meet. A result taken from a store carries the solvers that missed in it, so a system counts once however often it reads one. The count is a record: no answer reads it. A solver that seldom misses, any but `rounds`, `width`, `event`, `cold-trap`, `rime`, `rise`, `rise-jump`, is named below with the systems it missed in.

| Solver | detail 1, 1 500 systems | detail 1, first 200 | detail 2, first 200 | detail 4, first 200 |
| --- | ---: | ---: | ---: | ---: |
| `rounds` | 13 | 2 | 1 | 1 |
| `laying` | 0 | 0 | 0 | 0 |
| `leaving` | 0 | 0 | 0 | 0 |
| `width` | 48 | 6 | 6 | 6 |
| `walk-width` | 0 | 0 | 0 | 0 |
| `crossing` | 0 | 0 | 0 | 0 |
| `event` | 36 | 5 | 4 | 4 |
| `sending` | 0 | 0 | 0 | 0 |
| `root` | 0 | 0 | 0 | 0 |
| `relax` | 0 | 0 | 0 | 0 |
| `stirring` | 0 | 0 | 0 | 0 |
| `sharing` | 0 | 0 | 0 | 0 |
| `cold-trap` | 246 | 32 | 34 | 33 |
| `rime` | 304 | 44 | 42 | 42 |
| `rise` | 3 | 0 | 0 | 1 |
| `rise-jump` | 62 | 7 | 7 | 8 |
| `reach` | 0 | 0 | 0 | 0 |
| `loss-heat` | 0 | 0 | 0 | 0 |
| `orbit` | 0 | 0 | 0 | 0 |
| `vapor-heat` | 0 | 0 | 0 | 0 |
| `peak` | 0 | 0 | 0 | 0 |
| `ice-sending` | 0 | 0 | 0 | 0 |
| `vapor-flow` | 6 | 0 | 0 | 1 |
| `filling` | 0 | 0 | 0 | 0 |
| `escape` | 0 | 0 | 0 | 0 |
| `fled-share` | 0 | 0 | 0 | 0 |
| `fled-nitrogen` | 1 | 0 | 0 | 0 |
| `nights` | 0 | 0 | 0 | 0 |
| `number` | 0 | 0 | 0 | 0 |
| `mantle-oxygen` | 0 | 0 | 0 | 0 |
| `sea-heat` | 6 | 0 | 0 | 0 |
| `steps` | 11 | 2 | 2 | 2 |
| `wind` | 0 | 0 | 0 | 0 |

- `vapor-flow`: seed 116 at detail 4
- `vapor-flow`: seed 382 at detail 1
- `vapor-flow`: seed 439 at detail 1
- `vapor-flow`: seed 732 at detail 1
- `vapor-flow`: seed 797 at detail 1
- `vapor-flow`: seed 1414 at detail 1
- `vapor-flow`: seed 1487 at detail 1
- `fled-nitrogen`: seed 1372 at detail 1
- `sea-heat`: seed 289 at detail 1
- `sea-heat`: seed 330 at detail 1
- `sea-heat`: seed 732 at detail 1
- `sea-heat`: seed 823 at detail 1
- `sea-heat`: seed 1372 at detail 1
- `sea-heat`: seed 1487 at detail 1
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
