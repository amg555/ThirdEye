"""Base class for all ThirdEye analysts."""
from __future__ import annotations

import logging
from abc import ABC, abstractmethod
from typing import Any, Dict, List

from models.schemas import TranscriptEntry, TranscriptMeta
from services.llm_service import LLMService

logger = logging.getLogger("thirdeye.analyst")


class BaseAnalyst(ABC):
    name: str = ""
    description: str = ""
    icon: str = ""
    color: str = ""
    analyst_id: str = ""

    def __init__(self, llm: LLMService):
        self.llm = llm

    async def analyze(
        self, transcript: List[TranscriptEntry], meta: TranscriptMeta
    ) -> Dict[str, Any]:
        """Run the analysis. Returns a dict matching the analyst's schema."""
        logger.info("🔍 %s starting analysis...", self.name)
        try:
            system_prompt = self._build_system_prompt()
            user_prompt = self._build_user_prompt(transcript, meta)
            result = await self.llm.generate_json(system_prompt, user_prompt, max_tokens=4096)
            logger.info("✅ %s complete.", self.name)
            return result
        except Exception as e:
            logger.error("❌ %s failed: %s", self.name, e)
            raise

    @abstractmethod
    def _build_system_prompt(self) -> str:
        """Return the system prompt for this analyst."""
        ...

    @abstractmethod
    def _build_user_prompt(
        self, transcript: List[TranscriptEntry], meta: TranscriptMeta
    ) -> str:
        """Return the user prompt for this analyst."""
        ...

    def _format_transcript(self, transcript: List[TranscriptEntry]) -> str:
        """Format transcript entries into a readable string for the LLM."""
        lines = []
        for e in transcript:
            lines.append(f"[Turn {e.sequence_number}] {e.speaker}: {e.text}")
        return "\n".join(lines)

    def _format_meta(self, meta: TranscriptMeta) -> str:
        """Format metadata as context for the LLM."""
        parts = [
            f"Total speakers: {meta.total_speakers}",
            f"Speakers: {', '.join(meta.speakers)}",
            f"Total turns: {meta.total_turns}",
            f"Total words: {meta.total_words}",
        ]
        for name, stats in meta.speaker_stats.items():
            parts.append(
                f"  {name}: {stats.total_words} words, {stats.total_turns} turns, "
                f"avg {stats.avg_turn_length} words/turn, "
                f"{stats.interruptions_made} interruptions made, "
                f"{stats.interruptions_received} interruptions received, "
                f"{stats.questions_asked} questions"
            )
        return "\n".join(parts)
