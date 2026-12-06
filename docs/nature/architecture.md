# The architecture of planets

`innerOf` in `architecture.ts` draws the small planets of a star inside 300 days from the model HM-C of He and Ford (2026), Run 1, on the AMD-stable orbits of He and others (2020), and `giantsOf` its giants from counts by radial velocity; both are carried to other stars, metals and companions. The generator does not read them yet: it lays planets by the ladder of [layout](layout.md).

## A star and its clusters

- A star has a system with the share 0.9 (c − 0.81) + 0.88 (`SHARE_LINE`), held between 0 and 1, c being its Gaia colour bp − rp: He and Ford (2026) fix the slope and the share at the best fit of He and others (2020), 0.81 their stars' median colour. The colour follows the temperature by the online table of mean dwarfs of Pecaut and Mamajek (2013), version 2022.04.16, straight between rows (`MILLI_COLOURS`): 0.823 and so 0.89 at G2V, 5770 K.
- The fit holds over its stars' colours, 0.5 to 1.7 (`FIT_COLOURS`), about F2V to K7V (He and others 2020, their section 2.1); from 0.94 the share is 1. Only the share follows the colour: in He and others (2021) clusters, planets and periods are alike for all stars.
- A system draws its clusters from a Poisson law of mean e^−0.82 without zero, at most 10, and each cluster its planets from one of mean e^0.81 without zero, at most 15 (He and Ford 2026, table 1; the caps from He and others 2019).

## Other stars

- Below 0.4 Suns the mean of clusters is e^−0.82 times (0.4 Suns over the star) to the power 4 (`DWARF_CLUSTERS`), fit here by weighted least squares in the logarithm to the planets of 1 to 4 Earth radii at 0.5 to 200 days round early M dwarfs, 2.5 ± 0.2 a star (Dressing and Charbonneau 2015, their section 7.1), at 0.4 and 0.6 Suns, and of 0.5 to 2.5 inside 10 days round M3 V to M5.5 V (Hardegree-Ullman and others 2019, their table 1), at 0.36, 0.32 and 0.21 Suns, their median masses.
- The fit is loose: the M5 rate rests on two planets, and powers from 2 up lie within one σ.
- Below 0.1 Suns (`DWARF_LEAST`) the mean is that of 0.1 Suns: carried.
- Masses are drawn as round FGK stars, as no read work ties them to the star; the few planets of 3 to 4 Earth radii round M dwarfs (Dressing and Charbonneau 2015, their table 5) and their excess over F stars (Mulders and others 2015a) are held on [the sheet of stars](../generated/forming-stars-layer.md).
- Hotter than F2 V the line is carried: 0.15 at a colour of 0, none from −0.17 (derived here).
- `groundsOf` and `giantGroundsOf` mark each draw: its star and its iron fit or carried, its companion fit, carried or unread.

## Iron

- A planet under 10 days (`HOT_DAYS`) is weighed by its radius of the initial law, of 1 to 1.7 Earth radii by 10^(0.6 Δ) and of 1.7 to 4 by 10^(1.6 Δ) (`IRON_CLASSES`), Δ its cloud's iron less the field's −0.005: the powers on planets a star Petigura and others (2018, their table 7) fit at 1 to 10 days. Outside −0.4 to 0.4 (`IRON_SPAN`), where 16 of their stars lie (their section 7.4), iron is carried.
- Each weight is over its mean over the Kepler field, here a bell of −0.005 and spread 0.207 (`KEPLER_IRON`; their table 4), so the fit holds there; as their quartiles lean poor, the rich are weighed a little low.
- Warm super-Earths, flat in their fit, and warm sub-Neptunes, twice as many at 0.3 as at −0.3, are not weighed.
- A weight under 1 is the chance a planet is kept. Over 1 the star draws further systems, the largest weight less 1 rounded up, each weighed planet kept, where it keeps the spacing, with the chance of its weight less 1 over their number.
- So at 0.4 the hot sub-Neptunes are 2.8 times the fit's, the weight asking 3.3, and over the field 0.94; the super-Earths 0.99.

