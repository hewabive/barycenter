# The architecture of planets

`innerOf` in `architecture.ts` draws a star's small planets inside 300 days from the model HM-C of He and Ford (2026), Run 1, on the AMD-stable orbits of He and others (2020), and `giantsOf` its giants from counts by radial velocity, both carried to other stars, metals and companions, from streams of their own by zone, class and slot (`LAYER_SALT`). The generator does not read them yet.

## A star and its clusters

- A star has a system with the share 0.9 (c − 0.81) + 0.88 (`SHARE_LINE`), from 0 to 1, c its Gaia colour bp − rp, 0.81 their stars' median: He and Ford (2026) fix slope and share at the best fit of He and others (2020). The colour follows the heat by the table of mean dwarfs of Pecaut and Mamajek (2013), version 2022.04.16, straight between rows (`MILLI_COLOURS`): 0.823 and so 0.89 at G2V, 5770 K.
- The fit holds over its stars' colours, 0.5 to 1.7 (`FIT_COLOURS`), about F2V to K7V (He and others 2020, their section 2.1); from 0.94 the share is 1. Only the share follows the colour: in He and others (2021) clusters, planets and periods are alike for all.
- A system draws its clusters by Poisson of mean e^−0.82 without zero, at most 10, each cluster its planets by one of mean e^0.81 without zero, at most 15 (He and Ford 2026, table 1; the caps from He and others 2019).

## Other stars

- Below 0.4 Suns the mean of clusters is e^−0.82 times (0.4 Suns over the star) to the power 4 (`DWARF_CLUSTERS`), fit here by weighted least squares in its logarithm to planets of 1 to 4 Earth radii at 0.5 to 200 days round early M dwarfs, 2.5 ± 0.2 a star (Dressing and Charbonneau 2015, their section 7.1), at 0.4 and 0.6 Suns, and of 0.5 to 2.5 inside 10 days round M3 V to M5.5 V (Hardegree-Ullman and others 2019, their table 1), at their median masses, 0.36, 0.32 and 0.21 Suns.
- The fit is loose: the M5 rate rests on two planets; powers from 2 up lie within one σ.
- Below 0.1 Suns (`DWARF_LEAST`) it is that of 0.1 Suns, carried.
- Masses are drawn as round FGK stars, which no read work ties to the star; the few of 3 to 4 Earth radii round M dwarfs (Dressing and Charbonneau 2015, their table 5) and their excess over F stars (Mulders and others 2015a) are held on [the sheet of stars](../generated/forming-stars-layer.md).
- Hotter than F2 V the line is carried, 0.15 at a colour of 0, none from −0.17 (derived here).
- `groundsOf` and `giantGroundsOf` mark each draw: star and iron fit or carried, companion fit, carried or unread.

## Iron

- A planet under 10 days (`HOT_DAYS`) is weighed by its radius of the initial law, of 1 to 1.7 Earth radii by 10^(0.6 Δ) and of 1.7 to 4 by 10^(1.6 Δ) (`IRON_CLASSES`), Δ its cloud's iron less the field's −0.005, as Petigura and others (2018, their table 7) fit planets a star at 1 to 10 days. Outside −0.4 to 0.4 (`IRON_SPAN`), where 16 of their stars lie (their section 7.4), iron is carried.
- Each weight is over its mean over the Kepler field, a bell of −0.005 and spread 0.207 (`KEPLER_IRON`; their table 4), so the fit holds there; as their quartiles lean poor, the rich weigh a little low.
- Warm super-Earths, flat in their fit, and warm sub-Neptunes, twice as many at 0.3 as at −0.3, are not weighed.
- A weight under 1 is the chance a planet is kept. Over 1 the star draws as many further systems as the largest weight less 1, rounded up, each weighed planet kept where it keeps the spacing, with the chance of its weight less 1 over their number.
- So at 0.4 hot sub-Neptunes are 2.8 times the fit's, the weight asking 3.3, and 0.94 over the field; super-Earths 0.99.

