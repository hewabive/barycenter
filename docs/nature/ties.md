# The tie to giants

The share of stars with inner planets and the tie between inner planets and cold giants on the forming sheets, each row counted through the measure of its survey; the counts are in [its sheet](../generated/forming.md). How Kepler finds a planet is in [transits](transits.md).
Code: `packages/nature/forming/tie.ts` (`TIE_BOXES`, `HALVES`, `SIGHTED`, `keplerLikeOf`, `pullOf`, `tieLook`), `seen.ts` (`seenOf`, `keptOf`), `rows.ts` (`LINK_ROWS`, `tiesOf`, `sightedShareOf`, `lookedShareOf`), `packages/nature/census/sight.ts` (`sightOf`).
Tests: `packages/nature/test/rows.test.ts`; forming `rv-inner`, `cold-inner`, `inner-cold`, `cold-small-2023`, `cold-small-2025`, `small-cold-2025`, `cold-super`, `super-cold` (`forming/rows.ts`).

## How each survey is counted

- A survey by radial velocities sees M sin i. Each disk is seen along the line the census draws from its seed (`sightOf`, [targets](targets.md)), the same on every sheet, and a body leans to it by the angle between the normal of its orbit, from its tilt and node, and the line; where a layout keeps no node, one is drawn from the seed.
- A survey of planets found in transit sees a star only along a line on which its small planet crosses the Sun, and one line drawn from the seed seldom crosses one. Each disk is read through the looks of Kepler's eye ([transits](transits.md)), weighted by the share of looks in which Kepler finds such a planet over its 47 months; the small planet's mass is its true mass, the giant's its M sin i along the same look.
- Where a work joins planets found in transit and by radial velocities, the two halves are joined in the numbers of stars it gives.
- Where a work gives the share the other way by Bayes, the row is that product of our three parts, each counted as the survey it is taken from counts it.
- Every star of the sheets is a lone Sun of 5 billion years, so no cut of companions, of the star's mass or of its kind leaves one out.

## The rows

- `rv-inner`, `cold-inner` and `inner-cold`: 0.276 (+0.058/−0.048) of stars with a planet of 2 to 30 Earths of M sin i from 0.023 to 1 AU; 0.41 (+0.15/−0.13) of them with a giant of 30 to 6000 Earths of M sin i from 0.23 to 10 AU, where 0.176 of all stars have one; and 0.42 (+0.17/−0.13) of stars with such a giant with such a planet (Rosenthal and others 2022, their table 2). Their 719 stars are those of the California Planet Search chosen with no regard to planets (Rosenthal and others 2021, their section 2).
- `cold-small-2023`: 9.3 (+7.7/−2.9) % of 37 stars of Kepler and K2 with a planet of 1 to 20 Earths and 1 to 4 Earth radii crossing inside 100 days have a giant of 0.3 to 13 Jupiters of M sin i from 1 to 10 AU (Bonomo and others 2023, their sections 2 and 4.2).
- `cold-small-2025`: 11.1 (+2.5/−1.8) % of 217 stars with a planet of 1 to 20 Earths inside 100 days, of true mass for the 134 found in transit and of M sin i for the 83 found by radial velocities, have a giant of 0.5 to 20 Jupiters of M sin i from 1 to 10 AU; systems with a planet of 20 Earths or more inside 100 days are left out, here as there (Bonomo and others 2025, their sections 2.1 and 4.1).
- `small-cold-2025`: 32 ± 11 % of stars with such a giant have such a planet, by Bayes from 28.1 % of stars with a planet of 2 to 20 Earths of M sin i from 0.023 to 0.5 AU (Rosenthal and others 2022, their table 3), from `cold-small-2025` and from 9.8 % of stars of three surveys by radial velocities with such a giant (Bonomo and others 2025, their sections 2.2 and 4.1).
- `cold-super`: 32 ± 8 % of 54 stars with a super-Earth inside 400 days have a giant of 0.3 Jupiters or more of M sin i beyond 1 AU, counted here from 400 to 8000 days: 10 of 32 found by radial velocities, under 20 Earths of M sin i, with no claim of a pull under 1 m/s, and 7 of 22 found by Kepler, of 1 to 4 Earth radii (Zhu and Wu 2018, their sections 2.1 and 4).
- `super-cold`: 90 ± 20 % of stars with such a giant have a super-Earth, by Bayes from 30 % of stars with planets Kepler can find, larger than the Earth inside 400 days, ours true, from `cold-super` and from 10 % of stars with such a giant (Zhu and Wu 2018, their section 2.2).

## Left out

- The stars of each survey were chosen by programs no sheet lays: the searches the California Legacy Survey draws on do not follow binaries closer than 2″ (Valenti and Fischer 2005, their section 2.1), which a lone Sun passes; the number and span of radial velocities each work asks; which planets were first found by radial velocities; and the eyes of K2 and TESS, read here as Kepler's.
- Each work corrects its counts for the planets its data would miss; the sheets count every body in the box as found.
- Bonomo and others (2025, their section 5) have true masses for about 30 % of their giants; all are counted here by M sin i.

## How close is close enough

- Each is held within a factor of two of their value, at most 1, as [encounters](encounters.md) (chosen for play, wide until the final calibration): held for the ladder and the layer, which draw no tie, and beside the module.

## Known wrong

- The works disagree: Zhu and Wu (2018) find the share the other way by Bayes, and Rosenthal and others (2022, their sections 5.1 and 5.2) count it directly, lower than Bayes gives and 2σ below theirs, so no layout meets them all.
- `cold-super` lies at a thirteenth of theirs in the module, whose cold giants are too few (issue #394), and near two fifths in the layer and the ladder.
- In the module the Bayes estimate of `super-cold` lies within its bounds only as two gaps cancel: the module gives planets Kepler can find round three times their 30 % of stars (issues #236 and #354) and cold giants round a third of their 10 % (issue #394).
- In the module `rv-inner` lies at three times theirs (issue #236), `cold-inner` at a fifth, `cold-small-2023` at a quarter, near, and `cold-small-2025` at a seventeenth (issue #394).
- In the layer the test alone ties the two parts, and it only turns inner planets away, so it cannot give the rise Zhu and Wu (2018) and Rosenthal and others (2022) find.
