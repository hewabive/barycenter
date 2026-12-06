# Verification

Commands from the root of the repository. Nothing here changes a file unless the line says so.

- `pnpm check`, about 230 s: types, biome, every test; must exit 0 before a commit.
- `pnpm gate`, about 50 s: the reference bodies: measured planets, the Solar System, Venus, named bodies, threshold bodies, probes that stand in for those two as twins, the digests; `--accept` keeps a meant shift, a broken bound stays an error.
- `pnpm gate --detail 8` (2, 4, 8 or 16), about 20 s: how far four of those groups are from a finer past; never fails.
- `pnpm census`, about 50 s: counts over made systems; writes `docs/generated/census.md`; `--check` says if it is current.
- `pnpm solar`, about 3 s: the Solar System made again in the runs R0 to R7 and `tuned`, scored against its card; writes `docs/generated/solar.md`; `--check` says if it is current. `--sealed` makes only the held-out rows and writes them to sealed/solar.md, printing only the path and their number.
- `pnpm forming`, about 5 minutes: 4000 Sun disks through the forming module and the encounters after the gas to 5 billion years, scored against published data as below; writes `docs/generated/forming.md`; `--check` fails when it is not current or when `unsettled`, `created` or `cut` is above 0, never on a row of data; `--compare <sha>` sets the score beside the sheet of that commit and fails when it is worse beyond noise. Run it after any change to `cores.ts`, `forming.ts`, `encounters.ts`, `envelope.ts`, `nebula.ts`, `viscous.ts`, `solids.ts` or `cloud.ts`, or to what they import; nothing in the generator reads the module yet.
- `pnpm forming --layout ladder`, about 20 s: the same sheet for the ladder of `layoutOf`, its bodies as laid round the same Sun disks; writes `docs/generated/forming-ladder.md`; `--check` and `--compare <sha>` take the same flag. Run it after any change to `layout.ts` or to what it imports. `--layout module` is the default.
- `pnpm forming --layout layer`, about 30 s: the same sheet for the giants `giantsOf` draws wherever they lie, with the ladder's bodies under 30 Earths beyond 300 days, and the inner planets under 30 Earths `innerAmongOf` draws beside them, each made a body by `lotOf`, the inner with the envelope and radius HM-C gives it, and the free planets `freeOf` draws beside the bodies beyond 10 AU; writes `docs/generated/forming-layer.md`; its `--check` fails also when `unrecorded` is above 0. Run it after any change to `architecture.ts` or `layout.ts`, or to what they import.
- `pnpm forming --layout hybrid`, about 5 minutes: the same sheet for the module's bodies of 30 Earths or more and those beyond 300 days, with the inner planets under 30 Earths `innerAmongOf` draws beside them, and the free planets `freeOf` draws beside those the encounters threw out and the bodies beyond 10 AU; writes `docs/generated/forming-hybrid.md`; its `--check` fails also when `unledgered` or `unrecorded` is above 0. Run it after any change that asks for the module's sheet or the layer's. `--compare <sha> --against <layout>` scores it beside another layout's sheet at that commit.
- `pnpm forming --stars`, about 13 minutes, with `--layout ladder` or `layer` about 15 to 40 s, with `--layout hybrid` about 20 minutes: 1200 disks round each of ten stars of 0.1 to 2 Suns scored against published data by the mass of the star, as the Sun sheet; writes `docs/generated/forming-stars.md`, `docs/generated/forming-stars-ladder.md`, `docs/generated/forming-stars-layer.md` or `docs/generated/forming-stars-hybrid.md`; `--check` as for the Sun sheet. Run it with the Sun sheet of the same layout.
- `pnpm consistency`, about 30 s: flaws of 1000 made systems; must be 0.
- `pnpm stability`, about 5 minutes: which systems lose a body over thousands of turns.
- `pnpm run docs`, under 1 s: the form of the documents; part of `pnpm check`.

## What each is for

- A step of physics runs the first five. Say which rows of the gate moved and why, with the cause tested.
- A step of structure (documents, packages, functions) must leave the `hash` group of the gate unmoved: it is the proof that nothing changed.
- Bounds in the gate are facts and are never loosened to pass; a bound that names an issue is what the model meets today.
- An answer that depends on the length of a step is a fault. Bodies at a threshold that do not settle when the step is halved are in the `edges` group.

## The forming sheet

- Each row of published data is bounded on the data: their value within a factor of two in each bin, or their published span. A bound is never loosened and never set at what the model meets.
- Each row has a σ: ours by a bootstrap of the disks, 400 draws from a fixed seed, combined in ln with their error where the source gives one (Fulton and others 2021, figures 2, 5 and 8; Hsu and others 2019, table 2; Johnson and others 2010 for the slope). A row is out only when it lies beyond its bound by more than twice that σ, near when beyond by less. An out row names its open issue, or — if none.
- Bins of Fulton and others are merged, fixed in `forming/rows.ts`, so that each holds at least 20 of our giants and their own 15.9 to 84.1 percent lies within the factor of two; the sheet lists the giants in each.
- Each row carries a tag for each layout: `input` where the layout drew from its data, `held` where nothing it draws from used them, `beside` where it was made with them in sight, as the module is with every row. An `input` row is printed and never counted: its pass proves nothing.
- The score at the head: counted rows within their bounds and the mean absolute ln of ours over theirs, each with its σ. `--compare` calls a score worse beyond noise when it has fewer rows within, or a larger miss, by more than twice the root of the sum of the squares of the two σ. A sheet without a score is scored by the present bounds, its bins merged as now, its σ the present one times the root of the ratio of disks.
- An implementer stops only for a score worse than the last commit's beyond noise, a mend that needs a new law, or a broken conservation. Issues are opened only for findings above noise.

## Things that mislead

- A change of a part in a billion in one input redraws about a third of the forming disks: a single row moves by its σ between any two versions of the code. Judge the score and the rows out, not a row that crossed its bound.
- A lone body for a check is laid by `probeOf`. It turns in a day unless told, or is held to its star with `tied`. Bodies of the same mass, light and water but another turn differ by tens of degrees.
- That a number is close to its published value says nothing when the number was fitted to it. Give the points that were not fitted.
- A row of `pnpm solar` marked CS was set on its value: its pass is a regression, not evidence. Eight runs are not a probability: a held row is robust to them, no more. Never open `sealed/`: a held-out row seen is no longer held out.
- Counts over thousands of systems are cheap and prove little by themselves: a change of a few bodies of ten thousand is below the numerical noise of the model.
- A cause is named only after it was tested by changing one thing.

## In a browser

Client changes are opened in a real browser, headless if there is none, and a screenshot is looked at before the commit.
