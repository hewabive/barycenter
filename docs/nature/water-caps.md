# Caps of water beside a frozen sea

How the ice of a sea frozen through leaves for the cold ground, how caps give it back by melting at their base, and the share of the water the sea keeps where the two meet. When a sea freezes and thaws is in [sea](sea.md), how thick caps lie in [caps](caps.md).
Code: `packages/nature/src/watercaps.ts` (`leavingOf`, `returningOf`, `meltingOf`, `shareAfter`), `bands.ts` (`movingOf`), `shaped.ts` (`leavingFrom`, `sharedAfter`).
Tests: `packages/nature/test/watercaps.test.ts`, the cold world of 0.32 oceans, and of 0.28, in `coldworlds.test.ts`, the shares in `bands.test.ts`.

## Leaving

- Bare ice gives off vapor by the wind over it: the density of vapor at saturation times the drag 2.5·10^-3 (`AIR_DRAG`) and the speed of the wind, the law by which Turbet and others (2017b, their equation 9) evaporate water on Mars; the pressure of the air does not enter. The wind is 5 m/s (`COLD_WIND`; chosen for play). So ice at 180, 200 and 220 K loses 0.03, 0.7 and 10 mm in a year (computed here).
- Under no air at all the ice leaves as into a vacuum, about ten thousand times as fast.
- The ice of the sea and the caps are each as warm as their own whiteness makes them ([albedo](albedo.md)): seen through the sky under thick air, bare under thin (chosen for play). The bands of a body with no sea laid show no ice under thin air. By their heat a cap would lose as much as dark rock, ice would never leave that ground, and a Mars of 0.07 oceans would lay a sea and lose it again and again (computed here).
- So ice leaves a Mars under 5 mbar as fast from bare ground as from a sea frozen through, within a factor of three (computed here at 420 and 587 W/m²).
- Kreslavsky and Head (2002) quote 0.1 to 1.6 million years for a kilometre of ice at 25° on the Mars of today; ice at 205 to 215 K takes 0.2 to 0.7 here. Turbet and Forget (2019) find the ice of a sea on Mars on cold ground in about 10^5 Mars years.

## Coming back

- A cap melts at its base where it is thicker than its ice can carry the heat of the ground to its top: over 651·ln(273.15/T)/q metres, T the heat of its top and q the flow from below (Turbet and Forget 2019, their equation 2).
- Where it melts, the heat its ice does not carry, q times one less the melting depth over the thickness, melts it at 3.34·10^5 J/kg (`FUSION`). Where it does not melt, nothing comes back. No more returns than that heat melts. What melts freezes again in the basin and gives its heat back there, so the ground is warmed by the whole flow and no heat is used twice.
- Caps that melt beyond what they hold ([sea](sea.md)) lay a sea for one step, in which it takes carbon from the air. Its ice closes to the floor in the time the conduction above takes to carry off the heat of freezing (`closingOf`; derived here), and plates renew the ground under it in the square of their thickness over 1.16 times the diffusivity ([gases](gases.md); `overturnOf`).
- Where the ice is the faster, no plates begin (`freezes`). Under a cold world of Mars's mass 2.5 km of ice close at 186 K in 0.14 million years and plates would take 58 million (computed here). The march of heat ([heat](heat.md)) would give their flow at once, two and a half times that of the still lid (computed here).
- A cap is not even: its thickness is spread around its mean as a lognormal of width 0.24 (`CAP_SPREAD`), fitted to the five polar sheets of Fastook and others (2012), which melt over 5 to 11 percent of their bed at a mean of 0.68 to 0.80 of the melting depth. It gives their melted share within a factor of 2.4, which is 13 percent in thickness; the factor of 2.5 in the test is a guard and no proof.
- Sheets on rough highlands spread wider: the 18 runs of Fastook and Head (2015), over ground of 232 K, ask for 0.41. That is another kind of ice, and the caps here are of the first.

## What a sea keeps

- The share of its water a sea keeps gains by the return and loses by the leaving. The more has left, the thicker the caps and the smaller the floor under ice, so the two meet at one share, and the sea nears it from both sides.
- Over a step the share follows both rates at the climate of that step, so the step does not set where it ends (`shareAfter`).
- The heat of the ice and the flow from below set the share. A cold world of Mars's mass with 0.3 oceans, 1.2 billion years old and over 62 mW/m², keeps 0.80 of its ice at 161 K, 0.72 at 167 and 0.62 at 173 (computed here). Details 2 to 8 read each within a tenth of detail 4.
- The share and the climate it gives are found together: the caps hold what has left, the rest floods what it fills, and the ground is read with both.
- Ice moves only once the rock under it has frozen from its magma ocean, and only while the sea is frozen through. A share under the least a sea is told by ([sea](sea.md)) counts as none, and leaves as fast as that least would, so caps that melt by a hair lay no sea.
- Where less ice would leave water liquid under the rest, the sea keeps the share at which its base still freezes (chosen for play).
- Where the water would open at every lesser share, the ground is read with no ice left in the basin. If it is cold enough that no melt comes back, all the ice goes (chosen for play). Else the sea thaws and lies open with all its water. If it would freeze through again at once, it keeps its ice instead (chosen for play).

