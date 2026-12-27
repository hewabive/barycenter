Made by `pnpm census` from `packages/nature/src` 308f52ae1789b06b, by the rows of `packages/nature/census` 790e3a3673ece0c4: 1500 systems of the set first (seeds 1 and up) in the process layout.

Counted: 1500 of 1500 systems.

| Row | Number | Of | What is counted |
| --- | ---: | ---: | --- |
| `systems` | 1 500 |  | Systems made, each read at its own age. |
| `systems-sea` | 294 | 1 500 `systems` | Systems that hold a body counted in `sea`. |
| `bodies` | 27 435 |  | Bodies of those systems, stars, brown dwarfs and remnants among them. |
| `gas` | 1 076 | 27 435 `bodies` | Bodies with iron, rock or ice in them whose gas from the disk presses on what lies under it with 1000 bar or more: gas giants, ice giants and gas dwarfs, hot or not. |
| `solid` | 24 202 | 27 435 `bodies` | Bodies with iron, rock or ice in them that are not in `gas`: planets, moons and lumps. |
| `moons` | 8 808 | 24 202 `solid` | Solid bodies that circle a body with iron, rock or ice in it. |
| `sea` | 373 | 24 202 `solid` | Solid bodies with open water now: those whose class is ocean, sea, eyeball or living world. |
| `ocean` | 342 | 373 `sea` | Those whose class is ocean world. |
| `eyeball` | 19 | 373 `sea` | Those whose class is eyeball world. |
| `sea-m` | 116 | 373 `sea` | Bodies in `sea` that go round a star, brown dwarf or remnant under 3900 K, themselves or with their planet. |
| `sea-k` | 75 | 373 `sea` | Bodies in `sea` that go round a star, brown dwarf or remnant from 3900 to 5300 K, themselves or with their planet. |
| `sea-g` | 45 | 373 `sea` | Bodies in `sea` that go round a star, brown dwarf or remnant from 5300 to 6000 K, themselves or with their planet. |
| `sea-f` | 75 | 373 `sea` | Bodies in `sea` that go round a star, brown dwarf or remnant from 6000 to 7500 K, themselves or with their planet. |
| `sea-hotter` | 62 | 373 `sea` | Bodies in `sea` that go round a star, brown dwarf or remnant of 7500 K or more, themselves or with their planet. |
| `frozen-sea` | 70 | 24 202 `solid` | Solid bodies whose class is frozen sea world. |
| `snowball` | 183 | 24 202 `solid` | Solid bodies whose class is snowball world. |
| `steam` | 2 974 | 24 202 `solid` | Solid bodies whose class is steam world, steam body or steam lump. |
| `steam-m` | 380 | 2 974 `steam` | Bodies in `steam` that go round a star, brown dwarf or remnant under 3900 K, themselves or with their planet. |
| `steam-k` | 533 | 2 974 `steam` | Bodies in `steam` that go round a star, brown dwarf or remnant from 3900 to 5300 K, themselves or with their planet. |
| `steam-g` | 341 | 2 974 `steam` | Bodies in `steam` that go round a star, brown dwarf or remnant from 5300 to 6000 K, themselves or with their planet. |
| `steam-f` | 893 | 2 974 `steam` | Bodies in `steam` that go round a star, brown dwarf or remnant from 6000 to 7500 K, themselves or with their planet. |
| `steam-hotter` | 827 | 2 974 `steam` | Bodies in `steam` that go round a star, brown dwarf or remnant of 7500 K or more, themselves or with their planet. |
| `steam-bar` | 2 943 | 2 974 `steam` | Bodies in `steam` under more than 1 bar of air. |
| `steam-mantle` | 157 | 2 943 `steam-bar` | Those within 1 K of the ground over a mantle of 2000 K (`rockHeatAt`) at the pressure of their air. |
| `steam-unwalked` | 2 665 | 2 943 `steam-bar` | Those whose climate is not followed through a past. |
| `veiled` | 314 | 24 202 `solid` | Solid bodies under more than 10 atmospheres of air whose class is named by the gas that leads it by mass, or is veiled world. |
| `lava` | 103 | 24 202 `solid` | Solid bodies whose class is lava world, lava body or lava lump. |
| `ice` | 14 455 | 24 202 `solid` | Solid bodies whose class is ice world, ice body or ice lump. |
| `desert` | 69 | 24 202 `solid` | Solid bodies whose class is desert world, desert body or desert lump. |
| `barren` | 5 661 | 24 202 `solid` | Solid bodies whose class is barren world, barren body or barren lump. |
| `molten-some` | 2 992 | 24 202 `solid` | Solid bodies with some of their ground molten (`moltenOf` over 0). |
| `molten-half` | 2 862 | 24 202 `solid` | Solid bodies with half of their ground molten or more. |
| `oxygen-0.2` | 171 | 24 202 `solid` | Solid bodies under more than 0.2 bar of oxygen. |
| `oxygen-1` | 156 | 24 202 `solid` | Solid bodies under more than 1 bar of oxygen. |
| `oxygen-10` | 149 | 24 202 `solid` | Solid bodies under more than 10 bar of oxygen. |
| `oxygen-100` | 137 | 24 202 `solid` | Solid bodies under more than 100 bar of oxygen. |
| `oxygen-1000` | 101 | 24 202 `solid` | Solid bodies under more than 1000 bar of oxygen. |
| `oxygen-10000` | 14 | 24 202 `solid` | Solid bodies under more than 10000 bar of oxygen. |
| `oxygen-0.2-sea` | 1 | 171 `oxygen-0.2` | Those that are in `sea`. |
| `methane-1` | 118 | 24 202 `solid` | Solid bodies whose rock gave gas that reduces, holding more than 1 in a million of methane by mole, from their rock and the life in it. |
| `methane-10` | 103 | 24 202 `solid` | Solid bodies whose rock gave gas that reduces, holding more than 10 in a million of methane by mole, from their rock and the life in it. |
| `dioxide-0.1` | 714 | 24 202 `solid` | Solid bodies under more than 0.1 bar of carbon dioxide. |
| `capped` | 83 | 24 202 `solid` | Solid bodies whose cap of carbon dioxide covers the coldest tenth of them (`CAPPED`) over a cage of clathrate, so what it cannot hold there sinks. |
| `thin` | 18 378 | 24 202 `solid` | Solid bodies under less than 10 mbar of air. |
| `thin-100m` | 12 740 | 18 378 `thin` | Those with more than 100 m of water outside their rock, laid over them as ice of 917 kg/m³. |
| `thin-100m-iced` | 12 568 | 12 740 `thin-100m` | Those of them with ice over 0.95 of their face or more. |
| `thin-100m-warm` | 16 | 12 740 `thin-100m` | Those of them whose warmest band is over 273.15 K in the mean of the year. |
| `thin-1km` | 12 631 | 18 378 `thin` | Those with more than 1 km of water outside their rock, laid over them as ice of 917 kg/m³. |
| `thin-1km-iced` | 12 522 | 12 631 `thin-1km` | Those of them with ice over 0.95 of their face or more. |
| `thin-1km-warm` | 7 | 12 631 `thin-1km` | Those of them whose warmest band is over 273.15 K in the mean of the year. |
| `thin-10km` | 11 884 | 18 378 `thin` | Those with more than 10 km of water outside their rock, laid over them as ice of 917 kg/m³. |
| `thin-10km-iced` | 11 869 | 11 884 `thin-10km` | Those of them with ice over 0.95 of their face or more. |
| `thin-10km-warm` | 4 | 11 884 `thin-10km` | Those of them whose warmest band is over 273.15 K in the mean of the year. |
| `walked` | 3 495 | 24 202 `solid` | Solid bodies whose climate is followed through a past of one step or more; that of the others is found at the age read alone. |
| `zone` | 399 | 24 202 `solid` | Solid bodies of 0.1 to 10 Earths with 10^-5 of their mass or more as water outside their rock, between the runaway greenhouse for their mass and the maximum greenhouse of Kopparapu and others (2014) of a star on the main sequence of 2600 to 7200 K. |
| `zone-open` | 79 | 399 `zone` | Those with 10 mbar of air or more and open water, below 330 K. |
| `zone-hot` | 93 | 399 `zone` | Those with 10 mbar of air or more at 330 K or more. |
| `zone-cycling` | 0 | 399 `zone` | Those with 10 mbar of air or more and no open water, below 330 K, whose last step of the past takes turns between frozen and open. |
| `zone-frozen` | 88 | 399 `zone` | Those with 10 mbar of air or more and no open water, below 330 K, that do not cycle. |
| `zone-thin` | 139 | 399 `zone` | Those under less than 10 mbar of air. |
| `braked` | 4 648 | 24 202 `solid` | Solid bodies that circle a star, brown dwarf or remnant and whose spin it has braked to a whole or half number of turns an orbit. |
| `braked-1` | 4 574 | 4 648 `braked` | Those that turn once an orbit. |
| `braked-3:2` | 55 | 4 648 `braked` | Those that turn three times in two orbits. |
| `living` | 94 | 24 202 `solid` | Solid bodies alive at their age. |
| `living-m` | 79 | 94 `living` | Bodies in `living` that go round a star, brown dwarf or remnant under 3900 K, themselves or with their planet. |
| `living-k` | 7 | 94 `living` | Bodies in `living` that go round a star, brown dwarf or remnant from 3900 to 5300 K, themselves or with their planet. |
| `living-g` | 1 | 94 `living` | Bodies in `living` that go round a star, brown dwarf or remnant from 5300 to 6000 K, themselves or with their planet. |
| `living-f` | 6 | 94 `living` | Bodies in `living` that go round a star, brown dwarf or remnant from 6000 to 7500 K, themselves or with their planet. |
| `living-hotter` | 1 | 94 `living` | Bodies in `living` that go round a star, brown dwarf or remnant of 7500 K or more, themselves or with their planet. |
| `living-methane-10` | 37 | 94 `living` | Those holding more than 10 in a million of methane by mole. |
| `living-methane-100` | 33 | 94 `living` | Those holding more than 100 in a million of methane by mole, the least of the Archean. |
| `living-haze-due` | 22 | 33 `living-methane-100` | Those whose methane is at least a tenth of their carbon dioxide by mole, where haze would form; haze is not made. |
| `living-oxygen` | 0 | 94 `living` | Those whose oxygen is over 10^-5 of the Earth's now, 0.2095 by mole, from life or not. |
| `living-oxygenic` | 2 | 94 `living` | Those whose life makes oxygen at their age. |
| `living-oxygenic-risen` | 0 | 2 `living-oxygenic` | Those whose oxygen is over 10^-5 of the Earth's now. |
| `living-ever` | 154 | 24 202 `solid` | Solid bodies in which life began at least once. |
| `living-again` | 80 | 154 `living-ever` | Those in which it began again after an end. |
| `living-ended-dry` | 30 | 154 `living-ever` | Those not alive at their age whose life last ended as their sea dried away. |
| `living-ended-hot` | 4 | 154 `living-ever` | Those not alive at their age whose life last ended as their coldest band passed 395 K. |
| `window` | 341 | 24 202 `solid` | Solid bodies whose window to life was ever open, by the surface or by vents. |
| `window-surface` | 0 | 341 `window` | Those open by the surface alone. |
| `window-vents` | 332 | 341 `window` | Those open by vents alone. |
| `window-both` | 9 | 341 `window` | Those open by both, at one time or another. |
| `habitable-lifeless` | 45 | 24 202 `solid` | Solid bodies with a billion years or more open to life under 395 K in which life never began. |
| `stars` | 1 985 | 27 435 `bodies` | Bodies born as stars of 0.075 Suns or more, remnants among them. |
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
| `suns-fischer` | 4 | 237 `suns` | Those with a body of M sin i under 13 Jupiters on an orbit shorter than 4 years that moves them by more than 30 m/s along the sight. |
| `suns-fischer-poor` | 1 | 4 `suns-fischer` | Those with [Fe/H] from −0.5 to 0. |
| `suns-fischer-rich` | 2 | 4 `suns-fischer` | Those with [Fe/H] from +0.25 to +0.5. |
| `stars-light` | 568 | 1 702 `stars-prime` | Those of 0.2 to 0.6 Suns. |
| `stars-light-giant` | 0 | 568 `stars-light` | Those with a body of M sin i under 13 Jupiters inside 2.5 AU that moves them by more than 20 m/s along the sight. |
| `stars-heavy` | 6 | 1 985 `stars` | Those of 1.3 to 2.0 Suns whose class is a subgiant. |
| `stars-heavy-giant` | 0 | 6 `stars-heavy` | Those with a body of M sin i under 13 Jupiters inside 2.5 AU that moves them by more than 20 m/s along the sight. |
| `stars-surveyed` | 914 | 1 702 `stars-prime` | Those of 0.2 to 5 Suns with no other star giving a hundredth of their light or more 0.02 to 3 arcseconds from them on the sky at 45.2 parsecs. |
| `stars-surveyed-weighed` | 2408.9 | 914 `stars-surveyed` | Those weighed each by their mass over 1.75 Suns to the power −0.85, as equation 7 of Nielsen and others (2019) weighs brown dwarfs by the mass of their star. |
| `stars-imaging` | 173 | 914 `stars-surveyed` | Those of 1.5 to 5 Suns. |
| `stars-m` | 540 | 1 702 `stars-prime` | Those of 0.1 to 0.64 Suns whose every other star leaves an orbit of 30 AU round them stable by Holman and Wiegert (1999) at a stretch of 0.5. |
| `stars-m-light` | 421 | 540 `stars-m` | Those of 0.41 Suns or less. |
| `stars-m-light-giant` | 8 | 421 `stars-m-light` | Those with a planet of 1 to 13 Jupiters inside 20 AU. |
| `stars-m-heavy` | 119 | 540 `stars-m` | Those of over 0.41 Suns. |
| `stars-m-heavy-giant` | 18 | 119 `stars-m-heavy` | Those with a planet of 1 to 13 Jupiters inside 20 AU. |
| `stars-low` | 1 016 | 1 702 `stars-prime` | Those of 0.088 to 0.71 Suns. |
| `stars-low-hot` | 0 | 1 016 `stars-low` | Those with a planet of 0.6 to 2 Jupiter radii on an orbit of 1 to 10 days. |
| `fgk` | 368 | 1 702 `stars-prime` | Those from 3900 to 7500 K with no other star giving three quarters of their light or more. |
| `hab` | 245 | 1 702 `stars-prime` | Those from 4800 to 6300 K. |
| `hab-alone` | 87 | 245 `hab` | Those with no other star. |
| `lenses` | 829 | 1 702 `stars-prime` | Those of 0.1 to 1.1 Suns with no body of 0.03 of their mass or more, or that they are 0.03 of, at a separation on the sky of 0.1 to 10 times 8.1 AU times their mass in Suns. |
| `planets` | 16 409 | 27 435 `bodies` | Bodies with iron, rock or ice in them under 13 Jupiters that circle a star, brown dwarf or remnant. |
| `imaged` | 13 | 16 409 `planets` | Planets of 5 to 13 Jupiters from 10 to 100 AU around a star in `stars-imaging`, each counted. |
| `dwarfs` | 22 | 27 435 `bodies` | Bodies of 13 to 80 Jupiters from 10 to 100 AU around a star in `stars-surveyed`, born as a star or in the disk, each counted. |
| `giants` | 318 | 27 435 `bodies` | Bodies but stars of 0.075 Suns or more around a star, brown dwarf or remnant, of M sin i from 30 to 6000 Earths. |
| `giants-near` | 91 | 318 `giants` | Those within 5 AU. |
| `giants-stretch-0` | 55 | 91 `giants-near` | Those with a stretch from 0 to 0.1. |
| `giants-stretch-0.1` | 18 | 91 `giants-near` | Those with a stretch from 0.1 to 0.3. |
| `giants-stretch-0.3` | 13 | 91 `giants-near` | Those with a stretch from 0.3 to 0.5. |
| `giants-stretch-0.5` | 5 | 91 `giants-near` | Those with a stretch from 0.5 to 1. |
| `giants-sun` | 50 | 318 `giants` | Those that circle a star in `suns`. |
| `giants-sun-0.03` | 1 | 50 `giants-sun` | Those from 0.03 to 0.105 AU. |
| `giants-sun-0.1` | 2 | 50 `giants-sun` | Those from 0.105 to 0.37 AU. |
| `giants-sun-0.4` | 1 | 50 `giants-sun` | Those from 0.37 to 1.3 AU. |
| `giants-sun-1.3` | 11 | 50 `giants-sun` | Those from 1.3 to 4.6 AU. |
| `giants-sun-4.6` | 21 | 50 `giants-sun` | Those from 4.6 to 16 AU. |
| `giants-sun-16` | 9 | 50 `giants-sun` | Those from 16 to 30 AU. |
| `small-fgk` | 1 022 | 16 409 `planets` | Planets of 1 to 4 Earth radii on orbits of 0.5 to 128 days around a star in `fgk`. |
| `small-fgk-1-0.5` | 320 | 1 022 `small-fgk` | Those of 1 to 2 Earth radii on orbits of 0.5 to 8 days. |
| `small-fgk-1-8` | 363 | 1 022 `small-fgk` | Those of 1 to 2 Earth radii on orbits of 8 to 32 days. |
| `small-fgk-1-32` | 287 | 1 022 `small-fgk` | Those of 1 to 2 Earth radii on orbits of 32 to 128 days. |
| `small-fgk-2-0.5` | 22 | 1 022 `small-fgk` | Those of 2 to 4 Earth radii on orbits of 0.5 to 8 days. |
| `small-fgk-2-8` | 19 | 1 022 `small-fgk` | Those of 2 to 4 Earth radii on orbits of 8 to 32 days. |
| `small-fgk-2-32` | 11 | 1 022 `small-fgk` | Those of 2 to 4 Earth radii on orbits of 32 to 128 days. |
| `hab-zone` | 120 | 16 409 `planets` | Planets of 0.5 to 1.5 Earth radii around a star in `hab` whose light at their half-axis lies between the runaway greenhouse of an Earth and the maximum greenhouse of Kopparapu and others (2014). |
| `hab-zone-alone` | 38 | 120 `hab-zone` | Those whose star has no other star. |
| `lenses-cold` | 168 | 16 409 `planets` | Planets around a star in `lenses` of 5·10^-5 to 0.03 of its mass whose separation on the sky over 8.1 AU times its mass in Suns, the separation of Suzuki and others (2016), is from 0.3 to 5. |
| `pairs` | 1 875 | 16 409 `planets` | Planets of 1 Earth radius or more on orbits shorter than 100 days with another such planet next inside them around their star: each pair counted by its outer planet. |
| `pairs-hill-10` | 87 | 1 875 `pairs` | Those whose orbits lie under 10 mutual Hill radii apart. |
| `pairs-hill-20` | 722 | 1 875 `pairs` | Those whose orbits lie 10 to 20 mutual Hill radii apart. |
| `pairs-hill-wide` | 1 066 | 1 875 `pairs` | Those whose orbits lie 20 or more mutual Hill radii apart. |
| `pairs-like` | 1 533 | 1 875 `pairs` | Those whose outer planet is under 1.14 times as wide as the inner one. |
| `pairs-larger` | 835 | 1 875 `pairs` | Those whose outer planet is the larger. |
| `inner-many` | 2 420 | 16 409 `planets` | Planets of 1 Earth radius or more on orbits shorter than 100 days with another such planet around their star. |
| `inner-many-round` | 2 172 | 2 420 `inner-many` | Those with a stretch under 0.05. |
| `inner-many-stretched` | 112 | 2 420 `inner-many` | Those with a stretch of 0.1 or more. |
| `rocky` | 341 | 16 409 `planets` | Planets of 0.5 to 10 Earths under 2 Earth radii with no gas from the disk and under 0.05 of ice around a star in its prime of 4500 to 6500 K. |
| `rocky-poor` | 0 | 341 `rocky` | Those whose iron is under 0.25 of their iron and rock. |
| `rocky-rich` | 0 | 341 `rocky` | Those whose iron is of 0.40 or more of their iron and rock. |
| `rocky-below` | 0 | 341 `rocky` | Those whose iron share is under that of the solids of their cloud by more than 0.05 inside the sulfur line. |
| `rocky-own` | 339 | 341 `rocky` | Those whose iron share is within 0.05 of that of the solids of their cloud inside the sulfur line. |
| `rocky-above` | 2 | 341 `rocky` | Those whose iron share is over that of the solids of their cloud by 0.05 or more inside the sulfur line. |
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
| 0.1 to 0.18 | 202 | 0 |
| 0.18 to 0.32 | 204 | 17 |
| 0.32 to 0.56 | 186 | 36 |
| 0.56 to 0.8 | 118 | 43 |
| 0.8 to 1 | 70 | 32 |
| 1 to 1.25 | 89 | 40 |
| 1.25 to 1.6 | 97 | 54 |
| 1.6 to 2 | 72 | 55 |

