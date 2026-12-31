# Chains in the gas

Cores of [forming](forming.md) caught in resonances of first order move as one chain until a link lets go, and without gas they cross and merge unless their chain is steady ([chains-edge](chains-edge.md)).
Code: `packages/nature/src/riding.ts` (`riddenOf`, `BOUNDS`), `chains.ts` (`restingOf`, `growthsOf`, `steadinessOf`), `forming.ts` (`chanceOf`, `adiabaticOf`, `GROWTHS`, `PASSED`), `cores.ts` (`ROUNDING`, `weakenedOf`).
Tests: `packages/nature/test/riding.test.ts`, `chains.test.ts`, `forming.test.ts`.

## Catching and moving

- Two neighbours whose ratio of periods falls through k:(k−1), k from 2 to 8, are caught when they close in slowly enough: Batygin (2015, his equation 44) asks that (π/2n₂)·|ȧ₁/a₁ − ȧ₂/a₂|·(M/(m₁+m₂))^(4/3)·(k−1)^(−2/9)/(√3|f₁|)^(4/3) be at most 1, n₂ the turn of the outer and f₁ as for moons ([moon-resonances](moon-resonances.md)).
- Then they are caught by his equation 22, unless that link would let go at once (`wouldHold`; tested), and laid at the commensurability itself.
- A core alone in the gas is round (Ida and others 2013, their section 3.2), and one in a chain has the stretch of its chain at rest, below. Of the approaches of a third body to a pair at rest, drawn at random and followed by the averaged motion, 54 percent ended caught, where the equation with that stretch expects 49 and with none all; it is too low where it gives less than half, 21 percent expected and 47 caught (computed here). Drawn by disk and pair (`pairDrawOf`; tested).
- A chain moves as one: its periods keep their ratios and the distance of its inner member changes as Σm√a(ȧ/a)/Σm√a over its members, their torques over their momenta (derived), those inside the inner edge feeling no torque of migration ([chains-edge](chains-edge.md)).

## Drawn apart

- A pair is caught only as it closes, and one drawn apart is not held (Deck and Batygin 2015, their section 2; Goldreich and Schlichting 2014).
- In a chain a link that is drawn apart can hold, as the links pressed together beside it pull through the members they share. What one link hands the next through a member goes as the sine of the angle between their pulls on it, so it is at most m√a·p·p′/ω, p and p′ the two pulls and ω the rate at which the chain turns, all below (derived here). Where more is asked, the link drawn apart beside that member lets go, and each part goes on by itself (tested).
- Followed in full at constant paces, 35 of 36 chains of three and four drawn with such a link, laid at rest and asked for over 0.94 of the bound let one go in both of two runs. With every link pressed together 37 of 60 past the bound held, so there it is not used (computed here).
- All that lies outside a link that lets go is laid a millionth wide of the commensurability if its parts draw apart and a millionth inside it if they close (`PASSED`; chosen for play), so that a pair that closes again is caught by the rules above and not by the last bit of its ratio. The parts first take the stretch that what still holds them asks.
- A link ends too when one of its pair joins a third body, however light. The pair is not moved then: within half a millionth of its ratio (`STANDS`; chosen for play) it counts as standing there, and as it closes it is asked anew, by a new draw.

## How far a chain stretches

- The gas rounds an orbit in t_wave/0.78 (`ROUNDING`), t_wave = (M/m)(M/Σa²)h⁴/Ω (Izidoro and others 2017, their equations 27 and 29; Emsenhuber and others 2021a, their equations 91 and 93), read at stretch nil, and slower by 1 + 0.04 K as its gap thins the gas, as for the torque in [migration](migration.md) (derived here).
- A chain at rest turns all its nearest points at one rate. Each member is then stretched by the pulls of its neighbours over that rate, and the rate is such that what the rounding takes out of the orbits is what the parts press into the links (derived here; `restingOf`). The pulls are those of each resonance, the outer's read from Laplace coefficients (computed here; `OUTER_PULLS`), where Deck and Batygin (2015) take one form for all close pairs.
- For two it gives the stretch of Goldreich and Schlichting (2014, their equation 24) to a ten thousandth when one is light, and the ratio of the two of Deck and Batygin (their equation 11) to 6 percent (tested).
- Off its rest a chain changes its place and ω. What presses into its links and is not rounded away widens it, and what the widening takes moves its orbits, by momentum and energy (`riddenOf`; derived here). The pace hangs on the stretch ([migration](migration.md)). A pair comes to one rest from round and from wide (tested).
- The rounding and the widening set a member back by the angles whose tangents are their rates over ω (derived here). The angle of the widening changes the widening: it is the one that meets its own answer, and at most that of twice the widening without it (chosen for play; tested).
- The pull of a link weakens by (1 − (t/T)³)/(1+t)², t the share of the gap between its orbits that their stretches take up, T the t at which the mean of the full force over a round falls to nought for a pair at its rest: 2.78 at 2:1, 2.01 at 3:2, then 1.85, 1.78, 1.75, 1.73 and 1.72 at 8:7 (`FADES`; computed here).
- That form stands from the mean of the two pulls by at most 0.08 of 1/(1+t)² at 3:2 and 0.05 beyond, but at 2:1 by 0.16 up to t = 1.5 and 0.39 near T (computed here).
- A caught pair begins with the stretches it came with: they and its distance from the ratio set how slowly it turns there (derived here). Closing on 3:2 from outside, it is then as stretched as its averaged motion shows to 3 percent, where one begun round is a fifth short a tenth of a rounding on (tested). A chain whose members bring more than its links hold lets one go at once, and they keep what they brought (tested).

## When a link lets go