- A zone round one star of a pair has the share times S_bin of Moe and Kratter (2021, their figure 3): none for a companion within 1 AU, 0.15 (+0.17/−0.12) at 10 AU, all from 200 AU, straight in the logarithm of the distance between (`PAIR_SUPPRESSION`). They measure it round the heavier star; round the lighter it is carried.
- The fit's stars are cut of likely close pairs (He and others 2021), so Moe and Kratter's 2.1 ± 0.3 times more round lone G dwarfs is not taken. Round a close pair the layer draws as round one star of their mass and the heavier's colour, marked unread.

## Masses

- A cluster's middle, in ln of the mass in Earths, is drawn from a bell of 0.48 and spread 1.77, each planet from one about it of spread 0.37 (`MASS_SPREAD`; He and Ford 2026, their equation 18 and table 1).
- The set is drawn again, up to 10 times, until each mass lies from 0.1 to 1000 Earths and each radius of their initial law from 0.5 to 10 Earth radii, or the cluster is dropped (He and Ford 2026, section 2.2.4).
- That radius is drawn about 1.80 Earth radii times the mass to the power 0.09 below 20 Earths and 0.5 above, joined by a logistic of steepness 5 in ln M, spread by 0.37 and 0.3 of itself (`RADIUS_LAW`; He and Ford 2026, their equations 12 to 17 and table 1, after Neil and Rogers 2020). It bounds the draw and weighs iron.

## Periods

- Each cluster draws its periods before their scale, the logarithm of each from a bell of spread 0.25 times its planets, cut at a factor of 10 (He and others 2019, their footnote 2), redrawn up to 1000 times until each pair of neighbours lies 10 mutual Hill radii apart or more on round orbits and its half-axes' ratio under 1 − 1.46 ε^(2/7), ε their masses over the star's (`OVERLAP`; Petit and others 2017, their equation 77).
- The scale is then drawn with a density growing as the period to the power 0.17, up to 100 times until every pair of neighbours so far passes both tests, or the cluster is dropped (He and Ford 2026, section 2.2.4 and table 1).
- The fit spans 3 to 300 days; below, its law is carried to 0.5 day, where the counts of Hsu and others (2019) begin (`CARRIED_LEAST`; chosen for play), each planet there marked.

## Envelopes

- Each planet has an envelope of a tenth of its mass below 20 Earths and of its mass less its root, in Earths, above, joined as the radius is (`ENVELOPE_LAW`; He and Ford 2026, their equations 19 to 22).
- It keeps it with the chance αt/τ, at most 1: t is GM²/(πεR³F) times the Earth's light over its own, M the envelope, R the initial radius, ε 0.1, F 504 erg/cm²/s, the Earth's hard light at 100 million years, τ 5 billion years, α e^2.27 (`LOSS`; their equations 23 to 25 and table 1).
- One that loses it keeps the radius of pure silicate of Seager and others (2007, their table 4), spread by 5 percent (`SILICATE_LAW`; their equations 26 to 28); one that keeps it, its radius of the initial law. A body made of it takes the envelope kept as its gas ([composition](composition.md)).

## Stretches and leans

- A planet alone takes its stretch from a Rayleigh law of 0.25, under 1, and no lean (He and Ford 2026, section 2.3.4).
- In a system of several the deficit of angular momentum is set at its critical value: the least, over neighbours, of that at which their orbits touch (Laskar and Petit 2017, their equation 35) or their first-order resonances overlap (Petit and others 2017, their equation 97), each times the round momentum of the outer, and that of the innermost (He and others 2020, their equation 31).
- That deficit is shared by mass, each share split evenly at random among the stretch along and across the line of the nearest point and the sine of the lean, their squares summing to the share over the round momentum times two less itself (He and others 2020, their equations 32 and 33); the node is even.

## Beside other bodies

- `innerAmongOf` draws whole candidates for a zone given its other bodies, the first from the stream of `innerOf` and each next from its own, and keeps the first that passes; one with no planet passes.
- The test holds each part stable on its own, as the Solar System is (Laskar and Petit 2017, their section 5.4.1; He and others 2020, their section 4.4): its deficit at or under the critical one, its outermost planet Hill stable with the innermost body beyond 300 days, and every planet with each body inside.
- Two bodies are Hill stable when the deficit of the pair over the round momentum of the outer lies under the bound of Petit and others (2018, their equation 30). It is sufficient, not necessary, and falls with the mass of the inner over the outer, so a light planet passes beside a giant only on round or far apart orbits.
- Rejections are counted by test; after 100 candidates (`TRIES`; chosen: a numerical setting) none is kept.

