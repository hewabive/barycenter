# When neighbours cross

How long bodies without gas keep their order, after the gas ([encounters](encounters.md)) and inside its inner edge ([chains-edge](chains-edge.md)). Three neighbours cross in the time of two if their resonances fill the space between them, and four or more in the time of their row.
Code: `packages/nature/src/encounters.ts` (`crossingOf`, `besideOf`, `rowOf`, `waitingOf`, `fillingOf`, `collidingOf`).
Tests: `packages/nature/test/encounters.test.ts`.

## Two neighbours

- Neighbours in a row of three, and those a giant reaches, cross after the time Zhou and others (2007, their equations 3 and 4) fit to the spacing in mutual Hill radii, mean mass and stretches, in years near 1 AU, here in periods of the mean orbit (derived here), from the last change of either, drawn once a pair and arrangement with a spread of 0.43 in its logarithm (Petit and others 2020, their section 5).
- The stretch in it is the mean of the two over half the gap, 1 where opposed paths touch (Zhou and others 2007, their equations 1 and 2), followed up to 0.9 and held there above (`CROSSING`). Ida and Lin (2010, their equation 16) and Ida and others (2013, their equation 53) take half of it with the same constants, so a stretched pair waits 10 to 5000 times longer: not followed.
- Beside a third small body the spacing in it is that of an even chain of the same generalised spacing, 2 δ₁ δ₂ / (δ₁ + δ₂), each δ a gap over the farther orbit, the nearer neighbour counted (Petit and others 2020, their equation 45).
- Neighbours closer than 2√3 mutual Hill radii cross at once (Zhou and others 2007, their equation 1). Two giants alone cross only so, as Jupiter and Saturn keep apart; three or more after their time (their appendix A3), with the giants whose paths reach the pair when it takes the stretches of their equation 46 with a draw of 1.
- Bodies that are not giants cross so with their small neighbours (their appendix A3, 2-b) and, by its step 7, a lag later, drawn even from 10^5.5 to 10^6.5 periods of the mean orbit, the time to collide of Ida and Lin (2010, their step 8; `collidingOf`), who wait the crossing alone past 10^5.5 periods, up to 11 times less (derived here); two with no small neighbour beside only inside the limit. A giant stirs a small body in its reach, after a time drawn for the two ([giant-lanes](giant-lanes.md)).
- They keep one clock; here each pair keeps its own, as zones far apart grow at once.
- Each pair draws from a stream keyed to its two bodies and to how often each has changed (`drawsOf`, `mergedId`), so a body added or gone moves only its own encounters.

## A row

- Zhou and others followed nine even planets that cross within some 10⁷ turns. Farther apart they wait longer than that fit gives: five Earths past 8.4 mutual Hill radii for up to 10¹⁰ turns (Obertas and others 2017, their section 5.2).
- A row is the small bodies up to three gaps from a pair on each side (`ROW`; chosen for play, so that the seven planets of Pu and Wu are one row), each within 20 mutual Hill radii of the next (chosen for play). A giant ends it. A pair farther apart than that has no row and does not cross.
- Three cross, in the time of two, only where the resonances among all three fill the space between them: 6.55 ε (η(1−η))^(3/2) over δ⁴ at least 1, δ = δ₁δ₂/(δ₁+δ₂), η = δ₁/(δ₁+δ₂), ε the masses of their equation 53 (Petit and others 2020, their equation 58; `fillingOf`), or where the stretches of the two make their own resonances overlap (Hadden and Lithwick 2018, their equation 19). Else they do not cross: most of theirs past it hold the 10⁹ turns followed (their figure 9).
- Their equation 61 prints 1.16 m^¼ as the limit of δ for even planets of a share m of the star, where the one it comes from, 59, gives 1.00, as their figure 5 and the ratios of periods they name do. Equation 59 is taken.
- Four or more cross after 10 to the (K/2 − 0.6 − √(−ln(1−u)))/0.35 turns of the innermost, u an even draw and K the mean spacing less half its spread (Pu and Wu 2015, their equations 10 and 11). They followed seven uneven planets of 3 to 9 Earths for up to 10^9.5 turns and saw no end to that rise; here it goes on for as long as the star is followed. They did not follow four; the runs below hold oftener than it says.
- Of other masses the spacing counts in units of m^¼, as Chambers and others (1996, their section 3.2.2) find, and the wait goes as one over the mass (Petit and others 2020, their equation 83): K times (m/6 Earths)^(1/12) and the time over m/6 Earths, m the mean of the two over the star in Suns (derived here).
- Spacings run from the far point of the inner to the near point of the outer (Pu and Wu 2015, their section 2.2.3; Petit and others 2020, their section 7.2), a lean counted as a quarter of its size in stretch (Pu and Wu, their equation 14).
- Each pair of a row takes a share of its rate, as 10^(−K/0.7) of its own spacing over the sum of all (derived here), so the closest mostly crosses first. All are counted and drawn anew when any of the row changes.
- Neighbours the tide draws within 2√3 mutual Hill radii cross at that moment (`closingBy`).

## Beside what is published

| What | Theirs | Here |
| ---- | ------ | ---- |
| Five Earths 8.4 to 13 Hill radii apart that hold 10⁸, 10⁹, 10¹⁰ turns (Obertas and others 2017, their table 2) | 0.79, 0.47, 0.28 | 0.65, 0.43, 0.26 |
| Even planets of 10⁻⁷ Suns, five or more, 8 and 10 apart: logarithm of turns (Chambers and others 1996, their table I) | 6.1, 7.6 | 5.6, 7.4 |
| Seven of 3 to 9 Earths 9 and 10 apart that hold 10^8.5 turns (Pu and Wu 2015, their equation 11) | 0.57, 0.87 | 0.50, 0.84 |

- Twelve groups each of three, four, five and seven planets of 3 to 9 Earths, 8.75 ± 1.5 Hill radii apart and round, followed by their orbits for 5×10⁷ turns: 12, 9, 8 and 5 hold, where the rules expect 12, 6.3, 5.7 and 5.4 (computed here).

## Known wrong

- Chains in resonance cross in the time of any row, where Matsumoto and others (2012) find those of no more than 3 to 8 planets, by their resonance and mass, not to cross.
- More pairs stay in resonance than are counted. The chains the gas leaves are too light and too far apart to cross by themselves, where those of Izidoro and others (2017) mostly do, and no other cause parts them here; so the row `periods-2.1` of [the sheet](../generated/forming.md) stands high (Fabrycky and others 2014) until the disk gives heavier chains.
- Even planets hold up to 10⁴ times shorter or longer as their periods stand near a commensurability (Obertas and others 2017, their section 5.1), not followed.
- Close light planets cross too soon: even ones of 10⁻⁷ Suns 6 mutual Hill radii apart after 10^3.7 turns, where Chambers and others (1996, their table I) give 10^4.6, a factor of eight; from 8 to 10 apart within a factor of four.
- Uneven light planets hold too often: of twelve groups of seven of 0.05 to 0.15 Earths, 9.75 ± 1.5 apart, none holds 5×10⁷ turns, where the rules expect 4.3 (computed here).

## How close is close enough

- A fifth of the bodies of a published population at each time, and a factor of ten in a single time, as draws scatter by 0.43 in the logarithm for even planets and by some 1.3 for uneven ones (chosen for play).
