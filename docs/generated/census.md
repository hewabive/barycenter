Made by `pnpm census` from `packages/nature/src` 5c24d904c4047c50, by the rows of `packages/nature/census` 4233fdeb20af2760: 1500 systems of the set first (seeds 1 and up) in the process layout.

| Row | Number | Of | What is counted |
| --- | ---: | ---: | --- |
| `systems` | 1 500 |  | Systems made, each read at its own age. |
| `systems-sea` | 376 | 1 500 `systems` | Systems that hold a body counted in `sea`. |
| `bodies` | 31 072 |  | Bodies of those systems, stars, brown dwarfs and remnants among them. |
| `gas` | 4 887 | 31 072 `bodies` | Bodies with iron, rock or ice in them whose gas from the disk presses on what lies under it with 1000 bar or more: gas giants, ice giants and gas dwarfs, hot or not. |
| `solid` | 24 028 | 31 072 `bodies` | Bodies with iron, rock or ice in them that are not in `gas`: planets, moons and lumps. |
| `moons` | 12 392 | 24 028 `solid` | Solid bodies that circle a body with iron, rock or ice in it. |
| `sea` | 482 | 24 028 `solid` | Solid bodies with open water now: those whose class is ocean, sea, eyeball or living world. |
| `ocean` | 402 | 482 `sea` | Those whose class is ocean world. |
| `eyeball` | 47 | 482 `sea` | Those whose class is eyeball world. |
| `sea-m` | 352 | 482 `sea` | Bodies in `sea` that go round a star, brown dwarf or remnant under 3900 K, themselves or with their planet. |
| `sea-k` | 46 | 482 `sea` | Bodies in `sea` that go round a star, brown dwarf or remnant from 3900 to 5300 K, themselves or with their planet. |
| `sea-g` | 28 | 482 `sea` | Bodies in `sea` that go round a star, brown dwarf or remnant from 5300 to 6000 K, themselves or with their planet. |
| `sea-f` | 30 | 482 `sea` | Bodies in `sea` that go round a star, brown dwarf or remnant from 6000 to 7500 K, themselves or with their planet. |
| `sea-hotter` | 26 | 482 `sea` | Bodies in `sea` that go round a star, brown dwarf or remnant of 7500 K or more, themselves or with their planet. |
| `frozen-sea` | 5 | 24 028 `solid` | Solid bodies whose class is frozen sea world. |
| `snowball` | 147 | 24 028 `solid` | Solid bodies whose class is snowball world. |
| `steam` | 1 875 | 24 028 `solid` | Solid bodies whose class is steam world, steam body or steam lump. |
| `steam-m` | 847 | 1 875 `steam` | Bodies in `steam` that go round a star, brown dwarf or remnant under 3900 K, themselves or with their planet. |
| `steam-k` | 391 | 1 875 `steam` | Bodies in `steam` that go round a star, brown dwarf or remnant from 3900 to 5300 K, themselves or with their planet. |
| `steam-g` | 166 | 1 875 `steam` | Bodies in `steam` that go round a star, brown dwarf or remnant from 5300 to 6000 K, themselves or with their planet. |
| `steam-f` | 264 | 1 875 `steam` | Bodies in `steam` that go round a star, brown dwarf or remnant from 6000 to 7500 K, themselves or with their planet. |
| `steam-hotter` | 207 | 1 875 `steam` | Bodies in `steam` that go round a star, brown dwarf or remnant of 7500 K or more, themselves or with their planet. |
| `steam-bar` | 1 868 | 1 875 `steam` | Bodies in `steam` under more than 1 bar of air. |
| `steam-mantle` | 102 | 1 868 `steam-bar` | Those within 1 K of the ground over a mantle of 2000 K (`rockHeatAt`) at the pressure of their air. |
| `steam-unwalked` | 1 471 | 1 868 `steam-bar` | Those whose climate is not followed through a past. |
| `veiled` | 531 | 24 028 `solid` | Solid bodies whose class is veiled world. |
| `lava` | 689 | 24 028 `solid` | Solid bodies whose class is lava world, lava body or lava lump. |
| `ice` | 10 153 | 24 028 `solid` | Solid bodies whose class is ice world, ice body or ice lump. |
| `desert` | 341 | 24 028 `solid` | Solid bodies whose class is desert world, desert body or desert lump. |
| `barren` | 9 805 | 24 028 `solid` | Solid bodies whose class is barren world, barren body or barren lump. |
| `molten-some` | 2 466 | 24 028 `solid` | Solid bodies with some of their ground molten (`moltenOf` over 0). |
| `molten-half` | 1 732 | 24 028 `solid` | Solid bodies with half of their ground molten or more. |
| `oxygen-0.2` | 136 | 24 028 `solid` | Solid bodies under more than 0.2 bar of oxygen. |
| `oxygen-1` | 128 | 24 028 `solid` | Solid bodies under more than 1 bar of oxygen. |
| `oxygen-10` | 118 | 24 028 `solid` | Solid bodies under more than 10 bar of oxygen. |
| `oxygen-100` | 104 | 24 028 `solid` | Solid bodies under more than 100 bar of oxygen. |
| `oxygen-1000` | 82 | 24 028 `solid` | Solid bodies under more than 1000 bar of oxygen. |
| `oxygen-10000` | 29 | 24 028 `solid` | Solid bodies under more than 10000 bar of oxygen. |
| `oxygen-0.2-sea` | 0 | 136 `oxygen-0.2` | Those that are in `sea`. |
| `methane-1` | 321 | 24 028 `solid` | Solid bodies whose rock gave gas that reduces, holding more than 1 in a million of methane by mole, from their rock and the life in it. |
| `methane-10` | 291 | 24 028 `solid` | Solid bodies whose rock gave gas that reduces, holding more than 10 in a million of methane by mole, from their rock and the life in it. |
| `dioxide-0.1` | 1 413 | 24 028 `solid` | Solid bodies under more than 0.1 bar of carbon dioxide. |
| `thin` | 19 182 | 24 028 `solid` | Solid bodies under less than 10 mbar of air. |
| `thin-100m` | 8 798 | 19 182 `thin` | Those with more than 100 m of water outside their rock, laid over them as ice of 917 kg/m³. |
| `thin-100m-iced` | 8 687 | 8 798 `thin-100m` | Those of them with ice over 0.95 of their face or more. |
| `thin-100m-warm` | 14 | 8 798 `thin-100m` | Those of them whose warmest band is over 273.15 K in the mean of the year. |
| `thin-1km` | 8 738 | 19 182 `thin` | Those with more than 1 km of water outside their rock, laid over them as ice of 917 kg/m³. |
| `thin-1km-iced` | 8 670 | 8 738 `thin-1km` | Those of them with ice over 0.95 of their face or more. |
| `thin-1km-warm` | 4 | 8 738 `thin-1km` | Those of them whose warmest band is over 273.15 K in the mean of the year. |
| `thin-10km` | 7 859 | 19 182 `thin` | Those with more than 10 km of water outside their rock, laid over them as ice of 917 kg/m³. |
| `thin-10km-iced` | 7 855 | 7 859 `thin-10km` | Those of them with ice over 0.95 of their face or more. |
| `thin-10km-warm` | 0 | 7 859 `thin-10km` | Those of them whose warmest band is over 273.15 K in the mean of the year. |
| `walked` | 4 718 | 24 028 `solid` | Solid bodies whose climate is followed through a past of one step or more; that of the others is found at the age read alone. |
| `zone` | 390 | 24 028 `solid` | Solid bodies of 0.1 to 10 Earths with 10^-5 of their mass or more as water outside their rock, between the runaway greenhouse for their mass and the maximum greenhouse of Kopparapu and others (2014) of a star on the main sequence of 2600 to 7200 K. |
| `zone-open` | 105 | 390 `zone` | Those with 10 mbar of air or more and open water, below 330 K. |
| `zone-hot` | 102 | 390 `zone` | Those with 10 mbar of air or more at 330 K or more. |
| `zone-cycling` | 0 | 390 `zone` | Those with 10 mbar of air or more and no open water, below 330 K, whose last step of the past takes turns between frozen and open. |
| `zone-frozen` | 59 | 390 `zone` | Those with 10 mbar of air or more and no open water, below 330 K, that do not cycle. |
| `zone-thin` | 124 | 390 `zone` | Those under less than 10 mbar of air. |
| `braked` | 6 869 | 24 028 `solid` | Solid bodies that circle a star, brown dwarf or remnant and whose spin it has braked to a whole or half number of turns an orbit. |
| `braked-1` | 6 746 | 6 869 `braked` | Those that turn once an orbit. |
| `braked-3:2` | 104 | 6 869 `braked` | Those that turn three times in two orbits. |
| `living` | 47 | 24 028 `solid` | Solid bodies alive at their age. |
| `living-m` | 17 | 47 `living` | Bodies in `living` that go round a star, brown dwarf or remnant under 3900 K, themselves or with their planet. |
| `living-k` | 6 | 47 `living` | Bodies in `living` that go round a star, brown dwarf or remnant from 3900 to 5300 K, themselves or with their planet. |
| `living-g` | 0 | 47 `living` | Bodies in `living` that go round a star, brown dwarf or remnant from 5300 to 6000 K, themselves or with their planet. |
| `living-f` | 2 | 47 `living` | Bodies in `living` that go round a star, brown dwarf or remnant from 6000 to 7500 K, themselves or with their planet. |
| `living-hotter` | 22 | 47 `living` | Bodies in `living` that go round a star, brown dwarf or remnant of 7500 K or more, themselves or with their planet. |
| `living-methane-10` | 45 | 47 `living` | Those holding more than 10 in a million of methane by mole. |
| `living-methane-100` | 38 | 47 `living` | Those holding more than 100 in a million of methane by mole, the least of the Archean. |
| `living-haze-due` | 8 | 47 `living` | Those whose methane is at least a tenth of their carbon dioxide by mole, where haze would form; haze is not made. |
| `living-oxygen` | 1 | 47 `living` | Those whose oxygen is over 10^-5 of the Earth's now, 0.2095 by mole, from life or not. |
| `living-oxygenic` | 6 | 47 `living` | Those whose life makes oxygen at their age. |
| `living-oxygenic-risen` | 1 | 6 `living-oxygenic` | Those whose oxygen is over 10^-5 of the Earth's now. |
| `living-ever` | 82 | 24 028 `solid` | Solid bodies in which life began at least once. |
| `living-again` | 25 | 82 `living-ever` | Those in which it began again after an end. |
| `living-ended-dry` | 15 | 82 `living-ever` | Those not alive at their age whose life last ended as their sea dried away. |
| `living-ended-hot` | 13 | 82 `living-ever` | Those not alive at their age whose life last ended as their coldest band passed 395 K. |
| `window` | 204 | 24 028 `solid` | Solid bodies whose window to life was ever open, by the surface or by vents. |
| `window-surface` | 0 | 204 `window` | Those open by the surface alone. |
| `window-vents` | 173 | 204 `window` | Those open by vents alone. |
| `window-both` | 31 | 204 `window` | Those open by both, at one time or another. |
| `habitable-lifeless` | 15 | 24 028 `solid` | Solid bodies with a billion years or more open to life under 395 K in which life never began. |
| `stars` | 1 985 | 31 072 `bodies` | Bodies born as stars of 0.075 Suns or more, remnants among them. |
| `stars-poor` | 433 | 1 985 `stars` | Those with [Fe/H] under −0.2, the iron of the cloud of their system. |
| `stars-rich` | 210 | 1 985 `stars` | Those with [Fe/H] of +0.2 or more. |
| `stars-white` | 121 | 1 985 `stars` | Those whose class is white dwarf. |
| `stars-giant` | 31 | 1 985 `stars` | Those whose class is a giant of any shade, supergiants and subgiants not among them. |
| `stars-subgiant` | 13 | 1 985 `stars` | Those whose class is a subgiant of any shade. |
| `stars-prime` | 1 702 | 1 985 `stars` | Those in their prime, on the main sequence. |
| `suns` | 237 | 1 702 `stars-prime` | Those of 0.8 to 1.25 Suns. |
| `suns-giant` | 18 | 237 `suns` | Those with a body of M sin i under 13 Jupiters inside 2.5 AU that moves them by more than 20 m/s along the sight. |
| `suns-hot` | 3 | 237 `suns` | Those with a body of M sin i from 0.1 to 13 Jupiters on an orbit shorter than 10 days. |
| `suns-poor` | 124 | 237 `suns` | Those with [Fe/H] from −0.5 to 0. |
| `suns-rich` | 20 | 237 `suns` | Those with [Fe/H] from +0.25 to +0.5. |
| `suns-fischer` | 17 | 237 `suns` | Those with a body of M sin i under 13 Jupiters on an orbit shorter than 4 years that moves them by more than 30 m/s along the sight. |
| `suns-fischer-poor` | 1 | 17 `suns-fischer` | Those with [Fe/H] from −0.5 to 0. |
| `suns-fischer-rich` | 4 | 17 `suns-fischer` | Those with [Fe/H] from +0.25 to +0.5. |
| `stars-light` | 568 | 1 702 `stars-prime` | Those of 0.2 to 0.6 Suns. |
| `stars-light-giant` | 10 | 568 `stars-light` | Those with a body of M sin i under 13 Jupiters inside 2.5 AU that moves them by more than 20 m/s along the sight. |
| `stars-heavy` | 6 | 1 985 `stars` | Those of 1.3 to 2.0 Suns whose class is a subgiant. |
| `stars-heavy-giant` | 1 | 6 `stars-heavy` | Those with a body of M sin i under 13 Jupiters inside 2.5 AU that moves them by more than 20 m/s along the sight. |
| `stars-surveyed` | 916 | 1 702 `stars-prime` | Those of 0.2 to 5 Suns with no other star giving a hundredth of their light or more 0.02 to 3 arcseconds from them on the sky at 45.2 parsecs. |
| `stars-surveyed-weighed` | 2404.0 | 916 `stars-surveyed` | Those weighed each by their mass over 1.75 Suns to the power −0.85, as equation 7 of Nielsen and others (2019) weighs brown dwarfs by the mass of their star. |
| `stars-imaging` | 171 | 916 `stars-surveyed` | Those of 1.5 to 5 Suns. |
| `stars-m` | 540 | 1 702 `stars-prime` | Those of 0.1 to 0.64 Suns whose every other star leaves an orbit of 30 AU round them stable by Holman and Wiegert (1999) at a stretch of 0.5. |
| `stars-m-light` | 421 | 540 `stars-m` | Those of 0.41 Suns or less. |
| `stars-m-light-giant` | 0 | 421 `stars-m-light` | Those with a planet of 1 to 13 Jupiters inside 20 AU. |
| `stars-m-heavy` | 119 | 540 `stars-m` | Those of over 0.41 Suns. |
| `stars-m-heavy-giant` | 3 | 119 `stars-m-heavy` | Those with a planet of 1 to 13 Jupiters inside 20 AU. |
| `stars-low` | 1 016 | 1 702 `stars-prime` | Those of 0.088 to 0.71 Suns. |
| `stars-low-hot` | 2 | 1 016 `stars-low` | Those with a planet of 0.6 to 2 Jupiter radii on an orbit of 1 to 10 days. |
| `fgk` | 368 | 1 702 `stars-prime` | Those from 3900 to 7500 K with no other star giving three quarters of their light or more. |
| `hab` | 245 | 1 702 `stars-prime` | Those from 4800 to 6300 K. |
| `hab-alone` | 87 | 245 `hab` | Those with no other star. |
| `lenses` | 821 | 1 702 `stars-prime` | Those of 0.1 to 1.1 Suns with no body of 0.03 of their mass or more, or that they are 0.03 of, at a separation on the sky of 0.1 to 10 times 8.1 AU times their mass in Suns. |
| `planets` | 16 397 | 31 072 `bodies` | Bodies with iron, rock or ice in them under 13 Jupiters that circle a star, brown dwarf or remnant. |
| `imaged` | 0 | 16 397 `planets` | Planets of 5 to 13 Jupiters from 10 to 100 AU around a star in `stars-imaging`, each counted. |
| `dwarfs` | 18 | 31 072 `bodies` | Bodies of 13 to 80 Jupiters from 10 to 100 AU around a star in `stars-surveyed`, born as a star or in the disk, each counted. |
| `giants` | 297 | 31 072 `bodies` | Bodies but stars of 0.075 Suns or more around a star, brown dwarf or remnant, of M sin i from 30 to 6000 Earths. |
| `giants-stretch-0` | 232 | 297 `giants` | Those with a stretch from 0 to 0.1. |
| `giants-stretch-0.1` | 28 | 297 `giants` | Those with a stretch from 0.1 to 0.3. |
| `giants-stretch-0.3` | 14 | 297 `giants` | Those with a stretch from 0.3 to 0.5. |
| `giants-stretch-0.5` | 23 | 297 `giants` | Those with a stretch from 0.5 to 1. |
| `giants-sun` | 47 | 297 `giants` | Those that circle a star in `suns`. |
| `giants-sun-0.03` | 3 | 47 `giants-sun` | Those from 0.03 to 0.105 AU. |
| `giants-sun-0.1` | 16 | 47 `giants-sun` | Those from 0.105 to 0.37 AU. |
| `giants-sun-0.4` | 5 | 47 `giants-sun` | Those from 0.37 to 1.3 AU. |
| `giants-sun-1.3` | 6 | 47 `giants-sun` | Those from 1.3 to 4.6 AU. |
| `giants-sun-4.6` | 2 | 47 `giants-sun` | Those from 4.6 to 16 AU. |
| `giants-sun-16` | 4 | 47 `giants-sun` | Those from 16 to 30 AU. |
| `small-fgk` | 872 | 16 397 `planets` | Planets of 1 to 4 Earth radii on orbits of 0.5 to 128 days around a star in `fgk`. |
| `small-fgk-1-0.5` | 370 | 872 `small-fgk` | Those of 1 to 2 Earth radii on orbits of 0.5 to 8 days. |
| `small-fgk-1-8` | 168 | 872 `small-fgk` | Those of 1 to 2 Earth radii on orbits of 8 to 32 days. |
| `small-fgk-1-32` | 75 | 872 `small-fgk` | Those of 1 to 2 Earth radii on orbits of 32 to 128 days. |
| `small-fgk-2-0.5` | 35 | 872 `small-fgk` | Those of 2 to 4 Earth radii on orbits of 0.5 to 8 days. |
| `small-fgk-2-8` | 76 | 872 `small-fgk` | Those of 2 to 4 Earth radii on orbits of 8 to 32 days. |
| `small-fgk-2-32` | 148 | 872 `small-fgk` | Those of 2 to 4 Earth radii on orbits of 32 to 128 days. |
| `hab-zone` | 20 | 16 397 `planets` | Planets of 0.5 to 1.5 Earth radii around a star in `hab` whose light at their half-axis lies between the runaway greenhouse of an Earth and the maximum greenhouse of Kopparapu and others (2014). |
| `hab-zone-alone` | 8 | 20 `hab-zone` | Those whose star has no other star. |
| `lenses-cold` | 47 | 16 397 `planets` | Planets around a star in `lenses` of 5·10^-5 to 0.03 of its mass whose separation on the sky over 8.1 AU times its mass in Suns, the separation of Suzuki and others (2016), is from 0.3 to 5. |
| `pairs` | 2 414 | 16 397 `planets` | Planets of 1 Earth radius or more on orbits shorter than 100 days with another such planet next inside them around their star: each pair counted by its outer planet. |
| `pairs-hill-10` | 19 | 2 414 `pairs` | Those whose orbits lie under 10 mutual Hill radii apart. |
| `pairs-hill-20` | 974 | 2 414 `pairs` | Those whose orbits lie 10 to 20 mutual Hill radii apart. |
| `pairs-hill-wide` | 1 421 | 2 414 `pairs` | Those whose orbits lie 20 or more mutual Hill radii apart. |
| `pairs-like` | 1 457 | 2 414 `pairs` | Those whose outer planet is under 1.14 times as wide as the inner one. |
| `pairs-larger` | 1 446 | 2 414 `pairs` | Those whose outer planet is the larger. |
| `inner-many` | 3 302 | 16 397 `planets` | Planets of 1 Earth radius or more on orbits shorter than 100 days with another such planet around their star. |
| `inner-many-round` | 2 704 | 3 302 `inner-many` | Those with a stretch under 0.05. |
| `inner-many-stretched` | 174 | 3 302 `inner-many` | Those with a stretch of 0.1 or more. |
| `rocky` | 381 | 16 397 `planets` | Planets of 0.5 to 10 Earths under 2 Earth radii with no gas from the disk and under 0.05 of ice around a star in its prime of 4500 to 6500 K. |
| `rocky-poor` | 2 | 381 `rocky` | Those whose iron is under 0.25 of their iron and rock. |
| `rocky-rich` | 2 | 381 `rocky` | Those whose iron is of 0.40 or more of their iron and rock. |
| `rocky-below` | 0 | 381 `rocky` | Those whose iron share is under that of the solids of their cloud by more than 0.05 inside the sulfur line. |
| `rocky-own` | 377 | 381 `rocky` | Those whose iron share is within 0.05 of that of the solids of their cloud inside the sulfur line. |
| `rocky-above` | 4 | 381 `rocky` | Those whose iron share is over that of the solids of their cloud by 0.05 or more inside the sulfur line. |
| `young-3` | 36 | 1 985 `stars` | Stars of 0.13 Suns or more read at under 3 million years. |
| `young-3-gas` | 18 | 36 `young-3` | Those with a disk that holds gas and dust and reaches in to where dust is 900 K or hotter, the square of 1500 K over 900 K times the edge where it is 1500 K. |
| `young-10` | 29 | 1 985 `stars` | Stars of 0.85 Suns or more read at from 3 to 10 million years. |
| `young-10-gas` | 0 | 29 `young-10` | Those with a disk that holds gas and dust and reaches in to where dust is 900 K or hotter, the square of 1500 K over 900 K times the edge where it is 1500 K. |

