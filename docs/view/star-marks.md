# Activity of a star

What the turn and the age of a star do to its face: dark poles, prominences, cycles and flares. Its spots are in [star-face](star-face.md).
Code: `packages/client/src/spots.ts`, `prominences.ts`, `shaders.ts`.
Tests: `packages/client/test/spots.test.ts`, `prominences.test.ts`.

## Dark poles of young stars

- A young star whose field is stronger than that of a settled one is dark at both poles of that field, where the strong field keeps the heat below (`darkPoleOf`).
  - Each dark place covers 0.02 to 0.1 of the star, drawn evenly by the logarithm. Maps of such stars show 0.05 (Donati and others 2007) and later 0.065 on V2129 Oph (Donati and others 2011b), 0.02 on BP Tau (Donati and others 2008), 0.1 on AA Tau (Donati and others 2010) and 0.02 on TW Hya (Donati and others 2011a), each round the main pole of the field. The gas that falls in lands on or beside it, on 0.02 to 0.05 of the star. The one at the other pole is taken to be alike, as it is out of sight on those stars.
  - It shrinks as the field of the core falls from 1.5 kG at the poles to the 0.37 of a settled star (`POLE_FIELD`; chosen for play), as that of V2129 Oph grew with its field, and under 0.002 there is none. Such a star has no other spots at the poles of its turn.
  - It is as cool as the core of a spot. On V2129 Oph it is over 20 times dimmer than the star beside it in visible light (Donati and others 2011b). Its edge is ragged by a fifth of its width, with a narrow pale rim (chosen for play).

## Prominences

- A star has up to sixteen prominences, and they are not tied to its spots. Each is a curtain that stands on the surface along an arc: three thin sheets side by side that wave a little, so it has some depth from any side, and all the prominences of a star are one mesh. Its top is uneven and its body is threads, both read from the map of the star, and it may stand on legs with arches between them.
- More than half are quiet ones far from the spots, up to seventy-five degrees of latitude, lying mostly east to west, a sixth to six tenths of a radius long and 17 to 50 thousand kilometers high for a Sun; the rest lie in the belts of the spots, low short ones along any line and single loops. One in three ends by erupting, its middle rising a third of a radius as it fades. A prominence is drawn only where the line of sight misses the disk, so it shows at the limb, also from behind it, and not against the star.
- Against the disk of another star it leaves a faint dark red shadow, as a filament does through a hydrogen filter. At its densest it is as red as the limb, so it is always dimmer than the limb, and it is drawn after the glare of its star and covers it: three.js orders two transparent objects at one place by their creation, so the glare is made first and the mesh of the prominences has its bounding sphere at the center of the star. A star with no grain has none.
- In white light, as the disk is drawn, a prominence could not be seen at all. They are drawn as through a hydrogen filter, on purpose, and so is a thin red fringe of uneven height just above the limb.

## Cycles and flares

- How spotted a star is follows from its Rossby number, its day over the time its convection takes to turn over. Its activity runs by the logarithm from 0 at a Rossby number of 3 to 1 at 0.13 and below, and is 0.13 for the Sun. Above the activity of the Sun the spots grow, up to three and a half times wider, and no core is wider than 0.07 of a radius.
- A star of low activity has a cycle of about 60,000 ticks, a quick rise over three tenths of it and a slow decline, and a draw makes the cycle of one star stronger than that of another. Whether a region rises is settled when its turn comes, by the level of the cycle then, so nothing appears or vanishes at once.
- Regions rise at 28 degrees of latitude when a cycle starts and at 8 when it ends, scattered by 6 degrees, on a yellow star, and twice as far out on a red one. Between an activity of 0.45 and 0.9 the cycle fades, and regions rise at any latitude, mostly high. Above 0.7 a star has a lasting cluster of large spots at one pole, and above 0.85 at both.
- A flare is a patch of threads far hotter than the surface, bright within two ticks and fading over eight. A star at full activity flares every few hundred ticks, the Sun a hundred times more rarely and far more weakly. Prominences are fewer at the low of a cycle and up to 1.8 times taller on the liveliest stars.