S_bin as Moe and Kratter (2021) define it: the share of hosts with a companion of at least 0.075 Suns in a range over that share of the stars of their masses, each bin of mass weighed by its hosts, with the Poisson error of the hosts. Within 32 AU the range is of the half-axis, as radial velocities find it; from 32 to 320 AU of the separation on the sky, as imaging finds it, and of companions in their prime only. Beside it the measured S_bin.

| Range (AU) | By | Stars with one | Hosts with one | Hosts with one if as the stars | S_bin | Measured |
| --- | --- | ---: | ---: | ---: | ---: | --- |
| 0 to 1 | half-axis | 60 | 0 | 18.95 | 0.00 ± 0.05 | 0, their model |
| 1 to 3.2 | half-axis | 46 | 0 | 12.83 | 0.00 ± 0.08 | under 0.07 |
| 3.2 to 10 | half-axis | 52 | 3 | 16.18 | 0.19 ± 0.11 | 0.14 (0.06 to 0.25) |
| 10 to 32 | half-axis | 51 | 7 | 14.79 | 0.47 ± 0.18 | 0.29 (0.19 to 0.48) |
| 32 to 100 | sky | 43 | 14 | 17.63 | 0.79 ± 0.21 | 0.62 (0.39 to 0.85) |
| 100 to 320 | sky | 24 | 16 | 10.34 | 1.55 ± 0.39 | 0.87 (0.65 to 1.09) |

