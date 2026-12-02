# Solar System

The Solar System made again by the model, body by body, as a lasting check of its rules. What each body is given and each run changes stands in `packages/nature/src/solar.ts`, as data alone; its digest is a row of the `hash` group of `pnpm gate`, so a value is never changed for a better score: a change moves the row and gives its reason. This page holds no results.

## Bodies

- Eighteen bodies: the eight planets, the Moon, Pluto and Charon, Io, Europa, Ganymede and Callisto, Titan and Enceladus, and Triton, each laid alone by `probeOf` around a Sun of one solar mass read at 4567 million years; the Earth and the Moon turn and circle as their tides make them, and the moons of Jupiter and Saturn as the tide of their planet carries them (below).
- Masses are those of the planetary tables of JPL (JPL 2026), the moons' from their measured GM over the constant of gravitation. Orbits of the planets are the mean elements at J2000 of Standish and Williams (1992): distance, eccentricity, inclination to the ecliptic, longitude of the node, longitude of perihelion and mean longitude, so each stands where it stood then.
- Pluto's distance and inclination are those of the fact sheets of NASA (NASA 2026), its node, perihelion and mean longitude their mean elements at J2000.
- Moons ride their planet at the mean elements of JPL (JPL 2026): distance, eccentricity and inclination to their Laplace plane, the Moon's to the ecliptic, Triton's 157.3° to Neptune's equator, as it goes backward. The distance of the Moon and of the moons of Jupiter and Saturn is made, not given.
- Each but the Earth and Mercury turns at its measured sidereal day (JPL 2026) and leans as the fact sheets give to a tenth of a degree (NASA 2026), the second decimal of the planets unchecked, Uranus at 97.77° and Pluto at 119.51° for their backward turn. Moons, and Pluto with Charon, are held to their partner. Moons other than the Moon stand upright on their orbits (unchecked).
- Iron as the share of the core: Mercury 0.70 (Margot and others 2018), Venus 0.31, the Moon 0.015, Mars 0.24 (all three unchecked), the Earth 0.325, the core of the model's Earth. Icy bodies 0.2, as the gate lays them, the high end of the 0.12 to 0.2 recalled for the moons of Jupiter (unchecked).
- Giants as [gas-bodies](gas-bodies.md) fits their widths, a check against them: Jupiter 0.96 of gas over iron, rock and ice as 1, 1.5 and 1.5; Saturn 0.82 over 3, 6 and 9; Uranus and Neptune a tenth of gas over 65 parts in a hundred of ice, with 0.09 of the rest as iron (unchecked). Their own heat is set by `vigor`: 0.6 for Jupiter and Saturn, where it scales their heat by one, so the 107 K Cassini measured holds (Li and others 2018); 0 for Uranus, which has almost none, and 1 for Neptune.
- Water outside the core, as a share of the solid body: icy moons as measured (Ronnet and others 2017), none in Io, 0.08 in Europa, 0.45 in Ganymede and 0.5 in Callisto; Titan 0.45, Enceladus 0.42, Triton 0.35, Pluto and Charon 0.33 (all unchecked). The Moon 30 parts in a million of its silicate, inside the span of McCubbin and others (2015) as Canup and others (2023) recall it; Mercury 10^-5 (both unchecked).
- Air of icy bodies is nitrogen with the middle, in decades, of what `lotOf` draws for a body beyond the frost line: 0.0447 of methane, 0.316 of carbon dioxide, 0.00316 of ammonia, a vent of 0.562 and a luck of 0.5 (chosen for play). None of it is set on Titan's air, so that air is a check and not a given.
- Mantles stand 3.5 above iron–wüstite, the model's Earth; `vigor` of rocky and icy bodies 0.7, as the gate lays its bodies (chosen for play). Decay heat is the Earth's for every rocky body, times its `decay`: one in every run but R6.

## Start

