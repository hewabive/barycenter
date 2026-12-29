Made by `pnpm census` from `packages/nature/src` 8f56bf2b4a21fcc7, by the rows of `packages/nature/census` 6021a89a853264b7: 1500 systems of the set first (seeds 1 and up) in the process layout.

Counted: 1500 of 1500 systems.

| Row | Number | Of | What is counted |
| --- | ---: | ---: | --- |
| `systems` | 1 500 |  | Systems made, each read at its own age. |
| `systems-sea` | 305 | 1 500 `systems` | Systems that hold a body counted in `sea`. |
| `bodies` | 31 698 |  | Bodies of those systems, stars, brown dwarfs and remnants among them. |
| `gas` | 2 181 | 31 698 `bodies` | Bodies with iron, rock or ice in them whose gas from the disk presses on what lies under it with 1000 bar or more: gas giants, ice giants and gas dwarfs, hot or not. |
| `solid` | 27 360 | 31 698 `bodies` | Bodies with iron, rock or ice in them that are not in `gas`: planets, moons and lumps. |
| `moons` | 13 162 | 27 360 `solid` | Solid bodies that circle a body with iron, rock or ice in it. |
| `sea` | 475 | 27 360 `solid` | Solid bodies with open water now: those whose class is ocean, sea, eyeball or living world. |
| `ocean` | 397 | 475 `sea` | Those whose class is ocean world. |
| `eyeball` | 23 | 475 `sea` | Those whose class is eyeball world. |
| `sea-m` | 239 | 475 `sea` | Bodies in `sea` that go round a star, brown dwarf or remnant under 3900 K, themselves or with their planet. |
| `sea-k` | 46 | 475 `sea` | Bodies in `sea` that go round a star, brown dwarf or remnant from 3900 to 5300 K, themselves or with their planet. |
| `sea-g` | 30 | 475 `sea` | Bodies in `sea` that go round a star, brown dwarf or remnant from 5300 to 6000 K, themselves or with their planet. |
| `sea-f` | 41 | 475 `sea` | Bodies in `sea` that go round a star, brown dwarf or remnant from 6000 to 7500 K, themselves or with their planet. |
| `sea-hotter` | 119 | 475 `sea` | Bodies in `sea` that go round a star, brown dwarf or remnant of 7500 K or more, themselves or with their planet. |
| `frozen-sea` | 54 | 27 360 `solid` | Solid bodies whose class is frozen sea world. |
| `snowball` | 296 | 27 360 `solid` | Solid bodies whose class is snowball world. |
| `steam` | 1 370 | 27 360 `solid` | Solid bodies whose class is steam world, steam body or steam lump. |
| `steam-m` | 634 | 1 370 `steam` | Bodies in `steam` that go round a star, brown dwarf or remnant under 3900 K, themselves or with their planet. |
| `steam-k` | 223 | 1 370 `steam` | Bodies in `steam` that go round a star, brown dwarf or remnant from 3900 to 5300 K, themselves or with their planet. |
| `steam-g` | 127 | 1 370 `steam` | Bodies in `steam` that go round a star, brown dwarf or remnant from 5300 to 6000 K, themselves or with their planet. |
| `steam-f` | 175 | 1 370 `steam` | Bodies in `steam` that go round a star, brown dwarf or remnant from 6000 to 7500 K, themselves or with their planet. |
| `steam-hotter` | 211 | 1 370 `steam` | Bodies in `steam` that go round a star, brown dwarf or remnant of 7500 K or more, themselves or with their planet. |
| `steam-bar` | 1 358 | 1 370 `steam` | Bodies in `steam` under more than 1 bar of air. |
| `steam-mantle` | 191 | 1 358 `steam-bar` | Those within 1 K of the ground over a mantle of 2000 K (`rockHeatAt`) at the pressure of their air. |
| `steam-unwalked` | 1 197 | 1 358 `steam-bar` | Those whose climate is not followed through a past. |
| `veiled` | 704 | 27 360 `solid` | Solid bodies under more than 10 atmospheres of air whose class is named by the gas that leads it by mass, or is veiled world. |
| `lava` | 32 | 27 360 `solid` | Solid bodies whose class is lava world, lava body or lava lump. |
| `ice` | 20 110 | 27 360 `solid` | Solid bodies whose class is ice world, ice body or ice lump. |
| `desert` | 193 | 27 360 `solid` | Solid bodies whose class is desert world, desert body or desert lump. |
| `barren` | 4 126 | 27 360 `solid` | Solid bodies whose class is barren world, barren body or barren lump. |
| `molten-some` | 1 294 | 27 360 `solid` | Solid bodies with some of their ground molten (`moltenOf` over 0). |
| `molten-half` | 1 245 | 27 360 `solid` | Solid bodies with half of their ground molten or more. |
| `oxygen-0.2` | 85 | 27 360 `solid` | Solid bodies under more than 0.2 bar of oxygen. |
| `oxygen-1` | 80 | 27 360 `solid` | Solid bodies under more than 1 bar of oxygen. |
| `oxygen-10` | 76 | 27 360 `solid` | Solid bodies under more than 10 bar of oxygen. |
| `oxygen-100` | 71 | 27 360 `solid` | Solid bodies under more than 100 bar of oxygen. |
| `oxygen-1000` | 51 | 27 360 `solid` | Solid bodies under more than 1000 bar of oxygen. |
| `oxygen-10000` | 9 | 27 360 `solid` | Solid bodies under more than 10000 bar of oxygen. |
| `oxygen-0.2-sea` | 2 | 85 `oxygen-0.2` | Those that are in `sea`. |
| `methane-1` | 392 | 27 360 `solid` | Solid bodies whose rock gave gas that reduces, holding more than 1 in a million of methane by mole, from their rock and the life in it. |
| `methane-10` | 316 | 27 360 `solid` | Solid bodies whose rock gave gas that reduces, holding more than 10 in a million of methane by mole, from their rock and the life in it. |
| `dioxide-0.1` | 876 | 27 360 `solid` | Solid bodies under more than 0.1 bar of carbon dioxide. |
| `capped` | 370 | 27 360 `solid` | Solid bodies whose cap of carbon dioxide covers the coldest tenth of them (`CAPPED`) over a cage of clathrate, so what it cannot hold there sinks. |
| `thin` | 21 701 | 27 360 `solid` | Solid bodies under less than 10 mbar of air. |
| `thin-100m` | 18 125 | 21 701 `thin` | Those with more than 100 m of water outside their rock, laid over them as ice of 917 kg/m³. |
| `thin-100m-iced` | 17 487 | 18 125 `thin-100m` | Those of them with ice over 0.95 of their face or more. |
| `thin-100m-warm` | 11 | 18 125 `thin-100m` | Those of them whose warmest band is over 273.15 K in the mean of the year. |
| `thin-1km` | 17 679 | 21 701 `thin` | Those with more than 1 km of water outside their rock, laid over them as ice of 917 kg/m³. |
| `thin-1km-iced` | 17 314 | 17 679 `thin-1km` | Those of them with ice over 0.95 of their face or more. |
| `thin-1km-warm` | 5 | 17 679 `thin-1km` | Those of them whose warmest band is over 273.15 K in the mean of the year. |
| `thin-10km` | 16 239 | 21 701 `thin` | Those with more than 10 km of water outside their rock, laid over them as ice of 917 kg/m³. |
| `thin-10km-iced` | 16 230 | 16 239 `thin-10km` | Those of them with ice over 0.95 of their face or more. |
| `thin-10km-warm` | 3 | 16 239 `thin-10km` | Those of them whose warmest band is over 273.15 K in the mean of the year. |
| `walked` | 4 027 | 27 360 `solid` | Solid bodies whose climate is followed through a past of one step or more; that of the others is found at the age read alone. |
| `zone` | 168 | 27 360 `solid` | Solid bodies of 0.1 to 10 Earths with 10^-5 of their mass or more as water outside their rock, between the runaway greenhouse for their mass and the maximum greenhouse of Kopparapu and others (2014) of a star on the main sequence of 2600 to 7200 K. |
| `zone-open` | 48 | 168 `zone` | Those with 10 mbar of air or more and open water, below 330 K. |
| `zone-hot` | 38 | 168 `zone` | Those with 10 mbar of air or more at 330 K or more. |
| `zone-cycling` | 0 | 168 `zone` | Those with 10 mbar of air or more and no open water, below 330 K, whose last step of the past takes turns between frozen and open. |
| `zone-frozen` | 20 | 168 `zone` | Those with 10 mbar of air or more and no open water, below 330 K, that do not cycle. |
| `zone-thin` | 62 | 168 `zone` | Those under less than 10 mbar of air. |
| `braked` | 2 339 | 27 360 `solid` | Solid bodies that circle a star, brown dwarf or remnant and whose spin it has braked to a whole or half number of turns an orbit. |
| `braked-1` | 2 321 | 2 339 `braked` | Those that turn once an orbit. |
| `braked-3:2` | 12 | 2 339 `braked` | Those that turn three times in two orbits. |
| `living` | 164 | 27 360 `solid` | Solid bodies alive at their age. |
| `living-m` | 74 | 164 `living` | Bodies in `living` that go round a star, brown dwarf or remnant under 3900 K, themselves or with their planet. |
| `living-k` | 21 | 164 `living` | Bodies in `living` that go round a star, brown dwarf or remnant from 3900 to 5300 K, themselves or with their planet. |
| `living-g` | 11 | 164 `living` | Bodies in `living` that go round a star, brown dwarf or remnant from 5300 to 6000 K, themselves or with their planet. |
| `living-f` | 13 | 164 `living` | Bodies in `living` that go round a star, brown dwarf or remnant from 6000 to 7500 K, themselves or with their planet. |
| `living-hotter` | 45 | 164 `living` | Bodies in `living` that go round a star, brown dwarf or remnant of 7500 K or more, themselves or with their planet. |
| `living-methane-10` | 93 | 164 `living` | Those holding more than 10 in a million of methane by mole. |
| `living-methane-100` | 87 | 164 `living` | Those holding more than 100 in a million of methane by mole, the least of the Archean. |
| `living-haze-due` | 66 | 87 `living-methane-100` | Those whose methane is at least a tenth of their carbon dioxide by mole, where haze would form; haze is not made. |
| `living-oxygen` | 0 | 164 `living` | Those whose oxygen is over 10^-5 of the Earth's now, 0.2095 by mole, from life or not. |
| `living-oxygenic` | 4 | 164 `living` | Those whose life makes oxygen at their age. |
| `living-oxygenic-risen` | 0 | 4 `living-oxygenic` | Those whose oxygen is over 10^-5 of the Earth's now. |
| `living-ever` | 517 | 27 360 `solid` | Solid bodies in which life began at least once. |
| `living-again` | 219 | 517 `living-ever` | Those in which it began again after an end. |
| `living-ended-dry` | 283 | 517 `living-ever` | Those not alive at their age whose life last ended as their sea dried away. |
| `living-ended-hot` | 46 | 517 `living-ever` | Those not alive at their age whose life last ended as their coldest band passed 395 K. |
| `window` | 1 163 | 27 360 `solid` | Solid bodies whose window to life was ever open, by the surface or by vents. |
| `window-surface` | 1 | 1 163 `window` | Those open by the surface alone. |
| `window-vents` | 1 144 | 1 163 `window` | Those open by vents alone. |
| `window-both` | 18 | 1 163 `window` | Those open by both, at one time or another. |
| `habitable-lifeless` | 80 | 27 360 `solid` | Solid bodies with a billion years or more open to life under 395 K in which life never began. |
| `stars` | 1 985 | 31 698 `bodies` | Bodies born as stars of 0.075 Suns or more, remnants among them. |
| `stars-poor` | 433 | 1 985 `stars` | Those with [Fe/H] under −0.2, the iron of the cloud of their system. |
| `stars-rich` | 210 | 1 985 `stars` | Those with [Fe/H] of +0.2 or more. |
| `stars-white` | 121 | 1 985 `stars` | Those whose class is white dwarf. |
| `stars-giant` | 31 | 1 985 `stars` | Those whose class is a giant of any shade, supergiants and subgiants not among them. |
| `stars-subgiant` | 13 | 1 985 `stars` | Those whose class is a subgiant of any shade. |
| `stars-prime` | 1 702 | 1 985 `stars` | Those in their prime, on the main sequence. |
| `suns` | 237 | 1 702 `stars-prime` | Those of 0.8 to 1.25 Suns. |
| `suns-giant` | 4 | 237 `suns` | Those with a body of M sin i under 13 Jupiters inside 2.5 AU that moves them by more than 20 m/s along the sight. |
| `suns-hot` | 1 | 237 `suns` | Those with a body of M sin i from 0.1 to 13 Jupiters on an orbit shorter than 10 days. |
| `suns-poor` | 124 | 237 `suns` | Those with [Fe/H] from −0.5 to 0. |
| `suns-rich` | 20 | 237 `suns` | Those with [Fe/H] from +0.25 to +0.5. |
| `suns-fischer` | 2 | 237 `suns` | Those with a body of M sin i under 13 Jupiters on an orbit shorter than 4 years that moves them by more than 30 m/s along the sight. |
| `suns-fischer-poor` | 1 | 2 `suns-fischer` | Those with [Fe/H] from −0.5 to 0. |
| `suns-fischer-rich` | 0 | 2 `suns-fischer` | Those with [Fe/H] from +0.25 to +0.5. |
| `stars-light` | 568 | 1 702 `stars-prime` | Those of 0.2 to 0.6 Suns. |
| `stars-light-giant` | 8 | 568 `stars-light` | Those with a body of M sin i under 13 Jupiters inside 2.5 AU that moves them by more than 20 m/s along the sight. |
| `stars-heavy` | 6 | 1 985 `stars` | Those of 1.3 to 2.0 Suns whose class is a subgiant. |
| `stars-heavy-giant` | 0 | 6 `stars-heavy` | Those with a body of M sin i under 13 Jupiters inside 2.5 AU that moves them by more than 20 m/s along the sight. |
| `stars-surveyed` | 922 | 1 702 `stars-prime` | Those of 0.2 to 5 Suns with no other star giving a hundredth of their light or more 0.02 to 3 arcseconds from them on the sky at 45.2 parsecs. |
| `stars-surveyed-weighed` | 2431.3 | 922 `stars-surveyed` | Those weighed each by their mass over 1.75 Suns to the power −0.85, as equation 7 of Nielsen and others (2019) weighs brown dwarfs by the mass of their star. |
| `stars-imaging` | 169 | 922 `stars-surveyed` | Those of 1.5 to 5 Suns. |
| `stars-m` | 540 | 1 702 `stars-prime` | Those of 0.1 to 0.64 Suns whose every other star leaves an orbit of 30 AU round them stable by Holman and Wiegert (1999) at a stretch of 0.5. |
| `stars-m-light` | 421 | 540 `stars-m` | Those of 0.41 Suns or less. |
| `stars-m-light-giant` | 30 | 421 `stars-m-light` | Those with a planet of 1 to 13 Jupiters inside 20 AU. |
| `stars-m-heavy` | 119 | 540 `stars-m` | Those of over 0.41 Suns. |
| `stars-m-heavy-giant` | 28 | 119 `stars-m-heavy` | Those with a planet of 1 to 13 Jupiters inside 20 AU. |
| `stars-low` | 1 016 | 1 702 `stars-prime` | Those of 0.088 to 0.71 Suns. |
| `stars-low-hot` | 0 | 1 016 `stars-low` | Those with a planet of 0.6 to 2 Jupiter radii on an orbit of 1 to 10 days. |
| `fgk` | 368 | 1 702 `stars-prime` | Those from 3900 to 7500 K with no other star giving three quarters of their light or more. |
| `hab` | 245 | 1 702 `stars-prime` | Those from 4800 to 6300 K. |
| `hab-alone` | 87 | 245 `hab` | Those with no other star. |
| `lenses` | 824 | 1 702 `stars-prime` | Those of 0.1 to 1.1 Suns with no body of 0.03 of their mass or more, or that they are 0.03 of, at a separation on the sky of 0.1 to 10 times 8.1 AU times their mass in Suns. |
| `planets` | 16 316 | 31 698 `bodies` | Bodies with iron, rock or ice in them under 13 Jupiters that circle a star, brown dwarf or remnant. |
| `imaged` | 18 | 16 316 `planets` | Planets of 5 to 13 Jupiters from 10 to 100 AU around a star in `stars-imaging`, each counted. |
| `dwarfs` | 18 | 31 698 `bodies` | Bodies of 13 to 80 Jupiters from 10 to 100 AU around a star in `stars-surveyed`, born as a star or in the disk, each counted. |
| `giants` | 383 | 31 698 `bodies` | Bodies but stars of 0.075 Suns or more around a star, brown dwarf or remnant, of M sin i from 30 to 6000 Earths. |
| `giants-near` | 113 | 383 `giants` | Those within 5 AU. |
| `giants-stretch-0` | 98 | 113 `giants-near` | Those with a stretch from 0 to 0.1. |
| `giants-stretch-0.1` | 9 | 113 `giants-near` | Those with a stretch from 0.1 to 0.3. |
| `giants-stretch-0.3` | 4 | 113 `giants-near` | Those with a stretch from 0.3 to 0.5. |
| `giants-stretch-0.5` | 2 | 113 `giants-near` | Those with a stretch from 0.5 to 1. |
| `giants-sun` | 48 | 383 `giants` | Those that circle a star in `suns`. |
| `giants-sun-0.03` | 1 | 48 `giants-sun` | Those from 0.03 to 0.105 AU. |
| `giants-sun-0.1` | 0 | 48 `giants-sun` | Those from 0.105 to 0.37 AU. |
| `giants-sun-0.4` | 3 | 48 `giants-sun` | Those from 0.37 to 1.3 AU. |
| `giants-sun-1.3` | 6 | 48 `giants-sun` | Those from 1.3 to 4.6 AU. |
| `giants-sun-4.6` | 24 | 48 `giants-sun` | Those from 4.6 to 16 AU. |
| `giants-sun-16` | 10 | 48 `giants-sun` | Those from 16 to 30 AU. |
| `small-fgk` | 413 | 16 316 `planets` | Planets of 1 to 4 Earth radii on orbits of 0.5 to 128 days around a star in `fgk`. |
| `small-fgk-1-0.5` | 70 | 413 `small-fgk` | Those of 1 to 2 Earth radii on orbits of 0.5 to 8 days. |
| `small-fgk-1-8` | 165 | 413 `small-fgk` | Those of 1 to 2 Earth radii on orbits of 8 to 32 days. |
| `small-fgk-1-32` | 50 | 413 `small-fgk` | Those of 1 to 2 Earth radii on orbits of 32 to 128 days. |
| `small-fgk-2-0.5` | 40 | 413 `small-fgk` | Those of 2 to 4 Earth radii on orbits of 0.5 to 8 days. |
| `small-fgk-2-8` | 61 | 413 `small-fgk` | Those of 2 to 4 Earth radii on orbits of 8 to 32 days. |
| `small-fgk-2-32` | 27 | 413 `small-fgk` | Those of 2 to 4 Earth radii on orbits of 32 to 128 days. |
| `hab-zone` | 29 | 16 316 `planets` | Planets of 0.5 to 1.5 Earth radii around a star in `hab` whose light at their half-axis lies between the runaway greenhouse of an Earth and the maximum greenhouse of Kopparapu and others (2014). |
| `hab-zone-alone` | 17 | 29 `hab-zone` | Those whose star has no other star. |
| `lenses-cold` | 232 | 16 316 `planets` | Planets around a star in `lenses` of 5·10^-5 to 0.03 of its mass whose separation on the sky over 8.1 AU times its mass in Suns, the separation of Suzuki and others (2016), is from 0.3 to 5. |
| `pairs` | 1 194 | 16 316 `planets` | Planets of 1 Earth radius or more on orbits shorter than 100 days with another such planet next inside them around their star: each pair counted by its outer planet. |
| `pairs-hill-10` | 183 | 1 194 `pairs` | Those whose orbits lie under 10 mutual Hill radii apart. |
| `pairs-hill-20` | 703 | 1 194 `pairs` | Those whose orbits lie 10 to 20 mutual Hill radii apart. |
| `pairs-hill-wide` | 308 | 1 194 `pairs` | Those whose orbits lie 20 or more mutual Hill radii apart. |
| `pairs-like` | 808 | 1 194 `pairs` | Those whose outer planet is under 1.14 times as wide as the inner one. |
| `pairs-larger` | 656 | 1 194 `pairs` | Those whose outer planet is the larger. |
| `inner-many` | 1 718 | 16 316 `planets` | Planets of 1 Earth radius or more on orbits shorter than 100 days with another such planet around their star. |
| `inner-many-round` | 1 584 | 1 718 `inner-many` | Those with a stretch under 0.05. |
| `inner-many-stretched` | 51 | 1 718 `inner-many` | Those with a stretch of 0.1 or more. |
| `rocky` | 19 | 16 316 `planets` | Planets of 0.5 to 10 Earths under 2 Earth radii with no gas from the disk and under 0.05 of ice around a star in its prime of 4500 to 6500 K. |
| `rocky-poor` | 0 | 19 `rocky` | Those whose iron is under 0.25 of their iron and rock. |
| `rocky-rich` | 0 | 19 `rocky` | Those whose iron is of 0.40 or more of their iron and rock. |
| `rocky-below` | 0 | 19 `rocky` | Those whose iron share is under that of the solids of their cloud by more than 0.05 inside the sulfur line. |
| `rocky-own` | 19 | 19 `rocky` | Those whose iron share is within 0.05 of that of the solids of their cloud inside the sulfur line. |
| `rocky-above` | 0 | 19 `rocky` | Those whose iron share is over that of the solids of their cloud by 0.05 or more inside the sulfur line. |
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
| 0.1 to 0.18 | 202 | 59 |
| 0.18 to 0.32 | 204 | 97 |
| 0.32 to 0.56 | 186 | 70 |
| 0.56 to 0.8 | 118 | 42 |
| 0.8 to 1 | 70 | 32 |
| 1 to 1.25 | 89 | 29 |
| 1.25 to 1.6 | 97 | 33 |
| 1.6 to 2 | 72 | 25 |

