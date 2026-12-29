Made by `pnpm census` from `packages/nature/src` 3723929f372bc138, by the rows of `packages/nature/census` 629feaf61f6d514c: 1500 systems of the set first (seeds 1 and up) in the process layout.

Counted: 1499 of 1500 systems. Seeds ended as over 750 s: 975.

| Row | Number | Of | What is counted |
| --- | ---: | ---: | --- |
| `systems` | 1 499 |  | Systems made, each read at its own age. |
| `systems-sea` | 271 | 1 499 `systems` | Systems that hold a body counted in `sea`. |
| `bodies` | 33 645 |  | Bodies of those systems, stars, brown dwarfs and remnants among them. |
| `gas` | 1 342 | 33 645 `bodies` | Bodies with iron, rock or ice in them whose gas from the disk presses on what lies under it with 1000 bar or more: gas giants, ice giants and gas dwarfs, hot or not. |
| `solid` | 30 147 | 33 645 `bodies` | Bodies with iron, rock or ice in them that are not in `gas`: planets, moons and lumps. |
| `moons` | 11 271 | 30 147 `solid` | Solid bodies that circle a body with iron, rock or ice in it. |
| `sea` | 410 | 30 147 `solid` | Solid bodies with open water now: those whose class is ocean, sea, eyeball or living world. |
| `ocean` | 301 | 410 `sea` | Those whose class is ocean world. |
| `eyeball` | 6 | 410 `sea` | Those whose class is eyeball world. |
| `sea-m` | 127 | 410 `sea` | Bodies in `sea` that go round a star, brown dwarf or remnant under 3900 K, themselves or with their planet. |
| `sea-k` | 51 | 410 `sea` | Bodies in `sea` that go round a star, brown dwarf or remnant from 3900 to 5300 K, themselves or with their planet. |
| `sea-g` | 27 | 410 `sea` | Bodies in `sea` that go round a star, brown dwarf or remnant from 5300 to 6000 K, themselves or with their planet. |
| `sea-f` | 70 | 410 `sea` | Bodies in `sea` that go round a star, brown dwarf or remnant from 6000 to 7500 K, themselves or with their planet. |
| `sea-hotter` | 135 | 410 `sea` | Bodies in `sea` that go round a star, brown dwarf or remnant of 7500 K or more, themselves or with their planet. |
| `frozen-sea` | 168 | 30 147 `solid` | Solid bodies whose class is frozen sea world. |
| `snowball` | 1 618 | 30 147 `solid` | Solid bodies whose class is snowball world. |
| `steam` | 1 277 | 30 147 `solid` | Solid bodies whose class is steam world, steam body or steam lump. |
| `steam-m` | 220 | 1 277 `steam` | Bodies in `steam` that go round a star, brown dwarf or remnant under 3900 K, themselves or with their planet. |
| `steam-k` | 217 | 1 277 `steam` | Bodies in `steam` that go round a star, brown dwarf or remnant from 3900 to 5300 K, themselves or with their planet. |
| `steam-g` | 135 | 1 277 `steam` | Bodies in `steam` that go round a star, brown dwarf or remnant from 5300 to 6000 K, themselves or with their planet. |
| `steam-f` | 306 | 1 277 `steam` | Bodies in `steam` that go round a star, brown dwarf or remnant from 6000 to 7500 K, themselves or with their planet. |
| `steam-hotter` | 399 | 1 277 `steam` | Bodies in `steam` that go round a star, brown dwarf or remnant of 7500 K or more, themselves or with their planet. |
| `steam-bar` | 1 252 | 1 277 `steam` | Bodies in `steam` under more than 1 bar of air. |
| `steam-mantle` | 92 | 1 252 `steam-bar` | Those within 1 K of the ground over a mantle of 2000 K (`rockHeatAt`) at the pressure of their air. |
| `steam-unwalked` | 654 | 1 252 `steam-bar` | Those whose climate is not followed through a past. |
| `veiled` | 528 | 30 147 `solid` | Solid bodies under more than 10 atmospheres of air whose class is named by the gas that leads it by mass, or is veiled world. |
| `lava` | 96 | 30 147 `solid` | Solid bodies whose class is lava world, lava body or lava lump. |
| `ice` | 19 421 | 30 147 `solid` | Solid bodies whose class is ice world, ice body or ice lump. |
| `desert` | 232 | 30 147 `solid` | Solid bodies whose class is desert world, desert body or desert lump. |
| `barren` | 6 397 | 30 147 `solid` | Solid bodies whose class is barren world, barren body or barren lump. |
| `molten-some` | 1 334 | 30 147 `solid` | Solid bodies with some of their ground molten (`moltenOf` over 0). |
| `molten-half` | 1 180 | 30 147 `solid` | Solid bodies with half of their ground molten or more. |
| `oxygen-0.2` | 403 | 30 147 `solid` | Solid bodies under more than 0.2 bar of oxygen. |
| `oxygen-1` | 388 | 30 147 `solid` | Solid bodies under more than 1 bar of oxygen. |
| `oxygen-10` | 360 | 30 147 `solid` | Solid bodies under more than 10 bar of oxygen. |
| `oxygen-100` | 315 | 30 147 `solid` | Solid bodies under more than 100 bar of oxygen. |
| `oxygen-1000` | 211 | 30 147 `solid` | Solid bodies under more than 1000 bar of oxygen. |
| `oxygen-10000` | 44 | 30 147 `solid` | Solid bodies under more than 10000 bar of oxygen. |
| `oxygen-0.2-sea` | 10 | 403 `oxygen-0.2` | Those that are in `sea`. |
| `methane-1` | 1 061 | 30 147 `solid` | Solid bodies whose rock gave gas that reduces, holding more than 1 in a million of methane by mole, from their rock and the life in it. |
| `methane-10` | 827 | 30 147 `solid` | Solid bodies whose rock gave gas that reduces, holding more than 10 in a million of methane by mole, from their rock and the life in it. |
| `dioxide-0.1` | 1 445 | 30 147 `solid` | Solid bodies under more than 0.1 bar of carbon dioxide. |
| `capped` | 509 | 30 147 `solid` | Solid bodies whose cap of carbon dioxide covers the coldest tenth of them (`CAPPED`) over a cage of clathrate, so what it cannot hold there sinks. |
| `thin` | 23 655 | 30 147 `solid` | Solid bodies under less than 10 mbar of air. |
| `thin-100m` | 18 427 | 23 655 `thin` | Those with more than 100 m of water outside their rock, laid over them as ice of 917 kg/m³. |
| `thin-100m-iced` | 17 024 | 18 427 `thin-100m` | Those of them with ice over 0.95 of their face or more. |
| `thin-100m-warm` | 32 | 18 427 `thin-100m` | Those of them whose warmest band is over 273.15 K in the mean of the year. |
| `thin-1km` | 17 709 | 23 655 `thin` | Those with more than 1 km of water outside their rock, laid over them as ice of 917 kg/m³. |
| `thin-1km-iced` | 16 935 | 17 709 `thin-1km` | Those of them with ice over 0.95 of their face or more. |
| `thin-1km-warm` | 9 | 17 709 `thin-1km` | Those of them whose warmest band is over 273.15 K in the mean of the year. |
| `thin-10km` | 16 088 | 23 655 `thin` | Those with more than 10 km of water outside their rock, laid over them as ice of 917 kg/m³. |
| `thin-10km-iced` | 16 061 | 16 088 `thin-10km` | Those of them with ice over 0.95 of their face or more. |
| `thin-10km-warm` | 0 | 16 088 `thin-10km` | Those of them whose warmest band is over 273.15 K in the mean of the year. |
| `walked` | 10 007 | 30 147 `solid` | Solid bodies whose climate is followed through a past of one step or more; that of the others is found at the age read alone. |
| `zone` | 413 | 30 147 `solid` | Solid bodies of 0.1 to 10 Earths with 10^-5 of their mass or more as water outside their rock, between the runaway greenhouse for their mass and the maximum greenhouse of Kopparapu and others (2014) of a star on the main sequence of 2600 to 7200 K. |
| `zone-open` | 49 | 413 `zone` | Those with 10 mbar of air or more and open water, below 330 K. |
| `zone-hot` | 46 | 413 `zone` | Those with 10 mbar of air or more at 330 K or more. |
| `zone-cycling` | 3 | 413 `zone` | Those with 10 mbar of air or more and no open water, below 330 K, whose last step of the past takes turns between frozen and open. |
| `zone-frozen` | 59 | 413 `zone` | Those with 10 mbar of air or more and no open water, below 330 K, that do not cycle. |
| `zone-thin` | 256 | 413 `zone` | Those under less than 10 mbar of air. |
| `braked` | 3 866 | 30 147 `solid` | Solid bodies that circle a star, brown dwarf or remnant and whose spin it has braked to a whole or half number of turns an orbit. |
| `braked-1` | 3 835 | 3 866 `braked` | Those that turn once an orbit. |
| `braked-3:2` | 30 | 3 866 `braked` | Those that turn three times in two orbits. |
| `living` | 921 | 30 147 `solid` | Solid bodies alive at their age. |
| `living-m` | 667 | 921 `living` | Bodies in `living` that go round a star, brown dwarf or remnant under 3900 K, themselves or with their planet. |
| `living-k` | 121 | 921 `living` | Bodies in `living` that go round a star, brown dwarf or remnant from 3900 to 5300 K, themselves or with their planet. |
| `living-g` | 35 | 921 `living` | Bodies in `living` that go round a star, brown dwarf or remnant from 5300 to 6000 K, themselves or with their planet. |
| `living-f` | 45 | 921 `living` | Bodies in `living` that go round a star, brown dwarf or remnant from 6000 to 7500 K, themselves or with their planet. |
| `living-hotter` | 53 | 921 `living` | Bodies in `living` that go round a star, brown dwarf or remnant of 7500 K or more, themselves or with their planet. |
| `living-methane-10` | 416 | 921 `living` | Those holding more than 10 in a million of methane by mole. |
| `living-methane-100` | 368 | 921 `living` | Those holding more than 100 in a million of methane by mole, the least of the Archean. |
| `living-haze-due` | 278 | 368 `living-methane-100` | Those whose methane is at least a tenth of their carbon dioxide by mole, where haze would form; haze is not made. |
| `living-oxygen` | 5 | 921 `living` | Those whose oxygen is over 10^-5 of the Earth's now, 0.2095 by mole, from life or not. |
| `living-oxygenic` | 18 | 921 `living` | Those whose life makes oxygen at their age. |
| `living-oxygenic-risen` | 1 | 18 `living-oxygenic` | Those whose oxygen is over 10^-5 of the Earth's now. |
| `living-ever` | 1 690 | 30 147 `solid` | Solid bodies in which life began at least once. |
| `living-again` | 862 | 1 690 `living-ever` | Those in which it began again after an end. |
| `living-ended-dry` | 562 | 1 690 `living-ever` | Those not alive at their age whose life last ended as their sea dried away. |
| `living-ended-hot` | 72 | 1 690 `living-ever` | Those not alive at their age whose life last ended as their coldest band passed 395 K. |
| `window` | 3 565 | 30 147 `solid` | Solid bodies whose window to life was ever open, by the surface or by vents. |
| `window-surface` | 5 | 3 565 `window` | Those open by the surface alone. |
| `window-vents` | 3 509 | 3 565 `window` | Those open by vents alone. |
| `window-both` | 51 | 3 565 `window` | Those open by both, at one time or another. |
| `habitable-lifeless` | 495 | 30 147 `solid` | Solid bodies with a billion years or more open to life under 395 K in which life never began. |
| `stars` | 1 984 | 33 645 `bodies` | Bodies born as stars of 0.075 Suns or more, remnants among them. |
| `stars-poor` | 433 | 1 984 `stars` | Those with [Fe/H] under −0.2, the iron of the cloud of their system. |
| `stars-rich` | 209 | 1 984 `stars` | Those with [Fe/H] of +0.2 or more. |
| `stars-white` | 121 | 1 984 `stars` | Those whose class is white dwarf. |
| `stars-giant` | 31 | 1 984 `stars` | Those whose class is a giant of any shade, supergiants and subgiants not among them. |
| `stars-subgiant` | 13 | 1 984 `stars` | Those whose class is a subgiant of any shade. |
| `stars-prime` | 1 701 | 1 984 `stars` | Those in their prime, on the main sequence. |
| `suns` | 237 | 1 701 `stars-prime` | Those of 0.8 to 1.25 Suns. |
| `suns-giant` | 0 | 237 `suns` | Those with a body of M sin i under 13 Jupiters inside 2.5 AU that moves them by more than 20 m/s along the sight. |
| `suns-hot` | 0 | 237 `suns` | Those with a body of M sin i from 0.1 to 13 Jupiters on an orbit shorter than 10 days. |
| `suns-poor` | 124 | 237 `suns` | Those with [Fe/H] from −0.5 to 0. |
| `suns-rich` | 20 | 237 `suns` | Those with [Fe/H] from +0.25 to +0.5. |
| `suns-fischer` | 0 | 237 `suns` | Those with a body of M sin i under 13 Jupiters on an orbit shorter than 4 years that moves them by more than 30 m/s along the sight. |
| `suns-fischer-poor` | 0 | 0 `suns-fischer` | Those with [Fe/H] from −0.5 to 0. |
| `suns-fischer-rich` | 0 | 0 `suns-fischer` | Those with [Fe/H] from +0.25 to +0.5. |
| `stars-light` | 567 | 1 701 `stars-prime` | Those of 0.2 to 0.6 Suns. |
| `stars-light-giant` | 2 | 567 `stars-light` | Those with a body of M sin i under 13 Jupiters inside 2.5 AU that moves them by more than 20 m/s along the sight. |
| `stars-heavy` | 6 | 1 984 `stars` | Those of 1.3 to 2.0 Suns whose class is a subgiant. |
| `stars-heavy-giant` | 0 | 6 `stars-heavy` | Those with a body of M sin i under 13 Jupiters inside 2.5 AU that moves them by more than 20 m/s along the sight. |
| `stars-surveyed` | 909 | 1 701 `stars-prime` | Those of 0.2 to 5 Suns with no other star giving a hundredth of their light or more 0.02 to 3 arcseconds from them on the sky at 45.2 parsecs. |
| `stars-surveyed-weighed` | 2383.1 | 909 `stars-surveyed` | Those weighed each by their mass over 1.75 Suns to the power −0.85, as equation 7 of Nielsen and others (2019) weighs brown dwarfs by the mass of their star. |
| `stars-imaging` | 173 | 909 `stars-surveyed` | Those of 1.5 to 5 Suns. |
| `stars-m` | 539 | 1 701 `stars-prime` | Those of 0.1 to 0.64 Suns whose every other star leaves an orbit of 30 AU round them stable by Holman and Wiegert (1999) at a stretch of 0.5. |
| `stars-m-light` | 420 | 539 `stars-m` | Those of 0.41 Suns or less. |
| `stars-m-light-giant` | 0 | 420 `stars-m-light` | Those with a planet of 1 to 13 Jupiters inside 20 AU. |
| `stars-m-heavy` | 119 | 539 `stars-m` | Those of over 0.41 Suns. |
| `stars-m-heavy-giant` | 0 | 119 `stars-m-heavy` | Those with a planet of 1 to 13 Jupiters inside 20 AU. |
| `stars-low` | 1 015 | 1 701 `stars-prime` | Those of 0.088 to 0.71 Suns. |
| `stars-low-hot` | 0 | 1 015 `stars-low` | Those with a planet of 0.6 to 2 Jupiter radii on an orbit of 1 to 10 days. |
| `fgk` | 368 | 1 701 `stars-prime` | Those from 3900 to 7500 K with no other star giving three quarters of their light or more. |
| `hab` | 245 | 1 701 `stars-prime` | Those from 4800 to 6300 K. |
| `hab-alone` | 87 | 245 `hab` | Those with no other star. |
| `lenses` | 816 | 1 701 `stars-prime` | Those of 0.1 to 1.1 Suns with no body of 0.03 of their mass or more, or that they are 0.03 of, at a separation on the sky of 0.1 to 10 times 8.1 AU times their mass in Suns. |
| `planets` | 20 156 | 33 645 `bodies` | Bodies with iron, rock or ice in them under 13 Jupiters that circle a star, brown dwarf or remnant. |
| `imaged` | 0 | 20 156 `planets` | Planets of 5 to 13 Jupiters from 10 to 100 AU around a star in `stars-imaging`, each counted. |
| `dwarfs` | 22 | 33 645 `bodies` | Bodies of 13 to 80 Jupiters from 10 to 100 AU around a star in `stars-surveyed`, born as a star or in the disk, each counted. |
| `giants` | 257 | 33 645 `bodies` | Bodies but stars of 0.075 Suns or more around a star, brown dwarf or remnant, of M sin i from 30 to 6000 Earths. |
| `giants-near` | 50 | 257 `giants` | Those within 5 AU. |
| `giants-stretch-0` | 38 | 50 `giants-near` | Those with a stretch from 0 to 0.1. |
| `giants-stretch-0.1` | 7 | 50 `giants-near` | Those with a stretch from 0.1 to 0.3. |
| `giants-stretch-0.3` | 4 | 50 `giants-near` | Those with a stretch from 0.3 to 0.5. |
| `giants-stretch-0.5` | 1 | 50 `giants-near` | Those with a stretch from 0.5 to 1. |
| `giants-sun` | 42 | 257 `giants` | Those that circle a star in `suns`. |
| `giants-sun-0.03` | 0 | 42 `giants-sun` | Those from 0.03 to 0.105 AU. |
| `giants-sun-0.1` | 0 | 42 `giants-sun` | Those from 0.105 to 0.37 AU. |
| `giants-sun-0.4` | 0 | 42 `giants-sun` | Those from 0.37 to 1.3 AU. |
| `giants-sun-1.3` | 5 | 42 `giants-sun` | Those from 1.3 to 4.6 AU. |
| `giants-sun-4.6` | 23 | 42 `giants-sun` | Those from 4.6 to 16 AU. |
| `giants-sun-16` | 10 | 42 `giants-sun` | Those from 16 to 30 AU. |
| `small-fgk` | 496 | 20 156 `planets` | Planets of 1 to 4 Earth radii on orbits of 0.5 to 128 days around a star in `fgk`. |
| `small-fgk-1-0.5` | 53 | 496 `small-fgk` | Those of 1 to 2 Earth radii on orbits of 0.5 to 8 days. |
| `small-fgk-1-8` | 249 | 496 `small-fgk` | Those of 1 to 2 Earth radii on orbits of 8 to 32 days. |
| `small-fgk-1-32` | 95 | 496 `small-fgk` | Those of 1 to 2 Earth radii on orbits of 32 to 128 days. |
| `small-fgk-2-0.5` | 20 | 496 `small-fgk` | Those of 2 to 4 Earth radii on orbits of 0.5 to 8 days. |
| `small-fgk-2-8` | 61 | 496 `small-fgk` | Those of 2 to 4 Earth radii on orbits of 8 to 32 days. |
| `small-fgk-2-32` | 18 | 496 `small-fgk` | Those of 2 to 4 Earth radii on orbits of 32 to 128 days. |
| `hab-zone` | 80 | 20 156 `planets` | Planets of 0.5 to 1.5 Earth radii around a star in `hab` whose light at their half-axis lies between the runaway greenhouse of an Earth and the maximum greenhouse of Kopparapu and others (2014). |
| `hab-zone-alone` | 30 | 80 `hab-zone` | Those whose star has no other star. |
| `lenses-cold` | 127 | 20 156 `planets` | Planets around a star in `lenses` of 5·10^-5 to 0.03 of its mass whose separation on the sky over 8.1 AU times its mass in Suns, the separation of Suzuki and others (2016), is from 0.3 to 5. |
| `pairs` | 875 | 20 156 `planets` | Planets of 1 Earth radius or more on orbits shorter than 100 days with another such planet next inside them around their star: each pair counted by its outer planet. |
| `pairs-hill-10` | 142 | 875 `pairs` | Those whose orbits lie under 10 mutual Hill radii apart. |
| `pairs-hill-20` | 424 | 875 `pairs` | Those whose orbits lie 10 to 20 mutual Hill radii apart. |
| `pairs-hill-wide` | 309 | 875 `pairs` | Those whose orbits lie 20 or more mutual Hill radii apart. |
| `pairs-like` | 665 | 875 `pairs` | Those whose outer planet is under 1.14 times as wide as the inner one. |
| `pairs-larger` | 380 | 875 `pairs` | Those whose outer planet is the larger. |
| `inner-many` | 1 324 | 20 156 `planets` | Planets of 1 Earth radius or more on orbits shorter than 100 days with another such planet around their star. |
| `inner-many-round` | 1 190 | 1 324 `inner-many` | Those with a stretch under 0.05. |
| `inner-many-stretched` | 46 | 1 324 `inner-many` | Those with a stretch of 0.1 or more. |
| `rocky` | 268 | 20 156 `planets` | Planets of 0.5 to 10 Earths under 2 Earth radii with no gas from the disk and under 0.05 of ice around a star in its prime of 4500 to 6500 K. |
| `rocky-poor` | 0 | 268 `rocky` | Those whose iron is under 0.25 of their iron and rock. |
| `rocky-rich` | 0 | 268 `rocky` | Those whose iron is of 0.40 or more of their iron and rock. |
| `rocky-below` | 0 | 268 `rocky` | Those whose iron share is under that of the solids of their cloud by more than 0.05 inside the sulfur line. |
| `rocky-own` | 266 | 268 `rocky` | Those whose iron share is within 0.05 of that of the solids of their cloud inside the sulfur line. |
| `rocky-above` | 2 | 268 `rocky` | Those whose iron share is over that of the solids of their cloud by 0.05 or more inside the sulfur line. |
| `young-3` | 36 | 1 984 `stars` | Stars of 0.13 Suns or more read at under 3 million years. |
| `young-3-gas` | 20 | 36 `young-3` | Those with a disk that holds gas and dust and reaches in to where dust is 900 K or hotter, the square of 1500 K over 900 K times the edge where it is 1500 K. |
| `young-10` | 29 | 1 984 `stars` | Stars of 0.85 Suns or more read at from 3 to 10 million years. |
| `young-10-gas` | 0 | 29 `young-10` | Those with a disk that holds gas and dust and reaches in to where dust is 900 K or hotter, the square of 1500 K over 900 K times the edge where it is 1500 K. |
| `slow` | 1 |  | Systems ended as over their time, which no other row counts. |

