"""Pydantic schemas for all API and analyst input/output types."""
from __future__ import annotations

from datetime import datetime
from typing import Any, Dict, List, Optional

from pydantic import BaseModel, Field

from .enums import (
    AnnotationType,
    DecisionAuthority,
    DecisionType,
    EmotionType,
    PredictionCategory,
    PowerRole,
    RelationshipType,
    TensionType,
    TranscriptFormat,
    WarningLevel,
)


# ── Transcript ──────────────────────────────────────────────────────────────

class TranscriptEntry(BaseModel):
    id: str
    speaker: str
    text: str
    timestamp: Optional[str] = None
    sequence_number: int
    word_count: int


class SpeakerMeta(BaseModel):
    name: str
    total_words: int = 0
    total_turns: int = 0
    avg_turn_length: float = 0
    interruptions_made: int = 0
    interruptions_received: int = 0
    questions_asked: int = 0


class TranscriptMeta(BaseModel):
    total_speakers: int
    speakers: List[str]
    total_turns: int
    total_words: int
    speaker_stats: Dict[str, SpeakerMeta]
    format: TranscriptFormat = TranscriptFormat.PLAIN


# ── Analyst outputs ─────────────────────────────────────────────────────────

class AnnotatedQuote(BaseModel):
    quote: str
    explanation: str
    speaker: Optional[str] = None
    turn_number: Optional[int] = None


# Power
class PowerRanking(BaseModel):
    speaker: str
    power_score: int = Field(ge=0, le=100)
    role_detected: str
    evidence: List[str]
    talk_time_ratio: float = 0
    interruption_ratio: float = 0


class PowerAnalysis(BaseModel):
    hierarchy: List[PowerRanking]
    deference_map: Dict[str, List[str]]
    key_insight: str


# Tension
class Tension(BaseModel):
    parties: List[str]
    intensity: int = Field(ge=1, le=10)
    trigger_topic: str
    type: str
    evidence: List[AnnotatedQuote]
    subtext: str


class TensionAnalysis(BaseModel):
    tensions: List[Tension]
    overall_tension_level: int = Field(ge=0, le=100)
    key_insight: str


# Agenda
class ParticipantAgenda(BaseModel):
    speaker: str
    stated_position: str
    likely_real_agenda: str
    confidence: int = Field(ge=0, le=100)
    evidence: List[AnnotatedQuote]
    tactics_used: List[str]


class AgendaAnalysis(BaseModel):
    participant_agendas: List[ParticipantAgenda]
    meeting_real_purpose: str
    key_insight: str


# Alliance
class Relationship(BaseModel):
    person_a: str
    person_b: str
    type: str
    strength: int = Field(ge=0, le=100)
    evidence: List[str]


class Faction(BaseModel):
    members: List[str]
    shared_position: str


class AllianceAnalysis(BaseModel):
    relationships: List[Relationship]
    factions: List[Faction]
    isolated_members: List[str]
    key_insight: str


# Emotion
class EmotionDataPoint(BaseModel):
    turn_number: int
    emotion: str
    intensity: int = Field(ge=0, le=100)
    valence: int = Field(ge=-100, le=100)
    trigger: Optional[str] = None


class EmotionalTurningPoint(BaseModel):
    turn_number: int
    speaker: str
    from_emotion: str
    to_emotion: str
    cause: str


class EmotionAnalysis(BaseModel):
    speaker_emotions: Dict[str, List[EmotionDataPoint]]
    emotional_turning_points: List[EmotionalTurningPoint]
    key_insight: str


# Decision
class ActionItem(BaseModel):
    owner: str
    task: str
    deadline: Optional[str] = None
    follow_through_probability: int = Field(ge=0, le=100)
    why_probability: str


class Decision(BaseModel):
    description: str
    type: str
    decided_by: str
    action_items: List[ActionItem]
    evidence: List[str]


class DecisionAnalysis(BaseModel):
    decisions: List[Decision]
    undecided_topics: List[str]
    key_insight: str


# Prediction
class Prediction(BaseModel):
    description: str
    probability: int = Field(ge=0, le=100)
    timeframe: str
    category: str
    reasoning: str
    warning_level: str


class PredictionAnalysis(BaseModel):
    predictions: List[Prediction]
    key_insight: str


# Deception
class EvasionTactic(BaseModel):
    speaker: str
    tactic: str  # e.g., "Deflection", "Gaslighting", "Non-answer", "Minimization"
    evidence: List[AnnotatedQuote]
    hidden_truth: str  # What they are likely trying to avoid or hide


class DeceptionAnalysis(BaseModel):
    evasions: List[EvasionTactic]
    overall_transparency_score: int = Field(ge=0, le=100)
    key_insight: str


# Corporate Jargon / Subtext
class JargonTranslation(BaseModel):
    speaker: str
    phrase_used: str
    literal_translation: str  # e.g., "Let's align offline" -> "I don't want to argue in front of everyone"
    intent: str


class JargonAnalysis(BaseModel):
    translations: List[JargonTranslation]
    bs_index: int = Field(ge=0, le=100)  # How much corporate fluff was used
    key_insight: str


# ── Annotations ─────────────────────────────────────────────────────────────

class Annotation(BaseModel):
    analyst: str
    type: str
    color: str
    note: str
    highlight_text: Optional[str] = None


class AnnotatedTranscriptEntry(TranscriptEntry):
    annotations: List[Annotation] = []


# ── Participant profile ─────────────────────────────────────────────────────

class ParticipantProfile(BaseModel):
    name: str
    power_role: str
    power_score: int
    emotional_arc: str
    likely_agenda: str
    alliances: List[str]
    tensions_with: List[str]
    action_items: List[ActionItem]
    overall_assessment: str
    talk_time_percent: int


# ── Meeting Intelligence Report ─────────────────────────────────────────────

class TopInsight(BaseModel):
    text: str
    analyst: str


class MeetingIntelligenceReport(BaseModel):
    meeting_id: str
    created_at: str
    transcript_meta: TranscriptMeta
    executive_summary: str
    top_insights: List[TopInsight]
    power_analysis: PowerAnalysis
    tension_analysis: TensionAnalysis
    agenda_analysis: AgendaAnalysis
    alliance_analysis: AllianceAnalysis
    emotion_analysis: EmotionAnalysis
    decision_analysis: DecisionAnalysis
    prediction_analysis: PredictionAnalysis
    deception_analysis: DeceptionAnalysis
    jargon_analysis: JargonAnalysis
    annotated_transcript: List[AnnotatedTranscriptEntry]
    participant_profiles: List[ParticipantProfile]


# ── API request / response ──────────────────────────────────────────────────

class AnalyzeRequest(BaseModel):
    transcript: str
    api_key: Optional[str] = None
    provider: str = "openai"
    model: str = "gpt-4o"


class AnalyzeResponse(BaseModel):
    meeting_id: str
    status: str = "started"


class MeetingListItem(BaseModel):
    id: str
    created_at: str
    participant_count: int
    participants: List[str]
    key_insight: str


class SSEEvent(BaseModel):
    event: str
    data: Any
