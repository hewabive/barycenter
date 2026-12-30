# Many cores in one disk

All the seeds of one disk grow together through its gas (`formingOf`), each by the rules of [cores](cores.md), on one disk of planetesimals and one flow of pebbles, until the gas ends. It returns the bodies and the belts no core took. The generator lays every zone round 0.1 Suns or more whose heaviest star is of up to 5 by it alone ([layout](layout.md)).
Code: `packages/nature/src/forming.ts` (`formingOf`), `swarm.ts` (`swarmOf`), `cores.ts` (`grindOf`, `pieceOf`, `strengthOf`), `packages/nature/forming/module.ts`.
Tests: `packages/nature/test/forming.test.ts`, `seeds.test.ts`, `grinding.test.ts`, `layouts.test.ts`; the [sheet](../generated/forming.md).
Its checks against observed planets and NGPPS are in [forming-checks](forming-checks.md), others in [core-checks](core-checks.md).

## Seeds

- A seed is the heaviest planetesimal of its ring, 5 Hill radii of an embryo either side of its place, so that neighbouring rings touch (derived here), and its solids come out of that ring. So bodies grow from the planetesimals of [dust](dust.md) alone.
- Of the T that lies in a ring, 0.4 (T/m₁) x^-0.6 exp(−x^0.4) bodies are heavier than x times the mass m₁ of a clump ([ring-planetesimals](ring-planetesimals.md)): the tapered law of Schäfer and others (2017, their section 4.2) with the slopes Lorek and Johansen (2022, their equations 16 and 17) give it, m₁ where it tapers, taken down to no least mass (derived here). The heaviest is the x at which that number is −ln u, u drawn once for each ring (`heaviestOf`; derived here; tested), and never over T.
- A core eats light and heavy alike, so what it leaves keeps that law, and a ring it has emptied bears none (derived here; tested).
- How heavy the heaviest is hangs on that law, taken as published and not for what it leaves. Where T is 100 m₁ the middle one is 11 m₁, 4 with the taper of Abod and others (2019) and 54 if it grows with its ring as with the boxes of Schäfer and others; rock within 129 days is then 6.5, 7.1 and 11.2 Earths a star, each ± 0.6 to 1.1 (100 disks, computed here).
- The seed is that body at every hour: when what lies there, with the seed as it was born, makes a heavier one than it has grown to, that one is the seed, where the old one stood (chosen for play), and its record begins. The old one lies down among the planetesimals with its ice and its hours, while it stands in that ring (`outgrow`, `layBack`; derived here; tested).
- Planetesimals are born calm: their mean eccentricity is half of η, by which the gas lags the orbit, and their inclination half of that, as the filament they fall out of is some η of its orbit wide (Lorek and Johansen 2022, their section 3.2), and at least 10^-5 where η is nought, as 10^-6 and 10^-5 gave Liu and others (2019b) the same (`bornStretchOf`).
- Those made in the zone of a core lie with the ones it has stirred, at the mean of the squares by mass (derived here; tested). Where the gas has gone they are as calm as those last born there (chosen for play).
- A body under 0.01 Earths, the mass NGPPS gives its embryos (Emsenhuber and others 2021a, their Table 1), is still one of the planetesimals: striking a larger one it is eaten, and after the gas it eats on ([feeding](feeding.md)). Its record runs from its seed all the same ([gathering](gathering.md)).
- Places lie even in the logarithm of the distance from the inner edge of the gas ([disk-gas](disk-gas.md)) to 40 AU times the cube root of the star in Suns (Emsenhuber and others 2021a; Burn and others 2021), no two closer than 10 Hill radii of an embryo, until a hundred draws in a row find no room. They so stand 15 apart on the mean, as embryos are born in the runs of Voelkel and others (2021).
- That makes about 200 round a Sun and 120 round a fifth of one. NGPPS gives every disk 100, 28 apart (Emsenhuber and others 2021a, their section 4.5).
- A disk whose gas begins past that reach, as round a wide pair ([layout](layout.md)), has no seeds (derived here).

## What they share

- One disk of planetesimals, filled as [dust](dust.md) makes them, feeds them all. A core takes from the mean surface of its zone, 5 Hill radii a side, less what every core has taken there; where two zones overlap they are parted at (a₂√M₁ + a₁√M₂)/(√M₁ + √M₂), a₁ and M₁ the inner core's orbit and mass, so no two cores feed at one place (Emsenhuber and others 2021a, their equations 67 and 75 to 78).
- What is left is kept on 512 cells even in the logarithm from half the inner edge to the last cell of the dust (chosen for play). A step thins each cell's part in its zone as the zone thins in [cores](cores.md), the faster as neighbours cut it (derived here).
- One disk of gas, walked with the cores drinking from it ([core-gas](core-gas.md)). What the bodies hold, with what was lost in mergers and falls, is what it gave, to 10^-12 of it (`drunk`, `shed`; `forming.test.ts`). A giant of a Jupiter or less so starves those inside it, and one of several Jupiters lets most of the gas pass on to them (Tanaka and others 2020, their section 5).
- Each core takes its share of the flux of pebbles that reaches it, and inside it the flux is less by that share; inside a core at its isolation mass none passes (Lambrechts and others 2019, their section 2.5; Izidoro and others 2021, their equation 17).

## Whole bodies and pieces

