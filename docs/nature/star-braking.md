# How a wind brakes a star

The turning of a star of up to 1.35 Suns, walked from its birth to the end of its main sequence. The day of any other star, and what holds for all, is in [star-day](star-day.md).
Code: `packages/nature/src/braking.ts` (`walkedDay`, `startOf`, `letGoOf`, `walkedShare`, `stirringOf`, `stirredTurn`, `GRIP`, `DIPOLE`, `LOSS`, `CORELESS`, `TIED`, `STARTS`, `LET_GO`, `WALKED`), `physics.ts` (`starTurn`, `HELD_SHELL`), `system.ts` (`gather`).
Tests: `packages/nature/test/braking.test.ts`, `glare.test.ts`, `field.test.ts`.

## The walk

- A star carries two amounts of angular momentum, one in its stirred shell and one in the core under it. Its wind takes from the shell, the core feeds the shell, and the day is that of the shell. The law joins two published ones, the torque of Johnstone and others (2021a) and the coupling of Spada and Lanzafame (2026), and one step made here for fast starters (below). No number is fit to the days it is held to.
- **Start.** The luck of a star draws its first day: 0.82, 4.76 and 13.4 days for the 5th, 50th and 95th star of a hundred. They are the days of NGC 6530 at two million years as Johnstone and others (2021a) read them, the geometric mean of those at 0.5, 0.75 and 1 Suns. Between them half a bell in the logarithm runs to either side of the middle (chosen for play).
- **Disk.** While its disk lasts a star keeps its first day, as Gallet and Bouvier (2015), Tu and others (2015) and Johnstone and others (2021a) have it, or turns as fast as it holds together if that is slower.
  - Every star of a made system is held to the end of the disk it is made with ([disk-gas](disk-gas.md)), at half a Sun 2.2 million years in the middle, and at 0.1, 0.2 and 0.3 Suns 0.23, 1.1 and 1.5 (computed here).
  - A star looked at alone, as in the tests and tables below, has no disk told. It is let go at 13.5 million years over the root of its first turning over that of the Sun, at 15 at most (Johnstone and others 2021a, their equation 15): at 5.6 million years for the middle star of any mass.
  - The days are drawn before the disks, as the X-rays of a day end a disk, and a disk tells no day.
  - A star of any mass so keeps its first day as long as its stirred shell holds over 2 in a hundred of its mass. Under that share Villebrun and others (2019) find the fields of young stars of 1 to 4 Suns gone in about a hundred thousand years, as no shell is left to make them. With no field to hold its disk off, a star turns at once in the day it has without a disk (chosen for play).
- **Wind.** The torque is that of Johnstone and others (2021a, their equations 4 to 8, after Matt and others 2012), with a dipole that falls with the Rossby number to the power 1.32 and a wind that falls with the power 1.76 and grows with the mass to the power 0.649, times their constant 11 that gives the Sun its braking.
  - Both stay full under 0.0605 of their Rossby number, which is 0.97 for the Sun.
  - A star stops braking at the Rossby number of the Sun, near which van Saders and others (2016) find braking weakens.
- **Coupling.** Core and shell share what they differ by over 565 million years at 0.6 Suns, times the mass over 0.6 Suns to the power −1.83 below that and −5.72 above (Spada and Lanzafame 2026, their equation 6). That is why orange dwarfs stall: the core gives back what the wind takes.
  - A star that starts faster than their 7.18 days is tied closer, by the root of that ratio. Gallet and Bouvier (2015) find powers near that for the turning on settling; to take it by the first day is a step made here, so that no star needs its own later day.
