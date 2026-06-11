# Tennis API

REST API for tennis player statistics, built with NestJS and TypeScript.

## Install & run locally

```bash
yarn install
yarn start:dev
```

The server starts at `http://localhost:3000`.

> Place your `headtohead.json` file in the `data/` directory before starting.

## Run tests

```bash
# Run once
yarn test

# Watch mode
yarn test:watch

# With coverage
yarn test:cov
```

## Endpoints

| Method | Path           | Description                                    |
| ------ | -------------- | ---------------------------------------------- |
| `GET`  | `/players`     | All players sorted by win ratio (best → worst) |
| `GET`  | `/players/:id` | Single player by id (404 if not found)         |
| `GET`  | `/stats`       | Best country, average BMI, median height       |
| `POST` | `/players`     | Create a new player (validated)                |

## Architecture

- **PlayersRepository** — owns the in-memory data store and loads `data/headtohead.json` at startup via `OnModuleInit`. No database.
- **PlayersService** — business logic (sorting, lookup, creation). Depends on `PlayersRepository`.
- **StatsService** — pure calculation functions (`calculateWinRatio`, `calculateBMI`, `calculateMedian`). Depends on `PlayersService` to get the player list.
- **Global `ValidationPipe`** — rejects malformed POST bodies using `class-validator` decorators on `CreatePlayerDto`.
- **Vitest** — chosen over Jest for faster cold-start and native ESM support with the SWC transformer.

## Deployed URL

[DEPLOYED URL](https://tennis-api-production-54e8.up.railway.app/)
