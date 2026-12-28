# Runs of the Solar System

The runs that spread the Solar System of [solar-system](solar-system.md) over what is not known of it, each named by what it changes.
Code: `packages/nature/src/solar.ts` (`RUNS`, `SUN_LUCK`).
Tests: `packages/nature/test/solar.test.ts`; the [solar sheet](../generated/solar.md).

- R0 holds the published budgets of [solar-system](solar-system.md), a Sun of middle rotation, seed 1, the moons of Jupiter at about their present ratios, in resonance, a stream of impacts without a spike, and no ring.
- R1, dry and lean: the Earth 1.6 oceans (Korenaga and others 2017), 1.2·10^20 kg of carbon, the surface of Krijt and others (2023) and the mantle of Marty (2012) a sigma low, and 5.2·10^18 kg of nitrogen, Marty's a sigma low; Venus 0.1 ocean with the carbon of 40 bar of carbon dioxide; Mars 83 parts in a million of its rock as water; a fast Sun.
- R2, wet and rich: the Earth 8 oceans, inside the 1000 to 3000 parts in a million of Marty (2012), 3.1·10^20 kg of carbon, the crust of Hayes and Waldbauer (2006) and the mantle of Le Voyer and others (2017) a sigma high, and 8.2·10^18 kg of nitrogen, Johnson and Goldblatt (2015) with their mantle a sigma high; Venus the same for its mass; Mars 320 parts in a million of its rock as water.
- R3, early impact at 35 million years, a slow Sun, seed 2. R4, late impact at 120 million years, Venus 0.5 ocean with 130 bar, a fast Sun, seed 3.
- R5, dry Venus: 0.1 ocean with 90 bar, the carbon of its air today, turning in 5 days; a slow Sun.
- R6: mantles 1.5 above iron–wüstite, under the 3.5 of the others and over the 0.5 of Mars, inside the span of its lavas; decay heat 0.7 of the Earth's in Venus, in mantle and crust alike (unchecked), and in Mars that of the leaner of its two models ([rock](rock.md)), seed 4.
- R7: the moons of Jupiter and Saturn from the orbits of the tide law without resonance, a spike of impacts, seed 5, and a ring of Saturn of 0.41 the mass of Mimas at 4400 million years.
- Each body holds the sulfur and silicon of the distance from the Sun at which it circles, a moon the sulfur of its planet and no silicon, by the rules for made bodies ([core-field](core-field.md); `formedAt` in `runs.ts`).
- The water, the carbon of Venus and the span of the runs are spread over published ranges (unchecked). Carbon dioxide over Venus is 1.416·10^18 kg of carbon a bar, from its measured mass and radius (JPL 2026).
- A ninth run, `tuned`, lays the Earth as the model's own defaults do: 4.12 oceans delivered and its own carbon and nitrogen. It is a regression and is never counted as evidence.
- The Sun's class sets the luck of its first day, `SUN_LUCK`: slow 0.9, middle 0.5, fast 0.1, the percentiles of rotation at which Tu and others (2015) take their three Suns, as a higher luck starts a star slower ([star-braking](star-braking.md)). The slow Sun so sends the least hard light and wind and the fast the most until 1.2 billion years, and at its age the three send within 10 percent of each other, as theirs meet (computed here).
- The arms open less than theirs while the Suns are young and close as theirs do. At 150 million years their three Suns turn in 6.6, 3.9 and 0.60 days (their figure 2a), and the slow sends 0.35 and the fast 14 times the X-rays of the middle (worked out here from their fits and their level of saturation); the model's turn in 5.8, 4.0 and 1.7 days and send 0.35 and 5.1 times (computed here).

## What the carbon of Mars is worth

- Mars holds the carbon of its own water in each run: 31 parts in a million of its rock in R0, 19 in R1 and 73 in R2.
- Its air at detail 1 and 2, in mbar, with half and twice that carbon, the factor Yoshizaki and McDonough (2020) name at least (computed here); it has 6.1 (unchecked):

| Runs   | half | as given   | twice      |
| ------ | ---- | ---------- | ---------- |
| R0, R7 | none | none       | 0.04, 0.04 |
| R1     | none | none       | none       |
| R2     | none | 0.09, 0.09 | 2.8, 2.9   |
| R3, R5 | none | 0.17, 0.17 | 2600, 2600 |
| R4     | none | none       | 0.01, none |
| R6     | none | none       | none       |

- Twice the carbon leaves 2.6 bar under a slow Sun, as its light sinks under the start of the flow ([air-escape](air-escape.md) A2) before it has taken the first air. At 2.45 times the loss past that start, what the runs for a Mars ask (Known wrong there), 4.7 to 5.0 mbar would stay, and with the carbon as given the air of R0 and R3 does not change (computed here).
- The answer hangs little on the detail: R0 ends without air at detail 1, 2, 4, 8 and 16, R3 with 0.17, 0.17, 0.22, 0.22 and 0.24 mbar (computed here), as the air stands all through a step over the cold trap of its start. The ground holds gas by the 0.275th power of its pressure (`frost.md`), so 1 mbar aloft asks some 34 free in all, and the 6.1 measured some 60 (derived here).

## Known wrong

- Mars ends with 0 to 0.17 mbar of air over the runs. Its rock stops melting 3.2 billion years ago, where its last lavas are under 0.3 billion years old ([evidence](evidence/heat.md)), and what light and wind take outlasts what it gave. Given the 68 to 72 million km³ of magma Greeley and Schneid (1991) reckon since 2.9 billion years ago, with all the carbon melt holds over graphite, R0 keeps 0.49 mbar and four runs of eight 2.6 to 3.9; with the carbon of our rock, none in R0 (its gas alone followed, detail 1, computed here).
- The late melt it has is poor in carbon: over the runs it carries 28 to 109 parts in a million of carbon dioxide since 3.8 billion years ago; the 46 to 47 of R0 lie 6 to 35 times (computed here) under the 265, 582 and 1601 of three melts shut in the crystals of one shergottite (Filiberto and others 2019, their table 2.3). Over graphite it could hold 520 to 540 at most at the IW+0.4 of its rock (computed here, by `carbon.md` C3), less than two of the three.
- How rich its rock is the evidence leaves open. Ours holds 0.55 parts of carbon once its magma ocean has frozen (computed here); Li and others (2017) quote under 0.5 left by the core and 4 from meteorites, and Grady and others (2004) find 1 to 100 in meteorites that had lost gas. With the carbon dioxide those three melts hold for their water, the water of Mars would come with 68 to 240 parts of carbon (computed here), 2 to 8 times the 31 of R0, but too many if hydrogen has left them (Filiberto and others 2019, section 2.5).
- A richer rock mends its air in some runs alone: one that keeps 5 times as much carbon brings that melt to 140 to 460 parts and leaves 3.9 mbar in R0, 1.0 in R4 and 0.06 to 0.08 in R1 and R6, but 2.6 bar in R3, and 3 times as much 1.5 bar in R2, where the first air outlasts the hard light (detail 1, computed here).
