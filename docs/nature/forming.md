# Many cores in one disk

All the seeds of one disk grow together through its gas (`formingOf`), each by the rules of [cores](cores.md), on one disk of planetesimals and one flow of pebbles, until the gas ends. It returns the bodies then, each with the solids it took by the heat at which they condensed, the fragments the disk breaks into and the belts no core took. The generator lays every zone round 0.1 Suns or more whose heaviest star is of up to 5 by it alone ([layout](layout.md)).
Code: `packages/nature/src/forming.ts` (`formingOf`), `packages/nature/forming/module.ts`.
Tests: `packages/nature/test/forming.test.ts`; the [sheet](../generated/forming.md).
Its checks against observed planets and NGPPS are in [forming-checks](forming-checks.md).

## Seeds

- A disk of a Sun has 100 seeds of 0.01 Earths at birth, as the nominal population of NGPPS (Emsenhuber and others 2021), the number fixed whatever the disk holds, as theirs (Emsenhuber and others 2021a, their section 4.5; `seedsOf`).
- They lie even in the logarithm of the distance from the inner edge of the gas ([disk-gas](disk-gas.md)) to 40 AU times the cube root of the star in Suns (Emsenhuber and others 2021a; Burn and others 2021), no two closer than 10 Hill radii of a seed, as their mean spacing of 28 at 100 seeds shows the Hill radius is that of one seed (derived here). A draw too close is drawn again (Burn and others 2021, their section 2.3.4, with 50 seeds round stars of 0.1 to 1 Sun).
- A disk whose gas begins past that reach, as round a wide pair ([layout](layout.md)), has no seeds and makes no planets (derived here).

## What they share

- One disk of planetesimals, laid as in [cores](cores.md), feeds them all. A core takes from the mean surface of its zone, 5 Hill radii a side, less what every core has taken there; where two zones overlap they are parted at (a₂√M₁ + a₁√M₂)/(√M₁ + √M₂), a₁ and M₁ the inner core's orbit and mass, so no two cores feed at one place (Emsenhuber and others 2021a, their equations 67 and 75 to 78).
- What is left is kept on 512 cells even in the logarithm from half the inner edge to twice the wider of the gas and the planetesimals (chosen for play). A step thins each cell's part in its zone as the zone thins in [cores](cores.md), the faster as neighbours cut it (derived here).
- A core takes its share of the gas that reaches it, what the disk carries in, thinned by the winds outside it ([core-gas](core-gas.md)), and those inside see the surface less by the shares taken outside them (derived here), as NGPPS takes a planet's gas out of its disk (Emsenhuber and others 2021a, their equation 56). A giant of a Jupiter or less so starves those inside it, and one of several Jupiters lets most of the gas pass on to them (Tanaka and others 2020, their section 5).
- Each core takes its share of the flux of pebbles that reaches it, and inside it the flux is less by that share; inside a core at its isolation mass none passes (Lambrechts and others 2019, their section 2.5; Izidoro and others 2021, their equation 17).

## Moving together

- Each core moves by its own torque until it is caught in a resonance with a neighbour. Cores caught together move as one chain, whose links let go when drawn apart or swung wide, and bodies without gas cross and merge: [chains](chains.md).
- The gas begins at the inner edge and thins toward it, as in NGPPS (Emsenhuber and others 2021a, their equation 13). A core that reaches it stops and grows no more, as a lone track ends there ([cores](cores.md)); a group may push its inner members inside it until the members still in the gas feel no torque inward. A body pushed inside its star, its radius on its own track ([star-life](star-life.md)), falls into it.
- Neighbours closer than 2√3 mutual Hill radii, ((m₁+m₂)/3M)^(1/3) times their mean distance, merge (Ida and others 2013, their equations 1 and 2), keeping their solids and the momentum of round orbits; the lighter loses its envelope, as in NGPPS (Emsenhuber and others 2021a, their section 5.2.3). The merged core keeps the planetesimals' stretch of the heavier and starts no catch it held.
- Each core takes its own steps by the rules of [cores](cores.md). All meet at most every quarter of the age, twentieth of the time any group takes to move by its distance and quarter of the time any two neighbours take to close their gap (chosen for play), and a cell of dust after the front starts or stops making pebbles, nor later than a link lets go or two bodies cross ([chains](chains.md)). Between meetings the shares of pebbles and the parted zones hold; as the shares change meanwhile, cores take no more pebbles than the front made, each cut by one share (derived here).
- A disk may take 4000 steps a seed (chosen for play); the sheet holds at none those cut there before their gas ends.

## What each is made of

- Each body keeps the solids it took by the heat at which they turned solid (`bandOf`, the heats of [birth-cloud](birth-cloud.md)): planetesimals by the heat at birth where they lay, pebbles by the heat of the place they are taken from, so its water can be read. Gas is kept apart.

## What is left

- A ring of the disk as drawn at birth, before it is laid at the bound of its stability ([disk-birth](disk-birth.md)), breaks into a fragment where its Toomre parameter, c_s Ω/(πGΣ), is under 1 and it cools in less than 3/Ω, with the opacity of grains of the interstellar medium, 5×10⁻⁵ m²/kg times the heat squared (Kratter and others 2010, their equations 1, 2 and 10); at the least of their heats this holds from 70 AU round a star of 1.5 Suns, as their equation 16 (`fragmentsOf`).
- The fragment's first mass is Σ(2πH)², 13 Jupiters there (their equations 5 and 6); it grows past 13 Jupiters, they show, to a brown dwarf or a star ([companions](companions.md)), which the module does not follow. One fragment is kept for each span of rings that breaks (chosen for play: they give no count).
- What no core took of the planetesimals stays where at least half of what was laid is left (chosen for play), each run of such cells one belt, with its solids by the heat at which they condensed (`beltsOf`).

## Known wrong

- The closed form of the disk holds no gas inside its gap once that opens, nor past the edge its cluster sets ([disk-end](disk-end.md)), so a core there takes no gas and feels no torque until the disk ends, where the gas inside a gap would drain over a while. At 1 AU that is the last 17, 16, 14 and 8 percent of the life of the disk at the middle round 0.1, 0.3, 1 and 2 Suns; at 20 AU, up to half of its life in 13 to 45 disks of 60 (computed here).
- That stretch is the disk clearing from inside, its last stage in [disk-end](disk-end.md): its winds open the gap, then take what lies outside it until the gas is gone.
- Seeds stand inside a star still swollen as its gas ends, since the inner edge of the gas is drawn from the star's turn alone: as the gas ends round 0.1 Suns at 0.050 million years, the star 0.0109 AU in radius and the edge 0.0079 AU, four seeds of 0.01 Earths lie in it (computed here).
