# Glacials: turns of ice and open sea

Owns: a body with no steady climate, which freezes over and thaws in turns within one step: the edges and the length of its turns, what a step hands on, the state at an age, what the record tells.
Not here: the balance of a step with one climate [carbon](carbon.md) C9; ice, runoff, the freeze of a sea [sea](sea.md); one frozen over for once [frozen-sea](frozen-sea.md).
Code: `packages/nature/src/glacials.ts` (`branchesFrom`, `cycleOf`, `spentOf`, `settledOn`, `phaseOf`, `spellsOf`), `shaped.ts` (`passedOf`, `turnedOf`).
Tests: `packages/nature/test/glacials.test.ts`, `life.test.ts` ("the freezes of an Earth that turns", "an Earth whose young rock").

## Rules

### U1 Two branches (`branchesFrom`)

- With the light, water and gas of a step given, a climate has an open branch down to the carbon at which its sea freezes over, and a frozen one up to the carbon at which it thaws (Menou 2015, his figure 3; Haqq-Misra and others 2016).
- Each branch is followed with its carbon held fast, every climate begun from the one beside it, in rungs of 0.4 (`RUNG`) of the logarithm of the carbon, no longer than the logarithm of what it draws over what it is given, and its edge halved to 0.02 (`EDGE_NEAR`). Where the last sea draws nearly what it is given, it is halved further, to a sixteenth (`EDGE_STEEP`) of the logarithm of the one over the other, no closer than 0.001 (`EDGE_LEAST`; all chosen: numerical settings).
- An open sea goes down its own branch first, a frozen one up its own. Where it meets a carbon at which it draws what it is given, it stays. An open sea that draws less than it is given where it stands goes up its branch to that carbon, a frozen one that draws more goes down (`backFrom`).
- It turns where the open branch draws more than it is given down to its edge and the frozen one less up to its own.
- A frozen body that holds more carbon than its ice thaws at takes the open branch from the carbon it has, not from that thaw.
- At one carbon an open sea can stand under swollen air ([runaway](runaway.md)) and without. A search follows the kind it meets first and gives no answer where it meets the other: the plain step keeps what the past picked.
- A climate at held carbon that runs out of rounds is counted as `held-carbon`, one that goes from ice to sea and back as `held-turning` (`SOLVERS`).
- Where the open sea finds no balance and the ice does, the body goes to its open edge, freezes and rests at that balance. Its frozen branch is followed from there, as its draw jumps when the first bands melt and a plain step does not settle on a jump (derived here).
- Air and sea count as one store of carbon here, though ice lets gas up through its opening alone, which tells the air too thick: a tenth is the tolerance (`OUTRUN`; chosen for play). Beyond it the step ends as the sea closes, and two stores go on.
- A balance close to an edge moves with it as the star brightens. A body past the edge of its own branch looks for one further in, and leaves the branch where none is or its step is too short (derived here).
- A step takes this way where its rounds swing between ice and open sea and the search of [weathering](weathering.md) finds no balance, or one the climate would leave by 2 K (`HOLDS_NEAR`; chosen for play) were its carbon held. Sought together, the two can rest under half a cover of ice where climate alone would not: with its carbon held, a sea on 0.3 Earths at 0.52 AU of 0.7 Suns goes to 290 K from ice over 0 to 34 of 36 bands and stays frozen over at 250 K (computed here).
- A balance is closed in on from where the body comes, with its ice there, until the sea draws what it is given to a hundredth (`BALANCE_NEAR`), in at most 8 climates (`BALANCE_ROUNDS`; both chosen: numerical settings). Where the draw leaps past what is given, as when a rim of ice melts, the climate told is the one that draws nearer to it, where the body spends its time (`stoodBeside`; derived here).
- Under a red star ice leaves no mark on the next climate, and the two edges can cross: between them the open sea freezes, as it takes gas from its air, and the frozen one thaws, as it gives it back. The edge of the open branch then counts for both (U2).

### U2 A cycle (`cycleOf`)

- The time on a branch is the integral of the carbon over what it is given less what it draws, the draw a power of the carbon between two climates. The two times are the period, the open one over it the warm share.
- What rock draws and the crust gives back within the same step (`carbon.md` C3) is left out of both rates, as in the balance of a step. The period told is that time times the draw without it over the draw with it, so it does not lengthen with the step (derived here).
- At the warm end the open branch takes ever longer over its last carbon, and the warm share goes to one; at the cold end to nothing. Where the edges meet, as under a red star, the period goes to nothing and the warm share stays.

### U3 What a step hands on (`spentOf`, `turnedOf`)

- A step starts where the last one ended on its turn, and goes along its branch to the edge and on along the other. Whole turns are averaged, the rest walked. One whose plain rounds fall fast ends there (`carbon.md` C9).
- A step from such a rest seeks it again and has plain rounds where it is gone (derived here).
- A step of no length has no turns (derived here).
- Each climate counts for the time spent beside it, and gains or loses the carbon of that time; oxygen, nitrogen, gas that fled and water that broke up are laid together so. Each keeps its mass, so the step does. Land weathers in the open ones alone.
- Air and sea share their carbon at once, as a turn is long beside the million years that takes under ice ([frozen-sea](frozen-sea.md)).
- Water and gas flee by the air of each state for its share of the time, the carbon of that climate made good. Beside 0.3 Earths at 0.52 AU of 0.7 Suns walked by spells in steps of 0.2 million years, its cycle from 0.9 to 1.9 billion years at detail 1 and 4 is open 15 and 16 percent less, breaks up 15 and 9 percent less water, loses 3 and 4 less carbon and rusts 17 and 3 more rock (computed here).
- The state told has lost the gas of its step.

### U4 The state at an age (`phaseOf`)