- The Earth, the Moon and Venus start molten at the last giant impact of the Earth, 60 million years after the first solids, and walk from there with 2 million years of steam. Mercury and Mars start molten at 10 million years, the giants and their moons, Triton, Pluto and Charon whole at 4 million (unchecked).
- Water, carbon and nitrogen are what stands outside the core over the last magma ocean, the measure of every published budget; no share of them goes into the core.
- The Earth holds 3.1 oceans of 1.4·10^21 kg (Korenaga and others 2017), from the hydrogen of the silicate Earth in table 1 of Krijt and others (2023), 94 parts in a million of its mass of carbon, 140 of its silicate (Hirschmann 2018; unchecked), and 2.0·10^19 kg of nitrogen, inside the 27 ± 16·10^18 kg of the silicate Earth and 4·10^18 kg of its air of Johnson and Goldblatt (2015) (unchecked).
- Venus holds the Earth's water, carbon and nitrogen for its mass, 0.815 of the Earth's, above the 1.1·10^19 kg of nitrogen in its air (Johnson and Goldblatt 2015).
- Mars holds 137 parts in a million of water (McCubbin and Barnes 2019; unchecked) and the Earth's carbon and nitrogen for that water, its own being unknown.
- Carbon given as a mass is not cut by the cap a drawn body has: the budgets are measured or inferred, not drawn.

## The Earth and the Moon

- They are made together by the tides of [moon-tides](moon-tides.md), as a made system makes a planet and its heaviest moon: the Earth bears the Moon, led, from its last giant impact, turning first in 5.2 hours (unchecked) with the Moon born about 5 of its radii away (Nimmo and others 2024). `remade.ts` builds its `Bearer` from the Earth laid at 4567 million years, its stages, turning, bulge and the yield of its solid rock, and the Sun takes its spin as it takes that of a planet of a made system; `trainOf` makes the path once for every age read.
- The Earth's probe turns at the day the path gives at each time, and the Moon's at its month on that path, held, under the light of the Earth's orbit. Its oval and its plane stay given.
- One yield stands for all time, as the solid rock gives it, with no seas: the Moon comes short of where it is, as moon-tides says of an Earth of 5.4 hours.

## A living Earth

- Each run lays the Earth again, turning as it does, life planted 3800 million years ago (`LIFE_AGO`), oxygenic from 3000 million (`OXYGENIC_AGO`; set, chosen for play; `life.md` L8). Its rows check what life makes ([evidence](evidence/life.md)); the view shows it, the lifeless Earth none.

## Mercury

- Mercury is braked by the Sun as a made planet ([spin-lock](spin-lock.md)): it turns first in 15 hours (`MERCURY_FIRST`; unchecked, its first day unknown), slows by the Sun's tide, and is held once that holds a planet so near, in the lock `brakingOf` draws at its stretch and make, seeded by the run's `lockSeed` (chosen for play). Its probe turns at its year over that lock.

## The moons of Jupiter and Saturn

- Io, Europa, Ganymede and Callisto, and Titan and Enceladus, are carried by the tide of their planet as a made system carries the moons of a giant ([moon-resonances](moon-resonances.md)): `remade.ts` builds the `Bearer` of the planet laid at 4567 million years, its yield following its day, and a `Rider` for each moon, born whole with it at its given stretch and with the dissipation `dampingOf` lays for it; `trainOf` makes their paths, catches and the heat each catch drives once per run.
- Each moon's probe turns at its month on that path and is told its tide as `pulls` ([tide-heat](tide-heat.md)), so its heat, ice and sea are read with its planet. Its oval and plane stay given.
- The day of the planet stays given and no moon is led, as their momentum is small beside a giant's (unchecked). Whether a pair is caught is drawn from a stream seeded by the run (chosen for play).
- In a resonant run each moon starts at its measured distance, but Io and Europa where the moon outside circles 2.06 times slower, 1.03 (`WIDE`) times 2:1, the least of 1.003, 1.01, 1.02 and 1.03 by which both pairs are caught, as the model lays a caught pair wider than measured: they are caught as from the disk, and that catch is set, not a check (chosen for play).
- In R7 each starts where the law of tides of a lone moon puts it 4563 million years before its measured distance, but no nearer than 0.5 (`NEAREST`) of it, as the check of moon-resonances starts Io (chosen for play).

