# Glacials: turns of ice and open sea

Owns: a body with no steady climate, which freezes over and thaws in turns within one step: where its turns begin and end, how long they last, what a step hands on, which state an age is read in, and what the record tells of them.
Not here: the balance of a step with one climate [carbon](carbon.md) C9; ice, runoff and the freeze of a sea [sea](sea.md); a sea frozen over for once [frozen-sea](frozen-sea.md).
Code: `packages/nature/src/glacials.ts` (`branchesFrom`, `cycleOf`, `spentOf`, `settledOn`, `phaseOf`, `spellsOf`), `shaped.ts` (`passedOf`, `turnedOf`).
Tests: `packages/nature/test/glacials.test.ts`, `life.test.ts` ("the freezes of an Earth that turns", "an Earth whose young rock").

## Rules

### U1 Two branches (`branchesFrom`)

- With the light, water and gas of a step given, a climate has an open branch down to the carbon at which its sea freezes over, and a frozen one up to the carbon at which it thaws (Menou 2015, his figure 3; Haqq-Misra and others 2016). Both edges belong to the step and not to the way it was walked.
- Each branch is followed with its carbon held fast, every climate begun from the one beside it, in rungs of 0.4 (`RUNG`) of the logarithm of the carbon, no longer than the logarithm of what it draws over what it is given, and its edge halved to 0.02 (`EDGE_NEAR`). Where the last sea draws nearly what it is given, the edge is halved further, to a sixteenth (`EDGE_STEEP`) of the logarithm of the one over the other, no closer than 0.001 (`EDGE_LEAST`; all chosen: numerical settings).
- An open sea goes down its own branch first, a frozen one up its own. Where the branch meets a carbon at which it draws what it is given, the body goes there and stays: it does not turn. An open sea that draws less than it is given where it stands goes up its branch to that carbon, a frozen one that draws more goes down (`backFrom`).
- It turns where the open branch draws more than it is given down to its edge and the frozen one less up to its own.
- Where the open sea finds no balance and the ice does, the body goes to the edge of its open branch, freezes and rests at that balance for good. It is followed by its frozen branch from there: what is drawn under ice jumps as the first bands melt, and the rounds of a plain step do not settle on a jump (derived here).
- Air and sea count as one store of carbon here, though ice lets gas up through its opening alone ([frozen-sea](frozen-sea.md)). That tells the air too thick by what light takes over what rock gives the air, as a share of what the opening passes at that pressure (derived here). A tenth of it is the tolerance (`OUTRUN`; chosen for play). Beyond it the step ends as the sea closes, and the body goes on with two stores. What a third of it does: [frozen-sea](frozen-sea.md).
- A balance that lies close to an edge moves with it as the star brightens. A body past the edge of its own branch looks for a balance further in, and leaves the branch where there is none or its step is too short to bring it back (derived here).
- A step takes this way where its rounds swing between ice and open sea and the search of [weathering](weathering.md) finds no balance, or one the climate would leave by 2 K (`HOLDS_NEAR`; chosen for play) were its carbon held. For a climate and a carbon sought together can rest under half a cover of ice where the climate alone would not: with its carbon held, a sea on 0.3 Earths at 0.52 AU of 0.7 Suns goes from ice over none to 34 of its 36 bands to 290 K, and stays at 250 K frozen over (computed here).
- A balance is closed in on until the sea draws what it is given to a hundredth (`BALANCE_NEAR`), in at most 8 climates (`BALANCE_ROUNDS`; both chosen: numerical settings).
- Under a red star ice leaves no mark on the next climate, and the two edges can pass one another: between them the open sea freezes, as it takes carbon dioxide from its air, and the frozen one thaws, as it gives it back. The edge of the open branch then counts for both, and the turns are as short as the two lie close (U2).

### U2 A cycle (`cycleOf`)

- The time on a branch is the integral of the carbon over what it is given less what it draws, the draw a power of the carbon between two climates. The two times are the period, the open one over it the warm share.
- What rock draws and the crust gives back within the same step ([carbon](carbon.md) C3) is left out of both rates, as in the balance of a step. The period told is that time times the draw without it over the draw with it, so it does not lengthen with the step (derived here).
- At the warm end the open branch takes longer and longer over its last carbon, and the warm share goes to one; at the cold end it goes to nothing. Where the edges meet, as under a red star whose light ice sends back little of, the period goes to nothing and the warm share stays.

### U3 What a step hands on (`spentOf`, `turnedOf`)

- A body goes along its branch to the edge, over to the other and along that, and is in its cycle once its carbon passes the mean of it. From there each step ends at that mean, however it is cut.
- Each climate counts for the time spent beside it, and gains or loses the carbon of that time. Carbon, oxygen, nitrogen, the gas that fled and the water that broke up are laid together by those times; each climate keeps its mass, so the step does. Land weathers in the open ones alone.
- Air and sea share their carbon at once in either state, as a turn is long beside the million years that takes under ice ([frozen-sea](frozen-sea.md)).
- Water flees by the air of each state for its share of the time, and so does gas, with the carbon of that climate made good as it flees. 0.3 Earths at 0.52 AU of 0.7 Suns were walked spell by spell in steps of 0.2 million years. Over 0.9 to 1.9 billion years its cycle at detail 1 and 4 is open 16 and 14 percent less of the time, breaks up 15 and 9 percent less water, loses 0 and 2 percent less carbon and rusts 17 and 3 percent more rock (computed here).
- The state told has lost the gas of its step, not that of its own climate.

### U4 The state at an age (`phaseOf`)

