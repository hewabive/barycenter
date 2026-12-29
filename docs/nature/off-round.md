# Off a round orbit

How far a body in the gas leans from the plane of its disk, and what one that leans, or whose orbit is stretched, takes of the pebbles there.

What a round orbit takes is in [cores](cores.md), how a chain stretches its members in [chains](chains.md).
Code: `packages/nature/src/cores.ts` (`strayingOf`, `sharedLeanOf`, `LEVELLING`, `STRAYING`), `forming.ts` (`merge`).
Tests: `packages/nature/test/cores.test.ts` (the figures of Liu and Ormel and of Levison and others, a lean from birth on).

## How close is close enough

- The most a stretched orbit takes, within 10 percent of the four times of Liu and Ormel (2018, their figure 3).
- The side on which a body falls: where the small bodies of Levison and others (2015, their figures 2 and 3) stop growing it takes under a hundredth of its pebbles, and where the heavy go on over half (derived here from their figures, read by eye). How fast each side grows is not held.

## The lean of a body

- A body is born with the tilt of the planetesimals it is made of, less by the root of the ratio of one of their masses to its own: the planes of many point every way, and their sum leans so much less (derived here).
- It never holds less than that of those about it. This is the floor of [feeding](feeding.md), where bodies and planetesimals share their stretch and tilt. Where no planetesimals are left there is no floor, and it is levelled toward nought (derived here).
- The gas levels it in t_wave/0.544 (`LEVELLING`), as it rounds an orbit in t_wave/0.78 ([chains](chains.md); Cresswell and Nelson 2008, their equations 9, 11 and 12). Their terms in the square and cube of tilt and stretch over the height of the gas are left out: a tilt of a fifth of the height is levelled 1 percent slower by them.
- What a body eats comes in level, so its lean falls as its mass grows. Of two that merge the lean is that of their momenta added in squares, as their planes point every way (derived here).

## What it takes of the pebbles

- What a round orbit takes is multiplied by the ratio of two efficiencies of Liu and Ormel (2018) and Ormel and Liu (2018): off the round orbit and on it. Flat and thick layers are joined as they join them, by the squares of their inverses. The ratio alone is theirs, so a round orbit takes what [cores](cores.md) says.
- The speed at which pebbles are met is the larger of that on a round orbit and 0.76 of the stretch, and 0.68 of the lean across the plane, both in orbital speeds. The faster they are met the more pass in reach, until they pass too fast to settle, past (q/St)^(1/3), q the mass of the body over that of its star.
- A body that leans spends its time above and below the pebbles, which lie at the height of the gas times √(α/(α + St)), and meets a layer thicker by its lean.
- A tenth of an Earth at a headwind of 30 m/s and a Stokes number of 0.01 takes 4.1 times as much at a stretch of 0.03 as on a round orbit, where they find 4 (tested).
- The disk of Levison and others (2015), pebbles of a Stokes number of 0.6 in gas stirred by 4·10^-3: a body of up to 0.005 Earths leant by 0.01 to 0.05, as theirs are at a million years, takes under a hundredth; from a tenth of an Earth, leant by up to 0.005, over half (tested).

## Known wrong

- Pebbles too fast to settle can still strike the body, which is left out. At a stretch of 0.1 the body of figure 3 of Liu and Ormel takes 1.4 times what it does on a round orbit, here 0.5.
- The turbulence of the gas gives pebbles a speed of their own, which Ormel and Liu (2018) weigh and which is left out.
- That turbulence also tilts bodies, which is left out; its size is not known here.
- Planetesimals stretch a body as they tilt it, and its pebbles are taken as though they did not.
- Bodies of one disk do not lean by meeting each other.
