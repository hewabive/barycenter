# The winds of a disk

The winds that end the gas of a disk: the X-rays of its stars, the ionizing light of a hot star and the far ultraviolet light of its cluster, and the end they set in the closed form of [disk-gas](disk-gas.md) and in the detailed level of [disk-1d](disk-1d.md).
Code: `packages/nature/src/winds.ts` (`xrayWindOf`, `xrayShareOf`, `xrayGainOf`, `XRAY_DIVIDED`, `outsideWindOf`, `farHoleOf`, `ionizingWindOf`, `lymanOf`), `nebula.ts` (`edgedOf`, `shedEndOf`, `SELF_LIFE`), `kindling.ts` (`windingOf`), `viscous.ts` (`viscousOf`).
Tests: `packages/nature/test/winds.test.ts`, `viscous.test.ts`, `nebula.test.ts`.

## The X-rays of its stars

- A disk loses to the X-rays of the stars it circles what Picogna and Ercolano (2026, their equations 5 to 10) give: 3.93·10^-8 Suns a year times the mass of the stars in Suns, times a gain B by their soft X-rays over those of the mean star of that mass, 10^(1.54 log M + 30.31) erg/s, times the share A of the wind inside its cut-off radius.
- A is the cumulative fit of Picogna and others (2021, their table 2) for 0.1, 0.3, 0.5 and 1 Sun, the row nearest by the logarithm of the mass (chosen for play), unmixed, as Picogna and Ercolano take the closest mass of the grid of the light of a cluster (their section 2.3.2). Past its peak, 290 AU round a Sun and 39 round a tenth, it is held, as a cumulative cannot fall, and under 1 AU it is held at its value there (derived here): 0.095 of the whole inside 10 AU round a Sun, 0.27 inside 30.
- It takes a tenth of that rate (`XRAY_DIVIDED`), the convention Picogna and Ercolano follow (their section 2.3.1). Sellek and others (2024, their section 5.2) find a Sun's wind about 9 times under that of Picogna and others (2021) once oxygen cools the gas.
- The X-rays are those of each star while its disk feeds it ([star-field](star-field.md)), summed over the stars the disk circles (`windingOf`).
- The cut-off radius is where the gas of the similarity solution falls by e (their equation 13): in closed form the radius at birth times one plus the age over the viscous time, within its edge (below); in one dimension the radius inside which 1 − 1/e of the gas lies (derived here). In one dimension the wind is spread as A grows inside it (their equations 4 and 16).

## The ionizing light of a hot star

- The ionizing light Φ of a star blows a disk at 1.3·10^-5 Suns a year times the root of Φ over 10^49 photons a second and of the star over 10 Suns (Hollenbach and others 1994, their equation 3.14), from beyond 10^15 cm times the star over 10 Suns (their equation 2.1), its base thinning as the distance to the −5/2 (their equation 3.12). In one dimension it is spread so; in closed form it counts the share of that spread inside the edge (derived here). Theirs is the case of a weak stellar wind (their section 3).
- Φ is the star's area times its flux beyond 13.6 eV: from 26 000 to 50 000 K that of Sternberg and others (2003, their figure 4a, the curve for a log g of 4.0, read from the figure), past 50 000 K a black body's, which their curves meet, and below 26 000 K a black body's times their ratio at 26 000 K, falling 0.079 of a power of ten for each 1000 K, its slope from 29 000 to 26 000 K (chosen for play).
- A black body alone gives a star of 7 Suns at 20 527 K and 3.22 Sun radii 10^46.1 photons a second, 100 times the 10^44.1 Gorti and Hollenbach (2009, their table 2) take; with this it gives 10^44.2 (computed here). Their B0.5 and O3 stars of table 1 come out within 0.05 and 0.01 of a power of ten (`winds.test.ts`).

## The light of its cluster

- The far ultraviolet light of its cloud, G0 in the units of Habing ([birth-cloud](birth-cloud.md)), blows from a disk of edge r 10^-7 Suns a year times G0 over 10^4 and r over 100 AU (Coleman and Haworth 2022, their equation 12 and section 2.2), at every mass of star; they find lighter stars losing as much under slightly weaker light, without a number.
- It acts outside 0.14 of the radius where gas at 1000 K escapes, 20 AU for a Sun (`farHoleOf`; their equations 10 and 11). In one dimension it is spread evenly over the area from there to the edge, where the gas falls under 10^-4 g/cm², smoothed by their G_sm to the 20th power.
- The winds add, as Picogna and Ercolano take them (their equation 3), where Coleman and Haworth take the greatest at each radius (their section 2).

## Its end in closed form

