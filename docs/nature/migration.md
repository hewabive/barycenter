# Migration

A core moves through the gas of [cores](cores.md) by the torque the gas lays on it (`torqueOf`), slowed by the gap it opens; cores caught together move as [chains](chains.md) says.
Code: `packages/nature/src/cores.ts` (`coreOf`, `torqueOf`, `TESTED_WARMING`, `CONDUCTION`, `coolingOf`, `LINDBLAD`, `GAP`, `weakenedOf`, `WEAKENING`).
Tests: `packages/nature/test/cores.test.ts`.

## The torque

- The core moves by the torque of Paardekooper and others (2011, their equations 50 to 53), a Lindblad and a corotation part of horseshoe and linear terms, barotropic and entropic, each over γ (their equation 46): 1.4 (Bitsch and others 2015b) where the gas keeps its heat over a turn, 1 where heat diffuses at once. Viscosity saturates both sides, the diffusion of heat the entropic side (their equations 19 and 40 to 42).
- Where the gas warms outward faster than r^(1/5), the steepest of the discs Paardekooper and others tested (their Fig. 4), as it does only within 1.4 times r_in where its fed heat thins (derived here), the Lindblad part takes that slope (`TESTED_WARMING`). Carried further their fit turns it outward for every mass, where Masset and others (2006) find it inward at the edge of a cavity, toward the outer torque alone (their equations 1 to 3), and a jump of heat alone halting migration only where the height rises by half over four heights (their section 5).
- Heat diffuses as radiation, 16γ(γ−1)σT⁴/(3κρ²H²Ω²) (`CONDUCTION`), ρ the midplane gas and κ its opacity as in its heat, of grains (Liu and others 2019) and past them of their evaporation (Bell and Lin 1994), as in NGPPS (Emsenhuber and others 2021a). Paardekooper and others print a quarter of it (their equation 34).
- The orbit changes at twice the torque over the mass, the distance and the turn, the torque in units of (q/h)²Σr⁴Ω², q the mass and h the height in shares of the star and the distance.
- A gap slows it: the corotation part falls as e to the −K/20 and the whole torque by 1 + 0.04 K, K = q²/(h⁵α) (Kanagawa and others 2018, their equation 27, which their section 6 expects to hold where the gas keeps its heat), α the stirring of the gas ([disk-drive](disk-drive.md)), the one α by which they move the gas and open the gap (their section 2 and equation 11), within their runs, 10^-3 to 10^-2 (their Table 1).
- The torque reads the gas beside the gap with what the core takes gone from it, as the disk lies round a core that drinks from it ([core-gas](core-gas.md)): the Σ_out of Tanaka and others (2020, their equations 7, 8 and 25) and Tanigawa and Tanaka (2016, their appendix B).
- Deep in its gap a giant that takes x/(1 + x) of what reaches it so feels Σ_out of 1/(1 + x) of it, a fifth at a Jupiter round a Sun at 5 AU and a height of 0.05 (their equation 26), as Tanigawa and Tanaka (2016, their section 4.3) and Ida and others (2018, their section 3 and the run of their section 4 that takes it) drive it.
- In a medium of a fixed surface, as in tests, Σ_out is that surface less 0.04 K/(1 + 0.04 K) of the share the core takes of the gas that reaches it (chosen for play).
- A stretched orbit feels less of it. With ε the stretch and ê = ε/h, the Lindblad part is taken over [1 + (ê/2.25)^1.2 + (ê/2.84)⁶]/[1 − (ê/2.02)⁴] (Cresswell and Nelson 2008, their equation 13) and the corotation part times exp(−ε/(h/2 + 0.01)) (Fendyke and Nelson 2014, their equations 8 and 10), as Emsenhuber and others (2021a, their equations 84 and 87 to 89) take them both (`WEAKENING`). Orbits carry no tilt in the gas here, so their factors of tilt are 1.
- Emsenhuber and others print 1/2 for the power 1.2, against the work they take it from and Izidoro and others (2017, their equation 8; 2021, their equation A.5), who repeat it.
- The first is a fit to the whole torque on one body of 10 Earths in one disk, h of 0.05, at stretches to 0.3, and turns the torque outward above 2.02 h, as here; the second to bodies of 5 and 10 Earths, h of 0.03 to 0.1, at stretches to 0.3.
- Past 2.02 heights the Lindblad part turns outward and dies away as ê^(−2). It is carried as printed. Only cores in a chain stretch ([chains](chains.md)); one alone in the gas is round. One that reaches over an edge of the gas is pushed out besides ([chains-edge](chains-edge.md)).

## How close is close enough

- A factor of two in where a core goes: the torque of Kanagawa and others holds to a factor of 2 to 3 (their Fig. 7).
- The torque holds the runs of Paardekooper and others within 20 percent (their section 5.7) and the peak of their Fig. 5 within 5.
- On the fitted disks of Bitsch and others (2015a; 2015b, their Fig. 1), with their viscosity, cores migrate outward at 2.5 to 7 AU from 4.7 to 39 Earths at half a million years, from 1.3 to 8.7 at a million and 1.2 to 7.9 at two, theirs 4.5 to 36, 1.3 to 9.1 and 1.2 to 8.8. Their zones inside 0.4 AU at birth and 1.5 AU at a million years are missing.
- Liu and others (2019) saturate the torque with their turbulence and give no cooling: their Fig. 2a is met within 5 percent in mass when heat diffuses 9/4 as fast (read from their figure), and with their viscosity and radiative diffusion, as here, their zone needs five times their least mass, 7 to 10 Earths.

## In a made disk

- Where its fall warms the gas and grains hold the heat in, its heat falls steeply outward and cores move outward. In the median disk of a Sun those of 21 to 30 Earths do from 2.3 to 4 AU at 0.3 million years, while its cloud still falls. Later only light warms it ([disk-heat](disk-heat.md)), and past 0.1 AU every core falls in (computed here). The disks of Liu and others and of Bitsch and others above keep such a zone, as the friction of their gas warms their middle.
- In the median disk of a Sun at a million years a lone core of up to 2.4 Earths is held at its inner edge, where NGPPS holds up to 8 to 11 (Emsenhuber and others 2021a, their section 5.1.3 and Fig. 10): the gap takes the corotation part as e to the −K/20 (above), and without it a core of up to 11 would be held (computed here, 40 clouds). Issue #236.
