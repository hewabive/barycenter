# Encounters after the gas

The bodies of [forming](forming.md) as the gas ends are carried to an age by the prescriptions of Ida and others (2013), orbits not followed (`encountersOf`): neighbours cross when their time is up and throw out, merge, fall or scatter, and between crossings the tide of the Sun draws planets in, each a record. [Layout](layout.md) reads it.
Code: `packages/nature/src/encounters.ts` (`encountersOf`, `STRETCH_MOST`, `sizeOf`, `keptOf`, `crossingOf`, `secularOf`), `infall.ts` (`sinkerOf`).
Tests: `packages/nature/test/encounters.test.ts`, `forming.test.ts`; forming `unsettled`, `uncrossed`, `unstirred` (`forming/rows.ts`).

## Known wrong

- Crossing giants are read at the orbits they leave, not on their path, so inner systems outlive crossings more than N-body runs allow, where a giant reaching inside them sends them mostly into the star (Mustill and others 2015, their section 4). Issue #248.
- In the set 0 of Matsumura and others (2013, their sections 2 and 3.1), three round Jupiters at 3.8, 5 and 6.5 AU and eleven bodies at 0.1 to 3 AU, 43.6 percent stay, 52.7 are thrown out and none falls in, theirs 32.5, 13.9 and 52.0: the giants' stir throws out what falls in theirs (issue #248).
- Orbits that cross are left (issue #182): two giants alone, or two small bodies with no small neighbour, meet only inside 2√3 Hill radii between half-axes, whatever their stretch, where Ida and others (2013) give the small their equation 52. Unlike them too, three giants or more none of which passes 1 stay, which their page 49 forbids, and giants cross from one pair due, not two.
- A body a giant at 0.99 (`STRETCH_MOST`) should stir stays as it was if no orbits of the two hold the energy and angular momentum, counted on the sheet (`unstirred`).
- Between crossings the tide of the star moves every planet in one jump to the time of the next, so a pair can pass through each other with no encounter, the heavier drawn in faster (issue #165).
- Seeds stand inside a star still swollen as its gas ends, since the inner edge of the gas is drawn from the star's turn alone: as the gas ends round 0.1 Suns at 0.050 million years, the star 0.0109 AU in radius and the edge 0.0079 AU, four seeds of 0.01 Earths lie in it (computed here).

## When neighbours cross

- A giant is over 30 Earths with an escape speed above its speed round the star (Ida and others 2013, their equation 51). Radii are by [layers](layers.md), a table of seven masses by seven shares of gas (`sizeOf`), solids of the Earth's iron share, 0.32, and no ice, which would move the escape speed by a twentieth (derived here).
- Neighbours cross after the time of their equations 52 and 53, the fit of Zhou and others (2007, their equations 3 and 4) to the spacing in mutual Hill radii, mean mass and stretches, in years near 1 AU, here in periods of the mean orbit (derived here), from the last change of either, drawn once a pair and arrangement with a spread of 0.43 in its logarithm (Petit and others 2020, their section 5).
- Neighbours closer than 2√3 mutual Hill radii cross at once (their equation 1). Two giants alone cross only so, as Jupiter and Saturn keep apart; three or more after their time (their appendix A3), with the giants whose paths reach the pair when it takes the stretches of their equation 46 with a draw of 1.
- Bodies that are not giants cross so with their small neighbours (their appendix A3, 2-b); two with no small neighbour beside only inside the limit. A giant stirs a small body whose path reaches within 3.5 of its Hill radii, once for each change of either (their step 6).

- Each pair draws from a stream keyed to its two bodies and to how often each has changed (`drawsOf`, `mergedId`), so a body added or gone moves only the encounters it has part in.

## What a crossing of giants does

- In 30 percent of crossings of three or more, two drawn at random merge (their appendix A2) where their paths cross or touch, at a point and radial motions drawn at random, with their momentum (derived here); the heat is half the reduced mass times their speed apart squared, the blow's speed adding their escape speed.
- Otherwise each takes the stretch of their equation 46, the heaviest's mass over the two's times their escape speed over the speed round the star, times a Rayleigh draw of mean square 1 (their equations 37 and 38), the heaviest from the second; the farthest past 1 is thrown out with no energy (their equations 45 and 50). Orbits lean by half their stretch in radians (their section 2.3).
- A lone survivor takes a stretch drawn about their equation 41, the share of angular momentum the lost body took, a third of it wide, below 1 (their equation 43). Two or more take their equation 48: one, weighted by its mass squared, goes in with the energy left (their equation 50), the others out to a nearest point of their equation 49. If none passes 1, all keep their stretches, the lighter moved out to a nearest point at their old orbit (their equation 9).
- A body that is not a giant is taken only where the giants' orbits after the crossing reach it: within 3.5 Hill radii of a giant's path it is stirred (below; their step 6).
- Farther off it feels all the disk's giants by the theory of Laplace and Lagrange to lowest order (Minton and Malhotra 2011, their equations 2, 3 and 34 to 39), their pericentres drawn at random: the stretch they force reaches at most the sum over their modes of each forcing over how far its rate is from the body's own (Matsumura and others 2013, their section 3.2; Carrera and others 2016, their appendix A).
- Its stretch reaches at most its own plus twice the forced one, its own turning not followed (derived here). If its nearest point then comes inside the star's radius it falls in, where Matsumura and others (2013, their section 2) and Veras and Armitage (2005) lose a body; else it keeps its orbit. Bodies struck into a giant, 1.6 percent in Matsumura and others (2013), at most 0.2 in Carrera and others (2016, their table 3), are left out.
- After each crossing the orbits kept are scaled together to hold the energy less what was thrown out, fell or became heat; a body thrown out takes the angular momentum left, else the orbits spread by rank or their stretches move together until it is held (derived here). A body that falls takes its energy and the angular momentum of a path grazing the star ([star-life](star-life.md)).
- If none can hold it and a body fell, the orbits kept take their drawn stretches scaled to the energy and the star's spin the rest, as from a body falling in (derived here). If every body falls, the star takes what they leave.
- Else the bodies keep the orbits they had, and the pair does not meet again until either changes, counted on the sheet (`uncrossed`; derived here).
- Where raising the stretches together cannot shed enough, as when a crossing calms a body stretched near 1 or a round giant takes up what a body it stirs outward gains, every stretch rises by one share of its lack to 0.99 (`STRETCH_MOST`), its tilt by half that (chosen for play).

## What a crossing of small bodies does

- The bodies whose paths reach the pair with a draw of 1 take the stretches of their equation 46, each from the heaviest, it from the second, and lean by half; the farthest past 1 is thrown out, one whose nearest point is inside the star falls in.
- Otherwise a pair of neighbours merges, weighted by the inverse cube of their orbit (their step 4), and the orbits settle as after giants with the nearest small body on either side (chosen for play); if none can hold both, they scatter unmerged (derived here).
- A body a giant stirs takes the stretch of their equation 46 from it: past 1 it is thrown out, else it moves out to the orbit whose nearest point is its old one (their step 6), the giant taking up the energy and angular momentum.

## The tide of the star

- Between crossings each planet is drawn in by the tide it raises on the Sun ([star-tides](star-tides.md), `sinkerOf`), on the track of a Sun of its cloud's metals, its radius as above, its solids the Earth's, torn as a body in gas if it is one ([gas-bodies](gas-bodies.md)). Crossings read the orbits, stretches and order it leaves.
- A planet the tide brings to where the Sun tears it falls in then, before any later crossing, and is recorded (`drawn`).

## The record

- Each encounter holds its time, the bodies touched, the giants scattered, those thrown out and fallen, each merger with its speed and heat, the mass, energy and angular momentum of those touched, kept, thrown out and fallen, and the heat; a merged body keeps its solids, gas and what it gathered by the heat it condensed at ([giant-impacts](giant-impacts.md)).

## Moons

- A moon stays with a scattered giant by its distance in Hill radii (`keptOf`): 0.54 at 0.01, 0.29 at 0.04, 0.12 at 0.1 and 0.02 at 0.35, between them by the logarithm of the distance, as Hong and others (2018, their figure 5) find over 1 to 100 million years, the planet kept or thrown out (their abstract); over their ten distances 17 percent stay (their table 1).

## Checks

- Mass, energy and angular momentum balance on every encounter to a part in 10⁹, what left counted, in drawn sets of giants and small bodies, chains and embryos round a giant.
- Every encounter settles on seven made Sun disks where crossings calm bodies stretched near 1, round giants stir bodies outward, or a fall leaves a lone round neighbour more angular momentum than its orbit holds, and on two of 10 and 20 seeds where the tide draws a body past its small neighbour, which then cross together.
- Chains of eight planets of 1 to 8 Earths from 0.1 AU at 7:6 to 3:2 all break, where Izidoro and others (2017) need at least 75 percent and probably 90 to 95; 3 stay inside 0.5 AU on the median, theirs 2 to 5, and the median mass grows 3.4 times, theirs about 3.
- The four giants of the Sun: their two fastest modes turn 3.72 and 22.5 seconds of arc a year, the same theory 3.7 and 22.3 (Minton and Malhotra 2011, their section 3.1); Jupiter and Saturn alone 3.49 and 22.2, the roots of the two's matrix.
- The set 0 above, bodies even in the logarithm of the orbit, 400 draws: at least the 32.5 percent of Matsumura and others (2013) stay.
- Embryos of 0.05 Earths 2.4 and 3.2 Hill radii from a Jupiter at 5 AU are all stirred as the gas ends, 94 percent thrown out, as Ida and others (2013, their section 2.4) find most small bodies near crossing giants thrown out or fallen.
- Their figure 4: two planets of 10⁻⁷ Suns 8 mutual Hill radii apart at 1 AU cross in 7×10⁵ years; the module gives it within twice.
- Two giants of 0.006 Suns inside the limit of Gladman, as Ford and Rasio (2008, their table 1): with the lighter a fifth, three tenths and half of the mass, the survivor's mean stretch 0.24, 0.40 and 0.63, theirs 0.20, 0.33 and 0.62, its orbit 0.84, 0.73 and 0.59 of the inner, theirs 0.81 to 0.93, 0.74 to 0.83 and 0.57; one is thrown out in 95 percent, the heavier kept.
- Three giants of 0.4 to 1.2 Jupiters from 3 AU, 4.4 Hill radii apart, as Chatterjee and others (2008): all cross; one is thrown out in 72 percent, theirs all; survivors' median stretch 0.54, theirs 0.38. None is left alone, where they leave one in 20 percent (issue #122).
- Three Jupiters at 2.5 to 7.5 AU, the set 3pl-a2 of Petrovich and others (2014): of systems that cross, 78 percent throw one out and 28 merge, theirs 66 and 20; survivors' median stretch 0.64, theirs 0.44. None falls into the star, where 37 percent of theirs lose one so, Jurić and Tremaine (2008) 20 to 32 percent of their planets and Chatterjee and others (2008) 8 percent of systems (issue #122).

## How close is close enough

- A factor of two in each bin of the published binning and a slope within the published span, as [forming-checks](forming-checks.md); the count of Sumi and others within its error and that of Mróz and others under their bound (chosen for play, wide until the final calibration).
