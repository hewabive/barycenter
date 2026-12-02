Made by `pnpm census` from `packages/nature/src` 459d103eb728b21f, by the rows of `packages/nature/census` 07d7409a261d8045: 1500 systems of the set first (seeds 1 and up).

| Row | Number | Of | What is counted |
| --- | ---: | ---: | --- |
| `systems` | 1 500 |  | Systems made, each read at its own age. |
| `systems-sea` | 144 | 1 500 `systems` | Systems that hold a body counted in `sea`. |
| `bodies` | 24 559 |  | Bodies of those systems, stars, brown dwarfs and remnants among them. |
| `gas` | 2 866 | 24 559 `bodies` | Bodies with iron, rock or ice in them whose gas from the disk presses on what lies under it with 1000 bar or more: gas giants, ice giants and gas dwarfs, hot or not. |
| `solid` | 19 536 | 24 559 `bodies` | Bodies with iron, rock or ice in them that are not in `gas`: planets, moons and lumps. |
| `moons` | 11 571 | 19 536 `solid` | Solid bodies that circle a body with iron, rock or ice in it. |
| `sea` | 154 | 19 536 `solid` | Solid bodies with open water now: those whose class is ocean, sea, eyeball or living world. |
| `ocean` | 119 | 154 `sea` | Those whose class is ocean world. |
| `eyeball` | 9 | 154 `sea` | Those whose class is eyeball world. |
| `sea-m` | 62 | 154 `sea` | Bodies in `sea` that go round a star, brown dwarf or remnant under 3900 K, themselves or with their planet. |
| `sea-k` | 20 | 154 `sea` | Bodies in `sea` that go round a star, brown dwarf or remnant from 3900 to 5300 K, themselves or with their planet. |
| `sea-g` | 13 | 154 `sea` | Bodies in `sea` that go round a star, brown dwarf or remnant from 5300 to 6000 K, themselves or with their planet. |
| `sea-f` | 29 | 154 `sea` | Bodies in `sea` that go round a star, brown dwarf or remnant from 6000 to 7500 K, themselves or with their planet. |
| `sea-hotter` | 30 | 154 `sea` | Bodies in `sea` that go round a star, brown dwarf or remnant of 7500 K or more, themselves or with their planet. |
| `frozen-sea` | 10 | 19 536 `solid` | Solid bodies whose class is frozen sea world. |
| `snowball` | 215 | 19 536 `solid` | Solid bodies whose class is snowball world. |
| `steam` | 637 | 19 536 `solid` | Solid bodies whose class is steam world, steam body or steam lump. |
| `steam-m` | 125 | 637 `steam` | Bodies in `steam` that go round a star, brown dwarf or remnant under 3900 K, themselves or with their planet. |
| `steam-k` | 66 | 637 `steam` | Bodies in `steam` that go round a star, brown dwarf or remnant from 3900 to 5300 K, themselves or with their planet. |
| `steam-g` | 27 | 637 `steam` | Bodies in `steam` that go round a star, brown dwarf or remnant from 5300 to 6000 K, themselves or with their planet. |
| `steam-f` | 145 | 637 `steam` | Bodies in `steam` that go round a star, brown dwarf or remnant from 6000 to 7500 K, themselves or with their planet. |
| `steam-hotter` | 274 | 637 `steam` | Bodies in `steam` that go round a star, brown dwarf or remnant of 7500 K or more, themselves or with their planet. |
| `steam-bar` | 609 | 637 `steam` | Bodies in `steam` under more than 1 bar of air. |
| `steam-mantle` | 174 | 609 `steam-bar` | Those within 1 K of the ground over a mantle of 2000 K (`rockHeatAt`) at the pressure of their air or of their steam alone. |
| `steam-unwalked` | 34 | 609 `steam-bar` | Those whose climate is not followed through a past. |
| `veiled` | 450 | 19 536 `solid` | Solid bodies whose class is veiled world. |
| `lava` | 84 | 19 536 `solid` | Solid bodies whose class is lava world, lava body or lava lump. |
| `ice` | 10 602 | 19 536 `solid` | Solid bodies whose class is ice world, ice body or ice lump. |
| `desert` | 544 | 19 536 `solid` | Solid bodies whose class is desert world, desert body or desert lump. |
| `barren` | 6 840 | 19 536 `solid` | Solid bodies whose class is barren world, barren body or barren lump. |
| `molten-some` | 683 | 19 536 `solid` | Solid bodies with some of their ground molten (`moltenOf` over 0). |
| `molten-half` | 529 | 19 536 `solid` | Solid bodies with half of their ground molten or more. |
| `oxygen-0.2` | 279 | 19 536 `solid` | Solid bodies under more than 0.2 bar of oxygen. |
| `oxygen-1` | 267 | 19 536 `solid` | Solid bodies under more than 1 bar of oxygen. |
| `oxygen-10` | 242 | 19 536 `solid` | Solid bodies under more than 10 bar of oxygen. |
| `oxygen-100` | 190 | 19 536 `solid` | Solid bodies under more than 100 bar of oxygen. |
| `oxygen-1000` | 117 | 19 536 `solid` | Solid bodies under more than 1000 bar of oxygen. |
| `oxygen-10000` | 42 | 19 536 `solid` | Solid bodies under more than 10000 bar of oxygen. |
| `oxygen-0.2-sea` | 5 | 279 `oxygen-0.2` | Those that are in `sea`. |
| `methane-1` | 1 136 | 19 536 `solid` | Solid bodies whose rock gave gas that reduces, holding more than 1 in a million of methane by mole, from their rock and the life in it. |
| `methane-10` | 887 | 19 536 `solid` | Solid bodies whose rock gave gas that reduces, holding more than 10 in a million of methane by mole, from their rock and the life in it. |
| `dioxide-0.1` | 1 430 | 19 536 `solid` | Solid bodies under more than 0.1 bar of carbon dioxide. |
| `thin` | 16 227 | 19 536 `solid` | Solid bodies under less than 10 mbar of air. |
| `thin-100m` | 9 422 | 16 227 `thin` | Those with more than 100 m of water outside their rock, laid over them as ice of 917 kg/m³. |
| `thin-100m-iced` | 9 272 | 9 422 `thin-100m` | Those of them with ice over 0.95 of their face or more. |
| `thin-100m-warm` | 8 | 9 422 `thin-100m` | Those of them whose warmest band is over 273.15 K in the mean of the year. |
| `thin-1km` | 9 344 | 16 227 `thin` | Those with more than 1 km of water outside their rock, laid over them as ice of 917 kg/m³. |
| `thin-1km-iced` | 9 254 | 9 344 `thin-1km` | Those of them with ice over 0.95 of their face or more. |
| `thin-1km-warm` | 4 | 9 344 `thin-1km` | Those of them whose warmest band is over 273.15 K in the mean of the year. |
| `thin-10km` | 8 413 | 16 227 `thin` | Those with more than 10 km of water outside their rock, laid over them as ice of 917 kg/m³. |
| `thin-10km-iced` | 8 399 | 8 413 `thin-10km` | Those of them with ice over 0.95 of their face or more. |
| `thin-10km-warm` | 0 | 8 413 `thin-10km` | Those of them whose warmest band is over 273.15 K in the mean of the year. |
| `walked` | 4 836 | 19 536 `solid` | Solid bodies whose climate is followed through a past of one step or more; that of the others is found at the age read alone. |
| `zone` | 225 | 19 536 `solid` | Solid bodies of 0.1 to 10 Earths with 10^-5 of their mass or more as water outside their rock, between the runaway greenhouse for their mass and the maximum greenhouse of Kopparapu and others (2014) of a star on the main sequence of 2600 to 7200 K. |
| `zone-open` | 81 | 225 `zone` | Those with 10 mbar of air or more and open water, below 330 K. |
| `zone-hot` | 36 | 225 `zone` | Those with 10 mbar of air or more at 330 K or more. |
| `zone-cycling` | 10 | 225 `zone` | Those with 10 mbar of air or more and no open water, below 330 K, whose last step of the past takes turns between frozen and open. |
| `zone-frozen` | 50 | 225 `zone` | Those with 10 mbar of air or more and no open water, below 330 K, that do not cycle. |
| `zone-thin` | 48 | 225 `zone` | Those under less than 10 mbar of air. |
| `braked` | 3 354 | 19 536 `solid` | Solid bodies that circle a star, brown dwarf or remnant and whose spin it has braked to a whole or half number of turns an orbit. |
| `braked-1` | 2 996 | 3 354 `braked` | Those that turn once an orbit. |
| `braked-3:2` | 275 | 3 354 `braked` | Those that turn three times in two orbits. |
| `living` | 97 | 19 536 `solid` | Solid bodies alive at their age. |
| `living-m` | 39 | 97 `living` | Bodies in `living` that go round a star, brown dwarf or remnant under 3900 K, themselves or with their planet. |
| `living-k` | 20 | 97 `living` | Bodies in `living` that go round a star, brown dwarf or remnant from 3900 to 5300 K, themselves or with their planet. |
| `living-g` | 8 | 97 `living` | Bodies in `living` that go round a star, brown dwarf or remnant from 5300 to 6000 K, themselves or with their planet. |
| `living-f` | 15 | 97 `living` | Bodies in `living` that go round a star, brown dwarf or remnant from 6000 to 7500 K, themselves or with their planet. |
| `living-hotter` | 15 | 97 `living` | Bodies in `living` that go round a star, brown dwarf or remnant of 7500 K or more, themselves or with their planet. |
| `living-methane-10` | 91 | 97 `living` | Those holding more than 10 in a million of methane by mole. |
| `living-methane-100` | 71 | 97 `living` | Those holding more than 100 in a million of methane by mole, the least of the Archean. |
| `living-haze-due` | 11 | 97 `living` | Those whose methane is at least a tenth of their carbon dioxide by mole, where haze would form; haze is not made. |
| `living-oxygen` | 5 | 97 `living` | Those whose oxygen is over 10^-5 of the Earth's now, 0.2095 by mole, from life or not. |
| `living-oxygenic` | 56 | 97 `living` | Those whose life makes oxygen at their age. |
| `living-oxygenic-risen` | 5 | 56 `living-oxygenic` | Those whose oxygen is over 10^-5 of the Earth's now. |
| `living-ever` | 169 | 19 536 `solid` | Solid bodies in which life began at least once. |
| `living-again` | 4 | 169 `living-ever` | Those in which it began again after an end. |
| `living-ended-dry` | 30 | 169 `living-ever` | Those not alive at their age whose life last ended as their sea dried away. |
| `living-ended-hot` | 42 | 169 `living-ever` | Those not alive at their age whose life last ended as their coldest band passed 395 K. |
| `habitable-lifeless` | 39 | 19 536 `solid` | Solid bodies with a billion years or more of open water under 395 K in which life never began. |
