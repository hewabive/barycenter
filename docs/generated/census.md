Made by `pnpm census` from `packages/nature/src` 50e66707eb4764cd, by the rows of `packages/nature/census` 535158b30e5fbfaf: 1500 systems of the set first (seeds 1 and up) in the process layout.

Counted: 1500 of 1500 systems.

| Row | Number | Of | What is counted |
| --- | ---: | ---: | --- |
| `systems` | 1 500 |  | Systems made, each read at its own age. |
| `systems-sea` | 420 | 1 500 `systems` | Systems that hold a body counted in `sea`. |
| `bodies` | 31 006 |  | Bodies of those systems, stars, brown dwarfs and remnants among them. |
| `gas` | 2 359 | 31 006 `bodies` | Bodies with iron, rock or ice in them whose gas from the disk presses on what lies under it with 1000 bar or more: gas giants, ice giants and gas dwarfs, hot or not. |
| `solid` | 26 490 | 31 006 `bodies` | Bodies with iron, rock or ice in them that are not in `gas`: planets, moons and lumps. |
| `moons` | 12 798 | 26 490 `solid` | Solid bodies that circle a body with iron, rock or ice in it. |
| `sea` | 685 | 26 490 `solid` | Solid bodies with open water now: those whose class is ocean, sea, eyeball or living world. |
| `ocean` | 536 | 685 `sea` | Those whose class is ocean world. |
| `eyeball` | 47 | 685 `sea` | Those whose class is eyeball world. |
| `sea-m` | 336 | 685 `sea` | Bodies in `sea` that go round a star, brown dwarf or remnant under 3900 K, themselves or with their planet. |
| `sea-k` | 69 | 685 `sea` | Bodies in `sea` that go round a star, brown dwarf or remnant from 3900 to 5300 K, themselves or with their planet. |
| `sea-g` | 62 | 685 `sea` | Bodies in `sea` that go round a star, brown dwarf or remnant from 5300 to 6000 K, themselves or with their planet. |
| `sea-f` | 77 | 685 `sea` | Bodies in `sea` that go round a star, brown dwarf or remnant from 6000 to 7500 K, themselves or with their planet. |
| `sea-hotter` | 141 | 685 `sea` | Bodies in `sea` that go round a star, brown dwarf or remnant of 7500 K or more, themselves or with their planet. |
| `frozen-sea` | 97 | 26 490 `solid` | Solid bodies whose class is frozen sea world. |
| `snowball` | 459 | 26 490 `solid` | Solid bodies whose class is snowball world. |
| `steam` | 2 170 | 26 490 `solid` | Solid bodies whose class is steam world, steam body or steam lump. |
| `steam-m` | 1 026 | 2 170 `steam` | Bodies in `steam` that go round a star, brown dwarf or remnant under 3900 K, themselves or with their planet. |
| `steam-k` | 319 | 2 170 `steam` | Bodies in `steam` that go round a star, brown dwarf or remnant from 3900 to 5300 K, themselves or with their planet. |
| `steam-g` | 145 | 2 170 `steam` | Bodies in `steam` that go round a star, brown dwarf or remnant from 5300 to 6000 K, themselves or with their planet. |
| `steam-f` | 294 | 2 170 `steam` | Bodies in `steam` that go round a star, brown dwarf or remnant from 6000 to 7500 K, themselves or with their planet. |
| `steam-hotter` | 386 | 2 170 `steam` | Bodies in `steam` that go round a star, brown dwarf or remnant of 7500 K or more, themselves or with their planet. |
| `steam-bar` | 2 155 | 2 170 `steam` | Bodies in `steam` under more than 1 bar of air. |
| `steam-mantle` | 63 | 2 155 `steam-bar` | Those within 1 K of the ground over a mantle of 2000 K (`rockHeatAt`) at the pressure of their air. |
| `steam-unwalked` | 1 570 | 2 155 `steam-bar` | Those whose climate is not followed through a past. |
| `veiled` | 904 | 26 490 `solid` | Solid bodies under more than 10 atmospheres of air whose class is named by the gas that leads it by mass, or is veiled world. |
| `lava` | 70 | 26 490 `solid` | Solid bodies whose class is lava world, lava body or lava lump. |
| `ice` | 17 490 | 26 490 `solid` | Solid bodies whose class is ice world, ice body or ice lump. |
| `desert` | 163 | 26 490 `solid` | Solid bodies whose class is desert world, desert body or desert lump. |
| `barren` | 4 452 | 26 490 `solid` | Solid bodies whose class is barren world, barren body or barren lump. |
| `molten-some` | 2 131 | 26 490 `solid` | Solid bodies with some of their ground molten (`moltenOf` over 0). |
| `molten-half` | 2 025 | 26 490 `solid` | Solid bodies with half of their ground molten or more. |
| `oxygen-0.2` | 290 | 26 490 `solid` | Solid bodies under more than 0.2 bar of oxygen. |
| `oxygen-1` | 274 | 26 490 `solid` | Solid bodies under more than 1 bar of oxygen. |
| `oxygen-10` | 252 | 26 490 `solid` | Solid bodies under more than 10 bar of oxygen. |
| `oxygen-100` | 233 | 26 490 `solid` | Solid bodies under more than 100 bar of oxygen. |
| `oxygen-1000` | 194 | 26 490 `solid` | Solid bodies under more than 1000 bar of oxygen. |
| `oxygen-10000` | 65 | 26 490 `solid` | Solid bodies under more than 10000 bar of oxygen. |
| `oxygen-0.2-sea` | 6 | 290 `oxygen-0.2` | Those that are in `sea`. |
| `methane-1` | 821 | 26 490 `solid` | Solid bodies whose rock gave gas that reduces, holding more than 1 in a million of methane by mole, from their rock and the life in it. |
| `methane-10` | 640 | 26 490 `solid` | Solid bodies whose rock gave gas that reduces, holding more than 10 in a million of methane by mole, from their rock and the life in it. |
| `dioxide-0.1` | 1 641 | 26 490 `solid` | Solid bodies under more than 0.1 bar of carbon dioxide. |
| `capped` | 503 | 26 490 `solid` | Solid bodies whose cap of carbon dioxide covers the coldest tenth of them (`CAPPED`) over a cage of clathrate, so what it cannot hold there sinks. |
| `thin` | 19 705 | 26 490 `solid` | Solid bodies under less than 10 mbar of air. |
| `thin-100m` | 15 796 | 19 705 `thin` | Those with more than 100 m of water outside their rock, laid over them as ice of 917 kg/m³. |
| `thin-100m-iced` | 15 112 | 15 796 `thin-100m` | Those of them with ice over 0.95 of their face or more. |
| `thin-100m-warm` | 7 | 15 796 `thin-100m` | Those of them whose warmest band is over 273.15 K in the mean of the year. |
| `thin-1km` | 15 226 | 19 705 `thin` | Those with more than 1 km of water outside their rock, laid over them as ice of 917 kg/m³. |
| `thin-1km-iced` | 14 921 | 15 226 `thin-1km` | Those of them with ice over 0.95 of their face or more. |
| `thin-1km-warm` | 3 | 15 226 `thin-1km` | Those of them whose warmest band is over 273.15 K in the mean of the year. |
| `thin-10km` | 13 936 | 19 705 `thin` | Those with more than 10 km of water outside their rock, laid over them as ice of 917 kg/m³. |
| `thin-10km-iced` | 13 916 | 13 936 `thin-10km` | Those of them with ice over 0.95 of their face or more. |
| `thin-10km-warm` | 1 | 13 936 `thin-10km` | Those of them whose warmest band is over 273.15 K in the mean of the year. |
| `walked` | 5 331 | 26 490 `solid` | Solid bodies whose climate is followed through a past of one step or more; that of the others is found at the age read alone. |
| `zone` | 304 | 26 490 `solid` | Solid bodies of 0.1 to 10 Earths with 10^-5 of their mass or more as water outside their rock, between the runaway greenhouse for their mass and the maximum greenhouse of Kopparapu and others (2014) of a star on the main sequence of 2600 to 7200 K. |
| `zone-open` | 102 | 304 `zone` | Those with 10 mbar of air or more and open water, below 330 K. |
| `zone-hot` | 105 | 304 `zone` | Those with 10 mbar of air or more at 330 K or more. |
| `zone-cycling` | 1 | 304 `zone` | Those with 10 mbar of air or more and no open water, below 330 K, whose last step of the past takes turns between frozen and open. |
| `zone-frozen` | 47 | 304 `zone` | Those with 10 mbar of air or more and no open water, below 330 K, that do not cycle. |
| `zone-thin` | 49 | 304 `zone` | Those under less than 10 mbar of air. |
| `braked` | 3 250 | 26 490 `solid` | Solid bodies that circle a star, brown dwarf or remnant and whose spin it has braked to a whole or half number of turns an orbit. |
| `braked-1` | 3 232 | 3 250 `braked` | Those that turn once an orbit. |
| `braked-3:2` | 10 | 3 250 `braked` | Those that turn three times in two orbits. |
| `living` | 289 | 26 490 `solid` | Solid bodies alive at their age. |
| `living-m` | 109 | 289 `living` | Bodies in `living` that go round a star, brown dwarf or remnant under 3900 K, themselves or with their planet. |
| `living-k` | 54 | 289 `living` | Bodies in `living` that go round a star, brown dwarf or remnant from 3900 to 5300 K, themselves or with their planet. |
| `living-g` | 19 | 289 `living` | Bodies in `living` that go round a star, brown dwarf or remnant from 5300 to 6000 K, themselves or with their planet. |
| `living-f` | 39 | 289 `living` | Bodies in `living` that go round a star, brown dwarf or remnant from 6000 to 7500 K, themselves or with their planet. |
| `living-hotter` | 68 | 289 `living` | Bodies in `living` that go round a star, brown dwarf or remnant of 7500 K or more, themselves or with their planet. |
| `living-methane-10` | 186 | 289 `living` | Those holding more than 10 in a million of methane by mole. |
| `living-methane-100` | 176 | 289 `living` | Those holding more than 100 in a million of methane by mole, the least of the Archean. |
| `living-haze-due` | 117 | 176 `living-methane-100` | Those whose methane is at least a tenth of their carbon dioxide by mole, where haze would form; haze is not made. |
| `living-oxygen` | 2 | 289 `living` | Those whose oxygen is over 10^-5 of the Earth's now, 0.2095 by mole, from life or not. |
| `living-oxygenic` | 9 | 289 `living` | Those whose life makes oxygen at their age. |
| `living-oxygenic-risen` | 0 | 9 `living-oxygenic` | Those whose oxygen is over 10^-5 of the Earth's now. |
| `living-ever` | 1 165 | 26 490 `solid` | Solid bodies in which life began at least once. |
| `living-again` | 518 | 1 165 `living-ever` | Those in which it began again after an end. |
| `living-ended-dry` | 695 | 1 165 `living-ever` | Those not alive at their age whose life last ended as their sea dried away. |
| `living-ended-hot` | 74 | 1 165 `living-ever` | Those not alive at their age whose life last ended as their coldest band passed 395 K. |
| `window` | 2 651 | 26 490 `solid` | Solid bodies whose window to life was ever open, by the surface or by vents. |
| `window-surface` | 8 | 2 651 `window` | Those open by the surface alone. |
| `window-vents` | 2 502 | 2 651 `window` | Those open by vents alone. |
| `window-both` | 141 | 2 651 `window` | Those open by both, at one time or another. |
| `habitable-lifeless` | 195 | 26 490 `solid` | Solid bodies with a billion years or more open to life under 395 K in which life never began. |
| `stars` | 1 985 | 31 006 `bodies` | Bodies born as stars of 0.075 Suns or more, remnants among them. |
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
| `suns-fischer-rich` | 0 | 1 `suns-fischer` | Those with [Fe/H] from +0.25 to +0.5. |
| `stars-light` | 568 | 1 702 `stars-prime` | Those of 0.2 to 0.6 Suns. |
| `stars-light-giant` | 8 | 568 `stars-light` | Those with a body of M sin i under 13 Jupiters inside 2.5 AU that moves them by more than 20 m/s along the sight. |
| `stars-heavy` | 6 | 1 985 `stars` | Those of 1.3 to 2.0 Suns whose class is a subgiant. |
| `stars-heavy-giant` | 0 | 6 `stars-heavy` | Those with a body of M sin i under 13 Jupiters inside 2.5 AU that moves them by more than 20 m/s along the sight. |
| `stars-surveyed` | 927 | 1 702 `stars-prime` | Those of 0.2 to 5 Suns with no other star giving a hundredth of their light or more 0.02 to 3 arcseconds from them on the sky at 45.2 parsecs. |
| `stars-surveyed-weighed` | 2437.2 | 927 `stars-surveyed` | Those weighed each by their mass over 1.75 Suns to the power −0.85, as equation 7 of Nielsen and others (2019) weighs brown dwarfs by the mass of their star. |
| `stars-imaging` | 174 | 927 `stars-surveyed` | Those of 1.5 to 5 Suns. |
| `stars-m` | 540 | 1 702 `stars-prime` | Those of 0.1 to 0.64 Suns whose every other star leaves an orbit of 30 AU round them stable by Holman and Wiegert (1999) at a stretch of 0.5. |
| `stars-m-light` | 421 | 540 `stars-m` | Those of 0.41 Suns or less. |
| `stars-m-light-giant` | 22 | 421 `stars-m-light` | Those with a planet of 1 to 13 Jupiters inside 20 AU. |
| `stars-m-heavy` | 119 | 540 `stars-m` | Those of over 0.41 Suns. |
| `stars-m-heavy-giant` | 27 | 119 `stars-m-heavy` | Those with a planet of 1 to 13 Jupiters inside 20 AU. |
| `stars-low` | 1 016 | 1 702 `stars-prime` | Those of 0.088 to 0.71 Suns. |
| `stars-low-hot` | 0 | 1 016 `stars-low` | Those with a planet of 0.6 to 2 Jupiter radii on an orbit of 1 to 10 days. |
| `fgk` | 368 | 1 702 `stars-prime` | Those from 3900 to 7500 K with no other star giving three quarters of their light or more. |
| `hab` | 245 | 1 702 `stars-prime` | Those from 4800 to 6300 K. |
| `hab-alone` | 87 | 245 `hab` | Those with no other star. |
| `lenses` | 826 | 1 702 `stars-prime` | Those of 0.1 to 1.1 Suns with no body of 0.03 of their mass or more, or that they are 0.03 of, at a separation on the sky of 0.1 to 10 times 8.1 AU times their mass in Suns. |
| `planets` | 15 988 | 31 006 `bodies` | Bodies with iron, rock or ice in them under 13 Jupiters that circle a star, brown dwarf or remnant. |
| `imaged` | 13 | 15 988 `planets` | Planets of 5 to 13 Jupiters from 10 to 100 AU around a star in `stars-imaging`, each counted. |
| `dwarfs` | 19 | 31 006 `bodies` | Bodies of 13 to 80 Jupiters from 10 to 100 AU around a star in `stars-surveyed`, born as a star or in the disk, each counted. |
| `giants` | 348 | 31 006 `bodies` | Bodies but stars of 0.075 Suns or more around a star, brown dwarf or remnant, of M sin i from 30 to 6000 Earths. |
| `giants-near` | 103 | 348 `giants` | Those within 5 AU. |
| `giants-stretch-0` | 92 | 103 `giants-near` | Those with a stretch from 0 to 0.1. |
| `giants-stretch-0.1` | 7 | 103 `giants-near` | Those with a stretch from 0.1 to 0.3. |
| `giants-stretch-0.3` | 3 | 103 `giants-near` | Those with a stretch from 0.3 to 0.5. |
| `giants-stretch-0.5` | 1 | 103 `giants-near` | Those with a stretch from 0.5 to 1. |
| `giants-sun` | 44 | 348 `giants` | Those that circle a star in `suns`. |
| `giants-sun-0.03` | 3 | 44 `giants-sun` | Those from 0.03 to 0.105 AU. |
| `giants-sun-0.1` | 2 | 44 `giants-sun` | Those from 0.105 to 0.37 AU. |
| `giants-sun-0.4` | 3 | 44 `giants-sun` | Those from 0.37 to 1.3 AU. |
| `giants-sun-1.3` | 2 | 44 `giants-sun` | Those from 1.3 to 4.6 AU. |
| `giants-sun-4.6` | 20 | 44 `giants-sun` | Those from 4.6 to 16 AU. |
| `giants-sun-16` | 10 | 44 `giants-sun` | Those from 16 to 30 AU. |
| `small-fgk` | 612 | 15 988 `planets` | Planets of 1 to 4 Earth radii on orbits of 0.5 to 128 days around a star in `fgk`. |
| `small-fgk-1-0.5` | 91 | 612 `small-fgk` | Those of 1 to 2 Earth radii on orbits of 0.5 to 8 days. |
| `small-fgk-1-8` | 249 | 612 `small-fgk` | Those of 1 to 2 Earth radii on orbits of 8 to 32 days. |
| `small-fgk-1-32` | 75 | 612 `small-fgk` | Those of 1 to 2 Earth radii on orbits of 32 to 128 days. |
| `small-fgk-2-0.5` | 61 | 612 `small-fgk` | Those of 2 to 4 Earth radii on orbits of 0.5 to 8 days. |
| `small-fgk-2-8` | 109 | 612 `small-fgk` | Those of 2 to 4 Earth radii on orbits of 8 to 32 days. |
| `small-fgk-2-32` | 27 | 612 `small-fgk` | Those of 2 to 4 Earth radii on orbits of 32 to 128 days. |
| `hab-zone` | 44 | 15 988 `planets` | Planets of 0.5 to 1.5 Earth radii around a star in `hab` whose light at their half-axis lies between the runaway greenhouse of an Earth and the maximum greenhouse of Kopparapu and others (2014). |
| `hab-zone-alone` | 9 | 44 `hab-zone` | Those whose star has no other star. |
| `lenses-cold` | 246 | 15 988 `planets` | Planets around a star in `lenses` of 5·10^-5 to 0.03 of its mass whose separation on the sky over 8.1 AU times its mass in Suns, the separation of Suzuki and others (2016), is from 0.3 to 5. |
| `pairs` | 1 743 | 15 988 `planets` | Planets of 1 Earth radius or more on orbits shorter than 100 days with another such planet next inside them around their star: each pair counted by its outer planet. |
| `pairs-hill-10` | 364 | 1 743 `pairs` | Those whose orbits lie under 10 mutual Hill radii apart. |
| `pairs-hill-20` | 921 | 1 743 `pairs` | Those whose orbits lie 10 to 20 mutual Hill radii apart. |
| `pairs-hill-wide` | 458 | 1 743 `pairs` | Those whose orbits lie 20 or more mutual Hill radii apart. |
| `pairs-like` | 1 230 | 1 743 `pairs` | Those whose outer planet is under 1.14 times as wide as the inner one. |
| `pairs-larger` | 935 | 1 743 `pairs` | Those whose outer planet is the larger. |
| `inner-many` | 2 516 | 15 988 `planets` | Planets of 1 Earth radius or more on orbits shorter than 100 days with another such planet around their star. |
| `inner-many-round` | 2 352 | 2 516 `inner-many` | Those with a stretch under 0.05. |
| `inner-many-stretched` | 65 | 2 516 `inner-many` | Those with a stretch of 0.1 or more. |
| `rocky` | 197 | 15 988 `planets` | Planets of 0.5 to 10 Earths under 2 Earth radii with no gas from the disk and under 0.05 of ice around a star in its prime of 4500 to 6500 K. |
| `rocky-poor` | 0 | 197 `rocky` | Those whose iron is under 0.25 of their iron and rock. |
| `rocky-rich` | 1 | 197 `rocky` | Those whose iron is of 0.40 or more of their iron and rock. |
| `rocky-below` | 0 | 197 `rocky` | Those whose iron share is under that of the solids of their cloud by more than 0.05 inside the sulfur line. |
| `rocky-own` | 179 | 197 `rocky` | Those whose iron share is within 0.05 of that of the solids of their cloud inside the sulfur line. |
| `rocky-above` | 18 | 197 `rocky` | Those whose iron share is over that of the solids of their cloud by 0.05 or more inside the sulfur line. |
| `young-3` | 36 | 1 985 `stars` | Stars of 0.13 Suns or more read at under 3 million years. |
| `young-3-gas` | 18 | 36 `young-3` | Those with a disk that holds gas and dust and reaches in to where dust is 900 K or hotter, the square of 1500 K over 900 K times the edge where it is 1500 K. |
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
| 0.1 to 0.18 | 202 | 113 |
| 0.18 to 0.32 | 204 | 127 |
| 0.32 to 0.56 | 186 | 101 |
| 0.56 to 0.8 | 118 | 73 |
| 0.8 to 1 | 70 | 42 |
| 1 to 1.25 | 89 | 38 |
| 1.25 to 1.6 | 97 | 52 |
| 1.6 to 2 | 72 | 40 |

