# Lanes of stretched giants

How giants on stretched orbits turn and stretch the orbits of small bodies beyond their reach: which fall into the star, and which cross a neighbour sooner. What giants do within their reach is in [encounters](encounters.md).
Code: `packages/nature/src/encounters.ts` (`secularOf`, `ratesOf`, `nearedOf`, `forcedOf`, `turnedOf`), `secular.ts` (`laplaceOf`, `tugsOf`, `turningOf`).
Tests: `packages/nature/test/encounters.test.ts`, `terrestrial.test.ts`.

## Known wrong

- The lane of the fast mode of Jupiter and Saturn stands at 1.86 to 1.88 AU. That of the two alone, integrated, is at 2.0 (Minton and Malhotra 2011, their figure 2), and nature's near 2.1 (Chambers 2001). The mode turns at 22.7 seconds of arc a year here and at 28.2 in nature, with which the lane is at 2.06 to 2.09 AU (computed here).
- Most of that gap is 5:2, near which the two stand, a resonance of the third order whose pull grows with the square of the stretch (Minton and Malhotra 2011, the note to their section 3.1) and which the theory does not hold. Integrated here, the two alone turn that mode at 27.1 as stretched as they are and at 23.1 with stretches of 0.005. What other giants near a resonance of a higher order miss is not counted.
- Two giants of 0.0003 to 0.001 of their star whose periods stand at 1.4 to 2.1 turn their fast mode here at 0.55 to 1.2 of its rate when integrated (10 pairs, computed here), the worst nearest a resonance of the first order, and in one they turn by another law.
- Lanes where a small body keeps step with the years of a giant, as at 3:1 of Jupiter, take no body here. Chambers (2001) names that one beside the lane of the fast mode, and not how much each takes.
- The lane is asked once, as the gas ends and after each encounter, and takes its body at once, where one takes about a million years (Chambers 2001, after a work not read here).

## The stretch giants force

- A body that is not a giant feels all giants of its disk by the theory of Laplace and Lagrange to lowest order (Minton and Malhotra 2011, their equations 2, 3 and 34 to 39). The giants trade stretch in modes, each turning at a rate of its own. The stretch they force on the body is at most the sum over the modes of each forcing over how far its rate is from the rate they turn the orbit of the body at (Matsumura and others 2013, their section 3.2; Carrera and others 2016, their appendix A).
- Two giants near a resonance of the first order, j + 1 turns to j, turn faster than by that theory, as the pull of the resonance does not average out (`nearedOf`): Malhotra and others (1989, their equations 25, 26, 44, 50 and 58), who give it for the moons of Uranus. It is taken here to lowest order in the masses and for every j up to 8, with the indirect part that 2:1 has, −2 times the ratio of the orbits (Murray and Dermott 1999, their equation 6.110 and page 257), which Malhotra and others leave out.
- It holds where the resonance beats far quicker than the orbits turn (their equation 28). So it adds to the two rates at most a tenth of that beat (chosen for play), and nothing at the resonance itself, which asks another theory.
- The nearest points of the giants lie where the start tells, else at random. Giants that cross draw them anew. A body thrown out adds its stretch at an angle drawn at random to that of the giant, as vectors (`apseOf`).
- Small bodies turn each other too, all but those whose paths reach the body's own. Where they alone turn it faster than a mode turns, it cannot keep step with that mode, which then acts as one that stands still (derived here; `turnedOf`). So the slow mode of Jupiter and Saturn has a lane at 0.64 AU for a lone body, and none among the embryos of an Earth.

## What it does

- The stretch of a body reaches at most its own plus twice the forced one (derived here). If its nearest point then comes inside the radius of the star it falls in, where Matsumura and others (2013, their section 2) and Veras and Armitage (2005) lose a body; else it keeps its orbit. Those within 3.5 Hill radii of the path of a giant are stirred instead ([encounters](encounters.md)).
- Two small bodies cross after the time of their own stretches and the forced ones together (derived here).
- Bodies struck into a giant, 1.6 percent in Matsumura and others (2013), at most 0.2 in Carrera and others (2016, their table 3), are left out.
- With all giants round there is no lane.

## Checks

- The four giants of the Sun without the near-resonances: their two fastest modes turn 3.72 and 22.5 seconds of arc a year, the same theory 3.7 and 22.3 (Minton and Malhotra 2011, their section 3.1); Jupiter and Saturn alone 3.49 and 22.2, the roots of the two's matrix.
- The five moons of Uranus of Malhotra and others (1989, their tables 1 and 3): without the near-resonances the five modes are theirs within 0.2 percent, and the fourth turns 16 percent slower than in their integration; with them all five are within 2.1 percent of it.
- Two giants of 10^-4 of their star at 1.75, 1.93, 2.06 and 2.12 times the period of the inner: both modes turn within 4 percent of their paths integrated here, where the theory alone is off by up to 23 percent, and by up to 41 without the indirect part.
- The starts of Chambers (2001) with Jupiter and Saturn as they are lose mass as his do, most into the Sun ([encounters-sun](encounters-sun.md)).
- 400 draws of the set 0 of Matsumura and others (2013), three crossing Jupiters and small bodies even in the logarithm of the orbit: at least their 32.5 percent stay.
