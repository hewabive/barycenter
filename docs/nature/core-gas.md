# The gas a core takes

How much of the gas that reaches a core in its gap it may take, which its envelope ([envelopes](envelopes.md)) takes no faster than ([cores](cores.md)), and what reaches it.
Code: `packages/nature/src/cores.ts` (`coreOf`, `GAP`, `CAPTURE`), `nebula.ts` (`blownOf`), `winds.ts` (`xrayShareFor`, `ownShareFor`).
Tests: `packages/nature/test/cores.test.ts`.

## The share it takes

- A core takes at most x/(1 + x) of the gas that reaches it, the rest flowing on past it, x being D′/3πν (Tanaka and others 2020, their equation 27; Tanigawa and Tanaka 2016, their equation 43).
- D′ is the area a second through which gas enters its Hill sphere, 0.29 r²Ωq^(4/3)/h² (Tanigawa and Tanaka 2016, their equation 8), over 1 + 0.04 K, the depth of its gap as the torque of [migration](migration.md) reads it (Tanaka and others 2020, their equations 2 to 4 and 28, after Kanagawa and others 2018).
- Deep in its gap x is near 0.8 q^(-2/3) h, whatever the viscosity: at 5 AU round a Sun at a height of 0.05 a core takes four fifths of what reaches it at a Jupiter and half near 7 Jupiters, and above that most of the gas passes it (their equation 30).
- The gas that first flows into the gap from beside it (Tanigawa and Tanaka 2016, their equation 13) is not taken, as Tanaka and others (2020) leave it out of their steady disk.
- Hydrodynamics has checked the rate of entry only up to a Jupiter; above it, runs find it both higher and much lower (Tanaka and others 2020, their section 5).

## What reaches it

- What reaches it is what the disk carries in, 3πνΣ (Tanigawa and Tanaka 2016, their equation 5 without its fall toward the disk's edge; chosen for play), up to twice theirs at 15 to 20 AU before 2 Myr (computed here; issue #354), less what the winds take outside its orbit (Tanaka and others 2020, their equations 19, 20 and 25).
- Those winds are the ones that end the disk ([disk-end](disk-end.md)): the greater of the X-rays with the ionizing light and of the far ultraviolet light ([disk-winds](disk-winds.md)), each between the orbit and the cut-off radius. The surface of the disk is not thinned by them, so the share they take of what the disk passes on is taken off what reaches the core (derived here). They are read at the 81 ages on which the end is sought, straight between them in the logarithm of the age (chosen for play).
- Cores inside it see the surface less by the shares taken outside them ([forming](forming.md)).

## Known wrong

- The gas a giant takes hangs on the step. Of the lone cores of the first 1000 Sun disks of the forming sheet, their seeds laid by luck 1 to 3, those that end with 100 Earths of gas or more hold at the usual step within 1.05 times what they hold at an eighth of it on the median and within 1.19 times at the 90th percentile; the core of disk 729, luck 3, holds 128 Earths at 0.098 AU against 212 at 0.196 AU (computed here). Where a giant stands within the last hundredths of an AU, and when it gets there, set how fast it takes gas. Issue #354.
- The winds outside a core are taken off what reaches it wherever they blow, as Tanaka and others (2020, their section 3.1) take them inside the radius of the disk, where its gas flows in. Round 1 to 2 Suns halfway through the life of a disk 0.32 to 0.47 of the winds inside the cut-off radius blow past half of it, where the similarity solution flows out (computed here).
