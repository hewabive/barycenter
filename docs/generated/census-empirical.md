Made by `pnpm census --layout empirical` from `packages/nature/src` a312dcefbafb9203, by the rows of `packages/nature/census` 7ee89bb05a8ea6b3: 1500 systems of the set first (seeds 1 and up) in the empirical layout.

Counted: 1500 of 1500 systems.

| Row | Number | Of | What is counted |
| --- | ---: | ---: | --- |
| `systems` | 1 500 |  | Systems made, each read at its own age. |
| `systems-sea` | 75 | 1 500 `systems` | Systems that hold a body counted in `sea`. |
| `bodies` | 14 437 |  | Bodies of those systems, stars, brown dwarfs and remnants among them. |
| `gas` | 4 396 | 14 437 `bodies` | Bodies with iron, rock or ice in them whose gas from the disk presses on what lies under it with 1000 bar or more: gas giants, ice giants and gas dwarfs, hot or not. |
| `solid` | 7 884 | 14 437 `bodies` | Bodies with iron, rock or ice in them that are not in `gas`: planets, moons and lumps. |
| `moons` | 5 551 | 7 884 `solid` | Solid bodies that circle a body with iron, rock or ice in it. |
| `sea` | 83 | 7 884 `solid` | Solid bodies with open water now: those whose class is ocean, sea, eyeball or living world. |
| `ocean` | 47 | 83 `sea` | Those whose class is ocean world. |
| `eyeball` | 1 | 83 `sea` | Those whose class is eyeball world. |
| `sea-m` | 24 | 83 `sea` | Bodies in `sea` that go round a star, brown dwarf or remnant under 3900 K, themselves or with their planet. |
| `sea-k` | 15 | 83 `sea` | Bodies in `sea` that go round a star, brown dwarf or remnant from 3900 to 5300 K, themselves or with their planet. |
| `sea-g` | 16 | 83 `sea` | Bodies in `sea` that go round a star, brown dwarf or remnant from 5300 to 6000 K, themselves or with their planet. |
| `sea-f` | 28 | 83 `sea` | Bodies in `sea` that go round a star, brown dwarf or remnant from 6000 to 7500 K, themselves or with their planet. |
| `sea-hotter` | 0 | 83 `sea` | Bodies in `sea` that go round a star, brown dwarf or remnant of 7500 K or more, themselves or with their planet. |
| `frozen-sea` | 33 | 7 884 `solid` | Solid bodies whose class is frozen sea world. |
| `snowball` | 121 | 7 884 `solid` | Solid bodies whose class is snowball world. |
| `steam` | 192 | 7 884 `solid` | Solid bodies whose class is steam world, steam body or steam lump. |
| `steam-m` | 61 | 192 `steam` | Bodies in `steam` that go round a star, brown dwarf or remnant under 3900 K, themselves or with their planet. |
| `steam-k` | 29 | 192 `steam` | Bodies in `steam` that go round a star, brown dwarf or remnant from 3900 to 5300 K, themselves or with their planet. |
| `steam-g` | 20 | 192 `steam` | Bodies in `steam` that go round a star, brown dwarf or remnant from 5300 to 6000 K, themselves or with their planet. |
| `steam-f` | 48 | 192 `steam` | Bodies in `steam` that go round a star, brown dwarf or remnant from 6000 to 7500 K, themselves or with their planet. |
| `steam-hotter` | 34 | 192 `steam` | Bodies in `steam` that go round a star, brown dwarf or remnant of 7500 K or more, themselves or with their planet. |
| `steam-bar` | 186 | 192 `steam` | Bodies in `steam` under more than 1 bar of air. |
| `steam-mantle` | 0 | 186 `steam-bar` | Those within 1 K of the ground over a mantle of 2000 K (`rockHeatAt`) at the pressure of their air. |
| `steam-unwalked` | 25 | 186 `steam-bar` | Those whose climate is not followed through a past. |
| `veiled` | 240 | 7 884 `solid` | Solid bodies under more than 10 atmospheres of air whose class is named by the gas that leads it by mass, or is veiled world. |
| `lava` | 52 | 7 884 `solid` | Solid bodies whose class is lava world, lava body or lava lump. |
| `ice` | 3 053 | 7 884 `solid` | Solid bodies whose class is ice world, ice body or ice lump. |
| `desert` | 224 | 7 884 `solid` | Solid bodies whose class is desert world, desert body or desert lump. |
| `barren` | 3 886 | 7 884 `solid` | Solid bodies whose class is barren world, barren body or barren lump. |
| `molten-some` | 248 | 7 884 `solid` | Solid bodies with some of their ground molten (`moltenOf` over 0). |
| `molten-half` | 187 | 7 884 `solid` | Solid bodies with half of their ground molten or more. |
| `oxygen-0.2` | 161 | 7 884 `solid` | Solid bodies under more than 0.2 bar of oxygen. |
| `oxygen-1` | 144 | 7 884 `solid` | Solid bodies under more than 1 bar of oxygen. |
| `oxygen-10` | 126 | 7 884 `solid` | Solid bodies under more than 10 bar of oxygen. |
| `oxygen-100` | 107 | 7 884 `solid` | Solid bodies under more than 100 bar of oxygen. |
| `oxygen-1000` | 64 | 7 884 `solid` | Solid bodies under more than 1000 bar of oxygen. |
| `oxygen-10000` | 18 | 7 884 `solid` | Solid bodies under more than 10000 bar of oxygen. |
| `oxygen-0.2-sea` | 7 | 161 `oxygen-0.2` | Those that are in `sea`. |
| `methane-1` | 326 | 7 884 `solid` | Solid bodies whose rock gave gas that reduces, holding more than 1 in a million of methane by mole, from their rock and the life in it. |
| `methane-10` | 294 | 7 884 `solid` | Solid bodies whose rock gave gas that reduces, holding more than 10 in a million of methane by mole, from their rock and the life in it. |
| `dioxide-0.1` | 550 | 7 884 `solid` | Solid bodies under more than 0.1 bar of carbon dioxide. |
| `capped` | 103 | 7 884 `solid` | Solid bodies whose cap of carbon dioxide covers the coldest tenth of them (`CAPPED`) over a cage of clathrate, so what it cannot hold there sinks. |
| `thin` | 6 733 | 7 884 `solid` | Solid bodies under less than 10 mbar of air. |
| `thin-100m` | 2 825 | 6 733 `thin` | Those with more than 100 m of water outside their rock, laid over them as ice of 917 kg/m³. |
| `thin-100m-iced` | 2 771 | 2 825 `thin-100m` | Those of them with ice over 0.95 of their face or more. |
| `thin-100m-warm` | 2 | 2 825 `thin-100m` | Those of them whose warmest band is over 273.15 K in the mean of the year. |
| `thin-1km` | 2 796 | 6 733 `thin` | Those with more than 1 km of water outside their rock, laid over them as ice of 917 kg/m³. |
| `thin-1km-iced` | 2 763 | 2 796 `thin-1km` | Those of them with ice over 0.95 of their face or more. |
| `thin-1km-warm` | 1 | 2 796 `thin-1km` | Those of them whose warmest band is over 273.15 K in the mean of the year. |
| `thin-10km` | 2 385 | 6 733 `thin` | Those with more than 10 km of water outside their rock, laid over them as ice of 917 kg/m³. |
| `thin-10km-iced` | 2 374 | 2 385 `thin-10km` | Those of them with ice over 0.95 of their face or more. |
| `thin-10km-warm` | 0 | 2 385 `thin-10km` | Those of them whose warmest band is over 273.15 K in the mean of the year. |
| `walked` | 1 779 | 7 884 `solid` | Solid bodies whose climate is followed through a past of one step or more; that of the others is found at the age read alone. |
| `zone` | 117 | 7 884 `solid` | Solid bodies of 0.1 to 10 Earths with 10^-5 of their mass or more as water outside their rock, between the runaway greenhouse for their mass and the maximum greenhouse of Kopparapu and others (2014) of a star on the main sequence of 2600 to 7200 K. |
| `zone-open` | 32 | 117 `zone` | Those with 10 mbar of air or more and open water, below 330 K. |
| `zone-hot` | 13 | 117 `zone` | Those with 10 mbar of air or more at 330 K or more. |
| `zone-cycling` | 6 | 117 `zone` | Those with 10 mbar of air or more and no open water, below 330 K, whose last step of the past takes turns between frozen and open. |
| `zone-frozen` | 41 | 117 `zone` | Those with 10 mbar of air or more and no open water, below 330 K, that do not cycle. |
| `zone-thin` | 25 | 117 `zone` | Those under less than 10 mbar of air. |
| `braked` | 1 073 | 7 884 `solid` | Solid bodies that circle a star, brown dwarf or remnant and whose spin it has braked to a whole or half number of turns an orbit. |
| `braked-1` | 1 021 | 1 073 `braked` | Those that turn once an orbit. |
| `braked-3:2` | 36 | 1 073 `braked` | Those that turn three times in two orbits. |
| `living` | 97 | 7 884 `solid` | Solid bodies alive at their age. |
| `living-m` | 15 | 97 `living` | Bodies in `living` that go round a star, brown dwarf or remnant under 3900 K, themselves or with their planet. |
| `living-k` | 33 | 97 `living` | Bodies in `living` that go round a star, brown dwarf or remnant from 3900 to 5300 K, themselves or with their planet. |
| `living-g` | 22 | 97 `living` | Bodies in `living` that go round a star, brown dwarf or remnant from 5300 to 6000 K, themselves or with their planet. |
| `living-f` | 26 | 97 `living` | Bodies in `living` that go round a star, brown dwarf or remnant from 6000 to 7500 K, themselves or with their planet. |
| `living-hotter` | 1 | 97 `living` | Bodies in `living` that go round a star, brown dwarf or remnant of 7500 K or more, themselves or with their planet. |
| `living-methane-10` | 70 | 97 `living` | Those holding more than 10 in a million of methane by mole. |
| `living-methane-100` | 67 | 97 `living` | Those holding more than 100 in a million of methane by mole, the least of the Archean. |
| `living-haze-due` | 14 | 67 `living-methane-100` | Those whose methane is at least a tenth of their carbon dioxide by mole, where haze would form; haze is not made. |
| `living-oxygen` | 0 | 97 `living` | Those whose oxygen is over 10^-5 of the Earth's now, 0.2095 by mole, from life or not. |
| `living-oxygenic` | 7 | 97 `living` | Those whose life makes oxygen at their age. |
| `living-oxygenic-risen` | 0 | 7 `living-oxygenic` | Those whose oxygen is over 10^-5 of the Earth's now. |
| `living-ever` | 134 | 7 884 `solid` | Solid bodies in which life began at least once. |
| `living-again` | 77 | 134 `living-ever` | Those in which it began again after an end. |
| `living-ended-dry` | 15 | 134 `living-ever` | Those not alive at their age whose life last ended as their sea dried away. |
| `living-ended-hot` | 7 | 134 `living-ever` | Those not alive at their age whose life last ended as their coldest band passed 395 K. |
| `window` | 261 | 7 884 `solid` | Solid bodies whose window to life was ever open, by the surface or by vents. |
| `window-surface` | 4 | 261 `window` | Those open by the surface alone. |
| `window-vents` | 165 | 261 `window` | Those open by vents alone. |
| `window-both` | 92 | 261 `window` | Those open by both, at one time or another. |
| `habitable-lifeless` | 50 | 7 884 `solid` | Solid bodies with a billion years or more open to life under 395 K in which life never began. |
| `stars` | 1 985 | 14 437 `bodies` | Bodies born as stars of 0.075 Suns or more, remnants among them. |
| `stars-poor` | 433 | 1 985 `stars` | Those with [Fe/H] under −0.2, the iron of the cloud of their system. |
| `stars-rich` | 210 | 1 985 `stars` | Those with [Fe/H] of +0.2 or more. |
| `stars-white` | 121 | 1 985 `stars` | Those whose class is white dwarf. |
| `stars-giant` | 31 | 1 985 `stars` | Those whose class is a giant of any shade, supergiants and subgiants not among them. |
| `stars-subgiant` | 13 | 1 985 `stars` | Those whose class is a subgiant of any shade. |
| `stars-prime` | 1 702 | 1 985 `stars` | Those in their prime, on the main sequence. |
| `suns` | 237 | 1 702 `stars-prime` | Those of 0.8 to 1.25 Suns. |
| `suns-giant` | 10 | 237 `suns` | Those with a body of M sin i under 13 Jupiters inside 2.5 AU that moves them by more than 20 m/s along the sight. |
| `suns-hot` | 0 | 237 `suns` | Those with a body of M sin i from 0.1 to 13 Jupiters on an orbit shorter than 10 days. |
| `suns-poor` | 124 | 237 `suns` | Those with [Fe/H] from −0.5 to 0. |
| `suns-rich` | 20 | 237 `suns` | Those with [Fe/H] from +0.25 to +0.5. |
| `suns-fischer` | 8 | 237 `suns` | Those with a body of M sin i under 13 Jupiters on an orbit shorter than 4 years that moves them by more than 30 m/s along the sight. |
| `suns-fischer-poor` | 1 | 8 `suns-fischer` | Those with [Fe/H] from −0.5 to 0. |
| `suns-fischer-rich` | 2 | 8 `suns-fischer` | Those with [Fe/H] from +0.25 to +0.5. |
| `stars-light` | 568 | 1 702 `stars-prime` | Those of 0.2 to 0.6 Suns. |
| `stars-light-giant` | 19 | 568 `stars-light` | Those with a body of M sin i under 13 Jupiters inside 2.5 AU that moves them by more than 20 m/s along the sight. |
| `stars-heavy` | 6 | 1 985 `stars` | Those of 1.3 to 2.0 Suns whose class is a subgiant. |
| `stars-heavy-giant` | 0 | 6 `stars-heavy` | Those with a body of M sin i under 13 Jupiters inside 2.5 AU that moves them by more than 20 m/s along the sight. |
| `stars-surveyed` | 915 | 1 702 `stars-prime` | Those of 0.2 to 5 Suns with no other star giving a hundredth of their light or more 0.02 to 3 arcseconds from them on the sky at 45.2 parsecs. |
| `stars-surveyed-weighed` | 2404.6 | 915 `stars-surveyed` | Those weighed each by their mass over 1.75 Suns to the power −0.85, as equation 7 of Nielsen and others (2019) weighs brown dwarfs by the mass of their star. |
| `stars-imaging` | 173 | 915 `stars-surveyed` | Those of 1.5 to 5 Suns. |
| `stars-m` | 540 | 1 702 `stars-prime` | Those of 0.1 to 0.64 Suns whose every other star leaves an orbit of 30 AU round them stable by Holman and Wiegert (1999) at a stretch of 0.5. |
| `stars-m-light` | 421 | 540 `stars-m` | Those of 0.41 Suns or less. |
| `stars-m-light-giant` | 8 | 421 `stars-m-light` | Those with a planet of 1 to 13 Jupiters inside 20 AU. |
| `stars-m-heavy` | 119 | 540 `stars-m` | Those of over 0.41 Suns. |
| `stars-m-heavy-giant` | 11 | 119 `stars-m-heavy` | Those with a planet of 1 to 13 Jupiters inside 20 AU. |
| `stars-low` | 1 016 | 1 702 `stars-prime` | Those of 0.088 to 0.71 Suns. |
| `stars-low-hot` | 1 | 1 016 `stars-low` | Those with a planet of 0.6 to 2 Jupiter radii on an orbit of 1 to 10 days. |
| `fgk` | 368 | 1 702 `stars-prime` | Those from 3900 to 7500 K with no other star giving three quarters of their light or more. |
| `hab` | 245 | 1 702 `stars-prime` | Those from 4800 to 6300 K. |
| `hab-alone` | 87 | 245 `hab` | Those with no other star. |
| `lenses` | 798 | 1 702 `stars-prime` | Those of 0.1 to 1.1 Suns with no body of 0.03 of their mass or more, or that they are 0.03 of, at a separation on the sky of 0.1 to 10 times 8.1 AU times their mass in Suns. |
| `planets` | 6 667 | 14 437 `bodies` | Bodies with iron, rock or ice in them under 13 Jupiters that circle a star, brown dwarf or remnant. |
| `imaged` | 2 | 6 667 `planets` | Planets of 5 to 13 Jupiters from 10 to 100 AU around a star in `stars-imaging`, each counted. |
| `dwarfs` | 28 | 14 437 `bodies` | Bodies of 13 to 80 Jupiters from 10 to 100 AU around a star in `stars-surveyed`, born as a star or in the disk, each counted. |
| `giants` | 310 | 14 437 `bodies` | Bodies but stars of 0.075 Suns or more around a star, brown dwarf or remnant, of M sin i from 30 to 6000 Earths. |
| `giants-near` | 160 | 310 `giants` | Those within 5 AU. |
| `giants-stretch-0` | 56 | 160 `giants-near` | Those with a stretch from 0 to 0.1. |
| `giants-stretch-0.1` | 61 | 160 `giants-near` | Those with a stretch from 0.1 to 0.3. |
| `giants-stretch-0.3` | 28 | 160 `giants-near` | Those with a stretch from 0.3 to 0.5. |
| `giants-stretch-0.5` | 15 | 160 `giants-near` | Those with a stretch from 0.5 to 1. |
| `giants-sun` | 54 | 310 `giants` | Those that circle a star in `suns`. |
| `giants-sun-0.03` | 0 | 54 `giants-sun` | Those from 0.03 to 0.105 AU. |
| `giants-sun-0.1` | 6 | 54 `giants-sun` | Those from 0.105 to 0.37 AU. |
| `giants-sun-0.4` | 11 | 54 `giants-sun` | Those from 0.37 to 1.3 AU. |
| `giants-sun-1.3` | 19 | 54 `giants-sun` | Those from 1.3 to 4.6 AU. |
| `giants-sun-4.6` | 13 | 54 `giants-sun` | Those from 4.6 to 16 AU. |
| `giants-sun-16` | 2 | 54 `giants-sun` | Those from 16 to 30 AU. |
| `small-fgk` | 337 | 6 667 `planets` | Planets of 1 to 4 Earth radii on orbits of 0.5 to 128 days around a star in `fgk`. |
| `small-fgk-1-0.5` | 20 | 337 `small-fgk` | Those of 1 to 2 Earth radii on orbits of 0.5 to 8 days. |
| `small-fgk-1-8` | 56 | 337 `small-fgk` | Those of 1 to 2 Earth radii on orbits of 8 to 32 days. |
| `small-fgk-1-32` | 102 | 337 `small-fgk` | Those of 1 to 2 Earth radii on orbits of 32 to 128 days. |
| `small-fgk-2-0.5` | 17 | 337 `small-fgk` | Those of 2 to 4 Earth radii on orbits of 0.5 to 8 days. |
| `small-fgk-2-8` | 47 | 337 `small-fgk` | Those of 2 to 4 Earth radii on orbits of 8 to 32 days. |
| `small-fgk-2-32` | 95 | 337 `small-fgk` | Those of 2 to 4 Earth radii on orbits of 32 to 128 days. |
| `hab-zone` | 86 | 6 667 `planets` | Planets of 0.5 to 1.5 Earth radii around a star in `hab` whose light at their half-axis lies between the runaway greenhouse of an Earth and the maximum greenhouse of Kopparapu and others (2014). |
| `hab-zone-alone` | 42 | 86 `hab-zone` | Those whose star has no other star. |
| `lenses-cold` | 322 | 6 667 `planets` | Planets around a star in `lenses` of 5·10^-5 to 0.03 of its mass whose separation on the sky over 8.1 AU times its mass in Suns, the separation of Suzuki and others (2016), is from 0.3 to 5. |
| `pairs` | 2 206 | 6 667 `planets` | Planets of 1 Earth radius or more on orbits shorter than 100 days with another such planet next inside them around their star: each pair counted by its outer planet. |
| `pairs-hill-10` | 6 | 2 206 `pairs` | Those whose orbits lie under 10 mutual Hill radii apart. |
| `pairs-hill-20` | 1 523 | 2 206 `pairs` | Those whose orbits lie 10 to 20 mutual Hill radii apart. |
| `pairs-hill-wide` | 677 | 2 206 `pairs` | Those whose orbits lie 20 or more mutual Hill radii apart. |
| `pairs-like` | 1 368 | 2 206 `pairs` | Those whose outer planet is under 1.14 times as wide as the inner one. |
| `pairs-larger` | 1 140 | 2 206 `pairs` | Those whose outer planet is the larger. |
| `inner-many` | 2 987 | 6 667 `planets` | Planets of 1 Earth radius or more on orbits shorter than 100 days with another such planet around their star. |
| `inner-many-round` | 2 091 | 2 987 `inner-many` | Those with a stretch under 0.05. |
| `inner-many-stretched` | 322 | 2 987 `inner-many` | Those with a stretch of 0.1 or more. |
| `rocky` | 261 | 6 667 `planets` | Planets of 0.5 to 10 Earths under 2 Earth radii with no gas from the disk and under 0.05 of ice around a star in its prime of 4500 to 6500 K. |
| `rocky-poor` | 1 | 261 `rocky` | Those whose iron is under 0.25 of their iron and rock. |
| `rocky-rich` | 4 | 261 `rocky` | Those whose iron is of 0.40 or more of their iron and rock. |
| `rocky-below` | 0 | 261 `rocky` | Those whose iron share is under that of the solids of their cloud by more than 0.05 inside the sulfur line. |
| `rocky-own` | 210 | 261 `rocky` | Those whose iron share is within 0.05 of that of the solids of their cloud inside the sulfur line. |
| `rocky-above` | 51 | 261 `rocky` | Those whose iron share is over that of the solids of their cloud by 0.05 or more inside the sulfur line. |
| `young-3` | 36 | 1 985 `stars` | Stars of 0.13 Suns or more read at under 3 million years. |
| `young-3-gas` | 19 | 36 `young-3` | Those with a disk that holds gas and dust and reaches in to where dust is 900 K or hotter, the square of 1500 K over 900 K times the edge where it is 1500 K. |
| `young-10` | 29 | 1 985 `stars` | Stars of 0.85 Suns or more read at from 3 to 10 million years. |
| `young-10-gas` | 0 | 29 `young-10` | Those with a disk that holds gas and dust and reaches in to where dust is 900 K or hotter, the square of 1500 K over 900 K times the edge where it is 1500 K. |
| `slow-empirical` | 0 |  | Systems ended as over their time, which no other row counts. |

