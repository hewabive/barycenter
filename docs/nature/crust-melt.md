# The crust of a still lid

Owns: how crust in a still lid leads heat, what it makes, and how it melts again.
Not here: the lid itself and its steps [rock-lid](rock-lid.md); how much crust melt lays and what of it sinks [gases](gases.md); at what heat rock of other make-ups would melt [heat-left-out](heat-left-out.md).
Code: `packages/nature/src/lid.ts` (`crustIn`, `remelting`, `crustGives`, `crustGiven`), `heat.ts` (`cooked`), `steam.ts` (`passedAt`).
Tests: `packages/nature/test/lid.test.ts`, `past-rest.test.ts`.

## Rules

- Crust in the lid leads 3 W/m/K (`CRUST_CONDUCT`), as Morschhauser and others (2011) take for Mars and Tosi and others (2017) for an Earth over rock of 4.
- The heat sources melt has carried into the crust warm the shells they lie in, spread evenly through the depth of the crust (`crustIn`), as O'Rourke and Korenaga (2012, their equation 38) hold them in theirs. Crust under the lid warms the rock.
- Crust over 1273 K (`CRUST_MELTS`), or over the heat of the ground where that is hotter, melts and goes to the ground, with its heat and 6·10^5 J/kg; the lid over it sinks into its room (O'Rourke and Korenaga 2012, their section 2.2, who lay it just under the ground). What goes is the rate that leaves its foot at that heat as the step ends. It is no new melt and gives no gas (derived here).
- Where the ground ends a step cooler than its crust can bear, as when a sea rains out on it, the crust gives off in that same step what it holds too much, and ground and crust are found together (`crustGives`; derived here). So the ground cools no faster than that heat leaves through its air, and a read soon after finds none of it left. The time melt takes to rise is left out.
- Each shell of the lid melts there by as much as its latent heat takes to bring its crust to that heat, by the share of it that is crust. The lid sinks into the room, and rock as cold as the ground fills its top.
- The two shells beside the foot melt on until the foot is at that heat too, each by how near it is to the foot. None melts past where it is coldest, as rock that sinks into a shell melted further warms it again; from there the lower one goes on alone (derived here).

## Known wrong

- The lid is sixteen shells, and between two of them its heat is a straight line. So what crust gives off climbs in stairs as the crust deepens, one a shell: for a lid of 44 km over a body of 0.08 Earths, whose ground falls from over 1273 K to 583 K, it stands up to 9 percent over the even rise where ten shells are crust, and 22 where four are (derived here).
