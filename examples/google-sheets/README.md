# Last War data in Google Sheets

Pull your alliance's members, power, kills and joins/leaves into a Google Sheet with a formula, using the unofficial Last War API by [LastRank](https://lastrank.fun/last-war-api?utm_source=github&utm_medium=sheets).

1. Open your sheet → **Extensions → Apps Script**, paste [`LastRank.gs`](LastRank.gs) and save.
2. Reload the sheet. Open the **LastRank** menu → **Set API key** and paste your key from [lastrank.fun/account/keys](https://lastrank.fun/account/keys).
3. Use the formulas:

| Formula | Returns |
|---|---|
| `=LASTRANK_SEARCH("viking")` | Alliance and player ids by name |
| `=LASTRANK_MEMBERS("<alliance_id>")` | Name, power, THP, kills, alliance rank, HQ level |
| `=LASTRANK_MOVEMENTS("<alliance_id>")` | Who joined and who left, with dates |

The key is stored in the document's properties (not in a cell). Results are cached for 6 hours, since data is updated once a day.

No code at all? Subscribers can also download a CSV of their alliance from their LastRank account.
