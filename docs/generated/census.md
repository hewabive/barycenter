Made by `pnpm census` from `packages/nature/src` a312dcefbafb9203, by the rows of `packages/nature/census` 7ee89bb05a8ea6b3: 1500 systems of the set first (seeds 1 and up) in the process layout.

Counted: 1500 of 1500 systems.

| Row | Number | Of | What is counted |
| --- | ---: | ---: | --- |
| `systems` | 1 500 |  | Systems made, each read at its own age. |
| `systems-sea` | 358 | 1 500 `systems` | Systems that hold a body counted in `sea`. |
| `bodies` | 41 495 |  | Bodies of those systems, stars, brown dwarfs and remnants among them. |
| `gas` | 2 049 | 41 495 `bodies` | Bodies with iron, rock or ice in them whose gas from the disk presses on what lies under it with 1000 bar or more: gas giants, ice giants and gas dwarfs, hot or not. |
| `solid` | 37 289 | 41 495 `bodies` | Bodies with iron, rock or ice in them that are not in `gas`: planets, moons and lumps. |
| `moons` | 16 472 | 37 289 `solid` | Solid bodies that circle a body with iron, rock or ice in it. |
| `sea` | 567 | 37 289 `solid` | Solid bodies with open water now: those whose class is ocean, sea, eyeball or living world. |
| `ocean` | 466 | 567 `sea` | Those whose class is ocean world. |
| `eyeball` | 15 | 567 `sea` | Those whose class is eyeball world. |
| `sea-m` | 192 | 567 `sea` | Bodies in `sea` that go round a star, brown dwarf or remnant under 3900 K, themselves or with their planet. |
| `sea-k` | 105 | 567 `sea` | Bodies in `sea` that go round a star, brown dwarf or remnant from 3900 to 5300 K, themselves or with their planet. |
| `sea-g` | 84 | 567 `sea` | Bodies in `sea` that go round a star, brown dwarf or remnant from 5300 to 6000 K, themselves or with their planet. |
| `sea-f` | 92 | 567 `sea` | Bodies in `sea` that go round a star, brown dwarf or remnant from 6000 to 7500 K, themselves or with their planet. |
| `sea-hotter` | 94 | 567 `sea` | Bodies in `sea` that go round a star, brown dwarf or remnant of 7500 K or more, themselves or with their planet. |
| `frozen-sea` | 136 | 37 289 `solid` | Solid bodies whose class is frozen sea world. |
| `snowball` | 1 392 | 37 289 `solid` | Solid bodies whose class is snowball world. |
| `steam` | 1 396 | 37 289 `solid` | Solid bodies whose class is steam world, steam body or steam lump. |
| `steam-m` | 260 | 1 396 `steam` | Bodies in `steam` that go round a star, brown dwarf or remnant under 3900 K, themselves or with their planet. |
| `steam-k` | 238 | 1 396 `steam` | Bodies in `steam` that go round a star, brown dwarf or remnant from 3900 to 5300 K, themselves or with their planet. |
| `steam-g` | 128 | 1 396 `steam` | Bodies in `steam` that go round a star, brown dwarf or remnant from 5300 to 6000 K, themselves or with their planet. |
| `steam-f` | 381 | 1 396 `steam` | Bodies in `steam` that go round a star, brown dwarf or remnant from 6000 to 7500 K, themselves or with their planet. |
| `steam-hotter` | 389 | 1 396 `steam` | Bodies in `steam` that go round a star, brown dwarf or remnant of 7500 K or more, themselves or with their planet. |
| `steam-bar` | 1 374 | 1 396 `steam` | Bodies in `steam` under more than 1 bar of air. |
| `steam-mantle` | 113 | 1 374 `steam-bar` | Those within 1 K of the ground over a mantle of 2000 K (`rockHeatAt`) at the pressure of their air. |
| `steam-unwalked` | 825 | 1 374 `steam-bar` | Those whose climate is not followed through a past. |
| `veiled` | 949 | 37 289 `solid` | Solid bodies under more than 10 atmospheres of air whose class is named by the gas that leads it by mass, or is veiled world. |
| `lava` | 134 | 37 289 `solid` | Solid bodies whose class is lava world, lava body or lava lump. |
| `ice` | 26 766 | 37 289 `solid` | Solid bodies whose class is ice world, ice body or ice lump. |
| `desert` | 169 | 37 289 `solid` | Solid bodies whose class is desert world, desert body or desert lump. |
| `barren` | 5 780 | 37 289 `solid` | Solid bodies whose class is barren world, barren body or barren lump. |
| `molten-some` | 1 412 | 37 289 `solid` | Solid bodies with some of their ground molten (`moltenOf` over 0). |
| `molten-half` | 1 224 | 37 289 `solid` | Solid bodies with half of their ground molten or more. |
| `oxygen-0.2` | 319 | 37 289 `solid` | Solid bodies under more than 0.2 bar of oxygen. |
| `oxygen-1` | 302 | 37 289 `solid` | Solid bodies under more than 1 bar of oxygen. |
| `oxygen-10` | 275 | 37 289 `solid` | Solid bodies under more than 10 bar of oxygen. |
| `oxygen-100` | 222 | 37 289 `solid` | Solid bodies under more than 100 bar of oxygen. |
| `oxygen-1000` | 144 | 37 289 `solid` | Solid bodies under more than 1000 bar of oxygen. |
| `oxygen-10000` | 36 | 37 289 `solid` | Solid bodies under more than 10000 bar of oxygen. |
| `oxygen-0.2-sea` | 6 | 319 `oxygen-0.2` | Those that are in `sea`. |
| `methane-1` | 1 051 | 37 289 `solid` | Solid bodies whose rock gave gas that reduces, holding more than 1 in a million of methane by mole, from their rock and the life in it. |
| `methane-10` | 867 | 37 289 `solid` | Solid bodies whose rock gave gas that reduces, holding more than 10 in a million of methane by mole, from their rock and the life in it. |
| `dioxide-0.1` | 1 366 | 37 289 `solid` | Solid bodies under more than 0.1 bar of carbon dioxide. |
| `capped` | 468 | 37 289 `solid` | Solid bodies whose cap of carbon dioxide covers the coldest tenth of them (`CAPPED`) over a cage of clathrate, so what it cannot hold there sinks. |
| `thin` | 30 479 | 37 289 `solid` | Solid bodies under less than 10 mbar of air. |
| `thin-100m` | 25 747 | 30 479 `thin` | Those with more than 100 m of water outside their rock, laid over them as ice of 917 kg/m³. |
| `thin-100m-iced` | 24 440 | 25 747 `thin-100m` | Those of them with ice over 0.95 of their face or more. |
| `thin-100m-warm` | 27 | 25 747 `thin-100m` | Those of them whose warmest band is over 273.15 K in the mean of the year. |
| `thin-1km` | 24 966 | 30 479 `thin` | Those with more than 1 km of water outside their rock, laid over them as ice of 917 kg/m³. |
| `thin-1km-iced` | 24 211 | 24 966 `thin-1km` | Those of them with ice over 0.95 of their face or more. |
| `thin-1km-warm` | 11 | 24 966 `thin-1km` | Those of them whose warmest band is over 273.15 K in the mean of the year. |
| `thin-10km` | 22 926 | 30 479 `thin` | Those with more than 10 km of water outside their rock, laid over them as ice of 917 kg/m³. |
| `thin-10km-iced` | 22 907 | 22 926 `thin-10km` | Those of them with ice over 0.95 of their face or more. |
| `thin-10km-warm` | 3 | 22 926 `thin-10km` | Those of them whose warmest band is over 273.15 K in the mean of the year. |
| `walked` | 7 931 | 37 289 `solid` | Solid bodies whose climate is followed through a past of one step or more; that of the others is found at the age read alone. |
| `zone` | 385 | 37 289 `solid` | Solid bodies of 0.1 to 10 Earths with 10^-5 of their mass or more as water outside their rock, between the runaway greenhouse for their mass and the maximum greenhouse of Kopparapu and others (2014) of a star on the main sequence of 2600 to 7200 K. |
| `zone-open` | 84 | 385 `zone` | Those with 10 mbar of air or more and open water, below 330 K. |
| `zone-hot` | 58 | 385 `zone` | Those with 10 mbar of air or more at 330 K or more. |
| `zone-cycling` | 1 | 385 `zone` | Those with 10 mbar of air or more and no open water, below 330 K, whose last step of the past takes turns between frozen and open. |
| `zone-frozen` | 50 | 385 `zone` | Those with 10 mbar of air or more and no open water, below 330 K, that do not cycle. |
| `zone-thin` | 192 | 385 `zone` | Those under less than 10 mbar of air. |
| `braked` | 3 201 | 37 289 `solid` | Solid bodies that circle a star, brown dwarf or remnant and whose spin it has braked to a whole or half number of turns an orbit. |
| `braked-1` | 3 172 | 3 201 `braked` | Those that turn once an orbit. |
| `braked-3:2` | 25 | 3 201 `braked` | Those that turn three times in two orbits. |
| `living` | 763 | 37 289 `solid` | Solid bodies alive at their age. |
| `living-m` | 542 | 763 `living` | Bodies in `living` that go round a star, brown dwarf or remnant under 3900 K, themselves or with their planet. |
| `living-k` | 102 | 763 `living` | Bodies in `living` that go round a star, brown dwarf or remnant from 3900 to 5300 K, themselves or with their planet. |
| `living-g` | 26 | 763 `living` | Bodies in `living` that go round a star, brown dwarf or remnant from 5300 to 6000 K, themselves or with their planet. |
| `living-f` | 30 | 763 `living` | Bodies in `living` that go round a star, brown dwarf or remnant from 6000 to 7500 K, themselves or with their planet. |
| `living-hotter` | 63 | 763 `living` | Bodies in `living` that go round a star, brown dwarf or remnant of 7500 K or more, themselves or with their planet. |
| `living-methane-10` | 388 | 763 `living` | Those holding more than 10 in a million of methane by mole. |
| `living-methane-100` | 351 | 763 `living` | Those holding more than 100 in a million of methane by mole, the least of the Archean. |
| `living-haze-due` | 253 | 351 `living-methane-100` | Those whose methane is at least a tenth of their carbon dioxide by mole, where haze would form; haze is not made. |
| `living-oxygen` | 1 | 763 `living` | Those whose oxygen is over 10^-5 of the Earth's now, 0.2095 by mole, from life or not. |
| `living-oxygenic` | 17 | 763 `living` | Those whose life makes oxygen at their age. |
| `living-oxygenic-risen` | 0 | 17 `living-oxygenic` | Those whose oxygen is over 10^-5 of the Earth's now. |
| `living-ever` | 1 388 | 37 289 `solid` | Solid bodies in which life began at least once. |
| `living-again` | 589 | 1 388 `living-ever` | Those in which it began again after an end. |
| `living-ended-dry` | 429 | 1 388 `living-ever` | Those not alive at their age whose life last ended as their sea dried away. |
| `living-ended-hot` | 77 | 1 388 `living-ever` | Those not alive at their age whose life last ended as their coldest band passed 395 K. |
| `window` | 3 224 | 37 289 `solid` | Solid bodies whose window to life was ever open, by the surface or by vents. |
| `window-surface` | 1 | 3 224 `window` | Those open by the surface alone. |
| `window-vents` | 3 175 | 3 224 `window` | Those open by vents alone. |
| `window-both` | 48 | 3 224 `window` | Those open by both, at one time or another. |
| `habitable-lifeless` | 422 | 37 289 `solid` | Solid bodies with a billion years or more open to life under 395 K in which life never began. |
| `stars` | 1 985 | 41 495 `bodies` | Bodies born as stars of 0.075 Suns or more, remnants among them. |
| `stars-poor` | 433 | 1 985 `stars` | Those with [Fe/H] under −0.2, the iron of the cloud of their system. |
| `stars-rich` | 210 | 1 985 `stars` | Those with [Fe/H] of +0.2 or more. |
| `stars-white` | 121 | 1 985 `stars` | Those whose class is white dwarf. |
| `stars-giant` | 31 | 1 985 `stars` | Those whose class is a giant of any shade, supergiants and subgiants not among them. |
| `stars-subgiant` | 13 | 1 985 `stars` | Those whose class is a subgiant of any shade. |
| `stars-prime` | 1 702 | 1 985 `stars` | Those in their prime, on the main sequence. |
| `suns` | 237 | 1 702 `stars-prime` | Those of 0.8 to 1.25 Suns. |
| `suns-giant` | 1 | 237 `suns` | Those with a body of M sin i under 13 Jupiters inside 2.5 AU that moves them by more than 20 m/s along the sight. |
| `suns-hot` | 1 | 237 `suns` | Those with a body of M sin i from 0.1 to 13 Jupiters on an orbit shorter than 10 days. |
| `suns-poor` | 124 | 237 `suns` | Those with [Fe/H] from −0.5 to 0. |
| `suns-rich` | 20 | 237 `suns` | Those with [Fe/H] from +0.25 to +0.5. |
| `suns-fischer` | 1 | 237 `suns` | Those with a body of M sin i under 13 Jupiters on an orbit shorter than 4 years that moves them by more than 30 m/s along the sight. |
| `suns-fischer-poor` | 0 | 1 `suns-fischer` | Those with [Fe/H] from −0.5 to 0. |
| `suns-fischer-rich` | 1 | 1 `suns-fischer` | Those with [Fe/H] from +0.25 to +0.5. |
| `stars-light` | 568 | 1 702 `stars-prime` | Those of 0.2 to 0.6 Suns. |
| `stars-light-giant` | 1 | 568 `stars-light` | Those with a body of M sin i under 13 Jupiters inside 2.5 AU that moves them by more than 20 m/s along the sight. |
| `stars-heavy` | 6 | 1 985 `stars` | Those of 1.3 to 2.0 Suns whose class is a subgiant. |
| `stars-heavy-giant` | 0 | 6 `stars-heavy` | Those with a body of M sin i under 13 Jupiters inside 2.5 AU that moves them by more than 20 m/s along the sight. |
| `stars-surveyed` | 923 | 1 702 `stars-prime` | Those of 0.2 to 5 Suns with no other star giving a hundredth of their light or more 0.02 to 3 arcseconds from them on the sky at 45.2 parsecs. |
| `stars-surveyed-weighed` | 2438.4 | 923 `stars-surveyed` | Those weighed each by their mass over 1.75 Suns to the power −0.85, as equation 7 of Nielsen and others (2019) weighs brown dwarfs by the mass of their star. |
| `stars-imaging` | 172 | 923 `stars-surveyed` | Those of 1.5 to 5 Suns. |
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
| `lenses` | 825 | 1 702 `stars-prime` | Those of 0.1 to 1.1 Suns with no body of 0.03 of their mass or more, or that they are 0.03 of, at a separation on the sky of 0.1 to 10 times 8.1 AU times their mass in Suns. |
| `planets` | 22 798 | 41 495 `bodies` | Bodies with iron, rock or ice in them under 13 Jupiters that circle a star, brown dwarf or remnant. |
| `imaged` | 0 | 22 798 `planets` | Planets of 5 to 13 Jupiters from 10 to 100 AU around a star in `stars-imaging`, each counted. |
| `dwarfs` | 16 | 41 495 `bodies` | Bodies of 13 to 80 Jupiters from 10 to 100 AU around a star in `stars-surveyed`, born as a star or in the disk, each counted. |
| `giants` | 315 | 41 495 `bodies` | Bodies but stars of 0.075 Suns or more around a star, brown dwarf or remnant, of M sin i from 30 to 6000 Earths. |
| `giants-near` | 96 | 315 `giants` | Those within 5 AU. |
| `giants-stretch-0` | 79 | 96 `giants-near` | Those with a stretch from 0 to 0.1. |
| `giants-stretch-0.1` | 8 | 96 `giants-near` | Those with a stretch from 0.1 to 0.3. |
| `giants-stretch-0.3` | 6 | 96 `giants-near` | Those with a stretch from 0.3 to 0.5. |
| `giants-stretch-0.5` | 3 | 96 `giants-near` | Those with a stretch from 0.5 to 1. |
| `giants-sun` | 59 | 315 `giants` | Those that circle a star in `suns`. |
| `giants-sun-0.03` | 2 | 59 `giants-sun` | Those from 0.03 to 0.105 AU. |
| `giants-sun-0.1` | 0 | 59 `giants-sun` | Those from 0.105 to 0.37 AU. |
| `giants-sun-0.4` | 1 | 59 `giants-sun` | Those from 0.37 to 1.3 AU. |
| `giants-sun-1.3` | 10 | 59 `giants-sun` | Those from 1.3 to 4.6 AU. |
| `giants-sun-4.6` | 32 | 59 `giants-sun` | Those from 4.6 to 16 AU. |
| `giants-sun-16` | 9 | 59 `giants-sun` | Those from 16 to 30 AU. |
| `small-fgk` | 571 | 22 798 `planets` | Planets of 1 to 4 Earth radii on orbits of 0.5 to 128 days around a star in `fgk`. |
| `small-fgk-1-0.5` | 60 | 571 `small-fgk` | Those of 1 to 2 Earth radii on orbits of 0.5 to 8 days. |
| `small-fgk-1-8` | 243 | 571 `small-fgk` | Those of 1 to 2 Earth radii on orbits of 8 to 32 days. |
| `small-fgk-1-32` | 89 | 571 `small-fgk` | Those of 1 to 2 Earth radii on orbits of 32 to 128 days. |
| `small-fgk-2-0.5` | 69 | 571 `small-fgk` | Those of 2 to 4 Earth radii on orbits of 0.5 to 8 days. |
| `small-fgk-2-8` | 81 | 571 `small-fgk` | Those of 2 to 4 Earth radii on orbits of 8 to 32 days. |
| `small-fgk-2-32` | 29 | 571 `small-fgk` | Those of 2 to 4 Earth radii on orbits of 32 to 128 days. |
| `hab-zone` | 73 | 22 798 `planets` | Planets of 0.5 to 1.5 Earth radii around a star in `hab` whose light at their half-axis lies between the runaway greenhouse of an Earth and the maximum greenhouse of Kopparapu and others (2014). |
| `hab-zone-alone` | 34 | 73 `hab-zone` | Those whose star has no other star. |
| `lenses-cold` | 142 | 22 798 `planets` | Planets around a star in `lenses` of 5·10^-5 to 0.03 of its mass whose separation on the sky over 8.1 AU times its mass in Suns, the separation of Suzuki and others (2016), is from 0.3 to 5. |
| `pairs` | 1 068 | 22 798 `planets` | Planets of 1 Earth radius or more on orbits shorter than 100 days with another such planet next inside them around their star: each pair counted by its outer planet. |
| `pairs-hill-10` | 189 | 1 068 `pairs` | Those whose orbits lie under 10 mutual Hill radii apart. |
| `pairs-hill-20` | 530 | 1 068 `pairs` | Those whose orbits lie 10 to 20 mutual Hill radii apart. |
| `pairs-hill-wide` | 349 | 1 068 `pairs` | Those whose orbits lie 20 or more mutual Hill radii apart. |
| `pairs-like` | 802 | 1 068 `pairs` | Those whose outer planet is under 1.14 times as wide as the inner one. |
| `pairs-larger` | 449 | 1 068 `pairs` | Those whose outer planet is the larger. |
| `inner-many` | 1 586 | 22 798 `planets` | Planets of 1 Earth radius or more on orbits shorter than 100 days with another such planet around their star. |
| `inner-many-round` | 1 444 | 1 586 `inner-many` | Those with a stretch under 0.05. |
| `inner-many-stretched` | 50 | 1 586 `inner-many` | Those with a stretch of 0.1 or more. |
| `rocky` | 233 | 22 798 `planets` | Planets of 0.5 to 10 Earths under 2 Earth radii with no gas from the disk and under 0.05 of ice around a star in its prime of 4500 to 6500 K. |
| `rocky-poor` | 0 | 233 `rocky` | Those whose iron is under 0.25 of their iron and rock. |
| `rocky-rich` | 0 | 233 `rocky` | Those whose iron is of 0.40 or more of their iron and rock. |
| `rocky-below` | 0 | 233 `rocky` | Those whose iron share is under that of the solids of their cloud by more than 0.05 inside the sulfur line. |
| `rocky-own` | 229 | 233 `rocky` | Those whose iron share is within 0.05 of that of the solids of their cloud inside the sulfur line. |
| `rocky-above` | 4 | 233 `rocky` | Those whose iron share is over that of the solids of their cloud by 0.05 or more inside the sulfur line. |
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
| 0.1 to 0.18 | 202 | 5 |
| 0.18 to 0.32 | 204 | 35 |
| 0.32 to 0.56 | 186 | 64 |
| 0.56 to 0.8 | 118 | 57 |
| 0.8 to 1 | 70 | 42 |
| 1 to 1.25 | 89 | 48 |
| 1.25 to 1.6 | 97 | 65 |
| 1.6 to 2 | 72 | 49 |

