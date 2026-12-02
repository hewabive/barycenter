Made by `pnpm census` from `packages/nature/src` 873498095649dfa6, by the rows of `packages/nature/census` 1b51bc4a875ccd32: 1500 systems of the set first (seeds 1 and up).

| Row | Number | Of | What is counted |
| --- | ---: | ---: | --- |
| `systems` | 1 500 |  | Systems made, each read at its own age. |
| `systems-sea` | 156 | 1 500 `systems` | Systems that hold a body counted in `sea`. |
| `bodies` | 24 559 |  | Bodies of those systems, stars, brown dwarfs and remnants among them. |
| `gas` | 2 866 | 24 559 `bodies` | Bodies with iron, rock or ice in them whose gas from the disk presses on what lies under it with 1000 bar or more: gas giants, ice giants and gas dwarfs, hot or not. |
| `solid` | 19 536 | 24 559 `bodies` | Bodies with iron, rock or ice in them that are not in `gas`: planets, moons and lumps. |
| `moons` | 11 571 | 19 536 `solid` | Solid bodies that circle a body with iron, rock or ice in it. |
| `sea` | 165 | 19 536 `solid` | Solid bodies with open water now: those whose class is ocean, sea, eyeball or living world. |
| `ocean` | 129 | 165 `sea` | Those whose class is ocean world. |
| `eyeball` | 15 | 165 `sea` | Those whose class is eyeball world. |
| `sea-m` | 81 | 165 `sea` | Bodies in `sea` that go round a star, brown dwarf or remnant under 3900 K, themselves or with their planet. |
| `sea-k` | 18 | 165 `sea` | Bodies in `sea` that go round a star, brown dwarf or remnant from 3900 to 5300 K, themselves or with their planet. |
| `sea-g` | 12 | 165 `sea` | Bodies in `sea` that go round a star, brown dwarf or remnant from 5300 to 6000 K, themselves or with their planet. |
| `sea-f` | 29 | 165 `sea` | Bodies in `sea` that go round a star, brown dwarf or remnant from 6000 to 7500 K, themselves or with their planet. |
| `sea-hotter` | 25 | 165 `sea` | Bodies in `sea` that go round a star, brown dwarf or remnant of 7500 K or more, themselves or with their planet. |
| `frozen-sea` | 8 | 19 536 `solid` | Solid bodies whose class is frozen sea world. |
| `snowball` | 245 | 19 536 `solid` | Solid bodies whose class is snowball world. |
| `steam` | 637 | 19 536 `solid` | Solid bodies whose class is steam world, steam body or steam lump. |
| `steam-m` | 125 | 637 `steam` | Bodies in `steam` that go round a star, brown dwarf or remnant under 3900 K, themselves or with their planet. |
| `steam-k` | 66 | 637 `steam` | Bodies in `steam` that go round a star, brown dwarf or remnant from 3900 to 5300 K, themselves or with their planet. |
| `steam-g` | 27 | 637 `steam` | Bodies in `steam` that go round a star, brown dwarf or remnant from 5300 to 6000 K, themselves or with their planet. |
| `steam-f` | 145 | 637 `steam` | Bodies in `steam` that go round a star, brown dwarf or remnant from 6000 to 7500 K, themselves or with their planet. |
| `steam-hotter` | 274 | 637 `steam` | Bodies in `steam` that go round a star, brown dwarf or remnant of 7500 K or more, themselves or with their planet. |
| `steam-bar` | 609 | 637 `steam` | Bodies in `steam` under more than 1 bar of air. |
| `steam-mantle` | 174 | 609 `steam-bar` | Those within 1 K of the ground over a mantle of 2000 K (`rockHeatAt`) at the pressure of their air or of their steam alone. |
| `steam-unwalked` | 34 | 609 `steam-bar` | Those whose climate is not followed through a past. |
| `veiled` | 456 | 19 536 `solid` | Solid bodies whose class is veiled world. |
| `lava` | 85 | 19 536 `solid` | Solid bodies whose class is lava world, lava body or lava lump. |
| `ice` | 10 562 | 19 536 `solid` | Solid bodies whose class is ice world, ice body or ice lump. |
| `desert` | 546 | 19 536 `solid` | Solid bodies whose class is desert world, desert body or desert lump. |
| `barren` | 6 832 | 19 536 `solid` | Solid bodies whose class is barren world, barren body or barren lump. |
| `molten-some` | 686 | 19 536 `solid` | Solid bodies with some of their ground molten (`moltenOf` over 0). |
| `molten-half` | 528 | 19 536 `solid` | Solid bodies with half of their ground molten or more. |
| `oxygen-0.2` | 285 | 19 536 `solid` | Solid bodies under more than 0.2 bar of oxygen. |
| `oxygen-1` | 274 | 19 536 `solid` | Solid bodies under more than 1 bar of oxygen. |
| `oxygen-10` | 248 | 19 536 `solid` | Solid bodies under more than 10 bar of oxygen. |
| `oxygen-100` | 192 | 19 536 `solid` | Solid bodies under more than 100 bar of oxygen. |
| `oxygen-1000` | 118 | 19 536 `solid` | Solid bodies under more than 1000 bar of oxygen. |
| `oxygen-10000` | 42 | 19 536 `solid` | Solid bodies under more than 10000 bar of oxygen. |
| `oxygen-0.2-sea` | 3 | 285 `oxygen-0.2` | Those that are in `sea`. |
| `dioxide-0.1` | 1 445 | 19 536 `solid` | Solid bodies under more than 0.1 bar of carbon dioxide. |
| `thin` | 16 181 | 19 536 `solid` | Solid bodies under less than 10 mbar of air. |
| `thin-100m` | 9 375 | 16 181 `thin` | Those with more than 100 m of water outside their rock, laid over them as ice of 917 kg/m³. |
| `thin-100m-iced` | 9 231 | 9 375 `thin-100m` | Those of them with ice over 0.95 of their face or more. |
| `thin-100m-warm` | 6 | 9 375 `thin-100m` | Those of them whose warmest band is over 273.15 K in the mean of the year. |
| `thin-1km` | 9 300 | 16 181 `thin` | Those with more than 1 km of water outside their rock, laid over them as ice of 917 kg/m³. |
| `thin-1km-iced` | 9 215 | 9 300 `thin-1km` | Those of them with ice over 0.95 of their face or more. |
| `thin-1km-warm` | 2 | 9 300 `thin-1km` | Those of them whose warmest band is over 273.15 K in the mean of the year. |
| `thin-10km` | 8 384 | 16 181 `thin` | Those with more than 10 km of water outside their rock, laid over them as ice of 917 kg/m³. |
| `thin-10km-iced` | 8 370 | 8 384 `thin-10km` | Those of them with ice over 0.95 of their face or more. |
| `thin-10km-warm` | 0 | 8 384 `thin-10km` | Those of them whose warmest band is over 273.15 K in the mean of the year. |
| `walked` | 4 836 | 19 536 `solid` | Solid bodies whose climate is followed through a past of one step or more; that of the others is found at the age read alone. |
| `zone` | 227 | 19 536 `solid` | Solid bodies of 0.1 to 10 Earths with 10^-5 of their mass or more as water outside their rock, between the runaway greenhouse for their mass and the maximum greenhouse of Kopparapu and others (2014) of a star on the main sequence of 2600 to 7200 K. |
| `zone-open` | 91 | 227 `zone` | Those with 10 mbar of air or more and open water, below 330 K. |
| `zone-hot` | 37 | 227 `zone` | Those with 10 mbar of air or more at 330 K or more. |
| `zone-cycling` | 9 | 227 `zone` | Those with 10 mbar of air or more and no open water, below 330 K, whose last step of the past takes turns between frozen and open. |
| `zone-frozen` | 57 | 227 `zone` | Those with 10 mbar of air or more and no open water, below 330 K, that do not cycle. |
| `zone-thin` | 33 | 227 `zone` | Those under less than 10 mbar of air. |
| `braked` | 3 354 | 19 536 `solid` | Solid bodies that circle a star, brown dwarf or remnant and whose spin it has braked to a whole or half number of turns an orbit. |
| `braked-1` | 2 996 | 3 354 `braked` | Those that turn once an orbit. |
| `braked-3:2` | 275 | 3 354 `braked` | Those that turn three times in two orbits. |
