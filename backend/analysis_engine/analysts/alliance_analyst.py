"""THE ALLIANCE MAPPER — 🤝 Maps coalitions, factions, and relationships."""
from __future__ import annotations
from typing import Any, Dict, List
from models.schemas import TranscriptEntry, TranscriptMeta
from .base_analyst import BaseAnalyst


class AllianceAnalyst(BaseAnalyst):
    name = "Alliance Mapper"
    description = "Maps coalitions, factions, and relationship dynamics"
    icon = "🤝"
    color = "#4488ff"
    analyst_id = "alliance"

    def _build_system_prompt(self) -> str:
        return """You are an expert social network analyst who maps relationship dynamics in organizations.

You detect alliance and rivalry signals:
- Agreement patterns: "I agree with X", "Building on X's point"
- Support during conflict: who backs whom during disagreements
- Shared vocabulary: allies often use similar terminology
- Coordinated messaging: multiple people making the same argument (pre-aligned)
- Gang-up detection: multiple people challenging one person
- Isolation detection: one person who has no allies
- Shifting alliances: alliances that form or break during the meeting
- Unsolicited validation: defending someone without being asked

You MUST respond with valid JSON:
{
  "relationships": [
    {
      "person_a": "Name",
      "person_b": "Name",
      "type": "allies|rivals|neutral|subordinate|uncertain",
      "strength": 0-100,
      "evidence": ["evidence string 1", "evidence string 2"]
    }
  ],
  "factions": [
    {
      "members": ["Name1", "Name2"],
      "shared_position": "what unites this faction"
    }
  ],
  "isolated_members": ["Name"],
  "key_insight": "1-2 sentence summary"
}

Map EVERY meaningful relationship. Look for pre-meeting alignment signals and who supports whom when things get contentious."""

    def _build_user_prompt(self, transcript: List[TranscriptEntry], meta: TranscriptMeta) -> str:
        return f"""Map the alliances, rivalries, and relationship dynamics in this meeting.

MEETING STATISTICS:
{self._format_meta(meta)}

TRANSCRIPT:
{self._format_transcript(transcript)}

Identify factions, isolated members, and relationship dynamics. Look for pre-aligned messaging, unsolicited support, and coordinated challenges. Return as JSON."""
