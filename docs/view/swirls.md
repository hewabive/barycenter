# The disk between two stars

The disk of a star that takes gas from its companion, drawn as gas. What feeds it is in [passing](passing.md).
Code: `packages/client/src/swirls.ts`, `whirls.ts`, `glows.ts`.
Tests: `packages/client/test/swirls.test.ts`, `glows.test.ts`.

## The disk

- That disk is drawn as gas, not as a face (`swirls.ts`). The shader follows each line of sight through it and gathers light until the gas shuts it off.
  - The gas thins out with height as a bell 3.8 times as wide as the heat of its face alone would make it (`PUFFED`; fitted to Beta Lyrae by Brož and others 2021, who do not know why), and holds no more than is reckoned for its ring. Its height is where two thirds of a depth lie above. So the edge is soft, by 0.02 to 0.04 of the distance from the star at the rims of four disks (computed here). Past the rim it thins out in the same way.
  - The thin gas above, which the light of the star still reaches, has the heat that light alone gives it. The wall of the rim gets none. So the rim is bright at its top and bottom and dim in the middle, by 1.5 in heat round a star of 28 000 K (computed here), as 1.5 fits Beta Lyrae (Brož and others 2021).
  - A line of sight crosses the empty space round the disk in leaps. A leap that ends deeper in the gas than a natural logarithm of its depth of -3.5 is halved and taken again (`SWIRL_ENTERED`; chosen for play), as the thin gas above gives much of the light and a leap over it draws a dark line that moves with the camera.
  - Two arms trail from the place where the stream lands and stand still as the pair turns. Their pitch follows from the speed of sound and the turn of the gas (Ju and others 2016, as Pjanka 2020 gives it): 13 degrees at the rim of that disk and 5 near its star (computed here). They do half of the work of the disk where the gas turns at ten times the speed of sound (`EVEN_MACH`; Ju and others 2017) and less where it turns faster, by a law chosen for play.
  - Behind an arm the gas shines that heat away by a factor e in 1.7 radians of its way (`WAVE_FADE`; computed here from the viscosity). The front takes 0.25 of the way between two arms (`WAVE_FRONT`; chosen for play).
  - Turbulence makes streaks. A streak is as wide as the scale height of the gas at the rim and 5 times as long (`LONG`; set by the lengths of Beckwith and others 2011), give or take what lets a whole number of them go round, and it is drawn out as the gas inside it turns faster. Measured as they measure theirs, the streaks keep to themselves over 2.8 heights along and 0.37 across, 4 to 6 degrees off the way of the turn (computed here). The gas of their disk does so over 3 and 0.38, some 9 degrees off.
  - A streak lives for one turn (`LIFE`; chosen for play). In their disk the field changes in half a turn and the great swells of the gas outlive two. While time runs, streaks that go more than 0.2 radians a frame (`BLURRED`; chosen for play) blur away.
  - The light the work gives spreads by a factor e^0.7 either way (`SEETHING`; chosen for play). At the face of a disk the gas is up to ten times denser or thinner than its mean (Blaes and others 2007), but no work read tells how far its light spreads.
  - Gas that shines more stands higher, by the eighth root of its light (computed here). The light of the star falls on the slopes that face it and leaves the others dark, and the whole that a ring takes in stays as reckoned.

## Colors of the plain view

- Gas that passes between two stars is the gas of the realistic view, its stream, its disk and the place it strikes, with other colors (`createWhirls`).
  - A color follows from heat alone. Each heat has the tint the plain view gives a star of it (`flameTint`), red at 2600 K and under. Its strength falls with the heat from the hottest gas of the pair to a fifth at the coolest, and as its cube at the most (`PALEST`, `PAINTED`). Then it goes through a curve like that of film, 2.5 times over at the hottest (`BRIGHTEST`), so the hottest gas is nearly white and the coolest a deep red. All of these are chosen for play.
  - The light that dust in the gas sends back is left out, as the coolest gas shows without it.
  - At the drawn scale a taker is often larger beside its giver than it is, and hides what lies inside its face. Where the stream strikes a star, the spot is laid on the face as drawn.

## Known wrong

- A disk with a hot inner and a cool outer part is not steady: in such disks the hot part comes and goes in outbursts (Bell and Lin 1994). It is drawn steady.
- At the fastest rates, over some thousandth of a Sun a year, a disk would be thicker than it is far from its star, and is drawn at the height it is held under.
