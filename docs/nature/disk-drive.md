# What drives the gas of a disk

The two torques that move the gas of a disk, the stirring of its gas and a magnetic wind, and their exact solution. The disk they make is in [disk-gas](disk-gas.md), its end in [disk-end](disk-end.md), how it is followed along its radius in [disk-1d](disk-1d.md).
Code: `packages/nature/src/torque.ts` (`DRIVE`, `torqueOf`), `viscous.ts` (`levelOf`), `midplane.ts` (`HOT`, `stirredBy`).
Tests: `packages/nature/test/torque.test.ts`.

## Stirring and a magnetic wind

- Stirred gas falls inward and spreads outward. A magnetic wind takes turn from the whole disk and a part of its gas with it, so the rest falls inward and nothing has to spread (Tabone and others 2022, their equation 10).
- Both are 2.2·10^-3 (`DRIVE`) of the speed of sound times the height of the gas, and the lever arm of the wind is 3: how many times the turn it had each gram of the wind carries off. They are alike for all stars and all ages, but where the gas is hot (below).
- That both are alike and the arm is 3 is the hybrid disk of Somigliana and others (2024, their figure 1), with 10^-3 each. They call it one set of numbers among many.
- What moves the gas is the strength times the heat. Their disk stands a thirtieth of its distance high at 1 AU (their section 2), 285 K round a Sun, where [ours](disk-heat.md) has 125 by the light of a Sun a million years old. So 2.2·10^-3 makes ours as fast as theirs round a Sun at 10 AU and a million years (that place and age chosen for play). It would be 2.7 there at three million, as the star dims, and 2.3 to 2.9 at 1 AU (derived here).
- It is not picked by the disks counted in young regions ([disk-regions](disk-regions.md)): of 28 such counts 1.4·10^-3 misses five, 1.8·10^-3 three and 2.2·10^-3 four (computed here).
- By their standard the height goes as the mass of the star to −1/2 (their section 3.2), as if the heat were alike round all stars. As fast as that the strength would be 3.8·10^-3 round 0.14 Suns and 2.9 round half a Sun (at 10 AU, derived here). It is not taken, as it tells of their heights and not of ours.
- How the field changes as the gas goes is open (Manara and others 2023, their section 3.2), and they ask models to let the stirring differ from disk to disk (their section 5), which ours does not. No work held here tells how the strength goes with the mass of the star.
- Tabone and others (2022, their section 3.4) let the strength of the wind go as the gas left to the power −ω, ω from 0 to 1, where 1 is a field that stays as it was while the gas goes. Ours is 0. With ω a half and 1.4 or 2.2·10^-3 three and eight of the 28 counts are missed, with ω 1 and 1.4·10^-3 fourteen: disks round 0.25 Suns and more end sooner, as counted, but those of 0.08 to 0.15 Suns and of the brightest regions are gone (computed here). So ω a half with the weaker drive fits the counts as well as ours. What falls onto stars at 2 million years hardly hangs on it over 0.2 Suns.
- Neither opens gaps or saturates the torque on planets, which the calmer turbulence of the middle plane does ([migration](migration.md)); what falls through a radius counts both, as one flow of the whole column. Neither warms the middle of the disk ([disk-heat](disk-heat.md)).
- Gas over 900 K ionizes itself and is stirred by its own field: by 10^-2, the change spread over 25 K, as Flock and others (2019, their equations 1 to 3 and model MREF) take both, between 0.01 and 0.1 from runs that follow the field. The wind draws on it as elsewhere (chosen for play).
- On their disk, with their heat, ours has 666 g/cm² at 1 AU for their 675, and a hot edge that holds bodies of 0.1 to 10 Earths at 0.12 to 0.17 AU, theirs at some 0.13 (tested). Their figures are drawn with some 0.019, read here by eye, and hold bodies of up to some 100 Earths; with 10^-2 ours holds none of 30, with 0.019 it does (computed here).

## The exact solution

- For a heat falling as the root of the distance and no other wind the gas has a solution in closed form (Tabone and others 2022, their equations 33 to 37; Somigliana and others 2024, their section 3.2). No made disk is that simple: it gives the shape a disk is born with ([disk-birth](disk-birth.md)) and the limit the followed gas is checked at. Its surface goes as the distance to −1 + ξ times e to the −r over its reach. ξ, the gas the wind takes over the gas that falls, for each e-fold of the distance, is 0.11.
- What falls onto the star is the printed rate times two factors: 1/Γ(1 + ξ), which they set to 1 (their footnote 5 and equation D1), and 2(2ξ + (1 + ψ)/2)/(1 + ψ + 2ξ), as the gas ends at an open inner edge (derived here); ψ is the wind's strength over the stirring's. Without them it is 1.14 to 1.19 times too low, and 1.34 to 1.38 at a lever arm of 1.7 (computed here).
- The gas followed along its radius meets it within 2.5 percent in what falls onto the star and in the gas it holds, from 10, 30 and 100 AU, with a lever arm of 3 and of 1.7, and within a tenth with stirring alone, whose disk spreads past the last cell. What passes inward at 0.4 and 1 AU of a disk born 100 AU wide is the steady flow of both torques within 3 percent (`torque.test.ts`).

## Known wrong

- The lever arm of 3 lies inside what is measured round the youngest stars, 1.6 to 5, and under the 4 and more of the jets of atoms (Tabone and others 2022, their section 4.1). Most slow winds of molecules have 1.6 to 1.8 (Pascucci and others 2023, their section 4.1.3). At 2 the stars take in a third of what is counted at a million years, and disks live 7 percent shorter (computed here).
