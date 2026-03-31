"""Assembles the full MeetingIntelligenceReport from all analyst outputs."""
from __future__ import annotations

import json
import uuid
from datetime import datetime, timezone
from typing import Any, Dict, List

from models.schemas import (
    ActionItem,
    AnnotatedTranscriptEntry,
    MeetingIntelligenceReport,
    ParticipantProfile,
    TopInsight,
    TranscriptEntry,
    TranscriptMeta,
)
from annotation.transcript_annotator import annotate_transcript


def _snake_to_camel(data: Any) -> Any:
    """Recursively convert snake_case keys to camelCase for frontend compatibility."""
    if isinstance(data, dict):
        new = {}
        for k, v in data.items():
            parts = k.split("_")
            camel = parts[0] + "".join(w.capitalize() for w in parts[1:])
            new[camel] = _snake_to_camel(v)
        return new
    if isinstance(data, list):
        return [_snake_to_camel(i) for i in data]
    return data


def assemble_report(
    meeting_id: str,
    transcript: List[TranscriptEntry],
    meta: TranscriptMeta,
    analysis_results: Dict[str, Any],
) -> Dict[str, Any]:
    """Assemble the full report from analyst outputs."""

    # Annotate transcript
    annotated = annotate_transcript(transcript, analysis_results)

    # Build participant profiles
    profiles = _build_profiles(meta, analysis_results)

    # Build top insights
    top_insights = _build_top_insights(analysis_results)

    # Build executive summary
    exec_summary = _build_executive_summary(meta, analysis_results)

    # Assemble full report dict
    report = {
        "meeting_id": meeting_id,
        "created_at": datetime.now(timezone.utc).isoformat(),
        "transcript_meta": meta.model_dump(),
        "executive_summary": exec_summary,
        "top_insights": [i.model_dump() for i in top_insights],
        "power_analysis": _normalize_analysis(analysis_results.get("power", {}), "power"),
        "tension_analysis": _normalize_analysis(analysis_results.get("tension", {}), "tension"),
        "agenda_analysis": _normalize_analysis(analysis_results.get("agenda", {}), "agenda"),
        "alliance_analysis": _normalize_analysis(analysis_results.get("alliance", {}), "alliance"),
        "emotion_analysis": _normalize_analysis(analysis_results.get("emotion", {}), "emotion"),
        "decision_analysis": _normalize_analysis(analysis_results.get("decision", {}), "decision"),
        "prediction_analysis": _normalize_analysis(analysis_results.get("prediction", {}), "prediction"),
        "deception_analysis": _normalize_analysis(analysis_results.get("deception", {}), "deception"),
        "jargon_analysis": _normalize_analysis(analysis_results.get("jargon", {}), "jargon"),
        "annotated_transcript": [e.model_dump() for e in annotated],
        "participant_profiles": [p.model_dump() for p in profiles],
    }

    # Convert to camelCase for frontend
    return _snake_to_camel(report)


def _normalize_analysis(data: Dict[str, Any], analyst_id: str) -> Dict[str, Any]:
    """Ensure all expected keys exist in analyst data."""
    defaults = {
        "power": {"hierarchy": [], "deference_map": {}, "key_insight": ""},
        "tension": {"tensions": [], "overall_tension_level": 0, "key_insight": ""},
        "agenda": {"participant_agendas": [], "meeting_real_purpose": "", "key_insight": ""},
        "alliance": {"relationships": [], "factions": [], "isolated_members": [], "key_insight": ""},
        "emotion": {"speaker_emotions": {}, "emotional_turning_points": [], "key_insight": ""},
        "decision": {"decisions": [], "undecided_topics": [], "key_insight": ""},
        "prediction": {"predictions": [], "key_insight": ""},
        "deception": {"evasions": [], "overall_transparency_score": 0, "key_insight": ""},
        "jargon": {"translations": [], "bs_index": 0, "key_insight": ""},
    }
    result = {**defaults.get(analyst_id, {}), **data}
    return result


def _build_executive_summary(meta: TranscriptMeta, results: Dict[str, Any]) -> str:
    """Build the executive summary from all analyst insights."""
    parts = []
    power = results.get("power", {})
    tension = results.get("tension", {})
    agenda = results.get("agenda", {})

    if power.get("key_insight"):
        parts.append(power["key_insight"])
    if tension.get("key_insight"):
        parts.append(tension["key_insight"])
    if agenda.get("key_insight"):
        parts.append(agenda["key_insight"])

    if parts:
        return " ".join(parts)
    return f"Analysis of a {meta.total_turns}-turn meeting with {meta.total_speakers} participants."


