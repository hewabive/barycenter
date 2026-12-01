# Aims

What the project wants, and how an agent judges its own work. The rules of the game are in `design.md`, what nature does is in `nature/`.

## What is wanted

- A universe that grows from physics: a star system made from one seed, whose planets, moons, air, seas and ice are explained by published work, and that looks and behaves as it would. The generator is the present work. The strategy game is frozen and puts no condition on nature.
- The same seed makes the same system, on any machine and after any other system.
- Realism is measured by published work. Keeping what the generator made before is not an aim: a result that surprises is checked against the literature, not called an error for being new. Rare habitable worlds are acceptable.
- Where model and data differ, choose the data.
- A biosphere comes next, then systems that form from their cloud (issue #33, in which planets may move), then a final calibration.

## How close is close enough

- Tolerances are written on the page of each topic, with the published work or the disagreement between published works they come from. Early on they are wide: about 10 percent in temperature and a factor of two in pressure for a lone check, unless the page says otherwise.
- A gap inside the tolerance is written down, not repaired.
- A free parameter is not tuned to hit one target. Other parts of the model move later and the parameter then has to move the other way. Parameters without a published value are tuned once, in the calibration, against many targets together.
- The answer must not depend on the length of a step, on the order of work, or on what was made before. Where it does, that is a fault of the model, whatever the literature says.
- No hard cap without a formula and an origin. A cap that acts often hides a fault: count it.

## Two levels of detail

- The fast level makes systems for play and for counts. The detailed level is slower, finer and nearer to the published equations. It is the reference the fast one is fitted to, on a small set of bodies (`pnpm gate`), never on thousands.
- One code with one setting of precision. Where the two differ, the page of the topic says so, and the residual is the tolerance.

## Not now

- Looking for home worlds. The home is a stub, and what a home is will be defined with the biosphere; until then it is wide. Young systems are shown as they are.
- Interiors of small mixed bodies, surfaces of icy moons, non-thermal escape and the air of rock vapor come after the biosphere.

## How to work

- One aim per step. What is found beside the step goes to the list of open flaws, not into the step.
- Test a cause before writing it down. Say what was not tested.
- A test that guards a published fact or a conservation law is not loosened to pass.
