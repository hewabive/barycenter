# Gas lost after the disk

A small planet loses gas twice: as the gas of its disk goes, and then over its life under the hard light of its star. Both are one outflow on one store of heat, the envelope's and the core's, as Rogers and others (2024) solve it; counted as two losses they would spend that heat twice. Owen and Wu (2016) let the disk go at once and Ginzburg and others (2018) drive the later loss by the heat of the core; Rogers and others (2024, their sections 4.2 and 4.5) join the two.
Code: `packages/nature/src/boiling.ts` (`boiledOf`, the fast form), `unbound.ts` (`outflowTrackOf`, the detailed form), `shedding.ts` (`clearingOf`, `clearedOf`, `strippedOf`, `agedOf`, `fadingOf`), `layout.ts` (`placeOf`).
Tests: `packages/nature/test/boiling.test.ts`, `layouts.test.ts`.

A body of the forming module ([forming](forming.md)) with less gas than solids passes it: for 10 million years from the end of its disk (`SETTLED`; chosen for play), then, after the encounters, to the age its system is laid at. A giant, with more gas than solids, passes as it is ([composition](composition.md)). What is lost leaves the mass of the body, booked as what leaves at once and what flows after; its solids stay.

The small planets a zone of the layer takes from `innerAmongOf` ([layer-ladder](layer-ladder.md)) pass it to that age in one run in the process layout (`strippedOf`), their solids as wide as rock. The loss of He and Ford (2026), drawn before it ([architecture](architecture.md)), takes next to nothing round a centre under 0.1 Suns, as it weighs the whole drawn envelope against the light the centre has late: under 0.1 percent of that envelope in the first 10 million years (computed here).

Their envelope is the one before hard light acts, fitted to F, G and K dwarfs, so what a disk's clearing took is in it there. The process layout draws it only round centres outside those, and works that loss out; the empirical layout draws the fit as published, takes nothing more and gives a planet the gas its radius needs ([architecture](architecture.md)).

Up to some 5 Earths the tenth does not set what is left there: from a tenth down to 3/1000 of its mass in gas a planet ends bare or within a tenth of the same gas, unless it starts with less than that. Planets of 7 to 9 Earths round 0.08 to 0.1 Suns keep nearly all they start with, so there the tenth sets their gas (computed here).

## The outflow

- The outflow is isothermal at the heat of the planet and leaves through the sonic point, R_s = GM/2c_s². While the disk is denser there than e^(-1/2) of the gas at rest, it is a breeze; then a wind at the speed of sound. Nothing leaves while the disk is as dense as that gas (Rogers and others 2024, their equations 9 to 15).
- The gas under it is convective on one adiabat of the gas of [envelopes](envelopes.md), with a layer at the heat of the planet over it. It shines from where the two meet, at the opacity of gas without dust (Freedman and others 2014).
- The envelope starts in contact with the disk if it cools within its age: τ_cool = |E|/L ≤ t, E = ∫(u − Gm/r) dm over the gas and L its light where it turns convective (Rogers and others 2024, their equation 20). Otherwise it starts with the gas for which τ_cool = t, or the most the disk there holds in contact if that cools sooner, and the gas above leaves at once. Rogers and others (2024, p. 2) write that τ_cool is likely no longer than the life of the disk, as cooling times track a planet's age; the equality as the rule of the start is derived here from those words.
- A planet on which not 10^-9 of its core (`GONE`; chosen for play) would touch the disk, or whose sonic point lies within 1.001 of its core (`CRAMPED`; chosen for play), is left bare. The age counts from the sowing of the embryos at the birth of the disk (`SOWN`).
- Where the disk has left no gas round a planet when the outflow starts, the detailed form bursts its whole envelope at once, as the fast one does: the limit as that gas thins, the gas held in contact falling with it (derived here).
- An envelope at rest shines at least |E|/t, t its age at that moment (derived here from the same words).
- The core gives its heat to the envelope, 1 J per gram and kelvin, in step with the base of the gas within 10^5 years (`HELD`; Rogers and others 2024, their equation 21).
- The loss is at most what all the starlight the planet takes in can lift (`asksMore`; derived here).

## The pace of the disk

