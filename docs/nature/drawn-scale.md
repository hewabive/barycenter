# The drawn scale

Code: `packages/nature/src/arranged.ts` (`PLANET_GAP`, `MOON_GAP`, `CLEARANCE`, `STAR_ROOM`, `HOLLOW`, `sweptShare`, `ranked`, `arranged`), `planets.ts` (`sweepTimeOf`), `schemed.ts` (`schemed`).
Tests: `packages/nature/test/world.test.ts`; census claims `census/claims/centres.ts`, `drawn.ts`.
Not here: the rule of motion and the survey, which has the real scale `orbits.md`; the look `../view/index.md`.

## The scheme

- The drawn scale is a scheme to look a system over, so it shows neither the stretch nor the tilt of an orbit (chosen for play). What circles a star goes in circles in one plane, that of its disks as drawn, and what circles any other body goes in circles over its equator, where its rings lie.
  - Each goes round the way it does in truth, forward or backward, and stands on the side of its centre where it stands in truth, so on a long oval it is quick on its circle where it is near its star.
  - An axis keeps its lean to the orbit, and a body turns the ground to its centre that it turns there in truth.
  - This is kept beside the orbit (`scheme` of a body), and the drawing alone reads it: light, heat and the flight follow the orbit itself.

## Whose circle shows

- What circles a star shows its circle by as much as it has swept its orbit: the shade of the line is the time the system has had over the time the body needs for it (`sweptShare`), and is full from one on (that a line tells it so is chosen for play). So the planets of an old system have circles, a body nearly there has a paler one that fills with age, and small bodies far out and most of a young system are points at their distance. A body that is chosen, or has something round it chosen, or whose name is pointed at shows its circle in full.
  - The time is that of Margot (2015, his equation 7, over 2√3 Hill radii), in units of 1.1·10⁵ years (`SWEEPING`): it grows with the orbit to the power 3/2 and with the mass circled to the power 5/6, and falls with the mass of the body to the power 4/3. He sets it against the life of the star; the age stands here instead (chosen for play), as the scheme shows the system at its hour and not what becomes of it.
  - A star has a circle in full, and so has each moon. Bodies on one orbit have that of the one that needs the least time.
  - At the age of the Solar System each of its eight planets has had more than ninety times its time, and Pluto 0.004 of it (computed here).

## Sizes, times and distances

- The conventional scale is worked out once and stored with the body; on the stub ([system](system.md)) the radius, the orbit, the year and the day of its planet stand in the place of those of the Earth.
  - A radius is the real one, relative to that of the Earth, raised to the power 0.45 (chosen for play), so a star is about eight times and a giant about three times as wide as an Earth. A period is relative to the year on the orbit where the light of the star is that of the Sun on the Earth, and a day to 24 hours, both raised to the power 0.6 (chosen for play).
  - An orbit around a star, the second one too, is the real one, relative to that same orbit, raised to the power 0.37, and the orbit of a moon grows with the square root of the real one (chosen for play).
  - An orbit is then moved outward to clear the body inside it, each with its ring and moons, by as much as these powers set the two apart, and by 0.5 (`PLANET_GAP`) around a star and 0.2 (`MOON_GAP`) around any other body at least (chosen for play), so orbits that lie close make one tight bundle and the gaps between such groups stay.
  - Bodies that have not swept their orbits share one lane between two that have, or the edges of a belt, as wide at least as the widest of them with its moons and one and a half times that gap, and each is laid in it by its real orbit, clear of what bounds the lane. So a thousand small bodies move the planets apart no more than one does, but two of them may pass through each other on the screen.
  - Each edge of a belt takes its place among the orbits by the same rule, so a body that goes round inside a belt is drawn inside it. A body carries the drawn edges and the period of each of its disks.
  - The nearest planet or moon stands at least 1.35 radii (`CLEARANCE`) of what it circles from its middle, with its own width beside that, and a star or a disk of a star 1.7 (`STAR_ROOM`; chosen for play). Where a body is wider than the one it circles, as a giant planet of a white dwarf, the wider of the two sets that room.
  - Where the power sets the first orbit or belt of a star beyond 3 (`HOLLOW`; chosen for play) drawn radii of that star, it stands at the geometric mean of the two, and all beyond it move inward by as much, so a white dwarf that has lost its near planets is not drawn in a wide void.
  - Each of these is rounded to the five digits kept as it is placed, up where the nearest would leave less than its room, and the next is placed from the rounded ones, so the room holds on the numbers a body is given.
