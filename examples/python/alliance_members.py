"""Print every member of an alliance, strongest first.

    pip install lastwar-api
    LASTRANK_KEY=lr_live_... python alliance_members.py "alliance name or tag"
"""
import os
import sys

from lastwar_api import LastRank

lr = LastRank(os.environ["LASTRANK_KEY"])
query = sys.argv[1] if len(sys.argv) > 1 else "viking"
hit = next(r for r in lr.search(q=query) if r["kind"] == "alliance")
print(f"[{hit['abbr']}] {hit['name']} (server {hit['server_id']})")

members = sorted(lr.alliance_members(hit["id"]), key=lambda m: m["power"] or 0, reverse=True)
for i, m in enumerate(members, 1):
    print(f"{i:>3}. {m['name']:<24} power {m['power'] or 0:>14,}  kills {m['army_kill'] or 0:>12,}")
