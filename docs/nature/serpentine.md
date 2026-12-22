# Serpentine

The hydrogen of rock the sea serpentinizes under plates, and the oxygen it leaves, in the balance of [oxygen](oxygen.md) O1. Comparisons: `evidence/oxygen.md`.
Code: `packages/nature/src/seabed.ts` (`serpentinizedOf`, `soakedTo`), `heat.ts` (`cooked`), `redox.ts` (`reductantsOf`).
Tests: `packages/nature/test/seabed.test.ts`, `redox.test.ts`.

## Rules

### O3 Serpentine (`serpentinizedOf`)

- Hydrogen of rock the sea serpentinizes under plates, all its iron made ferric gives (Worman and others 2016, equation 1; Kasting 2013, equation 5), not what vents give the sea. It is the sum of what crust gives and what bared mantle gives, by the share under sea (chosen for play).
- Crust (`SERPENTINE`): 1.2·10^12 a year for the 8.9·10^13 kg (`EARTH_MELT`) an Earth makes under 0.7134 (`EARTH_SEA`) of sea, 10^7 mol a year from each kilometer of ridge on each flank over 61 000 km (Worman and others 2016, section 5). A sixteenth is methane (`methane-rock.md` M6).
- None under a still lid (chosen for play), and none over the 973 K serpentine is stable to (Krissansen-Totton and others 2021, A.12), as no sea stands on ground of 647 K (`sea.md` S1).
- What crust gives grows as crust made (chosen for play). Worman and others (2016) reckon today's ridges alone, the same for each kilometer however fast it spreads, as slower ridges bare more serpentine; Kasting (2013, section 3.4) has more on the hotter floor of the Archean, of thicker and more mafic crust, without a number. Slow ridges bare mantle in 23 percent of their new floor though most make as thick a crust as others (Cannat and others 2010, section 2.3); the rule knows only the mean crust, and what such floor gives is in what crust gives.
- Bared mantle: where new floor has less crust than water soaks, 630 mol (`BARED_HYDROGEN`) for each cubic meter of mantle from the foot of the crust to the depth of water, as fast as plates renew the ground (Worman and others 2016, equations 3 and 4, their middle value of 350 to 1400). The crust is the melt of the step over that floor, of 2900 kg/m³ (`CRUST_DENSE`; Cowan and Abbot 2014). The Earth has such floor: at the easternmost Southwest Indian Ridge plates have parted by faults for 11 million years and laid serpentinized mantle, nearly without crust (Sauter and others 2013).
- A second hold on the 630: at ridges that bare mantle Cannat and others (2010, section 5) put 10^7 mol a year on each kilometer for 10 mm a year, 3 to 4 km deep, and allow 0.29 to 3.6·10^7 by the magnetite of drilled rock, with which the hydrogen and heat of vents agree. That is 250 to 330 a cubic meter, of 70 to 1200, gabbro among the mantle (computed here).
- Water soaks 3 km deep under 4·10^7 Pa and deeper with the pressure, to 6 km (`soakedTo`, `HYDRATED_DEPTH`), as in the crust plates carry down (`water.md` W7): Cowan and Abbot (2014, equation 5), who hold that water in the mantle under a thin crust does the same as water in crust. Layers of it are up to about 4 km thick where the Earth's ridges are poor in magma (Worman and others 2016, section 3), 3 to 4 km by the speed of sound in them (Cannat and others 2010).
- No serpentine lasts over 5.3 GPa (`SERPENTINE_PRESS`), by the weight of the sea and of rock of 3000 kg/m³ (`SOAKED_DENSE`): bared mantle gives hydrogen down to there at most, and crust gives less as that depth falls under 6 km (chosen for play). Three sets of experiments end antigorite, the serpentine of high pressure, at 4.3, 5.3 and 6.8 GPa at 550 °C (Flemetakis and others 2022, figure 1), the highest by Ulmer and Trommsdorff (1995); the middle one is taken. Komabayashi and others (2004) name 4 to 6 GPa, far from agreement.
- That ends serpentine, not the water rock takes: over it cold rock holds phase A and enstatite, colder rock brucite and enstatite (Komabayashi and others 2004, for rock without iron), so plates carry water down under any sea (`water.md` W7). Whether iron turns ferric there no work read tells. None is taken to (chosen for play), as rock gives less hydrogen the higher the pressure (Left out); over 4.3 GPa the answer is open.
- So under deep water serpentine takes no oxygen. In the water worlds of Krissansen-Totton and others (2021, section 3.2) no floor takes any once melt ends, whatever their weight of water.
- Each hydrogen leaves two iron ferric, half an oxygen molecule (Krissansen-Totton and others 2021, equation 61), kept in the mantle (`oxygen.md` O1) as their one interior keeps the oxidation of hydration (their equations 69 and 70); the choice rests on them. The rock is peridotite of the mantle or as thick a layer of olivine-rich rock of the crust, gabbro, troctolite or ultramafic cumulates (Worman and others 2016, sections 2 and 3).

## How close is close enough

In `redox.test.ts`, the serpentine of an Earth now: 0.2 to 2.6·10^12 mol of hydrogen a year. From the least Worman and others (2016, section 5) allow, fast ridges bared only at transform faults, 4.8·10^10 beside the 1.7·10^11 of slow ones (computed here; Cannat and others 2010, who allow 0.5 to 6), and Kasting's (2013, Table 1) 0.4 ± 0.2, to 1.02 to 2.57 with transform faults (Worman and others 2020, Table 1). All published sums span 0.8·10^11 to 4.9·10^12 (Worman and others 2020, Table 1).

In `seabed.test.ts`, by the start of its test's name:

- "the ridges of an Earth": 1.2·10^12, exactly, as its crust is thicker than water soaks.
- "an Earth whose plates bare": 5.3·10^12 over the same ridges, within the 2.9 to 11.8 that the range of Worman and others (2016) gives for 3 km (computed here).
- "serpentine does not jump": as melt goes to nothing, to one part in a million.
- "no serpentine lasts": none from 5.3 GPa on, with melt or without, though water soaks 6 km of rock.

## Left out

- What the weight of water does to cracks, on which works differ and none gives a depth. Pores close over some 300 MPa (Glaser and others 2020, section 4.2.1); under the sea of Titan, Ganymede and Callisto rock cracks only where its faults or fluids open it (Vance and others 2016, section 3); without faults water meets only the top few hundred meters of Europa's rock (Byrne and others 2026). Against them, plates fault their floor, and rock that turns to serpentine swells and opens its own ways (Worman and others 2016, section 3).
- Less hydrogen under more pressure: 150 mol for each cubic meter of rock at 1 GPa and 400 °C and 4.5 at 2 GPa and 500 °C, as it dissolves less (Vitale Brovarone and others 2020). It would give less under deep water, never none. Theirs is rock of a slab and the hydrogen of one moment, their least, not a cold floor at a ridge. Merdith and others (2023) reckon the slabs of the Earth by the same work, 45 to 150 mol for each cubic meter half turned to serpentine.
- Hydrogen of rock that takes water over 5.3 GPa. Olivine and water may give magnetite and hydrogen deeper than antigorite lasts (Merdith and others 2023, section 1, by a work not read here), with no amount.
