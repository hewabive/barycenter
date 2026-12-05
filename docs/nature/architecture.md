# The architecture of inner planets

`innerOf` in `architecture.ts` draws the small planets of a star inside 300 days from the model HM-C of He and Ford (2026), Run 1, whose orbits are those of the AMD-stable model of He and others (2020). It is a module not yet read: the generator lays planets by the ladder of [layout](layout.md). Its numbers are the fit's own, read from the journal text, which agrees with the preprint in every number taken.

## A star and its clusters

- A star has a system with the share 0.9 (c − 0.81) + 0.88 (`SHARE_LINE`), held between 0 and 1, c being its Gaia colour bp − rp: He and Ford (2026) fix the slope and the share at the best fit of He and others (2020), and 0.81 is the median colour of their stars. The colour follows the star's temperature by the table of mean dwarfs kept online with Pecaut and Mamajek (2013), version 2022.04.16, straight between its rows (`MILLI_COLOURS`): 0.823 and so 0.89 at G2V, 5770 K.
- The fit holds over the colours of its stars, 0.5 to 1.7, about F2V to K7V (He and others 2020, their section 2.1); beyond them the line is carried. From 0.94, about G9V, the share is 1.
- A system has a number of clusters drawn from a Poisson law of mean e^−0.82 without zero, at most 10, and each cluster a number of planets from one of mean e^0.81 without zero, at most 15 (He and Ford 2026, table 1; the two most from He and others 2019, as He and Ford give none).

## Masses

- The masses of a cluster are drawn about its own middle: the middle of the natural logarithm of the mass in Earths is drawn from a bell of 0.48 and spread 1.77, and each planet from a bell about it of spread 0.37 (`MASS_SPREAD`; He and Ford 2026, their equation 18 and table 1).
- The whole set is drawn again, up to 10 times, until each mass lies from 0.1 to 1000 Earths and each radius of their initial law from 0.5 to 10 Earth radii; a cluster with no such set is dropped (He and Ford 2026, section 2.2.4).
- That radius is drawn about 1.80 Earth radii times the mass to the power 0.09 below 20 Earths and 0.5 above, joined by a logistic of steepness 5 in the logarithm of the mass, with a spread of 0.37 and 0.3 of itself (`RADIUS_LAW`; He and Ford 2026, their equations 12 to 17 and table 1, after Neil and Rogers 2020). It serves that test, and each planet keeps it as the radius the forming sheet of the layer takes ([transits](transits.md)); laid in a system, a planet takes its own radius, gas and loss from the generator, as every body does ([composition](composition.md)).
- The masses are those before the loss: He and Ford give a planet under 20 Earths an envelope of a tenth of its mass, which it may lose to hard light.

## Periods

- Each cluster draws its periods before their scale: the logarithm of each from a bell of spread 0.25 times the number of planets in the cluster, cut at a factor of 10 either way (He and others 2019, their footnote 2), redrawn up to 1000 times until each pair of neighbours in it lies 10 mutual Hill radii apart or more on round orbits and closer than α = 1 − 1.46 ε^(2/7) in their half-axes, ε being the sum of their masses over the star's (`OVERLAP`; Petit and others 2017, their equation 77).
- The scale is then drawn with a density growing as the period to the power 0.17, so that all of the cluster lies in its span, and redrawn up to 100 times until every pair of neighbours of the system so far passes the same two tests; a cluster that fails either is dropped (He and Ford 2026, section 2.2.4 and table 1).
- The span is 3 to 300 days in the fit. Below 3 days the same law is carried down to 0.5 day, where the counts of Hsu and others (2019) begin (`CARRIED_LEAST`; chosen for play), and each planet there is marked as carried.
- A half-axis follows from the period by the mass of the star.

## Stretches and leans

- A planet alone takes its stretch from a Rayleigh law of 0.25, under 1, and no lean (He and Ford 2026, section 2.3.4).
- In a system of several the deficit of angular momentum is set at its critical value: the least, over neighbours, of the value at which their orbits touch (Laskar and Petit 2017, their equation 35) and of the value at which their first-order resonances overlap (Petit and others 2017, their equation 97), each times the momentum of the outer planet on a round orbit, and of that of the innermost (He and others 2020, their equation 31).
- That deficit is shared by mass, and each share is split at random, evenly over all splits, among the stretch along and across the line of the nearest point and the sine of the lean, the sum of their squares being the share over the round momentum times two less itself (He and others 2020, their equations 32 and 33). The node is drawn evenly.
- The deficit is reckoned with the masses before the loss, where He and Ford take those after: a tenth apart at most below 20 Earths.

## Beside giants

- `innerAmongOf` draws the inner planets of a zone given its giants, bodies of 30 Earths or more with their masses, orbits, stretches and leans. It draws whole candidates, the share of hosts too, the first from the stream of `innerOf` and each next from its own, and keeps the first that passes; a candidate with no planet passes. So the inner planets and the giants are drawn apart and tied by the test alone, and stars with giants keep fewer inner planets only where the test turns them away.
- The test holds each part stable on its own, as the Solar System is (Laskar and Petit 2017, their section 5.4.1; He and others 2020, their section 4.4): the candidate's own deficit at or under its critical one; its outermost planet and the nearest giant beyond 300 days Hill stable; and every planet Hill stable with each giant inside 300 days.
- Two bodies are Hill stable when the deficit of the pair, about the plane of their whole momentum and over the round momentum of the outer, lies under γ√α + 1 − (1 + γ)^(3/2) √(α/(γ + α) · (1 + 3^(4/3) ε^(2/3) γ/(1 + γ)²)), γ being the mass of the inner over the outer, α their half-axes and ε their masses over the star's (Petit and others 2018, their equation 30). The bound is sufficient, not necessary, and falls with γ: a light planet passes beside a giant whose orbit is near round or far, so the test keeps heavier outermost planets beside giants than the draw alone gives.
- Rejections are counted by test. After 100 candidates (`TRIES`; chosen: a numerical setting) none is kept, and that is recorded.

