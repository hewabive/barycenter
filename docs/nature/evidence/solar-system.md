# Evidence for `../solar-system.md`

The score card of the Solar System as the model makes it again: one line a row, with its id, what is observed, its value and source, the tolerance it is scored by and its status. `CARD` in `solar/card.ts` of `packages/nature` holds the same rows, and `pnpm solar` scores them into `docs/generated/solar.md`, where the results stand.

## How to read it

- Status: CS, a check whose value set or chose a number of the model, so a pass is a regression and never evidence; C, a check seen in the pages of nature but not set on; H, held out, never compared and written only by `pnpm solar --sealed` to a file no agent opens; R, recorded and not scored; N, not represented, with its reason.
- A row passes in a run when each of its parts lies inside its tolerance; a joint row is one of several parts. It is held when it passes in 6 to 8 of the runs R0 to R7, fragile in 2 to 5 and failed in 0 or 1. The run `tuned` is shown beside them and never counted.
- Tolerances are wide, as a young model asks (chosen for play), and taken from the notes the card was drawn up in. A value marked unchecked was not read from a published work.
- Bodies are read at 4567 million years, each laid alone by `remadeOf` in `remade.ts`; moons ride their given orbits, as they are not made yet, and see the Sun at the distance of their planet.

## Earth

- E1, the mean ground: 288 K (unchecked); 278 to 298 K (chosen for play); CS, as the gain of water is set on it.
- E2, the nitrogen of a lifeless Earth: 0.78 bar, the 4·10^18 kg in the air with life (Johnson and Goldblatt 2015); 0.3 to 2 bar (chosen for play); C.
- E3, carbon dioxide before industry: 278 parts in a million (unchecked); 30 to 3000 (chosen for play); CS, as the carbon of the Earth is set on it.
- E23, the oxygen of a lifeless Earth: under a millionth of the present level before 2.4 billion years ago (unchecked); under 10^-6 bar (chosen for play); C.

## Moon, Mercury and the moons of Galileo

- M2, the air of the Moon: none (unchecked); under 10^-9 bar (chosen for play); CS.
- H3, the air of Mercury: none (unchecked); under 10^-6 bar (chosen for play); CS.
- J11, the air of Io, Europa, Ganymede and Callisto: none (unchecked); each under 10^-6 bar (chosen for play); CS.

## Venus

- V1, its carbon dioxide: 92 to 93 bar (unchecked); 30 to 300 bar (chosen for play); CS.
- V2, its mean ground: 737 K (unchecked); 650 to 850 K (chosen for play); CS.
- V3, its nitrogen: 1.1·10^19 kg, about 3.2 bar (Johnson and Goldblatt 2015); 1 to 8 bar (chosen for play); C.
- V4, its oxygen: under 3 parts in a million (unchecked); under 1 bar (chosen for play); C; the model makes too much, issue #47.
- V5, its steam: 30 parts in a million (unchecked); under 0.05 bar (chosen for play); C.

## Mars

- A1, its air: 6.1 mbar (unchecked); 1 to 100 mbar (chosen for play); CS.
- A2, its nitrogen: 2.7 percent of it, 0.17 mbar (unchecked); 0.005 to 5 mbar (chosen for play); C.
- A3, its mean ground: 210 to 215 K (unchecked); 200 to 230 K (chosen for play); CS.

## Titan, Triton and Pluto

- S5, the air and ground of Titan: 1.467 bar and 93.7 K (unchecked); 0.5 to 4 bar and 85 to 105 K (chosen for play); CS, as its methane is set against the share Niemann and others (2010) measure and the gain of methane against Titan.
- T1, the air of Triton: 1.41 Pa (Marques Oliveira and others 2022); 0.2 to 10 Pa (chosen for play); C.
- P1, the air of Pluto: 1.1 Pa (Bertrand and others 2018); 0.05 to 20 Pa (chosen for play); C. The model reads its year at its mean distance.

## Joint

- X2, the order by air: Venus, Titan, the Earth, Mars, and none on Mercury and the Moon, from V1, S5, A1, H3, M2 and the 1.01 bar of the Earth (unchecked); each over the next, the last two under 10^-6 bar (chosen for play); C.
