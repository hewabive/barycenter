# Encounters after the gas

The bodies of [forming](forming.md), eating on ([feeding](feeding.md)), are carried to an age by the prescriptions of Ida and others (2013), only giants followed (`encountersOf`): neighbours cross when their time is up, and small bodies whose paths meet strike and stretch each other at their own rates ([encounters-clock](encounters-clock.md)); they throw out, merge, fall or scatter, and between crossings the tide of the Sun draws planets in, each a record; the moons giants keep: [moon-tides](moon-tides.md). [Layout](layout.md) reads it.
Code: `packages/nature/src/encounters.ts` (`encountersOf`, `STRETCH_MOST`, `sizeOf`, `keptOf`), `meetings.ts` (`meetingsOf`), `history.ts` (`Mark`, `historiesOf`, `seatAt`), `infall.ts` (`sinkerOf`).
Tests: `packages/nature/test/encounters.test.ts`, `meetings.test.ts`, `forming.test.ts`; forming `unsettled`, `numberless`, `uncrossed`, `unstirred` (`forming/rows.ts`).

## Known wrong

- A body a giant at 0.99 (`STRETCH_MOST`) should stir stays as it was if no orbits of the two hold the energy and angular momentum, counted (`unstirred`).
- The inner edge of the gas stays where it is as the disk goes ([forming](forming.md)), so it draws no chain apart; Izidoro and others (2017, their section 8), whose edge is fixed too, name its moving among what may break chains. No size for it is known here.

## What a crossing of giants does

- A giant is over 30 Earths with an escape speed above its speed round the star (Ida and others 2013, their equation 51). Radii are by [layers](layers.md), a table of seven masses by seven shares of gas (`sizeOf`), a body under 0.01 Earths as dense as one of 0.01 (to 0.0001 within 1 percent, tested), solids of the Earth's iron share, 0.32, and no ice, which would move the escape speed by a twentieth (derived here).
- The giants that cross, the pair and those whose paths reach it, are followed body by body, each pulled by the star and the others (`scatter`), from places and nearest points drawn at random, their leans opposed; a pair whose paths lie apart is first stretched to touch, and leans as much. The energy moves by 4×10⁻⁵ in 6000 turns.
- Two that touch merge; one at the star's surface falls in and moves the star; one unbound, a hundred times past the widest first orbit, is thrown out (chosen for play). Orbits are read round the star and the bodies nearer to it (derived here).
- They are followed until the energy and angular momentum of each pair keep it apart for good (Gladman 1993, his equations 12 and 13), or for 10⁶ steps a system (`STEPS`; chosen for play, for cost). If a pair still crosses, the giant of least mass over orbit is thrown out and the others go in by its energy (derived here).
- A body that is not a giant is taken only where a giant on its new orbit reaches it, and is then stirred in its time (below).
- Farther off it falls into the star or keeps its orbit by the stretch the giants force on it, as the gas ends and after each encounter ([giant-lanes](giant-lanes.md)).
- After each crossing the orbits kept are scaled together to hold the energy less what was thrown out, fell or became heat; a small body thrown out takes the angular momentum left, else the orbits spread by rank or their stretches move together until it is held (derived here). A body that falls takes its energy and the angular momentum of a path grazing the star ([star-life](star-life.md)).
- If none can hold it and a body fell or was thrown out, the orbits kept take their drawn stretches scaled to the energy and the star's spin the rest (derived here). If all fall, the star takes what they leave.
- Else the bodies keep their orbits, and the pair does not meet again until either changes (`uncrossed`; derived here).
- Where raising the stretches together cannot shed enough, as when a round giant takes up what a body it stirs outward gains, every stretch rises by one share of its lack to 0.99 (`STRETCH_MOST`), its tilt by half that (chosen for play).

## What small bodies do to each other

