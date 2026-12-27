# The still lid of rock

Code: `packages/nature/src/lid.ts` (`lidOver`, `lidThrough`, `lidAfter`, `restLead`, `rockOnceIn`), `heat.ts` (`cooked`, `plateAfter`, `brinkAt`, `LID`).
Tests: `packages/nature/test/lid.test.ts`, `heat.test.ts`.

## The rule

- A body without plates ([heat](heat.md)) has one still lid: the rock over its mantle that is too stiff to turn over. It is followed as sixteen shells of one thickness (`LAYERS`). Each leads heat, holds heat and makes its share of the decay, so a thick lid gives off what it kept of its hot youth beside what comes up now. The mantle below has one heat.
- A shell of rock leads 4.2 W/m/K and holds 1265 J/kg/K (Driscoll and Barnes 2015), and heat is led between two radii by the difference of their inverses, as in the ice of [ice-shells](ice-shells.md) (derived here).
- Crust in the lid leads 3 W/m/K (`CRUST_CONDUCT`), as Morschhauser and others (2011) take for Mars and Tosi and others (2017) for an Earth over rock of 4. A shell cut by the foot of the crust leads as the two in line (`leading`; derived here).
- The heat sources melt has carried into the crust warm the shells they lie in, spread evenly through the depth of the crust (`crustIn`), as O'Rourke and Korenaga (2012, their equation 38) hold them in theirs. Crust under the lid warms the rock.
- The foot of the lid stands where rock is 2.23 RT²/E cooler than the mantle, the span over which it stiffens (Kite and others 2009; [heat-left-out](heat-left-out.md)), and is found by its balance: what the mantle brings is what the lid leads up from its foot and what the rock that joins it needs, 1265 J/kg/K over that span (Morschhauser and others 2011, their equation 4 and table 1). They lay the heat in their lid at rest (their equation 5), without the heat it holds.
- The mantle brings the heat of its turning, 0.53 times the 4.2 W/m/K and the cube root of its vigor, without the critical number 660, times RT² over those 300 kJ/mol to the power 4/3 (Solomatov and Moresi 2000), and no more than it would with no lid at all.
- That is so while what lies over the rock is colder than it. Rock that turns takes in no lid warmer than itself, and rock at rest none that gives it heat: the foot stays where it is and the heat goes down (derived here).
- Where it turns too slowly it brings what rock at rest does: a ball or shell heated evenly within, whose mean is as warm as the mantle, gives off through its top 4.2 W/m/K times the fall to its foot times 5 over its radius for a ball, and 3 over its thickness for a thin shell (`restLead`; derived here). So the rock of a small icy body, all lid in the end, cools as a ball does.
- With its melt the mantle loses 6·10^5 J/kg of latent heat and the heat of the melt over the fall to the foot of the lid (Morschhauser and others 2011, their equation 1).
- The fifth of the melt that erupts ([gases](gases.md) G5) gives its heat off at the ground. Four fifths freeze within the lid and leave their latent heat and what they are warmer than the rock about them there, as Spencer and others (2020, read in full in their version on arXiv) find most of the magma of Io does.
- In each place of the lid melt freezes by how much cooler the rock there is than the mantle, and nowhere under 1000 K (`BRITTLE`), where rock is too stiff to be let into (Spencer and others 2020, their equation 6 and table 1). They choose the rate of it too, from which the share that freezes follows; here the share is given and the rate follows.
- As melt leaves the mantle the lid sinks into its room, each part of it as fast as the melt that goes up past it, and brings its cold down with it (Spencer and others 2020, their appendix C).
- A lid starts 200 m thick, the thinnest it is followed at (`LID_THINNEST`; chosen for play), with its heat straight from foot to ground, at birth and as its last magma ocean freezes ([heat](heat.md)), and grows as a half space cools (derived here). A first lid of 100 or 400 m gives the same heat from 0.1 million years on, within 1 percent (computed here).
- A lid ends where plates begin, and there is none while the ground is within 1 K of its foot (`LID_DROP`; chosen for play). Where ground cools through that foot, the new lid is as thick as the part of the shell before it that is colder than its foot, so the heat that leaves does not fall by its being laid (derived here).
- A plate too starts at 200 m, or as thick as the lid it takes over from, and grows until it is as thick as plates that turn. Until then what leaves by its top is what the rock that joins it loses on its way to its place in a lid so thick, and the rock under it loses nothing (`plateAfter`; derived here). So for 57 million years a wet Earth gives off 1.09 times what a half space of rock does, and then what plates that turn do, with no leap between (computed here; `heat.test.ts`).
- No rock joins a plate that is warmer than it, as under a hotter sea (derived here).
- Where plates stop, the lid is as thick as the part of their plate that is colder than its foot and holds the cold of that part; the rest of the cold of the plate goes to the rock below, so the heat that leaves does not leap (`rockOnceIn`; derived here). Where they begin again, the lid goes down into the rock, which pays for what the lid is colder than such a plate over the rock it leaves, no thicker than the lid was.
- Under ground hotter than its foot, as after a great impact, heat reaches 8 km into a lid from above in two million years (computed here). Until it comes through, its foot moves as under cold ground and the rock below is stirred by the coldest of its shells, not by the ground; then the lid melts away into the rock and is gone (`meltedAway`), and a new one grows by the balance of heat once the ground is colder than its foot again (derived here).
- Ground under steam and its lid are found together: what the steam lets through ([deep-water](deep-water.md)) is what the lid gives at that ground, its shells followed with it over the step (`crownOf`; derived here). Ground hotter than its lid warms the lid; a night without light has no such heat to give, and stands as over rock that gives none. The flow told of a step is what the lid gave under the ground before it, so while the lid warms it comes a step late.
- The past of a steam world is told in fine steps until its ground is as warm as over a lid at rest ([steam-ground](steam-ground.md); derived here).
- A sea that is laid on hot ground cools it to 270 K at its floor, and the lid gives it the more. That heat, and not the flow under the steam, tells whether the sea freezes through ([water-caps](water-caps.md); `quenchedBy`; derived here).
- So an Earth without plates 1.35 AU from a Sun, whose magma ocean ends at 38 million years under ground at 1361 K, does not freeze over at once. It keeps an open sea for 32 million years more, under 28 bar of carbon dioxide at first (computed here).
- The rock under a lid holds what the whole mantle would at its heat, warmer with depth as under plates, less the room of the lid at the heat rock has on top, which is what a lid takes as it grows (derived here).
- Melt under the lid, the crust it can bear and the air see the whole lid: down to where the mantle has its heat, by the fall over the last span at the pace the lid leads heat from its foot (`ledAtFoot`) or the mantle brings it, the greater, through rock that sinks as melt leaves (derived here): in young rock as deep as a half space cools (`heat.test.ts`).

