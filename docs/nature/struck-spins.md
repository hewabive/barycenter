# Spins, leans and moons of struck planets

The last impacts of a planet set its day, the lean of its axis and its moon. What one impact leaves is in [giant-impacts](giant-impacts.md).
Code: `packages/nature/src/lots.ts` (`finishOf`, `ICY_MOONS`, `ICY_MOONS_MOST`), `strike.ts` (`drawStrike`, `stirredSpin`, `isolationOf`), `system.ts` (`MAX_TILT`).
Tests: `packages/nature/test/strike.test.ts`, the six `taken*.test.ts`, `turning.test.ts`.

## Which impacts

- A planet of the module has the impacts of its own record, those in the gas ([forming](forming.md)) and those after it ([encounters](encounters.md)), one after another, and none its record does not hold: the masses and the speed of each are those of the merger.
- One with over a hundredth of its mass in gas (`GAS_BEARING`; chosen for play) has only those after the gas, as it turns with the gas it drew.
- Drawn are only where the smaller body hits and from which side: b² even up to the b at which the two still merge at that speed, as the module takes every meeting for a merger, and the plane any way. Where none would merge at that speed they meet nearly head on (chosen for play).
- The spin goes from one impact into the next, held to what the figure of the planet bears. A solid planet begins with the spin drawn for a body struck ([giant-impacts](giant-impacts.md)), a planet in gas with the day drawn for it, upright.
- The last impact gives the day and the moon, and the spin before it the day until then. A moon of an earlier impact is taken to be lost in the next (chosen for play). A planet in gas keeps the moons drawn for it.
- The lighter part holds some two fifths of both in the middle over the planets of the module (computed here), where the impact drawn has 0.16. In the runs of Chambers (2001) the heaviest body to strike a planet has 0.67 of the mass it strikes in the middle, 0.40 of both.
- What a planet eats after its last impact brings neither turn nor moon (chosen for play): with its angular momentum kept it turns slower as it grows, and a moon keeps its own mass and draws in as one over that of the planet. One so drawn in to where the planet tears it is not made, nor the ring it would leave (chosen for play).
- In the zones laid by fits, which have no record, a solid planet as heavy as an embryo or heavier is finished by a giant impact drawn whole. An embryo has 0.16 Earths times its distance in AU to the power 3/4: the mass at which it has taken in what it can reach (Kokubo and Genda 2010, their equation 2), for the disk they take, used around every star and with no ice added to it beyond the frost line (unchecked).
- A rocky one with no merger, or lighter than an embryo where there is no record, has no impact, no moon but small ones, and keeps the day drawn for it, 8 to 63 hours, or 20 to 250 days once in eight (chosen for play).
- An icy one below a fifth of an Earth with no merger is struck eight times in ten (chosen for play, as the largest bodies of the Kuiper belt nearly all have a moon, up to the 2.8·10^-3 Earths of Eris; above that it is unchecked): at the speed of escape, as such bodies meet (Arakawa and others 2019), turning before with the day drawn for it, its axis any way, and its impact drawn again until it leaves a moon.
- The moon and the day are taken as shares of the planet, its distance and the rate of √(GM/R³), with the mass of the planet for that of the two bodies. From then on the planet turns with what the impact left it, and before it is whole with the day it had before it, no faster than its figure then allows. The moon circles over its equator. A body that shares the orbit of a planet is struck too and keeps no moon (chosen for play).
- The impacts are drawn from a stream of their own, seeded by the planet.

## The lean

- The axis of a struck planet points along the momentum it is left with. Impacts come from all sides, as the bodies meet at heights far over their own size, so the axis of a solid planet points any way: a lean ε comes as ½ sin ε, one in twenty leans by under 0.45 radians and one in two turns backward (worked out here). Kokubo and Genda (2010, their figure 3) find that in 50 runs whether or not all impacts merge, Chambers (2001, his section 4.4) and Miguel and Brunini (2010) find it too, Chambers by the one or two heaviest impacts.
- A planet in gas adds its impacts to the spin it had, so a heavy one keeps its axis against a light body: an upright Uranus struck by one Earth at the speed of escape leans past 80 degrees in one draw of four, one struck by a hundredth of an Earth by under 2 degrees (computed here; `strike.test.ts`).
- A planet no impact struck leans by up to 0.45 radians, even in the angle, with no cause (`MAX_TILT`; chosen for play).
- The rocky planets of the Sun speak neither for this nor against it: their axes are not those of their birth (Chambers 2001, his section 4.4; Miguel and Brunini 2010), so Mars, the Earth and Venus standing nearly upright today say nothing of how impacts left them.

