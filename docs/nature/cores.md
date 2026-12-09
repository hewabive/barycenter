# Cores in the gas

One core is followed from its seed through its star's gas until the gas ends or it reaches its inner edge (`coreTrackOf`), the rules below joined as by Johansen and others (2019). No made system reads it yet.

## The disk a core sees

- A made disk (`mediumOf`) gives the core the gas, heat and height of [young-disks](young-disks.md). Its surface falls as r to the power 1 + r/R − √(r_in/r)/(2(1 − √(r_in/r))), R its radius stretched by its age and r_in its inner edge, where it thins to nought, its heat as r^(-9/8) where its gas warms it and r^(-3/7) where its star does (Liu and others 2019), r^(-15/61) where its grains evaporate (Bell and Lin 1994), less near r_in, its pressure as the surface, half the heat and 3/2.
- Pebbles grow from the dust at a front moving out as the age to the 2/3 and carry in the dust it sweeps up (Lambrechts and Johansen 2014, their equations 10 and 11), at their efficiency of 0.05, their 0.5 over 10, from the disk as it lay at birth (Shibata and Helled 2025, their equation 17 and appendix A), from the dust planetesimals leave.
- The dust is the share of the cloud solid at the heat of the front (`solidsOf`) less what planetesimals hold there, the front first placed where it would stand with all ices frozen (chosen for play). Inside the front the flux is less by what is vapour at the heat of the core (chosen for play); outside it, none.
- Their Stokes number is that of pebbles whose drift sets their surface (Lambrechts and Johansen 2014, their equations 20 and 24, efficiency 0.5).
- Planetesimals of 300 m lie from birth as NGPPS lays them (Emsenhuber and others 2021a, their equation 40 and Table 1): their surface falls as r^(-3/2) e^(-(2r/R)²) (1 − √(r_in/r)), r_in the inner edge of the gas ([young-disks](young-disks.md)), as their Fig. 4 and 348 Earths show, not their equation (derived). R is 10 AU times the gas over 0.002 Suns to the 1/1.6 at any star (`laidRadiusOf`; Emsenhuber and others 2021, their equation 1, from Andrews and others 2010; Burn and others 2021).
- They hold the cloud's dust share of the gas times NGPPS's share solid at the heat of birth (`condensedOf`; Emsenhuber and others 2021a, read here from their Figs. 3 and 4), 0.373 where the cloud's dust is not vapour, then 0.404, 0.725, 0.80, 0.818, 0.937, 0.984 and 1 below 670, 159, 133, 92, 79, 28 and 21 K; 3.2 g/cm³ where the cloud's water is vapour, 1 where ice. Pebbles leaving do not thin them. Sun disks lay 97 Earths on the mean logarithm, 0.40 dex, NGPPS 108 and 0.40 (Emsenhuber and others 2021, their Fig. 4).
- Round a centre with a companion they lie only inside the cut of its gas, the same shape holding the same shares of the gas inside it (`bornWithinOf`; derived here).
- Planetesimals and pebbles share one dust, on 1024 cells even in the logarithm from the inner edge to 40 radii of the gas (`DUST_GRID`; chosen for play). Planetesimals take the dust where they lie, what they hold beyond it from the nearest dust outward, as solids drift in and the front moves out, and any rest from the nearest inward (derived here). Laid whole at birth as NGPPS lays them, they leave pebbles only the dust beyond them (derived here); planetesimals that form from the flux of pebbles are not made.
- A disk whose inner edge a companion sets beyond 40 radii of its gas holds no dust on these cells and makes no pebbles (derived here).
- So planetesimals and gas have two radii. Gas is seen 2.5 times as wide as dust in Lupus on the median, 1.5 to 8, by 68 percent of light (Sanchis and others 2021), up to 4 by the depth of the gas alone (Trapman and others 2019); here 2.6 times by 68 percent of mass, 0.6 to 10 from 10 to 90 percent of Sun disks, drawn apart, a fifth with planetesimals beyond the gas, as none is seen. Not mended (issue #131).
- The turbulence that stirs pebbles and opens gaps is 3·10^-4 (`TURBULENCE`; Pinte and others 2016), and the viscosity that moves the gas and saturates the torque 3·10^-3 (`VISCOSITY`; [young-disks](young-disks.md)), one value for both as NGPPS takes its 2·10^-3 (Emsenhuber and others 2021a, their section 5.1.1), kept apart as by Johansen and others.

## Pebbles

- Pebbles drift in at (2 St v + 3ν/2r)/(1 + St²), St their Stokes number and v the headwind, half the height squared times the pressure's fall and the orbital speed; their surface is the flux over the circle and that speed (Johansen and others 2019, their equations 9 to 14).
- A core takes them at twice the square of its reach times its turn and their surface, its reach the Hill radius times (St/0.1)^(1/3), the Hill radius above 0.1 (their equation 1; Bitsch and others 2015b, their equation 8).
- Where pebbles stand higher than the core reaches, the rate is less by π times the reach over 2√(2π) times their height, that of the gas times √(α/St), α the turbulence (Bitsch and others 2015b, their equations 4, 9 and 10).
- It takes no more than drift past its orbit, a core taking a share of that flux (Izidoro and others 2021, their equation 17). Where the pressure of the gas peaks, at about 1.44 times r_in in Sun disks (derived here), pebbles stop, and the Stokes number of Lambrechts and Johansen, which needs St ≲ 1 and no such peak (their section 2.7), grows without bound: a core there takes all that reaches it.
- It takes no more pebbles at the isolation mass of Bitsch and others (2018, their equations 10 and 11): 25 Earths round a Sun at a height of 0.05, turbulence 10^-3 and the pressure falling as r^-2.5, scaled with the star, as their runs are in its share. Their fit holds for heights 0.03 to 0.07 and turbulence 2·10^-4 to 6·10^-3.

## Planetesimals

- A core takes them at its turn times their mean surface in its zone, 5 Hill radii a side, which loses what it takes and throws out (Emsenhuber and others 2021a, their equations 67, 77, 75 and 76) and keeps that loss wherever the core moves (chosen for play), times its Hill radius squared and the chance of collision of Fortier and others (2013, their equations 22 to 28).
- Their mean squared eccentricity and inclination are followed apart (Fortier and others 2013, their equations 31 to 53), stirred by the core over 10 Hill radii in all (their equation 42), as cores are spaced in Thommes and others (2003), 12.5 in Ormel and Kobayashi (2012), where NGPPS prints 5 a side (Emsenhuber and others 2021a, their equation 26), and by one another, damped by Epstein, Stokes or quadratic drag, molecules 2·10^-19 m² across (Youdin and Lithwick 2007), starting where their own stirring balances the gas, inclination half (their equations 58 and 59).
- The capture radius is where the envelope, radiative at 0.01 cm²/g and lit by what the core takes, is dense enough to stop a planetesimal (Ormel and Kobayashi 2012, their equations 12 to 14 and B16), at most the Hill or Bondi radius, at least the core; where their W passes 0.2, a fifth of the time, it is held by pressure from the Bondi radius, their equation B14 with x₁ = σ₁ = 1 (derived here). The core is of iron 0.3 and rock (Seager and others 2007, their equation 23 and Table 4) where its planetesimals are rocky, with water 0.45 where icy (chosen for play).
- The faster of pebbles and planetesimals feeds the core, not both (chosen for play). Seeds of 0.01 Earths start at birth (`seedOf`), as the embryos of NGPPS (Emsenhuber and others 2021a, their Table 1).

## Migration

- The core moves by the torque of [migration](migration.md).

## Gas

- A core takes gas as fast as its envelope cools and contracts, by the fast form fitted to the envelope solved at the detailed level ([envelopes](envelopes.md)). The envelope crosses over when it is as heavy as the core.
- It takes no more than enters its Hill sphere, 0.29 Σr²Ωq^(4/3)/h², less by 1 + 0.034 K in its gap ([migration](migration.md)) (Tanigawa and Tanaka 2016, their equations 8 and 9), nor more than the disk carries in, 3πνΣ (their equation 5 without its fall near the disk's edge; chosen for play).

## Steps

- The track takes midpoint steps in time, each at most a quarter of the age, a fifth of the mass and a twentieth of the orbit, and at most 4000 steps (chosen for play).
- The mean squares of the planetesimals' eccentricity and inclination are followed by their equations through the gas (Fortier and others 2013, their equations 31 and 32), as NGPPS follows them (Emsenhuber and others 2021a, their section 3.3.1).
- Each steps in its logarithm by its pull, the stirring over the square less the damping, taken as a straight line in the logarithm about the middle of the step and solved exactly over it (derived here): it reaches the balance of stirring and damping at any length of step, as their stretches reach it (Fortier and others 2013, their section 4.2 and Fig. 3).
- A step moves the logarithm by at most a half unless it lies within that of its balance; where the middle of a step holds no planetesimals, the step takes the pull at its start (chosen for play).
- Steps sixteen times shorter move the times of the tracks of Fortier and others and of NGPPS below by at most 21 percent (measured here).

## How close is close enough

- A factor of two in where each kind of planet starts and what it weighs: the torque of Kanagawa and others holds to a factor of 2 to 3, and Bitsch and others (2015b) start their cold giants at 13 to 20 AU, Johansen and others at 20 to 30.
- Their disk is tested (equations 41 and 42, viscosity 0.01, turbulence 10^-4, Stokes number 0.01, pebbles 0.02 of the gas); at Stokes 0.1 a core of 0.01 Earths keeps within 3 percent of the orbit of their equation 24 up to 3 Earths.
- From 0.9 million years they make super-Earths inside about 5 AU, gas giants from 5 to about 30 AU and ice planets of 0.1 to 2 Earths beyond (their Fig. 6); the track 1.4 to 5.9 Earths from 6 AU in, giants from 7 to 25 AU and 0.5 to 2.4 Earths from 35 AU out: within the factor.
- Their giants take up to about 1000 Earths of gas, the track's 300. Not mended (issue #102).
- The isolation mass is that of Bitsch and others (2018) to a percent. The capture radius meets Ormel and Kobayashi (2012, their Fig. 12) within 2 percent, held to 5.
- The times to 0.03 to 0.9 Earths of Fortier and others (2013, their Fig. 3, at 6 AU, gas 2.4·10^-11 g/cm³ as their equation 56 needs, their text 10^-9) are held to a factor of 2, as their balanced and followed stretches differ. Planetesimals of 1 km starting cold reach 0.1 Earths in 1.0·10^5 years, theirs 2.7·10^5. Not mended (issue #107).
- The example planet of NGPPS (Emsenhuber and others 2021a, their Fig. 8, in place at 9.55 AU) has 0.087 Earths at 10^4 years, 1 at 0.48 million years and a capture radius then 9 times its core; the track gives 0.074, 0.42 million years and 12, held to 0.05 to 0.15, 0.24 to 1 and 4.5 to 18.

## In a made disk

- Round a Sun with the first cloud's disk and metals, 0.03 Suns over 32 AU, pebbles bring 2.0·10^-6 Earths a year past 10 AU at a million years, 26 times less than Lambrechts and Johansen (2014, their equation 14) for its gas and dust there, β 330 g/cm² and Z₀ 0.0091, at Stokes 0.0085, the gas 0.047 of r high (`mediumOf`; measured here).
- Giants rise with the iron as 10 to 2.0 times it by Fischer and Valenti (2005), with no error, and to 1.2, 1.0 to 1.4, by Johnson and others (2010), who fit the star's mass too: held for the cores of a disk grown together by `iron-slope` in [the sheet](../generated/forming.md), not for lone seeds, 16 at birth from 0.1 to 40 AU as NGPPS places embryos (issue #138).
- NGPPS has 300 Earths round a fifth of Suns (Emsenhuber and others 2021), in six bins of iron from −0.6 to 0.5 in 0, 0, 8, 19, 43 and 48 percent (their Fig. 26), and one embryo in 19 ends with 2 to 10 Earths; lone seeds are held to neither (issue #138).
- In NGPPS and Wright and others (2012) about 1 percent of Suns have a giant inside 0.1 AU, a share the cores of a disk grown together meet within a factor of two ([forming](forming.md), `hot`).
