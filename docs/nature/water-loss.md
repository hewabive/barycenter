# Water lost to space

The water a solid body loses past the runaway, the heavy gas it drags and what the mass lost does, in the walk of [water](water.md). Comparisons, E4, E5 and E8: `evidence/water.md`.
Code: `packages/nature/src/outflow.ts` (`outflowOf`, `drainedOf`, `flowOf`), `physics.ts` (`liftable`), `frames.ts` (`goneBare`).
Tests: `packages/nature/test/outflow.test.ts`, `wind.test.ts`, `given.test.ts`; gate `solar`, `venus` (`rows.ts`).

## Rules

### W3 Water past the runaway (`outflowOf`, `liftable`)

- In a body past the runaway (`runaway.md`) water is in the upper air and its hydrogen goes as fast as hard light (`star-field.md`) can lift it (Watson and others 1981), with 0.1 (`XUV_SHARE`) of that light taken, as in `composition.md` (Hamano and others 2013, Moore and others 2023; E4).
- The hard light of a step is summed by Simpson's rule in the logarithm of time (`pouredBetween`, `physics.ts`). Its end is read a millionth of the time sooner (`STEP_INSIDE`), so where a star settles at the end of a step, the step has the light from before the fall and the next one the light after it. Where the two halves of a step give another sum than the whole by over 10^-4 (`POUR_CLOSE`), each is summed so, down to 8 halvings (`POUR_HALVINGS`), as where the light of a star begins to wane within a step (chosen: numerical settings).
- The wind of a star and the light that frees oxygen and carbon (`air-escape.md`) are summed over a step alike.
- Oxygen goes as W4 says; what stays of it, 8/9 of the water lost less what is dragged, goes to magma or air (`sinks.md` O7).
- None is lifted while the gas of the disk is around the body (Bolmont and others 2017; Luger and Barnes 2015 start at ten million years). The wind of `water.md` W2 blows with the disk or not, as moons lose their steam in the disk of their planet (Bierson and Nimmo 2020).
- Below the runaway water is kept, but for the leak (`moist-leak.md`) and the last magma ocean of a body, held as steam over it (`growth.md`), its hydrogen lifted so.
- The ground freezes or not as its steam lets light and heat through (`steam-ground.md`, "The ground under steam"; E5).

### W4 Dragging of heavy gas (`flowOf`)

- The flow drags the air's oxygen, nitrogen and carbon dioxide, the 0.1 of W3 lifting all (Odert and others 2018, equations 2 and 6). Each is dragged as a heavy gas in a slow flow of atomic hydrogen of 400 K (`ALOFT`; Luger and Barnes 2015): g(m − m_H)/kT over the flow of hydrogen equals (1 − x)/b_H + Σ f′(1 − x′)/b′_H − Σ f′(x − x′)/b′ over the gases that move, itself in the first sum; x is its speed over hydrogen's, f its molecules per atom of hydrogen, b_H and b diffusion through hydrogen and another gas.
- This is equations 4 and 5 of Odert and others (2018), after Zahnle and Kasting (1986) and Zahnle and others (1990), carried to any number of gases (derived here). A gas with x under zero stays and leaves the sums.
- Oxygen moves as atoms, one for each two of hydrogen from water and two more for each molecule of it in the air; the others as molecules (Odert and others 2018; Krissansen-Totton and others 2021, A.9).
- Through hydrogen, per cm and s, b is 4.8·10^17 T^0.75 for oxygen and 8.4·10^17 T^0.6 for carbon dioxide, and 7.86·10^16 T^0.776 between those two (Zahnle and Kasting 1986, as Odert and others 2018 give them); hydrogen through nitrogen 1.111 (T/300 K)^1.801 e^(36.49 K/T) cm²/s at 1 atm (Jasper and others 2014, equation 8); oxygen and carbon dioxide through nitrogen 1.32·10^-5 T^1.774 and 3.15·10^-5 T^1.57 e^(−113.6 K/T) (Marrero and Mason 1972, table 13), times the molecules there.
- As steam runs out hydrogen passes from flow to diffusion, weighed X^4 and (2/3 − X)^4, X = 2 steam/(3 steam + 2 oxygen + nitrogen + carbon dioxide) (Krissansen-Totton and others 2021, A.9, equations 36 to 38; power 4 (`HANDOVER_POWER`) as coded, 3 printed); diffusion by 1 (`HANDOVER`; chosen for play), middle of their 10^-2 to 10^2. Diffusion (Odert and others 2018, equation 4) is at most the flow and drags nothing; the light the flow leaves goes to `air-escape.md` A1.
- So from the most water a body held on, what it loses lies between what hard light lifts times the share of steam in its air and 9 times that, the mass of water per mass of hydrogen lost, 18/2, as hydrogen takes the energy alone or with all it drags (derived here). The tests read the light at the two ends of each step, the least for the first and the most for the second.
- That upper bound holds where the body holds steam at its heat. Where it does not, as an embryo of 0.05 Earths at 400 K, the wind of its own heat takes the water ([grip](grip.md) G11), and the bound is what all the light it takes in, the more at the two ends, can turn to steam and lift off it (derived here).
- What is dragged, over the last magma ocean too, comes from the air of the step before. A step goes in parts of at most a tenth of the steam (`STEAM_STEP`) and half of a dragged gas (`DRAGGED_STEP`), the oxygen left joining the air (chosen for play). Over the last magma ocean the melt takes that oxygen (`sinks.md` O7) within the step, and not at its end, so the pace of the loss does not hang on where steps fall (derived here; `outflow.test.ts`).

