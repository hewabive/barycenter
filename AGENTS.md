# Rules for agents

Barycenter is developed solo by AI agents that work with high autonomy. These rules apply to every change.

## Autonomy

- Decide implementation details yourself and keep working until the step is complete.
- Ask the user only when a choice changes the agreed game design, cannot be undone, or reaches outside this repository.

## Commits

- Commit directly to `main`. A feature branch and a pull request are made only when the user asks for them. The one other branch is a temporary `ci/<name>`, pushed only to run the checks in GitHub Actions (`docs/verify.md`): it is never merged and is deleted when its run ends.
- Commit after each completed step, and only when `pnpm check` passes.
- Do not push to `main` unless the user asks; a branch `ci/<name>` may be pushed to run the checks, and the branch of a pull request the user asked for.
- Write commit messages in English: an imperative subject of at most 72 characters, and a body only when the reason for the change is not obvious.
- Do not add git hooks. Following these rules is the agent's responsibility.

## Before work

- Read `docs/aims.md` for what is wanted and how close is close enough, and `docs/verify.md` for the commands that check it.
- Read the pages of your topic in `docs/nature/`, which `docs/nature/index.md` lists, and the pages they name. Do not read the folder whole.
- Before a change of what the client draws, read the rules in `docs/view/index.md` and the pages of your topic that it lists.
- Read the open issues that carry the labels of those pages, as `gh issue list --label page:steam-air`: they hold what is wrong there and not mended.
- Read a cited work in full before relying on it, in the folder papers at the root of the repository when it is there; its index lists what it holds and how to read it. The folder is local and ignored by git: never commit it, and cite works in pages as `docs/sources.md` does, never by their path.

## Code

- TypeScript in strict mode.
- No comments. Names and types carry the meaning. The one exception is a single line where the reason cannot be expressed in code, such as a workaround with a link to its cause.
- English for identifiers and for all text shown in the game.
- Runtime dependencies are limited to `three` and `ws`. Add another only when it is necessary, and justify it in the commit message.
- Never commit personal data, machine-specific paths, secrets or save files.

## Documentation

- English only, compact, written for agents: the rule first, its reason short, no pseudocode.
- Each document is the source of truth for its part. Update it in the same commit as the change it describes.
  - `docs/aims.md`: what the project wants, and how close is close enough.
  - `docs/verify.md`: the commands that check a change, and what misleads.
  - `docs/design.md`: the rules of the game.
  - `docs/architecture.md`: decisions shared by all packages, the protocol, the server, the flight and the stability runner.
  - `docs/client.md`: how the browser client is steered, what its panels tell and how it is served.
  - `docs/view/`: what the client draws, a page per topic. `docs/view/index.md` lists every page and opens with the rules a picture is judged by.
  - `docs/nature/`: the model of nature behind the generator of star systems, a page per topic. `docs/nature/index.md` lists every page with what it holds.
  - `docs/sources.md`: the published works the documents rest on.
  - `docs/generated/`: what commands write; never edited by hand.
- When a rule in `docs/nature/` or `docs/view/` is added or changed, each of its numbers says where it comes from, as the top of `docs/nature/index.md` explains: a published work, a check against named known bodies, or "chosen for play". A number whose origin has not been checked is marked "unchecked" and is never given a likely source.
- A number that is a constant of the code may name it beside the value, as in "0.13 (`DILUTED`; fit to 432 columns)"; the two are then held together.
- Cite a work in the text by its authors and year, with "and others" for more than two. Add it to `docs/sources.md` in the same commit, in its present form: authors, year, title, where it was published, what is taken from it and the pages that cite it.
- Counts over made systems are made only by `pnpm census`, in `docs/generated/`. Never write one in a page.
- No body of a made system is named in a page, by its name or its seed: a redraw takes it away and nothing checks the page. A page states a gap by what the model is given, such as a mass, an age or a make-up, or names the test or pick that finds the body. The body, with the commit it was found on, goes in the issue. Bodies of the real sky are named.
- No history: a page says what is, never what was before or what changed. Git keeps it.
- What is wrong and not mended is an issue, with the size of the gap, in these cases only:
  - the gap is beyond the tolerance of the page;
  - behavior is broken: a crash, a lost conservation, or an answer that hangs on the step, the order of work or the age read by more than the page allows;
  - a test holds it as a todo.
- An open issue carries a label `page:<stem>` for each page of its topic, the stem being the name of the file without `.md`, as `page:steam-air` or `page:client`; a page of `docs/nature/evidence/` takes the label of its topic, and `docs/nature/architecture.md` takes `page:nature/architecture`. A page with no label yet gets one, and a page renamed renames its label. Issues are filed beside the work, so the label, not a line on the page, ties them to it.
- What is wrong and not mended and needs no issue stands under Known wrong on the page of its topic, with the size of the gap. A line there names no issue.
- One cause is one issue, however many places show it.
- How close is close enough stands on the page of its topic with its source, and is wide where the model is young.
- A step has one aim. What is found beside it goes to an issue with the labels of its pages, or under Known wrong when it needs none, by the rules above, and is not mended in that step.
- `pnpm run docs` holds this form: links, sizes, names of code, citations, counts and history. Its limits and the numbers allowed now are in `packages/nature/docs/limits.json`. A number only falls: `pnpm run docs --accept` lowers it, and it is never raised to pass. It only tells how many numbers are "chosen for play" or "unchecked": a new number is marked honestly, not left unmarked to keep them low.
- Do not add other documents unless the user asks.

## Verification

- `pnpm check` does not open the client in a browser. After changing the client, run it in a real browser, headless if there is no display, and look at a screenshot before committing.
- `pnpm gate` holds the generator to reference bodies, and the census holds its counts of step dependence. Run the gate before committing a change of the generator; accept a move, or a rise of those counts, only when the change means it, and name its cause.
- `pnpm census` counts what the generator makes. Run it when a change moves the counts and they matter.
- Stop only the processes you started. Other projects may be running on the same machine.
