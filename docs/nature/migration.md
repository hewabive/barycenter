# Migration

A core moves through the gas of [cores](cores.md) by the torque the gas lays on it (`torqueOf`), slowed by the gap it opens; cores caught together move as [chains](chains.md) says.
Code: `packages/nature/src/cores.ts` (`coreOf`, `torqueOf`, `TESTED_WARMING`, `CONDUCTION`, `coolingOf`, `LINDBLAD`, `GAP`, `weakenedOf`, `WEAKENING`).
Tests: `packages/nature/test/cores.test.ts`.

## The torque

- The core moves by the torque of Paardekooper and others (2011, their equations 50 to 53), a Lindblad and a corotation part of horseshoe and linear terms, barotropic and entropic, each over γ (their equation 46): 1.4 (Bitsch and others 2015b) where the gas keeps its heat over a turn, 1 where heat diffuses at once. Viscosity saturates both sides, the diffusion of heat the entropic side (their equations 19 and 40 to 42).
- Where the gas warms outward faster than r^(1/5), the steepest of the discs Paardekooper and others tested (their Fig. 4), as it does only within 1.4 times r_in where its fed heat thins (derived here), the Lindblad part takes that slope (`TESTED_WARMING`). Carried further their fit turns it outward for every mass, where Masset and others (2006) find it inward at the edge of a cavity, toward the outer torque alone (their equations 1 to 3), and a jump of heat alone halting migration only where the height rises by half over four heights (their section 5).
- Heat diffuses as radiation, 16γ(γ−1)σT⁴/(3κρ²H²Ω²) (`CONDUCTION`), ρ the midplane gas and κ its opacity as in its heat, of grains (Liu and others 2019) and past them of their evaporation (Bell and Lin 1994), as in NGPPS (Emsenhuber and others 2021a). Paardekooper and others print a quarter of it (their equation 34).
- The orbit changes at twice the torque over the mass, the distance and the turn, the torque in units of (q/h)²Σr⁴Ω², q the mass and h the height in shares of the star and the distance.
- A gap slows it: the corotation part falls as e to the −K/20 and the whole torque by 1 + 0.04 K, K = q²/(h⁵α) (Kanagawa and others 2018, their equation 27, which their section 6 expects to hold where the gas keeps its heat), α the viscosity that moves the gas ([disk-gas](disk-gas.md)), the one α by which they move the gas and open the gap (their section 2 and equation 11), within their runs, 10^-3 to 10^-2 (their Table 1).
- The torque reads the gas beside the gap less what the core takes and what the winds take outside it, Σ_out = (Ṁ_d − Ṁ_w − Ṁ_p)/3πν, Ṁ_d − Ṁ_w the gas that reaches it ([core-gas](core-gas.md)) and Ṁ_p what it takes (Tanaka and others 2020, their equations 7, 8 and 25; Tanigawa and Tanaka 2016, their appendix B).
- Deep in its gap a giant that takes x/(1 + x) of what reaches it so feels Σ_out of 1/(1 + x) of it, a fifth at a Jupiter round a Sun at 5 AU and a height of 0.05 (their equation 26), as Tanigawa and Tanaka (2016, their section 4.3) and Ida and others (2018, their section 3 and the run of their section 4 that takes it) drive it.
- Ṁ_p is the gas the core takes at the time, never less than none.
- The torque goes from the disk's surface to Σ_out by the share of the gap's depth, 0.04 K/(1 + 0.04 K), so a core before its gap keeps its torque, as the surface of the disk is not thinned by the winds before a gap opens ([disk-end](disk-end.md)) (chosen for play). At a Jupiter round a Sun at 5 AU, a height of 0.05 and α of 10^-3 the share is 0.99, and Σ_out read so lies 3 percent above theirs (computed here).
- A stretched orbit feels less of it. With ε the stretch and ê = ε/h, the Lindblad part is taken over [1 + (ê/2.25)^1.2 + (ê/2.84)⁶]/[1 − (ê/2.02)⁴] (Cresswell and Nelson 2008, their equation 13) and the corotation part times exp(−ε/(h/2 + 0.01)) (Fendyke and Nelson 2014, their equations 8 and 10), as Emsenhuber and others (2021a, their equations 84 and 87 to 89) take them both (`WEAKENING`). Orbits carry no tilt in the gas here, so their factors of tilt are 1.
- Emsenhuber and others print 1/2 for the power 1.2, against the work they take it from and Izidoro and others (2017, their equation 8; 2021, their equation A.5), who repeat it.
- The first is a fit to the whole torque on one body of 10 Earths in one disk, h of 0.05, at stretches to 0.3, and turns the torque outward above 2.02 h, as here; the second to bodies of 5 and 10 Earths, h of 0.03 to 0.1, at stretches to 0.3.
- Past 2.02 heights the Lindblad part turns outward and dies away as ê^(−2). It is carried as printed. Only cores in a chain stretch ([chains](chains.md)); one alone in the gas is round.

## How close is close enough

- A factor of two in where a core goes: the torque of Kanagawa and others holds to a factor of 2 to 3 (their Fig. 7).
- The torque holds the runs of Paardekooper and others within 20 percent (their section 5.7) and the peak of their Fig. 5 within 5.
- On the fitted disks of Bitsch and others (2015a; 2015b, their Fig. 1), with their viscosity, cores migrate outward at 2.5 to 7 AU from 4.7 to 39 Earths at half a million years, from 1.3 to 8.7 at a million and 1.2 to 7.9 at two, theirs 4.5 to 36, 1.3 to 9.1 and 1.2 to 8.8. Their zones inside 0.4 AU at birth and 1.5 AU at a million years are missing.
- Liu and others (2019) saturate the torque with their turbulence and give no cooling: their Fig. 2a is met within 5 percent in mass when heat diffuses 9/4 as fast (read from their figure), and with their viscosity and radiative diffusion, as here, their zone needs five times their least mass, 7 to 10 Earths.

## In a made disk

- In the median disk of a Sun no core of 0.1 to 30 Earths migrates outward beyond 0.46 AU from 0.01 to 2 million years: its surface falls as r to the power 1 and more, that of Liu and others as r^(-3/8). Inside, where the gas thins to its edge, some turn outward.
- In the median disk of a Sun at a million years a lone core of up to 4 Earths is held near its inner edge, at 1.2 times r_in, where NGPPS holds up to 8 to 11 (Emsenhuber and others 2021a, their section 5.1.3 and Fig. 10): the gap takes the corotation part as e to the −K/20 (above), and without it a core of up to 16 would be held (computed here). Issue #236.

## Known wrong

- Near the inner edge the torque is used past the masses it was made for. Paardekooper and others (2011) take q under h³, their runs at a tenth of it (q 1.26·10⁻⁵, h 0.05); at the edge h is 0.017, where 1.6 Earths reach it. The gap there is past the runs of Kanagawa and others too, whose h is 0.03 to 0.07 (their Table 1), as the isolation mass of Bitsch and others (2018) is past theirs of the same heights. Issue #236.
