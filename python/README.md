# lastwar-api (Python)

Unofficial **Last War: Survival API** client by [LastRank](https://lastrank.fun/last-war-api?utm_source=pypi): 22 endpoints for players, alliances, servers and rankings. No dependencies.

```bash
pip install lastwar-api
```

```python
from lastwar_api import LastRank

lr = LastRank("lr_live_your_key")          # key: https://lastrank.fun/account/keys
print(lr.me())                             # plan, limits, usage
hit = next(r for r in lr.search(q="viking") if r["kind"] == "alliance")
for m in lr.alliance_members(hit["id"]):
    print(m["name"], m["power"], m["army_kill"])
```

Methods (one per endpoint): `me`, `alliance`, `alliance_members`, `alliance_movements`, `alliance_history`, `alliance_evolution`, `player`, `player_history`, `server`, `server_rankings`, `server_migrations`, `server_recruits`, `server_heroes`, `buster`, `player_busters`, `alliance_buster`, `global_players`, `global_alliances`, `global_servers`, `global_growth`, `countries`, `search`.
Any other path: `lr.get("/servers/123", {...})`. Rate limits (`429`) are retried automatically.

Docs: https://lastrank.fun/api-docs
