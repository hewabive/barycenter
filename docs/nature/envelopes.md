# One envelope in the gas

The gas envelope of one core in the attached phase is solved at the detailed level, as NGPPS solves it (Emsenhuber and others 2021a, their sections 2.3 to 2.5). `envelopeTrackOf` follows it in time from a given core and disk; `envelopeOf` gives one structure.
Code: `packages/nature/src/envelope.ts` (`envelopeTrackOf`, `envelopeOf`, `GRAINS`, `grainOpacityOf`, `gasOpacityOf`, `gasStateOf`), `cores.ts` (`ENVELOPE`, `envelopeTermsOf`, `envelopeRateOf`, `envelopeAfterOf`).
Tests: `packages/nature/test/envelope.test.ts`.

No made system reads it. It is the reference that the fast form below is fitted to, by which a core takes gas ([cores](cores.md)). It holds to its own physics, and the gap from NGPPS's printed planets is issue #117.

## Structure

- The envelope is quasi-static and hydrostatic from the outer radius in to the core. The temperature follows the smaller of the adiabatic gradient and the radiative one, 3κLP/(64πσGmT⁴), with one luminosity through the envelope (their equations 41 to 44). As printed, their equation 43 lacks the factor T/P and their radiative gradient (equation 44) lacks P/T. The standard form is used (derived here).
- The outer radius is the smaller of the Bondi and Hill radii, joined as 1/R = 1/R_B + 4/R_H, with R_B = GM/c_s² (their equations 45 and 46).
- At the outer radius the pressure is that of the disk's midplane, and T⁴ = T_neb⁴ + 3τL/(8πσR²), with τ = max(κρR, 2/3) (their equations 47 to 49).
- The total mass is found so that the structure reaches the core's radius ([cores](cores.md)) with the core's mass.
- It is integrated with fourth-order steps in the logarithm of pressure. A step is held to 0.25 in it, and to 8 % in radius, 5 % in mass and 0.05 in the logarithm of temperature (chosen for play). Halving the steps moves the runaway of example A by 10^-5 of its time.

## Energy

- The energy is −3/5 GM_c²/R_c + ∫(−Gm/r + u) dm (their equation 61). The luminosity is minus its change in time (their equation 62).
- Each step is solved implicitly: the change of energy equals minus the mean of the luminosities before and after, times the step. NGPPS instead corrects the luminosity by a factor lagged one step (their equation 63), which is not published in full.
- A step grows the core by at most 2 % and the envelope by at most 4 % (chosen for play). Halving both moves the runaway by 10^-4.
- The envelope detaches when the rate it would take exceeds what the disk brings, min(ρπR²v, 2RΣv) with v = max(ΩR, c_s) (their equations 51 to 53). The track ends there, or at the crossover.

## Opacity

- The opacity is the larger of two (as NGPPS takes it):
  - Bell and Lin (1994): their grain laws, 1 to 4, times 0.003 (`GRAINS`; Mordasini and others 2014), and their gas laws, 5 to 8, as published;
  - the grain-free gas fit of Freedman and others (2014), their equations 3 to 5 and table 2 at solar metals.
- Bell and Lin's laws are taken sharp, each in its range of temperature.
- Their smoothing "following Lin and Papaloizou (1985)" is printed for only three laws (Lin and Papaloizou 1985, their equation 66). Carried by that method to all eight, it would move the runaway of example A by 2·10^-4 and the crossover of giant 1 by 10^-3. This is measured and not adopted.
- Freedman's fit lies 1.1 to 1.9 times above their full table at 1300 to 2000 K, and 0.25 to 0.8 times it at 900 to 1100 K from 10^4 dyn/cm² up. That is within their own statement of a factor 2 at 90 % of points. The table in the fit's place would move the runaway by 10^-3 and giant 1 by 7·10^-3. This is measured and not adopted.
- A constant grain opacity below a given temperature may be set instead, as Ikoma and others (2000) take it.

## Gas

- The gas is an ideal mix of H2, H, H+, He, He+, He++ and electrons in Saha balance, as Ikoma and others (2000) take it.
  - Helium is 0.2703 by mass, protosolar (Asplund and others 2009).
  - The energy of H2 is summed over its states in rotation, ortho and para in balance, with its vibration.
- Above 10^7 Pa it joins, by 10^8 Pa (chosen for play), the adiabats of hydrogen and helium of Chabrier and Debras (2021). From them come the density, the adiabatic gradient along them and the energy along them, the energy starting from the ideal gas at 10^5 Pa.
  - The ideal gas alone is up to 2.1 times too dense at 10^11 Pa and 2·10^4 K. Joining moves the envelope by 3 %.