S_bin as Moe and Kratter (2021) define it: the share of hosts with a companion of at least 0.075 Suns in a range over that share of the stars of their masses, each bin of mass weighed by its hosts, with the Poisson error of the hosts. Within 32 AU the range is of the half-axis, as radial velocities find it; from 32 to 320 AU of the separation on the sky, as imaging finds it, and of companions in their prime only. Beside it the measured S_bin.

| Range (AU) | By | Stars with one | Hosts with one | Hosts with one if as the stars | S_bin | Measured |
| --- | --- | ---: | ---: | ---: | ---: | --- |
| 0 to 1 | half-axis | 60 | 0 | 32.95 | 0.00 ± 0.03 | 0, their model |
| 1 to 3.2 | half-axis | 46 | 0 | 25.67 | 0.00 ± 0.04 | under 0.07 |
| 3.2 to 10 | half-axis | 52 | 0 | 29.27 | 0.00 ± 0.03 | 0.14 (0.06 to 0.25) |
| 10 to 32 | half-axis | 51 | 1 | 28.75 | 0.03 ± 0.03 | 0.29 (0.19 to 0.48) |
| 32 to 100 | sky | 35 | 13 | 19.42 | 0.67 ± 0.19 | 0.62 (0.39 to 0.85) |
| 100 to 320 | sky | 28 | 21 | 15.12 | 1.39 ± 0.30 | 0.87 (0.65 to 1.09) |