Metals: [Fe/H] of the bodies in `stars`, the iron of the cloud of their system, each star counted once, to the nearest 0.001. Beside it what Casagrande and others (2011, their table 1) find for the stars near the Sun.

| Row | Value | Measured | What it is |
| --- | ---: | ---: | --- |
| `metals-mean` | −0.060 | −0.04 to −0.02 | Their mean. |
| `metals-median` | −0.051 | −0.02 to −0.01 | Their median. |
| `metals-spread` | 0.223 | 0.19 to 0.21 | The root of the mean square of what each is off their mean. |

S_bin: stars of 0.1 to 2 Suns in their prime, alone in their system or at least as heavy as each star of at least 0.075 Suns they circle or that circles them. A star hosts when a body under 13 Jupiters of at least 1 Earth goes round it inside its nearest companion in under 300 days.

| Mass (Suns) | Stars | Hosts |
| --- | ---: | ---: |
| 0.1 to 0.18 | 202 | 7 |
| 0.18 to 0.32 | 203 | 25 |
| 0.32 to 0.56 | 186 | 47 |
| 0.56 to 0.8 | 118 | 33 |
| 0.8 to 1 | 70 | 40 |
| 1 to 1.25 | 89 | 41 |
| 1.25 to 1.6 | 97 | 55 |
| 1.6 to 2 | 72 | 45 |

