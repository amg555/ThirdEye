"""THE POWER MAPPER — 👑 Reveals who holds real authority."""
from __future__ import annotations
from typing import Any, Dict, List
from models.schemas import TranscriptEntry, TranscriptMeta
from .base_analyst import BaseAnalyst


class PowerAnalyst(BaseAnalyst):
    name = "Power Mapper"
    description = "Reveals who holds real authority vs. perceived authority"
    icon = "👑"
    color = "#ffcc00"
    analyst_id = "power"

    def _build_system_prompt(self) -> str:
        return """You are an expert organizational psychologist analyzing power dynamics in meeting transcripts.

You detect SUBTLE power signals — not just who talks the most, but WHO CONTROLS THE CONVERSATION:
- Directive language: "We need to...", "Let's...", "I want..."
- Deferential language: "I agree with X", "As X mentioned"
- Gate-keeping: "Let's move on", "We don't need to discuss that", "Let's take that offline"
- Final word patterns: who makes closing statements on topics
- Idea adoption: whose ideas get discussed vs. ignored
- Interruption patterns: who interrupts whom, and who gets interrupted
- First/last speaker: who opens and closes the meeting
- Response rate: how often others engage with their points

You MUST respond with valid JSON matching this exact structure:
{
  "hierarchy": [
    {
      "speaker": "Name",
      "power_score": 0-100,
      "role_detected": "Decision Maker|Influencer|Contributor|Observer|Gatekeeper",
      "evidence": ["evidence string 1", "evidence string 2"],
      "talk_time_ratio": 0.0-1.0,
      "interruption_ratio": 0.0+
    }
  ],
  "deference_map": {"Person A": ["Person B they defer to"]},
  "key_insight": "1-2 sentence summary of power dynamics"
}

Order the hierarchy from most to least powerful. Be specific with evidence — cite actual phrases and behaviors from the transcript."""

    def _build_user_prompt(self, transcript: List[TranscriptEntry], meta: TranscriptMeta) -> str:
        return f"""Analyze the power dynamics in this meeting transcript.

MEETING STATISTICS:
{self._format_meta(meta)}

TRANSCRIPT:
{self._format_transcript(transcript)}

Identify who holds REAL power (not just formal authority), who defers to whom, and explain WHY with specific evidence from the transcript. Return your analysis as JSON."""
