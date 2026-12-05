# The architecture of inner planets

`innerOf` in `architecture.ts` draws the small planets of a star inside 300 days from the model HM-C of He and Ford (2026), Run 1, whose orbits are those of the AMD-stable model of He and others (2020), and carries it to other stars, metals and companions. It is a module not yet read: the generator lays planets by the ladder of [layout](layout.md). Its numbers are the fit's own, read from the journal text.

## A star and its clusters

- A star has a system with the share 0.9 (c − 0.81) + 0.88 (`SHARE_LINE`), held between 0 and 1, c being its Gaia colour bp − rp: He and Ford (2026) fix the slope and the share at the best fit of He and others (2020), and 0.81 is the median colour of their stars. The colour follows the star's temperature by the table of mean dwarfs kept online with Pecaut and Mamajek (2013), version 2022.04.16, straight between its rows (`MILLI_COLOURS`): 0.823 and so 0.89 at G2V, 5770 K.
- The fit holds over the colours of its stars, 0.5 to 1.7 (`FIT_COLOURS`), about F2V to K7V (He and others 2020, their section 2.1). From 0.94, about G9V, the share is 1. Only the share follows the colour: in He and others (2021) the numbers of clusters and planets are alike for all stars, and a slope of the periods with the colour, fit beside the share, is near none.
- A system has a number of clusters drawn from a Poisson law of mean e^−0.82 without zero, at most 10, and each cluster a number of planets from one of mean e^0.81 without zero, at most 15 (He and Ford 2026, table 1; the two most from He and others 2019, as He and Ford give none).

## Other stars

- Below 0.4 Suns the mean of clusters is e^−0.82 times (0.4 Suns over the star) to the power 4 (`DWARF_CLUSTERS`), fit here by weighted least squares in the logarithm, to the planets of 1 to 4 Earth radii at 0.5 to 200 days round early M dwarfs, 2.5 ± 0.2 a star (Dressing and Charbonneau 2015, their section 7.1), and of 0.5 to 2.5 inside 10 days round M3 V to M5.5 V by type (Hardegree-Ullman and others 2019, their table 1), on the stars of the forming sheet.
- A type stands at the median mass of its stars, 0.36, 0.32 and 0.21 Suns (their tables 3 and 4); Dressing and Charbonneau, of a median 0.47 Sun radii, at 0.4 and 0.6 Suns, kept at the FGK mean.
- The fit is loose: the M5 rate rests on two planets, and the least squares fall until 0.2 Suns reaches 10 clusters; 4 lies within 0.1 of their least, and from 2 up within one σ.
- Below 0.1 Suns (`DWARF_LEAST`) the mean is that of 0.1 Suns: carried.
- Masses are drawn in Earths as round FGK stars, as no read work gives how they follow the star; the rare planets of 3 to 4 Earth radii round M dwarfs (Dressing and Charbonneau 2015, their table 5) and their excess over F stars (Mulders and others 2015a) are held, the first too many on [the sheet of stars](../generated/forming-stars-layer.md).
- Hotter than F2 V the line is carried: 0.15 at a colour of 0, none from −0.17 (derived here).
- `groundsOf` marks each draw: its star and its iron fit or carried, its companion fit, carried or unread.

## Iron

- A planet under 10 days (`HOT_DAYS`) is weighed by its radius of the initial law, of 1 to 1.7 Earth radii by 10^(0.6 Δ) and of 1.7 to 4 by 10^(1.6 Δ) (`IRON_CLASSES`), Δ being its cloud's iron less the field's −0.005: the powers on planets a star Petigura and others (2018, their table 7) fit at 1 to 10 days. Their stars lie from −0.5 to 0.5, 16 under −0.4 (their section 7.4): outside −0.4 to 0.4 (`IRON_SPAN`) iron is carried.
- Each weight is over its mean over the Kepler field, here a bell of −0.005 and spread 0.207 (`KEPLER_IRON`; their table 4), so the fit holds there; their quartiles lean to the poor side, so the rich are weighed a little low.
- Warm super-Earths lie flat in their fit; warm sub-Neptunes, twice as many at 0.3 as at −0.3, are not weighed. Hot sub-Saturns and Jupiters are the giants'.
- A weight under 1 is the chance a planet is kept. Over 1 the star draws further systems, the largest weight less 1 rounded up; each of their weighed planets is kept with the chance of its weight less 1 over their number and set among the others where it keeps their spacing.
- So at 0.4 the hot sub-Neptunes are 2.8 times the fit's, where the weight asks 3.3, and over the field 0.94 of the fit's; the super-Earths 0.99.