def _build_top_insights(results: Dict[str, Any]) -> List[TopInsight]:
    """Extract top 5 insights from all analysts."""
    analyst_labels = {
        "power": "Power Mapper",
        "tension": "Tension Detector",
        "agenda": "Hidden Agenda Decoder",
        "alliance": "Alliance Mapper",
        "emotion": "Emotional Radar",
        "decision": "Decision Tracker",
        "deception": "Deception Analyst",
        "jargon": "Jargon Decoder",
        "prediction": "Fortune Teller",
    }
    insights = []
    for analyst_id, label in analyst_labels.items():
        data = results.get(analyst_id, {})
        ki = data.get("key_insight", "")
        if ki:
            insights.append(TopInsight(text=ki, analyst=label))

    return insights[:5]


def _build_profiles(meta: TranscriptMeta, results: Dict[str, Any]) -> List[ParticipantProfile]:
    """Build participant profiles from analyst results."""
    profiles = []
    power = results.get("power", {})
    agenda = results.get("agenda", {})
    emotion = results.get("emotion", {})
    decision = results.get("decision", {})
    alliance = results.get("alliance", {})
    tension = results.get("tension", {})

    total_words = meta.total_words or 1

    for speaker in meta.speakers:
        stats = meta.speaker_stats.get(speaker)
        talk_pct = round((stats.total_words / total_words * 100) if stats else 0)

        # Power info
        power_entry = next(
            (h for h in power.get("hierarchy", []) if h.get("speaker") == speaker), None
        )
        power_score = power_entry.get("power_score", 50) if power_entry else 50
        power_role = power_entry.get("role_detected", "Contributor") if power_entry else "Contributor"

        # Agenda
        agenda_entry = next(
            (a for a in agenda.get("participant_agendas", []) if a.get("speaker") == speaker), None
        )
        likely_agenda = (
            agenda_entry.get("likely_real_agenda", "Unknown") if agenda_entry else "Unknown"
        )

        # Emotional arc
        emo_points = emotion.get("speaker_emotions", {}).get(speaker, [])
        if emo_points and len(emo_points) >= 2:
            start = emo_points[0].get("emotion", "neutral") if isinstance(emo_points[0], dict) else "neutral"
            end = emo_points[-1].get("emotion", "neutral") if isinstance(emo_points[-1], dict) else "neutral"
            emotional_arc = f"{start} → {end}"
        else:
            emotional_arc = "stable"

        # Alliances
        allies = []
        tensions_with = []
        for rel in alliance.get("relationships", []):
            pa = rel.get("person_a", "")
            pb = rel.get("person_b", "")
            if pa == speaker or pb == speaker:
                other = pb if pa == speaker else pa
                if rel.get("type") == "allies":
                    allies.append(other)
                elif rel.get("type") == "rivals":
                    tensions_with.append(other)

        for t in tension.get("tensions", []):
            for party in t.get("parties", []):
                if party == speaker:
                    for other_party in t.get("parties", []):
                        if other_party != speaker and other_party not in tensions_with:
                            tensions_with.append(other_party)

        # Action items for this speaker
        action_items = []
        for dec in decision.get("decisions", []):
            for ai in dec.get("action_items", []):
                if ai.get("owner", "").lower() == speaker.lower():
                    action_items.append(ActionItem(
                        owner=ai["owner"],
                        task=ai.get("task", ""),
                        deadline=ai.get("deadline"),
                        follow_through_probability=ai.get("follow_through_probability", 50),
                        why_probability=ai.get("why_probability", ""),
                    ))

        profiles.append(ParticipantProfile(
            name=speaker,
            power_role=power_role,
            power_score=power_score,
            emotional_arc=emotional_arc,
            likely_agenda=likely_agenda,
            alliances=allies,
            tensions_with=tensions_with,
            action_items=action_items,
            overall_assessment=likely_agenda,
            talk_time_percent=talk_pct,
        ))

    # Sort by power score descending
    profiles.sort(key=lambda p: p.power_score, reverse=True)
    return profiles
