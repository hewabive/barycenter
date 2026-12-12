# Giants and free planets of the fits

The giants `giantsOf` draws by radial velocity and the free planets `freeOf` draws by microlensing, round each star the fits of [architecture](architecture.md) read.
Code: `packages/nature/src/architecture.ts` (`giantsOf`, `freeOf`, `GIANT_MASSES`, `GIANT_ORBITS`, `JOHNSON_COUNT`, `WOLTHOFF_BELL`, `FREE_WIDE`).
Tests: `packages/nature/test/architecture.test.ts`, `empirical.sweep.ts`; forming `free`, `free-slope` (`forming/rows.ts`).

## Giants

- `giantsOf` draws giants of 30 to 6000 Earths (`GIANT_MASSES`), their number by Poisson; the layer keeps them wherever they lie, with inner planets under 30 Earths.
- Orbits follow the broken power law in ln a of Fulton and others (2021, equation 5 and table 1), the power −0.86 times 1 − e^−(a/3.6 AU)^1.59 (`GIANT_ORBITS`): 33.5 giants a hundred Suns at 0.03 to 30.7 AU (`GIANTS_A_STAR`, their figure 2 summed), carried, marked, to 100 AU, held by their figure 9 against imaging.
- In the empirical layout alone it lies in AU round a star of any mass, as surveys measure it, by Montet and others (2014), Wolthoff and others (2022), Kennedy and Kenyon (2008) and Fulton and others (2021) ([empirical](empirical.md), Giants of the empirical layout); in the process layout where the star gives the Sun's light (issue #204).
- Masses lie flat in ln M to 949 Earths, above it at 0.43 of that level, their figure 6's bin above over the mean below (`MASS_BINS`).
- Stars with a giant inside 2.5 AU pulling over 20 m/s (`JOHNSON_COUNT`) go as their mass to the power 1 and 10 to 1.2 times their iron (`JOHNSON_POWERS`; Johnson and others 2010, equation 1), the rate over the share of drawn giants so counted, laid as the layout lays them, over a Sun's (derived here).
- Above 1.68 Suns the mass's factor falls as the bell of Wolthoff and others (2022, equation 6), spread 0.70 Suns (`WOLTHOFF_BELL`), joined at its peak, contested by Ghezzi and others (2018); carried outside 0.2 to 3 Suns and iron −0.5 to 0.55 (`GIANT_FIT`); S_bin thins it.
- Stretches follow the Beta law of Kipping (2013), uncapped; no lean, which no read work gives; the node even.
- The set is drawn again until all neighbours are Hill stable, other bodies given among them, up to 100 times (`TRIES`, as in [architecture](architecture.md)), else one giant fewer, all counted.

## Free planets

- `freeOf` draws planets free or beyond 10 AU (`FREE_WIDE`), as Sumi and others (2023, section 4.3) count them, by their equation 15: 2.18 (+0.52/−1.40) a star and dex at 8 Earths, falling as the mass to the power 0.96 (+0.47/−0.27) (`FREE_LAW`), from 10⁻⁶ to 0.02 Suns (`FREE_SUNS`), 21 (+23/−13) a star. No read work ties the count to the star: all draw alike (chosen for play; [targets](targets.md), T12).
- Each dex draws a count by Poisson, each slot a mass; planets thrown out or bound beyond 10 AU fill the first slots, a free planet, never shaped, each left; more are kept.

## How close is close enough

- Round a Sun giants number 12.8 and 6.7 a hundred stars at 2 to 8 and 8 to 32 AU, Fulton and others (2021) 14.1 (+2.0/−1.8) and 8.9 (+3.0/−2.4); hot Jupiters 1.0 percent, Wright and others (2012) 1.2 ± 0.38.
- In the empirical layout they are held by the star's mass to Montet and others (2014), Bryant and others (2023), Johnson and others (2010) and Wolthoff and others (2022), not to Nielsen and others (2019) ([empirical](empirical.md), Giants of the empirical layout).

## Known wrong

- The masses of Fulton and others (2021) are M sin i, the least a planet may have, and `giantsOf` lays them as true masses; measured as the census measures them, on the sky, the giants of the empirical layout lower its rows of T1 and T2 ([targets](targets.md)). Issue #357.
