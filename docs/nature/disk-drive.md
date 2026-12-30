# What drives the gas of a disk

The two torques that move the gas of a disk, the stirring of its gas and a magnetic wind, and their exact solution. The disk they make is in [disk-gas](disk-gas.md), its end in [disk-end](disk-end.md), how it is followed along its radius in [disk-1d](disk-1d.md).
Code: `packages/nature/src/torque.ts` (`DRIVE`, `torqueOf`), `viscous.ts` (`levelOf`), `midplane.ts` (`HOT`, `stirredBy`).
Tests: `packages/nature/test/torque.test.ts`.

## Stirring and a magnetic wind

- Stirred gas falls inward and spreads outward. A magnetic wind takes turn from the whole disk and a part of its gas with it, so the rest falls inward and nothing has to spread (Tabone and others 2022, their equation 10).
- Both are 2.2·10^-3 (`DRIVE`) of the speed of sound times the height of the gas, and the lever arm of the wind is 3: how many times the turn it had each gram of the wind carries off. They are alike for all stars and all ages, but where the gas is hot (below).
- That both are alike and the arm is 3 is the hybrid disk of Somigliana and others (2024, their figure 1), with 10^-3 each. They call it one set among many.
- What moves the gas is the strength times the heat. Their disk stands a thirtieth of its distance high at 1 AU (their section 2), 285 K round a Sun, where [ours](disk-heat.md) has 125 by the light of a Sun a million years old. So 2.2·10^-3 makes ours as fast as theirs round a Sun at 10 AU and a million years (that place and age chosen for play). It would be 2.7 there at three million, as the star dims, and 2.3 to 2.9 at 1 AU (derived here).
- The disks counted in young regions do not pick it ([disk-regions](disk-regions.md)).
- By their standard the height goes as the mass of the star to −1/2 (their section 3.2), as if the heat were alike round all stars. So the strength would be 3.8·10^-3 round 0.14 Suns and 2.9 round half a Sun (at 10 AU, derived here). It is not taken, as their heights are not ours.
- How the field changes as the gas goes is open (Manara and others 2023, their section 3.2), and they ask models to let the stirring differ from disk to disk (their section 5), which ours does not. No work held here tells how the strength goes with the mass of the star.
- The scatter of dust over rate in Lupus does not ask for that. It is 0.80 of a power of ten in 55 disks (Manara and others 2019b, their table A.1). Ours, their dust read by its light as theirs, scatter by 0.43, and by 0.72 with the error of a rate, 0.42, and its changes, up to 0.4 (Alcalá and others 2017). A spread of 0.3 in how long ours live would not be told from none (computed here).
- The field a disk holds hangs little on its cloud. Gas lets go of it near 0.1 G, as runs of cores have it (Hennebelle and others 2016, their section 2), and with the fields of clouds (Crutcher and others 2010) 19 of 20 come to that before their first core stands (derived here).
- How fast the field then leaves is not known: at 10^4 times more pressure in the gas than in the field two published drifts part 23 times (Lesur 2021b; Bai and Stone 2017; computed here).
- Tabone and others (2022, their section 3.4) let the strength of the wind go as the gas left to the power −ω, ω from 0 to 1. Ours is 0, a field that leaves with the gas. Under one that stays the pull rises as the gas left to the −0.66 to −0.78 (Lesur 2021b, his equation 18; computed here); under one that goes as the mass of the disk it falls with the gas (Bai 2016, his section 4.1, who takes both as limits).
- Nothing measured asks for more. At ω 0.5 stars of 0.4 to 0.8 Suns take 10^-8.64 Suns a year at 2 million years for 10^-8.21, but the gas held over that stays, 4.6 million years for 4.3, and in Trumpler 37 0.07 feed, for our 0.56 and 0.40 counted (computed here).
- Nor do meteorites choose: they tell 0.54 ± 0.21 G at 1 to 3 AU at 2 million years and over 0.06 at 3 to 7 at 2.9 (Weiss and others 2021). By their equation 2 the field goes as the root of the infall: ours needs 0.67 and 0.19 G, and to ω 0.5 half or more pass (48 disks round a Sun, computed here).
- Neither opens gaps or saturates the torque on planets, which the calmer turbulence of the middle plane does ([migration](migration.md)), but where the gas is over 900 K and both are one (below); what falls through a radius counts both, as one flow of the whole column. Neither warms the middle of the disk ([disk-heat](disk-heat.md)).
- Gas over 900 K ionizes itself and is stirred by its own field: by 3·10^-2 (`HOT.stirring`), the level part of the stress over the pressure in the run of Flock and others (2017, their section 3.2 and figure 6) that has no upright field through it as a whole. The change is spread over 25 K, as Flock and others (2019, their equations 1 to 3) take it. The wind draws on it as elsewhere (chosen for play).
- With such a field theirs is 0.1, at 3.5·10^4 times more pressure in the gas than in the field (their section 3.3). The field that carries our wind there is weaker, 6·10^5 to 7·10^7 by the fits of Lesur (2021, his equations 4.35 and 9.8; computed here), and past 10^5 the stirring is that of no field as a whole (his section 9). So the lower is taken. Flock and others (2019) take 10^-2 in the run they draw first, out of 0.01 to 0.1 from runs that follow the field.
- As the stirring and the heat only climb with the surface, the gas does not part into rings by itself. While its cloud falls in, the pressure from 0.1 to 3 AU rises outward only at the edge of the gas that stirs itself, whatever its cells and steps (tested): there a bump stands, where what falls stirs the gas less than its heat does, from 0.02 to 0.05 million years on round 0.5 to 2 Suns, and round 0.2 in four of six only from 0.06 to 0.2 (6 disks each, computed here).
- After the infall that one ring is left, as high within 2 percent at steps a quarter as long, 10 where it is about to go; while the gas falls in the ring runs inward and stands within a cell of the same place at such steps (tested), two where it has just risen, as high within 10 percent (5 disks, computed here).
- The pressure rises 6 to 10 times there (computed here), and 4.5 in the disk of Flock and others (2019) by their stirring and heat, 6.0 by our stirring on their heat (derived here).
- On their disk, with their heat, ours has 666 g/cm² at 1 AU for their 675, and a hot edge that holds bodies of 0.1 to 10 Earths at 0.12 to 0.18 AU, theirs at some 0.13 (tested). By the torque without a gap, as they draw it, it holds up to 50 Earths and theirs up to some 100, read here by eye (their figure 5); with a gap it holds up to 15 (computed here).

