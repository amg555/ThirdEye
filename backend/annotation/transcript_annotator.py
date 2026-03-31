"""Annotates the transcript with findings from all analysts."""
from __future__ import annotations

from typing import Any, Dict, List

from models.schemas import (
    Annotation,
    AnnotatedTranscriptEntry,
    TranscriptEntry,
)

# Analyst colors
ANALYST_COLORS = {
    "power": "#ffcc00",
    "tension": "#ff4444",
    "agenda": "#aa66ff",
    "alliance": "#4488ff",
    "emotion": "#ff66aa",
    "decision": "#44cc88",
    "prediction": "#cc8800",
}

ANALYST_NAMES = {
    "power": "Power Mapper",
    "tension": "Tension Detector",
    "agenda": "Hidden Agenda Decoder",
    "alliance": "Alliance Mapper",
    "emotion": "Emotional Radar",
    "decision": "Decision Tracker",
    "prediction": "Fortune Teller",
}


def annotate_transcript(
    entries: List[TranscriptEntry],
    analysis_results: Dict[str, Any],
) -> List[AnnotatedTranscriptEntry]:
    """Build annotated transcript entries from analyst results."""
    annotated = [
        AnnotatedTranscriptEntry(**e.model_dump(), annotations=[])
        for e in entries
    ]
    entry_map = {e.sequence_number: e for e in annotated}

    # Power annotations from hierarchy evidence
    power = analysis_results.get("power", {})
    for ranking in power.get("hierarchy", []):
        speaker = ranking.get("speaker", "")
        for evidence_text in ranking.get("evidence", [])[:2]:
            # Find entries by this speaker and add annotation
            for entry in annotated:
                if entry.speaker == speaker:
                    entry.annotations.append(Annotation(
                        analyst=ANALYST_NAMES["power"],
                        type="power_move",
                        color=ANALYST_COLORS["power"],
                        note=evidence_text,
                    ))
                    break

    # Tension annotations from evidence quotes
    tension = analysis_results.get("tension", {})
    for t in tension.get("tensions", []):
        for ev in t.get("evidence", []):
            turn = ev.get("turn_number")
            if turn is not None and turn in entry_map:
                entry_map[turn].annotations.append(Annotation(
                    analyst=ANALYST_NAMES["tension"],
                    type="tension",
                    color=ANALYST_COLORS["tension"],
                    note=ev.get("explanation", ""),
                    highlight_text=ev.get("quote"),
                ))

    # Agenda annotations
    agenda = analysis_results.get("agenda", {})
    for pa in agenda.get("participant_agendas", []):
        for ev in pa.get("evidence", []):
            highlight = ev.get("quote", "")
            for entry in annotated:
                if entry.speaker == pa.get("speaker", "") and highlight.lower() in entry.text.lower():
                    entry.annotations.append(Annotation(
                        analyst=ANALYST_NAMES["agenda"],
                        type="hidden_agenda",
                        color=ANALYST_COLORS["agenda"],
                        note=ev.get("explanation", ""),
                        highlight_text=highlight,
                    ))
                    break

    # Alliance annotations
    alliance = analysis_results.get("alliance", {})
    for rel in alliance.get("relationships", []):
        if rel.get("type") in ("allies", "rivals") and rel.get("evidence"):
            ev_text = rel["evidence"][0] if rel["evidence"] else ""
            for entry in annotated:
                if entry.speaker in (rel.get("person_a"), rel.get("person_b")):
                    entry.annotations.append(Annotation(
                        analyst=ANALYST_NAMES["alliance"],
                        type="alliance_signal",
                        color=ANALYST_COLORS["alliance"],
                        note=ev_text,
                    ))
                    break

    # Emotion annotations from turning points
    emotion = analysis_results.get("emotion", {})
    for tp in emotion.get("emotional_turning_points", []):
        turn = tp.get("turn_number")
        if turn is not None and turn in entry_map:
            entry_map[turn].annotations.append(Annotation(
                analyst=ANALYST_NAMES["emotion"],
                type="emotion_shift",
                color=ANALYST_COLORS["emotion"],
                note=f"{tp.get('from_emotion', '')} → {tp.get('to_emotion', '')}: {tp.get('cause', '')}",
            ))

    # Decision annotations
    decision = analysis_results.get("decision", {})
    for dec in decision.get("decisions", []):
        for ev_text in dec.get("evidence", [])[:1]:
            for entry in annotated:
                # Try to match evidence text to transcript entries
                if any(word in entry.text.lower() for word in ev_text.lower().split()[:5] if len(word) > 4):
                    entry.annotations.append(Annotation(
                        analyst=ANALYST_NAMES["decision"],
                        type="decision",
                        color=ANALYST_COLORS["decision"],
                        note=f"{dec.get('type', '')} decision: {dec.get('description', '')}",
                    ))
                    break

    return annotated