S_bin: stars of 0.1 to 2 Suns in their prime, alone in their system or at least as heavy as each star of at least 0.075 Suns they circle or that circles them. A star hosts when a body under 13 Jupiters of at least 1 Earth goes round it inside its nearest companion in under 300 days.

| Mass (Suns) | Stars | Hosts |
| --- | ---: | ---: |
| 0.1 to 0.18 | 202 | 58 |
| 0.18 to 0.32 | 204 | 121 |
| 0.32 to 0.56 | 186 | 127 |
| 0.56 to 0.8 | 118 | 106 |
| 0.8 to 1 | 70 | 58 |
| 1 to 1.25 | 89 | 72 |
| 1.25 to 1.6 | 97 | 72 |
| 1.6 to 2 | 72 | 52 |

S_bin as Moe and Kratter (2021) define it: the share of hosts with a companion of at least 0.075 Suns in a range over that share of the stars of their masses, each bin of mass weighed by its hosts, with the Poisson error of the hosts. Within 32 AU the range is of the half-axis, as radial velocities find it; from 32 to 320 AU of the separation on the sky, as imaging finds it, and of companions in their prime only. Beside it the measured S_bin.

| Range (AU) | By | Stars with one | Hosts with one | Hosts with one if as the stars | S_bin | Measured |
| --- | --- | ---: | ---: | ---: | ---: | --- |
| 0 to 1 | half-axis | 60 | 0 | 43.05 | 0.00 ± 0.02 | 0, their model |
| 1 to 3.2 | half-axis | 46 | 7 | 30.97 | 0.23 ± 0.09 | under 0.07 |
| 3.2 to 10 | half-axis | 52 | 22 | 34.36 | 0.64 ± 0.14 | 0.14 (0.06 to 0.25) |
| 10 to 32 | half-axis | 51 | 23 | 34.23 | 0.67 ± 0.14 | 0.29 (0.19 to 0.48) |
| 32 to 100 | sky | 38 | 29 | 28.50 | 1.02 ± 0.19 | 0.62 (0.39 to 0.85) |
| 100 to 320 | sky | 32 | 27 | 24.26 | 1.11 ± 0.21 | 0.87 (0.65 to 1.09) |
