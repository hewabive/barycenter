# Aims

What the project wants, and how an agent judges its own work. The rules of the game are in `design.md`, what nature does is in `nature/`.

## What is wanted

- A universe that grows from physics: a star system made from one seed, whose planets, moons, air, seas and ice are explained by published work, and that looks and behaves as it would. The generator is the present work. The strategy game is frozen and puts no condition on nature.
- The same seed makes the same system, on any machine and after any other system.
- Realism is measured by published work. Keeping what the generator made before is not an aim: a result that surprises is checked against the literature, not called an error for being new. Rare habitable worlds are acceptable.
- Systems come from processes. The published statistics of planets are the yardstick that shows which process is missing or wrong. The generator's default layout is made by processes, and while a process is young it may stand far from the statistics.
- Every star stands in the neighborhood of the Sun: its metals, its cluster of birth ([birth-cloud](nature/birth-cloud.md)) and its sky are those found here, as most surveys that count planets look at stars near the Sun. Counts by lenses are made toward the middle of the Galaxy, so a gap to them may come from the place.
- An empirical layout draws systems from fits to those statistics, as a reference beside the processes. It has no history of forming: its bodies stand where it draws them from their birth on, and all that follows the layout keeps the same rules. The two are never mixed in one system.
- Where a law and a measurement of the same quantity differ, the law takes the measurement.
- The realistic view shows honestly the body the model made. Where it looks wrong, the model is mended and not the picture ([view](view/index.md)).
- A biosphere comes next, then systems that form from their cloud (issue #33, in which planets may move), then a final calibration.

## How close is close enough

- Tolerances are written on the page of each topic, with the published work or the disagreement between published works they come from. Early on they are wide: about 10 percent in temperature and a factor of two in pressure for a lone check, unless the page says otherwise.
- A gap inside the tolerance is written down, not repaired.
- A gap beyond the tolerance is an issue that names the process it points to. It is closed by modeling that process, not by drawing from the data.
- A free parameter is not tuned to hit one target. Other parts of the model move later and the parameter then has to move the other way. Parameters without a published value are tuned once, in the calibration, against many targets together.
- The answer must not depend on the length of a step, on the order of work, or on what was made before. Where it does, that is a fault of the model, whatever the literature says.
- No hard cap without a formula and an origin. A cap that acts often hides a fault: count it.

### What the generator is held to

- One list in code holds every count and measured body the generator is held to, with its floor, its grade and its work (`packages/nature/yardstick/list.ts`). `pnpm yardstick` prints it as [one table](generated/yardstick.md).
- A known body tests a law: given its measured mass, orbit, age and make-up, does the model give what is measured of it. It also tells whether such a body is possible with us and how seldom. It never tells how common a kind should be.
- A miss on one known body is mended only after a count of the made bodies its law acts on, and of how much it moves them. Where they are few it is an issue and waits: a body of the Solar System may be of a rare kind.
- A target stands on the floor whose process makes what it counts: star and cloud, disk, growth of cores, planets in the gas, collisions, make-up, inside and air, climate, life. Work goes to the lowest floor with a row of grade A or B that is out. A population above it is too early to judge; a law may be tested on given bodies at any time.
- Grade A is a direct count of a large sample whose choice is known. B is direct, but of few objects or carried far. C is measured through a model of others: compare the thing measured, light and not mass. D is only reckoned by others: it stands beside a law and is never a target.
- The error of a count is the whole one: where two works or two cuts of one differ, the span of both; for a young region, the span of its ages as well; for dust read by its light, the span of the makes of grains it may hold ([disk-light](nature/disk-light.md)); for the classes of young disks, the span of the two clocks that date them ([disk-birth](nature/disk-birth.md)). A row is out only beyond twice the errors of both past its bound.
- A count of none leaves up to 3 (`FEW`; the least whole number whose Poisson chance of none is under 1 in 20) over the stars it counted likely, at 95 percent. It is out only where that lies below the bound, on the sheets and in the yardstick alike.
- A verdict is unsure where other disks or systems laid by the same law would give another more than once in twenty (`SURE` 0.95, chosen), by the error of ours alone; the sheets of disks and the yardstick say so beside it, with how likely it is to come again. It changes no verdict and moves no bound: a row that is out holds its floor though it be unsure.
- A measurement by which a number of ours was chosen is spent. The list names the number, and the row is no longer judged. So is one that lay before us when a law was taken in whole, or that ours stood beside before it was a row, though no number was chosen by it. The list tells for each floor how many rows are still free.
- Where the bodies counted stand otherwise than ours are given to, the row is not alike: it is shown with its reason and not judged until ours are given the same.
- Some rows of grade A are held out until the final calibration. Nobody looks up or tells what ours gives for them; `pnpm yardstick --sealed` makes them then.

## Two levels of detail

- The fast level makes systems for play and for counts. The detailed level is slower, finer and nearer to the published equations. It is the reference the fast one is fitted to, on a small set of bodies (`pnpm gate`), never on thousands.
- One code with one setting of precision. Where the two differ, the page of the topic says so, and the residual is the tolerance.

## Not now

- Looking for home worlds. The home is a stub, and what a home is will be defined with the biosphere; until then it is wide. Young systems are shown as they are.
- Other places in the Galaxy: its middle, its rim, and the sky seen from there.
- Interiors of small mixed bodies, surfaces of icy moons, non-thermal escape and the air of rock vapor come after the biosphere.

## How to work

- One aim per step. What is found beside the step is written down by the rules of `AGENTS.md`, not mended in the step.
- Test a cause before writing it down. Say what was not tested.
- A test that guards a published fact or a conservation law is not loosened to pass.
