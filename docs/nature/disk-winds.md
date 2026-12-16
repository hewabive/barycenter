# The winds of a disk

The winds that end the gas of a disk: the X-rays of its stars, the ionizing light of a hot star, the far ultraviolet light of its stars and that of its cluster. The end they set in closed form and the lives of disks are in [disk-end](disk-end.md), the detailed level in [disk-1d](disk-1d.md).
Code: `packages/nature/src/winds.ts` (`xrayWindOf`, `xrayShareOf`, `xrayGainOf`, `XRAY_DIVIDED`, `outsideWindOf`, `farHoleOf`, `ionizingWindOf`, `lymanOf`, `ownWindOf`, `ownShareOf`, `farShareOf`, `fallFarOf`), `nebula.ts` (`innerWindAt`), `kindling.ts` (`windingOf`), `viscous.ts` (`viscousOf`).
Tests: `packages/nature/test/winds.test.ts`, `viscous.test.ts`, `nebula.test.ts`.

## The X-rays of its stars

- A disk loses to the X-rays of the stars it circles what Picogna and Ercolano (2026, their equations 5 to 10) give: 3.93·10^-8 Suns a year times the mass of the stars in Suns, times a gain B by their soft X-rays over those of the mean star of that mass, 10^(1.54 log M + 30.31) erg/s, times the share A of the wind inside its cut-off radius.
- A is the cumulative fit of Picogna and others (2021, their table 2) for 0.1, 0.3, 0.5 and 1 Sun, the row nearest by the logarithm of the mass (chosen for play), unmixed, as Picogna and Ercolano take the closest mass of the grid of the light of a cluster (their section 2.3.2). Past its peak, 290 AU round a Sun and 39 round a tenth, it is held, as a cumulative cannot fall, and under 1 AU it is held at its value there (derived here): 0.095 of the whole inside 10 AU round a Sun, 0.27 inside 30.
- It takes a tenth of that rate (`XRAY_DIVIDED`), the convention Picogna and Ercolano follow (their section 2.3.1). Sellek and others (2024, their section 5.2) find a Sun's wind about 9 times under that of Picogna and others (2021) once oxygen cools the gas.
- The X-rays are those of each star while its disk feeds it ([star-field](star-field.md)), summed over the stars the disk circles (`windingOf`).
- The cut-off radius is where the gas of the similarity solution falls by e (their equation 13): in closed form the radius at birth times one plus the age over the viscous time, within its edge ([disk-end](disk-end.md)); in one dimension the radius inside which 1 − 1/e of the gas lies (derived here). In one dimension the wind is spread as A grows inside it (their equations 4 and 16).

## The ionizing light of a hot star

- The ionizing light Φ of a star blows a disk at 1.3·10^-5 Suns a year times the root of Φ over 10^49 photons a second and of the star over 10 Suns (Hollenbach and others 1994, their equation 3.14), from beyond 10^15 cm times the star over 10 Suns (their equation 2.1), its base thinning as the distance to the −5/2 (their equation 3.12). In one dimension it is spread so; in closed form it counts the share of that spread inside the edge (derived here). Theirs is the case of a weak stellar wind (their section 3).
- Φ is the star's area times its flux beyond 13.6 eV: from 26 000 to 50 000 K that of Sternberg and others (2003, their figure 4a, the curve for a log g of 4.0, read from the figure), past 50 000 K a black body's, which their curves meet, and below 26 000 K a black body's times their ratio at 26 000 K, falling 0.079 of a power of ten for each 1000 K, its slope from 29 000 to 26 000 K (chosen for play).
- A black body alone gives a star of 7 Suns at 20 527 K and 3.22 Sun radii 10^46.1 photons a second, 100 times the 10^44.1 Gorti and Hollenbach (2009, their table 2) take; with this it gives 10^44.2 (computed here). Their B0.5 and O3 stars of table 1 come out within 0.05 and 0.01 of a power of ten (`winds.test.ts`).

## The far ultraviolet light of its stars

