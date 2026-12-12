# Many cores in one disk

All the seeds of one disk grow together through its gas (`formingOf`), each by the rules of [cores](cores.md), on one disk of planetesimals and one flow of pebbles, until the gas ends. It returns the bodies then, each with the solids it took by the heat at which they condensed, the fragments the disk breaks into and the belts no core took. The generator lays every zone round 0.1 to 2 Suns by it alone ([layout](layout.md)).
Code: `packages/nature/src/forming.ts` (`formingOf`), `packages/nature/forming/module.ts`.
Tests: `packages/nature/test/forming.test.ts`; the [sheet](../generated/forming.md).

## Seeds

- A disk of a Sun has 100 seeds of 0.01 Earths at birth, as the nominal population of NGPPS (Emsenhuber and others 2021), the number fixed whatever the disk holds, as theirs (Emsenhuber and others 2021a, their section 4.5; `seedsOf`).
- They lie even in the logarithm of the distance from the inner edge of the gas ([disk-gas](disk-gas.md)) to 40 AU times the cube root of the star in Suns (Emsenhuber and others 2021a; Burn and others 2021), no two closer than 10 Hill radii of a seed, as their mean spacing of 28 at 100 seeds shows the Hill radius is that of one seed (derived here). A draw too close is drawn again (Burn and others 2021, their section 2.3.4, with 50 seeds round stars of 0.1 to 1 Sun).

## What they share

- One disk of planetesimals, laid as in [cores](cores.md), feeds them all. A core takes from the mean surface of its zone, 5 Hill radii a side, less what every core has taken there; where two zones overlap they are parted at (a₂√M₁ + a₁√M₂)/(√M₁ + √M₂), a₁ and M₁ the inner core's orbit and mass, so no two cores feed at one place (Emsenhuber and others 2021a, their equations 67 and 75 to 78).
- What is left is kept on 512 cells even in the logarithm from half the inner edge to twice the wider of the gas and the planetesimals (chosen for play). A step thins each cell's part in its zone as the zone thins in [cores](cores.md), the faster as neighbours cut it (derived here).
- A core takes its gas from what the disk carries in, 3πνΣ, and those inside see the surface less by the shares taken outside them (derived here), as NGPPS takes a planet's gas out of its disk (Emsenhuber and others 2021a, their equation 56).
- Each core takes its share of the flux of pebbles that reaches it, and inside it the flux is less by that share; inside a core at its isolation mass none passes (Lambrechts and others 2019, their section 2.5; Izidoro and others 2021, their equation 17).

## Moving together