- A zone round one star of a pair has the share times S_bin of Moe and Kratter (2021, their figure 3): none for a companion within 1 AU, 0.15 (+0.17/−0.12) at 10 AU, all from 200 AU, straight in the logarithm of the distance between (`PAIR_SUPPRESSION`), measured round the heavier star and carried round the lighter.
- The fit's stars are cut of likely close pairs (He and others 2021), so Moe and Kratter's 2.1 ± 0.3 times more round lone G dwarfs is not taken; round a close pair the layer draws as round one star of their mass and the heavier's colour, marked unread.

## Masses

- A cluster's middle, in ln of the mass in Earths, is drawn from a bell of 0.48 and spread 1.77, each planet from one about it of spread 0.37 (`MASS_SPREAD`; He and Ford 2026, their equation 18 and table 1).
- The set is drawn again, up to 10 times, until each mass lies from 0.1 to 1000 Earths and each radius of their initial law from 0.5 to 10 Earth radii, else the cluster drops (He and Ford 2026, section 2.2.4).
- That radius is drawn about 1.80 Earth radii times the mass to the power 0.09 below 20 Earths and 0.5 above, joined by a logistic of steepness 5 in ln M, spread by 0.37 and 0.3 of itself (`RADIUS_LAW`; He and Ford 2026, their equations 12 to 17 and table 1, after Neil and Rogers 2020); it bounds the draw and weighs iron.

## Periods

- A cluster draws its periods before their scale, each logarithm from a bell of spread 0.25 times its planets, cut at a factor of 10 (He and others 2019, their footnote 2), up to 1000 times until each pair of neighbours lies 10 mutual Hill radii apart or more on round orbits, its half-axes' ratio under 1 − 1.46 ε^(2/7), ε their masses over the star's (`OVERLAP`; Petit and others 2017, their equation 77).
- Its scale is then drawn with a density as the period to the power 0.17, up to 100 times until every pair of neighbours so far passes both tests, else the cluster drops (He and Ford 2026, section 2.2.4 and table 1).
- The fit spans 3 to 300 days; its law is carried, each planet marked, to 0.5 day, where the counts of Hsu and others (2019) begin (`CARRIED_LEAST`; chosen for play).

## Envelopes

- Each planet has an envelope of a tenth of its mass below 20 Earths and of its mass less its root, in Earths, above, joined as the radius is (`ENVELOPE_LAW`; He and Ford 2026, their equations 19 to 22).
- It keeps it with the chance αt/τ, at most 1: t is GM²/(πεR³F) times the Earth's light over its own, M the envelope, R the initial radius, ε 0.1, F 504 erg/cm²/s, the Earth's hard light at 100 million years, τ 5 billion years, α e^2.27 (`LOSS`; their equations 23 to 25 and table 1).
- One that loses it keeps the radius of pure silicate of Seager and others (2007, their table 4), spread by 5 percent (`SILICATE_LAW`; their equations 26 to 28), one that keeps it its radius of the initial law; a body made of it takes the envelope kept as its gas ([composition](composition.md)).

## Stretches and leans

- A lone planet takes its stretch from a Rayleigh law of 0.25, under 1, and no lean (He and Ford 2026, section 2.3.4).
- In a system of several the deficit of angular momentum is its critical value: the least, over neighbours, of that at which orbits touch (Laskar and Petit 2017, their equation 35) or first-order resonances overlap (Petit and others 2017, their equation 97), times the round momentum of the outer, and that of the innermost (He and others 2020, their equation 31).
- It is shared by mass, each share split at random evenly among the stretch along and across the line of the nearest point and the sine of the lean, their squares summing to the share over the round momentum times two less itself (He and others 2020, their equations 32 and 33); the node is even.

## Beside other bodies

- `innerAmongOf` draws whole candidates, without planets of a mass given or more, beside a zone's other bodies, the first from the stream of `innerOf`, each next from its own, and keeps the first that passes, none past 100 (`TRIES`; chosen: a numerical setting), rejections counted by test; one with no planet passes.
- The test holds each part stable alone, as in the Solar System (Laskar and Petit 2017, their section 5.4.1; He and others 2020, their section 4.4): its deficit at most the critical, its outermost planet Hill stable with the innermost body beyond 300 days, and every planet with each body inside.
- Two bodies are Hill stable when the pair's deficit over the outer's round momentum lies under the bound of Petit and others (2018, their equation 30): sufficient, not necessary, falling with the inner's mass over the outer's, so a light planet passes a giant only on round or far orbits.

