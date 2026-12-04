# Cores in the gas

One core is followed from its seed through the gas disk of its star until the gas ends or the core reaches the inner edge it is given (`coreTrackOf`), as Johansen and others (2019) join the rules below into one track. It holds by time the orbit, the solids, those from pebbles, the gas, the capture radius and the planetesimals' eccentricity and inclination. Nothing in a made system reads it yet.

## The disk a core sees

- A made disk (`mediumOf`) gives the core the gas, heat and height of [young-disks](young-disks.md). Its surface falls as the distance to the power one plus the distance over the radius of the disk stretched by its age, its heat as the distance to the 9/8 where its gas warms it and to the 3/7 where its star does (Liu and others 2019), its pressure by that of the surface, half that of the heat and 3/2.
- Pebbles grow from the dust at a front that moves out as the age to the power 2/3, and the flux they carry in is the dust the front sweeps up (Lambrechts and Johansen 2014, their equations 10 and 11), at their efficiency of 0.05, their 0.5 over 10, from the disk as it lay at birth (Shibata and Helled 2025, their equation 17 and appendix A).
- The dust is the share of the cloud that is solid at the heat of the front (`solidsOf`), the front first placed where it would stand with all its ices frozen (chosen for play). Inside the front the flux is less by what turns to vapour at the heat of the core (chosen for play); outside it there are no pebbles.
- Their Stokes number is that of pebbles whose drift sets their surface (Lambrechts and Johansen 2014, their equations 20 and 24, efficiency 0.5).
- Planetesimals of 300 m lie from birth as NGPPS lays them (Emsenhuber and others 2021a, their equation 40 and Table 1): their surface falls as r^(-3/2) e^(-(2r/R)²), R the radius of the gas, holds the dust share of the cloud times the gas (Emsenhuber and others 2021, their equation 2) less what is vapour at the heat of birth; 3.2 g/cm³ where water is then vapour, 1 where ice. The pebbles that leave do not thin them.
- The turbulence that stirs pebbles and opens gaps is 3·10^-4 (`TURBULENCE`; Pinte and others 2016), and the viscosity that moves the gas and saturates the torque 2·10^-3 (`VISCOSITY`; Emsenhuber and others 2021 and 2021a, their section 5.1.1), kept apart as by Johansen and others.

## Pebbles

- Pebbles drift in at (2 St v + 3ν/2r)/(1 + St²), St their Stokes number and v the headwind, half the square of the height times the fall of the pressure and the speed of the orbit; their surface is the flux over the circle and that speed (Johansen and others 2019, their equations 9 to 14).
- A core takes them at twice the square of its reach times its turn and their surface, its reach the Hill radius times the cube root of St over 0.1, and the Hill radius above 0.1 (their equation 1; Bitsch and others 2015b, their equation 8).
- Where the pebbles stand higher than the core reaches, the rate is less by π times the reach over 2√(2π) times their height, that of the gas times √(α/St), α the turbulence (Bitsch and others 2015b, their equations 4, 9 and 10).
- It takes no more pebbles at the isolation mass of Bitsch and others (2018, their equations 10 and 11): 25 Earths round a Sun at a height of 0.05, turbulence 10^-3 and the pressure falling as the distance to the 2.5, scaled with the star as their runs are made in its share. Their fit holds for heights 0.03 to 0.07 and turbulence 2·10^-4 to 6·10^-3.

## Planetesimals

