# When neighbours cross

How long bodies without gas keep their order, after the gas ([encounters](encounters.md)) and inside its inner edge ([chains-edge](chains-edge.md)). Three neighbours cross in the time of two if their resonances fill the space between them, four or more in the time of their row, a chain in resonance is judged whole, and small bodies whose paths meet strike and stretch each other at rates of their own.
Code: `packages/nature/src/encounters.ts` (`crossingOf`, `besideOf`, `rowOf`, `waitingOf`, `fillingOf`, `steadyFrom`), `meetings.ts` (`meetingOf`, `meetingsOf`), `chains.ts` (`steadinessOf`).
Tests: `packages/nature/test/encounters.test.ts`, `meetings.test.ts`, `chains.test.ts`; census claims `census/claims/centres.ts`.

## Two neighbours

- Neighbours in a row of three, and those a giant reaches, cross after the time Zhou and others (2007, their equations 3 and 4) fit to the spacing in mutual Hill radii, mean mass and stretches, in years near 1 AU, here in periods of the mean orbit (derived here), from the last change of either, drawn once a pair and arrangement with a spread of 0.43 in its logarithm (Petit and others 2020, their section 5).
- The stretch in it is the mean of the two over half the gap, 1 where opposed paths of close neighbours touch and less for neighbours far apart (Zhou and others 2007, their equations 1 and 2), followed up to 0.9 and held there above (`CROSSING`). Ida and Lin (2010, their equation 16) and Ida and others (2013, their equation 53) take half of it with the same constants, so a stretched pair waits 10 to 5000 times longer: not followed.
- Beside a third small body the spacing in it is that of an even chain of the same generalised spacing, 2 δ₁ δ₂ / (δ₁ + δ₂), each δ a gap over the farther orbit, the nearer neighbour counted (Petit and others 2020, their equation 45).
- Neighbours closer than 2√3 mutual Hill radii cross at once (Zhou and others 2007, their equation 1). Two giants alone have a clock of their own ([pair-test](pair-test.md)); three or more cross after their time (their appendix A3), with the giants whose paths reach the pair when it takes the stretches of their equation 46 with a draw of 1.
- Bodies that are not giants cross so with their small neighbours (their appendix A3, 2-b): from then on their paths count as meeting. Two with no small neighbour cross only inside the limit. A giant stirs a small body in its reach, after a time drawn for the two ([giant-lanes](giant-lanes.md)).
- They keep one clock; here each pair keeps its own, as zones far apart grow at once.
- Each pair draws from a stream keyed to its two bodies and to how often each has changed (`drawsOf`, `mergedId`), so a body added or gone moves only its own encounters.

## Small bodies whose paths meet

- Two small bodies strike and stretch each other at rates by their sizes, stretches, leans and the room their orbits fill (`meetingOf`), not after the 10^5.5 to 10^6.5 periods of Ida and Lin (2010, their step 8).
- Stretches scatter about e₁ and e₂ as Rayleigh draws. Two such orbits meet, a turn and a square Hill radius, exp(−b²/w²)/(2π^1.5 w) times, b the logarithm of the ratio of the orbits and w² = e₁² + e₂² (derived here), out to b² = 12 w² (`REACHING`; chosen for play: 6 and 24 leave the same chains and rows, 6 the same embryos, and 24 up to 0.7 more of the heaviest, as a pair that meets has no clock of its row).
- They pass at a stretch of √((e₁² + e₂²)/2 + b²) and a lean of √(i₁² + i₂²) relative to each other (derived here). By these they strike (Inaba and others 2001, their equations 6 to 13), stir each other and share their stretch (Ohtsuki and others 2002, their equations 6 and 21 to 26), as a core and planetesimals do ([feeding](feeding.md)).
- Within 2√3 Hill radii w² gains the square of two Hill radii, and the stretch and lean they pass at are at least 0.05 and 0.025 Hill radii (`HILL`; chosen for play), so round bodies begin to stir.
- A pair whose time to cross is up meets over its gap: w² gains b² (chosen for play), until either merges or a giant stirs it.
- They strike when the rate, summed over time, reaches −ln u, u an even draw of the pair (derived here), counted by its logarithmic mean while tides move the two (derived here).
- The hits stand within a third of the sum over all places two such paths meet (Wetherill 1967, his intrinsic probability) at stretches of 0.05 to 0.6 (`meetings.test.ts`).
- The census claim `neighbors` asks that no pair stands crossed for over twelve times the mean time to its hit, which one wait in 160,000 outlasts (derived here).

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

## A chain in resonance

