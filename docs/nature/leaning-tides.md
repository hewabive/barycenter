# Tides of leaning moons

Which way the tide carries a moon by the lean of its orbit and the turning of its planet, and which part of that tide meets a yield in gas. How far a yield carries it is in [moon-tides](moon-tides.md), the yield itself in [gas-yield](gas-yield.md).
Code: `packages/nature/src/leans.ts` (`partsOf`, `partsAround`, `leanOf`, `pushOf`, `wavedAt`, `WAVES_REACH`), `tides.ts` (`pathOf`, `hemOf`, `strandedOf`, `arrivalOf`), `momentum.ts` (`marched`), `system.ts` (`swayed`).
Tests: `packages/nature/test/leans.test.ts`, `tides.test.ts`, `momentum.test.ts`.

## Five parts

- The tide of a moon on a round orbit that leans by i to the equator of its planet is five tides. Seen from the turning planet they beat at 2n − mΩ, n being the rate the moon circles, Ω the rate the planet turns and m 2, 1, 0, −1 and −2. Their shares are c⁸, 4c⁶s², 6c⁴s⁴, 4c²s⁶ and s⁸, c and s being the cosine and the sine of i/2 (derived here, from the potential of the tide turned to the axis of the planet; `leans.test.ts` reads them off that potential).
- A part draws the moon in where it beats forward, 2n above mΩ, and pushes it out where it beats backward. The push is the sum of the parts, each with its share and its yield. A solid planet yields alike to all five (chosen for play).
- So an upright moon goes out where it circles slower than its planet turns and in where it circles faster, at the full pace. One that goes straight backward is drawn in at every distance round a solid planet, as fast as a forward one there is pushed out.
- Inside the Laplace radius the lean is that of the orbit to the equator, its `tip`. Beyond it the orbit keeps its lean to the orbit of the planet while it swings about it, and the shares are their mean over that swing.
- Once the star holds the planet the turning counts as none, so round a solid planet every part draws in.

## In gas

- Only a part that beats under twice the rate the planet turns (`WAVES_REACH`) meets the inertial waves that make a body in gas yield (Ogilvie 2014). A part that beats faster moves nothing here: what is left to it is the tide of a bulge that follows the moon, which convection drags far less.
- The tide of the bulge is taken as none. By the scalings of Ogilvie (2014, his equation 28, which leaves out factors of order one) a Jupiter of today yields 4·10^-11 to it where convection drags a fast tide less by the first power of its beat, and 10^-15 where it does by the second, which more of the theory he cites favours. One that glows with 10^-5 Suns yields 3·10^-8 and 2·10^-11 (computed here). The waves give a Jupiter 10^-5.
- So an upright moon that circles over twice as fast as its planet turns stays where it is, as does one that goes straight backward, and as every moon does of a planet in gas its star holds.
- Here the model parts from Barnes and O'Brien (2002). They give a giant one Love number of 0.51 and one quality factor of 10^5 at every beat, so that HD 209458b, held by its star, draws in every moon of over 7·10^-7 Earths within 5 billion years. That mass goes as one over the yield: with the 4·10^-11 above it would be some 0.1 Earths (computed here).
- That a held giant keeps its moons hangs on this alone. A core that yields as Remus and others (2012) let those of Jupiter and Saturn do, or helium that rains out in the gas (Ogilvie 2014), would drag the bulge at every beat and draw the moons in as Barnes and O'Brien say.
- A part that has stopped meeting the waves meets them again once its beat is 1 percent inside that edge (`WAVES_SLACK`, 0.01; chosen for play). So a moon at the edge, round a planet its star turns faster, follows the edge in by small steps. Moons that press on each other or are caught keep the same count, each for itself, and the row stops as the next of them comes to that edge, so one that comes down after another keeps its room (`leans.test.ts`). The heaviest rests until its planet has come to the rate it is held at, and follows then.
- The parts yield as 9 − m² (`wavedAt`): 1.6 times the yield of the first for m of 1 and −1 and 1.8 times for 0. That is the ratio of their averages over the beats at any size and density of the core, without the term in 4 − m², which only tilts the axis or changes the turning and heats nothing (Ogilvie 2013, his equation B1).
- A brown dwarf, whose yield is told and not that of waves, yields alike to all five, as a solid body does.

## At the Laplace radius

- A moon that is pushed out inside the Laplace radius and drawn in beyond it comes to that radius from either side and rests on it, for as long as the two pushes stand against each other. It is laid on the radius itself, so no step carries it over and back.
- A moon born with its planet goes about it the way it spins, on both sides of the radius. The bulge and the star do not tell a pole from its opposite, so of the two ways round in the plane that lasts such a moon has the one within a right angle of the spin (Tremaine and others 2009, their equations 20). Beyond the radius of a planet that leans past 90° it circles backward to the year and leans to the equator by 180° less the lean of the planet.
- So it rests on the radius only where its planet leans by 76.8 to 103.2°, or by 68.6 to 111.4° in gas (computed here).
- The heaviest moon, if born beyond the radius of a planet that leans so far, is drawn in while the planet turns as one with no moon. From the radius on, or from where it is torn if that is farther out, the two keep their momentum between them ([moon-tides](moon-tides.md)), so a fall leaves the planet all the orbit held there (`arrivalOf`; test "a moon that falls leaves its planet all it holds").

## Checks

- Triton leans 157.3° and circles at 0.114 of the rate Neptune turns. Its last part, 0.85 of the whole, beats at 2.23 times that rate and meets no waves; it is drawn in at 0.23 of the full pace, almost all by the part of m = −1. With the 1.1 to 4.6·10^-5 that bound Neptune (Zhang and Hamilton 2008) it comes nearer by 0.5 to 2.1 percent in 4.5 billion years.

## Known wrong

- The heaviest moon, where it shares its momentum with the planet, is moved as an upright one whatever the lean of the planet: beyond the Laplace radius of a solid planet its push should be 2 percent less where that planet leans as the Earth, 21 percent less at 45°, 52 at 60° and all of it at 76.8° (computed here).
- What an orbit loses beyond the radius of a planet that leans by 76.8 to 103.2° goes to the planet across its spin and rights it, as the tide acts between the two alone (derived here). Here the lean stays, and that part is lost: 29 percent of what the orbit held for a moon born at twice the radius.
- From 0.9 to 1.25 of the radius of a planet that leans by 68.875 to 111.125° no round orbit lasts, and moons that drift in through there swing in stretch, in one run up to 0.45 (Tremaine and others 2009). Here they come through on their round orbit.
- The yield of waves changes with the beat by orders of magnitude around its average (Ogilvie 2013), and Triton hangs on one part at one beat, so its pace is no surer than that.
- The core of a giant yields of itself at every beat (Remus and others 2012), also to the parts that meet no waves. Its share is not told apart from that of the waves, so those parts are given none of it.
- A tide also turns the plane of a leaning orbit and rounds it. Here the lean of a moon stays as it is born, and its stretch is lost by the tide in the moon alone.
