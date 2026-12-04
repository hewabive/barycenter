# Cores in the gas

One core is followed from its seed mass, place and time through the gas disk of its star until the gas ends or the core reaches the inner edge it is given (`coreTrackOf`), as Johansen and others (2019) join the rules below into one track. The track holds by time the orbit, the solids, those of them that came as pebbles, and the gas. Nothing in a made system reads it yet.

## The disk a core sees

- A made disk (`mediumOf`) gives the core the gas, heat and height of [young-disks](young-disks.md). Its surface falls as the distance to the power one plus the distance over the radius of the disk stretched by its age, which follows from its similarity solution, and its heat as the distance to the 9/8 where its gas warms it and to the 3/7 where its star does (Liu and others 2019). The pressure falls by the fall of the surface, half that of the heat and 3/2.
- Pebbles grow from the dust at a front that moves out as the age to the power 2/3, and the flux they carry inward is the dust the front sweeps up (Lambrechts and Johansen 2014, their equations 10 and 11), at their efficiency of 0.05, their 0.5 over 10.
- The dust is the share of the cloud that is solid at the heat of the front (`solidsOf`), the front first placed where it would stand with all its ices frozen (chosen for play). Inside the front the flux is less by what turns to vapour at the heat of the core, the solids of the cloud at that heat (chosen for play); outside it there are no pebbles.
- Their Stokes number is that of pebbles whose drift sets their surface (Lambrechts and Johansen 2014, their equations 20 and 24, efficiency 0.5).
- The solids that make planetesimals are the gas of the disk at birth times the solid share at the heat of the core now (chosen for play): the pebbles that leave do not thin them.
- The turbulence that stirs pebbles and opens gaps is 3·10^-4 (`TURBULENCE`; Pinte and others 2016), and the viscosity that moves the gas 2·10^-3 (`VISCOSITY`; Emsenhuber and others 2021), the two kept apart as Johansen and others keep them.

## Pebbles

- Pebbles drift in at twice their Stokes number times the headwind, half the square of the height times the fall of the pressure times the speed of the orbit, plus 3/2 of the viscosity over the distance, all over one plus the square of the Stokes number; their surface is the flux over the circle and that speed (Johansen and others 2019, their equations 9 to 14).
- A core takes them at twice the square of its reach times its turn times their surface, its reach being its Hill radius times the cube root of the Stokes number over 0.1, and the Hill radius itself above 0.1 (their equation 1; Bitsch and others 2015b, their equation 8).
- Where the pebbles stand higher than the core reaches, the rate is less by π times the reach over 2√(2π) times their height, the height of the gas times the root of the turbulence over the Stokes number (Bitsch and others 2015b, their equations 4, 9 and 10).
- It takes no more pebbles at the pebble isolation mass: 25 Earths round a Sun at a height of 0.05, turbulence 10^-3 and the pressure falling as the distance to the 2.5, more as the cube of the height, by 0.34 times the fourth power of the logarithm of 10^-3 over that of the turbulence plus 0.66, and by a sixth of the steepening of the pressure (Bitsch and others 2018, their equations 10 and 11). It scales as the mass of the star, as their runs are made in its share. Their fit holds for heights 0.03 to 0.07 and turbulence 2·10^-4 to 6·10^-3.

## Planetesimals

- Where planetesimals feed it faster than pebbles, a core grows at the pace of Ida and Lin (2004, their equation 18): its mass over 1.2·10^5 years, less by their share of solids and that of gas to the 2/5, read from the disk at the core, more as the distance to the 27/10 and the mass of the core to the 1/3. It stops at their isolation, 0.16 Earths times the solids over 10 g/cm² to the 3/2 times the cube of the distance in AU (their equation 20).
- The faster of the two feeds the core, not their sum (chosen for play), and planetesimals still come once pebbles stop.

## Migration

- The core moves by the torque of Paardekooper and others (2011, their equations 50 to 53): the Lindblad part −2.5 less 1.7 times the fall of the heat plus 0.1 times that of the surface; the corotation part from a horseshoe and a linear term on each side, 1.1 and 0.7 times 3/2 less the fall of the surface, 7.9 over γ and 2.2 less 1.4 over γ times the fall of the entropy, that of the heat less 0.4 times that of the surface.
- Every part is over γ (their equation 46), 1.4 (Bitsch and others 2015b) where the gas keeps its heat over a turn, 1 where heat diffuses at once. Viscosity saturates both sides and the diffusion of heat the entropic side (their equations 19 and 40 to 42).
- The viscosity is that which moves the gas (`VISCOSITY`), as NGPPS takes one for both (Emsenhuber and others 2021a, their section 5.1.1).
- Heat diffuses as radiation through the dust, 16γ(γ−1)σT⁴/(3κρ²H²Ω²) (`CONDUCTION`), ρ the gas in the middle plane, κ = 0.01 cm²/g times the heat in kelvin, more as the metals of the cloud (Liu and others 2019, their sections 2.1 and 5), so it cools as its heat was made. Paardekooper and others print a quarter of that conduction of radiation (their equation 33).
- The torque is in units of the square of its mass over the height, both in shares of the star, times the surface, the fourth power of the distance and the square of the turn; the orbit changes at twice the torque over the mass, the distance and the turn.
- A gap slows it: the corotation part falls as e to the −K/20 and the whole torque by 1 + 0.04 K, K being the square of the mass in shares of the star over the fifth power of the height and the turbulence (Kanagawa and others 2018, their equation 27, which their section 6 expects to hold where the gas keeps its heat). Their simulations hold it within a factor of 2 to 3.

## Gas

