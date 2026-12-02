# Evidence for `../life.md`

Read when judging or re-fitting a rule of life. The rows of the living Earth stand in `CARD` of `packages/nature/solar/card.ts` beside those of [solar-system](solar-system.md), read and scored as there; `pnpm solar` writes the results to `docs/generated/solar.md`.

## The living Earth (E28 to E34)

- Each run lays the Earth of the card again with life planted 3800 million years ago (`LIFE_AGO`) and oxygenic from 3000 million (`OXYGENIC_AGO`; both set, chosen for play), as `../solar-system.md` says. Its rows check what that life makes; all are C. Ages are in billions of years ago.
- E28, methane at 3.0 and 2.7: 10^-4 to 10^-2 of the air (Krissansen-Totton and others 2018b, table 1); the same.
- E29, hydrogen at 2.7: under 10^-4 (Krissansen-Totton and others 2018b, table 1); under 10^-2 bar (Catling and Zahnle 2020).
- E30, carbon dioxide at 2.69 and 2.46: 0.003 to 0.015 and 0.05 to 0.15 bar from soils (Catling and Zahnle 2020, table 1); 0.001 to 1 bar, as E21 (chosen for play).
- E31, oxygen at 3.0 and 2.6: under 10^-5 of today's (Goldblatt and others 2006, supplementary figure 1; under 10^-6, Catling and Zahnle 2020); the same. The living Earth made at 3.0 holds 0.15 of today's oxygen at its onset in R0, 1.1·10^-7 to 0.45 over the runs; the past it keeps now, in longer steps, shows none over 10^-5 in any run, where E33 reads none (computed here). Its cause is not tested.
- E32, oxygen at 2.0 and 1.0: 10^-4 to 0.03 of the air (Krissansen-Totton and others 2018b, table 1); 10^-5 to 1 of today's (chosen for play).
- E33, when oxygen first rises over 10^-5 of today's, read on the past the living Earth keeps now: 2.43 (unchecked); 2.7 to 1.8 (chosen for play).
- E34, ground and sea at 3.5, 3.0 and 2.5, as E20: 273 to 313 K and open (unchecked); 268 to 325 K and open (chosen for play).

## The onset of oxygenic life (L6)

- The Earth's gap from life to oxygenic life, 0.2 to 1.9 billion years, centrally 0.5 to 1.3 (computed here from what follows): life by 3.8 billion years ago or earlier (Catling and Zahnle 2020), its last common ancestor about 4.2, 4.09 to 4.33 (Moody and others 2024).
- Oxygenic by 3.0 to 2.7 from the rocks (Catling and Zahnle 2020), by 2.954 from manganese oxidized (as Moody and others 2024 take it), stem Cyanobacteria 3.3 to 3.6 (Boden and others 2021), their total group 3.47 to 3.39 and crown 2.98 to 2.90, oxygenic at least 360 million years before the oxygen rose (Fournier and others 2021).
- In `life.test.ts`, "the rate of oxygenic life is drawn apart from the origin, by the prior of Kipping 2020": 0.13 of the drawn gaps are under 0.5 billion years and 0.27 under 1.3, so the central gap lies between their tenth and ninetieth percentiles, 0.37 and 139 billion years. The check is wide, as the Earth is one draw.

## What life makes (`biota.test.ts`, `redox.test.ts`)

On an Earth of 0.99 bar now under the Sun, its mantle the Earth's (`EARTH_REDOX`, `gases.md` G6):

- "each methane life makes takes four hydrogen": four for each methane and the buried share; what is given leaves by escape, oxygen and burial, with oxygen and without, to 10^-9. "1 to 10 Tmol a year of hydrogen": the methane life makes rises 2 to 8 times, a factor of two about the 4 of Ozaki and others (2018): 6.7, its share 10.5.
- "life without oxygen from 3.8 billion years ago": methane 10^-4 to 10^-2 of the air at the steps read 3.0 and 2.7 billion years ago (Krissansen-Totton and others 2018b, table 1; over 20 ppmv, Catling and Zahnle 2020), hydrogen under 10^-4 at 2.7 (the same): 1.0·10^-3 and 8.7·10^-4, 11 times its lifeless rock, from 15 and 13 Tmol a year of the gas that reduces, and no hydrogen where the lifeless one keeps 1.8·10^-3.
- "carbon is kept across": air, sea, crust, mantle, the store and methane to 10^-9 at every step; the store 8.7·10^19 mol 3 billion years ago, not compared with data. "the organic store grows": after life ends it falls as e^(−wt) to 10^-9.
- "oxygenic life from 3.0 billion years ago": oxygen under 10^-5 of now at the steps read 3.0 and 2.6 (Goldblatt and others 2006, supplementary figure 1; Catling and Zahnle 2020) and methane 10^-4 to 10^-2 at 2.7: none (before the onset), 7.7·10^-8 and 7.5·10^-4. "... oxidizes the air": oxygen first over 10^-5 of now between 2.7 and 1.8, and 10^-4 to 0.03 of the air at 2.0 and 1.0 (Krissansen-Totton and others 2018b, table 1): not met, a test to do.
- "an Earth whose organic store is settled": N now, w = β(N + r), r 1, 0.5 and 0.2 Tmol of oxygen a year: one balance under 10^-5 of now (5.6·10^-7), both (1.6·10^-6, 0.025), one over 5·10^-3 (0.063), their two states.
- "what oxygenic life makes and buries": r and w leave by burial, the hydrogen of methane that escapes and the oxygen kept, with no oxygen too, to 10^-9; carbon too.

In `redox.test.ts`, "weathering of the organic store": one oxygen for each carbon where oxygen pays, the gas that reduces where none, to 10^-9.
