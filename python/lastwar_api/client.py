"""LastRank API client. Generated from the endpoint catalog; one method per endpoint."""
from __future__ import annotations

import json
import time
import urllib.error
import urllib.parse
import urllib.request
from typing import Any

BASE_URL = "https://lastrank.fun/v1/data"


class LastRankError(Exception):
    """HTTP error from the API (status code + body)."""

    def __init__(self, status: int, body: str):
        super().__init__(f"HTTP {status}: {body[:300]}")
        self.status = status
        self.body = body


class LastRank:
    """Client for the unofficial Last War API by LastRank (https://lastrank.fun/last-war-api)."""

    def __init__(self, api_key: str, base_url: str = BASE_URL, timeout: float = 30, max_retries: int = 3):
        self.api_key = api_key
        self.base_url = base_url.rstrip("/")
        self.timeout = timeout
        self.max_retries = max_retries

    def get(self, path: str, params: dict[str, Any] | None = None) -> Any:
        """GET any endpoint (path relative to /v1/data). Waits and retries on 429."""
        q = {k: ("true" if v is True else "false" if v is False else v) for k, v in (params or {}).items() if v is not None}
        url = self.base_url + path + (("?" + urllib.parse.urlencode(q)) if q else "")
        req = urllib.request.Request(url, headers={
            "Authorization": f"Bearer {self.api_key}",
            "Accept": "application/json",
            "User-Agent": "lastwar-api-python/0.1",
        })
        for attempt in range(self.max_retries + 1):
            try:
                with urllib.request.urlopen(req, timeout=self.timeout) as r:
                    return json.loads(r.read().decode("utf-8"))
            except urllib.error.HTTPError as e:
                body = e.read().decode("utf-8", "replace")
                if e.code == 429 and attempt < self.max_retries:
                    time.sleep(float(e.headers.get("Retry-After") or 5))
                    continue
                raise LastRankError(e.code, body) from None
        raise LastRankError(429, "rate limited")

    def me(self):
        """Your plan, rate limits, history window, scope size and today's usage.

        Plan: all plans. Docs: https://lastrank.fun/api-docs#ep-me
        """
        return self.get(f"/me", {})

    def alliance(self, alliance_id):
        """Current stats of one alliance: power, kills, members, country.

        Plan: Starter+. Docs: https://lastrank.fun/api-docs#ep-alliance

        Args:
            alliance_id: Alliance id (32-char hex).
        """
        return self.get(f"/alliances/{alliance_id}", {})

    def alliance_members(self, alliance_id, *, limit=None):
        """Every tracked member: power, THP, kills, HQ level and strongest hero.

        Plan: Starter+. Docs: https://lastrank.fun/api-docs#ep-alliance-members

        Args:
            alliance_id: Alliance id.
            limit: Max rows (1–200, default 200).
        """
        return self.get(f"/alliances/{alliance_id}/members", {"limit": limit})

    def alliance_movements(self, alliance_id, *, limit=None):
        """Who joined and who left the alliance, with dates.

        Plan: Starter+. Docs: https://lastrank.fun/api-docs#ep-alliance-movements

        Args:
            alliance_id: Alliance id.
            limit: Max rows (1–500, default 100).
        """
        return self.get(f"/alliances/{alliance_id}/movements", {"limit": limit})

    def alliance_history(self, alliance_id, *, metric=None):
        """Weekly rank and value of the alliance (power or kills).

        Plan: Starter+. Docs: https://lastrank.fun/api-docs#ep-alliance-history

        Args:
            alliance_id: Alliance id.
            metric: power | kills (default power).
        """
        return self.get(f"/alliances/{alliance_id}/history", {"metric": metric})

    def alliance_evolution(self, alliance_id, *, weeks=None):
        """Growth of EVERY member: power, THP and kills before/now/delta.

        Plan: Starter+. Docs: https://lastrank.fun/api-docs#ep-alliance-evolution

        Args:
            alliance_id: Alliance id.
            weeks: Window in weeks (default 4; clamped to your plan: Starter 1, Pro 2, Full 4).
        """
        return self.get(f"/alliances/{alliance_id}/evolution", {"weeks": weeks})

    def player(self, public_id):
        """One player's power, THP, kills, HQ level, alliance and strongest hero.

        Plan: Starter+. Docs: https://lastrank.fun/api-docs#ep-player

        Args:
            public_id: Player public id.
        """
        return self.get(f"/players/{public_id}", {})

    def player_history(self, public_id, *, metric=None):
        """Weekly rank and value of a player (power, kills or THP).

        Plan: Starter+. Docs: https://lastrank.fun/api-docs#ep-player-history

        Args:
            public_id: Player public id.
            metric: power | kills | thp (default power).
        """
        return self.get(f"/players/{public_id}/history", {"metric": metric})

    def server(self, server_id):
        """Server strength index, leading alliance and its top 10.

        Plan: Starter+. Docs: https://lastrank.fun/api-docs#ep-server

        Args:
            server_id: Server number (e.g. 1203).
        """
        return self.get(f"/servers/{server_id}", {})

    def server_rankings(self, server_id, rank_type, *, limit=None):
        """A server's ranking by alliance power/kills or player power/kills/THP.

        Plan: Starter+. Docs: https://lastrank.fun/api-docs#ep-server-rankings

        Args:
            server_id: Server number.
            rank_type: 1=alliance kills, 2=alliance power, 3=player kills, 4=player power, 13=player THP.
            limit: Max rows (1–200, default 100).
        """
        return self.get(f"/servers/{server_id}/rankings/{rank_type}", {"limit": limit})

    def server_migrations(self, server_id, *, direction=None, limit=None):
        """Who moved into (or out of) a server — origin server, current server, when.

        Plan: Full. Docs: https://lastrank.fun/api-docs#ep-server-migrations

        Args:
            server_id: Server number.
            direction: arrived (default) | left.
            limit: 1–100 (default 50), sorted by power.
        """
        return self.get(f"/servers/{server_id}/migrations", {"direction": direction, "limit": limit})

    def server_recruits(self, server_id, *, alliance=None, skip_top=None, no_alliance=None, metric=None, limit=None):
        """Strongest players of a server in weaker alliances or with no alliance.

        Plan: Full. Docs: https://lastrank.fun/api-docs#ep-server-recruits

        Args:
            server_id: Server number.
            alliance: Your alliance tag (it and stronger alliances are left out).
            skip_top: Leave out the server's top N alliances (0–100).
            no_alliance: Include players without an alliance (default true).
            metric: power (default) | hero_power.
            limit: 1–100 (default 20).
        """
        return self.get(f"/servers/{server_id}/recruits", {"alliance": alliance, "skip_top": skip_top, "no_alliance": no_alliance, "metric": metric, "limit": limit})

    def server_heroes(self, server_id, *, type=None, limit=None):
        """Strongest-hero ranking of a server: hero, troop type and power.

        Plan: Full. Docs: https://lastrank.fun/api-docs#ep-server-heroes

        Args:
            server_id: Server number.
            type: tank | air | missile.
            limit: 1–100 (default 100).
        """
        return self.get(f"/servers/{server_id}/heroes", {"type": type, "limit": limit})

    def buster(self, *, date=None, server=None, servers=None, alliance=None, country=None, limit=None, offset=None):
        """Who killed the most on Enemy Buster day — players, alliances and servers.

        Plan: Full. Docs: https://lastrank.fun/api-docs#ep-buster

        Args:
            date: Saturday of the Buster (YYYY-MM-DD). Default: latest.
            server: Server or comma-separated list: 1203,1204.
            servers: Server range, e.g. 1061-1188.
            alliance: Alliance tag or comma-separated tags.
            country: ISO country code(s), e.g. US,BR.
            limit: 1–100 (default 50).
            offset: 0–5000 (pagination).
        """
        return self.get(f"/buster", {"date": date, "server": server, "servers": servers, "alliance": alliance, "country": country, "limit": limit, "offset": offset})

    def player_busters(self, public_id, *, n=None):
        """One player's kills in each Enemy Buster, with server and global position.

        Plan: Full. Docs: https://lastrank.fun/api-docs#ep-player-busters

        Args:
            public_id: Player public id.
            n: How many Busters (1–52, default 12).
        """
        return self.get(f"/players/{public_id}/busters", {"n": n})

    def alliance_buster(self, alliance_id, *, n=None):
        """Alliance total in each Buster (position + MVP) and who killed the most in the latest.

        Plan: Full. Docs: https://lastrank.fun/api-docs#ep-alliance-buster

        Args:
            alliance_id: Alliance id.
            n: How many Busters (1–52, default 12).
        """
        return self.get(f"/alliances/{alliance_id}/buster", {"n": n})

    def global_players(self, *, limit=None, offset=None, sort_by=None, sort_dir=None):
        """Player ranking across all 2,300+ servers.

        Plan: Full. Docs: https://lastrank.fun/api-docs#ep-global-players

        Args:
            limit: 1–500 (default 100).
            offset: 0–10000 (pagination).
            sort_by: power | kills | thp.
            sort_dir: asc | desc.
        """
        return self.get(f"/global/players", {"limit": limit, "offset": offset, "sort_by": sort_by, "sort_dir": sort_dir})

    def global_alliances(self, *, limit=None, offset=None, sort_by=None, sort_dir=None):
        """Alliance ranking across all servers.

        Plan: Full. Docs: https://lastrank.fun/api-docs#ep-global-alliances

        Args:
            limit: 1–500 (default 100).
            offset: 0–10000.
            sort_by: power | kills.
            sort_dir: asc | desc.
        """
        return self.get(f"/global/alliances", {"limit": limit, "offset": offset, "sort_by": sort_by, "sort_dir": sort_dir})

    def global_servers(self, *, limit=None, offset=None, sort_by=None, sort_dir=None):
        """Whole servers ranked by total power, kills or THP.

        Plan: Full. Docs: https://lastrank.fun/api-docs#ep-global-servers

        Args:
            limit: 1–500 (default 100).
            offset: 0–10000.
            sort_by: power | kills | thp.
            sort_dir: asc | desc.
        """
        return self.get(f"/global/servers", {"limit": limit, "offset": offset, "sort_by": sort_by, "sort_dir": sort_dir})

    def global_growth(self, *, weeks=None, top=None, sort_by=None, server=None, alliance=None, country=None):
        """Players who grew the most (power, THP, kills) — filter by server, alliance, country.

        Plan: Full. Docs: https://lastrank.fun/api-docs#ep-global-growth

        Args:
            weeks: 1, 2, 4 (default) or 12.
            top: 3–50 (default 10) per metric.
            sort_by: abs (biggest gain, default) | pct (biggest % gain).
            server: Server or comma-separated list: 1203,1204.
            alliance: Alliance tag or comma-separated tags.
            country: ISO country code(s), e.g. US,BR.
        """
        return self.get(f"/global/growth", {"weeks": weeks, "top": top, "sort_by": sort_by, "server": server, "alliance": alliance, "country": country})

    def countries(self):
        """Country leaderboard: total power, kills and THP by country.

        Plan: Full. Docs: https://lastrank.fun/api-docs#ep-countries
        """
        return self.get(f"/countries", {})

    def search(self, *, q=None, limit=None):
        """Find players and alliances by name and get their ids.

        Plan: all plans. Docs: https://lastrank.fun/api-docs#ep-search

        Args:
            q: Query (2–64 chars).
            limit: 1–50 (default 20).
        """
        return self.get(f"/search", {"q": q, "limit": limit})