- Stirred by a core, planetesimals break one another. So every cell holds two kinds, as in Kaufmann and Alibert (2023): whole ones, of the mass they were born with ([dust](dust.md)), and the pieces of the broken.
- Whole ones lose mass as the cascade of Kobayashi and others (2011, their equations 18 to 20) takes it, at the speeds the cores stir them to (`grindOf`). Their equation 19 is taken with the factor 1.1 ρ^(-2/3) of the text below it, which the units ask for.
- They are as strong as the ice of Kobayashi and others (2011, their equation 5 and section 4) or the basalt of Guilera and others (2014), both after Benz and Asphaug (1999, not read), and are held by their own weight besides (`STRENGTH`). They change from one to the other at once, at the density half way between rock and ice (chosen for play).
- The cascade ends at the pieces that the gas calms so far that they break no more (their equations 26 to 29, C_L 0.5; `pieceOf`), some 0.2 to 7 m in radius in made disks (computed here). All pieces of a place have that one size.
- Pieces drift inward each time the cores meet (`stream`). Each core takes its share of those that pass, as it takes pebbles ([cores](cores.md)). A core that turns pebbles back holds the pieces outside it too, and what passes every core gathers where the pressure of the gas peaks by its inner edge, or falls into the star where it does not (derived here). Their ice goes where the disk is too warm for it.
- What is ground is what cores caught, what fell into the star, what went as vapour and what lies there as the gas ends (`Pieces`), to 10^-9 of it (tested). The last, 0.2 to 0.5 Earths a disk on the mean of 96 round each of 0.2 to 2 Suns (computed here), feeds nothing (chosen for play).
- After the gas whole ones grind on, and their pieces are lost, as nothing brings them in ([feeding](feeding.md); derived here).

## Moving together

- Each core moves by its own torque until it is caught in a resonance with a neighbour. Cores caught together move as one chain, whose links let go when drawn apart or swung wide, and bodies without gas cross and merge: [chains](chains.md).
- The gas begins at the inner edge and thins toward it, as in NGPPS (Emsenhuber and others 2021a, their equation 13). A core stops and grows no more where the gas it drinks from, half a Hill radius inward ([core-gas](core-gas.md)), reaches that edge (derived here); a group may push its inner members inside it until the members still in the gas feel no torque inward. A body pushed inside its star, its radius on its own track ([star-life](star-life.md)), falls into it.
- Neighbours closer than 2√3 mutual Hill radii, ((m₁+m₂)/3M)^(1/3) times their mean distance, merge (Ida and others 2013, their equations 1 and 2), keeping their solids and the momentum of round orbits; the lighter loses its envelope, as in NGPPS (Emsenhuber and others 2021a, their section 5.2.3). The merged core keeps the planetesimals' stretch of the heavier and starts no catch it held.
- Each core steps by the rules of [cores](cores.md). All meet at most every quarter of the age, twentieth of the time any group takes to move by its distance and quarter of the time any two neighbours take to close their gap (chosen for play), the disk at most the time its gas would last at its loss in the turn before (derived here), a fiftieth of the age for the dust to follow what cores take (chosen for play), nor later than a link lets go or two bodies cross ([chains](chains.md)).
- They meet no later than a core would eat a tenth of its own mass and 10^-4 Earths at its pace (`SYNC`). The 10^-4 keeps seeds newly born from shortening the steps of all. Half of it changes 1, 3 and 22 in a hundred of the bodies over 0.01 Earths by more than a tenth, where a hundredth of the age for the dust in place of the fiftieth changes 26, 22 and 31 (16 disks each round 1, 0.5 and 0.2 Suns, computed here).
- A turn that would not go on, as when two bodies stand in the wrong order, stops the disk with an error that names the hour and the two (`stuckAt`; tested).
- Between meetings the shares of pebbles, the parted zones and what the cores have left of the gas hold; as the shares change meanwhile, cores take no more pebbles than the dust gives, the outer ones first (derived here).
- A disk may take 4000 steps a seed (chosen for play); the sheet holds at none those cut there before their gas ends.

## What each is made of

- Each body keeps the solids it took by the heat at which they turned solid (`bandOf`, the heats of [birth-cloud](birth-cloud.md)): planetesimals by the heat of the dust they were made from, pebbles by the heat of the place they are taken from, so its water can be read. Gas is kept apart.

## What is left

- The bodies eat on after the gas ([feeding](feeding.md)), and the belts are those left at the prime.
- What no core took of the planetesimals stays where at least half of what was laid is left (chosen for play), each run of such cells one belt, with its solids by the heat at which they condensed (`beltsOf`).

## Known wrong

- Too much stands too near the star. Round a Sun planets under 30 Earths hold 10.3 Earths a star within 129 days and 5.0 within 10 at the age of their stars, after their chains have broken; as the gas ends they hold 14.5 and 6.5 (300 disks, computed here). Those counted, of 0.5 to 6 Earth radii, hold 4.6 and 0.5 (3.5 to 5.8 and 0.4 to 0.7 by the error of their number; computed here from Mulders and others 2018, their table 1, with the masses of Chen and Kipping 2017). Lighter seeds leave as much (above): what else keeps it there is open.
- Far giants are too many, and rings make them. Of 185 Suns with a gap 65 end with a giant of 100 Earths past 4.6 AU, of 115 without none. A hundred Suns have 3, 22 and 7 of 30 to 6000 Earths from 1.3 to 4.6, 4.6 to 16 and 16 to 31 AU (300 disks, computed here), where Fulton and others (2021, their figure 2, summed here) count 10, 8 and 3.
- The inner edge of the gas stays where the day of the star at a million years puts it ([disk-gas](disk-gas.md)), so before that it can lie inside a star still swollen.
- The law of grinding wears bodies too fast. It is for blows far over their strength, v²/2Q ≫ 1, and leaves out that they join (Kobayashi and others 2010, their appendix B). At 0.5 to 1.5 AU round a Sun v²/2Q is 0.03 (48 disks, computed here). There their whole equation 30, solved in one ring, grinds under 0.01 of a tail of sizes and joins the rest, while the law grinds 0.9 (computed here). It was run at 1 AU only beside cores of up to 0.1 Earths (their figure 8).
