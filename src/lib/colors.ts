export const ANALYST_COLORS = {
  power: '#ffcc00',
  tension: '#ff4444',
  agenda: '#aa66ff',
  alliance: '#4488ff',
  emotion: '#ff66aa',
  decision: '#44cc88',
  prediction: '#cc8800',
  deception: '#ff4444',
  jargon: '#88ccff',
};

export const ANALYST_CONFIG = [
  {
    id: 'power',
    name: 'Power Mapper',
    icon: '👑',
    color: '#ffcc00',
    description: 'Reveals who holds real authority vs. perceived authority',
  },
  {
    id: 'tension',
    name: 'Tension Detector',
    icon: '⚡',
    color: '#ff4444',
    description: 'Surfaces hidden conflicts, passive aggression, and simmering disputes',
  },
  {
    id: 'agenda',
    name: 'Hidden Agenda Decoder',
    icon: '🎭',
    color: '#aa66ff',
    description: 'Decodes what participants REALLY want vs. what they say they want',
  },
  {
    id: 'alliance',
    name: 'Alliance Mapper',
    icon: '🤝',
    color: '#4488ff',
    description: 'Maps coalitions, factions, and relationship dynamics',
  },
  {
    id: 'emotion',
    name: 'Emotional Radar',
    icon: '💭',
    color: '#ff66aa',
    description: 'Tracks emotional trajectories and turning points for each participant',
  },
  {
    id: 'decision',
    name: 'Decision Tracker',
    icon: '⚖️',
    color: '#44cc88',
    description: 'Separates real decisions from theater and assigns follow-through probabilities',
  },
  {
    id: 'prediction',
    name: 'Fortune Teller',
    icon: '🔮',
    color: '#cc8800',
    description: 'Predicts what will happen next based on all observed dynamics',
  },
  {
    id: 'deception',
    name: 'Deception Analyst',
    icon: '🕵️',
    color: '#ff4444',
    description: 'Detects deflections, gaslighting, non-answers, and evasive behaviors',
  },
  {
    id: 'jargon',
    name: 'Jargon Decoder',
    icon: '🔤',
    color: '#88ccff',
    description: 'Translates corporate speak, buzzwords, and subtle subtext into plain English',
  },
];

export const ANNOTATION_COLORS: Record<string, string> = {
  power_move: '#ffcc00',
  tension: '#ff4444',
  hidden_agenda: '#aa66ff',
  alliance_signal: '#4488ff',
  emotion_shift: '#ff66aa',
  decision: '#44cc88',
  avoidance: '#cc8800',
  evasion: '#ff4444',
  jargon: '#88ccff',
};

export const ANNOTATION_LABELS: Record<string, string> = {
  power_move: 'Power Move',
  tension: 'Tension Signal',
  hidden_agenda: 'Hidden Agenda',
  alliance_signal: 'Alliance Signal',
  emotion_shift: 'Emotion Shift',
  decision: 'Decision Point',
  avoidance: 'Avoidance',
  evasion: 'Evasive Tactic',
  jargon: 'Corporate Jargon',
};

export const SPEAKER_COLORS = [
  '#4488ff',
  '#ff66aa',
  '#44cc88',
  '#ffcc00',
  '#aa66ff',
  '#ff4444',
  '#cc8800',
  '#66ddff',
];

export function getSpeakerColor(speakerIndex: number): string {
  return SPEAKER_COLORS[speakerIndex % SPEAKER_COLORS.length];
}

export function getWarningColor(level: string): string {
  switch (level) {
    case 'critical': return '#ff4444';
    case 'warning': return '#ff8800';
    case 'watch': return '#ffcc00';
    default: return '#4488ff';
  }
}

export function hexToRgba(hex: string, alpha: number): string {
  const r = parseInt(hex.slice(1, 3), 16);
  const g = parseInt(hex.slice(3, 5), 16);
  const b = parseInt(hex.slice(5, 7), 16);
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}