- A pair whose paths meet strikes, or passes and stretches each other, at rates of its own ([encounters-clock](encounters-clock.md)). Near the star, where they pass faster than their escape speed, bodies strike before they stretch, and far out they stretch first (Goldreich, Lithwick and Sari 2004, their sections 3.1 and 11.2; Petrovich and others 2014, their section 3.1).
- A strike merges the two, holding their angular momentum, at a point and radial motions drawn at random; paths apart are stretched to touch, the fall of the two onto each other lending the energy, out of the speed and heat of the blow (derived here).
- What the fall cannot lend, the small neighbours of their row pay, nearest first, each orbit moving at most by the stretch of equation 46 of Ida and others (2013), until it is paid; else nothing moves and the pair waits until either changes (`uncrossed`; derived here).
- Passes gather on a body until its squared stretch or lean has changed by twice itself and the square of its Hill radius (`LUMP`; chosen for play: once and three times give the same swarms and embryos). Then it moves in one encounter with those it meets that gathered half as much, and the strongest stirrer of each.
- What passes give is a walk: stretch and lean each move by normal draws on two axes, whose squares sum to the gain on the mean, and what friction takes shrinks them (derived here). The logarithm of the orbit moves by a normal draw of four fifths of the squared gain in stretch (`WANDER`; derived here, for pushes that point any way).
- The orbits of those that moved then draw together or spread by rank until they hold their energy and angular momentum (derived here). One stretched past 1 is thrown out, the farthest past it with what is then left over; one whose nearest point lies in the star falls in.
- A body a giant stirs takes the stretch of their equation 46 from it. Past 1 it is thrown out, and the giant adds to its own, at an angle drawn at random (derived here), a stretch drawn about their equation 41, the share of angular momentum the lost body took, a third of it wide, below 1 (their equation 43; [checked](encounters-sun.md)). Else it moves out to the orbit whose nearest point is its old one (their step 6), the giant taking up the energy and angular momentum.

## The tides

- Between crossings each planet is drawn in by the tide it raises on the Sun ([star-tides](star-tides.md), `sinkerOf`) on the track of a Sun of its cloud's metals, its radius as above, its solids the Earth's, torn as a body in gas if it is one ([gas-bodies](gas-bodies.md)). Crossings read the orbits, stretches and order it leaves.
- A planet the tide brings to where the Sun tears it, or an encounter to a nearest point inside the Sun, falls in then, before any later crossing, and is recorded (`drawn`).
- Its own tide rounds it meanwhile and keeps its a (1 − e²) (`roundedBy`): one face to its star, it yields as cold rock softened by its heat, or in gas by its waves over its solids at the middle of their spread ([days and held spins](spin-lock.md), `brakingOf`). A crossing this puts off waits (`CALMED`, chosen for play).
- A step ends where the tide brings two small neighbours so close that they cross at once. A pair within a billionth of that gap counts as there (`AT_EDGE`; derived here: at a stretch of 0.99 the last digit of the stretch moves the orbit by 1 part in 10¹⁴, so rounding cannot take the pair back out and end the next step at the same place).

## The record

- Each encounter holds its time, the bodies touched, the giants scattered, each merger with its speed and heat, the mass, energy and angular momentum of those touched, kept, thrown out and fallen, and the heat; a merged body keeps its solids, gas and what it gathered by the heat it condensed at ([giant-impacts](giant-impacts.md)).
- It holds too the orbit, stretch and lean of each body touched before and of each kept after. On a planet it leaves a mark (`Mark`): its time, the solids and gas held from then on ([struck-gas](struck-gas.md)), both orbits, and for a merger both masses, the speed, the heat and the record of the lighter. The marks of a planet follow the heavier part of each merger (`historiesOf`). Passes in a row are one mark until they have moved its orbit or stretch as far as eating must to leave one ([feeding](feeding.md)).
- A mark widens or narrows the orbit the planet comes on by the ratio of a (1 − e²) after it to that before it, and sets its stretch and lean, so the tide between two marks is no part of them, an orbit its own tide has rounded is moved as if it had not, and a planet none meets keeps the orbit it had as the gas ended (`seatAt`; derived here). What reads them: [gathering](gathering.md).
- Left out: the record rounds a planet by its made body, with ice, spin and the draw of its waves, so its stretch may differ.

## Checks

- Mass, energy and angular momentum balance on every encounter to a part in 10⁹.
- An Earth stretched 0.5 round 0.1 Suns is round in 0.05 million years at 0.01 AU and 5 at 0.02, and holds 0.035 after a billion at 0.05; Driscoll and Barnes (2015, their section 4.1): 1, 100, and 0.002 after ten billion.
- The time to cross, swarms of small bodies and crossings of giants against orbits followed: [Sun disks](encounters-sun.md).
- A swarm read at six ages has at each the encounters it has on the way to the last, to the last digit, with a tide and without.
- Every encounter settles on seven made Sun disks where that is hard, as where a fall leaves a lone round neighbour too much angular momentum, and on a start where the tide draws a heavy body past its light neighbour.
- Where no tide draws them the marks lead each planet of 60 draws of giants and small bodies to the orbit the module ends it on, to the last digit; with the tide of a Sun carried between the marks, each of 40 draws to a part in 10⁴.
- Embryos of 0.05 Earths 2.4 Hill radii from a round Jupiter at 5 AU are all stirred, 99 percent thrown out, and none 3.2 from it, as Ida and others (2013, their section 2.4) find of most near crossing giants.

## How close is close enough

- A factor of two in each bin of the published binning and a slope within the published span, as [forming-checks](forming-checks.md); the count of Sumi and others within its error and that of Mróz and others under their bound (chosen for play, wide until the final calibration).
