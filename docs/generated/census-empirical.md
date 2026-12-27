Made by `pnpm census --layout empirical` from `packages/nature/src` c5916e1a1af59ce4, by the rows of `packages/nature/census` 987f0803945ec90f: 1500 systems of the set first (seeds 1 and up) in the empirical layout.

Counted: 1500 of 1500 systems.

| Row | Number | Of | What is counted |
| --- | ---: | ---: | --- |
| `systems` | 1 500 |  | Systems made, each read at its own age. |
| `systems-sea` | 77 | 1 500 `systems` | Systems that hold a body counted in `sea`. |
| `bodies` | 14 301 |  | Bodies of those systems, stars, brown dwarfs and remnants among them. |
| `gas` | 4 389 | 14 301 `bodies` | Bodies with iron, rock or ice in them whose gas from the disk presses on what lies under it with 1000 bar or more: gas giants, ice giants and gas dwarfs, hot or not. |
| `solid` | 7 755 | 14 301 `bodies` | Bodies with iron, rock or ice in them that are not in `gas`: planets, moons and lumps. |
| `moons` | 5 425 | 7 755 `solid` | Solid bodies that circle a body with iron, rock or ice in it. |
| `sea` | 86 | 7 755 `solid` | Solid bodies with open water now: those whose class is ocean, sea, eyeball or living world. |
| `ocean` | 48 | 86 `sea` | Those whose class is ocean world. |
| `eyeball` | 0 | 86 `sea` | Those whose class is eyeball world. |
| `sea-m` | 25 | 86 `sea` | Bodies in `sea` that go round a star, brown dwarf or remnant under 3900 K, themselves or with their planet. |
| `sea-k` | 15 | 86 `sea` | Bodies in `sea` that go round a star, brown dwarf or remnant from 3900 to 5300 K, themselves or with their planet. |
| `sea-g` | 18 | 86 `sea` | Bodies in `sea` that go round a star, brown dwarf or remnant from 5300 to 6000 K, themselves or with their planet. |
| `sea-f` | 28 | 86 `sea` | Bodies in `sea` that go round a star, brown dwarf or remnant from 6000 to 7500 K, themselves or with their planet. |
| `sea-hotter` | 0 | 86 `sea` | Bodies in `sea` that go round a star, brown dwarf or remnant of 7500 K or more, themselves or with their planet. |
| `frozen-sea` | 22 | 7 755 `solid` | Solid bodies whose class is frozen sea world. |
| `snowball` | 128 | 7 755 `solid` | Solid bodies whose class is snowball world. |
| `steam` | 193 | 7 755 `solid` | Solid bodies whose class is steam world, steam body or steam lump. |
| `steam-m` | 58 | 193 `steam` | Bodies in `steam` that go round a star, brown dwarf or remnant under 3900 K, themselves or with their planet. |
| `steam-k` | 32 | 193 `steam` | Bodies in `steam` that go round a star, brown dwarf or remnant from 3900 to 5300 K, themselves or with their planet. |
| `steam-g` | 18 | 193 `steam` | Bodies in `steam` that go round a star, brown dwarf or remnant from 5300 to 6000 K, themselves or with their planet. |
| `steam-f` | 50 | 193 `steam` | Bodies in `steam` that go round a star, brown dwarf or remnant from 6000 to 7500 K, themselves or with their planet. |
| `steam-hotter` | 35 | 193 `steam` | Bodies in `steam` that go round a star, brown dwarf or remnant of 7500 K or more, themselves or with their planet. |
| `steam-bar` | 189 | 193 `steam` | Bodies in `steam` under more than 1 bar of air. |
| `steam-mantle` | 3 | 189 `steam-bar` | Those within 1 K of the ground over a mantle of 2000 K (`rockHeatAt`) at the pressure of their air. |
| `steam-unwalked` | 24 | 189 `steam-bar` | Those whose climate is not followed through a past. |
| `veiled` | 238 | 7 755 `solid` | Solid bodies under more than 10 atmospheres of air whose class is named by the gas that leads it by mass, or is veiled world. |
| `lava` | 49 | 7 755 `solid` | Solid bodies whose class is lava world, lava body or lava lump. |
| `ice` | 2 958 | 7 755 `solid` | Solid bodies whose class is ice world, ice body or ice lump. |
| `desert` | 222 | 7 755 `solid` | Solid bodies whose class is desert world, desert body or desert lump. |
| `barren` | 3 859 | 7 755 `solid` | Solid bodies whose class is barren world, barren body or barren lump. |
| `molten-some` | 246 | 7 755 `solid` | Solid bodies with some of their ground molten (`moltenOf` over 0). |
| `molten-half` | 188 | 7 755 `solid` | Solid bodies with half of their ground molten or more. |
| `oxygen-0.2` | 156 | 7 755 `solid` | Solid bodies under more than 0.2 bar of oxygen. |
| `oxygen-1` | 135 | 7 755 `solid` | Solid bodies under more than 1 bar of oxygen. |
| `oxygen-10` | 116 | 7 755 `solid` | Solid bodies under more than 10 bar of oxygen. |
| `oxygen-100` | 98 | 7 755 `solid` | Solid bodies under more than 100 bar of oxygen. |
| `oxygen-1000` | 57 | 7 755 `solid` | Solid bodies under more than 1000 bar of oxygen. |
| `oxygen-10000` | 14 | 7 755 `solid` | Solid bodies under more than 10000 bar of oxygen. |
| `oxygen-0.2-sea` | 6 | 156 `oxygen-0.2` | Those that are in `sea`. |
| `methane-1` | 303 | 7 755 `solid` | Solid bodies whose rock gave gas that reduces, holding more than 1 in a million of methane by mole, from their rock and the life in it. |
| `methane-10` | 286 | 7 755 `solid` | Solid bodies whose rock gave gas that reduces, holding more than 10 in a million of methane by mole, from their rock and the life in it. |
| `dioxide-0.1` | 408 | 7 755 `solid` | Solid bodies under more than 0.1 bar of carbon dioxide. |
| `capped` | 102 | 7 755 `solid` | Solid bodies whose cap of carbon dioxide covers the coldest tenth of them (`CAPPED`) over a cage of clathrate, so what it cannot hold there sinks. |
| `thin` | 6 605 | 7 755 `solid` | Solid bodies under less than 10 mbar of air. |
| `thin-100m` | 2 730 | 6 605 `thin` | Those with more than 100 m of water outside their rock, laid over them as ice of 917 kg/m³. |
| `thin-100m-iced` | 2 672 | 2 730 `thin-100m` | Those of them with ice over 0.95 of their face or more. |
| `thin-100m-warm` | 2 | 2 730 `thin-100m` | Those of them whose warmest band is over 273.15 K in the mean of the year. |
| `thin-1km` | 2 700 | 6 605 `thin` | Those with more than 1 km of water outside their rock, laid over them as ice of 917 kg/m³. |
| `thin-1km-iced` | 2 663 | 2 700 `thin-1km` | Those of them with ice over 0.95 of their face or more. |
| `thin-1km-warm` | 2 | 2 700 `thin-1km` | Those of them whose warmest band is over 273.15 K in the mean of the year. |
| `thin-10km` | 2 298 | 6 605 `thin` | Those with more than 10 km of water outside their rock, laid over them as ice of 917 kg/m³. |
| `thin-10km-iced` | 2 288 | 2 298 `thin-10km` | Those of them with ice over 0.95 of their face or more. |
| `thin-10km-warm` | 1 | 2 298 `thin-10km` | Those of them whose warmest band is over 273.15 K in the mean of the year. |
| `walked` | 1 776 | 7 755 `solid` | Solid bodies whose climate is followed through a past of one step or more; that of the others is found at the age read alone. |
| `zone` | 117 | 7 755 `solid` | Solid bodies of 0.1 to 10 Earths with 10^-5 of their mass or more as water outside their rock, between the runaway greenhouse for their mass and the maximum greenhouse of Kopparapu and others (2014) of a star on the main sequence of 2600 to 7200 K. |
| `zone-open` | 33 | 117 `zone` | Those with 10 mbar of air or more and open water, below 330 K. |
| `zone-hot` | 13 | 117 `zone` | Those with 10 mbar of air or more at 330 K or more. |
| `zone-cycling` | 0 | 117 `zone` | Those with 10 mbar of air or more and no open water, below 330 K, whose last step of the past takes turns between frozen and open. |
| `zone-frozen` | 46 | 117 `zone` | Those with 10 mbar of air or more and no open water, below 330 K, that do not cycle. |
| `zone-thin` | 25 | 117 `zone` | Those under less than 10 mbar of air. |
| `braked` | 1 073 | 7 755 `solid` | Solid bodies that circle a star, brown dwarf or remnant and whose spin it has braked to a whole or half number of turns an orbit. |
| `braked-1` | 1 021 | 1 073 `braked` | Those that turn once an orbit. |
| `braked-3:2` | 36 | 1 073 `braked` | Those that turn three times in two orbits. |
| `living` | 97 | 7 755 `solid` | Solid bodies alive at their age. |
| `living-m` | 14 | 97 `living` | Bodies in `living` that go round a star, brown dwarf or remnant under 3900 K, themselves or with their planet. |
| `living-k` | 34 | 97 `living` | Bodies in `living` that go round a star, brown dwarf or remnant from 3900 to 5300 K, themselves or with their planet. |
| `living-g` | 22 | 97 `living` | Bodies in `living` that go round a star, brown dwarf or remnant from 5300 to 6000 K, themselves or with their planet. |
| `living-f` | 26 | 97 `living` | Bodies in `living` that go round a star, brown dwarf or remnant from 6000 to 7500 K, themselves or with their planet. |
| `living-hotter` | 1 | 97 `living` | Bodies in `living` that go round a star, brown dwarf or remnant of 7500 K or more, themselves or with their planet. |
| `living-methane-10` | 71 | 97 `living` | Those holding more than 10 in a million of methane by mole. |
| `living-methane-100` | 68 | 97 `living` | Those holding more than 100 in a million of methane by mole, the least of the Archean. |
| `living-haze-due` | 14 | 68 `living-methane-100` | Those whose methane is at least a tenth of their carbon dioxide by mole, where haze would form; haze is not made. |
| `living-oxygen` | 0 | 97 `living` | Those whose oxygen is over 10^-5 of the Earth's now, 0.2095 by mole, from life or not. |
| `living-oxygenic` | 7 | 97 `living` | Those whose life makes oxygen at their age. |
| `living-oxygenic-risen` | 0 | 7 `living-oxygenic` | Those whose oxygen is over 10^-5 of the Earth's now. |
| `living-ever` | 136 | 7 755 `solid` | Solid bodies in which life began at least once. |
| `living-again` | 78 | 136 `living-ever` | Those in which it began again after an end. |
| `living-ended-dry` | 14 | 136 `living-ever` | Those not alive at their age whose life last ended as their sea dried away. |
| `living-ended-hot` | 9 | 136 `living-ever` | Those not alive at their age whose life last ended as their coldest band passed 395 K. |
| `window` | 262 | 7 755 `solid` | Solid bodies whose window to life was ever open, by the surface or by vents. |
| `window-surface` | 2 | 262 `window` | Those open by the surface alone. |
| `window-vents` | 168 | 262 `window` | Those open by vents alone. |
| `window-both` | 92 | 262 `window` | Those open by both, at one time or another. |
| `habitable-lifeless` | 50 | 7 755 `solid` | Solid bodies with a billion years or more open to life under 395 K in which life never began. |
| `stars` | 1 985 | 14 301 `bodies` | Bodies born as stars of 0.075 Suns or more, remnants among them. |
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
| `stars-surveyed-weighed` | 2406.7 | 915 `stars-surveyed` | Those weighed each by their mass over 1.75 Suns to the power −0.85, as equation 7 of Nielsen and others (2019) weighs brown dwarfs by the mass of their star. |
| `stars-imaging` | 172 | 915 `stars-surveyed` | Those of 1.5 to 5 Suns. |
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
| `lenses` | 795 | 1 702 `stars-prime` | Those of 0.1 to 1.1 Suns with no body of 0.03 of their mass or more, or that they are 0.03 of, at a separation on the sky of 0.1 to 10 times 8.1 AU times their mass in Suns. |
| `planets` | 6 657 | 14 301 `bodies` | Bodies with iron, rock or ice in them under 13 Jupiters that circle a star, brown dwarf or remnant. |
| `imaged` | 2 | 6 657 `planets` | Planets of 5 to 13 Jupiters from 10 to 100 AU around a star in `stars-imaging`, each counted. |
| `dwarfs` | 28 | 14 301 `bodies` | Bodies of 13 to 80 Jupiters from 10 to 100 AU around a star in `stars-surveyed`, born as a star or in the disk, each counted. |
| `giants` | 310 | 14 301 `bodies` | Bodies but stars of 0.075 Suns or more around a star, brown dwarf or remnant, of M sin i from 30 to 6000 Earths. |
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
| `small-fgk` | 337 | 6 657 `planets` | Planets of 1 to 4 Earth radii on orbits of 0.5 to 128 days around a star in `fgk`. |
| `small-fgk-1-0.5` | 20 | 337 `small-fgk` | Those of 1 to 2 Earth radii on orbits of 0.5 to 8 days. |
| `small-fgk-1-8` | 56 | 337 `small-fgk` | Those of 1 to 2 Earth radii on orbits of 8 to 32 days. |
| `small-fgk-1-32` | 102 | 337 `small-fgk` | Those of 1 to 2 Earth radii on orbits of 32 to 128 days. |
| `small-fgk-2-0.5` | 17 | 337 `small-fgk` | Those of 2 to 4 Earth radii on orbits of 0.5 to 8 days. |
| `small-fgk-2-8` | 47 | 337 `small-fgk` | Those of 2 to 4 Earth radii on orbits of 8 to 32 days. |
| `small-fgk-2-32` | 95 | 337 `small-fgk` | Those of 2 to 4 Earth radii on orbits of 32 to 128 days. |
| `hab-zone` | 86 | 6 657 `planets` | Planets of 0.5 to 1.5 Earth radii around a star in `hab` whose light at their half-axis lies between the runaway greenhouse of an Earth and the maximum greenhouse of Kopparapu and others (2014). |
| `hab-zone-alone` | 42 | 86 `hab-zone` | Those whose star has no other star. |
| `lenses-cold` | 323 | 6 657 `planets` | Planets around a star in `lenses` of 5·10^-5 to 0.03 of its mass whose separation on the sky over 8.1 AU times its mass in Suns, the separation of Suzuki and others (2016), is from 0.3 to 5. |
| `pairs` | 2 199 | 6 657 `planets` | Planets of 1 Earth radius or more on orbits shorter than 100 days with another such planet next inside them around their star: each pair counted by its outer planet. |
| `pairs-hill-10` | 6 | 2 199 `pairs` | Those whose orbits lie under 10 mutual Hill radii apart. |
| `pairs-hill-20` | 1 520 | 2 199 `pairs` | Those whose orbits lie 10 to 20 mutual Hill radii apart. |
| `pairs-hill-wide` | 673 | 2 199 `pairs` | Those whose orbits lie 20 or more mutual Hill radii apart. |
| `pairs-like` | 1 362 | 2 199 `pairs` | Those whose outer planet is under 1.14 times as wide as the inner one. |
| `pairs-larger` | 1 138 | 2 199 `pairs` | Those whose outer planet is the larger. |
| `inner-many` | 2 980 | 6 657 `planets` | Planets of 1 Earth radius or more on orbits shorter than 100 days with another such planet around their star. |
| `inner-many-round` | 2 084 | 2 980 `inner-many` | Those with a stretch under 0.05. |
| `inner-many-stretched` | 322 | 2 980 `inner-many` | Those with a stretch of 0.1 or more. |
| `rocky` | 261 | 6 657 `planets` | Planets of 0.5 to 10 Earths under 2 Earth radii with no gas from the disk and under 0.05 of ice around a star in its prime of 4500 to 6500 K. |
| `rocky-poor` | 1 | 261 `rocky` | Those whose iron is under 0.25 of their iron and rock. |
| `rocky-rich` | 4 | 261 `rocky` | Those whose iron is of 0.40 or more of their iron and rock. |
| `rocky-below` | 0 | 261 `rocky` | Those whose iron share is under that of the solids of their cloud by more than 0.05 inside the sulfur line. |
| `rocky-own` | 210 | 261 `rocky` | Those whose iron share is within 0.05 of that of the solids of their cloud inside the sulfur line. |
| `rocky-above` | 51 | 261 `rocky` | Those whose iron share is over that of the solids of their cloud by 0.05 or more inside the sulfur line. |
| `young-3` | 36 | 1 985 `stars` | Stars of 0.13 Suns or more read at under 3 million years. |
| `young-3-gas` | 17 | 36 `young-3` | Those with a disk that holds gas and dust and reaches in to where dust is 900 K or hotter, the square of 1500 K over 900 K times the edge where it is 1500 K. |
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
| 32 to 100 | sky | 38 | 11 | 17.85 | 0.62 ± 0.19 | 0.62 (0.39 to 0.85) |
| 100 to 320 | sky | 26 | 14 | 13.55 | 1.03 ± 0.28 | 0.87 (0.65 to 1.09) |

