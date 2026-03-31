// ===== CORE TYPES =====

export interface TranscriptEntry {
  id: string;
  speaker: string;
  text: string;
  timestamp?: string;
  sequenceNumber: number;
  wordCount: number;
}

export interface SpeakerMeta {
  name: string;
  totalWords: number;
  totalTurns: number;
  avgTurnLength: number;
  interruptionsMade: number;
  interruptionsReceived: number;
  questionsAsked: number;
}

export interface TranscriptMeta {
  totalSpeakers: number;
  speakers: string[];
  totalTurns: number;
  totalWords: number;
  speakerStats: Record<string, SpeakerMeta>;
  format: 'plain' | 'vtt' | 'google_meet' | 'otter' | 'generic';
}

// ===== ANALYST TYPES =====

export interface AnnotatedQuote {
  quote: string;
  explanation: string;
  speaker?: string;
  turnNumber?: number;
}

// POWER ANALYSIS
export interface PowerRanking {
  speaker: string;
  powerScore: number;
  roleDetected: 'Decision Maker' | 'Influencer' | 'Contributor' | 'Observer' | 'Gatekeeper';
  evidence: string[];
  talkTimeRatio: number;
  interruptionRatio: number;
}

export interface PowerAnalysis {
  hierarchy: PowerRanking[];
  deferenceMap: Record<string, string[]>;
  keyInsight: string;
}

// TENSION ANALYSIS
export interface Tension {
  parties: string[];
  intensity: number;
  triggerTopic: string;
  type: 'passive_aggressive' | 'direct_conflict' | 'avoidance' | 'simmering' | 'coded';
  evidence: AnnotatedQuote[];
  subtext: string;
}

export interface TensionAnalysis {
  tensions: Tension[];
  overallTensionLevel: number;
  keyInsight: string;
}

// AGENDA ANALYSIS
export interface ParticipantAgenda {
  speaker: string;
  statedPosition: string;
  likelyRealAgenda: string;
  confidence: number;
  evidence: AnnotatedQuote[];
  tacticsUsed: string[];
}

export interface AgendaAnalysis {
  participantAgendas: ParticipantAgenda[];
  meetingRealPurpose: string;
  keyInsight: string;
}

// ALLIANCE ANALYSIS
export interface Relationship {
  personA: string;
  personB: string;
  type: 'allies' | 'rivals' | 'neutral' | 'subordinate' | 'uncertain';
  strength: number;
  evidence: string[];
}

export interface Faction {
  members: string[];
  sharedPosition: string;
}

export interface AllianceAnalysis {
  relationships: Relationship[];
  factions: Faction[];
  isolatedMembers: string[];
  keyInsight: string;
}

// EMOTION ANALYSIS
export interface EmotionDataPoint {
  turnNumber: number;
  emotion: 'confident' | 'frustrated' | 'anxious' | 'enthusiastic' | 'disengaged' | 'defensive' | 'neutral';
  intensity: number;
  valence: number; // -100 to 100
  trigger?: string;
}

export interface EmotionalTurningPoint {
  turnNumber: number;
  speaker: string;
  fromEmotion: string;
  toEmotion: string;
  cause: string;
}

export interface EmotionAnalysis {
  speakerEmotions: Record<string, EmotionDataPoint[]>;
  emotionalTurningPoints: EmotionalTurningPoint[];
  keyInsight: string;
}

// DECISION ANALYSIS
export interface ActionItem {
  owner: string;
  task: string;
  deadline?: string;
  followThroughProbability: number;
  whyProbability: string;
}

export interface Decision {
  description: string;
  type: 'explicit' | 'implicit' | 'deferred' | 'ghost' | 'non_decision';
  decidedBy: 'consensus' | 'authority' | 'default' | 'unclear';
  actionItems: ActionItem[];
  evidence: string[];
}

export interface DecisionAnalysis {
  decisions: Decision[];
  undecidedTopics: string[];
  keyInsight: string;
}

// PREDICTION ANALYSIS
export interface Prediction {
  description: string;
  probability: number;
  timeframe: 'this week' | 'this month' | 'this quarter';
  category: 'relationship' | 'career' | 'project' | 'political' | 'action';
  reasoning: string;
  warningLevel: 'info' | 'watch' | 'warning' | 'critical';
}

export interface PredictionAnalysis {
  predictions: Prediction[];
  keyInsight: string;
}

// DECEPTION ANALYSIS
export interface EvasionTactic {
  speaker: string;
  tactic: string;
  evidence: AnnotatedQuote[];
  hiddenTruth: string;
}

export interface DeceptionAnalysis {
  evasions: EvasionTactic[];
  overallTransparencyScore: number;
  keyInsight: string;
}

// JARGON ANALYSIS
export interface JargonTranslation {
  speaker: string;
  phraseUsed: string;
  literalTranslation: string;
  intent: string;
}

export interface JargonAnalysis {
  translations: JargonTranslation[];
  bsIndex: number;
  keyInsight: string;
}

// ===== ANNOTATION TYPES =====
export type AnnotationType = 'power_move' | 'tension' | 'hidden_agenda' | 'alliance_signal' | 'emotion_shift' | 'decision' | 'avoidance';

export interface Annotation {
  analyst: string;
  type: AnnotationType;
  color: string;
  note: string;
  highlightText?: string;
}

export interface AnnotatedTranscriptEntry extends TranscriptEntry {
  annotations: Annotation[];
}

// ===== PARTICIPANT PROFILE =====
export interface ParticipantProfile {
  name: string;
  powerRole: string;
  powerScore: number;
  emotionalArc: string;
  likelyAgenda: string;
  alliances: string[];
  tensionsWith: string[];
  actionItems: ActionItem[];
  overallAssessment: string;
  talkTimePercent: number;
}

// ===== MEETING INTELLIGENCE REPORT =====
export interface MeetingIntelligenceReport {
  meetingId: string;
  createdAt: string;
  transcriptMeta: TranscriptMeta;
  executiveSummary: string;
  topInsights: Array<{ text: string; analyst: string }>;
  powerAnalysis: PowerAnalysis;
  tensionAnalysis: TensionAnalysis;
  agendaAnalysis: AgendaAnalysis;
  allianceAnalysis: AllianceAnalysis;
  emotionAnalysis: EmotionAnalysis;
  decisionAnalysis: DecisionAnalysis;
  predictionAnalysis: PredictionAnalysis;
  deceptionAnalysis: DeceptionAnalysis;
  jargonAnalysis: JargonAnalysis;
  annotatedTranscript: AnnotatedTranscriptEntry[];
  participantProfiles: ParticipantProfile[];
}

// ===== ANALYST STATUS =====
export type AnalystStatus = 'pending' | 'running' | 'complete' | 'error';

export interface AnalystInfo {
  id: string;
  name: string;
  description: string;
  icon: string;
  color: string;
  status: AnalystStatus;
  result?: unknown;
  startedAt?: number;
  completedAt?: number;
}

// ===== APP STATE =====
export type AppView = 'upload' | 'analysis' | 'history' | 'settings';

export interface StoredMeeting {
  id: string;
  createdAt: string;
  participantCount: number;
  participants: string[];
  keyInsight: string;
  report: MeetingIntelligenceReport;
}