## Its steps

- The heat of the shells and the place of the foot are found at the end of a step, so no step is too long for them, in two parts of 0.29 of it each, the second from where the first points to, with the heat, the turning and the melt of the mantle straight over the step. That is right to the second power of the step (derived here; `STAGE`).
- Where that would leave the rock colder than lid, core and ground, the step is taken in one part, which never does (`lid.test.ts`).
- Where the melt freezes hangs on the heat of the shells and is found with it, in rounds until no shell's share moves by 10^-4 (`LAID_CLOSE`; chosen: numerical setting).
- Over any walk what comes in at the foot and is made in the shells is what they hold and what leaves by the top, to 10^-6 of it (`lid.test.ts`).
- Rock whose plates rest a billion years and start again has lost what left by the top, less what it made: exactly, with the cold of its plates counted (`lid.test.ts`), and to 5 K for an Earth (`heat.test.ts`), whose heat is told without the cold of its plates: they thin from 48 to 39 km as those years warm it by 49 K (computed here).
- The heat of the rock and of the core's top are found with the lid, each losing what the next gains. Else the little rock under a small body's lid swings in heat.
- Where rock could stir up more heat than comes in, what the lid took in the last step sets the next, at most twice as long (`strideOf`; chosen for play), as thick lids take far less (derived here).
- The heat Mars, the Moon and Venus give off now is the same at detail 1 as at 16 to 0.2 percent and what Venus melts now to 0.3 (computed here). So is that of small bodies with a core, long frozen (`heat.test.ts`).

## How close it is

- A lid over rock that brings nothing gives off what a cooling ball does, to 2 percent, from a hundred thousand years to a billion (`lid.test.ts`).
- The rock of Dione, Rhea, Titania and Oberon gives off now 0.93 to 0.98 of what a ball of it does that conducts out from its birth, followed in a hundred shells (`heat.test.ts`; computed here): theirs turned over while young and lost more then.
- With 64 shells the bodies of [heat-checks](heat-checks.md) give off the same to half a percent, and the crusts of Mars, the Moon and Mercury are 1.4 percent thicker (computed here).
- Where the plates of a cold world of Mars's mass stop at 1.8 billion years, the heat through its ground falls from 57 to 48 mW/m² in a tenth of a billion years, to 43 in 0.3 and to 29 in 2.3. Its lid is 176 km thick after 0.3 and 257 after 2.3, and its rock warms by some 100 K (computed here). The lid of the Mars of Breuer and Spohn (2003, their paragraphs 23 to 25 and Figure 3) grows from 50 km, where its plates stop, to some 300 in 0.27 billion years and to 375 to 395 from one billion on, and its rock warms by some 200 K.
- A lone Mars gives off 73 to 63 mW/m² from 0.2 to 0.7 billion years, 59 at one, 45 at two and 26 now (computed here). The Mars of Morschhauser and others (2011, their Figure 2c), under a still lid from its start, gives 74 to 80 from 0.1 to 0.6 billion years, some 62 at one, 40 at two and 20 now.
- Where the water of worlds of 0.2 to 0.33 Earths goes aloft from a hot sea, it loses to the lid what a half space of rock takes as its top warms, to 15 percent (`steam.test.ts`).
- Io, in balance with its tide, gives off what its tide and its decay make, to 1 percent (`heat.test.ts`).

## Left out

- The share of melt that erupts is given and is one for every body. In Spencer and others (2020, their appendix C) it comes out of the heat, as what freezes in the lid must warm the rock that sinks through it, and that sets how cold the lid of Io is ([heat-left-out](heat-left-out.md)).
- The lid is equally thick everywhere, and rock that joins it or leaves it does so at one heat.

## Known wrong

- Rock without a lid under ground hotter than itself, as when deep steam comes back after the last magma ocean has frozen, gives neither heat nor melt, and melts again once that ground is colder (derived here). Such ground is molten at its top and would trade gas with the air all the while, which is left out.
- Young Mars gives off more than in the model of Morschhauser and others (2011, their Figure 2c): 161 mW/m² at 16 million years, 123 at 30, 102 at 50 and 83 at 100, for their 64, 66, 70 and 74 (computed here). Theirs starts under a lid of 50 km that holds no heat (their equation 5), so what rock gives off as it cools into a lid is left out there.
