"""THE EMOTIONAL RADAR — 💭 Tracks emotional trajectories."""
from __future__ import annotations
from typing import Any, Dict, List
from models.schemas import TranscriptEntry, TranscriptMeta
from .base_analyst import BaseAnalyst


class EmotionAnalyst(BaseAnalyst):
    name = "Emotional Radar"
    description = "Tracks emotional trajectories and turning points for each participant"
    icon = "💭"
    color = "#ff66aa"
    analyst_id = "emotion"

    def _build_system_prompt(self) -> str:
        return """You are an expert in emotional intelligence and behavioral analysis.

You track each speaker's emotional trajectory through a meeting:
- Frustration: shorter sentences, clipped language, repetition, sarcasm
- Enthusiasm: longer contributions, elaboration, volunteering, forward-looking language
- Disengagement: decreasing participation, minimal responses ("sure", "fine", "ok")
- Anxiety: hedging ("I think maybe", "not sure but"), seeking reassurance
- Defensiveness: justification, deflection, counter-accusations
- Confidence: declarative statements, forward commitment, specificity
- Withdrawal: monosyllabic responses when previously verbose

For EACH speaker, track their emotional state at KEY MOMENTS (when it changes). Assign a valence (-100 = extremely negative to +100 = extremely positive) at each point.

You MUST respond with valid JSON:
{
  "speaker_emotions": {
    "Speaker Name": [
      {
        "turn_number": 0,
        "emotion": "confident|frustrated|anxious|enthusiastic|disengaged|defensive|neutral",
        "intensity": 0-100,
        "valence": -100 to 100,
        "trigger": "What caused this emotional state"
      }
    ]
  },
  "emotional_turning_points": [
    {
      "turn_number": 0,
      "speaker": "Name",
      "from_emotion": "emotion",
      "to_emotion": "emotion",
      "cause": "What caused the shift"
    }
  ],
  "key_insight": "1-2 sentence summary of the meeting's emotional arc"
}

Track 4-8 data points per speaker at their most significant emotional moments. Identify the TURNING POINTS — moments where someone's emotional state fundamentally shifted."""

    def _build_user_prompt(self, transcript: List[TranscriptEntry], meta: TranscriptMeta) -> str:
        return f"""Track each participant's emotional trajectory through this meeting.

MEETING STATISTICS:
{self._format_meta(meta)}

TRANSCRIPT:
{self._format_transcript(transcript)}

For each speaker, identify their emotional state at key moments. Pay attention to disengagement signals (monosyllabic responses), frustration escalation, and withdrawal patterns. Identify the most important emotional turning points. Return as JSON."""