## Companions

- A zone round one star of a pair has the share times S_bin of Moe and Kratter (2021, their figure 3): none for a companion within 1 AU, 0.15 (+0.17/−0.12) at 10 AU, all from 200 AU, straight in the logarithm of the distance between (`PAIR_SUPPRESSION`). They measure it round the heavier star for planets of every size; round the lighter it is carried.
- The fit's stars are cut of likely close pairs (He and others 2021), so its rates stand nearer a star alone; Moe and Kratter's 2.1 ± 0.3 times more small planets round lone G dwarfs than round all of Kepler's is not taken.
- Round a close pair the layer draws as round one star of their mass and the heavier's colour, marked unread: no read work gives a rate there.

## Masses

- A cluster's middle, in the logarithm of the mass in Earths, is drawn from a bell of 0.48 and spread 1.77, each planet from one about it of spread 0.37 (`MASS_SPREAD`; He and Ford 2026, their equation 18 and table 1).
- The set is drawn again, up to 10 times, until each mass lies from 0.1 to 1000 Earths and each radius of their initial law from 0.5 to 10 Earth radii; a cluster with no such set is dropped (He and Ford 2026, section 2.2.4).
- That radius is drawn about 1.80 Earth radii times the mass to the power 0.09 below 20 Earths and 0.5 above, joined by a logistic of steepness 5 in the logarithm of the mass, with a spread of 0.37 and 0.3 of itself (`RADIUS_LAW`; He and Ford 2026, their equations 12 to 17 and table 1, after Neil and Rogers 2020). The forming sheet takes it as the radius ([transits](transits.md)); laid in a system, a planet takes its radius from the generator ([composition](composition.md)).
- The masses are those before the loss: He and Ford give a planet under 20 Earths an envelope of a tenth of its mass, which it may lose to hard light.

## Periods

- Each cluster draws its periods before their scale: the logarithm of each from a bell of spread 0.25 times the number of planets in the cluster, cut at a factor of 10 either way (He and others 2019, their footnote 2), redrawn up to 1000 times until each pair of neighbours in it lies 10 mutual Hill radii apart or more on round orbits and closer than α = 1 − 1.46 ε^(2/7) in their half-axes, ε being the sum of their masses over the star's (`OVERLAP`; Petit and others 2017, their equation 77).
- The scale is then drawn with a density growing as the period to the power 0.17, so that all of the cluster lies in its span, and redrawn up to 100 times until every pair of neighbours of the system so far passes the same two tests; a cluster that fails either is dropped (He and Ford 2026, section 2.2.4 and table 1).
- The span is 3 to 300 days in the fit. Below 3 days the same law is carried down to 0.5 day, where the counts of Hsu and others (2019) begin (`CARRIED_LEAST`; chosen for play), and each planet there is marked as carried.

## Stretches and leans

- A planet alone takes its stretch from a Rayleigh law of 0.25, under 1, and no lean (He and Ford 2026, section 2.3.4).
- In a system of several the deficit of angular momentum is set at its critical value: the least, over neighbours, of the value at which their orbits touch (Laskar and Petit 2017, their equation 35) and of the value at which their first-order resonances overlap (Petit and others 2017, their equation 97), each times the momentum of the outer planet on a round orbit, and of that of the innermost (He and others 2020, their equation 31).
- That deficit is shared by mass, and each share is split at random, evenly over all splits, among the stretch along and across the line of the nearest point and the sine of the lean, the sum of their squares being the share over the round momentum times two less itself (He and others 2020, their equations 32 and 33). The node is drawn evenly. The masses are those before the loss, where He and Ford take those after.

