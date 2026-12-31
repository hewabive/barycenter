# How a growing body heats and parts

What heats a body as it gathers, when its metal sinks and when its ice rises. It holds for planets whose record of growth the forming module gives ([gathering](gathering.md)).

Code: `packages/nature/src/hotgrowth.ts` (`hotOf`, `hotThrough`, `joinedOf`, `blowsOf`, `widthsOf`, `STEP`), `parting.ts` (`part`, `laidOut`, `LOOSE`), `warming.ts` (`topOf`, `shone`, `conducted`), `melts.ts` (`stonyState`, `mixedState`, `seaState`), `aluminium.ts` (`ALUMINIUM`, `aliveAt`), `parted.ts` (`partingOf`, `heatsIn`, `grewIn`), `whiteness.ts` (`brightWith`), `interior.ts` (`interiorOf`).
Tests: `packages/nature/test/hotgrowth.test.ts`, `parted.test.ts`, `interior.test.ts`.

## What the body is made of

- From the center out: a core of metal, rock with some metal left, a mix of rock, metal and ice as it fell, and clear water or ice on top. Each layer holds its mass and its heat, counted from 0 K, and the temperature follows. The heat brought in is what the body holds and what it gave off, to 10^-12 (`hotgrowth.test.ts`).
- Rock and mix each have up to twelve shells (`SHELLS`; chosen for play). One heat for the whole would melt all at once or nothing. With four times the shells and a quarter of the step, the bodies of the module have their metal sunk to the same share within 0.026 and their ice parted within 0.002 (computed here).
- A step is at most a fifth of the age, half the time since the last merger, and a fifth of the mass (`STEP`; chosen for play).

## What heats it

- What falls comes from the record: pebbles, planetesimals and merged bodies apart, with the rock, metal and ice that condense at the heat each band formed at ([birth-cloud](birth-cloud.md)).
- Planetesimals bury a fifth of the energy of their fall and of the speed they had far away (`IMPACT_KEPT`, [ice-shells](ice-shells.md)). Pebbles bury none: they sink through the envelope at a steady speed (derived here).
- The rest of that energy warms the ground. What falls is laid as warm as that ground, but takes no more than fell with it.
- A merger leaves half its energy as heat (`STRUCK_KEPT`; the middle of the 0.4 to 0.6 of Carter and others 2018, as Biersteker and Schlichting 2019 give it), evenly by mass over core, rock and mix (chosen for play). The lighter body has its own walk up to that hour and brings its layers as they are, so its core joins the core whole (chosen for play).
- Aluminium 26 gives 1.085·10^7 J in all to a kilogram of rock laid when the first solids of the Sun were made, with a mean life of 1.03 million years (`ALUMINIUM`; computed here). That is from 0.084 atoms of aluminium for each of silicon (Lodders 2003), 5.25·10^-5 of them aluminium 26 and 3.12 MeV each (Lichtenberg and others 2019). Hevey and Sanders (2006) count 4 MeV.
- That hour is 0.1 million years after the cloud begins to fall (`begins`; [baking](baking.md)). Every star has the Sun's share of it at that hour (a gap: [birth-cloud](birth-cloud.md)).
- Planetesimals bring what it gives them while they circle free (`broughtBy`), up to rock 0.4 molten or, where they hold ice, to all of it melted. What it gives past that they shed, as rock so molten and water in ice turn over freely (chosen for play). Below that they lose nothing: rock 100 km wide cools by e in some 8 million years (derived here).
- Uranium, thorium and potassium heat the rock as in [heat](heat.md).
- Metal that sinks and rock that falls out of the mix set free what the pull does on them. Rock falling through clear water leaves it its share of that, by the depth of the fall.

## What cools it

- Under the gas of the disk the ground has at least a quarter of G m μ/(k r), as deep in a radiating envelope of even opacity (Inaba and Ikoma 2003, their equation A.10). Over 0.4 Earths it is less by the power 0.17 of the mass (`BLANKET`; a fit to our own [envelopes](envelopes.md)). From 0.2 to 8 Earths and 1 to 20 AU it is within 15 percent of these, at 0.1 AU a quarter too warm (computed here).
- Without gas the ground shines away its light and what falls. Where a body has water over it and more than 282 W/m² to give off, the water is steam and lets no more through (`STEAM`; Goldblatt and others 2013), until the ground under it glows through as in [steam](steam.md).
- Rock more than 0.4 molten turns over freely and sheds its heat as fast as the ground can give it off (`RUNNY`; the melt at which rock flows like a liquid, Lebrun and others 2013, their paragraph 12). The core cools with it when the rock on it is so molten.
- Below that melt, heat leaves by the still lid of [rock-lid](rock-lid.md), with the stiffness of rock at no melt and no water, and in the mix by that of ice at its melting point once ice fills 0.35 of the volume (`ICE_BINDS`, about where grains of rock no longer touch; chosen for play). Between the two the stiffness goes by powers of the share of ice.
- That lid is found together with the heat at the end of the step, to a fifth in up to 4 rounds, the first from the lid of the last step and its trend (`LIDS`, a setting: core and water lie 0.017 and 0.023 of the body from steps 32 times finer on the root mean square, as with 8, computed here). It is thicker under what is colder: water just melted out is warm there and freezes within a long step.
- A layer too slight to hold the rounding of the heat led through it passes it on (`settle`), and one left with no mass is gone. A turn of that solve goes only as far as it nears its answer (`partOf`), so layers that thaw together close.
- The light on the body is that of its star at that time and orbit, without the reflected part (chosen for play).

## When it parts

