# Carbon of a frozen sea

Owns: the carbon of a sea frozen over and that of the air above it, kept apart; what the open water left in the ice passes; where the gas of rock goes meanwhile.
Not here: air and sea with open water, and a sea frozen through, [carbon](carbon.md) C8; the balance of a step C9; when ice opens and closes [sea](sea.md); frost and clathrate [frost](frost.md); what vents ask of the sea [life](life.md) L1.
Code: `packages/nature/src/iced.ts`, `shaped.ts` (`carbonAt`), `carbon.ts` (`Hoard`), `physics.ts` (`fledApart`), `probe.ts` (`Dimmed`).
Tests: `packages/nature/test/carbon.test.ts`, `carbon-rest.test.ts`, `life.test.ts`.

## Rules

### Two stores (`partedOf`, `sharedOf`)

- In a step that starts with its sea frozen over, and not through, the carbon of the sea and that of the air, its frost and its dry ground are two stores, each carried from the step before. With open water they are one, shared by C8, and so they are in a step that turns between the two, while light takes little beside what the opening passes ([glacials](glacials.md) U1).
- A step in which an open sea freezes over ends twice (`locate`): at the last moment found with the sea still open, so the way there is walked under an open sea, and at the first with it frozen. The two lie so near that light and rock take at most a tenth (`SEALING_LOSES`) of its carbon between them, by their pace on the way, where the search gets that far in three rounds (`SEALING_ROUNDS`; both chosen: numerical settings). So the ice seals what the sea held as it closed.
- Gas passes between them only where water lies open: 16 mol a year through each square meter for each 28.4 Pa (`EXCHANGED_EARTH`), the Earth's air before industry, by which the gas the sea stands for exceeds the gas in the air (Le Hir and others 2008b, equation 1). A sea stands for the gas C8 leaves over one that holds as much at freezing.
- Water lies open over 6·10^-5 (`OPENING`) of the ground, 30,000 km² on the Earth, the same share on every body. It is chosen for play above a published least: over 3000 km² air and sea come to balance within millions of years, over 30,000 where wind stirs the water ten times less, and under 10 they stand apart (Le Hir and others 2008b, their figures 1 and 2 and appendix). How long the glaciations of the Earth lasted does not tell it (below), and nothing sets an upper end.
- The air over the opening holds no more gas than the coldest ground of the last step leaves over frost. So frost draws on the sea, and no faster than the opening lets it.
- What passes in a step is reckoned at the pressures the step ends with, exactly. Over a very wide opening it leaves the two as C8 shares them. Within the step the light meets the air as gas comes to it, from rock and through the opening, evenly over the step (`shutWithin`; `air-escape.md` A3).
- The step after one in which the ice opens shares the sum by C8 again. A sea that melts back under its ice starts with no carbon, as one frozen through holds none (C8).

### The gas of rock (`sunkenOf`)

- Gas goes where it comes out. What the mantle gives goes into the sea over the share of the ground the sea covers, and so does what buried crust gives under a still lid. What the methane of the air burns to stays in the air.
- Arcs, continents and shelves give theirs to the air while a body has the Earth's share of land above its sea or more, all to the sea where none has land, and in a straight line between (chosen for play).
- So the Earth of now would send 0.23 of its gas into its sea (computed here). Le Hir and others (2008a) have 1.6·10^12 mol a year from ridges beside 7.15 from volcanoes in air, 0.18, and Plank and Manning (2019) 16 of 79 Mt of carbon, 0.20.

### What takes it

- Space and frost take from the air. Space takes no more than the air holds and the opening passes in the step (`fleeableOf`). What the balance of a step (C9) leaves open is small beside the sea and may not be beside the air. So it falls on what stays and what is drawn, in their ratio (`drawnBeside`), and what space takes is read once more beside that draw.
- What space takes in a step and what rock draws in it hang on each other. The more space has taken, the more of the carbon left lies in the sea, where rock draws on it, and the less is there for space. So one share alone agrees with itself (`sharedWith`).
- It is found to 10^-4 of the carbon (`PARTED_AGREE`; chosen for play) by plain rounds while they close in and by halving where they do not. What space takes can jump there, as its walk (`air-escape.md` A3) ends a part sooner: then the share is taken at the jump and counts as not found (`fled-share` in `solve.ts`).
- Weathering, limestone (`weathering.md` C7) and what life buries take from the sea, and the vents read the pH of its own carbon ([seawater](seawater.md)). Floor and vents lie in the sea and not under the sky, so both read it under no air at all as under the thinnest.
- Land that lies bare beside a frozen sea reads and takes the sea's carbon too (chosen for play). Snow covers nearly all of it: it takes under a twentieth of what the sea floor does (computed here).

