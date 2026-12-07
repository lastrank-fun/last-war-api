/**
 * Last War data in Google Sheets (LastRank API).
 *
 * Setup (once):
 *   1. In your sheet: Extensions → Apps Script, paste this file, save.
 *   2. Reload the sheet, open the "LastRank" menu → "Set API key" and paste your key
 *      (get one at https://lastrank.fun/account/keys).
 *
 * Then use the formulas in any cell:
 *   =LASTRANK_MEMBERS("<alliance_id>")     members of an alliance (name, power, THP, kills, rank, HQ)
 *   =LASTRANK_MOVEMENTS("<alliance_id>")   who joined and who left
 *   =LASTRANK_SEARCH("viking")             find alliance/player ids by name
 *
 * Data is updated once a day, so results are cached for 6 hours.
 */

const LASTRANK_BASE = "https://lastrank.fun/v1/data";

function onOpen() {
  SpreadsheetApp.getUi().createMenu("LastRank").addItem("Set API key", "lastrankSetKey").addToUi();
}

function lastrankSetKey() {
  const ui = SpreadsheetApp.getUi();
  const r = ui.prompt("LastRank API key", "Paste your key (lr_live_…):", ui.ButtonSet.OK_CANCEL);
  if (r.getSelectedButton() === ui.Button.OK) {
    PropertiesService.getDocumentProperties().setProperty("LASTRANK_KEY", r.getResponseText().trim());
    ui.alert("Saved. Formulas like =LASTRANK_MEMBERS(\"<alliance_id>\") now work.");
  }
}

function lastrankGet_(path) {
  const key = PropertiesService.getDocumentProperties().getProperty("LASTRANK_KEY");
  if (!key) throw new Error("Set your key first: menu LastRank → Set API key");
  const cache = CacheService.getDocumentCache();
  const hit = cache.get(path);
  if (hit) return JSON.parse(hit);
  const res = UrlFetchApp.fetch(LASTRANK_BASE + path, {
    headers: { Authorization: "Bearer " + key },
    muteHttpExceptions: true,
  });
  if (res.getResponseCode() !== 200) throw new Error("LastRank " + res.getResponseCode() + ": " + res.getContentText().slice(0, 200));
  const text = res.getContentText();
  if (text.length < 90000) cache.put(path, text, 6 * 3600);
  return JSON.parse(text);
}

/**
 * Members of an alliance.
 * @param {string} allianceId Alliance id (from LASTRANK_SEARCH or the LastRank site).
 * @return Table: name, power, hero power (THP), kills, alliance rank, HQ level.
 * @customfunction
 */
function LASTRANK_MEMBERS(allianceId) {
  const rows = lastrankGet_("/alliances/" + encodeURIComponent(allianceId) + "/members");
  return [["Name", "Power", "THP", "Kills", "Rank", "HQ"]].concat(
    rows.map((m) => [m.name, m.power, m.hero_power, m.army_kill, m.alliance_rank, m.base_level]),
  );
}

/**
 * Who joined and who left an alliance.
 * @param {string} allianceId Alliance id.
 * @return Table: date, name, joined/left.
 * @customfunction
 */
function LASTRANK_MOVEMENTS(allianceId) {
  const rows = lastrankGet_("/alliances/" + encodeURIComponent(allianceId) + "/movements");
  return [["Date", "Name", "Move"]].concat(rows.map((m) => [m.detected_at.slice(0, 10), m.name, m.kind]));
}

/**
 * Find alliances and players by name.
 * @param {string} query Name or tag.
 * @return Table: kind, id, tag, name, server.
 * @customfunction
 */
function LASTRANK_SEARCH(query) {
  const rows = lastrankGet_("/search?q=" + encodeURIComponent(query));
  return [["Kind", "Id", "Tag", "Name", "Server"]].concat(rows.map((r) => [r.kind, r.id, r.abbr, r.name, r.server_id]));
}