- Time is laid in windows of a power of two of years, at least four periods long (`WINDOW_LEAST`). Each has its start drawn from the body's own numbers, and within it the phase runs on with the time over the period (chosen for play). So it hangs on age and period alone.
- Carried on from the first turn it is noise: over 200 turns half a percent of the period is a whole turn.
- A period under a thousandth of the age (`PHASE_HELD`; chosen for play) is not followed: the state drawn holds for that thousandth. A body that turns within years does not flicker, and is open for its warm share.
- The phase moves the end of a step by at most a fifth of its turns beyond the first (`PHASE_LOOSE`; the tolerance on the period): within one the walk alone rules, after four the phase. State and books are of that end.

### U5 What the record tells (`Turns`)

- A step of the past that turns carries `cycling` and `turns`: `warm`, the share of the step with open water; `period`, that of one turn; `dioxide`, that of its air as it freezes and as it thaws; `drawn`, what land and sea floor draw on the mean; `other`, what life asks of the state not shown. All else, and the heat below ([heat](heat.md)), is of the state shown.
- A body is in its cycle once it has thawed of itself; till then a step spent whole in one state is told so.
- Life ([life](life.md)) counts each state for its share of the time, for origin, light and what shuts it out, and ends only where either state ends it. Rust and the oxygen left by lost water count both. The census counts a run of such steps as one state (`census/turned.ts`), and the row `zone-cycling` the last step's.

## How close is close enough

Between details 1, 2, 4 and 8 the period agrees within a fifth and the warm share of whole turns within a twentieth of the whole (chosen for play), save near its warm end and where its thaw jumps (Known wrong). A sea whose coldest open climate draws 5 percent less than it is given, or under, stands open at each detail once its ice has thawed, and one whose draws as much more turns or lies frozen (chosen for play). Against Menou the period within 8 percent and the warm share within a factor of two: his figure reads to a degree (derived here).

## Beside published cycles

Menou (2015): edges and heat read off his figure 3, his weathering (his equation 3), nothing drawn under ice (computed here); his warm share from his text. Columns: gas of rock over the Earth's, its power in the draw, edges, period (Myr) and warm share, his and ours, the draw of the coldest open sea over what it is given.

| gas | power | edges, bar    | period | ours | warm  | ours  | draw |
| --- | ----- | ------------- | ------ | ---- | ----- | ----- | ---- |
| 1   | 0.5   | 0.022 to 0.48 | 70     | 71   | 0.046 | 0.089 | 1.04 |
| 1   | 0.5   | 4.7 to 8.0    | 477    | 475  | 0.008 | 0.011 | 15.5 |
| 3   | 0.5   | 0.45 to 1.8   | 76     | 73   | 0.075 | 0.092 | 1.6  |
| 3   | 0.5   | 2.5 to 5.2    | 139    | 135  | 0.039 | 0.047 | 3.7  |
| 1   | 0.25  | 0.46 to 1.8   | 312    | none | 0.28  | none  | 0.77 |
| 1   | 0.25  | 2.5 to 5.2    | 517    | 494  | 0.17  | 0.22  | 1.2  |

- The fifth has none here: its coldest sea draws less than it is given and stays open, by a degree.
- Haqq-Misra and others (2016, their section 3 and figure 3) find warm spells of some 5 million years between glaciations of some 60 round a Sun at 0.77 of the Earth's light, and of 1 between 20 round an F star at 1.07, both at a tenth of their 7.5·10^12 mol a year.
- An Earth of ours held at 0.77 (`probe.ts`, `Dimmed`) turns first under 3.8 to 4.3·10^12 mol a year, warm for 11 to 15 between 50 to 89, and has spells of 5 to 18 between 55 to 105 at 3.0 to 3.9·10^12. Given less its glaciations lengthen to over 1000, and under 1.1 to 1.9·10^12 it stays frozen for good, as its sea floor draws that much under ice (computed here). A floor that draws more lengthens theirs without end (their figure 4).
- Round a star of 1.35 Suns ours keeps its first steam at 1.07 and turns at 0.85, warm for 7 to 21 between 65 to 75 at 1.8 to 2.1·10^12, and with less carbon for 12 between 309 at 1.9·10^12 or lies frozen at 1.8 (computed here).

## Known wrong

- Near its warm end a body can stand open under a third of a cover of ice or turn, by the way it came, as an open sea can take two climates at one carbon ([band-year](band-year.md)). The coldest open sea of the probe Earth of [evidence](evidence/carbon.md) E6 draws 0.7 to 1.9 times what it is given from 0.9 to 3.2 billion years, up and down by age. So at 1.3 billion years it turns at detail 2 alone, at 2.0 at 4 alone, and from 2.5 to 3.2 at 1 and then 2. At 1.6 and 1.8 all turn, at 2.2, 2.4 and from 3.3 none (computed here).
- At 0.615 and 0.62 AU of 0.7 Suns, 0.65 Earths lie frozen to 1.9 billion years, stand open but for a step and turn from 2.2 and 2.4 on. The coldest sea they could open draws 0.4 to 3.6 times what it is given after 2, up and down by step. At 0.63 they open at 2.05 and freeze a step later, at 0.9 (detail 4; computed here).
- From 0.9 billion years on the first bands of 0.86 Earths at 1.21 AU of a Sun melt before its sea opens, and the carbon of its thaw moves by up to a third from step to step, however fine. At 1 billion its period is 23, 50, 54 and 71 million years at details 1, 2, 4 and 8 (computed here).
- Either part of a cut step can be answered by turns again: at details 1 and 2 young seas lie frozen or open 2 to 23 million years, one 37, against detail 8 (computed here).
- The tolerance on one store (U1) is a switch; two under all ice would need none.
- The light is that of the step's end.
- Ice that goes over thousands of years is left out (Hoffman and others 2017).
