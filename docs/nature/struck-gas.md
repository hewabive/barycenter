# Gas a merger takes

When two planets merge after the gas of the disk is gone, the blow heats the new planet, its envelope swells and flows off. That is no second loss beside the outflow of [envelope-loss](envelope-loss.md): the heat of the blow goes into the one store of heat that outflow is reckoned from, and the outflow takes what it takes (Biersteker and Schlichting 2019).
Code: `packages/nature/src/shedding.ts` (`agedOf`), `history.ts` (`strikeOf`), `boiling.ts` (`boiledOf`).
Tests: `packages/nature/test/boiling.test.ts`.

## The walk

- A planet is walked along its record ([encounters](encounters.md)): from one mark to the next its gas flows off at the orbit it then has, in the light of that time, and at a merger the lighter planet has been walked to the same time along its own record. A planet first met within 10 million years of the end of the disk is walked anew from the parting of its gas, any other from what it was left with then.
- A merger adds the solids, the gas and the heat of both. The energy of the blow is ½ m₁m₂/(m₁ + m₂) v², v the speed at which the two touch, the fall onto each other in it.
- Half of that energy stays as heat (`STRUCK_KEPT`): the middle of the 0.4 to 0.6 that Carter and others (2018, not read) find in runs of blows like that of the Moon, as Biersteker and Schlichting (2019, their section 3.3) give it.
- A planet with no gas brings the heat its rock starts with under a lid, 1620 K ([heat](heat.md); chosen for play).
- From its first merger on, a planet's core and the base of its envelope are at one heat, as Biersteker and Schlichting (2019, their section 2.1.1) take it for molten rock with no crust: they meet within 100 years (`HELD`; a setting of the reckoning, 10 years giving the same masses below within 4 percent, computed here). The 10^5 years of [envelope-loss](envelope-loss.md) are what the scheme of Rogers and others (2024, their section 3.2) can follow, and what boils off as the disk goes hardly hangs on them, by their word.
- A mark holds the gas left when the next mark comes, or at the age the system is laid at.

## Left out

- The gas the shock itself throws off: a tenth of it at most where the lighter planet is under 0.15 of the other (Biersteker and Schlichting 2019, their figure 5, after another work).
- The energy freed as the two settle into one ball after they touch: up to 0.4 of that of the blow at the speed of escape for two alike, next to none for a small one (derived here).
- Planetesimals that fall later, the decay in the rock and the sinking of iron warm no envelope.
- A giant, with more gas than solids, keeps all its gas and passes as it is.
- A planet that ends with no gas is read as bare at every age, also at those before the blow that took its envelope.

## What holds it

- The mass that takes half the envelope of a planet at its speed of escape, all the energy kept as heat as in the figures 7 to 9 of Biersteker and Schlichting (2019, read off), over the mass of the planet; the core 2000 K before the blow (computed here):

| Planet, Earths | At, AU | Gas over the core | Here  | Theirs |
| -------------- | ------ | ----------------- | ----- | ------ |
| 3              | 0.5    | 0.005             | 0.035 | 0.044  |
| 3              | 0.5    | 0.02              | 0.044 | 0.052  |
| 3              | 0.5    | 0.05              | 0.057 | 0.072  |
| 3              | 0.5    | 0.12              | 0.077 | 0.118  |
| 3              | 1      | 0.02              | 0.050 | 0.056  |
| 3              | 1      | 0.12              | 0.094 | 0.128  |
| 3              | 2      | 0.12              | 0.107 | 0.130  |
| 5              | 0.5    | 0.05              | 0.067 | 0.084  |

- Close enough is a factor of two, their own doubt in the heat of a blow (their section 3.3); the tests hold these eight. As in theirs a planet loses all or next to nothing: under a tenth and over nine tenths lie a factor of 1.1 to 1.6 apart in mass.

## Known wrong

- At 0.1 AU, and from a core of 6000 K at 0.5 AU, a fifth of their mass takes half the envelope: such a planet here is near losing it with no blow (computed here).
