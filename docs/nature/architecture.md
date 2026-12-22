# The architecture of planets

`innerOf` in `architecture.ts` draws a star's small planets inside 300 days by HM-C of He and Ford (2026), Run 1, on the AMD-stable orbits of He and others (2020), `giantsOf` its giants by radial velocity and `freeOf` its free planets by microlensing, carried to other stars, metals and companions, on streams of their own by zone, class and slot (`LAYER_SALT`), each marked fit, carried or unread (`groundsOf`). [layer-ladder](layer-ladder.md) reads them in its layer.
Parts: the giants and the free planets in [giant-fits](giant-fits.md).
Code: `packages/nature/src/architecture.ts` (`innerOf`, `groundsOf`, `innerAmongOf`, `LAYER_SALT`).
Tests: `packages/nature/test/architecture.test.ts`, `layouts.test.ts`, `empirical.sweep.ts`, `rows.test.ts`; forming `hot` (`forming/rows.ts`); forming `mulders-m-f` (`forming/stars.ts`).

## A star and its clusters

- A star has a system with the share 0.9 (c − 0.81) + 0.88 (`SHARE_LINE`), from 0 to 1, c its Gaia colour bp − rp, 0.81 their stars' median, as He and Ford (2026) fix it at the best fit of He and others (2020). The colour follows the heat by the mean dwarfs of Pecaut and Mamajek (2013), version 2022.04.16, straight between rows (`MILLI_COLOURS`): 0.823 and so 0.89 at G2V, 5770 K.
- The fit holds over its stars' colours, 0.5 to 1.7 (`FIT_COLOURS`), about F2V to K7V (He and others 2020, section 2.1); from 0.94 the share is 1. Only it follows the colour: clusters, planets and periods are alike for all in He and others (2021).
- A system draws its clusters by Poisson of mean e^−0.82 without zero, at most 10, each cluster its planets by one of mean e^0.81 without zero, at most 15 (He and Ford 2026, table 1; the caps from He and others 2019).

## Other stars

- Below 0.4 Suns clusters average e^−0.82 times (0.4 Suns over the star) to the power 4 (`DWARF_CLUSTERS`), fit here by weighted least squares in log to 2.5 ± 0.2 planets a star of 1 to 4 Earth radii at 0.5 to 200 days round early M dwarfs (Dressing and Charbonneau 2015, section 7.1) at 0.4 and 0.6 Suns, and 0.5 to 2.5 inside 10 days round M3 V to M5.5 V (Hardegree-Ullman and others 2019, table 1) at their median masses, 0.36, 0.32 and 0.21 Suns; below 0.1 Suns (`DWARF_LEAST`) carried from there.
- The fit is loose: the M5 rate rests on two planets; powers from 2 up lie within one σ.
- Masses are drawn as round FGK stars, as no read work ties them to the star; the few of 3 to 4 Earth radii round M dwarfs (Dressing and Charbonneau 2015, table 5) and their excess over F stars (Mulders and others 2015a) are held on [the sheet of stars](../generated/forming-stars-layer.md).
- Hotter than F2 V the line is carried, 0.15 at a colour of 0, none from −0.17 (derived here).

## Iron