- A link ends where its pull does, at t = T. At t = 1, where orbits touch, the two still pass at twice their gap. A light body outside a planet at 3:2 is held so to a stretch of 0.48; those followed in full stay there with 0.35 to 0.48 (computed here). One pushed ahead by an inward planet, undamped, is stretched by its way alone, e² = way/(k − 1) at k:(k − 1) (derived here, tested).
- It ends too where the chain is so narrow that its widest link stands 0.02 off its ratio (`BOUNDS.loose`; the most of the 1 to 2 percent by which known pairs stand wide, Goldreich and Schlichting 2014, their section 1), where it widens 30 times faster than it turns (`BOUNDS.lost`; chosen for play), and where no stretches answer the pulls.
- A chain at rest can swing in as many ways as it has links. Each swing grows or dies at a rate of its own: the rounding damps it directly and, as it changes with the swing, drives the links (derived here). For two this is the growth of Deck and Batygin (2015, their equation A.38). A pace that changes with the stretch drives the links too: from the rounding of each member times its stretch it takes a quarter of the slope of the pace in the logarithm of the stretch, over the stretch (derived here; within 5 percent of the averaged motion, tested).
- So does one that changes with the orbit, as at an edge, where it holds the swing back ([chains-edge](chains-edge.md)).
- A swing that grows leaves the resonance only where its rate stands clear of the precession: the share `nearness` between them, for two the power −3/2 of twice the Φ′ of Deck and Batygin, is under 1/8 (`SEPARATED`), their Γ′ over 3/2 (equation 21) and equation 28 of Goldreich and Schlichting (2014) to 7 percent. Above it the swing grows to a bounded round and the link holds. Each swing of a chain is judged as that of a pair (chosen for play).
- The link that swings widest lets go when a swing that leaves has grown by e five times (`GROWTHS`), the low end of their 5 to 10 (section 4.1); pairs integrated here leave after 2.2 to 7.4, 4.5 in the middle (computed here). The count falls as the swing dies down (derived here).
- One count for pairs and chains, and one link at a time, are chosen for play: a chain let go in integrations did so at the widest link in 31 of 40 by the averaged motion and in 4 of 11 followed in full (computed here).

## Where this holds

- Twelve pairs at 3:2, 5:4 and 8:7 followed in full swing wider as said to 16 percent, at stretches up to 0.09 (computed here). At 2:1 the rest changes its side as the stretches grow and Deck and Batygin call it rough. The precession the gas itself forces is left out, as by them.
- Of 59 pairs drawn at random at 2:1 to 8:7 and followed in full, all that were caught but one held or left as said, and of 60 by the averaged motion all (computed here).
- Of 120 chains by the averaged motion, 65 of 68 said to hold held and 40 of 52 said to let go did; of 48 followed in full, 25 of 28 and 11 of 20 (computed here).
- Of 129 chains of three and four, drawn at random with the innermost pushed out by an edge, none lets a link go in full. Here 125 hold, by the averaged motion 117 (computed here).

## Without gas

- Inside the inner edge neighbours cross and merge as [chains-edge](chains-edge.md) says, after the gas as [encounters-clock](encounters-clock.md).
- A chain among them stays while the slowest beat of its neighbouring periods is faster than its fastest libration, χ ≥ 1 (Goldberg and others 2022, their equations 2 to 5; `steadinessOf`), beats that vanish left out; two linked bodies always stay, as theirs are set by the Hill limit. Their own limit on equal masses (equation 6) is met to 20 percent (tested).

## Known wrong

- A core steps past the place its torque holds it at by up to a twentieth of its orbit ([cores](cores.md)), onto a ratio and off it.
- A swing of a chain lets a link go by the bound derived for a pair, where 9 of 20 chains followed in full swung on; none for a chain is known here.
- Next-but-one members whose ratio is of first order too, as 4:3 times 3:2, pull on each other. That pull is left out: its angle hangs on how the chain came together, and over all such ways it cancels (derived here). Of 60 chains drawn with such a pair near the bound on passing, 48 hold or let go as the averaged motion with that pull says, as many as with it in line (computed here).
- A swing lets a pair go later than its averaged motion does. Of 300 pairs drawn at 3:2 to 7:6, rounded about as fast as their pulls turn, 273 end alike; 26 open there and hold here, at 0.9 to 5 of 5 e-foldings asked, and one opens here alone. One at 5:4 rounded in 455 orbits opens if begun round and holds here, at 0.4 (computed here).
- Batygin's equation 44 with its limit of 1 is too strict: followed in full, nearly round pairs of 1 to 20 Earths are caught at 3:2 to 5:4 up to a value of 2.4, and up to 1.4 where the gas rounds five times faster. So in 3 and 5 times the gas 10 and 20 Earths close to 5:4 and merge, where of 8 followed ones all rest at 4:3, and 5 at 5:4 and 3 at 4:3 (computed here).
- A member let go stands round at once, where one followed in full stays 0.7 to 1.2 percent wide. Where waves and corotation nearly cancel, ours closes again: one pair was caught at 5:4 eleven times, for some 20 thousand years each, the followed one never.
- The stretch is taken in proportion to the pull at any size, also over 0.1, where the theory ends. There stand bodies under 0.2 Earths inside one of 10 to 30 at 3:2, at 0.1 AU (computed here).
- At t near 0.15, by the full force 0.17 to 0.2, the pull on the outer member of a 2:1 turns its sign. There a link goes. Of 456 chains drawn as above 11 end so; in full all hold (computed here).
- Of 69,623 rides 22 end otherwise in one piece than in 16, 15 by place alone, within 0.006, as errors of up to 0.0015 a step add up (computed here).
- Rounds and steps half as long move mergers by 0 ± 2 a disk, planets inside 1 AU by 0 ± 0.4 and catches by 15 ± 13, most in two (19 disks round a Sun; computed here).