Metals: [Fe/H] of the bodies in `stars`, the iron of the cloud of their system, each star counted once, to the nearest 0.001. Beside it what Casagrande and others (2011, their table 1) find for the stars near the Sun.

| Row | Value | Measured | What it is |
| --- | ---: | ---: | --- |
| `metals-mean` | −0.060 | −0.04 to −0.02 | Their mean. |
| `metals-median` | −0.051 | −0.02 to −0.01 | Their median. |
| `metals-spread` | 0.223 | 0.19 to 0.21 | The root of the mean square of what each is off their mean. |

S_bin: stars of 0.1 to 2 Suns in their prime, alone in their system or at least as heavy as each star of at least 0.075 Suns they circle or that circles them. A star hosts when a body under 13 Jupiters of at least 1 Earth goes round it inside its nearest companion in under 300 days.

| Mass (Suns) | Stars | Hosts |
| --- | ---: | ---: |
| 0.1 to 0.18 | 202 | 180 |
| 0.18 to 0.32 | 204 | 149 |
| 0.32 to 0.56 | 186 | 107 |
| 0.56 to 0.8 | 118 | 74 |
| 0.8 to 1 | 70 | 45 |
| 1 to 1.25 | 89 | 37 |
| 1.25 to 1.6 | 97 | 36 |
| 1.6 to 2 | 72 | 15 |

