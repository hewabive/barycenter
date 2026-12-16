# Sulfur

The sulfur melt gives off and a sea lays as pyrite or sulfate, and the hydrogen it counts in the balance of [oxygen](oxygen.md) O1. Comparisons: `evidence/oxygen.md`.
Code: `packages/nature/src/redox.ts` (`sulfurOf`, `degassedSulfurOf`, `laidSulfurOf`, `pyriteOf`, `sulfurRatioOf`, `MELT_SULFUR`).
Tests: `packages/nature/test/redox.test.ts`.

## Rules

### O6 Sulfur (`sulfurOf`, `degassedSulfurOf`, `laidSulfurOf`, `pyriteOf`)

- The erupting 0.2 (`ERUPTED`; `gases.md` G5) of melt holds 800 ppm (`MELT_SULFUR`), mid ridge basalt before it degasses (Saal and others 2002, as Gaillard and Scaillet 2009 give it).
- It gives off sulfur as hydrogen sulfide, sulfur dioxide and S2 by weight as the basalt of Gaillard and others (2011, Table S1) at 1, 20, 100 and 400 bar (`VENT_SULFIDE`, `VENT_DIOXIDE`, `VENT_PAIR`), for the melt and redox of `evidence/gases.md` E15: 0.90, 0.69, 0.38 and 0.15 of it, sulfur dioxide over hydrogen sulfide 2.5, 0.54, 0.38 and 0.56 (derived here).
- None at the 2000 bar their melt degasses from, straight in log pressure between, as at 1 bar below (chosen for play); it leaves as `oxygen.md` O2's gas.
- An atom counts three hydrogens as hydrogen sulfide, two as S2, none as sulfur dioxide (Kasting 2013, equation 2). Lava's ferric iron whose oxygen sulfur dioxide takes (their reaction 14) is not followed (chosen for play).
- On solid ground with a sea it all settles there that step, wherever it leaves (after Canfield 2004), as pyrite or sulfate (Holland 2002, equations 4 to 14): pyrite takes 2.5 hydrogens an atom from sulfur dioxide (`PYRITE_HYDROGEN`; his equation 10; Kasting 2013, equation 11), sulfate gives one (`SULFATE_HYDROGEN`; his equation 12).
- The step's oxygen takes it as sulfate with the reducing gas (`oxygen.md` O1); reducing gas left makes it pyrite, 3.5 an atom from sulfate, hydrogen before rock's methane (chosen for play), or with oxygenic life the share unbreathed before it makes methane (`oxygenic.md` L7): all pyrite while reducing gas is over, his f ≥ 1, none while oxygen is spare.
- Pyrite takes half an iron an atom, ferrous and staying so, the Fe2+ of an anoxic sea (Kasting 2013, after equation 11), reactive iron of sediments in one with oxygen (Canfield 2004). It bounds nothing: the Earth's vents give 3·10^11 mol of iron a year (Holland 2006), several times an Earth's pyrite's need (E10).
- With no sea or on molten ground it counts as gas, its end not followed.

## How close is close enough

In `redox.test.ts`:

- sulfur left 0.85 to 0.95 at 1 bar, 0.13 to 0.17 at 400; ridges 0.2 to 1.8·10^11 mol of sulfur (Kagoshima and others 2015); sulfur dioxide over hydrogen sulfide 2 to 9 in air and 0.3 to 0.6 at 20 to 400 bar (Gaillard and others 2011: 2 to 9 once land stands, 0.4 under the sea); an Earth's volcanoes 0.1 to 0.3·10^12 mol of sulfur a year (Holland 2002: 0.3 to 1; issue #48).

## Known wrong

- An Earth lays all its volcanoes' sulfur as pyrite at every age, and would at today's oxygen, where Holland (2002) lays about half of new sulfur so, Canfield (2004) about 0.3 of all now (E10): its sea keeps no sulfate. That pyrite takes under a tenth of its gas that reduces (`evidence/oxygen.md` E10).
- Melt holds the Earth's 800 ppm of sulfur whatever its mantle: what ridge basalt dissolves at sulfide saturation, which rises with the FeO of the melt, so that basalts of Mars, of twice the Earth's FeO, dissolve three to four times as much (Gaillard and Scaillet 2009, section 4). At 0.5 and 1.5 times, K (`low-oxygen.md`) of the lone Earth from 2.6 billion years ago is 0.6 and 1.4 times its own at detail 1, B the same (computed here).

## Left out

- Sulfur plates take down and arcs bring back, most of what volcanoes give off (Kagoshima and others 2015): a mantle's sulfur is a share of its melt, not a stock, so what is laid stays; Canfield (2004) takes down little now, 3.6 to 9·10^11 mol a year under a sulfidic sea. The sulfate a sea keeps, vent sulfur, old pyrite and sulfate weathered and laid again (Holland 2002, Tables A1 and A2), whether a lifeless sea makes pyrite.
