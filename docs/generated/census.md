Made by `pnpm census` from `packages/nature/src` a3c54240e6cc7f27, by the rows of `packages/nature/census` 0aafb5a8afbd7830: 1500 systems of the set first (seeds 1 and up) in the process layout.

Counted: 1500 of 1500 systems.

| Row | Number | Of | What is counted |
| --- | ---: | ---: | --- |
| `systems` | 1 500 |  | Systems made, each read at its own age. |
| `systems-sea` | 413 | 1 500 `systems` | Systems that hold a body counted in `sea`. |
| `bodies` | 44 556 |  | Bodies of those systems, stars, brown dwarfs and remnants among them. |
| `gas` | 1 532 | 44 556 `bodies` | Bodies with iron, rock or ice in them whose gas from the disk presses on what lies under it with 1000 bar or more: gas giants, ice giants and gas dwarfs, hot or not. |
| `solid` | 40 867 | 44 556 `bodies` | Bodies with iron, rock or ice in them that are not in `gas`: planets, moons and lumps. |
| `moons` | 16 748 | 40 867 `solid` | Solid bodies that circle a body with iron, rock or ice in it. |
| `sea` | 688 | 40 867 `solid` | Solid bodies with open water now: those whose class is ocean, sea, eyeball or living world. |
| `ocean` | 566 | 688 `sea` | Those whose class is ocean world. |
| `eyeball` | 18 | 688 `sea` | Those whose class is eyeball world. |
| `sea-m` | 204 | 688 `sea` | Bodies in `sea` that go round a star, brown dwarf or remnant under 3900 K, themselves or with their planet. |
| `sea-k` | 104 | 688 `sea` | Bodies in `sea` that go round a star, brown dwarf or remnant from 3900 to 5300 K, themselves or with their planet. |
| `sea-g` | 63 | 688 `sea` | Bodies in `sea` that go round a star, brown dwarf or remnant from 5300 to 6000 K, themselves or with their planet. |
| `sea-f` | 190 | 688 `sea` | Bodies in `sea` that go round a star, brown dwarf or remnant from 6000 to 7500 K, themselves or with their planet. |
| `sea-hotter` | 127 | 688 `sea` | Bodies in `sea` that go round a star, brown dwarf or remnant of 7500 K or more, themselves or with their planet. |
| `frozen-sea` | 127 | 40 867 `solid` | Solid bodies whose class is frozen sea world. |
| `snowball` | 1 290 | 40 867 `solid` | Solid bodies whose class is snowball world. |
| `steam` | 2 017 | 40 867 `solid` | Solid bodies whose class is steam world, steam body or steam lump. |
| `steam-m` | 344 | 2 017 `steam` | Bodies in `steam` that go round a star, brown dwarf or remnant under 3900 K, themselves or with their planet. |
| `steam-k` | 357 | 2 017 `steam` | Bodies in `steam` that go round a star, brown dwarf or remnant from 3900 to 5300 K, themselves or with their planet. |
| `steam-g` | 208 | 2 017 `steam` | Bodies in `steam` that go round a star, brown dwarf or remnant from 5300 to 6000 K, themselves or with their planet. |
| `steam-f` | 463 | 2 017 `steam` | Bodies in `steam` that go round a star, brown dwarf or remnant from 6000 to 7500 K, themselves or with their planet. |
| `steam-hotter` | 645 | 2 017 `steam` | Bodies in `steam` that go round a star, brown dwarf or remnant of 7500 K or more, themselves or with their planet. |
| `steam-bar` | 1 975 | 2 017 `steam` | Bodies in `steam` under more than 1 bar of air. |
| `steam-mantle` | 176 | 1 975 `steam-bar` | Those within 1 K of the ground over a mantle of 2000 K (`rockHeatAt`) at the pressure of their air. |
| `steam-unwalked` | 1 256 | 1 975 `steam-bar` | Those whose climate is not followed through a past. |
| `veiled` | 1 142 | 40 867 `solid` | Solid bodies under more than 10 atmospheres of air whose class is named by the gas that leads it by mass, or is veiled world. |
| `lava` | 119 | 40 867 `solid` | Solid bodies whose class is lava world, lava body or lava lump. |
| `ice` | 29 474 | 40 867 `solid` | Solid bodies whose class is ice world, ice body or ice lump. |
| `desert` | 220 | 40 867 `solid` | Solid bodies whose class is desert world, desert body or desert lump. |
| `barren` | 5 790 | 40 867 `solid` | Solid bodies whose class is barren world, barren body or barren lump. |
| `molten-some` | 1 960 | 40 867 `solid` | Solid bodies with some of their ground molten (`moltenOf` over 0). |
| `molten-half` | 1 793 | 40 867 `solid` | Solid bodies with half of their ground molten or more. |
| `oxygen-0.2` | 351 | 40 867 `solid` | Solid bodies under more than 0.2 bar of oxygen. |
| `oxygen-1` | 338 | 40 867 `solid` | Solid bodies under more than 1 bar of oxygen. |
| `oxygen-10` | 310 | 40 867 `solid` | Solid bodies under more than 10 bar of oxygen. |
| `oxygen-100` | 274 | 40 867 `solid` | Solid bodies under more than 100 bar of oxygen. |
| `oxygen-1000` | 179 | 40 867 `solid` | Solid bodies under more than 1000 bar of oxygen. |
| `oxygen-10000` | 25 | 40 867 `solid` | Solid bodies under more than 10000 bar of oxygen. |
| `oxygen-0.2-sea` | 6 | 351 `oxygen-0.2` | Those that are in `sea`. |
| `methane-1` | 1 108 | 40 867 `solid` | Solid bodies whose rock gave gas that reduces, holding more than 1 in a million of methane by mole, from their rock and the life in it. |
| `methane-10` | 944 | 40 867 `solid` | Solid bodies whose rock gave gas that reduces, holding more than 10 in a million of methane by mole, from their rock and the life in it. |
| `dioxide-0.1` | 1 633 | 40 867 `solid` | Solid bodies under more than 0.1 bar of carbon dioxide. |
| `capped` | 459 | 40 867 `solid` | Solid bodies whose cap of carbon dioxide covers the coldest tenth of them (`CAPPED`) over a cage of clathrate, so what it cannot hold there sinks. |
| `thin` | 32 027 | 40 867 `solid` | Solid bodies under less than 10 mbar of air. |
| `thin-100m` | 26 873 | 32 027 `thin` | Those with more than 100 m of water outside their rock, laid over them as ice of 917 kg/m³. |
| `thin-100m-iced` | 26 033 | 26 873 `thin-100m` | Those of them with ice over 0.95 of their face or more. |
| `thin-100m-warm` | 25 | 26 873 `thin-100m` | Those of them whose warmest band is over 273.15 K in the mean of the year. |
| `thin-1km` | 26 424 | 32 027 `thin` | Those with more than 1 km of water outside their rock, laid over them as ice of 917 kg/m³. |
| `thin-1km-iced` | 25 963 | 26 424 `thin-1km` | Those of them with ice over 0.95 of their face or more. |
| `thin-1km-warm` | 13 | 26 424 `thin-1km` | Those of them whose warmest band is over 273.15 K in the mean of the year. |
| `thin-10km` | 24 691 | 32 027 `thin` | Those with more than 10 km of water outside their rock, laid over them as ice of 917 kg/m³. |
| `thin-10km-iced` | 24 674 | 24 691 `thin-10km` | Those of them with ice over 0.95 of their face or more. |
| `thin-10km-warm` | 1 | 24 691 `thin-10km` | Those of them whose warmest band is over 273.15 K in the mean of the year. |
| `walked` | 7 160 | 40 867 `solid` | Solid bodies whose climate is followed through a past of one step or more; that of the others is found at the age read alone. |
| `zone` | 401 | 40 867 `solid` | Solid bodies of 0.1 to 10 Earths with 10^-5 of their mass or more as water outside their rock, between the runaway greenhouse for their mass and the maximum greenhouse of Kopparapu and others (2014) of a star on the main sequence of 2600 to 7200 K. |
| `zone-open` | 91 | 401 `zone` | Those with 10 mbar of air or more and open water, below 330 K. |
| `zone-hot` | 75 | 401 `zone` | Those with 10 mbar of air or more at 330 K or more. |
| `zone-cycling` | 4 | 401 `zone` | Those with 10 mbar of air or more and no open water, below 330 K, whose last step of the past takes turns between frozen and open. |
| `zone-frozen` | 50 | 401 `zone` | Those with 10 mbar of air or more and no open water, below 330 K, that do not cycle. |
| `zone-thin` | 181 | 401 `zone` | Those under less than 10 mbar of air. |
| `braked` | 3 857 | 40 867 `solid` | Solid bodies that circle a star, brown dwarf or remnant and whose spin it has braked to a whole or half number of turns an orbit. |
| `braked-1` | 3 821 | 3 857 `braked` | Those that turn once an orbit. |
| `braked-3:2` | 32 | 3 857 `braked` | Those that turn three times in two orbits. |
| `living` | 697 | 40 867 `solid` | Solid bodies alive at their age. |
| `living-m` | 434 | 697 `living` | Bodies in `living` that go round a star, brown dwarf or remnant under 3900 K, themselves or with their planet. |
| `living-k` | 103 | 697 `living` | Bodies in `living` that go round a star, brown dwarf or remnant from 3900 to 5300 K, themselves or with their planet. |
| `living-g` | 26 | 697 `living` | Bodies in `living` that go round a star, brown dwarf or remnant from 5300 to 6000 K, themselves or with their planet. |
| `living-f` | 39 | 697 `living` | Bodies in `living` that go round a star, brown dwarf or remnant from 6000 to 7500 K, themselves or with their planet. |
| `living-hotter` | 95 | 697 `living` | Bodies in `living` that go round a star, brown dwarf or remnant of 7500 K or more, themselves or with their planet. |
| `living-methane-10` | 371 | 697 `living` | Those holding more than 10 in a million of methane by mole. |
| `living-methane-100` | 346 | 697 `living` | Those holding more than 100 in a million of methane by mole, the least of the Archean. |
| `living-haze-due` | 233 | 346 `living-methane-100` | Those whose methane is at least a tenth of their carbon dioxide by mole, where haze would form; haze is not made. |
| `living-oxygen` | 0 | 697 `living` | Those whose oxygen is over 10^-5 of the Earth's now, 0.2095 by mole, from life or not. |
| `living-oxygenic` | 19 | 697 `living` | Those whose life makes oxygen at their age. |
| `living-oxygenic-risen` | 0 | 19 `living-oxygenic` | Those whose oxygen is over 10^-5 of the Earth's now. |
| `living-ever` | 1 198 | 40 867 `solid` | Solid bodies in which life began at least once. |
| `living-again` | 579 | 1 198 `living-ever` | Those in which it began again after an end. |
| `living-ended-dry` | 309 | 1 198 `living-ever` | Those not alive at their age whose life last ended as their sea dried away. |
| `living-ended-hot` | 83 | 1 198 `living-ever` | Those not alive at their age whose life last ended as their coldest band passed 395 K. |
| `window` | 2 726 | 40 867 `solid` | Solid bodies whose window to life was ever open, by the surface or by vents. |
| `window-surface` | 0 | 2 726 `window` | Those open by the surface alone. |
| `window-vents` | 2 682 | 2 726 `window` | Those open by vents alone. |
| `window-both` | 44 | 2 726 `window` | Those open by both, at one time or another. |
| `habitable-lifeless` | 337 | 40 867 `solid` | Solid bodies with a billion years or more open to life under 395 K in which life never began. |
| `stars` | 1 985 | 44 556 `bodies` | Bodies born as stars of 0.075 Suns or more, remnants among them. |
| `stars-poor` | 433 | 1 985 `stars` | Those with [Fe/H] under −0.2, the iron of the cloud of their system. |
| `stars-rich` | 210 | 1 985 `stars` | Those with [Fe/H] of +0.2 or more. |
| `stars-white` | 121 | 1 985 `stars` | Those whose class is white dwarf. |
| `stars-giant` | 31 | 1 985 `stars` | Those whose class is a giant of any shade, supergiants and subgiants not among them. |
| `stars-subgiant` | 13 | 1 985 `stars` | Those whose class is a subgiant of any shade. |
| `stars-prime` | 1 702 | 1 985 `stars` | Those in their prime, on the main sequence. |
| `suns` | 237 | 1 702 `stars-prime` | Those of 0.8 to 1.25 Suns. |
| `suns-giant` | 3 | 237 `suns` | Those with a body of M sin i under 13 Jupiters inside 2.5 AU that moves them by more than 20 m/s along the sight. |
| `suns-hot` | 0 | 237 `suns` | Those with a body of M sin i from 0.1 to 13 Jupiters on an orbit shorter than 10 days. |
| `suns-poor` | 124 | 237 `suns` | Those with [Fe/H] from −0.5 to 0. |
| `suns-rich` | 20 | 237 `suns` | Those with [Fe/H] from +0.25 to +0.5. |
| `suns-fischer` | 2 | 237 `suns` | Those with a body of M sin i under 13 Jupiters on an orbit shorter than 4 years that moves them by more than 30 m/s along the sight. |
| `suns-fischer-poor` | 0 | 2 `suns-fischer` | Those with [Fe/H] from −0.5 to 0. |
| `suns-fischer-rich` | 0 | 2 `suns-fischer` | Those with [Fe/H] from +0.25 to +0.5. |
| `stars-light` | 568 | 1 702 `stars-prime` | Those of 0.2 to 0.6 Suns. |
| `stars-light-giant` | 2 | 568 `stars-light` | Those with a body of M sin i under 13 Jupiters inside 2.5 AU that moves them by more than 20 m/s along the sight. |
| `stars-heavy` | 6 | 1 985 `stars` | Those of 1.3 to 2.0 Suns whose class is a subgiant. |
| `stars-heavy-giant` | 0 | 6 `stars-heavy` | Those with a body of M sin i under 13 Jupiters inside 2.5 AU that moves them by more than 20 m/s along the sight. |
| `stars-surveyed` | 924 | 1 702 `stars-prime` | Those of 0.2 to 5 Suns with no other star giving a hundredth of their light or more 0.02 to 3 arcseconds from them on the sky at 45.2 parsecs. |
| `stars-surveyed-weighed` | 2425.1 | 924 `stars-surveyed` | Those weighed each by their mass over 1.75 Suns to the power −0.85, as equation 7 of Nielsen and others (2019) weighs brown dwarfs by the mass of their star. |
| `stars-imaging` | 175 | 924 `stars-surveyed` | Those of 1.5 to 5 Suns. |
| `stars-m` | 540 | 1 702 `stars-prime` | Those of 0.1 to 0.64 Suns whose every other star leaves an orbit of 30 AU round them stable by Holman and Wiegert (1999) at a stretch of 0.5. |
| `stars-m-light` | 421 | 540 `stars-m` | Those of 0.41 Suns or less. |
| `stars-m-light-giant` | 13 | 421 `stars-m-light` | Those with a planet of 1 to 13 Jupiters inside 20 AU. |
| `stars-m-heavy` | 119 | 540 `stars-m` | Those of over 0.41 Suns. |
| `stars-m-heavy-giant` | 23 | 119 `stars-m-heavy` | Those with a planet of 1 to 13 Jupiters inside 20 AU. |
| `stars-low` | 1 016 | 1 702 `stars-prime` | Those of 0.088 to 0.71 Suns. |
| `stars-low-hot` | 0 | 1 016 `stars-low` | Those with a planet of 0.6 to 2 Jupiter radii on an orbit of 1 to 10 days. |
| `fgk` | 368 | 1 702 `stars-prime` | Those from 3900 to 7500 K with no other star giving three quarters of their light or more. |
| `hab` | 245 | 1 702 `stars-prime` | Those from 4800 to 6300 K. |
| `hab-alone` | 87 | 245 `hab` | Those with no other star. |
| `lenses` | 821 | 1 702 `stars-prime` | Those of 0.1 to 1.1 Suns with no body of 0.03 of their mass or more, or that they are 0.03 of, at a separation on the sky of 0.1 to 10 times 8.1 AU times their mass in Suns. |
| `planets` | 25 579 | 44 556 `bodies` | Bodies with iron, rock or ice in them under 13 Jupiters that circle a star, brown dwarf or remnant. |
| `imaged` | 11 | 25 579 `planets` | Planets of 5 to 13 Jupiters from 10 to 100 AU around a star in `stars-imaging`, each counted. |
| `dwarfs` | 18 | 44 556 `bodies` | Bodies of 13 to 80 Jupiters from 10 to 100 AU around a star in `stars-surveyed`, born as a star or in the disk, each counted. |
| `giants` | 328 | 44 556 `bodies` | Bodies but stars of 0.075 Suns or more around a star, brown dwarf or remnant, of M sin i from 30 to 6000 Earths. |
| `giants-near` | 97 | 328 `giants` | Those within 5 AU. |
| `giants-stretch-0` | 88 | 97 `giants-near` | Those with a stretch from 0 to 0.1. |
| `giants-stretch-0.1` | 3 | 97 `giants-near` | Those with a stretch from 0.1 to 0.3. |
| `giants-stretch-0.3` | 3 | 97 `giants-near` | Those with a stretch from 0.3 to 0.5. |
| `giants-stretch-0.5` | 3 | 97 `giants-near` | Those with a stretch from 0.5 to 1. |
| `giants-sun` | 59 | 328 `giants` | Those that circle a star in `suns`. |
| `giants-sun-0.03` | 0 | 59 `giants-sun` | Those from 0.03 to 0.105 AU. |
| `giants-sun-0.1` | 4 | 59 `giants-sun` | Those from 0.105 to 0.37 AU. |
| `giants-sun-0.4` | 1 | 59 `giants-sun` | Those from 0.37 to 1.3 AU. |
| `giants-sun-1.3` | 12 | 59 `giants-sun` | Those from 1.3 to 4.6 AU. |
| `giants-sun-4.6` | 27 | 59 `giants-sun` | Those from 4.6 to 16 AU. |
| `giants-sun-16` | 11 | 59 `giants-sun` | Those from 16 to 30 AU. |
| `small-fgk` | 738 | 25 579 `planets` | Planets of 1 to 4 Earth radii on orbits of 0.5 to 128 days around a star in `fgk`. |
| `small-fgk-1-0.5` | 300 | 738 `small-fgk` | Those of 1 to 2 Earth radii on orbits of 0.5 to 8 days. |
| `small-fgk-1-8` | 205 | 738 `small-fgk` | Those of 1 to 2 Earth radii on orbits of 8 to 32 days. |
| `small-fgk-1-32` | 103 | 738 `small-fgk` | Those of 1 to 2 Earth radii on orbits of 32 to 128 days. |
| `small-fgk-2-0.5` | 62 | 738 `small-fgk` | Those of 2 to 4 Earth radii on orbits of 0.5 to 8 days. |
| `small-fgk-2-8` | 52 | 738 `small-fgk` | Those of 2 to 4 Earth radii on orbits of 8 to 32 days. |
| `small-fgk-2-32` | 16 | 738 `small-fgk` | Those of 2 to 4 Earth radii on orbits of 32 to 128 days. |
| `hab-zone` | 72 | 25 579 `planets` | Planets of 0.5 to 1.5 Earth radii around a star in `hab` whose light at their half-axis lies between the runaway greenhouse of an Earth and the maximum greenhouse of Kopparapu and others (2014). |
| `hab-zone-alone` | 34 | 72 `hab-zone` | Those whose star has no other star. |
| `lenses-cold` | 186 | 25 579 `planets` | Planets around a star in `lenses` of 5·10^-5 to 0.03 of its mass whose separation on the sky over 8.1 AU times its mass in Suns, the separation of Suzuki and others (2016), is from 0.3 to 5. |
| `pairs` | 1 392 | 25 579 `planets` | Planets of 1 Earth radius or more on orbits shorter than 100 days with another such planet next inside them around their star: each pair counted by its outer planet. |
| `pairs-hill-10` | 199 | 1 392 `pairs` | Those whose orbits lie under 10 mutual Hill radii apart. |
| `pairs-hill-20` | 616 | 1 392 `pairs` | Those whose orbits lie 10 to 20 mutual Hill radii apart. |
| `pairs-hill-wide` | 577 | 1 392 `pairs` | Those whose orbits lie 20 or more mutual Hill radii apart. |
| `pairs-like` | 958 | 1 392 `pairs` | Those whose outer planet is under 1.14 times as wide as the inner one. |
| `pairs-larger` | 725 | 1 392 `pairs` | Those whose outer planet is the larger. |
| `inner-many` | 1 951 | 25 579 `planets` | Planets of 1 Earth radius or more on orbits shorter than 100 days with another such planet around their star. |
| `inner-many-round` | 1 813 | 1 951 `inner-many` | Those with a stretch under 0.05. |
| `inner-many-stretched` | 49 | 1 951 `inner-many` | Those with a stretch of 0.1 or more. |
| `rocky` | 373 | 25 579 `planets` | Planets of 0.5 to 10 Earths under 2 Earth radii with no gas from the disk and under 0.05 of ice around a star in its prime of 4500 to 6500 K. |
| `rocky-poor` | 0 | 373 `rocky` | Those whose iron is under 0.25 of their iron and rock. |
| `rocky-rich` | 0 | 373 `rocky` | Those whose iron is of 0.40 or more of their iron and rock. |
| `rocky-below` | 0 | 373 `rocky` | Those whose iron share is under that of the solids of their cloud by more than 0.05 inside the sulfur line. |
| `rocky-own` | 368 | 373 `rocky` | Those whose iron share is within 0.05 of that of the solids of their cloud inside the sulfur line. |
| `rocky-above` | 5 | 373 `rocky` | Those whose iron share is over that of the solids of their cloud by 0.05 or more inside the sulfur line. |
| `young-3` | 36 | 1 985 `stars` | Stars of 0.13 Suns or more read at under 3 million years. |
| `young-3-gas` | 20 | 36 `young-3` | Those with a disk that holds gas and dust and reaches in to where dust is 900 K or hotter, the square of 1500 K over 900 K times the edge where it is 1500 K. |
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
| 0.1 to 0.18 | 202 | 13 |
| 0.18 to 0.32 | 204 | 48 |
| 0.32 to 0.56 | 186 | 70 |
| 0.56 to 0.8 | 118 | 63 |
| 0.8 to 1 | 70 | 45 |
| 1 to 1.25 | 89 | 51 |
| 1.25 to 1.6 | 97 | 66 |
| 1.6 to 2 | 72 | 52 |

