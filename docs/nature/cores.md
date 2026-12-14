# Cores in the gas

One core is followed from its seed through its star's gas until the gas ends or it reaches its inner edge (`coreTrackOf`), the rules below joined as by Johansen and others (2019). Made systems read many in one disk ([forming](forming.md)).

Parts: how close the track comes to published tracks and to made disks in [core-checks](core-checks.md).
Code: `packages/nature/src/cores.ts` (`coreOf`, `coreTrackOf`, `mediumOf`, `seedOf`, `laidRadiusOf`, `condensedOf`, `isolationOf`, `captureOf`, `collisionOf`, `stirringOf`, `dampingOf`, `swarmAfterOf`, `coldOf`, `coreRadiusOf`), `nebula.ts` (`bornWithinOf`), `solids.ts` (`solidsOf`).
Tests: `packages/nature/test/cores.test.ts`, `forming.test.ts` (the length of a step and one ulp of the star).

## The disk a core sees

- A made disk (`mediumOf`) gives the core the gas, heat and height of [disk-gas](disk-gas.md). Its surface falls as r to the power 1 + r/R − √(r_in/r)/(2(1 − √(r_in/r))), R its radius stretched by its age and r_in its inner edge, where it thins to nought, its heat as r^(-9/8) where its gas warms it and r^(-3/7) where its star does (Liu and others 2019), r^(-15/61) where its grains evaporate (Bell and Lin 1994), less near r_in, its pressure as the surface, half the heat and 3/2.
- Pebbles grow from the dust at a front moving out as the age to the 2/3 and carry in the dust it sweeps up (Lambrechts and Johansen 2014, their equations 10 and 11), at their efficiency of 0.05, their 0.5 over 10, from the disk as it lay at birth (Shibata and Helled 2025, their equation 17 and appendix A), from the dust planetesimals leave.
- The dust is the share of the cloud solid at the heat of the front (`solidsOf`) less what planetesimals hold there, the front first placed where it would stand with all ices frozen (chosen for play). Inside the front the flux is less by what is vapour at the heat of the core (chosen for play); outside it, none.
- Their Stokes number is that of pebbles whose drift sets their surface (Lambrechts and Johansen 2014, their equations 20 and 24, efficiency 0.5).
- Planetesimals of 300 m lie from birth as NGPPS lays them (Emsenhuber and others 2021a, their equation 40 and Table 1): their surface falls as r^(-3/2) e^(-(2r/R)²) (1 − √(r_in/r)), r_in the inner edge of the gas ([disk-gas](disk-gas.md)), as their Fig. 4 and 348 Earths show, not their equation (derived). R is 10 AU times the gas over 0.002 Suns to the 1/1.6 at any star (`laidRadiusOf`; Emsenhuber and others 2021, their equation 1, from Andrews and others 2010; Burn and others 2021).
- They hold the cloud's dust share of the gas times NGPPS's share solid at the heat of birth (`condensedOf`; Emsenhuber and others 2021a, read here from their Figs. 3 and 4), 0.373 where the cloud's dust is not vapour, then 0.404, 0.725, 0.80, 0.818, 0.937, 0.984 and 1 below 670, 159, 133, 92, 79, 28 and 21 K; 3.2 g/cm³ where the cloud's water is vapour, 1 where ice. Pebbles leaving do not thin them. Sun disks lay 278 Earths on the mean logarithm, 0.28 dex, NGPPS 108 and 0.40 (Emsenhuber and others 2021, their Fig. 4), whose gas is born lighter than that of [disk-gas](disk-gas.md).
- Round a centre with a companion they lie only inside the cut of its gas, the same shape holding the same shares of the gas inside it (`bornWithinOf`; derived here).
- Planetesimals and pebbles share one dust, on 1024 cells even in the logarithm from the inner edge to 40 radii of the gas (`DUST_GRID`; chosen for play). Planetesimals take the dust where they lie, what they hold beyond it from the nearest dust outward, as solids drift in and the front moves out, and any rest from the nearest inward (derived here). Laid whole at birth as NGPPS lays them, they leave pebbles only the dust beyond them (derived here); planetesimals that form from the flux of pebbles are not made.
- A disk whose inner edge a companion sets beyond 40 radii of its gas holds no dust on these cells and makes no pebbles (derived here).
- So planetesimals and gas have two radii. Gas is seen 2.5 times as wide as dust in Lupus on the median, 1.5 to 8, by 68 percent of light (Sanchis and others 2021), up to 4 by the depth of the gas alone (Trapman and others 2019); here the two are drawn apart: the radius planetesimals are laid at is 10 times that of the gas at birth on the median (computed here), so they take the dust the front of pebbles would sweep while the gas still holds it, and the middle draw of a Sun's disk passes 10^-27 Earths of pebbles a year at 10 AU at a million years. Not mended (issue #131).
- The turbulence that stirs pebbles is 3·10^-4 (`TURBULENCE`; Pinte and others 2016). The viscosity that moves the gas, saturates the torque and opens a core's gap is 4.3·10^-3 (`VISCOSITY`; [disk-gas](disk-gas.md)), one α as in Kanagawa and others (2018), Tanigawa and Tanaka (2016) and NGPPS (Emsenhuber and others 2021a, their section 5.1.1).

