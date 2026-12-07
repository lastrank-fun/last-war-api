// Print every member of an alliance.
//   npm install lastwar-api
//   LASTRANK_KEY=lr_live_... node alliance_members.mjs "alliance name or tag"
import { LastRank } from "lastwar-api";

const lr = new LastRank(process.env.LASTRANK_KEY);
const hits = await lr.search({ q: process.argv[2] ?? "viking" });
const alliance = hits.find((r) => r.kind === "alliance");
const members = await lr.allianceMembers(alliance.id);
console.log(`[${alliance.abbr}] ${alliance.name} (server ${alliance.server_id})`);
console.table(members.map((m) => ({ name: m.name, power: m.power, kills: m.army_kill, rank: m.alliance_rank })));
