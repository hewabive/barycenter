# Gas a body holds

Which gas a solid body can hold: inside the frost line the gas its own wind leaves, beyond it and for light gas what its grip keeps, in the books of [gases](gases.md). Comparisons, E8 and E9: `evidence/gases.md`.
Code: `packages/nature/src/blowing.ts` (`blownOver`), `physics.ts` (`holdsGas`, `windShare`, `vaporStands`, `gripOf`, `WIND_SPAN`, `WIND_UNBOUND`, `LOOSE_GRIP`, `EXOBASE`).
Tests: `packages/nature/test/wind.test.ts`; gate `solar` (`rows.ts`).

## Rules

### G9 Gas held inside the frost line (`holdsGas`)

- All but hydrogen, helium and steam (G11) are held where their own wind leaves them 10^9 years (`WIND_SPAN`). An isothermal gas, at the black-body heat of the lamps then, blows off its ground at ρc(λ/2)²e^(1.5−λ) (Lehmer and others 2017, equation A8; Arnscheidt and others 2019), ρ its density there, c its speed of sound, λ a molecule's weight times the escape speed squared over 2kT.
- It is the most there can be, as air cools. Its column is its pressure over the pull and its density its pressure over c², so the pressure drops out: it lasts 4R/(cλ³) e^(λ−1.5), R the radius (derived here; E8). Under λ 2 (`WIND_UNBOUND`), where the sonic point meets the ground, it is unbound.
- A gas under the bound goes at once from the air and, once the last magma ocean froze, from what the rock gave off; what comes later is judged by the light of its time.
- A body that at no step of its past holds carbon dioxide, at the hottest it has been then, keeps no such gas and its climate is not followed (chosen for play).

### G10 Grip of light gas and of bodies from beyond the line (`gripOf`)

- Lost when the escape speed is under 4.8 times the speed of that gas at the exobase (0.8, `LOOSE_GRIP`, of 6, `ESCAPE_MARGIN`): the Earth loses helium and Titan keeps its methane (a check against them).
- The exobase is 1000 K (`EXOBASE`) on the Earth (a check against the Earth) and goes with the square of the balance temperature, so with the root of the light, never below it: the line between bodies that keep a gas and lose it runs where light grows with the fourth power of the escape speed, as Zahnle and Catling (2017) find. Taken at the hottest the body has been.
- A body keeps any gas of this rule only while its escape speed is over 6 times the speed of nitrogen there. Beyond the frost line whether it kept air at all is drawn, with a chance of that ratio over 6 less 0.6, so the more likely the better it holds nitrogen (chosen for play; E9).

### G11 The wind of steam off water (`blowing.ts`)

- Water outside the rock feeds a wind of its own steam at the pace of G9, p/c·(λ/2)²e^(1.5−λ), p the pressure of the steam at the ground. It is held down twice:
  - by what ice or water gives off into empty space, p/(c√(2π)) (Hayne and Aharonson 2015, equation 15);
  - by the light, a quarter of what falls over the orbit, over 2.5·10^6 J/kg (`EVAPORATION`) and the work against the pull (Lehmer and others 2017, equation A9).
- The light that drives it is that of the lamps alone ([light](light.md)). What falls on a growing body ([climb](climb.md)) warms its ground and may hold its water aloft, but lifts none, as it is set free at the ground and not taken high in the steam.
  - Bierson and Nimmo (2020, their section 1.1 and appendix A) put the heat of growth into the balance of the ground and lose water by a wind off the sea at the heat of that ground. By the pace above, at 355 K, a black body of 901 W/m², a body of 0.08 Earths has λ 53 and loses next to nothing (computed here).
  - In their 0.3 million years of growth one at λ 20, 0.016 to 0.021 Earths at 3000 to 1800 kg/m³, loses half or more of its mass and one at λ 25 under a hundredth; at 273 K the edge is at λ 15, 0.007 to 0.009 Earths (computed here). So small bodies and moons keep water their wind would take.
- p is that over water or ice ([vapor](vapor.md)) at the heat of ground without air ([rock](rock.md) K4, `airlessGround`), of ice on a body of ice alone.
  - Past the light at which steam condenses ([steam](steam.md)), or over a magma ocean, all water is aloft. The wind then starts at the level the light is sent from, with the heat, the pull and the vapor pressure there, over the square of the share of the pull that is left ([runaway](runaway.md); `windFrom`). So it does over an open sea whose air has swollen, where that is more than the wind off its ground.
  - The light pays for each kilogram from the ground on, wherever its wind starts, so a high level makes none cheaper. Once the light goes into the wind, the ground no longer holds it back: at 1374, 1821 and 2179 K for 0.0268, 0.05 and 0.08 Earths around a Sun (computed here).
  - A wind as warm as the ground, by which Arnscheidt and others (2019, their equation 9) let water go, is an upper bound, as they say themselves: steam cools as it rises. By that equation a world of 0.08 Earths has 10^-4 of the wind their figure 3 shows; with c² 1.33 times larger, the speed of sound of gas that keeps its heat, it has 0.9 to 1.2 of it. That the figure was drawn so is inferred here; their text says isothermal.