## Pebbles

- Pebbles drift in at (2 St v + 3ν/2r)/(1 + St²), St their Stokes number and v the headwind, half the height squared times the pressure's fall and the orbital speed; their surface is the flux over the circle and that speed (Johansen and others 2019, their equations 9 to 14).
- A core takes them at twice the square of its reach times its turn and their surface, its reach the Hill radius times (St/0.1)^(1/3), the Hill radius above 0.1 (their equation 1; Bitsch and others 2015b, their equation 8).
- Where pebbles stand higher than the core reaches, the rate is less by π times the reach over 2√(2π) times their height, that of the gas times √(α/St), α the turbulence (Bitsch and others 2015b, their equations 4, 9 and 10).
- It takes no more than drift past its orbit, a core taking a share of that flux (Izidoro and others 2021, their equation 17). Where the pressure of the gas peaks, at about 1.44 times r_in in Sun disks (derived here), pebbles stop, and the Stokes number of Lambrechts and Johansen, which needs St ≲ 1 and no such peak (their section 2.7), grows without bound: a core there takes all that reaches it.
- It takes no more pebbles at the isolation mass of Bitsch and others (2018, their equations 10 and 11): 25 Earths round a Sun at a height of 0.05, turbulence 10^-3 and the pressure falling as r^-2.5, scaled with the star, as their runs are in its share. Their fit holds for heights 0.03 to 0.07 and turbulence 2·10^-4 to 6·10^-3.

## Planetesimals

- A core takes them at its turn times their mean surface in its zone, 5 Hill radii a side, which loses what it takes and throws out (Emsenhuber and others 2021a, their equations 67, 77, 75 and 76) and keeps that loss wherever the core moves (chosen for play), times its Hill radius squared and the chance of collision of Fortier and others (2013, their equations 22 to 28).
- Within a step the zone thins as e^(−kt), k what the core takes and throws out a second for each kilogram the zone holds, read at the middle of the step even where the zone is empty: equation 67 with the surface less by what equations 75 and 76 take (Emsenhuber and others 2021a), the surface even through the zone as the core makes it at once (Fortier and others 2013, their section 2.2). A step so takes the zone of its start times 1 − e^(−kt), never all of it (derived here).
- Their mean squared eccentricity and inclination are followed apart (Fortier and others 2013, their equations 31 to 53), stirred by the core over 10 Hill radii in all (their equation 42), as cores are spaced in Thommes and others (2003), 12.5 in Ormel and Kobayashi (2012), where NGPPS prints 5 a side (Emsenhuber and others 2021a, their equation 26), and by one another, damped by Epstein, Stokes or quadratic drag, molecules 2·10^-19 m² across (Youdin and Lithwick 2007), starting where their own stirring balances the gas, inclination half (their equations 58 and 59).
- The capture radius is where the envelope, radiative at 0.01 cm²/g and lit by what the core takes, is dense enough to stop a planetesimal (Ormel and Kobayashi 2012, their equations 12 to 14 and B16), at most the Hill or Bondi radius, at least the core; where their W passes 0.2, a fifth of the time, it is held by pressure from the Bondi radius, their equation B14 with x₁ = σ₁ = 1 (derived here). The core is of iron 0.3 and rock (Seager and others 2007, their equation 23 and Table 4) where its planetesimals are rocky, with water 0.45 where icy (chosen for play).
- The faster of pebbles and planetesimals feeds the core, not both (chosen for play). As planetesimals thin within a step, the core turns to pebbles when its rate of them falls to that of pebbles (derived here). Seeds of 0.01 Earths start at birth (`seedOf`), as the embryos of NGPPS (Emsenhuber and others 2021a, their Table 1).

