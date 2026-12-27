# Cores in the gas

One core is followed from its seed through its star's gas until the gas ends or it reaches its inner edge (`coreTrackOf`), the rules below joined as by Johansen and others (2019). Made systems read many in one disk ([forming](forming.md)).

How close it comes to published tracks is in [core-checks](core-checks.md).
Code: `packages/nature/src/cores.ts` (`coreOf`, `coreTrackOf`, `mediumOf`, `seedOf`, `isolationOf`, `pebblesTakenOf`, `captureOf`, `collisionOf`, `stirringOf`, `dampingOf`, `swarmAfterOf`, `coldOf`, `coreRadiusOf`), `recycling.ts` (`recycledOf`, `reachesColdOf`), `forming.ts` (`keptIn`).
Tests: `packages/nature/test/cores.test.ts`, `recycling.test.ts`, `forming.test.ts` (the length of a step and one ulp of the star).

## The disk a core sees

- A made disk (`mediumOf`) gives the core the gas, heat and height of [disk-gas](disk-gas.md) where it stands, and how steeply each falls off there, read from the gas as it lies ([disk-1d](disk-1d.md)). Its pressure falls as the surface, half the heat and 3/2 together.
- Pebbles and planetesimals come from the dust that lies there and then, by one story from the first moment to the last gas ([dust](dust.md)).
- Two αs, as Ida and others (2018, their equations 4, 17 and 18) have them. The turbulence of the middle plane, 3·10^-4 (`TURBULENCE`; Pinte and others 2016), stirs pebbles, saturates the corotation torque and opens a core's gap ([migration](migration.md)). The stirring that moves the gas, 2.2·10^-3 (`DRIVE.stirring`; [disk-drive](disk-drive.md)), sets its flow and surface and what reaches a core ([core-gas](core-gas.md)).

## Pebbles

- Pebbles drift in at (2 St v + 3ν/2r)/(1 + St²), St their Stokes number and v the headwind, half the height squared times the pressure's fall and the orbital speed; their surface is the flux over the circle and that speed (Johansen and others 2019, their equations 9 to 14).
- A core takes twice its reach times their surface and the speed they pass at. Its reach is the Hill radius times (St/0.1)^(1/3), the Hill radius above 0.1, and the speed that reach times its turn (Johansen and others 2019, their equation 1; Bitsch and others 2015b, their equation 8).
- A small body is passed at the headwind, once that is the faster, and its reach is less by the root of the two speeds' ratio (Ida and others 2016, their equations 35 to 39, within a tenth). Below St of 4(M/M_star)/η³, η the headwind over the orbital speed, pebbles are carried past before they are turned, and it takes next to none (their equation 38). Bodies under 10^-6 Earths live on planetesimals (tested).
- Pieces of ground planetesimals ([forming](forming.md)) are taken by this law too. Past a Stokes number of 2 none settles (`SETTLED.most`): a piece passes at 3.2 Hill speeds and is caught within 1.7 times the root of capture and Hill radius, unless the headwind carries it past (`PASSED`; Ormel and Kobayashi 2012, their Table 4, with the root their text asks for). The larger rate counts.
- Where pebbles stand higher than the core reaches, the rate is less by π times the reach over 2√(2π) times their height, that of the gas times √(α/St), α the turbulence (Bitsch and others 2015b, their equations 4, 9 and 10).
- In a disk with a gap ([disk-1d](disk-1d.md)) a core takes the pebbles that lie at its place, whichever way they are blown past it, and they are swept from there (`pebblesTakenOf`, `sweeping`), so in a ring it gets no more than lies there and drift and mixing bring back (derived here, as Jiang and Ormel 2023 have it in their section 2.3). Elsewhere it goes by the flux.
- It takes no more than drift past its orbit, a core taking a share of that flux (Izidoro and others 2021, their equation 17). Where the pressure of the gas peaks, at about 1.44 times r_in in Sun disks (derived here), pebbles stop, and the Stokes number of Lambrechts and Johansen, which needs St ≲ 1 and no such peak (their section 2.7), grows without bound: a core there takes all that reaches it.
- It takes no more pebbles at the isolation mass of Bitsch and others (2018, their equations 10 and 11): 25 Earths round a Sun at a height of 0.05, turbulence 10^-3 and the pressure falling as r^-2.5, scaled with the star, as their runs are in its share. Their fit holds for heights 0.03 to 0.07 and turbulence 2·10^-4 to 6·10^-3.
- Of a pebble's ice, the gas that flows through the envelope takes back what sublimates outside the bound atmosphere (Wang and others 2023; `recycledOf`): the rest feeds the core, and this part is vapor of the disk again, booked and taken in no more (`Budget.steamed`). The ice goes at the front where the envelope's adiabat, less the latent heat, reaches its vapor pressure at the disk's ratio of ice to gas (their equations 46, 47 and B1 to B3).
- The bound atmosphere is 0.25 m^-1/2 Bondi radii, m the core's mass in thermal masses (their equation 51), and never more than the Bondi radius, beyond which gas is not bound (chosen for play). The share kept is 1/(1 + (front/atmosphere)^4) (`RECYCLING.width` 0.25; chosen for play): their runs that recycle keep under 0.2 of it and those that hold their vapor most (tested).
- Their runs are 2D, adiabatic, without radiation, which cools the outer envelope and moves the front in (Brouwers and others 2021), without heating by the pebbles and fit at m 0.05 to 0.2. In 3D with cooling the bound core is some 0.5 Bondi radii at m = 0.01 (Kurokawa and Tanigawa 2018). The proto-Earth of Johansen and others (2021) recycles its ice (tested).
- Until the envelope is that hot anywhere above the core, all the ice reaches it, as Johansen and others (2021) have it (`reachesColdOf`): its heat rises inward by the lesser of the adiabat and what radiation asks to carry the heat of the solids the core takes, through gas as opaque as the disk's, which flows through it (derived here). A core fed as their Earth turns at 0.01 Earths for their middle opacity, 0.004 to 0.02 over the three they try, where they find 0.02, and ends at 0.6 Earths with 0.006 of water from pebbles with 0.35 of ice, where they find 0.003 (tested).
- The other ices of a pebble go with its water: they sublimate farther out, so the share kept is the most they can keep (derived here).

