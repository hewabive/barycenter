# One envelope in the gas

The gas envelope of one core in the attached phase is solved at the detailed level, as NGPPS solves it (Emsenhuber and others 2021a, their sections 2.3 to 2.5). `envelopeTrackOf` follows it in time from a given core and disk, from the envelope the core's glow holds or a given one; `envelopeOf` gives one structure.
Code: `packages/nature/src/envelope.ts` (`envelopeTrackOf`, `envelopeOf`, `GRAINS`, `grainOpacityOf`, `gasOpacityOf`, `gasStateOf`), `filling.ts` (`fillingOf`, `filledRateOf`, `filledAfterOf`), `bin/filling.ts`.
Tests: `packages/nature/test/envelope.test.ts`.

Made systems read its gas and opacity for the gas small planets lose ([envelope-loss](envelope-loss.md)), and a table made from it for the gas cores take ([cores](cores.md)).

## Structure

- The envelope is quasi-static and hydrostatic from the outer radius in to the core. The temperature follows the smaller of the adiabatic gradient and the radiative one, 3κLP/(64πσGmT⁴), with one luminosity through the envelope (their equations 41 to 44). As printed, their equation 43 lacks the factor T/P and their radiative gradient (equation 44) lacks P/T. The standard form is used (derived here).
- The outer radius is the smaller of the Bondi and Hill radii, joined as 1/R = 1/R_B + 4/R_H, with R_B = GM/c_s² (their equations 45 and 46).
- At the outer radius the pressure is that of the disk's midplane, and T⁴ = T_neb⁴ + 3τL/(8πσR²), with τ = max(κρR, 2/3) (their equations 47 to 49).
- The total mass is found so that the structure reaches the core's radius ([cores](cores.md)) with the core's mass.
- It is integrated in fourth-order steps of at most 0.25 in the logarithm of pressure, 8 % in radius, 5 % in mass and 0.05 in the logarithm of temperature (chosen for play). Halving them moves the runaway of example A by 10^-5 of its time.

## Energy

- The energy is −3/5 GM_c²/R_c + ∫(−Gm/r + u) dm (their equation 61). The luminosity is minus its change in time (their equation 62).
- Each step is solved implicitly: the change of energy equals minus the mean of the luminosities before and after, times the step. NGPPS instead corrects the luminosity by a factor lagged one step, not published in full (their equation 63).
- A step grows the core by at most 2 % and the envelope by at most 4 % (chosen for play). Halving both moves the runaway by 10^-4.
- The envelope detaches when the rate it would take exceeds what the disk brings, min(ρπR²v, 2RΣv) with v = max(ΩR, c_s) (their equations 51 to 53). The track ends there, or at the crossover.

## Opacity

- The opacity is the larger of two, as NGPPS takes it: Bell and Lin (1994), their grain laws 1 to 4 times 0.003 (`GRAINS`; Mordasini and others 2014) and their gas laws 5 to 8 as published, each sharp in its range of temperature; and the grain-free gas fit of Freedman and others (2014), their equations 3 to 5 and table 2 at solar metals.
- Their smoothing "following Lin and Papaloizou (1985)" is printed for three laws only (Lin and Papaloizou 1985, their equation 66). Carried to all eight, it moves the runaway of example A by 2·10^-4 and the crossover of giant 1 by 10^-3 (measured, not adopted).
- Freedman's fit lies 1.1 to 1.9 times above their full table at 1300 to 2000 K, and 0.25 to 0.8 times it at 900 to 1100 K from 10^4 dyn/cm² up. That is within their own factor 2 at 90 % of points. The table in the fit's place would move the runaway by 10^-3 and giant 1 by 7·10^-3 (measured, not adopted).
- A constant grain opacity below a given temperature may be set instead, as Ikoma and others (2000) take it.

## Gas

- The gas is an ideal mix of H2, H, H+, He, He+, He++ and electrons in Saha balance (Ikoma and others 2000).
  - Helium is 0.2703 by mass, protosolar (Asplund and others 2009).
  - The energy of H2 is summed over its states in rotation, ortho and para in balance, with its vibration.
