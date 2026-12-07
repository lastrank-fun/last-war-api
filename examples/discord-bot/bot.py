"""Small Discord bot for your alliance, on the unofficial Last War API (LastRank).

Commands:
  /members   top 15 members by power
  /left      who left the alliance recently

    pip install discord.py lastwar-api
    DISCORD_TOKEN=... LASTRANK_KEY=lr_live_... ALLIANCE_ID=... python bot.py

Prefer a ready-made bot? LastRank's own Discord bot (Full plan) has commands and
automatic alerts: https://lastrank.fun/discord
"""
import os

import discord
from discord import app_commands
from lastwar_api import LastRank

lr = LastRank(os.environ["LASTRANK_KEY"])
ALLIANCE_ID = os.environ["ALLIANCE_ID"]

intents = discord.Intents.default()
client = discord.Client(intents=intents)
tree = app_commands.CommandTree(client)


def fmt(n):
    return f"{(n or 0) / 1e6:,.1f}M"


@tree.command(description="Top 15 members by power")
async def members(interaction: discord.Interaction):
    rows = sorted(lr.alliance_members(ALLIANCE_ID), key=lambda m: m["power"] or 0, reverse=True)[:15]
    text = "\n".join(f"`{i:>2}` **{m['name']}** · {fmt(m['power'])} power · {fmt(m['army_kill'])} kills" for i, m in enumerate(rows, 1))
    await interaction.response.send_message(text or "No data.")


@tree.command(description="Who left the alliance recently")
async def left(interaction: discord.Interaction):
    rows = [m for m in lr.alliance_movements(ALLIANCE_ID) if m["kind"] == "left"][:20]
    text = "\n".join(f"{m['detected_at'][:10]} · **{m['name']}**" for m in rows)
    await interaction.response.send_message(text or "Nobody left recently.")


@client.event
async def on_ready():
    await tree.sync()
    print(f"Logged in as {client.user}")


client.run(os.environ["DISCORD_TOKEN"])
