# Caps of water beside a frozen sea

How the ice of a sea frozen through leaves for the cold ground, how caps give it back by melting at their base, and the share of the water the sea keeps where the two meet. When a sea freezes and thaws is in [sea](sea.md), how thick caps lie in [caps](caps.md).
Code: `packages/nature/src/watercaps.ts` (`leavingOf`, `risingOf`, `flyingOf`, `returningOf`, `meltingOf`, `shareAfter`), `bands.ts` (`movingOf`, `capsOf`), `shaped.ts` (`leavingFrom`, `sharedAfter`).
Tests: `packages/nature/test/watercaps.test.ts`, the cold worlds of 0.352 oceans under 0.436 and 0.423 of the light of the Earth in `coldworlds.test.ts`, the shares in `bands.test.ts`.

## Leaving

- Bare ice gives off vapor by the wind and by its own lightness, both read at its vapor or at the pressure of the dry air, whichever is less (chosen for play: our own joint of the two laws). The wind takes the density of that vapor times the drag 2.5·10^-3 (`AIR_DRAG`) and the wind of 5 m/s (`COLD_WIND`; chosen for play), as Turbet and others (2017b, their equation 9) evaporate water on Mars.
- Vapor lighter than the air rises by free convection: 0.17 (`CONVECTING`) times the diffusivity of vapor, its density and the cube root of the pull times the share by which wet air is lighter, over the kinematic viscosity squared (Ingersoll 1970, his equations 1 to 3; Hecht 2002, his equation 15).
- The diffusivity times the pressure is 1.4 Pa·m²/s in carbon dioxide and 2.2 in the air of the Earth (`DIFFUSING`), the viscosity 1.37·10^-5 and 1.72·10^-5 kg/m/s (`VISCOUS`), at 273.15 K (`NAMED_HEAT`; Hecht 2002, his table II). They go as the heat to the power 1.5 and 0.5, as for hard spheres (unchecked), and between the two airs by the share of carbon dioxide (chosen for play). The table 1 of Ingersoll (1970), a frost at −10 to 0 °C under 6 to 25 mb, comes out within 2.2 percent (`watercaps.test.ts`).
- So ice at 180, 200 and 220 K under the 610 Pa of Mars loses 0.03, 0.9 and 17 mm a year, 94, 83 and 65 percent of it by the wind (computed here).
- Vapor that presses more than the dry air streams off at the root of twice its density times its excess (Hecht 2002, by Bernoulli), never faster than into no air ([ice](ice.md)), which it reaches once the dry air is under 0.92 of the vapor (derived here). So the leaving falls without a leap as the air thickens (`watercaps.test.ts`); under the air of Mars it is 6600 to 8700 times slower than into none at 180 to 220 K (computed here).
- Where a cap keeps ([ice](ice.md)) goes from no air to air by the share of its loss that flies free: ice keeps where its warmest three months stay below freezing and that share takes less than a metre in a billion years, as vapor that strikes the air stays in it. The share is e^(−σN), N the molecules of dry air over a square metre and σ = kT·v̄/(3pD), by the kinetic theory of gases from the diffusivity above, not fitted (derived here; `flyingOf`): on Mars 0.83 under 10^-7 Pa, 0.15 under 10^-6 and none from 10^-4 (computed here).
- The ice of the sea and the caps are each as warm as their own whiteness makes them ([albedo](albedo.md)): seen through the sky under thick air, bare under thin (chosen for play). The bands of a body with no sea laid show no ice under thin air. By their heat a cap would lose as much as dark rock, ice would never leave that ground, and a Mars of 0.07 oceans would lay a sea and lose it again and again (computed here).
- So ice leaves a Mars under 5 mbar as fast from bare ground as from a sea frozen through, within a factor of three (computed here at 420 and 587 W/m²).
- Kreslavsky and Head (2002) quote 0.1 to 1.6 million years for a kilometre of ice at 25° on the Mars of today; ice at 205 to 215 K takes 0.12 to 0.51 here. Turbet and Forget (2019) find the ice of a sea on Mars on cold ground in about 10^5 Mars years.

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
- The heat of the ice and the flow from below set the share. A cold world of Mars's mass with 0.3 oceans, 1.2 billion years old and over 52 mW/m², keeps 0.54 of its ice at 155 K and 0.21 at 164. Under a little more light all of it leaves at 0.16 to 0.17 billion years under no air, and its ground stays bare under less than 3 Pa, at 186 K (computed here). At 155 K details 1 and 2 read within a tenth of detail 4, at 164 K they do not.
- The share and the climate it gives are found together: the caps hold what has left, the rest floods what it fills, and the ground is read with both.
- Ice moves only once the rock under it has frozen from its magma ocean, and only while the sea is frozen through. A share under the least a sea is told by ([sea](sea.md)) counts as none, and leaves as fast as that least would, so caps that melt by a hair lay no sea.
- Where less ice would leave water liquid under the rest, the sea keeps the share at which its base still freezes (chosen for play).
- Where the water would open at every lesser share, the ground is read with no ice left in the basin. If it is cold enough that no melt comes back, all the ice goes (chosen for play). Else the sea thaws and lies open with all its water. If it would freeze through again at once, it keeps its ice instead (chosen for play).

