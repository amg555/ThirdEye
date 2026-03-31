"""Orchestrates all 7 analysts in parallel with SSE streaming."""
from __future__ import annotations

import asyncio
import logging
from typing import Any, AsyncGenerator, Callable, Dict, List, Optional

from models.schemas import TranscriptEntry, TranscriptMeta
from services.llm_service import LLMService
from .analysts.power_analyst import PowerAnalyst
from .analysts.tension_analyst import TensionAnalyst
from .analysts.agenda_analyst import AgendaAnalyst
from .analysts.alliance_analyst import AllianceAnalyst
from .analysts.emotion_analyst import EmotionAnalyst
from .analysts.decision_analyst import DecisionAnalyst
from .analysts.prediction_analyst import PredictionAnalyst
from .analysts.deception_analyst import DeceptionAnalyst
from .analysts.jargon_analyst import JargonAnalyst

logger = logging.getLogger("thirdeye.orchestrator")

ANALYST_ORDER = ["power", "tension", "agenda", "alliance", "emotion", "decision", "deception", "jargon"]


async def analyze_meeting(
    transcript: List[TranscriptEntry],
    meta: TranscriptMeta,
    llm: LLMService,
    on_analyst_started: Optional[Callable[[str], Any]] = None,
    on_analyst_completed: Optional[Callable[[str, Dict], Any]] = None,
) -> Dict[str, Any]:
    """Run all 7 analysts. First 6 in parallel, then prediction with context.

    Args:
        transcript: parsed transcript entries
        meta: transcript metadata
        llm: configured LLM service
        on_analyst_started: callback(analyst_id) when an analyst begins
        on_analyst_completed: callback(analyst_id, result) when an analyst finishes

    Returns:
        Dict with keys for each analyst's results
    """
    # Set up all analysts
    analysts = {
        "power": PowerAnalyst(llm),
        "tension": TensionAnalyst(llm),
        "agenda": AgendaAnalyst(llm),
        "alliance": AllianceAnalyst(llm),
        "emotion": EmotionAnalyst(llm),
        "decision": DecisionAnalyst(llm),
        "deception": DeceptionAnalyst(llm),
        "jargon": JargonAnalyst(llm),
    }
    prediction = PredictionAnalyst(llm)

    results: Dict[str, Any] = {}

    # Run first 6 in parallel
    async def run_analyst(analyst_id: str):
        if on_analyst_started:
            await _safe_call(on_analyst_started, analyst_id)
        try:
            result = await analysts[analyst_id].analyze(transcript, meta)
            results[analyst_id] = result
            if on_analyst_completed:
                await _safe_call(on_analyst_completed, analyst_id, result)
        except Exception as e:
            logger.error("Analyst %s failed: %s", analyst_id, e)
            results[analyst_id] = _fallback_result(analyst_id, str(e))
            if on_analyst_completed:
                await _safe_call(on_analyst_completed, analyst_id, results[analyst_id])

    # Launch all 6 concurrently
    tasks = [run_analyst(aid) for aid in ANALYST_ORDER]
    await asyncio.gather(*tasks)

    # Now run prediction analyst with all other results as context
    if on_analyst_started:
        await _safe_call(on_analyst_started, "prediction")
    try:
        pred_result = await prediction.analyze_with_context(transcript, meta, results)
        results["prediction"] = pred_result
    except Exception as e:
        logger.error("Prediction analyst failed: %s", e)
        results["prediction"] = _fallback_result("prediction", str(e))
    if on_analyst_completed:
        await _safe_call(on_analyst_completed, "prediction", results["prediction"])

    return results


async def _safe_call(fn, *args):
    """Call a function, handling both sync and async."""
    result = fn(*args)
    if asyncio.iscoroutine(result):
        await result


def _fallback_result(analyst_id: str, error: str) -> Dict[str, Any]:
    """Return a minimal valid result when an analyst fails."""
    base = {"key_insight": f"Analysis failed: {error}"}
    if analyst_id == "power":
        return {**base, "hierarchy": [], "deference_map": {}}
    elif analyst_id == "tension":
        return {**base, "tensions": [], "overall_tension_level": 0}
    elif analyst_id == "agenda":
        return {**base, "participant_agendas": [], "meeting_real_purpose": "Unknown"}
    elif analyst_id == "alliance":
        return {**base, "relationships": [], "factions": [], "isolated_members": []}
    elif analyst_id == "emotion":
        return {**base, "speaker_emotions": {}, "emotional_turning_points": []}
    elif analyst_id == "decision":
        return {**base, "decisions": [], "undecided_topics": []}
    elif analyst_id == "deception":
        return {**base, "evasions": [], "overall_transparency_score": 0}
    elif analyst_id == "jargon":
        return {**base, "translations": [], "bs_index": 0}
    elif analyst_id == "prediction":
        return {**base, "predictions": []}
    return base
