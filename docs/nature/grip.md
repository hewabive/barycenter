# Gas a body holds

Which gas a solid body can hold: inside the frost line the gas its own wind leaves, beyond it and for light gas what its grip keeps, in the books of [gases](gases.md). Comparisons, E8 and E9: `evidence/gases.md`.
Code: `packages/nature/src/physics.ts` (`holdsGas`, `gripOf`, `WIND_SPAN`, `WIND_UNBOUND`, `LOOSE_GRIP`, `EXOBASE`).
Tests: `packages/nature/test/wind.test.ts`; gate `solar` (`rows.ts`).

## Rules

### G9 Gas held inside the frost line (`holdsGas`)

- All but hydrogen, helium and steam (`water.md` W2) are held where their own wind leaves them 10^9 years (`WIND_SPAN`). An isothermal gas, at the black-body heat of the lamps then, blows off its ground at ρc(λ/2)²e^(1.5−λ) (Lehmer and others 2017, equation A8; Arnscheidt and others 2019), ρ its density there, c its speed of sound, λ a molecule's weight times the escape speed squared over 2kT.
- It is the most there can be, as air cools. Its column is its pressure over the pull and its density its pressure over c², so the pressure drops out: it lasts 4R/(cλ³) e^(λ−1.5), R the radius (derived here; E8). Under λ 2 (`WIND_UNBOUND`), where the sonic point meets the ground, it is unbound.
- A gas under the bound goes at once from the air and, once the last magma ocean froze, from what the rock gave off; what comes later is judged by the light of its time.
- A body that at no step of its past holds carbon dioxide, at the hottest it has been then, keeps no such gas and its climate is not followed (chosen for play).

### G10 Grip of light gas and of bodies from beyond the line (`gripOf`)

- Lost when the escape speed is under 4.8 times the speed of that gas at the exobase (0.8, `LOOSE_GRIP`, of 6, `ESCAPE_MARGIN`): the Earth loses helium and Titan keeps its methane (a check against them).
- The exobase is 1000 K (`EXOBASE`) on the Earth (a check against the Earth) and goes with the square of the balance temperature, so with the root of the light, never below it: the line between bodies that keep a gas and lose it runs where light grows with the fourth power of the escape speed, as Zahnle and Catling (2017) find. Taken at the hottest the body has been.
- A body keeps any gas of this rule only while its escape speed is over 6 times the speed of nitrogen there. Beyond the frost line whether it kept air at all is drawn, with a chance of that ratio over 6 less 0.6, so the more likely the better it holds nitrogen (chosen for play; E9).

## How close is close enough

- `wind.test.ts`: the Moon and Charon lose nitrogen, the Moon oxygen, Ceres carbon dioxide; the Moon and Mercury keep carbon dioxide, Mercury, Mars, Ganymede, Titan, Triton and Pluto nitrogen; bounds 38 to 43, within 0.5 among the three gases.
- Gate `solar`: Mercury, the Moon, Ganymede and Europa without air, at most the 10^-6 bar the gate reads, as each holds under 10^-10 bar: Mercury under 10^-12 from Mariner 10, the Moon about 2·10^5 atoms per cm³ at night and Europa 10^7.5 (Stern 1999), Ganymede about 10^15 molecules of water per cm² (Roth and others 2021), at the temperatures they give (computed here); Titan 73 to 103 K, held down by issue #68 (`greenhouse.md`).
