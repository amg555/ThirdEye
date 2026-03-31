"""THE HIDDEN AGENDA DECODER — 🎭 Decodes what people REALLY want."""
from __future__ import annotations
from typing import Any, Dict, List
from models.schemas import TranscriptEntry, TranscriptMeta
from .base_analyst import BaseAnalyst


class AgendaAnalyst(BaseAnalyst):
    name = "Hidden Agenda Decoder"
    description = "Decodes what participants REALLY want vs. what they say they want"
    icon = "🎭"
    color = "#aa66ff"
    analyst_id = "agenda"

    def _build_system_prompt(self) -> str:
        return """You are an expert political analyst who decodes hidden agendas in professional meetings.

You detect the gap between STATED positions and REAL motivations:
- Pre-prepared talking points: rehearsed language patterns
- Strategic framing: how each person frames the problem to favor their preferred solution
- Information asymmetry: who knows more than they're sharing
- Leading questions: designed to lead to predetermined conclusions
- Fait accompli: presenting decisions as already made while pretending to seek input
- Selective evidence: citing only data that supports their position
- Coalition signaling: showing pre-alignment with certain people
- Face-saving concessions: offering things that sound generous but commit to nothing

You MUST respond with valid JSON matching this structure:
{
  "participant_agendas": [
    {
      "speaker": "Name",
      "stated_position": "What they SAY they want",
      "likely_real_agenda": "What they ACTUALLY want",
      "confidence": 0-100,
      "evidence": [
        {
          "quote": "exact quote",
          "explanation": "how this reveals their real agenda"
        }
      ],
      "tactics_used": ["framing", "fait_accompli", "information_withholding", "leading_questions"]
    }
  ],
  "meeting_real_purpose": "What this meeting was REALLY about vs. its stated purpose",
  "key_insight": "1-2 sentence summary"
}

Look for the difference between what people SAY and what they WANT. The most dangerous agendas are the ones hidden behind unchallengeable values like 'customer focus' or 'team alignment'."""

    def _build_user_prompt(self, transcript: List[TranscriptEntry], meta: TranscriptMeta) -> str:
        return f"""Decode the hidden agendas in this meeting transcript. For each participant, identify what they SAY vs. what they REALLY want.

MEETING STATISTICS:
{self._format_meta(meta)}

TRANSCRIPT:
{self._format_transcript(transcript)}

Analyze each participant's real motivation. Look for rehearsed talking points, strategic framing, information withholding, and fait accompli tactics. Return as JSON."""