- From its end the gas of the disk falls as e^(-t/τ), τ = 1.6·10^5 years times (M/Sun)^0.9, everywhere alike (`FADING`; fitted here to the table). The closed form of the disk stops at its end, so the pace is that of the gas in one dimension ([disk-1d](disk-1d.md)): the median time in which its surface falls by e between a third and a hundredth of what the closed form ends with, over 60 disks round each of five stars (computed here):

| Star, Suns | 0.3 AU | 1 AU | 3 AU | 10 AU | the law |
| ---------- | ------ | ---- | ---- | ----- | ------- |
| 0.1        | 24     | 20   | 14   | 15    | 20      |
| 0.3        | 87     | 76   | 70   | 51    | 54      |
| 0.5        | 121    | 84   | 74   | 66    | 86      |
| 1          | 209    | 153  | 134  | 147   | 160     |
| 2          | 303    | 288  | 286  | 286   | 299     |

in thousand years. At 0.1 AU it is 1.5 to 2.5 times slower. Rogers and others (2024) take 10^4 to 10^6 years, 10^5 as usual, and find what a planet keeps set by its cooling time over this pace (their section 4.3).

- The density of the middle plane where the planet stands is that of the disk just before its end, times e^(-t/τ). A planet inside the inner edge of the gas is touched by the gas at 2.25 times that edge (`GROUND`; chosen for play).
- The planet is warmed by the dust of the disk as long as it hides the star, and by the star as it clears: T⁴ = T_disk⁴ + T_star⁴ e^(-τ_m), T_star from the light of every star the zone circles, each on its own track, τ_m the depth of the middle plane from the inner edge to the planet at the opacity of gas without dust, the light of the dust falling as (1 − e^(-τ_m))^(1/4) (after Rogers and others 2024, their equation 38; the last factor derived here).

## Hard light

- It reaches the gas of the planet once less than 10^22 atoms per cm² of disk lie between (`CLEAR`; Rogers and others 2024, their equation 26). The loss is then the larger of the outflow and πηR³F/GM, η 0.1 (`EFFICIENCY`; Owen and Wu 2017, their equation 19), R the radius of the photosphere at that time. The flux is that of [star-field](star-field.md).
- A body joined of two has their gas and the heat of the heavier one, and starts its outflow anew if the heavier one was stripped bare as its own began.

## What holds it

- The detailed form solves the whole envelope at each step, with its turn from rest to outflow, its adiabat, its light and the heat of the core. It keeps 0.64 to 1.12 times the gas that 13 planets of Rogers and others (2024, their figures 6 and 7, read off) keep, 2 to 8 Earths at 600 to 1500 K, at 0.72 and 3 Myr; the fast form 0.74 to 1.19 times (computed here). The tests hold 5 of them within a factor of two (chosen for play), the works parting by more than that.
- The fast form keeps 0.81 to 1.39 times what the detailed one keeps on 12 bodies of made Sun disks, 0.87 to 3.6 Earths at 0.10 to 0.36 AU and 580 to 980 K, 10 million years after their disks end (computed here). It is held to the detailed one within a factor of two (chosen for play) wherever it runs: the detailed form is the reference.
- Small planets at the light of the Earth lie outside the grid of Rogers and others (2024), which reaches down to 600 K and 2 Earths; there the detailed form alone holds the fast one.
- The layer's planets carry the law to 0.1 Earths, a twentieth of that grid's least, and to centres under 0.1 Suns, below the table of the pace. On 30 cases of 0.1 to 2 Earths at 250, 500 and 1000 K the fast form keeps 1.1 to 1.6 times what the detailed one does in the 10 where gas stays. Of the 20 it leaves bare, the detailed one keeps 10^-6 of the core or less in 12 and 3·10^-5 or less in 2, and finds no solution in 6, at 500 and 1000 K and 0.6 Earths or less (computed here).
- It never keeps more there than an envelope at rest by both marks at which Owen and Wu (2016, their sections 3.1 and 3.2) see the loss end: a photosphere at a twentieth of GM/c_s² and 50 million years of cooling (computed here for disks of 0.05 to 3 million years, 0.1 to 3 Earths, 250 to 1000 K).
- A step a quarter as long moves the gas those 12 bodies keep by 1.4 percent at most (computed here); half the step moves it by under 5 percent in the tests.
- The books close: gas before is gas after and gas lost, and the solids do not move (tested).
