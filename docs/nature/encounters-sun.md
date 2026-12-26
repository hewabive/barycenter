# Encounters over Sun disks

What the sheet of Sun disks holds the [encounters](encounters.md) to: chains kept whole, the stretch of giants and the planets thrown out, each against its published value.
Tests: forming `chains`, `stretch`, `round`, `free`, `free-slope`, `free-jupiters` (`forming/rows.ts`); `packages/nature/test/terrestrial.test.ts`, `encounters.test.ts`.

## Known wrong

- Of the even starts of Chambers (2001) and those of two sizes the Sun takes 16 and 12 percent of the mass, where he loses 27 and 22, most of it into the Sun. The lane that feeds it stands nearer the Sun here ([giant-lanes](giant-lanes.md)), and a body in the reach of a giant is thrown out or kept, never sent into the star.

## Over the sheet

`pnpm forming` carries the 4000 Sun disks of [forming](forming.md) to 5 billion years into [its sheet](../generated/forming.md), each count against its published value ([verify](../verify.md)), with no encounter whose orbits do not hold its energy and angular momentum (`unsettled`). The encounters cost 9.6 ms a disk on the mean, 8.4 on the median and 411 at most, after a table of radii made in 0.2 s.

- Chains of three or more caught bodies of an Earth or more inside 1 AU: Izidoro and others (2021) keep at most 5 to 10 percent whole.
- Drawn chains of eight planets of 1 to 8 Earths from 0.1 AU at 7:6 to 3:2 all break, where Izidoro and others (2017) need at least 75 percent and probably 90 to 95; 2 stay inside 0.5 AU on the median, theirs 2 to 5, and the median mass of all planets there grows 3.6 times, theirs about 3 (their figure 12; `encounters.test.ts`).
- Giants of 30 Earths or more inside 5 AU: Kipping (2013) finds a mean stretch of 0.222 and 31 percent under 0.1 (his figure 3): both out, the mean a third of his, as giants that cross are few (issue #394).
- Planets of 0.3 to 3 Jupiters free or beyond 10 AU: Mróz and others (2017) find 0.05 a star and at most 0.25, the law of Sumi and others 0.08: held, though as few giants cross (issue #394); how far out a crossing leaves them is issue #122.
- Planets of 0.33 to 6660 Earths free or beyond 10 AU: Sumi and others (2023) find 21 (+23/−13) a star, falling with the mass to the power 0.96 (0.69 to 1.43); the slope is held, the count a ninth of theirs (issue #125). A made system keeps only those thrown out, as records ([layout](layout.md)).

## The time to cross and to strike

- Zhou and others (2007, their figure 4): two planets of 10⁻⁷ Suns 8 mutual Hill radii apart at 1 AU cross in 7×10⁵ years when round and in some 10⁴ stretched by a quarter of their gap; the module gives both within twice.
- Eight bodies of 1.5×10⁻⁷ Suns, 8 to 28 radii apart and stretched by nothing to 0.9 of half their gap, followed by their orbits for 10⁶ years at most, four runs a case (computed here): where they cross, six cases, the time given is 0.2 to 5 times that of the middle run, and past 10⁶ years in the three where none does.
- Petit and others (2020, their section 6.2): with the outer of two gaps 1.6 times the inner, the inner pair waits roughly ten times longer than in an even chain; the module gives 16 times (`encounters.test.ts`).
- Round bodies of 3.3 Earths by threes from 1 AU, followed by their orbits, twelve runs a case (computed here): 4.5 and 7.3 Hill radii apart they come within a Hill radius after 7×10⁵ periods in the middle, the wider pair first in 10 of the 21 runs that do so within 1.5×10⁶, so a third nearer than the pair hastens it too. The module gives a fifteenth of that time, as Zhou and others fit chains of nine, and a two-hundredth if the third stood as near as the pair.
- A pair of 0.28 and 2.69 Earths 14 Hill radii apart at 0.01 AU of a Sun, stretched by 0.5 of half their gap, a round body of 5.94 Earths at 0.021 AU, does not strike in 8×10⁷ periods, four runs (computed here); the module gives 2×10⁷.
- The lag: of 48 pairs of 1 or 0.01 Earths, 8 to 14 Hill radii apart and stretched by 1.2 of half their gap, at 1 and 0.1 AU of a Sun and 0.07 AU of 0.2 Suns, followed by their orbits (computed here), 23 strike within 10⁶ periods, the lag's middle, 11 before its least.

## Published starts

`terrestrial.test.ts` lays the embryos of published runs round a Sun as the gas ends, and carries them through the encounters, twelve draws a start of Chambers, four of Raymond and others and 24 of the others; each measure holds within a factor of two of theirs (chosen for play, wide until the final calibration).

- Chambers (2001), four starts of 153 to 158 embryos, 2.5 Earths from 0.3 to 2 AU with Jupiter and Saturn, to 300 million years: the largest planet holds 0.34 to 0.91 of the mass left, his 0.33 to 0.72, and the Earth by his rule has half its mass at 28 million years in the middle and nine tenths at 46, his 20 and 54.
- His Jupiter and Saturn go on the stretched orbits they have now, and so here. Of the mass 21 percent goes from his even starts and 17 from those of two sizes, his 27 and 22, three quarters of it into the Sun, his mostly so. It goes through the lane of their fast mode, which stands nearer the Sun here ([giant-lanes](giant-lanes.md)).
- He leaves 2 to 4 planets, counting the smallest, here 2 to 5, 3.7 on the mean: a fifth of them under 0.05 Earths inside 0.5 AU, reached by no heavier neighbour's path, and in one run of two one past 2 AU, where his lane stands (issue #33).
- Morbidelli and others (2009, their table 5), Jupiter at 5.4 AU and Saturn at 8.9, both round, and one body of 1, 5, 10 or 15 Earths beside them, thrown out in most runs: over the four masses it leaves Jupiter 0.017 in the slow mode and Saturn 0.034 in the fast one, theirs 0.017 and 0.042. A hundred bodies of a tenth of an Earth leave 0.002 and 0.006, theirs less than 0.001 each, as many small bodies round an orbit by a friction not carried here.
- Raymond and others (2009), their start with Jupiter and Saturn round and a disk falling as the power 1.5 of the distance, to 200 million years: 1 to 4 planets with an embryo inside 2 AU, 2.4 on the mean of 96 draws, three of which leave one, and 2.2 Earths in all, theirs 3 to 4 and 2.68 to 2.89. Their planetesimals do not act on each other; here they merge as any small bodies.
- Hansen (2009), 400 bodies of 0.005 Earths from 0.7 to 1 AU with Jupiter, to a billion years: a Mars of 0.02 to 0.2 Earths beyond 1.3 AU in 2 of 24 runs, his 13 of 23 (issue #130).
- Kokubo and others (2006, their tables 1 to 3), 5 to 30 embryos 10 Hill radii apart from 0.5 to 1.5 AU, 3 to 100 g/cm² at 1 AU, without giants, to 100 to 300 million years, means of 48 draws here:

| g/cm² | Planets, theirs | Heaviest, Earths, theirs | Second, theirs    |
| ----- | --------------- | ------------------------ | ----------------- |
| 3     | 4.5, 3.9 ± 0.6  | 0.26, 0.30 ± 0.05        | 0.20, 0.22 ± 0.05 |
| 10    | 3.1, 3.4 ± 0.6  | 1.13, 1.27 ± 0.25        | 0.76, 0.66 ± 0.23 |
| 30    | 2.4, 3.0 ± 0.4  | 3.9, 3.8 ± 0.6           | 2.3, 1.8 ± 0.5    |
| 100   | 2.2, 2.3 ± 0.6  | 13, 15 ± 3               | 8.1, 6.6 ± 2.5    |

Their last blow falls some 100 million years after the first at 10 g/cm², here 20.