S_bin as Moe and Kratter (2021) define it: the share of hosts with a companion of at least 0.075 Suns in a range over that share of the stars of their masses, each bin of mass weighed by its hosts, with the Poisson error of the hosts. Within 32 AU the range is of the half-axis, as radial velocities find it; from 32 to 320 AU of the separation on the sky, as imaging finds it, and of companions in their prime only. Beside it the measured S_bin.

| Range (AU) | By | Stars with one | Hosts with one | Hosts with one if as the stars | S_bin | Measured |
| --- | --- | ---: | ---: | ---: | ---: | --- |
| 0 to 1 | half-axis | 60 | 0 | 20.40 | 0.00 ± 0.05 | 0, their model |
| 1 to 3.2 | half-axis | 46 | 0 | 13.74 | 0.00 ± 0.07 | under 0.07 |
| 3.2 to 10 | half-axis | 52 | 2 | 16.71 | 0.12 ± 0.08 | 0.14 (0.06 to 0.25) |
| 10 to 32 | half-axis | 51 | 3 | 15.49 | 0.19 ± 0.11 | 0.29 (0.19 to 0.48) |
| 32 to 100 | sky | 41 | 10 | 17.39 | 0.58 ± 0.18 | 0.62 (0.39 to 0.85) |
| 100 to 320 | sky | 22 | 11 | 9.33 | 1.18 ± 0.36 | 0.87 (0.65 to 1.09) |

Tracks: the planets in gas under 0.3 Jupiters, whose heat from inside is read from the table of tracks of cooling (`GAS_COOLINGS` in `src/coolings.ts`), and those of them past where it was made. Each of these reads the value the table has at its edge.

| Planets | Number |
| --- | ---: |
| read from the table | 1 128 |
| lighter than its lightest | 0 |
| next to a share of gas at which the full track finds no width | 0 |

Flaws: solid bodies whose parts disagree with each other by `flawsOf`, the flaws `pnpm consistency` finds, in each system above at its own age and in the first 999 made again at 0.03 billion years. A flaw fails the census, naming its seed, body and flaw, and no sheet is written, so each count of flawed bodies here is 0.

| Read at | Systems | Solid bodies | Flawed |
| --- | ---: | ---: | ---: |
| its own age | 1 499 | 30 147 | 0 |
| 0.03 billion years | 999 | 14 760 | 0 |

