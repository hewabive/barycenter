# Gas bodies: bands, storms and edge

The pattern of a body wrapped in gas in both views, and its colors in the plain one. Its colors in the realistic view are in [giant-colors](giant-colors.md).
Code: `packages/client/src/looks.ts`, `bodies.ts`, `shaders.ts`.
Tests: `packages/client/test/looks.test.ts`, `rim.test.ts`.

## Bands and storms

- A gas giant is drawn after photographs of the giant planets: straight bands along the latitudes, with curls and wisps kept to their edges. The bands are a table made once from the seed: for each of 1024 latitudes a color, a share of turbulence and the speed of the wind. Dark belts and bright zones take turns and narrow toward the poles, and the wind peaks at their edges.
- The cube map of a gas giant holds no relief. It holds what a flow of eddies, stretched along the latitudes, has done to the clouds: how far north or south each place was carried, and three cloud textures carried with it.
- The client follows that flow backward in eight passes, as a software renderer cannot build one shader for all of them within 3 GB of memory. A pixel takes its color from the table at its latitude moved by the carried distance, so the edge of a band stays sharp at any zoom, waves gently where the air is calm and folds into hooks where it is not.
- The bands stream. A pixel reads the map at two places, turned about the axis by the wind of its latitude and half a cycle apart, and blends the two distances, not the two colors, so the pattern changes shape without ever showing double. Up to eight storms are worked out from the tick. A storm is an oval that drifts along its latitude. The bands bend around it as water bends around a stone, its inside is wound into a spiral that turns, and the largest leaves a wake of stronger turbulence.
- Most bodies have two to five storms and the heaviest eight. Where a storm stands is worked out once a frame, and the chart, the glint of water and the fog are left out of the shader of a gas body.

## Colors of the plain view

- The look of a body wrapped in gas is a blend of eight sets of numbers by its temperature and its mass. Cold and heavy, it has brown belts with a red spot, white ovals and blue-gray wisps along the equator. Cold and lighter, it is pale gold with soft bands, and light or very cold it is blue, deep with a dark spot where it is lively and pale cyan with hardly a feature where it is calm.
- Warmer, its clouds are white water, warmer still it is a clear azure, hotter it is nearly black, and above 1300 K it has patchy brown clouds of dust. A blend takes the storms of the nearer set and fades them toward the middle. A thin wrap of gas is drawn behind a veil: where gas is under a twelfth of the body its bands fade toward their mean and toward the gray of hydrogen fog, so the thinnest wrap looks like the fog over a solid body of nearly the same mass.

## Edge

- A body wrapped in gas has no surface, and its edge is drawn as air that thins out, not as a ball inside a glow. The core gives the height over which its air falls by e, the temperature over the gravity and the weight of its gases (`upperAirOf`): 18 km on Jupiter, a quarter of a thousandth of its radius, over a hundredth on a hot light giant and 0.06 on a body of 1.6 Earths wrapped in gas of 760 K. It is drawn no higher than a tenth of the radius, a bound chosen for play.
- On the disk a line of sight crosses more haze toward the limb, so the clouds fade into the color of the haze, by one less the exponent of the haze of the body times the slant of the line less one, and are gone at the edge. Past the edge the haze goes on in a shell drawn from behind.
- A pixel of it takes the height at which its line passes the body, counted in those heights, and from it how much haze the line crosses: opaque where the line grazes the clouds and a thousandth eight to eleven heights up, where the shell ends. So a cold heavy giant has an edge as crisp as in a photograph, a hot light one a soft one, a tenth of its radius deep and a third or more on the lightest, and the generator page gives the height of each.
- Clouds and haze are lit by the law of the realistic view (`GRAZED`), so both views have the same edge of night and the same horns past it. In the plain view every color falls off as a white cloud does, which leaves the palette as it is, and the night side keeps some light (both chosen for play). The shell is not drawn once the body fills the view. The air of a solid body thins out in the same way, over a ground that has an edge.
- The edge departs from a real one in three ways. The haze along a grazing line is at least five deep, so the top of the clouds never shows as an edge, where the air of a real light giant may be clearer. The clouds end at one radius and do not thin with height themselves. And haze scatters no more light forward than back, so a giant seen against its star has no bright arc.