## Beside other bodies

- `innerAmongOf` draws the inner planets of a zone given its other bodies. It draws whole candidates, the first from the stream of `innerOf` and each next from its own, and keeps the first that passes; a candidate with no planet passes.
- The test holds each part stable on its own, as the Solar System is (Laskar and Petit 2017, their section 5.4.1; He and others 2020, their section 4.4): the candidate's own deficit at or under its critical one; its outermost planet and the innermost body beyond 300 days Hill stable; and every planet Hill stable with each body inside 300 days.
- Two bodies are Hill stable when the deficit of the pair, about the plane of their whole momentum and over the round momentum of the outer, lies under γ√α + 1 − (1 + γ)^(3/2) √(α/(γ + α) · (1 + 3^(4/3) ε^(2/3) γ/(1 + γ)²)), γ being the mass of the inner over the outer, α their half-axes and ε their masses over the star's (Petit and others 2018, their equation 30).
- The bound is sufficient, not necessary, and falls with γ: a light planet passes beside a giant, or any planet beside a far lighter body, only on near round or far apart orbits. Their appendix B holds it for γ from about ε^(1/3) to ε^(−1/3).
- Rejections are counted by test. After 100 candidates (`TRIES`; chosen: a numerical setting) none is kept, and that is recorded.

## Streams

- The layer draws from streams of its own, the seed of the world mixed with `LAYER_SALT`, the zone and the class of planets. Within the class each slot has its own stream: the star, each cluster, each set of masses, each try of periods and of scale, each planet, each keeping by iron and each further system. So a change in one cluster or one class leaves the draws of the others as they are, and a fixed seed gives fixed planets.

## How close is close enough

- The tests of `architecture.test.ts` hold the draw to the intrinsic numbers of the papers, within their errors, for stars of the Sun's mass.
- At G2V 0.89 of stars have a planet from 3 to 300 days, where He and others (2020) give 0.86 (+0.08/−0.06).
- At the median colour of their stars, 0.81, there are 2.56 planets a star from 3 to 300 days, where He and Ford (2026, table 2) give 2.49 (+0.23/−0.13).
- From 3 to 50 days there are 0.237 to 0.245 planets of 3 to 10 Earths a star, with the envelope of a tenth lost or kept, where they give 0.22 (+0.02/−0.01), 0.28 of 1 to 3 Earths, where they give 0.27 (+0.03/−0.02), and 0.009 of 50 to 1000 Earths from 3 to 11 days, where they give 0.008 (+0.006/−0.004).
- Among planets of several, the stretch is 0.066 and the lean 2.3 degrees on the median, where He and Ford (2026, section 3.3.3) give about 0.07 and 2 degrees. By the number of planets, from 2 to 10, the medians lie 1.1 to 1.9 times above the laws He and others (2020, their equations 50 and 51) fit for their own model and fall with the power −1.5, as HM-C's masses within a system are alike (He and Ford 2026).
- Every system of several lies at or under its critical deficit, and each pair of neighbours passes both tests on round orbits.
- On the Sun sheet the layer meets each row of Kepler within the factor of two but four, whose causes, and its tags on the sheets, are in [transits](transits.md).
- Iron moves the planets under 10 days within the errors of Petigura and others (2018) from −0.3 to 0.3; S_bin is met at 10 AU; held: the M over F stars of Mulders and others (2015a), 2.9.
- In the integrator (`nbody.ts`), over 100 000 turns of their innermost body, the layer's systems lose no body across 300 days, about as rarely as the ladder's.
- Not held here: radii and the valley, giants of the layer's own, planets under 3 days, and round M dwarfs the sizes of planets.
