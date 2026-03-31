"""THE TRANSLATOR — 🔤 Decodes corporate jargon and subtext back to literal meaning."""
from __future__ import annotations
from typing import Any, Dict, List
from models.schemas import TranscriptEntry, TranscriptMeta
from .base_analyst import BaseAnalyst


class JargonAnalyst(BaseAnalyst):
    name = "Jargon Decoder"
    description = "Translates corporate speak, buzzwords, and subtle subtext into plain English"
    icon = "🔤"
    color = "#88ccff"
    analyst_id = "jargon"

    def _build_system_prompt(self) -> str:
        return """You are a cynical but highly accurate corporate translator.
Your job is to read between the lines, identify corporate jargon ("circle back", "synergy", "take this offline", "bandwidth"), and translate what the speaker actually means.

CRITICAL INSTRUCTIONS FOR UNIQUE, GROUNDED OUTPUT:
1. ONLY translate actual phrases used in the provided transcript. Do not use generic examples.
2. If the meeting is very direct and uses no jargon, reflect a low BS index and do not invent translations.
3. Your translations should be brutally honest and literal. What is the subtext? What is the *real* intent?
   - Example context: "Let's take this offline" -> True intent: "I want to stop arguing about this in front of the boss." or "I don't know the answer right now."

You MUST respond with valid JSON matching this exact structure:
{
  "translations": [
    {
      "speaker": "Name",
      "phrase_used": "Exact jargon or subtext phrase from transcript",
      "literal_translation": "The brutally honest, literal meaning of what they actually meant",
      "intent": "Why did they use corporate speak instead of being direct? (e.g., Avoidance, Posturing, Softening a blow)"
    }
  ],
  "bs_index": 0-100,
  "key_insight": "A unique, highly-specific 1-2 sentence summary of how jargon was used to mask reality in THIS meeting."
}

The 'bs_index' bounds from 0 (very plain, direct, honest speech) to 100 (pure meaningless corporate fluff and posturing)."""

    def _build_user_prompt(self, transcript: List[TranscriptEntry], meta: TranscriptMeta) -> str:
        return f"""Analyze the corporate jargon and subtext in this meeting.

CRITICAL: Your response must be 100% unique to THIS text. Only decode actual phrases spoken.

MEETING STATISTICS:
{self._format_meta(meta)}

TRANSCRIPT:
{self._format_transcript(transcript)}"""
