# Disks round a pair, and cocoons

The hole of a disk round a pair of stars, the gas that crosses it, the shadows on that disk, and the cloud left round a young system.
Code: `packages/client/src/belts.ts`, `bridges.ts`, `space.ts`.
Tests: `packages/client/test/belts.test.ts`.

## The hole and its shadows

- The cavity of a disk around a group is an oval of a stretch of 0.2 with the middle of the group at a focus, which turns forward once in a thousand turns of the pair, as the cavities of such disks turn oval and turn once in 500 to 2500 turns of the pair in simulations (Thun and others 2017); the stretch is chosen for play. Beyond the far end of the oval the disk rounds off, losing all but e^-3 of the stretch over each width of the cavity, so its outer edge stays round, and the streams across the cavity leave from the oval.
- A disk around a group is lit by each of its stars, and the light of a star is lost where the line from it passes within the angle over the plane of its own disk at which that disk lets half of it through, softened from 0.8 to 1.25 of that angle (chosen for play).
- A disk tilted against the disk around it therefore lays two narrow dark lanes across it on opposite sides, which follow the star as it goes round, as the tilted inner disks of HD 142527 (Marino and others 2015) and GG Tau A (Brauer and others 2019) do. The angle is found once by halving, from what the own disk of the star hides along a line from it, and the lanes of each star darken the disk by its share of the light that falls there.

## Gas across it in the plain view

- Gas that crosses the cavity of a disk around a pair is drawn as one stream to each star it feeds, from the inner edge of that disk to half the outer edge of the star's own disk, or to 1.2 radii of a star with none. It leaves the edge 50 degrees behind the star and bends through the middle of the way, a twentieth of the cavity wide where it leaves and four tenths of that where it ends, in the color of the light of the star of the disk, and the dust of the disk hides it as it hides a jet.
- Clumps move along it, three to its length, and take nine turns of the pair to cross: gas falls through the cavity of GG Tau A at about a tenth of the speed of an orbit (Phuong and others 2020), which over such a cavity takes about that long. It is half again as bright as its mean when the star is at the far end of its orbit and half as bright at the near end, as the flow onto the stars of a pair on an oval is pulsed with their orbit (Artymowicz and Lubow 1996); the phase, the angle, the width and the brightness are chosen for play.
- Real pairs show more than one stream to a star, spirals and clumps in the disk around the cavity: one stream stands for them.

## The cocoon in the plain view

- A system younger than 440 thousand years with a disk is wrapped in what is left of its cloud, drawn around its main star in the plane of its widest disk and three times as wide as it: dust whose depth falls with the distance to the power 1.5 outside that disk and is even inside it, except in two cones along the pole emptied by the jets, whose walls are lit by the star while the rest stays dim.
- The cocoon fades from a hundred thousand years to 440 thousand (`COCOON_YEARS`), the age until which the core lets the cloud shelter the disk (`SHELTERED`), evenly in the logarithm of the age, and the cones open from 15 to 50 degrees meanwhile (chosen for play): a young star spends 0.44 million years inside its cloud, the first 0.10 of them deep in it, once the dust before it is allowed for (Evans and others 2009).
- The cocoon is a picture of how such systems look in scattered light, a bright hourglass around a dark lane, and not a model of the cloud, which the core neither makes nor keeps. It is drawn with the dust of the disks at a quarter of the resolution, sixteen steps along each line of sight.

## In the realistic view

- Gas that crosses the cavity round a pair is drawn by its dust (`bridges.ts`). It takes the path of the plain view from 1.15 of the edge of the cavity in (`ROOTED`; chosen for play), so its end is lost in the disk, falls at a tenth of the speed of an orbit at the edge of the cavity (`FALLS_AT`; Phuong and others 2020), and is as dusty and as opaque as the disk it leaves. So its depth follows from the rate at which the star takes in gas. It sends back 0.2 of the light of both stars it stops, by the law of the fine dust of a disk, and hides what lies behind it.
- The light is not dimmed on its way into the stream.
- A shell of dust round a young disk is not drawn in this view, and the page says so: the core tells neither its mass nor its fall.