Tracks: the planets in gas under 0.3 Jupiters, whose heat from inside is read from the table of tracks of cooling (`GAS_COOLINGS` in `src/coolings.ts`), and those of them past where it was made. Each of these reads the value the table has at its edge.

| Planets | Number |
| --- | ---: |
| read from the table | 4 135 |
| lighter than its lightest | 8 |
| next to a share of gas at which the full track finds no width | 573 |

Unconverged: the systems in which each solver (`SOLVERS` in `src/solve.ts`) ran out of rounds before its tolerance, `rounds` without coming back to a round it had, in what they rest on while they were laid, at detail 1. The row `number` is no solver: it counts the systems in which a value that is not a number was read, and stays 0. `rise-jump` closed round a jump of the climate itself, which no more rounds would meet. A result taken from a store carries the solvers that missed in it, so a system counts once however often it reads one. The count is a record: no answer reads it. A solver that seldom misses, any but `rounds`, `width`, `event`, `cold-trap`, `rime`, `rise`, `rise-jump`, is named below with the systems it missed in.

| Solver | detail 1, 1 500 systems |
| --- | ---: |
| `rounds` | 41 |
| `laying` | 2 |
| `leaving` | 0 |
| `width` | 46 |
| `walk-width` | 0 |
| `crossing` | 0 |
| `event` | 10 |
| `sending` | 0 |
| `root` | 0 |
| `relax` | 0 |
| `stirring` | 0 |
| `sharing` | 0 |
| `cold-trap` | 99 |
| `rime` | 230 |
| `rise` | 13 |
| `rise-jump` | 42 |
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
| `sea-heat` | 20 |
| `steps` | 12 |
| `wind` | 0 |
| `warmth` | 0 |
| `face` | 0 |

