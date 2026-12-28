# The gas a core takes

How fast gas enters the Hill sphere of a core past its gap, and how what a core takes is missing in its disk. Its envelope takes in no more than that, and often less ([envelopes](envelopes.md)).
Code: `packages/nature/src/cores.ts` (`entryOf`, `drinkingReachOf`, `GAP`, `CAPTURE`), `sinks.ts` (`drawnTo`).
Tests: `packages/nature/test/sinks.test.ts`, `cores.test.ts`, `forming.test.ts`.

## What may enter

- The area a second from which gas enters its Hill sphere, D, is 0.29 r²Ωq^(4/3)/h² (Tanigawa and Tanaka 2016, their equation 8), over 1 + 0.04 K, the depth of its gap as the torque of [migration](migration.md) reads it, K of the turbulence of the middle plane there (Tanaka and others 2020, their equations 2 to 4 and 28, after Kanagawa and others 2018; Ida and others 2018, their equation 18).
- A core takes D times the surface of the gas beside it, or what its envelope takes in at that surface where that is less. In a gap that is drawn ([disk-1d](disk-1d.md)) that is the gas the gap leaves (`leftAt`), for what it asks, what the disk gives it and what pushes it alike (tested).
- Hydrodynamics has checked the rate of entry only up to a Jupiter; above it, runs find it both higher and much lower (Tanaka and others 2020, their section 5).
- With the gap alone to stop them, dug as if gas that is hardly stirred could not flow back, Ginzburg and Chiang (2019, their equation 18) end giants at 0.8 Jupiters in our disks at 8 to 32 AU at our stirring, 0.35 to 1.1; ours end at 1.2, 0.6 to 1.7 (39 giants; computed here). Theirs draw as Bondi has it, ours by the law above, and stop as the gas of the disk goes, as those of Tanaka and others do.

## Where it comes from

- The gas is taken from the disk within half a Hill radius of the orbit on either side (`GAS_REACH`), alike from each square meter, as NGPPS takes it (Emsenhuber and others 2021a, their section 4.1.2 and equations 54 to 56, which print a square root for the cube root of a Hill radius). Cells of the disk are wider than that: a core drinks from the part of a cell it reaches, and the cell gives it as a whole.
- The disk gives it in the step that moves its gas ([disk-1d](disk-1d.md)), so a core never takes what is not there, and there is no other bound on it. Two cores that reach one cell part what it gives by what each asks (derived here).
- What a core takes is gone from the disk: the gas beside it, what flows on to the cores and the star inside it, the torque on all of them and the end of the disk are read from what is left. It is read where the body stands at each moment of a step (tested), not where the step found it: at the edge of the gas over 900 K the torque turns within a hundredth of the orbit, and by the gas of its old place a body is sent back and forth over its place of rest.
- So what flows past a core is an outcome, not a rule. In a steady flow a core takes x/(1 + x) of the gas that reaches it, x being D over 3π times the viscosity of the drive and its flow, the f_local of Ida and others (2018, their equation 21), as Tanaka and others (2020, their equation 27) and Tanigawa and Tanaka (2016, their equation 43) find, within 0.012 of that share (`sinks.test.ts`).
- Ida and others take the least of f_local and 1 (their equation 22) and ask whether the entry, made for one α, holds where the turbulence is much the less (their footnote 7); x/(1 + x) is the same far from x = 1 and half of it at 1, and is kept as what a core takes is gone from what passes it.
- Deep in its gap x is near 0.8 q^(-2/3) h times the turbulence over the α of the flow (Ida and others 2018, their equation 25). With one α, at 5 AU round a Sun at a height of 0.05, a core takes four fifths of what reaches it at a Jupiter and half near 7 Jupiters, and above that most of the gas passes it (Tanaka and others 2020, their equation 30). Under the drive of [disk-drive](disk-drive.md), its flow 2.2 times its stirring, the turbulence is 0.06 of that α, and a Jupiter there takes a fifth (computed here).
- The gas a core first finds in its gap it drinks too, as NGPPS does; Tanaka and others leave it out of their steady disk.
- A core that a medium of a fixed surface carries, as in tests, takes the share x/(1 + x) of 3πνΣ instead.

## How growth and the disk meet

- Cores and disk go in turns ([forming](forming.md)). In a turn the cores grow first, by the gas as the last turn left it; then the disk walks through the turn by its own steps with the cores drinking along the orbits and solids they had, and the gas of each is set to what the disk gave (derived here).
- A core whose envelope asks for under a tenth of what may enter drinks at an even rate through the turn (`CALM`); any other is asked at each step of the disk, by the rate of its envelope where that is under nine tenths of what may enter, else by both solved over the step (`FREE`; chosen for play).
- The envelope is followed through the step in closed form, by the table of [envelopes](envelopes.md), and gains no more than may enter in it. So a core whose gas is slow to come does not leap to a giant between two steps: cores of 1 to 10 Earths with a millionth of their mass in gas hold after one turn of a tenth to seven tenths of the time to half their own mass 0.97 to 1.01 of what short steps give them (computed here; `sinks.test.ts`).
- Its height, opacity and the slopes of surface and heat are those of the disk as it would lie without its planets, the surface and heat themselves times what the planets have left of them. So the hollow a core drinks round itself, a cell or two wide, turns no torque (derived here).
- The last turns shorten as the gas runs out, so that growth ends with its disk.

## How close is close enough

- What a core takes in a given disk moves by at most 1 percent with 8 times the turns or 4 times the cells of the disk, in a gap that is not its own as outside one (`sinks.test.ts`).
- Against turns a tenth as long and steps of a quarter, lone cores of 40 Sun disks end with solids within 3 percent and orbits within 5 in nine of ten, and the giants among them with gas within 1 percent on the middle and 8 in nine of ten (computed here). Close enough is a tenth: the rate of entry itself is known to a factor of two.

## Known wrong

- The torque of a planet on the gas moves none of it in the disk: a gap is read in the rate of entry and in the torque alone, and no gas or pebbles pile up outside it but by the isolation mass of [cores](cores.md).
