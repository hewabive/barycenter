# Chains in the gas

Cores of [forming](forming.md) caught in resonances of first order move as one chain. A link lets go when it is drawn apart harder than the chain can pass on or when its swing grows, and bodies without gas cross and merge unless their chain is steady ([chains-edge](chains-edge.md)).
Code: `packages/nature/src/chains.ts` (`stretchesOf`, `touchingOf`, `yieldingOf`, `restingOf`, `growthsOf`, `steadinessOf`), `forming.ts` (`chanceOf`, `adiabaticOf`, `paceOf`, `GROWTHS`, `PASSED`), `cores.ts` (`ROUNDING`, `weakenedOf`).
Tests: `packages/nature/test/chains.test.ts`, `forming.test.ts`.

## Catching and moving

- Two neighbours whose ratio of periods falls through k:(k−1), k from 2 to 8, are caught when they close in slowly enough: Batygin (2015, his equation 44) asks that (π/2n₂)·|ȧ₁/a₁ − ȧ₂/a₂|·(M/(m₁+m₂))^(4/3)·(k−1)^(−2/9)/(√3|f₁|)^(4/3) be at most 1, n₂ the turn of the outer and f₁ as for moons ([moon-resonances](moon-resonances.md)).
- Then they are caught by his equation 22 and laid at the commensurability itself. A core alone in the gas is round (Ida and others 2013, their section 3.2), and one in a chain has the stretch of its chain at rest, below. Of the approaches of a third body to a pair at rest, drawn at random and followed by the averaged motion, 54 percent ended caught, where the equation with that stretch expects 49 and with none all; it is too low where it gives less than half, 21 percent expected and 47 caught (computed here).
- A chain moves as one: its periods keep their ratios and the distance of its inner member changes as Σm√a(ȧ/a)/Σm√a over its members, their torques over their momenta (derived), those inside the inner edge feeling no torque of migration ([chains-edge](chains-edge.md)).

## Drawn apart

- A pair is caught only as it closes, and one drawn apart is not held (Deck and Batygin 2015, their section 2; Goldreich and Schlichting 2014).
- In a chain a link that is drawn apart can hold, as the links pressed together beside it pull through the members they share. What one link hands the next through a member goes as the sine of the angle between their pulls on it, so it is at most m√a·p·p′/ω, p and p′ the two pulls and ω the rate at which the chain turns, all below (derived here). Where a chain at rest asks more, or has no rest, the link drawn apart beside that member lets go, first at the member furthest past its bound, and the parts are looked at anew (`yieldingOf`).
- Of chains of three to five drawn at random with such a link, asking 0.3 to 2.5 of the bound, 106 of the 108 past it let go by the averaged motion, 85 at the link named, and 81 of 82 followed in full, 57 at that link. Under it 90 of 144 and 49 of 98 held, the rest mostly asking over half of it. With every link pressed together 37 of 60 past the bound held when followed in full, so there it is not used (computed here, at constant paces).
- All that lies outside a link that lets go is laid a millionth wide of the commensurability if its parts draw apart and a millionth inside it if they close (`PASSED`; chosen for play), so that a pair that closes again is caught by the rules above and not by the last bit of its ratio. The parts are first brought to the stretch that what still holds them asks: the one the link had given them slows their drift, and by such paces parts that close would be told to draw apart and be caught again at the ratio they left.
- A link ends too when one of its pair joins a third body, however light. The pair is not moved then: within half a millionth of its ratio (`STANDS`; chosen for play) it counts as standing there, and as it closes it is asked at that ratio anew, by a new draw.

## How far a chain stretches

- The gas rounds an orbit in t_wave/0.78 (`ROUNDING`), t_wave = (M/m)(M/Σa²)h⁴/Ω (Izidoro and others 2017, their equations 27 and 29; Emsenhuber and others 2021a, their equations 91 and 93), read at stretch nil, and slower by 1 + 0.04 K as its gap thins the gas, as for the torque in [migration](migration.md) (derived here).
- A chain at rest turns all its nearest points at one rate. Each member is then stretched by the pulls of its neighbours over that rate, and the rate is such that what the rounding takes out of the orbits is what the parts press into the links (derived here; `restingOf`). The pulls are those of each resonance, the outer's read from Laplace coefficients (computed here; `OUTER_PULLS`), where Deck and Batygin (2015) take one form for all close pairs.
- For two it gives the stretch of Goldreich and Schlichting (2014, their equation 24) to a ten thousandth when one is light, and the ratio of the two of Deck and Batygin (their equation 11) to 6 percent (tested).
- The pace hangs on the stretch ([migration](migration.md)) and the stretch on the paces. All stretches of a chain hang on one number, ω, so its rest is one equation in one unknown. It is sought from the stretch the chain has, upward while the paces press harder than that stretch takes and downward while they press less, and is round if it falls to nought (`stretchesOf`; derived here). A pair comes to one rest from round and from wide (tested).
- Members whose round leads through no gas are not rounded, and where those outside press on them the rest can ask for any stretch. It is held at the share of the rest at which the orbits of the first two neighbours touch, a₁(1+e₁) = a₂(1−e₂) (`touchingOf`; derived here).
- The stretch is taken to settle and to fade at once, in a step of the disk. The gas rounds an Earth at 1 AU in the median disk of a Sun at a million years in 1.2 thousand years (computed here).