S_bin as Moe and Kratter (2021) define it: the share of hosts with a companion of at least 0.075 Suns in a range over that share of the stars of their masses, each bin of mass weighed by its hosts, with the Poisson error of the hosts. Within 32 AU the range is of the half-axis, as radial velocities find it; from 32 to 320 AU of the separation on the sky, as imaging finds it, and of companions in their prime only. Beside it the measured S_bin.

| Range (AU) | By | Stars with one | Hosts with one | Hosts with one if as the stars | S_bin | Measured |
| --- | --- | ---: | ---: | ---: | ---: | --- |
| 0 to 1 | half-axis | 60 | 0 | 25.61 | 0.00 ± 0.04 | 0, their model |
| 1 to 3.2 | half-axis | 46 | 0 | 17.40 | 0.00 ± 0.06 | under 0.07 |
| 3.2 to 10 | half-axis | 52 | 6 | 20.28 | 0.30 ± 0.12 | 0.14 (0.06 to 0.25) |
| 10 to 32 | half-axis | 51 | 8 | 19.57 | 0.41 ± 0.14 | 0.29 (0.19 to 0.48) |
| 32 to 100 | sky | 36 | 13 | 18.63 | 0.70 ± 0.19 | 0.62 (0.39 to 0.85) |
| 100 to 320 | sky | 22 | 15 | 11.63 | 1.29 ± 0.33 | 0.87 (0.65 to 1.09) |

Tracks: the planets in gas under 0.3 Jupiters, whose heat from inside is read from the table of tracks of cooling (`GAS_COOLINGS` in `src/coolings.ts`), and those of them past where it was made. Each of these reads the value the table has at its edge.

| Planets | Number |
| --- | ---: |
| read from the table | 1 785 |
| lighter than its lightest | 6 |
| next to a share of gas at which the full track finds no width | 4 |

Flaws: solid bodies whose parts disagree with each other by `flawsOf`, the flaws `pnpm consistency` finds, in each system above at its own age and in the first 1 000 made again at 0.03 billion years. A flaw fails the census, naming its seed, body and flaw, and no sheet is written, so each count of flawed bodies here is 0.

| Read at | Systems | Solid bodies | Flawed |
| --- | ---: | ---: | ---: |
| its own age | 1 500 | 37 289 | 0 |
| 0.03 billion years | 1 000 | 21 145 | 0 |

