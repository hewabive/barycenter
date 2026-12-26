# Gas lost after the disk

A small planet loses gas twice: as the gas of its disk goes, and then over its life under the hard light of its star. Both are one outflow on one store of heat, the envelope's and the core's, as Rogers and others (2024) solve it; counted as two losses they would spend that heat twice. Owen and Wu (2016) let the disk go at once and Ginzburg and others (2018) drive the later loss by the heat of the core; Rogers and others (2024, their sections 4.2 and 4.5) join the two.
Code: `packages/nature/src/boiling.ts` (`boiledOf`, the fast form), `isentropes.ts` and `still.ts` (its tables), `unbound.ts` (`outflowTrackOf`, the detailed form), `shedding.ts` (`clearingOf`, `clearedOf`, `strippedOf`, `agedOf`, `partedOf`), `layout.ts` (`placeOf`).
Tests: `packages/nature/test/boiling.test.ts`, `layouts.test.ts`, `world.test.ts`.
How close it comes: [outflow-checks](outflow-checks.md).

A body of the forming module ([forming](forming.md)) with less gas than solids passes it: from the parting of its disk's gas to 10 million years past the end of the disk (`SETTLED`; chosen for play), then from encounter to encounter to the age its system is laid at ([struck-gas](struck-gas.md)). A giant, with more gas than solids, passes as it is ([composition](composition.md)). What is lost leaves the mass of the body, booked as what leaves at once and what flows after; its solids stay.

The small planets a zone of the layer takes from `innerAmongOf` ([layer-ladder](layer-ladder.md)) pass it to that age in one run in the process layout (`strippedOf`), their solids as wide as rock. The loss of He and Ford (2026), drawn before it ([architecture](architecture.md)), takes next to nothing round a centre under 0.1 Suns, as it weighs the whole drawn envelope against the light the centre has late: under 0.1 percent of that envelope in the first 10 million years (computed here).

Their envelope is the one before hard light acts, fitted to F, G and K dwarfs, so what a disk's clearing took is in it there. The process layout draws it only round centres outside those, and works that loss out; the empirical layout draws the fit as published, takes nothing more and gives a planet the gas its radius needs ([architecture](architecture.md)).

The tenth sets what is left there only where a planet keeps much of it. Round 0.03 to 0.1 Suns one of 1 Earth inside 0.1 AU, of 2 inside 0.05 or of 3 at 0.02 ends under a hundredth of its core in gas, from a tenth or from a hundredth alike; one of 3 Earths at 0.3 AU, of 5 at 0.1 or of 9 at 0.05 keeps a quarter of its tenth or more (computed here).

## The outflow

- The outflow is isothermal at the heat disk and star give the planet and leaves through the sonic point, R_s = GM/2c_s². While the disk is denser there than e^(-1/2) of the gas at rest, it is a breeze; then a wind at the speed of sound. Nothing leaves while the disk is as dense as that gas (Rogers and others 2024, their equations 9 to 15).
- The gas under it is convective on one adiabat of the gas of [envelopes](envelopes.md) and shines from where that turns still, at the opacity of gas without dust (Freedman and others 2014).
- The still gas over it carries that light out and cools outward to the heat of the outflow, which the light itself raises by the law [envelopes](envelopes.md) has at its outer radius, taken where the pressure is 10^-3 Pa (`EDGE`, a setting of the reckoning: ten times more or less moves what is kept by a hundredth on the median and a tenth at most, computed here).
- How much warmer the turn is than the top of the still gas, and how much wider that gas lies for it, is read from a table by adiabat and heat (`stillAt`), made for a layer thin beside the planet (derived here). Gas that lies still down to the core carries out what the core gives it.
- The heat at the top of the still gas moves by 2 percent a step at most (`warmed`, a setting of the reckoning: with 1 and 4 percent 27 planets of 0.1 to 2 Earths at 45 to 500 K keep the same gas to three digits wherever over 10^-6 of the core stays, computed here).
- The envelope starts in contact with the disk if it cools within its age: τ_cool = |E|/L ≤ t, E = ∫(u − Gm/r) dm over the gas and L its light where it turns convective (Rogers and others 2024, their equation 20). Otherwise it starts with the gas for which τ_cool = t, or the most the disk there holds in contact if that cools sooner, and the gas above leaves at once. Rogers and others (2024, p. 2) write that τ_cool is likely no longer than the life of the disk, as cooling times track a planet's age; the equality as the rule of the start is derived here from those words.
- A planet on which not 10^-9 of its core (`GONE`; chosen for play) would touch the disk, or whose sonic point lies within 1.001 of its core (`CRAMPED`; chosen for play), is left bare. The age counts from the sowing of the embryos at the birth of the disk (`SOWN`).
- Where no gas is left round a planet when the outflow starts, the detailed form bursts its whole envelope at once: the limit as that gas thins, the gas held in contact falling with it (derived here).
- An envelope at rest shines at least |E|/t, t its age at that moment (derived here from the same words).
- The core gives its heat to the envelope, 1 J per gram and kelvin, in step with the base of the gas within 10^5 years (`HELD`; Rogers and others 2024, their equation 21).
- The loss is at most what all the starlight the planet takes in can lift (`asksMore`; derived here).

