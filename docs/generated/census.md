Made by `pnpm census` from `packages/nature/src` 0b6280cbb34ab05e, by the rows of `packages/nature/census` bcaae83de77905e7: 1500 systems of the set first (seeds 1 and up) in the process layout.

Counted: 1500 of 1500 systems.

| Row | Number | Of | What is counted |
| --- | ---: | ---: | --- |
| `systems` | 1 500 |  | Systems made, each read at its own age. |
| `systems-sea` | 296 | 1 500 `systems` | Systems that hold a body counted in `sea`. |
| `bodies` | 24 555 |  | Bodies of those systems, stars, brown dwarfs and remnants among them. |
| `gas` | 1 087 | 24 555 `bodies` | Bodies with iron, rock or ice in them whose gas from the disk presses on what lies under it with 1000 bar or more: gas giants, ice giants and gas dwarfs, hot or not. |
| `solid` | 21 311 | 24 555 `bodies` | Bodies with iron, rock or ice in them that are not in `gas`: planets, moons and lumps. |
| `moons` | 8 236 | 21 311 `solid` | Solid bodies that circle a body with iron, rock or ice in it. |
| `sea` | 369 | 21 311 `solid` | Solid bodies with open water now: those whose class is ocean, sea, eyeball or living world. |
| `ocean` | 328 | 369 `sea` | Those whose class is ocean world. |
| `eyeball` | 29 | 369 `sea` | Those whose class is eyeball world. |
| `sea-m` | 130 | 369 `sea` | Bodies in `sea` that go round a star, brown dwarf or remnant under 3900 K, themselves or with their planet. |
| `sea-k` | 62 | 369 `sea` | Bodies in `sea` that go round a star, brown dwarf or remnant from 3900 to 5300 K, themselves or with their planet. |
| `sea-g` | 45 | 369 `sea` | Bodies in `sea` that go round a star, brown dwarf or remnant from 5300 to 6000 K, themselves or with their planet. |
| `sea-f` | 73 | 369 `sea` | Bodies in `sea` that go round a star, brown dwarf or remnant from 6000 to 7500 K, themselves or with their planet. |
| `sea-hotter` | 59 | 369 `sea` | Bodies in `sea` that go round a star, brown dwarf or remnant of 7500 K or more, themselves or with their planet. |
| `frozen-sea` | 83 | 21 311 `solid` | Solid bodies whose class is frozen sea world. |
| `snowball` | 174 | 21 311 `solid` | Solid bodies whose class is snowball world. |
| `steam` | 2 651 | 21 311 `solid` | Solid bodies whose class is steam world, steam body or steam lump. |
| `steam-m` | 336 | 2 651 `steam` | Bodies in `steam` that go round a star, brown dwarf or remnant under 3900 K, themselves or with their planet. |
| `steam-k` | 482 | 2 651 `steam` | Bodies in `steam` that go round a star, brown dwarf or remnant from 3900 to 5300 K, themselves or with their planet. |
| `steam-g` | 297 | 2 651 `steam` | Bodies in `steam` that go round a star, brown dwarf or remnant from 5300 to 6000 K, themselves or with their planet. |
| `steam-f` | 806 | 2 651 `steam` | Bodies in `steam` that go round a star, brown dwarf or remnant from 6000 to 7500 K, themselves or with their planet. |
| `steam-hotter` | 730 | 2 651 `steam` | Bodies in `steam` that go round a star, brown dwarf or remnant of 7500 K or more, themselves or with their planet. |
| `steam-bar` | 2 627 | 2 651 `steam` | Bodies in `steam` under more than 1 bar of air. |
| `steam-mantle` | 120 | 2 627 `steam-bar` | Those within 1 K of the ground over a mantle of 2000 K (`rockHeatAt`) at the pressure of their air. |
| `steam-unwalked` | 2 388 | 2 627 `steam-bar` | Those whose climate is not followed through a past. |
| `veiled` | 354 | 21 311 `solid` | Solid bodies under more than 10 atmospheres of air whose class is named by the gas that leads it by mass, or is veiled world. |
| `lava` | 103 | 21 311 `solid` | Solid bodies whose class is lava world, lava body or lava lump. |
| `ice` | 12 777 | 21 311 `solid` | Solid bodies whose class is ice world, ice body or ice lump. |
| `desert` | 79 | 21 311 `solid` | Solid bodies whose class is desert world, desert body or desert lump. |
| `barren` | 4 721 | 21 311 `solid` | Solid bodies whose class is barren world, barren body or barren lump. |
| `molten-some` | 2 671 | 21 311 `solid` | Solid bodies with some of their ground molten (`moltenOf` over 0). |
| `molten-half` | 2 548 | 21 311 `solid` | Solid bodies with half of their ground molten or more. |
| `oxygen-0.2` | 175 | 21 311 `solid` | Solid bodies under more than 0.2 bar of oxygen. |
| `oxygen-1` | 157 | 21 311 `solid` | Solid bodies under more than 1 bar of oxygen. |
| `oxygen-10` | 142 | 21 311 `solid` | Solid bodies under more than 10 bar of oxygen. |
| `oxygen-100` | 131 | 21 311 `solid` | Solid bodies under more than 100 bar of oxygen. |
| `oxygen-1000` | 99 | 21 311 `solid` | Solid bodies under more than 1000 bar of oxygen. |
| `oxygen-10000` | 19 | 21 311 `solid` | Solid bodies under more than 10000 bar of oxygen. |
| `oxygen-0.2-sea` | 6 | 175 `oxygen-0.2` | Those that are in `sea`. |
| `methane-1` | 138 | 21 311 `solid` | Solid bodies whose rock gave gas that reduces, holding more than 1 in a million of methane by mole, from their rock and the life in it. |
| `methane-10` | 123 | 21 311 `solid` | Solid bodies whose rock gave gas that reduces, holding more than 10 in a million of methane by mole, from their rock and the life in it. |
| `dioxide-0.1` | 739 | 21 311 `solid` | Solid bodies under more than 0.1 bar of carbon dioxide. |
| `capped` | 80 | 21 311 `solid` | Solid bodies whose cap of carbon dioxide covers the coldest tenth of them (`CAPPED`) over a cage of clathrate, so what it cannot hold there sinks. |
| `thin` | 15 849 | 21 311 `solid` | Solid bodies under less than 10 mbar of air. |
| `thin-100m` | 11 159 | 15 849 `thin` | Those with more than 100 m of water outside their rock, laid over them as ice of 917 kg/m³. |
| `thin-100m-iced` | 10 978 | 11 159 `thin-100m` | Those of them with ice over 0.95 of their face or more. |
| `thin-100m-warm` | 14 | 11 159 `thin-100m` | Those of them whose warmest band is over 273.15 K in the mean of the year. |
| `thin-1km` | 11 054 | 15 849 `thin` | Those with more than 1 km of water outside their rock, laid over them as ice of 917 kg/m³. |
| `thin-1km-iced` | 10 937 | 11 054 `thin-1km` | Those of them with ice over 0.95 of their face or more. |
| `thin-1km-warm` | 3 | 11 054 `thin-1km` | Those of them whose warmest band is over 273.15 K in the mean of the year. |
| `thin-10km` | 10 337 | 15 849 `thin` | Those with more than 10 km of water outside their rock, laid over them as ice of 917 kg/m³. |
| `thin-10km-iced` | 10 323 | 10 337 `thin-10km` | Those of them with ice over 0.95 of their face or more. |
| `thin-10km-warm` | 1 | 10 337 `thin-10km` | Those of them whose warmest band is over 273.15 K in the mean of the year. |
| `walked` | 2 774 | 21 311 `solid` | Solid bodies whose climate is followed through a past of one step or more; that of the others is found at the age read alone. |
| `zone` | 379 | 21 311 `solid` | Solid bodies of 0.1 to 10 Earths with 10^-5 of their mass or more as water outside their rock, between the runaway greenhouse for their mass and the maximum greenhouse of Kopparapu and others (2014) of a star on the main sequence of 2600 to 7200 K. |
| `zone-open` | 89 | 379 `zone` | Those with 10 mbar of air or more and open water, below 330 K. |
| `zone-hot` | 87 | 379 `zone` | Those with 10 mbar of air or more at 330 K or more. |
| `zone-cycling` | 0 | 379 `zone` | Those with 10 mbar of air or more and no open water, below 330 K, whose last step of the past takes turns between frozen and open. |
| `zone-frozen` | 98 | 379 `zone` | Those with 10 mbar of air or more and no open water, below 330 K, that do not cycle. |
| `zone-thin` | 105 | 379 `zone` | Those under less than 10 mbar of air. |
| `braked` | 3 692 | 21 311 `solid` | Solid bodies that circle a star, brown dwarf or remnant and whose spin it has braked to a whole or half number of turns an orbit. |
| `braked-1` | 3 633 | 3 692 `braked` | Those that turn once an orbit. |
| `braked-3:2` | 46 | 3 692 `braked` | Those that turn three times in two orbits. |
| `living` | 91 | 21 311 `solid` | Solid bodies alive at their age. |
| `living-m` | 68 | 91 `living` | Bodies in `living` that go round a star, brown dwarf or remnant under 3900 K, themselves or with their planet. |
| `living-k` | 12 | 91 `living` | Bodies in `living` that go round a star, brown dwarf or remnant from 3900 to 5300 K, themselves or with their planet. |
| `living-g` | 2 | 91 `living` | Bodies in `living` that go round a star, brown dwarf or remnant from 5300 to 6000 K, themselves or with their planet. |
| `living-f` | 5 | 91 `living` | Bodies in `living` that go round a star, brown dwarf or remnant from 6000 to 7500 K, themselves or with their planet. |
| `living-hotter` | 4 | 91 `living` | Bodies in `living` that go round a star, brown dwarf or remnant of 7500 K or more, themselves or with their planet. |
| `living-methane-10` | 50 | 91 `living` | Those holding more than 10 in a million of methane by mole. |
| `living-methane-100` | 46 | 91 `living` | Those holding more than 100 in a million of methane by mole, the least of the Archean. |
| `living-haze-due` | 28 | 46 `living-methane-100` | Those whose methane is at least a tenth of their carbon dioxide by mole, where haze would form; haze is not made. |
| `living-oxygen` | 0 | 91 `living` | Those whose oxygen is over 10^-5 of the Earth's now, 0.2095 by mole, from life or not. |
| `living-oxygenic` | 3 | 91 `living` | Those whose life makes oxygen at their age. |
| `living-oxygenic-risen` | 0 | 3 `living-oxygenic` | Those whose oxygen is over 10^-5 of the Earth's now. |
| `living-ever` | 143 | 21 311 `solid` | Solid bodies in which life began at least once. |
| `living-again` | 76 | 143 `living-ever` | Those in which it began again after an end. |
| `living-ended-dry` | 32 | 143 `living-ever` | Those not alive at their age whose life last ended as their sea dried away. |
| `living-ended-hot` | 6 | 143 `living-ever` | Those not alive at their age whose life last ended as their coldest band passed 395 K. |
| `window` | 321 | 21 311 `solid` | Solid bodies whose window to life was ever open, by the surface or by vents. |
| `window-surface` | 1 | 321 `window` | Those open by the surface alone. |
| `window-vents` | 308 | 321 `window` | Those open by vents alone. |
| `window-both` | 12 | 321 `window` | Those open by both, at one time or another. |
| `habitable-lifeless` | 39 | 21 311 `solid` | Solid bodies with a billion years or more open to life under 395 K in which life never began. |
| `stars` | 1 985 | 24 555 `bodies` | Bodies born as stars of 0.075 Suns or more, remnants among them. |
| `stars-poor` | 433 | 1 985 `stars` | Those with [Fe/H] under −0.2, the iron of the cloud of their system. |
| `stars-rich` | 210 | 1 985 `stars` | Those with [Fe/H] of +0.2 or more. |
| `stars-white` | 121 | 1 985 `stars` | Those whose class is white dwarf. |
| `stars-giant` | 31 | 1 985 `stars` | Those whose class is a giant of any shade, supergiants and subgiants not among them. |
| `stars-subgiant` | 13 | 1 985 `stars` | Those whose class is a subgiant of any shade. |
| `stars-prime` | 1 702 | 1 985 `stars` | Those in their prime, on the main sequence. |
| `suns` | 237 | 1 702 `stars-prime` | Those of 0.8 to 1.25 Suns. |
| `suns-giant` | 2 | 237 `suns` | Those with a body of M sin i under 13 Jupiters inside 2.5 AU that moves them by more than 20 m/s along the sight. |
| `suns-hot` | 0 | 237 `suns` | Those with a body of M sin i from 0.1 to 13 Jupiters on an orbit shorter than 10 days. |
| `suns-poor` | 124 | 237 `suns` | Those with [Fe/H] from −0.5 to 0. |
| `suns-rich` | 20 | 237 `suns` | Those with [Fe/H] from +0.25 to +0.5. |
| `suns-fischer` | 2 | 237 `suns` | Those with a body of M sin i under 13 Jupiters on an orbit shorter than 4 years that moves them by more than 30 m/s along the sight. |
| `suns-fischer-poor` | 1 | 2 `suns-fischer` | Those with [Fe/H] from −0.5 to 0. |
| `suns-fischer-rich` | 1 | 2 `suns-fischer` | Those with [Fe/H] from +0.25 to +0.5. |
| `stars-light` | 568 | 1 702 `stars-prime` | Those of 0.2 to 0.6 Suns. |
| `stars-light-giant` | 1 | 568 `stars-light` | Those with a body of M sin i under 13 Jupiters inside 2.5 AU that moves them by more than 20 m/s along the sight. |
| `stars-heavy` | 6 | 1 985 `stars` | Those of 1.3 to 2.0 Suns whose class is a subgiant. |
| `stars-heavy-giant` | 0 | 6 `stars-heavy` | Those with a body of M sin i under 13 Jupiters inside 2.5 AU that moves them by more than 20 m/s along the sight. |
| `stars-surveyed` | 916 | 1 702 `stars-prime` | Those of 0.2 to 5 Suns with no other star giving a hundredth of their light or more 0.02 to 3 arcseconds from them on the sky at 45.2 parsecs. |
| `stars-surveyed-weighed` | 2409.9 | 916 `stars-surveyed` | Those weighed each by their mass over 1.75 Suns to the power −0.85, as equation 7 of Nielsen and others (2019) weighs brown dwarfs by the mass of their star. |
| `stars-imaging` | 172 | 916 `stars-surveyed` | Those of 1.5 to 5 Suns. |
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
| `lenses` | 818 | 1 702 `stars-prime` | Those of 0.1 to 1.1 Suns with no body of 0.03 of their mass or more, or that they are 0.03 of, at a separation on the sky of 0.1 to 10 times 8.1 AU times their mass in Suns. |
| `planets` | 14 100 | 24 555 `bodies` | Bodies with iron, rock or ice in them under 13 Jupiters that circle a star, brown dwarf or remnant. |
| `imaged` | 11 | 14 100 `planets` | Planets of 5 to 13 Jupiters from 10 to 100 AU around a star in `stars-imaging`, each counted. |
| `dwarfs` | 20 | 24 555 `bodies` | Bodies of 13 to 80 Jupiters from 10 to 100 AU around a star in `stars-surveyed`, born as a star or in the disk, each counted. |
| `giants` | 316 | 24 555 `bodies` | Bodies but stars of 0.075 Suns or more around a star, brown dwarf or remnant, of M sin i from 30 to 6000 Earths. |
| `giants-near` | 86 | 316 `giants` | Those within 5 AU. |
| `giants-stretch-0` | 57 | 86 `giants-near` | Those with a stretch from 0 to 0.1. |
| `giants-stretch-0.1` | 14 | 86 `giants-near` | Those with a stretch from 0.1 to 0.3. |
| `giants-stretch-0.3` | 5 | 86 `giants-near` | Those with a stretch from 0.3 to 0.5. |
| `giants-stretch-0.5` | 10 | 86 `giants-near` | Those with a stretch from 0.5 to 1. |
| `giants-sun` | 47 | 316 `giants` | Those that circle a star in `suns`. |
| `giants-sun-0.03` | 0 | 47 `giants-sun` | Those from 0.03 to 0.105 AU. |
| `giants-sun-0.1` | 0 | 47 `giants-sun` | Those from 0.105 to 0.37 AU. |
| `giants-sun-0.4` | 1 | 47 `giants-sun` | Those from 0.37 to 1.3 AU. |
| `giants-sun-1.3` | 11 | 47 `giants-sun` | Those from 1.3 to 4.6 AU. |
| `giants-sun-4.6` | 21 | 47 `giants-sun` | Those from 4.6 to 16 AU. |
| `giants-sun-16` | 9 | 47 `giants-sun` | Those from 16 to 30 AU. |
| `small-fgk` | 921 | 14 100 `planets` | Planets of 1 to 4 Earth radii on orbits of 0.5 to 128 days around a star in `fgk`. |
| `small-fgk-1-0.5` | 279 | 921 `small-fgk` | Those of 1 to 2 Earth radii on orbits of 0.5 to 8 days. |
| `small-fgk-1-8` | 318 | 921 `small-fgk` | Those of 1 to 2 Earth radii on orbits of 8 to 32 days. |
| `small-fgk-1-32` | 271 | 921 `small-fgk` | Those of 1 to 2 Earth radii on orbits of 32 to 128 days. |
| `small-fgk-2-0.5` | 23 | 921 `small-fgk` | Those of 2 to 4 Earth radii on orbits of 0.5 to 8 days. |
| `small-fgk-2-8` | 21 | 921 `small-fgk` | Those of 2 to 4 Earth radii on orbits of 8 to 32 days. |
| `small-fgk-2-32` | 9 | 921 `small-fgk` | Those of 2 to 4 Earth radii on orbits of 32 to 128 days. |
| `hab-zone` | 120 | 14 100 `planets` | Planets of 0.5 to 1.5 Earth radii around a star in `hab` whose light at their half-axis lies between the runaway greenhouse of an Earth and the maximum greenhouse of Kopparapu and others (2014). |
| `hab-zone-alone` | 40 | 120 `hab-zone` | Those whose star has no other star. |
| `lenses-cold` | 172 | 14 100 `planets` | Planets around a star in `lenses` of 5·10^-5 to 0.03 of its mass whose separation on the sky over 8.1 AU times its mass in Suns, the separation of Suzuki and others (2016), is from 0.3 to 5. |
| `pairs` | 1 624 | 14 100 `planets` | Planets of 1 Earth radius or more on orbits shorter than 100 days with another such planet next inside them around their star: each pair counted by its outer planet. |
| `pairs-hill-10` | 7 | 1 624 `pairs` | Those whose orbits lie under 10 mutual Hill radii apart. |
| `pairs-hill-20` | 415 | 1 624 `pairs` | Those whose orbits lie 10 to 20 mutual Hill radii apart. |
| `pairs-hill-wide` | 1 202 | 1 624 `pairs` | Those whose orbits lie 20 or more mutual Hill radii apart. |
| `pairs-like` | 1 311 | 1 624 `pairs` | Those whose outer planet is under 1.14 times as wide as the inner one. |
| `pairs-larger` | 684 | 1 624 `pairs` | Those whose outer planet is the larger. |
| `inner-many` | 2 185 | 14 100 `planets` | Planets of 1 Earth radius or more on orbits shorter than 100 days with another such planet around their star. |
| `inner-many-round` | 1 849 | 2 185 `inner-many` | Those with a stretch under 0.05. |
| `inner-many-stretched` | 127 | 2 185 `inner-many` | Those with a stretch of 0.1 or more. |
| `rocky` | 264 | 14 100 `planets` | Planets of 0.5 to 10 Earths under 2 Earth radii with no gas from the disk and under 0.05 of ice around a star in its prime of 4500 to 6500 K. |
| `rocky-poor` | 0 | 264 `rocky` | Those whose iron is under 0.25 of their iron and rock. |
| `rocky-rich` | 1 | 264 `rocky` | Those whose iron is of 0.40 or more of their iron and rock. |
| `rocky-below` | 0 | 264 `rocky` | Those whose iron share is under that of the solids of their cloud by more than 0.05 inside the sulfur line. |
| `rocky-own` | 262 | 264 `rocky` | Those whose iron share is within 0.05 of that of the solids of their cloud inside the sulfur line. |
| `rocky-above` | 2 | 264 `rocky` | Those whose iron share is over that of the solids of their cloud by 0.05 or more inside the sulfur line. |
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
| 0.1 to 0.18 | 202 | 1 |
| 0.18 to 0.32 | 204 | 19 |
| 0.32 to 0.56 | 186 | 44 |
| 0.56 to 0.8 | 118 | 48 |
| 0.8 to 1 | 70 | 31 |
| 1 to 1.25 | 89 | 43 |
| 1.25 to 1.6 | 97 | 55 |
| 1.6 to 2 | 72 | 55 |

