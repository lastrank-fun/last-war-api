"""Who joined and who left an alliance recently.

    LASTRANK_KEY=lr_live_... python who_left.py <alliance_id>
"""
import os
import sys

from lastwar_api import LastRank

lr = LastRank(os.environ["LASTRANK_KEY"])
moves = lr.alliance_movements(sys.argv[1])
for kind in ("left", "joined"):
    rows = [m for m in moves if m["kind"] == kind]
    print(f"\n{kind.upper()} ({len(rows)})")
    for m in rows:
        print(f"  {m['detected_at'][:10]}  {m['name']}")
