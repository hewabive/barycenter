Made by `pnpm census` from `packages/nature/src` 591f3ea8e36e1881, by the rows of `packages/nature/census` c5f6c25ff70158cf: 1500 systems of the set first (seeds 1 and up) in the process layout.

Counted: 1500 of 1500 systems.

| Row | Number | Of | What is counted |
| --- | ---: | ---: | --- |
| `systems` | 1 500 |  | Systems made, each read at its own age. |
| `systems-sea` | 358 | 1 500 `systems` | Systems that hold a body counted in `sea`. |
| `bodies` | 31 443 |  | Bodies of those systems, stars, brown dwarfs and remnants among them. |
| `gas` | 2 120 | 31 443 `bodies` | Bodies with iron, rock or ice in them whose gas from the disk presses on what lies under it with 1000 bar or more: gas giants, ice giants and gas dwarfs, hot or not. |
| `solid` | 27 166 | 31 443 `bodies` | Bodies with iron, rock or ice in them that are not in `gas`: planets, moons and lumps. |
| `moons` | 12 484 | 27 166 `solid` | Solid bodies that circle a body with iron, rock or ice in it. |
| `sea` | 577 | 27 166 `solid` | Solid bodies with open water now: those whose class is ocean, sea, eyeball or living world. |
| `ocean` | 440 | 577 `sea` | Those whose class is ocean world. |
| `eyeball` | 39 | 577 `sea` | Those whose class is eyeball world. |
| `sea-m` | 288 | 577 `sea` | Bodies in `sea` that go round a star, brown dwarf or remnant under 3900 K, themselves or with their planet. |
| `sea-k` | 43 | 577 `sea` | Bodies in `sea` that go round a star, brown dwarf or remnant from 3900 to 5300 K, themselves or with their planet. |
| `sea-g` | 28 | 577 `sea` | Bodies in `sea` that go round a star, brown dwarf or remnant from 5300 to 6000 K, themselves or with their planet. |
| `sea-f` | 57 | 577 `sea` | Bodies in `sea` that go round a star, brown dwarf or remnant from 6000 to 7500 K, themselves or with their planet. |
| `sea-hotter` | 161 | 577 `sea` | Bodies in `sea` that go round a star, brown dwarf or remnant of 7500 K or more, themselves or with their planet. |
| `frozen-sea` | 72 | 27 166 `solid` | Solid bodies whose class is frozen sea world. |
| `snowball` | 479 | 27 166 `solid` | Solid bodies whose class is snowball world. |
| `steam` | 1 743 | 27 166 `solid` | Solid bodies whose class is steam world, steam body or steam lump. |
| `steam-m` | 794 | 1 743 `steam` | Bodies in `steam` that go round a star, brown dwarf or remnant under 3900 K, themselves or with their planet. |
| `steam-k` | 263 | 1 743 `steam` | Bodies in `steam` that go round a star, brown dwarf or remnant from 3900 to 5300 K, themselves or with their planet. |
| `steam-g` | 135 | 1 743 `steam` | Bodies in `steam` that go round a star, brown dwarf or remnant from 5300 to 6000 K, themselves or with their planet. |
| `steam-f` | 271 | 1 743 `steam` | Bodies in `steam` that go round a star, brown dwarf or remnant from 6000 to 7500 K, themselves or with their planet. |
| `steam-hotter` | 280 | 1 743 `steam` | Bodies in `steam` that go round a star, brown dwarf or remnant of 7500 K or more, themselves or with their planet. |
| `steam-bar` | 1 730 | 1 743 `steam` | Bodies in `steam` under more than 1 bar of air. |
| `steam-mantle` | 161 | 1 730 `steam-bar` | Those within 1 K of the ground over a mantle of 2000 K (`rockHeatAt`) at the pressure of their air. |
| `steam-unwalked` | 1 252 | 1 730 `steam-bar` | Those whose climate is not followed through a past. |
| `veiled` | 792 | 27 166 `solid` | Solid bodies under more than 10 atmospheres of air whose class is named by the gas that leads it by mass, or is veiled world. |
| `lava` | 52 | 27 166 `solid` | Solid bodies whose class is lava world, lava body or lava lump. |
| `ice` | 18 785 | 27 166 `solid` | Solid bodies whose class is ice world, ice body or ice lump. |
| `desert` | 238 | 27 166 `solid` | Solid bodies whose class is desert world, desert body or desert lump. |
| `barren` | 4 428 | 27 166 `solid` | Solid bodies whose class is barren world, barren body or barren lump. |
| `molten-some` | 1 737 | 27 166 `solid` | Solid bodies with some of their ground molten (`moltenOf` over 0). |
| `molten-half` | 1 650 | 27 166 `solid` | Solid bodies with half of their ground molten or more. |
| `oxygen-0.2` | 334 | 27 166 `solid` | Solid bodies under more than 0.2 bar of oxygen. |
| `oxygen-1` | 326 | 27 166 `solid` | Solid bodies under more than 1 bar of oxygen. |
| `oxygen-10` | 313 | 27 166 `solid` | Solid bodies under more than 10 bar of oxygen. |
| `oxygen-100` | 293 | 27 166 `solid` | Solid bodies under more than 100 bar of oxygen. |
| `oxygen-1000` | 247 | 27 166 `solid` | Solid bodies under more than 1000 bar of oxygen. |
| `oxygen-10000` | 83 | 27 166 `solid` | Solid bodies under more than 10000 bar of oxygen. |
| `oxygen-0.2-sea` | 3 | 334 `oxygen-0.2` | Those that are in `sea`. |
| `methane-1` | 606 | 27 166 `solid` | Solid bodies whose rock gave gas that reduces, holding more than 1 in a million of methane by mole, from their rock and the life in it. |
| `methane-10` | 486 | 27 166 `solid` | Solid bodies whose rock gave gas that reduces, holding more than 10 in a million of methane by mole, from their rock and the life in it. |
| `dioxide-0.1` | 1 498 | 27 166 `solid` | Solid bodies under more than 0.1 bar of carbon dioxide. |
| `capped` | 460 | 27 166 `solid` | Solid bodies whose cap of carbon dioxide covers the coldest tenth of them (`CAPPED`) over a cage of clathrate, so what it cannot hold there sinks. |
| `thin` | 20 969 | 27 166 `solid` | Solid bodies under less than 10 mbar of air. |
| `thin-100m` | 17 137 | 20 969 `thin` | Those with more than 100 m of water outside their rock, laid over them as ice of 917 kg/m³. |
| `thin-100m-iced` | 16 438 | 17 137 `thin-100m` | Those of them with ice over 0.95 of their face or more. |
| `thin-100m-warm` | 20 | 17 137 `thin-100m` | Those of them whose warmest band is over 273.15 K in the mean of the year. |
| `thin-1km` | 16 621 | 20 969 `thin` | Those with more than 1 km of water outside their rock, laid over them as ice of 917 kg/m³. |
| `thin-1km-iced` | 16 246 | 16 621 `thin-1km` | Those of them with ice over 0.95 of their face or more. |
| `thin-1km-warm` | 10 | 16 621 `thin-1km` | Those of them whose warmest band is over 273.15 K in the mean of the year. |
| `thin-10km` | 15 261 | 20 969 `thin` | Those with more than 10 km of water outside their rock, laid over them as ice of 917 kg/m³. |
| `thin-10km-iced` | 15 243 | 15 261 `thin-10km` | Those of them with ice over 0.95 of their face or more. |
| `thin-10km-warm` | 3 | 15 261 `thin-10km` | Those of them whose warmest band is over 273.15 K in the mean of the year. |
| `walked` | 5 236 | 27 166 `solid` | Solid bodies whose climate is followed through a past of one step or more; that of the others is found at the age read alone. |
| `zone` | 288 | 27 166 `solid` | Solid bodies of 0.1 to 10 Earths with 10^-5 of their mass or more as water outside their rock, between the runaway greenhouse for their mass and the maximum greenhouse of Kopparapu and others (2014) of a star on the main sequence of 2600 to 7200 K. |
| `zone-open` | 83 | 288 `zone` | Those with 10 mbar of air or more and open water, below 330 K. |
| `zone-hot` | 80 | 288 `zone` | Those with 10 mbar of air or more at 330 K or more. |
| `zone-cycling` | 0 | 288 `zone` | Those with 10 mbar of air or more and no open water, below 330 K, whose last step of the past takes turns between frozen and open. |
| `zone-frozen` | 29 | 288 `zone` | Those with 10 mbar of air or more and no open water, below 330 K, that do not cycle. |
| `zone-thin` | 96 | 288 `zone` | Those under less than 10 mbar of air. |
| `braked` | 3 156 | 27 166 `solid` | Solid bodies that circle a star, brown dwarf or remnant and whose spin it has braked to a whole or half number of turns an orbit. |
| `braked-1` | 3 137 | 3 156 `braked` | Those that turn once an orbit. |
| `braked-3:2` | 18 | 3 156 `braked` | Those that turn three times in two orbits. |
| `living` | 289 | 27 166 `solid` | Solid bodies alive at their age. |
| `living-m` | 143 | 289 `living` | Bodies in `living` that go round a star, brown dwarf or remnant under 3900 K, themselves or with their planet. |
| `living-k` | 41 | 289 `living` | Bodies in `living` that go round a star, brown dwarf or remnant from 3900 to 5300 K, themselves or with their planet. |
| `living-g` | 17 | 289 `living` | Bodies in `living` that go round a star, brown dwarf or remnant from 5300 to 6000 K, themselves or with their planet. |
| `living-f` | 29 | 289 `living` | Bodies in `living` that go round a star, brown dwarf or remnant from 6000 to 7500 K, themselves or with their planet. |
| `living-hotter` | 59 | 289 `living` | Bodies in `living` that go round a star, brown dwarf or remnant of 7500 K or more, themselves or with their planet. |
| `living-methane-10` | 162 | 289 `living` | Those holding more than 10 in a million of methane by mole. |
| `living-methane-100` | 149 | 289 `living` | Those holding more than 100 in a million of methane by mole, the least of the Archean. |
| `living-haze-due` | 96 | 149 `living-methane-100` | Those whose methane is at least a tenth of their carbon dioxide by mole, where haze would form; haze is not made. |
| `living-oxygen` | 1 | 289 `living` | Those whose oxygen is over 10^-5 of the Earth's now, 0.2095 by mole, from life or not. |
| `living-oxygenic` | 10 | 289 `living` | Those whose life makes oxygen at their age. |
| `living-oxygenic-risen` | 0 | 10 `living-oxygenic` | Those whose oxygen is over 10^-5 of the Earth's now. |
| `living-ever` | 777 | 27 166 `solid` | Solid bodies in which life began at least once. |
| `living-again` | 339 | 777 `living-ever` | Those in which it began again after an end. |
| `living-ended-dry` | 363 | 777 `living-ever` | Those not alive at their age whose life last ended as their sea dried away. |
| `living-ended-hot` | 71 | 777 `living-ever` | Those not alive at their age whose life last ended as their coldest band passed 395 K. |
| `window` | 1 755 | 27 166 `solid` | Solid bodies whose window to life was ever open, by the surface or by vents. |
| `window-surface` | 3 | 1 755 `window` | Those open by the surface alone. |
| `window-vents` | 1 705 | 1 755 `window` | Those open by vents alone. |
| `window-both` | 47 | 1 755 `window` | Those open by both, at one time or another. |
| `habitable-lifeless` | 165 | 27 166 `solid` | Solid bodies with a billion years or more open to life under 395 K in which life never began. |
| `stars` | 1 985 | 31 443 `bodies` | Bodies born as stars of 0.075 Suns or more, remnants among them. |
| `stars-poor` | 433 | 1 985 `stars` | Those with [Fe/H] under −0.2, the iron of the cloud of their system. |
| `stars-rich` | 210 | 1 985 `stars` | Those with [Fe/H] of +0.2 or more. |
| `stars-white` | 121 | 1 985 `stars` | Those whose class is white dwarf. |
| `stars-giant` | 31 | 1 985 `stars` | Those whose class is a giant of any shade, supergiants and subgiants not among them. |
| `stars-subgiant` | 13 | 1 985 `stars` | Those whose class is a subgiant of any shade. |
| `stars-prime` | 1 702 | 1 985 `stars` | Those in their prime, on the main sequence. |
| `suns` | 237 | 1 702 `stars-prime` | Those of 0.8 to 1.25 Suns. |
| `suns-giant` | 2 | 237 `suns` | Those with a body of M sin i under 13 Jupiters inside 2.5 AU that moves them by more than 20 m/s along the sight. |
| `suns-hot` | 2 | 237 `suns` | Those with a body of M sin i from 0.1 to 13 Jupiters on an orbit shorter than 10 days. |
| `suns-poor` | 124 | 237 `suns` | Those with [Fe/H] from −0.5 to 0. |
| `suns-rich` | 20 | 237 `suns` | Those with [Fe/H] from +0.25 to +0.5. |
| `suns-fischer` | 1 | 237 `suns` | Those with a body of M sin i under 13 Jupiters on an orbit shorter than 4 years that moves them by more than 30 m/s along the sight. |
| `suns-fischer-poor` | 0 | 1 `suns-fischer` | Those with [Fe/H] from −0.5 to 0. |
| `suns-fischer-rich` | 1 | 1 `suns-fischer` | Those with [Fe/H] from +0.25 to +0.5. |
| `stars-light` | 568 | 1 702 `stars-prime` | Those of 0.2 to 0.6 Suns. |
| `stars-light-giant` | 9 | 568 `stars-light` | Those with a body of M sin i under 13 Jupiters inside 2.5 AU that moves them by more than 20 m/s along the sight. |
| `stars-heavy` | 6 | 1 985 `stars` | Those of 1.3 to 2.0 Suns whose class is a subgiant. |
| `stars-heavy-giant` | 0 | 6 `stars-heavy` | Those with a body of M sin i under 13 Jupiters inside 2.5 AU that moves them by more than 20 m/s along the sight. |
| `stars-surveyed` | 920 | 1 702 `stars-prime` | Those of 0.2 to 5 Suns with no other star giving a hundredth of their light or more 0.02 to 3 arcseconds from them on the sky at 45.2 parsecs. |
| `stars-surveyed-weighed` | 2420.0 | 920 `stars-surveyed` | Those weighed each by their mass over 1.75 Suns to the power −0.85, as equation 7 of Nielsen and others (2019) weighs brown dwarfs by the mass of their star. |
| `stars-imaging` | 170 | 920 `stars-surveyed` | Those of 1.5 to 5 Suns. |
| `stars-m` | 540 | 1 702 `stars-prime` | Those of 0.1 to 0.64 Suns whose every other star leaves an orbit of 30 AU round them stable by Holman and Wiegert (1999) at a stretch of 0.5. |
| `stars-m-light` | 421 | 540 `stars-m` | Those of 0.41 Suns or less. |
| `stars-m-light-giant` | 18 | 421 `stars-m-light` | Those with a planet of 1 to 13 Jupiters inside 20 AU. |
| `stars-m-heavy` | 119 | 540 `stars-m` | Those of over 0.41 Suns. |
| `stars-m-heavy-giant` | 26 | 119 `stars-m-heavy` | Those with a planet of 1 to 13 Jupiters inside 20 AU. |
| `stars-low` | 1 016 | 1 702 `stars-prime` | Those of 0.088 to 0.71 Suns. |
| `stars-low-hot` | 0 | 1 016 `stars-low` | Those with a planet of 0.6 to 2 Jupiter radii on an orbit of 1 to 10 days. |
| `fgk` | 368 | 1 702 `stars-prime` | Those from 3900 to 7500 K with no other star giving three quarters of their light or more. |
| `hab` | 245 | 1 702 `stars-prime` | Those from 4800 to 6300 K. |
| `hab-alone` | 87 | 245 `hab` | Those with no other star. |
| `lenses` | 815 | 1 702 `stars-prime` | Those of 0.1 to 1.1 Suns with no body of 0.03 of their mass or more, or that they are 0.03 of, at a separation on the sky of 0.1 to 10 times 8.1 AU times their mass in Suns. |
| `planets` | 16 740 | 31 443 `bodies` | Bodies with iron, rock or ice in them under 13 Jupiters that circle a star, brown dwarf or remnant. |
| `imaged` | 13 | 16 740 `planets` | Planets of 5 to 13 Jupiters from 10 to 100 AU around a star in `stars-imaging`, each counted. |
| `dwarfs` | 18 | 31 443 `bodies` | Bodies of 13 to 80 Jupiters from 10 to 100 AU around a star in `stars-surveyed`, born as a star or in the disk, each counted. |
| `giants` | 344 | 31 443 `bodies` | Bodies but stars of 0.075 Suns or more around a star, brown dwarf or remnant, of M sin i from 30 to 6000 Earths. |
| `giants-near` | 112 | 344 `giants` | Those within 5 AU. |
| `giants-stretch-0` | 87 | 112 `giants-near` | Those with a stretch from 0 to 0.1. |
| `giants-stretch-0.1` | 6 | 112 `giants-near` | Those with a stretch from 0.1 to 0.3. |
| `giants-stretch-0.3` | 9 | 112 `giants-near` | Those with a stretch from 0.3 to 0.5. |
| `giants-stretch-0.5` | 10 | 112 `giants-near` | Those with a stretch from 0.5 to 1. |
| `giants-sun` | 45 | 344 `giants` | Those that circle a star in `suns`. |
| `giants-sun-0.03` | 3 | 45 `giants-sun` | Those from 0.03 to 0.105 AU. |
| `giants-sun-0.1` | 5 | 45 `giants-sun` | Those from 0.105 to 0.37 AU. |
| `giants-sun-0.4` | 2 | 45 `giants-sun` | Those from 0.37 to 1.3 AU. |
| `giants-sun-1.3` | 1 | 45 `giants-sun` | Those from 1.3 to 4.6 AU. |
| `giants-sun-4.6` | 17 | 45 `giants-sun` | Those from 4.6 to 16 AU. |
| `giants-sun-16` | 13 | 45 `giants-sun` | Those from 16 to 30 AU. |
| `small-fgk` | 546 | 16 740 `planets` | Planets of 1 to 4 Earth radii on orbits of 0.5 to 128 days around a star in `fgk`. |
| `small-fgk-1-0.5` | 51 | 546 `small-fgk` | Those of 1 to 2 Earth radii on orbits of 0.5 to 8 days. |
| `small-fgk-1-8` | 240 | 546 `small-fgk` | Those of 1 to 2 Earth radii on orbits of 8 to 32 days. |
| `small-fgk-1-32` | 94 | 546 `small-fgk` | Those of 1 to 2 Earth radii on orbits of 32 to 128 days. |
| `small-fgk-2-0.5` | 52 | 546 `small-fgk` | Those of 2 to 4 Earth radii on orbits of 0.5 to 8 days. |
| `small-fgk-2-8` | 77 | 546 `small-fgk` | Those of 2 to 4 Earth radii on orbits of 8 to 32 days. |
| `small-fgk-2-32` | 32 | 546 `small-fgk` | Those of 2 to 4 Earth radii on orbits of 32 to 128 days. |
| `hab-zone` | 33 | 16 740 `planets` | Planets of 0.5 to 1.5 Earth radii around a star in `hab` whose light at their half-axis lies between the runaway greenhouse of an Earth and the maximum greenhouse of Kopparapu and others (2014). |
| `hab-zone-alone` | 10 | 33 `hab-zone` | Those whose star has no other star. |
| `lenses-cold` | 167 | 16 740 `planets` | Planets around a star in `lenses` of 5·10^-5 to 0.03 of its mass whose separation on the sky over 8.1 AU times its mass in Suns, the separation of Suzuki and others (2016), is from 0.3 to 5. |
| `pairs` | 1 472 | 16 740 `planets` | Planets of 1 Earth radius or more on orbits shorter than 100 days with another such planet next inside them around their star: each pair counted by its outer planet. |
| `pairs-hill-10` | 272 | 1 472 `pairs` | Those whose orbits lie under 10 mutual Hill radii apart. |
| `pairs-hill-20` | 768 | 1 472 `pairs` | Those whose orbits lie 10 to 20 mutual Hill radii apart. |
| `pairs-hill-wide` | 432 | 1 472 `pairs` | Those whose orbits lie 20 or more mutual Hill radii apart. |
| `pairs-like` | 985 | 1 472 `pairs` | Those whose outer planet is under 1.14 times as wide as the inner one. |
| `pairs-larger` | 782 | 1 472 `pairs` | Those whose outer planet is the larger. |
| `inner-many` | 2 166 | 16 740 `planets` | Planets of 1 Earth radius or more on orbits shorter than 100 days with another such planet around their star. |
| `inner-many-round` | 1 999 | 2 166 `inner-many` | Those with a stretch under 0.05. |
| `inner-many-stretched` | 62 | 2 166 `inner-many` | Those with a stretch of 0.1 or more. |
| `rocky` | 117 | 16 740 `planets` | Planets of 0.5 to 10 Earths under 2 Earth radii with no gas from the disk and under 0.05 of ice around a star in its prime of 4500 to 6500 K. |
| `rocky-poor` | 0 | 117 `rocky` | Those whose iron is under 0.25 of their iron and rock. |
| `rocky-rich` | 0 | 117 `rocky` | Those whose iron is of 0.40 or more of their iron and rock. |
| `rocky-below` | 0 | 117 `rocky` | Those whose iron share is under that of the solids of their cloud by more than 0.05 inside the sulfur line. |
| `rocky-own` | 109 | 117 `rocky` | Those whose iron share is within 0.05 of that of the solids of their cloud inside the sulfur line. |
| `rocky-above` | 8 | 117 `rocky` | Those whose iron share is over that of the solids of their cloud by 0.05 or more inside the sulfur line. |
| `young-3` | 36 | 1 985 `stars` | Stars of 0.13 Suns or more read at under 3 million years. |
| `young-3-gas` | 19 | 36 `young-3` | Those with a disk that holds gas and dust and reaches in to where dust is 900 K or hotter, the square of 1500 K over 900 K times the edge where it is 1500 K. |
| `young-10` | 29 | 1 985 `stars` | Stars of 0.85 Suns or more read at from 3 to 10 million years. |
| `young-10-gas` | 0 | 29 `young-10` | Those with a disk that holds gas and dust and reaches in to where dust is 900 K or hotter, the square of 1500 K over 900 K times the edge where it is 1500 K. |
| `slow` | 0 |  | Systems ended as over their time, which no other row counts. |

