# The moist leak

What passes the cold trap and leaves below the runaway, and the road of H2. Checks against published columns and grounds: `evidence/moist-leak.md`.
Code: `packages/nature/src/trap.ts` (`upperAir`, `upperVapor`, `trapOf`, `seepedOf`), `outflow.ts` (`outflowOf`, `diffusedWater`), `shaped.ts` (`seepAt`), `water.ts` (`walkOf`), `rust.ts` (`leftOxygen`).
Tests: `packages/nature/test/trap.test.ts`, `rust.test.ts`.

- Below the runaway water leaks to space past the cold top of the lower air. Light breaks what passes, and its hydrogen leaves by the law of the runaway (`water-loss.md` W3, W4) out of the upper air, a mix of that water and the gases that do not condense. Where water is most of it hard light lifts a flow; where it is little hydrogen diffuses up through the rest, no faster than that flow, as Krissansen-Totton and others (2021, their supporting information A.9) take the lesser of the two.
  - Hydrogen diffuses and not water, as Kasting and Catling (2003, section 4.1) reckon it: 2.5·10^13 atoms a second on a square centimetre of the Earth for each share of hydrogen above the trap, here 2.2·10^13 (computed here). Wordsworth and Pierrehumbert (2013, their equation 6) let water itself diffuse, 9 to 12 times slower at 300 K (computed here).
  - Gases but oxygen and carbon dioxide are taken as nitrogen, and dry air lighter than steam lets none up (chosen for play).

## What passes the trap

- The share of water in the upper air is that of air lifted from the ground, saturated over a sea, open or frozen, with the vapor over water (`vapor.md`), and elsewhere as moist as the air is. It climbs the moist adiabat of Wordsworth and Pierrehumbert (2013, their equation 15) up to where it is as cold as the trap or, if that lies higher, to 10 Pa, the top of their figures of moist upper air (2014, their figure 3), as light breaks water above a few Pa (2013, their footnote 6).
  - The slope of the vapor line and the latent heat are two numbers there (their equation 5), as steam near its critical point is no ideal gas. Past that point the ground holds no sea, and the climb begins where the steam of the air condenses.
- The air and the warmth of the whole body are those of the step before, as in one column (chosen for play), and the step in which a runaway ends leaks nothing.
- Without ozone the trap is at 145 K (`TRAP_HEAT`), the middle of the 140 to 150 K that Leconte and others (2013, its methods) find for an Earth with no ozone and list from three other models, Wordsworth and Pierrehumbert (2013) among them.
- Oxygen makes ozone, which takes in light and warms the trap (`trapOf`). The knots below (`OZONE_TRAP`) are the traps at which the column above, over 288 K and a bar, passes the water that runs of the whole air find for an Earth of that oxygen. Between them the trap goes straight with the logarithm of the oxygen, and beyond the last it stays (chosen for play).

| Oxygen, share of the dry air by number | Trap, K | Water aloft, parts in a million by number, and the runs it rests on                                  |
| -------------------------------------- | ------- | ---------------------------------------------------------------------------------------------------- |
| up to 6·10^-8                          | 145     | none warmer: alike at 4.5·10^-9 and 6·10^-8 (Deitrick and Goldblatt 2023, figure 2, read off it)     |
| 7.5·10^-5                              | 160.9   | 0.024 at 20 hPa (the same figure)                                                                    |
| 2.1·10^-4                              | 179.6   | 0.75 at 50 to 90 hPa over the tropics (Cooke and others 2026, figure 6, read off it)                 |
| 8.5·10^-4                              | 190.9   | 4.3 at 20 hPa (Deitrick and Goldblatt 2023, figure 2)                                                |
| 0.01                                   | 190.9   | 7.6, which asks 195 K (the same figure)                                                              |
| 0.21                                   | 190.9   | 2.7, which asks 188 K (the same figure), and 3.8, which asks 190 K (Cooke and others 2026, figure 6) |

- Both runs are of the Earth and the Sun of now, a bar of nitrogen and oxygen with 280 parts in a million of carbon dioxide. Neither was run for thinner or thicker air, for air mostly of carbon dioxide or for another star: there the trap hangs on the share of oxygen alone, by the same knots (chosen for play).
- With much oxygen the last knot holds in dry air of carbon dioxide too. Meadows and others (2018, figures 5 and 7, read off them) find it coldest at 188 K under 1 bar with a sixth of oxygen, and at about 193 K at 10 Pa under 10 bar with 45 percent, both by Proxima.

## The oxygen it leaves

- Of each kilogram of water 8/9 is left as oxygen, less what the flow drags. It goes to the magma where the ground is as hot as rock starts to melt, and else to the air, which then holds the water back as any gas that does not condense does.
- The loss of a step and the oxygen at its end are found together, whether more is left than the gas that reduces and lava take in it (`oxygen.md`) or less. So the trap shuts itself as oxygen gathers and opens as it goes, and one step of 0.1 billion years ends within a tenth of what 256 short ones do, from none to 3 times the oxygen that lasts (computed here, an Earth under 7 mbar of nitrogen).
- Where the rock would take all of it, the loss is that of air without oxygen. Oxygen lasts only where all that takes it has its fill, so none of its takers is counted as met by sulfur instead (`sulfur.md`).
- The oxygen of bodies formed beyond the frost line, whose climate is not walked, is not followed, nor are their leaks, and the mass a planet has at other times for its moons leaves the leak out.
- Left out: the light that breaks water, which bounds the loss at 2·10^12 molecules a second on a square centimetre, 3.2 oceans in a billion years, under the Sun now, and the cooling of the upper air by carbon dioxide, which holds escape back where it is thick (Wordsworth and Pierrehumbert 2013, their section 3.7); and the hydrogen the rock gives off, which takes of the same light.

