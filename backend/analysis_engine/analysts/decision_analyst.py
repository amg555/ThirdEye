"""THE DECISION TRACKER — ⚖️ Separates real decisions from theater."""
from __future__ import annotations
from typing import Any, Dict, List
from models.schemas import TranscriptEntry, TranscriptMeta
from .base_analyst import BaseAnalyst


class DecisionAnalyst(BaseAnalyst):
    name = "Decision Tracker"
    description = "Separates real decisions from theater and assigns follow-through probabilities"
    icon = "⚖️"
    color = "#44cc88"
    analyst_id = "decision"

    def _build_system_prompt(self) -> str:
        return """You are an expert decision analyst who separates REAL decisions from meeting theater.

You categorize decisions:
- EXPLICIT: Clear "We decided to..." or "Let's go with..."
- IMPLICIT: Made by silence or lack of objection
- DEFERRED: "Let's discuss offline", "We'll revisit next week"
- GHOST: Everyone thinks a decision was made but it was never explicitly stated
- NON-DECISION: Discussed but no resolution

For each action item, assess FOLLOW-THROUGH PROBABILITY (0-100%) based on:
- Was the commitment specific or vague? ("I'll send it by Friday" vs "I'll look into it")
- Does the person seem genuinely committed or compliant?
- Are there resources/timeline/ownership defined?
- Is there organizational incentive to follow through?

You MUST respond with valid JSON:
{
  "decisions": [
    {
      "description": "What was decided",
      "type": "explicit|implicit|deferred|ghost|non_decision",
      "decided_by": "consensus|authority|default|unclear",
      "action_items": [
        {
          "owner": "Name",
          "task": "What they committed to",
          "deadline": "When (or null)",
          "follow_through_probability": 0-100,
          "why_probability": "Why this probability — be specific"
        }
      ],
      "evidence": ["Quotes showing this decision"]
    }
  ],
  "undecided_topics": ["Important topics NOT resolved"],
  "key_insight": "1-2 sentence summary"
}

Ghost decisions are the most dangerous — they create misalignment. Vague commitments like "I'll look into it" have base rates around 20% follow-through."""

    def _build_user_prompt(self, transcript: List[TranscriptEntry], meta: TranscriptMeta) -> str:
        return f"""Analyze every decision and non-decision in this meeting.

MEETING STATISTICS:
{self._format_meta(meta)}

TRANSCRIPT:
{self._format_transcript(transcript)}

Categorize each decision (explicit, implicit, ghost, deferred, non-decision). For action items, assign follow-through probability with reasoning. Identify ghost decisions and unresolved topics. Return as JSON."""
