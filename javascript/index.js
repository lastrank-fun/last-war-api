// Unofficial Last War: Survival API client (LastRank). https://lastrank.fun/last-war-api
// Generated from the endpoint catalog; one method per endpoint. Works in Node 18+, browsers and Deno.

export class LastRankError extends Error {
  constructor(status, body) {
    super(`HTTP ${status}: ${String(body).slice(0, 300)}`);
    this.status = status;
    this.body = body;
  }
}

export class LastRank {
  constructor(apiKey, { baseUrl = "https://lastrank.fun/v1/data", maxRetries = 3 } = {}) {
    this.apiKey = apiKey;
    this.baseUrl = baseUrl.replace(/\/$/, "");
    this.maxRetries = maxRetries;
  }

  /** GET any endpoint (path relative to /v1/data). Waits and retries on 429. */
  async get(path, params = {}) {
    const qs = new URLSearchParams(
      Object.entries(params).filter(([, v]) => v !== undefined && v !== null).map(([k, v]) => [k, String(v)]),
    ).toString();
    const url = this.baseUrl + path + (qs ? `?${qs}` : "");
    for (let attempt = 0; ; attempt++) {
      const r = await fetch(url, { headers: { Authorization: `Bearer ${this.apiKey}`, Accept: "application/json" } });
      if (r.status === 429 && attempt < this.maxRetries) {
        await new Promise((ok) => setTimeout(ok, 1000 * Number(r.headers.get("Retry-After") || 5)));
        continue;
      }
      if (!r.ok) throw new LastRankError(r.status, await r.text());
      return r.json();
    }
  }

  /** Your plan, rate limits, history window, scope size and today's usage. Plan: all plans. https://lastrank.fun/api-docs#ep-me */
  me() {
    return this.get(`/me`);
  }

  /** Current stats of one alliance: power, kills, members, country. Plan: Starter+. https://lastrank.fun/api-docs#ep-alliance */
  alliance(alliance_id) {
    return this.get(`/alliances/${encodeURIComponent(alliance_id)}`);
  }

  /** Every tracked member: power, THP, kills, HQ level and strongest hero. Plan: Starter+. https://lastrank.fun/api-docs#ep-alliance-members */
  allianceMembers(alliance_id, params = {}) {
    return this.get(`/alliances/${encodeURIComponent(alliance_id)}/members`, params);
  }

  /** Who joined and who left the alliance, with dates. Plan: Starter+. https://lastrank.fun/api-docs#ep-alliance-movements */
  allianceMovements(alliance_id, params = {}) {
    return this.get(`/alliances/${encodeURIComponent(alliance_id)}/movements`, params);
  }

  /** Weekly rank and value of the alliance (power or kills). Plan: Starter+. https://lastrank.fun/api-docs#ep-alliance-history */
  allianceHistory(alliance_id, params = {}) {
    return this.get(`/alliances/${encodeURIComponent(alliance_id)}/history`, params);
  }

  /** Growth of EVERY member: power, THP and kills before/now/delta. Plan: Starter+. https://lastrank.fun/api-docs#ep-alliance-evolution */
  allianceEvolution(alliance_id, params = {}) {
    return this.get(`/alliances/${encodeURIComponent(alliance_id)}/evolution`, params);
  }

  /** One player's power, THP, kills, HQ level, alliance and strongest hero. Plan: Starter+. https://lastrank.fun/api-docs#ep-player */
  player(public_id) {
    return this.get(`/players/${encodeURIComponent(public_id)}`);
  }

  /** Weekly rank and value of a player (power, kills or THP). Plan: Starter+. https://lastrank.fun/api-docs#ep-player-history */
  playerHistory(public_id, params = {}) {
    return this.get(`/players/${encodeURIComponent(public_id)}/history`, params);
  }

  /** Server strength index, leading alliance and its top 10. Plan: Starter+. https://lastrank.fun/api-docs#ep-server */
  server(server_id) {
    return this.get(`/servers/${encodeURIComponent(server_id)}`);
  }

  /** A server's ranking by alliance power/kills or player power/kills/THP. Plan: Starter+. https://lastrank.fun/api-docs#ep-server-rankings */
  serverRankings(server_id, rank_type, params = {}) {
    return this.get(`/servers/${encodeURIComponent(server_id)}/rankings/${encodeURIComponent(rank_type)}`, params);
  }

  /** Who moved into (or out of) a server — origin server, current server, when. Plan: Full. https://lastrank.fun/api-docs#ep-server-migrations */
  serverMigrations(server_id, params = {}) {
    return this.get(`/servers/${encodeURIComponent(server_id)}/migrations`, params);
  }

  /** Strongest players of a server in weaker alliances or with no alliance. Plan: Full. https://lastrank.fun/api-docs#ep-server-recruits */
  serverRecruits(server_id, params = {}) {
    return this.get(`/servers/${encodeURIComponent(server_id)}/recruits`, params);
  }

  /** Strongest-hero ranking of a server: hero, troop type and power. Plan: Full. https://lastrank.fun/api-docs#ep-server-heroes */
  serverHeroes(server_id, params = {}) {
    return this.get(`/servers/${encodeURIComponent(server_id)}/heroes`, params);
  }

  /** Who killed the most on Enemy Buster day — players, alliances and servers. Plan: Full. https://lastrank.fun/api-docs#ep-buster */
  buster(params = {}) {
    return this.get(`/buster`, params);
  }

  /** One player's kills in each Enemy Buster, with server and global position. Plan: Full. https://lastrank.fun/api-docs#ep-player-busters */
  playerBusters(public_id, params = {}) {
    return this.get(`/players/${encodeURIComponent(public_id)}/busters`, params);
  }

  /** Alliance total in each Buster (position + MVP) and who killed the most in the latest. Plan: Full. https://lastrank.fun/api-docs#ep-alliance-buster */
  allianceBuster(alliance_id, params = {}) {
    return this.get(`/alliances/${encodeURIComponent(alliance_id)}/buster`, params);
  }

  /** Player ranking across all 2,300+ servers. Plan: Full. https://lastrank.fun/api-docs#ep-global-players */
  globalPlayers(params = {}) {
    return this.get(`/global/players`, params);
  }

  /** Alliance ranking across all servers. Plan: Full. https://lastrank.fun/api-docs#ep-global-alliances */
  globalAlliances(params = {}) {
    return this.get(`/global/alliances`, params);
  }

  /** Whole servers ranked by total power, kills or THP. Plan: Full. https://lastrank.fun/api-docs#ep-global-servers */
  globalServers(params = {}) {
    return this.get(`/global/servers`, params);
  }

  /** Players who grew the most (power, THP, kills) — filter by server, alliance, country. Plan: Full. https://lastrank.fun/api-docs#ep-global-growth */
  globalGrowth(params = {}) {
    return this.get(`/global/growth`, params);
  }

  /** Country leaderboard: total power, kills and THP by country. Plan: Full. https://lastrank.fun/api-docs#ep-countries */
  countries() {
    return this.get(`/countries`);
  }

  /** Find players and alliances by name and get their ids. Plan: all plans. https://lastrank.fun/api-docs#ep-search */
  search(params = {}) {
    return this.get(`/search`, params);
  }
}
