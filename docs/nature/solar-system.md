# Solar System

The Solar System made again by the model as one system it is told, as a lasting check of its rules. What each body is given and each run changes stands in `packages/nature/src/solar.ts`, as data alone; its digest is a row of the `hash` group of `pnpm gate`, so a value is never changed for a better score: a change moves the row and gives its reason. This page holds no results.
Parts: the runs R0 to R7 and `tuned` in [solar-runs](solar-runs.md).
Code: `packages/nature/src/solar.ts` (`MERCURY_FIRST`, `SHRUNK`, `UNCAUGHT_STARTS`, `SUN_BIRTH`), `runs.ts` (`LIFE_AGO`, `OXYGENIC_AGO`, `WIDE`, `givenRun`, `laidRun`, `firstOrbitOf`, `solarSketch`, `solarSurvey`), `given.ts` (`GivenSystem`), `probe.ts` (`madeOf`), `spin.ts` (`brakingOf`).
Tests: `packages/nature/test/solar.test.ts`, `runs.test.ts`, `card.test.ts`, `score.test.ts`; gate `made`, `hash` (`rows.ts`).

## Bodies

- Eighteen bodies: the eight planets, the Moon, Pluto and Charon, Io, Europa, Ganymede and Callisto, Titan and Enceladus, and Triton, told as one given system ([layout](layout.md)) round a Sun of one solar mass and read at 4567 million years: the mass, the make, the first orbit and the first day of each. All are laid together by the rules of a made system, whose tides carry every moon and turn every planet.
- Masses are those of the planetary tables of JPL (JPL 2026), the moons' from their measured GM over the constant of gravitation. Orbits of the planets are the mean elements at J2000 of Standish and Williams (1992): distance, eccentricity, inclination to the ecliptic, longitude of the node, longitude of perihelion and mean longitude, so each stands where it stood then.
- Pluto's distance and inclination are those of the fact sheets of NASA (NASA 2026), its node, perihelion and mean longitude their mean elements at J2000.
- Moons ride their planet at the mean elements of JPL (JPL 2026): distance, eccentricity and inclination to their Laplace plane, the Moon's to the ecliptic, Triton's 157.3° to Neptune's equator, as it goes backward. Where a moon circles now is made, not given.
- Each planet but the Earth and Mercury is told its measured sidereal day (JPL 2026) as its first, Pluto the month of Charon, and the tides brake it from there; it leans as the fact sheets give to a tenth of a degree (NASA 2026), the second decimal of the planets unchecked, Uranus at 97.77° and Pluto at 119.51° for their backward turn. Moons keep a face to their planet, and the model is told no lean of theirs: the 6.7° of the Moon is its lean to its own orbit (unchecked), shown in the generator alone.
- Iron as the share of the core: Mercury 0.70 (Margot and others 2018), Venus 0.31, the Moon 0.015, Mars 0.24 (all three unchecked), the Earth 0.325, the core of the model's Earth. Icy bodies 0.2, as the gate lays them, the high end of the 0.12 to 0.2 recalled for the moons of Jupiter (unchecked).
- Giants as [gas-bodies](gas-bodies.md) fits their widths, a check against them: Jupiter 0.96 of gas over iron, rock and ice as 1, 1.5 and 1.5; Saturn 0.82 over 3, 6 and 9; Uranus and Neptune a tenth of gas over 65 parts in a hundred of ice, with 0.09 of the rest as iron (unchecked). Their own heat is set by `vigor`: 0.6 for Jupiter and Saturn, where it scales their heat by one, so the 107 K Cassini measured holds (Li and others 2018); 0 for Uranus, which has almost none, and 1 for Neptune.
- Water outside the core, as a share of the solid body: icy moons as measured (Ronnet and others 2017), none in Io, 0.08 in Europa, 0.45 in Ganymede and 0.5 in Callisto; Titan 0.45, Enceladus 0.42, Triton 0.35, Pluto and Charon 0.33 (all unchecked). Callisto parted in part ([parting](parting.md)). The Moon 30 parts in a million of its silicate, inside the span of McCubbin and others (2015) as Canup and others (2023) recall it; Mercury 10^-5 (both unchecked).
- Air of icy bodies is nitrogen with the middle, in decades, of what `lotOf` draws for a body beyond the frost line: 0.0447 of methane, 0.316 of carbon dioxide, 0.00316 of ammonia, a vent of 0.562 and a luck of 0.5 (chosen for play). None of it is set on Titan's air, so that air is a check and not a given.
- Mantles stand 3.5 above iron–wüstite, the model's Earth, but Mars's 0.5, as the lava of its depleted mantle does; its shergottites span from slightly under iron–wüstite to 2 above, its nakhlites 3 to 4 (Wadhwa 2008). `vigor` of rocky and icy bodies 0.7, as the gate lays its bodies (chosen for play). Decay heat is the Earth's for every rocky body, times its `decay`: one in every run but R6.

