import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  ReferenceLine,
} from 'recharts';
import { EmotionAnalysis } from '../../types';
import { SPEAKER_COLORS } from '../../lib/colors';

interface Props {
  emotion: EmotionAnalysis;
  speakers: string[];
}

const EMOTION_LABELS: Record<string, string> = {
  confident: '😤 Confident',
  frustrated: '😡 Frustrated',
  anxious: '😰 Anxious',
  enthusiastic: '🔥 Enthusiastic',
  disengaged: '😶 Disengaged',
  defensive: '🛡️ Defensive',
  neutral: '😐 Neutral',
};

function getSpeakerColor(name: string, speakers: string[]): string {
  const idx = speakers.indexOf(name);
  return SPEAKER_COLORS[idx % SPEAKER_COLORS.length];
}

// Build chart data: one entry per turn number across all speakers
function buildChartData(emotion: EmotionAnalysis) {
  const allTurnNumbers = new Set<number>();
  Object.values(emotion.speakerEmotions).forEach((points) => {
    points.forEach((p) => allTurnNumbers.add(p.turnNumber));
  });
  const sorted = Array.from(allTurnNumbers).sort((a, b) => a - b);

  return sorted.map((turn) => {
    const entry: Record<string, number | undefined> = { turn };
    Object.entries(emotion.speakerEmotions).forEach(([speaker, points]) => {
      const relevant = points.filter((p) => p.turnNumber <= turn);
      if (relevant.length > 0) {
        entry[speaker] = relevant[relevant.length - 1].valence;
      }
    });
    return entry;
  });
}

// Custom tooltip component
function CustomTooltip({
  active,
  payload,
  label,
  speakers,
  emotion,
}: {
  active?: boolean;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  payload?: any[];
  label?: number;
  speakers: string[];
  emotion: EmotionAnalysis;
}) {
  if (!active || !payload || payload.length === 0) return null;

  return (
    <div className="bg-[#141824] border border-[#1e2836] rounded-lg p-3 shadow-xl text-xs">
      <div className="classified-header text-[#7a8499] mb-2">Turn #{label}</div>
      {payload.map((p) => {
        const speaker = p.dataKey as string;
        const color = getSpeakerColor(speaker, speakers);
        const valence = p.value as number;
        const points = emotion.speakerEmotions[speaker] || [];
        const matching = points.filter((pt) => pt.turnNumber <= (label ?? 0));
        const latest = matching[matching.length - 1];

        return (
          <div key={speaker} className="flex items-center gap-2 mb-1">
            <div className="w-2 h-2 rounded-full" style={{ background: color }} />
            <span className="font-medium" style={{ color }}>
              {speaker.split(' ')[0]}:
            </span>
            <span className="text-[#c8d0dc]">
              {valence > 0 ? '+' : ''}{valence}
            </span>
            {latest && (
              <span className="text-[#7a8499]">
                ({EMOTION_LABELS[latest.emotion] || latest.emotion})
              </span>
            )}
          </div>
        );
      })}
    </div>
  );
}

