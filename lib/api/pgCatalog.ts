import { gamesByPath } from "./catalogGames";

export const pgGames = gamesByPath.get("/slots/pgsoft") ?? [];
