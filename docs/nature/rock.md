# Decay and melting of rock

The heat the decay in rock gives, and the heat at which rock melts at the ground. The walk that reads them is in [heat](heat.md).
Code: `packages/nature/src/heat.ts` (`decayOf`, `radiantOf`, `DECAYS`), `cloud.ts` (`thoriumOf`), `physics.ts` (`meltingAt`, `moltenOf`, `ROCK_MELT`), `interior.ts` (`solidusRise`, `solidusFall`, `WET_FALL`), `probe.ts` (`probeOf`).
Tests: `packages/nature/test/heat.test.ts`, `probe.test.ts`, `cloud.test.ts`, `drawn.test.ts`.

## Decay

- A solid body has heat of its own from the decay in its rock, from its tide and from what is left of the heat it began with. A kilogram of uranium 238, uranium 235, thorium 232 and potassium 40 gives 95.13, 568.47, 26.28 and 28.47 microwatts and halves in 4.468, 0.7038, 14.05 and 1.277 billion years, the two uraniums being 99.28 and 0.72 percent of the element and that potassium 0.0117 percent (Dye 2012), and rock holds 20.3 billionths of uranium, 79.5 of thorium and 240 millionths of potassium, as the rock of the Earth does (McDonough and Sun 1995). That is 4.9 picowatts from a kilogram of rock at 4.567 billion years (unchecked), the age the rock of the Earth is taken to have, where Jaupart and others (2007) give 4.8 ± 0.8, and 4.8 times more at the start. Rock of any system has at an age what that rock had (chosen for play). The rock of a made body holds the thorium of the Earth's times ten to the power of the thorium over silicon of its cloud, the logarithm of its thorium less those of its iron and its alpha elements (`birth-cloud.md`), as Botelho and others (2019) weigh the heat of rocky planets by thorium over silicon: 1.21 times at the iron of the Sun, where their twins of the Sun were born with +0.045 to +0.149, 1.11 to 1.41 times, from 8.6 billion years ago to now (their table 4); its uranium and potassium stay the Earth's, as no work giving them by metals could be read. A lone body laid by `probeOf` keeps the Earth's and may be given `decay`, a factor on that heat in its mantle and crust alike, which a made body never has. Iron and ice give none.

## When rock melts

- Rock is taken to melt at 1400 K, about where the rock of the mantle starts to melt at the surface (Hirschmann 2000), and under thick air as much hotter as its solidus is at its pressure: that of Katz and others (2003) to 10 GPa, then to 20 that of chondritic rock by Herzberg and Zhang (1996) and beyond that of Andrault and others (2011), as Monteux and others (2016, read in their section 2.2, equations 10 and 12) fit them, the last to 140 GPa: 130 K under 10 000 bar, 820 under 100 000, 2280 under a million. Under steam it melts cooler, as its melt holds water: by 43 K times the percent of water a melt is filled with to the power 0.75, 12 times the pressure of the steam in GPa to the power 0.6 and once that pressure (Katz and others 2003, their equations 16 and 17 and Table 2, set to melts under 2 GPa and to the solidus of wet peridotite up to 11 GPa), and by no more over 10 GPa (chosen for play): 12, 35, 101, 294 and 901 K under 10, 100, 1000, 10 000 and 100 000 bar, so rock melts at 1366 K under 100 bar of steam, at 1233 under 10 000 and at 1318 under 100 000. On a body with no air the point under the star is hotter than the mean by the square root of two, so lava appears there from a mean of 990 K and covers up to the whole day side. Under thick air the heat is even, and the whole body is molten above 1400 K.

## Known wrong

- Lava lies on too many bodies: more systems have a body with more than 0.02 of its ground molten than the check of rare bodies (`drawn.test.ts`) allows, a bound chosen for play. Issue #236: the module carries rocky cores to the inner edge of the gas; that this lays the lava is read, not tested.
- Under steam the solidus is read at the pressure of the steam alone, where Krissansen-Totton and others (2021, A.2) count all the water, carbon dioxide and oxygen over the rock: Elral (seed 11) melts under 1.3 kbar of steam beneath 35.7 kbar of air (computed here). Issue #303.

## Left out

- A lava world has no air of rock vapour: sodium and silicon monoxide are not among the gases of an air, as the air of rock vapour waits for the biosphere ([aims](../aims.md)). Issue #31.