S_bin as Moe and Kratter (2021) define it: the share of hosts with a companion of at least 0.075 Suns in a range over that share of the stars of their masses, each bin of mass weighed by its hosts, with the Poisson error of the hosts. Within 32 AU the range is of the half-axis, as radial velocities find it; from 32 to 320 AU of the separation on the sky, as imaging finds it, and of companions in their prime only. Beside it the measured S_bin.

| Range (AU) | By | Stars with one | Hosts with one | Hosts with one if as the stars | S_bin | Measured |
| --- | --- | ---: | ---: | ---: | ---: | --- |
| 0 to 1 | half-axis | 60 | 0 | 20.40 | 0.00 ± 0.05 | 0, their model |
| 1 to 3.2 | half-axis | 46 | 0 | 13.87 | 0.00 ± 0.07 | under 0.07 |
| 3.2 to 10 | half-axis | 52 | 3 | 17.08 | 0.18 ± 0.10 | 0.14 (0.06 to 0.25) |
| 10 to 32 | half-axis | 51 | 5 | 15.84 | 0.32 ± 0.14 | 0.29 (0.19 to 0.48) |
| 32 to 100 | sky | 40 | 13 | 17.67 | 0.74 ± 0.20 | 0.62 (0.39 to 0.85) |
| 100 to 320 | sky | 22 | 14 | 9.67 | 1.45 ± 0.39 | 0.87 (0.65 to 1.09) |