## Migration

- The core moves by the torque of [migration](migration.md).

## Gas

- A core takes gas as fast as its envelope cools and contracts, by the fast form fitted to the envelope solved at the detailed level ([envelopes](envelopes.md)). The envelope crosses over when it is as heavy as the core.
- It takes no more than enters its Hill sphere, 0.29 Σr²Ωq^(4/3)/h², less by 1 + 0.034 K in its gap ([migration](migration.md)) (Tanigawa and Tanaka 2016, their equations 8 and 9), nor more than the disk carries in, 3πνΣ (their equation 5 without its fall toward the disk's edge; chosen for play), up to twice theirs at 15 to 20 AU before 2 Myr (computed here; issue #354).

## Steps

- The track takes midpoint steps in time, each at most a quarter of the age, a fifth of the mass and a twentieth of the orbit, and at most 4000 steps (chosen for play).
- The mean squares of the planetesimals' eccentricity and inclination are followed by their equations through the gas (Fortier and others 2013, their equations 31 and 32), as NGPPS follows them (Emsenhuber and others 2021a, their section 3.3.1).
- Each steps in its logarithm by its pull, the stirring over the square less the damping, taken as a straight line in the logarithm about the middle of the step and solved exactly over it (derived here): it reaches the balance of stirring and damping at any length of step, as their stretches reach it (Fortier and others 2013, their section 4.2 and Fig. 3).
- A step moves the logarithm by at most a half unless it lies within that of its balance; where the middle of a step lies in no gas, the step takes the pull and the k of its start (chosen for play). They are followed wherever gas damps them, however little the zone holds, as only their own stirring hangs on that (derived here).
- Steps sixteen times shorter move the times of the tracks of Fortier and others and of NGPPS in [core-checks](core-checks.md) by at most 21 percent (measured here).
- Steps eight times shorter move what the lone core of the Sun disk 3800 of [the sheet](../generated/forming.md) eats of planetesimals, its seed laid by luck 1 to 6, by at most 15 percent (tested), a bound inside those 21 percent and the factor 2 of [core-checks](core-checks.md).
- One part in 2^52 of the star's mass changes no body, merger or capture of the Sun disks 3624, 3800, 1500 and 650 of the sheet and moves their masses and orbits by at most a millionth (tested), as each step takes its zone in closed form and its envelope to the last few bits.

## Known wrong

- The gas a giant takes hangs on the step: the lone core of Sun disk 3800 of the forming sheet, its seed laid by luck 6, stops at the inner edge of the gas with 45 Earths of gas at the usual step and 13 at an eighth of it, as where it stands within the last hundredths of an AU, and when it gets there, set how fast it takes gas; that of Sun disk 2000, luck 2, ends at 0.48 AU with 136 and 66, by no cause yet found (computed here). Issue #354.
- The fast envelope misses its reference before the crossover in 8 of 32 tested cores inside 1 AU, and past it runs to the cap where its reference steps on, making giants of thousands of Earths close in (issue #399; [envelopes](envelopes.md)).