## The land beside it

- Snow lies on the land beside a sea frozen through while its ice stays, and on none of it once that ice moves at all (chosen for play). At 200 K the air of Mars takes a metre of ice in 1100 years (computed here: a metre over the 0.9 mm a year above), long before it takes a sea of kilometres.
- So a body jumps as its ice begins to move. A Mars under 6 mbar to 1 bar of carbon dioxide warms by 13 to 36 K at 420 and 587 W/m² (computed here). The jump is meant: snow sends back 0.80 of the light and bare land 0.335 ([albedo](albedo.md)), and none falls again on ground that loses more than it gets.

## What the sky over ice moves

- These hang on how much of the white ground the sky over a frozen sea lets be seen ([bands](bands.md)): the jump above, the share a sea keeps, when its ice begins to move and when it opens.
- These do not: how fast ice leaves at a given heat, the depth at which a cap melts, the spread of its thickness and both fits.

## Known wrong

- What a cold world of Mars's mass with 0.3 oceans, a layer of 2900 m, comes to under the light of Mars today no work read here says. Wordsworth and others (2013), Fastook and Head (2015) and Turbet and Forget (2019) take the dimmer Sun of early Mars and far less water, and Turbet and others (2017) an Earth. The gate holds it to its own last reading and to one state at details 1 and 2.
- When the late sea of such a world opens hangs on the steps. With 0.352 oceans under 0.436 of the light five waters within 1 percent open at 4.64 to 4.66 billion years at detail 1 and 4.71 to 4.72 at 2, 4 and 8, and lie open 13 to 15 million years, a step that turns ([glacials](glacials.md)) counted by its warm share (computed here). `coldworlds.test.ts`, "the late sea of", asks 10 to 25 (chosen for play) of each of five at detail 1 and of their middle at 2 and 4.
- The air that sea leaves hangs on the steps by an eighth: at 5 billion years it is 3.7 to 3.8 bar at detail 1 and 3.4 to 3.5 at 2, 4 and 8. The step of 190 million years before it opens does that: in steps of 30 detail 1 opens at 4.72 and ends at 3.4 (computed here). Before it opens that world lies at 199 K under 0.45 to 0.46 bar at details 1, 2 and 4 (computed here), where the test asks one air within a factor of 1.2 of the middle of five (chosen for play).
- Whether ice kept as a sea freezes through lasts hangs on the steps. Under 0.4345 to 0.44 of the light none is kept, and the last is gone within 13 million years at every detail. Under 0.423 to 0.43 it keeps 0.133 to 0.141 at details 1, 2 and 4. At detail 4 that is gone by 1.85 to 1.88 billion years, and the world ends at 194 to 196 K under 0.24 to 0.35 bar. At 1 and 2 it stays until a sea opens at 2.53 to 2.69, and the world ends at 216 to 222 K under 2.2 to 3.2. Under 0.42 it stays at all three (computed here).
- When such a sea freezes through hangs on the steps: under 0.436 of the light at 1.791 billion years at detail 1, 1.771 at 2 and 1.767 at 4 (computed here).
- With 0.957 of that water under 0.423 of the light the sea freezes through at 0.064 to 0.065 billion years at details 2, 4 and 8, as its flow of heat falls to 0.076 W/m², and that ice is gone by 0.18. Detail 1 steps over that hour. At detail 4 it begins between 0.96 and 0.97 (computed here).
- Under a pascal of gas the bands of a frozen sea trade heat by that air and what vapor it carries, under less by their vapor alone, and the warmest stands a kelvin warmer. So with 44 times the usual nitrogen, 2.9 to 3.1 Pa of it, that world freezes through at 1.75 to 1.76 billion years at details 1, 2 and 4, and with 5 percent less, under none that counts, at 1.72. Either loses all its ice within 15 million years, and with 5 percent more, near 8 Pa, it keeps 0.146 of it at details 1 and 2 (computed here).
- No heat of flowing ice is reckoned, which Fastook and others (2012, their section 5.2) leave out as well.
- Caps on rough ground would melt sooner, over 2 to 5 times as much of their bed (computed here from the two widths).
- Under about 200 K the share a sea keeps hangs on the shape of the caps. It takes 70 to 200 million years to settle at 174 to 161 K (computed here).
- Frozen carbon dioxide that lies over a whole body does not keep the ice under it from the wind. A sea under 190 m of it loses 2 percent of its ice in two billion years, where it should lose none (computed here).
- Dust and salt left on the ice are not followed: under tens of centimetres of them a sheet lasts as long as its planet (Carr and Head 2003).
