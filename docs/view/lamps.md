# Light on bodies

Which lights fall on a body, the shadows other bodies throw on it, and how a body too small for a ball is drawn.
Code: `packages/client/src/bodies.ts`, `bared.ts`, `looks.ts`, `shaders.ts`.
Tests: `packages/client/test/bared.test.ts`, `looks.test.ts`.

## Lamps

- A body is lit by up to two lamps: of the bodies it circles, up the chain to the centre, the two whose light an eye sees best where the body stands. A lamp has a direction and a strength, found every frame from where the two bodies stand, and a color fixed with the body, so the second lamp costs a pixel two dot products.
- A lamp that is not a star takes its color from the heat it sends out at, which the core gives under thick air, and from the heat of its ground where it has none; the glow an eye sees in the panel, the bodies that light a ship in flight and the belts and hazes a body lights are read from the same heat, so a world under deep steam glows as its top and not as its buried ground.
- The drawn strengths are worked out anew only when the light of a lamp has moved by a fiftieth or the temperature of the body by half a kelvin. The shadow of a ring on its body and of a body on its ring is cast by the stronger lamp alone. A third light has no direction: the stars of the sky, which light a body evenly and are all the light of a body with no lamp. The strength of each light is the conventional one of the core.

## In the realistic view

- The light of stars and of bodies in this view is that of a black body against one of 6504 K, half of the way to white (`WHITE_KEPT`; chosen for play).
- A body under 3 pixels wide is a point that holds the light of the whole body: its mean color, the share of a round body lit at that phase, and the square of its size over its distance. It is spread over 0.6 of a pixel (`SPLAT`; chosen for play) and fades until nothing is left. One too bright for the picture is held at 64 whites and spread only then, so it stays round. At 5° of phase a point has 0.8 to 1.4 of the light of its ball, and 1.7 on Mars (computed here on the Solar System).
- Each place of a body gets the light of the share of its star it can see past its planet, its moons and its sister moons (`openAt`), so a moon throws a round shadow with a soft edge on its planet, and the shadow of a planet crosses a moon as an edge.
- Up to four such bodies count (`CAST_ROOM`; chosen for play), the widest in the sky of the body first, taken as round and never one over another. The share for one of them is within 0.007 of a direct sum, and the light across the shadows of Io and Ganymede on Jupiter is within 0.11 of what their sizes and distances give (computed here).
- A moon drawn as a point gets the share its middle sees, found by 256 rays (`RAYS`; chosen for play).
- In this view a body is also lit by the bodies near it: a moon by its planet and sister moons, a planet by its moons (`lentBy`).
- Each lends the light it sends at the phase it shows there, times the square of its size over its distance, the light its own point would have, with its glow when it is hot and not already a lamp. The two that lend the most count (`LENT_ROOM`; chosen for play), and none under 0.02 of the light of the sky (`LENT_LEAST`; chosen for play). At a phase of 20° the Earth so lends the Moon 1.0·10⁻⁴ of the light of the Sun, and Jupiter lends Io 7.6·10⁻³ (computed here).
- A planet wide in the sky of its moon lights ground it stands partly under the horizon of, by the closed form for an evenly bright ball (`fallOf`; computed here, the same as a direct sum), as if its lit side were spread over its whole disc.

## Known wrong

- In the realistic view a moon in the shadow of its planet does not get the light bent through the air of the planet, so an eclipsed moon is black and not red. The light a planet or a moon lends is not hidden by a third body, makes no glint on a sea and does not fall on rings, and rings lend none.
