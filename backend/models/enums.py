from enum import Enum


class AnalystType(str, Enum):
    POWER = "power"
    TENSION = "tension"
    AGENDA = "agenda"
    ALLIANCE = "alliance"
    EMOTION = "emotion"
    DECISION = "decision"
    PREDICTION = "prediction"


class TensionType(str, Enum):
    PASSIVE_AGGRESSIVE = "passive_aggressive"
    DIRECT_CONFLICT = "direct_conflict"
    AVOIDANCE = "avoidance"
    SIMMERING = "simmering"
    CODED = "coded"


class RelationshipType(str, Enum):
    ALLIES = "allies"
    RIVALS = "rivals"
    NEUTRAL = "neutral"
    SUBORDINATE = "subordinate"
    UNCERTAIN = "uncertain"


class DecisionType(str, Enum):
    EXPLICIT = "explicit"
    IMPLICIT = "implicit"
    DEFERRED = "deferred"
    GHOST = "ghost"
    NON_DECISION = "non_decision"


class DecisionAuthority(str, Enum):
    CONSENSUS = "consensus"
    AUTHORITY = "authority"
    DEFAULT = "default"
    UNCLEAR = "unclear"


class EmotionType(str, Enum):
    CONFIDENT = "confident"
    FRUSTRATED = "frustrated"
    ANXIOUS = "anxious"
    ENTHUSIASTIC = "enthusiastic"
    DISENGAGED = "disengaged"
    DEFENSIVE = "defensive"
    NEUTRAL = "neutral"


class PredictionCategory(str, Enum):
    RELATIONSHIP = "relationship"
    CAREER = "career"
    PROJECT = "project"
    POLITICAL = "political"
    ACTION = "action"


class WarningLevel(str, Enum):
    INFO = "info"
    WATCH = "watch"
    WARNING = "warning"
    CRITICAL = "critical"


class PowerRole(str, Enum):
    DECISION_MAKER = "Decision Maker"
    INFLUENCER = "Influencer"
    CONTRIBUTOR = "Contributor"
    OBSERVER = "Observer"
    GATEKEEPER = "Gatekeeper"


class AnnotationType(str, Enum):
    POWER_MOVE = "power_move"
    TENSION = "tension"
    HIDDEN_AGENDA = "hidden_agenda"
    ALLIANCE_SIGNAL = "alliance_signal"
    EMOTION_SHIFT = "emotion_shift"
    DECISION = "decision"
    AVOIDANCE = "avoidance"


class TranscriptFormat(str, Enum):
    PLAIN = "plain"
    VTT = "vtt"
    GOOGLE_MEET = "google_meet"
    OTTER = "otter"
    GENERIC = "generic"
