export declare class LastRankError extends Error {
  status: number;
  body: string;
}

export declare class LastRank {
  constructor(apiKey: string, opts?: { baseUrl?: string; maxRetries?: number });
  get(path: string, params?: Record<string, string | number | boolean>): Promise<any>;
  /** Your plan, rate limits, history window, scope size and today's usage. */
  me(): Promise<any>;
  /** Current stats of one alliance: power, kills, members, country. */
  alliance(alliance_id: string | number): Promise<any>;
  /** Every tracked member: power, THP, kills, HQ level and strongest hero. */
  allianceMembers(alliance_id: string | number, params?: { limit?: string | number | boolean }): Promise<any>;
  /** Who joined and who left the alliance, with dates. */
  allianceMovements(alliance_id: string | number, params?: { limit?: string | number | boolean }): Promise<any>;
  /** Weekly rank and value of the alliance (power or kills). */
  allianceHistory(alliance_id: string | number, params?: { metric?: string | number | boolean }): Promise<any>;
  /** Growth of EVERY member: power, THP and kills before/now/delta. */
  allianceEvolution(alliance_id: string | number, params?: { weeks?: string | number | boolean }): Promise<any>;
  /** One player's power, THP, kills, HQ level, alliance and strongest hero. */
  player(public_id: string | number): Promise<any>;
  /** Weekly rank and value of a player (power, kills or THP). */
  playerHistory(public_id: string | number, params?: { metric?: string | number | boolean }): Promise<any>;
  /** Server strength index, leading alliance and its top 10. */
  server(server_id: string | number): Promise<any>;
  /** A server's ranking by alliance power/kills or player power/kills/THP. */
  serverRankings(server_id: string | number, rank_type: string | number, params?: { limit?: string | number | boolean }): Promise<any>;
  /** Who moved into (or out of) a server — origin server, current server, when. */
  serverMigrations(server_id: string | number, params?: { direction?: string | number | boolean; limit?: string | number | boolean }): Promise<any>;
  /** Strongest players of a server in weaker alliances or with no alliance. */
  serverRecruits(server_id: string | number, params?: { alliance?: string | number | boolean; skip_top?: string | number | boolean; no_alliance?: string | number | boolean; metric?: string | number | boolean; limit?: string | number | boolean }): Promise<any>;
  /** Strongest-hero ranking of a server: hero, troop type and power. */
  serverHeroes(server_id: string | number, params?: { type?: string | number | boolean; limit?: string | number | boolean }): Promise<any>;
  /** Who killed the most on Enemy Buster day — players, alliances and servers. */
  buster(params?: { date?: string | number | boolean; server?: string | number | boolean; servers?: string | number | boolean; alliance?: string | number | boolean; country?: string | number | boolean; limit?: string | number | boolean; offset?: string | number | boolean }): Promise<any>;
  /** One player's kills in each Enemy Buster, with server and global position. */
  playerBusters(public_id: string | number, params?: { n?: string | number | boolean }): Promise<any>;
  /** Alliance total in each Buster (position + MVP) and who killed the most in the latest. */
  allianceBuster(alliance_id: string | number, params?: { n?: string | number | boolean }): Promise<any>;
  /** Player ranking across all 2,300+ servers. */
  globalPlayers(params?: { limit?: string | number | boolean; offset?: string | number | boolean; sort_by?: string | number | boolean; sort_dir?: string | number | boolean }): Promise<any>;
  /** Alliance ranking across all servers. */
  globalAlliances(params?: { limit?: string | number | boolean; offset?: string | number | boolean; sort_by?: string | number | boolean; sort_dir?: string | number | boolean }): Promise<any>;
  /** Whole servers ranked by total power, kills or THP. */
  globalServers(params?: { limit?: string | number | boolean; offset?: string | number | boolean; sort_by?: string | number | boolean; sort_dir?: string | number | boolean }): Promise<any>;
  /** Players who grew the most (power, THP, kills) — filter by server, alliance, country. */
  globalGrowth(params?: { weeks?: string | number | boolean; top?: string | number | boolean; sort_by?: string | number | boolean; server?: string | number | boolean; alliance?: string | number | boolean; country?: string | number | boolean }): Promise<any>;
  /** Country leaderboard: total power, kills and THP by country. */
  countries(): Promise<any>;
  /** Find players and alliances by name and get their ids. */
  search(params?: { q?: string | number | boolean; limit?: string | number | boolean }): Promise<any>;
}