## Runs

- R0 holds the published budgets above, a Sun of middle rotation, seed 1, the moons of Jupiter at about their present ratios, in resonance, a stream of impacts without a spike, and no ring.
- R1, dry and lean: the Earth 1.6 oceans (Korenaga and others 2017), 33 parts in a million of carbon, near what the model draws, and 7.4·10^18 kg of nitrogen, Marty's 0.84 parts in a million of the silicate Earth with the air (Marty 2012); Venus 0.1 ocean with the carbon of 40 bar of carbon dioxide; Mars 83 parts in a million; a fast Sun.
- R2, wet and rich: the Earth 8 oceans, inside the 1000 to 3000 parts in a million of Marty (2012), 3.1·10^21 kg of carbon and 3.7·10^19 kg of nitrogen (Krijt and others 2023); Venus the same for its mass; Mars 320 parts in a million.
- R3, early impact at 35 million years, a slow Sun, seed 2. R4, late impact at 120 million years, Venus 0.5 ocean with 130 bar, a fast Sun, seed 3.
- R5, dry Venus: 0.1 ocean with 90 bar, the carbon of its air today, turning in 5 days; a slow Sun.
- R6: mantles 1.5 above iron–wüstite, decay heat 0.7 of the Earth's in Venus and Mars, in mantle and crust alike (unchecked), seed 4.
- R7: the moons of Jupiter and Saturn from the orbits of the tide law without resonance, a spike of impacts, seed 5, and a ring of Saturn of 0.41 the mass of Mimas at 4400 million years.
- The water, the carbon of Venus and the span of the runs are spread over published ranges (unchecked). Carbon dioxide over Venus is 1.416·10^18 kg of carbon a bar, from its measured mass and radius (JPL 2026).
- A ninth run, `tuned`, lays the Earth as the model's own defaults do: 4.12 oceans delivered and its own carbon and nitrogen. It is a regression and is never counted as evidence.
- The Sun's class sets the luck of its hard light, `SUN_LUCK`: slow 0, middle 0.5, fast 1. The model spreads a star's day only a quarter either way, far less than the slow and fast young Suns of Tu and others (2015); the arms are weak and taken so.

## Named assumptions

- Venus turns forward in 76.83 days, the solar day of its backward 243 days with its year of 224.70 days, as a spin here has one sense; it leans 2.6°.
- Triton and Charon ride their present orbits, as given, until their tides are made: their first orbits are not yet laid.
- Moons are laid as lone bodies under the Sun, without the light of their planet; Triton and Charon without its kneading too. Dione and the moons of Uranus are not laid.

## In the generator

- The generator page shows a run at `?system=sun&run=R0`, R0 to R7 or `tuned`: `solarSketch` and `solarSurvey` in `src/remade.ts` lay each body as the runs do and place it as a body of a made system, on the drawn or the real scale.
- The Sun is `starAt` at 4567 million years with the luck of the run's class and a vigor of 0.5 (chosen for play).
- Moons lie in their planet's equator tipped by their inclination, the Moon on the ecliptic, and the moons made by tides at the distance their path gives now; their node, perihelion and place on the orbit are drawn from one fixed seed for every run (chosen for play). Each axis leans from the pole of its orbit toward the ascending node, as its direction is not given.
- The age is fixed at 4567 million years: past ages would show held-out rows. The water Venus and Mars hold in rock and have lost, the heat from within Titan, which tells its stretch, and the past of every body, are left out of the panel and of the stored description, marked held out.

## How a row is scored

- The card, each row with its value, source, tolerance and status, how it is scored, which are a regression and which held out, is in [evidence](evidence/solar-system.md); `pnpm solar` scores it into `docs/generated/solar.md`. Eight runs are not a probability: a held row is robust to them.
