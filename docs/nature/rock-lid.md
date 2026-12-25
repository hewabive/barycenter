# The still lid of rock

Code: `packages/nature/src/lid.ts` (`lidOver`, `lidThrough`, `lidAfter`, `restLead`, `rockOnceIn`), `heat.ts` (`cooked`, `brinkAt`, `LID`, `LID_FIRST`).
Tests: `packages/nature/test/lid.test.ts`, `heat.test.ts`.

## The rule

- A body without plates ([heat](heat.md)) has one still lid: the rock over its mantle that is too stiff to turn over. It is followed as sixteen shells of one thickness (`LAYERS`). Each leads heat, holds heat and makes its share of the decay, so a thick lid gives off what it has kept of its hot youth and not only what comes up now. The mantle below has one heat, as under plates.
- A shell leads 4.2 W/m/K and holds 1265 J/kg/K, as the rest of the rock does (Driscoll and Barnes 2015), and heat is led between two radii by the difference of their inverses, as in the ice of [ice-shells](ice-shells.md) (derived here).
- The foot of the lid stands where rock is 2.23 RT²/E cooler than the mantle, the span over which it stiffens (Kite and others 2009; [heat-left-out](heat-left-out.md)), and is found by its balance: what the mantle brings is what the lid leads up from its foot and what the rock that joins it needs, 1265 J/kg/K over that span (Morschhauser and others 2011, their equation 4 and table 1). They lay the heat in their lid at rest (their equation 5), which leaves out the heat it holds.
- The mantle brings the heat of its turning, 0.53 times the 4.2 W/m/K and the cube root of its vigor, without the critical number 660, times RT² over those 300 kJ/mol to the power 4/3 (Solomatov and Moresi 2000), and no more than it would with no lid at all.
- Where it turns too slowly it brings what rock at rest does: a ball or shell heated evenly within, whose mean is as warm as the mantle, gives off through its top 4.2 W/m/K times the fall to its foot times 5 over its radius for a ball, and 3 over its thickness for a thin shell (`restLead`; derived here). So the rock of a small icy body, all lid in the end, cools as a ball does.
- With its melt the mantle loses 6·10^5 J/kg of latent heat and the heat of the melt over the fall to the foot of the lid (Morschhauser and others 2011, their equation 1).
- The fifth of the melt that erupts ([gases](gases.md) G5) gives its heat off at the ground. Four fifths freeze within the lid and leave their latent heat and what they are warmer than the rock about them there, as Spencer and others (2020, read in full in their version on arXiv) find most of the magma of Io does.
- In each place of the lid melt freezes by how much cooler the rock there is than the mantle, and nowhere under 1000 K (`BRITTLE`), where rock is too stiff to be let into (Spencer and others 2020, their equation 6 and table 1). They choose the rate of it too, from which the share that freezes follows; here the share is given and the rate follows.
- As melt leaves the mantle the lid sinks into its room, each part of it as fast as the melt that goes up past it, and brings its cold down with it (Spencer and others 2020, their appendix C).
- A lid starts 50 km thick with its heat straight from foot to ground (chosen for play). It ends where plates begin, and there is none while the ground is within 1 K of its foot (`LID_DROP`; chosen for play).
- Where plates stop, their plate is the lid, as thick as it conducts what leaves and straight from foot to ground. Where they begin again, the lid goes down into the rock, which pays for what the lid is colder than such a plate over the rock it leaves (`rockOnceIn`; derived here).
- Under ground hotter than its foot, as after a great impact, a lid is warmed from above as deep as heat reaches, some 8 km in two million years (computed here). Until that heat comes through, its foot moves as under cold ground and the rock below is stirred by the coldest of its shells, not by the ground; then the lid melts away into the rock and is gone (`meltedAway`), and a new one grows by the balance of heat once the ground is colder than its foot again (derived here).
- Ground under steam and its lid are found together: what the steam lets through ([deep-water](deep-water.md)) is what the lid gives at that ground, its shells followed with it over the step (`crownOf`; derived here). Ground hotter than its lid warms the lid; a night without light has no such heat to give, and stands as over rock that gives none. The flow told of a step is what the lid gave under the ground before it, so while the lid warms it comes a step late.
- The past of a steam world is told in fine steps until its ground is as warm as over a lid at rest ([steam-ground](steam-ground.md); derived here).
- A sea that is laid on hot ground cools it to 270 K at its floor, and the lid gives it the more. That heat, and not the flow under the steam, tells whether the sea freezes through ([water-caps](water-caps.md); `quenchedBy`; derived here).
- So a calm Earth 1.35 AU from a Sun, whose magma ocean ends at 32 million years under ground at 1332 K, does not freeze over at once. It keeps an open sea until 2.7 billion years, under 30 bar of carbon dioxide at first, 10 for three quarters of a billion years and 3 in the end. The nearest orbit where it freezes at once and stays so is 1.40 AU at details 1, 2 and 4, and 1.31 AU at details 1 and 2 without this heat (computed here).
- The first step after that magma ocean is 22 thousand years long at every detail. The lid gives 4.8 W/m² over it, where a half space of rock cooled as far gives 6.1. Cut to 3 or 9 thousand years by an event, it leaves the calm Earth open out to 1.39 AU all the same (computed here).
- The rock under a lid holds what the whole mantle would at its heat, warmer with depth as under plates, less the room of the lid at the heat rock has on top, which is what a lid takes as it grows (derived here).
- Melt under the lid, the crust it can bear and the air see the whole lid: down to where the mantle has its heat, by the fall over the last span at the pace at which heat crosses the foot, through rock that sinks as melt leaves (derived here).

