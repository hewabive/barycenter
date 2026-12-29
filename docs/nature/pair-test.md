# Two orbits beside each other

`staysApart` in `architecture.ts` says whether two bodies drawn apart from each other keep their orbits beside each other, by their masses, half-axes and stretches. `staysClear` in `crossings.ts` says it of two giants with no third once the gas is gone, and `meetsAfter` when the others meet.
Code: `packages/nature/src/architecture.ts` (`staysApart`, `WIDEST_RESONANCE`), `secular.ts` (`stretchesOf`, `laplaceOf`), `crossings.ts` (`staysClear`, `nearingOf`, `meetsAfter`).
Tests: `packages/nature/test/architecture.test.ts`, `secular.test.ts`, `crossings.test.ts`, `encounters.test.ts`; census claims `census/claims/room.ts`.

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

## Two giants alone

- Two giants with no third keep apart where their energy and angular momentum prove that they never come close (Gladman 1993, his equations 12 and 13; `staysClear`), read from their orbits, their leans taken as opposed. The crossing of giants ends by the same proof ([encounters](encounters.md)).
- Two a crossing left so are not asked again until either changes. Two the gas left caught in resonance stay until either changes, within 2√3 mutual Hill radii too ([encounters-clock](encounters-clock.md)). Others that close cross at once.
- The rest meet as each turns the path of the other, to the lowest order in the stretches (`secularOf`), the leans left out: at 32 phases of that turning (`PHASES`; chosen for play) the gap of the paths is read at 96 longitudes (`PLACES`; chosen for play).
- Where the paths come within one mutual Hill radius they meet by chance. At a longitude the two pass each other as often as the shares of its turn each spends there and the difference of their angular speeds give, and miss by the gap seen across their relative motion (derived here, the sum of Wetherill 1967 for flat orbits). The wait is an exponential draw of that rate.
- Where the paths stay n > 1 Hill radii apart they meet after 10^(−0.25 + 1.2 (n − 1)) turns of one path against the other, scattered by 1.2 in the logarithm (`FARTHER`; fit here to 99 followed pairs). So ten to fifteen times longer for each radius, and no distance past which they never do.

## How close is close enough

- `secular.test.ts`: orbits followed for 12 000 turns of the outer one reach 0.97 to 1.06 of the stretch derived, at ratios of half-axes from 0.3 to 0.7 off strong resonances; a light body beside a heavy stretched one reaches its own stretch and twice the forced one within 1 percent.
- `architecture.test.ts`: round pairs part at 1.42 to 1.5 times the masses over the star's to the power 2/7, against 1.46 of Petit and others (2017, equation 77). Sixteen pairs of the Solar System pass, neighbours from Mercury to Neptune, bodies of its belts beside Mars, Jupiter and Neptune, and Eris beside Neptune. Neptune and Pluto do not: their resonance holds them apart, which the rule does not see.
- 523 pairs with the masses and spacings the layer draws, rare kinds as often as common ones, followed with `nbody.ts` for 20 000 to 150 000 turns of the outer body, those not proven to stay apart from four more places on their orbits (computed here). Of the 191 the rule turns away 142 come close or part and 49 last; of the 332 it keeps one comes close, from one place only, its periods as 1.99 to 1. Twenty of those that last were followed for less, down to a few turns, as their outer orbit is far off.
- 28 of the kept pairs nearest the rule, followed for a million turns, four of them for 0.2 to 0.9 million: 25 stay calm, one is thrown apart and two wander (Left out).
- Even a million turns is short beside billions of years: a pair that lasts so long is not shown to last, and those 49 are not shown to be turned away wrongly.

- 218 pairs of giants alone of 50 to 2000 Earths, 3.5 to 12 Hill radii apart and turned away by `staysApart`, followed for 30 000 turns of the outer one, 52 of those that had not met for up to three million (computed here). Within ten times is close enough, as for one crossing ([encounters-clock](encounters-clock.md)):

| Paths, in Hill radii | Pairs | Met | Here                                                     |
| -------------------- | ----- | --- | -------------------------------------------------------- |
| Proven apart         | 44    | 6   | none                                                     |
| Within 1             | 75    | 72  | the middle right to 2 percent, 63 of 72 within ten times |
| 1 to 2 apart         | 53    | 46  | 44                                                       |
| 2 to 3               | 25    | 21  | 14                                                       |
| Over 3               | 21    | 6   | 7                                                        |

## Known wrong

- The proof says that two never come close, not that both stay: in five of the 44 it keeps one is thrown out from afar, and one pair at its very edge comes close.
- The leans of two giants alone are left out of when they meet. Beside followed pairs whose paths come within a Hill radius they meet 4 times later than said where they lean by 0.2 on each other, and some 35 times at 0.4 and 0.7 (computed here); a few turns or some hundreds, short beside an age.

- Near a resonance of higher order an orbit is stretched more than derived, up to 1.41 times near the 3:1 and 1.2 near the 5:2 and the 7:3 (computed here).

## Left out

- Resonances of second and higher order; under a ratio of half-axes of 0.63 a pair is held by the touching alone. So a pair the rule keeps can still wander. Of the 28 followed for a million turns, those over that ratio whose stretches reach up to 0.49 of the gap stay calm; the two at 0.57 and 0.78 do not, nor does one near the 7:3.
- Leans: two orbits that lean over 39° on each other trade lean for stretch ([planes](planes.md)).
- A resonance that keeps two crossing orbits apart, as that of Neptune and Pluto.
- Third bodies. The published times to a crossing are for three planets and more, and none is taken for a pair.