## How well the stress is known

- Runs that reckon the field give a stress beside the pull of their wind. Brought to our pull, 4.4·10^-3 in both, their stress past 10 AU is (10^-3, computed here):

| run                                                                        | stress     |
| -------------------------------------------------------------------------- | ---------- |
| box at 30 AU (Lesur 2021, his figure 39, by eye)                           | 1.2 to 2.4 |
| disk, field along its turn, 10 and 20 AU (Bai 2017, his figure 10, by eye) | 2.0, 1.0   |
| the same, no Hall effect (his text)                                        | 0.5 to 0.6 |
| disk in three dimensions (Cui and Bai 2021, their figures 3 and 8, by eye) | 0.5 to 0.9 |
| disk in three dimensions (Wafflard-Fernandez and Lesur 2023, their text)   | 0.2 to 0.7 |

- So ours stands near the top of the span. In boxes at 1 AU the sign of the field decides, which nobody has measured in a disk: 3·10^-3 along the turn, 0.4 with no Hall effect and 0.2 against it (Lesur 2021, the same figure).
- That the dust of the middle is calm is no ground for a calm gas. In the one run that measures all three the gas mixes along the radius by 2.6 to 3.6·10^-3 at a stress of 1.1, and over its height by 0.45 to 0.57 (Xu and Bai 2022b). So the stress goes with the mixing along the radius.
- The low end is told and not used, as the pair and the arm are one set of numbers. What hangs on it, the stress at 3·10^-4 and the wind at 4.1: a smooth disk of a Sun makes 1.3 Earths of planetesimals inside 1 AU for 1.7, one of 0.3 Suns 5.5 for 6.3 (36 disks each); the shorter-lived disk of a pair lives 0.89 of the longer on the mean for 0.81, near the 0.9 that is the most close enough to Monin and others ([pair-disks](pair-disks.md); computed here).

