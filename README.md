# Last War API (unofficial) — players, alliances & servers data

**Last War: Survival has no official public API.** [LastRank](https://lastrank.fun/last-war-api?utm_source=github&utm_medium=readme) provides an **unofficial REST API** for Last War with **22 endpoints**: player power, alliance members, joins and leaves, server rankings, migrations, recruit candidates, strongest heroes, Buster Killer and global/country rankings, collected from the public in-game rankings every day.

This repository has **ready-to-use clients and examples**:

| Folder | What's inside |
|---|---|
| [`python/`](python) | `pip install lastwar-api`: Python client with one method per endpoint |
| [`javascript/`](javascript) | `npm install lastwar-api`: JavaScript/TypeScript client (Node 18+, browsers, Deno) |
| [`examples/google-sheets/`](examples/google-sheets) | Pull your alliance's members into Google Sheets with a formula |
| [`examples/discord-bot/`](examples/discord-bot) | A small Discord bot: `/members` and `/left` for your alliance |
| [`examples/python/`](examples/python) and [`examples/javascript/`](examples/javascript) | Short scripts (members, who left, recruit candidates) |

> Not affiliated with the game's developer. Data comes from public in-game rankings, updated once a day.

## Quick start

1. Get an API key at **[lastrank.fun/account/keys](https://lastrank.fun/account/keys?utm_source=github)** (plans start at US$9/month).
2. Call any endpoint with the key as a Bearer token:

```bash
curl "https://lastrank.fun/v1/data/search?q=viking" \
  -H "Authorization: Bearer lr_live_your_key"
```

```python
from lastwar_api import LastRank

lr = LastRank("lr_live_your_key")
hit = next(r for r in lr.search(q="viking") if r["kind"] == "alliance")
for m in lr.alliance_members(hit["id"]):
    print(m["name"], m["power"])
```

```js
import { LastRank } from "lastwar-api";

const lr = new LastRank("lr_live_your_key");
const members = await lr.allianceMembers("<alliance_id>");
console.table(members.map((m) => ({ name: m.name, power: m.power })));
```

## Endpoints (22 total, 11 on Full)

Full reference with every parameter and response: **[lastrank.fun/api-docs](https://lastrank.fun/api-docs?utm_source=github&utm_medium=readme)**.

**Account**

| Endpoint | Plan | What it returns |
|---|---|---|
| `GET /v1/data/me` | all plans | Your plan, rate limits, history window, scope size and today's usage. |

**Alliances**

| Endpoint | Plan | What it returns |
|---|---|---|
| `GET /v1/data/alliances/{alliance_id}` | Starter+ | Current stats of one alliance: power, kills, members, country. |
| `GET /v1/data/alliances/{alliance_id}/members` | Starter+ | Every tracked member: power, THP, kills, HQ level and strongest hero. |
| `GET /v1/data/alliances/{alliance_id}/movements` | Starter+ | Who joined and who left the alliance, with dates. |
| `GET /v1/data/alliances/{alliance_id}/history` | Starter+ | Weekly rank and value of the alliance (power or kills). |
| `GET /v1/data/alliances/{alliance_id}/evolution` | Starter+ | Growth of EVERY member: power, THP and kills before/now/delta. |

**Players**

| Endpoint | Plan | What it returns |
|---|---|---|
| `GET /v1/data/players/{public_id}` | Starter+ | One player's power, THP, kills, HQ level, alliance and strongest hero. |
| `GET /v1/data/players/{public_id}/history` | Starter+ | Weekly rank and value of a player (power, kills or THP). |

**Servers**

| Endpoint | Plan | What it returns |
|---|---|---|
| `GET /v1/data/servers/{server_id}` | Starter+ | Server strength index, leading alliance and its top 10. |
| `GET /v1/data/servers/{server_id}/rankings/{rank_type}` | Starter+ | A server's ranking by alliance power/kills or player power/kills/THP. |

**Server insights**

| Endpoint | Plan | What it returns |
|---|---|---|
| `GET /v1/data/servers/{server_id}/migrations` | Full | Who moved into (or out of) a server — origin server, current server, when. |
| `GET /v1/data/servers/{server_id}/recruits` | Full | Strongest players of a server in weaker alliances or with no alliance. |
| `GET /v1/data/servers/{server_id}/heroes` | Full | Strongest-hero ranking of a server: hero, troop type and power. |

**Buster Killer**

| Endpoint | Plan | What it returns |
|---|---|---|
| `GET /v1/data/buster` | Full | Who killed the most on Enemy Buster day — players, alliances and servers. |
| `GET /v1/data/players/{public_id}/busters` | Full | One player's kills in each Enemy Buster, with server and global position. |
| `GET /v1/data/alliances/{alliance_id}/buster` | Full | Alliance total in each Buster (position + MVP) and who killed the most in the latest. |

**Global**

| Endpoint | Plan | What it returns |
|---|---|---|
| `GET /v1/data/global/players` | Full | Player ranking across all 2,300+ servers. |
| `GET /v1/data/global/alliances` | Full | Alliance ranking across all servers. |
| `GET /v1/data/global/servers` | Full | Whole servers ranked by total power, kills or THP. |
| `GET /v1/data/global/growth` | Full | Players who grew the most (power, THP, kills) — filter by server, alliance, country. |
| `GET /v1/data/countries` | Full | Country leaderboard: total power, kills and THP by country. |

**Search**

| Endpoint | Plan | What it returns |
|---|---|---|
| `GET /v1/data/search` | all plans | Find players and alliances by name and get their ids. |

## Plans

| Plan | Price | Scope |
|---|---|---|
| Starter | US$9/month | 1 alliance (members, history, joins and leaves) + your servers' rankings |
| Pro | US$29/month | Up to 10 alliances |
| **Full** | **US$99/month** | Every alliance, player and server, global and country rankings, migrations, recruits, Buster Killer, **AI assistant in ChatGPT & Claude** and the **Discord bot** |

Compare plans: [lastrank.fun/pricing](https://lastrank.fun/pricing?tab=api&utm_source=github&utm_medium=readme). Cancel anytime.

## Ask in ChatGPT or Claude (no code)

On the Full plan you can connect LastRank to ChatGPT or Claude and ask in plain language: *"Who left my alliance this week and where did they go?"*, *"Who can I recruit on server 123?"*. See [lastrank.fun/mcp](https://lastrank.fun/mcp?utm_source=github).

## FAQ

**Is there an official Last War API?**
No. The game's developer doesn't publish a public API for player or alliance data. LastRank is an independent, unofficial API built on public in-game rankings it collects every day.

**Is the data real time?**
No. Rankings are collected once a day; values reflect the latest daily collection.

**Rate limits?**
They depend on your plan (per minute and per day). Over the limit returns `429` with a `Retry-After` header; the clients here wait and retry automatically.

**Do I need my game login?**
No. You only use an API key from your LastRank account.

## License

The code in this repository is MIT licensed. Use of the API is subject to the [LastRank terms](https://lastrank.fun/terms).