S_bin as Moe and Kratter (2021) define it: the share of hosts with a companion of at least 0.075 Suns in a range over that share of the stars of their masses, each bin of mass weighed by its hosts, with the Poisson error of the hosts. Within 32 AU the range is of the half-axis, as radial velocities find it; from 32 to 320 AU of the separation on the sky, as imaging finds it, and of companions in their prime only. Beside it the measured S_bin.

| Range (AU) | By | Stars with one | Hosts with one | Hosts with one if as the stars | S_bin | Measured |
| --- | --- | ---: | ---: | ---: | ---: | --- |
| 0 to 1 | half-axis | 60 | 0 | 27.86 | 0.00 ± 0.04 | 0, their model |
| 1 to 3.2 | half-axis | 46 | 0 | 19.21 | 0.00 ± 0.05 | under 0.07 |
| 3.2 to 10 | half-axis | 52 | 4 | 22.40 | 0.18 ± 0.09 | 0.14 (0.06 to 0.25) |
| 10 to 32 | half-axis | 51 | 9 | 21.60 | 0.42 ± 0.14 | 0.29 (0.19 to 0.48) |
| 32 to 100 | sky | 32 | 12 | 18.17 | 0.66 ± 0.19 | 0.62 (0.39 to 0.85) |
| 100 to 320 | sky | 30 | 20 | 17.51 | 1.14 ± 0.26 | 0.87 (0.65 to 1.09) |

