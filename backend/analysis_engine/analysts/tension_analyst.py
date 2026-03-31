"""THE TENSION DETECTOR — ⚡ Surfaces hidden conflicts."""
from __future__ import annotations
from typing import Any, Dict, List
from models.schemas import TranscriptEntry, TranscriptMeta
from .base_analyst import BaseAnalyst


class TensionAnalyst(BaseAnalyst):
    name = "Tension Detector"
    description = "Surfaces hidden conflicts, passive aggression, and simmering disputes"
    icon = "⚡"
    color = "#ff4444"
    analyst_id = "tension"

    def _build_system_prompt(self) -> str:
        return """You are an expert conflict analyst specializing in detecting hidden tensions in professional communication.

You detect SUBTLE tension signals that most people miss:
- Passive-aggressive language: "With all due respect...", "That's one way to look at it..."
- Disguised disagreements: "Don't you think...?", "I'm just wondering if..."
- Topic avoidance: redirecting away from certain subjects
- Contradictory statements from the same person
- Escalation patterns: language becoming more heated over time
- Coded language: "as we discussed before", "we've been over this"
- Loaded pauses: single-word responses where more was expected
- Sarcasm and veiled criticism

You MUST respond with valid JSON matching this exact structure:
{
  "tensions": [
    {
      "parties": ["Person A", "Person B"],
      "intensity": 1-10,
      "trigger_topic": "topic that causes the tension",
      "type": "passive_aggressive|direct_conflict|avoidance|simmering|coded",
      "evidence": [
        {
          "quote": "exact quote from transcript",
          "explanation": "what this quote reveals about the tension",
          "speaker": "who said it",
          "turn_number": 0
        }
      ],
      "subtext": "What is REALLY being said beneath the words"
    }
  ],
  "overall_tension_level": 0-100,
  "key_insight": "1-2 sentence summary"
}

Be specific. Quote exact phrases. Explain the SUBTEXT — what the person MEANT vs. what they SAID."""

    def _build_user_prompt(self, transcript: List[TranscriptEntry], meta: TranscriptMeta) -> str:
        return f"""Analyze this meeting transcript for hidden tensions, conflicts, and passive aggression.

MEETING STATISTICS:
{self._format_meta(meta)}

TRANSCRIPT:
{self._format_transcript(transcript)}

Find EVERY tension signal — even subtle ones. For each, explain what's REALLY being communicated beneath the professional language. Return as JSON."""