## Streams

- The layer draws from streams of its own, the seed of the world mixed with `LAYER_SALT`, the zone and the class of planets. Within the class each slot has its own stream: the star, each cluster, each set of masses, each try of periods and of scale, each planet. So a change in one cluster or one class leaves the draws of the others as they are, and a fixed seed gives fixed planets.

## On the forming sheet

- `pnpm forming --layout layer` lays the ladder of [layout](layout.md) round each Sun disk of [forming](forming.md) and its Sun, keeps its bodies beyond 300 days and sets the planets of this layer inside them, drawn beside the ladder's giants there, as laid, with no tide or later life, in [its sheet](../generated/forming-layer.md). Its lines give the candidates rejected a system and the systems a giant left with no inner planet.
- Its inputs there: every row of Kepler's planets, `hsu`, `seen`, `periods`, `apart` and `heavier`, as HM-C was fit to their counts, periods, ratios of periods, times of transit and ratios of depth (He and Ford 2026, their section 2.3.2); and those the ladder's bodies beyond 300 days drew from, `giants-300`, `giants-30`, `orbit-5` to `orbit-8-10`, `stretch` and `round`.
- Held: `orbit-0` to `orbit-4`, where only the planets of this layer lie and no fit it draws from used the giants of Fulton and others (2021); the iron rows and the free planets, as for the ladder.

## The tie to giants on the sheet

- Every layout is held to the share of stars with inner planets and to the tie between inner planets and cold giants, each row with the classes of its work, on true masses where radial velocities give the least:
  - `rv-inner`, `cold-inner` and `inner-cold`: 0.276 (+0.058/−0.048) of stars with a planet of 2 to 30 Earths from 0.023 to 1 AU; 0.41 (+0.15/−0.13) of them with a giant of 30 to 6000 Earths from 0.23 to 10 AU, where 0.176 of all stars have one; and 0.42 (+0.17/−0.13) of stars with such a giant with such a planet (Rosenthal and others 2022, their table 2);
  - `cold-small-2023`: 9.3 (+7.7/−2.9) % of stars with a planet of 1 to 20 Earths and 1 to 4 Earth radii inside 100 days have a giant of 0.3 to 13 Jupiters from 1 to 10 AU (Bonomo and others 2023, their section 4.2);
  - `cold-small-2025` and `small-cold-2025`: 11.1 (+2.5/−1.8) % with the same planets but any radius and a giant of 0.5 to 20 Jupiters, against 9.8 % of all stars, and so 32 ± 11 % of stars with such a giant with such a planet (Bonomo and others 2025, their section 4.1);
  - `cold-super` and `super-cold`: 32 ± 8 % of stars with a planet of 1 to 20 Earths inside 400 days have a giant of 0.3 Jupiters or more from 400 to 8000 days, against 10 %, and so about 90 ± 20 % the other way (Zhu and Wu 2018, their sections 2 and 4).
- Each is held within a factor of two of their value, at most 1: held for the ladder and the layer, which draw no tie, and beside the module. The works disagree: Zhu and Wu (2018) find the share the other way by Bayes, and Rosenthal and others (2022, their sections 5.1 and 5.2) count it directly, lower than Bayes gives and 2σ below theirs, so no layout meets them all.

## How close is close enough

- The tests of `architecture.test.ts` hold the draw to the intrinsic numbers of the papers themselves, within their errors, for stars of the Sun's mass.
- At G2V 0.89 of stars have a planet from 3 to 300 days, where He and others (2020) give 0.86 (+0.08/−0.06).
- At the median colour of their stars, 0.81, there are 2.56 planets a star from 3 to 300 days, where He and Ford (2026, table 2) give 2.49 (+0.23/−0.13).
- From 3 to 50 days there are 0.237 to 0.245 planets of 3 to 10 Earths a star, with the envelope of a tenth lost or kept, where they give 0.22 (+0.02/−0.01), 0.28 of 1 to 3 Earths, where they give 0.27 (+0.03/−0.02), and 0.009 of 50 to 1000 Earths from 3 to 11 days, where they give 0.008 (+0.006/−0.004).
- Among planets of several, the stretch is 0.066 and the lean 2.3 degrees on the median, where He and Ford (2026, section 3.3.3) give about 0.07 and 2 degrees.
- By the number of planets, from 2 to 10, the medians lie 1.1 to 1.9 times above the laws He and others (2020, their equations 50 and 51) fit for their own model, 0.031 and 1.10 degrees at five falling with the power −1.74 and −1.73, and fall with the power −1.5. He and Ford (2026) find those of HM-C about twice those of that model, as its masses within a system are alike.
- Every system of several lies at or under its critical deficit, and each pair of neighbours passes both tests on round orbits.
- On the forming sheet the layer meets each row of Kepler it was fit to within the factor of two but three, whose causes are in [transits](transits.md).
- The tie rows within a factor of two of each work, wide as the works disagree: the test alone ties the two parts, and it can only take inner planets from stars with giants, so it cannot give the rise the works of Zhu and Wu (2018) and Rosenthal and others (2022) find.
- In the integrator (`nbody.ts`), over 100 000 turns of their innermost body, the layer's systems should lose no inner planet against a giant, and none does. They lose more bodies than the ladder's, nearly all the ladder's small bodies just beyond 300 days against the layer's outermost planet, a pair the test does not see and that fails it: an open flaw.
- Not held here: radii and the valley, stars other than those of the Sun's mass, metals, giants of the layer's own, and planets under 3 days against published counts.