- The last of any water is aloft too, once it weighs less than the vapor over it would. Vapor reaches c²/g up, or the body's radius where that is less, at λ under 1 (derived here); half or twice that radius moves nothing a body keeps, as so little is gone in minutes or in hours alike (computed here).
- Frozen water leaves its rock behind as dust and then gives off only d/(d + h) of that, h the depth of the dust and d its grain, 10^-4 m (`GRAIN`), of 1700 kg/m³ (`CRUST_DENSE`; Hayne and Aharonson 2015, equation 17 and table 1), with the rock the body was made of for its ice. Ice alone leaves none. None lies on a body still gathering, which is covered anew, nor on water that melts (chosen for play).
- The pace is followed through a step of the past (`water.md` W1) in closed form as the water wanes. So what is lost does not hang on the step.
  - The step is halved until each pace, that through the dust among them, lies within e^0.5 at the start, the middle and the end of a part (`PACE_STEP`), or the three take the same water within 10^-4 of it (`LOSS_CLOSE`; numerical settings). The middle has a width between those of the ends, by its mass, or its own where its mass lies outside theirs. The part then goes by the mean of the three paces, the middle counted four times.
  - A body read within a step may so show more lost than at the end of that step: at most 3·10^-5 of its water on a moon of 1.8·10^-5 Earths born near a giant 4 to 5 million years old (computed here).
  - Steam swells the more the more of it there is, so its wind falls by powers of ten as it thins. Where that wind would take the water within a part (`SWIFT`), the part is walked in the water itself, by e^0.5 at a time and by its slope near the end, to where the wind carries off what falls in (`runOver`; numerical settings). One step then leaves within 3 percent of what fine steps leave in even light, and within 10 where the light changes by a fifth (tests "water that falls into a swift wind" and "water a wind turns over").
  - The walk takes the wind and what falls in at the end of the part. Its water counts as at rest there if it gets there in a twentieth of the part (`RUN_EARLY`), and sooner the more the wind and the water change over it. Else the wind on that water may drift by e^0.125 at most over the part (`RUN_DRIFT`; numerical settings), or the part is halved. Water that has not come to rest is then walked again in the state of the middle (test "a wind that comes, goes or loses").
  - A part is also halved where its end is bare rock under the ice it begins with and icy under all it brings, as rock is warmer than ice under one light. A small moon that grows for 40 million years so keeps or loses its ice alike at every detail (test "the water a wind leaves on a growing body").
  - The width goes by the water held, between the body with none of it and with all.
  - A walk that comes to its limit of rounds (`WALK_ROUNDS`, `RUN_ROUNDS`; numerical settings) ends there and is told as the solver `wind` in the census.
  - It is cut into 512 parts at most (`PARTS_MOST`; a numerical setting). Only a body that grows on the edge where its water goes aloft needs them.
  - What is left goes at once when it is under 1 Pa (`TRACE_AIR`) and under 10^-6 (`LOSS_LEAST`) of all gathered. A body under 10^-6 of its whole mass (`LEAST_GROWN`) loses none, as its width is reckoned no less than at that (numerical settings).
- Steam as warm all the way up is the most there can be: steam that stays saturated as it cools loses next to nothing (Lehmer and others 2017, section 2.2; Bierson and others 2023). So a body may keep more water than here, never less by this law.
- Vapor stands over water where its wind takes under a hundredth (`VAPOR_THINNED`; chosen for play) of what the water gives to empty space, λ over 10.3.

## How close is close enough

- `wind.test.ts`: the Moon and Charon lose nitrogen, the Moon oxygen, Ceres carbon dioxide; the Moon and Mercury keep carbon dioxide, Mercury, Mars, Ganymede, Titan, Triton and Pluto nitrogen; bounds 38 to 43, within 0.5 among the three gases.
- `wind.test.ts`, water:
  - "warm water leaves": Ganymede, Titan and Callisto at 275 to 300 K within 4 percent of equation A8, 0.35 to 0.47 km in a million years for Ganymede at 300 K.
  - "the water of a moon lasts": a Europa of 2000 kg/m³ and 40 percent water keeps some for 10^9 years from within 12 percent of the 1.49 and 0.74 AU of a Sun that Lehmer and others (2017) print for Bond albedos of 0.2 and 0.8, a Ganymede at the 1.05 AU where theirs does; a sea of 273 K lasts on 0.0268 Earths, as Arnscheidt and others (2019) print, and not on half of that.
  - "the water a wind leaves": 10^-3 of the water from detail 1 to 16, 3·10^-3 on moons of 10^-9 to 3·10^-8 Earths.
- Gate `solar`: Mercury, the Moon, Ganymede and Europa without air, at most the 10^-6 bar the gate reads, as each holds under 10^-10 bar: Mercury under 10^-12 from Mariner 10, the Moon about 2·10^5 atoms per cm³ at night and Europa 10^7.5 (Stern 1999), Ganymede about 10^15 molecules of water per cm² (Roth and others 2021), at the temperatures they give (computed here); Titan 73 to 103 K, held down by issue #68 (`greenhouse.md`).

## Known wrong

- The Europa above keeps its water from 1.63 and 0.82 AU, 9 percent farther out than printed, and a sea of 273 K lasts from 0.021 Earths, where Arnscheidt and others (2019) print 0.0268, which their equation 9 does not give as printed (computed here; G11).
- All water goes aloft under a black body of 262 K on Ganymede and 261 on Europa where next to none lies, but of 308 and 692 K under 1000 bar of its steam (computed here), where Bierson and others (2023) find 260 for any moon. They leave out that the air of a light body swells and sends out more light ([runaway](runaway.md)).
- The loss has a peak a factor of 1.6 wide in water, just before the wind takes all the light it can. The walk goes by e^0.5 and may step over it. A growing body of 0.0248 Earths, 0.45 of it water, under 1800 W/m² then keeps 0.0655 of its mass in water, and 0.0618 by steps a tenth as long; under 1100 and 1400 W/m² the two agree within 0.0001 (computed here).
- What falls on a moon does not warm it, and no dust lies on ice that has parted from its rock but the dust of the whole body.