S_bin as Moe and Kratter (2021) define it: the share of hosts with a companion of at least 0.075 Suns in a range over that share of the stars of their masses, each bin of mass weighed by its hosts, with the Poisson error of the hosts. Within 32 AU the range is of the half-axis, as radial velocities find it; from 32 to 320 AU of the separation on the sky, as imaging finds it, and of companions in their prime only. Beside it the measured S_bin.

| Range (AU) | By | Stars with one | Hosts with one | Hosts with one if as the stars | S_bin | Measured |
| --- | --- | ---: | ---: | ---: | ---: | --- |
| 0 to 1 | half-axis | 60 | 0 | 22.62 | 0.00 ± 0.04 | 0, their model |
| 1 to 3.2 | half-axis | 46 | 0 | 17.50 | 0.00 ± 0.06 | under 0.07 |
| 3.2 to 10 | half-axis | 52 | 1 | 19.63 | 0.05 ± 0.05 | 0.14 (0.06 to 0.25) |
| 10 to 32 | half-axis | 51 | 0 | 19.05 | 0.00 ± 0.05 | 0.29 (0.19 to 0.48) |
| 32 to 100 | sky | 36 | 1 | 13.70 | 0.07 ± 0.07 | 0.62 (0.39 to 0.85) |
| 100 to 320 | sky | 28 | 2 | 10.14 | 0.20 ± 0.14 | 0.87 (0.65 to 1.09) |