- Time is laid in windows of a power of two of years, at least four periods long (`WINDOW_LEAST`). Each has its start drawn from the body's own numbers, and within it the phase runs on with the time over the period (chosen for play). So a state hangs on the age and the period alone, not on the step nor the age of the system.
- A phase carried on from the first turn would be noise too: over 200 turns half a percent of the period is a whole turn.
- A period under a thousandth of the age (`PHASE_HELD`; chosen for play) is not followed: the state drawn holds for that thousandth. A body that turns within years does not flicker, and is open as often as its warm share says.
- The body is read at the carbon and on the branch of its phase, its books at the mean.

### U5 What the record tells (`Turns`)

- A step of the past that turns carries `cycling` and `turns`: `warm`, the share of the step with open water; `period`, how long one turn lasts; `dioxide`, that of its air as it freezes and as it thaws; `drawn`, what land and sea floor draw on the mean; `other`, what life asks of the state not shown. Everything else is the state its phase shows.
- A step spent whole in one state on the way to its cycle is told as that state.
- Life ([life](life.md)) counts each state for its share of the time, for origin, light and what shuts it out, and ends only where either state ends it. Rust and the oxygen left by lost water count both. The census counts a run of such steps as one state (`census/turned.ts`), and the row `zone-cycling` the last step's.
- The heat below ([heat](heat.md)) reads the state shown, as it does for any step.

## How close is close enough

Between details 1, 2, 4 and 8 the period and the mean carbon agree within a fifth and the warm share within a twentieth of the whole (chosen for play), save near its warm end and where its thaw jumps (Known wrong). A sea whose coldest open climate draws 5 percent less than it is given, or under, stands open at each detail, and one whose draws as much more turns or lies frozen (chosen for play). Against Menou the period within 8 percent and the warm share within a factor of two, as his figure can be read no closer than a degree (derived here).

## Beside published cycles

Menou (2015): edges and heat read off his figure 3, his weathering (his equation 3), nothing drawn under ice (computed here); his warm share from his text. Columns: gas of rock over the Earth's, its power in the draw, the edges, his period and ours (Myr), his warm share and ours, what the coldest open sea draws over what it is given.

| gas | power | edges, bar    | period | ours | warm  | ours  | draw |
| --- | ----- | ------------- | ------ | ---- | ----- | ----- | ---- |
| 1   | 0.5   | 0.022 to 0.48 | 70     | 71   | 0.046 | 0.089 | 1.04 |
| 1   | 0.5   | 4.7 to 8.0    | 477    | 475  | 0.008 | 0.011 | 15.5 |
| 3   | 0.5   | 0.45 to 1.8   | 76     | 73   | 0.075 | 0.092 | 1.6  |
| 3   | 0.5   | 2.5 to 5.2    | 139    | 135  | 0.039 | 0.047 | 3.7  |
| 1   | 0.25  | 0.46 to 1.8   | 312    | none | 0.28  | none  | 0.77 |
| 1   | 0.25  | 2.5 to 5.2    | 517    | 494  | 0.17  | 0.22  | 1.2  |

- The fifth has no answer here: at its cold edge, as read off the figure, the sea draws less than it is given, so it would stand open. A degree of reading decides.
- Haqq-Misra and others (2016, their section 3 and figure 3) find warm spells of some 5 million years between glaciations of some 60 round a Sun at 0.77 of the Earth's light, and of 1 between 20 round an F star at 1.07, both at a tenth of their gas of 7.5·10^12 mol a year.
- An Earth of ours held at 0.77 (`probe.ts`, `Dimmed`) turns first under 3.2 to 4.3·10^12 mol a year, warm for 13 to 32 between 51 to 127, and has spells of 5 to 9 between 55 to 95 at 3.0 to 3.9·10^12. Given less its glaciations lengthen to over 1000, and under 1.1 to 1.9·10^12 it stays frozen for good, as its sea floor draws that much under ice (computed here). They find that a floor that draws more lengthens the glaciations toward one without end (their figure 4).
- Round a star of 1.35 Suns ours keeps its first steam at 1.07 and turns at 0.85, warm for 7 to 21 between 65 to 73 at 1.8 to 2.1·10^12, and with less carbon for 2 to 12 between 198 to 684 at 1.5 to 1.9·10^12 (computed here).

## Known wrong

- Near its warm end a body can stand open under a third of a cover of ice or turn, by the way it came, as an open sea can take two climates at one carbon ([band-year](band-year.md), Known wrong). The coldest open sea of the probe Earth of [evidence](evidence/carbon.md) E6 draws 0.7 to 1.9 times what it is given between 0.9 and 3.2 billion years, up and down by age (computed here).
- So at 1.3 billion years that Earth turns at detail 2 alone, and from 2.4 to 3.3 at 2 and mostly at 1, while it stands open at 4 and 8. At 1.6 and 1.8 it turns at all four, from 2.0 to 2.3 it is open at all four (computed here).
- At 0.615 and 0.62 AU of 0.7 Suns, 0.65 Earths lie frozen until 1.9 billion years, and turn from 2.3 and 2.6 on. The coldest open sea they could have draws 0.4 to 3.6 times what it is given after 2, up and down by step; between they stand open, in single steps at 1.4 to 1.8 (detail 4; computed here).
- From 0.9 billion years on the first bands of 0.86 Earths at 1.21 AU of a Sun melt before its sea opens, and the carbon at which it thaws moves by up to a third from step to step, however finely its branch is followed. At 1 billion its period is 28 million years at detail 1, 54 at 2 and 4 and 70 at 8, and its mean carbon differs by a quarter (computed here).
- The tolerance on one store (U1) is a switch. Two stores in every climate under ice would need none.
- The light is that of the step's end, also where it changes much within a turn.
- Ice that takes thousands of years to go is left out (Hoffman and others 2017).
