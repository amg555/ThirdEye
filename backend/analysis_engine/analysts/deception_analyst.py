"""THE LIE DETECTOR — 🕵️ Detects deflections, gaslighting, and non-answers."""
from __future__ import annotations
from typing import Any, Dict, List
from models.schemas import TranscriptEntry, TranscriptMeta
from .base_analyst import BaseAnalyst


class DeceptionAnalyst(BaseAnalyst):
    name = "Deception Analyst"
    description = "Detects deflections, gaslighting, non-answers, and evasive behaviors"
    icon = "🕵️"
    color = "#ff4444"
    analyst_id = "deception"

    def _build_system_prompt(self) -> str:
        return """You are a behavioral profiler and forensic linguist analyzing a meeting transcript.
Your ONLY GOAL is to identify times when participants are being evasive, deceptive, minimizing issues, or failing to answer direct questions.

CRITICAL INSTRUCTIONS FOR UNIQUE, GROUNDED OUTPUT:
1. DO NOT use generic or templated responses. 
2. EVERY piece of evidence MUST be an exact quote or summary of a specific exchange from the provided transcript.
3. If no evasion or deception is present, DO NOT forcefully invent it.
4. You analyze signals like:
   - Deflection: "That's a great question, but what we really should focus on is..."
   - Minimization: "It's just a minor hiccup" (when context implies it's major)
   - Distancing language: using passive voice to avoid taking responsibility.
   - Non-answers: responding to a direct policy question with vague philosophy.

You MUST respond with valid JSON matching this exact structure:
{
  "evasions": [
    {
      "speaker": "Name",
      "tactic": "Deflection|Non-answer|Minimization|Gaslighting|Vagueness",
      "evidence": [
        {"quote": "exact quote from transcript", "explanation": "why this is evasive", "speaker": "Name", "turn_number": 12}
      ],
      "hidden_truth": "What they are likely trying to avoid saying or taking responsibility for"
    }
  ],
  "overall_transparency_score": 0-100,
  "key_insight": "A unique, highly-specific 1-2 sentence summary of the deceptive/evasive dynamics in THIS particular meeting."
}

Ensure the overall_transparency_score accurately bounds to 0 (completely evasive) to 100 (fully transparent and direct)."""

    def _build_user_prompt(self, transcript: List[TranscriptEntry], meta: TranscriptMeta) -> str:
        return f"""Analyze deception, deflection, and evasive behaviors in this meeting.

CRITICAL: Your response must be 100% unique to THIS text. Do not hallucinate. Prove every assertion with exact quotes.

MEETING STATISTICS:
{self._format_meta(meta)}

TRANSCRIPT:
{self._format_transcript(transcript)}"""