- For a viscosity growing as the distance, the similarity solution flows outward past half its spread radius, most at three halves of it, 2e^-1.5 of what it passes on (Clarke 2007, her equation 2). While that outflow beats the wind of the cluster there, the edge stalls where they meet (her section 3), until the spread grows by (4/3)e^-1.5 of what it passed on at birth over the wind at its radius at birth, to the 0.4 (derived here); then it moves in at its radius at birth per viscous time (her section 3).
- A disk the wind outweighs at its radius loses its outside first, the gas outside its edge falling as the wind takes it (her equation 7), until the wind at its edge falls to what it passes on: an exponential integral over the similarity solution (derived here).
- After the stall what it passes on falls with its edge, as accretion and wind drain it in nearly equal measure (her section 3). At 0.14 of the radius of 1000 K the edge stops and the disk drains on its viscous time there (derived here).
- It ends at the first age at which what it passes on falls to what the X-rays and the ionizing light take inside its cut-off radius (`shedEndOf`; chosen for play); one they outweigh from birth ends when they and what it passed on at birth would together have taken its gas (chosen for play); and none lasts past ten million years (`SELF_LIFE`; [disk-gas](disk-gas.md)).
- Over 1000 disks drawn as the model draws them, its lives lie within 1.58 times those of one dimension on the root mean square of the logarithm (`viscous.test.ts`), where close enough is 1.64 times (chosen for play). Its lives run 0.09 of a power of ten short in the dimmest third of clouds and 0.12 long in the brightest (computed here).
- A disk cut by a companion is read as it spreads past the cut, as its closed form spreads ([pair-disks](pair-disks.md), issues #255 and #256).

## Checks

- Single disks as Picogna and Ercolano (2026, their figure 4) run them, 0.01 Suns round a Sun with a viscosity of 10^-3 and 2.29·10^30 erg/s of X-rays from 5, 20 and 80 AU, live 3.5, 4.3 and 5.8 million years in one dimension, where theirs live 2.65, 4.11 and 4.22; close enough is half again.
- Drawn as [disk-gas](disk-gas.md) draws them, disks live 0.6, 1.6, 2.3 and 5.8 million years on the median round stars of 0.1 to 0.3, 0.3 to 0.6, 0.6 to 1.5 and 1.5 to 3 Suns; 0.53, 0.30 and 0.19 of them keep gas at 1, 2 and 3 million years, where the fall of Mamajek (2009) gives 0.67, 0.45 and 0.30 (computed here), and those Haisch and others count lie within a factor of two (`nebula.test.ts`).
- Round stars of 10 Suns or more, 2 percent of disks or none keep gas at 3 million years (computed here).

## Known wrong

- The tenth is backed by hydrodynamics only round a Sun (Sellek and others 2024); round other stars it is a convention.
- Each star sends one level of X-rays for its mass and age, where young stars spread 0.5 to 0.7 of a power of ten ([star-field](star-field.md)). Issue #110.
- Stars over a Sun take the row of A of a Sun; the wind of the cluster does not follow the mass of the star.
- The curve for a log g of 4.0 serves every star; Sternberg and others (2003, their section 4) find the models of Lanz and Hubeny up to 0.5 of a power of ten higher below 30 000 K. The strong winds of O stars (Hollenbach and others 1994, their sections 4 and 5) are left out.
- The ionizing light of a young star of a Sun's kind comes from its chromosphere and the gas falling onto it, estimated at 2.5·10^41 to 10^43 photons a second and poorly measured (Alexander and others 2014, their section 3.1); the model gives its photosphere's alone, under 10^35, so a Sun's disk loses nothing to it, where their equation 4 gives 1.6·10^-10 Suns a year at 10^41.
- The closed form ends a disk as the winds open its gap, and the gas inside then drains on its viscous time there: short round a Sun, but round stars of 10 and 20 Suns, whose ionizing light blows beyond 67 and 134 AU, one dimension keeps their gas 4.0 and 5.5 million years on the median where the closed form ends it at 1.3 and 0.7 (computed here, 20 disks each). The test of the closed form holds to three Suns.
- The far ultraviolet light of the star itself is left out, with which Gorti and Hollenbach (2009, their abstract) find lives of about a million years from 0.3 to 3 Suns and of about 10^5 years from 7 Suns: 99 in a hundred disks round 2 Suns and 62 round 3 keep gas at 5 million years, where Mamajek finds at most a twentieth of stars over two Suns with disks from 3 to 15 million years (computed here). Issues #109 and #99.
- Disks of 1 to 3 Suns live 4.5 times those of 0.1 to 0.5 Suns on the median, where Kennedy and Kenyon (2009) find shorter lives above a Sun (`nebula.test.ts`, a todo). Issue #99.
- Fewer disks keep gas than Mamajek counts, 0.19 at 3 million years against 0.30, most of the gap round stars of 0.1 to 0.3 Suns, 59 disks in a hundred, of which 7 in a hundred keep it (computed here). Issue #99.
- The mass and surface of a disk are read from the similarity solution, which the winds do not thin before its end; what it passes on falls with the edge after the stall (Clarke 2007) only in the search for its end, the same on the median round a Sun at two million years (computed here).
- Once a gap opens the wind of a disk with a hole (Picogna and others 2019, their section 3.2) is not taken: one dimension ends a disk when no gas is left, the closed form when the gap opens.