S_bin as Moe and Kratter (2021) define it: the share of hosts with a companion of at least 0.075 Suns in a range over that share of the stars of their masses, each bin of mass weighed by its hosts, with the Poisson error of the hosts. Within 32 AU the range is of the half-axis, as radial velocities find it; from 32 to 320 AU of the separation on the sky, as imaging finds it, and of companions in their prime only. Beside it the measured S_bin.

| Range (AU) | By | Stars with one | Hosts with one | Hosts with one if as the stars | S_bin | Measured |
| --- | --- | ---: | ---: | ---: | ---: | --- |
| 0 to 1 | half-axis | 60 | 0 | 33.76 | 0.00 ± 0.03 | 0, their model |
| 1 to 3.2 | half-axis | 46 | 3 | 26.75 | 0.11 ± 0.06 | under 0.07 |
| 3.2 to 10 | half-axis | 52 | 6 | 29.93 | 0.20 ± 0.08 | 0.14 (0.06 to 0.25) |
| 10 to 32 | half-axis | 51 | 10 | 30.34 | 0.33 ± 0.10 | 0.29 (0.19 to 0.48) |
| 32 to 100 | sky | 39 | 13 | 18.90 | 0.69 ± 0.19 | 0.62 (0.39 to 0.85) |
| 100 to 320 | sky | 26 | 13 | 13.13 | 0.99 ± 0.27 | 0.87 (0.65 to 1.09) |

