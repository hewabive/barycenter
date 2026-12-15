# One envelope in the gas

The gas envelope of one core in the attached phase is solved at the detailed level, as NGPPS solves it (Emsenhuber and others 2021a, their sections 2.3 to 2.5). `envelopeTrackOf` follows it in time from a given core and disk, from the envelope the core's glow holds or a given one; `envelopeOf` gives one structure.
Code: `packages/nature/src/envelope.ts` (`envelopeTrackOf`, `envelopeOf`, `GRAINS`, `grainOpacityOf`, `gasOpacityOf`, `gasStateOf`), `cores.ts` (`ENVELOPE`, `envelopeTermsOf`, `envelopeRateOf`, `envelopeAfterOf`).
Tests: `packages/nature/test/envelope.test.ts`.

Made systems read its gas and opacity alone, for the gas small planets lose ([envelope-loss](envelope-loss.md)). It is the reference the fast form below is fitted to, by which a core takes gas ([cores](cores.md)); its gap from NGPPS's printed planets is below.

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
- Their smoothing "following Lin and Papaloizou (1985)" is printed for three laws only (Lin and Papaloizou 1985, their equation 66). Carried to all eight, it would move the runaway of example A by 2·10^-4 and the crossover of giant 1 by 10^-3 (measured, not adopted).
- Freedman's fit lies 1.1 to 1.9 times above their full table at 1300 to 2000 K, and 0.25 to 0.8 times it at 900 to 1100 K from 10^4 dyn/cm² up. That is within their own factor 2 at 90 % of points. The table in the fit's place would move the runaway by 10^-3 and giant 1 by 7·10^-3 (measured, not adopted).
- A constant grain opacity below a given temperature may be set instead, as Ikoma and others (2000) take it.

## Gas

- The gas is an ideal mix of H2, H, H+, He, He+, He++ and electrons in Saha balance (Ikoma and others 2000).
  - Helium is 0.2703 by mass, protosolar (Asplund and others 2009).
  - The energy of H2 is summed over its states in rotation, ortho and para in balance, with its vibration.
- Above 10^7 Pa it joins, by 10^8 Pa (chosen for play), the adiabats of hydrogen and helium of Chabrier and Debras (2021). From them come the density, the adiabatic gradient along them and the energy along them, the energy starting from the ideal gas at 10^5 Pa.
  - The ideal gas alone is up to 2.1 times too dense at 10^11 Pa and 2·10^4 K. Joining moves the envelope by 3 %.
- NGPPS uses Saumon and others (1995), which has no open table.

## Checks

- Freedman's fit gives their three tests to 10^-3.
- The gas lies within 2 % of the adiabats of Chabrier and Debras at 10^8 to 10^10 Pa. Its adiabatic gradient below dissociation is that of H2 and helium.
- Ikoma and others (2000, their table 6) give critical cores at 0.01 and 0.1 cm²/g of grains set below 170 K, none given above, and 10^-6 Earths a year, with the Bondi radius as the outer one. They lie between this model's critical cores with grains held below 170 K and below 1600 K.
- **Example A of NGPPS I** (Emsenhuber and others 2021a, their figures 5, 7 and 8) runs in the medium of the cores test, with their core in time.
  - Its envelope lies within 25 % of theirs, the integral of their figure 5's rate, for cores of 4 to 15 Earths.
  - Below 4 Earths theirs lies under the plotted axis of that rate and cannot be read.
  - It runs away at 0.986 Myr, against their crossover at 1.059 Myr (bound 1.25 times).
  - Its luminosity follows their figure 7 where it can be read.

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

## The outer radius at close orbits (#394)

- Runaway at close orbits hangs on the outer radius. At 0.1 AU, 1000 K and 6·10^-3 kg/m³, the nebula of Lee and others (2014), a core of 10 Earths takes half its mass in gas in 0.33 Myr when bound by the smaller of the Bondi and Hill radii, as they bind it, in 1.7 by half the Hill radius and in 19 by the quarter taken here (computed here), where they find 0.82 with dust (their Fig. 7). A quarter Hill radius lies 14 times inside the Bondi radius there, and 3 times at 5 AU and 100 K.
- Lee and others (2014, their p. 12) find the time to run away going as the outer radius to the power −1.2, and call their times hard lower limits. In 3D runs gas flows through the outer envelope and slows its cooling (Lambrechts and Lega 2017; Moldenhauer and others 2021), so the envelope held is smaller than the Hill sphere, but none times runaway at 0.03 to 0.3 AU.
- The quarter is NGPPS's after the 3D runs of Lissauer and others (2009). No check holds it at close orbits (issue #394).