## When a link lets go

- A chain at rest can swing in as many ways as it has links. Each swing grows or dies at a rate of its own: the rounding damps it directly and, as it changes with the swing, drives the links (derived here). For two this is the growth of Deck and Batygin (2015, their equation A.38). A pace that changes with the stretch drives the links too: from the rounding of each member times its stretch it takes a quarter of the slope of the pace in the logarithm of the stretch, over the stretch (derived here; within 5 percent of the averaged motion, tested).
- A swing that grows leaves the resonance only where its rate stands clear of the precession: the share `nearness` between them, for two the power −3/2 of twice the Φ′ of Deck and Batygin, is under 1/8 (`SEPARATED`), their Γ′ over 3/2 (equation 21) and equation 28 of Goldreich and Schlichting (2014) to 7 percent. Above it the swing grows to a bounded round and the link holds. Each swing of a chain is judged as that of a pair (chosen for play).
- The link that swings widest lets go when a swing that leaves has grown by e five times (`GROWTHS`), the low end of their 5 to 10 (section 4.1); pairs integrated here leave after 2.2 to 7.4, 4.5 in the middle (computed here). The count starts anew when no swing of the chain grows.
- One count for pairs and chains, and one link at a time, are chosen for play: where a chain let go in integrations it was at the widest link in 31 of 40 by the averaged motion and in 4 of 11 followed in full (computed here).

## Where this holds

- The theory is for small swings about the rest, stretches under about 0.1 and close pairs: at 2:1 the rest changes its side as the stretches grow and Deck and Batygin call it rough (their appendix, Fig. A.1). The precession the gas itself forces is left out, as by them (section 4.3). The code uses it unchanged at every k and stretch.
- With rounding as the mass and no gap, a pair swings wider only when its inner body is lighter than 0.87 of its outer at 3:2, 0.91 at 4:3 and 0.96 at 8:7, and at 2:1 up to 12 times its mass (computed here from their equations 22 to 24). Of those, only light pairs leave.
- In the median disk of a Sun at a million years, 0.1 AU out, a pair at 3:2 with the inner a tenth of the outer lets go up to 7.5 Earths together, three tenths up to 4.0 and six tenths up to 1.2, five growths taking 1.9, 2.5 and 11 thousand years at the soonest. At 1 AU a tenth lets go from 16 to 44 Earths and three tenths from 12 to 28, both in 8 thousand years and more; lighter pairs only under 0.6 Earths at three tenths and 0.3 at six, in over 3 and 13 million (computed here).
- There a body beside one of 10 Earths at 3:2 stretches past 2.02 heights of the gas, where the torque of its waves turns ([migration](migration.md)), if it is under 0.69 Earths at 1 AU and 0.20 at 0.1 AU; beside 30 Earths under 1.6 and 0.06 (computed here).
- Of 59 pairs drawn at random at 2:1 to 8:7 and followed in full, all that were caught but one held or left as said, and of 60 by the averaged motion all (computed here).
- Of 120 chains of three and four by the averaged motion, 65 of 68 said to hold held and 40 of 52 said to let go did; of 48 chains of three to five followed in full, 25 of 28 and 11 of 20, the others swinging on to the end of the run (computed here). So the code lets go some links that would hold. Taken pair by pair, as if each stood alone, 2 of the first 9 links said to let go did, so the chain is taken whole.

## Without gas

- Inside the inner edge neighbours cross and merge as [chains-edge](chains-edge.md) says, after the gas as [encounters-clock](encounters-clock.md).
- A chain among them stays while the slowest beat of its neighbouring periods is faster than its fastest libration, χ ≥ 1 (Goldberg and others 2022, their equations 2 to 5; `steadinessOf`), beats that vanish left out; two linked bodies always stay, as theirs are set by the Hill limit. Their own limit on equal masses (equation 6) is met to 20 percent (tested).
- Clean chains of Goldberg and others break near χ = 1 as their masses grow (their section 3), but those of formation runs stay whole for 10⁹ turns only over about 3 (their section 4 and Fig. 4). Inside the edge the limit is 1, so a chain is kept there that theirs would mostly break; after the gas it stands by their count ([encounters-clock](encounters-clock.md)).

## Known wrong

- A core steps past the place its torque holds it at by up to a twentieth of its orbit ([cores](cores.md)), onto a commensurability and off it, its link caught and drawn apart at once: about one catch in 13, half of them by the length of the step (computed here). What shorter steps move is below.
- A swing of a chain lets a link go by the bound derived for a pair, where 9 of 20 chains followed in full swung on ("Where this holds"), and no bound for a chain is known here. The whole rule takes about a fifth off the falls into the star (computed here).
- A link that lets go leaves its members round at once. Where the torque of the waves and the corotation nearly cancel they then close again, are caught, stretch and part in turn. With steps four times shorter there are half as many catches again, while falls move by 1 ± 3 percent, mergers by less and the bodies left over an Earth by 7 ± 3 (computed here).
- The stretch is taken in proportion to the pull at any size. Over 0.1, where the theory ends, stand bodies under 0.64 Earths beside 10 at 3:2, 1 AU out in the median disk of a Sun, and under 1.5 beside 30. Under 0.06 and 0.17 the orbits touch, where they would cross or be thrown out, and in the gas they stay in their chain (computed here).
