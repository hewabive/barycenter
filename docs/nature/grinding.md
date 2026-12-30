# Planetesimals that grind

How the planetesimals of a disk with cores ([forming](forming.md)) break one another, where their pieces go, and how close cores grown among them come to published runs.

Code: `packages/nature/src/cores.ts` (`grindOf`, `breakingOf`, `pieceOf`, `strengthOf`), `swarm.ts` (`swarmOf`), `heaviest.ts` (`lighterOf`).
Tests: `packages/nature/test/grinding.test.ts`.

## Whole bodies and pieces

- Stirred by a core, planetesimals strike one another so hard that they break. So every cell holds two kinds, as in Kaufmann and Alibert (2023): whole ones, of the mass under which half of a ring is born ([first-bodies](first-bodies.md)), and the pieces of the broken.
- Whole ones lose mass as the cascade of Kobayashi and others (2011, their equations 18 to 20) takes it, at the speeds the cores stir them to (`grindOf`). Their equation 19 is taken with the factor 1.1 ρ^(-2/3) of the text below it, which the units ask for.
- Of a tail of sizes only the bodies that their own speed breaks grind, v²/2Q over 1, v² being their mean square speed and Q their strength. Lighter ones are slower as the mass to the 1/15 (Kobayashi and others 2010, their equation 15; `breakingOf`), and weaker. The rest would join rather than break, and here lie whole. As the light ones go first, what is left of a tail grinds less and less (`tailIn`; derived here).
- The mass in the law is that of the largest body of the cascade, 12 times the one that halves its mass in rock and 14 in ice, by the law's own slope of sizes (derived here).
- They are as strong as the ice of Kobayashi and others (2011, their equation 5 and section 4) or the basalt of Guilera and others (2014), both after Benz and Asphaug (1999, not read), and are held by their own weight besides (`STRENGTH`). They change from one to the other at once, at the density half way between rock and ice (chosen for play).
- The cascade ends at the pieces that the gas calms so far that they break no more (their equations 26 to 29, C_L 0.5; `pieceOf`), some 0.2 to 7 m in radius in made disks (computed here). All pieces of a place have that one size.
- Pieces drift inward each time the cores meet (`stream`). Each core takes its share of those that pass, as it takes pebbles ([cores](cores.md)). A core that turns pebbles back holds the pieces outside it too, and what passes every core gathers where the pressure of the gas peaks by its inner edge, or falls into the star where it does not (derived here). Their ice goes where the disk is too warm for it.
- What is ground is what cores caught, what fell into the star, what went as vapour and what lies there as the gas ends (`Pieces`), to 10^-9 of it (tested). The last feeds nothing (chosen for play); how much it is stands in `docs/generated/forming.md`.
- After the gas whole ones grind on, and their pieces are lost, as nothing brings them in ([feeding](feeding.md); derived here).

## How close is close enough

- A factor of 2 in what is ground (chosen for play).
- Equation 30 of Kobayashi and others (2010), with joining and breaking both in it, was solved in one ring at 1 AU from the tail of sizes of [first-bodies](first-bodies.md). After 3 and 10 times of the law the part ground here is 0.9 to 1.7 of the ring's from v²/2Q of 0.6 to 100, and 2.2 and 1.4 at 300 (computed here).
- After one time of the law it is 0.9 to 2.1 of the ring's from 0.6 to 10, but 2.7 at 30, 0.18 of the tail for 0.07, and 5 at 300, 0.16 for 0.03: a tail has few light bodies to begin its cascade with. From 0.1 to 0.3 it is 0.1 to 0.6 of the ring's after 1 and 3 times, where no more than 0.06 of the tail is ground (computed here).
- The law given the middle body and all of the tail grinds 0.50, 0.75 and 0.91 of it by its own terms, whatever the speed: 8, 2.4 and 1.4 times the ring's at 30, 15, 4.5 and 2 times at 300, and over 100 times at 0.1. So the one used here is the nearer at every speed and time tried (computed here).
- Round a Sun 0.8 of what is ground is struck at v²/2Q over 10 and 0.65 over 30, three quarters of it past 5 AU beside bodies of over 30 Earths; at 0.5 to 1.5 AU 0.4 is over 10 (48 disks, computed here).

## Beside published runs

Cores among planetesimals that wear down, grown together through `formingOf` beside the runs of Kobayashi and others (2011): solids of 10 and 3 times the least-mass nebula, icy bodies of one size, nothing that migrates, no pebbles, 10 million years.