- Rock melts from the solidus of [rock](rock.md) on, evenly over 694.3 K (`MELT_SPAN`; the span between solidus and liquidus of dry peridotite at no pressure, Katz and others 2003), and takes up 4·10^5 J/kg ([growth](growth.md)).
- Metal sinks out of a shell in step with its melt, and all of it is gone at 0.4 (`RUNNY`). So a body on the edge ends half sunk: a Mars that gathers from 5 to 9.4 million years after the first solids has 0.52 of its metal in the core, and a percent more mass moves that by less than 0.03 (computed here).
- Metal with the sulfur of the cold is molten at a lower heat than rock, and sinks out of a shell once half of it is (`DRAINED_FROM`; [core-field](core-field.md)). With less it stays among the rock until that melts (chosen for play).
- Ice melts at the heat of its pressure ([ice-shells](ice-shells.md)). As it melts, the rock and metal of its share fall to the rock below and its water rises to the top, both at once (chosen for play).
- Falling rock warms the mix it leaves, so a large icy body goes on to part by itself. A body of 45 percent ice that gathers after aluminium 26 is gone parts by half at 1.1·10^22 kg when it takes 0.1 million years, at 2.5·10^22 for one million and at 3.9·10^22 for ten. From a tenth to nine tenths parted the mass rises by a half to 2.3 times, and steps eight times finer move these masses by at most 15 percent (computed here). Callisto has 1.08·10^23 and Ganymede 1.48·10^23, both well past it.
- What ends unparted is shown so: a body tells the share of its metal in the core, and those of its rock and ice that lie apart (`Parting`), and its layers are laid by them. Its ground is as bright as its ice has risen ([mixed-ice](mixed-ice.md)). A body without a record, or parted but for a thousandth of its mass (`PARTED`; chosen for play), has the layers of [layers](layers.md).
- Water the walk of [water](water.md) lays on the ground as a sea, open or frozen, at any step of its walk, has parted: such a body lies with all its water apart, whatever its record let rise (chosen for play). One it never gave a sea keeps the share of its record.
- A layer under 2·10^-5 of such a body (`SLIVER`; chosen for play) is left out, but clear ice never. Metal among the rock draws less to the middle than a core, so the body cannot turn as fast: its day is held to the limit of its own form.
- Up to its first level a body also tells the heats inside it (`Heats`): of its core, of the runs of its rock over and under 0.4 of melt, of its mix and its sea, and how much heat leaves its ground. Its [section](section.md) is drawn by them. From then on the section follows [heat](heat.md).
- What a record holds in its first entry, about a hundredth of an Earth, comes at once, and its planetesimals count as made at the first moment ([gathering](gathering.md)). So it melts by aluminium 26 where that hour is early. A planet over a tenth of an Earth has parted, or nearly so, by the end of its record; a lighter one that gathers late keeps its metal among its rock (computed here).

## Known bodies

| body, how it gathers              | metal sunk | ice parted |
| --------------------------------- | ---------- | ---------- |
| Vesta, in the first million years | 0.93       |            |
| Vesta, from 3 to 4 million years  | 0          |            |
| Ceres, from 3 to 6                |            | 0.36       |
| Mars, in the first 4.4            | 1          |            |
| Earth, in 30                      | 1          |            |
| Titan, in 0.1 from 5 on           |            | 1          |
| Callisto, in 1 or 3 from 5 on     |            | 1          |
| Callisto *, in 0.6 from 5.4 on    |            | 0          |
| Ganymede *, in 0.6 up to 10       |            | 1          |
| Rhea, in 0.1 from 5 on            |            | 0          |
| Pluto, in 30                      |            | 0.12       |

- All are computed here ten million years after they are whole, those marked * five, each gathering evenly in time from planetesimals that come cold, or where marked from small pieces, which bury nothing. Times count from the first solids.
- Vesta has melted: basalt covers it, and the first came up 3 or 4 million years after the start, so it gathered late among bodies that melt (Hevey and Sanders 2006, read in full). They melt a body of 20 km laid with the first solids and one of 80 km laid 1.3 million years later, and none laid after 1.5 to 2. So does this (`hotgrowth.test.ts`).
- By their pull Ganymede has parted, and Callisto only in part (Schubert and others 2004).
- Barr and Canup (2008, read in full) keep Callisto unmelted at 100 K where small pieces bring it in no less than 0.6 million years and it is whole no sooner than 3.9 after the first solids, and melt Ganymede at 140 to 180 K in some of the same runs. Here Callisto stays mixed from 0.6 million years on, not at 0.4, and where it is whole from 4.6 to 5.4 on. With their heat of aluminium 26, 5.9·10^6 J/kg, that is 4.2 to 4.6. Ganymede at 160 K parts in up to 0.8 million years at any hour to ten million (computed here; `hotgrowth.test.ts`).

## Known wrong

- A blow heats a body evenly, where the side that is struck takes more.
- A body in the disk gets the open light of its star, though the dust lets none through along the plane of the disk and only the heat of the disk reaches it. For a hundredth of an Earth 4 AU from a star of 1.3 Suns that light is up to a third of what it gives off at 0.7 million years, and for half an Earth 2 percent at 3 million (computed here).
- The climate does not know the warm gas of the disk: a growing body whose sea it keeps open is told frozen, under a skin of ice.
- Two bodies that settle into one ball set free more than is counted, up to 0.4 of the energy of the blow for two equal ones (computed here).
- The high forms of ice, under more than 0.2 GPa, are taken as the first one, and water makes no salts and no clay with the rock.
- Moons no disk of a giant raised, dwarfs and planets no module made have no record, and part wholly or not at all.
- The walk of heat that follows ([heat](heat.md)) lays its rock and metal as if the body were parted whole, however it stands here, and lets metal sink by one heat of all its rock ([core-field](core-field.md)), so the share it has sunk is not the one told here. A body whose rock its growth left at 1620 K or more starts at 1620 all the same.