Tracks: the planets in gas under 0.3 Jupiters, whose heat from inside is read from the table of tracks of cooling (`GAS_COOLINGS` in `src/coolings.ts`), and those of them past where it was made. Each of these reads the value the table has at its edge.

| Planets | Number |
| --- | ---: |
| read from the table | 1 813 |
| lighter than its lightest | 0 |
| next to a share of gas at which the full track finds no width | 4 |

Flaws: solid bodies whose parts disagree with each other by `flawsOf`, the flaws `pnpm consistency` finds, in each system above at its own age and in the first 1 000 made again at 0.03 billion years. A flaw fails the census, naming its seed, body and flaw, and no sheet is written, so each count of flawed bodies here is 0.

| Read at | Systems | Solid bodies | Flawed |
| --- | ---: | ---: | ---: |
| its own age | 1 500 | 27 360 | 0 |
| 0.03 billion years | 1 000 | 13 505 | 0 |

Detail: the solid bodies of the first 200 systems, each made again at details 2 and 4 right after detail 1, its answer at each read by the name of the body (issue #45). An answer that hangs on the length of a step is a fault of the model.

| Row | Number | Of | What is counted |
| --- | ---: | ---: | --- |
| `detail-bodies` | 3 618 |  | Solid bodies found by their name in their system at detail 1 and at 2. |
| `detail-lone` | 0 |  | Solid bodies found at detail 1 or at 2 but not at both. |
| `detail-heat` | 14 | 3 618 `detail-bodies` | Those whose heat differs by more than 5 K between detail 1 and 2. |
| `detail-class` | 2 | 3 618 `detail-bodies` | Those of another class at detail 2 than at 1. |
| `detail-life` | 3 | 3 618 `detail-bodies` | Those that hold life at detail 1 or at 2 but not at both. |
| `detail-oxygen` | 0 | 3 618 `detail-bodies` | Those whose oxygen differs by more than a factor of 2 between detail 1 and 2, less than 0.01 bar counting as that. |
| `detail-unsettled` | 10 | 3 618 `detail-bodies` | Those whose heat at detail 4 is more than 5 K from that at 2 and further from it than 0.5 of the gap between 1 and 2, or whose class at 4 is not that at 2, or that are not found at 4. |

Turns: the past each solid body of the first 200 systems keeps (`vent.past`), at each detail above, read step by step (issue #530). A body counts once in a row. Those of the turned rows and of the spikes for another cause are named below with the steps that put them there, the first shown with its neighbours. `docs/held.json` in `packages/nature` holds the counts of turns, of spikes for another cause and of issue #45 above; a count over the one held fails the census.

| Row | Number | What is counted |
| --- | ---: | --- |
| `detail-turned-1` | 1 | Bodies whose state of a step, laid, frozen through, flooded or open, differs from both its neighbours at two steps in a row, at detail 1. |
| `detail-spiked-other-1` | 29 | Bodies with a step after 10 million years more than 10 K from both its neighbours the same way, for another cause, at detail 1. |
| `detail-spiked-star-1` | 35 | Bodies with a step after 10 million years more than 10 K from both its neighbours the same way, where the light of the step stands more than a tenth from a neighbour's, at detail 1. |
| `detail-spiked-impact-1` | 4 | Bodies with a step after 10 million years more than 10 K from both its neighbours the same way, on the step where its record of impacts begins, at detail 1. |
| `detail-turned-2` | 1 | Bodies whose state of a step, laid, frozen through, flooded or open, differs from both its neighbours at two steps in a row, at detail 2. |
| `detail-spiked-other-2` | 25 | Bodies with a step after 10 million years more than 10 K from both its neighbours the same way, for another cause, at detail 2. |
| `detail-spiked-star-2` | 31 | Bodies with a step after 10 million years more than 10 K from both its neighbours the same way, where the light of the step stands more than a tenth from a neighbour's, at detail 2. |
| `detail-spiked-impact-2` | 4 | Bodies with a step after 10 million years more than 10 K from both its neighbours the same way, on the step where its record of impacts begins, at detail 2. |
| `detail-turned-4` | 2 | Bodies whose state of a step, laid, frozen through, flooded or open, differs from both its neighbours at two steps in a row, at detail 4. |
| `detail-spiked-other-4` | 29 | Bodies with a step after 10 million years more than 10 K from both its neighbours the same way, for another cause, at detail 4. |
| `detail-spiked-star-4` | 26 | Bodies with a step after 10 million years more than 10 K from both its neighbours the same way, where the light of the step stands more than a tenth from a neighbour's, at detail 4. |
| `detail-spiked-impact-4` | 6 | Bodies with a step after 10 million years more than 10 K from both its neighbours the same way, on the step where its record of impacts begins, at detail 4. |

- `detail-turned-1`: seed 37 Arshais, frozen sea world: 1 from 787 Myr, bare / laid+flooded / laid+flooded+open / laid+flooded
- `detail-spiked-other-1`: seed 6 Tanoon, oxygen world: 1 from 750 Myr, 883 / 921 / 887 K
- `detail-spiked-other-1`: seed 11 Zetum, snowball world: 1 from 5527 Myr, 1508 / 45 / 55 K
- `detail-spiked-other-1`: seed 25 Elraa, steam world: 1 from 335 Myr, 1211 / 1226 / 1169 K
- `detail-spiked-other-1`: seed 25 Keon, carbon dioxide world: 2 from 110 Myr, 855 / 845 / 857 K
- `detail-spiked-other-1`: seed 25 Vimir, carbon dioxide world: 1 from 28.3 Myr, 603 / 618 / 607 K
- `detail-spiked-other-1`: seed 25 Zel, desert world: 2 from 73.3 Myr, 430 / 670 / 555 K
- `detail-spiked-other-1`: seed 35 Kedon, snowball world: 1 from 1894 Myr, 1507 / 30 / 53 K
- `detail-spiked-other-1`: seed 35 Vidos, snowball world: 2 from 2115 Myr, 1520 / 34 / 53 K
- `detail-spiked-other-1`: seed 35 Vilil, barren world: 1 from 52.5 Myr, 774 / 314 / 326 K
- `detail-spiked-other-1`: seed 81 Hanox, oxygen world: 2 from 422 Myr, 1709 / 1746 / 1727 K
- `detail-spiked-other-1`: seed 91 Elral, snowball world: 1 from 2557 Myr, 1518 / 44 / 56 K
- `detail-spiked-other-1`: seed 111 Tanox, snowball world: 1 from 478 Myr, 243 / 346 / 239 K
- `detail-spiked-other-1`: seed 115 Haveth, barren world: 1 from 281 Myr, 514 / 547 / 523 K
- `detail-spiked-other-1`: seed 120 Surath, barren world: 1 from 11.0 Myr, 1158 / 1131 / 1397 K
- `detail-spiked-other-1`: seed 125 Arm, ice world: 1 from 77.9 Myr, 212 / 303 / 284 K
- `detail-spiked-other-1`: seed 125 Rion, barren world: 3 from 158 Myr, 613 / 624 / 588 K
- `detail-spiked-other-1`: seed 125 Rishax, barren world: 1 from 200 Myr, 332 / 385 / 373 K
- `detail-spiked-other-1`: seed 125 Sunom, barren world: 2 from 123 Myr, 409 / 423 / 320 K
- `detail-spiked-other-1`: seed 125 Tamia, ice world: 2 from 87.7 Myr, 232 / 287 / 272 K
- `detail-spiked-other-1`: seed 125 Tatux, ice world: 1 from 51.4 Myr, 107 / 119 / 107 K
- `detail-spiked-other-1`: seed 125 Viran, barren world: 1 from 317 Myr, 453 / 646 / 389 K
- `detail-spiked-other-1`: seed 125 Vishath, barren world: 1 from 316 Myr, 427 / 465 / 432 K
- `detail-spiked-other-1`: seed 139 Zeven, snowball world: 4 from 35.1 Myr, 383 / 298 / 326 K
- `detail-spiked-other-1`: seed 153 Hatuth, oxygen world: 2 from 1778 Myr, 1479 / 1492 / 1443 K
- `detail-spiked-other-1`: seed 158 Sushan, desert world: 1 from 178 Myr, 691 / 501 / 564 K
- `detail-spiked-other-1`: seed 158 Zeshan, desert world: 8 from 137 Myr, 412 / 302 / 345 K
- `detail-spiked-other-1`: seed 164 Hanoon, oxygen world: 3 from 2964 Myr, 1304 / 1065 / 1094 K
- `detail-spiked-other-1`: seed 166 Kelion, barren world: 1 from 316 Myr, 1522 / 1591 / 349 K
- `detail-spiked-other-1`: seed 169 Harath, ice world: 1 from 94.8 Myr, 163 / 189 / 169 K
- `detail-turned-2`: seed 37 Arshais, frozen sea world: 1 from 787 Myr, bare / laid+flooded / laid+flooded+open / laid+flooded
- `detail-spiked-other-2`: seed 25 Keon, carbon dioxide world: 2 from 16.1 Myr, 416 / 381 / 1116 K
- `detail-spiked-other-2`: seed 25 Zel, desert world: 2 from 73.3 Myr, 430 / 670 / 555 K
- `detail-spiked-other-2`: seed 35 Kedon, snowball world: 2 from 1894 Myr, 1507 / 30 / 55 K
- `detail-spiked-other-2`: seed 35 Vidos, snowball world: 2 from 2115 Myr, 1520 / 34 / 53 K
- `detail-spiked-other-2`: seed 44 Eldoth, barren world: 1 from 86.6 Myr, 286 / 250 / 277 K
- `detail-spiked-other-2`: seed 81 Hanox, oxygen world: 1 from 2371 Myr, 1354 / 1260 / 1374 K
- `detail-spiked-other-2`: seed 91 Elral, snowball world: 1 from 2557 Myr, 1518 / 44 / 56 K
- `detail-spiked-other-2`: seed 111 Tanox, snowball world: 1 from 478 Myr, 243 / 347 / 239 K
- `detail-spiked-other-2`: seed 115 Haveth, barren world: 1 from 281 Myr, 514 / 547 / 523 K
- `detail-spiked-other-2`: seed 120 Surath, barren world: 1 from 11.0 Myr, 1158 / 1131 / 1397 K
- `detail-spiked-other-2`: seed 125 Arm, ice world: 1 from 77.2 Myr, 212 / 300 / 280 K
- `detail-spiked-other-2`: seed 125 Rion, barren world: 1 from 216 Myr, 577 / 995 / 876 K
- `detail-spiked-other-2`: seed 125 Rishax, barren world: 3 from 117 Myr, 267 / 334 / 222 K
- `detail-spiked-other-2`: seed 125 Sunom, barren world: 1 from 121 Myr, 423 / 332 / 517 K
- `detail-spiked-other-2`: seed 125 Tamia, ice world: 1 from 318 Myr, 536 / 646 / 376 K
- `detail-spiked-other-2`: seed 125 Tatux, ice world: 1 from 51.4 Myr, 107 / 119 / 107 K
- `detail-spiked-other-2`: seed 125 Viran, barren world: 1 from 317 Myr, 453 / 646 / 385 K
- `detail-spiked-other-2`: seed 125 Vishath, barren world: 1 from 316 Myr, 429 / 471 / 433 K
- `detail-spiked-other-2`: seed 139 Zeven, snowball world: 4 from 35.1 Myr, 383 / 298 / 326 K
- `detail-spiked-other-2`: seed 144 Kelim, barren world: 2 from 830 Myr, 582 / 556 / 566 K
- `detail-spiked-other-2`: seed 153 Hatuth, oxygen world: 1 from 6494 Myr, 672 / 721 / 688 K
- `detail-spiked-other-2`: seed 158 Sushan, desert world: 1 from 154 Myr, 691 / 452 / 501 K
- `detail-spiked-other-2`: seed 158 Zeshan, desert world: 8 from 137 Myr, 409 / 299 / 336 K
- `detail-spiked-other-2`: seed 164 Hanoon, oxygen world: 1 from 5623 Myr, 911 / 932 / 918 K
- `detail-spiked-other-2`: seed 166 Kelion, barren world: 1 from 316 Myr, 1526 / 1598 / 339 K
- `detail-turned-4`: seed 37 Arshais, frozen sea world: 1 from 787 Myr, bare / laid+flooded / laid+flooded+open / laid+flooded
- `detail-turned-4`: seed 105 Zedom, snowball world: 1 from 2.73 Myr, bare / laid+flooded+open / laid+flooded / laid+flooded+open
- `detail-spiked-other-4`: seed 6 Tanoon, oxygen world: 2 from 221 Myr, 1287 / 1261 / 1289 K
- `detail-spiked-other-4`: seed 8 Ell, barren world: 1 from 294 Myr, 1601 / 1641 / 376 K
- `detail-spiked-other-4`: seed 22 Momir, barren world: 1 from 274 Myr, 1348 / 1369 / 1274 K
- `detail-spiked-other-4`: seed 25 Keon, carbon dioxide world: 1 from 127 Myr, 396 / 943 / 931 K
- `detail-spiked-other-4`: seed 25 Zel, desert world: 2 from 73.3 Myr, 430 / 711 / 591 K
- `detail-spiked-other-4`: seed 35 Kedon, snowball world: 2 from 1894 Myr, 1507 / 30 / 55 K
- `detail-spiked-other-4`: seed 35 Vidos, snowball world: 2 from 2115 Myr, 1520 / 34 / 55 K
- `detail-spiked-other-4`: seed 35 Vilil, barren world: 2 from 52.3 Myr, 1301 / 1171 / 1185 K
- `detail-spiked-other-4`: seed 37 Ardois, carbon dioxide world: 1 from 786 Myr, 333 / 950 / 895 K
- `detail-spiked-other-4`: seed 39 Nodor, barren world: 1 from 17.8 Myr, 329 / 354 / 333 K
- `detail-spiked-other-4`: seed 44 Eldoth, barren world: 1 from 17.8 Myr, 336 / 814 / 363 K
- `detail-spiked-other-4`: seed 59 Arral, desert world: 1 from 16.5 Myr, 667 / 647 / 666 K
- `detail-spiked-other-4`: seed 81 Hanox, oxygen world: 2 from 422 Myr, 1716 / 1777 / 1756 K
- `detail-spiked-other-4`: seed 91 Elral, snowball world: 1 from 2557 Myr, 1518 / 44 / 56 K
- `detail-spiked-other-4`: seed 111 Tanox, snowball world: 1 from 478 Myr, 243 / 347 / 239 K
- `detail-spiked-other-4`: seed 115 Haveth, barren world: 1 from 281 Myr, 514 / 547 / 523 K
- `detail-spiked-other-4`: seed 125 Arm, ice world: 2 from 76.4 Myr, 211 / 296 / 275 K
- `detail-spiked-other-4`: seed 125 Rion, barren world: 1 from 217 Myr, 582 / 1011 / 996 K
- `detail-spiked-other-4`: seed 125 Rishax, barren world: 3 from 116 Myr, 267 / 333 / 222 K
- `detail-spiked-other-4`: seed 125 Sunom, barren world: 2 from 80.6 Myr, 397 / 361 / 400 K
- `detail-spiked-other-4`: seed 125 Tamia, ice world: 1 from 318 Myr, 525 / 646 / 376 K
- `detail-spiked-other-4`: seed 125 Viran, barren world: 2 from 317 Myr, 453 / 646 / 389 K
- `detail-spiked-other-4`: seed 139 Vitul, barren world: 2 from 340 Myr, 1302 / 1258 / 1280 K
- `detail-spiked-other-4`: seed 139 Zeven, snowball world: 3 from 35.1 Myr, 308 / 323 / 310 K
- `detail-spiked-other-4`: seed 144 Kelim, barren world: 1 from 931 Myr, 567 / 601 / 170 K
- `detail-spiked-other-4`: seed 153 Hatuth, oxygen world: 3 from 2858 Myr, 1299 / 1252 / 1311 K
- `detail-spiked-other-4`: seed 158 Sushan, desert world: 1 from 143 Myr, 691 / 418 / 453 K
- `detail-spiked-other-4`: seed 158 Zeshan, desert world: 7 from 143 Myr, 376 / 318 / 334 K
- `detail-spiked-other-4`: seed 166 Kelion, barren world: 1 from 294 Myr, 1527 / 1568 / 1496 K

Unconverged: the systems in which each solver (`SOLVERS` in `src/solve.ts`) ran out of rounds before its tolerance, `rounds` without coming back to a round it had, in what the steps rest on that the past of a body shown keeps, by itself or by a body it was before a blow, at detail 1 for every system and at details 1, 2, 4 for the first 200. The row `number` is no solver: it counts the systems in which a value that is not a number was read, also in a step that was left, and stays 0. `rise-jump` closed round a jump of the climate itself, which no more rounds would meet. A result taken from a store carries the solvers that missed in it, so a system counts once however often it reads one. The count is a record: no answer reads it. A solver that seldom misses, any but `rounds`, `width`, `event`, `cold-trap`, `rime`, `rise`, `rise-jump`, is named below with the systems it missed in.

| Solver | detail 1, 1 500 systems | detail 1, first 200 | detail 2, first 200 | detail 4, first 200 |
| --- | ---: | ---: | ---: | ---: |
| `rounds` | 10 | 2 | 1 | 3 |
| `laying` | 0 | 0 | 0 | 0 |
| `leaving` | 0 | 0 | 0 | 0 |
| `width` | 7 | 2 | 3 | 4 |
| `walk-width` | 0 | 0 | 0 | 0 |
| `crossing` | 0 | 0 | 0 | 0 |
| `event` | 37 | 3 | 5 | 5 |
| `sending` | 0 | 0 | 0 | 0 |
| `root` | 0 | 0 | 0 | 0 |
| `relax` | 0 | 0 | 0 | 0 |
| `stirring` | 0 | 0 | 0 | 0 |
| `sharing` | 0 | 0 | 0 | 0 |
| `cold-trap` | 208 | 23 | 23 | 25 |
| `rime` | 484 | 60 | 62 | 58 |
| `rise` | 10 | 2 | 2 | 2 |
| `rise-jump` | 184 | 19 | 22 | 20 |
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
| `fled-nitrogen` | 0 | 0 | 0 | 0 |
| `nights` | 0 | 0 | 0 | 0 |
| `number` | 0 | 0 | 0 | 0 |
| `mantle-oxygen` | 0 | 0 | 0 | 0 |
| `sea-heat` | 10 | 1 | 1 | 1 |
| `steps` | 1 | 0 | 0 | 0 |
| `heat-balance` | 0 | 0 | 0 | 0 |
| `wind` | 0 | 0 | 0 | 0 |
| `warmth` | 2 | 0 | 0 | 0 |
| `face` | 0 | 0 | 0 | 0 |
| `climate` | 0 | 0 | 0 | 0 |
| `outflow` | 4 | 0 | 0 | 0 |
| `envelope` | 38 | 9 | 9 | 9 |
| `held-carbon` | 18 | 2 | 2 | 1 |
| `held-turning` | 0 | 0 | 0 | 0 |

- `sea-heat`: seed 125 at detail 1
- `sea-heat`: seed 125 at detail 2
- `sea-heat`: seed 125 at detail 4
- `sea-heat`: seed 329 at detail 1
- `sea-heat`: seed 424 at detail 1
- `sea-heat`: seed 484 at detail 1
- `sea-heat`: seed 486 at detail 1
- `sea-heat`: seed 1015 at detail 1
- `sea-heat`: seed 1052 at detail 1
- `sea-heat`: seed 1314 at detail 1
- `sea-heat`: seed 1338 at detail 1
- `sea-heat`: seed 1361 at detail 1
- `steps`: seed 691 at detail 1
- `warmth`: seed 1313 at detail 1
- `warmth`: seed 1385 at detail 1
- `outflow`: seed 261 at detail 1
- `outflow`: seed 902 at detail 1
- `outflow`: seed 912 at detail 1
- `outflow`: seed 962 at detail 1
- `envelope`: seed 4 at detail 1
- `envelope`: seed 4 at detail 2
- `envelope`: seed 4 at detail 4
- `envelope`: seed 18 at detail 1
- `envelope`: seed 18 at detail 2
- `envelope`: seed 18 at detail 4
- `envelope`: seed 29 at detail 1
- `envelope`: seed 29 at detail 2
- `envelope`: seed 29 at detail 4
- `envelope`: seed 42 at detail 1
- `envelope`: seed 42 at detail 2
- `envelope`: seed 42 at detail 4
- `envelope`: seed 49 at detail 1
- `envelope`: seed 49 at detail 2
- `envelope`: seed 49 at detail 4
- `envelope`: seed 75 at detail 1
- `envelope`: seed 75 at detail 2
- `envelope`: seed 75 at detail 4
- `envelope`: seed 106 at detail 1
- `envelope`: seed 106 at detail 2
- `envelope`: seed 106 at detail 4
- `envelope`: seed 125 at detail 1
- `envelope`: seed 125 at detail 2
- `envelope`: seed 125 at detail 4
- `envelope`: seed 151 at detail 1
- `envelope`: seed 151 at detail 2
- `envelope`: seed 151 at detail 4
- `envelope`: seed 202 at detail 1
- `envelope`: seed 238 at detail 1
- `envelope`: seed 267 at detail 1
- `envelope`: seed 303 at detail 1
- `envelope`: seed 352 at detail 1
- `envelope`: seed 399 at detail 1
- `envelope`: seed 450 at detail 1
- `envelope`: seed 461 at detail 1
- `envelope`: seed 502 at detail 1
- `envelope`: seed 606 at detail 1
- `envelope`: seed 648 at detail 1
- `envelope`: seed 712 at detail 1
- `envelope`: seed 735 at detail 1
- `envelope`: seed 753 at detail 1
- `envelope`: seed 765 at detail 1
- `envelope`: seed 874 at detail 1
- `envelope`: seed 915 at detail 1
- `envelope`: seed 925 at detail 1
- `envelope`: seed 951 at detail 1
- `envelope`: seed 1014 at detail 1
- `envelope`: seed 1051 at detail 1
- `envelope`: seed 1077 at detail 1
- `envelope`: seed 1141 at detail 1
- `envelope`: seed 1221 at detail 1
- `envelope`: seed 1261 at detail 1
- `envelope`: seed 1286 at detail 1
- `envelope`: seed 1289 at detail 1
- `envelope`: seed 1319 at detail 1
- `envelope`: seed 1329 at detail 1
- `held-carbon`: seed 105 at detail 1
- `held-carbon`: seed 105 at detail 2
- `held-carbon`: seed 115 at detail 1
- `held-carbon`: seed 115 at detail 2
- `held-carbon`: seed 115 at detail 4
- `held-carbon`: seed 236 at detail 1
- `held-carbon`: seed 285 at detail 1
- `held-carbon`: seed 329 at detail 1
- `held-carbon`: seed 424 at detail 1
- `held-carbon`: seed 486 at detail 1
- `held-carbon`: seed 579 at detail 1
- `held-carbon`: seed 661 at detail 1
- `held-carbon`: seed 892 at detail 1
- `held-carbon`: seed 1015 at detail 1
- `held-carbon`: seed 1052 at detail 1
- `held-carbon`: seed 1093 at detail 1
- `held-carbon`: seed 1314 at detail 1
- `held-carbon`: seed 1338 at detail 1
- `held-carbon`: seed 1361 at detail 1
- `held-carbon`: seed 1451 at detail 1
- `held-carbon`: seed 1487 at detail 1
