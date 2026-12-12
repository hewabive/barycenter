# Cold planets of the empirical layout

The cold planets the empirical layout draws from the mass-ratio function of Suzuki and others, with the test that holds them. The layout as a whole is in [layout](layout.md).
Code: `packages/nature/src/cold.ts` (`coldOf`, `SUZUKI_FIT`, `COLD_LEAST`, `SNOW_PIVOT`, `COLD_APART`, `COLD_SALT`), `temperate.ts` (`lightWithin`, `rockyMassOf`), `architecture.ts` (`TRIES`, `hillStable`).
Tests: `packages/nature/test/cold.test.ts`, `layouts.test.ts`; census `lenses-cold`, `lenses` (`census/targets.ts`).

## The cold planets of Suzuki and others

- In the empirical layout every zone of the layer draws its planets under 30 Earths beyond 300 days by `coldOf` from the mass-ratio function of Suzuki and others (2016): planets a star per dex of q, the planet's mass over the star's, and per dex of s, its projected separation over the Einstein radius, A (q/q_br)^n s^m above the break and A (q/q_br)^p s^m below (their equation 5).
- It takes the medians of their combined sample with the break fixed, those of their abstract (their table 5; `SUZUKI_FIT`): A 0.61 (+0.21/−0.16), q_br 1.7·10^-4, n −0.93 ± 0.13, p 0.6 (+0.5/−0.4), m 0.49 (+0.47/−0.49).
- The count is drawn by Poisson of the function summed over the span below, times S_bin of Moe and Kratter (2021), carried from the inner planets as the layer's other draws take it ([architecture](architecture.md)); each planet's q and s from the function.
- q runs from 10^-6 (`COLD_LEAST`), the floor of the grid of mass ratios over which they reckon what the survey sees (their section 4), to 30 Earths over the mass of the centre. Planets of 30 Earths or more are the giants of `giantsOf`: above that mass the function is the row T14 of [targets](targets.md), not a draw.
- s is carried to a half-axis as their figure 12 carries it: s of 1 lies at three snow lines (`SNOW_PIVOT`), the snow line at 2.7 AU times the mass of the centre in Suns, so 8.1 AU round a Sun. s runs from 300 days, where `innerAmongOf` ends, to 5 (`COLD_APART`), the outer end of the widened lensing zone that holds all their planets (their section 6.2): round a Sun from 0.11 to 5, 0.88 to 40.5 AU (computed here).
- Round a centre of 3900 to 6300 K the window of Bryson and others (2021) is cut from the span: the masses the silicate law gives 0.5 to 2.5 Earth radii, 0.10 to 27 Earths, at 0.2 to 2.2 times the light of the Earth. The mean leaves it out, and a planet drawn in it is drawn again from its own stream.
- So the fits draw in spans apart, save the inner planets and the window between 202 and 300 days round a Sun (issue #224): `innerAmongOf` to 300 days under 30 Earths, the window round 3900 to 6300 K, `coldOf` from 300 days to s of 5 under 30 Earths outside the window, `giantsOf` from 30 Earths. Beyond 10 AU the bound planets under 30 Earths are those of Suzuki and others, to s of 5, and `freeOf` fills as free records what Sumi and others (2023) count there, free or bound, in each power of ten of mass beyond the bound bodies the zone holds ([architecture](architecture.md)).
- A cold planet is born where it is drawn and made a body by `lotOf` of its mass at its orbit as a giant of the layer is, with the generator's own gas. Its stretch, lean and node are drawn as those of the window.
- The set is drawn again, up to 100 times (`TRIES`; a numerical setting), until its neighbours lie apart as the inner planets must ([architecture](architecture.md)), its deficit is at most the critical one, and each of its planets is Hill stable with every body the zone keeps: the brown dwarf, the giants, the inner planets and the window's; else it draws one planet fewer, all counted. Each draw has a stream of its own (`COLD_SALT`), so no other draw of the zone moves.

## How close is close enough

- `cold.test.ts` holds the cold draw to the function: its mean is the function summed over the span, the window cut out; the planets drawn and given up keep it within four of its Poisson errors, and those kept lie within what the 68 percent span of A allows; a planet drawn alone takes q, below and above the break, and s by the powers within four binomial errors; all drawn keep their shares within what the 68 percent spans of n, p and m allow.

## Known wrong

- No fit lays bound planets under 30 Earths beyond s of 5, 40.5 AU round a Sun, nor bodies under q of 10^-6 beyond 300 days, 0.33 Earths round a Sun, so a Mars is not drawn there; the giants of stars outside the masses their fits hold for are carried there ([architecture](architecture.md), Giants). Issue #219.
- The cold planets are drawn beyond what Suzuki and others (2016) measured. Under q of 5·10^-5, the least of their planets, to 10^-6 the function is carried on p alone, 0.6 (+0.5/−0.4); round a Sun 30 Earths is q of 9·10^-5, under the break, so every cold planet rests on p and all under 17 Earths on the carried part. Issue #219.
- Their lenses are late M to G dwarfs, about 0.6 Suns on the median (their sections 6.1 and 6.5); the same q and the same s in snow lines are carried to every centre, from brown dwarfs to the heaviest stars and remnants. Round a centre over 1.13 Suns, 300 days lies under s of 0.1, the least their grid reaches (computed here). Issue #219.
- s of Suzuki and others (2016) is a separation on the sky, and is laid here as a half-axis; read on the sky, as the census reads it for T14 ([targets](targets.md)), the cold planets lie closer in than drawn, fewer at s of 0.3 to 5. Issue #358.