- NGPPS uses Saumon and others (1995), which has no open table.

## Checks

- Freedman's fit gives their three test values to 10^-3.
- The gas lies within 2 % of the adiabats of Chabrier and Debras at 10^8 to 10^10 Pa. Its adiabatic gradient below dissociation is that of H2 and helium.
- Ikoma and others (2000) give critical cores at 0.01 and 0.1 cm²/g of grains and 10^-6 Earths a year (their table 6), with their outer radius, the Bondi one. These cores lie between this model's critical cores with grains held below 170 K and below 1600 K. Their grains are set below 170 K, and their grains above that are not given.
- **Example A of NGPPS I** (Emsenhuber and others 2021a, their figures 5, 7 and 8) runs in the medium of the cores test, with their core in time.
  - Its envelope lies within 25 % of theirs for cores of 4 to 15 Earths. Theirs is the integral of their figure 5's rate.
  - Below 4 Earths theirs comes from the part of that rate's curve under the plotted axis, so it cannot be read.
  - It runs away at 0.986 Myr, against their crossover at 1.059 Myr (bound 1.25 times).
  - Its luminosity follows their figure 7 where it can be read.

## The gap from NGPPS (#117)

- **Example A.** Above 15 Earths of core, the envelope grows away from theirs: 1.3 times at 16 Earths, 2.4 times at 26. It runs away with a core of 26.9 Earths, against their crossover at 40 (held at 1.49 times).
- **Giant 1 of NGPPS II** (Emsenhuber and others 2021, their figure 14) stalls at 10.4 Earths by 0.39 Myr.
  - The page places it at 3.8 AU with 76 K and 1373 kg/m², scaled from example A's medium (chosen for play).
  - Its crossover comes 0.085 Myr after the stall, against their 0.1585 (held at 1.87 times).
  - Media from 3.2 to 4.4 AU give 0.083 to 0.092.
- **Pattern.** While solids heat the envelope, it agrees with theirs. Once its own contraction counts, it grows about twice as fast.
- **Tried.** Each of these, varied within its own doubt, moves the runaway by 3 % or less:
  - the gas law, the smoothing and the table above;
  - the outer radius;
  - the core's radius;
  - the disk at the orbit;
  - the steps.
- **Untested causes:**
  - the lagged correction of their equation 63;
  - their misprinted equations 43 and 44, whose form in their code is not known;
  - the comparisons themselves: their figure 5 is a run apart from their figures 7 and 8, and their figure 14 comes from a run of 100 seeds whose orbit and disk are not given.
- **Impacts.** A giant impact on the core, as in giant 1 at 0.61 Myr, sends the luminosity up and empties the quasi-static envelope. Theirs is kept.

## The fast form

- A core of a made disk takes gas by a fast form of this envelope ([cores](cores.md)). The envelope gains 1/0.081 times what its cooling and its contraction radiate, less the solids the core takes, each counted in Earths a year (fitted here).
- Cooling, while falling solids heat the envelope, falls as the envelope over the core to the power 1.72. Contraction, which runs away, rises as it to the power 6.17. Each goes as powers of the core over 10 Earths (4.62 and 2.44), the heat of the gas over 100 K (−0.55 and −2.36), its density in the middle plane over 10^-9 kg/m³ (−0.03 and 0.28) and the distance in AU (0.89 and −0.87), times a constant of its own (`ENVELOPE`; fitted here).
- It is fitted to 128 tracks of this envelope: 27 cores of made Sun disks at 0.3 to 7.2 AU, 81 of them made 2.5 times as heavy and as fast, held 1.5 million years longer with no more solids, or both, 18 at 7 to 10 AU, example A and giant 1. It holds from 0.3 to 10 AU and from 60 to 1300 K, and is carried beyond unchecked.
- Each step of the core solves it implicitly from the last, with the solids the core takes at their mean over the step, never under 10^-8 of the core (chosen for play), to 4·10^-15 of its logarithm, keeping of the two ends found the one nearer the root (chosen for play).
- It follows this envelope within 1.57 times in mass, the median over the tracks of the root mean square of the logarithm. Of the 49 tracks that cross over here, it crosses over 0.93 to 1.61 times as late, 39 within 1.25 times, with a core 0.85 to 1.06 times this one's. It misses none, and crosses over in two that do not, near their ends.
- Example A crosses over at 0.954 million years against 0.986 here, and giant 1 0.074 million years after its stall against 0.085: held to 1.25 times, the bound of example A against NGPPS (chosen for play).

## Cost

Example A from 10^4 years to its runaway takes 2 to 5 s (about 4000 steps), giant 1 to 0.6 Myr about 9 s, and the tables of gas and opacity 1 s once.