- `laying`: seed 872 at detail 1
- `laying`: seed 1299 at detail 1
- `sea-heat`: seed 134 at detail 1
- `sea-heat`: seed 230 at detail 1
- `sea-heat`: seed 248 at detail 1
- `sea-heat`: seed 317 at detail 1
- `sea-heat`: seed 524 at detail 1
- `sea-heat`: seed 574 at detail 1
- `sea-heat`: seed 631 at detail 1
- `sea-heat`: seed 763 at detail 1
- `sea-heat`: seed 795 at detail 1
- `sea-heat`: seed 887 at detail 1
- `sea-heat`: seed 994 at detail 1
- `sea-heat`: seed 1042 at detail 1
- `sea-heat`: seed 1125 at detail 1
- `sea-heat`: seed 1126 at detail 1
- `sea-heat`: seed 1142 at detail 1
- `sea-heat`: seed 1168 at detail 1
- `sea-heat`: seed 1216 at detail 1
- `sea-heat`: seed 1248 at detail 1
- `sea-heat`: seed 1280 at detail 1
- `sea-heat`: seed 1299 at detail 1
- `steps`: seed 44 at detail 1
- `steps`: seed 242 at detail 1
- `steps`: seed 314 at detail 1
- `steps`: seed 513 at detail 1
- `steps`: seed 536 at detail 1
- `steps`: seed 602 at detail 1
- `steps`: seed 607 at detail 1
- `steps`: seed 635 at detail 1
- `steps`: seed 1075 at detail 1
- `steps`: seed 1274 at detail 1
- `steps`: seed 1398 at detail 1
- `steps`: seed 1436 at detail 1