- Above 10^7 Pa it joins, by 10^8 Pa (chosen for play), the adiabats of hydrogen and helium of Chabrier and Debras (2021). From them come the density, the adiabatic gradient along them and the energy along them, the energy starting from the ideal gas at 10^5 Pa.
  - The ideal gas alone is up to 2.1 times too dense at 10^11 Pa and 2·10^4 K. Joining moves the envelope by 3 %.
  - Gas colder than their coldest adiabat, 40 K at 10^5 Pa and 1560 K at 10^11, has the density of that adiabat at its pressure, and its energy less what the ideal gas gives up in cooling from it (derived here). From there to twice the heat the density falls by 0.2 to 12 % at 10^9 to 10^13 Pa, while the ideal gas at half that heat would be 9 to 150 times too dense (computed here).
- NGPPS uses Saumon and others (1995), which has no open table.

## Checks

- Freedman's fit gives their three tests to 10^-3.
- The gas lies within 2 % of the adiabats of Chabrier and Debras at 10^8 to 10^10 Pa. Its adiabatic gradient below dissociation is that of H2 and helium.
- Ikoma and others (2000, their table 6) give critical cores at 0.01 and 0.1 cm²/g of grains set below 170 K, none given above, and 10^-6 Earths a year, with the Bondi radius as the outer one. They lie between this model's critical cores with grains held below 170 K and below 1600 K.
- **Example A of NGPPS I** (Emsenhuber and others 2021a, their figures 5, 7 and 8) runs in the medium of the cores test, with their core in time.
  - Its envelope lies within 25 % of theirs, the integral of their figure 5's rate, for cores of 4 to 15 Earths.
  - It runs away at 0.986 Myr, against their crossover at 1.059 Myr (bound 1.25 times).

## The gap from NGPPS

- **Example A.** Above 15 Earths of core, the envelope grows away from theirs: 1.3 times at 16 Earths, 2.4 at 26. It runs away with a core of 26.9 Earths, against their crossover at 40 (held at 1.49 times).
- **Giant 1 of NGPPS II** (Emsenhuber and others 2021, their figure 14) stalls at 10.4 Earths by 0.39 Myr.
  - It is placed at 3.8 AU with 76 K and 1373 kg/m², scaled from example A's medium (chosen for play).
  - Its crossover comes 0.085 Myr after the stall, against their 0.1585 (held at 1.87 times).
  - Media from 3.2 to 4.4 AU give 0.083 to 0.092.
- **Pattern.** While solids heat the envelope, it agrees with theirs; once its own contraction counts, it grows about twice as fast.
- **Tried.** Each moves the runaway by 3 % or less, varied within its doubt: the gas law, the smoothing and table above, the outer radius, the core's radius, the disk at the orbit, the steps.
- **Untested causes:** the lagged correction of their equation 63; their misprinted equations 43 and 44, whose form in their code is not known; the comparisons themselves, as their figure 5 is a run apart from their figures 7 and 8, and their figure 14 comes from a run of 100 seeds whose orbit and disk are not given.
- **Impacts.** A giant impact on the core, as in giant 1 at 0.61 Myr, sends the luminosity up and empties the quasi-static envelope; theirs is kept.

## The foot in the gas of the disk

