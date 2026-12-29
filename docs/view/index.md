# View

How the browser client draws what the model made, a page per topic. How it is steered and served is in [client](../client.md). Each number says where it comes from, as in [nature](../nature/index.md): a published work, "computed here", "chosen for play" or "unchecked".

## The views

- Three buttons choose the view: the drawn scale, the real one, which is the same scene given a survey, and the realistic view of the real scale. The drawn scale squeezes sizes and distances alone: the periods of its orbits, turns and disks are those of the survey (`clocked.ts`), so both scales have one clock in seconds, and a body stands on the same side of what it circles on both. It is a scheme for looking a system over: orbits are circles in one plane, whatever their stretch and tilt ([the drawn scale](../nature/drawn-scale.md)), and the facts and the real scale tell those.
- Only the game squeezes periods as well (`../design.md`). Between scales the body in focus, found by its name, the side it is seen from and the time stay, at a distance in the same measure of its radius.
- On the real scale the scene keeps to the sky and does not turn with the body in focus, a body shows its lit look at any distance, and the nearest thing drawn may stand a ten-thousandth of a radius of the Earth from the eye. Clouds, bands and spots follow a clock of their own, a tick for every 72 seconds and at most 16 ticks a second, so they neither freeze at real time nor flicker when a day passes in a second.
- On the real scale the generator has a second view, Realistic: the system as a camera would take it. What is drawn is a set of switches (`Gaze`): light as it is or as the plain view shows it, the exposure and whether it is held, what the lens adds, whether far bodies fade, the sky of counted stars, orbits and names. The two views are presets of it (`DRAWN`, `REALISTIC`), and the address keeps the preset as `view=real` with each switch that differs, as `names=1`.
- A new wish for the view is a new switch, not a third view. Where light cannot be measured, on the scale of the game or on a card without half floats, the plain view stands whole (`shownBy`), while the address keeps what was asked for.
- That view shows the body the core reckoned, not what a named body looks like. What is measured of a substance may be used in it, such as how the soil of the Moon sends light back, what light a gas takes in or the color of a kind of ice. A color or a brightness set so that a named body comes out right may not. Where the picture is wrong beside the sky the model is, and the gap is its work.
- In that view the shaders write light, not colors: the light of each star that falls on a body, by the eye, over π, times what the ground, the cloud or the air sends back, plus its own glow. The night side has only the light of the sky (`SKY_LIGHT`), more on the side of the center of the Galaxy, and is black beside a lit one. What the plain view adds so that nothing is lost, such as a floor of light, a wide dusk and a tenth more light by day, is left out.
- The place and the spin of a body come from the tick through functions of the core. Between ticks the client moves them on by the time since the last view.
- Clouds and the bands of a gas giant move with the tick as well. Nothing is stored or sent, any tick can be drawn at once, and a paused game stays still.

## Pages

- [maps](maps.md): how a look follows from the physics; maps of relief, craters, shape
- [ground](ground.md): colors of ground, glow, lava, soil without air
- [ice-cover](ice-cover.md): ice, snow and seas by band and through the year, their edges
- [air](air.md): depth, edge and color of air, dusk, the light it scatters
- [clouds](clouds.md): clouds of a solid body, storms, decks
- [giant-looks](giant-looks.md): bands, storms and edge of a gas body, its plain colors
- [giant-colors](giant-colors.md): its colors reckoned from its gases and clouds
- [lamps](lamps.md): which lights fall on a body, shadows, bodies drawn as points
- [star-face](star-face.md): the disk, grain, spots, color and plain glare of a star
- [star-marks](star-marks.md): dark poles, prominences, cycles, flares
- [sky](sky.md): counted stars, the Milky Way, a black hole before them
- [belts](belts.md): rings, belts, swarms
- [dust-layer](dust-layer.md): dust as a layer, its tables, the plain light
- [dust-light](dust-light.md): dust in the realistic view, dust before and past a body
- [cavities](cavities.md): the hole of a disk round a pair, gas across it, the cocoon
- [falls](falls.md): gas falling onto a young star
- [passing](passing.md): gas from star to star, the drop and the stream
- [swirls](swirls.md): the disk that gas makes round the star that takes it
- [shells](shells.md): shells of dying stars, jets
- [camera](camera.md): exposure, glare, ghosts of the lens
- [cost](cost.md): detail, what is left out, when a frame is drawn
- [cut](cut.md): a body cut open and its notes
