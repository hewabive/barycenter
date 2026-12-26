# Spins, leans and moons of struck planets

The last impacts of a planet set its day, the lean of its axis and its moon. What one impact leaves is in [giant-impacts](giant-impacts.md).
Code: `packages/nature/src/lots.ts` (`finishOf`, `ICY_MOONS`, `ICY_MOONS_MOST`), `strike.ts` (`drawStrike`, `stirredSpin`, `isolationOf`), `system.ts` (`MAX_TILT`).
Tests: `packages/nature/test/strike.test.ts`, `taken.test.ts`, `turning.test.ts`.

## Which impacts

- A planet of the module that merged after the gas has the impacts of its own record ([encounters](encounters.md)), one after another: the masses and the speed of each are those of the merger. Drawn are only where the smaller body hits and from which side: b² even up to the b at which the two still merge at that speed, as the module takes every meeting for a merger, and the plane any way. Where none would merge at that speed they meet nearly head on (chosen for play).
- The spin goes from one impact into the next, held to what the figure of the planet bears. A solid planet begins with the spin drawn for a body struck ([giant-impacts](giant-impacts.md)), a planet in gas with the day drawn for it, upright.
- The last impact gives the day and the moon, and the spin before it the day until then. A moon of an earlier impact is taken to be lost in the next (chosen for play). A planet in gas keeps the moons drawn for it.
- The lighter part holds some two fifths of both in the middle over the planets of the module (computed here), where the impact drawn has 0.16. In the runs of Chambers (2001) the heaviest body to strike a planet has 0.67 of the mass it strikes in the middle, 0.40 of both.
- A solid planet with no merger after the gas, as heavy as an embryo or heavier, is finished by a giant impact drawn whole, as its disk had such impacts too. An embryo has 0.16 Earths times its distance in AU to the power 3/4: the mass at which it has taken in what it can reach (Kokubo and Genda 2010, their equation 2), for the disk they take, used around every star and with no ice added to it beyond the frost line (unchecked).
- A lighter rocky one with no merger has no impact, no moon but small ones, and keeps the day drawn for it, 8 to 63 hours, or 20 to 250 days once in eight (chosen for play).
- A lighter icy one below a fifth of an Earth with no merger is struck eight times in ten (chosen for play, as the largest bodies of the Kuiper belt nearly all have a moon, up to the 2.8·10^-3 Earths of Eris; above that it is unchecked): at the speed of escape, as such bodies meet (Arakawa and others 2019), turning before with the day drawn for it, its axis any way, and its impact drawn again until it leaves a moon.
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
- It is asked as the last impact leaves them, round a Sun over the whole range of its disks (`turning.test.ts`), and in made systems at 0.2 billion years of those their star does not hold (`taken.test.ts`).
- Held to what the figures here bear, the spins of Kokubo and Genda have 0.239 in the root mean square (worked out here from their table 2). The impacts told by the records leave rocky planets within a tenth of that before moons and tides take their part, and no rule is fitted to it.
- Nothing holds the day a firm planet is drawn with to the limit of its figure ([layers](layers.md)); `census/claims/stars.ts` finds none past it.

## The moon

- The heaviest moon of a rocky planet is a few hundredths of it. Of the rocky planets above half an Earth 2 to 25 in a hundred have a moon of over half the Moon at 0.2 billion years, at any distance (the next range, used here for heavier planets alone).
- Of all rocky planets at 0.5 to 4 AU as heavy as Mercury or heavier, one in forty-five to one in four weigh over half an Earth and have such a moon, the range Elser and others (2011, their section 5) give for the planets their disks grow, light ones counted, with one in twelve as the likeliest, the upper end with the scatter of the count. It is asked of made systems with stars of any mass (`taken.test.ts`), where theirs all have one Sun.
- Over all the model stands near the low end of that share, as most of its planets lie nearer to their star, where a moon has less room.
- The limits of Nakajima and others (2022) leave no moon to rocky planets above six Earths or icy ones above one (`strike.test.ts`), and a moon that would lie beyond the hold its star leaves the planet is not there.

## Left out

- What turns an axis later. The tide of its star rights a planet as it brakes it: here a planet its star holds stands upright ([spin-lock](spin-lock.md)), and one still on its way keeps the lean it was left with.
- The axis of a planet with no large moon wanders where its turning about falls in step with that of its orbit: that of the Earth would, from 0 to 85 degrees, but for the Moon, and that of Mars does, from 0 to 60 (Laskar and others 1993 and Laskar and Robutel 1993, not read, through Williams and Kasting 1997). Such a step is held to lean Saturn and maybe Uranus too (unchecked). Here an axis stays as it was left.
- Impacts while the gas is there, the spin of the lighter body, and the momentum a planet in gas loses with gas that flows off.

## Known wrong

- Round a Sun, the lightest disks, which alone leave rocky planets at 0.5 to 4 AU, give 0.31 to 0.33 of them a large moon (computed here, lightest twentieth of the disks), over the one in four at the upper end of Elser and others (2011) and under the one in three they name as the best case when the mass of a moon is uncertain too. Lighter stars grow lighter planets there and give less. Made systems at 0.2 billion years give less than any star of 0.3 to 1 Sun does by its layouts, and why is not traced.