Tracks: the planets in gas under 0.3 Jupiters, whose heat from inside is read from the table of tracks of cooling (`GAS_COOLINGS` in `src/coolings.ts`), and those of them past where it was made. Each of these reads the value the table has at its edge.

| Planets | Number |
| --- | ---: |
| read from the table | 4 142 |
| lighter than its lightest | 8 |
| next to a share of gas at which the full track finds no width | 572 |

Unconverged: the systems in which each solver (`SOLVERS` in `src/solve.ts`) ran out of rounds before its tolerance, `rounds` without coming back to a round it had, in what they rest on while they were laid, at detail 1. The row `number` is no solver: it counts the systems in which a value that is not a number was read, and stays 0. `rise-jump` closed round a jump of the climate itself, which no more rounds would meet. A result taken from a store carries the solvers that missed in it, so a system counts once however often it reads one. The count is a record: no answer reads it. A solver that seldom misses, any but `rounds`, `width`, `event`, `cold-trap`, `rime`, `rise`, `rise-jump`, is named below with the systems it missed in.

| Solver | detail 1, 1 500 systems |
| --- | ---: |
| `rounds` | 34 |
| `laying` | 0 |
| `leaving` | 0 |
| `width` | 35 |
| `walk-width` | 0 |
| `crossing` | 0 |
| `event` | 11 |
| `sending` | 0 |
| `root` | 0 |
| `relax` | 0 |
| `stirring` | 0 |
| `sharing` | 0 |
| `cold-trap` | 107 |
| `rime` | 210 |
| `rise` | 16 |
| `rise-jump` | 61 |
| `reach` | 0 |
| `loss-heat` | 0 |
| `orbit` | 0 |
| `vapor-heat` | 0 |
| `peak` | 0 |
| `ice-sending` | 0 |
| `vapor-flow` | 0 |
| `filling` | 0 |
| `escape` | 0 |
| `fled-share` | 0 |
| `fled-nitrogen` | 0 |
| `nights` | 0 |
| `number` | 0 |
| `mantle-oxygen` | 0 |
| `sea-heat` | 9 |
| `steps` | 0 |
| `heat-balance` | 0 |
| `wind` | 0 |
| `warmth` | 0 |
| `face` | 0 |
| `climate` | 0 |
| `outflow` | 0 |
| `envelope` | 0 |
| `held-carbon` | 95 |
| `held-turning` | 115 |

