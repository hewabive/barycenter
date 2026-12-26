# Encounters after the gas

The bodies of [forming](forming.md) as the gas ends are carried to an age by the prescriptions of Ida and others (2013), orbits not followed (`encountersOf`): neighbours cross when their time is up and throw out, merge, fall or scatter, and between crossings the tide of the Sun draws planets in, each a record; the moons a giant keeps are in [moon-tides](moon-tides.md). [Layout](layout.md) reads it.
Code: `packages/nature/src/encounters.ts` (`encountersOf`, `STRETCH_MOST`, `sizeOf`, `keptOf`, `crossingOf`), `history.ts` (`Mark`, `historiesOf`, `seatAt`), `infall.ts` (`sinkerOf`).
Tests: `packages/nature/test/encounters.test.ts`, `forming.test.ts`; forming `unsettled`, `uncrossed`, `unstirred` (`forming/rows.ts`).

## Known wrong

- A body a giant at 0.99 (`STRETCH_MOST`) should stir stays as it was if no orbits of the two hold the energy and angular momentum, counted on the sheet (`unstirred`).
## When neighbours cross

- A giant is over 30 Earths with an escape speed above its speed round the star (Ida and others 2013, their equation 51). Radii are by [layers](layers.md), a table of seven masses by seven shares of gas (`sizeOf`), a body under 0.01 Earths as dense as one of 0.01 (to 0.0001 within 1 percent of the layers, tested), solids of the Earth's iron share, 0.32, and no ice, which would move the escape speed by a twentieth (derived here).
- Neighbours cross after the time Zhou and others (2007, their equations 3 and 4) fit to the spacing in mutual Hill radii, mean mass and stretches, in years near 1 AU, here in periods of the mean orbit (derived here), from the last change of either, drawn once a pair and arrangement with a spread of 0.43 in its logarithm (Petit and others 2020, their section 5).
- The stretch in it is the mean of the two over half the gap, 1 where opposed paths touch (Zhou and others 2007, their equations 1 and 2), followed up to 0.9 and held there above (`CROSSING`). Ida and Lin (2010, their equation 16) and Ida and others (2013, their equation 53) keep the constants and take half of it, which makes a stretched pair wait 10 to 5000 times longer: it is not followed.
- Beside a third small body the spacing in it is that of an even chain of the same generalised spacing, 2 δ₁ δ₂ / (δ₁ + δ₂), each δ a gap over the farther orbit, the nearer neighbour counted (Petit and others 2020, their equation 45).
- Neighbours closer than 2√3 mutual Hill radii cross at once (Zhou and others 2007, their equation 1). Two giants alone cross only so, as Jupiter and Saturn keep apart; three or more after their time (their appendix A3), with the giants whose paths reach the pair when it takes the stretches of their equation 46 with a draw of 1.
- Bodies that are not giants cross so with their small neighbours (their appendix A3, 2-b) and, as they add it in step 7, a lag later, drawn even from 10^5.5 to 10^6.5 periods of the mean orbit, the time to collide of Ida and Lin (2010, their step 8; `collidingOf`), who wait the crossing alone past 10^5.5 periods, up to 11 times less (derived here); two with no small neighbour beside only inside the limit. A giant stirs a small body in its reach, after a time drawn for the two ([giant-lanes](giant-lanes.md)).
- They keep one clock, each crossing after the last; here each pair its own, as zones far apart grow at once.

- Each pair draws from a stream keyed to its two bodies and to how often each has changed (`drawsOf`, `mergedId`), so a body added or gone moves only the encounters it has part in.

## What a crossing of giants does

- In 30 percent of crossings of three or more, two drawn at random merge (their appendix A2) where their paths cross or touch, at a point and radial motions drawn at random, with their momentum (derived here); the heat is half the reduced mass times their speed apart squared, the blow's speed adding their escape speed.
- Otherwise each takes the stretch of their equation 46, the heaviest's mass over the two's times their escape speed over the speed round the star, times a Rayleigh draw of mean square 1 (their equations 37 and 38), the heaviest from the second; the farthest past 1 is thrown out with no energy (their equations 45 and 50). Orbits lean by half their stretch in radians (their section 2.3).
- A lone survivor takes a stretch drawn about their equation 41, the share of angular momentum the lost body took, a third of it wide, below 1 (their equation 43). Two or more take their equation 48: one, weighted by its mass squared, goes in with the energy left (their equation 50), the others out to a nearest point of their equation 49. If none passes 1, all keep their stretches, the lighter moved out to a nearest point at their old orbit (their equation 9).
- A body that is not a giant is taken only where a giant on its new orbit reaches it, and is then stirred in its time (below).
- Farther off it falls into the star or keeps its orbit by the stretch the giants force on it, as the gas ends and after each encounter ([giant-lanes](giant-lanes.md)).
- After each crossing the orbits kept are scaled together to hold the energy less what was thrown out, fell or became heat; a body thrown out takes the angular momentum left, else the orbits spread by rank or their stretches move together until it is held (derived here). A body that falls takes its energy and the angular momentum of a path grazing the star ([star-life](star-life.md)).
- If none can hold it and a body fell, the orbits kept take their drawn stretches scaled to the energy and the star's spin the rest, as from a body falling in (derived here). If every body falls, the star takes what they leave.
- Else the bodies keep the orbits they had, and the pair does not meet again until either changes, counted on the sheet (`uncrossed`; derived here).
- Where raising the stretches together cannot shed enough, as when a crossing calms a body stretched near 1 or a round giant takes up what a body it stirs outward gains, every stretch rises by one share of its lack to 0.99 (`STRETCH_MOST`), its tilt by half that (chosen for play).