Tracks: the planets in gas under 0.3 Jupiters, whose heat from inside is read from the table of tracks of cooling (`GAS_COOLINGS` in `src/coolings.ts`), and those of them past where it was made. Each of these reads the value the table has at its edge.

| Planets | Number |
| --- | ---: |
| read from the table | 764 |
| lighter than its lightest | 0 |
| next to a share of gas at which the full track finds no width | 0 |

Flaws: solid bodies whose parts disagree with each other by `flawsOf`, the flaws `pnpm consistency` finds, in each system above at its own age and in the first 1 000 made again at 0.03 billion years. A flaw fails the census, naming its seed, body and flaw, and no sheet is written, so each count of flawed bodies here is 0.

| Read at | Systems | Solid bodies | Flawed |
| --- | ---: | ---: | ---: |
| its own age | 1 500 | 24 202 | 0 |
| 0.03 billion years | 1 000 | 10 977 | 0 |

Detail: the solid bodies of the first 200 systems, each made again at details 2 and 4 right after detail 1, its answer at each read by the name of the body (issue #45). An answer that hangs on the length of a step is a fault of the model.

| Row | Number | Of | What is counted |
| --- | ---: | ---: | --- |
| `detail-bodies` | 3 323 |  | Solid bodies found by their name in their system at detail 1 and at 2. |
| `detail-lone` | 0 |  | Solid bodies found at detail 1 or at 2 but not at both. |
| `detail-heat` | 67 | 3 323 `detail-bodies` | Those whose heat differs by more than 5 K between detail 1 and 2. |
| `detail-class` | 7 | 3 323 `detail-bodies` | Those of another class at detail 2 than at 1. |
| `detail-life` | 0 | 3 323 `detail-bodies` | Those that hold life at detail 1 or at 2 but not at both. |
| `detail-oxygen` | 3 | 3 323 `detail-bodies` | Those whose oxygen differs by more than a factor of 2 between detail 1 and 2, less than 0.01 bar counting as that. |
| `detail-unsettled` | 35 | 3 323 `detail-bodies` | Those whose heat at detail 4 is more than 5 K from that at 2 and further from it than 0.5 of the gap between 1 and 2, or whose class at 4 is not that at 2, or that are not found at 4. |

Turns: the past each solid body of the first 200 systems keeps (`vent.past`), at each detail above, read step by step (issue #530). A body counts once in a row. Those of the turned rows and of the spikes for another cause are named below with the steps that put them there, the first shown with its neighbours. `docs/held.json` in `packages/nature` holds the counts of turns, of spikes for another cause and of issue #45 above; a count over the one held fails the census.

| Row | Number | What is counted |
| --- | ---: | --- |
| `detail-turned-1` | 0 | Bodies whose state of a step, laid, frozen through, flooded or open, differs from both its neighbours at two steps in a row, at detail 1. |
| `detail-spiked-other-1` | 28 | Bodies with a step after 10 million years more than 10 K from both its neighbours the same way, for another cause, at detail 1. |
| `detail-spiked-star-1` | 39 | Bodies with a step after 10 million years more than 10 K from both its neighbours the same way, where the light of the step stands more than a tenth from a neighbour's, at detail 1. |
| `detail-spiked-impact-1` | 10 | Bodies with a step after 10 million years more than 10 K from both its neighbours the same way, on the step where its record of impacts begins, at detail 1. |
| `detail-turned-2` | 0 | Bodies whose state of a step, laid, frozen through, flooded or open, differs from both its neighbours at two steps in a row, at detail 2. |
| `detail-spiked-other-2` | 43 | Bodies with a step after 10 million years more than 10 K from both its neighbours the same way, for another cause, at detail 2. |
| `detail-spiked-star-2` | 13 | Bodies with a step after 10 million years more than 10 K from both its neighbours the same way, where the light of the step stands more than a tenth from a neighbour's, at detail 2. |
| `detail-spiked-impact-2` | 24 | Bodies with a step after 10 million years more than 10 K from both its neighbours the same way, on the step where its record of impacts begins, at detail 2. |
| `detail-turned-4` | 0 | Bodies whose state of a step, laid, frozen through, flooded or open, differs from both its neighbours at two steps in a row, at detail 4. |
| `detail-spiked-other-4` | 39 | Bodies with a step after 10 million years more than 10 K from both its neighbours the same way, for another cause, at detail 4. |
| `detail-spiked-star-4` | 11 | Bodies with a step after 10 million years more than 10 K from both its neighbours the same way, where the light of the step stands more than a tenth from a neighbour's, at detail 4. |
| `detail-spiked-impact-4` | 21 | Bodies with a step after 10 million years more than 10 K from both its neighbours the same way, on the step where its record of impacts begins, at detail 4. |

- `detail-spiked-other-1`: seed 12 Nomis, barren world: 1 from 422 Myr, 302 / 320 / 301 K
- `detail-spiked-other-1`: seed 12 Susham, oxygen world: 2 from 5470 Myr, 986 / 880 / 912 K
- `detail-spiked-other-1`: seed 32 Norar, barren world: 1 from 237 Myr, 2055 / 2091 / 1830 K
- `detail-spiked-other-1`: seed 55 Kelith, snowball world: 1 from 23.9 Myr, 1817 / 126 / 137 K
- `detail-spiked-other-1`: seed 60 Mosham, barren world: 1 from 316 Myr, 2289 / 295 / 1403 K
- `detail-spiked-other-1`: seed 80 Aron, barren world: 1 from 42.2 Myr, 1962 / 638 / 1406 K
- `detail-spiked-other-1`: seed 80 Moon, barren world: 1 from 15.7 Myr, 675 / 687 / 414 K
- `detail-spiked-other-1`: seed 92 Moshax, lava world: 1 from 465 Myr, 1044 / 1000 / 1015 K
- `detail-spiked-other-1`: seed 92 Rinox, desert world: 1 from 252 Myr, 913 / 719 / 730 K
- `detail-spiked-other-1`: seed 105 Moves, carbon dioxide world: 2 from 37.0 Myr, 941 / 1299 / 1136 K
- `detail-spiked-other-1`: seed 105 Oltum, ocean world: 1 from 65.8 Myr, 320 / 362 / 343 K
- `detail-spiked-other-1`: seed 105 Oltun, steam world: 2 from 48.0 Myr, 1521 / 1533 / 1502 K
- `detail-spiked-other-1`: seed 105 Tashan, ocean world: 1 from 72.2 Myr, 280 / 356 / 333 K
- `detail-spiked-other-1`: seed 111 Kenom, barren world: 1 from 371 Myr, 3391 / 689 / 1408 K
- `detail-spiked-other-1`: seed 111 Tanox, barren world: 1 from 371 Myr, 760 / 668 / 782 K
- `detail-spiked-other-1`: seed 122 Motuis, carbon dioxide world: 3 from 2371 Myr, 2806 / 790 / 1572 K
- `detail-spiked-other-1`: seed 122 Nomim, carbon dioxide world: 2 from 2393 Myr, 2504 / 2517 / 727 K
- `detail-spiked-other-1`: seed 125 Taveon, carbon dioxide world: 1 from 220 Myr, 1860 / 349 / 1407 K
- `detail-spiked-other-1`: seed 126 Zenor, barren world: 1 from 11.8 Myr, 1400 / 518 / 535 K
- `detail-spiked-other-1`: seed 137 Molix, barren world: 1 from 422 Myr, 2573 / 379 / 1405 K
- `detail-spiked-other-1`: seed 142 Sulix, oxygen world: 2 from 2371 Myr, 2069 / 1875 / 1895 K
- `detail-spiked-other-1`: seed 151 Eltua, barren world: 1 from 178 Myr, 1589 / 278 / 1404 K
- `detail-spiked-other-1`: seed 151 Kel, oxygen world: 1 from 5623 Myr, 1986 / 1949 / 1961 K
- `detail-spiked-other-1`: seed 162 Hatur, carbon dioxide world: 1 from 316 Myr, 2125 / 2147 / 1401 K
- `detail-spiked-other-1`: seed 174 Olram, snowball world: 1 from 13.7 Myr, 330 / 318 / 333 K
- `detail-spiked-other-1`: seed 189 Oldol, oxygen world: 3 from 422 Myr, 2010 / 2023 / 1947 K
- `detail-spiked-other-1`: seed 193 Olx, barren world: 1 from 1000 Myr, 662 / 646 / 667 K
- `detail-spiked-other-1`: seed 193 Sushaa, steam world: 1 from 3063 Myr, 248 / 314 / 294 K
- `detail-spiked-other-2`: seed 7 Ellir, barren world: 1 from 13.3 Myr, 2543 / 524 / 1403 K
- `detail-spiked-other-2`: seed 7 Olves, barren world: 1 from 100 Myr, 2005 / 294 / 1402 K
- `detail-spiked-other-2`: seed 7 Rimion, barren world: 1 from 48.7 Myr, 2262 / 404 / 1404 K
- `detail-spiked-other-2`: seed 12 Keraa, barren world: 1 from 100 Myr, 2154 / 333 / 1402 K
- `detail-spiked-other-2`: seed 12 Nomis, barren world: 1 from 365 Myr, 2156 / 302 / 1403 K
- `detail-spiked-other-2`: seed 12 Oltua, barren world: 1 from 100 Myr, 2329 / 386 / 1405 K
- `detail-spiked-other-2`: seed 12 Susham, oxygen world: 4 from 1778 Myr, 2028 / 1995 / 2013 K
- `detail-spiked-other-2`: seed 32 Artum, oxygen world: 1 from 2054 Myr, 1981 / 1952 / 1967 K
- `detail-spiked-other-2`: seed 32 Hanor, barren world: 1 from 31.6 Myr, 2579 / 451 / 1402 K
- `detail-spiked-other-2`: seed 32 Kerath, barren world: 1 from 56.2 Myr, 2294 / 389 / 1402 K
- `detail-spiked-other-2`: seed 32 Mos, barren world: 1 from 649 Myr, 2019 / 2035 / 1962 K
- `detail-spiked-other-2`: seed 32 Motus, barren world: 1 from 75.0 Myr, 2246 / 343 / 1402 K
- `detail-spiked-other-2`: seed 32 Norar, barren world: 3 from 237 Myr, 2073 / 2092 / 1925 K
- `detail-spiked-other-2`: seed 32 Zedois, barren world: 1 from 13.3 Myr, 2774 / 560 / 1403 K
- `detail-spiked-other-2`: seed 32 Zedon, barren world: 1 from 13.3 Myr, 3066 / 696 / 1406 K
- `detail-spiked-other-2`: seed 34 Notun, desert world: 1 from 20.5 Myr, 411 / 400 / 413 K
- `detail-spiked-other-2`: seed 55 Arvem, barren world: 1 from 86.6 Myr, 2153 / 346 / 1404 K
- `detail-spiked-other-2`: seed 60 Mosham, barren world: 1 from 316 Myr, 2136 / 295 / 1403 K
- `detail-spiked-other-2`: seed 64 Arlis, barren world: 1 from 11.5 Myr, 2352 / 693 / 1403 K
- `detail-spiked-other-2`: seed 69 Vidoa, barren world: 1 from 154 Myr, 2077 / 2089 / 1786 K
- `detail-spiked-other-2`: seed 80 Aron, barren world: 1 from 36.5 Myr, 1963 / 638 / 1406 K
- `detail-spiked-other-2`: seed 105 Moves, carbon dioxide world: 2 from 36.8 Myr, 1148 / 1316 / 1134 K
- `detail-spiked-other-2`: seed 105 Oltun, steam world: 1 from 48.0 Myr, 1521 / 1533 / 1502 K
- `detail-spiked-other-2`: seed 105 Sumix, frozen sea world: 5 from 64.9 Myr, 357 / 584 / 569 K
- `detail-spiked-other-2`: seed 111 Kenom, barren world: 3 from 365 Myr, 3279 / 580 / 1408 K
- `detail-spiked-other-2`: seed 121 Sudoon, ice world: 1 from 20.9 Myr, 218 / 241 / 230 K
- `detail-spiked-other-2`: seed 122 Motuis, carbon dioxide world: 1 from 2054 Myr, 2806 / 784 / 1565 K
- `detail-spiked-other-2`: seed 122 Nomim, carbon dioxide world: 1 from 2380 Myr, 2597 / 724 / 1453 K
- `detail-spiked-other-2`: seed 125 Taveon, carbon dioxide world: 1 from 178 Myr, 1838 / 1855 / 1407 K
- `detail-spiked-other-2`: seed 126 Zenor, barren world: 1 from 11.8 Myr, 1400 / 518 / 535 K
- `detail-spiked-other-2`: seed 130 Moon, barren world: 2 from 42.2 Myr, 2150 / 2177 / 358 K
- `detail-spiked-other-2`: seed 137 Modos, barren world: 2 from 20.5 Myr, 2437 / 2451 / 545 K
- `detail-spiked-other-2`: seed 137 Molix, barren world: 1 from 487 Myr, 2332 / 379 / 1405 K
- `detail-spiked-other-2`: seed 137 Riliis, barren world: 1 from 20.5 Myr, 2682 / 487 / 1402 K
- `detail-spiked-other-2`: seed 142 Sulix, oxygen world: 2 from 2371 Myr, 1915 / 1844 / 1860 K
- `detail-spiked-other-2`: seed 144 Kelim, barren world: 1 from 866 Myr, 548 / 684 / 169 K
- `detail-spiked-other-2`: seed 149 Viral, barren world: 2 from 866 Myr, 2073 / 2018 / 2050 K
- `detail-spiked-other-2`: seed 162 Hatur, carbon dioxide world: 1 from 274 Myr, 2125 / 2141 / 2110 K
- `detail-spiked-other-2`: seed 163 Olshar, barren world: 2 from 13.3 Myr, 2171 / 2226 / 679 K
- `detail-spiked-other-2`: seed 174 Olram, snowball world: 1 from 13.3 Myr, 391 / 329 / 343 K
- `detail-spiked-other-2`: seed 189 Oldol, oxygen world: 2 from 1946 Myr, 624 / 596 / 607 K
- `detail-spiked-other-2`: seed 193 Olx, barren world: 3 from 115 Myr, 1407 / 2012 / 1412 K
- `detail-spiked-other-2`: seed 193 Sushaa, steam world: 1 from 3308 Myr, 249 / 315 / 293 K
- `detail-spiked-other-4`: seed 7 Ellir, barren world: 1 from 12.4 Myr, 2395 / 530 / 1403 K
- `detail-spiked-other-4`: seed 7 Han, barren world: 2 from 866 Myr, 2068 / 2049 / 2079 K
- `detail-spiked-other-4`: seed 7 Olves, barren world: 2 from 69.8 Myr, 2177 / 2126 / 2137 K
- `detail-spiked-other-4`: seed 7 Rimion, barren world: 1 from 45.3 Myr, 2193 / 408 / 1404 K
- `detail-spiked-other-4`: seed 12 Keraa, barren world: 1 from 115 Myr, 1963 / 328 / 1402 K
- `detail-spiked-other-4`: seed 12 Nomis, barren world: 3 from 294 Myr, 2204 / 2130 / 2158 K
- `detail-spiked-other-4`: seed 12 Oltua, barren world: 1 from 100 Myr, 2178 / 386 / 1405 K
- `detail-spiked-other-4`: seed 12 Susham, oxygen world: 1 from 6043 Myr, 913 / 935 / 908 K
- `detail-spiked-other-4`: seed 14 Elshath, barren world: 1 from 931 Myr, 95 / 106 / 93 K
- `detail-spiked-other-4`: seed 32 Artum, oxygen world: 1 from 2548 Myr, 1967 / 1986 / 1897 K
- `detail-spiked-other-4`: seed 32 Hanor, barren world: 1 from 31.6 Myr, 2384 / 451 / 1402 K
- `detail-spiked-other-4`: seed 32 Kerath, barren world: 1 from 52.3 Myr, 2205 / 393 / 1402 K
- `detail-spiked-other-4`: seed 32 Motus, barren world: 1 from 75.0 Myr, 2163 / 343 / 1402 K
- `detail-spiked-other-4`: seed 32 Zedois, barren world: 1 from 12.4 Myr, 2690 / 566 / 1403 K
- `detail-spiked-other-4`: seed 32 Zedon, barren world: 2 from 12.1 Myr, 1989 / 697 / 714 K
- `detail-spiked-other-4`: seed 39 Nodor, barren world: 1 from 15.4 Myr, 323 / 617 / 342 K
- `detail-spiked-other-4`: seed 55 Arvem, barren world: 1 from 86.6 Myr, 1773 / 346 / 1404 K
- `detail-spiked-other-4`: seed 59 Molil, lava world: 1 from 12.4 Myr, 1086 / 1074 / 1085 K
- `detail-spiked-other-4`: seed 60 Mosham, barren world: 1 from 316 Myr, 2028 / 295 / 1403 K
- `detail-spiked-other-4`: seed 64 Arlis, barren world: 2 from 10.7 Myr, 2351 / 2382 / 693 K
- `detail-spiked-other-4`: seed 80 Aron, barren world: 2 from 31.6 Myr, 1952 / 1963 / 638 K
- `detail-spiked-other-4`: seed 105 Sumix, sea world: 1 from 56.5 Myr, 354 / 441 / 424 K
- `detail-spiked-other-4`: seed 108 Armil, barren world: 1 from 800 Myr, 874 / 892 / 874 K
- `detail-spiked-other-4`: seed 111 Kenom, barren world: 2 from 365 Myr, 2968 / 580 / 1408 K
- `detail-spiked-other-4`: seed 121 Molir, steam world: 1 from 15.4 Myr, 3205 / 3166 / 3183 K
- `detail-spiked-other-4`: seed 121 Sudoon, ice world: 1 from 20.9 Myr, 218 / 241 / 215 K
- `detail-spiked-other-4`: seed 122 Motuis, carbon dioxide world: 1 from 2054 Myr, 2746 / 784 / 1565 K
- `detail-spiked-other-4`: seed 126 Zenor, barren world: 1 from 11.8 Myr, 1400 / 518 / 535 K
- `detail-spiked-other-4`: seed 130 Moon, barren world: 2 from 39.2 Myr, 2150 / 2169 / 1874 K
- `detail-spiked-other-4`: seed 137 Molix, barren world: 1 from 487 Myr, 2166 / 379 / 1405 K
- `detail-spiked-other-4`: seed 137 Riliis, barren world: 1 from 20.5 Myr, 2502 / 487 / 1402 K
- `detail-spiked-other-4`: seed 144 Kelim, barren world: 1 from 866 Myr, 561 / 716 / 601 K
- `detail-spiked-other-4`: seed 149 Viral, barren world: 2 from 866 Myr, 2033 / 2018 / 2033 K
- `detail-spiked-other-4`: seed 162 Hatur, carbon dioxide world: 1 from 274 Myr, 2125 / 2141 / 2110 K
- `detail-spiked-other-4`: seed 163 Hashaon, barren world: 1 from 54.3 Myr, 1822 / 514 / 527 K
- `detail-spiked-other-4`: seed 163 Olshar, barren world: 2 from 14.3 Myr, 2226 / 2274 / 679 K
- `detail-spiked-other-4`: seed 189 Oldol, oxygen world: 2 from 931 Myr, 1300 / 1289 / 1314 K
- `detail-spiked-other-4`: seed 193 Olx, barren world: 1 from 93.1 Myr, 2442 / 1086 / 1413 K
- `detail-spiked-other-4`: seed 193 Sushaa, steam world: 1 from 3365 Myr, 249 / 316 / 292 K

Unconverged: the systems in which each solver (`SOLVERS` in `src/solve.ts`) ran out of rounds before its tolerance, `rounds` without coming back to a round it had, in what they rest on while they were laid, at detail 1 for every system and at details 1, 2, 4 for the first 200. The row `number` is no solver: it counts the systems in which a value that is not a number was read, and stays 0. `rise-jump` closed round a jump of the climate itself, which no more rounds would meet. A result taken from a store carries the solvers that missed in it, so a system counts once however often it reads one. The count is a record: no answer reads it. A solver that seldom misses, any but `rounds`, `width`, `event`, `cold-trap`, `rime`, `rise`, `rise-jump`, is named below with the systems it missed in.

| Solver | detail 1, 1 500 systems | detail 1, first 200 | detail 2, first 200 | detail 4, first 200 |
| --- | ---: | ---: | ---: | ---: |
| `rounds` | 22 | 3 | 2 | 3 |
| `laying` | 0 | 0 | 0 | 0 |
| `leaving` | 0 | 0 | 0 | 0 |
| `width` | 50 | 5 | 5 | 5 |
| `walk-width` | 0 | 0 | 0 | 0 |
| `crossing` | 0 | 0 | 0 | 0 |
| `event` | 31 | 2 | 2 | 1 |
| `sending` | 0 | 0 | 0 | 0 |
| `root` | 0 | 0 | 0 | 0 |
| `relax` | 0 | 0 | 0 | 0 |
| `stirring` | 0 | 0 | 0 | 0 |
| `sharing` | 0 | 0 | 0 | 0 |
| `cold-trap` | 160 | 25 | 24 | 25 |
| `rime` | 457 | 60 | 58 | 58 |
| `rise` | 5 | 0 | 0 | 0 |
| `rise-jump` | 102 | 16 | 18 | 19 |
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
| `sea-heat` | 1 | 0 | 1 | 0 |
| `steps` | 14 | 0 | 0 | 0 |
| `wind` | 0 | 0 | 0 | 0 |
| `warmth` | 0 | 0 | 0 | 0 |
| `face` | 0 | 0 | 0 | 0 |

- `sea-heat`: seed 105 at detail 2
- `sea-heat`: seed 1355 at detail 1
- `steps`: seed 297 at detail 1
- `steps`: seed 446 at detail 1
- `steps`: seed 466 at detail 1
- `steps`: seed 476 at detail 1
- `steps`: seed 734 at detail 1
- `steps`: seed 884 at detail 1
- `steps`: seed 1009 at detail 1
- `steps`: seed 1094 at detail 1
- `steps`: seed 1176 at detail 1
- `steps`: seed 1223 at detail 1
- `steps`: seed 1328 at detail 1
- `steps`: seed 1335 at detail 1
- `steps`: seed 1417 at detail 1
- `steps`: seed 1435 at detail 1
