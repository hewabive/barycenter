# Encounters over Sun disks

What the sheet of Sun disks holds the [encounters](encounters.md) to: chains kept whole, the stretch of giants and the planets thrown out, each against its published value; the chains are told and not held, as theirs are only reckoned.
Tests: forming `chains`, `stretch`, `round`, `free`, `free-slope`, `free-jupiters` (`forming/rows.ts`); `packages/nature/test/terrestrial.test.ts`, `encounters.test.ts`.

## Known wrong

- The starts of Chambers (2001) leave too many: among 2.6 planets of over 0.05 Earths inside 2 AU, 2.1 single embryos, stretched by 0.26 in the middle, stay there and 8 bodies past it, where he leaves 2 to 4 in all, the rest swept up or fallen into the Sun. Hits alone take them here. The resonances of Jupiter's period, not followed, may clear them there (unchecked).
- How often passes throw a small body out is held to nothing: where the swarms of 5 Earths followed by their orbits lost a body, their energy broke (computed here). By Goldreich and others (2004, their equation 114, to the order of magnitude) bodies of 0.08 Earths 20 AU from 0.4 Suns take 6×10¹² years to throw each other out (computed here).

## Over the sheet

`pnpm forming` carries the 4000 Sun disks of [forming](forming.md) to 5 billion years into [its sheet](../generated/forming.md), each count against its published value ([verify](../verify.md)), with no encounter whose orbits do not hold its energy and angular momentum (`unsettled`). The encounters cost 9.6 ms a disk on the mean, 8.4 on the median and 411 at most, after a table of radii made in 0.2 s.

