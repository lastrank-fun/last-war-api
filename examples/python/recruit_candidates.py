"""Strongest players of a server who are in weaker alliances or in no alliance (Full plan).

    LASTRANK_KEY=lr_live_... python recruit_candidates.py <server_id> [your_alliance_tag]
"""
import os
import sys

from lastwar_api import LastRank

lr = LastRank(os.environ["LASTRANK_KEY"])
server = int(sys.argv[1])
tag = sys.argv[2] if len(sys.argv) > 2 else None
res = lr.server_recruits(server, alliance=tag, limit=20)
for r in res["rows"]:
    print(r)