## Giants

- `giantsOf` draws giants of 30 to 6000 Earths (`GIANT_MASSES`), their number by Poisson; the layer keeps those beyond 300 days.
- Orbits follow the broken power law in ln a of Fulton and others (2021, their equation 5 and table 1), the power −0.86 times 1 − e^−(a/3.6 AU)^1.59 (`GIANT_ORBITS`), where the star gives the Sun's light. From 0.03 to 30.7 AU it holds 33.5 giants a hundred Suns (`GIANTS_A_STAR`, their figure 2 summed); it is carried, and marked, to 100 AU, which their figure 9 holds against imaging.
- Masses lie flat in ln M to 949 Earths and above it at 0.43 of that level, their figure 6's bin above over the mean below (`MASS_BINS`).
- Stars with a giant inside 2.5 AU pulling over 20 m/s (`JOHNSON_COUNT`) go as their mass to the power 1 and 10 to 1.2 times their iron (`JOHNSON_POWERS`; Johnson and others 2010, their equation 1); the rate is divided by the share of drawn giants so counted over a Sun's (derived here).
- Above 1.68 Suns the mass's factor falls as the bell of Wolthoff and others (2022, their equation 6), spread 0.70 Suns (`WOLTHOFF_BELL`), joined at its peak, contested by Ghezzi and others (2018). Outside 0.2 to 3 Suns and −0.5 to 0.55 of iron (`GIANT_FIT`) it is carried; S_bin thins it.
- Stretches follow the Beta law of Kipping (2013), uncapped; no lean, which no read work gives; the node even.
- The set of giants is drawn again until each pair of neighbours is Hill stable, up to 100 times (`TRIES`; chosen: a numerical setting), else one giant fewer, both counted.

## Streams

- The layer draws from streams of its own (`LAYER_SALT`), by zone, class and slot, so a change in one leaves the others' draws as they are.

## How close is close enough

- The tests of `architecture.test.ts` hold the draw to the papers' numbers within their errors. At G2V 0.89 of stars have a planet from 3 to 300 days, where He and others (2020) give 0.86 (+0.08/−0.06).
- At their median colour, 0.81, there are 2.56 planets a star from 3 to 300 days, against 2.49 (+0.23/−0.13) (He and Ford 2026, table 2).
- From 3 to 50 days there are 0.238 and 0.265 planets of 3 to 10 and 1 to 3 Earths a star, against 0.22 (+0.02/−0.01) and 0.27 (+0.03/−0.02), and 0.009 of 50 to 1000 Earths from 3 to 11 days, against 0.008 (+0.006/−0.004). From 3 to 100 days, 0.41, 0.57 and 0.57 of 2 to 4, 1.4 to 2.8 and 0.75 to 1.4 Earth radii, against 0.42 (+0.05/−0.03), 0.58 (+0.03/−0.05) and 0.55 ± 0.04.
- Among planets of several, the stretch is 0.066 and the lean 2.3 degrees on the median, where He and Ford (2026, section 3.3.3) give about 0.07 and 2 degrees; by their number, 2 to 10, 1.1 to 1.9 times the laws of He and others (2020, their equations 50 and 51), falling with the power −1.5.
- Iron moves the planets under 10 days within the errors of Petigura and others (2018) from −0.3 to 0.3; S_bin is met at 10 AU.
- In `nbody.ts`, over 100 000 turns of the innermost body, the layer's systems lose a body across 300 days about as rarely as the ladder's.
- Round a Sun giants number 12.8 and 6.7 a hundred stars from 2 to 8 and 8 to 32 AU, against 14.1 (+2.0/−1.8) and 8.9 (+3.0/−2.4) (Fulton and others 2021); hot Jupiters round 1.0 percent, against 1.2 ± 0.38 (Wright and others 2012). Montet: [transits](transits.md).
- Not held here: planets under 3 days, and round M dwarfs the sizes of planets; the sheets' rows, with causes and tags: [transits](transits.md).