Tracks: the planets in gas under 0.3 Jupiters, whose heat from inside is read from the table of tracks of cooling (`GAS_COOLINGS` in `src/coolings.ts`), and those of them past where it was made. Each of these reads the value the table has at its edge.

| Planets | Number |
| --- | ---: |
| read from the table | 777 |
| lighter than its lightest | 0 |
| next to a share of gas at which the full track finds no width | 1 |

Flaws: solid bodies whose parts disagree with each other by `flawsOf`, the flaws `pnpm consistency` finds, in each system above at its own age and in the first 1 000 made again at 0.03 billion years. A flaw fails the census, naming its seed, body and flaw, and no sheet is written, so each count of flawed bodies here is 0.

| Read at | Systems | Solid bodies | Flawed |
| --- | ---: | ---: | ---: |
| its own age | 1 500 | 21 311 | 0 |
| 0.03 billion years | 1 000 | 9 778 | 0 |

Detail: the solid bodies of the first 200 systems, each made again at details 2 and 4 right after detail 1, its answer at each read by the name of the body (issue #45). An answer that hangs on the length of a step is a fault of the model.

| Row | Number | Of | What is counted |
| --- | ---: | ---: | --- |
| `detail-bodies` | 2 965 |  | Solid bodies found by their name in their system at detail 1 and at 2. |
| `detail-lone` | 0 |  | Solid bodies found at detail 1 or at 2 but not at both. |
| `detail-heat` | 50 | 2 965 `detail-bodies` | Those whose heat differs by more than 5 K between detail 1 and 2. |
| `detail-class` | 4 | 2 965 `detail-bodies` | Those of another class at detail 2 than at 1. |
| `detail-life` | 0 | 2 965 `detail-bodies` | Those that hold life at detail 1 or at 2 but not at both. |
| `detail-oxygen` | 2 | 2 965 `detail-bodies` | Those whose oxygen differs by more than a factor of 2 between detail 1 and 2, less than 0.01 bar counting as that. |
| `detail-unsettled` | 26 | 2 965 `detail-bodies` | Those whose heat at detail 4 is more than 5 K from that at 2 and further from it than 0.5 of the gap between 1 and 2, or whose class at 4 is not that at 2, or that are not found at 4. |

Turns: the past each solid body of the first 200 systems keeps (`vent.past`), at each detail above, read step by step (issue #530). A body counts once in a row. Those of the turned rows and of the spikes for another cause are named below with the steps that put them there, the first shown with its neighbours. `docs/held.json` in `packages/nature` holds the counts of turns, of spikes for another cause and of issue #45 above; a count over the one held fails the census.

| Row | Number | What is counted |
| --- | ---: | --- |
| `detail-turned-1` | 3 | Bodies whose state of a step, laid, frozen through, flooded or open, differs from both its neighbours at two steps in a row, at detail 1. |
| `detail-spiked-other-1` | 39 | Bodies with a step after 10 million years more than 10 K from both its neighbours the same way, for another cause, at detail 1. |
| `detail-spiked-star-1` | 28 | Bodies with a step after 10 million years more than 10 K from both its neighbours the same way, where the light of the step stands more than a tenth from a neighbour's, at detail 1. |
| `detail-spiked-impact-1` | 16 | Bodies with a step after 10 million years more than 10 K from both its neighbours the same way, on the step where its record of impacts begins, at detail 1. |
| `detail-turned-2` | 4 | Bodies whose state of a step, laid, frozen through, flooded or open, differs from both its neighbours at two steps in a row, at detail 2. |
| `detail-spiked-other-2` | 41 | Bodies with a step after 10 million years more than 10 K from both its neighbours the same way, for another cause, at detail 2. |
| `detail-spiked-star-2` | 12 | Bodies with a step after 10 million years more than 10 K from both its neighbours the same way, where the light of the step stands more than a tenth from a neighbour's, at detail 2. |
| `detail-spiked-impact-2` | 22 | Bodies with a step after 10 million years more than 10 K from both its neighbours the same way, on the step where its record of impacts begins, at detail 2. |
| `detail-turned-4` | 4 | Bodies whose state of a step, laid, frozen through, flooded or open, differs from both its neighbours at two steps in a row, at detail 4. |
| `detail-spiked-other-4` | 38 | Bodies with a step after 10 million years more than 10 K from both its neighbours the same way, for another cause, at detail 4. |
| `detail-spiked-star-4` | 8 | Bodies with a step after 10 million years more than 10 K from both its neighbours the same way, where the light of the step stands more than a tenth from a neighbour's, at detail 4. |
| `detail-spiked-impact-4` | 23 | Bodies with a step after 10 million years more than 10 K from both its neighbours the same way, on the step where its record of impacts begins, at detail 4. |

- `detail-turned-1`: seed 95 Hais, snowball world: 2 from 20.1 Myr, laid+flooded / laid+flooded+open / laid+flooded / laid+flooded+open
- `detail-turned-1`: seed 105 Arveth, frozen sea world: 1 from 63.1 Myr, bare / laid+flooded / laid+flooded+open / laid+flooded
- `detail-turned-1`: seed 105 Rinol, snowball world: 15 from 76.5 Myr, laid+flooded+open / laid+flooded / laid+flooded+open / laid+flooded
- `detail-spiked-other-1`: seed 7 Elral, oxygen world: 2 from 1732 Myr, 1329 / 853 / 872 K
- `detail-spiked-other-1`: seed 7 Hasham, barren world: 1 from 1000 Myr, 3184 / 399 / 1403 K
- `detail-spiked-other-1`: seed 8 Ell, barren world: 1 from 1334 Myr, 342 / 375 / 350 K
- `detail-spiked-other-1`: seed 8 Molin, barren world: 1 from 1334 Myr, 2183 / 271 / 1401 K
- `detail-spiked-other-1`: seed 12 Keshaa, carbon dioxide world: 1 from 237 Myr, 2329 / 360 / 1406 K
- `detail-spiked-other-1`: seed 12 Nomis, barren world: 2 from 5272 Myr, 1048 / 888 / 941 K
- `detail-spiked-other-1`: seed 32 Zedois, barren world: 1 from 237 Myr, 2447 / 360 / 1404 K
- `detail-spiked-other-1`: seed 44 Olmia, snowball world: 1 from 26.3 Myr, 1918 / 124 / 138 K
- `detail-spiked-other-1`: seed 55 Haveis, snowball world: 2 from 1154 Myr, 1483 / 33 / 60 K
- `detail-spiked-other-1`: seed 55 Rir, barren world: 1 from 1155 Myr, 37 / 58 / 46 K
- `detail-spiked-other-1`: seed 57 Tashan, carbon dioxide world: 1 from 1000 Myr, 472 / 452 / 464 K
- `detail-spiked-other-1`: seed 60 Talir, barren world: 1 from 1334 Myr, 3852 / 308 / 1401 K
- `detail-spiked-other-1`: seed 80 Moon, barren world: 1 from 42.2 Myr, 1962 / 638 / 1406 K
- `detail-spiked-other-1`: seed 92 Moshax, desert world: 1 from 252 Myr, 913 / 719 / 730 K
- `detail-spiked-other-1`: seed 92 Sutuon, lava world: 1 from 465 Myr, 1044 / 1000 / 1015 K
- `detail-spiked-other-1`: seed 95 Hais, snowball world: 1 from 19.9 Myr, 1749 / 253 / 298 K
- `detail-spiked-other-1`: seed 99 Zetua, barren world: 1 from 316 Myr, 1849 / 227 / 1400 K
- `detail-spiked-other-1`: seed 105 Arveth, frozen sea world: 2 from 26.7 Myr, 968 / 953 / 967 K
- `detail-spiked-other-1`: seed 105 Elras, frozen sea world: 1 from 13.9 Myr, 1225 / 1242 / 1225 K
- `detail-spiked-other-1`: seed 105 Hadoa, steam world: 1 from 56.2 Myr, 2338 / 2259 / 2275 K
- `detail-spiked-other-1`: seed 105 Kenom, frozen sea world: 2 from 26.7 Myr, 1069 / 1053 / 1064 K
- `detail-spiked-other-1`: seed 105 Rinol, snowball world: 1 from 44.1 Myr, 1333 / 1348 / 1308 K
- `detail-spiked-other-1`: seed 105 Sumix, living world: 2 from 35.0 Myr, 478 / 516 / 490 K
- `detail-spiked-other-1`: seed 111 Tanox, barren world: 1 from 133 Myr, 3457 / 591 / 1406 K
- `detail-spiked-other-1`: seed 114 Nonoa, barren world: 1 from 56.2 Myr, 1404 / 480 / 525 K
- `detail-spiked-other-1`: seed 121 Vimion, steam world: 1 from 56.2 Myr, 1569 / 1611 / 1593 K
- `detail-spiked-other-1`: seed 122 Motuis, carbon dioxide world: 1 from 2371 Myr, 2976 / 762 / 1541 K
- `detail-spiked-other-1`: seed 122 Zelith, desert world: 1 from 422 Myr, 1652 / 329 / 1401 K
- `detail-spiked-other-1`: seed 125 Taveon, carbon dioxide world: 1 from 133 Myr, 1807 / 1845 / 1433 K
- `detail-spiked-other-1`: seed 130 Keshais, barren world: 1 from 133 Myr, 404 / 478 / 388 K
- `detail-spiked-other-1`: seed 130 Vimion, barren world: 1 from 166 Myr, 2349 / 333 / 1401 K
- `detail-spiked-other-1`: seed 151 Eltua, barren world: 1 from 178 Myr, 1589 / 278 / 1404 K
- `detail-spiked-other-1`: seed 151 Kel, oxygen world: 1 from 5623 Myr, 1986 / 1949 / 1961 K
- `detail-spiked-other-1`: seed 162 Eltuon, carbon dioxide world: 1 from 237 Myr, 2130 / 2157 / 1417 K
- `detail-spiked-other-1`: seed 163 Olshar, barren world: 1 from 750 Myr, 3168 / 506 / 1404 K
- `detail-spiked-other-1`: seed 185 Ketus, barren world: 1 from 752 Myr, 213 / 251 / 221 K
- `detail-spiked-other-1`: seed 193 Halix, ocean world: 1 from 1556 Myr, 330 / 299 / 646 K
- `detail-spiked-other-1`: seed 193 Olx, barren world: 3 from 56.2 Myr, 2461 / 2488 / 767 K
- `detail-spiked-other-1`: seed 197 Ardois, barren world: 1 from 42.2 Myr, 872 / 910 / 892 K
- `detail-turned-2`: seed 95 Hais, snowball world: 4 from 20.1 Myr, laid+flooded / laid+flooded+open / laid+flooded / laid+flooded+open
- `detail-turned-2`: seed 105 Arveth, frozen sea world: 1 from 63.1 Myr, bare / laid+flooded / laid+flooded+open / laid+flooded
- `detail-turned-2`: seed 105 Halim, snowball world: 3 from 105 Myr, laid+flooded / laid+through+flooded / laid+flooded / laid+through+flooded
- `detail-turned-2`: seed 105 Rinol, snowball world: 13 from 76.7 Myr, laid+flooded+open / laid+flooded / laid+flooded+open / laid+flooded
- `detail-spiked-other-2`: seed 3 Artua, barren world: 1 from 42.2 Myr, 2076 / 303 / 1400 K
- `detail-spiked-other-2`: seed 7 Elral, oxygen world: 1 from 1540 Myr, 1074 / 828 / 850 K
- `detail-spiked-other-2`: seed 7 Hasham, barren world: 1 from 866 Myr, 3184 / 399 / 1403 K
- `detail-spiked-other-2`: seed 7 Ketun, barren world: 1 from 56.2 Myr, 2265 / 384 / 1404 K
- `detail-spiked-other-2`: seed 8 Molin, barren world: 1 from 1334 Myr, 1456 / 271 / 1401 K
- `detail-spiked-other-2`: seed 12 Keshaa, carbon dioxide world: 1 from 237 Myr, 2287 / 360 / 1406 K
- `detail-spiked-other-2`: seed 12 Nomis, oxygen world: 2 from 2054 Myr, 2000 / 2013 / 1832 K
- `detail-spiked-other-2`: seed 12 Sushar, barren world: 1 from 442 Myr, 2075 / 289 / 1401 K
- `detail-spiked-other-2`: seed 32 Momis, barren world: 1 from 10.0 Myr, 3128 / 736 / 1445 K
- `detail-spiked-other-2`: seed 32 Zedois, barren world: 1 from 237 Myr, 2161 / 360 / 1404 K
- `detail-spiked-other-2`: seed 32 Zedon, barren world: 1 from 13.3 Myr, 2729 / 551 / 1403 K
- `detail-spiked-other-2`: seed 44 Olmia, snowball world: 2 from 26.3 Myr, 1918 / 124 / 137 K
- `detail-spiked-other-2`: seed 55 Arvem, barren world: 1 from 86.6 Myr, 2153 / 346 / 1404 K
- `detail-spiked-other-2`: seed 55 Haveis, snowball world: 1 from 1154 Myr, 1483 / 33 / 60 K
- `detail-spiked-other-2`: seed 55 Rir, barren world: 1 from 1155 Myr, 37 / 58 / 46 K
- `detail-spiked-other-2`: seed 57 Tashan, carbon dioxide world: 1 from 180 Myr, 646 / 1505 / 1472 K
- `detail-spiked-other-2`: seed 65 Tarar, carbon dioxide world: 2 from 133 Myr, 2161 / 2072 / 2082 K
- `detail-spiked-other-2`: seed 80 Moon, barren world: 1 from 36.5 Myr, 1963 / 638 / 1406 K
- `detail-spiked-other-2`: seed 95 Hais, snowball world: 1 from 19.9 Myr, 1749 / 250 / 294 K
- `detail-spiked-other-2`: seed 105 Arlir, ocean world: 3 from 64.9 Myr, 349 / 333 / 350 K
- `detail-spiked-other-2`: seed 105 Aron, frozen sea world: 1 from 48.7 Myr, 1718 / 1826 / 1803 K
- `detail-spiked-other-2`: seed 105 Arveth, frozen sea world: 1 from 26.7 Myr, 968 / 953 / 968 K
- `detail-spiked-other-2`: seed 105 Kenom, frozen sea world: 1 from 26.7 Myr, 1070 / 1054 / 1066 K
- `detail-spiked-other-2`: seed 105 Movea, steam world: 1 from 86.6 Myr, 1453 / 1417 / 1429 K
- `detail-spiked-other-2`: seed 105 Rinol, snowball world: 1 from 44.1 Myr, 1333 / 1348 / 1327 K
- `detail-spiked-other-2`: seed 105 Sumix, living world: 2 from 35.0 Myr, 478 / 516 / 490 K
- `detail-spiked-other-2`: seed 111 Tanox, barren world: 1 from 133 Myr, 2891 / 591 / 1406 K
- `detail-spiked-other-2`: seed 114 Nonoa, barren world: 1 from 48.7 Myr, 2349 / 526 / 1409 K
- `detail-spiked-other-2`: seed 115 Molion, steam world: 1 from 11.0 Myr, 2781 / 2814 / 2801 K
- `detail-spiked-other-2`: seed 122 Motuis, carbon dioxide world: 2 from 2017 Myr, 2976 / 2722 / 2744 K
- `detail-spiked-other-2`: seed 122 Zelith, desert world: 1 from 422 Myr, 1652 / 329 / 1401 K
- `detail-spiked-other-2`: seed 125 Taveon, carbon dioxide world: 2 from 115 Myr, 1806 / 1822 / 1775 K
- `detail-spiked-other-2`: seed 130 Vimion, barren world: 1 from 166 Myr, 2174 / 333 / 1401 K
- `detail-spiked-other-2`: seed 137 Elnol, barren world: 1 from 20.5 Myr, 2682 / 487 / 1402 K
- `detail-spiked-other-2`: seed 137 Olras, barren world: 1 from 20.5 Myr, 2724 / 562 / 1406 K
- `detail-spiked-other-2`: seed 144 Kelim, barren world: 1 from 866 Myr, 548 / 684 / 169 K
- `detail-spiked-other-2`: seed 163 Olshar, barren world: 1 from 750 Myr, 2930 / 506 / 1404 K
- `detail-spiked-other-2`: seed 185 Ketus, desert world: 1 from 751 Myr, 213 / 253 / 221 K
- `detail-spiked-other-2`: seed 189 Elnos, oxygen world: 2 from 1778 Myr, 1118 / 683 / 697 K
- `detail-spiked-other-2`: seed 193 Halix, ocean world: 2 from 1659 Myr, 319 / 332 / 297 K
- `detail-spiked-other-2`: seed 193 Olx, barren world: 5 from 56.2 Myr, 2454 / 2486 / 778 K
- `detail-turned-4`: seed 95 Hais, snowball world: 4 from 20.0 Myr, laid+flooded / laid+flooded+open / laid+flooded / laid+flooded+open
- `detail-turned-4`: seed 105 Arveth, frozen sea world: 1 from 63.1 Myr, bare / laid+flooded / laid+flooded+open / laid+flooded
- `detail-turned-4`: seed 105 Halim, snowball world: 10 from 103 Myr, laid+flooded / laid+through+flooded / laid+flooded / laid+through+flooded
- `detail-turned-4`: seed 105 Rinol, snowball world: 2 from 75.3 Myr, laid+flooded / laid+flooded+open / laid+flooded / laid+flooded+open
- `detail-spiked-other-4`: seed 7 Elral, oxygen world: 1 from 1540 Myr, 867 / 827 / 851 K
- `detail-spiked-other-4`: seed 7 Hasham, barren world: 1 from 866 Myr, 3184 / 399 / 1403 K
- `detail-spiked-other-4`: seed 7 Ketun, barren world: 1 from 56.2 Myr, 2165 / 384 / 1404 K
- `detail-spiked-other-4`: seed 8 Arx, oxygen world: 2 from 3924 Myr, 1370 / 1412 / 1327 K
- `detail-spiked-other-4`: seed 8 Molin, barren world: 1 from 1241 Myr, 1456 / 271 / 1401 K
- `detail-spiked-other-4`: seed 12 Keshaa, carbon dioxide world: 1 from 237 Myr, 2064 / 360 / 1406 K
- `detail-spiked-other-4`: seed 12 Sushar, barren world: 2 from 365 Myr, 2175 / 2118 / 2130 K
- `detail-spiked-other-4`: seed 32 Momis, barren world: 1 from 10.0 Myr, 2840 / 736 / 1445 K
- `detail-spiked-other-4`: seed 32 Zedois, barren world: 1 from 221 Myr, 2165 / 360 / 1404 K
- `detail-spiked-other-4`: seed 32 Zedon, barren world: 1 from 13.3 Myr, 2592 / 551 / 1403 K
- `detail-spiked-other-4`: seed 39 Nodor, barren world: 1 from 15.4 Myr, 323 / 617 / 342 K
- `detail-spiked-other-4`: seed 55 Arvem, barren world: 1 from 86.6 Myr, 1773 / 346 / 1404 K
- `detail-spiked-other-4`: seed 55 Haveis, snowball world: 1 from 1154 Myr, 1483 / 33 / 60 K
- `detail-spiked-other-4`: seed 55 Rir, barren world: 1 from 1155 Myr, 37 / 58 / 46 K
- `detail-spiked-other-4`: seed 57 Tashan, carbon dioxide world: 1 from 523 Myr, 479 / 446 / 469 K
- `detail-spiked-other-4`: seed 60 Talir, barren world: 1 from 1241 Myr, 2251 / 308 / 1401 K
- `detail-spiked-other-4`: seed 80 Moon, barren world: 2 from 31.6 Myr, 1952 / 1963 / 638 K
- `detail-spiked-other-4`: seed 95 Hais, snowball world: 1 from 19.9 Myr, 1749 / 250 / 294 K
- `detail-spiked-other-4`: seed 99 Zetua, barren world: 1 from 274 Myr, 1641 / 227 / 1400 K
- `detail-spiked-other-4`: seed 105 Arlir, living world: 2 from 79.6 Myr, 335 / 362 / 337 K
- `detail-spiked-other-4`: seed 105 Halim, snowball world: 2 from 106 Myr, 191 / 202 / 192 K
- `detail-spiked-other-4`: seed 105 Sumix, living world: 2 from 35.0 Myr, 498 / 515 / 490 K
- `detail-spiked-other-4`: seed 108 Motuis, barren world: 1 from 800 Myr, 888 / 906 / 888 K
- `detail-spiked-other-4`: seed 111 Tanox, barren world: 1 from 124 Myr, 2639 / 591 / 1406 K
- `detail-spiked-other-4`: seed 114 Nonoa, barren world: 1 from 48.7 Myr, 2198 / 526 / 1409 K
- `detail-spiked-other-4`: seed 122 Motuis, carbon dioxide world: 2 from 2017 Myr, 2976 / 2722 / 2744 K
- `detail-spiked-other-4`: seed 122 Zelith, desert world: 1 from 392 Myr, 1652 / 329 / 1401 K
- `detail-spiked-other-4`: seed 130 Vimion, barren world: 1 from 165 Myr, 2022 / 333 / 1401 K
- `detail-spiked-other-4`: seed 137 Elnol, barren world: 1 from 20.5 Myr, 2502 / 487 / 1402 K
- `detail-spiked-other-4`: seed 137 Olras, barren world: 1 from 20.5 Myr, 2485 / 562 / 1406 K
- `detail-spiked-other-4`: seed 144 Kelim, barren world: 1 from 866 Myr, 561 / 716 / 601 K
- `detail-spiked-other-4`: seed 149 Arven, barren world: 2 from 931 Myr, 2028 / 2008 / 2021 K
- `detail-spiked-other-4`: seed 162 Eltuon, carbon dioxide world: 1 from 165 Myr, 2111 / 2124 / 2102 K
- `detail-spiked-other-4`: seed 163 Olshar, barren world: 1 from 698 Myr, 2756 / 506 / 1404 K
- `detail-spiked-other-4`: seed 185 Ketus, desert world: 1 from 698 Myr, 213 / 235 / 212 K
- `detail-spiked-other-4`: seed 189 Elnos, oxygen world: 2 from 1778 Myr, 791 / 679 / 696 K
- `detail-spiked-other-4`: seed 193 Halix, ocean world: 4 from 1433 Myr, 329 / 290 / 348 K
- `detail-spiked-other-4`: seed 193 Olx, barren world: 6 from 56.2 Myr, 2463 / 2476 / 1425 K

Unconverged: the systems in which each solver (`SOLVERS` in `src/solve.ts`) ran out of rounds before its tolerance, `rounds` without coming back to a round it had, in what they rest on while they were laid, at detail 1 for every system and at details 1, 2, 4 for the first 200. The row `number` is no solver: it counts the systems in which a value that is not a number was read, and stays 0. `rise-jump` closed round a jump of the climate itself, which no more rounds would meet. A result taken from a store carries the solvers that missed in it, so a system counts once however often it reads one. The count is a record: no answer reads it. A solver that seldom misses, any but `rounds`, `width`, `event`, `cold-trap`, `rime`, `rise`, `rise-jump`, is named below with the systems it missed in.

| Solver | detail 1, 1 500 systems | detail 1, first 200 | detail 2, first 200 | detail 4, first 200 |
| --- | ---: | ---: | ---: | ---: |
| `rounds` | 23 | 4 | 5 | 5 |
| `laying` | 0 | 0 | 1 | 0 |
| `leaving` | 0 | 0 | 0 | 0 |
| `width` | 38 | 4 | 4 | 5 |
| `walk-width` | 0 | 0 | 0 | 0 |
| `crossing` | 0 | 0 | 0 | 0 |
| `event` | 22 | 3 | 3 | 2 |
| `sending` | 0 | 0 | 0 | 0 |
| `root` | 0 | 0 | 0 | 0 |
| `relax` | 0 | 0 | 0 | 0 |
| `stirring` | 0 | 0 | 0 | 0 |
| `sharing` | 0 | 0 | 0 | 0 |
| `cold-trap` | 158 | 20 | 21 | 24 |
| `rime` | 443 | 55 | 55 | 57 |
| `rise` | 7 | 2 | 2 | 3 |
| `rise-jump` | 130 | 19 | 21 | 22 |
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
| `sea-heat` | 2 | 0 | 0 | 0 |
| `steps` | 11 | 1 | 1 | 0 |
| `wind` | 0 | 0 | 0 | 0 |
| `warmth` | 0 | 0 | 0 | 0 |
| `face` | 0 | 0 | 0 | 0 |

- `laying`: seed 152 at detail 2
- `sea-heat`: seed 579 at detail 1
- `sea-heat`: seed 1363 at detail 1
- `steps`: seed 167 at detail 1
- `steps`: seed 167 at detail 2
- `steps`: seed 429 at detail 1
- `steps`: seed 446 at detail 1
- `steps`: seed 466 at detail 1
- `steps`: seed 476 at detail 1
- `steps`: seed 884 at detail 1
- `steps`: seed 1094 at detail 1
- `steps`: seed 1176 at detail 1
- `steps`: seed 1223 at detail 1
- `steps`: seed 1417 at detail 1
- `steps`: seed 1435 at detail 1