Metals: [Fe/H] of the bodies in `stars`, the iron of the cloud of their system, each star counted once, to the nearest 0.001. Beside it what Casagrande and others (2011, their table 1) find for the stars near the Sun.

| Row | Value | Measured | What it is |
| --- | ---: | ---: | --- |
| `metals-mean` | −0.060 | −0.04 to −0.02 | Their mean. |
| `metals-median` | −0.051 | −0.02 to −0.01 | Their median. |
| `metals-spread` | 0.223 | 0.19 to 0.21 | The root of the mean square of what each is off their mean. |

S_bin: stars of 0.1 to 2 Suns in their prime, alone in their system or at least as heavy as each star of at least 0.075 Suns they circle or that circles them. A star hosts when a body under 13 Jupiters of at least 1 Earth goes round it inside its nearest companion in under 300 days.

| Mass (Suns) | Stars | Hosts |
| --- | ---: | ---: |
| 0.1 to 0.18 | 202 | 109 |
| 0.18 to 0.32 | 204 | 123 |
| 0.32 to 0.56 | 186 | 92 |
| 0.56 to 0.8 | 118 | 64 |
| 0.8 to 1 | 70 | 38 |
| 1 to 1.25 | 89 | 37 |
| 1.25 to 1.6 | 97 | 43 |
| 1.6 to 2 | 72 | 33 |

