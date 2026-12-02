Made by `pnpm solar` from `packages/nature/src/solar.ts` 823e2efc70a48fa8 and `packages/nature/solar/card.ts` 8fc4d47e9bb00527: runs R0 to R7 scored, `tuned` beside them and never counted; moons ride given orbits.

| Row | Observable | Status | Runs inside | Score | `tuned` |
| --- | --- | --- | ---: | --- | --- |
| E1 | mean ground of the Earth | CS | 1 of 8 | set | passes |
| E2 | nitrogen of a lifeless Earth | C | 1 of 8 | fails | passes |
| E3 | carbon dioxide of the Earth before industry | CS | 7 of 8 | set | passes |
| E23 | oxygen of a lifeless Earth | C | 8 of 8 | held | passes |
| M2 | air of the Moon | CS | 8 of 8 | set | passes |
| V1 | carbon dioxide of Venus | CS | 3 of 8 | set | fails |
| V2 | mean ground of Venus | CS | 7 of 8 | set | passes |
| V3 | nitrogen of Venus | C | 8 of 8 | held | passes |
| V4 | oxygen of Venus | C | 3 of 8 | fragile | fails |
| V5 | steam of Venus | C | 8 of 8 | held | passes |
| A1 | air of Mars | CS | 8 of 8 | set | passes |
| A2 | nitrogen of Mars | C | 8 of 8 | held | passes |
| A3 | mean ground of Mars | CS | 8 of 8 | set | passes |
| H3 | air of Mercury | CS | 8 of 8 | set | passes |
| J11 | air of the four moons of Galileo | CS | 0 of 8 | set | fails |
| S5 | air and ground of Titan | CS | 0 of 8 | set | fails |
| T1 | air of Triton | C | 0 of 8 | fails | fails |
| P1 | air of Pluto | C | 0 of 8 | fails | fails |
| X2 | order by air: Venus, Titan, the Earth, Mars, then Mercury and the Moon with none | C | 0 of 8 | fails | fails |

| Row | Body | Measure | Bounds | R0 | R0 to R7 | `tuned` |
| --- | --- | --- | --- | ---: | ---: | ---: |
| E1 | Earth | ground | 278 to 298 K | 304 | 289 to 324 | 288 |
| E2 | Earth | nitrogen | 0.3 to 2 bar | 3.69 | 1.36 to 6.81 | 0.846 |
| E3 | Earth | carbon dioxide | 30 to 3000 ppm | 474 | 177 to 5310 | 573 |
| E23 | Earth | oxygen | at most 1.00e-6 bar | 0 | 0 | 0 |
| M2 | Moon | air | at most 1.00e-9 bar | 0 | 0 | 0 |
| V1 | Venus | carbon dioxide | 30 to 300 bar | 328 | 40.8 to 1820 | 328 |
| V2 | Venus | ground | 650 to 850 K | 742 | 602 to 806 | 742 |
| V3 | Venus | nitrogen | 1 to 8 bar | 3.09 | 2.64 to 5.75 | 3.09 |
| V4 | Venus | oxygen | at most 1 bar | 268 | 0 to 438 | 268 |
| V5 | Venus | water | at most 0.05 bar | 5.96e-10 | 3.83e-11 to 2.16e-9 | 5.96e-10 |
| A1 | Mars | air | 1 to 100 mbar | 9.99 | 9.89 to 10 | 9.99 |
| A2 | Mars | nitrogen | 0.005 to 5 mbar | 0.0394 | 0.0094 to 0.516 | 0.0394 |
| A3 | Mars | ground | 200 to 230 K | 217 | 217 to 217 | 217 |
| H3 | Mercury | air | at most 1.00e-6 bar | 0 | 0 | 0 |
| J11 | Io | air | at most 1.00e-6 bar | 0 | 0 | 0 |
| J11 | Europa | air | at most 1.00e-6 bar | 0 | 0 | 0 |
| J11 | Ganymede | air | at most 1.00e-6 bar | 0.0108 | 0.0108 | 0.0108 |
| J11 | Callisto | air | at most 1.00e-6 bar | 0 | 0 | 0 |
| S5 | Titan | air | 0.5 to 4 bar | 0 | 0 | 0 |
| S5 | Titan | ground | 85 to 105 K | 73.8 | 73.8 | 73.8 |
| T1 | Triton | air | 0.2 to 10 Pa | 0 | 0 | 0 |
| P1 | Pluto | air | 0.05 to 20 Pa | 0 | 0 | 0 |
| X2 | Venus over Titan | air | 1 times or more | 6.00e+8 | 4.39e+7 to 2.26e+9 | 6.00e+8 |
| X2 | Titan over Earth | air | 1 times or more | 0 | 0 | 0 |
| X2 | Earth over Mars | air | 1 times or more | 372 | 138 to 693 | 85.9 |
| X2 | Mercury | air | at most 1.00e-6 bar | 0 | 0 | 0 |
| X2 | Moon | air | at most 1.00e-6 bar | 0 | 0 | 0 |
