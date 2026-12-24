# The light of giants and brown dwarfs

How warm a body in gas of more than a Jupiter is by its mass, its core, its age and how it began, and what the deuterium it burns adds. Lighter ones are in [gas-bodies](gas-bodies.md) and [gas-cooling](gas-cooling.md), heavier ones in [faint-stars](faint-stars.md).
Code: `packages/nature/src/physics.ts` (`giantHeat`, `dwarfHeat`, `trackedShare`, `burntShare`, `youngRadius`), `burnt.ts` (`coredHeat`, `ballHeat`), `burnings.ts` (`GIANT_COOLINGS`), `balls.ts` (`BALL_TRACKS`), `cooled.ts` (`ownHeat`), and `packages/nature/bin/burning.ts`, `deuterium.ts`, `burnings.ts`, `balls.ts`, which make the tables.
Tests: `packages/nature/test/burning.test.ts`, `moons.test.ts`, `drawn.test.ts`.

## Two beginnings

- A planet is built on a core, and begins with the light its core leaves it on the day it is whole. A companion drawn beside its star begins hot at the birth of the system (`hot` of `Physics`), as a ball of gas that shrinks from wide, the way a star does (chosen for play).
- From 1 to 2.5 Jupiters (`TRACKED_MASS`) the law of [gas-bodies](gas-bodies.md) passes into the tracks of planets on cores, from 20 to 23 (`BURNT_MASS`) these pass into the tracks of bodies that begin hot, and from 0.06 to 0.07 Suns those pass into the stars of [faint-stars](faint-stars.md). Each passes in the fourth power of the heat, smoothly with the logarithm of the mass (chosen for play).
- The 20 and 23 are those of Mollière and Mordasini (2012): planets over about 23 Jupiters burn almost all their deuterium while they form, those of up to 20 most of it after.
- The end at 2.5 Jupiters is set so that light does not fall with mass there: ended at 2, it falls at 1.7 to 1.8 Jupiters 20 to 30 million years on, on cores of 20 Earths. Planets of 1 to 10 Jupiters are then within 0.03 of a power of ten of the light of Mordasini (2013) at half of 164 ages and 0.10 at nine in ten, against 0.21 and 0.65 by the law alone (computed here).
- The law stays under a Jupiter for the sake of Saturn, which its own track of even gas would leave at 58 K today (computed here), where 77 is measured, as no helium rains out in it. Jupiter, told by this track in its own sunlight, would have 101 to 104 K (computed here) against 107 measured.

## On a core

- The light at the start is read off figure 3 of Mordasini (2013), by the mass from 1 to 12 Jupiters and the core from 20 to 127 Earths, 0.33 million years after the planet is whole, and is held at those edges beyond them. A planet of 10 Jupiters begins at 10^−5.15 of the light of the Sun on 20 Earths and at 10^−3.08 on 127.
- The shock in which the gas lands is taken as cold: all the heat of its fall is lost. With a shock that keeps it a planet begins bright on any core (Mordasini 2013). Which is right is not known.
- The authors doubt two things themselves. Their gas falls evenly from all sides, so the starts "should not be taken as final results" (Mordasini 2013), and the solids must sink to the core at once: where they stay in the gas they heat it 2 to 8 times less (Mordasini and others 2017, their appendix C).
- From there the planet cools through states laid along the adiabats and under the still layer of [gas-cooling](gas-cooling.md), each giving off the heat by which it is richer than the next, with the decay in its rock. All solids count as core, half of them ice; all rock or all ice moves the light by 0.03 of a power of ten at most (computed here).
- Deuterium burns at the rate of equation 5 of Bodenheimer and others (2013), summed over the whole body, whose gas is stirred evenly. There are two atoms of it to 100 000 of hydrogen (Spiegel and others 2011). Dense gas speeds the burning by the power e^(1.357 Γ), with Γ the bond of two charges at the distance of the electrons over the heat (`SCREENED`; fit to the three values Bodenheimer and others print).
- `node bin/burnings.ts` lays 232 such tracks, 29 masses by 8 cores, at 22 ages. Between them the table is within 0.03 of a power of ten of a track of its own at nine in ten of 3600 places from 1.2 to 16 Jupiters. The farthest is 0.18 off, at 15.8 Jupiters, where a burst of late burning moves with the mass (computed here).

## Begun hot

