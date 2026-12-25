# Two orbits beside each other

`staysApart` in `architecture.ts` says whether two bodies drawn apart from each other keep their orbits beside each other, by their masses, half-axes and stretches.
Code: `packages/nature/src/architecture.ts` (`staysApart`, `WIDEST_RESONANCE`), `secular.ts` (`stretchesOf`, `laplaceOf`).
Tests: `packages/nature/test/architecture.test.ts`, `secular.test.ts`; census claims `census/claims/room.ts`.

## Where it is asked

- Of the inner planets beside the zone's other bodies ([architecture](architecture.md)), of giants among themselves and beside others ([giant-fits](giant-fits.md)), of the planets of the window ([empirical](empirical.md)) and the cold ones ([cold-planets](cold-planets.md)) beside every body the zone keeps, and of neighbours whose orbits drift after they are laid ([layout](layout.md)).

## The rule

- Each orbit is read at the most the pull of the other can stretch it. The pair is turned away where the two then come within one mutual Hill radius of each other, or where the resonances between them overlap.
- The mutual Hill radius is the cube root of a third of their masses over the star's, times the mean of their half-axes. Runs of many planets end there: Chambers and others (1996, section 3), who find the outcome hardly to hang on the exact distance, and Petit and others (2020, section 2).
- Resonances of first order overlap where the two stretches together reach the gap of Petit and others (2017, equation 75). It is asked where the ratio of half-axes is over 2^(−2/3), 0.63 (`WIDEST_RESONANCE`), that of the 2:1, the widest of first order.
- Both are asked of every pair. A pair may be proven never to come close (Hill stability; Petit and others 2018, equation 30) and still wander where resonances overlap (their section 4.2), so that proof lets none pass.

## The most an orbit is stretched

- Derived here from the pull of two orbits on each other averaged over their turns, to second order in the stretches, with the Laplace coefficients b₁ and b₂ of order 3/2 at the ratio of half-axes α.
- The pair's deficit of angular momentum is kept and passes between the two. With w = (m₁/m₂)√α, the inner over the outer, a deficit C is w(1 − √(1 − e₁²)) in the inner and 1 − √(1 − e₂²) in the outer.
- The split of the deficit is an angle, its tangent √(C₂/C₁). The pull turns it at most by the angle whose tangent is 2√w b₂/(1 − e₂²) over |1 − w| b₁, wherever the nearest points of the two stand. The factor 1/(1 − e₂²) is the stronger pull of a stretched outer orbit.
- So a planet far lighter than its neighbour takes a stretch set by the neighbour's, whatever its own mass, and two of like w can give each other all they have.

## How close is close enough

- `secular.test.ts`: orbits followed for 12 000 turns of the outer one reach 0.97 to 1.06 of the stretch derived, at ratios of half-axes from 0.3 to 0.7 off strong resonances; a light body beside a heavy stretched one reaches its own stretch and twice the forced one within 1 percent.
- `architecture.test.ts`: round pairs part at 1.42 to 1.5 times the masses over the star's to the power 2/7, against 1.46 of Petit and others (2017, equation 77). Sixteen pairs of the Solar System pass, neighbours from Mercury to Neptune, bodies of its belts beside Mars, Jupiter and Neptune, and Eris beside Neptune. Neptune and Pluto do not: their resonance holds them apart, which the rule does not see.
- 523 pairs with the masses and spacings the layer draws, rare kinds as often as common ones, followed with `nbody.ts` for 20 000 to 150 000 turns of the outer body, those not proven to stay apart from four more places on their orbits (computed here). Of the 191 the rule turns away 142 come close or part and 49 last; of the 332 it keeps one comes close, from one place only, its periods as 1.99 to 1. Twenty of those that last were followed for less, down to a few turns, as their outer orbit is far off.
- 28 of the kept pairs nearest the rule, followed for a million turns, four of them for 0.2 to 0.9 million: 25 stay calm, one is thrown apart and two wander (Left out).
- Even a million turns is short beside billions of years: a pair that lasts so long is not shown to last, and those 49 are not shown to be turned away wrongly.

## Known wrong

- Near a resonance of higher order an orbit is stretched more than derived, up to 1.41 times near the 3:1 and 1.2 near the 5:2 and the 7:3 (computed here).

## Left out

- Resonances of second and higher order; under a ratio of half-axes of 0.63 a pair is held by the touching alone. So a pair the rule keeps can still wander. Of the 28 followed for a million turns, those over that ratio whose stretches reach up to 0.49 of the gap stay calm; the two at 0.57 and 0.78 do not, nor does one near the 7:3.
- Leans: two orbits that lean over 39° on each other trade lean for stretch ([planes](planes.md)).
- A resonance that keeps two crossing orbits apart, as that of Neptune and Pluto.
- Third bodies. The published times to a crossing are for three planets and more, and none is taken for a pair.
