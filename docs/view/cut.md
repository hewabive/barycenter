# A body cut open

The section of a body and the notes beside it. What its zones are is in [section](../nature/section.md).
Code: `packages/client/src/cutaway.ts`, `notes.ts`, `keeps.ts`.
Tests: `packages/client/test/cutaway.test.ts`, `keeps.test.ts`.

## The cut

- A body under thick air is drawn wider than its ground by the share of the ground that air hides (`seenRadius`; `../nature/steam-air.md`), at either scale; in flight, where ships land, it is drawn to its ground. A button of the generator cuts the body in focus open, and the cut follows the focus.
- A wedge of a quarter turn around the axis of spin is taken out of the body facing the camera, so the surface turns on while the opening stays toward the eye; the shaders of a star and of a body throw away what lies in the wedge, and its two faces are half discs drawn with the zones the core gives for the section of the body, in their real sizes and flattened with the body.
- A zone has a color for what it is made of, iron, each form of rock and ice, molten rock, sea, hot water, metallic hydrogen, air in the color of its fog, gas tinted with the body, the zones of a star and the layers of a remnant, brighter where it is hotter; iron and rock also take on the color of their glow. A stirred zone shows cells that drift with the clock of the clouds, a solid one a fine grain and a still fluid fine rings, and a thin dark line parts two zones.
- Where a star burns, the faces glow, yellow for hydrogen and blue for helium. A small body that is not round is cut along its own outline. While a body is cut its glare, prominences and the haze over its edge are not drawn and its rings fade to three tenths. Under gas the notes tell solid rock and iron, molten ones, and those deeper than their melting is known.
- Beside the body a column of notes names each zone and each burning shell, with what it is, where it lies, its temperatures and the pressure at its foot, each joined by a line to a point on a face; the notes stay on their side of the body until it is short of room and the other has 60 pixels more (`NOTE_SWAY`; chosen for play), as do the face they point to and their order from the outermost zone or from the innermost until the body leans the other way by 0.15 of its radius on the screen (`NOTE_TILT`; chosen for play), so nothing leaps while the body is turned.
- The notes are stacked by their measured heights, give only names on a narrow screen and hide while the body is narrower than 100 pixels. Under gas each form of rock has a note of its own, named as in a solid body, upper mantle, transition zone and lower mantle, and rock of a single form is the rock core. Turning the cut on or making another body the focus draws the camera back until the body leaves room for the notes beside it, and a link from the generator keeps the cut. A black hole is not cut and says so.
- The outermost zone of a body cut under thick air is named by the gas that leads that air by mass, steam where it is water, and its note gives each gas of a hundredth of the air or more. The core gives the zone from 0.1 bar of air up (`../nature/steam-air.md`), and the cut shows of it what lies inside the body as drawn. Depths in the notes are counted from the ground, and of the air its height is told.

## Known wrong

- In the realistic view the colors of a cut and of the tracks go through the curve of the film as if they were light, so they are darker than in the plain view: a full tone comes out at 0.63 of itself (computed here).
