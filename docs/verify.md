# Verification

Commands from the root of the repository. Nothing here changes a file unless the line says so.

- `pnpm check`, about 230 s: types, biome, every test; must exit 0 before a commit.
- `pnpm gate`, about 50 s: the reference bodies: measured planets, the Solar System, Venus, named bodies, threshold bodies, probes that stand in for those two as twins, the digests; `--accept` keeps a meant shift, a broken bound stays an error.
- `pnpm gate --detail 8` (2, 4, 8 or 16), about 20 s: how far four of those groups are from a finer past; never fails.
- `pnpm census`, about 50 s: counts over made systems; writes `docs/generated/census.md`; `--check` says if it is current.
- `pnpm solar`, about 3 s: the Solar System made again in the runs R0 to R7 and `tuned`, scored against its card; writes `docs/generated/solar.md`; `--check` says if it is current. `--sealed` makes only the held-out rows and writes them to sealed/solar.md, printing only the path and their number.
- `pnpm forming`, about 7 minutes: 1000 Sun disks through the forming module and the encounters after the gas to 5 billion years, held to published counts of giants and set beside the other published targets; writes `docs/generated/forming.md`; `--check` fails when it is not current or a held row leaves its bound. Run it after any change to `cores.ts`, `forming.ts`, `encounters.ts`, `envelope.ts`, `nebula.ts`, `viscous.ts`, `solids.ts` or `cloud.ts`, or to what they import; nothing in the generator reads the module yet.
- `pnpm consistency`, about 30 s: flaws of 1000 made systems; must be 0.
- `pnpm stability`, about 5 minutes: which systems lose a body over thousands of turns.
- `pnpm run docs`, under 1 s: the form of the documents; part of `pnpm check`.

## What each is for

- A step of physics runs the first five. Say which rows of the gate moved and why, with the cause tested.
- A step of structure (documents, packages, functions) must leave the `hash` group of the gate unmoved: it is the proof that nothing changed.
- Bounds in the gate are facts and are never loosened to pass; a bound that names an issue is what the model meets today.
- An answer that depends on the length of a step is a fault. Bodies at a threshold that do not settle when the step is halved are in the `edges` group.

## Things that mislead

- A lone body for a check is laid by `probeOf`. It turns in a day unless told, or is held to its star with `tied`. Bodies of the same mass, light and water but another turn differ by tens of degrees.
- That a number is close to its published value says nothing when the number was fitted to it. Give the points that were not fitted.
- A row of `pnpm solar` marked CS was set on its value: its pass is a regression, not evidence. Eight runs are not a probability: a held row is robust to them, no more. Never open `sealed/`: a held-out row seen is no longer held out.
- Counts over thousands of systems are cheap and prove little by themselves: a change of a few bodies of ten thousand is below the numerical noise of the model.
- A cause is named only after it was tested by changing one thing.

## In a browser

Client changes are opened in a real browser, headless if there is none, and a screenshot is looked at before the commit.