Tracks: the planets in gas under 0.3 Jupiters, whose heat from inside is read from the table of tracks of cooling (`GAS_COOLINGS` in `src/coolings.ts`), and those of them past where it was made. Each of these reads the value the table has at its edge.

| Planets | Number |
| --- | ---: |
| read from the table | 1 213 |
| lighter than its lightest | 0 |
| next to a share of gas at which the full track finds no width | 0 |

Flaws: solid bodies whose parts disagree with each other by `flawsOf`, the flaws `pnpm consistency` finds, in each system above at its own age and in the first 1 000 made again at 0.03 billion years. A flaw fails the census, naming its seed, body and flaw, and no sheet is written, so each count of flawed bodies here is 0.

| Read at | Systems | Solid bodies | Flawed |
| --- | ---: | ---: | ---: |
| its own age | 1 500 | 40 867 | 0 |
| 0.03 billion years | 1 000 | 23 748 | 0 |

Detail: the solid bodies of the first 200 systems, each made again at details 2 and 4 right after detail 1, its answer at each read by the name of the body (issue #45). An answer that hangs on the length of a step is a fault of the model.

| Row | Number | Of | What is counted |
| --- | ---: | ---: | --- |
| `detail-bodies` | 5 026 |  | Solid bodies found by their name in their system at detail 1 and at 2. |
| `detail-lone` | 0 |  | Solid bodies found at detail 1 or at 2 but not at both. |
| `detail-heat` | 44 | 5 026 `detail-bodies` | Those whose heat differs by more than 5 K between detail 1 and 2. |
| `detail-class` | 5 | 5 026 `detail-bodies` | Those of another class at detail 2 than at 1. |
| `detail-life` | 2 | 5 026 `detail-bodies` | Those that hold life at detail 1 or at 2 but not at both. |
| `detail-oxygen` | 1 | 5 026 `detail-bodies` | Those whose oxygen differs by more than a factor of 2 between detail 1 and 2, less than 0.01 bar counting as that. |
| `detail-unsettled` | 28 | 5 026 `detail-bodies` | Those whose heat at detail 4 is more than 5 K from that at 2 and further from it than 0.5 of the gap between 1 and 2, or whose class at 4 is not that at 2, or that are not found at 4. |

Turns: the past each solid body of the first 200 systems keeps (`vent.past`), at each detail above, read step by step (issue #530). A body counts once in a row. Those of the turned rows and of the spikes for another cause are named below with the steps that put them there, the first shown with its neighbours. `docs/held.json` in `packages/nature` holds the counts of turns, of spikes for another cause and of issue #45 above; a count over the one held fails the census.

| Row | Number | What is counted |
| --- | ---: | --- |
| `detail-turned-1` | 3 | Bodies whose state of a step, laid, frozen through, flooded or open, differs from both its neighbours at two steps in a row, at detail 1. |
| `detail-spiked-other-1` | 87 | Bodies with a step after 10 million years more than 10 K from both its neighbours the same way, for another cause, at detail 1. |
| `detail-spiked-star-1` | 85 | Bodies with a step after 10 million years more than 10 K from both its neighbours the same way, where the light of the step stands more than a tenth from a neighbour's, at detail 1. |
| `detail-spiked-impact-1` | 5 | Bodies with a step after 10 million years more than 10 K from both its neighbours the same way, on the step where its record of impacts begins, at detail 1. |
| `detail-turned-2` | 2 | Bodies whose state of a step, laid, frozen through, flooded or open, differs from both its neighbours at two steps in a row, at detail 2. |
| `detail-spiked-other-2` | 85 | Bodies with a step after 10 million years more than 10 K from both its neighbours the same way, for another cause, at detail 2. |
| `detail-spiked-star-2` | 62 | Bodies with a step after 10 million years more than 10 K from both its neighbours the same way, where the light of the step stands more than a tenth from a neighbour's, at detail 2. |
| `detail-spiked-impact-2` | 8 | Bodies with a step after 10 million years more than 10 K from both its neighbours the same way, on the step where its record of impacts begins, at detail 2. |
| `detail-turned-4` | 3 | Bodies whose state of a step, laid, frozen through, flooded or open, differs from both its neighbours at two steps in a row, at detail 4. |
| `detail-spiked-other-4` | 71 | Bodies with a step after 10 million years more than 10 K from both its neighbours the same way, for another cause, at detail 4. |
| `detail-spiked-star-4` | 51 | Bodies with a step after 10 million years more than 10 K from both its neighbours the same way, where the light of the step stands more than a tenth from a neighbour's, at detail 4. |
| `detail-spiked-impact-4` | 10 | Bodies with a step after 10 million years more than 10 K from both its neighbours the same way, on the step where its record of impacts begins, at detail 4. |

- `detail-turned-1`: seed 59 Hadox, barren world: 20 from 376 Myr, laid+through+flooded / bare / laid+through+flooded / bare
- `detail-turned-1`: seed 108 Mol, desert world: 1 from 172 Myr, laid+flooded / laid+flooded+open / turning / laid+flooded+open
- `detail-turned-1`: seed 108 Oltum, desert world: 1 from 562 Myr, laid+flooded / turning / laid+flooded / laid+flooded+open
- `detail-spiked-other-1`: seed 5 Haveis, ice world: 1 from 27.8 Myr, 133 / 144 / 122 K
- `detail-spiked-other-1`: seed 29 Tamion, snowball world: 1 from 22.8 Myr, 600 / 348 / 365 K
- `detail-spiked-other-1`: seed 32 Momis, oxygen world: 1 from 395 Myr, 904 / 845 / 879 K
- `detail-spiked-other-1`: seed 32 Zedois, ocean world: 2 from 145 Myr, 304 / 285 / 302 K
- `detail-spiked-other-1`: seed 32 Zedon, barren world: 1 from 562 Myr, 1308 / 1482 / 1319 K
- `detail-spiked-other-1`: seed 34 Tadom, lava world: 4 from 14.2 Myr, 1742 / 1794 / 568 K
- `detail-spiked-other-1`: seed 43 Novea, barren world: 1 from 74.1 Myr, 2292 / 623 / 639 K
- `detail-spiked-other-1`: seed 43 Talith, barren world: 1 from 22.1 Myr, 2346 / 707 / 730 K
- `detail-spiked-other-1`: seed 44 Keveon, snowball world: 1 from 186 Myr, 1618 / 46 / 57 K
- `detail-spiked-other-1`: seed 54 Zetuon, snowball world: 1 from 81.1 Myr, 267 / 385 / 264 K
- `detail-spiked-other-1`: seed 55 Ketuis, ice world: 1 from 100 Myr, 49 / 73 / 55 K
- `detail-spiked-other-1`: seed 55 Ridoa, snowball world: 1 from 39.1 Myr, 1953 / 73 / 86 K
- `detail-spiked-other-1`: seed 55 Vilim, snowball world: 1 from 550 Myr, 1588 / 27 / 48 K
- `detail-spiked-other-1`: seed 55 Vilir, ice world: 1 from 549 Myr, 34 / 62 / 44 K
- `detail-spiked-other-1`: seed 55 Vishax, snowball world: 2 from 871 Myr, 1546 / 44 / 68 K
- `detail-spiked-other-1`: seed 59 Hadox, barren world: 25 from 376 Myr, 143 / 159 / 143 K
- `detail-spiked-other-1`: seed 59 Oldos, frozen sea world: 1 from 598 Myr, 156 / 174 / 156 K
- `detail-spiked-other-1`: seed 60 Keveth, oxygen world: 3 from 216 Myr, 322 / 297 / 328 K
- `detail-spiked-other-1`: seed 69 Eltuon, lava world: 2 from 17.8 Myr, 1044 / 1068 / 883 K
- `detail-spiked-other-1`: seed 69 Taveis, snowball world: 2 from 899 Myr, 1532 / 77 / 95 K
- `detail-spiked-other-1`: seed 80 Hadois, oxygen world: 1 from 562 Myr, 844 / 833 / 848 K
- `detail-spiked-other-1`: seed 80 Noveth, barren world: 1 from 23.7 Myr, 1101 / 529 / 541 K
- `detail-spiked-other-1`: seed 80 Olrar, barren world: 1 from 23.7 Myr, 1631 / 1650 / 1412 K
- `detail-spiked-other-1`: seed 80 Olvem, barren world: 1 from 23.7 Myr, 1673 / 1685 / 1429 K
- `detail-spiked-other-1`: seed 80 Riral, barren world: 1 from 30.1 Myr, 1615 / 1630 / 1582 K
- `detail-spiked-other-1`: seed 80 Riveth, ice world: 1 from 70.6 Myr, 94 / 109 / 98 K
- `detail-spiked-other-1`: seed 80 Suram, ice world: 1 from 95.6 Myr, 93 / 107 / 95 K
- `detail-spiked-other-1`: seed 80 Vishaa, barren world: 1 from 19.6 Myr, 1705 / 1716 / 1493 K
- `detail-spiked-other-1`: seed 80 Zeven, barren world: 1 from 15.5 Myr, 674 / 684 / 411 K
- `detail-spiked-other-1`: seed 83 Nois, barren world: 1 from 35.8 Myr, 1956 / 425 / 439 K
- `detail-spiked-other-1`: seed 92 Hadox, ocean world: 1 from 65.5 Myr, 195 / 309 / 294 K
- `detail-spiked-other-1`: seed 92 Halir, ocean world: 1 from 75.0 Myr, 193 / 303 / 220 K
- `detail-spiked-other-1`: seed 92 Hanoth, carbon dioxide world: 2 from 272 Myr, 396 / 407 / 392 K
- `detail-spiked-other-1`: seed 92 Mon, living world: 1 from 422 Myr, 344 / 326 / 344 K
- `detail-spiked-other-1`: seed 92 Nolim, living world: 1 from 47.4 Myr, 198 / 302 / 283 K
- `detail-spiked-other-1`: seed 92 Nomiis, ocean world: 1 from 65.1 Myr, 188 / 263 / 225 K
- `detail-spiked-other-1`: seed 92 Olran, frozen sea world: 1 from 500 Myr, 284 / 296 / 283 K
- `detail-spiked-other-1`: seed 92 Oltuon, lava world: 4 from 13.3 Myr, 1301 / 1378 / 1367 K
- `detail-spiked-other-1`: seed 92 Olvea, ocean world: 1 from 39.3 Myr, 190 / 270 / 209 K
- `detail-spiked-other-1`: seed 92 Sul, steam world: 1 from 133 Myr, 490 / 397 / 410 K
- `detail-spiked-other-1`: seed 95 Olon, oxygen world: 2 from 1568 Myr, 1078 / 917 / 931 K
- `detail-spiked-other-1`: seed 99 Noven, barren world: 1 from 95.7 Myr, 1767 / 389 / 401 K
- `detail-spiked-other-1`: seed 107 Tatum, barren world: 1 from 23.7 Myr, 744 / 715 / 742 K
- `detail-spiked-other-1`: seed 108 Elnox, carbon dioxide world: 1 from 235 Myr, 807 / 791 / 805 K
- `detail-spiked-other-1`: seed 108 Elshar, desert world: 1 from 317 Myr, 572 / 561 / 574 K
- `detail-spiked-other-1`: seed 108 Elx, desert world: 5 from 101 Myr, 316 / 327 / 315 K
- `detail-spiked-other-1`: seed 108 Modois, barren world: 1 from 152 Myr, 414 / 288 / 333 K
- `detail-spiked-other-1`: seed 108 Mol, desert world: 2 from 772 Myr, 315 / 282 / 327 K
- `detail-spiked-other-1`: seed 108 Monoth, barren world: 2 from 57.4 Myr, 299 / 288 / 299 K
- `detail-spiked-other-1`: seed 108 Moshar, carbon dioxide world: 3 from 486 Myr, 350 / 366 / 350 K
- `detail-spiked-other-1`: seed 108 Norath, barren world: 2 from 227 Myr, 414 / 285 / 366 K
- `detail-spiked-other-1`: seed 108 Oldos, desert world: 2 from 204 Myr, 245 / 326 / 312 K
- `detail-spiked-other-1`: seed 108 Olmia, desert world: 1 from 188 Myr, 707 / 722 / 706 K
- `detail-spiked-other-1`: seed 108 Oltum, desert world: 1 from 800 Myr, 356 / 371 / 338 K
- `detail-spiked-other-1`: seed 108 Sumis, barren world: 1 from 64.6 Myr, 408 / 294 / 392 K
- `detail-spiked-other-1`: seed 108 Sushal, carbon dioxide world: 1 from 211 Myr, 411 / 392 / 407 K
- `detail-spiked-other-1`: seed 108 Vidos, carbon dioxide world: 3 from 712 Myr, 310 / 328 / 315 K
- `detail-spiked-other-1`: seed 108 Vil, desert world: 4 from 427 Myr, 394 / 408 / 394 K
- `detail-spiked-other-1`: seed 108 Zeliis, carbon dioxide world: 2 from 799 Myr, 327 / 646 / 421 K
- `detail-spiked-other-1`: seed 114 Oltul, barren world: 2 from 422 Myr, 1534 / 1479 / 1565 K
- `detail-spiked-other-1`: seed 114 Suvea, oxygen world: 2 from 2093 Myr, 721 / 670 / 815 K
- `detail-spiked-other-1`: seed 115 Hamion, ocean world: 1 from 76.6 Myr, 199 / 348 / 318 K
- `detail-spiked-other-1`: seed 115 Haveth, living world: 1 from 43.9 Myr, 215 / 327 / 306 K
- `detail-spiked-other-1`: seed 121 Elven, ice world: 1 from 27.2 Myr, 99 / 119 / 107 K
- `detail-spiked-other-1`: seed 121 Hador, ice world: 1 from 18.6 Myr, 120 / 136 / 122 K
- `detail-spiked-other-1`: seed 121 Kelia, ice world: 1 from 17.2 Myr, 123 / 146 / 130 K
- `detail-spiked-other-1`: seed 122 Ardor, barren world: 1 from 61.4 Myr, 1101 / 1112 / 1100 K
- `detail-spiked-other-1`: seed 122 Motuis, lava world: 1 from 42.2 Myr, 2929 / 2943 / 941 K
- `detail-spiked-other-1`: seed 122 Tanom, barren world: 1 from 61.4 Myr, 1123 / 1135 / 1116 K
- `detail-spiked-other-1`: seed 140 Rilim, barren world: 1 from 16.7 Myr, 1550 / 385 / 397 K
- `detail-spiked-other-1`: seed 142 Kenox, oxygen world: 1 from 2371 Myr, 1741 / 1643 / 1659 K
- `detail-spiked-other-1`: seed 151 Zenoon, snowball world: 1 from 1982 Myr, 519 / 646 / 276 K
- `detail-spiked-other-1`: seed 152 Rishaa, barren world: 1 from 30.9 Myr, 410 / 302 / 344 K
- `detail-spiked-other-1`: seed 167 Tadom, barren world: 1 from 1000 Myr, 1917 / 1933 / 1767 K
- `detail-spiked-other-1`: seed 171 Zedox, lava world: 1 from 562 Myr, 2334 / 1575 / 1590 K
- `detail-spiked-other-1`: seed 175 Ria, oxygen world: 1 from 133 Myr, 1706 / 1724 / 1705 K
- `detail-spiked-other-1`: seed 175 Tamiis, oxygen world: 1 from 1334 Myr, 933 / 819 / 839 K
- `detail-spiked-other-1`: seed 175 Zelix, barren world: 1 from 30.3 Myr, 2038 / 551 / 571 K
- `detail-spiked-other-1`: seed 181 Haver, lava world: 2 from 273 Myr, 1162 / 1177 / 1008 K
- `detail-spiked-other-1`: seed 181 Kelion, lava world: 2 from 652 Myr, 1150 / 1161 / 1045 K
- `detail-spiked-other-1`: seed 181 Talith, carbon dioxide world: 1 from 237 Myr, 905 / 789 / 816 K
- `detail-spiked-other-1`: seed 182 Rilim, barren world: 1 from 715 Myr, 1795 / 1872 / 392 K
- `detail-spiked-other-1`: seed 198 Kemim, ocean world: 1 from 95.2 Myr, 235 / 341 / 317 K
- `detail-spiked-other-1`: seed 198 Sutua, ocean world: 1 from 104 Myr, 294 / 308 / 294 K
- `detail-spiked-other-1`: seed 198 Tatux, desert world: 1 from 100 Myr, 843 / 418 / 457 K
- `detail-spiked-other-1`: seed 198 Zedos, barren world: 2 from 109 Myr, 537 / 558 / 542 K
- `detail-spiked-other-1`: seed 198 Zeshan, living world: 1 from 10.0 Myr, 189 / 242 / 191 K
- `detail-turned-2`: seed 59 Hadox, barren world: 35 from 370 Myr, laid+through+flooded / bare / laid+through+flooded / bare
- `detail-turned-2`: seed 59 Oldos, frozen sea world: 5 from 651 Myr, laid+through+flooded / bare / laid+through+flooded / bare
- `detail-spiked-other-2`: seed 6 Oldom, barren world: 1 from 152 Myr, 1359 / 237 / 247 K
- `detail-spiked-other-2`: seed 11 Monon, ice world: 1 from 23.7 Myr, 139 / 123 / 134 K
- `detail-spiked-other-2`: seed 12 Sushar, oxygen world: 1 from 3652 Myr, 739 / 864 / 843 K
- `detail-spiked-other-2`: seed 14 Rirais, barren world: 1 from 42.2 Myr, 755 / 742 / 757 K
- `detail-spiked-other-2`: seed 29 Tamion, snowball world: 2 from 22.8 Myr, 600 / 347 / 365 K
- `detail-spiked-other-2`: seed 32 Momis, oxygen world: 1 from 487 Myr, 867 / 910 / 884 K
- `detail-spiked-other-2`: seed 32 Zedois, ocean world: 2 from 145 Myr, 307 / 285 / 317 K
- `detail-spiked-other-2`: seed 32 Zedon, barren world: 1 from 562 Myr, 1307 / 1483 / 1407 K
- `detail-spiked-other-2`: seed 34 Tadom, lava world: 4 from 11.5 Myr, 1664 / 1637 / 1670 K
- `detail-spiked-other-2`: seed 35 Vilil, oxygen world: 1 from 2054 Myr, 629 / 528 / 708 K
- `detail-spiked-other-2`: seed 43 Novea, barren world: 1 from 75.0 Myr, 2181 / 623 / 633 K
- `detail-spiked-other-2`: seed 43 Talith, barren world: 2 from 20.5 Myr, 2333 / 2395 / 2300 K
- `detail-spiked-other-2`: seed 44 Keveon, snowball world: 1 from 186 Myr, 1618 / 46 / 57 K
- `detail-spiked-other-2`: seed 54 Zetuon, snowball world: 10 from 81.1 Myr, 272 / 257 / 283 K
- `detail-spiked-other-2`: seed 55 Ketuis, ice world: 1 from 100 Myr, 49 / 73 / 55 K
- `detail-spiked-other-2`: seed 55 Ridoa, snowball world: 1 from 39.1 Myr, 1953 / 73 / 86 K
- `detail-spiked-other-2`: seed 55 Vilim, snowball world: 1 from 550 Myr, 1588 / 27 / 48 K
- `detail-spiked-other-2`: seed 55 Vilir, ice world: 1 from 549 Myr, 34 / 62 / 43 K
- `detail-spiked-other-2`: seed 55 Vishax, snowball world: 2 from 871 Myr, 1546 / 44 / 67 K
- `detail-spiked-other-2`: seed 59 Hadox, barren world: 41 from 370 Myr, 143 / 159 / 143 K
- `detail-spiked-other-2`: seed 59 Oldos, frozen sea world: 5 from 611 Myr, 156 / 174 / 156 K
- `detail-spiked-other-2`: seed 60 Keveth, oxygen world: 6 from 213 Myr, 334 / 316 / 331 K
- `detail-spiked-other-2`: seed 62 Zeliis, barren world: 1 from 11.5 Myr, 1373 / 1392 / 1369 K
- `detail-spiked-other-2`: seed 69 Taveis, snowball world: 2 from 899 Myr, 1532 / 77 / 95 K
- `detail-spiked-other-2`: seed 80 Moon, barren world: 1 from 11.5 Myr, 1782 / 1803 / 1577 K
- `detail-spiked-other-2`: seed 80 Noveth, barren world: 2 from 11.5 Myr, 2042 / 2059 / 1984 K
- `detail-spiked-other-2`: seed 80 Olvem, barren world: 1 from 23.7 Myr, 1675 / 1685 / 1415 K
- `detail-spiked-other-2`: seed 80 Riveth, ice world: 1 from 70.6 Myr, 94 / 109 / 98 K
- `detail-spiked-other-2`: seed 80 Suram, ice world: 1 from 95.6 Myr, 93 / 107 / 95 K
- `detail-spiked-other-2`: seed 80 Vishaa, barren world: 1 from 19.6 Myr, 1706 / 1716 / 1706 K
- `detail-spiked-other-2`: seed 80 Zetus, barren world: 1 from 15.4 Myr, 1731 / 431 / 451 K
- `detail-spiked-other-2`: seed 83 Ardos, barren world: 2 from 23.7 Myr, 2230 / 2256 / 1400 K
- `detail-spiked-other-2`: seed 83 Nois, barren world: 1 from 36.5 Myr, 1871 / 426 / 439 K
- `detail-spiked-other-2`: seed 83 Surax, barren world: 2 from 13.3 Myr, 2127 / 2156 / 1997 K
- `detail-spiked-other-2`: seed 83 Tatun, barren world: 2 from 20.5 Myr, 2076 / 2105 / 1871 K
- `detail-spiked-other-2`: seed 92 Hadox, ocean world: 1 from 65.1 Myr, 195 / 314 / 296 K
- `detail-spiked-other-2`: seed 92 Halir, ocean world: 1 from 68.1 Myr, 194 / 296 / 218 K
- `detail-spiked-other-2`: seed 92 Hanoth, carbon dioxide world: 1 from 419 Myr, 389 / 886 / 854 K
- `detail-spiked-other-2`: seed 92 Nolim, living world: 1 from 47.4 Myr, 198 / 302 / 283 K
- `detail-spiked-other-2`: seed 92 Nomiis, ocean world: 1 from 65.0 Myr, 188 / 246 / 224 K
- `detail-spiked-other-2`: seed 92 Oltuon, lava world: 1 from 31.6 Myr, 912 / 883 / 895 K
- `detail-spiked-other-2`: seed 92 Olvea, ocean world: 1 from 39.3 Myr, 190 / 234 / 215 K
- `detail-spiked-other-2`: seed 92 Sul, steam world: 1 from 133 Myr, 490 / 397 / 410 K
- `detail-spiked-other-2`: seed 108 Elnox, carbon dioxide world: 1 from 235 Myr, 807 / 791 / 805 K
- `detail-spiked-other-2`: seed 108 Elx, desert world: 2 from 101 Myr, 316 / 327 / 317 K
- `detail-spiked-other-2`: seed 108 Modois, barren world: 1 from 152 Myr, 414 / 290 / 315 K
- `detail-spiked-other-2`: seed 108 Mol, desert world: 2 from 772 Myr, 315 / 282 / 327 K
- `detail-spiked-other-2`: seed 108 Monoth, barren world: 2 from 57.4 Myr, 299 / 288 / 299 K
- `detail-spiked-other-2`: seed 108 Moshar, carbon dioxide world: 2 from 486 Myr, 350 / 366 / 350 K
- `detail-spiked-other-2`: seed 108 Norath, barren world: 1 from 227 Myr, 414 / 285 / 365 K
- `detail-spiked-other-2`: seed 108 Oldos, desert world: 2 from 215 Myr, 249 / 329 / 313 K
- `detail-spiked-other-2`: seed 108 Olmia, desert world: 2 from 70.0 Myr, 424 / 940 / 915 K
- `detail-spiked-other-2`: seed 108 Oltum, desert world: 4 from 49.2 Myr, 207 / 343 / 324 K
- `detail-spiked-other-2`: seed 108 Sumis, barren world: 1 from 64.2 Myr, 408 / 291 / 317 K
- `detail-spiked-other-2`: seed 108 Sushal, carbon dioxide world: 1 from 205 Myr, 411 / 391 / 414 K
- `detail-spiked-other-2`: seed 108 Vidos, carbon dioxide world: 1 from 799 Myr, 372 / 646 / 385 K
- `detail-spiked-other-2`: seed 108 Vil, desert world: 4 from 427 Myr, 394 / 408 / 394 K
- `detail-spiked-other-2`: seed 108 Zeliis, carbon dioxide world: 2 from 799 Myr, 327 / 646 / 421 K
- `detail-spiked-other-2`: seed 115 Hamion, ocean world: 1 from 66.2 Myr, 198 / 332 / 316 K
- `detail-spiked-other-2`: seed 115 Haveth, living world: 1 from 37.9 Myr, 215 / 318 / 297 K
- `detail-spiked-other-2`: seed 121 Hador, ice world: 1 from 18.6 Myr, 120 / 136 / 122 K
- `detail-spiked-other-2`: seed 121 Kelia, ice world: 1 from 17.2 Myr, 123 / 146 / 130 K
- `detail-spiked-other-2`: seed 122 Tanom, barren world: 1 from 61.4 Myr, 1123 / 1135 / 1125 K
- `detail-spiked-other-2`: seed 128 Tamis, barren world: 1 from 649 Myr, 1477 / 698 / 712 K
- `detail-spiked-other-2`: seed 137 Elnol, barren world: 1 from 86.6 Myr, 1364 / 1382 / 1343 K
- `detail-spiked-other-2`: seed 144 Kelim, barren world: 1 from 866 Myr, 557 / 610 / 165 K
- `detail-spiked-other-2`: seed 151 Zenoon, snowball world: 2 from 1778 Myr, 460 / 517 / 292 K
- `detail-spiked-other-2`: seed 152 Monoth, ice world: 1 from 10.8 Myr, 764 / 792 / 781 K
- `detail-spiked-other-2`: seed 152 Rishaa, barren world: 1 from 30.9 Myr, 410 / 302 / 344 K
- `detail-spiked-other-2`: seed 163 Sushar, barren world: 1 from 42.2 Myr, 362 / 478 / 414 K
- `detail-spiked-other-2`: seed 167 Tadom, barren world: 1 from 487 Myr, 1890 / 1846 / 1869 K
- `detail-spiked-other-2`: seed 175 Eldox, barren world: 1 from 42.2 Myr, 1930 / 488 / 501 K
- `detail-spiked-other-2`: seed 175 Zelix, barren world: 1 from 30.3 Myr, 2075 / 551 / 570 K
- `detail-spiked-other-2`: seed 176 Kenox, ice world: 1 from 57.3 Myr, 43 / 61 / 50 K
- `detail-spiked-other-2`: seed 181 Kelion, lava world: 1 from 653 Myr, 1180 / 1066 / 1078 K
- `detail-spiked-other-2`: seed 181 Talith, carbon dioxide world: 1 from 237 Myr, 932 / 790 / 811 K
- `detail-spiked-other-2`: seed 181 Zemia, oxygen world: 1 from 866 Myr, 731 / 548 / 742 K
- `detail-spiked-other-2`: seed 182 Rilim, barren world: 2 from 649 Myr, 1830 / 1772 / 1869 K
- `detail-spiked-other-2`: seed 186 Harax, barren world: 1 from 13.3 Myr, 1356 / 1386 / 1368 K
- `detail-spiked-other-2`: seed 188 Kem, barren world: 1 from 1000 Myr, 817 / 806 / 822 K
- `detail-spiked-other-2`: seed 197 Ardois, barren world: 1 from 20.5 Myr, 2037 / 555 / 579 K
- `detail-spiked-other-2`: seed 198 Kemim, ocean world: 1 from 87.1 Myr, 235 / 321 / 294 K
- `detail-spiked-other-2`: seed 198 Kerath, barren world: 1 from 54.8 Myr, 502 / 483 / 495 K
- `detail-spiked-other-2`: seed 198 Tatux, desert world: 1 from 100 Myr, 871 / 424 / 449 K
- `detail-spiked-other-2`: seed 198 Zedos, barren world: 1 from 109 Myr, 537 / 558 / 538 K
- `detail-turned-4`: seed 59 Hadox, barren world: 55 from 343 Myr, laid+through+flooded / bare / laid+through+flooded / bare
- `detail-turned-4`: seed 59 Oldos, frozen sea world: 8 from 425 Myr, laid+through+flooded / bare / laid+through+flooded / bare
- `detail-turned-4`: seed 108 Mol, desert world: 1 from 191 Myr, laid+flooded / laid+flooded+open / turning / laid+flooded+open
- `detail-spiked-other-4`: seed 12 Sushar, oxygen world: 1 from 3924 Myr, 840 / 866 / 853 K
- `detail-spiked-other-4`: seed 17 Arvel, snowball world: 1 from 806 Myr, 127 / 161 / 147 K
- `detail-spiked-other-4`: seed 29 Tamion, snowball world: 3 from 22.6 Myr, 329 / 309 / 395 K
- `detail-spiked-other-4`: seed 32 Zedois, ocean world: 3 from 147 Myr, 271 / 253 / 328 K
- `detail-spiked-other-4`: seed 32 Zedon, barren world: 2 from 562 Myr, 1307 / 1482 / 1455 K
- `detail-spiked-other-4`: seed 43 Talith, barren world: 2 from 20.5 Myr, 2363 / 2395 / 2316 K
- `detail-spiked-other-4`: seed 44 Keveon, snowball world: 1 from 186 Myr, 1618 / 46 / 57 K
- `detail-spiked-other-4`: seed 54 Zetuon, snowball world: 4 from 81.1 Myr, 267 / 385 / 244 K
- `detail-spiked-other-4`: seed 55 Ketuis, ice world: 1 from 100 Myr, 49 / 73 / 55 K
- `detail-spiked-other-4`: seed 55 Ridoa, snowball world: 2 from 39.1 Myr, 1953 / 73 / 88 K
- `detail-spiked-other-4`: seed 55 Vilim, snowball world: 1 from 550 Myr, 1588 / 27 / 48 K
- `detail-spiked-other-4`: seed 55 Vilir, ice world: 1 from 549 Myr, 34 / 62 / 43 K
- `detail-spiked-other-4`: seed 55 Vishax, snowball world: 2 from 871 Myr, 1546 / 44 / 67 K
- `detail-spiked-other-4`: seed 59 Hadox, barren world: 62 from 343 Myr, 144 / 159 / 143 K
- `detail-spiked-other-4`: seed 59 Oldos, frozen sea world: 11 from 425 Myr, 157 / 175 / 158 K
- `detail-spiked-other-4`: seed 60 Keveth, oxygen world: 25 from 226 Myr, 267 / 333 / 241 K
- `detail-spiked-other-4`: seed 65 Tarar, barren world: 1 from 25.5 Myr, 642 / 629 / 645 K
- `detail-spiked-other-4`: seed 72 Modox, desert world: 1 from 11.5 Myr, 857 / 871 / 845 K
- `detail-spiked-other-4`: seed 80 Moon, barren world: 1 from 11.5 Myr, 1794 / 1804 / 1489 K
- `detail-spiked-other-4`: seed 80 Noveth, barren world: 1 from 14.3 Myr, 1400 / 503 / 516 K
- `detail-spiked-other-4`: seed 80 Suram, ice world: 1 from 95.6 Myr, 93 / 107 / 95 K
- `detail-spiked-other-4`: seed 80 Zetus, barren world: 1 from 14.3 Myr, 1684 / 428 / 448 K
- `detail-spiked-other-4`: seed 83 Ardos, barren world: 1 from 27.4 Myr, 1422 / 557 / 569 K
- `detail-spiked-other-4`: seed 83 Nois, barren world: 1 from 36.5 Myr, 1765 / 426 / 440 K
- `detail-spiked-other-4`: seed 83 Surax, barren world: 1 from 15.4 Myr, 1999 / 531 / 554 K
- `detail-spiked-other-4`: seed 83 Tatun, barren world: 1 from 22.1 Myr, 2105 / 2118 / 1572 K
- `detail-spiked-other-4`: seed 92 Hadox, ocean world: 1 from 61.6 Myr, 195 / 306 / 291 K
- `detail-spiked-other-4`: seed 92 Halir, ocean world: 1 from 62.1 Myr, 193 / 287 / 213 K
- `detail-spiked-other-4`: seed 92 Hanoth, carbon dioxide world: 2 from 45.3 Myr, 189 / 225 / 213 K
- `detail-spiked-other-4`: seed 92 Nolim, living world: 1 from 46.0 Myr, 198 / 307 / 287 K
- `detail-spiked-other-4`: seed 92 Nomiis, ocean world: 1 from 65.0 Myr, 250 / 266 / 224 K
- `detail-spiked-other-4`: seed 92 Olvea, ocean world: 1 from 39.3 Myr, 190 / 285 / 214 K
- `detail-spiked-other-4`: seed 100 Olshaon, barren world: 1 from 10.7 Myr, 2050 / 598 / 609 K
- `detail-spiked-other-4`: seed 108 Elnox, carbon dioxide world: 1 from 235 Myr, 801 / 791 / 804 K
- `detail-spiked-other-4`: seed 108 Elx, desert world: 1 from 793 Myr, 411 / 290 / 320 K
- `detail-spiked-other-4`: seed 108 Modois, barren world: 1 from 154 Myr, 339 / 317 / 336 K
- `detail-spiked-other-4`: seed 108 Mol, desert world: 4 from 453 Myr, 213 / 307 / 291 K
- `detail-spiked-other-4`: seed 108 Monoth, barren world: 1 from 399 Myr, 405 / 284 / 380 K
- `detail-spiked-other-4`: seed 108 Moshar, carbon dioxide world: 1 from 616 Myr, 597 / 646 / 492 K
- `detail-spiked-other-4`: seed 108 Oldos, desert world: 2 from 214 Myr, 249 / 328 / 313 K
- `detail-spiked-other-4`: seed 108 Oltum, desert world: 2 from 800 Myr, 356 / 371 / 338 K
- `detail-spiked-other-4`: seed 108 Sumis, barren world: 1 from 64.2 Myr, 408 / 290 / 317 K
- `detail-spiked-other-4`: seed 108 Sushal, carbon dioxide world: 1 from 205 Myr, 411 / 391 / 414 K
- `detail-spiked-other-4`: seed 108 Vidos, carbon dioxide world: 1 from 799 Myr, 372 / 646 / 387 K
- `detail-spiked-other-4`: seed 108 Vil, desert world: 2 from 483 Myr, 413 / 394 / 991 K
- `detail-spiked-other-4`: seed 108 Zeliis, carbon dioxide world: 3 from 799 Myr, 327 / 646 / 419 K
- `detail-spiked-other-4`: seed 114 Suvea, oxygen world: 1 from 931 Myr, 1297 / 1309 / 1295 K
- `detail-spiked-other-4`: seed 115 Hamion, ocean world: 2 from 61.3 Myr, 198 / 304 / 293 K
- `detail-spiked-other-4`: seed 115 Haveth, living world: 1 from 37.2 Myr, 215 / 319 / 296 K
- `detail-spiked-other-4`: seed 121 Kelia, ice world: 1 from 17.2 Myr, 123 / 146 / 130 K
- `detail-spiked-other-4`: seed 121 Molir, barren world: 1 from 16.5 Myr, 931 / 904 / 919 K
- `detail-spiked-other-4`: seed 121 Tax, snowball world: 1 from 34.0 Myr, 244 / 258 / 209 K
- `detail-spiked-other-4`: seed 121 Vinoon, barren world: 1 from 17.8 Myr, 857 / 837 / 847 K
- `detail-spiked-other-4`: seed 128 Tamis, barren world: 1 from 649 Myr, 1478 / 698 / 712 K
- `detail-spiked-other-4`: seed 137 Elnol, barren world: 1 from 86.6 Myr, 1363 / 1384 / 1365 K
- `detail-spiked-other-4`: seed 144 Kelim, barren world: 1 from 866 Myr, 561 / 623 / 468 K
- `detail-spiked-other-4`: seed 151 Zenoon, snowball world: 3 from 1540 Myr, 415 / 426 / 230 K
- `detail-spiked-other-4`: seed 152 Rishaa, barren world: 1 from 30.9 Myr, 410 / 301 / 344 K
- `detail-spiked-other-4`: seed 163 Sushar, barren world: 1 from 39.2 Myr, 362 / 491 / 428 K
- `detail-spiked-other-4`: seed 170 Modox, barren world: 2 from 10.7 Myr, 1197 / 706 / 720 K
- `detail-spiked-other-4`: seed 175 Hanois, barren world: 2 from 12.4 Myr, 2193 / 2212 / 2191 K
- `detail-spiked-other-4`: seed 175 Zeis, barren world: 1 from 52.3 Myr, 1557 / 394 / 406 K
- `detail-spiked-other-4`: seed 175 Zelix, barren world: 1 from 29.4 Myr, 2063 / 549 / 569 K
- `detail-spiked-other-4`: seed 181 Talith, carbon dioxide world: 1 from 221 Myr, 934 / 751 / 789 K
- `detail-spiked-other-4`: seed 181 Zemia, oxygen world: 1 from 866 Myr, 639 / 547 / 706 K
- `detail-spiked-other-4`: seed 182 Rilim, barren world: 2 from 649 Myr, 1840 / 1774 / 1839 K
- `detail-spiked-other-4`: seed 185 Zetuth, barren world: 1 from 185 Myr, 1385 / 355 / 369 K
- `detail-spiked-other-4`: seed 197 Ardois, barren world: 1 from 20.5 Myr, 2045 / 555 / 576 K
- `detail-spiked-other-4`: seed 198 Kemim, ocean world: 1 from 81.0 Myr, 235 / 307 / 282 K
- `detail-spiked-other-4`: seed 198 Kerath, barren world: 1 from 54.8 Myr, 502 / 483 / 495 K
- `detail-spiked-other-4`: seed 198 Tatux, desert world: 1 from 93.1 Myr, 871 / 409 / 443 K

Unconverged: the systems in which each solver (`SOLVERS` in `src/solve.ts`) ran out of rounds before its tolerance, `rounds` without coming back to a round it had, in what they rest on while they were laid, at detail 1 for every system and at details 1, 2, 4 for the first 200. The row `number` is no solver: it counts the systems in which a value that is not a number was read, and stays 0. `rise-jump` closed round a jump of the climate itself, which no more rounds would meet. A result taken from a store carries the solvers that missed in it, so a system counts once however often it reads one. The count is a record: no answer reads it. A solver that seldom misses, any but `rounds`, `width`, `event`, `cold-trap`, `rime`, `rise`, `rise-jump`, is named below with the systems it missed in.

| Solver | detail 1, 1 500 systems | detail 1, first 200 | detail 2, first 200 | detail 4, first 200 |
| --- | ---: | ---: | ---: | ---: |
| `rounds` | 90 | 12 | 9 | 12 |
| `laying` | 6 | 0 | 0 | 0 |
| `leaving` | 0 | 0 | 0 | 0 |
| `width` | 46 | 7 | 7 | 9 |
| `walk-width` | 0 | 0 | 0 | 0 |
| `crossing` | 0 | 0 | 0 | 0 |
| `event` | 125 | 9 | 10 | 11 |
| `sending` | 0 | 0 | 0 | 0 |
| `root` | 0 | 0 | 0 | 0 |
| `relax` | 0 | 0 | 0 | 0 |
| `stirring` | 0 | 0 | 0 | 0 |
| `sharing` | 0 | 0 | 0 | 0 |
| `cold-trap` | 396 | 45 | 45 | 47 |
| `rime` | 692 | 86 | 85 | 82 |
| `rise` | 65 | 8 | 7 | 5 |
| `rise-jump` | 346 | 38 | 37 | 38 |
| `reach` | 0 | 0 | 0 | 0 |
| `loss-heat` | 0 | 0 | 0 | 0 |
| `orbit` | 0 | 0 | 0 | 0 |
| `vapor-heat` | 0 | 0 | 0 | 0 |
| `peak` | 0 | 0 | 0 | 0 |
| `ice-sending` | 0 | 0 | 0 | 0 |
| `vapor-flow` | 0 | 0 | 0 | 0 |
| `filling` | 0 | 0 | 0 | 0 |
| `escape` | 0 | 0 | 0 | 0 |
| `fled-share` | 2 | 0 | 1 | 0 |
| `fled-nitrogen` | 1 | 0 | 0 | 0 |
| `nights` | 0 | 0 | 0 | 0 |
| `number` | 0 | 0 | 0 | 0 |
| `mantle-oxygen` | 0 | 0 | 0 | 0 |
| `sea-heat` | 33 | 4 | 5 | 5 |
| `steps` | 1 | 0 | 0 | 0 |
| `heat-balance` | 0 | 0 | 0 | 0 |
| `wind` | 0 | 0 | 0 | 0 |
| `warmth` | 0 | 0 | 0 | 0 |
| `face` | 0 | 0 | 0 | 0 |
| `climate` | 0 | 0 | 0 | 0 |
| `outflow` | 34 | 3 | 3 | 3 |
| `envelope` | 0 | 0 | 0 | 0 |

- `laying`: seed 465 at detail 1
- `laying`: seed 493 at detail 1
- `laying`: seed 662 at detail 1
- `laying`: seed 732 at detail 1
- `laying`: seed 934 at detail 1
- `laying`: seed 1078 at detail 1
- `fled-share`: seed 122 at detail 2
- `fled-share`: seed 298 at detail 1
- `fled-share`: seed 1364 at detail 1
- `fled-nitrogen`: seed 354 at detail 1
- `sea-heat`: seed 34 at detail 2
- `sea-heat`: seed 92 at detail 1
- `sea-heat`: seed 92 at detail 2
- `sea-heat`: seed 92 at detail 4
- `sea-heat`: seed 105 at detail 1
- `sea-heat`: seed 108 at detail 1
- `sea-heat`: seed 108 at detail 2
- `sea-heat`: seed 108 at detail 4
- `sea-heat`: seed 121 at detail 4
- `sea-heat`: seed 160 at detail 1
- `sea-heat`: seed 160 at detail 2
- `sea-heat`: seed 160 at detail 4
- `sea-heat`: seed 191 at detail 2
- `sea-heat`: seed 191 at detail 4
- `sea-heat`: seed 221 at detail 1
- `sea-heat`: seed 240 at detail 1
- `sea-heat`: seed 348 at detail 1
- `sea-heat`: seed 382 at detail 1
- `sea-heat`: seed 516 at detail 1
- `sea-heat`: seed 563 at detail 1
- `sea-heat`: seed 587 at detail 1
- `sea-heat`: seed 596 at detail 1
- `sea-heat`: seed 620 at detail 1
- `sea-heat`: seed 688 at detail 1
- `sea-heat`: seed 703 at detail 1
- `sea-heat`: seed 961 at detail 1
- `sea-heat`: seed 1057 at detail 1
- `sea-heat`: seed 1069 at detail 1
- `sea-heat`: seed 1081 at detail 1
- `sea-heat`: seed 1095 at detail 1
- `sea-heat`: seed 1112 at detail 1
- `sea-heat`: seed 1176 at detail 1
- `sea-heat`: seed 1179 at detail 1
- `sea-heat`: seed 1254 at detail 1
- `sea-heat`: seed 1338 at detail 1
- `sea-heat`: seed 1343 at detail 1
- `sea-heat`: seed 1357 at detail 1
- `sea-heat`: seed 1367 at detail 1
- `sea-heat`: seed 1372 at detail 1
- `sea-heat`: seed 1449 at detail 1
- `sea-heat`: seed 1455 at detail 1
- `sea-heat`: seed 1467 at detail 1
- `sea-heat`: seed 1487 at detail 1
- `steps`: seed 789 at detail 1
- `outflow`: seed 7 at detail 1
- `outflow`: seed 7 at detail 2
- `outflow`: seed 7 at detail 4
- `outflow`: seed 64 at detail 1
- `outflow`: seed 64 at detail 2
- `outflow`: seed 64 at detail 4
- `outflow`: seed 179 at detail 1
- `outflow`: seed 179 at detail 2
- `outflow`: seed 179 at detail 4
- `outflow`: seed 208 at detail 1
- `outflow`: seed 260 at detail 1
- `outflow`: seed 292 at detail 1
- `outflow`: seed 334 at detail 1
- `outflow`: seed 376 at detail 1
- `outflow`: seed 421 at detail 1
- `outflow`: seed 470 at detail 1
- `outflow`: seed 495 at detail 1
- `outflow`: seed 505 at detail 1
- `outflow`: seed 510 at detail 1
- `outflow`: seed 573 at detail 1
- `outflow`: seed 618 at detail 1
- `outflow`: seed 691 at detail 1
- `outflow`: seed 812 at detail 1
- `outflow`: seed 867 at detail 1
- `outflow`: seed 875 at detail 1
- `outflow`: seed 906 at detail 1
- `outflow`: seed 985 at detail 1
- `outflow`: seed 1041 at detail 1
- `outflow`: seed 1050 at detail 1
- `outflow`: seed 1090 at detail 1
- `outflow`: seed 1093 at detail 1
- `outflow`: seed 1122 at detail 1
- `outflow`: seed 1211 at detail 1
- `outflow`: seed 1229 at detail 1
- `outflow`: seed 1266 at detail 1
- `outflow`: seed 1282 at detail 1
- `outflow`: seed 1399 at detail 1
- `outflow`: seed 1445 at detail 1
- `outflow`: seed 1451 at detail 1
- `outflow`: seed 1494 at detail 1
