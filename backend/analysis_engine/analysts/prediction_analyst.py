"""THE FORTUNE TELLER — 🔮 Predicts what happens next."""
from __future__ import annotations
import json
from typing import Any, Dict, List
from models.schemas import TranscriptEntry, TranscriptMeta
from .base_analyst import BaseAnalyst


class PredictionAnalyst(BaseAnalyst):
    name = "Fortune Teller"
    description = "Predicts what will happen next based on all observed dynamics"
    icon = "🔮"
    color = "#cc8800"
    analyst_id = "prediction"

    async def analyze_with_context(
        self,
        transcript: List[TranscriptEntry],
        meta: TranscriptMeta,
        other_analyses: Dict[str, Any],
    ) -> Dict[str, Any]:
        """Run prediction analysis using other analysts' results as context."""
        system_prompt = self._build_system_prompt()
        user_prompt = self._build_user_prompt_with_context(transcript, meta, other_analyses)
        return await self.llm.generate_json(system_prompt, user_prompt, max_tokens=4096)

    def _build_system_prompt(self) -> str:
        return """You are an expert organizational futurist who makes specific, falsifiable predictions based on behavioral signals.

Given a meeting analysis from 6 other analysts (power dynamics, tensions, hidden agendas, alliances, emotions, decisions), you predict what will happen NEXT.

PREDICTION TYPES:
- Relationship: "X and Y's tension will escalate into open conflict"
- Career: "X shows pre-departure signals — may leave within N months"
- Project: "This project will be delayed because [unresolved issue]"
- Political: "X is building a coalition to challenge Y's authority"
- Action: "X will NOT follow through because [evidence]"

You MUST respond with valid JSON:
{
  "predictions": [
    {
      "description": "Specific prediction",
      "probability": 0-100,
      "timeframe": "this week|this month|this quarter",
      "category": "relationship|career|project|political|action",
      "reasoning": "Evidence-based reasoning",
      "warning_level": "info|watch|warning|critical"
    }
  ],
  "key_insight": "The single most important prediction and why it matters"
}

Make 5-8 predictions. Be SPECIFIC and BOLD. Assign warning levels based on organizational impact. Link predictions to specific evidence from the analyses."""

    def _build_user_prompt(self, transcript: List[TranscriptEntry], meta: TranscriptMeta) -> str:
        return f"""Based on this meeting, predict what happens next.

MEETING STATISTICS:
{self._format_meta(meta)}

TRANSCRIPT:
{self._format_transcript(transcript)}

Make 5-8 specific, evidence-based predictions about what will happen as a result of this meeting. Return as JSON."""

    def _build_user_prompt_with_context(
        self,
        transcript: List[TranscriptEntry],
        meta: TranscriptMeta,
        other_analyses: Dict[str, Any],
    ) -> str:
        context_parts = []
        for analyst_name, result in other_analyses.items():
            if isinstance(result, dict) and "key_insight" in result:
                context_parts.append(f"== {analyst_name.upper()} ANALYSIS ==\nKey Insight: {result['key_insight']}")

        context = "\n\n".join(context_parts)

        return f"""Based on this meeting AND the analyses from 6 other intelligence analysts, predict what happens next.

MEETING STATISTICS:
{self._format_meta(meta)}

TRANSCRIPT:
{self._format_transcript(transcript)}

OTHER ANALYSTS' FINDINGS:
{context}

Make 5-8 specific predictions. Connect your predictions to the evidence from the other analysts. Focus on career risks, project failures, political shifts, and relationship escalation. Return as JSON."""