## What a crossing of small bodies does

- The bodies whose paths reach the pair with a draw of 1 take the stretches of their equation 46, each from the heaviest, it from the second, and lean by half; the farthest past 1 is thrown out, the rest keeping their stretch over its (their equation 47); one whose nearest point is inside the star falls in.
- Otherwise a pair of neighbours merges, weighted by the inverse cube of their orbit (their step 4), and the orbits settle as after giants with the nearest small body on either side (chosen for play); if none can hold both, they scatter unmerged (derived here).
- A body a giant stirs takes the stretch of their equation 46 from it. Past 1 it is thrown out, and the giant adds to its own, at an angle drawn at random, the stretch a lone survivor takes (derived here; checked on [Sun disks](encounters-sun.md)). Else it moves out to the orbit whose nearest point is its old one (their step 6), the giant taking up the energy and angular momentum.

## The tides

- Between crossings each planet is drawn in by the tide it raises on the Sun ([star-tides](star-tides.md), `sinkerOf`), on the track of a Sun of its cloud's metals, its radius as above, its solids the Earth's, torn as a body in gas if it is one ([gas-bodies](gas-bodies.md)). Crossings read the orbits, stretches and order it leaves.
- A planet the tide brings to where the Sun tears it, or an encounter to a nearest point inside the Sun, falls in then, before any later crossing, and is recorded (`drawn`).
- Its own tide rounds it meanwhile and keeps its a (1 − e²) (`roundedBy`): one face to its star, it yields as cold rock softened by its heat, or in gas by its waves over its solids at the middle of their spread ([days and held spins](spin-lock.md), `brakingOf`). A crossing this puts off waits (`CALMED`, chosen for play).

## The record

- Each encounter holds its time, the bodies touched, the giants scattered, those thrown out and fallen, each merger with its speed and heat, the mass, energy and angular momentum of those touched, kept, thrown out and fallen, and the heat; a merged body keeps its solids, gas and what it gathered by the heat it condensed at ([giant-impacts](giant-impacts.md)).
- It holds too the orbit, stretch and lean of each body touched before and of each kept after. On a planet it leaves a mark (`Mark`): its time, the solids and gas held from then on ([struck-gas](struck-gas.md)), both orbits, and for a merger both masses, the speed, the heat and the record of the lighter. The marks of a planet follow the heavier part of each merger (`historiesOf`).
- A mark widens or narrows the orbit the planet comes on by the ratio of a (1 − e²) after it to that before it, and sets its stretch and lean, so the tide between two marks is no part of them, an orbit the planet's own tide has rounded, which keeps a (1 − e²), is moved as if it had not, and a planet none meets keeps the orbit it had as the gas ended (`seatAt`; derived here). What is read of the marks is on [gathering](gathering.md).
- Left out: the record rounds a planet by its made body, with ice, spin and the draw of its waves, so its stretch at an encounter may differ.

## Checks

- Mass, energy and angular momentum balance on every encounter to a part in 10⁹, what left counted, in drawn sets of giants and small bodies, chains and embryos round a giant.
- An Earth stretched 0.5 round 0.1 Suns is round in 0.05 million years at 0.01 AU and 5 at 0.02, and holds 0.035 after a billion at 0.05; Driscoll and Barnes (2015, their section 4.1): 1, 100, and 0.002 after ten billion.
- The time to cross and the lag against orbits followed: [Sun disks](encounters-sun.md).
- Every encounter settles on seven made Sun disks where crossings calm bodies stretched near 1, round giants stir bodies outward, or a fall leaves a lone round neighbour more angular momentum than its orbit holds, and on a start where the tide draws a heavy body past its light neighbour, which then cross.
- Where no tide draws them the marks lead each planet of 60 draws of giants and small bodies to the orbit the module ends it on, to the last digit; with the tide of a Sun carried between the marks, each of 30 draws to a part in 10⁴.
- Embryos of 0.05 Earths 2.4 Hill radii from a round Jupiter at 5 AU are all stirred, 99 percent thrown out, and none 3.2 from it, as Ida and others (2013, their section 2.4) find most small bodies near crossing giants thrown out or fallen.
- Two giants of 0.006 Suns inside the limit of Gladman, as Ford and Rasio (2008, their table 1): with the lighter a fifth, three tenths and half of the mass, the survivor's mean stretch 0.24, 0.40 and 0.63, theirs 0.20, 0.33 and 0.62, its orbit 0.84, 0.73 and 0.59 of the inner, theirs 0.81 to 0.93, 0.74 to 0.83 and 0.57; one is thrown out in 95 percent, the heavier kept.
- Three giants of 0.4 to 1.2 Jupiters from 3 AU, 4.4 Hill radii apart, as Chatterjee and others (2008): all cross; one is thrown out in 72 percent, theirs all; survivors' median stretch 0.54, theirs 0.38. None is left alone, where they leave one in 20 percent (issue #122).
- Three Jupiters at 2.5 to 7.5 AU, the set 3pl-a2 of Petrovich and others (2014): of systems that cross, 78 percent throw one out and 28 merge, theirs 66 and 20; survivors' median stretch 0.64, theirs 0.44. None falls into the star, where 37 percent of theirs lose one so, Jurić and Tremaine (2008) 20 to 32 percent of their planets and Chatterjee and others (2008) 8 percent of systems (issue #122).

## How close is close enough

- A factor of two in each bin of the published binning and a slope within the published span, as [forming-checks](forming-checks.md); the count of Sumi and others within its error and that of Mróz and others under their bound (chosen for play, wide until the final calibration).
