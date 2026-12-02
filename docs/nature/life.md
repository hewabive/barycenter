# Life

Owns: when life may begin on a solid body, when it begins, when it ends and when it comes back, and the record of it a body keeps.
Not here: what each step keeps for life `heat.md`, `bands.md`; what life gives to the air: nothing yet, the hooks are in `methane.md` M4 and `heat.md`; the look of a living body `../client.md`; the stub `system.md`.
Code: `packages/nature/src/life.ts` (`windowOf`, `endOf`, `chanceOf`, `originOf`, `lineageOf`, `livingOf`), `lots.ts` (`lifeSeedOf`: the seed of its own stream), `shaped.ts` (`bodyOf`: the record), `types.ts` (`Lineage`).
Tests: `packages/nature/test/life.test.ts`.

## Rules

### L1 The window (`windowOf`)

- A step of the past of a body is open to life while some of its surface lies under open water for all or part of its year and the yearly temperature of its coldest band is under 395 K (`HOTTEST_LIFE`), the 122 °C at which _Methanopyrus kandleri_ strain 116 still grows under high pressure, the most any life is known to bear (Takai and others 2008, read in their abstract).
- Land is not asked, nor any gas, light or salt (chosen for play): the sea alone is where life may begin. A sea under ice or in the crust is not.
- A step holds its state until the next, as the heat of the body takes the climate of the last step it has reached (`heat.md`).

### L2 The origin (`originOf`)

- Life begins as an event of fixed rate in the time the window is open, a Poisson process (Spiegel and Turner 2012, their equations 1 and 2; Kipping 2020, his equation 1): its first wait is drawn as E = −ln(1 − u), and life begins when the rate times the time the window has been open reaches E, within the step it falls in. The time of the origin so follows the summed open time, not the length of the steps.
- The rate is drawn for each body evenly in its logarithm between 10^-3 and 10^3 a billion years (`RATE_LEAST`, `RATE_MOST`; `chanceOf`), the prior of Spiegel and Turner (2012, their fig. 1), Chen and Kipping (2018, their equation 10) and Kipping (2020, his fig. 2): chosen for play, after them, as the data leave the rate free and its bounds are their choice. Half the bodies so draw a rate under one in a billion years.
- The rate and every wait come from the stream of the body seeded by its vigor apart from every other draw (`lifeSeedOf`), so that drawing them moves nothing else and a body has the same life whenever it is made.

### L3 The end and the return (`endOf`)

- Life ends at the first step with no sea, open or frozen (dry), or whose coldest band is at 395 K or more (hot), as a steam world is.
- A sea frozen over keeps the life it has, as the life of the Earth outlasted its frozen ages (unchecked): it waits under the ice, where no new life begins.
- After an end a fresh wait is drawn from the same stream and the open time is counted again from the next step open to life: life may begin again, at the same rate, with nothing kept from the life before (chosen for play). No life passes between bodies.

### L4 The record (`lineageOf`)

- Each body with a past keeps, from all its steps to its age, since when the life it has now lives (`since`, none if it has none), when life last ended and why (`ended`, `cause`), how often it began (`origins`) and how long its window was open (`window`).
- Life gives nothing to the air, the ground or the weathering yet (`livingOf`): the living body is made as the lifeless one to the last digit. Its look and the name of a living world follow `life` alone, which the stub keeps at one and a made body at none, until the client shows the record.

## How close is close enough

In `life.test.ts`, on an Earth under the Sun at 4.5 billion years:

- "life begins at the same time however finely the past is followed": at rates of 10^3, 10, 1 and 0.3 a billion years and for the drawn rate the origin agrees at detail 1 and 8 within a step of detail 1. They differ by 0.97 million years at every rate: the first opening of its sea, shorter than a step, is held open longer by the coarser past (L1).
- "a quick rate starts life soon after water opens": at 10^3 under 10 million years of open water, in a step open to life; at 10^-3 none in 4 billion years after water opens for the fixed draw.
- "life ends when its water dries or runs away": the end falls on the first dry or hot step, exact; a frozen sea keeps life; at 10^3 it begins again within the first step of the next window.
- The rate is not compared with data: life on the Earth from 3.465 billion years ago at the latest gives odds of at least 2.8 to one for a quick rate over a slow one, 8.7 if it began by 4.1, with the window open from 4.404 billion years ago (Kipping 2020), and leaves the rate within the prior.

## Known wrong

- The rate is the same in every sea, under any star and at any time, where Spiegel and Turner (2012) note it may change with time and conditions.
- A sea frozen over is held to keep liquid under its ice however cold its body grows; how deep it freezes is not read.
- Impacts that boil the sea do not end life (`impacts.md`); they come after the past.
- A life given to a body by a test (`livingOf` replaced) does not change its record, which follows the drawn rate.

## Left out

- Life beginning on land or at vents under ice, life in the crust, life passing between bodies, and anything life does to its body.