- Each core moves by its own torque until it is caught. Two neighbours whose ratio of periods falls through k:(k−1), k from 2 to 8, are caught when they close in slowly enough: Batygin (2015, his equation 44) asks that (π/2n₂)·|ȧ₁/a₁ − ȧ₂/a₂|·(M/(m₁+m₂))^(4/3)·(k−1)^(−2/9)/(√3|f₁|)^(4/3) be at most 1, n₂ the turn of the outer and f₁ as for moons ([moon-resonances](moon-resonances.md)).
- Then they are caught by his equation 22 with the stretches of cores taken as nil, as the gas keeps embryos round (Ida and others 2013, their section 3.2; chosen for play: the stretches of cores are not followed), and laid at the commensurability itself.
- A caught group moves as one: its periods keep their ratios and the distance of its inner member changes as Σm√a(ȧ/a)/Σm√a over its members, their torques over their momenta (derived), those inside the inner edge feeling none. Its links hold even where its inner and outer parts would move apart, while a resonance holds only as they close (issue #148).
- The gas begins at the inner edge and thins toward it, as in NGPPS (Emsenhuber and others 2021a, their equation 13). A core that reaches it stops and grows no more, as a lone track ends there ([cores](cores.md)); a group may push its inner members inside it until the members still in the gas feel no torque inward. A body pushed inside its star, its radius on its own track ([star-life](star-life.md)), falls into it.
- Neighbours closer than 2√3 mutual Hill radii, ((m₁+m₂)/3M)^(1/3) times their mean distance, merge (Ida and others 2013, their equations 1 and 2), keeping their solids and the momentum of round orbits; the lighter loses its envelope, as in NGPPS (Emsenhuber and others 2021a, their section 5.2.3). The merged core keeps the planetesimals' stretch of the heavier and starts no catch it held.
- Each core takes its own steps by the rules of [cores](cores.md). All meet at most every quarter of the age, twentieth of the time any group takes to move by its distance and quarter of the time any two neighbours take to close their gap (chosen for play), and a cell of dust after the front starts or stops making pebbles. Between meetings the shares of pebbles and the parted zones hold; as the shares change meanwhile, cores take no more pebbles than the front made, each cut by one share (derived here).
- A disk may take 4000 steps a seed (chosen for play); the sheet holds at none those cut there before their gas ends.

## What each is made of

- Each body keeps the solids it took by the heat at which they turned solid (`bandOf`, the heats of [birth-cloud](birth-cloud.md)): planetesimals by the heat at birth where they lay, pebbles by the heat of the place they are taken from, so its water can be read. Gas is kept apart.

## What is left

- A ring of the disk at birth breaks into a fragment where its Toomre parameter, c_s Ω/(πGΣ), is under 1 and it cools in less than 3/Ω, with the opacity of grains of the interstellar medium, 5×10⁻⁵ m²/kg times the heat squared (Kratter and others 2010, their equations 1, 2 and 10); at the least of their heats this holds from 70 AU round a star of 1.5 Suns, as their equation 16 (`fragmentsOf`).
- The fragment's first mass is Σ(2πH)², 13 Jupiters there (their equations 5 and 6); it grows past 13 Jupiters, they show, to a brown dwarf or a star ([companions](companions.md)), which the module does not follow. One fragment is kept for each span of rings that breaks (chosen for play: they give no count).
- What no core took of the planetesimals stays where at least half of what was laid is left (chosen for play), each run of such cells one belt, with its solids by the heat at which they condensed (`beltsOf`).

## How close is close enough

- A factor of two in each bin of the published binning, a slope within the published span (chosen for play, wide until the final calibration, as for the census in [targets](targets.md)); a row is out only beyond it by twice its σ.
- Giants are held to what is observed, by orbit (Fulton and others 2021) and iron (Fischer and Valenti 2005; Johnson and others 2010), NGPPS beside, at 5 billion years after [encounters](encounters.md), with true masses where surveys see the least; NGPPS gives its bodies after 20 million years. The other rows are taken as the gas ends, before the events, which most chains do not survive (Izidoro and others 2017, 2021).
- `pnpm forming` carries 4000 Sun disks with their clouds' metals to 5 billion years into [its sheet](../generated/forming.md), each row `beside`, as no fit is drawn on. Fulton and others (2021, their figures 5 and 2, summed here) count 16.6 giants of 300 to 6000 Earths a hundred stars from 0.03 to 31 AU and 33.5 of 30 to 6000, 14.1 (+2.0/−1.8) between 2 and 8 AU and 8.9 (+3.0/−2.4) between 8 and 32 AU, and a giant of 30 Earths or more inside 20 AU round about 20 percent of Suns. Both sums are held.
- In their bins of 0.63 in ln a from 0.03 AU (their figure 2, read from its lines) they count 2.15, 1.60, 1.54, 2.70, 2.71, 8.83, 6.54, 9.39, 8.39, 4.60 and 4.73 giants of 30 to 6000 Earths a hundred stars and a unit of ln a.
- Their bins from 4.6 to 31 AU are judged as one, as beyond 8.7 AU their error, even of two bins together, reaches past the factor (15.9 to 84.1 percent, the last from nought).
- Stars with a giant inside 2.5 AU moving them over 20 m/s seen edge on, as Johnson and others (2010) count, rise as 10 to a power of the iron; counted so, and as Fischer and Valenti (2005), over 30 m/s within 4 years, they find 1.2 (1.0 to 1.4) and 2.0, with no error: held from 1.2 to 2.0, widened below by the error of the first.
- Giants of 100 to 6000 Earths at 1 to 5 AU number 0.87, 9.12, 2.92, 7.47, 18.2 and 24.9 a hundred stars in bins of 0.15 of iron from −0.5 (Fulton and others 2021, their figure 8). Under −0.05 the three bins are judged as one, theirs weighted by our stars, as under −0.2 our giants are too few.
- NGPPS, beside them, has a giant of 300 Earths round 18.1 percent of Suns with 100 seeds, 1.6 each: 29 a hundred stars, 1.75 times Fulton and others, its giants too close in by its own account (Emsenhuber and others 2021, their table 6 and section 3.11); in its six bins of iron (their figure 26) 0, 0, 7.7, 18.8, 42.5 and 47.6 percent.
- `hot`: stars with 0.1 Jupiters or more under 10 days, 1.2 ± 0.38 percent of FGK dwarfs (Wright and others 2012, their section 4); NGPPS has 0.3 with 100 seeds: above the factor, as inner systems outlive crossings of giants ([encounters](encounters.md), issue #248).
- Bodies of 2 to 10 Earths inside 1 AU: NGPPS has 2.42 a star round 66 percent of stars after its [encounters](encounters.md), 8.4 bodies of an Earth or more a disk that has any.
- Falls into the star are in the sheet, NGPPS 1.9 a system over its encounters (Emsenhuber and others 2021, their section 7.4): outside the factor (issue #236).
- Nearly every system of Izidoro and others (2017) is a chain as the gas ends, as here, and Izidoro and others (2017, 2021) and Lambrechts and others (2019) find most caught pairs at 5:4 and 4:3 and a tenth at most at 2:1; here more are at 2:1, outside the factor (issue #114).
- Lambrechts and others (2019), with no planetesimals, find Mars masses under 110 Earths of pebbles past and super-Earths over 190; here planetesimals feed the inner cores, and the heaviest inner body against the pebbles past 1 AU is held by no sheet or test.
- `pnpm forming --stars` carries 1200 disks (`STAR_DISKS`) round each of ten stars of 0.1 to 2 Suns, each as far through its main sequence as a Sun at 5 billion years (chosen for play), into [its sheet](../generated/forming-stars.md), held to published counts by the star's mass, a row the mean of our stars in its bin (chosen for play). Giants rise more steeply with the star's mass than Johnson and others (2010) find (`johnson-slope`), and are too few round M dwarfs (issue #166), where planets of 3 to 4 Earth radii are missing: not mended.
- Round stars of 0.1, 0.3, 0.5, 0.7 and 1 Sun, NGPPS has a giant over 100 Earths round 0, 0, 2, 9 and 19 percent (Burn and others 2021, table 3); pebble isolation caps bodies under 100 Earths inside 1 AU at 25 Earths times the star to the 4/3 (Liu and others 2019, equation 39), Burn and others (2021, figure 10) 3.2 to 15.1, which the heaviest here pass from 0.3 Suns. Not mended (issue #132).
- No disk of [disk-gas](disk-gas.md) breaks: round stars of 0.1 to 2 Suns its Toomre parameter stays above 2.1 at birth, the heaviest disks being small and warm. Kratter and others (2010) break disks mainly by gas falling in from the cloud, which it lacks at birth: their companions are not made here. Not mended (issue #113).
- Belts, held to no published population, are unchecked.
- Close super-Earths come out icy when seeds start beyond the water line (Izidoro and others 2021); the water of ours, 2 to 30 Earths inside 0.5 AU, is held by no sheet or test.
- Bodies as the gas ends and all that fell, was thrown or is left as planetesimals, pebbles, dust or vapour hold the seeds and dust at birth to a millionth (chosen for play).
- A Sun disk with its gas costs 0.39 s on the mean of 100, 80 times the 5 ms planned.
- With 10 or 20 seeds NGPPS makes giants as often, 19.8 and 19.1 percent (Emsenhuber and others 2021, their table 6); runs with so few seeds here are held by no sheet or test.