## The fast form

- A core of a made disk takes gas by a fast form of this envelope ([cores](cores.md)). The envelope gains 1/0.072 times what its cooling and its contraction radiate, less the solids the core takes, each counted in Earths a year (fitted here).
- Cooling, while falling solids heat the envelope, falls as the envelope over the core to the power 1.36 (fitted here). Contraction rises as it to the power 6.17 (chosen for play): the tracks below stop within a few thousand years of their crossover, and fitted free the power falls to 0.6, with which a stalled core's envelope grows past it as a power of time instead of running away (issue #399).
- Each is e to a constant plus powers times the logarithms of the core over 10 Earths (3.77 and 6.50), the heat of the gas over 100 K (0.125 and −2.94), its density in the middle plane over 10^-9 kg/m³ (0.20 and 0.21), the distance in AU (0.55 and −1.98) and the outer radius over the Bondi radius, 1/(1 + 4R_B/R_H) for the core alone (−0.35 and 5.40; `ENVELOPE.hill`), plus a number times the square of the logarithm of the heat (−0.67 and −0.42) (`ENVELOPE`; fitted here).
- It is fitted to tracks of this envelope: 174 cores of made disks of 0.5 to 2 Suns that cross over or reach 4 Earths, from within 1.5 times their last orbit to the end of their disk, those that start under a tenth of their core weighted more; one in 16 of 6735 pieces of cores of 0.5 Earths and more in 100 more disks of 0.3 to 2 Suns; example A and giant 1. Of their points 98 in 100 lie at 50 to 1500 K, 5·10^-11 to 2·10^-4 kg/m³ and 0.02 to 35 AU: the range it is fitted on. Beyond it, it is carried unchecked.
- Each step of the core solves it implicitly from the last, with the solids the core takes at their mean over the step, never under 10^-8 of the core (chosen for play), to 4·10^-15 of its logarithm, keeping of the two ends found the one nearer the root (chosen for play).
- It follows this envelope within 1.42 times in mass, the median over the 6911 tracks of the root mean square of the logarithm, 1.32 inside 1 AU. Of the 107 tracks where both cross over, it does within 1.25 times in the age of the disk in 104; of the 21 of them that start under a tenth of their core, within 1.25 times from the start in 20.
- Example A crosses over at 1.011 Myr against 0.986 here: held to 1.25 times, the bound of example A against NGPPS (chosen for play). The same bound holds 20 cores of made disks inside 1 AU in the tests: each runs away within 1.25 times as late from its start as here, or neither does by the end of its disk.

## Known wrong

- The fast form misses this envelope before the crossover (issue #399):
  - Of the 28 tested cores inside 1 AU whose tracks both reach a verdict, 8 miss the bound: 5 run away 0.43 to 1.34 times as late from their start, 3 at 0.11 to 0.91 AU by their disk's end where this envelope holds them.
  - It knows no radius of the core; this envelope runs away later as a rocky core widens, smoothly over 2.70 to 3.30 Earth radii at 6.41 Earths (computed here).
  - Giant 1 runs away 1.29 times as late from its stall. Of the tracks above it holds 49 that this envelope runs away, all but one beyond 1 AU, and runs away 4 that it holds.
- With the module's gas at their start this envelope holds nothing for 357 tracks inside 1 AU, which leave the fit, and 2 cores of the tests (issue #423).
- Where a core's solids come in fast or stop at once, the step shrinks to nothing and the track ends early without a verdict: 231 tracks above, counted as not running away, and 2 cores of the tests (issue #424).
- Past the crossover the fast form runs straight to the cap of what the core may take, where this envelope still steps (issue #399). With it, Sun disks 1540, 2520, 3000 and 3260 of the forming sheet make giants of 1000 to 9300 Earths at 0.14 to 0.34 AU; with this envelope stepping every core of 3 Earths or more, giants of 80 to 750 Earths at 0.4 to 3.8 AU, or none (computed here).

## Cost

Example A from 10^4 years to its runaway takes 2 to 5 s (about 4000 steps), giant 1 to 0.6 Myr about 9 s, the tables of gas and opacity 1 s once.