- A planet under 10 days (`HOT_DAYS`) of 1 to 1.7 Earth radii by the initial law is weighed by 10^(0.6 Δ), of 1.7 to 4 by 10^(1.6 Δ) (`IRON_CLASSES`), Δ its cloud's iron less the field's −0.005, as Petigura and others (2018, table 7) fit planets a star at 1 to 10 days; iron is carried outside −0.4 to 0.4 (`IRON_SPAN`), where 16 of their stars lie (their section 7.4).
- Each weight is over its mean on the Kepler field, a bell of −0.005 and spread 0.207 (`KEPLER_IRON`; table 4), so the fit holds there; their quartiles lean poor, so the rich weigh a little low.
- Warm super-Earths, flat in their fit, and warm sub-Neptunes, twice as many at 0.3 as at −0.3, are not weighed (issue #169).
- A weight under 1 is the chance a planet is kept. Over 1 the star draws further systems, the largest weight less 1 rounded up, each weighed planet kept where it keeps the spacing with the chance of its weight less 1 over their number.

- A zone round one star of a pair has the share times S_bin of Moe and Kratter (2021, figure 3): none for a companion within 1 AU, 0.15 (+0.17/−0.12) at 10 AU, all from 200 AU, straight in the log of the distance between (`PAIR_SUPPRESSION`), measured round the heavier star, carried round the lighter.
- The fit's stars are cut of likely close pairs (He and others 2021), so Moe and Kratter's 2.1 ± 0.3 times more round lone G dwarfs is not taken; round a close pair the layer draws as round one star of their mass and the heavier's colour, unread.

## Masses

- A cluster's middle, in ln of the mass in Earths, is drawn from a bell of 0.48 and spread 1.77, each planet from one about it of spread 0.37 (`MASS_SPREAD`; He and Ford 2026, equation 18 and table 1).
- The set is drawn again, up to 10 times, until each mass lies in 0.1 to 1000 Earths and each radius of their initial law in 0.5 to 10 Earth radii, else the cluster drops (He and Ford 2026, section 2.2.4).
- That radius is drawn about 1.80 Earth radii times the mass to the power 0.09 below 20 Earths and 0.5 above, joined by a logistic of steepness 5 in ln M, spread by 0.37 and 0.3 of itself (`RADIUS_LAW`; He and Ford 2026, equations 12 to 17 and table 1, after Neil and Rogers 2020); it bounds the draw and weighs iron.

## Periods

- A cluster draws its unscaled periods, each log from a bell of spread 0.25 times its planets, cut at a factor of 10 (He and others 2019, footnote 2), up to 1000 times until all neighbours lie 10 mutual Hill radii apart or more on round orbits, their half-axes' ratio under 1 − 1.46 ε^(2/7), ε their masses over the star's (`OVERLAP`; Petit and others 2017, equation 77).
- Its scale is then drawn with a density as the period to the power 0.17, up to 100 times until all neighbours so far pass both tests, else the cluster drops (He and Ford 2026, section 2.2.4 and table 1).
- The fit spans 3 to 300 days; its law is carried, each planet marked, to 0.5 day, where the counts of Hsu and others (2019) begin (`CARRIED_LEAST`; chosen for play). It gives about 1.7 percent of G2V stars a planet under a day, of any mass, which no row holds; the issue names the published share it overfills (computed here; issue #155).

## Envelopes

- Each planet has an envelope of a tenth of its mass below 20 Earths and of its mass less its root, in Earths, above, joined as the radius is (`ENVELOPE_LAW`; He and Ford 2026, equations 19 to 22).
- It keeps it with the chance αt/τ, at most 1: t is GM²/(πεR³F) times the Earth's light over its own, M the envelope, R the initial radius, ε 0.1, F 504 erg/cm²/s, the Earth's hard light at 0.1 Gyr, τ 5 Gyr, α e^2.27 (`LOSS`; equations 23 to 25 and table 1).
- One that loses it takes the radius of pure silicate of Seager and others (2007, table 4), spread by 5 percent (`SILICATE_LAW`; equations 26 to 28), one that keeps it that of the initial law.
- What the fit measures against Kepler is the radius, drawn from the mass alone; the tenth only sets how long an envelope lasts, and no radius is worked out from it (their sections 2.2.1 to 2.2.4). So in the empirical layout a body made of a planet that keeps its envelope takes the gas that makes it as wide as its radius (`filledTo`), at the 5 Gyr they give every star and in the light of its star as it is laid; its mass stays the one drawn.
- That gas is never more than the envelope drawn. One whose solids alone are as wide holds none, and any other at least the gas that wraps it ([gas-bodies](gas-bodies.md)), with 1 percent to spare (chosen for play): with less it would be a solid body under air, not the planet in gas the fit means.
- In the process layout such a body, round a centre the fit does not speak for, starts with the tenth and keeps what the clearing of its disk leaves ([envelope-loss](envelope-loss.md)).
- The middle of that radius lies over a twentieth of GM/c_s², where Owen and Wu (2016) see a planet stop boiling off, under 0.5 Earths at 255 K, 1 at 500 and 2.2 at 1000 (computed here): the fit's own reach past the planets it saw, kept as drawn.

## Stretches and leans

- A lone planet takes its stretch from a Rayleigh law of 0.25, under 1, and no lean (He and Ford 2026, section 2.3.4).
- In a system of several the deficit of angular momentum is critical: the least, over neighbours, of that at which orbits touch (Laskar and Petit 2017, equation 35) or first-order resonances overlap (Petit and others 2017, equation 97), times the round momentum of the outer, and that of the innermost (He and others 2020, equation 31).
- It is shared by mass, each share split evenly at random among the stretch along and across the line of the nearest point and the sine of the lean, their squares summing to the share over the round momentum times two less itself (He and others 2020, equations 32 and 33); the node is even.

## Beside other bodies

- `innerAmongOf` draws whole candidates, without planets of a mass given or more, beside a zone's other bodies, the first from the stream of `innerOf`, each next from its own, and keeps the first that passes, none past 100 (`TRIES`; chosen: a numerical setting), rejections counted by test; an empty one passes.
- The test holds each part stable alone, as in the Solar System (Laskar and Petit 2017, section 5.4.1; He and others 2020, section 4.4): its deficit at most the critical, its outermost planet Hill stable with the innermost body beyond 300 days, and every planet with each body inside. A pair is tested as laid, in the process layout once the star has taken its gas ([envelope-loss](envelope-loss.md)), as a lighter inner planet has a lower limit; what either loses later is not asked about.
- Two bodies are Hill stable when the pair's deficit over the outer's round momentum is under the bound of Petit and others (2018, equation 30): sufficient, not necessary, falling with the inner's mass over the outer's, so a light planet passes a giant only on round or far orbits. It turns away a candidate round some three Suns in ten and can leave a zone with no inner planet; whether a test that also lets stable pairs pass changes the rows is not measured (issue #164).

## How close is close enough

- `architecture.test.ts` holds the draw to the papers' numbers within their errors: at G2V 0.89 of stars have a planet at 3 to 300 days, He and others (2020) 0.86 (+0.08/−0.06).
- At their median colour, 0.81, 2.56 planets a star at 3 to 300 days, against 2.49 (+0.23/−0.13), and at 3 to 100 days 0.41 of 2 to 4 Earth radii, against 0.42 (+0.05/−0.03); each other row of their table 2 lies within its error (He and Ford 2026).
- In multis the median stretch is 0.066 and lean 2.3°, He and Ford (2026, section 3.3.3) about 0.07 and 2; by their number, 2 to 10, 1.1 to 1.9 times the laws of He and others (2020, equations 50 and 51), falling with the power −1.5.
- Iron moves planets under 10 days within the errors of Petigura and others (2018) from −0.3 to 0.3; at 0.4 hot sub-Neptunes are 2.8 times the fit's, the weight asking 3.3, 0.94 over the field, super-Earths 0.99. S_bin is met at 10 AU.
- In `nbody.ts` over 100 000 turns of the innermost body the layer's systems lose a body across 300 days about as rarely as the ladder's.
- Not held here: planets under 3 days and, round M dwarfs, their sizes; the sheets' rows: [transits](transits.md).

## Known wrong

- The fit draws some radii under the width of a planet's solids: at 1, 3 and 8 Earths 9, 18 and 28 percent of them without ice, 17, 31 and 47 at 0.475 of ice, the middle of what a planet beyond the frost line holds here ([composition](composition.md)) and of which the fit says nothing. Of planets that keep an envelope it is more, up to 53 to 90 percent where few do, as the chance falls with the cube of the radius (computed here). In the empirical layout such a planet stands bare, wider than the fit draws it, by 1.2 to 2.2 times in the median.
- No planet here lies between the width of its solids and that of the least gas that wraps it, and one the fit draws there takes the second. Without ice, at 5 Gyr and lit to 150 to 900 K, that is 1.00 to 1.28 to 2.00 Earth radii at 1 Earth, 10 to 52 percent of the fit's radii, 1.35 to 1.50 to 1.77 at 3 Earths, 6 to 19 percent, and 1.74 to 1.82 to 1.96 at 8, 4 to 11 percent (computed here).
