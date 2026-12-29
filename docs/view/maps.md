# A body and its maps

How the look of a body follows from its description: its map of relief, its craters, its shape. The colors of ground are in [ground](ground.md), those of gas in [giant-looks](giant-looks.md).
Code: `packages/client/src/terrain.ts`, `bodies.ts`, `looks.ts`, `shaders.ts`.
Tests: `packages/client/test/looks.test.ts`.

## The look and the physics

- The look of a body is a function of its physics, and the seed only settles details such as where a storm stands. There are three ways of drawing, and a body takes one by its mass and by whether it is wrapped in gas: a star, a body wrapped in gas, and a solid body. Inside each way the look is a set of numbers and colors that change smoothly with the physics, so bodies close in mass and warmth look alike and the cost of a pixel does not depend on where the numbers came from.
- The home body has two looks, and the distance of the camera blends one into the other. Near it the client shows a chart: colors by height and a hillshade lit from the north-west, with no night side. From farther away the star lights it, with day and night, clouds drifting over it and an atmosphere at its limb. Every other body has only the look from afar.

## Maps

- A body is drawn from its description alone. The client works out the relief of a body on the graphics card and keeps it as a cube map of heights and slopes: 512 texels a side for the home body, the star and the body in focus, 256 on a handheld, and 128 or 64 for another body. A body with cloud keeps a second map of the same size for it. A pixel of a body then costs two reads of the first map, and under cloud or a streaked deck two of the second and one or two of the cover by band.
- A body has a map only while it is wider than 7 pixels on screen. The map is made when the body grows past 14 pixels, one body a frame, and dropped below 7. Until then the body is a speck: a point drawn as a small disc of the mean color of the body, lit by its stronger lamp and the sky, with its own glow added, never smaller than 3 pixels, so every body of a system shows from afar.
- A star as a speck has the mean color of its disk. The home body, the star and the body in focus keep their maps at any distance and are drawn as specks while narrower than 3 pixels. All specks are one draw call. Opening a system therefore costs the maps of the star and the home body however many bodies it has: in software 12 s for 12 bodies and 17 s for 17, where making every map at once took 16 s and 23 s.
- The relief exists twice, in the core in TypeScript and in the client in GLSL, built on an integer hash that both compute alike. Measured on every face of the cube for every body, the two agreed within 0.0003 of a height.
- The relief has a height in meters for one unit of its field: 92 000 over the pull of the body in meters per second squared, less on ice and down to 0.15 of that where the inside is still, and no more than a twentieth of the radius. The ground of a body in meters is that field, finer octaves of the same noise that fade out below the grain asked for, and its craters.
- A sea the core lays over part of the body lies below the height under which that share of 240 points of the relief lies (`SHORE_POINTS`). A sea it lays over the whole body lies at the most the field and its finer octaves can reach (`fieldMostOf`): the noise of each octave at 1.5 (`NOISE_MOST`), a bound it never passes, and the crests at their full weight, so no land shows.

## Craters

- Craters are layers of a lattice of cells in space, the pitch halving from one radius of the body. A cell whose point falls in a thin shell at the surface holds one crater there, between an eighth and a quarter of the pitch in radius, so a place is touched only by the 27 cells around it and a layer costs the same everywhere.
- A hash of the cell gives the place, the radius and how worn the crater is, and the share kept follows from the body: all on bare still rock, fewer under thin air, on ice and where the inside stirs, none under thick air, a sea, lava or life, and fewer where its impacts have left few craters, by one less e to the minus its craters of a kilometer or more on a square kilometer over a thousandth (chosen for play), so a surface as old as the seas of the Moon, with three thousandths or more, keeps nine in ten of them and one that nothing strikes keeps none.
- Up to the bowl limit of the body, a diameter of 29 km over its pull and 4 km in ice, a crater is a bowl a sixth as deep as wide with a raised rim; a wider one is shallower with a flat floor. Craters narrower than about three grains fade out, so a coarse view leaves out only what it could not show.
- The map of a body carries craters in the same four numbers. Their slope is found exactly, not by a difference, and added to the slope of the relief, and their depth is stored along the radius, where a slope has no part, so the height of the map stays the relief without craters and what reads it elsewhere is unchanged. The shader of a solid body takes the depth out again for a body that has craters and colors by the height with it. On a float map the craters of the two sides agreed within 0.000004 of a height.

## Shape

- A body turned fast enough is flattened at its poles by the share that follows from its spin, its size and its mass.
- A body that is not round is the same sphere pushed in and out in the vertex shader: stretched to three unequal axes and dented by three octaves of noise from its seed, by up to a fifth of its radius where it is wholly a lump. The shader finds the slope of the shape from two neighboring points, and a pixel costs what it cost before.