## Planetesimals

- A core takes them at its turn times their mean surface in its zone, 5 Hill radii a side, which loses what it takes and throws out (Emsenhuber and others 2021a, their equations 67, 77, 75 and 76) and keeps that loss wherever the core moves (chosen for play), times its Hill radius squared and the chance of collision of Fortier and others (2013, their equations 22 to 28).
- Within a step the zone thins as e^(−kt), k what the core takes and throws out a second for each kilogram the zone holds, read at the middle of the step even where the zone is empty: equation 67 with the surface less by what equations 75 and 76 take (Emsenhuber and others 2021a), the surface even through the zone as the core makes it at once (Fortier and others 2013, their section 2.2). A step so takes the zone of its start times 1 − e^(−kt), never all of it (derived here).
- Their mean squared eccentricity and inclination are followed apart (Fortier and others 2013, their equations 31 to 53), stirred by the core over 10 Hill radii in all (their equation 42), as cores are spaced in Thommes and others (2003), 12.5 in Ormel and Kobayashi (2012), where NGPPS prints 5 a side (Emsenhuber and others 2021a, their equation 26), and by one another, damped by Epstein, Stokes or quadratic drag, molecules 2·10^-19 m² across (Youdin and Lithwick 2007), starting where their own stirring balances the gas, inclination half (their equations 58 and 59).
- The capture radius is where the envelope, radiative at 0.01 cm²/g and lit by what the core takes, is dense enough to stop a planetesimal (Ormel and Kobayashi 2012, their equations 12 to 14 and B16), at most the Hill or Bondi radius, at least the core; where their W passes 0.2, a fifth of the time, it is held by pressure from the Bondi radius, their equation B14 with x₁ = σ₁ = 1 (derived here). The core is of iron 0.3 and rock (Seager and others 2007, their equation 23 and Table 4) where its planetesimals are rocky, with water 0.45 where icy (chosen for play).
- The faster of pebbles and planetesimals feeds the core, not both (chosen for play). As planetesimals thin within a step, the core turns to pebbles when its rate of them falls to that of pebbles (derived here).

## Migration

- The core moves by the torque of [migration](migration.md).

## Gas

- A core takes gas as fast as its envelope cools and contracts, by the fast form fitted to the envelope solved at the detailed level ([envelopes](envelopes.md)). The envelope crosses over when it is as heavy as the core.
- It takes no faster than gas enters past its gap from the disk beside it, and what it takes is gone from that disk ([core-gas](core-gas.md)).

## Steps

- The track takes midpoint steps in time, each at most a quarter of the age, a fifth of the mass, a fifth of the gas and a tenth of the solids together, as gas runs away by itself, and a twentieth of the orbit, and at most 4000 steps (chosen for play). A fall that weakens within a step is taken to weaken evenly with distance, and the step goes the closed way of that (`driftedBy`; derived here): so a body settles where its torque is nought and never leaps over it.
- The gas of a step is solved backward and is the least mass that closes the step (derived here). The rate falls up to the stall and rises beyond it, so heavier masses can close it too and would carry a stalled core to runaway. What a step lacks of closing is least at one mass, and the search goes no further than that.
- The mean squares of the planetesimals' eccentricity and inclination are followed by their equations through the gas (Fortier and others 2013, their equations 31 and 32), as NGPPS follows them (Emsenhuber and others 2021a, their section 3.3.1).
- Each steps in its logarithm by its pull, the stirring over the square less the damping, taken as a straight line in the logarithm about the middle of the step and solved exactly over it (derived here): it reaches the balance of stirring and damping at any length of step, as their stretches reach it (Fortier and others 2013, their section 4.2 and Fig. 3).
- A step moves the logarithm by at most a half unless it lies within that of its balance (chosen for play). They are followed however little the zone holds, as only their own stirring hangs on that (derived here).
- Where the gas has gone, as in the hole the light of the star opens, nothing damps them and the core eats on from planetesimals as wild as they are (Emsenhuber and others 2021a, their section 3.3.2: their planetesimals outlast the gas, and only the damping ends).
- Steps sixteen times shorter move the times of the tracks of Fortier and others and of NGPPS in [core-checks](core-checks.md) by at most 21 percent (measured here).
- Steps eight times shorter move what the lone core of the Sun disk 3802 of [the sheet](../generated/forming.md) eats of planetesimals, its seed laid by luck 1 to 6, by at most 15 percent (tested), a bound inside those 21 percent and the factor 2 of [core-checks](core-checks.md).
- One part in 2^52 of the star's mass changes no body, merger or capture of eight Sun disks of the sheet. It moves masses and orbits by at most a hundred-thousandth (tested), in seven of the eight by under a ten-millionth (computed here), as each step takes its zone in closed form and its envelope to the last few bits, and the gas of the disk is stepped by what leaves it and not by the difference of what lies there ([disk-1d](disk-1d.md)). What is left grows in long-lived chains, as a small move of a distance is a large one of the time to cross, and the steps end at that time.

## Known wrong

- The disk stands still in its steps, so a core can cross the isolation mass in one: its length may decide if pebbles stop.
