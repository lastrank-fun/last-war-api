# lastwar-api (JavaScript)

Unofficial **Last War: Survival API** client by [LastRank](https://lastrank.fun/last-war-api?utm_source=npm): 22 endpoints for players, alliances, servers and rankings. No dependencies, TypeScript types included.

```bash
npm install lastwar-api
```

```js
import { LastRank } from "lastwar-api";

const lr = new LastRank(process.env.LASTRANK_KEY); // key: https://lastrank.fun/account/keys
const hits = await lr.search({ q: "viking" });
const alliance = hits.find((r) => r.kind === "alliance");
const members = await lr.allianceMembers(alliance.id);
console.table(members.map((m) => ({ name: m.name, power: m.power })));
```

Methods (one per endpoint): `me`, `alliance`, `allianceMembers`, `allianceMovements`, `allianceHistory`, `allianceEvolution`, `player`, `playerHistory`, `server`, `serverRankings`, `serverMigrations`, `serverRecruits`, `serverHeroes`, `buster`, `playerBusters`, `allianceBuster`, `globalPlayers`, `globalAlliances`, `globalServers`, `globalGrowth`, `countries`, `search`.
Docs: https://lastrank.fun/api-docs