## The pace of the disk

- The gas round a planet is that of the closed form of the disk ([disk-gas](disk-gas.md)) to its end. The outflow starts at its parting: the moment from which that gas falls by e in under a tenth of its age (`partingOf`, `PARTED`; chosen for play, after the tenth of its life in which a disk clears: Alexander and others 2014). It is found on 64 equal steps of the life of the disk, then twice on eighths of a step (`PARTINGS`, a setting of the reckoning: 512 move what is kept by a hundredth at most in 99 cases of 100, computed here).
- The gas a disk cut at ten million years still holds ([disk-end](disk-end.md)) falls on by e in each tenth of that age (chosen for play).
- The table sets the closed form beside one dimension ([disk-1d](disk-1d.md)), whose gas is followed for this until 10^-12 Suns are left: the time in which the gas at 0.1 AU falls by e from its parting, in thousand years, and the share of its gas a planet keeps as the disk clears, middle values of 12 disks (computed here):

| Star, Suns | Falls by e: closed form, one dimension | 5 Earths, 5 percent of gas, 0.1 AU | 3 Earths, 10 percent, 0.3 AU |
| ---------- | -------------------------------------- | ---------------------------------- | ---------------------------- |
| 0.1        | 28, 35                                 | 0.74, 0.83                         | 0.42, 0.52                   |
| 0.3        | 76, 79                                 | 0.43, 0.51                         | 0.22, 0.32                   |
| 0.5        | 108, 97                                | 0.24, 0.28                         | 0.11, 0.13                   |
| 1          | 188, 190                               | 0.08, 0.09                         | 0.03, 0.04                   |
| 2          | 284, 211                               | 0, 0                               | 0, 0                         |
| 3          | 183, 119                               | 0, 0                               | 0, 0                         |

- Disk by disk the two shares lie 1.2 to 1.5 times apart from 0.1 to 1 Sun, on the root mean square of the logarithm, where either keeps over a hundredth (computed here, 5 planets in 12 disks each). Close enough is a factor of two on the middle (chosen for play; `boiling.test.ts`).
- Rogers and others (2024) take 10^4 to 10^6 years for that fall, 10^5 as usual, and find what a planet keeps set by its cooling time over this pace (their section 4.3).
- The density of the middle plane where the planet stands is that of the closed form at its parting, times what is left of its surface from then on. A planet inside the inner edge of the gas is touched by the gas at 2.25 times that edge (`GROUND`; chosen for play).
- The planet is warmed by the dust of the disk as long as it hides the star, and by the star as it clears: T⁴ = T_disk⁴ + T_star⁴ e^(-τ_m), T_star from the light of every star the zone circles, each on its own track, τ_m the depth of the middle plane from the inner edge to the planet at the opacity of gas without dust, the light of the dust falling as (1 − e^(-τ_m))^(1/4) (after Rogers and others 2024, their equation 38; the last factor derived here).

## Hard light

- It reaches the gas of the planet once less than 10^22 atoms per cm² of disk lie between (`CLEAR`; Rogers and others 2024, their equation 26). The loss is then the larger of the outflow and πηR³F/GM, η 0.1 (`EFFICIENCY`; Owen and Wu 2017, their equation 19), R the radius of the photosphere at that time. The flux is that of [star-field](star-field.md).

## Known wrong

- What a planet keeps hangs on when its outflow starts. Begun once the gas falls by e in under a thirtieth of its age, planets round 0.3 and 1 Suns keep 0.6 to 0.9 of the gas on the median; begun at a third, 1.0 to 4.9 times it (computed here).
- That start is a share of the age, where Rogers and others (2024, their section 3.1) part the regimes by the cooling time of the envelope over the fall of the gas. An envelope here cools within its age at most, so their rule would start it at 0.2 to 0.4 of the life of the disk on the median, while the planet still takes gas (computed here): it needs growth and loss followed together.
- A body joined of parts of which one held as much gas as solids, and which itself holds less, has no record of heat: its outflow is reckoned anew from the parting of the disk, not from the merger.