- A core starts to take gas when its solids reach the critical mass of Ikoma and others (2000, their Table 6) at the rate it takes solids, read between their rows for grains of 0.01 and 0.1 cm²/g at 0.05 (Johansen and others 2019): 3.3 Earths at 10^-7 Earths a year, more as the rate to the 0.29. Below 10^-10 Earths a year, the least they compute, the rate is held there.
- Its envelope starts at e^-3 of the core, as theirs reaches the mass of the core in about three of its times (their equation 21), and grows by itself over 10^8 years times the core in Earths to the −2.5 times the opacity in cm²/g (their equation 19).
- It takes no more than enters its Hill sphere, 0.29 times the surface, the square of the distance, the turn and its mass in shares of the star to the 4/3 over the square of the height, less by 1 + 0.034 K in its gap (Tanigawa and Tanaka 2016, their equations 8 and 9), nor more than the disk carries in, 3π times the viscosity and the surface (their equation 5 without its fall near the edge of the disk; chosen for play).

## Steps

- The track is a midpoint step in time, each step at most a quarter of the age, a fifth of the mass and a twentieth of the orbit, and at most 4000 steps (chosen for play). A core seeded at a thousand years takes about 70 steps and 0.1 ms.

## How close is close enough

- A factor of two in where each kind of planet starts and in what it weighs: the torque of Kanagawa and others holds to a factor of 2 to 3, and Bitsch and others (2015b) start their cold giants at 13 to 20 AU where Johansen and others start them at 20 to 30.
- Their disk is held in the tests (their equations 41 and 42, viscosity 0.01, turbulence 10^-4, Stokes number 0.01, pebbles 0.02 of the gas). With a Stokes number of 0.1, a core of 0.01 Earths keeps within 3 percent of the orbit their equation 24 gives it up to 3 Earths.
- From 0.9 million years they make super-Earths inside about 5 AU, gas giants from 5 to about 30 AU whose best likenesses of Jupiter and Saturn start near 25 AU and end at 5 to 10 AU, and ice planets of 0.1 to 2 Earths beyond (their Fig. 6). The track makes super-Earths of 1.5 to 6 Earths from 3 AU in, gas giants from 4 to 25 AU, that from 20 AU ending at 7.7 AU with 220 Earths, and ice planets of 0.5 to 2.4 Earths from 35 AU out: within the factor.
- Their giants take gas up to about 1000 Earths; those of the track take at most 520, two to three times short. Not mended.
- Planetesimals build a core within a fifth of the mass of Ida and Lin (2004, their equation 17) at 1 and 5 AU and stop within a tenth of their isolation; the isolation mass is that of Bitsch and others (2018) to a percent.
- The torque holds the simulations of Paardekooper and others within 20 percent (their section 5.7), and meets the peak of their Fig. 5 within 5 percent.
- On the fitted disks of Bitsch and others (2015a; 2015b, their Fig. 1), with their viscosity, cores migrate outward at 2.5 to 7 AU from 4.7 to 39 Earths at half a million years, where they draw 4.5 to 36, and at a million and two from 1.3 to 8.7 and 1.2 to 7.9, where they draw 1.3 to 9.1 and 1.2 to 8.8: masses within half again, places within a third. Their zones inside 0.4 AU at birth and inside 1.5 AU at a million years are missing.
- Liu and others (2019) saturate the torque with their turbulence and give no cooling. Their Fig. 2a is met within 5 percent in mass when heat diffuses 9/4 as fast as that turbulence (a reading of their figure). With their viscosity and heat diffusing as radiation, as here, their zone needs five times their least mass, 7 to 10 Earths. Not mended (issue #102).

## In a made disk

- Round a Sun with the disk of the first cloud and the metals of the Sun, 0.03 Suns over 32 AU, pebbles bring 1.1·10^-5 Earths a year past 10 AU at a million years, where Lambrechts and Johansen (2014, their equation 14) find 9.5·10^-5 in their disk, and their Stokes number there is 0.015, where the disk stands 0.051 of the distance. Cores of 0.01 Earths placed at 0.3 million years from 1 to 50 AU grow to at most 0.8 Earths, most of them near the inner edge.
- With a disk of 0.08 Suns they reach 2.4, and with the disks of the first ten clouds 2.1; in none does a giant form, where the disk of Johansen and others makes them from 4 to 25 AU. Not mended (issue #101).
- The cause is the supply of pebbles of a small disk: its flux past 10 AU at a million years is nine times less than that of Lambrechts and Johansen, from the gas at the front of the pebbles. The heat is not the cause, nor the dust. With the dust of Lambrechts and Johansen, a hundredth of the gas, the flux past 10 AU is a tenth higher.
- With the gas of Lambrechts and Johansen, 500 g/cm² over the distance in AU out to the front, it is 9.5·10^-5, and seeds from 10 to 40 AU become giants and those inside super-Earths at the inner edge. At a million years the front stands at 120 AU, where a disk of 32 AU has little gas, and the more metals a cloud has the farther out the front and the less the flux. Even with the cooler disk of Johansen and others, 0.042 of the distance at 10 AU, the made disk forms no giant.
- In the median disk of a Sun no core of 0.1 to 30 Earths migrates outward from 0.01 to 2 million years: its surface falls as the distance to the power one and more, where the steady disk of Liu and others falls as its 3/8.
- Over a thousand disks of Suns with the metals of their clouds and seeds of 0.01 Earths at a thousand years at sixteen orbits from 0.1 to 40 AU, as NGPPS places its embryos, a seed grows to 100 Earths in 11.6 percent of disks and to 300 in 9.6, rising as 10 to the 1.5 and 1.7 times the iron; 8.4 and 6.7 percent where heat diffuses at once. Most start inside 0.5 AU and end inside 0.1 AU. NGPPS makes giants of 300 Earths around a fifth of Suns (Emsenhuber and others 2021), the share rising as 10 to twice the iron (Fischer and Valenti 2005). Not mended (issue #101).