### W5 What the mass lost does

- The mass lost is listed with the body. The room a planet keeps from its neighbors is drawn for the mass it was born with, so it is wider in Hill radii than drawn (chosen for play).
- A body whose gas comes to wrap it as it grows ([gas-bodies](gas-bodies.md)) keeps lost what it lost before. The part of its whole mass at which the gas last wrapped it is halved 20 times (`WRAP_HALVINGS`; a numerical setting) between two marks of its growth, the last at which it stood bare and the next, as rock that falls later can lay it bare again. Its loss is that of the solid body it is then, walked as any other and no more than the water it held; laid whole before that day, it has the loss of now. From then on its water lies under its gas and none is lost (chosen for play).
- Moons are laid around the mass a body has at the first step of its past once whole, and follow its mass at each later step. A planet around a star is laid with the mass its water leaves it; that water is walked to 13 billion years (`READ_MOST`) for its moons by these rules without the climate of each step and the gas its steam drags, with a width that goes as in W1 (chosen for play).
- Water leaves over many turns of a moon, so it keeps its stretch and its distance times the mass of the two (Veras and others 2011, equation 2), as their index (equation 15) is at most 1.3·10^-10 here, far under the 0.1 where it fails (equation 22). Its hold shrinks with the cube root of the planet's mass.
- A moon whose far point passes 0.40 (`MOON_HOLD`) of the hold (Rosario-Franco and others 2020) is torn away at that step, or at the hour of the encounter that took its hold, and circles the star on its own, as the moons of a planet drawn in are (`star-tides.md`), or is lost around a planet that circles a group of stars (chosen for play).

## How close is close enough

In `outflow.test.ts`: "pure steam": 0.01 of the oxygen's share, 3 percent of the water, 0.1 to 100 W/m². "steam drags": 0.01 of carbon dioxide's share, threshold light of oxygen within 15, others 4 percent. "a minor gas": 10^-6. "carbon dioxide leaves": 5 percent. "hands its hydrogen": 10^-3 a decade. "split in two": 2 percent.

## Known wrong

- An ocean that light holds molten under its steam freezes later the longer the steps of its past: at 0.01 of water on LHS 1140 c and on LTT 1445 A b turning fast by 4 percent at detail 1 over 8, by 0.8 at 2 and by 0.2 at 4 (computed here; the cause is not traced). An air that hangs on millibars is then kept at one detail and lost at another.