S_bin as Moe and Kratter (2021) define it: the share of hosts with a companion of at least 0.075 Suns in a range over that share of the stars of their masses, each bin of mass weighed by its hosts, with the Poisson error of the hosts. Within 32 AU the range is of the half-axis, as radial velocities find it; from 32 to 320 AU of the separation on the sky, as imaging finds it, and of companions in their prime only. Beside it the measured S_bin.

| Range (AU) | By | Stars with one | Hosts with one | Hosts with one if as the stars | S_bin | Measured |
| --- | --- | ---: | ---: | ---: | ---: | --- |
| 0 to 1 | half-axis | 60 | 0 | 30.08 | 0.00 ± 0.03 | 0, their model |
| 1 to 3.2 | half-axis | 46 | 0 | 23.54 | 0.00 ± 0.04 | under 0.07 |
| 3.2 to 10 | half-axis | 52 | 0 | 26.68 | 0.00 ± 0.04 | 0.14 (0.06 to 0.25) |
| 10 to 32 | half-axis | 51 | 1 | 26.21 | 0.04 ± 0.04 | 0.29 (0.19 to 0.48) |
| 32 to 100 | sky | 33 | 3 | 16.31 | 0.18 ± 0.11 | 0.62 (0.39 to 0.85) |
| 100 to 320 | sky | 32 | 19 | 15.64 | 1.22 ± 0.28 | 0.87 (0.65 to 1.09) |