## Its steps

- The heat of the shells and the place of the foot are found at the end of a step, so no step is too long for them, in two parts of 0.29 of it each, the second from where the first points to, with the heat, the turning and the melt of the mantle straight over the step. That is right to the second power of the step (derived here; `STAGE`).
- Where the melt freezes hangs on the heat of the shells and is found with it, in rounds until no shell's share moves by 10^-4 (`LAID_CLOSE`; chosen: numerical setting).
- Over any walk what comes in at the foot and is made in the shells is what they hold and what leaves by the top, to 10^-6 of it (`lid.test.ts`).
- Rock whose plates stop for a billion years and start again has lost what left by the top, less what it made: exactly, with the cold of its plates counted (`lid.test.ts`), and to 5 percent for an Earth (`heat.test.ts`), as the heat of rock under plates is told without the cold of its plates, which thin from 47 to 32 km as the still billion years warm it by 95 K (computed here).
- The heat of the rock below and that of the top of the core are found in the same step as the lid, each losing what the next gains. A small body in the end has so little rock under its lid that its heat would swing from step to step if it were found before or after it.
- The heat Mars, the Moon and Venus give off now is the same at detail 1 as at 16 to 0.1 percent and what Venus melts now to 1 (computed here). So is that of small bodies with a core that have been frozen for billions of years (`heat.test.ts`).

## How close it is

- A lid over rock that brings nothing gives off what a cooling ball does, to 2 percent, from a hundred thousand years to a billion (`lid.test.ts`).
- The rock of Dione, Rhea, Titania and Oberon gives off now what a ball of it does that conducts out from its birth, followed in a hundred shells, to 3 percent (`heat.test.ts`).
- With 64 shells the bodies of [heat-checks](heat-checks.md) give off the same to half a percent (computed here).
- Where the plates of a cold world of Mars's mass stop at 1.7 billion years, the heat under its sea falls from 60 to 47 mW/m² in a tenth of a billion years, to 35 in 0.3 and to 21 in 2.3. Its lid is 300 km thick after 0.3 and 376 after 2.3, and its rock warms by 180 K (computed here). The lid of the Mars of Breuer and Spohn (2003, their paragraphs 23 to 25 and Figure 3) grows from 50 km, where its plates stop, to some 300 in 0.27 billion years and to 375 to 395 from one billion on, and its rock warms by some 200 K.
- Mars in its run R0 ([solar-runs](solar-runs.md)) gives off 76 to 80 mW/m² from 0.2 to 0.7 billion years, 75 at one, 53 at two and 28 now (computed here). The Mars of Morschhauser and others (2011, their Figure 2c), under a still lid from its start, gives 74 to 80 from 0.1 to 0.6 billion years, some 62 at one, 40 at two and 20 now.
- Where the water of worlds of 0.2 to 0.33 Earths goes aloft from a hot sea, it loses to the lid what a half space of rock takes as its top warms, to 15 percent (`steam.test.ts`).
- Io, in balance with its tide, gives off what its tide and its decay make, to 1 percent (`heat.test.ts`).

## Left out

- The crust in the lid leads heat as the rock below it does, where Morschhauser and others (2011, their table 1) let the crust of Mars lead 3 W/m/K and its mantle 4, which keeps the lid thinner.
- The heat sources melt carries into the crust leave with the heat of the ground at once ([rock](rock.md)) and do not warm the lid.
- The share of melt that erupts is given and is one for every body. In Spencer and others (2020, their appendix C) it comes out of the heat, as what freezes in the lid must warm the rock that sinks through it, and that sets how cold the lid of Io is ([heat-left-out](heat-left-out.md)).
- The lid is equally thick everywhere, and rock that joins it or leaves it does so at one heat.

## Known wrong

- Rock without a lid under ground hotter than itself gives neither heat nor melt, and melts again once that ground is colder (derived here). A body of 0.11 Earths, a tenth of it water, 0.145 to 0.148 AU from a star of 0.25 Suns lies so under deep steam for 7 to 9 million years, its ground at 2011 to 2244 K (computed here). Such ground is molten at its top and would trade gas with the air all the while, which is left out.
- Young Mars gives off more than in the model of Morschhauser and others (2011, their Figure 2c): 119 mW/m² at its start, 101 at 30 million years and 91 at 50, for their 86, 66 and 70. The gap is widest at 16 million, 1.8 times their 64, and 80 for 74 are left at 100 (computed here). Both lids start 50 km thick, but theirs holds no heat (their equation 5). How much of the gap that makes is not reckoned.
- In the step in which the water of a body goes aloft it pays heat to its lid, but the lid is followed over that step under the old sea and does not get it. A world of 0.26 Earths, 0.06 of it water, pays 1.1 times what a half space of rock takes at detail 1 and 1.3 times at detail 4, and its ground is 0.8 percent cooler there (computed here).
- At detail 1 the edge where the calm Earth above freezes at once hangs on how its first step under the sea is cut. With an event 3 thousand years after its magma ocean it keeps an open sea until 1.7 billion years at 1.43 AU, and with one 4 thousand years after it at 1.45 AU too, but for its first 50 million years. Without them it freezes at both, and with the first it does at 1.44 and 1.45 AU. At 2 and 4 it freezes from 1.41 AU on with either (computed here).