- **Inside.** Shell and core have the inertia of the tracks ([star-inside](star-inside.md)): that of the shell comes from its mass and its foot by a ball of gas in balance above it (computed here), within 2 percent of the table of Baraffe and others (2015) where the shell holds over a thousandth of the star. A core that grows takes the turning of the shell it grows from.
- **Turnover.** Until a star of any mass settles, the time its shell takes to turn over follows the depth, the mass and the light of the shell, on the scale at which it meets the time its temperature tells ([star-day](star-day.md)) as it settles, that of 1.25 Suns for heavier ones, and is never shorter than that time (computed here). Slow starters so stay saturated as long as they are young. The field of a star and its Rossby number on the generator page read the same time. Its X-rays and its wind read a longer one in a red dwarf (below).
- **Planets and stars taken in** add their spin to the shell at their moment, and the walk goes on from there. What passes the limit of [star-day](star-day.md) is lost.
- **Steps.** A star is walked once over moments that do not hang on the age read, so each moment is the same from every later age. The steps are within 0.5 percent of far finer ones in the mean and 3.4 at worst, where a red dwarf leaves the full level (computed here).
- **Stars stirred all through**, under 0.35 Suns, lie outside the law of Spada and Lanzafame, by their own word. Up to 0.3 Suns the tracks give them no core, so they turn as one body.
  - Their wind reads the longer of two turnover times, that of their temperature and that of their mass (Wright and others 2018), as their X-rays do ([composition](composition.md)). The two cross near 0.39 Suns. Their field reads the first alone, on which its law was fit ([star-field](star-field.md)).
  - Past the full level their wind takes 2.25 times more (`CORELESS`; Lu and others 2024, from stars older than two billion years), falling to once from 0.35 to 0.4 Suns (`CORED`; chosen for play). At every age it would turn the middle star of 0.2 Suns in 23 days at 650 million years, where 0.7 is measured (computed here).
- **End of the walk.** The coupling was fit up to 1.25 Suns. From there to 1.35 the day goes over to the fits of [star-day](star-day.md), evenly in its logarithm (chosen for play). Past the main sequence a star keeps the spin of its last day ([star-day](star-day.md)).

## How close

Close enough is 20 percent for the slow sequence of 0.4 to 1 Suns, and a factor of 1.5 above a Sun, for slow, middle and fast stars and for red dwarfs (chosen for play). The gaps below are root means in powers of ten, computed here.

- **Slow sequence**, started at 7.18 days as Spada and Lanzafame do, against the eight clusters from the Pleiades to M67 in their figures: 0.03 over 87 points of 0.4 to 1 Suns, and 0.15 over 27 of 1.05 to 1.25.
- **Slow, middle and fast stars**, at 0.5, 0.75 and 1 Suns, against the 5, 50 and 95 percent of clusters from 12 million to 2.5 billion years (Johnstone and others 2021a): 0.09, 0.18 and 0.16.
- **The same**, at 0.5, 0.8 and 1 Suns, against the 25, 50 and 90 percent of clusters from 1.5 million to a billion years (Gallet and Bouvier 2015, their table 1): 0.13, 0.23 and 0.29.
- **Red dwarfs**, at a quarter of a Sun, against the 5, 50 and 95 percent of clusters from 2 to 651 million years (Johnstone and others 2021a), let go at 1.2 million: 0.27. From 0.2 to 0.3 Suns the middle star turns in 66 to 70, 88 to 91 and 119 to 123 days at 4, 6 and 10 billion years, where Lu and others (2024, read off their figure 2) show about 85, 100 and 120.
- **Old field stars**, the 21 of van Saders and others (2016) of 0.84 to 1.27 Suns, at the two masses and ages they give: 0.14, and 33 of 41 within 1.5. From 1.1 Suns, past 0.7 of the main sequence, ours are 1.5 times too slow in the middle, 2.3 at worst ([evidence](evidence/star-day.md)).
- **The Sun** turns in 25.4 days at its age from the middle start and within 5 percent of that from the others, where it turns in 25.4.

What is past it, as the walk's day over the measured one:

- **Fast young stars brake too hard.** The fast star of Gallet and Bouvier turns 1.9 to 3.1 times too slowly at 0.5 and 0.8 Suns from 125 to 150 million years, 1.9 and 2.5 at 0.8 and 1 Suns at 220, and 2.0 at 0.5 Suns from 550 to 625.
  - The torque was fit with cores tied to their shells in 26 to 35 million years, and the coupling here is 30 to 790. A wind that brakes a shell almost alone slows the surface more with the same torque.
  - The level at which braking is full is taken from X-rays, and the wind is assumed to share it (Johnstone and others 2021a). Braking full from 1.2 times that Rossby number would bring those of 125 to 150 million years to 0.8, 1.7 and 1.1 at 1, 0.8 and 0.5 Suns, and spoil the slow sequence and later ages (computed here).
  - At half a Sun the middle star turns 4.0 times too slowly from 125 to 150 million years and the slow one 2.4. A disk that ends at 2.2 million years, as in a made system, leaves 2.4 of the 4.0.
  - Their hard light is not too low for it at 125 to 150 million years, as it is full at either day. The fast Sun sends 0.83 of its own at 220, and the middle star of half a Sun 0.38 at 550 to 580 (computed here).
- **The start and the end of the disk.** The fast Sun and the middle star of half a Sun turn 1.6 times too slowly at 13 million years, before their wind counts. A first day of 0.86 instead of 1.21 days mends the one, a disk that ends at 2.2 million years the other.
  - The slow stars of a made system start to spin up too soon, as first day and disk are drawn apart. One of half a Sun that starts at 7.18 days and is let go at 2.2 million years turns in 3.3 days at 13, where the slow quarter of h Persei takes 5.6; a disk of 5 to 7 million years gives 4.9 to 5.6 (computed here). Gallet and Bouvier (2015) find that slow starters need the longer disks. At 300 million years it still turns 13 percent faster than the slow sequence of NGC 3532.
- **Clusters that differ.** No walk spans these.
  - The middle star of α Persei at 80 million years turns 3.5 times faster than that of the Pleiades at 125, so the walk is 1.7 to 3.9 times too slow for it at 0.8 Suns.
  - The middle star of half a Sun turns in 2.3 days in M 37 and in 7.7 and 13.3 in Praesepe and the Hyades, 30 and 75 million years older.
  - The fast Sun turns 1.5 times too fast from 550 to 625 million years against Gallet and Bouvier, who read Praesepe slower than Spada and Lanzafame do, 8.9 days against 7.8 for a Sun.
  - The middle Sun turns 1.2 to 1.4 times too fast from 130 million to a billion years against Gallet and Bouvier, 1.0 to 1.4 against Johnstone and others, and within 8 percent of the slow sequence of Spada and Lanzafame. A torque half again as strong mends the first, and turns the last 12 to 22 percent too slowly and the Sun in 27.8 days (computed here).
  - Mars feels it: from 150 million to 1.5 billion years ours sends 1.65 times the hard light of a Sun on the days of Gallet and Bouvier. The Mars of the gate with 0.07 oceans keeps 0.25 mbar of air under ours and 1.9 under that (computed here; [air-escape](air-escape.md)).
  - NGC 6819 and Ruprecht 147, close in age, turn 1.5 times apart at 1.1 Suns. Field stars part from them further: at 1.15 Suns NGC 6819 takes 5.0 days, KIC 10454113 14.6, so no rule is within 1.5 of both.
- **The slow sequence**: 1.20 to 1.26 at 0.45 and 0.5 Suns in Ruprecht 147 and M67, and 1.20 for a Sun in NGC 6819. Above a Sun, 1.5 to 1.9 from 1.15 to 1.25 in the Pleiades, 1.6 to 2.3 from 1.05 to 1.15 in NGC 6819, 1.7 at 1.15 in Ruprecht 147 and 1.8 at 1.25 in NGC 6811.
- **Red dwarfs stirred all through** ([evidence](evidence/star-day.md)).
  - At a quarter of a Sun the slow, middle and fast star turn in 0.43, 0.49 and 0.31 of the day measured at 551 million years, and the slow one in 0.39 of it at 651.
  - The middle star leaves its full X-rays up to 1.7 times earlier than Pass and others (2024) find, at 1.8 and not 2.8 billion years at 0.2 Suns.
  - At two billion years it turns in 28 to 43 days from 0.2 to 0.3 Suns, about half of what Lu and others show.
  - Proxima turns 1.4 times slower than the slow star of its mass and age, with its X-rays inside the span. TRAPPIST-1 turns ten times faster than the fast one.