- Without air, among bodies of 10 km, with cores of their 1 g/cm³ and all of it starting as slow as theirs (tested), they end at 0.79 to 1.5 and at 0.68 to 1.1 of the masses of their figure 3, read by eye, from 3.2 to 13 AU, held to a factor of 2.2 (tested).
- At 6.4 AU in the richer disk they have 1.5, 1.2, 1.1 and 1.1 of their figure 6 at 0.2, 0.4, 1 and 2 million years, held to the same factor (tested).
- In rock at 1, 1.4 and 2 AU of the least-mass nebula they end at 0.82 to 1.3 of figure 8 of Kobayashi and others (2010), read by eye, held to 1.5 (tested).
- The law given the middle body and all of the tail leaves 0.33 and 0.41 in rock at 1 and 1.4 AU, and nothing grown at 2. In ice it ends as near to theirs as the one used here, so there these runs do not tell the two apart (computed here).
- The pieces that drag leaves whole are within a factor of 1.5 of their equations 28 and 29: some 12 m beside a core of 0.03 Earths at 6.4 AU, 0.8 m beside one of 20 (tested).
- Of the pieces that drift past, a core with air catches what Levison and others (2010, their figure 8) show: of 3 m within a factor of 1.6, of 10 m up to 2.2 times as much at one Earth and 1.2 at 18 (tested). One Earth catches 0.027 and 0.13 of them there.

## Known wrong

- **Neighbours.** Their cores stand 10 Hill radii apart at every mass, as each eats up lesser ones, which they take for half as much growth again (2011, under their equation 12). Ours are laid so far apart for 0.1 Earths and join only at 2√3 ([forming](forming.md)). So with nothing ground in the least-mass nebula they have at a million years 0.27 to 0.36 of figure 3 of Kobayashi and others (2010) at 3.2 to 6.4 AU, and with that half by hand 0.84 to 1.1 (computed here).
- In made disks that half moves nothing. Round a Sun, cores born near 1, 3, 5 and 10 AU have grown 1.00 to 1.04 times as they turn to pebbles, and with it by hand the giants and the ground at 1 AU stay as they are (24 disks, computed here).
- **Cores laid closer end heavier.** Laid 10 Hill radii apart for 0.01 Earths they meet and join, and end at 4.1 and 3.3 of figure 3 of Kobayashi and others (2011) at 3.2 and 4.5 AU in the richer disk, and at 0.81 to 1.9 in the other eight places (computed here). So there the runs above hold only for cores laid as far apart as these.
- **Bodies that join** stay as heavy as they were born. In the ring above, of 71 kg/m² and at a v²/2Q of 0.03, the middle of the bodies under 0.001 Earths is 1.6, 4.1 and 7 times as heavy after 0.1, 0.3 and a million years (computed here). Followed, that would grind less still and leave fewer, heavier bodies.
- **The sizes between.** Ours are whole or pieces, with none of the bodies between that the copy and theirs have. So among bodies of 100 km cores grow too slowly: without air they end at 0.24 to 0.62 of their figure 5, where the copy has 0.6 to 1.5 (computed here).
- **Cores with air among pieces.** With air ours part from figure 3 of Kobayashi and others (2011) from 7 times more to 29 times less. A copy of their run, made from the equations they print, with their rings and the whole range of sizes, parts from it as far. So the figure does not follow from the text alone, and nothing here is fitted to it. Earths after 10 million years, theirs by eye (computed here; a dash where they show none):

| bodies, solids   | from             | 3.2 AU | 4.5  | 6.4   | 9     | 13    |
| ---------------- | ---------------- | ------ | ---- | ----- | ----- | ----- |
| 10 km, 10 times  | ours             | 15     | 17   | 26    | 33    | 41    |
|                  | copy of the text | 91     | 69   | 44    | 50    | 85    |
|                  | their figure     | 5.7    | 4.3  | 3.7   | 4.5   | 10    |
| 10 km, 3 times   | ours             | 0.85   | 0.59 | 0.35  | 0.13  | 0.028 |
|                  | copy of the text | 15     | 3.7  | 5.6   | 5.4   | 0.094 |
|                  | their figure     | 0.57   | 0.67 | 1.2   | 1.0   | 0.13  |
| 100 km, 10 times | ours             | 8.4    | 7.8  | 2.4   | 0.38  | 0.052 |
|                  | copy of the text | 42     | 41   | 52    | 44    | 0.39  |
|                  | their figure     | 16     | 24   | 29    | 11    | 0.26  |
| 100 km, 3 times  | ours             | 0.62   | 0.29 | 0.057 | 0.011 | –     |
|                  | copy of the text | 4.7    | 6.1  | 0.89  | 0.064 | –     |
|                  | their figure     | 3.6    | 1.9  | 0.37  | 0.04  | –     |

- In the copy pieces caught at 0.3 of the rate bring the cores among bodies of 10 km in the richer disk within a factor of 4 of the figure to 13 AU (computed here). The text gives no reason for it.