## Giants

- `giantsOf` draws giants of 30 to 6000 Earths (`GIANT_MASSES`), their number by Poisson; the layer keeps them wherever they lie, with inner planets under 30 Earths.
- Orbits follow the broken power law in ln a of Fulton and others (2021, their equation 5 and table 1), the power −0.86 times 1 − e^−(a/3.6 AU)^1.59 (`GIANT_ORBITS`), where the star gives the Sun's light: 33.5 giants a hundred Suns from 0.03 to 30.7 AU (`GIANTS_A_STAR`, their figure 2 summed), carried and marked to 100 AU, which their figure 9 holds against imaging.
- Masses lie flat in ln M to 949 Earths and above it at 0.43 of that level, their figure 6's bin above over the mean below (`MASS_BINS`).
- Stars with a giant inside 2.5 AU pulling over 20 m/s (`JOHNSON_COUNT`) go as their mass to the power 1 and 10 to 1.2 times their iron (`JOHNSON_POWERS`; Johnson and others 2010, their equation 1); the rate is divided by the share of drawn giants so counted over a Sun's (derived here).
- Above 1.68 Suns the mass's factor falls as the bell of Wolthoff and others (2022, their equation 6), spread 0.70 Suns (`WOLTHOFF_BELL`), joined at its peak, contested by Ghezzi and others (2018); carried outside 0.2 to 3 Suns and −0.5 to 0.55 of iron (`GIANT_FIT`); S_bin thins it.
- Stretches follow the Beta law of Kipping (2013), uncapped; no lean, which no read work gives; the node even.
- The set is drawn again until each pair of neighbours is Hill stable, other bodies given among them, up to 100 times (`TRIES`; chosen: a numerical setting), else one giant fewer, all counted.

## The hybrid

- `pnpm forming --layout hybrid` keeps the bodies of [forming](forming.md) of 30 Earths or more and all beyond 300 days, and draws inside the planets under 30 Earths beside them.
- Its giants are the module's from 0.5 to 1.5 Suns (`MODULE_SUNS`; chosen for play, by its star sheet: [transits](transits.md)), below them those of `giantsOf`. Above, the module's disk is drawn again from fixed streams, up to 100 times (`TRIES`; chosen: a numerical setting), until it holds a giant of 0.8 Jupiters or more at 89 to 3168 days, or none, as drawn with the chance of Wolthoff and others (2022, their equation 6); that share so falls 1.8 times past 1.5 Suns, the module's giants rising as the star to the power 1.7 (its star sheet at 1.6 Suns; issue #166).

## How close is close enough

- The tests of `architecture.test.ts` hold the draw to the papers' numbers within their errors: at G2V 0.89 of stars have a planet from 3 to 300 days, He and others (2020) 0.86 (+0.08/−0.06).
- At their median colour, 0.81, 2.56 planets a star from 3 to 300 days, against 2.49 (+0.23/−0.13), and from 3 to 100 days 0.41 of 2 to 4 Earth radii, against 0.42 (+0.05/−0.03); every other row of their table 2 lies within its error (He and Ford 2026).
- Among planets of several the median stretch is 0.066 and lean 2.3 degrees, He and Ford (2026, section 3.3.3) about 0.07 and 2; by their number, 2 to 10, 1.1 to 1.9 times the laws of He and others (2020, their equations 50 and 51), falling with the power −1.5.
- Iron moves planets under 10 days within the errors of Petigura and others (2018) from −0.3 to 0.3; S_bin is met at 10 AU.
- In `nbody.ts` over 100 000 turns of the innermost body the layer's systems lose a body across 300 days about as rarely as the ladder's.
- Round a Sun giants number 12.8 and 6.7 a hundred stars from 2 to 8 and 8 to 32 AU, against 14.1 (+2.0/−1.8) and 8.9 (+3.0/−2.4) (Fulton and others 2021); hot Jupiters round 1.0 percent, against 1.2 ± 0.38 (Wright and others 2012).
- Not held here: planets under 3 days and, round M dwarfs, their sizes; the sheets' rows: [transits](transits.md).