Tracks: the planets in gas under 0.3 Jupiters, whose heat from inside is read from the table of tracks of cooling (`GAS_COOLINGS` in `src/coolings.ts`), and those of them past where it was made. Each of these reads the value the table has at its edge.

| Planets | Number |
| --- | ---: |
| read from the table | 1 812 |
| lighter than its lightest | 0 |
| next to a share of gas at which the full track finds no width | 1 |

Flaws: solid bodies whose parts disagree with each other by `flawsOf`, the flaws `pnpm consistency` finds, in each system above at its own age and in the first 1 000 made again at 0.03 billion years. A flaw fails the census, naming its seed, body and flaw, and no sheet is written, so each count of flawed bodies here is 0.

| Read at | Systems | Solid bodies | Flawed |
| --- | ---: | ---: | ---: |
| its own age | 1 500 | 27 166 | 0 |
| 0.03 billion years | 1 000 | 13 734 | 0 |

Detail: the solid bodies of the first 200 systems, each made again at details 2 and 4 right after detail 1, its answer at each read by the name of the body (issue #45). An answer that hangs on the length of a step is a fault of the model.

| Row | Number | Of | What is counted |
| --- | ---: | ---: | --- |
| `detail-bodies` | 3 531 |  | Solid bodies found by their name in their system at detail 1 and at 2. |
| `detail-lone` | 0 |  | Solid bodies found at detail 1 or at 2 but not at both. |
| `detail-heat` | 39 | 3 531 `detail-bodies` | Those whose heat differs by more than 5 K between detail 1 and 2. |
| `detail-class` | 11 | 3 531 `detail-bodies` | Those of another class at detail 2 than at 1. |
| `detail-life` | 3 | 3 531 `detail-bodies` | Those that hold life at detail 1 or at 2 but not at both. |
| `detail-oxygen` | 1 | 3 531 `detail-bodies` | Those whose oxygen differs by more than a factor of 2 between detail 1 and 2, less than 0.01 bar counting as that. |
| `detail-unsettled` | 28 | 3 531 `detail-bodies` | Those whose heat at detail 4 is more than 5 K from that at 2 and further from it than 0.5 of the gap between 1 and 2, or whose class at 4 is not that at 2, or that are not found at 4. |

Turns: the past each solid body of the first 200 systems keeps (`vent.past`), at each detail above, read step by step (issue #530). A body counts once in a row. Those of the turned rows and of the spikes for another cause are named below with the steps that put them there, the first shown with its neighbours. `docs/held.json` in `packages/nature` holds the counts of turns, of spikes for another cause and of issue #45 above; a count over the one held fails the census.

| Row | Number | What is counted |
| --- | ---: | --- |
| `detail-turned-1` | 3 | Bodies whose state of a step, laid, frozen through, flooded or open, differs from both its neighbours at two steps in a row, at detail 1. |
| `detail-spiked-other-1` | 47 | Bodies with a step after 10 million years more than 10 K from both its neighbours the same way, for another cause, at detail 1. |
| `detail-spiked-star-1` | 62 | Bodies with a step after 10 million years more than 10 K from both its neighbours the same way, where the light of the step stands more than a tenth from a neighbour's, at detail 1. |
| `detail-spiked-impact-1` | 7 | Bodies with a step after 10 million years more than 10 K from both its neighbours the same way, on the step where its record of impacts begins, at detail 1. |
| `detail-turned-2` | 3 | Bodies whose state of a step, laid, frozen through, flooded or open, differs from both its neighbours at two steps in a row, at detail 2. |
| `detail-spiked-other-2` | 50 | Bodies with a step after 10 million years more than 10 K from both its neighbours the same way, for another cause, at detail 2. |
| `detail-spiked-star-2` | 50 | Bodies with a step after 10 million years more than 10 K from both its neighbours the same way, where the light of the step stands more than a tenth from a neighbour's, at detail 2. |
| `detail-spiked-impact-2` | 15 | Bodies with a step after 10 million years more than 10 K from both its neighbours the same way, on the step where its record of impacts begins, at detail 2. |
| `detail-turned-4` | 1 | Bodies whose state of a step, laid, frozen through, flooded or open, differs from both its neighbours at two steps in a row, at detail 4. |
| `detail-spiked-other-4` | 65 | Bodies with a step after 10 million years more than 10 K from both its neighbours the same way, for another cause, at detail 4. |
| `detail-spiked-star-4` | 44 | Bodies with a step after 10 million years more than 10 K from both its neighbours the same way, where the light of the step stands more than a tenth from a neighbour's, at detail 4. |
| `detail-spiked-impact-4` | 18 | Bodies with a step after 10 million years more than 10 K from both its neighbours the same way, on the step where its record of impacts begins, at detail 4. |

- `detail-turned-1`: seed 92 Hatuon, snowball world: 1 from 519 Myr, laid+flooded / laid+flooded+open / turning / laid+flooded
- `detail-turned-1`: seed 108 Monoon, carbon dioxide world: 1 from 748 Myr, laid+flooded / laid+flooded+open / laid+flooded / laid+flooded+open
- `detail-turned-1`: seed 125 Moon, snowball world: 26 from 372 Myr, bare / laid+flooded / laid+through+flooded / laid+flooded
- `detail-spiked-other-1`: seed 8 Ell, barren world: 1 from 94.4 Myr, 1614 / 380 / 393 K
- `detail-spiked-other-1`: seed 19 Kerais, ice world: 1 from 296 Myr, 66 / 77 / 67 K
- `detail-spiked-other-1`: seed 19 Zen, snowball world: 2 from 1569 Myr, 1506 / 37 / 57 K
- `detail-spiked-other-1`: seed 22 Moon, oxygen world: 3 from 422 Myr, 1721 / 1753 / 1716 K
- `detail-spiked-other-1`: seed 30 Arrax, oxygen world: 1 from 4217 Myr, 970 / 959 / 975 K
- `detail-spiked-other-1`: seed 35 Nomin, ice world: 1 from 161 Myr, 41 / 69 / 57 K
- `detail-spiked-other-1`: seed 35 Noth, barren world: 2 from 1334 Myr, 1555 / 1545 / 1624 K
- `detail-spiked-other-1`: seed 35 Sua, barren world: 1 from 1000 Myr, 1452 / 1566 / 1404 K
- `detail-spiked-other-1`: seed 35 Tarar, barren world: 1 from 251 Myr, 31 / 66 / 52 K
- `detail-spiked-other-1`: seed 35 Vilil, barren world: 2 from 1000 Myr, 1764 / 1722 / 1770 K
- `detail-spiked-other-1`: seed 37 Sun, carbon dioxide world: 1 from 786 Myr, 595 / 1170 / 927 K
- `detail-spiked-other-1`: seed 56 Kes, lava world: 4 from 14.0 Myr, 510 / 560 / 464 K
- `detail-spiked-other-1`: seed 76 Vix, snowball world: 1 from 68.8 Myr, 215 / 225 / 213 K
- `detail-spiked-other-1`: seed 78 Norath, barren world: 1 from 64.3 Myr, 847 / 746 / 762 K
- `detail-spiked-other-1`: seed 79 Olnois, snowball world: 2 from 785 Myr, 1489 / 56 / 70 K
- `detail-spiked-other-1`: seed 80 Moon, living world: 3 from 1521 Myr, 299 / 319 / 296 K
- `detail-spiked-other-1`: seed 87 Moshax, snowball world: 1 from 1363 Myr, 1997 / 38 / 48 K
- `detail-spiked-other-1`: seed 91 Vimil, snowball world: 2 from 5559 Myr, 1541 / 31 / 50 K
- `detail-spiked-other-1`: seed 91 Vivex, barren world: 1 from 422 Myr, 1787 / 1819 / 1752 K
- `detail-spiked-other-1`: seed 92 Artua, steam world: 1 from 508 Myr, 1168 / 1462 / 1447 K
- `detail-spiked-other-1`: seed 92 Mor, steam world: 3 from 535 Myr, 1543 / 1571 / 1539 K
- `detail-spiked-other-1`: seed 92 Ollim, ocean world: 1 from 500 Myr, 200 / 323 / 280 K
- `detail-spiked-other-1`: seed 92 Sutuon, snowball world: 1 from 456 Myr, 267 / 330 / 319 K
- `detail-spiked-other-1`: seed 92 Suveth, steam world: 3 from 235 Myr, 391 / 434 / 353 K
- `detail-spiked-other-1`: seed 108 Ketul, desert world: 4 from 185 Myr, 210 / 339 / 282 K
- `detail-spiked-other-1`: seed 108 Monoon, carbon dioxide world: 1 from 185 Myr, 206 / 344 / 298 K
- `detail-spiked-other-1`: seed 108 Oldoth, carbon dioxide world: 1 from 815 Myr, 431 / 676 / 650 K
- `detail-spiked-other-1`: seed 108 Olmia, desert world: 1 from 435 Myr, 396 / 296 / 360 K
- `detail-spiked-other-1`: seed 114 Moshaa, oxygen world: 2 from 518 Myr, 903 / 869 / 884 K
- `detail-spiked-other-1`: seed 117 Talin, barren world: 1 from 239 Myr, 1422 / 1469 / 1052 K
- `detail-spiked-other-1`: seed 118 Noves, barren world: 1 from 316 Myr, 211 / 533 / 211 K
- `detail-spiked-other-1`: seed 121 Kelion, barren world: 2 from 100 Myr, 1394 / 564 / 582 K
- `detail-spiked-other-1`: seed 121 Vidom, steam world: 1 from 27.6 Myr, 512 / 598 / 539 K
- `detail-spiked-other-1`: seed 124 Arnoa, ocean world: 1 from 97.3 Myr, 261 / 281 / 222 K
- `detail-spiked-other-1`: seed 125 Moon, snowball world: 19 from 101 Myr, 343 / 328 / 348 K
- `detail-spiked-other-1`: seed 125 Sunom, barren world: 2 from 171 Myr, 692 / 708 / 666 K
- `detail-spiked-other-1`: seed 125 Taveon, barren world: 3 from 35.2 Myr, 298 / 315 / 291 K
- `detail-spiked-other-1`: seed 125 Vituth, barren world: 6 from 62.3 Myr, 415 / 380 / 405 K
- `detail-spiked-other-1`: seed 139 Virath, oxygen world: 1 from 5623 Myr, 1880 / 1734 / 1763 K
- `detail-spiked-other-1`: seed 139 Vitul, oxygen world: 2 from 3721 Myr, 900 / 703 / 853 K
- `detail-spiked-other-1`: seed 152 Suveis, oxygen world: 1 from 5623 Myr, 909 / 986 / 943 K
- `detail-spiked-other-1`: seed 157 Nover, barren world: 1 from 422 Myr, 1302 / 1394 / 801 K
- `detail-spiked-other-1`: seed 165 Keran, living world: 1 from 3202 Myr, 200 / 339 / 290 K
- `detail-spiked-other-1`: seed 173 Arnos, barren world: 1 from 2371 Myr, 1511 / 1530 / 946 K
- `detail-spiked-other-1`: seed 176 Suth, oxygen world: 2 from 898 Myr, 644 / 613 / 625 K
- `detail-spiked-other-1`: seed 186 Surath, barren world: 1 from 178 Myr, 1315 / 1348 / 1204 K
- `detail-spiked-other-1`: seed 198 Rilim, ocean world: 2 from 75.0 Myr, 259 / 297 / 286 K
- `detail-turned-2`: seed 92 Hatuon, snowball world: 1 from 519 Myr, laid+flooded / laid+flooded+open / turning / laid+flooded
- `detail-turned-2`: seed 108 Elshar, desert world: 2 from 185 Myr, bare / laid+flooded+open / turning / laid+flooded
- `detail-turned-2`: seed 125 Moon, snowball world: 25 from 372 Myr, bare / laid+flooded / laid+through+flooded / laid+flooded
- `detail-spiked-other-2`: seed 8 Ell, barren world: 1 from 94.4 Myr, 1584 / 381 / 393 K
- `detail-spiked-other-2`: seed 19 Kerais, ice world: 1 from 296 Myr, 66 / 77 / 67 K
- `detail-spiked-other-2`: seed 19 Zen, snowball world: 2 from 1569 Myr, 1506 / 37 / 57 K
- `detail-spiked-other-2`: seed 22 Moon, oxygen world: 2 from 422 Myr, 1738 / 1752 / 1739 K
- `detail-spiked-other-2`: seed 35 Nomin, ice world: 1 from 161 Myr, 41 / 69 / 57 K
- `detail-spiked-other-2`: seed 35 Noth, barren world: 1 from 1155 Myr, 1559 / 1575 / 1528 K
- `detail-spiked-other-2`: seed 35 Tarar, barren world: 1 from 251 Myr, 31 / 65 / 51 K
- `detail-spiked-other-2`: seed 35 Vilil, barren world: 2 from 1000 Myr, 1773 / 1731 / 1863 K
- `detail-spiked-other-2`: seed 37 Sun, carbon dioxide world: 1 from 786 Myr, 595 / 1183 / 927 K
- `detail-spiked-other-2`: seed 56 Kes, lava world: 6 from 14.0 Myr, 510 / 560 / 465 K
- `detail-spiked-other-2`: seed 79 Olnois, snowball world: 2 from 785 Myr, 1489 / 56 / 70 K
- `detail-spiked-other-2`: seed 80 Moon, steam world: 2 from 1535 Myr, 314 / 327 / 280 K
- `detail-spiked-other-2`: seed 87 Moshax, snowball world: 1 from 1363 Myr, 1997 / 38 / 48 K
- `detail-spiked-other-2`: seed 91 Hax, barren world: 2 from 115 Myr, 902 / 841 / 858 K
- `detail-spiked-other-2`: seed 91 Vimil, snowball world: 2 from 5559 Myr, 1541 / 31 / 50 K
- `detail-spiked-other-2`: seed 91 Vivex, barren world: 2 from 237 Myr, 1781 / 1756 / 1771 K
- `detail-spiked-other-2`: seed 92 Artua, steam world: 2 from 530 Myr, 1408 / 1506 / 1495 K
- `detail-spiked-other-2`: seed 92 Mor, steam world: 8 from 371 Myr, 646 / 527 / 541 K
- `detail-spiked-other-2`: seed 92 Ollim, ocean world: 1 from 489 Myr, 200 / 289 / 272 K
- `detail-spiked-other-2`: seed 92 Sutuon, ocean world: 1 from 456 Myr, 267 / 331 / 319 K
- `detail-spiked-other-2`: seed 92 Suveth, steam world: 4 from 235 Myr, 397 / 434 / 353 K
- `detail-spiked-other-2`: seed 108 Ketul, desert world: 3 from 183 Myr, 210 / 338 / 286 K
- `detail-spiked-other-2`: seed 108 Oldoth, carbon dioxide world: 1 from 815 Myr, 430 / 675 / 650 K
- `detail-spiked-other-2`: seed 108 Olmia, desert world: 1 from 434 Myr, 396 / 296 / 342 K
- `detail-spiked-other-2`: seed 114 Moshaa, oxygen world: 1 from 750 Myr, 939 / 961 / 946 K
- `detail-spiked-other-2`: seed 115 Haveth, steam world: 1 from 11.0 Myr, 2484 / 2508 / 2497 K
- `detail-spiked-other-2`: seed 117 Talin, barren world: 2 from 237 Myr, 1484 / 1464 / 1477 K
- `detail-spiked-other-2`: seed 118 Noves, barren world: 1 from 274 Myr, 211 / 527 / 211 K
- `detail-spiked-other-2`: seed 121 Kelion, barren world: 1 from 100 Myr, 1452 / 566 / 582 K
- `detail-spiked-other-2`: seed 121 Molir, barren world: 1 from 178 Myr, 717 / 691 / 720 K
- `detail-spiked-other-2`: seed 124 Arnoa, ocean world: 1 from 97.3 Myr, 259 / 270 / 220 K
- `detail-spiked-other-2`: seed 125 Haves, barren world: 1 from 64.9 Myr, 382 / 362 / 380 K
- `detail-spiked-other-2`: seed 125 Moon, snowball world: 18 from 205 Myr, 417 / 561 / 430 K
- `detail-spiked-other-2`: seed 125 Sunom, barren world: 3 from 171 Myr, 659 / 698 / 662 K
- `detail-spiked-other-2`: seed 125 Talith, barren world: 1 from 274 Myr, 588 / 653 / 608 K
- `detail-spiked-other-2`: seed 125 Taveon, barren world: 1 from 35.2 Myr, 297 / 314 / 290 K
- `detail-spiked-other-2`: seed 125 Vituth, barren world: 6 from 56.2 Myr, 369 / 439 / 415 K
- `detail-spiked-other-2`: seed 139 Virath, oxygen world: 1 from 4870 Myr, 1864 / 1619 / 1685 K
- `detail-spiked-other-2`: seed 139 Vitul, oxygen world: 2 from 3606 Myr, 807 / 704 / 736 K
- `detail-spiked-other-2`: seed 144 Kelim, barren world: 3 from 365 Myr, 1292 / 1403 / 1334 K
- `detail-spiked-other-2`: seed 157 Nover, barren world: 1 from 422 Myr, 1301 / 1383 / 1139 K
- `detail-spiked-other-2`: seed 158 Sushan, living world: 2 from 242 Myr, 207 / 317 / 303 K
- `detail-spiked-other-2`: seed 163 Suram, barren world: 1 from 866 Myr, 1381 / 1483 / 1441 K
- `detail-spiked-other-2`: seed 165 Keran, living world: 6 from 11.5 Myr, 1323 / 1382 / 1345 K
- `detail-spiked-other-2`: seed 173 Arnos, barren world: 1 from 2054 Myr, 1509 / 1567 / 1532 K
- `detail-spiked-other-2`: seed 176 Suth, oxygen world: 2 from 20.5 Myr, 1450 / 1467 / 1457 K
- `detail-spiked-other-2`: seed 186 Surath, barren world: 2 from 178 Myr, 1315 / 1352 / 1271 K
- `detail-spiked-other-2`: seed 192 Noshais, snowball world: 1 from 17.8 Myr, 2009 / 1990 / 2006 K
- `detail-spiked-other-2`: seed 195 Taraa, barren world: 1 from 75.0 Myr, 1394 / 1404 / 1305 K
- `detail-spiked-other-2`: seed 198 Rilim, ocean world: 1 from 133 Myr, 266 / 304 / 294 K
- `detail-turned-4`: seed 125 Moon, snowball world: 26 from 372 Myr, bare / laid+flooded / laid+through+flooded / laid+flooded
- `detail-spiked-other-4`: seed 8 Ell, barren world: 1 from 93.1 Myr, 1641 / 381 / 398 K
- `detail-spiked-other-4`: seed 19 Kerais, ice world: 1 from 296 Myr, 66 / 77 / 67 K
- `detail-spiked-other-4`: seed 19 Zen, snowball world: 2 from 1569 Myr, 1506 / 37 / 57 K
- `detail-spiked-other-4`: seed 22 Tanos, barren world: 1 from 10.7 Myr, 1764 / 506 / 519 K
- `detail-spiked-other-4`: seed 34 Elmion, ice world: 1 from 27.4 Myr, 68 / 93 / 83 K
- `detail-spiked-other-4`: seed 35 Nomin, ice world: 1 from 161 Myr, 41 / 69 / 57 K
- `detail-spiked-other-4`: seed 35 Noth, barren world: 1 from 1155 Myr, 1561 / 1577 / 1557 K
- `detail-spiked-other-4`: seed 35 Sua, barren world: 1 from 1155 Myr, 1550 / 1583 / 1573 K
- `detail-spiked-other-4`: seed 35 Tarar, barren world: 1 from 251 Myr, 31 / 65 / 51 K
- `detail-spiked-other-4`: seed 35 Vilil, barren world: 2 from 1075 Myr, 1737 / 1706 / 1832 K
- `detail-spiked-other-4`: seed 37 Sun, carbon dioxide world: 1 from 786 Myr, 595 / 1200 / 927 K
- `detail-spiked-other-4`: seed 39 Nodor, barren world: 1 from 17.8 Myr, 329 / 354 / 333 K
- `detail-spiked-other-4`: seed 43 Elrar, barren world: 1 from 75.0 Myr, 2042 / 537 / 550 K
- `detail-spiked-other-4`: seed 48 Keshath, barren world: 1 from 1911 Myr, 1431 / 1467 / 1434 K
- `detail-spiked-other-4`: seed 56 Kes, lava world: 5 from 13.3 Myr, 458 / 497 / 454 K
- `detail-spiked-other-4`: seed 66 Moras, carbon dioxide world: 3 from 10.7 Myr, 1601 / 611 / 626 K
- `detail-spiked-other-4`: seed 71 Zeis, barren world: 1 from 86.6 Myr, 1949 / 626 / 638 K
- `detail-spiked-other-4`: seed 76 Hax, barren world: 3 from 10.7 Myr, 1550 / 1538 / 1550 K
- `detail-spiked-other-4`: seed 76 Tashaa, snowball world: 2 from 52.3 Myr, 1741 / 1684 / 1725 K
- `detail-spiked-other-4`: seed 78 Norath, barren world: 1 from 17.8 Myr, 800 / 810 / 784 K
- `detail-spiked-other-4`: seed 79 Olnois, snowball world: 2 from 785 Myr, 1489 / 56 / 70 K
- `detail-spiked-other-4`: seed 80 Moon, steam world: 1 from 1597 Myr, 318 / 294 / 331 K
- `detail-spiked-other-4`: seed 81 Hashax, barren world: 1 from 124 Myr, 1599 / 578 / 588 K
- `detail-spiked-other-4`: seed 87 Moshax, snowball world: 1 from 1363 Myr, 1997 / 38 / 48 K
- `detail-spiked-other-4`: seed 91 Kedom, barren world: 1 from 143 Myr, 1314 / 1368 / 1283 K
- `detail-spiked-other-4`: seed 91 Vimil, snowball world: 2 from 5559 Myr, 1541 / 31 / 50 K
- `detail-spiked-other-4`: seed 91 Vivel, barren world: 1 from 45.3 Myr, 1335 / 1401 / 1321 K
- `detail-spiked-other-4`: seed 92 Halir, steam world: 1 from 523 Myr, 1637 / 1658 / 1637 K
- `detail-spiked-other-4`: seed 92 Hatuon, snowball world: 1 from 519 Myr, 252 / 310 / 288 K
- `detail-spiked-other-4`: seed 92 Mor, steam world: 4 from 442 Myr, 1533 / 1546 / 1535 K
- `detail-spiked-other-4`: seed 92 Ollim, ocean world: 1 from 489 Myr, 200 / 289 / 272 K
- `detail-spiked-other-4`: seed 92 Sutuon, ocean world: 1 from 456 Myr, 267 / 331 / 320 K
- `detail-spiked-other-4`: seed 92 Suveth, steam world: 4 from 235 Myr, 414 / 435 / 353 K
- `detail-spiked-other-4`: seed 92 Vivel, steam world: 1 from 562 Myr, 1482 / 1533 / 1518 K
- `detail-spiked-other-4`: seed 105 Sunol, ice world: 1 from 42.2 Myr, 145 / 156 / 146 K
- `detail-spiked-other-4`: seed 108 Elshar, desert world: 2 from 181 Myr, 220 / 304 / 285 K
- `detail-spiked-other-4`: seed 108 Ketul, desert world: 3 from 169 Myr, 209 / 309 / 294 K
- `detail-spiked-other-4`: seed 108 Monoon, carbon dioxide world: 2 from 800 Myr, 346 / 622 / 497 K
- `detail-spiked-other-4`: seed 108 Oldoth, carbon dioxide world: 2 from 800 Myr, 322 / 345 / 326 K
- `detail-spiked-other-4`: seed 108 Olmia, desert world: 2 from 432 Myr, 396 / 468 / 327 K
- `detail-spiked-other-4`: seed 114 Moshaa, oxygen world: 5 from 64.9 Myr, 1475 / 1461 / 1474 K
- `detail-spiked-other-4`: seed 118 Noves, barren world: 1 from 255 Myr, 211 / 519 / 210 K
- `detail-spiked-other-4`: seed 121 Molir, barren world: 1 from 16.5 Myr, 712 / 691 / 702 K
- `detail-spiked-other-4`: seed 121 Vidom, steam world: 1 from 27.9 Myr, 554 / 607 / 560 K
- `detail-spiked-other-4`: seed 124 Arnoa, ocean world: 1 from 97.3 Myr, 258 / 268 / 220 K
- `detail-spiked-other-4`: seed 125 Haves, barren world: 1 from 56.2 Myr, 381 / 338 / 359 K
- `detail-spiked-other-4`: seed 125 Moon, snowball world: 18 from 205 Myr, 420 / 461 / 432 K
- `detail-spiked-other-4`: seed 125 Sunom, barren world: 2 from 171 Myr, 659 / 698 / 662 K
- `detail-spiked-other-4`: seed 125 Talith, barren world: 1 from 141 Myr, 452 / 851 / 779 K
- `detail-spiked-other-4`: seed 125 Taveon, barren world: 1 from 35.2 Myr, 298 / 315 / 290 K
- `detail-spiked-other-4`: seed 125 Vituth, barren world: 1 from 121 Myr, 452 / 823 / 733 K
- `detail-spiked-other-4`: seed 126 Vidol, ice world: 1 from 806 Myr, 179 / 193 / 179 K
- `detail-spiked-other-4`: seed 131 Nolion, oxygen world: 1 from 3924 Myr, 1493 / 1455 / 1466 K
- `detail-spiked-other-4`: seed 139 Virath, oxygen world: 1 from 4532 Myr, 1814 / 1574 / 1602 K
- `detail-spiked-other-4`: seed 139 Vitul, oxygen world: 2 from 1911 Myr, 1549 / 1430 / 1480 K
- `detail-spiked-other-4`: seed 144 Kelim, barren world: 2 from 365 Myr, 1292 / 1403 / 1353 K
- `detail-spiked-other-4`: seed 152 Suveis, oxygen world: 2 from 1911 Myr, 1535 / 1461 / 1491 K
- `detail-spiked-other-4`: seed 157 Nover, barren world: 1 from 422 Myr, 1301 / 1383 / 1274 K
- `detail-spiked-other-4`: seed 158 Sushan, living world: 1 from 240 Myr, 207 / 318 / 301 K
- `detail-spiked-other-4`: seed 163 Suram, barren world: 1 from 2548 Myr, 638 / 665 / 633 K
- `detail-spiked-other-4`: seed 163 Sushar, barren world: 1 from 221 Myr, 1428 / 1444 / 1384 K
- `detail-spiked-other-4`: seed 165 Keran, living world: 3 from 11.5 Myr, 1323 / 1382 / 1364 K
- `detail-spiked-other-4`: seed 173 Elmiis, barren world: 1 from 100 Myr, 1303 / 1445 / 1376 K
- `detail-spiked-other-4`: seed 186 Surath, barren world: 1 from 178 Myr, 1314 / 1354 / 1306 K
- `detail-spiked-other-4`: seed 195 Taraa, barren world: 1 from 69.8 Myr, 1394 / 1454 / 1400 K

Unconverged: the systems in which each solver (`SOLVERS` in `src/solve.ts`) ran out of rounds before its tolerance, `rounds` without coming back to a round it had, in what the steps rest on that the past of a body shown keeps, by itself or by a body it was before a blow, at detail 1 for every system and at details 1, 2, 4 for the first 200. The row `number` is no solver: it counts the systems in which a value that is not a number was read, also in a step that was left, and stays 0. `rise-jump` closed round a jump of the climate itself, which no more rounds would meet. A result taken from a store carries the solvers that missed in it, so a system counts once however often it reads one. The count is a record: no answer reads it. A solver that seldom misses, any but `rounds`, `width`, `event`, `cold-trap`, `rime`, `rise`, `rise-jump`, is named below with the systems it missed in.

| Solver | detail 1, 1 500 systems | detail 1, first 200 | detail 2, first 200 | detail 4, first 200 |
| --- | ---: | ---: | ---: | ---: |
| `rounds` | 31 | 6 | 6 | 3 |
| `laying` | 3 | 1 | 0 | 1 |
| `leaving` | 0 | 0 | 0 | 0 |
| `width` | 8 | 3 | 3 | 3 |
| `walk-width` | 0 | 0 | 0 | 0 |
| `crossing` | 0 | 0 | 0 | 0 |
| `event` | 112 | 15 | 14 | 8 |
| `sending` | 0 | 0 | 0 | 0 |
| `root` | 0 | 0 | 0 | 0 |
| `relax` | 0 | 0 | 0 | 0 |
| `stirring` | 0 | 0 | 0 | 0 |
| `sharing` | 0 | 0 | 0 | 0 |
| `cold-trap` | 283 | 41 | 44 | 45 |
| `rime` | 587 | 78 | 81 | 83 |
| `rise` | 10 | 0 | 2 | 0 |
| `rise-jump` | 264 | 35 | 36 | 40 |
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
| `fled-nitrogen` | 1 | 1 | 1 | 0 |
| `nights` | 0 | 0 | 0 | 0 |
| `number` | 0 | 0 | 0 | 0 |
| `mantle-oxygen` | 0 | 0 | 0 | 0 |
| `sea-heat` | 28 | 2 | 3 | 5 |
| `steps` | 1 | 0 | 0 | 0 |
| `heat-balance` | 0 | 0 | 0 | 0 |
| `wind` | 0 | 0 | 0 | 0 |
| `warmth` | 4 | 0 | 0 | 0 |
| `face` | 0 | 0 | 0 | 0 |
| `climate` | 0 | 0 | 0 | 0 |
| `outflow` | 1 | 1 | 1 | 1 |
| `envelope` | 0 | 0 | 0 | 0 |
| `held-carbon` | 47 | 5 | 3 | 6 |
| `held-turning` | 8 | 0 | 0 | 0 |
| `deck` | 0 | 0 | 0 | 0 |

- `laying`: seed 92 at detail 1
- `laying`: seed 165 at detail 4
- `laying`: seed 1225 at detail 1
- `laying`: seed 1451 at detail 1
- `fled-nitrogen`: seed 125 at detail 1
- `fled-nitrogen`: seed 125 at detail 2
- `sea-heat`: seed 34 at detail 4
- `sea-heat`: seed 80 at detail 4
- `sea-heat`: seed 92 at detail 2
- `sea-heat`: seed 92 at detail 4
- `sea-heat`: seed 108 at detail 1
- `sea-heat`: seed 108 at detail 2
- `sea-heat`: seed 108 at detail 4
- `sea-heat`: seed 125 at detail 1
- `sea-heat`: seed 125 at detail 4
- `sea-heat`: seed 165 at detail 2
- `sea-heat`: seed 236 at detail 1
- `sea-heat`: seed 348 at detail 1
- `sea-heat`: seed 359 at detail 1
- `sea-heat`: seed 404 at detail 1
- `sea-heat`: seed 457 at detail 1
- `sea-heat`: seed 530 at detail 1
- `sea-heat`: seed 638 at detail 1
- `sea-heat`: seed 641 at detail 1
- `sea-heat`: seed 740 at detail 1
- `sea-heat`: seed 755 at detail 1
- `sea-heat`: seed 769 at detail 1
- `sea-heat`: seed 907 at detail 1
- `sea-heat`: seed 1007 at detail 1
- `sea-heat`: seed 1057 at detail 1
- `sea-heat`: seed 1226 at detail 1
- `sea-heat`: seed 1314 at detail 1
- `sea-heat`: seed 1317 at detail 1
- `sea-heat`: seed 1323 at detail 1
- `sea-heat`: seed 1343 at detail 1
- `sea-heat`: seed 1361 at detail 1
- `sea-heat`: seed 1411 at detail 1
- `sea-heat`: seed 1420 at detail 1
- `sea-heat`: seed 1450 at detail 1
- `sea-heat`: seed 1460 at detail 1
- `sea-heat`: seed 1467 at detail 1
- `sea-heat`: seed 1487 at detail 1
- `steps`: seed 1405 at detail 1
- `warmth`: seed 857 at detail 1
- `warmth`: seed 1136 at detail 1
- `warmth`: seed 1313 at detail 1
- `warmth`: seed 1385 at detail 1
- `outflow`: seed 123 at detail 1
- `outflow`: seed 123 at detail 2
- `outflow`: seed 123 at detail 4
- `held-carbon`: seed 19 at detail 4
- `held-carbon`: seed 80 at detail 1
- `held-carbon`: seed 80 at detail 2
- `held-carbon`: seed 80 at detail 4
- `held-carbon`: seed 92 at detail 1
- `held-carbon`: seed 92 at detail 2
- `held-carbon`: seed 92 at detail 4
- `held-carbon`: seed 95 at detail 1
- `held-carbon`: seed 108 at detail 1
- `held-carbon`: seed 108 at detail 2
- `held-carbon`: seed 108 at detail 4
- `held-carbon`: seed 125 at detail 4
- `held-carbon`: seed 126 at detail 4
- `held-carbon`: seed 192 at detail 1
- `held-carbon`: seed 236 at detail 1
- `held-carbon`: seed 348 at detail 1
- `held-carbon`: seed 371 at detail 1
- `held-carbon`: seed 404 at detail 1
- `held-carbon`: seed 418 at detail 1
- `held-carbon`: seed 424 at detail 1
- `held-carbon`: seed 438 at detail 1
- `held-carbon`: seed 465 at detail 1
- `held-carbon`: seed 486 at detail 1
- `held-carbon`: seed 518 at detail 1
- `held-carbon`: seed 623 at detail 1
- `held-carbon`: seed 638 at detail 1
- `held-carbon`: seed 670 at detail 1
- `held-carbon`: seed 740 at detail 1
- `held-carbon`: seed 747 at detail 1
- `held-carbon`: seed 764 at detail 1
- `held-carbon`: seed 815 at detail 1
- `held-carbon`: seed 843 at detail 1
- `held-carbon`: seed 894 at detail 1
- `held-carbon`: seed 1003 at detail 1
- `held-carbon`: seed 1007 at detail 1
- `held-carbon`: seed 1057 at detail 1
- `held-carbon`: seed 1059 at detail 1
- `held-carbon`: seed 1117 at detail 1
- `held-carbon`: seed 1225 at detail 1
- `held-carbon`: seed 1226 at detail 1
- `held-carbon`: seed 1228 at detail 1
- `held-carbon`: seed 1239 at detail 1
- `held-carbon`: seed 1269 at detail 1
- `held-carbon`: seed 1314 at detail 1
- `held-carbon`: seed 1316 at detail 1
- `held-carbon`: seed 1317 at detail 1
- `held-carbon`: seed 1333 at detail 1
- `held-carbon`: seed 1336 at detail 1
- `held-carbon`: seed 1338 at detail 1
- `held-carbon`: seed 1343 at detail 1
- `held-carbon`: seed 1362 at detail 1
- `held-carbon`: seed 1365 at detail 1
- `held-carbon`: seed 1407 at detail 1
- `held-carbon`: seed 1451 at detail 1
- `held-carbon`: seed 1467 at detail 1
- `held-carbon`: seed 1487 at detail 1
- `held-turning`: seed 348 at detail 1
- `held-turning`: seed 404 at detail 1
- `held-turning`: seed 1015 at detail 1
- `held-turning`: seed 1225 at detail 1
- `held-turning`: seed 1451 at detail 1
- `held-turning`: seed 1455 at detail 1
- `held-turning`: seed 1467 at detail 1
- `held-turning`: seed 1482 at detail 1