Detail: the solid bodies of the first 200 systems, each made again at details 2 and 4 right after detail 1, its answer at each read by the name of the body (issue #45). An answer that hangs on the length of a step is a fault of the model.

| Row | Number | Of | What is counted |
| --- | ---: | ---: | --- |
| `detail-bodies` | 3 863 |  | Solid bodies found by their name in their system at detail 1 and at 2. |
| `detail-lone` | 0 |  | Solid bodies found at detail 1 or at 2 but not at both. |
| `detail-heat` | 54 | 3 863 `detail-bodies` | Those whose heat differs by more than 5 K between detail 1 and 2. |
| `detail-class` | 10 | 3 863 `detail-bodies` | Those of another class at detail 2 than at 1. |
| `detail-life` | 6 | 3 863 `detail-bodies` | Those that hold life at detail 1 or at 2 but not at both. |
| `detail-oxygen` | 3 | 3 863 `detail-bodies` | Those whose oxygen differs by more than a factor of 2 between detail 1 and 2, less than 0.01 bar counting as that. |
| `detail-unsettled` | 31 | 3 863 `detail-bodies` | Those whose heat at detail 4 is more than 5 K from that at 2 and further from it than 0.5 of the gap between 1 and 2, or whose class at 4 is not that at 2, or that are not found at 4. |

Turns: the past each solid body of the first 200 systems keeps (`vent.past`), at each detail above, read step by step (issue #530). A body counts once in a row. Those of the turned rows and of the spikes for another cause are named below with the steps that put them there, the first shown with its neighbours. `docs/held.json` in `packages/nature` holds the counts of turns, of spikes for another cause and of issue #45 above; a count over the one held fails the census.

| Row | Number | What is counted |
| --- | ---: | --- |
| `detail-turned-1` | 2 | Bodies whose state of a step, laid, frozen through, flooded or open, differs from both its neighbours at two steps in a row, at detail 1. |
| `detail-spiked-other-1` | 63 | Bodies with a step after 10 million years more than 10 K from both its neighbours the same way, for another cause, at detail 1. |
| `detail-spiked-star-1` | 63 | Bodies with a step after 10 million years more than 10 K from both its neighbours the same way, where the light of the step stands more than a tenth from a neighbour's, at detail 1. |
| `detail-spiked-impact-1` | 3 | Bodies with a step after 10 million years more than 10 K from both its neighbours the same way, on the step where its record of impacts begins, at detail 1. |
| `detail-turned-2` | 3 | Bodies whose state of a step, laid, frozen through, flooded or open, differs from both its neighbours at two steps in a row, at detail 2. |
| `detail-spiked-other-2` | 64 | Bodies with a step after 10 million years more than 10 K from both its neighbours the same way, for another cause, at detail 2. |
| `detail-spiked-star-2` | 41 | Bodies with a step after 10 million years more than 10 K from both its neighbours the same way, where the light of the step stands more than a tenth from a neighbour's, at detail 2. |
| `detail-spiked-impact-2` | 8 | Bodies with a step after 10 million years more than 10 K from both its neighbours the same way, on the step where its record of impacts begins, at detail 2. |
| `detail-turned-4` | 4 | Bodies whose state of a step, laid, frozen through, flooded or open, differs from both its neighbours at two steps in a row, at detail 4. |
| `detail-spiked-other-4` | 78 | Bodies with a step after 10 million years more than 10 K from both its neighbours the same way, for another cause, at detail 4. |
| `detail-spiked-star-4` | 37 | Bodies with a step after 10 million years more than 10 K from both its neighbours the same way, where the light of the step stands more than a tenth from a neighbour's, at detail 4. |
| `detail-spiked-impact-4` | 14 | Bodies with a step after 10 million years more than 10 K from both its neighbours the same way, on the step where its record of impacts begins, at detail 4. |

- `detail-turned-1`: seed 92 Elveth, living world: 7 from 523 Myr, laid+flooded+open / laid+flooded / laid+flooded+open / laid+flooded
- `detail-turned-1`: seed 198 Nom, sea world: 1 from 42.2 Myr, laid+flooded+open / turning / laid+flooded / laid+flooded+open
- `detail-spiked-other-1`: seed 6 Ritun, oxygen world: 1 from 1000 Myr, 1908 / 1941 / 1926 K
- `detail-spiked-other-1`: seed 7 Hatua, snowball world: 2 from 1644 Myr, 1530 / 36 / 67 K
- `detail-spiked-other-1`: seed 7 Nomith, oxygen world: 1 from 1000 Myr, 1458 / 1478 / 1452 K
- `detail-spiked-other-1`: seed 8 Molin, desert world: 1 from 3162 Myr, 1262 / 408 / 733 K
- `detail-spiked-other-1`: seed 12 Keraa, snowball world: 2 from 23.6 Myr, 1447 / 1187 / 1697 K
- `detail-spiked-other-1`: seed 17 Arrais, snowball world: 1 from 17.8 Myr, 477 / 290 / 338 K
- `detail-spiked-other-1`: seed 34 Olvea, ocean world: 1 from 102 Myr, 212 / 314 / 301 K
- `detail-spiked-other-1`: seed 37 Suver, snowball world: 1 from 786 Myr, 258 / 224 / 291 K
- `detail-spiked-other-1`: seed 43 Arraa, barren world: 1 from 422 Myr, 2069 / 2092 / 2069 K
- `detail-spiked-other-1`: seed 43 Elrar, barren world: 2 from 42.2 Myr, 1851 / 517 / 540 K
- `detail-spiked-other-1`: seed 43 Novea, barren world: 2 from 75.0 Myr, 2236 / 2266 / 1954 K
- `detail-spiked-other-1`: seed 44 Notux, barren world: 1 from 484 Myr, 42 / 65 / 46 K
- `detail-spiked-other-1`: seed 44 Sua, barren world: 1 from 393 Myr, 52 / 69 / 56 K
- `detail-spiked-other-1`: seed 47 Halir, barren world: 1 from 24.0 Myr, 1073 / 1117 / 494 K
- `detail-spiked-other-1`: seed 55 Eltuon, barren world: 1 from 178 Myr, 1690 / 1680 / 1694 K
- `detail-spiked-other-1`: seed 55 Kelith, steam world: 1 from 237 Myr, 1685 / 1670 / 1700 K
- `detail-spiked-other-1`: seed 60 Ham, snowball world: 1 from 5987 Myr, 1486 / 41 / 53 K
- `detail-spiked-other-1`: seed 64 Nolith, snowball world: 2 from 3070 Myr, 1517 / 38 / 56 K
- `detail-spiked-other-1`: seed 76 Kenos, ice world: 1 from 2104 Myr, 26 / 45 / 34 K
- `detail-spiked-other-1`: seed 76 Tashaa, snowball world: 2 from 3559 Myr, 1468 / 36 / 52 K
- `detail-spiked-other-1`: seed 80 Aron, oxygen world: 1 from 422 Myr, 1190 / 960 / 975 K
- `detail-spiked-other-1`: seed 80 Taliis, lava world: 1 from 14.9 Myr, 2086 / 2100 / 1646 K
- `detail-spiked-other-1`: seed 83 Modos, barren world: 2 from 23.7 Myr, 1943 / 2050 / 575 K
- `detail-spiked-other-1`: seed 92 Tashar, carbon dioxide world: 1 from 239 Myr, 594 / 582 / 612 K
- `detail-spiked-other-1`: seed 92 Zedom, snowball world: 1 from 362 Myr, 224 / 337 / 326 K
- `detail-spiked-other-1`: seed 92 Zeral, desert world: 1 from 369 Myr, 364 / 295 / 441 K
- `detail-spiked-other-1`: seed 95 Hamin, snowball world: 3 from 15.9 Myr, 1270 / 1311 / 1200 K
- `detail-spiked-other-1`: seed 95 Taveth, barren world: 1 from 54.8 Myr, 1250 / 1629 / 1290 K
- `detail-spiked-other-1`: seed 105 Hamin, living world: 1 from 32.3 Myr, 212 / 325 / 306 K
- `detail-spiked-other-1`: seed 105 Sulith, ocean world: 2 from 49.2 Myr, 187 / 294 / 273 K
- `detail-spiked-other-1`: seed 108 Ketul, barren world: 1 from 799 Myr, 532 / 554 / 376 K
- `detail-spiked-other-1`: seed 108 Non, barren world: 1 from 237 Myr, 604 / 636 / 432 K
- `detail-spiked-other-1`: seed 108 Oldoth, barren world: 1 from 386 Myr, 257 / 323 / 291 K
- `detail-spiked-other-1`: seed 111 Kelix, snowball world: 2 from 368 Myr, 1525 / 52 / 77 K
- `detail-spiked-other-1`: seed 111 Kerais, snowball world: 2 from 1289 Myr, 1462 / 45 / 59 K
- `detail-spiked-other-1`: seed 111 Olnol, barren world: 1 from 368 Myr, 59 / 73 / 61 K
- `detail-spiked-other-1`: seed 117 Eltuth, barren world: 1 from 29.1 Myr, 878 / 893 / 580 K
- `detail-spiked-other-1`: seed 118 Kea, ice world: 1 from 475 Myr, 39 / 56 / 44 K
- `detail-spiked-other-1`: seed 125 Eltua, barren world: 2 from 79.2 Myr, 355 / 417 / 390 K
- `detail-spiked-other-1`: seed 125 Haves, barren world: 1 from 317 Myr, 435 / 1091 / 1046 K
- `detail-spiked-other-1`: seed 125 Moon, desert world: 1 from 178 Myr, 634 / 457 / 474 K
- `detail-spiked-other-1`: seed 125 Talith, barren world: 1 from 178 Myr, 585 / 553 / 569 K
- `detail-spiked-other-1`: seed 125 Taveon, frozen sea world: 1 from 68.1 Myr, 206 / 351 / 323 K
- `detail-spiked-other-1`: seed 128 Norar, barren world: 1 from 415 Myr, 1539 / 1655 / 341 K
- `detail-spiked-other-1`: seed 137 Norax, snowball world: 1 from 618 Myr, 1496 / 73 / 89 K
- `detail-spiked-other-1`: seed 137 Susham, snowball world: 2 from 828 Myr, 1469 / 53 / 67 K
- `detail-spiked-other-1`: seed 140 Harax, barren world: 1 from 316 Myr, 1742 / 1773 / 1737 K
- `detail-spiked-other-1`: seed 140 Taon, ice world: 1 from 2054 Myr, 35 / 54 / 41 K
- `detail-spiked-other-1`: seed 142 Ketur, oxygen world: 1 from 2371 Myr, 1049 / 892 / 924 K
- `detail-spiked-other-1`: seed 142 Zeshas, ocean world: 2 from 2569 Myr, 303 / 499 / 288 K
- `detail-spiked-other-1`: seed 151 Hanor, oxygen world: 2 from 974 Myr, 1182 / 1062 / 1075 K
- `detail-spiked-other-1`: seed 152 Hanom, frozen sea world: 1 from 42.7 Myr, 90 / 103 / 91 K
- `detail-spiked-other-1`: seed 153 Hatuth, snowball world: 18 from 110 Myr, 272 / 250 / 285 K
- `detail-spiked-other-1`: seed 158 Olnoth, frozen sea world: 1 from 291 Myr, 205 / 222 / 211 K
- `detail-spiked-other-1`: seed 160 Zeshan, oxygen world: 5 from 1140 Myr, 344 / 360 / 303 K
- `detail-spiked-other-1`: seed 162 Taon, barren world: 1 from 178 Myr, 1480 / 1523 / 1256 K
- `detail-spiked-other-1`: seed 163 Hashaon, oxygen world: 2 from 3607 Myr, 847 / 831 / 904 K
- `detail-spiked-other-1`: seed 164 Vilia, oxygen world: 1 from 4217 Myr, 710 / 842 / 821 K
- `detail-spiked-other-1`: seed 167 Zemiis, barren world: 1 from 10.3 Myr, 378 / 361 / 375 K
- `detail-spiked-other-1`: seed 175 Sutur, living world: 1 from 2965 Myr, 322 / 352 / 341 K
- `detail-spiked-other-1`: seed 186 Olvem, barren world: 1 from 445 Myr, 43 / 61 / 48 K
- `detail-spiked-other-1`: seed 197 Momir, ice world: 1 from 23.5 Myr, 174 / 227 / 190 K
- `detail-spiked-other-1`: seed 198 Nom, sea world: 2 from 24.0 Myr, 259 / 327 / 315 K
- `detail-turned-2`: seed 32 Ardos, barren world: 2 from 1719 Myr, laid+through+flooded / bare / laid+through+flooded / bare
- `detail-turned-2`: seed 92 Elveth, living world: 7 from 523 Myr, laid+flooded+open / laid+flooded / laid+flooded+open / laid+flooded
- `detail-turned-2`: seed 108 Oldoth, barren world: 3 from 487 Myr, laid+flooded+open / turning / laid+flooded / turning
- `detail-spiked-other-2`: seed 6 Oll, barren world: 1 from 365 Myr, 1308 / 1325 / 1271 K
- `detail-spiked-other-2`: seed 7 Hatua, snowball world: 2 from 1644 Myr, 1529 / 36 / 67 K
- `detail-spiked-other-2`: seed 8 Molin, desert world: 1 from 3652 Myr, 775 / 670 / 802 K
- `detail-spiked-other-2`: seed 12 Keraa, snowball world: 2 from 23.6 Myr, 1440 / 1181 / 1761 K
- `detail-spiked-other-2`: seed 17 Arvel, snowball world: 2 from 49.2 Myr, 642 / 338 / 389 K
- `detail-spiked-other-2`: seed 29 Suraon, barren world: 2 from 27.4 Myr, 1318 / 1255 / 1290 K
- `detail-spiked-other-2`: seed 32 Ardos, barren world: 3 from 1719 Myr, 145 / 156 / 145 K
- `detail-spiked-other-2`: seed 32 Mos, barren world: 1 from 75.0 Myr, 252 / 271 / 244 K
- `detail-spiked-other-2`: seed 34 Olvea, ocean world: 1 from 102 Myr, 212 / 314 / 300 K
- `detail-spiked-other-2`: seed 35 Oltuon, barren world: 4 from 64.9 Myr, 1284 / 1261 / 1288 K
- `detail-spiked-other-2`: seed 37 Suver, snowball world: 1 from 786 Myr, 258 / 223 / 291 K
- `detail-spiked-other-2`: seed 43 Elrar, desert world: 2 from 31.6 Myr, 2060 / 2075 / 1890 K
- `detail-spiked-other-2`: seed 44 Notux, barren world: 1 from 484 Myr, 42 / 65 / 54 K
- `detail-spiked-other-2`: seed 44 Sua, barren world: 1 from 393 Myr, 52 / 69 / 56 K
- `detail-spiked-other-2`: seed 54 Keraon, veiled world: 2 from 365 Myr, 1289 / 1266 / 1305 K
- `detail-spiked-other-2`: seed 55 Olvel, barren world: 1 from 449 Myr, 51 / 67 / 55 K
- `detail-spiked-other-2`: seed 60 Ham, snowball world: 1 from 5987 Myr, 1486 / 41 / 53 K
- `detail-spiked-other-2`: seed 64 Hamith, steam world: 1 from 2738 Myr, 1536 / 1512 / 1529 K
- `detail-spiked-other-2`: seed 64 Nolith, snowball world: 2 from 3070 Myr, 1517 / 38 / 56 K
- `detail-spiked-other-2`: seed 76 Kenos, ice world: 1 from 2104 Myr, 26 / 45 / 34 K
- `detail-spiked-other-2`: seed 76 Tashaa, snowball world: 2 from 3559 Myr, 1468 / 36 / 52 K
- `detail-spiked-other-2`: seed 80 Taliis, desert world: 2 from 14.9 Myr, 2084 / 2101 / 2043 K
- `detail-spiked-other-2`: seed 83 Modos, barren world: 2 from 27.4 Myr, 1718 / 574 / 602 K
- `detail-spiked-other-2`: seed 92 Tashar, carbon dioxide world: 1 from 239 Myr, 594 / 582 / 604 K
- `detail-spiked-other-2`: seed 92 Zedom, snowball world: 1 from 362 Myr, 224 / 338 / 326 K
- `detail-spiked-other-2`: seed 92 Zeral, desert world: 1 from 369 Myr, 364 / 295 / 441 K
- `detail-spiked-other-2`: seed 95 Hamin, snowball world: 3 from 13.3 Myr, 1276 / 1289 / 1272 K
- `detail-spiked-other-2`: seed 95 Taveth, barren world: 5 from 48.7 Myr, 1292 / 1268 / 1358 K
- `detail-spiked-other-2`: seed 105 Hamin, living world: 1 from 32.2 Myr, 212 / 325 / 304 K
- `detail-spiked-other-2`: seed 105 Sulith, ocean world: 1 from 41.5 Myr, 186 / 270 / 216 K
- `detail-spiked-other-2`: seed 108 Ketul, barren world: 1 from 799 Myr, 533 / 554 / 376 K
- `detail-spiked-other-2`: seed 108 Non, barren world: 1 from 237 Myr, 620 / 636 / 429 K
- `detail-spiked-other-2`: seed 108 Oldoth, barren world: 1 from 384 Myr, 265 / 339 / 311 K
- `detail-spiked-other-2`: seed 111 Kelix, snowball world: 2 from 368 Myr, 1525 / 52 / 77 K
- `detail-spiked-other-2`: seed 111 Kerais, snowball world: 2 from 1289 Myr, 1462 / 45 / 59 K
- `detail-spiked-other-2`: seed 111 Olnol, barren world: 1 from 368 Myr, 59 / 73 / 61 K
- `detail-spiked-other-2`: seed 117 Eltuth, barren world: 1 from 5307 Myr, 149 / 162 / 126 K
- `detail-spiked-other-2`: seed 118 Kea, ice world: 1 from 475 Myr, 39 / 56 / 45 K
- `detail-spiked-other-2`: seed 125 Eltua, barren world: 2 from 79.2 Myr, 355 / 417 / 399 K
- `detail-spiked-other-2`: seed 125 Haves, barren world: 2 from 237 Myr, 352 / 340 / 360 K
- `detail-spiked-other-2`: seed 125 Moon, desert world: 1 from 178 Myr, 634 / 457 / 472 K
- `detail-spiked-other-2`: seed 125 Talith, barren world: 1 from 178 Myr, 585 / 553 / 569 K
- `detail-spiked-other-2`: seed 125 Tanoon, barren world: 2 from 274 Myr, 303 / 326 / 311 K
- `detail-spiked-other-2`: seed 125 Taveon, frozen sea world: 3 from 65.5 Myr, 205 / 316 / 298 K
- `detail-spiked-other-2`: seed 125 Vituth, snowball world: 3 from 200 Myr, 1666 / 1691 / 1674 K
- `detail-spiked-other-2`: seed 134 Tadom, barren world: 2 from 13.3 Myr, 2101 / 2124 / 2095 K
- `detail-spiked-other-2`: seed 137 Norax, snowball world: 1 from 618 Myr, 1496 / 73 / 89 K
- `detail-spiked-other-2`: seed 137 Susham, snowball world: 2 from 828 Myr, 1469 / 53 / 67 K
- `detail-spiked-other-2`: seed 142 Zeshas, ocean world: 2 from 2494 Myr, 322 / 352 / 304 K
- `detail-spiked-other-2`: seed 144 Kelim, barren world: 2 from 815 Myr, 575 / 556 / 567 K
- `detail-spiked-other-2`: seed 151 Hanor, oxygen world: 1 from 1997 Myr, 638 / 620 / 660 K
- `detail-spiked-other-2`: seed 152 Hanom, frozen sea world: 1 from 42.7 Myr, 90 / 103 / 91 K
- `detail-spiked-other-2`: seed 158 Olnoth, frozen sea world: 1 from 291 Myr, 205 / 222 / 211 K
- `detail-spiked-other-2`: seed 160 Zeshan, sea world: 1 from 1778 Myr, 400 / 422 / 393 K
- `detail-spiked-other-2`: seed 161 Kenoon, oxygen world: 2 from 1540 Myr, 1431 / 1461 / 1442 K
- `detail-spiked-other-2`: seed 161 Motua, barren world: 2 from 48.7 Myr, 1316 / 1266 / 1279 K
- `detail-spiked-other-2`: seed 162 Taon, barren world: 1 from 178 Myr, 1502 / 1525 / 1202 K
- `detail-spiked-other-2`: seed 163 Hashaon, oxygen world: 1 from 4870 Myr, 906 / 938 / 922 K
- `detail-spiked-other-2`: seed 164 Vilia, oxygen world: 1 from 4217 Myr, 812 / 843 / 830 K
- `detail-spiked-other-2`: seed 166 Arven, barren world: 2 from 750 Myr, 1495 / 1462 / 1500 K
- `detail-spiked-other-2`: seed 186 Olvem, barren world: 1 from 445 Myr, 43 / 61 / 48 K
- `detail-spiked-other-2`: seed 189 Kenol, snowball world: 2 from 48.7 Myr, 1316 / 1237 / 1256 K
- `detail-spiked-other-2`: seed 193 Nomion, carbon dioxide world: 1 from 1155 Myr, 442 / 426 / 1128 K
- `detail-spiked-other-2`: seed 197 Vinoa, barren world: 1 from 20.5 Myr, 2047 / 555 / 580 K
- `detail-turned-4`: seed 92 Elveth, living world: 9 from 523 Myr, laid+flooded+open / laid+flooded / laid+flooded+open / laid+flooded
- `detail-turned-4`: seed 92 Zedom, snowball world: 2 from 296 Myr, bare / laid+flooded+open / turning / laid+flooded
- `detail-turned-4`: seed 151 Eltua, ice world: 25 from 48.1 Myr, laid+through+flooded / bare / laid+through+flooded / bare
- `detail-turned-4`: seed 179 Virax, ocean world: 3 from 1.37 Myr, laid+flooded+open / bare / laid+flooded+open / bare
- `detail-spiked-other-4`: seed 6 Oldom, barren world: 4 from 124 Myr, 1286 / 1262 / 1352 K
- `detail-spiked-other-4`: seed 6 Oll, barren world: 3 from 365 Myr, 1308 / 1324 / 1301 K
- `detail-spiked-other-4`: seed 6 Ritun, oxygen world: 2 from 3162 Myr, 1726 / 1693 / 1706 K
- `detail-spiked-other-4`: seed 7 Hatua, snowball world: 2 from 1644 Myr, 1529 / 36 / 67 K
- `detail-spiked-other-4`: seed 8 Arx, barren world: 1 from 1075 Myr, 1396 / 1409 / 1201 K
- `detail-spiked-other-4`: seed 8 Molin, desert world: 1 from 3398 Myr, 762 / 547 / 615 K
- `detail-spiked-other-4`: seed 12 Keraa, snowball world: 2 from 23.6 Myr, 1441 / 1181 / 1773 K
- `detail-spiked-other-4`: seed 12 Oltua, barren world: 1 from 64.9 Myr, 1281 / 1241 / 1252 K
- `detail-spiked-other-4`: seed 17 Arrais, snowball world: 1 from 17.7 Myr, 484 / 296 / 353 K
- `detail-spiked-other-4`: seed 17 Arvel, snowball world: 4 from 48.4 Myr, 1272 / 1359 / 989 K
- `detail-spiked-other-4`: seed 29 Suraon, barren world: 4 from 27.4 Myr, 1293 / 1260 / 1392 K
- `detail-spiked-other-4`: seed 32 Ardos, barren world: 1 from 1724 Myr, 145 / 156 / 145 K
- `detail-spiked-other-4`: seed 32 Mos, barren world: 1 from 75.0 Myr, 250 / 271 / 246 K
- `detail-spiked-other-4`: seed 35 Oltuon, barren world: 5 from 60.4 Myr, 1284 / 1271 / 1308 K
- `detail-spiked-other-4`: seed 39 Nodor, barren world: 1 from 16.5 Myr, 330 / 355 / 339 K
- `detail-spiked-other-4`: seed 43 Elrar, desert world: 1 from 39.2 Myr, 1399 / 523 / 536 K
- `detail-spiked-other-4`: seed 43 Novea, barren world: 1 from 100 Myr, 1593 / 438 / 448 K
- `detail-spiked-other-4`: seed 43 Talith, barren world: 1 from 191 Myr, 1895 / 481 / 492 K
- `detail-spiked-other-4`: seed 44 Notux, barren world: 1 from 484 Myr, 42 / 65 / 54 K
- `detail-spiked-other-4`: seed 54 Keraon, oxygen world: 3 from 316 Myr, 1290 / 1304 / 1280 K
- `detail-spiked-other-4`: seed 60 Ham, snowball world: 1 from 5987 Myr, 1486 / 41 / 53 K
- `detail-spiked-other-4`: seed 60 Mosham, barren world: 4 from 93.1 Myr, 1312 / 1255 / 1287 K
- `detail-spiked-other-4`: seed 62 Kemion, oxygen world: 1 from 1000 Myr, 947 / 959 / 406 K
- `detail-spiked-other-4`: seed 64 Nolith, snowball world: 2 from 3070 Myr, 1517 / 38 / 56 K
- `detail-spiked-other-4`: seed 76 Kenos, ice world: 1 from 2104 Myr, 26 / 45 / 34 K
- `detail-spiked-other-4`: seed 76 Tashaa, snowball world: 2 from 3559 Myr, 1468 / 36 / 52 K
- `detail-spiked-other-4`: seed 78 Zetus, oxygen world: 1 from 1000 Myr, 1302 / 1334 / 1301 K
- `detail-spiked-other-4`: seed 83 Modos, barren world: 1 from 23.7 Myr, 2068 / 564 / 585 K
- `detail-spiked-other-4`: seed 91 Ker, barren world: 2 from 10.7 Myr, 1333 / 1155 / 1243 K
- `detail-spiked-other-4`: seed 92 Tashar, carbon dioxide world: 1 from 239 Myr, 595 / 583 / 594 K
- `detail-spiked-other-4`: seed 92 Zedom, snowball world: 2 from 329 Myr, 244 / 338 / 324 K
- `detail-spiked-other-4`: seed 92 Zeral, desert world: 1 from 369 Myr, 364 / 273 / 409 K
- `detail-spiked-other-4`: seed 95 Hamin, snowball world: 1 from 11.5 Myr, 1265 / 1345 / 1329 K
- `detail-spiked-other-4`: seed 95 Taveth, barren world: 6 from 48.7 Myr, 1283 / 1270 / 1381 K
- `detail-spiked-other-4`: seed 104 Notuis, barren world: 1 from 649 Myr, 1291 / 1314 / 1245 K
- `detail-spiked-other-4`: seed 105 Hamin, living world: 1 from 29.7 Myr, 211 / 311 / 289 K
- `detail-spiked-other-4`: seed 105 Sulith, ocean world: 1 from 38.7 Myr, 186 / 267 / 212 K
- `detail-spiked-other-4`: seed 108 Ketul, barren world: 1 from 799 Myr, 532 / 554 / 376 K
- `detail-spiked-other-4`: seed 108 Oldoth, desert world: 3 from 384 Myr, 265 / 339 / 317 K
- `detail-spiked-other-4`: seed 111 Kelix, snowball world: 2 from 368 Myr, 1525 / 52 / 76 K
- `detail-spiked-other-4`: seed 111 Kerais, snowball world: 2 from 1289 Myr, 1462 / 45 / 58 K
- `detail-spiked-other-4`: seed 111 Olnol, barren world: 1 from 368 Myr, 59 / 73 / 61 K
- `detail-spiked-other-4`: seed 114 Nomith, oxygen world: 1 from 4217 Myr, 1625 / 1557 / 1568 K
- `detail-spiked-other-4`: seed 117 Eltuth, barren world: 3 from 29.4 Myr, 580 / 322 / 335 K
- `detail-spiked-other-4`: seed 118 Kea, ice world: 1 from 475 Myr, 39 / 56 / 45 K
- `detail-spiked-other-4`: seed 118 Sumia, barren world: 4 from 100 Myr, 1281 / 1246 / 1317 K
- `detail-spiked-other-4`: seed 121 Viran, ice world: 1 from 11.5 Myr, 68 / 103 / 93 K
- `detail-spiked-other-4`: seed 125 Eltua, barren world: 1 from 79.2 Myr, 355 / 417 / 397 K
- `detail-spiked-other-4`: seed 125 Talith, barren world: 2 from 165 Myr, 577 / 629 / 617 K
- `detail-spiked-other-4`: seed 125 Tanoon, barren world: 6 from 170 Myr, 293 / 321 / 298 K
- `detail-spiked-other-4`: seed 125 Taveon, frozen sea world: 3 from 65.5 Myr, 205 / 316 / 291 K
- `detail-spiked-other-4`: seed 128 Norar, barren world: 2 from 392 Myr, 1694 / 1637 / 1650 K
- `detail-spiked-other-4`: seed 128 Zelith, barren world: 1 from 15.4 Myr, 1459 / 429 / 440 K
- `detail-spiked-other-4`: seed 134 Taras, barren world: 1 from 45.3 Myr, 1546 / 466 / 477 K
- `detail-spiked-other-4`: seed 137 Halix, barren world: 1 from 14.3 Myr, 1503 / 402 / 412 K
- `detail-spiked-other-4`: seed 137 Norax, snowball world: 1 from 618 Myr, 1496 / 73 / 89 K
- `detail-spiked-other-4`: seed 137 Susham, snowball world: 2 from 828 Myr, 1469 / 53 / 67 K
- `detail-spiked-other-4`: seed 137 Zevem, barren world: 4 from 487 Myr, 1290 / 1257 / 1306 K
- `detail-spiked-other-4`: seed 142 Ketur, oxygen world: 1 from 2207 Myr, 896 / 882 / 892 K
- `detail-spiked-other-4`: seed 142 Zeshas, ocean world: 2 from 2489 Myr, 328 / 348 / 298 K
- `detail-spiked-other-4`: seed 151 Eltua, ice world: 26 from 48.1 Myr, 140 / 151 / 140 K
- `detail-spiked-other-4`: seed 151 Hanor, oxygen world: 2 from 698 Myr, 1284 / 1250 / 1265 K
- `detail-spiked-other-4`: seed 152 Hanom, frozen sea world: 1 from 42.7 Myr, 90 / 103 / 91 K
- `detail-spiked-other-4`: seed 158 Olnoth, frozen sea world: 1 from 291 Myr, 205 / 222 / 211 K
- `detail-spiked-other-4`: seed 160 Zeshan, sea world: 1 from 898 Myr, 329 / 311 / 336 K
- `detail-spiked-other-4`: seed 161 Arr, barren world: 4 from 154 Myr, 1302 / 1266 / 1370 K
- `detail-spiked-other-4`: seed 161 Kenoon, oxygen world: 1 from 2371 Myr, 1296 / 1236 / 1446 K
- `detail-spiked-other-4`: seed 161 Moraon, barren world: 4 from 75.0 Myr, 1282 / 1254 / 1331 K
- `detail-spiked-other-4`: seed 161 Motua, barren world: 4 from 48.7 Myr, 1289 / 1264 / 1340 K
- `detail-spiked-other-4`: seed 161 Olnol, barren world: 1 from 19.1 Myr, 1352 / 1381 / 1355 K
- `detail-spiked-other-4`: seed 162 Taon, barren world: 2 from 178 Myr, 1503 / 1536 / 1257 K
- `detail-spiked-other-4`: seed 167 Zemiis, barren world: 2 from 10.3 Myr, 425 / 346 / 372 K
- `detail-spiked-other-4`: seed 185 Molin, barren world: 2 from 154 Myr, 1276 / 1260 / 1282 K
- `detail-spiked-other-4`: seed 189 Harath, barren world: 4 from 69.8 Myr, 1300 / 1268 / 1350 K
- `detail-spiked-other-4`: seed 189 Kenol, barren world: 4 from 48.7 Myr, 1279 / 1236 / 1321 K
- `detail-spiked-other-4`: seed 193 Olx, barren world: 1 from 294 Myr, 1325 / 448 / 468 K
- `detail-spiked-other-4`: seed 197 Vimion, barren world: 1 from 31.6 Myr, 1765 / 462 / 478 K
- `detail-spiked-other-4`: seed 197 Vinoa, barren world: 1 from 19.1 Myr, 2050 / 550 / 572 K

Unconverged: the systems in which each solver (`SOLVERS` in `src/solve.ts`) ran out of rounds before its tolerance, `rounds` without coming back to a round it had, in what the steps rest on that the past of a body shown keeps, by itself or by a body it was before a blow, at detail 1 for every system and at details 1, 2, 4 for the first 200. The row `number` is no solver: it counts the systems in which a value that is not a number was read, also in a step that was left, and stays 0. `rise-jump` closed round a jump of the climate itself, which no more rounds would meet. A result taken from a store carries the solvers that missed in it, so a system counts once however often it reads one. The count is a record: no answer reads it. A solver that seldom misses, any but `rounds`, `width`, `event`, `cold-trap`, `rime`, `rise`, `rise-jump`, is named below with the systems it missed in.

| Solver | detail 1, 1 499 systems | detail 1, first 200 | detail 2, first 200 | detail 4, first 200 |
| --- | ---: | ---: | ---: | ---: |
| `rounds` | 55 | 10 | 7 | 8 |
| `laying` | 1 | 0 | 0 | 0 |
| `leaving` | 0 | 0 | 0 | 0 |
| `width` | 37 | 4 | 15 | 18 |
| `walk-width` | 0 | 0 | 0 | 0 |
| `crossing` | 0 | 0 | 0 | 0 |
| `event` | 157 | 14 | 12 | 13 |
| `sending` | 0 | 0 | 0 | 0 |
| `root` | 0 | 0 | 0 | 0 |
| `relax` | 0 | 0 | 0 | 0 |
| `stirring` | 0 | 0 | 0 | 0 |
| `sharing` | 0 | 0 | 0 | 0 |
| `cold-trap` | 504 | 72 | 70 | 72 |
| `rime` | 785 | 97 | 95 | 97 |
| `rise` | 19 | 3 | 4 | 2 |
| `rise-jump` | 395 | 49 | 53 | 64 |
| `reach` | 0 | 0 | 0 | 0 |
| `loss-heat` | 0 | 0 | 0 | 0 |
| `orbit` | 0 | 0 | 0 | 0 |
| `vapor-heat` | 0 | 0 | 0 | 0 |
| `peak` | 0 | 0 | 0 | 0 |
| `ice-sending` | 0 | 0 | 0 | 0 |
| `vapor-flow` | 1 | 0 | 0 | 0 |
| `filling` | 0 | 0 | 0 | 0 |
| `escape` | 0 | 0 | 0 | 0 |
| `fled-share` | 1 | 0 | 0 | 1 |
| `fled-nitrogen` | 1 | 0 | 0 | 0 |
| `nights` | 0 | 0 | 0 | 0 |
| `number` | 0 | 0 | 0 | 0 |
| `mantle-oxygen` | 0 | 0 | 0 | 0 |
| `sea-heat` | 35 | 1 | 0 | 1 |
| `steps` | 1 | 0 | 0 | 0 |
| `heat-balance` | 0 | 0 | 0 | 0 |
| `wind` | 0 | 0 | 0 | 0 |
| `warmth` | 0 | 0 | 0 | 0 |
| `face` | 0 | 0 | 0 | 0 |
| `climate` | 0 | 0 | 0 | 0 |
| `outflow` | 3 | 0 | 0 | 0 |
| `envelope` | 0 | 0 | 0 | 0 |
| `held-carbon` | 67 | 13 | 7 | 8 |
| `held-turning` | 25 | 4 | 6 | 5 |

- `laying`: seed 817 at detail 1
- `vapor-flow`: seed 950 at detail 1
- `fled-share`: seed 45 at detail 4
- `fled-share`: seed 904 at detail 1
- `fled-nitrogen`: seed 1088 at detail 1
- `sea-heat`: seed 76 at detail 1
- `sea-heat`: seed 92 at detail 4
- `sea-heat`: seed 297 at detail 1
- `sea-heat`: seed 298 at detail 1
- `sea-heat`: seed 326 at detail 1
- `sea-heat`: seed 348 at detail 1
- `sea-heat`: seed 398 at detail 1
- `sea-heat`: seed 442 at detail 1
- `sea-heat`: seed 486 at detail 1
- `sea-heat`: seed 503 at detail 1
- `sea-heat`: seed 666 at detail 1
- `sea-heat`: seed 705 at detail 1
- `sea-heat`: seed 738 at detail 1
- `sea-heat`: seed 769 at detail 1
- `sea-heat`: seed 773 at detail 1
- `sea-heat`: seed 794 at detail 1
- `sea-heat`: seed 888 at detail 1
- `sea-heat`: seed 1015 at detail 1
- `sea-heat`: seed 1045 at detail 1
- `sea-heat`: seed 1059 at detail 1
- `sea-heat`: seed 1088 at detail 1
- `sea-heat`: seed 1089 at detail 1
- `sea-heat`: seed 1159 at detail 1
- `sea-heat`: seed 1179 at detail 1
- `sea-heat`: seed 1226 at detail 1
- `sea-heat`: seed 1300 at detail 1
- `sea-heat`: seed 1314 at detail 1
- `sea-heat`: seed 1338 at detail 1
- `sea-heat`: seed 1355 at detail 1
- `sea-heat`: seed 1361 at detail 1
- `sea-heat`: seed 1382 at detail 1
- `sea-heat`: seed 1405 at detail 1
- `sea-heat`: seed 1432 at detail 1
- `sea-heat`: seed 1451 at detail 1
- `sea-heat`: seed 1467 at detail 1
- `sea-heat`: seed 1487 at detail 1
- `steps`: seed 500 at detail 1
- `outflow`: seed 930 at detail 1
- `outflow`: seed 1399 at detail 1
- `outflow`: seed 1438 at detail 1
- `held-carbon`: seed 32 at detail 1
- `held-carbon`: seed 32 at detail 2
- `held-carbon`: seed 45 at detail 4
- `held-carbon`: seed 76 at detail 4
- `held-carbon`: seed 91 at detail 1
- `held-carbon`: seed 91 at detail 4
- `held-carbon`: seed 92 at detail 1
- `held-carbon`: seed 92 at detail 2
- `held-carbon`: seed 92 at detail 4
- `held-carbon`: seed 95 at detail 1
- `held-carbon`: seed 105 at detail 1
- `held-carbon`: seed 115 at detail 1
- `held-carbon`: seed 116 at detail 1
- `held-carbon`: seed 116 at detail 2
- `held-carbon`: seed 116 at detail 4
- `held-carbon`: seed 117 at detail 1
- `held-carbon`: seed 117 at detail 2
- `held-carbon`: seed 124 at detail 4
- `held-carbon`: seed 125 at detail 1
- `held-carbon`: seed 125 at detail 2
- `held-carbon`: seed 135 at detail 1
- `held-carbon`: seed 151 at detail 1
- `held-carbon`: seed 151 at detail 4
- `held-carbon`: seed 158 at detail 4
- `held-carbon`: seed 160 at detail 2
- `held-carbon`: seed 167 at detail 1
- `held-carbon`: seed 167 at detail 2
- `held-carbon`: seed 198 at detail 1
- `held-carbon`: seed 209 at detail 1
- `held-carbon`: seed 233 at detail 1
- `held-carbon`: seed 236 at detail 1
- `held-carbon`: seed 270 at detail 1
- `held-carbon`: seed 300 at detail 1
- `held-carbon`: seed 301 at detail 1
- `held-carbon`: seed 316 at detail 1
- `held-carbon`: seed 331 at detail 1
- `held-carbon`: seed 337 at detail 1
- `held-carbon`: seed 348 at detail 1
- `held-carbon`: seed 358 at detail 1
- `held-carbon`: seed 364 at detail 1
- `held-carbon`: seed 382 at detail 1
- `held-carbon`: seed 404 at detail 1
- `held-carbon`: seed 418 at detail 1
- `held-carbon`: seed 435 at detail 1
- `held-carbon`: seed 447 at detail 1
- `held-carbon`: seed 450 at detail 1
- `held-carbon`: seed 452 at detail 1
- `held-carbon`: seed 486 at detail 1
- `held-carbon`: seed 550 at detail 1
- `held-carbon`: seed 603 at detail 1
- `held-carbon`: seed 631 at detail 1
- `held-carbon`: seed 732 at detail 1
- `held-carbon`: seed 795 at detail 1
- `held-carbon`: seed 811 at detail 1
- `held-carbon`: seed 918 at detail 1
- `held-carbon`: seed 934 at detail 1
- `held-carbon`: seed 954 at detail 1
- `held-carbon`: seed 961 at detail 1
- `held-carbon`: seed 1021 at detail 1
- `held-carbon`: seed 1029 at detail 1
- `held-carbon`: seed 1049 at detail 1
- `held-carbon`: seed 1052 at detail 1
- `held-carbon`: seed 1055 at detail 1
- `held-carbon`: seed 1095 at detail 1
- `held-carbon`: seed 1159 at detail 1
- `held-carbon`: seed 1226 at detail 1
- `held-carbon`: seed 1241 at detail 1
- `held-carbon`: seed 1279 at detail 1
- `held-carbon`: seed 1300 at detail 1
- `held-carbon`: seed 1317 at detail 1
- `held-carbon`: seed 1338 at detail 1
- `held-carbon`: seed 1350 at detail 1
- `held-carbon`: seed 1355 at detail 1
- `held-carbon`: seed 1361 at detail 1
- `held-carbon`: seed 1363 at detail 1
- `held-carbon`: seed 1375 at detail 1
- `held-carbon`: seed 1405 at detail 1
- `held-carbon`: seed 1432 at detail 1
- `held-carbon`: seed 1434 at detail 1
- `held-carbon`: seed 1442 at detail 1
- `held-carbon`: seed 1482 at detail 1
- `held-carbon`: seed 1487 at detail 1
- `held-turning`: seed 3 at detail 2
- `held-turning`: seed 45 at detail 4
- `held-turning`: seed 47 at detail 2
- `held-turning`: seed 92 at detail 1
- `held-turning`: seed 92 at detail 2
- `held-turning`: seed 92 at detail 4
- `held-turning`: seed 117 at detail 1
- `held-turning`: seed 117 at detail 2
- `held-turning`: seed 117 at detail 4
- `held-turning`: seed 152 at detail 1
- `held-turning`: seed 152 at detail 2
- `held-turning`: seed 152 at detail 4
- `held-turning`: seed 185 at detail 1
- `held-turning`: seed 185 at detail 2
- `held-turning`: seed 185 at detail 4
- `held-turning`: seed 278 at detail 1
- `held-turning`: seed 294 at detail 1
- `held-turning`: seed 301 at detail 1
- `held-turning`: seed 364 at detail 1
- `held-turning`: seed 503 at detail 1
- `held-turning`: seed 603 at detail 1
- `held-turning`: seed 775 at detail 1
- `held-turning`: seed 795 at detail 1
- `held-turning`: seed 905 at detail 1
- `held-turning`: seed 918 at detail 1
- `held-turning`: seed 922 at detail 1
- `held-turning`: seed 954 at detail 1
- `held-turning`: seed 1055 at detail 1
- `held-turning`: seed 1078 at detail 1
- `held-turning`: seed 1088 at detail 1
- `held-turning`: seed 1226 at detail 1
- `held-turning`: seed 1259 at detail 1
- `held-turning`: seed 1343 at detail 1
- `held-turning`: seed 1375 at detail 1
- `held-turning`: seed 1413 at detail 1
- `held-turning`: seed 1459 at detail 1