## Start

- The Earth, the Moon and Venus start molten at the last giant impact of the Earth, 60 million years after the first solids, and walk from there under the steam of their magma. Mercury and Mars start molten at 10 million years, the giants, Triton, Pluto and Charon and the moons of the giants but Enceladus (below) whole at 4 million (unchecked).
- Water is what stands outside the core over the last magma ocean, carbon and nitrogen what cycles (`carbon.md` C1), the deep left out; none goes into the core.
- The Earth holds 3.1 oceans of 1.4·10^21 kg (Korenaga and others 2017), from the hydrogen of the silicate Earth in table 1 of Krijt and others (2023), and 1.73·10^20 kg of carbon and 5.37·10^18 kg of nitrogen, those of its surface and of its mantle as the ridges sample it (Marty 2012, table 1).
- Venus holds the Earth's water, carbon and nitrogen for its mass, 0.815 of the Earth's, under the 1.1·10^19 kg of nitrogen in its air (Johnson and Goldblatt 2015; issue #78).
- Mars holds 137 parts in a million of its rock as water (`heldByMars`; unchecked, inside the 83 to 321 of McCubbin and Barnes 2019), and for that water the carbon and nitrogen of Yoshizaki and McDonough (2020, section 4.5): 32 and 1.6 parts in a million for 140 of water (`MARS_ROCK`), by the mean ratios of CI and CM chondrites, as if the core took all it was born with and later bodies brought it anew (Filiberto and others 2019, section 2.5). They call each uncertain by a factor of two or more; what that is worth stands in [solar-runs](solar-runs.md).
- Carbon given as a mass is not cut by the cap of a drawn body.
- The disk of gas of the Sun reaches 37 AU at birth, and its cluster holds 2000 Suns, 0.27 of them in a cubic parsec about it and 460 Habing of far ultraviolet light (`SUN_BIRTH`): about the middle of what [birth-cloud](birth-cloud.md) draws (chosen for play). They are told so that no change of the draws moves a run; what is told of the bodies does not hang on them, and with other clusters every body of R0 comes out the same (computed here).

## The Earth and the Moon

- The Earth turns first in 5.2 hours (unchecked) and bears the Moon at its last giant impact, 5 of its mean radii away, about where Nimmo and others (2024) give it. The tides move the Moon and turn the Earth as those of any made planet and its heaviest moon ([moon-tides](moon-tides.md)), and the Sun takes its part of the spin. The plane of the Moon stays given.
- One yield stands for all time, as the solid rock gives it, with no seas: the Moon comes short of where it is, as moon-tides says of an Earth of 5.4 hours.

## A living Earth

- Each run is laid again with life planted on the Earth 3800 million years ago (`LIFE_AGO`), oxygenic from 3000 million (`OXYGENIC_AGO`; set, chosen for play; `life.md` L8). Its rows check what life makes ([evidence](evidence/life.md)); the view shows it, the lifeless Earth none.

## Mercury

- Mercury is braked by the Sun as a made planet ([spin-lock](spin-lock.md)): it turns first in 15 hours (`MERCURY_FIRST`; unchecked, its first day unknown), slows by the Sun's tide, and is held once that holds a planet so near, in the lock `brakingOf` draws at its stretch and make, seeded by the run's `lockSeed` (chosen for play).

## The moons of Jupiter and Saturn

- Io, Europa, Ganymede and Callisto, and Titan and Enceladus, are carried by the tide of their planet as the moons of a made giant are ([moon-resonances](moon-resonances.md)), and lit and kneaded by it ([tide-heat](tide-heat.md)). Whether a pair is caught is drawn from a stream seeded by the run (chosen for play).
- In a resonant run each moon starts at its measured distance, but Io and Europa where the moon outside circles 2.06 times slower, 1.03 (`WIDE`) times 2:1, the least of 1.003, 1.01, 1.02 and 1.03 by which both pairs are caught, as the model lays a caught pair wider than measured: they are caught as from the disk, and that catch is set, not a check (chosen for play).
- In R7 each is told the orbit from which it comes to its measured distance now, alone with its planet (`UNCAUGHT_STARTS`): Io 210.9 thousand kilometers, Europa 664.273, Ganymede 1068.821, Callisto 1882.7, Titan 1216.830 and Enceladus 172.544 (computed here; found again by the test "each moon of a giant told its first orbit in R7"). They are sought between half of that distance and the whole (chosen for play). Io's is the half, the end of the search and not an orbit found: from there it still comes to 1.15 of its measured distance.
- Enceladus is born 10 million years after the first solids (`SHRUNK`; chosen for play), as a moon that comes after its planet, from its rings, does (Charnoz and others 2011; Crida and Charnoz 2012). Saturn is 179 thousand kilometers in radius at 4 million years and 96 thousand at 10 million (computed here), and a moon at 238 thousand laid with it would be buried ([moon-tides](moon-tides.md)). Told 100 million years instead, Enceladus ends 0.14 percent nearer in, with 4 percent more heat of its tide, and with the same ice, ground and no sea (computed here).

## Named assumptions

- Venus turns forward in 76.83 days, the solar day of its backward 243 days with its year of 224.70 days, as a spin here has one sense; it leans 2.6°.
- Triton and Charon start at their present orbits, as no first orbit is laid for them. Triton goes backward, so its tide draws it in, to 0.989 of its distance ([leaning-tides](leaning-tides.md)).
- Neptune yields 2.3·10^-5, a Love number of 0.41 (`NEPTUNE_LOVE`) over a quality factor of 1.8·10^4 (`NEPTUNE_QUALITY`), the middle by the logarithm of the 9,000 to 36,000 that Zhang and Hamilton (2008) find from the way its small moons came in four billion years. The other giants draw theirs ([gas-yield](gas-yield.md)).
- Dione and the moons of Uranus are not laid.

## Known wrong

- The caught moons of Jupiter end too far out. Io, Europa and Ganymede stand 6.8, 6.7 and 6.6 percent beyond their measured distances in R0 to R6, which start them near those, and 5.2 to 5.6 in R7, whose first orbits bring each there alone (computed here): caught, the inner ones push the outer.

## In the generator

- The generator page shows a run at `?system=sun&run=R0`, R0 to R7 or `tuned`: `solarSketch` and `solarSurvey` in `src/runs.ts` lay the run whole and place each body as one of a made system, on the drawn or the real scale.
- The Sun has the luck of the run's class and a vigor of 0.5 (chosen for play).
- Moons lie in their planet's equator tipped by their inclination, the Moon on the ecliptic, all at the distance their tides give now; their node, perihelion and place on the orbit are drawn from one fixed seed for every run (chosen for play). Each axis leans from the pole of its orbit toward the ascending node, as its direction is not given.
- The age is fixed at 4567 million years: past ages would show held-out rows. The water Venus and Mars hold in rock and have lost, the heat from within Titan, which tells its stretch, and the past of every body, are left out of the panel and of the stored description, marked held out.

## How a row is scored

- The card, each row with its value, source, tolerance and status, how it is scored, which are a regression and which held out, is in [evidence](evidence/solar-system.md); `pnpm solar` scores it into `docs/generated/solar.md`. Eight runs are not a probability: a held row is robust to them.