- Gas of the disk flows through the outer envelope of a core and carries its heat off. So far in the envelope has the entropy of the disk; from there down, the foot, it cools as one that lies still (Ali-Dib and others 2020). Made systems lay the foot at the smaller of a quarter Hill radius and 0.4 Bondi radii, GM/c_s² (`FOOT`, `isStirred`).
- In 3D the envelope cools as in 1D inside 0.4 Bondi radii at 0.1 AU, in gas that sheds its heat fast (Bailey and Zhu 2024); at 5 AU it is bound inside 0.2 Hill radii, and gas only passes outside 0.4 (Lambrechts and Lega 2017). Ali-Dib and others (2020) take 0.3 of the smaller radius. The quarter is NGPPS's, after Lissauer and others (2009).
- Along the histories of 558 cores of made disks a foot at 0.2 or 0.3 Hill radii leaves those over 1.5 Earths 0.65 or 1.4 times the gas in the middle, lighter ones 0.72 or 1.03; the same cores run away, most as early (computed here).
- Grains of 0.001 or 0.01 for 0.003 fill a core to its own mass 0.4 or 3 times as late at 20 to 35 K, and 1 or 1.5 at 300 K in dense gas (9 states; computed here).
- The gas over the foot takes its heat along, so the foot needs no more skin than a black body, the least of NGPPS: T⁴ = T_foot⁴ + L/(4πσR²) (derived here). It moves the time to run away by under 10 percent; gas too thin to hold its light would move it by 13 percent at most at 20 AU, and is not followed (computed here, 12 states).
- From 0.2 to 0.35 AU a core lies between two cases, and no work settles it: at 0.1 AU, in dense gas that keeps its heat, the disk renews an envelope down to the core and it stands still (Moldenhauer and others 2021, 2022); at 5 AU one that radiates is renewed only outside 0.1 to 0.2 Hill radii and cools as in 1D (Zhu and others 2021).
- With the heat of the disk at the foot, as NGPPS lays it, a core of 10 Earths runs away at 0.8 million years at 0.3 AU and at 0.17 at 1 AU; with its entropy after 10 and at 0.24; at 0.1 AU with neither (computed here).
- An envelope that lies still out to the Hill radius takes half of 10 Earths in 0.33 million years at 0.1 AU, 1000 K and 6·10^-3 kg/m³ (computed here), where Lee and others (2014) find 0.82 with dust (their Fig. 7).

## The table of made disks

- A core of a made disk takes gas by a table of this envelope (`fillings.ts`, made by `node bin/fillings.ts`; `fillingOf`): 10 cores of 0.05 to 51 Earths, 7 densities in the middle plane of 6·10^-11 to 5·10^-4 kg/m³, 6 ratios of the Hill to the Bondi radius of 0.06 to 1.6, over which nothing changes, and 13 heats. A test makes one of its 420 settings in 97 anew.
- By the heat of the disk there are two kinds. Over one border there is a share at which the envelope is as cold as the disk, and the core fills up to that and stops; under it, it runs away, the time to that growing without end towards the border. The heats of the table go from there down to that under which the gas on the adiabat of the disk alone has no end, or 12 K, and colder gas is read as the coldest (chosen for play).
- At six shares of the core from the least to the most, the table holds the light L and the energy W that a gain of gas frees, over GM/R of the core. The gas grows by L less the light of falling solids, over W, and no faster than it comes (`filledRateOf`). Between shares the logarithm of L and W run straight, and a step follows them in closed form, with L as the core to the power 5 (`BY_CORE`; 4.7 to 6 computed here).
- Over the border a setting between those of the table is read from each at a heat that goes, by 0.6 in the logarithm of the heat, from as far over its own border to the same heat (`SHIFT`; fitted here on 218 solved states): hydrogen falls apart at one heat whatever the core.
- A core under 0.05 Earths is read as the lightest at a heat raised as the ratio of the two to the power 2/3 (`LIGHTER`; derived here): it is as deep in its gas.
- One long step leaves what a thousand short ones do, to 0.1 %, and to 30 % where falling solids heat the envelope (`envelope.test.ts`).
- Beside the envelope solved at 875 states of made disks, after 0.1, 1 and 5 million years, half of the shares over 0.001 lie within 5 %, 84 in 100 within 16 %, 98 within 1.45 times, and the farthest is 3.2 times too small, 12 Earths at 2040 K; smaller shares miss by up to thousands of times. Along the histories of 530 cores from 0.05 Earths up, 84 in 100 end within 16 %, 98 within 1.5 times, two of 0.05 to 0.15 Earths past twice (computed here).
- With nothing falling on it, a core gives off under a black body at its foot while it gathers its own mass (tested). Pebbles that free more than that warm the foot (derived here).
- Of 32 histories of cores inside 1 AU the 30 that can be followed to their end agree within 1.3 times, and one within 1.55 (computed here).

## Cost

Example A from 10^4 years to its runaway takes 2 to 5 s (about 4000 steps), giant 1 to 0.6 Myr about 9 s, the tables of gas and opacity 1 s once.