- A core takes them at its turn times their mean surface in its zone, 5 Hill radii a side (Emsenhuber and others 2021a, their equations 67 and 77), times its Hill radius squared and the chance of collision of Fortier and others (2013, their equations 22 to 28). The zone loses what it takes and throws out (Emsenhuber and others 2021a, their equations 75 and 76), and keeps that loss wherever the core moves (chosen for play).
- The mean squares of their eccentricity and inclination are followed apart (Fortier and others 2013, their equations 31 to 53), stirred by the core over 10 Hill radii in all (their equation 42), as cores are spaced in Thommes and others (2003), 12.5 in Ormel and Kobayashi (2012), where NGPPS prints 5 a side (Emsenhuber and others 2021a, their equation 26), and by one another, and damped by Epstein, Stokes or quadratic drag, molecules 2·10^-19 m² across (Youdin and Lithwick 2007), from the balance of their own stirring and the gas, inclination half (their equations 58 and 59).
- The capture radius is where the envelope, radiative at 0.01 cm²/g and lit by what the core takes, is dense enough to stop a planetesimal (Ormel and Kobayashi 2012, their equations 12 to 14 and B16), at most the Hill or Bondi radius, at least the core; where their W passes 0.2, a fifth of the time, it is held by pressure from the Bondi radius, their equation B14 with x₁ = σ₁ = 1 (derived here). The core is of iron 0.3 and rock (Seager and others 2007, their equation 23 and Table 4) where its planetesimals are rocky, with water 0.45 where icy (chosen for play).
- The faster of pebbles and planetesimals feeds the core, not their sum (chosen for play). Seeds of 0.01 Earths start at birth (`seedOf`), as the embryos of NGPPS (Emsenhuber and others 2021a, their Table 1).

## Migration

- The core moves by the torque of Paardekooper and others (2011, their equations 50 to 53), a Lindblad part and a corotation part of horseshoe and linear terms, barotropic and entropic, each over γ (their equation 46): 1.4 (Bitsch and others 2015b) where the gas keeps its heat over a turn, 1 where heat diffuses at once. Viscosity saturates both sides and the diffusion of heat the entropic side (their equations 19 and 40 to 42).
- Heat diffuses as radiation through the dust, 16γ(γ−1)σT⁴/(3κρ²H²Ω²) (`CONDUCTION`), ρ the gas in the middle plane, κ = 0.01 cm²/g times the heat in kelvin, more as the metals of the cloud (Liu and others 2019, their sections 2.1 and 5). Paardekooper and others print a quarter of that conduction of radiation (their equation 33).
- The orbit changes at twice the torque over the mass, the distance and the turn, the torque in units of (q/h)²Σr⁴Ω², q the mass and h the height in shares of the star and the distance.
- A gap slows it: the corotation part falls as e to the −K/20 and the whole torque by 1 + 0.04 K, K being q²/(h⁵α) with α the turbulence (Kanagawa and others 2018, their equation 27, which their section 6 expects to hold where the gas keeps its heat).

## Gas

- A core starts to take gas when its solids reach the critical mass of Ikoma and others (2000, their Table 6) at its rate of solids, read between their rows for grains of 0.01 and 0.1 cm²/g at 0.05 (Johansen and others 2019): 3.3 Earths at 10^-7 Earths a year, more as the rate to the 0.29, the rate held at 10^-10 at least, the least they compute.
- Its envelope starts at e^-3 of the core, as theirs reaches the core's mass in about three of its times (their equation 21), and grows by itself over 10^8 years times the core in Earths to the −2.5 times the opacity in cm²/g (their equation 19).
- It takes no more than enters its Hill sphere, 0.29 Σr²Ωq^(4/3)/h², less by 1 + 0.034 K in its gap (Tanigawa and Tanaka 2016, their equations 8 and 9), nor more than the disk carries in, 3πνΣ (their equation 5 without its fall near the edge of the disk; chosen for play).

## Steps

- The track is a midpoint step in time, each step at most a quarter of the age, a fifth of the mass, a twentieth of the orbit and half the change of a mean square, those damped implicitly, and at most 4000 steps (chosen for play). A seed at birth takes about 150 steps and 0.5 ms; steps four times shorter move the end masses by under 15 percent in 99 seeds of 100.

## How close is close enough