export function EmotionTimeline({ emotion, speakers }: Props) {
  const chartData = buildChartData(emotion);

  return (
    <div className="space-y-6">
      {/* Main chart */}
      <div className="bg-[#141824] border border-[#1e2836] rounded-xl p-6">
        <div className="flex items-center gap-2 mb-4">
          <span className="text-xl">💭</span>
          <div>
            <div className="classified-header text-[#ff66aa] text-xs">Emotional Radar</div>
            <h3 className="text-white font-bold text-lg">Emotional Trajectory</h3>
          </div>
        </div>

        {/* Speaker legend */}
        <div className="flex flex-wrap gap-3 mb-4">
          {speakers.map((speaker) => {
            const color = getSpeakerColor(speaker, speakers);
            return (
              <div key={speaker} className="flex items-center gap-1.5 text-xs">
                <div className="w-8 h-0.5 rounded" style={{ background: color }} />
                <span style={{ color }}>{speaker.split(' ')[0]}</span>
              </div>
            );
          })}
        </div>

        <div style={{ height: '280px' }}>
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={chartData} margin={{ top: 10, right: 20, bottom: 20, left: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#1e2836" />
              <XAxis
                dataKey="turn"
                stroke="#3a4555"
                tick={{ fill: '#7a8499', fontSize: 10 }}
                label={{ value: 'Meeting Turn', position: 'insideBottom', offset: -10, fill: '#7a8499', fontSize: 10 }}
              />
              <YAxis
                domain={[-100, 100]}
                stroke="#3a4555"
                tick={{ fill: '#7a8499', fontSize: 10 }}
                tickCount={5}
              />
              <ReferenceLine y={0} stroke="#2a3545" strokeDasharray="4,2" label={{ value: 'Neutral', position: 'right', fill: '#3a4555', fontSize: 9 }} />
              <Tooltip
                content={(props) => (
                  <CustomTooltip
                    active={props.active}
                    payload={props.payload ? [...props.payload] : []}
                    label={props.label as number}
                    speakers={speakers}
                    emotion={emotion}
                  />
                )}
              />
              {speakers.map((speaker) => (
                <Line
                  key={speaker}
                  type="monotone"
                  dataKey={speaker}
                  stroke={getSpeakerColor(speaker, speakers)}
                  strokeWidth={2}
                  dot={false}
                  connectNulls
                  activeDot={{ r: 4, fill: getSpeakerColor(speaker, speakers) }}
                />
              ))}
            </LineChart>
          </ResponsiveContainer>
        </div>

        <div className="flex justify-between text-xs text-[#7a8499] mt-2">
          <span style={{ color: '#ff4444' }}>← Negative</span>
          <span>Emotional Valence Scale</span>
          <span style={{ color: '#44cc88' }}>Positive →</span>
        </div>
      </div>

      {/* Emotional turning points */}
      {emotion.emotionalTurningPoints.length > 0 && (
        <div className="bg-[#141824] border border-[#1e2836] rounded-xl p-6">
          <div className="classified-header text-[#7a8499] mb-4">Emotional Turning Points</div>
          <div className="space-y-3">
            {emotion.emotionalTurningPoints.map((tp, i) => {
              const color = getSpeakerColor(tp.speaker, speakers);
              return (
                <div key={i} className="flex gap-3 bg-[#0c0c14] rounded-lg p-3 border border-[#1e2836]">
                  <div
                    className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold shrink-0"
                    style={{ background: `${color}20`, border: `1.5px solid ${color}60`, color }}
                  >
                    {tp.turnNumber}
                  </div>
                  <div>
                    <div className="flex items-center gap-2 flex-wrap mb-1">
                      <span className="text-sm text-white font-medium">{tp.speaker}</span>
                      <span className="text-xs text-[#7a8499]">
                        <span style={{ color: '#ff66aa' }}>{tp.fromEmotion}</span>
                        {' → '}
                        <span style={{ color: '#ff4444' }}>{tp.toEmotion}</span>
                      </span>
                    </div>
                    <p className="text-xs text-[#7a8499]">{tp.cause}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Per-speaker emotional summaries */}
      <div className="bg-[#141824] border border-[#1e2836] rounded-xl p-6">
        <div className="classified-header text-[#7a8499] mb-4">Per-Speaker Emotional Arc</div>
        <div className="space-y-5">
          {speakers.map((speaker) => {
            const points = emotion.speakerEmotions[speaker];
            if (!points || points.length === 0) return null;
            const color = getSpeakerColor(speaker, speakers);
            const first = points[0];
            const last = points[points.length - 1];
            const minValence = Math.min(...points.map((p) => p.valence));
            const maxValence = Math.max(...points.map((p) => p.valence));

            return (
              <div key={speaker} className="flex gap-3 items-start">
                <div
                  className="w-9 h-9 rounded-full flex items-center justify-center text-xs font-bold shrink-0"
                  style={{ background: `${color}20`, border: `1.5px solid ${color}60`, color }}
                >
                  {speaker.split(' ').map((n: string) => n[0]).join('')}
                </div>
                <div className="flex-1">
                  <div className="text-sm text-white font-medium mb-2">{speaker}</div>
                  {/* Mini valence bar */}
                  <div className="flex items-center gap-0.5 mb-2 h-3">
                    {points.map((pt, j) => (
                      <div
                        key={j}
                        className="flex-1 rounded-sm h-full"
                        title={`Turn ${pt.turnNumber}: ${pt.emotion} (${pt.valence > 0 ? '+' : ''}${pt.valence})`}
                        style={{
                          background:
                            pt.valence >= 30
                              ? '#44cc88'
                              : pt.valence >= 0
                              ? '#ffcc00'
                              : pt.valence >= -50
                              ? '#ff8800'
                              : '#ff4444',
                          opacity: 0.3 + (Math.abs(pt.valence) / 100) * 0.7,
                        }}
                      />
                    ))}
                  </div>
                  <div className="text-xs text-[#7a8499]">
                    Start:{' '}
                    <span style={{ color }}>{EMOTION_LABELS[first.emotion] || first.emotion}</span>
                    {' → '}
                    End:{' '}
                    <span style={{ color: last.valence < -50 ? '#ff4444' : color }}>
                      {EMOTION_LABELS[last.emotion] || last.emotion}
                    </span>
                    <span className="ml-3 text-[#3a4555]">
                      [{minValence} → {maxValence > 0 ? '+' : ''}{maxValence}]
                    </span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