## The road of H2

- Out of thin cold air of carbon dioxide hydrogen leaves by another road, which only the rust of the ground reads (`leftOxygen`; `albedo.md` L9). Light breaks steam low down, and some of its hydrogen becomes H2, which does not freeze at the cold trap. It gathers until two atoms of hydrogen leave for each of oxygen that the ground or space takes (Zahnle and others 2008).
- The ground so gains 1.8·10^-12 mol of O2 a second on a square metre (`GROUND_TAKES`; computed here from the 1.0·10^8 molecules of H2O2 and 3.9·10^7 of O3 a second on a square centimetre of their model A, Table 4). This is no measurement: the authors fitted the uptake of the ground to the O2, CO and H2 in the air of Mars. Their hydrogen leaves at 4.5·10^8 atoms a second there, as fast as it can diffuse up (their equation 1).
- It counts in air of 1 to 50 mbar (`TAKEN_AIR`), read off their Figure 7: at 211 K the loss of hydrogen stays there within a third of that at 6 mbar, with nothing new at 10, and falls to 0.3 of it by 100.
- It counts only under the pressure at which cold, dry air turns to carbon monoxide, read off their Figure 11 (`STEADY_DIOXIDE`): 1.7 mbar over ground of 186 K, 7.7 at 196, 48 at 211 and so on to 240 K, where the figure ends. They warn that this edge takes the uptake of the ground to be as now.
- The cold edge does not decide when a Mars reddens: runs R2 and R3 do so 1.0 and 0.75 billion years after its birth at detail 2 (R0 ends without air), and as soon by an edge half as high on cold ground, about what they draw for the harder light of 4 billion years ago (computed here).
- That it holds for other worlds is chosen for play, where steam is in air over half carbon dioxide. It is untested there: their runs have the light of the Sun, and another star breaks steam, H2O2 and O3 at other rates.

## How close is close enough

- The cold trap of air without ozone, 145 K, lies within the 136 to 160 K that models of the whole air around a Sun compute (the evidence). In `trap.test.ts`, "air without ozone traps water": that span, and under 0.02 bar of oxygen left by 4.5 billion years of its leak over 288 and 310 K under a bar of nitrogen, as on a world of more than 50 oceans that no sink drains (Krissansen-Totton and others 2021, section 3.2).
- "the cold trap warms with oxygen": the water of each run within a tenth up to 8.5·10^-4 of oxygen, and past it within a factor of 2, as the two runs lie 1.4 apart at 0.21; no colder with more oxygen, and under 2 K warmer for a tenth more.
- "the Earth now lets up": 2.5 to 4.5 parts in a million of water aloft, the span measured where air enters the stratosphere (as Cooke and others 2026 give it); ours 4.1. The oxygen it leaves, 0.5 to 4·10^10 mol a year around the 1.0·10^10 of Kasting and Catling (2003); ours 1.2 (computed here).
- "the oxygen lost water leaves shuts the cold trap": 0.09 to 0.25 bar with a trap of 210 K, which Wordsworth and Pierrehumbert (2014, their section 3) take for their 0.15 over 288 K; the rule gives 0.18. With the trap set here it is held only between 0.02 bar and that, a guard with no published bound.
- In `rust.test.ts`, "the air of Mars loses": 1 to 11·10^26 atoms of hydrogen a second under 6.36 mbar at 210 K, the span measured over a year of Mars (Jakosky and others 2018, section on hydrogen); the rule gives 6.3·10^26. As much leaves on both sides of 10 mbar, and under a twentieth of it past each edge above.

## Known wrong

- The moist climb leaves out how the entropy of the steam changes along its line, which Wordsworth and Pierrehumbert (2013, their equation 5) count. With the entropy of Wagner and Pruss (1993, their equations 5 and 9), the water past a trap of 200 K is up to 1.5 times as much where it makes between 10^-5 and 0.1 of the upper air. Over ground of 630 and 645 K under 100 bar of nitrogen it is 0.6 and 0.09 times as much (computed here).
- The books of water leave out the road of H2: under 10 mbar they count no leak, and over it only the steam that passes the trap. At the rate above a Mars loses 9.6 m of water in 4.5 billion years, 2 millionths of its mass (computed here), where Jakosky and others (2018) reckon 3.6 to 25 m over 4.2.
- The trap of air without ozone stays at 145 K as its nitrogen thins, where Wordsworth and Pierrehumbert (2014, figure 3a, read off it) find 136 K under the nitrogen of the Earth, 152 under 0.17 of it and 190, at the top of their air, under 0.007, their share of carbon dioxide rising meanwhile. Under so little the 10 Pa above ends the climb here too, and the loss of such an Earth is 1.5 times the least they reckon (the evidence).
- How ozone starts to warm the trap in air of carbon dioxide is not tested, and a dry world has two states there. Under 0.4 to 15 bar of it, with under a quarter of an ocean outside its rock and no melt left to take oxygen, one of 3 to 24 Earths leaks water as fast as the Earth does now and gathers 0.26 to 1.9 bar of oxygen over billions of years. With a trap held at 188 K it gathers 0.23 to 1.4, and where ozone warms the trap only at thirty times the oxygen, 0.0003 to 1.0 (computed here). Krissansen-Totton and others (2021, their Text F) name this feedback, for deep seas, and leave it out.
- The knots stand for every star, where the upper air of a planet of the red dwarf AD Leo is some 50 K colder than that of the Earth, as less near ultraviolet reaches its ozone (Segura and others 2005).