- The heat is that of the tracks of Marley and others (2021) for gas alone at the metals of the Sun, from half a Jupiter to 0.07 Suns, at 27 masses and 18 ages. `node bin/balls.ts` reads them from the tables they publish. Between the masses and ages kept it is within 0.011 of a power of ten at nine in ten and 0.024 at all (computed here).
- Before a track begins, at 1 million years for 10 Jupiters, 30 for 31 and 300 for 0.07 Suns, the body has the heat at which it is as wide as a ball shrinking from its birth, or that at which its track begins if that is more (derived here).
- It is never narrower than that ball: gas stirred through, which holds 3/7 of GM²/R of energy as a polytrope of index 3/2 (Chandrasekhar 1939), shrunk since its birth while it shone at 2618 K (`CONTRACTING_HEAT`; chosen for play), as a young star does on its track (Hayashi 1961). An age under a hundred thousand years is read as that.
- Its solids are left out. At 5 Jupiters 50 and 150 Earths of them would make it brighter by 0.03 and 0.06 of a power of ten at most. At 13, 106 and 393 Earths would burn its deuterium earlier and move its light by up to 0.34 and 0.56. At 20, 163 and 605 move it by up to 0.24 and 0.31, and from 40 up those drawn by up to 0.12 (computed here).
- So are the metals of its gas. With three times those of the Sun the same tracks are 0.06 of a power of ten brighter at half of 1422 ages, and 0.13 at nine in ten (computed here). Those of [faint-stars](faint-stars.md) know only the Sun's too.

## Against others

- On a core, planets of 2 to 10 Jupiters shine within 0.03 of a power of ten of the tracks of Mordasini (2013) at half of 140 ages, 0.08 at nine in ten and 0.13 at all. At 12 Jupiters they part, as those burn no deuterium (computed here).
- Half the deuterium burns at 12.5 and 12.3 Jupiters on cores of 20 and 33 Earths, and at 11.5 on 127 (computed here). Spiegel and others (2011) find 13.0 ± 0.8 with no core, Bodenheimer and others (2013) 13.6 to 11.7 on 5 to 31 Earths, and Mollière and Mordasini (2012) 13.3 on 32 and 12.7 on 97, so ours burns as one about a Jupiter heavier in the last.
- From a billion years on a planet of 2 to 10 Jupiters on 20 to 50 Earths is within 5 percent of the heat of a ball of its mass that began hot: how it began is forgotten (computed here).
- β Pictoris b has 10^−3.90 of the light of the Sun at 21 ± 4 million years, and a cold start asks for at least 65 Earths of core (Bonnefoy and others 2014). On 65 to 127 Earths it comes out at 12.5 to 11.9 Jupiters, and begun hot at 12.1 (computed here), where Mordasini and others (2017) find 10.4 to 13.3.
- The planets b and c to e of HR 8799 have 10^−5.1 and 10^−4.7, and by hot tracks 4.4 and 6.3 Jupiters at 20 million years (Marleau and Cumming 2014). They come out at 4.3 and 6.3 on 127 Earths and 4.0 and 6.0 begun hot. On 20 Earths they would need 12.8 and 13.8 (computed here), over the 7 and 10 up to which their orbits last.
- Begun hot, bodies of 21 to 63 Jupiters shine within 0.3 of a power of ten of Baraffe and others (2003) at 1 and 10 million years, 0.1 at 100 and 500 and 0.04 at 1 and 5 billion. At 12.6, where the last deuterium burns, they part by up to 0.14 (computed here).
- At 5 billion years they have 140, 310, 446 and 520 K at 2, 10, 20 and 25 Jupiters, 5 to 9 percent over Burrows and others (2003), and at 4.5 billion 946 K at 52, where the fit of Burrows and others (2001) has 951. On the core usual for its mass, 115 Earths by the fit of Mordasini and others (2017), a planet of 10 Jupiters has 316 K at 5 billion years, 11 percent over the former (computed here), where Baraffe and others (2003) give a ball of that mass 322.

## Light by mass

- At one age and one beginning light grows with mass from half a Jupiter to a star but in two cases. On light cores the start itself is dimmer the heavier the planet, from 2 to 12 Jupiters, which lasts 10 to 20 million years. And from 11 to 25 Jupiters the lighter of two may still burn the deuterium the heavier has spent (computed here).

## Known wrong

- A Jupiter, left to the law, is 0.10 of a power of ten off Mordasini (2013) at half of 24 ages and up to 0.74 too dim, in its first million years on 127 Earths (computed here).
- The light of its star does not slow a giant on these tracks. Lit as Jupiter is, 1 and 2 Jupiters would give off 0.13 and 0.07 of a power of ten less heat of their own at 4.5 billion years. Lit to 1200 K, 5 Jupiters would give off 0.2 less at a billion years (computed here).
- A planet read inside its first 0.33 million years has the light it has at their end.
