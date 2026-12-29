# Rings and belts

Rings of planets, belts of rubble and the swarms in disks. Their dust is in [dust-layer](dust-layer.md).
Code: `packages/client/src/belts.ts`, `looks.ts`, `space.ts`.
Tests: `packages/client/test/belts.test.ts`.

## Rings

- A body may carry a ring, and its description gives the inner and outer edge, the density and the share of ice. A ring is three to five bands, bright where it is ice and dark where it is dust. At a density of 0.5 or more the bands are broad with narrow gaps between them. Below that each band keeps its matter in a narrower strip, the root of the density over 0.5 of its width and never under 0.06 of it, so a ring breaks into ever finer and fainter bands as it thins.
- A ring is one flat mesh in the plane of the equator, inside the orbit of the nearest moon, and its density and color along the radius come from a table made from the description and the seed. It is lit by the sums the layer of a disk uses, taken once across the whole ring: light scattered once by a flat layer, by the height of the star over the ring and of the eye. Seen from the lit side it is bright where it is dense.
- Seen from the other side it shows the light that passes through, so its thin parts glow and its dense parts are dark. Its grains throw light back as a matte ball does, brightest with the star behind the eye, and a tenth of it forward as dust does. The body throws its shadow on the ring and the ring on the body, each found by following the ray toward the star, which costs a ringed body one more read per pixel. The camera stands farther from a ringed body, so the ring fits the view.

## Belts

- A belt is a cloud of 300 to 1800 points by its mass, half as many on a handheld, in one draw call. Each point has a circle of its own, slightly tilted, and the shader moves it along by the tick, faster nearer the star, so a belt costs the processor nothing per frame. A real belt is far too thin to see, and the points only mark where it lies, as bright as the light of the star there is drawn.
- Where a belt is small on screen its points thin out, the smallest first, so that they cover no more than about an eighth of it and never hide what they circle. Any body born as a star may carry belts, and a belt circles the middle of the mass that lies inside it. A belt, a disk and the swarms in it lie in the plane of the equator of their star, or, when a companion circles that star inside them, in the plane of the orbit of the outermost such companion, where the core lays the planets around the group.
- All that turns in a belt or a disk, its points, its swarms, the streaks, crescents and spirals of its dust, the cavity around a pair and the streams across it, goes round the way the planets of its plane do, and slower with the distance as they do: by Kepler's law, or by the squeezed periods of the game (`shearOf`). The camera may draw back as far as 2.4 times the widest reach of the system, its belts and disks included, so a young disk ninety times wider than the orbit of its one planet still fits the view.
- The points of a belt lean by the height of its disk, and they fade in as its dust thins from a depth of a thousandth to a ten-thousandth, so a disk with gas has none. None is placed where the core says a belt is swept by a planet.
- Points are drawn after the dust and each is hidden by the dust between it and the eye, summed in the vertex shader from the table of the layer over the part of that line within the layer, in ten steps set closer near where it enters: a point behind an opaque disk is gone, and one in front of it is not, which drawing them under the layer could not tell apart.
- A step is summed across the bell of the layer as the walk of the layer sums its own, so a step longer than the layer is thick still holds all the dust it crosses, where a sample at its middle could miss the layer. A jet is hidden the same way.

## Swarms

- A planet in a lane between two disks with gas has a swarm, points like those of a belt that stand for the rubble it still gathers: 120 to 700 by the width of the lane, even in the logarithm of the distance and nearly flat. Each goes round at the rate of an orbit at its distance, counted from the planet, so those inside overtake it and those outside fall behind. A swarm shows only where the lane is open enough to see into, because the dust of the lane hides it as it hides a belt.
- A planet of three hundred-thousandths of its star or more also holds two camps of up to a hundred points each on its own orbit, sixty degrees ahead and behind, each point swaying about its place once in nine years of the planet: dust has been seen gathered there. Under three hundred-thousandths it holds none, and the number grows to the full hundred at three ten-thousandths.
