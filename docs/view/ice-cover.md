# Ice, snow and seas

Where a solid body is drawn under ice, snow or a sea, and how their edges run. How much there is the core tells: [ice](../nature/ice.md), [frost](../nature/frost.md), [band-year](../nature/band-year.md).
Code: `packages/client/src/looks.ts`, `bodies.ts`, `shaders.ts`.
Tests: `packages/client/test/looks.test.ts`.

## Ice and seas by band

- Year-round ice on the sea and snow on the land lie over the spans the bands give: around a pole, in a belt or, on a body that keeps one face to its star, beyond an angle from the point under it, which the shader takes from the direction of its first lamp. High ground reaches farther, and a second reading of the relief roughens the edge. That reading, like those that shape the clouds and the shore of lava, is taken from the middle of the relief and not from sea level, so it moves no edge.
- Height over the sea is counted against the height of the high ground the core gives above it, over a span of at least 0.1 (`RISE_LEAST`), a tenth of that of bare rock. Depth under the sea moves no edge of ice. Ice that lies only part of the year is drawn where the share of the year it lies passes a threshold.
- The shader reads that share by latitude, or by the angle from the point under the star, from a texture of 720 texels (`PROFILE_TEXELS`), one to a quarter of a degree, filled from the profile of the core (`profileAt`): straight between the middles of the bands and carried on past the end ones, within 0 and 1. The client knows no count of bands: their middles and shares of the surface come from the core (`MIDDLES`, `WEIGHTS`). The threshold is lower on higher ground, so snow stays there first, and over shallower water, so a sea freezes from the shore.
- A frozen sea has the skin of a sea without its clouds and with the rim its air gives. A skin of ice takes no more snow over its land; its sea, where the core opens one, takes the ice of its bands as on any other body, so an eyeball world is white but for an open patch under its star. Ice and snow stay white under a red star: the model darkens them by light of all wavelengths, while their visible part stays white and the light of the star tints it.
- A speck takes into its mean color what the spans cover, and over the rest of each band the share of the year it lies under ice. The texture is read only near bands where ice lies part of the year. A band under ice all the year is left to the spans, which place an edge within it, where the texture would carry the ice to the end of the body. Seas and caps of other gases, which the core lays in `bands.stores`, are drawn up to four of the widest, the more volatile over the less.
- An ice that takes no more than 0.001 (`LAID_LEAST`) of the bands it lies in is left out: that is the least the core lays of any ice and stands for next to none. A zone of no width is drawn nowhere, as its soft edge would show a patch the core does not have. A sea fills in each band the share of it the core gives, in its lowest ground: the share, from a second row of the same texture, is turned into a height by the heights of 512 (`DEPTH_SAMPLES`) points of the relief, and the sea lies below it.
- Ices are nearly white and oxygen pale blue, liquids are dark and glint as water does; the colors are chosen for play. An ice thinner than a millimetre hides the ground by its part of one, as the core counts the light it sends back (`coatedShare`; `../nature/frost.md`). A speck takes each into its mean color by its cover and that part.

## Through the year

- The threshold for ice that lies only part of the year draws the mean of a year. Where the core tells the cold spells of a band ([band-year](../nature/band-year.md)), ice of a part of the year comes and goes with it instead. A place is under ice while the time of the year (`seasonAt`) is nearer to the middle of a spell than its half, so each band is under ice for as long as the core says, half a year apart in the two hemispheres.
  - High ground and shallow water keep their ice longer and low ground and deep water shorter, by up to 0.3 of the year times the share less its square (`WINTER_SWAY`; chosen for play), by the same threshold. Its edge, which winter would lay along a parallel, is strayed by the second reading of the relief, up to some 5 degrees either way, and lies on it on the mean (`WINTER_STRAY`; chosen for play).
  - The client writes how far each latitude is from its midwinter (`offWintersOf`) into the free half of the row of the shares, once the year has gone on by a thousandth (`SEASON_STEP`).
  - Where time runs faster than 0.1 of a year a second (`YEARS_SEEN`) the picture passes over to the mean of the year, and from 0.4 on (`YEARS_BLURRED`; both chosen for play) it is that alone, so that no snow flickers. The atlas and the mean color of a speck keep the mean.

## Edges

- An edge of ice, snow or a cap is soft over half the room to the next edge or pole, never over more than 0.045 of the cosine of its angle (`ICE_EDGE`; chosen for play), and the relief moves it by a share of that softness. Its line is shifted until the edge, with that relief across its whole softness, covers what the core gives it (`brimOf`, at 384 points, `RIM_POINTS`; chosen for play): within 4 percent, however narrow, and within 2 percent for a cap around a pole (computed here over 300 icy grounds).
- The mean height around the line alone does not do: where the ground climbs just beyond the line, the high places draw the edge out farther than the low ones hold it back. On a body that keeps one face to its star the shift is found again once the star has moved by 0.05 radians over its ground. An edge finer than a pixel is drawn a pixel wide and fainter by as much.

## Known wrong

- Snow over the high ground of a body with a sea can cover up to 1.19 times the land the core gives it, as high ground carries it past the edge of its band (computed here).
- On a body that keeps one face to its star an edge of ice jumps each time its line is found again: by 0.0004 of the cosine of its angle as a rule and 0.004 at most, 2 pixels on a disc 500 pixels in radius (computed here).
- A cap or sea that lies in more than two spans is drawn without the middle ones.