## The land beside it

- Snow lies on the land beside a sea frozen through while its ice stays, and on none of it once that ice moves at all (chosen for play). At 200 K the wind takes a metre of ice in 1400 years (computed here: a metre over the 0.7 mm a year above), long before it takes a sea of kilometres.
- So a body jumps as its ice begins to move. A Mars under 6 mbar to 1 bar of carbon dioxide warms by 13 to 36 K at 420 and 587 W/m² (computed here). The jump is meant: snow sends back 0.80 of the light and bare land 0.335 ([albedo](albedo.md)), and none falls again on ground that loses more than it gets.

## What the sky over ice moves

- These hang on how much of the white ground the sky over a frozen sea lets be seen ([bands](bands.md)): the jump above, the share a sea keeps, when its ice begins to move and when it opens.
- These do not: how fast ice leaves at a given heat, the depth at which a cap melts, the spread of its thickness and both fits.

## Known wrong

- What a cold world of Mars's mass with 0.3 oceans, a layer of 2900 m, comes to under the light of Mars today no work read here says. Wordsworth and others (2013), Fastook and Head (2015) and Turbet and Forget (2019) take the dimmer Sun of early Mars and far less water, and Turbet and others (2017) an Earth. The gate holds it to its own last reading and to one state at details 1 and 2.
- How long the late sea of that world lies open hangs on the steps. With 0.32 oceans it opens 4.8 to 4.9 billion years after its birth at detail 1. Of nine waters within 1 percent of each other seven lie open 16.5 to 18.4 million years there and two 30.3, as the row before they freeze over stands for a step of 13.6. At detail 8 the nine lie open 13.9 to 19.0, with 17.1 in the middle (computed here). `coldworlds.test.ts`, "the late sea of", asks 10 to 25 (chosen for play) of the middle of five at details 2 and 4, and of each of five at detail 1, where one misses it.
- The air that sea leaves hangs on the steps as well. Over the same nine waters, 5 billion years after birth, it is 2.8 to 3.3 bar at detail 1 and 2.9 to 3.3 at detail 8, at 231 to 234 K, and up to 3.5 bar at 240 K at detail 4 (computed here). Before it opens it lies at 196 to 197 K under 0.30 to 0.32 bar at details 1 and 2 (computed here), where the test asks one air within a factor of 1.2 of the middle of five (chosen for play).
- How much of its ice that world keeps as it freezes through hangs little on the steps, 0.140 to 0.142 of it, but how long it keeps that may. Its last goes 1.67 to 1.75 billion years after birth, under 1.5 percent less water to 1 more (computed here).
- Under a little more light, that date hangs on the steps too. Under 0.4365 of the light of the Earth, where that world stands under 0.431, it goes at 1.75 at detail 2, and the world ends at 227 K. At details 1 and 4 it stays until a sea opens at 2.40 and 2.31, and the world ends at 198 and 254 K. Under 0.436 it goes at 1.73 to 1.74 at all three. Under 0.438 all ice leaves at once at details 1 and 2, and at 4 it goes at 1.78. Under 0.44 it leaves at once at 1 and 2 as well, and the world ends at 218 and 232 K, but at 4 it keeps 0.19 of it and ends at 256 (computed here).
- Under a pascal of carbon dioxide the bands of a frozen sea trade heat by that air and what vapor it carries, under less by their vapor alone, and the warmest stands a kelvin warmer. So with 0.32 oceans that world freezes through at 1.63 to 1.67 billion years at details 1, 2, 4 and 8, under less. With 1.5 percent less water it does so at 1.58 to 1.60 at details 1, 2 and 8, and at 1.66 at 4, under just over a pascal, and its last ice goes at 1.67 to 1.68 and at 1.73 (computed here).
- With 0.3 oceans under 0.26 of the light of the Earth it freezes through at 0.96 billion years at details 1 and 2, under less than a pascal, and at 0.98 at 4, under more. As its ice then halves every 0.04 billion years, it keeps 0.053, 0.047 and 0.062 of it at 1.2 billion (computed here).
- No heat of flowing ice is reckoned, which Fastook and others (2012, their section 5.2) leave out as well.
- Caps on rough ground would melt sooner, over 2 to 5 times as much of their bed (computed here from the two widths).
- Under about 200 K the share a sea keeps hangs on the shape of the caps. It takes 70 to 200 million years to settle at 174 to 161 K (computed here).
- Frozen carbon dioxide that lies over a whole body does not keep the ice under it from the wind. A sea under 190 m of it loses 2 percent of its ice in two billion years, where it should lose none (computed here).
- Dust and salt left on the ice are not followed: under tens of centimetres of them a sheet lasts as long as its planet (Carr and Head 2003).
