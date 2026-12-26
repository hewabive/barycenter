# Encounters after the gas

The bodies of [forming](forming.md) as the gas ends are carried to an age by the prescriptions of Ida and others (2013), orbits not followed (`encountersOf`): neighbours cross when their time is up and throw out, merge, fall or scatter, and between crossings the tide of the Sun draws planets in, each a record; the moons a giant keeps are in [moon-tides](moon-tides.md). [Layout](layout.md) reads it.
Code: `packages/nature/src/encounters.ts` (`encountersOf`, `STRETCH_MOST`, `sizeOf`, `keptOf`, `crossingOf`, `secularOf`), `history.ts` (`Mark`, `historiesOf`, `seatAt`), `infall.ts` (`sinkerOf`).
Tests: `packages/nature/test/encounters.test.ts`, `forming.test.ts`; forming `unsettled`, `uncrossed`, `unstirred` (`forming/rows.ts`).

## Known wrong

- A body a giant at 0.99 (`STRETCH_MOST`) should stir stays as it was if no orbits of the two hold the energy and angular momentum, counted on the sheet (`unstirred`).
## When neighbours cross

- A giant is over 30 Earths with an escape speed above its speed round the star (Ida and others 2013, their equation 51). Radii are by [layers](layers.md), a table of seven masses by seven shares of gas (`sizeOf`), solids of the Earth's iron share, 0.32, and no ice, which would move the escape speed by a twentieth (derived here).
- Neighbours cross after the time of their equations 52 and 53, the fit of Zhou and others (2007, their equations 3 and 4) to the spacing in mutual Hill radii, mean mass and stretches, in years near 1 AU, here in periods of the mean orbit (derived here), from the last change of either, drawn once a pair and arrangement with a spread of 0.43 in its logarithm (Petit and others 2020, their section 5).
- Neighbours closer than 2√3 mutual Hill radii cross at once (their equation 1). Two giants alone cross only so, as Jupiter and Saturn keep apart; three or more after their time (their appendix A3), with the giants whose paths reach the pair when it takes the stretches of their equation 46 with a draw of 1.
- Bodies that are not giants cross so with their small neighbours (their appendix A3, 2-b) and, as they add it in step 7, a lag later, drawn even from 10^5.5 to 10^6.5 periods of the mean orbit, the time to collide of Ida and Lin (2010, their step 8; `collidingOf`), who wait the crossing alone past 10^5.5 periods, up to 11 times less (derived here); two with no small neighbour beside only inside the limit. A giant stirs a small body whose path reaches within 3.5 of its Hill radii, once for each change of either (their step 6).
- They keep one clock, each crossing after the last; here each pair its own, as zones far apart grow at once.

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

- The bodies whose paths reach the pair with a draw of 1 take the stretches of their equation 46, each from the heaviest, it from the second, and lean by half; the farthest past 1 is thrown out, the rest keeping their stretch over its (their equation 47); one whose nearest point is inside the star falls in.
- Otherwise a pair of neighbours merges, weighted by the inverse cube of their orbit (their step 4), and the orbits settle as after giants with the nearest small body on either side (chosen for play); if none can hold both, they scatter unmerged (derived here).
- A body a giant stirs takes the stretch of their equation 46 from it: past 1 it is thrown out, else it moves out to the orbit whose nearest point is its old one (their step 6), the giant taking up the energy and angular momentum.

## The tide of the star

- Between crossings each planet is drawn in by the tide it raises on the Sun ([star-tides](star-tides.md), `sinkerOf`), on the track of a Sun of its cloud's metals, its radius as above, its solids the Earth's, torn as a body in gas if it is one ([gas-bodies](gas-bodies.md)). Crossings read the orbits, stretches and order it leaves.
- A planet the tide brings to where the Sun tears it falls in then, before any later crossing, and is recorded (`drawn`).

## The record

- Each encounter holds its time, the bodies touched, the giants scattered, those thrown out and fallen, each merger with its speed and heat, the mass, energy and angular momentum of those touched, kept, thrown out and fallen, and the heat; a merged body keeps its solids, gas and what it gathered by the heat it condensed at ([giant-impacts](giant-impacts.md)).
- It holds too the orbit, stretch and lean of each body touched before and of each kept after. On a planet it leaves a mark (`Mark`): its time, the solids and gas held from then on ([struck-gas](struck-gas.md)), both orbits, and for a merger both masses, the speed, the heat and the record of the lighter. The marks of a planet follow the heavier part of each merger (`historiesOf`).
- A mark widens or narrows the orbit the planet comes on by the ratio of a (1 − e²) after it to that before it, and sets its stretch and lean, so the tide between two marks is no part of them, an orbit the planet's own tide has rounded, which keeps a (1 − e²), is moved as if it had not, and a planet none meets keeps the orbit it had as the gas ended (`seatAt`; derived here). What is read of the marks is on [gathering](gathering.md).
- Left out: the module reckons an encounter with the stretch it knows, not the one that tide has rounded, so the stretch a mark leaves is the module's and only the size of the orbit follows the momentum.

## Checks

- Mass, energy and angular momentum balance on every encounter to a part in 10⁹, what left counted, in drawn sets of giants and small bodies, chains and embryos round a giant.
- Every encounter settles on seven made Sun disks where crossings calm bodies stretched near 1, round giants stir bodies outward, or a fall leaves a lone round neighbour more angular momentum than its orbit holds, and on two of 10 and 20 seeds where the tide draws a body past its small neighbour, which then cross together.
- Where no tide draws them the marks lead each planet of 60 draws of giants and small bodies to the orbit the module ends it on, to the last digit; with the tide of a Sun carried between the marks, each of 30 draws to a part in 10⁴.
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