- Neighbours the gas left caught in resonance ([chains](chains.md)) stay so until either changes (chosen for play). Two caught always stay, as Hill's limit alone sets theirs (Goldberg and others 2022, their note 2).
- A chain of three or more stands by a chance that grows with its χ, how much slower its slowest beat is than its fastest libration (`steadinessOf`): one half at 10^0.874 = 7.5 and a logistic of 2.33 a power of ten (`LINKED`; fit here). It is drawn as the least χ the chain needs (`steadyFrom`), once for the chain and anew for what is left of it when a member changes.
- The fit is to what Goldberg and others (2022, their section 4 and figure 4) count, 30 that stood and 54 that broke among the chains the gas left in the runs of Izidoro and others (2021), each counted once: middle 7.5 (5.6 to 9.9), 2.3 ± 0.6 a power of ten. Their printed curve, its middle at 4.1, gives both kinds equal weight, so it is no chance to last: about 3, where 5 of 24 stood, it says 0.44.
- They name two cuts, on light planets and on pairs too close, and none by how a system ended; why no more of the 250 runs Izidoro and others name are among them they do not say. They leave out planets under 0.3 Earths; here all count, as those round light stars are light.
- They followed 50 million years, so the chance to break is a least one. Clean chains, with small swings, break only near χ = 1 (their section 3), as those of Matsumoto and others (2012) do.
- A chain that stands does not cross, and its links are no gaps of a row. The members of one that does not cross as if they were not caught, as Matsumoto and others find of chains over their longest.

## Beside what is published

| What                                                                                                                         | Theirs           | Here             |
| ---------------------------------------------------------------------------------------------------------------------------- | ---------------- | ---------------- |
| Five Earths 8.4 to 13 Hill radii apart that hold 10⁸, 10⁹, 10¹⁰ turns (Obertas and others 2017, their table 2)               | 0.79, 0.47, 0.28 | 0.65, 0.43, 0.26 |
| Even planets of 10⁻⁷ Suns, five or more, 8 and 10 apart: logarithm of turns (Chambers and others 1996, their table I)        | 6.1, 7.6         | 5.6, 7.4         |
| Seven of 3 to 9 Earths 9 and 10 apart that hold 10^8.5 turns (Pu and Wu 2015, their equation 11)                             | 0.57, 0.87       | 0.50, 0.84       |
| Longest steady chain at 6:5, 7:6, 8:7 of 10⁻⁵ Suns and 4:3 of 10⁻⁴ (Matsumoto and others 2012, their table 1), here by χ ≥ 1 | 8, 4, 3, 7       | 7, 5, 2, 5       |

- Twelve groups each of three, four, five and seven planets of 3 to 9 Earths, 8.75 ± 1.5 Hill radii apart and round, followed by their orbits for 5×10⁷ turns: 12, 9, 8 and 5 hold, where the rules expect 12, 6.3, 5.7 and 5.4 (computed here).

## Known wrong

- Past a stretch of 0.3 passes, by the law of Ohtsuki and others, stretch bodies too much and lean them too little: twelve of 5 Earths from 8 to 26 AU stand after 32 million years at 0.45 and a lean of 0.24, where five runs followed by their orbits give 0.36 of both; the squares sum to the same ([swarms](encounters-sun.md)). True passes lean fast bodies two to four times more (computed here).
- The stretch giants force on a small body ([giant-lanes](giant-lanes.md)) does not count where it meets another, only its own.
- More pairs stay in resonance than are counted. The chains the gas leaves are too light and too far apart to cross by themselves, where those of Izidoro and others (2017) mostly do, and no other cause parts them here; so of the neighbours Kepler would see too many stand closer than 1.5 in period, the row `periods-1.5` of [the sheet](../generated/forming.md) (Fabrycky and others 2014), until the disk gives heavier chains.
- Even planets hold up to 10⁴ times shorter or longer as their periods stand near a commensurability (Obertas and others 2017, their section 5.1), not followed.
- Close light planets cross too soon: even ones of 10⁻⁷ Suns 6 mutual Hill radii apart after 10^3.7 turns, where Chambers and others (1996, their table I) give 10^4.6, a factor of eight; from 8 to 10 apart within a factor of four.
- Uneven light planets hold too often: of twelve groups of seven of 0.05 to 0.15 Earths, 9.75 ± 1.5 apart, none holds 5×10⁷ turns, where the rules expect 4.3 (computed here).

## How close is close enough

- A fifth of the bodies of a published population at each time, and a factor of ten in a single time, as draws scatter by 0.43 in the logarithm for even planets and by some 1.3 for uneven ones (chosen for play).