- Chains of three or more caught bodies of an Earth or more inside 1 AU: Izidoro and others (2021) keep at most 5 to 10 percent whole.
- Drawn chains of eight planets of 1 to 8 Earths from 0.1 AU at 7:6 to 3:2 all break, where Izidoro and others (2017) need at least 75 percent and probably 90 to 95; 2 stay inside 0.5 AU on the median, theirs 2 to 5, and the median mass of all planets there grows 3.0 times, theirs about 3 (their figure 12; `encounters.test.ts`).
- Giants of 30 Earths or more inside 5 AU: Kipping (2013) finds a mean stretch of 0.222 and 31 percent under 0.1 (his figure 3): both out, the mean a third of his, as giants that cross are few (issue #394).
- Planets of 0.3 to 3 Jupiters free or beyond 10 AU: Mróz and others (2017) find 0.05 a star and at most 0.25, the law of Sumi and others 0.08: held, though as few giants cross (issue #394); how far out a crossing leaves them is issue #122.
- Planets of 0.33 to 6660 Earths free or beyond 10 AU: Sumi and others (2023) find 21 (+23/−13) a star, falling with the mass to the power 0.96 (0.69 to 1.43); the slope is held, the count a ninth of theirs (issue #125). A made system keeps only those thrown out, as records ([layout](layout.md)).

## The time to cross and to strike

- Zhou and others (2007, their figure 4): two planets of 10⁻⁷ Suns 8 mutual Hill radii apart at 1 AU cross in 7×10⁵ years when round and in some 10⁴ stretched by a quarter of their gap; the time of two here gives both within twice.
- Eight bodies of 1.5×10⁻⁷ Suns, 8 to 28 radii apart and stretched by nothing to 0.9 of half their gap, followed by their orbits for 10⁶ years at most, four runs a case (computed here): where they cross, six cases, the time of two is 0.2 to 5 times that of the middle run, and past 10⁶ years in the three where none does.
- Petit and others (2020, their section 6.2): with the outer of two gaps 1.6 times the inner, the inner pair waits roughly ten times longer than in an even chain; the module gives 16 times (`encounters.test.ts`).
- Round bodies of 3.3 Earths by threes from 1 AU, followed by their orbits, twelve runs a case (computed here): 4.5 and 7.3 Hill radii apart they come within a Hill radius after 7×10⁵ periods in the middle, the wider pair first in 10 of the 21 runs that do so within 1.5×10⁶, so a third nearer than the pair hastens it too. The module gives a fifteenth of that time, as Zhou and others fit chains of nine, and a two-hundredth if the third stood as near as the pair.
- A pair of 0.28 and 2.69 Earths 14 Hill radii apart at 0.01 AU of a Sun, stretched by 0.5 of half their gap, a round body of 5.94 Earths at 0.021 AU, does not strike in 8×10⁷ periods, four runs (computed here); here they never cross, as the third stands over 20 Hill radii off.
- Alone, two of 0.18 Earths at 0.0134 AU, 8 to 14 Hill radii apart, relativity and the bulge of the star in, need not strike: 30 of 48 do within 2×10⁶ periods, and in 17 of the others the nearest points stay aside, so that the paths hardly cross (computed here). A third body unlocks them: of 80 even trios of 0.01 to 1 Earths at 0.0134 to 0.1 AU, 78 strike in that time. The law has no share of pairs that stay locked.
- Swarms of equal bodies, evenly apart, followed by their orbits, and here on the mean of 40 to 100 draws (computed here):

| Swarm                                                    | After, years    | Followed                        | Here             |
| -------------------------------------------------------- | --------------- | ------------------------------- | ---------------- |
| Hits, 12 of 1 Earth, 0.05 to 0.19 AU, stretched by 0.03  | 10², 10³, 10⁴   | 0.7, 3.3, 5.2 (six runs)        | 0.8, 3.4, 7.1    |
| Hits, 24 of 0.1 Earths, 0.7 to 1.4 AU, stretched by 0.04 | 1.7, 3 ×10⁶     | 6, 6 (one run)                  | 8.6, 10.9        |
| Stretch, 30 of 0.1 Earths, 8 to 19 AU, from 0.02         | 1, 10, 32 ×10⁶  | 0.042, 0.077, 0.108 (four runs) | 0.04, 0.08, 0.11 |
| Stretch, 20 of 1 Earth, 8 to 27 AU, from 0.02            | 1, 10, 100 ×10⁶ | 0.09, 0.18, 0.27 (four runs)    | 0.09, 0.19, 0.35 |
| Stretch, 12 of 5 Earths, 8 to 26 AU, from 0.02           | 1, 10, 32 ×10⁶  | 0.20, 0.31, 0.36 (five runs)    | 0.18, 0.35, 0.45 |

## Published starts

`terrestrial.test.ts` lays the embryos of published runs round a Sun as the gas ends, and carries them through the encounters, four draws a start of Chambers, two and eight of Raymond and others, 12 of Hansen and 96 of Kokubo and others; each measure holds within a factor of two of theirs (chosen for play, wide until the final calibration) but the planets left from the starts of Chambers and the angular momentum lacking, told at the end.

- Chambers (2001), four starts of 153 to 158 embryos, 2.5 Earths from 0.3 to 2 AU with Jupiter and Saturn, stretched by up to 0.01 in half the draws and 0.1 in the others, as his, to 300 million years: the largest planet holds 0.53 of the mass left on the mean, his 0.33 to 0.72, and the Earth by his rule has half its mass at 20 million years in the middle and nine tenths at 71, his 20 and 54.
- In their first hundred thousand years his even embryos strike 17 times where calm and 6 where stirred, his 24 and 3.
- His Jupiter and Saturn go on the stretched orbits they have now, and so here. Of the mass 20 percent goes from his even starts and 38 from those of two sizes, his 27 and 22, nearly all of it into the Sun, as his. It goes through the lane of their fast mode, which stands nearer the Sun here ([giant-lanes](giant-lanes.md)).
- Morbidelli and others (2009, their table 5), Jupiter at 5.4 AU and Saturn at 8.9, both round, and one body of 1, 5, 10 or 15 Earths beside them, thrown out in most runs: over the four masses it leaves Jupiter 0.017 in the slow mode and Saturn 0.034 in the fast one, theirs 0.017 and 0.042. A hundred bodies of a tenth of an Earth leave 0.002 and 0.006, theirs less than 0.001 each, as many small bodies round an orbit by a friction not carried here.
- Raymond and others (2007, their table 1), embryos 5 to 10 mutual Hill radii apart, to 200 million years: round the Sun, 75 of 4.95 Earths from 0.5 to 4 AU leave 0.9 planets a run in its habitable zone, of 1.1 Earths in the mean; theirs 1, of 1 Earth. Round 0.6 Suns, 100 of 0.75 Earths from 0.12 to 1 AU leave 2.3, of 0.07 Earths; theirs 7 in four runs, of 0.06 to 0.18 (issue #130).
- Raymond and others (2009), their start with Jupiter and Saturn round and a disk falling as the power 1.5 of the distance, to 200 million years: on the mean of twelve draws 3.7 planets with an embryo inside 2 AU, 2 to 5 a draw, and 2.4 Earths in all, theirs 3 to 4 and 2.68 to 2.89 (the test takes two draws). Their planetesimals do not act on each other; here they merge as any small bodies.
- Hansen (2009), 400 bodies of 0.005 Earths from 0.7 to 1 AU with Jupiter, to a billion years: a Mars of 0.02 to 0.2 Earths beyond 1.3 AU in 46 of 96 runs, his 13 of 23 (the test takes the first twelve).
- Kokubo and others (2006, their tables 1 to 3), 5 to 30 embryos 10 Hill radii apart from 0.5 to 1.5 AU, 3 to 100 g/cm² at 1 AU, without giants, to 100 to 300 million years, means of 96 draws here; at 10 g/cm² the last blow falls 84 million years after the first, theirs 105 ± 58:

| g/cm² | Planets, theirs | Heaviest, Earths, theirs | Second, theirs    |
| ----- | --------------- | ------------------------ | ----------------- |
| 3     | 4.7, 3.9 ± 0.6  | 0.30, 0.30 ± 0.05        | 0.20, 0.22 ± 0.05 |
| 10    | 3.3, 3.4 ± 0.6  | 1.24, 1.27 ± 0.25        | 0.71, 0.66 ± 0.23 |
| 30    | 3.0, 3.0 ± 0.4  | 3.8, 3.8 ± 0.6           | 1.9, 1.8 ± 0.5    |
| 100   | 2.5, 2.3 ± 0.6  | 13, 15 ± 3               | 6.8, 6.6 ± 2.5    |

- Two giants of 0.006 Suns in Gladman's limit, as Ford and Rasio (2008, their table 1): with the lighter a fifth, three tenths and half of the mass, survivors' mean stretch 0.19, 0.31 and 0.60, theirs 0.20, 0.33 and 0.62, at 0.85, 0.77 and 0.59 of the inner orbit, theirs 0.81 to 0.93, 0.74 to 0.83 and 0.57; each of 64 runs throws the lighter out.
- Three giants of 0.4 to 1.2 Jupiters from 3 AU, 4.4 Hill radii apart, as Chatterjee and others (2008): all cross; one is thrown out in 83 percent, theirs all; survivors' median stretch 0.45, theirs 0.38. One is left alone in 3 percent, theirs 20, and one falls into the star in 3, theirs 8.
- Three Jupiters at 2.5 to 7.5 AU, the set 3pl-a2 of Petrovich and others (2014): of systems that cross, 78 percent throw one out and 16 merge, theirs 66 and 20; survivors' median stretch 0.48, theirs 0.44. One falls into the star in 2 percent, where 37 percent of theirs do and Jurić and Tremaine (2008) 20 to 32 percent of their planets (issue #122).
- With four times the steps the median stretches of the last two are 0.45 and 0.51, and 16 and 9 percent lose one to the star: giants that end closest to it are followed longest.

What the starts are, and what is left of the angular momentum they lack against round, flat orbits:

- Two kinds: the chains of Izidoro and others are planets near the star, where bodies strike before they stretch each other; the others are embryos past 0.3 AU, where the fall of two onto each other lends what their merging lacks.
- Light bodies beside the embryos: a thousand in all runs of Raymond and others, half the mass in the starts of two sizes of Chambers, none in his even ones, nor in those of Hansen, Kokubo and Izidoro.
- Raymond and others: a share of 0.017 is lacking in the middle of twelve draws, theirs 0.003 where the Earth's last blow falls before 100 million years and 0.010 after it, as few light bodies are then left to round the orbits (their section 5).
- Chambers: 0.014 from his even starts and 0.022 from those of two sizes in the middle, 0.009 and 0.013 without the embryos under 0.05 Earths, his 0.005 to 0.006; he puts it to the friction among his many embryos (his section 4.3).
- So the blow is not what is too strong. Kokubo and Genda (2010), 16 embryos of 2.3 Earths from 0.5 to 1.5 AU and nothing lighter: blows that make over half an Earth come at 1.35 times the escape speed at the root of the mean square, theirs 1.40, and the two heaviest end stretched by 0.07 and 0.13, theirs about 0.1. The friction among the bodies laid counts here ([encounters-clock](encounters-clock.md)); what else lacks is not known (issue #428).