- `sea-heat`: seed 524 at detail 1
- `sea-heat`: seed 537 at detail 1
- `sea-heat`: seed 763 at detail 1
- `sea-heat`: seed 917 at detail 1
- `sea-heat`: seed 982 at detail 1
- `sea-heat`: seed 1042 at detail 1
- `sea-heat`: seed 1126 at detail 1
- `sea-heat`: seed 1142 at detail 1
- `sea-heat`: seed 1216 at detail 1
- `held-carbon`: seed 14 at detail 1
- `held-carbon`: seed 65 at detail 1
- `held-carbon`: seed 114 at detail 1
- `held-carbon`: seed 123 at detail 1
- `held-carbon`: seed 134 at detail 1
- `held-carbon`: seed 146 at detail 1
- `held-carbon`: seed 151 at detail 1
- `held-carbon`: seed 152 at detail 1
- `held-carbon`: seed 197 at detail 1
- `held-carbon`: seed 225 at detail 1
- `held-carbon`: seed 230 at detail 1
- `held-carbon`: seed 248 at detail 1
- `held-carbon`: seed 291 at detail 1
- `held-carbon`: seed 295 at detail 1
- `held-carbon`: seed 317 at detail 1
- `held-carbon`: seed 325 at detail 1
- `held-carbon`: seed 331 at detail 1
- `held-carbon`: seed 333 at detail 1
- `held-carbon`: seed 353 at detail 1
- `held-carbon`: seed 363 at detail 1
- `held-carbon`: seed 378 at detail 1
- `held-carbon`: seed 394 at detail 1
- `held-carbon`: seed 415 at detail 1
- `held-carbon`: seed 426 at detail 1
- `held-carbon`: seed 436 at detail 1
- `held-carbon`: seed 441 at detail 1
- `held-carbon`: seed 446 at detail 1
- `held-carbon`: seed 470 at detail 1
- `held-carbon`: seed 471 at detail 1
- `held-carbon`: seed 503 at detail 1
- `held-carbon`: seed 514 at detail 1
- `held-carbon`: seed 525 at detail 1
- `held-carbon`: seed 529 at detail 1
- `held-carbon`: seed 546 at detail 1
- `held-carbon`: seed 574 at detail 1
- `held-carbon`: seed 604 at detail 1
- `held-carbon`: seed 623 at detail 1
- `held-carbon`: seed 631 at detail 1
- `held-carbon`: seed 684 at detail 1
- `held-carbon`: seed 690 at detail 1
- `held-carbon`: seed 696 at detail 1
- `held-carbon`: seed 705 at detail 1
- `held-carbon`: seed 709 at detail 1
- `held-carbon`: seed 718 at detail 1
- `held-carbon`: seed 732 at detail 1
- `held-carbon`: seed 763 at detail 1
- `held-carbon`: seed 782 at detail 1
- `held-carbon`: seed 795 at detail 1
- `held-carbon`: seed 807 at detail 1
- `held-carbon`: seed 808 at detail 1
- `held-carbon`: seed 816 at detail 1
- `held-carbon`: seed 819 at detail 1
- `held-carbon`: seed 872 at detail 1
- `held-carbon`: seed 882 at detail 1
- `held-carbon`: seed 887 at detail 1
- `held-carbon`: seed 926 at detail 1
- `held-carbon`: seed 929 at detail 1
- `held-carbon`: seed 938 at detail 1
- `held-carbon`: seed 982 at detail 1
- `held-carbon`: seed 990 at detail 1
- `held-carbon`: seed 994 at detail 1
- `held-carbon`: seed 1005 at detail 1
- `held-carbon`: seed 1012 at detail 1
- `held-carbon`: seed 1013 at detail 1
- `held-carbon`: seed 1016 at detail 1
- `held-carbon`: seed 1042 at detail 1
- `held-carbon`: seed 1075 at detail 1
- `held-carbon`: seed 1081 at detail 1
- `held-carbon`: seed 1093 at detail 1
- `held-carbon`: seed 1095 at detail 1
- `held-carbon`: seed 1120 at detail 1
- `held-carbon`: seed 1125 at detail 1
- `held-carbon`: seed 1133 at detail 1
- `held-carbon`: seed 1139 at detail 1
- `held-carbon`: seed 1142 at detail 1
- `held-carbon`: seed 1177 at detail 1
- `held-carbon`: seed 1214 at detail 1
- `held-carbon`: seed 1216 at detail 1
- `held-carbon`: seed 1241 at detail 1
- `held-carbon`: seed 1242 at detail 1
- `held-carbon`: seed 1248 at detail 1
- `held-carbon`: seed 1279 at detail 1
- `held-carbon`: seed 1280 at detail 1
- `held-carbon`: seed 1285 at detail 1
- `held-carbon`: seed 1298 at detail 1
- `held-carbon`: seed 1299 at detail 1
- `held-carbon`: seed 1331 at detail 1
- `held-carbon`: seed 1343 at detail 1
- `held-carbon`: seed 1352 at detail 1
- `held-carbon`: seed 1378 at detail 1
- `held-carbon`: seed 1379 at detail 1
- `held-carbon`: seed 1386 at detail 1
- `held-carbon`: seed 1392 at detail 1
- `held-carbon`: seed 1489 at detail 1
- `held-carbon`: seed 1490 at detail 1
- `held-turning`: seed 53 at detail 1
- `held-turning`: seed 65 at detail 1
- `held-turning`: seed 69 at detail 1
- `held-turning`: seed 87 at detail 1
- `held-turning`: seed 101 at detail 1
- `held-turning`: seed 114 at detail 1
- `held-turning`: seed 121 at detail 1
- `held-turning`: seed 128 at detail 1
- `held-turning`: seed 134 at detail 1
- `held-turning`: seed 142 at detail 1
- `held-turning`: seed 146 at detail 1
- `held-turning`: seed 151 at detail 1
- `held-turning`: seed 152 at detail 1
- `held-turning`: seed 155 at detail 1
- `held-turning`: seed 162 at detail 1
- `held-turning`: seed 197 at detail 1
- `held-turning`: seed 225 at detail 1
- `held-turning`: seed 248 at detail 1
- `held-turning`: seed 266 at detail 1
- `held-turning`: seed 269 at detail 1
- `held-turning`: seed 271 at detail 1
- `held-turning`: seed 284 at detail 1
- `held-turning`: seed 291 at detail 1
- `held-turning`: seed 317 at detail 1
- `held-turning`: seed 325 at detail 1
- `held-turning`: seed 333 at detail 1
- `held-turning`: seed 353 at detail 1
- `held-turning`: seed 363 at detail 1
- `held-turning`: seed 378 at detail 1
- `held-turning`: seed 394 at detail 1
- `held-turning`: seed 426 at detail 1
- `held-turning`: seed 432 at detail 1
- `held-turning`: seed 436 at detail 1
- `held-turning`: seed 441 at detail 1
- `held-turning`: seed 446 at detail 1
- `held-turning`: seed 453 at detail 1
- `held-turning`: seed 455 at detail 1
- `held-turning`: seed 471 at detail 1
- `held-turning`: seed 503 at detail 1
- `held-turning`: seed 514 at detail 1
- `held-turning`: seed 524 at detail 1
- `held-turning`: seed 525 at detail 1
- `held-turning`: seed 529 at detail 1
- `held-turning`: seed 537 at detail 1
- `held-turning`: seed 546 at detail 1
- `held-turning`: seed 553 at detail 1
- `held-turning`: seed 566 at detail 1
- `held-turning`: seed 579 at detail 1
- `held-turning`: seed 590 at detail 1
- `held-turning`: seed 604 at detail 1
- `held-turning`: seed 623 at detail 1
- `held-turning`: seed 625 at detail 1
- `held-turning`: seed 628 at detail 1
- `held-turning`: seed 650 at detail 1
- `held-turning`: seed 670 at detail 1
- `held-turning`: seed 684 at detail 1
- `held-turning`: seed 687 at detail 1
- `held-turning`: seed 696 at detail 1
- `held-turning`: seed 705 at detail 1
- `held-turning`: seed 709 at detail 1
- `held-turning`: seed 732 at detail 1
- `held-turning`: seed 746 at detail 1
- `held-turning`: seed 763 at detail 1
- `held-turning`: seed 782 at detail 1
- `held-turning`: seed 795 at detail 1
- `held-turning`: seed 801 at detail 1
- `held-turning`: seed 807 at detail 1
- `held-turning`: seed 819 at detail 1
- `held-turning`: seed 861 at detail 1
- `held-turning`: seed 872 at detail 1
- `held-turning`: seed 887 at detail 1
- `held-turning`: seed 926 at detail 1
- `held-turning`: seed 929 at detail 1
- `held-turning`: seed 938 at detail 1
- `held-turning`: seed 979 at detail 1
- `held-turning`: seed 982 at detail 1
- `held-turning`: seed 990 at detail 1
- `held-turning`: seed 994 at detail 1
- `held-turning`: seed 996 at detail 1
- `held-turning`: seed 997 at detail 1
- `held-turning`: seed 1002 at detail 1
- `held-turning`: seed 1016 at detail 1
- `held-turning`: seed 1042 at detail 1
- `held-turning`: seed 1045 at detail 1
- `held-turning`: seed 1081 at detail 1
- `held-turning`: seed 1093 at detail 1
- `held-turning`: seed 1095 at detail 1
- `held-turning`: seed 1120 at detail 1
- `held-turning`: seed 1125 at detail 1
- `held-turning`: seed 1140 at detail 1
- `held-turning`: seed 1142 at detail 1
- `held-turning`: seed 1152 at detail 1
- `held-turning`: seed 1165 at detail 1
- `held-turning`: seed 1168 at detail 1
- `held-turning`: seed 1177 at detail 1
- `held-turning`: seed 1189 at detail 1
- `held-turning`: seed 1214 at detail 1
- `held-turning`: seed 1216 at detail 1
- `held-turning`: seed 1228 at detail 1
- `held-turning`: seed 1241 at detail 1
- `held-turning`: seed 1242 at detail 1
- `held-turning`: seed 1248 at detail 1
- `held-turning`: seed 1272 at detail 1
- `held-turning`: seed 1279 at detail 1
- `held-turning`: seed 1285 at detail 1
- `held-turning`: seed 1298 at detail 1
- `held-turning`: seed 1299 at detail 1
- `held-turning`: seed 1331 at detail 1
- `held-turning`: seed 1343 at detail 1
- `held-turning`: seed 1352 at detail 1
- `held-turning`: seed 1378 at detail 1
- `held-turning`: seed 1379 at detail 1
- `held-turning`: seed 1386 at detail 1
- `held-turning`: seed 1392 at detail 1
- `held-turning`: seed 1490 at detail 1
