"""Unofficial Last War: Survival API client (LastRank).

    from lastwar_api import LastRank
    lr = LastRank("lr_live_your_key")
    lr.alliance_members("<alliance_id>")

Get a key at https://lastrank.fun/account/keys. Docs: https://lastrank.fun/api-docs
"""
from .client import LastRank, LastRankError

__all__ = ["LastRank", "LastRankError"]
__version__ = "0.1.0"
