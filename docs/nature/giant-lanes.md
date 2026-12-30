# Lanes of stretched giants

How giants on stretched orbits turn and stretch the orbits of small bodies beyond their reach: which fall into the star, and which cross a neighbour sooner. How far the reach of a giant goes and how long a body in it waits stands here too; what it then does is in [encounters](encounters.md).
Code: `packages/nature/src/encounters.ts` (`secularOf`, `ratesOf`, `nearedOf`, `forcedOf`, `turnedOf`, `reachedOf`, `clearingOf`), `secular.ts` (`laplaceOf`, `tugsOf`, `turningOf`).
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

- The stretch of a body reaches at most its own plus twice the forced one (derived here). If its nearest point then comes inside the radius of the star it falls in, where Matsumura and others (2013, their section 2) and Veras and Armitage (2005) lose a body; else it keeps its orbit. Those in the reach of a giant are stirred instead (below).
- Two small bodies cross after the time of their own stretches and the forced ones together (derived here).
- Bodies struck into a giant, 1.6 percent in Matsumura and others (2013), at most 0.2 in Carrera and others (2016, their table 3), are left out.
- With all giants round there is no lane.

## The reach of a giant and the wait in it

- Ida and others (2013, their step 6) stir at once whatever comes within 3.5 Hill radii of the path of a giant. It is not followed: orbits followed there last 10⁴ to 10⁷ turns of the giant, and beyond 2 to 3 of those radii inside it most stay.
- Round bodies are in reach within 1.2 μ^0.28 of the orbit of the giant inside it and 1.7 μ^0.31 outside, μ its share of the star's mass (Morrison and Malhotra 2015, their abstract).
- Beyond that width outside the giant, a body is in reach once its stretch and the giant's add up to (d/a) exp(−2.2 μ^⅓ (a/d)^(4/3)), d the gap and a its own orbit, where the resonances overlap (Hadden and Lithwick 2018, their equation 19).
- Beyond it inside the giant, once its farthest point is within 2 Hill radii of the nearest of the giant (derived here): no edge read holds there for paths this stretched.
- The wait is told in turns of the giant. Outside it is 8 √(A/a) T over −ln(u₁u₂), u₁ and u₂ even draws, A the orbit of the giant, T = 3.2×10⁻⁶ μ⁻² exp(7.4 q/A) and q the nearest point of the body, less what the giant's stretch brings it nearer and at least A (Hadden and Tremaine 2023, their equations 25 and, summed here over what is left, 26; for nearly parabolic paths).
- Inside, its middle is 10^(−0.51 + 0.7 s) μ^−1.15 (A/a)^10.6 turns, s the Hill radii its farthest point falls short, nothing for one that crosses, with a spread of 1.24 in its logarithm (`LINGER`; derived here: fit to 956 followed paths beside 1 and 0.3 Jupiters).
- A body spends its wait while it is in reach, at the pace of the moment, and draws a new one when its own orbit changes (derived here).
- What was followed (computed here): 2816 bodies without mass, each alone beside a round giant of 1, 0.3 or 3 Jupiters round a Sun, leaning by half its stretch, for 10⁶ turns of the giant, 96 of them for less, and 232 beside a Jupiter stretched by 0.1. 45 inside Jupiter went on to 4×10⁶, some 45 million years: of 27 that fell 2 to 2.5 Hill radii short one was lost.
- Left out: two giants acting at once, a body heavy enough to move the giant, and shelter in step with it. Inside Jupiter, at 0.55, 0.65 and 0.75 of its orbit, near 5:2, 2:1 and 3:2, 63 percent of those in reach stay for 10⁶ turns, at 0.6, 0.7, 0.8 and 0.85 10 percent. The wait is a mean over both, so a Hilda or a Trojan would be lost here in some 10⁵ turns.

## Checks

- The census claim `cleared`, a todo, asks that no giant and lesser planet stand crossed for twelve times the mean time to their hit ([encounters-clock](encounters-clock.md)).
- The followed bodies above, eight a seat, each count of those gone beside the count the law gives, held within 1.5 times. Inside, by 10⁵ and 10⁶ turns: 222 and 258 of 528 beside Jupiter, 169 and 271 here; 108 of 512 and 152 of 224 at 0.3 Jupiters, 109 and 117 here; 99 and 106 of 312 at 3 Jupiters, 97 and 147 here. Outside, by 10⁶: 328 of 496, 309 of 520 and 322 of 448 beside 1, 0.3 and 3 Jupiters, 405, 316 and 381 here.
- Beside a Jupiter stretched by 0.1, by 10⁶ turns: inside 77 of 136, 62 here; outside 94 of 96, all here.
- Outside at 0.3 Jupiters the published wait is late: 98 had gone by 10⁵ turns, here 10; the middle waits differ by up to eight times.
- The edge: beyond it none of 232 went outside, and inside 6 of 120, 13 of 128 and 2 of 96 beside 1, 0.3 and 3 round Jupiters and 10 of 40 beside the stretched one.
- The planets of the Sun and the middle of its belt stand out of reach of Jupiter and Saturn as they are.

- The four giants of the Sun without the near-resonances: their two fastest modes turn 3.72 and 22.5 seconds of arc a year, the same theory 3.7 and 22.3 (Minton and Malhotra 2011, their section 3.1); Jupiter and Saturn alone 3.49 and 22.2, the roots of the two's matrix.
- The five moons of Uranus of Malhotra and others (1989, their tables 1 and 3): without the near-resonances the five modes are theirs within 0.2 percent, and the fourth turns 16 percent slower than in their integration; with them all five are within 2.1 percent of it.
- Two giants of 10^-4 of their star at 1.75, 1.93, 2.06 and 2.12 times the period of the inner: both modes turn within 4 percent of their paths integrated here, where the theory alone is off by up to 23 percent, and by up to 41 without the indirect part.
- The starts of Chambers (2001) with Jupiter and Saturn as they are lose mass as his do, most into the Sun ([encounters-sun](encounters-sun.md)).
- 400 draws of the set 0 of Matsumura and others (2013), three crossing Jupiters and small bodies even in the logarithm of the orbit: at least their 32.5 percent stay.