Detail: the solid bodies of the first 200 systems, each made again at details 2 and 4 right after detail 1, its answer at each read by the name of the body (issue #45). An answer that hangs on the length of a step is a fault of the model.

| Row | Number | Of | What is counted |
| --- | ---: | ---: | --- |
| `detail-bodies` | 4 657 |  | Solid bodies found by their name in their system at detail 1 and at 2. |
| `detail-lone` | 0 |  | Solid bodies found at detail 1 or at 2 but not at both. |
| `detail-heat` | 38 | 4 657 `detail-bodies` | Those whose heat differs by more than 5 K between detail 1 and 2. |
| `detail-class` | 8 | 4 657 `detail-bodies` | Those of another class at detail 2 than at 1. |
| `detail-life` | 3 | 4 657 `detail-bodies` | Those that hold life at detail 1 or at 2 but not at both. |
| `detail-oxygen` | 1 | 4 657 `detail-bodies` | Those whose oxygen differs by more than a factor of 2 between detail 1 and 2, less than 0.01 bar counting as that. |
| `detail-unsettled` | 19 | 4 657 `detail-bodies` | Those whose heat at detail 4 is more than 5 K from that at 2 and further from it than 0.5 of the gap between 1 and 2, or whose class at 4 is not that at 2, or that are not found at 4. |

Turns: the past each solid body of the first 200 systems keeps (`vent.past`), at each detail above, read step by step (issue #530). A body counts once in a row. Those of the turned rows and of the spikes for another cause are named below with the steps that put them there, the first shown with its neighbours. `docs/held.json` in `packages/nature` holds the counts of turns, of spikes for another cause and of issue #45 above; a count over the one held fails the census.

| Row | Number | What is counted |
| --- | ---: | --- |
| `detail-turned-1` | 3 | Bodies whose state of a step, laid, frozen through, flooded or open, differs from both its neighbours at two steps in a row, at detail 1. |
| `detail-spiked-other-1` | 86 | Bodies with a step after 10 million years more than 10 K from both its neighbours the same way, for another cause, at detail 1. |
| `detail-spiked-star-1` | 74 | Bodies with a step after 10 million years more than 10 K from both its neighbours the same way, where the light of the step stands more than a tenth from a neighbour's, at detail 1. |
| `detail-spiked-impact-1` | 5 | Bodies with a step after 10 million years more than 10 K from both its neighbours the same way, on the step where its record of impacts begins, at detail 1. |
| `detail-turned-2` | 2 | Bodies whose state of a step, laid, frozen through, flooded or open, differs from both its neighbours at two steps in a row, at detail 2. |
| `detail-spiked-other-2` | 79 | Bodies with a step after 10 million years more than 10 K from both its neighbours the same way, for another cause, at detail 2. |
| `detail-spiked-star-2` | 54 | Bodies with a step after 10 million years more than 10 K from both its neighbours the same way, where the light of the step stands more than a tenth from a neighbour's, at detail 2. |
| `detail-spiked-impact-2` | 9 | Bodies with a step after 10 million years more than 10 K from both its neighbours the same way, on the step where its record of impacts begins, at detail 2. |
| `detail-turned-4` | 2 | Bodies whose state of a step, laid, frozen through, flooded or open, differs from both its neighbours at two steps in a row, at detail 4. |
| `detail-spiked-other-4` | 88 | Bodies with a step after 10 million years more than 10 K from both its neighbours the same way, for another cause, at detail 4. |
| `detail-spiked-star-4` | 47 | Bodies with a step after 10 million years more than 10 K from both its neighbours the same way, where the light of the step stands more than a tenth from a neighbour's, at detail 4. |
| `detail-spiked-impact-4` | 10 | Bodies with a step after 10 million years more than 10 K from both its neighbours the same way, on the step where its record of impacts begins, at detail 4. |

- `detail-turned-1`: seed 92 Rinox, living world: 2 from 531 Myr, laid+flooded / laid+flooded+open / laid+flooded / laid+flooded+open
- `detail-turned-1`: seed 116 Oldol, eyeball world: 205 from 1177 Myr, laid+flooded / laid+flooded+open / laid+flooded / laid+flooded+open
- `detail-turned-1`: seed 151 Elraon, frozen sea world: 1 from 3584 Myr, laid+flooded+open / turning / laid+flooded+open / turning
- `detail-spiked-other-1`: seed 7 Ellir, oxygen world: 4 from 1266 Myr, 1374 / 988 / 1007 K
- `detail-spiked-other-1`: seed 11 Viveis, barren body: 1 from 4539 Myr, 32 / 49 / 34 K
- `detail-spiked-other-1`: seed 12 Oltua, snowball world: 5 from 103 Myr, 265 / 330 / 238 K
- `detail-spiked-other-1`: seed 30 Elvem, ocean world: 2 from 750 Myr, 521 / 618 / 528 K
- `detail-spiked-other-1`: seed 30 Monos, oxygen world: 1 from 2371 Myr, 1055 / 996 / 1009 K
- `detail-spiked-other-1`: seed 34 Halin, living world: 2 from 19.1 Myr, 245 / 391 / 281 K
- `detail-spiked-other-1`: seed 34 Kelix, ocean world: 1 from 27.1 Myr, 265 / 291 / 221 K
- `detail-spiked-other-1`: seed 34 Sulin, desert world: 1 from 19.6 Myr, 334 / 323 / 343 K
- `detail-spiked-other-1`: seed 35 Noth, barren world: 2 from 1361 Myr, 1412 / 293 / 348 K
- `detail-spiked-other-1`: seed 43 Elrar, oxygen world: 1 from 4217 Myr, 1470 / 1207 / 1220 K
- `detail-spiked-other-1`: seed 44 Olnol, ice world: 1 from 90.4 Myr, 37 / 73 / 52 K
- `detail-spiked-other-1`: seed 44 Tadol, barren world: 1 from 549 Myr, 33 / 62 / 43 K
- `detail-spiked-other-1`: seed 47 Noraa, barren world: 1 from 16.7 Myr, 663 / 688 / 504 K
- `detail-spiked-other-1`: seed 55 Kelith, snowball world: 1 from 177 Myr, 2011 / 55 / 67 K
- `detail-spiked-other-1`: seed 55 Vidoth, snowball world: 2 from 998 Myr, 1580 / 42 / 77 K
- `detail-spiked-other-1`: seed 55 Zetus, oxygen world: 1 from 178 Myr, 964 / 989 / 939 K
- `detail-spiked-other-1`: seed 60 Sumion, snowball world: 2 from 1053 Myr, 1546 / 56 / 70 K
- `detail-spiked-other-1`: seed 62 Eltul, oxygen world: 1 from 1778 Myr, 1730 / 1851 / 1784 K
- `detail-spiked-other-1`: seed 62 Kemion, carbon dioxide world: 2 from 115 Myr, 930 / 876 / 897 K
- `detail-spiked-other-1`: seed 62 Vimim, oxygen world: 3 from 1334 Myr, 1453 / 1494 / 1328 K
- `detail-spiked-other-1`: seed 69 Zenoa, snowball world: 1 from 47.2 Myr, 389 / 325 / 346 K
- `detail-spiked-other-1`: seed 78 Olver, barren world: 1 from 316 Myr, 1107 / 1659 / 497 K
- `detail-spiked-other-1`: seed 81 Nomis, snowball world: 3 from 13.5 Myr, 1363 / 1198 / 1244 K
- `detail-spiked-other-1`: seed 82 Eltuth, ice world: 1 from 118 Myr, 42 / 76 / 57 K
- `detail-spiked-other-1`: seed 92 Artua, living world: 1 from 278 Myr, 372 / 342 / 504 K
- `detail-spiked-other-1`: seed 92 Eldoth, carbon dioxide world: 1 from 100 Myr, 1113 / 1130 / 1081 K
- `detail-spiked-other-1`: seed 92 Elveth, living world: 1 from 189 Myr, 268 / 320 / 302 K
- `detail-spiked-other-1`: seed 92 Hamix, frozen sea world: 1 from 133 Myr, 226 / 285 / 261 K
- `detail-spiked-other-1`: seed 92 Moshax, snowball world: 1 from 102 Myr, 194 / 301 / 289 K
- `detail-spiked-other-1`: seed 92 Rinox, living world: 4 from 528 Myr, 279 / 296 / 240 K
- `detail-spiked-other-1`: seed 92 Rivem, sea world: 1 from 300 Myr, 263 / 353 / 313 K
- `detail-spiked-other-1`: seed 92 Suveth, desert world: 4 from 18.2 Myr, 385 / 839 / 771 K
- `detail-spiked-other-1`: seed 92 Tamith, living world: 3 from 92.2 Myr, 192 / 315 / 304 K
- `detail-spiked-other-1`: seed 95 Olon, barren world: 1 from 133 Myr, 1783 / 1832 / 1753 K
- `detail-spiked-other-1`: seed 95 Vinor, desert world: 2 from 1106 Myr, 390 / 304 / 410 K
- `detail-spiked-other-1`: seed 107 Arvem, desert world: 1 from 309 Myr, 943 / 958 / 909 K
- `detail-spiked-other-1`: seed 108 Armil, barren world: 1 from 798 Myr, 732 / 749 / 730 K
- `detail-spiked-other-1`: seed 108 Arnox, carbon dioxide world: 3 from 296 Myr, 205 / 338 / 327 K
- `detail-spiked-other-1`: seed 108 Artua, desert world: 1 from 147 Myr, 213 / 320 / 307 K
- `detail-spiked-other-1`: seed 108 Elnox, barren world: 1 from 133 Myr, 392 / 402 / 350 K
- `detail-spiked-other-1`: seed 108 Elx, desert world: 3 from 147 Myr, 221 / 337 / 325 K
- `detail-spiked-other-1`: seed 108 Halin, barren world: 2 from 391 Myr, 1282 / 1219 / 1244 K
- `detail-spiked-other-1`: seed 108 Monoth, barren world: 1 from 157 Myr, 343 / 263 / 294 K
- `detail-spiked-other-1`: seed 108 Moraon, desert world: 4 from 157 Myr, 466 / 495 / 484 K
- `detail-spiked-other-1`: seed 108 Notus, desert world: 4 from 77.4 Myr, 199 / 320 / 308 K
- `detail-spiked-other-1`: seed 108 Oldor, carbon dioxide world: 3 from 405 Myr, 198 / 314 / 294 K
- `detail-spiked-other-1`: seed 108 Oldos, carbon dioxide world: 2 from 709 Myr, 370 / 581 / 569 K
- `detail-spiked-other-1`: seed 108 Oltum, desert world: 3 from 177 Myr, 212 / 327 / 317 K
- `detail-spiked-other-1`: seed 108 Vidon, barren world: 2 from 224 Myr, 346 / 275 / 338 K
- `detail-spiked-other-1`: seed 108 Vidos, desert world: 3 from 141 Myr, 198 / 316 / 299 K
- `detail-spiked-other-1`: seed 108 Vilis, barren world: 3 from 91.5 Myr, 476 / 551 / 304 K
- `detail-spiked-other-1`: seed 108 Vion, barren world: 1 from 391 Myr, 610 / 626 / 613 K
- `detail-spiked-other-1`: seed 110 Rirais, snowball world: 2 from 3258 Myr, 1520 / 28 / 51 K
- `detail-spiked-other-1`: seed 111 Keshas, carbon dioxide world: 1 from 237 Myr, 1296 / 1312 / 947 K
- `detail-spiked-other-1`: seed 114 Kelith, oxygen world: 1 from 4217 Myr, 1654 / 1540 / 1556 K
- `detail-spiked-other-1`: seed 114 Suis, steam world: 1 from 37.5 Myr, 933 / 916 / 930 K
- `detail-spiked-other-1`: seed 115 Kenor, ocean world: 1 from 45.7 Myr, 209 / 306 / 291 K
- `detail-spiked-other-1`: seed 116 Oldol, eyeball world: 207 from 992 Myr, 153 / 188 / 155 K
- `detail-spiked-other-1`: seed 117 Olnon, snowball world: 2 from 3929 Myr, 1524 / 35 / 52 K
- `detail-spiked-other-1`: seed 118 Rinom, ice world: 1 from 2025 Myr, 36 / 54 / 38 K
- `detail-spiked-other-1`: seed 118 Sushax, ice world: 1 from 69.6 Myr, 37 / 65 / 54 K
- `detail-spiked-other-1`: seed 121 Kemith, ice world: 1 from 20.1 Myr, 118 / 131 / 119 K
- `detail-spiked-other-1`: seed 121 Nolin, ice world: 1 from 39.9 Myr, 106 / 122 / 112 K
- `detail-spiked-other-1`: seed 121 Zen, ice world: 1 from 65.2 Myr, 94 / 110 / 94 K
- `detail-spiked-other-1`: seed 122 Motuis, carbon dioxide world: 3 from 1334 Myr, 563 / 542 / 1363 K
- `detail-spiked-other-1`: seed 122 Noran, oxygen world: 6 from 46.6 Myr, 316 / 286 / 646 K
- `detail-spiked-other-1`: seed 122 Olnos, ocean world: 2 from 2933 Myr, 1557 / 585 / 620 K
- `detail-spiked-other-1`: seed 122 Sushan, oxygen world: 1 from 1334 Myr, 634 / 574 / 634 K
- `detail-spiked-other-1`: seed 137 Susham, barren world: 1 from 357 Myr, 54 / 71 / 58 K
- `detail-spiked-other-1`: seed 149 Ketur, snowball world: 1 from 80.7 Myr, 316 / 291 / 387 K
- `detail-spiked-other-1`: seed 151 Elraon, frozen sea world: 1 from 1167 Myr, 218 / 277 / 267 K
- `detail-spiked-other-1`: seed 151 Olnol, barren world: 1 from 66.4 Myr, 1131 / 1152 / 1130 K
- `detail-spiked-other-1`: seed 164 Tamil, barren world: 1 from 422 Myr, 1373 / 1387 / 1337 K
- `detail-spiked-other-1`: seed 165 Zeshax, snowball world: 2 from 772 Myr, 1520 / 64 / 77 K
- `detail-spiked-other-1`: seed 167 Elsham, oxygen world: 1 from 4217 Myr, 643 / 869 / 850 K
- `detail-spiked-other-1`: seed 174 Olshal, ice world: 1 from 22.2 Myr, 117 / 144 / 114 K
- `detail-spiked-other-1`: seed 175 Hanois, barren world: 2 from 30.3 Myr, 1889 / 527 / 548 K
- `detail-spiked-other-1`: seed 176 Noon, snowball world: 2 from 2920 Myr, 1480 / 33 / 53 K
- `detail-spiked-other-1`: seed 176 Suth, snowball world: 2 from 132 Myr, 267 / 404 / 243 K
- `detail-spiked-other-1`: seed 178 Olnox, ocean world: 2 from 93.9 Myr, 389 / 332 / 365 K
- `detail-spiked-other-1`: seed 185 Molin, oxygen world: 4 from 35.4 Myr, 312 / 646 / 322 K
- `detail-spiked-other-1`: seed 198 Moshaa, snowball world: 1 from 24.3 Myr, 262 / 325 / 314 K
- `detail-spiked-other-1`: seed 198 Movea, barren world: 1 from 20.9 Myr, 394 / 404 / 387 K
- `detail-spiked-other-1`: seed 198 Nom, desert world: 2 from 18.7 Myr, 274 / 331 / 281 K
- `detail-spiked-other-1`: seed 198 Ridos, snowball world: 1 from 32.9 Myr, 264 / 302 / 283 K
- `detail-spiked-other-1`: seed 198 Tavem, ocean world: 1 from 73.9 Myr, 215 / 240 / 229 K
- `detail-turned-2`: seed 92 Rinox, living world: 2 from 531 Myr, laid+flooded / laid+flooded+open / laid+flooded / laid+flooded+open
- `detail-turned-2`: seed 116 Oldol, snowball world: 384 from 1160 Myr, laid+flooded / laid+flooded+open / laid+flooded / laid+flooded+open
- `detail-spiked-other-2`: seed 3 Artua, barren world: 2 from 85.7 Myr, 1353 / 286 / 298 K
- `detail-spiked-other-2`: seed 7 Ellir, oxygen world: 1 from 1540 Myr, 778 / 667 / 695 K
- `detail-spiked-other-2`: seed 11 Viveis, barren body: 1 from 4539 Myr, 32 / 49 / 34 K
- `detail-spiked-other-2`: seed 12 Oltua, snowball world: 5 from 102 Myr, 304 / 272 / 329 K
- `detail-spiked-other-2`: seed 30 Elvem, ocean world: 2 from 750 Myr, 521 / 619 / 528 K
- `detail-spiked-other-2`: seed 34 Halin, living world: 2 from 19.1 Myr, 246 / 391 / 281 K
- `detail-spiked-other-2`: seed 34 Kelix, ocean world: 1 from 26.9 Myr, 265 / 290 / 221 K
- `detail-spiked-other-2`: seed 34 Movem, ice world: 1 from 27.4 Myr, 149 / 132 / 144 K
- `detail-spiked-other-2`: seed 34 Sulin, desert world: 4 from 19.6 Myr, 334 / 323 / 492 K
- `detail-spiked-other-2`: seed 44 Molim, barren world: 1 from 649 Myr, 567 / 641 / 169 K
- `detail-spiked-other-2`: seed 44 Olnol, ice world: 1 from 90.4 Myr, 37 / 73 / 52 K
- `detail-spiked-other-2`: seed 44 Tadol, barren world: 1 from 549 Myr, 33 / 61 / 43 K
- `detail-spiked-other-2`: seed 47 Noraa, barren world: 3 from 16.7 Myr, 742 / 665 / 683 K
- `detail-spiked-other-2`: seed 55 Kelith, snowball world: 1 from 177 Myr, 2011 / 55 / 67 K
- `detail-spiked-other-2`: seed 55 Vidoth, snowball world: 2 from 998 Myr, 1580 / 42 / 77 K
- `detail-spiked-other-2`: seed 55 Zetus, oxygen world: 1 from 56.2 Myr, 1299 / 1318 / 1263 K
- `detail-spiked-other-2`: seed 60 Sumion, snowball world: 2 from 1053 Myr, 1546 / 56 / 70 K
- `detail-spiked-other-2`: seed 62 Artux, oxygen world: 1 from 3652 Myr, 1631 / 1525 / 1537 K
- `detail-spiked-other-2`: seed 62 Kemion, carbon dioxide world: 1 from 48.7 Myr, 1297 / 1335 / 1254 K
- `detail-spiked-other-2`: seed 62 Vimim, oxygen world: 2 from 2738 Myr, 738 / 639 / 649 K
- `detail-spiked-other-2`: seed 64 Olver, snowball world: 2 from 197 Myr, 266 / 310 / 246 K
- `detail-spiked-other-2`: seed 69 Zenoa, snowball world: 1 from 47.6 Myr, 379 / 324 / 336 K
- `detail-spiked-other-2`: seed 78 Olver, barren world: 1 from 178 Myr, 1307 / 1337 / 1321 K
- `detail-spiked-other-2`: seed 81 Nomis, snowball world: 2 from 13.5 Myr, 1366 / 1200 / 1262 K
- `detail-spiked-other-2`: seed 82 Eltuth, ice world: 1 from 118 Myr, 42 / 76 / 57 K
- `detail-spiked-other-2`: seed 83 Modos, desert world: 1 from 17.8 Myr, 1399 / 538 / 556 K
- `detail-spiked-other-2`: seed 91 Ker, snowball world: 1 from 12.7 Myr, 1321 / 1334 / 1305 K
- `detail-spiked-other-2`: seed 92 Artua, desert world: 2 from 66.2 Myr, 209 / 330 / 319 K
- `detail-spiked-other-2`: seed 92 Elveth, living world: 1 from 192 Myr, 267 / 316 / 297 K
- `detail-spiked-other-2`: seed 92 Hamix, frozen sea world: 1 from 133 Myr, 226 / 285 / 261 K
- `detail-spiked-other-2`: seed 92 Rinox, living world: 3 from 531 Myr, 240 / 285 / 240 K
- `detail-spiked-other-2`: seed 92 Rivem, sea world: 1 from 300 Myr, 263 / 352 / 311 K
- `detail-spiked-other-2`: seed 92 Suveth, desert world: 2 from 18.1 Myr, 385 / 836 / 803 K
- `detail-spiked-other-2`: seed 92 Tamith, living world: 1 from 84.4 Myr, 192 / 308 / 297 K
- `detail-spiked-other-2`: seed 95 Olon, barren world: 1 from 100 Myr, 1788 / 1915 / 1869 K
- `detail-spiked-other-2`: seed 95 Vinor, desert world: 1 from 1334 Myr, 303 / 410 / 211 K
- `detail-spiked-other-2`: seed 108 Armil, barren world: 1 from 798 Myr, 733 / 750 / 730 K
- `detail-spiked-other-2`: seed 108 Arnox, carbon dioxide world: 2 from 296 Myr, 205 / 337 / 327 K
- `detail-spiked-other-2`: seed 108 Elx, desert world: 3 from 147 Myr, 221 / 337 / 325 K
- `detail-spiked-other-2`: seed 108 Halin, barren world: 1 from 391 Myr, 1241 / 1219 / 1242 K
- `detail-spiked-other-2`: seed 108 Mol, barren world: 1 from 272 Myr, 339 / 290 / 323 K
- `detail-spiked-other-2`: seed 108 Monoth, barren world: 1 from 161 Myr, 343 / 263 / 298 K
- `detail-spiked-other-2`: seed 108 Moraon, desert world: 1 from 157 Myr, 495 / 484 / 502 K
- `detail-spiked-other-2`: seed 108 Notus, desert world: 3 from 77.4 Myr, 199 / 320 / 308 K
- `detail-spiked-other-2`: seed 108 Oldor, carbon dioxide world: 4 from 405 Myr, 198 / 314 / 294 K
- `detail-spiked-other-2`: seed 108 Oldoth, desert world: 1 from 850 Myr, 758 / 640 / 670 K
- `detail-spiked-other-2`: seed 108 Oltum, desert world: 3 from 177 Myr, 212 / 327 / 317 K
- `detail-spiked-other-2`: seed 108 Vidon, barren world: 1 from 226 Myr, 336 / 283 / 343 K
- `detail-spiked-other-2`: seed 108 Vidos, desert world: 1 from 127 Myr, 198 / 305 / 291 K
- `detail-spiked-other-2`: seed 108 Vilis, barren world: 3 from 91.5 Myr, 476 / 551 / 304 K
- `detail-spiked-other-2`: seed 110 Rirais, snowball world: 2 from 3258 Myr, 1520 / 28 / 51 K
- `detail-spiked-other-2`: seed 111 Keshas, carbon dioxide world: 1 from 178 Myr, 1341 / 1490 / 1463 K
- `detail-spiked-other-2`: seed 115 Kenor, ocean world: 1 from 44.2 Myr, 208 / 304 / 286 K
- `detail-spiked-other-2`: seed 116 Oldol, snowball world: 389 from 242 Myr, 173 / 156 / 186 K
- `detail-spiked-other-2`: seed 117 Olnon, snowball world: 2 from 3929 Myr, 1524 / 35 / 52 K
- `detail-spiked-other-2`: seed 118 Rinom, ice world: 1 from 2025 Myr, 36 / 54 / 42 K
- `detail-spiked-other-2`: seed 118 Sudor, ice world: 1 from 162 Myr, 38 / 60 / 46 K
- `detail-spiked-other-2`: seed 118 Sushax, ice world: 1 from 69.6 Myr, 37 / 65 / 54 K
- `detail-spiked-other-2`: seed 121 Nolin, ice world: 1 from 39.9 Myr, 106 / 122 / 112 K
- `detail-spiked-other-2`: seed 122 Motuis, carbon dioxide world: 2 from 1334 Myr, 563 / 542 / 1381 K
- `detail-spiked-other-2`: seed 122 Noran, oxygen world: 11 from 44.2 Myr, 318 / 305 / 358 K
- `detail-spiked-other-2`: seed 122 Olnos, ocean world: 2 from 2933 Myr, 1557 / 585 / 620 K
- `detail-spiked-other-2`: seed 122 Sushan, oxygen world: 1 from 1334 Myr, 627 / 587 / 630 K
- `detail-spiked-other-2`: seed 130 Eldon, snowball world: 1 from 38.8 Myr, 1611 / 1636 / 1614 K
- `detail-spiked-other-2`: seed 137 Susham, barren world: 1 from 357 Myr, 54 / 71 / 58 K
- `detail-spiked-other-2`: seed 144 Kelim, barren world: 2 from 815 Myr, 575 / 556 / 567 K
- `detail-spiked-other-2`: seed 149 Ketur, snowball world: 7 from 80.7 Myr, 317 / 292 / 389 K
- `detail-spiked-other-2`: seed 153 Vishan, barren world: 1 from 274 Myr, 1304 / 1336 / 1326 K
- `detail-spiked-other-2`: seed 164 Tamil, barren world: 1 from 422 Myr, 1375 / 1389 / 1374 K
- `detail-spiked-other-2`: seed 165 Zeshax, snowball world: 2 from 772 Myr, 1520 / 64 / 77 K
- `detail-spiked-other-2`: seed 175 Hanois, barren world: 3 from 25.6 Myr, 2178 / 2189 / 1859 K
- `detail-spiked-other-2`: seed 176 Noon, snowball world: 2 from 2920 Myr, 1480 / 33 / 53 K
- `detail-spiked-other-2`: seed 178 Olnox, ocean world: 3 from 20.5 Myr, 1779 / 1976 / 1960 K
- `detail-spiked-other-2`: seed 185 Molin, oxygen world: 5 from 35.9 Myr, 321 / 646 / 330 K
- `detail-spiked-other-2`: seed 191 Zeveth, frozen sea world: 1 from 23.6 Myr, 1004 / 954 / 964 K
- `detail-spiked-other-2`: seed 197 Ardois, barren world: 1 from 11.5 Myr, 1930 / 496 / 523 K
- `detail-spiked-other-2`: seed 198 Moshaa, ocean world: 1 from 24.4 Myr, 263 / 324 / 313 K
- `detail-spiked-other-2`: seed 198 Movea, barren world: 2 from 18.3 Myr, 241 / 410 / 399 K
- `detail-spiked-other-2`: seed 198 Ridos, snowball world: 1 from 24.6 Myr, 261 / 306 / 293 K
- `detail-turned-4`: seed 92 Rinox, living world: 5 from 445 Myr, laid+flooded / laid+flooded+open / laid+flooded / laid+flooded+open
- `detail-turned-4`: seed 116 Oldol, snowball world: 786 from 1157 Myr, laid+flooded / laid+flooded+open / laid+flooded / laid+flooded+open
- `detail-spiked-other-4`: seed 3 Artua, barren world: 1 from 85.5 Myr, 1337 / 287 / 298 K
- `detail-spiked-other-4`: seed 7 Ellir, oxygen world: 3 from 931 Myr, 1301 / 1273 / 1305 K
- `detail-spiked-other-4`: seed 7 Elral, barren world: 1 from 324 Myr, 1352 / 320 / 332 K
- `detail-spiked-other-4`: seed 8 Ell, oxygen world: 1 from 3652 Myr, 1768 / 1682 / 1693 K
- `detail-spiked-other-4`: seed 8 Hanois, oxygen world: 1 from 8058 Myr, 1781 / 1583 / 1608 K
- `detail-spiked-other-4`: seed 11 Viveis, barren body: 1 from 4539 Myr, 32 / 49 / 34 K
- `detail-spiked-other-4`: seed 12 Oltua, snowball world: 1 from 103 Myr, 272 / 245 / 268 K
- `detail-spiked-other-4`: seed 14 Zem, barren world: 1 from 274 Myr, 2005 / 604 / 615 K
- `detail-spiked-other-4`: seed 17 Arvel, barren world: 1 from 69.8 Myr, 167 / 495 / 162 K
- `detail-spiked-other-4`: seed 30 Elvem, ocean world: 2 from 750 Myr, 521 / 618 / 536 K
- `detail-spiked-other-4`: seed 34 Halin, living world: 2 from 19.0 Myr, 245 / 391 / 278 K
- `detail-spiked-other-4`: seed 34 Kelix, ocean world: 1 from 26.7 Myr, 260 / 290 / 221 K
- `detail-spiked-other-4`: seed 34 Sulin, desert world: 3 from 19.6 Myr, 334 / 323 / 492 K
- `detail-spiked-other-4`: seed 39 Nodor, barren world: 1 from 16.5 Myr, 330 / 355 / 339 K
- `detail-spiked-other-4`: seed 43 Novea, barren world: 1 from 143 Myr, 1800 / 402 / 413 K
- `detail-spiked-other-4`: seed 44 Molim, barren world: 1 from 649 Myr, 575 / 649 / 529 K
- `detail-spiked-other-4`: seed 44 Olnol, ice world: 1 from 90.4 Myr, 37 / 73 / 52 K
- `detail-spiked-other-4`: seed 44 Tadol, barren world: 1 from 549 Myr, 33 / 61 / 43 K
- `detail-spiked-other-4`: seed 55 Kelith, snowball world: 1 from 177 Myr, 2011 / 55 / 67 K
- `detail-spiked-other-4`: seed 55 Vidoth, snowball world: 2 from 998 Myr, 1580 / 42 / 76 K
- `detail-spiked-other-4`: seed 55 Zetus, oxygen world: 1 from 52.3 Myr, 1304 / 1354 / 1326 K
- `detail-spiked-other-4`: seed 60 Sumion, snowball world: 2 from 1053 Myr, 1546 / 56 / 70 K
- `detail-spiked-other-4`: seed 62 Eltul, oxygen world: 1 from 1911 Myr, 1738 / 1904 / 1841 K
- `detail-spiked-other-4`: seed 62 Kemion, carbon dioxide world: 1 from 48.7 Myr, 1297 / 1329 / 1286 K
- `detail-spiked-other-4`: seed 62 Vimim, oxygen world: 1 from 3162 Myr, 706 / 722 / 642 K
- `detail-spiked-other-4`: seed 64 Olver, snowball world: 2 from 197 Myr, 266 / 310 / 246 K
- `detail-spiked-other-4`: seed 69 Zenoa, snowball world: 1 from 47.6 Myr, 379 / 324 / 336 K
- `detail-spiked-other-4`: seed 78 Olver, barren world: 2 from 255 Myr, 1282 / 1247 / 1297 K
- `detail-spiked-other-4`: seed 81 Nomis, snowball world: 1 from 14.2 Myr, 394 / 364 / 381 K
- `detail-spiked-other-4`: seed 82 Eltuth, ice world: 1 from 118 Myr, 42 / 76 / 60 K
- `detail-spiked-other-4`: seed 83 Modos, desert world: 1 from 16.5 Myr, 1399 / 534 / 548 K
- `detail-spiked-other-4`: seed 92 Artua, carbon dioxide world: 2 from 274 Myr, 373 / 332 / 357 K
- `detail-spiked-other-4`: seed 92 Elveth, living world: 1 from 190 Myr, 267 / 316 / 297 K
- `detail-spiked-other-4`: seed 92 Rinox, living world: 7 from 445 Myr, 228 / 279 / 236 K
- `detail-spiked-other-4`: seed 92 Rivem, sea world: 1 from 300 Myr, 263 / 352 / 311 K
- `detail-spiked-other-4`: seed 92 Suveth, desert world: 1 from 17.1 Myr, 412 / 893 / 874 K
- `detail-spiked-other-4`: seed 95 Vinor, desert world: 1 from 1540 Myr, 329 / 371 / 242 K
- `detail-spiked-other-4`: seed 108 Armil, barren world: 1 from 798 Myr, 733 / 750 / 730 K
- `detail-spiked-other-4`: seed 108 Arnox, carbon dioxide world: 5 from 295 Myr, 205 / 326 / 316 K
- `detail-spiked-other-4`: seed 108 Artua, desert world: 1 from 297 Myr, 303 / 284 / 294 K
- `detail-spiked-other-4`: seed 108 Elx, desert world: 3 from 144 Myr, 221 / 312 / 299 K
- `detail-spiked-other-4`: seed 108 Halin, barren world: 1 from 391 Myr, 1242 / 1219 / 1242 K
- `detail-spiked-other-4`: seed 108 Monoth, barren world: 1 from 160 Myr, 343 / 262 / 286 K
- `detail-spiked-other-4`: seed 108 Notus, desert world: 2 from 77.1 Myr, 199 / 320 / 307 K
- `detail-spiked-other-4`: seed 108 Oldor, carbon dioxide world: 5 from 395 Myr, 197 / 300 / 286 K
- `detail-spiked-other-4`: seed 108 Oldoth, desert world: 1 from 850 Myr, 757 / 636 / 666 K
- `detail-spiked-other-4`: seed 108 Oltum, desert world: 5 from 177 Myr, 212 / 327 / 317 K
- `detail-spiked-other-4`: seed 108 Vidon, barren world: 1 from 226 Myr, 345 / 275 / 344 K
- `detail-spiked-other-4`: seed 108 Vidos, desert world: 2 from 124 Myr, 198 / 301 / 288 K
- `detail-spiked-other-4`: seed 108 Vilis, barren world: 3 from 91.5 Myr, 476 / 551 / 304 K
- `detail-spiked-other-4`: seed 110 Rirais, snowball world: 2 from 3258 Myr, 1520 / 28 / 51 K
- `detail-spiked-other-4`: seed 111 Keshas, carbon dioxide world: 1 from 191 Myr, 1475 / 1498 / 1467 K
- `detail-spiked-other-4`: seed 114 Suis, steam world: 1 from 11.5 Myr, 1074 / 1088 / 1074 K
- `detail-spiked-other-4`: seed 115 Kenor, ocean world: 1 from 43.5 Myr, 208 / 303 / 284 K
- `detail-spiked-other-4`: seed 116 Ketux, living world: 1 from 1638 Myr, 260 / 273 / 263 K
- `detail-spiked-other-4`: seed 116 Oldol, snowball world: 793 from 241 Myr, 172 / 157 / 186 K
- `detail-spiked-other-4`: seed 117 Olnon, snowball world: 2 from 3929 Myr, 1524 / 35 / 52 K
- `detail-spiked-other-4`: seed 117 Vishar, barren world: 1 from 39.2 Myr, 254 / 302 / 239 K
- `detail-spiked-other-4`: seed 118 Rinom, ice world: 1 from 2025 Myr, 36 / 54 / 42 K
- `detail-spiked-other-4`: seed 121 Olmim, ice world: 1 from 39.2 Myr, 78 / 92 / 81 K
- `detail-spiked-other-4`: seed 122 Motuis, carbon dioxide world: 2 from 1334 Myr, 563 / 542 / 1274 K
- `detail-spiked-other-4`: seed 122 Noran, oxygen world: 17 from 45.3 Myr, 311 / 281 / 358 K
- `detail-spiked-other-4`: seed 122 Olnos, ocean world: 2 from 2933 Myr, 1557 / 585 / 620 K
- `detail-spiked-other-4`: seed 122 Sushan, oxygen world: 6 from 487 Myr, 1290 / 1257 / 1297 K
- `detail-spiked-other-4`: seed 122 Tanom, oxygen world: 1 from 340 Myr, 1357 / 1370 / 1349 K
- `detail-spiked-other-4`: seed 122 Vimim, desert world: 4 from 392 Myr, 1284 / 1253 / 1282 K
- `detail-spiked-other-4`: seed 130 Eldon, snowball world: 1 from 38.8 Myr, 1757 / 1768 / 1744 K
- `detail-spiked-other-4`: seed 130 Rishax, barren world: 2 from 133 Myr, 1289 / 1249 / 1301 K
- `detail-spiked-other-4`: seed 130 Zeshaon, barren world: 2 from 604 Myr, 1326 / 1263 / 1287 K
- `detail-spiked-other-4`: seed 137 Molix, barren world: 2 from 60.4 Myr, 1282 / 1252 / 1264 K
- `detail-spiked-other-4`: seed 137 Susham, barren world: 1 from 357 Myr, 54 / 71 / 58 K
- `detail-spiked-other-4`: seed 149 Ketur, snowball world: 2 from 78.7 Myr, 1282 / 1268 / 1860 K
- `detail-spiked-other-4`: seed 153 Hatus, barren world: 4 from 237 Myr, 1276 / 1252 / 1309 K
- `detail-spiked-other-4`: seed 153 Vishan, barren world: 2 from 392 Myr, 1284 / 1240 / 1269 K
- `detail-spiked-other-4`: seed 164 Vilia, oxygen world: 1 from 6494 Myr, 1678 / 1630 / 1652 K
- `detail-spiked-other-4`: seed 165 Zeshax, snowball world: 2 from 772 Myr, 1520 / 64 / 77 K
- `detail-spiked-other-4`: seed 174 Olshal, ice world: 1 from 22.2 Myr, 117 / 144 / 114 K
- `detail-spiked-other-4`: seed 175 Hanois, barren world: 2 from 27.4 Myr, 1518 / 522 / 541 K
- `detail-spiked-other-4`: seed 176 Noon, snowball world: 2 from 2920 Myr, 1480 / 33 / 53 K
- `detail-spiked-other-4`: seed 176 Suth, snowball world: 3 from 132 Myr, 273 / 254 / 392 K
- `detail-spiked-other-4`: seed 178 Olnox, ocean world: 3 from 94.0 Myr, 342 / 329 / 361 K
- `detail-spiked-other-4`: seed 185 Molin, oxygen world: 9 from 35.4 Myr, 321 / 646 / 327 K
- `detail-spiked-other-4`: seed 189 Zetuth, oxygen world: 1 from 1241 Myr, 618 / 637 / 597 K
- `detail-spiked-other-4`: seed 197 Ardois, barren world: 1 from 11.5 Myr, 1709 / 496 / 520 K
- `detail-spiked-other-4`: seed 198 Moshaa, ocean world: 2 from 24.4 Myr, 262 / 323 / 313 K
- `detail-spiked-other-4`: seed 198 Movea, barren world: 2 from 18.2 Myr, 249 / 408 / 390 K
- `detail-spiked-other-4`: seed 198 Ridos, snowball world: 2 from 24.2 Myr, 263 / 309 / 294 K
- `detail-spiked-other-4`: seed 198 Tavem, ocean world: 1 from 72.4 Myr, 258 / 294 / 271 K

Unconverged: the systems in which each solver (`SOLVERS` in `src/solve.ts`) ran out of rounds before its tolerance, `rounds` without coming back to a round it had, in what they rest on while they were laid, at detail 1 for every system and at details 1, 2, 4 for the first 200. The row `number` is no solver: it counts the systems in which a value that is not a number was read, and stays 0. `rise-jump` closed round a jump of the climate itself, which no more rounds would meet. A result taken from a store carries the solvers that missed in it, so a system counts once however often it reads one. The count is a record: no answer reads it. A solver that seldom misses, any but `rounds`, `width`, `event`, `cold-trap`, `rime`, `rise`, `rise-jump`, is named below with the systems it missed in.

| Solver | detail 1, 1 500 systems | detail 1, first 200 | detail 2, first 200 | detail 4, first 200 |
| --- | ---: | ---: | ---: | ---: |
| `rounds` | 86 | 9 | 10 | 11 |
| `laying` | 3 | 0 | 1 | 1 |
| `leaving` | 0 | 0 | 0 | 0 |
| `width` | 48 | 4 | 3 | 4 |
| `walk-width` | 0 | 0 | 0 | 0 |
| `crossing` | 0 | 0 | 0 | 0 |
| `event` | 145 | 10 | 7 | 10 |
| `sending` | 0 | 0 | 0 | 0 |
| `root` | 0 | 0 | 0 | 0 |
| `relax` | 0 | 0 | 0 | 0 |
| `stirring` | 0 | 0 | 0 | 0 |
| `sharing` | 0 | 0 | 0 | 0 |
| `cold-trap` | 497 | 61 | 62 | 63 |
| `rime` | 742 | 90 | 93 | 91 |
| `rise` | 74 | 8 | 11 | 8 |
| `rise-jump` | 409 | 45 | 46 | 48 |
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
| `sea-heat` | 25 | 3 | 4 | 5 |
| `steps` | 0 | 0 | 0 | 0 |
| `heat-balance` | 0 | 0 | 0 | 0 |
| `wind` | 0 | 0 | 0 | 0 |
| `warmth` | 0 | 0 | 0 | 0 |
| `face` | 0 | 0 | 0 | 0 |
| `climate` | 0 | 0 | 0 | 0 |
| `outflow` | 5 | 0 | 0 | 0 |
| `envelope` | 0 | 0 | 0 | 0 |
| `held-carbon` | 497 | 56 | 58 | 57 |
| `held-turning` | 479 | 53 | 53 | 57 |

- `laying`: seed 92 at detail 2
- `laying`: seed 92 at detail 4
- `laying`: seed 563 at detail 1
- `laying`: seed 988 at detail 1
- `laying`: seed 1001 at detail 1
- `fled-nitrogen`: seed 907 at detail 1
- `fled-nitrogen`: seed 1245 at detail 1
- `sea-heat`: seed 92 at detail 1
- `sea-heat`: seed 92 at detail 2
- `sea-heat`: seed 92 at detail 4
- `sea-heat`: seed 108 at detail 1
- `sea-heat`: seed 108 at detail 2
- `sea-heat`: seed 108 at detail 4
- `sea-heat`: seed 114 at detail 2
- `sea-heat`: seed 116 at detail 4
- `sea-heat`: seed 149 at detail 2
- `sea-heat`: seed 151 at detail 4
- `sea-heat`: seed 152 at detail 4
- `sea-heat`: seed 185 at detail 1
- `sea-heat`: seed 256 at detail 1
- `sea-heat`: seed 380 at detail 1
- `sea-heat`: seed 404 at detail 1
- `sea-heat`: seed 418 at detail 1
- `sea-heat`: seed 457 at detail 1
- `sea-heat`: seed 479 at detail 1
- `sea-heat`: seed 526 at detail 1
- `sea-heat`: seed 596 at detail 1
- `sea-heat`: seed 617 at detail 1
- `sea-heat`: seed 620 at detail 1
- `sea-heat`: seed 773 at detail 1
- `sea-heat`: seed 811 at detail 1
- `sea-heat`: seed 1016 at detail 1
- `sea-heat`: seed 1052 at detail 1
- `sea-heat`: seed 1179 at detail 1
- `sea-heat`: seed 1196 at detail 1
- `sea-heat`: seed 1226 at detail 1
- `sea-heat`: seed 1331 at detail 1
- `sea-heat`: seed 1338 at detail 1
- `sea-heat`: seed 1357 at detail 1
- `sea-heat`: seed 1467 at detail 1
- `sea-heat`: seed 1487 at detail 1
- `outflow`: seed 691 at detail 1
- `outflow`: seed 950 at detail 1
- `outflow`: seed 1044 at detail 1
- `outflow`: seed 1045 at detail 1
- `outflow`: seed 1212 at detail 1
- `held-carbon`: seed 2 at detail 1
- `held-carbon`: seed 2 at detail 2
- `held-carbon`: seed 2 at detail 4
- `held-carbon`: seed 3 at detail 1
- `held-carbon`: seed 3 at detail 2
- `held-carbon`: seed 5 at detail 4
- `held-carbon`: seed 11 at detail 1
- `held-carbon`: seed 11 at detail 2
- `held-carbon`: seed 11 at detail 4
- `held-carbon`: seed 12 at detail 1
- `held-carbon`: seed 12 at detail 2
- `held-carbon`: seed 12 at detail 4
- `held-carbon`: seed 13 at detail 1
- `held-carbon`: seed 13 at detail 2
- `held-carbon`: seed 17 at detail 1
- `held-carbon`: seed 17 at detail 2
- `held-carbon`: seed 17 at detail 4
- `held-carbon`: seed 29 at detail 1
- `held-carbon`: seed 29 at detail 2
- `held-carbon`: seed 29 at detail 4
- `held-carbon`: seed 30 at detail 2
- `held-carbon`: seed 30 at detail 4
- `held-carbon`: seed 32 at detail 2
- `held-carbon`: seed 32 at detail 4
- `held-carbon`: seed 34 at detail 1
- `held-carbon`: seed 34 at detail 2
- `held-carbon`: seed 34 at detail 4
- `held-carbon`: seed 35 at detail 1
- `held-carbon`: seed 35 at detail 2
- `held-carbon`: seed 35 at detail 4
- `held-carbon`: seed 44 at detail 1
- `held-carbon`: seed 44 at detail 2
- `held-carbon`: seed 44 at detail 4
- `held-carbon`: seed 46 at detail 2
- `held-carbon`: seed 46 at detail 4
- `held-carbon`: seed 47 at detail 1
- `held-carbon`: seed 47 at detail 2
- `held-carbon`: seed 54 at detail 1
- `held-carbon`: seed 54 at detail 2
- `held-carbon`: seed 54 at detail 4
- `held-carbon`: seed 60 at detail 1
- `held-carbon`: seed 60 at detail 2
- `held-carbon`: seed 60 at detail 4
- `held-carbon`: seed 62 at detail 1
- `held-carbon`: seed 62 at detail 2
- `held-carbon`: seed 62 at detail 4
- `held-carbon`: seed 69 at detail 1
- `held-carbon`: seed 69 at detail 2
- `held-carbon`: seed 69 at detail 4
- `held-carbon`: seed 76 at detail 1
- `held-carbon`: seed 78 at detail 1
- `held-carbon`: seed 78 at detail 2
- `held-carbon`: seed 78 at detail 4
- `held-carbon`: seed 80 at detail 1
- `held-carbon`: seed 80 at detail 2
- `held-carbon`: seed 80 at detail 4
- `held-carbon`: seed 81 at detail 1
- `held-carbon`: seed 81 at detail 2
- `held-carbon`: seed 81 at detail 4
- `held-carbon`: seed 82 at detail 1
- `held-carbon`: seed 82 at detail 2
- `held-carbon`: seed 82 at detail 4
- `held-carbon`: seed 88 at detail 1
- `held-carbon`: seed 88 at detail 2
- `held-carbon`: seed 88 at detail 4
- `held-carbon`: seed 91 at detail 1
- `held-carbon`: seed 91 at detail 2
- `held-carbon`: seed 91 at detail 4
- `held-carbon`: seed 92 at detail 1
- `held-carbon`: seed 92 at detail 2
- `held-carbon`: seed 92 at detail 4
- `held-carbon`: seed 95 at detail 1
- `held-carbon`: seed 95 at detail 2
- `held-carbon`: seed 95 at detail 4
- `held-carbon`: seed 96 at detail 1
- `held-carbon`: seed 96 at detail 2
- `held-carbon`: seed 105 at detail 2
- `held-carbon`: seed 105 at detail 4
- `held-carbon`: seed 107 at detail 2
- `held-carbon`: seed 107 at detail 4
- `held-carbon`: seed 108 at detail 1
- `held-carbon`: seed 108 at detail 2
- `held-carbon`: seed 108 at detail 4
- `held-carbon`: seed 110 at detail 1
- `held-carbon`: seed 110 at detail 2
- `held-carbon`: seed 110 at detail 4
- `held-carbon`: seed 111 at detail 1
- `held-carbon`: seed 111 at detail 2
- `held-carbon`: seed 111 at detail 4
- `held-carbon`: seed 114 at detail 1
- `held-carbon`: seed 114 at detail 4
- `held-carbon`: seed 115 at detail 2
- `held-carbon`: seed 115 at detail 4
- `held-carbon`: seed 116 at detail 1
- `held-carbon`: seed 116 at detail 2
- `held-carbon`: seed 116 at detail 4
- `held-carbon`: seed 117 at detail 1
- `held-carbon`: seed 117 at detail 2
- `held-carbon`: seed 117 at detail 4
- `held-carbon`: seed 118 at detail 1
- `held-carbon`: seed 118 at detail 2
- `held-carbon`: seed 118 at detail 4
- `held-carbon`: seed 121 at detail 1
- `held-carbon`: seed 121 at detail 2
- `held-carbon`: seed 121 at detail 4
- `held-carbon`: seed 122 at detail 1
- `held-carbon`: seed 122 at detail 2
- `held-carbon`: seed 122 at detail 4
- `held-carbon`: seed 124 at detail 1
- `held-carbon`: seed 124 at detail 2
- `held-carbon`: seed 124 at detail 4
- `held-carbon`: seed 130 at detail 1
- `held-carbon`: seed 130 at detail 2
- `held-carbon`: seed 130 at detail 4
- `held-carbon`: seed 135 at detail 1
- `held-carbon`: seed 135 at detail 2
- `held-carbon`: seed 137 at detail 1
- `held-carbon`: seed 137 at detail 2
- `held-carbon`: seed 137 at detail 4
- `held-carbon`: seed 138 at detail 1
- `held-carbon`: seed 138 at detail 2
- `held-carbon`: seed 138 at detail 4
- `held-carbon`: seed 139 at detail 1
- `held-carbon`: seed 139 at detail 2
- `held-carbon`: seed 139 at detail 4
- `held-carbon`: seed 141 at detail 1
- `held-carbon`: seed 141 at detail 4
- `held-carbon`: seed 142 at detail 1
- `held-carbon`: seed 142 at detail 2
- `held-carbon`: seed 142 at detail 4
- `held-carbon`: seed 149 at detail 1
- `held-carbon`: seed 149 at detail 2
- `held-carbon`: seed 149 at detail 4
- `held-carbon`: seed 151 at detail 1
- `held-carbon`: seed 151 at detail 2
- `held-carbon`: seed 151 at detail 4
- `held-carbon`: seed 152 at detail 1
- `held-carbon`: seed 152 at detail 2
- `held-carbon`: seed 152 at detail 4
- `held-carbon`: seed 153 at detail 1
- `held-carbon`: seed 153 at detail 2
- `held-carbon`: seed 153 at detail 4
- `held-carbon`: seed 160 at detail 1
- `held-carbon`: seed 160 at detail 2
- `held-carbon`: seed 160 at detail 4
- `held-carbon`: seed 162 at detail 4
- `held-carbon`: seed 165 at detail 1
- `held-carbon`: seed 165 at detail 2
- `held-carbon`: seed 165 at detail 4
- `held-carbon`: seed 168 at detail 1
- `held-carbon`: seed 174 at detail 1
- `held-carbon`: seed 174 at detail 2
- `held-carbon`: seed 174 at detail 4
- `held-carbon`: seed 176 at detail 1
- `held-carbon`: seed 176 at detail 2
- `held-carbon`: seed 176 at detail 4
- `held-carbon`: seed 178 at detail 1
- `held-carbon`: seed 178 at detail 2
- `held-carbon`: seed 178 at detail 4
- `held-carbon`: seed 185 at detail 1
- `held-carbon`: seed 185 at detail 2
- `held-carbon`: seed 185 at detail 4
- `held-carbon`: seed 189 at detail 1
- `held-carbon`: seed 189 at detail 2
- `held-carbon`: seed 189 at detail 4
- `held-carbon`: seed 193 at detail 1
- `held-carbon`: seed 193 at detail 2
- `held-carbon`: seed 193 at detail 4
- `held-carbon`: seed 198 at detail 1
- `held-carbon`: seed 198 at detail 2
- `held-carbon`: seed 198 at detail 4
- `held-carbon`: seed 206 at detail 1
- `held-carbon`: seed 207 at detail 1
- `held-carbon`: seed 208 at detail 1
- `held-carbon`: seed 209 at detail 1
- `held-carbon`: seed 213 at detail 1
- `held-carbon`: seed 219 at detail 1
- `held-carbon`: seed 221 at detail 1
- `held-carbon`: seed 225 at detail 1
- `held-carbon`: seed 231 at detail 1
- `held-carbon`: seed 233 at detail 1
- `held-carbon`: seed 234 at detail 1
- `held-carbon`: seed 235 at detail 1
- `held-carbon`: seed 236 at detail 1
- `held-carbon`: seed 240 at detail 1
- `held-carbon`: seed 245 at detail 1
- `held-carbon`: seed 250 at detail 1
- `held-carbon`: seed 251 at detail 1
- `held-carbon`: seed 253 at detail 1
- `held-carbon`: seed 254 at detail 1
- `held-carbon`: seed 256 at detail 1
- `held-carbon`: seed 260 at detail 1
- `held-carbon`: seed 261 at detail 1
- `held-carbon`: seed 270 at detail 1
- `held-carbon`: seed 274 at detail 1
- `held-carbon`: seed 275 at detail 1
- `held-carbon`: seed 276 at detail 1
- `held-carbon`: seed 277 at detail 1
- `held-carbon`: seed 283 at detail 1
- `held-carbon`: seed 287 at detail 1
- `held-carbon`: seed 292 at detail 1
- `held-carbon`: seed 293 at detail 1
- `held-carbon`: seed 294 at detail 1
- `held-carbon`: seed 297 at detail 1
- `held-carbon`: seed 298 at detail 1
- `held-carbon`: seed 299 at detail 1
- `held-carbon`: seed 300 at detail 1
- `held-carbon`: seed 301 at detail 1
- `held-carbon`: seed 302 at detail 1
- `held-carbon`: seed 306 at detail 1
- `held-carbon`: seed 312 at detail 1
- `held-carbon`: seed 314 at detail 1
- `held-carbon`: seed 316 at detail 1
- `held-carbon`: seed 317 at detail 1
- `held-carbon`: seed 325 at detail 1
- `held-carbon`: seed 326 at detail 1
- `held-carbon`: seed 329 at detail 1
- `held-carbon`: seed 333 at detail 1
- `held-carbon`: seed 337 at detail 1
- `held-carbon`: seed 344 at detail 1
- `held-carbon`: seed 347 at detail 1
- `held-carbon`: seed 348 at detail 1
- `held-carbon`: seed 353 at detail 1
- `held-carbon`: seed 354 at detail 1
- `held-carbon`: seed 355 at detail 1
- `held-carbon`: seed 356 at detail 1
- `held-carbon`: seed 357 at detail 1
- `held-carbon`: seed 359 at detail 1
- `held-carbon`: seed 364 at detail 1
- `held-carbon`: seed 370 at detail 1
- `held-carbon`: seed 371 at detail 1
- `held-carbon`: seed 377 at detail 1
- `held-carbon`: seed 380 at detail 1
- `held-carbon`: seed 382 at detail 1
- `held-carbon`: seed 389 at detail 1
- `held-carbon`: seed 394 at detail 1
- `held-carbon`: seed 395 at detail 1
- `held-carbon`: seed 398 at detail 1
- `held-carbon`: seed 399 at detail 1
- `held-carbon`: seed 404 at detail 1
- `held-carbon`: seed 405 at detail 1
- `held-carbon`: seed 409 at detail 1
- `held-carbon`: seed 414 at detail 1
- `held-carbon`: seed 417 at detail 1
- `held-carbon`: seed 418 at detail 1
- `held-carbon`: seed 421 at detail 1
- `held-carbon`: seed 422 at detail 1
- `held-carbon`: seed 425 at detail 1
- `held-carbon`: seed 426 at detail 1
- `held-carbon`: seed 435 at detail 1
- `held-carbon`: seed 441 at detail 1
- `held-carbon`: seed 442 at detail 1
- `held-carbon`: seed 443 at detail 1
- `held-carbon`: seed 444 at detail 1
- `held-carbon`: seed 447 at detail 1
- `held-carbon`: seed 450 at detail 1
- `held-carbon`: seed 451 at detail 1
- `held-carbon`: seed 452 at detail 1
- `held-carbon`: seed 453 at detail 1
- `held-carbon`: seed 455 at detail 1
- `held-carbon`: seed 457 at detail 1
- `held-carbon`: seed 461 at detail 1
- `held-carbon`: seed 462 at detail 1
- `held-carbon`: seed 465 at detail 1
- `held-carbon`: seed 466 at detail 1
- `held-carbon`: seed 468 at detail 1
- `held-carbon`: seed 470 at detail 1
- `held-carbon`: seed 471 at detail 1
- `held-carbon`: seed 476 at detail 1
- `held-carbon`: seed 479 at detail 1
- `held-carbon`: seed 481 at detail 1
- `held-carbon`: seed 486 at detail 1
- `held-carbon`: seed 491 at detail 1
- `held-carbon`: seed 493 at detail 1
- `held-carbon`: seed 500 at detail 1
- `held-carbon`: seed 501 at detail 1
- `held-carbon`: seed 503 at detail 1
- `held-carbon`: seed 510 at detail 1
- `held-carbon`: seed 514 at detail 1
- `held-carbon`: seed 516 at detail 1
- `held-carbon`: seed 517 at detail 1
- `held-carbon`: seed 521 at detail 1
- `held-carbon`: seed 522 at detail 1
- `held-carbon`: seed 526 at detail 1
- `held-carbon`: seed 527 at detail 1
- `held-carbon`: seed 528 at detail 1
- `held-carbon`: seed 529 at detail 1
- `held-carbon`: seed 530 at detail 1
- `held-carbon`: seed 532 at detail 1
- `held-carbon`: seed 538 at detail 1
- `held-carbon`: seed 543 at detail 1
- `held-carbon`: seed 549 at detail 1
- `held-carbon`: seed 550 at detail 1
- `held-carbon`: seed 551 at detail 1
- `held-carbon`: seed 553 at detail 1
- `held-carbon`: seed 556 at detail 1
- `held-carbon`: seed 558 at detail 1
- `held-carbon`: seed 562 at detail 1
- `held-carbon`: seed 563 at detail 1
- `held-carbon`: seed 566 at detail 1
- `held-carbon`: seed 567 at detail 1
- `held-carbon`: seed 579 at detail 1
- `held-carbon`: seed 582 at detail 1
- `held-carbon`: seed 584 at detail 1
- `held-carbon`: seed 585 at detail 1
- `held-carbon`: seed 587 at detail 1
- `held-carbon`: seed 588 at detail 1
- `held-carbon`: seed 594 at detail 1
- `held-carbon`: seed 595 at detail 1
- `held-carbon`: seed 596 at detail 1
- `held-carbon`: seed 597 at detail 1
- `held-carbon`: seed 601 at detail 1
- `held-carbon`: seed 603 at detail 1
- `held-carbon`: seed 608 at detail 1
- `held-carbon`: seed 612 at detail 1
- `held-carbon`: seed 616 at detail 1
- `held-carbon`: seed 617 at detail 1
- `held-carbon`: seed 618 at detail 1
- `held-carbon`: seed 620 at detail 1
- `held-carbon`: seed 623 at detail 1
- `held-carbon`: seed 625 at detail 1
- `held-carbon`: seed 629 at detail 1
- `held-carbon`: seed 631 at detail 1
- `held-carbon`: seed 633 at detail 1
- `held-carbon`: seed 636 at detail 1
- `held-carbon`: seed 640 at detail 1
- `held-carbon`: seed 660 at detail 1
- `held-carbon`: seed 662 at detail 1
- `held-carbon`: seed 663 at detail 1
- `held-carbon`: seed 664 at detail 1
- `held-carbon`: seed 666 at detail 1
- `held-carbon`: seed 667 at detail 1
- `held-carbon`: seed 673 at detail 1
- `held-carbon`: seed 677 at detail 1
- `held-carbon`: seed 678 at detail 1
- `held-carbon`: seed 679 at detail 1
- `held-carbon`: seed 685 at detail 1
- `held-carbon`: seed 690 at detail 1
- `held-carbon`: seed 693 at detail 1
- `held-carbon`: seed 694 at detail 1
- `held-carbon`: seed 697 at detail 1
- `held-carbon`: seed 703 at detail 1
- `held-carbon`: seed 704 at detail 1
- `held-carbon`: seed 705 at detail 1
- `held-carbon`: seed 707 at detail 1
- `held-carbon`: seed 709 at detail 1
- `held-carbon`: seed 711 at detail 1
- `held-carbon`: seed 713 at detail 1
- `held-carbon`: seed 716 at detail 1
- `held-carbon`: seed 720 at detail 1
- `held-carbon`: seed 723 at detail 1
- `held-carbon`: seed 731 at detail 1
- `held-carbon`: seed 732 at detail 1
- `held-carbon`: seed 736 at detail 1
- `held-carbon`: seed 738 at detail 1
- `held-carbon`: seed 739 at detail 1
- `held-carbon`: seed 744 at detail 1
- `held-carbon`: seed 750 at detail 1
- `held-carbon`: seed 751 at detail 1
- `held-carbon`: seed 752 at detail 1
- `held-carbon`: seed 753 at detail 1
- `held-carbon`: seed 756 at detail 1
- `held-carbon`: seed 757 at detail 1
- `held-carbon`: seed 758 at detail 1
- `held-carbon`: seed 759 at detail 1
- `held-carbon`: seed 760 at detail 1
- `held-carbon`: seed 762 at detail 1
- `held-carbon`: seed 763 at detail 1
- `held-carbon`: seed 764 at detail 1
- `held-carbon`: seed 766 at detail 1
- `held-carbon`: seed 767 at detail 1
- `held-carbon`: seed 769 at detail 1
- `held-carbon`: seed 772 at detail 1
- `held-carbon`: seed 773 at detail 1
- `held-carbon`: seed 775 at detail 1
- `held-carbon`: seed 778 at detail 1
- `held-carbon`: seed 782 at detail 1
- `held-carbon`: seed 783 at detail 1
- `held-carbon`: seed 787 at detail 1
- `held-carbon`: seed 789 at detail 1
- `held-carbon`: seed 791 at detail 1
- `held-carbon`: seed 792 at detail 1
- `held-carbon`: seed 794 at detail 1
- `held-carbon`: seed 795 at detail 1
- `held-carbon`: seed 796 at detail 1
- `held-carbon`: seed 797 at detail 1
- `held-carbon`: seed 800 at detail 1
- `held-carbon`: seed 803 at detail 1
- `held-carbon`: seed 804 at detail 1
- `held-carbon`: seed 811 at detail 1
- `held-carbon`: seed 817 at detail 1
- `held-carbon`: seed 819 at detail 1
- `held-carbon`: seed 826 at detail 1
- `held-carbon`: seed 835 at detail 1
- `held-carbon`: seed 836 at detail 1
- `held-carbon`: seed 850 at detail 1
- `held-carbon`: seed 852 at detail 1
- `held-carbon`: seed 853 at detail 1
- `held-carbon`: seed 855 at detail 1
- `held-carbon`: seed 856 at detail 1
- `held-carbon`: seed 858 at detail 1
- `held-carbon`: seed 863 at detail 1
- `held-carbon`: seed 877 at detail 1
- `held-carbon`: seed 880 at detail 1
- `held-carbon`: seed 892 at detail 1
- `held-carbon`: seed 898 at detail 1
- `held-carbon`: seed 901 at detail 1
- `held-carbon`: seed 902 at detail 1
- `held-carbon`: seed 904 at detail 1
- `held-carbon`: seed 905 at detail 1
- `held-carbon`: seed 906 at detail 1
- `held-carbon`: seed 907 at detail 1
- `held-carbon`: seed 914 at detail 1
- `held-carbon`: seed 917 at detail 1
- `held-carbon`: seed 918 at detail 1
- `held-carbon`: seed 921 at detail 1
- `held-carbon`: seed 922 at detail 1
- `held-carbon`: seed 923 at detail 1
- `held-carbon`: seed 924 at detail 1
- `held-carbon`: seed 925 at detail 1
- `held-carbon`: seed 934 at detail 1
- `held-carbon`: seed 936 at detail 1
- `held-carbon`: seed 939 at detail 1
- `held-carbon`: seed 942 at detail 1
- `held-carbon`: seed 943 at detail 1
- `held-carbon`: seed 945 at detail 1
- `held-carbon`: seed 950 at detail 1
- `held-carbon`: seed 952 at detail 1
- `held-carbon`: seed 954 at detail 1
- `held-carbon`: seed 955 at detail 1
- `held-carbon`: seed 956 at detail 1
- `held-carbon`: seed 958 at detail 1
- `held-carbon`: seed 961 at detail 1
- `held-carbon`: seed 963 at detail 1
- `held-carbon`: seed 966 at detail 1
- `held-carbon`: seed 979 at detail 1
- `held-carbon`: seed 981 at detail 1
- `held-carbon`: seed 983 at detail 1
- `held-carbon`: seed 987 at detail 1
- `held-carbon`: seed 988 at detail 1
- `held-carbon`: seed 989 at detail 1
- `held-carbon`: seed 996 at detail 1
- `held-carbon`: seed 1000 at detail 1
- `held-carbon`: seed 1001 at detail 1
- `held-carbon`: seed 1003 at detail 1
- `held-carbon`: seed 1005 at detail 1
- `held-carbon`: seed 1007 at detail 1
- `held-carbon`: seed 1016 at detail 1
- `held-carbon`: seed 1017 at detail 1
- `held-carbon`: seed 1021 at detail 1
- `held-carbon`: seed 1022 at detail 1
- `held-carbon`: seed 1024 at detail 1
- `held-carbon`: seed 1025 at detail 1
- `held-carbon`: seed 1029 at detail 1
- `held-carbon`: seed 1031 at detail 1
- `held-carbon`: seed 1032 at detail 1
- `held-carbon`: seed 1036 at detail 1
- `held-carbon`: seed 1039 at detail 1
- `held-carbon`: seed 1044 at detail 1
- `held-carbon`: seed 1045 at detail 1
- `held-carbon`: seed 1048 at detail 1
- `held-carbon`: seed 1049 at detail 1
- `held-carbon`: seed 1050 at detail 1
- `held-carbon`: seed 1052 at detail 1
- `held-carbon`: seed 1055 at detail 1
- `held-carbon`: seed 1057 at detail 1
- `held-carbon`: seed 1059 at detail 1
- `held-carbon`: seed 1063 at detail 1
- `held-carbon`: seed 1064 at detail 1
- `held-carbon`: seed 1065 at detail 1
- `held-carbon`: seed 1067 at detail 1
- `held-carbon`: seed 1071 at detail 1
- `held-carbon`: seed 1076 at detail 1
- `held-carbon`: seed 1077 at detail 1
- `held-carbon`: seed 1078 at detail 1
- `held-carbon`: seed 1080 at detail 1
- `held-carbon`: seed 1081 at detail 1
- `held-carbon`: seed 1084 at detail 1
- `held-carbon`: seed 1086 at detail 1
- `held-carbon`: seed 1088 at detail 1
- `held-carbon`: seed 1089 at detail 1
- `held-carbon`: seed 1090 at detail 1
- `held-carbon`: seed 1094 at detail 1
- `held-carbon`: seed 1095 at detail 1
- `held-carbon`: seed 1098 at detail 1
- `held-carbon`: seed 1103 at detail 1
- `held-carbon`: seed 1106 at detail 1
- `held-carbon`: seed 1111 at detail 1
- `held-carbon`: seed 1112 at detail 1
- `held-carbon`: seed 1117 at detail 1
- `held-carbon`: seed 1121 at detail 1
- `held-carbon`: seed 1124 at detail 1
- `held-carbon`: seed 1127 at detail 1
- `held-carbon`: seed 1133 at detail 1
- `held-carbon`: seed 1138 at detail 1
- `held-carbon`: seed 1139 at detail 1
- `held-carbon`: seed 1140 at detail 1
- `held-carbon`: seed 1142 at detail 1
- `held-carbon`: seed 1145 at detail 1
- `held-carbon`: seed 1149 at detail 1
- `held-carbon`: seed 1150 at detail 1
- `held-carbon`: seed 1151 at detail 1
- `held-carbon`: seed 1159 at detail 1
- `held-carbon`: seed 1173 at detail 1
- `held-carbon`: seed 1174 at detail 1
- `held-carbon`: seed 1175 at detail 1
- `held-carbon`: seed 1176 at detail 1
- `held-carbon`: seed 1179 at detail 1
- `held-carbon`: seed 1180 at detail 1
- `held-carbon`: seed 1181 at detail 1
- `held-carbon`: seed 1185 at detail 1
- `held-carbon`: seed 1186 at detail 1
- `held-carbon`: seed 1189 at detail 1
- `held-carbon`: seed 1191 at detail 1
- `held-carbon`: seed 1196 at detail 1
- `held-carbon`: seed 1198 at detail 1
- `held-carbon`: seed 1207 at detail 1
- `held-carbon`: seed 1211 at detail 1
- `held-carbon`: seed 1219 at detail 1
- `held-carbon`: seed 1223 at detail 1
- `held-carbon`: seed 1225 at detail 1
- `held-carbon`: seed 1226 at detail 1
- `held-carbon`: seed 1227 at detail 1
- `held-carbon`: seed 1228 at detail 1
- `held-carbon`: seed 1230 at detail 1
- `held-carbon`: seed 1233 at detail 1
- `held-carbon`: seed 1234 at detail 1
- `held-carbon`: seed 1237 at detail 1
- `held-carbon`: seed 1239 at detail 1
- `held-carbon`: seed 1241 at detail 1
- `held-carbon`: seed 1245 at detail 1
- `held-carbon`: seed 1250 at detail 1
- `held-carbon`: seed 1252 at detail 1
- `held-carbon`: seed 1254 at detail 1
- `held-carbon`: seed 1257 at detail 1
- `held-carbon`: seed 1259 at detail 1
- `held-carbon`: seed 1260 at detail 1
- `held-carbon`: seed 1262 at detail 1
- `held-carbon`: seed 1269 at detail 1
- `held-carbon`: seed 1270 at detail 1
- `held-carbon`: seed 1279 at detail 1
- `held-carbon`: seed 1282 at detail 1
- `held-carbon`: seed 1287 at detail 1
- `held-carbon`: seed 1292 at detail 1
- `held-carbon`: seed 1300 at detail 1
- `held-carbon`: seed 1308 at detail 1
- `held-carbon`: seed 1311 at detail 1
- `held-carbon`: seed 1312 at detail 1
- `held-carbon`: seed 1314 at detail 1
- `held-carbon`: seed 1317 at detail 1
- `held-carbon`: seed 1325 at detail 1
- `held-carbon`: seed 1326 at detail 1
- `held-carbon`: seed 1330 at detail 1
- `held-carbon`: seed 1331 at detail 1
- `held-carbon`: seed 1332 at detail 1
- `held-carbon`: seed 1333 at detail 1
- `held-carbon`: seed 1334 at detail 1
- `held-carbon`: seed 1337 at detail 1
- `held-carbon`: seed 1338 at detail 1
- `held-carbon`: seed 1343 at detail 1
- `held-carbon`: seed 1346 at detail 1
- `held-carbon`: seed 1347 at detail 1
- `held-carbon`: seed 1350 at detail 1
- `held-carbon`: seed 1352 at detail 1
- `held-carbon`: seed 1355 at detail 1
- `held-carbon`: seed 1359 at detail 1
- `held-carbon`: seed 1363 at detail 1
- `held-carbon`: seed 1364 at detail 1
- `held-carbon`: seed 1367 at detail 1
- `held-carbon`: seed 1370 at detail 1
- `held-carbon`: seed 1372 at detail 1
- `held-carbon`: seed 1375 at detail 1
- `held-carbon`: seed 1376 at detail 1
- `held-carbon`: seed 1377 at detail 1
- `held-carbon`: seed 1380 at detail 1
- `held-carbon`: seed 1382 at detail 1
- `held-carbon`: seed 1383 at detail 1
- `held-carbon`: seed 1391 at detail 1
- `held-carbon`: seed 1392 at detail 1
- `held-carbon`: seed 1395 at detail 1
- `held-carbon`: seed 1396 at detail 1
- `held-carbon`: seed 1402 at detail 1
- `held-carbon`: seed 1405 at detail 1
- `held-carbon`: seed 1406 at detail 1
- `held-carbon`: seed 1413 at detail 1
- `held-carbon`: seed 1414 at detail 1
- `held-carbon`: seed 1418 at detail 1
- `held-carbon`: seed 1420 at detail 1
- `held-carbon`: seed 1423 at detail 1
- `held-carbon`: seed 1425 at detail 1
- `held-carbon`: seed 1432 at detail 1
- `held-carbon`: seed 1434 at detail 1
- `held-carbon`: seed 1436 at detail 1
- `held-carbon`: seed 1439 at detail 1
- `held-carbon`: seed 1445 at detail 1
- `held-carbon`: seed 1448 at detail 1
- `held-carbon`: seed 1451 at detail 1
- `held-carbon`: seed 1455 at detail 1
- `held-carbon`: seed 1459 at detail 1
- `held-carbon`: seed 1463 at detail 1
- `held-carbon`: seed 1466 at detail 1
- `held-carbon`: seed 1467 at detail 1
- `held-carbon`: seed 1469 at detail 1
- `held-carbon`: seed 1470 at detail 1
- `held-carbon`: seed 1471 at detail 1
- `held-carbon`: seed 1480 at detail 1
- `held-carbon`: seed 1481 at detail 1
- `held-carbon`: seed 1484 at detail 1
- `held-carbon`: seed 1487 at detail 1
- `held-carbon`: seed 1489 at detail 1
- `held-carbon`: seed 1490 at detail 1
- `held-carbon`: seed 1494 at detail 1
- `held-turning`: seed 2 at detail 1
- `held-turning`: seed 2 at detail 2
- `held-turning`: seed 2 at detail 4
- `held-turning`: seed 3 at detail 1
- `held-turning`: seed 5 at detail 1
- `held-turning`: seed 5 at detail 2
- `held-turning`: seed 5 at detail 4
- `held-turning`: seed 7 at detail 4
- `held-turning`: seed 11 at detail 1
- `held-turning`: seed 11 at detail 2
- `held-turning`: seed 11 at detail 4
- `held-turning`: seed 12 at detail 1
- `held-turning`: seed 12 at detail 2
- `held-turning`: seed 12 at detail 4
- `held-turning`: seed 17 at detail 1
- `held-turning`: seed 17 at detail 2
- `held-turning`: seed 17 at detail 4
- `held-turning`: seed 29 at detail 1
- `held-turning`: seed 29 at detail 2
- `held-turning`: seed 29 at detail 4
- `held-turning`: seed 30 at detail 4
- `held-turning`: seed 34 at detail 1
- `held-turning`: seed 34 at detail 2
- `held-turning`: seed 34 at detail 4
- `held-turning`: seed 35 at detail 1
- `held-turning`: seed 35 at detail 2
- `held-turning`: seed 35 at detail 4
- `held-turning`: seed 44 at detail 1
- `held-turning`: seed 44 at detail 2
- `held-turning`: seed 44 at detail 4
- `held-turning`: seed 46 at detail 1
- `held-turning`: seed 46 at detail 2
- `held-turning`: seed 46 at detail 4
- `held-turning`: seed 47 at detail 4
- `held-turning`: seed 54 at detail 1
- `held-turning`: seed 54 at detail 2
- `held-turning`: seed 54 at detail 4
- `held-turning`: seed 60 at detail 1
- `held-turning`: seed 60 at detail 2
- `held-turning`: seed 60 at detail 4
- `held-turning`: seed 62 at detail 1
- `held-turning`: seed 62 at detail 2
- `held-turning`: seed 62 at detail 4
- `held-turning`: seed 64 at detail 1
- `held-turning`: seed 64 at detail 2
- `held-turning`: seed 64 at detail 4
- `held-turning`: seed 69 at detail 1
- `held-turning`: seed 69 at detail 2
- `held-turning`: seed 69 at detail 4
- `held-turning`: seed 78 at detail 1
- `held-turning`: seed 78 at detail 2
- `held-turning`: seed 78 at detail 4
- `held-turning`: seed 80 at detail 1
- `held-turning`: seed 80 at detail 2
- `held-turning`: seed 80 at detail 4
- `held-turning`: seed 81 at detail 1
- `held-turning`: seed 81 at detail 2
- `held-turning`: seed 81 at detail 4
- `held-turning`: seed 82 at detail 1
- `held-turning`: seed 82 at detail 2
- `held-turning`: seed 82 at detail 4
- `held-turning`: seed 88 at detail 1
- `held-turning`: seed 88 at detail 2
- `held-turning`: seed 88 at detail 4
- `held-turning`: seed 91 at detail 1
- `held-turning`: seed 91 at detail 2
- `held-turning`: seed 91 at detail 4
- `held-turning`: seed 92 at detail 1
- `held-turning`: seed 92 at detail 2
- `held-turning`: seed 92 at detail 4
- `held-turning`: seed 95 at detail 1
- `held-turning`: seed 95 at detail 2
- `held-turning`: seed 95 at detail 4
- `held-turning`: seed 96 at detail 1
- `held-turning`: seed 96 at detail 2
- `held-turning`: seed 96 at detail 4
- `held-turning`: seed 105 at detail 4
- `held-turning`: seed 108 at detail 2
- `held-turning`: seed 108 at detail 4
- `held-turning`: seed 111 at detail 1
- `held-turning`: seed 111 at detail 2
- `held-turning`: seed 111 at detail 4
- `held-turning`: seed 114 at detail 1
- `held-turning`: seed 114 at detail 2
- `held-turning`: seed 114 at detail 4
- `held-turning`: seed 116 at detail 1
- `held-turning`: seed 116 at detail 2
- `held-turning`: seed 116 at detail 4
- `held-turning`: seed 117 at detail 1
- `held-turning`: seed 117 at detail 2
- `held-turning`: seed 117 at detail 4
- `held-turning`: seed 118 at detail 1
- `held-turning`: seed 118 at detail 2
- `held-turning`: seed 118 at detail 4
- `held-turning`: seed 121 at detail 1
- `held-turning`: seed 121 at detail 2
- `held-turning`: seed 121 at detail 4
- `held-turning`: seed 122 at detail 1
- `held-turning`: seed 122 at detail 2
- `held-turning`: seed 122 at detail 4
- `held-turning`: seed 124 at detail 1
- `held-turning`: seed 124 at detail 2
- `held-turning`: seed 124 at detail 4
- `held-turning`: seed 130 at detail 1
- `held-turning`: seed 130 at detail 2
- `held-turning`: seed 130 at detail 4
- `held-turning`: seed 137 at detail 1
- `held-turning`: seed 137 at detail 2
- `held-turning`: seed 137 at detail 4
- `held-turning`: seed 138 at detail 1
- `held-turning`: seed 138 at detail 2
- `held-turning`: seed 138 at detail 4
- `held-turning`: seed 139 at detail 1
- `held-turning`: seed 139 at detail 2
- `held-turning`: seed 139 at detail 4
- `held-turning`: seed 141 at detail 2
- `held-turning`: seed 141 at detail 4
- `held-turning`: seed 142 at detail 1
- `held-turning`: seed 142 at detail 2
- `held-turning`: seed 142 at detail 4
- `held-turning`: seed 149 at detail 1
- `held-turning`: seed 149 at detail 2
- `held-turning`: seed 149 at detail 4
- `held-turning`: seed 151 at detail 1
- `held-turning`: seed 151 at detail 2
- `held-turning`: seed 151 at detail 4
- `held-turning`: seed 152 at detail 1
- `held-turning`: seed 152 at detail 2
- `held-turning`: seed 152 at detail 4
- `held-turning`: seed 153 at detail 1
- `held-turning`: seed 153 at detail 2
- `held-turning`: seed 153 at detail 4
- `held-turning`: seed 160 at detail 1
- `held-turning`: seed 160 at detail 2
- `held-turning`: seed 160 at detail 4
- `held-turning`: seed 165 at detail 1
- `held-turning`: seed 165 at detail 2
- `held-turning`: seed 165 at detail 4
- `held-turning`: seed 168 at detail 1
- `held-turning`: seed 168 at detail 2
- `held-turning`: seed 168 at detail 4
- `held-turning`: seed 176 at detail 1
- `held-turning`: seed 176 at detail 2
- `held-turning`: seed 176 at detail 4
- `held-turning`: seed 178 at detail 1
- `held-turning`: seed 178 at detail 2
- `held-turning`: seed 178 at detail 4
- `held-turning`: seed 185 at detail 1
- `held-turning`: seed 185 at detail 2
- `held-turning`: seed 185 at detail 4
- `held-turning`: seed 189 at detail 1
- `held-turning`: seed 189 at detail 2
- `held-turning`: seed 189 at detail 4
- `held-turning`: seed 191 at detail 1
- `held-turning`: seed 191 at detail 2
- `held-turning`: seed 191 at detail 4
- `held-turning`: seed 193 at detail 1
- `held-turning`: seed 193 at detail 2
- `held-turning`: seed 193 at detail 4
- `held-turning`: seed 195 at detail 1
- `held-turning`: seed 198 at detail 1
- `held-turning`: seed 198 at detail 2
- `held-turning`: seed 198 at detail 4
- `held-turning`: seed 207 at detail 1
- `held-turning`: seed 208 at detail 1
- `held-turning`: seed 209 at detail 1
- `held-turning`: seed 213 at detail 1
- `held-turning`: seed 219 at detail 1
- `held-turning`: seed 221 at detail 1
- `held-turning`: seed 225 at detail 1
- `held-turning`: seed 231 at detail 1
- `held-turning`: seed 233 at detail 1
- `held-turning`: seed 234 at detail 1
- `held-turning`: seed 236 at detail 1
- `held-turning`: seed 245 at detail 1
- `held-turning`: seed 250 at detail 1
- `held-turning`: seed 251 at detail 1
- `held-turning`: seed 253 at detail 1
- `held-turning`: seed 254 at detail 1
- `held-turning`: seed 256 at detail 1
- `held-turning`: seed 260 at detail 1
- `held-turning`: seed 270 at detail 1
- `held-turning`: seed 274 at detail 1
- `held-turning`: seed 275 at detail 1
- `held-turning`: seed 276 at detail 1
- `held-turning`: seed 277 at detail 1
- `held-turning`: seed 278 at detail 1
- `held-turning`: seed 282 at detail 1
- `held-turning`: seed 283 at detail 1
- `held-turning`: seed 287 at detail 1
- `held-turning`: seed 292 at detail 1
- `held-turning`: seed 293 at detail 1
- `held-turning`: seed 294 at detail 1
- `held-turning`: seed 297 at detail 1
- `held-turning`: seed 298 at detail 1
- `held-turning`: seed 299 at detail 1
- `held-turning`: seed 300 at detail 1
- `held-turning`: seed 301 at detail 1
- `held-turning`: seed 306 at detail 1
- `held-turning`: seed 309 at detail 1
- `held-turning`: seed 312 at detail 1
- `held-turning`: seed 314 at detail 1
- `held-turning`: seed 316 at detail 1
- `held-turning`: seed 317 at detail 1
- `held-turning`: seed 325 at detail 1
- `held-turning`: seed 326 at detail 1
- `held-turning`: seed 333 at detail 1
- `held-turning`: seed 337 at detail 1
- `held-turning`: seed 339 at detail 1
- `held-turning`: seed 344 at detail 1
- `held-turning`: seed 347 at detail 1
- `held-turning`: seed 348 at detail 1
- `held-turning`: seed 353 at detail 1
- `held-turning`: seed 354 at detail 1
- `held-turning`: seed 355 at detail 1
- `held-turning`: seed 356 at detail 1
- `held-turning`: seed 357 at detail 1
- `held-turning`: seed 359 at detail 1
- `held-turning`: seed 364 at detail 1
- `held-turning`: seed 367 at detail 1
- `held-turning`: seed 371 at detail 1
- `held-turning`: seed 376 at detail 1
- `held-turning`: seed 377 at detail 1
- `held-turning`: seed 380 at detail 1
- `held-turning`: seed 382 at detail 1
- `held-turning`: seed 389 at detail 1
- `held-turning`: seed 394 at detail 1
- `held-turning`: seed 395 at detail 1
- `held-turning`: seed 398 at detail 1
- `held-turning`: seed 399 at detail 1
- `held-turning`: seed 404 at detail 1
- `held-turning`: seed 409 at detail 1
- `held-turning`: seed 414 at detail 1
- `held-turning`: seed 417 at detail 1
- `held-turning`: seed 418 at detail 1
- `held-turning`: seed 421 at detail 1
- `held-turning`: seed 422 at detail 1
- `held-turning`: seed 425 at detail 1
- `held-turning`: seed 426 at detail 1
- `held-turning`: seed 427 at detail 1
- `held-turning`: seed 435 at detail 1
- `held-turning`: seed 441 at detail 1
- `held-turning`: seed 442 at detail 1
- `held-turning`: seed 444 at detail 1
- `held-turning`: seed 447 at detail 1
- `held-turning`: seed 450 at detail 1
- `held-turning`: seed 451 at detail 1
- `held-turning`: seed 452 at detail 1
- `held-turning`: seed 453 at detail 1
- `held-turning`: seed 455 at detail 1
- `held-turning`: seed 456 at detail 1
- `held-turning`: seed 457 at detail 1
- `held-turning`: seed 461 at detail 1
- `held-turning`: seed 462 at detail 1
- `held-turning`: seed 465 at detail 1
- `held-turning`: seed 466 at detail 1
- `held-turning`: seed 468 at detail 1
- `held-turning`: seed 470 at detail 1
- `held-turning`: seed 476 at detail 1
- `held-turning`: seed 479 at detail 1
- `held-turning`: seed 481 at detail 1
- `held-turning`: seed 486 at detail 1
- `held-turning`: seed 490 at detail 1
- `held-turning`: seed 491 at detail 1
- `held-turning`: seed 493 at detail 1
- `held-turning`: seed 501 at detail 1
- `held-turning`: seed 503 at detail 1
- `held-turning`: seed 510 at detail 1
- `held-turning`: seed 516 at detail 1
- `held-turning`: seed 517 at detail 1
- `held-turning`: seed 521 at detail 1
- `held-turning`: seed 522 at detail 1
- `held-turning`: seed 526 at detail 1
- `held-turning`: seed 527 at detail 1
- `held-turning`: seed 528 at detail 1
- `held-turning`: seed 529 at detail 1
- `held-turning`: seed 530 at detail 1
- `held-turning`: seed 532 at detail 1
- `held-turning`: seed 534 at detail 1
- `held-turning`: seed 538 at detail 1
- `held-turning`: seed 539 at detail 1
- `held-turning`: seed 543 at detail 1
- `held-turning`: seed 549 at detail 1
- `held-turning`: seed 550 at detail 1
- `held-turning`: seed 551 at detail 1
- `held-turning`: seed 553 at detail 1
- `held-turning`: seed 556 at detail 1
- `held-turning`: seed 558 at detail 1
- `held-turning`: seed 562 at detail 1
- `held-turning`: seed 563 at detail 1
- `held-turning`: seed 566 at detail 1
- `held-turning`: seed 567 at detail 1
- `held-turning`: seed 579 at detail 1
- `held-turning`: seed 584 at detail 1
- `held-turning`: seed 585 at detail 1
- `held-turning`: seed 587 at detail 1
- `held-turning`: seed 588 at detail 1
- `held-turning`: seed 594 at detail 1
- `held-turning`: seed 595 at detail 1
- `held-turning`: seed 596 at detail 1
- `held-turning`: seed 597 at detail 1
- `held-turning`: seed 601 at detail 1
- `held-turning`: seed 603 at detail 1
- `held-turning`: seed 608 at detail 1
- `held-turning`: seed 612 at detail 1
- `held-turning`: seed 617 at detail 1
- `held-turning`: seed 618 at detail 1
- `held-turning`: seed 620 at detail 1
- `held-turning`: seed 623 at detail 1
- `held-turning`: seed 625 at detail 1
- `held-turning`: seed 627 at detail 1
- `held-turning`: seed 629 at detail 1
- `held-turning`: seed 631 at detail 1
- `held-turning`: seed 635 at detail 1
- `held-turning`: seed 636 at detail 1
- `held-turning`: seed 640 at detail 1
- `held-turning`: seed 660 at detail 1
- `held-turning`: seed 662 at detail 1
- `held-turning`: seed 664 at detail 1
- `held-turning`: seed 666 at detail 1
- `held-turning`: seed 667 at detail 1
- `held-turning`: seed 673 at detail 1
- `held-turning`: seed 679 at detail 1
- `held-turning`: seed 685 at detail 1
- `held-turning`: seed 693 at detail 1
- `held-turning`: seed 694 at detail 1
- `held-turning`: seed 697 at detail 1
- `held-turning`: seed 703 at detail 1
- `held-turning`: seed 704 at detail 1
- `held-turning`: seed 705 at detail 1
- `held-turning`: seed 707 at detail 1
- `held-turning`: seed 709 at detail 1
- `held-turning`: seed 711 at detail 1
- `held-turning`: seed 713 at detail 1
- `held-turning`: seed 716 at detail 1
- `held-turning`: seed 720 at detail 1
- `held-turning`: seed 723 at detail 1
- `held-turning`: seed 731 at detail 1
- `held-turning`: seed 732 at detail 1
- `held-turning`: seed 736 at detail 1
- `held-turning`: seed 738 at detail 1
- `held-turning`: seed 739 at detail 1
- `held-turning`: seed 744 at detail 1
- `held-turning`: seed 750 at detail 1
- `held-turning`: seed 751 at detail 1
- `held-turning`: seed 752 at detail 1
- `held-turning`: seed 753 at detail 1
- `held-turning`: seed 755 at detail 1
- `held-turning`: seed 756 at detail 1
- `held-turning`: seed 757 at detail 1
- `held-turning`: seed 758 at detail 1
- `held-turning`: seed 759 at detail 1
- `held-turning`: seed 760 at detail 1
- `held-turning`: seed 762 at detail 1
- `held-turning`: seed 763 at detail 1
- `held-turning`: seed 764 at detail 1
- `held-turning`: seed 766 at detail 1
- `held-turning`: seed 767 at detail 1
- `held-turning`: seed 772 at detail 1
- `held-turning`: seed 773 at detail 1
- `held-turning`: seed 775 at detail 1
- `held-turning`: seed 777 at detail 1
- `held-turning`: seed 778 at detail 1
- `held-turning`: seed 782 at detail 1
- `held-turning`: seed 783 at detail 1
- `held-turning`: seed 787 at detail 1
- `held-turning`: seed 789 at detail 1
- `held-turning`: seed 791 at detail 1
- `held-turning`: seed 792 at detail 1
- `held-turning`: seed 794 at detail 1
- `held-turning`: seed 795 at detail 1
- `held-turning`: seed 796 at detail 1
- `held-turning`: seed 797 at detail 1
- `held-turning`: seed 800 at detail 1
- `held-turning`: seed 803 at detail 1
- `held-turning`: seed 811 at detail 1
- `held-turning`: seed 817 at detail 1
- `held-turning`: seed 819 at detail 1
- `held-turning`: seed 826 at detail 1
- `held-turning`: seed 833 at detail 1
- `held-turning`: seed 836 at detail 1
- `held-turning`: seed 842 at detail 1
- `held-turning`: seed 846 at detail 1
- `held-turning`: seed 850 at detail 1
- `held-turning`: seed 852 at detail 1
- `held-turning`: seed 853 at detail 1
- `held-turning`: seed 856 at detail 1
- `held-turning`: seed 858 at detail 1
- `held-turning`: seed 863 at detail 1
- `held-turning`: seed 877 at detail 1
- `held-turning`: seed 880 at detail 1
- `held-turning`: seed 884 at detail 1
- `held-turning`: seed 887 at detail 1
- `held-turning`: seed 892 at detail 1
- `held-turning`: seed 898 at detail 1
- `held-turning`: seed 901 at detail 1
- `held-turning`: seed 902 at detail 1
- `held-turning`: seed 904 at detail 1
- `held-turning`: seed 905 at detail 1
- `held-turning`: seed 906 at detail 1
- `held-turning`: seed 907 at detail 1
- `held-turning`: seed 914 at detail 1
- `held-turning`: seed 917 at detail 1
- `held-turning`: seed 918 at detail 1
- `held-turning`: seed 921 at detail 1
- `held-turning`: seed 922 at detail 1
- `held-turning`: seed 923 at detail 1
- `held-turning`: seed 924 at detail 1
- `held-turning`: seed 925 at detail 1
- `held-turning`: seed 934 at detail 1
- `held-turning`: seed 936 at detail 1
- `held-turning`: seed 939 at detail 1
- `held-turning`: seed 942 at detail 1
- `held-turning`: seed 943 at detail 1
- `held-turning`: seed 945 at detail 1
- `held-turning`: seed 950 at detail 1
- `held-turning`: seed 952 at detail 1
- `held-turning`: seed 954 at detail 1
- `held-turning`: seed 955 at detail 1
- `held-turning`: seed 958 at detail 1
- `held-turning`: seed 961 at detail 1
- `held-turning`: seed 963 at detail 1
- `held-turning`: seed 966 at detail 1
- `held-turning`: seed 979 at detail 1
- `held-turning`: seed 981 at detail 1
- `held-turning`: seed 983 at detail 1
- `held-turning`: seed 987 at detail 1
- `held-turning`: seed 988 at detail 1
- `held-turning`: seed 996 at detail 1
- `held-turning`: seed 1000 at detail 1
- `held-turning`: seed 1001 at detail 1
- `held-turning`: seed 1005 at detail 1
- `held-turning`: seed 1007 at detail 1
- `held-turning`: seed 1016 at detail 1
- `held-turning`: seed 1021 at detail 1
- `held-turning`: seed 1022 at detail 1
- `held-turning`: seed 1024 at detail 1
- `held-turning`: seed 1025 at detail 1
- `held-turning`: seed 1029 at detail 1
- `held-turning`: seed 1031 at detail 1
- `held-turning`: seed 1032 at detail 1
- `held-turning`: seed 1036 at detail 1
- `held-turning`: seed 1039 at detail 1
- `held-turning`: seed 1043 at detail 1
- `held-turning`: seed 1044 at detail 1
- `held-turning`: seed 1045 at detail 1
- `held-turning`: seed 1048 at detail 1
- `held-turning`: seed 1049 at detail 1
- `held-turning`: seed 1050 at detail 1
- `held-turning`: seed 1052 at detail 1
- `held-turning`: seed 1055 at detail 1
- `held-turning`: seed 1059 at detail 1
- `held-turning`: seed 1063 at detail 1
- `held-turning`: seed 1064 at detail 1
- `held-turning`: seed 1065 at detail 1
- `held-turning`: seed 1067 at detail 1
- `held-turning`: seed 1070 at detail 1
- `held-turning`: seed 1071 at detail 1
- `held-turning`: seed 1076 at detail 1
- `held-turning`: seed 1077 at detail 1
- `held-turning`: seed 1078 at detail 1
- `held-turning`: seed 1080 at detail 1
- `held-turning`: seed 1084 at detail 1
- `held-turning`: seed 1086 at detail 1
- `held-turning`: seed 1088 at detail 1
- `held-turning`: seed 1089 at detail 1
- `held-turning`: seed 1090 at detail 1
- `held-turning`: seed 1095 at detail 1
- `held-turning`: seed 1098 at detail 1
- `held-turning`: seed 1101 at detail 1
- `held-turning`: seed 1103 at detail 1
- `held-turning`: seed 1105 at detail 1
- `held-turning`: seed 1106 at detail 1
- `held-turning`: seed 1111 at detail 1
- `held-turning`: seed 1112 at detail 1
- `held-turning`: seed 1117 at detail 1
- `held-turning`: seed 1124 at detail 1
- `held-turning`: seed 1127 at detail 1
- `held-turning`: seed 1138 at detail 1
- `held-turning`: seed 1139 at detail 1
- `held-turning`: seed 1140 at detail 1
- `held-turning`: seed 1142 at detail 1
- `held-turning`: seed 1145 at detail 1
- `held-turning`: seed 1149 at detail 1
- `held-turning`: seed 1150 at detail 1
- `held-turning`: seed 1151 at detail 1
- `held-turning`: seed 1159 at detail 1
- `held-turning`: seed 1173 at detail 1
- `held-turning`: seed 1174 at detail 1
- `held-turning`: seed 1175 at detail 1
- `held-turning`: seed 1176 at detail 1
- `held-turning`: seed 1181 at detail 1
- `held-turning`: seed 1185 at detail 1
- `held-turning`: seed 1186 at detail 1
- `held-turning`: seed 1189 at detail 1
- `held-turning`: seed 1191 at detail 1
- `held-turning`: seed 1196 at detail 1
- `held-turning`: seed 1198 at detail 1
- `held-turning`: seed 1207 at detail 1
- `held-turning`: seed 1211 at detail 1
- `held-turning`: seed 1219 at detail 1
- `held-turning`: seed 1223 at detail 1
- `held-turning`: seed 1224 at detail 1
- `held-turning`: seed 1225 at detail 1
- `held-turning`: seed 1226 at detail 1
- `held-turning`: seed 1227 at detail 1
- `held-turning`: seed 1228 at detail 1
- `held-turning`: seed 1230 at detail 1
- `held-turning`: seed 1233 at detail 1
- `held-turning`: seed 1234 at detail 1
- `held-turning`: seed 1237 at detail 1
- `held-turning`: seed 1239 at detail 1
- `held-turning`: seed 1243 at detail 1
- `held-turning`: seed 1245 at detail 1
- `held-turning`: seed 1250 at detail 1
- `held-turning`: seed 1254 at detail 1
- `held-turning`: seed 1257 at detail 1
- `held-turning`: seed 1259 at detail 1
- `held-turning`: seed 1260 at detail 1
- `held-turning`: seed 1262 at detail 1
- `held-turning`: seed 1269 at detail 1
- `held-turning`: seed 1270 at detail 1
- `held-turning`: seed 1276 at detail 1
- `held-turning`: seed 1279 at detail 1
- `held-turning`: seed 1282 at detail 1
- `held-turning`: seed 1287 at detail 1
- `held-turning`: seed 1292 at detail 1
- `held-turning`: seed 1300 at detail 1
- `held-turning`: seed 1311 at detail 1
- `held-turning`: seed 1312 at detail 1
- `held-turning`: seed 1314 at detail 1
- `held-turning`: seed 1317 at detail 1
- `held-turning`: seed 1325 at detail 1
- `held-turning`: seed 1326 at detail 1
- `held-turning`: seed 1330 at detail 1
- `held-turning`: seed 1331 at detail 1
- `held-turning`: seed 1332 at detail 1
- `held-turning`: seed 1333 at detail 1
- `held-turning`: seed 1334 at detail 1
- `held-turning`: seed 1337 at detail 1
- `held-turning`: seed 1338 at detail 1
- `held-turning`: seed 1343 at detail 1
- `held-turning`: seed 1346 at detail 1
- `held-turning`: seed 1350 at detail 1
- `held-turning`: seed 1352 at detail 1
- `held-turning`: seed 1355 at detail 1
- `held-turning`: seed 1359 at detail 1
- `held-turning`: seed 1363 at detail 1
- `held-turning`: seed 1364 at detail 1
- `held-turning`: seed 1366 at detail 1
- `held-turning`: seed 1367 at detail 1
- `held-turning`: seed 1370 at detail 1
- `held-turning`: seed 1372 at detail 1
- `held-turning`: seed 1375 at detail 1
- `held-turning`: seed 1376 at detail 1
- `held-turning`: seed 1377 at detail 1
- `held-turning`: seed 1380 at detail 1
- `held-turning`: seed 1382 at detail 1
- `held-turning`: seed 1383 at detail 1
- `held-turning`: seed 1392 at detail 1
- `held-turning`: seed 1402 at detail 1
- `held-turning`: seed 1405 at detail 1
- `held-turning`: seed 1406 at detail 1
- `held-turning`: seed 1407 at detail 1
- `held-turning`: seed 1413 at detail 1
- `held-turning`: seed 1414 at detail 1
- `held-turning`: seed 1418 at detail 1
- `held-turning`: seed 1420 at detail 1
- `held-turning`: seed 1423 at detail 1
- `held-turning`: seed 1425 at detail 1
- `held-turning`: seed 1432 at detail 1
- `held-turning`: seed 1434 at detail 1
- `held-turning`: seed 1436 at detail 1
- `held-turning`: seed 1439 at detail 1
- `held-turning`: seed 1445 at detail 1
- `held-turning`: seed 1448 at detail 1
- `held-turning`: seed 1451 at detail 1
- `held-turning`: seed 1455 at detail 1
- `held-turning`: seed 1458 at detail 1
- `held-turning`: seed 1459 at detail 1
- `held-turning`: seed 1463 at detail 1
- `held-turning`: seed 1467 at detail 1
- `held-turning`: seed 1469 at detail 1
- `held-turning`: seed 1471 at detail 1
- `held-turning`: seed 1480 at detail 1
- `held-turning`: seed 1487 at detail 1
- `held-turning`: seed 1489 at detail 1
- `held-turning`: seed 1490 at detail 1
- `held-turning`: seed 1494 at detail 1