## The exact solution

- For a heat falling as the root of the distance and no other wind the gas has a solution in closed form (Tabone and others 2022, their equations 33 to 37; Somigliana and others 2024, their section 3.2). No made disk is that simple: it gives the shape a disk is born with ([disk-birth](disk-birth.md)) and the limit the followed gas is checked at. Its surface goes as the distance to −1 + ξ times e to the −r over its reach. ξ, the gas the wind takes over the gas that falls, for each e-fold of the distance, is 0.11.
- What falls onto the star is the printed rate times two factors: 1/Γ(1 + ξ), which they set to 1 (their footnote 5 and equation D1), and 2(2ξ + (1 + ψ)/2)/(1 + ψ + 2ξ), as the gas ends at an open inner edge (derived here); ψ is the wind's strength over the stirring's. Without them it is 1.14 to 1.19 times too low, and 1.34 to 1.38 at a lever arm of 1.7 (computed here).
- The gas followed along its radius meets it within 2.5 percent in what falls onto the star and in the gas it holds, from 10, 30 and 100 AU, with a lever arm of 3 and of 1.7, and within a tenth with stirring alone, whose disk spreads past the last cell. What passes inward at 0.4 and 1 AU of a disk born 100 AU wide is the steady flow of both torques within 3 percent (`torque.test.ts`).

## Known wrong

- At what height the gas that a wind drives falls in is not settled, and grains go with the mean of its column. In runs that reckon every effect of weak ionization the gas at the middle plane falls in at 3 to 5 times that mean, at a third to a half of it, not at all, or flows out (Bai 2017; Bai and Stone 2017, their figure 3; Béthune and others 2017, their figures 5, 17 and 22; read from their lines, the gas taken as a Gaussian). The sign of the field decides, and nobody has measured it in a disk.
- In the gaps of planets of 1, 3 and 5 thermal masses the gas 0.2 heights up moves at 0.41, 2.3 and 2.2 times the mean (Aoyama and Bai 2023, their figure 10, read so too).
- It weighs most where a gap stands near the star. Disks with a ring at 4 to 12 AU round a Sun keep 5.6 Earths of dust at 3 million years, 6.4 were the gas of the wind at rest at the middle plane and 0.086 did it fall in a sheet there, at 4 times the mean. With that gas at 0.41 of the mean they keep 6.2, at 2.3 times 0.32. With a ring at 12 to 40 AU they keep 10, 11, 0.49, 10 and 3.7 (9 and 20 disks, on the middle, computed here).
- The gas falls in by a stirring of 2.2·10^-3 where its grains are stirred by 3·10^-4 ([dust](dust.md)). Both hold only where the gas falls above the grains, yet the law of its flow by height is that of one stirring at every height.
- While the cloud falls the infall stirs the gas, and no work held here gives its flow by height; it is taken as that of a field.
- That flow is half the mean at the middle plane where the surface of the gas falls as the −2 or −5/2 power of the distance, and under a tenth of it at −3/2 (Fromang and others 2011, their figures 10 and 11, by eye). With the field coupled weakly it is 0.4 to 0.65 (Cui and Bai 2021, their figures 3 and 12, by eye, within 3 heights).
- The lever arm of 3 lies inside what is measured round the youngest stars, 1.6 to 5, and under the 4 and more of the jets of atoms (Tabone and others 2022, their section 4.1). Most slow winds of molecules have 1.6 to 1.8 (Pascucci and others 2023, their section 4.1.3). At 2 the stars take in 0.46 of what they do at 3 at a million years, and disks live 16 percent shorter (900 stars, computed here).
