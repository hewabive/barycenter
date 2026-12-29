# Barycenter

A generator of star systems. One seed makes a whole system: its stars, planets, moons and rings, their air, seas and ice, read at any age. Its nature is taken from published works ([nature](docs/nature/index.md), [sources](docs/sources.md)), and the same seed makes the same system on any machine.

Three pages show it, published at [hewabive.github.io/barycenter](https://hewabive.github.io/barycenter/):

- the generator, the start page: makes a system from a seed, lists every number of a body and shows the system on the drawn scale or the real one;
- the flight, `flight.html`: flies a ship through such a system on its real scale, and takes the same `?seed=`, `?star=` and `?age=`;
- the atlas, `atlas.html`: draws a sheet of bodies by mass and by distance from the star.

## Documentation

- [Aims](docs/aims.md)
- [Nature](docs/nature/index.md)
- [Sources](docs/sources.md)
- [Verification](docs/verify.md)
- [Architecture](docs/architecture.md)
- [Client](docs/client.md)
- [View](docs/view/index.md)
- [Game design](docs/design.md)
- [Rules for agents](AGENTS.md)

## Development

Requires Node.js 24 and pnpm 11.

    pnpm install

The checks of the generator, with what each takes and what misleads in [verification](docs/verify.md):

- `pnpm check`: every test but the sweeps, and the form of the documents; it passes before every commit.
- `pnpm gate`: the generator against reference bodies: measured planets, the Solar System and bodies at a threshold.
- `pnpm census`: counts over made systems, written into `docs/generated/`.
- `pnpm run docs`: the form of the documents that `AGENTS.md` asks for.

Serve the pages with live reload at `http://localhost:5183/`, the flight and the atlas beside it:

    pnpm dev

Let every body of made star systems pull on every other, and print how many systems lose a body and why; `--jobs` sets the processes and `--list` names every loss:

    pnpm stability --seed 1 --systems 100 --turns 10000

## The strategy game

The strategy game is frozen while the generator is built, and puts no condition on nature ([aims](docs/aims.md)). One player faces two bot rivals on a single planet, gives orders to regions, and the game works them out on the cells each region is made of ([game design](docs/design.md)).

Build the client once and start the server, then open `http://127.0.0.1:8787/strategy.html`, or run `pnpm dev` and open `http://localhost:5183/strategy.html`:

    pnpm build
    pnpm serve

Run one bot match and print its timeline, or a series with rotating seats and a summary per doctrine; `--set name=value,name=value` tries other constants:

    pnpm match --seed 1 --ticks 6000
    pnpm match --seed 1 --ticks 6000 --matches 12

## License

[MIT](LICENSE)