- The far ultraviolet light of a star, from 6 to 13.6 eV, blows what Komaki and others (2021, their table 2) fit to their hydrodynamics at each radius round stars of 0.5, 0.7, 1, 1.7, 3 and 7 Suns, from 0.1 to 20 times the length G M over (10 km/s)², 8.9 AU for a Sun, times the light over theirs (their table 1) to the power 0.518 (their equation 11). Their wind is that of this light, X-rays and ionizing light together.
- Between two of their stars the wind inside the same multiple of that length is blended by logarithms. Past 20 lengths it is held, and over 7 Suns the star of 7 is taken at its own length (chosen for play).
- Their table summed over the radius gives 1.00, 0.85, 0.89 and 1.02 of the 7.3·10^-9 Suns a year times the square of the mass of their abstract at 0.5, 0.7, 1 and 1.7 Suns, 0.34 at 3 and 1.70 at 7 (`winds.test.ts`). Their equation 9 gives half of it, as one face of a disk would (derived here).
- The light is the sum Gorti and others (2009) and Kunitomo and others (2021) take: 0.01 Suns for 10^-8 Suns a year falling onto a star of one Sun and its radius, as the mass over the radius (Gorti and others, their equation 6), 10^-3.3 of the light of the star, and from 3500 to 50 000 K the share of it the fit of Kunitomo and others gives its photosphere (their equation 4), a hundredth at 7342 K. What falls is what the disk passes on then; round a pair it is shared as in [pair-disks](pair-disks.md), with the light of both summed and their mass together (chosen for play).
- A disk loses the greater of this wind and of the X-rays and the ionizing light above, in each cell in one dimension and inside the cut-off radius in closed form. The rule is ours: their wind holds all three, so a sum would count two of them twice, and they warm one layer, whose loss is set by the light that warms deepest. Round a Sun it is 6.5·10^-9 Suns a year with all three, 6.8 with the X-rays a hundredth and 1.5 with the far ultraviolet a hundredth (their table 3, summed here). Kunitomo and others (2021, their equation 12) take the greatest of separate winds at each radius.
- Under half a Sun (`OWN_LEAST`), their lightest star, this wind is not taken: Komaki and Yoshida (2025) go down to a tenth of a Sun but publish no wind there, only the light (their table 1). Disks of 0.49 and 0.5 Suns live 1.9 million years on the median alike, and 11 and 8 in a hundred of them 5 million (computed here, 400 disks each).

## The light of its cluster

- The far ultraviolet light of its cloud, G0 in the units of Habing ([birth-cloud](birth-cloud.md)), blows from a disk of edge r 10^-7 Suns a year times G0 over 10^4 and r over 100 AU (Coleman and Haworth 2022, their equation 12 and section 2.2), at every mass of star; they find lighter stars losing as much under slightly weaker light, without a number.
- It acts outside 0.14 of the radius where gas at 1000 K escapes, 20 AU for a Sun (`farHoleOf`; their equations 10 and 11). In one dimension it is spread evenly over the area from there to the edge, where the gas falls under 10^-4 g/cm², smoothed by their G_sm to the 20th power.
- The winds add, as Picogna and Ercolano take them (their equation 3), where Coleman and Haworth take the greatest at each radius (their section 2).

## Known wrong

- The tenth is backed by hydrodynamics only round a Sun (Sellek and others 2024); round other stars it is a convention.
- Each star sends one level of X-rays for its mass and age, where young stars spread 0.5 to 0.7 of a power of ten ([star-field](star-field.md)). Issue #110.
- Stars over a Sun take the row of A of a Sun; the wind of the cluster does not follow the mass of the star.
- The curve for a log g of 4.0 serves every star; Sternberg and others (2003, their section 4) find the models of Lanz and Hubeny up to 0.5 of a power of ten higher below 30 000 K. The strong winds of O stars (Hollenbach and others 1994, their sections 4 and 5) are left out.
- The ionizing light of a young star of a Sun's kind comes from its chromosphere and the gas falling onto it, estimated at 2.5·10^41 to 10^43 photons a second and poorly measured (Alexander and others 2014, their section 3.1); the model gives its photosphere's alone, under 10^35, so a Sun's disk loses nothing to it, where their equation 4 gives 1.6·10^-10 Suns a year at 10^41.
- Young disks are taken to hold the small grains of interstellar gas, as Komaki and others take them. Round 2 Suns a disk with them loses some 10^-7 Suns a year and one without grains under 4 µm 10^-11 to 4·10^-10 (Nakatani and others 2021, their sections 3.2 and 3.3), so a disk whose grains have grown may last longer than here.
- Wang and Goodman (2017, their table 2 and section 5.1) get no wind round a Sun without ionizing light and 2.5·10^-9 Suns a year with all light, the far ultraviolet mostly thickening the layer the ionizing light heats. Here the far ultraviolet round a Sun moves the median life in one dimension from 3.3 to 3.0 million years and that in closed form not at all (computed here).
- The power 0.518 is measured round a Sun from a hundredth to a hundredfold of its light. Round 3 Suns the light passes their star's by 170 times, and between 10^33 and 10^36 erg/s no star of theirs lies.
- From 11 000 to 17 000 K the ionizing light lies 300 to 8 times over that Kunitomo and others give such photospheres (their table); the wind of the far ultraviolet is a hundred times stronger there (computed here).