## How close is close enough

In `carbon.test.ts`, by the start of its test's name: "a sea frozen over and its air": every mole kept to 10^-9. "a sea frozen over shares": over a very wide opening as C8 to 10^-5. "the Earth's sea takes": 0.15 to 0.3 of its rock's gas, round the two published shares. "space takes from a sea": all it may take, to a hundredth. "light that takes all the air": under 10^-9 of the carbon is left aloft. "space meets the gas": one step and 200 lose alike to 6 percent (chosen for play).

In `carbon-rest.test.ts`, "nine small cold worlds whose frozen sea shares": the middle one keeps the carbon of its rock at detail 2 and 4 within an eighth of detail 8 (chosen for play). Each of them keeps 0.88 to 1.04 of it, and three under a hundredth more light 0.98 to 1.06 (computed here).

One store of carbon for air and sea ([glacials](glacials.md) U1) tells the air too thick by what light takes over what rock gives the air, as a share of what the opening passes at that pressure (derived here).

Beside the tolerance on that, light takes 3 to 7 times what the opening passes on one of those worlds. Bodies that turn gain gas there, but for the first step of 0.3 Earths at 0.52 AU of 0.7 Suns that turns, which loses 0.1. A third of the tolerance changes nothing on the first. On the second it cuts that step in two at detail 1 and moves the warm share after it by 0.012 at most and the period by 4 percent, and nothing at 2 (computed here).

In `life.test.ts`, "rock gives an Earth held frozen over": its star dimmed to 0.6 at 3.9 billion years, its air gathers from rock, beside what its sea takes, the 0.1 bar of carbon dioxide that ends a snowball under dust at the latest (Abbot and Pierrehumbert 2010) no sooner than 3 million years after it froze, and the 0.29 that ends a clean one (Le Hir and others 2008b) no later than 58. The shorter glaciation is dated at 3.0 to 15.2 million years, the longer at 57.0 to 59.0 (Hoffman and others 2017, table 1).

It takes some 7 to 9 and 16 to 17 million years, with a tenth of the open water, with it and with 17 times it, 500,000 km² (computed here). That Earth opens before both, which "stays frozen as long as the shorter glaciation" holds as a todo. "a frozen sea under no air at all": wherever such a sea holds carbon it stands for more than 1 Pa.

## Known wrong

- The gas of its rock does not meet the 58 million years of the longer glaciation. Held under ice by a dimmer star, that Earth gathers the 0.29 bar of carbon dioxide that ends a clean snowball in some 17 (above).
- No work read says what keeps water open on bodies far colder than the Earth, or on small ones. By the rule their ice always lets some gas through.
- Whether a sea that melts at its floor would freeze through again is asked with the gas that passes into it over the whole step. In a long step that gas thins the air enough to say yes, so the sea stays frozen and its plates still for up to 12 million years more in steps of 14 million than in steps of 2, on a dry world of 0.9 Earths. At 0.9 billion years its crust then holds 1 percent less carbon (computed here).
- Over a sea that freezes while its body still grows a long step leaves too much carbon dioxide in the air: on 2 Earths with 0.003 of water under 0.49 of the Earth's light a third more at detail 1 than at 8 at 40 million years and 2.3 percent more at 75, the whole air within 0.3 percent at both (computed here). Part of it is that dry ground holds gas by its warmth and its spread at the step before ([frost](frost.md)), so what a step frees of it comes out in the next.
- What lies as clathrate under the ice is in neither store. It may be up to 1.7 mol of carbon for each kilogram of water, over a sea that holds none, and vents read none of it (computed here).
- The sea is one, mixed at once from its floor to the opening. Le Hir and others (2008b) mix theirs a hundred times slower than now.
- A step whose sea, reckoned from the step's start, freezes over, is open at a later moment and freezes again has its freezing dated at whichever of them its search meets. Where the last turn fell in the first sixteenth of a search, the next asks the end of its own first sixteenth first and dates a turn found there, even where a later one follows; else it dates the one its halves meet. On a world of 0.58 Earths that was the second, half of its step of 1.6·10^8 years after the first.
