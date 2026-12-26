# Encounters over Sun disks

What the sheet of Sun disks holds the [encounters](encounters.md) to: chains kept whole, the stretch of giants and the planets thrown out, each against its published value.
Tests: forming `chains`, `stretch`, `round`, `free`, `free-slope`, `free-jupiters` (`forming/rows.ts`); `packages/nature/test/terrestrial.test.ts`, `encounters.test.ts`.

`pnpm forming` carries the 4000 Sun disks of [forming](forming.md) to 5 billion years into [its sheet](../generated/forming.md), each count against its published value ([verify](../verify.md)), with no encounter whose orbits do not hold its energy and angular momentum (`unsettled`). The encounters cost 9.6 ms a disk on the mean, 8.4 on the median and 411 at most, after a table of radii made in 0.2 s.

- Chains of three or more caught bodies of an Earth or more inside 1 AU: Izidoro and others (2021) keep at most 5 to 10 percent whole.
- Giants of 30 Earths or more inside 5 AU: Kipping (2013) finds a mean stretch of 0.222 and 31 percent under 0.1 (his figure 3): both out, the mean two fifths of his, as giants that cross are few (issue #394).
- Planets of 0.3 to 3 Jupiters free or beyond 10 AU: Mróz and others (2017) find 0.05 a star and at most 0.25, the law of Sumi and others 0.08: held, though as few giants cross (issue #394); how far out a crossing leaves them is issue #122.
- Planets of 0.33 to 6660 Earths free or beyond 10 AU: Sumi and others (2023) find 21 (+23/−13) a star, falling with the mass to the power 0.96 (0.69 to 1.43); the slope is held, the count a ninth of theirs (issue #125). A made system keeps only those thrown out, as records ([layout](layout.md)).

## Published starts

`terrestrial.test.ts` lays the embryos of published runs round a Sun as the gas ends, and carries them through the encounters, twelve draws a start of Chambers and four of the others; each measure holds within a factor of two of theirs (chosen for play, wide until the final calibration).

- Chambers (2001), four starts of 153 to 158 embryos, 2.5 Earths from 0.3 to 2 AU with Jupiter and Saturn, to 300 million years: the largest planet holds 0.25 to 0.96 of the mass left, his 0.33 to 0.72, and the Earth by his rule has half its mass at 27 million years in the middle and nine tenths at 39, his 20 and 54.
- His Jupiter and Saturn go on the stretched orbits they have now, and so here. Of the mass 19 percent goes from his even starts and 19 from those of two sizes, his 27 and 22, three quarters of it into the Sun, his mostly so. It goes through the lane of their fast mode, which stands nearer the Sun here ([giant-lanes](giant-lanes.md)).
- He leaves 2 to 4 planets, counting the smallest, here 3 to 9: a third of them under 0.05 Earths inside 0.5 AU, reached by no heavier neighbour's path, and in most runs one past 2 AU, where his lane stands (issue #33).
- Morbidelli and others (2009, their table 5), Jupiter at 5.4 AU and Saturn at 8.9, both round, and one body of 1, 5, 10 or 15 Earths beside them, thrown out in most runs: over the four masses it leaves Jupiter 0.017 in the slow mode and Saturn 0.034 in the fast one, theirs 0.017 and 0.042. A hundred bodies of a tenth of an Earth leave 0.002 and 0.006, theirs less than 0.001 each, as many small bodies round an orbit by a friction not carried here.
- Raymond and others (2009), their start with Jupiter and Saturn round and a disk falling as the power 1.5 of the distance, to 200 million years: 4 to 5 planets with an embryo inside 2 AU, 1.9 to 2.6 Earths in all, theirs 3 to 4 and 2.68 to 2.89. Their planetesimals do not act on each other; here they merge as any small bodies.
- Hansen (2009), 400 bodies of 0.005 Earths from 0.7 to 1 AU with Jupiter, to a billion years: a Mars of 0.02 to 0.2 Earths beyond 1.3 AU in 2 of 4 runs, his 13 of 23.