## The day

- The spin so drawn is likely too fast. Kokubo and Genda (2010) lose none of it with what impacts throw off, and say that it would slow their planets; Chambers (2001) puts all the momentum into the spin and calls his days too short for the same reason; Rufu and others (2017), who count it, find one like the Earth turning in 5.9 hours after 10 to 30 small impacts, with no law that could be used; Miguel and Brunini (2010, read in part) have 10 to 10^4 hours.
- Nothing observed decides how fast: of the rocky planets of the Sun only Mars, with no giant impact, keeps the spin of its birth.
- The model is held between the two works: over the 0.08 of M√(GMR) in the root mean square at which the Earth of Rufu and others gains no more, and under the 0.285 of Kokubo and Genda, 2.35 an hour in even balls of 3000 kg/m³. That is asked of merged rocky planets above a fifth of an Earth, with their moons.
- It is asked of planets that merge from the protoplanets of Kokubo and Genda (2010), as the last impact leaves them (`turning.test.ts`) and at 0.2 billion years where their star does not hold them (`taken.test.ts`).
- It is asked of made systems alone too (`taken-spins.test.ts`), over a range wider by twice the scatter of their count, as they are few, and of all of them together, as a few fast ones carry the mean: each part of a spin falls as a Gaussian, whichever way it points (Kokubo and Genda 2010), so the mean square of n spins scatters by √(2/3n) of itself.
- Held to what the figures here bear, the spins of Kokubo and Genda have 0.239 in the root mean square (worked out here from their table 2). The impacts told by the records leave rocky planets within a tenth of that before moons and tides take their part, and no rule is fitted to it.
- Nothing holds the day a firm planet is drawn with to the limit of its figure ([layers](layers.md)); `census/claims/stars.ts` finds none past it.

## The moon

- The heaviest moon of a rocky planet is a few hundredths of it. Of the rocky planets above half an Earth 2 to 25 in a hundred have a moon of over half the Moon at 0.2 billion years, at any distance (the next range, used here for heavier planets alone).
- Of all rocky planets at 0.5 to 4 AU as heavy as Mercury or heavier, one in forty-five to one in four weigh over half an Earth and have such a moon, the range Elser and others (2011, their section 5) give for the planets their disks grow, light ones counted, with one in twelve as the likeliest.
- Both ranges are asked of worlds given by hand (`taken.test.ts`), and their upper ends of made systems alone, by the scatter of the count (four `taken-*.test.ts`), though these have stars of any mass where theirs all have one Sun. The census asks the second of made systems alone: its upper end by twice that scatter (claim `mooned`), its lower end as it stands (`large-moons`).
- The limits of Nakajima and others (2022) leave no moon to rocky planets above six Earths or icy ones above one (`strike.test.ts`), and a moon that would lie beyond the hold its star leaves the planet is not there.

## Left out

- What turns an axis later. The tide of its star rights a planet as it brakes it: here a planet its star holds stands upright ([spin-lock](spin-lock.md)), and one still on its way keeps the lean it was left with.
- The axis of a planet with no large moon wanders where its turning about falls in step with that of its orbit: that of the Earth would, from 0 to 85 degrees, but for the Moon, and that of Mars does, from 0 to 60 (Laskar and others 1993 and Laskar and Robutel 1993, not read, through Williams and Kasting 1997). Such a step is held to lean Saturn and maybe Uranus too (unchecked). Here an axis stays as it was left.
- Impacts while the gas is there, the spin of the lighter body, and the momentum a planet in gas loses with gas that flows off.

## Known wrong

- Of the planets that merge from the protoplanets of Kokubo and Genda (2010) 0.26 weigh over half an Earth and have a large moon as the last impact leaves them (54 of 211 in 50 runs, computed here). That is at the upper end of Elser and others (2011), one in four, and under the one in three they name as the best case when the mass of a moon is uncertain too. At 0.2 billion years it is 0.20 (computed here).