- A factor of two in where each kind of planet starts and in what it weighs: the torque of Kanagawa and others holds to a factor of 2 to 3, and Bitsch and others (2015b) start their cold giants at 13 to 20 AU where Johansen and others start them at 20 to 30.
- Their disk is held in the tests (their equations 41 and 42, viscosity 0.01, turbulence 10^-4, Stokes number 0.01, pebbles 0.02 of the gas); at a Stokes number of 0.1 a core of 0.01 Earths keeps within 3 percent of the orbit of their equation 24 up to 3 Earths.
- From 0.9 million years they make super-Earths inside about 5 AU, gas giants from 5 to about 30 AU and ice planets of 0.1 to 2 Earths beyond (their Fig. 6). The track makes super-Earths of 1.5 to 6 Earths from 3 AU in, gas giants from 4 to 25 AU and ice planets of 0.5 to 2.4 Earths from 35 AU out: within the factor.
- Their giants take gas up to about 1000 Earths, those of the track at most 520. Not mended.
- The isolation mass is that of Bitsch and others (2018) to a percent. The capture radius meets Ormel and Kobayashi (2012, their Fig. 12) within 2 percent, held to 5.
- The times to 0.03 to 0.9 Earths of Fortier and others (2013, their Fig. 3, at 6 AU, gas 2.4·10^-11 g/cm³ as their equation 56 needs, where their text prints 10^-9) are held to a factor of 2, as their balanced and followed eccentricities differ. Planetesimals of 1 km starting cold reach 0.1 Earths in 1.0·10^5 years, theirs 2.7·10^5. Not mended (issue #101).
- The example planet of NGPPS (Emsenhuber and others 2021a, their Fig. 8, in place at 9.55 AU) has 0.087 Earths at 10^4 years, 1 at 0.48 million years and a capture radius then 9 times its core; the track gives 0.076, 0.42 million years and 12, held to 0.05 to 0.15, 0.24 to 1 and 4.5 to 18.
- The torque holds the simulations of Paardekooper and others within 20 percent (their section 5.7) and the peak of their Fig. 5 within 5.
- On the fitted disks of Bitsch and others (2015a; 2015b, their Fig. 1), with their viscosity, cores migrate outward at 2.5 to 7 AU from 4.7 to 39 Earths at half a million years, where they draw 4.5 to 36, and at a million and two from 1.3 to 8.7 and 1.2 to 7.9, where they draw 1.3 to 9.1 and 1.2 to 8.8. Their zones inside 0.4 AU at birth and inside 1.5 AU at a million years are missing.
- Liu and others (2019) saturate the torque with their turbulence and give no cooling: their Fig. 2a is met within 5 percent in mass when heat diffuses 9/4 as fast as it (read from their figure), and with their viscosity and radiative diffusion, as here, their zone needs five times their least mass, 7 to 10 Earths. Not mended (issue #102).

## In a made disk

- Round a Sun with the first cloud's disk and the Sun's metals, 0.03 Suns over 32 AU, pebbles bring 3.7·10^-6 Earths a year past 10 AU at a million years, 26 times less than Lambrechts and Johansen (2014, their equation 14) give, at a Stokes number of 0.0085, the disk 0.051 of the distance high.
- In the median disk of a Sun no core of 0.1 to 30 Earths migrates outward from 0.01 to 2 million years: its surface falls as the distance to the power one and more, where the steady disk of Liu and others falls as its 3/8.
- Planetesimals of made Sun disks weigh 52 Earths in the median, spread 0.40 dex, where NGPPS has 108 and 0.40 (Emsenhuber and others 2021, their Fig. 4). Not mended (issue #106).
- Over 1000 Sun disks with their clouds' metals and seeds at birth at sixteen orbits from 0.1 to 40 AU, as NGPPS places embryos, a seed grows to 100 Earths in 15.7 percent of disks and to 300 in 13.3, rising as 10 to 1.9 and 2.0 times the iron, ±0.1. NGPPS has 300 Earths round a fifth of Suns (Emsenhuber and others 2021), in six bins of iron from −0.6 to 0.5 in 0, 0, 8, 19, 43 and 48 percent (their Fig. 26), here 2, 3, 6, 14, 29 and 61, the share rising as 10 to twice the iron (Fischer and Valenti 2005): held to a factor of 2 a bin, slopes to 2σ.
- Most giants start at 5 to 18 AU. In 5.5 percent of disks one ends inside 0.1 AU, in NGPPS and Wright and others (2012) about 1 (issue #105). A seed ends with 2 to 10 Earths in 16 percent of cases, one embryo of NGPPS in 19.
