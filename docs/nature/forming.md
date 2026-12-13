# Many cores in one disk

All the seeds of one disk grow together through its gas (`formingOf`), each by the rules of [cores](cores.md), on one disk of planetesimals and one flow of pebbles, until the gas ends. It returns the bodies then, each with the solids it took by the heat at which they condensed, the fragments the disk breaks into and the belts no core took. The generator lays every zone round 0.1 to 2 Suns by it alone ([layout](layout.md)).
Code: `packages/nature/src/forming.ts` (`formingOf`), `packages/nature/forming/module.ts`.
Tests: `packages/nature/test/forming.test.ts`; the [sheet](../generated/forming.md).
Its checks against observed planets and NGPPS are in [forming-checks](forming-checks.md).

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