Tracks: the planets in gas under 0.3 Jupiters, whose heat from inside is read from the table of tracks of cooling (`GAS_COOLINGS` in `src/coolings.ts`), and those of them past where it was made. Each of these reads the value the table has at its edge.

| Planets | Number |
| --- | ---: |
| read from the table | 2 039 |
| lighter than its lightest | 1 |
| next to a share of gas at which the full track finds no width | 2 |

Flaws: solid bodies whose parts disagree with each other by `flawsOf`, the flaws `pnpm consistency` finds, in each system above at its own age and in the first 1 000 made again at 0.03 billion years. A flaw fails the census, naming its seed, body and flaw, and no sheet is written, so each count of flawed bodies here is 0.

| Read at | Systems | Solid bodies | Flawed |
| --- | ---: | ---: | ---: |
| its own age | 1 500 | 26 490 | 0 |
| 0.03 billion years | 1 000 | 14 646 | 0 |

Detail: the solid bodies of the first 200 systems, each made again at details 2 and 4 right after detail 1, its answer at each read by the name of the body (issue #45). An answer that hangs on the length of a step is a fault of the model.

| Row | Number | Of | What is counted |
| --- | ---: | ---: | --- |
| `detail-bodies` | 3 459 |  | Solid bodies found by their name in their system at detail 1 and at 2. |
| `detail-lone` | 0 |  | Solid bodies found at detail 1 or at 2 but not at both. |
| `detail-heat` | 36 | 3 459 `detail-bodies` | Those whose heat differs by more than 5 K between detail 1 and 2. |
| `detail-class` | 8 | 3 459 `detail-bodies` | Those of another class at detail 2 than at 1. |
| `detail-life` | 2 | 3 459 `detail-bodies` | Those that hold life at detail 1 or at 2 but not at both. |
| `detail-oxygen` | 2 | 3 459 `detail-bodies` | Those whose oxygen differs by more than a factor of 2 between detail 1 and 2, less than 0.01 bar counting as that. |
| `detail-unsettled` | 25 | 3 459 `detail-bodies` | Those whose heat at detail 4 is more than 5 K from that at 2 and further from it than 0.5 of the gap between 1 and 2, or whose class at 4 is not that at 2, or that are not found at 4. |

Turns: the past each solid body of the first 200 systems keeps (`vent.past`), at each detail above, read step by step (issue #530). A body counts once in a row. Those of the turned rows and of the spikes for another cause are named below with the steps that put them there, the first shown with its neighbours. `docs/held.json` in `packages/nature` holds the counts of turns, of spikes for another cause and of issue #45 above; a count over the one held fails the census.

| Row | Number | What is counted |
| --- | ---: | --- |
| `detail-turned-1` | 3 | Bodies whose state of a step, laid, frozen through, flooded or open, differs from both its neighbours at two steps in a row, at detail 1. |
| `detail-spiked-other-1` | 46 | Bodies with a step after 10 million years more than 10 K from both its neighbours the same way, for another cause, at detail 1. |
| `detail-spiked-star-1` | 61 | Bodies with a step after 10 million years more than 10 K from both its neighbours the same way, where the light of the step stands more than a tenth from a neighbour's, at detail 1. |
| `detail-spiked-impact-1` | 6 | Bodies with a step after 10 million years more than 10 K from both its neighbours the same way, on the step where its record of impacts begins, at detail 1. |
| `detail-turned-2` | 4 | Bodies whose state of a step, laid, frozen through, flooded or open, differs from both its neighbours at two steps in a row, at detail 2. |
| `detail-spiked-other-2` | 47 | Bodies with a step after 10 million years more than 10 K from both its neighbours the same way, for another cause, at detail 2. |
| `detail-spiked-star-2` | 54 | Bodies with a step after 10 million years more than 10 K from both its neighbours the same way, where the light of the step stands more than a tenth from a neighbour's, at detail 2. |
| `detail-spiked-impact-2` | 11 | Bodies with a step after 10 million years more than 10 K from both its neighbours the same way, on the step where its record of impacts begins, at detail 2. |
| `detail-turned-4` | 4 | Bodies whose state of a step, laid, frozen through, flooded or open, differs from both its neighbours at two steps in a row, at detail 4. |
| `detail-spiked-other-4` | 59 | Bodies with a step after 10 million years more than 10 K from both its neighbours the same way, for another cause, at detail 4. |
| `detail-spiked-star-4` | 50 | Bodies with a step after 10 million years more than 10 K from both its neighbours the same way, where the light of the step stands more than a tenth from a neighbour's, at detail 4. |
| `detail-spiked-impact-4` | 13 | Bodies with a step after 10 million years more than 10 K from both its neighbours the same way, on the step where its record of impacts begins, at detail 4. |

- `detail-turned-1`: seed 108 Monoon, carbon dioxide world: 1 from 182 Myr, bare / laid+flooded+open / turning / laid+flooded+open
- `detail-turned-1`: seed 108 Sushal, barren world: 2 from 366 Myr, bare / laid+flooded+open / turning / laid+flooded
- `detail-turned-1`: seed 136 Elver, frozen sea world: 6 from 705 Myr, laid+through+flooded / bare / laid+through+flooded / bare
- `detail-spiked-other-1`: seed 3 Artua, barren world: 1 from 750 Myr, 2167 / 2195 / 2071 K
- `detail-spiked-other-1`: seed 34 Rinox, ocean world: 1 from 57.4 Myr, 207 / 339 / 306 K
- `detail-spiked-other-1`: seed 35 Noth, barren world: 1 from 1334 Myr, 1787 / 1842 / 371 K
- `detail-spiked-other-1`: seed 35 Ritul, ice world: 1 from 1291 Myr, 41 / 59 / 45 K
- `detail-spiked-other-1`: seed 35 Zemia, snowball world: 2 from 1293 Myr, 2008 / 122 / 154 K
- `detail-spiked-other-1`: seed 37 Vishan, steam world: 5 from 125 Myr, 189 / 277 / 236 K
- `detail-spiked-other-1`: seed 37 Vith, frozen sea world: 3 from 786 Myr, 390 / 643 / 618 K
- `detail-spiked-other-1`: seed 42 Olvel, snowball world: 1 from 2125 Myr, 1488 / 46 / 57 K
- `detail-spiked-other-1`: seed 43 Elrar, barren world: 1 from 100 Myr, 1859 / 543 / 553 K
- `detail-spiked-other-1`: seed 45 Nomith, ocean world: 7 from 178 Myr, 592 / 530 / 550 K
- `detail-spiked-other-1`: seed 62 Zeram, oxygen world: 1 from 3162 Myr, 1209 / 1250 / 1139 K
- `detail-spiked-other-1`: seed 92 Rivem, living world: 1 from 237 Myr, 280 / 325 / 312 K
- `detail-spiked-other-1`: seed 95 Sudom, oxygen world: 1 from 2371 Myr, 1777 / 1825 / 1575 K
- `detail-spiked-other-1`: seed 107 Kelia, ice world: 1 from 227 Myr, 111 / 126 / 114 K
- `detail-spiked-other-1`: seed 108 Elshar, carbon dioxide world: 1 from 815 Myr, 422 / 773 / 658 K
- `detail-spiked-other-1`: seed 108 Halin, steam world: 1 from 237 Myr, 1447 / 1565 / 1547 K
- `detail-spiked-other-1`: seed 108 Ketul, carbon dioxide world: 2 from 796 Myr, 443 / 646 / 542 K
- `detail-spiked-other-1`: seed 108 Monoon, carbon dioxide world: 2 from 797 Myr, 331 / 630 / 619 K
- `detail-spiked-other-1`: seed 108 Monos, carbon dioxide world: 1 from 788 Myr, 383 / 800 / 720 K
- `detail-spiked-other-1`: seed 108 Mor, carbon dioxide world: 1 from 665 Myr, 397 / 937 / 877 K
- `detail-spiked-other-1`: seed 108 Non, carbon dioxide world: 1 from 178 Myr, 1409 / 1464 / 1445 K
- `detail-spiked-other-1`: seed 115 Rinox, frozen sea world: 1 from 291 Myr, 231 / 296 / 277 K
- `detail-spiked-other-1`: seed 116 Morar, snowball world: 1 from 1413 Myr, 1659 / 57 / 68 K
- `detail-spiked-other-1`: seed 125 Rion, desert world: 2 from 11.4 Myr, 915 / 893 / 906 K
- `detail-spiked-other-1`: seed 126 Elvex, steam world: 2 from 859 Myr, 384 / 646 / 508 K
- `detail-spiked-other-1`: seed 126 Nonoth, snowball world: 1 from 1000 Myr, 242 / 256 / 222 K
- `detail-spiked-other-1`: seed 126 Norath, ice world: 1 from 209 Myr, 172 / 185 / 173 K
- `detail-spiked-other-1`: seed 126 Vim, desert world: 1 from 394 Myr, 403 / 322 / 366 K
- `detail-spiked-other-1`: seed 134 Hatux, lava world: 1 from 11.5 Myr, 1078 / 700 / 726 K
- `detail-spiked-other-1`: seed 139 Vitul, steam world: 1 from 4217 Myr, 1946 / 1613 / 1653 K
- `detail-spiked-other-1`: seed 146 Zemix, carbon dioxide world: 1 from 4217 Myr, 790 / 769 / 1570 K
- `detail-spiked-other-1`: seed 153 Sudois, oxygen world: 1 from 2140 Myr, 1189 / 1072 / 1092 K
- `detail-spiked-other-1`: seed 160 Rituon, living world: 1 from 3162 Myr, 311 / 340 / 310 K
- `detail-spiked-other-1`: seed 160 Zeshan, barren world: 2 from 564 Myr, 304 / 290 / 336 K
- `detail-spiked-other-1`: seed 166 Ell, oxygen world: 1 from 562 Myr, 1406 / 1453 / 1358 K
- `detail-spiked-other-1`: seed 168 Tashais, ice world: 1 from 650 Myr, 34 / 52 / 39 K
- `detail-spiked-other-1`: seed 171 Vidois, living world: 1 from 1168 Myr, 315 / 288 / 313 K
- `detail-spiked-other-1`: seed 174 Armir, barren world: 1 from 133 Myr, 1318 / 1416 / 1249 K
- `detail-spiked-other-1`: seed 181 Taran, steam world: 1 from 580 Myr, 1461 / 1473 / 1451 K
- `detail-spiked-other-1`: seed 197 Vinoa, barren world: 1 from 42.2 Myr, 2331 / 2345 / 586 K
- `detail-spiked-other-1`: seed 198 Arver, frozen sea world: 1 from 144 Myr, 193 / 283 / 227 K
- `detail-spiked-other-1`: seed 198 Arvex, snowball world: 1 from 42.2 Myr, 189 / 265 / 229 K
- `detail-spiked-other-1`: seed 198 Nolix, desert world: 2 from 139 Myr, 415 / 755 / 679 K
- `detail-spiked-other-1`: seed 198 Nom, desert world: 2 from 145 Myr, 384 / 369 / 409 K
- `detail-spiked-other-1`: seed 198 Nonom, snowball world: 1 from 93.7 Myr, 194 / 284 / 223 K
- `detail-spiked-other-1`: seed 198 Tatux, ocean world: 1 from 135 Myr, 201 / 341 / 314 K
- `detail-turned-2`: seed 108 Elshar, carbon dioxide world: 2 from 279 Myr, bare / laid+flooded+open / turning / laid+flooded
- `detail-turned-2`: seed 108 Sushal, barren world: 1 from 395 Myr, laid+flooded+open / turning / laid+flooded / turning
- `detail-turned-2`: seed 136 Elver, frozen sea world: 18 from 568 Myr, laid+through+flooded / bare / laid+through+flooded / bare
- `detail-turned-2`: seed 138 Arvem, frozen sea world: 1 from 1.48 Myr, laid+flooded / laid+through+flooded / laid+flooded / bare
- `detail-spiked-other-2`: seed 5 Rituis, oxygen world: 2 from 2371 Myr, 1652 / 1437 / 1469 K
- `detail-spiked-other-2`: seed 8 Ell, barren world: 2 from 1000 Myr, 1703 / 1626 / 1655 K
- `detail-spiked-other-2`: seed 34 Noliis, ice world: 1 from 56.2 Myr, 58 / 89 / 70 K
- `detail-spiked-other-2`: seed 34 Rinox, ocean world: 1 from 49.2 Myr, 207 / 331 / 304 K
- `detail-spiked-other-2`: seed 35 Nomin, barren world: 1 from 42.2 Myr, 2047 / 2121 / 2094 K
- `detail-spiked-other-2`: seed 35 Noth, barren world: 1 from 1334 Myr, 1793 / 1833 / 371 K
- `detail-spiked-other-2`: seed 35 Ritul, ice world: 1 from 1291 Myr, 41 / 59 / 45 K
- `detail-spiked-other-2`: seed 35 Zemia, snowball world: 2 from 1293 Myr, 2008 / 122 / 154 K
- `detail-spiked-other-2`: seed 37 Vishan, steam world: 5 from 125 Myr, 189 / 276 / 236 K
- `detail-spiked-other-2`: seed 37 Vith, frozen sea world: 3 from 786 Myr, 390 / 643 / 618 K
- `detail-spiked-other-2`: seed 42 Olvel, snowball world: 1 from 2125 Myr, 1488 / 46 / 57 K
- `detail-spiked-other-2`: seed 45 Nomith, ocean world: 5 from 178 Myr, 571 / 525 / 539 K
- `detail-spiked-other-2`: seed 61 Notuth, snowball world: 1 from 22.6 Myr, 406 / 366 / 406 K
- `detail-spiked-other-2`: seed 62 Zeram, oxygen world: 1 from 3162 Myr, 1208 / 1252 / 1228 K
- `detail-spiked-other-2`: seed 95 Sudom, oxygen world: 1 from 2371 Myr, 1781 / 1840 / 1711 K
- `detail-spiked-other-2`: seed 108 Elshar, carbon dioxide world: 1 from 815 Myr, 420 / 772 / 657 K
- `detail-spiked-other-2`: seed 108 Halin, steam world: 1 from 178 Myr, 1448 / 1603 / 1591 K
- `detail-spiked-other-2`: seed 108 Ketul, carbon dioxide world: 4 from 795 Myr, 443 / 643 / 488 K
- `detail-spiked-other-2`: seed 108 Monoon, carbon dioxide world: 3 from 180 Myr, 208 / 327 / 274 K
- `detail-spiked-other-2`: seed 108 Monos, carbon dioxide world: 1 from 788 Myr, 383 / 800 / 720 K
- `detail-spiked-other-2`: seed 108 Mor, carbon dioxide world: 2 from 661 Myr, 411 / 397 / 914 K
- `detail-spiked-other-2`: seed 108 Non, carbon dioxide world: 1 from 154 Myr, 1409 / 1488 / 1466 K
- `detail-spiked-other-2`: seed 108 Sushal, barren world: 1 from 362 Myr, 262 / 334 / 320 K
- `detail-spiked-other-2`: seed 116 Morar, snowball world: 1 from 1413 Myr, 1659 / 57 / 68 K
- `detail-spiked-other-2`: seed 125 Rion, desert world: 1 from 11.4 Myr, 912 / 890 / 903 K
- `detail-spiked-other-2`: seed 126 Elvex, steam world: 1 from 859 Myr, 384 / 646 / 448 K
- `detail-spiked-other-2`: seed 126 Talion, ice world: 1 from 651 Myr, 180 / 194 / 179 K
- `detail-spiked-other-2`: seed 126 Vim, desert world: 1 from 394 Myr, 403 / 322 / 366 K
- `detail-spiked-other-2`: seed 132 Ridon, barren world: 1 from 23.7 Myr, 2129 / 622 / 632 K
- `detail-spiked-other-2`: seed 134 Hatux, barren world: 1 from 11.5 Myr, 1110 / 641 / 666 K
- `detail-spiked-other-2`: seed 134 Tashais, barren world: 1 from 36.5 Myr, 1527 / 627 / 640 K
- `detail-spiked-other-2`: seed 139 Vitul, steam world: 1 from 4217 Myr, 1932 / 1619 / 1630 K
- `detail-spiked-other-2`: seed 143 Rimiis, barren world: 1 from 1334 Myr, 1303 / 1336 / 944 K
- `detail-spiked-other-2`: seed 144 Kelim, barren world: 3 from 365 Myr, 1292 / 1403 / 1334 K
- `detail-spiked-other-2`: seed 146 Zemix, carbon dioxide world: 1 from 1334 Myr, 2171 / 749 / 772 K
- `detail-spiked-other-2`: seed 166 Ell, oxygen world: 1 from 562 Myr, 1387 / 1447 / 1416 K
- `detail-spiked-other-2`: seed 171 Vidois, living world: 1 from 1168 Myr, 316 / 288 / 313 K
- `detail-spiked-other-2`: seed 174 Armir, barren world: 1 from 133 Myr, 1318 / 1415 / 1311 K
- `detail-spiked-other-2`: seed 180 Halir, barren world: 1 from 15.4 Myr, 285 / 296 / 284 K
- `detail-spiked-other-2`: seed 181 Taran, steam world: 1 from 580 Myr, 1470 / 1481 / 1470 K
- `detail-spiked-other-2`: seed 193 Taveth, barren world: 1 from 365 Myr, 1544 / 429 / 445 K
- `detail-spiked-other-2`: seed 197 Ardois, barren world: 1 from 64.9 Myr, 2263 / 2276 / 541 K
- `detail-spiked-other-2`: seed 198 Arver, frozen sea world: 1 from 142 Myr, 193 / 289 / 231 K
- `detail-spiked-other-2`: seed 198 Arvex, snowball world: 1 from 42.2 Myr, 189 / 266 / 229 K
- `detail-spiked-other-2`: seed 198 Nolix, desert world: 2 from 139 Myr, 415 / 755 / 679 K
- `detail-spiked-other-2`: seed 198 Nonom, snowball world: 1 from 83.7 Myr, 194 / 284 / 221 K
- `detail-spiked-other-2`: seed 198 Tatux, ocean world: 1 from 118 Myr, 200 / 328 / 309 K
- `detail-turned-4`: seed 136 Elver, barren world: 24 from 565 Myr, laid+through+flooded / bare / laid+through+flooded / bare
- `detail-turned-4`: seed 138 Arvem, ocean world: 1 from 1.48 Myr, laid+flooded / laid+through+flooded / laid+flooded / bare
- `detail-turned-4`: seed 143 Rimiis, barren world: 1 from 0.63 Myr, laid+flooded+open / bare / laid+flooded+open / bare
- `detail-turned-4`: seed 192 Noshais, barren world: 1 from 0.53 Myr, laid+flooded+open / laid+flooded / bare / laid+flooded+open
- `detail-spiked-other-4`: seed 2 Arliis, barren world: 1 from 294 Myr, 1299 / 1343 / 1266 K
- `detail-spiked-other-4`: seed 5 Rituis, oxygen world: 1 from 2371 Myr, 1497 / 1432 / 1475 K
- `detail-spiked-other-4`: seed 34 Noliis, ice world: 1 from 56.2 Myr, 58 / 89 / 77 K
- `detail-spiked-other-4`: seed 34 Rinox, ocean world: 1 from 45.7 Myr, 207 / 321 / 299 K
- `detail-spiked-other-4`: seed 35 Nomin, barren world: 1 from 27.4 Myr, 1951 / 2172 / 2147 K
- `detail-spiked-other-4`: seed 35 Noth, barren world: 1 from 1334 Myr, 1794 / 1828 / 1562 K
- `detail-spiked-other-4`: seed 35 Ritul, ice world: 1 from 1291 Myr, 41 / 59 / 45 K
- `detail-spiked-other-4`: seed 35 Zemia, snowball world: 2 from 1293 Myr, 2008 / 122 / 154 K
- `detail-spiked-other-4`: seed 37 Artuon, ocean world: 1 from 786 Myr, 347 / 282 / 414 K
- `detail-spiked-other-4`: seed 37 Sudox, ocean world: 1 from 784 Myr, 374 / 280 / 348 K
- `detail-spiked-other-4`: seed 37 Vishan, steam world: 5 from 122 Myr, 189 / 268 / 231 K
- `detail-spiked-other-4`: seed 37 Vith, frozen sea world: 3 from 786 Myr, 390 / 643 / 618 K
- `detail-spiked-other-4`: seed 39 Nodor, barren world: 1 from 17.8 Myr, 329 / 354 / 333 K
- `detail-spiked-other-4`: seed 42 Olvel, snowball world: 1 from 2125 Myr, 1488 / 46 / 57 K
- `detail-spiked-other-4`: seed 43 Elrar, barren world: 1 from 86.6 Myr, 2036 / 542 / 555 K
- `detail-spiked-other-4`: seed 45 Nomith, ocean world: 10 from 178 Myr, 574 / 531 / 551 K
- `detail-spiked-other-4`: seed 61 Notuth, snowball world: 1 from 22.6 Myr, 406 / 366 / 406 K
- `detail-spiked-other-4`: seed 65 Tarar, barren world: 1 from 191 Myr, 1710 / 606 / 618 K
- `detail-spiked-other-4`: seed 66 Moras, carbon dioxide world: 3 from 10.7 Myr, 1601 / 611 / 626 K
- `detail-spiked-other-4`: seed 81 Hashax, barren world: 2 from 60.4 Myr, 1430 / 1367 / 1399 K
- `detail-spiked-other-4`: seed 95 Sudom, oxygen world: 1 from 2371 Myr, 1783 / 1840 / 1777 K
- `detail-spiked-other-4`: seed 99 Tanoth, barren world: 1 from 191 Myr, 1984 / 583 / 593 K
- `detail-spiked-other-4`: seed 105 Zerar, ice world: 1 from 39.2 Myr, 165 / 185 / 173 K
- `detail-spiked-other-4`: seed 108 Arnoa, carbon dioxide world: 1 from 133 Myr, 1417 / 1453 / 1412 K
- `detail-spiked-other-4`: seed 108 Elshar, carbon dioxide world: 3 from 279 Myr, 268 / 340 / 286 K
- `detail-spiked-other-4`: seed 108 Halin, steam world: 1 from 165 Myr, 1446 / 1656 / 1624 K
- `detail-spiked-other-4`: seed 108 Ketul, carbon dioxide world: 2 from 796 Myr, 443 / 646 / 533 K
- `detail-spiked-other-4`: seed 108 Monoon, carbon dioxide world: 3 from 179 Myr, 208 / 331 / 284 K
- `detail-spiked-other-4`: seed 108 Monos, carbon dioxide world: 1 from 788 Myr, 383 / 799 / 720 K
- `detail-spiked-other-4`: seed 108 Mor, carbon dioxide world: 3 from 649 Myr, 386 / 411 / 398 K
- `detail-spiked-other-4`: seed 108 Non, carbon dioxide world: 1 from 133 Myr, 1408 / 1541 / 1514 K
- `detail-spiked-other-4`: seed 114 Nonoa, carbon dioxide world: 1 from 340 Myr, 1296 / 438 / 456 K
- `detail-spiked-other-4`: seed 115 Kenor, barren world: 1 from 274 Myr, 265 / 276 / 266 K
- `detail-spiked-other-4`: seed 116 Morar, snowball world: 1 from 1413 Myr, 1659 / 57 / 68 K
- `detail-spiked-other-4`: seed 125 Moon, barren world: 1 from 195 Myr, 374 / 288 / 300 K
- `detail-spiked-other-4`: seed 126 Elvex, steam world: 1 from 858 Myr, 474 / 646 / 507 K
- `detail-spiked-other-4`: seed 126 Talion, ice world: 1 from 651 Myr, 180 / 194 / 179 K
- `detail-spiked-other-4`: seed 126 Vim, desert world: 1 from 394 Myr, 403 / 322 / 366 K
- `detail-spiked-other-4`: seed 132 Ridon, barren world: 1 from 23.7 Myr, 2129 / 622 / 635 K
- `detail-spiked-other-4`: seed 134 Tashais, barren world: 1 from 36.5 Myr, 2017 / 626 / 641 K
- `detail-spiked-other-4`: seed 139 Vitul, steam world: 1 from 3924 Myr, 1917 / 1603 / 1614 K
- `detail-spiked-other-4`: seed 143 Rimiis, barren world: 1 from 1241 Myr, 1304 / 1427 / 1356 K
- `detail-spiked-other-4`: seed 144 Kelim, barren world: 2 from 365 Myr, 1292 / 1403 / 1353 K
- `detail-spiked-other-4`: seed 160 Rituon, living world: 1 from 3280 Myr, 313 / 337 / 307 K
- `detail-spiked-other-4`: seed 160 Zeshan, barren world: 3 from 455 Myr, 321 / 343 / 326 K
- `detail-spiked-other-4`: seed 161 Suveth, barren world: 1 from 64.9 Myr, 1242 / 321 / 333 K
- `detail-spiked-other-4`: seed 166 Ell, oxygen world: 2 from 523 Myr, 1388 / 1465 / 1452 K
- `detail-spiked-other-4`: seed 171 Vidois, living world: 1 from 1168 Myr, 316 / 288 / 311 K
- `detail-spiked-other-4`: seed 173 Arnos, barren world: 1 from 255 Myr, 1306 / 1340 / 1228 K
- `detail-spiked-other-4`: seed 174 Armir, barren world: 1 from 133 Myr, 1318 / 1414 / 1337 K
- `detail-spiked-other-4`: seed 184 Keraa, ice world: 1 from 931 Myr, 61 / 72 / 62 K
- `detail-spiked-other-4`: seed 193 Taveth, barren world: 1 from 365 Myr, 1513 / 432 / 446 K
- `detail-spiked-other-4`: seed 197 Ardois, barren world: 1 from 69.8 Myr, 2276 / 2303 / 541 K
- `detail-spiked-other-4`: seed 198 Arver, frozen sea world: 1 from 133 Myr, 193 / 283 / 228 K
- `detail-spiked-other-4`: seed 198 Arvex, snowball world: 1 from 41.2 Myr, 190 / 240 / 221 K
- `detail-spiked-other-4`: seed 198 Nolix, desert world: 1 from 139 Myr, 415 / 802 / 728 K
- `detail-spiked-other-4`: seed 198 Nonom, snowball world: 1 from 78.8 Myr, 194 / 285 / 220 K
- `detail-spiked-other-4`: seed 198 Ridos, living world: 1 from 32.5 Myr, 206 / 316 / 301 K
- `detail-spiked-other-4`: seed 198 Tatux, ocean world: 1 from 109 Myr, 200 / 317 / 301 K

Unconverged: the systems in which each solver (`SOLVERS` in `src/solve.ts`) ran out of rounds before its tolerance, `rounds` without coming back to a round it had, in what the steps rest on that the past of a body shown keeps, by itself or by a body it was before a blow, at detail 1 for every system and at details 1, 2, 4 for the first 200. The row `number` is no solver: it counts the systems in which a value that is not a number was read, also in a step that was left, and stays 0. `rise-jump` closed round a jump of the climate itself, which no more rounds would meet. A result taken from a store carries the solvers that missed in it, so a system counts once however often it reads one. The count is a record: no answer reads it. A solver that seldom misses, any but `rounds`, `width`, `event`, `cold-trap`, `rime`, `rise`, `rise-jump`, is named below with the systems it missed in.

| Solver | detail 1, 1 500 systems | detail 1, first 200 | detail 2, first 200 | detail 4, first 200 |
| --- | ---: | ---: | ---: | ---: |
| `rounds` | 76 | 11 | 13 | 21 |
| `laying` | 3 | 0 | 0 | 0 |
| `leaving` | 0 | 0 | 0 | 0 |
| `width` | 65 | 6 | 15 | 23 |
| `walk-width` | 0 | 0 | 0 | 0 |
| `crossing` | 0 | 0 | 0 | 0 |
| `event` | 96 | 7 | 8 | 6 |
| `sending` | 0 | 0 | 0 | 0 |
| `root` | 0 | 0 | 0 | 0 |
| `relax` | 0 | 0 | 0 | 0 |
| `stirring` | 0 | 0 | 0 | 0 |
| `sharing` | 0 | 0 | 0 | 0 |
| `cold-trap` | 285 | 35 | 38 | 39 |
| `rime` | 563 | 58 | 59 | 59 |
| `rise` | 9 | 1 | 0 | 1 |
| `rise-jump` | 247 | 25 | 29 | 30 |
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
| `fled-nitrogen` | 2 | 0 | 0 | 0 |
| `nights` | 0 | 0 | 0 | 0 |
| `number` | 0 | 0 | 0 | 0 |
| `mantle-oxygen` | 0 | 0 | 0 | 0 |
| `sea-heat` | 101 | 14 | 18 | 27 |
| `steps` | 0 | 0 | 0 | 0 |
| `heat-balance` | 0 | 0 | 0 | 0 |
| `wind` | 0 | 0 | 0 | 0 |
| `warmth` | 4 | 0 | 0 | 0 |
| `face` | 0 | 0 | 0 | 0 |
| `climate` | 0 | 0 | 0 | 0 |
| `outflow` | 0 | 0 | 0 | 0 |
| `envelope` | 0 | 0 | 0 | 0 |
| `held-carbon` | 57 | 4 | 5 | 6 |
| `held-turning` | 9 | 0 | 1 | 0 |
| `deck` | 0 | 0 | 0 | 0 |

- `laying`: seed 371 at detail 1
- `laying`: seed 1225 at detail 1
- `laying`: seed 1228 at detail 1
- `fled-nitrogen`: seed 404 at detail 1
- `fled-nitrogen`: seed 1323 at detail 1
- `sea-heat`: seed 25 at detail 1
- `sea-heat`: seed 25 at detail 2
- `sea-heat`: seed 25 at detail 4
- `sea-heat`: seed 34 at detail 1
- `sea-heat`: seed 34 at detail 2
- `sea-heat`: seed 34 at detail 4
- `sea-heat`: seed 37 at detail 4
- `sea-heat`: seed 52 at detail 2
- `sea-heat`: seed 52 at detail 4
- `sea-heat`: seed 53 at detail 4
- `sea-heat`: seed 57 at detail 4
- `sea-heat`: seed 61 at detail 2
- `sea-heat`: seed 61 at detail 4
- `sea-heat`: seed 79 at detail 1
- `sea-heat`: seed 79 at detail 2
- `sea-heat`: seed 79 at detail 4
- `sea-heat`: seed 92 at detail 1
- `sea-heat`: seed 92 at detail 2
- `sea-heat`: seed 92 at detail 4
- `sea-heat`: seed 107 at detail 1
- `sea-heat`: seed 107 at detail 4
- `sea-heat`: seed 108 at detail 1
- `sea-heat`: seed 108 at detail 2
- `sea-heat`: seed 108 at detail 4
- `sea-heat`: seed 115 at detail 4
- `sea-heat`: seed 124 at detail 1
- `sea-heat`: seed 124 at detail 2
- `sea-heat`: seed 124 at detail 4
- `sea-heat`: seed 126 at detail 1
- `sea-heat`: seed 126 at detail 2
- `sea-heat`: seed 126 at detail 4
- `sea-heat`: seed 131 at detail 4
- `sea-heat`: seed 134 at detail 1
- `sea-heat`: seed 134 at detail 4
- `sea-heat`: seed 136 at detail 1
- `sea-heat`: seed 136 at detail 2
- `sea-heat`: seed 136 at detail 4
- `sea-heat`: seed 138 at detail 1
- `sea-heat`: seed 138 at detail 2
- `sea-heat`: seed 138 at detail 4
- `sea-heat`: seed 141 at detail 2
- `sea-heat`: seed 141 at detail 4
- `sea-heat`: seed 142 at detail 2
- `sea-heat`: seed 151 at detail 2
- `sea-heat`: seed 155 at detail 2
- `sea-heat`: seed 155 at detail 4
- `sea-heat`: seed 160 at detail 2
- `sea-heat`: seed 160 at detail 4
- `sea-heat`: seed 168 at detail 1
- `sea-heat`: seed 168 at detail 2
- `sea-heat`: seed 168 at detail 4
- `sea-heat`: seed 173 at detail 4
- `sea-heat`: seed 174 at detail 4
- `sea-heat`: seed 197 at detail 1
- `sea-heat`: seed 197 at detail 4
- `sea-heat`: seed 198 at detail 1
- `sea-heat`: seed 198 at detail 2
- `sea-heat`: seed 199 at detail 4
- `sea-heat`: seed 200 at detail 4
- `sea-heat`: seed 235 at detail 1
- `sea-heat`: seed 247 at detail 1
- `sea-heat`: seed 248 at detail 1
- `sea-heat`: seed 252 at detail 1
- `sea-heat`: seed 260 at detail 1
- `sea-heat`: seed 275 at detail 1
- `sea-heat`: seed 285 at detail 1
- `sea-heat`: seed 293 at detail 1
- `sea-heat`: seed 301 at detail 1
- `sea-heat`: seed 310 at detail 1
- `sea-heat`: seed 333 at detail 1
- `sea-heat`: seed 347 at detail 1
- `sea-heat`: seed 348 at detail 1
- `sea-heat`: seed 371 at detail 1
- `sea-heat`: seed 417 at detail 1
- `sea-heat`: seed 424 at detail 1
- `sea-heat`: seed 438 at detail 1
- `sea-heat`: seed 444 at detail 1
- `sea-heat`: seed 462 at detail 1
- `sea-heat`: seed 476 at detail 1
- `sea-heat`: seed 479 at detail 1
- `sea-heat`: seed 484 at detail 1
- `sea-heat`: seed 503 at detail 1
- `sea-heat`: seed 524 at detail 1
- `sea-heat`: seed 563 at detail 1
- `sea-heat`: seed 583 at detail 1
- `sea-heat`: seed 610 at detail 1
- `sea-heat`: seed 625 at detail 1
- `sea-heat`: seed 634 at detail 1
- `sea-heat`: seed 678 at detail 1
- `sea-heat`: seed 740 at detail 1
- `sea-heat`: seed 755 at detail 1
- `sea-heat`: seed 761 at detail 1
- `sea-heat`: seed 763 at detail 1
- `sea-heat`: seed 803 at detail 1
- `sea-heat`: seed 815 at detail 1
- `sea-heat`: seed 855 at detail 1
- `sea-heat`: seed 861 at detail 1
- `sea-heat`: seed 873 at detail 1
- `sea-heat`: seed 884 at detail 1
- `sea-heat`: seed 894 at detail 1
- `sea-heat`: seed 901 at detail 1
- `sea-heat`: seed 907 at detail 1
- `sea-heat`: seed 908 at detail 1
- `sea-heat`: seed 920 at detail 1
- `sea-heat`: seed 935 at detail 1
- `sea-heat`: seed 944 at detail 1
- `sea-heat`: seed 979 at detail 1
- `sea-heat`: seed 1015 at detail 1
- `sea-heat`: seed 1037 at detail 1
- `sea-heat`: seed 1045 at detail 1
- `sea-heat`: seed 1048 at detail 1
- `sea-heat`: seed 1052 at detail 1
- `sea-heat`: seed 1057 at detail 1
- `sea-heat`: seed 1060 at detail 1
- `sea-heat`: seed 1069 at detail 1
- `sea-heat`: seed 1087 at detail 1
- `sea-heat`: seed 1095 at detail 1
- `sea-heat`: seed 1124 at detail 1
- `sea-heat`: seed 1125 at detail 1
- `sea-heat`: seed 1127 at detail 1
- `sea-heat`: seed 1128 at detail 1
- `sea-heat`: seed 1167 at detail 1
- `sea-heat`: seed 1183 at detail 1
- `sea-heat`: seed 1214 at detail 1
- `sea-heat`: seed 1226 at detail 1
- `sea-heat`: seed 1228 at detail 1
- `sea-heat`: seed 1236 at detail 1
- `sea-heat`: seed 1269 at detail 1
- `sea-heat`: seed 1287 at detail 1
- `sea-heat`: seed 1300 at detail 1
- `sea-heat`: seed 1303 at detail 1
- `sea-heat`: seed 1314 at detail 1
- `sea-heat`: seed 1323 at detail 1
- `sea-heat`: seed 1333 at detail 1
- `sea-heat`: seed 1347 at detail 1
- `sea-heat`: seed 1361 at detail 1
- `sea-heat`: seed 1365 at detail 1
- `sea-heat`: seed 1407 at detail 1
- `sea-heat`: seed 1411 at detail 1
- `sea-heat`: seed 1420 at detail 1
- `sea-heat`: seed 1423 at detail 1
- `sea-heat`: seed 1451 at detail 1
- `sea-heat`: seed 1452 at detail 1
- `sea-heat`: seed 1467 at detail 1
- `sea-heat`: seed 1478 at detail 1
- `sea-heat`: seed 1482 at detail 1
- `warmth`: seed 857 at detail 1
- `warmth`: seed 1136 at detail 1
- `warmth`: seed 1313 at detail 1
- `warmth`: seed 1385 at detail 1
- `held-carbon`: seed 108 at detail 1
- `held-carbon`: seed 108 at detail 2
- `held-carbon`: seed 108 at detail 4
- `held-carbon`: seed 126 at detail 1
- `held-carbon`: seed 126 at detail 2
- `held-carbon`: seed 126 at detail 4
- `held-carbon`: seed 134 at detail 1
- `held-carbon`: seed 134 at detail 2
- `held-carbon`: seed 134 at detail 4
- `held-carbon`: seed 178 at detail 2
- `held-carbon`: seed 184 at detail 4
- `held-carbon`: seed 198 at detail 1
- `held-carbon`: seed 198 at detail 2
- `held-carbon`: seed 198 at detail 4
- `held-carbon`: seed 199 at detail 4
- `held-carbon`: seed 235 at detail 1
- `held-carbon`: seed 236 at detail 1
- `held-carbon`: seed 256 at detail 1
- `held-carbon`: seed 324 at detail 1
- `held-carbon`: seed 359 at detail 1
- `held-carbon`: seed 371 at detail 1
- `held-carbon`: seed 404 at detail 1
- `held-carbon`: seed 416 at detail 1
- `held-carbon`: seed 457 at detail 1
- `held-carbon`: seed 479 at detail 1
- `held-carbon`: seed 486 at detail 1
- `held-carbon`: seed 496 at detail 1
- `held-carbon`: seed 553 at detail 1
- `held-carbon`: seed 623 at detail 1
- `held-carbon`: seed 632 at detail 1
- `held-carbon`: seed 661 at detail 1
- `held-carbon`: seed 678 at detail 1
- `held-carbon`: seed 683 at detail 1
- `held-carbon`: seed 710 at detail 1
- `held-carbon`: seed 729 at detail 1
- `held-carbon`: seed 740 at detail 1
- `held-carbon`: seed 795 at detail 1
- `held-carbon`: seed 797 at detail 1
- `held-carbon`: seed 811 at detail 1
- `held-carbon`: seed 843 at detail 1
- `held-carbon`: seed 847 at detail 1
- `held-carbon`: seed 865 at detail 1
- `held-carbon`: seed 1015 at detail 1
- `held-carbon`: seed 1016 at detail 1
- `held-carbon`: seed 1037 at detail 1
- `held-carbon`: seed 1057 at detail 1
- `held-carbon`: seed 1059 at detail 1
- `held-carbon`: seed 1069 at detail 1
- `held-carbon`: seed 1112 at detail 1
- `held-carbon`: seed 1145 at detail 1
- `held-carbon`: seed 1196 at detail 1
- `held-carbon`: seed 1225 at detail 1
- `held-carbon`: seed 1226 at detail 1
- `held-carbon`: seed 1228 at detail 1
- `held-carbon`: seed 1254 at detail 1
- `held-carbon`: seed 1269 at detail 1
- `held-carbon`: seed 1280 at detail 1
- `held-carbon`: seed 1300 at detail 1
- `held-carbon`: seed 1314 at detail 1
- `held-carbon`: seed 1317 at detail 1
- `held-carbon`: seed 1323 at detail 1
- `held-carbon`: seed 1338 at detail 1
- `held-carbon`: seed 1343 at detail 1
- `held-carbon`: seed 1361 at detail 1
- `held-carbon`: seed 1407 at detail 1
- `held-carbon`: seed 1451 at detail 1
- `held-carbon`: seed 1467 at detail 1
- `held-carbon`: seed 1487 at detail 1
- `held-turning`: seed 124 at detail 2
- `held-turning`: seed 404 at detail 1
- `held-turning`: seed 424 at detail 1
- `held-turning`: seed 465 at detail 1
- `held-turning`: seed 1037 at detail 1
- `held-turning`: seed 1048 at detail 1
- `held-turning`: seed 1073 at detail 1
- `held-turning`: seed 1225 at detail 1
- `held-turning`: seed 1228 at detail 1
- `held-turning`: seed 1467 at detail 1
