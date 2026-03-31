import { TensionAnalysis } from '../../types';
import { SPEAKER_COLORS } from '../../lib/colors';
import { getInitials } from '../../lib/utils';

interface Props {
  tension: TensionAnalysis;
  speakers: string[];
}

function getSpeakerColorByIndex(name: string, speakers: string[]): string {
  const idx = speakers.indexOf(name);
  return SPEAKER_COLORS[idx % SPEAKER_COLORS.length];
}

const TYPE_COLORS: Record<string, string> = {
  passive_aggressive: '#aa66ff',
  direct_conflict: '#ff4444',
  avoidance: '#cc8800',
  simmering: '#ff8800',
  coded: '#ff66aa',
};

const TYPE_LABELS: Record<string, string> = {
  passive_aggressive: 'Passive Aggressive',
  direct_conflict: 'Direct Conflict',
  avoidance: 'Avoidance',
  simmering: 'Simmering',
  coded: 'Coded Language',
};

export function TensionMap({ tension, speakers }: Props) {
  const maxTension = Math.max(...tension.tensions.map((t) => t.intensity), 1);

  return (
    <div className="space-y-6">
      {/* Overall tension meter */}
      <div className="bg-[#141824] border border-[#1e2836] rounded-xl p-6">
        <div className="flex items-center gap-2 mb-4">
          <span className="text-xl">⚡</span>
          <div>
            <div className="classified-header text-[#ff4444] text-xs">Tension Detector</div>
            <h3 className="text-white font-bold text-lg">Overall Tension Level</h3>
          </div>
          <div className="ml-auto text-4xl font-bold" style={{ color: '#ff4444' }}>
            {tension.overallTensionLevel}
            <span className="text-lg text-[#7a8499]">/100</span>
          </div>
        </div>

        {/* Tension gauge */}
        <div className="relative h-4 bg-[#0c0c14] rounded-full overflow-hidden mb-2">
          <div
            className="h-full rounded-full transition-all duration-1000"
            style={{
              width: `${tension.overallTensionLevel}%`,
              background: `linear-gradient(90deg, #ffcc00, #ff8800, #ff4444)`,
            }}
          />
        </div>
        <div className="flex justify-between text-xs text-[#7a8499]">
          <span>Low</span>
          <span>Moderate</span>
          <span>Critical</span>
        </div>
      </div>

      {/* Tension incidents */}
      <div className="space-y-4">
        {tension.tensions.map((t, i) => {
          const typeColor = TYPE_COLORS[t.type] || '#ff4444';
          const intensityPct = (t.intensity / 10) * 100;

          return (
            <div
              key={i}
              className="bg-[#141824] border rounded-xl p-5"
              style={{ borderColor: `${typeColor}30` }}
            >
              {/* Header */}
              <div className="flex items-start justify-between gap-4 mb-4">
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <span
                      className="px-2 py-0.5 rounded-full text-xs font-bold"
                      style={{ background: `${typeColor}20`, color: typeColor }}
                    >
                      {TYPE_LABELS[t.type] || t.type}
                    </span>
                    <span className="text-xs text-[#7a8499]">Intensity {t.intensity}/10</span>
                  </div>
                  <div className="flex items-center gap-2 flex-wrap">
                    {t.parties.map((p) => (
                      <span key={p} className="flex items-center gap-1.5">
                        <div
                          className="w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold"
                          style={{
                            background: `${getSpeakerColorByIndex(p, speakers)}20`,
                            border: `1.5px solid ${getSpeakerColorByIndex(p, speakers)}60`,
                            color: getSpeakerColorByIndex(p, speakers),
                          }}
                        >
                          {getInitials(p)}
                        </div>
                        <span className="text-sm text-white font-medium">{p}</span>
                      </span>
                    ))}
                    {t.parties.length > 1 && (
                      <span className="text-[#ff4444]">⚡</span>
                    )}
                  </div>
                </div>
                {/* Intensity bar */}
                <div className="shrink-0 w-16">
                  <div className="h-2 bg-[#0c0c14] rounded-full overflow-hidden">
                    <div
                      className="h-full rounded-full"
                      style={{
                        width: `${intensityPct}%`,
                        background: typeColor,
                      }}
                    />
                  </div>
                </div>
              </div>

              {/* Trigger topic */}
              <div className="mb-3">
                <span className="classified-header text-[#7a8499]">Trigger Topic: </span>
                <span className="text-sm text-[#c8d0dc] font-medium">{t.triggerTopic}</span>
              </div>

              {/* Evidence quotes */}
              <div className="space-y-3 mb-3">
                {t.evidence.map((ev, j) => (
                  <div key={j} className="bg-[#0c0c14] rounded-lg p-3 border-l-2" style={{ borderLeftColor: typeColor }}>
                    <div className="flex items-start gap-2">
                      {ev.speaker && (
                        <span
                          className="text-xs font-bold shrink-0 mt-0.5"
                          style={{ color: getSpeakerColorByIndex(ev.speaker, speakers) }}
                        >
                          {ev.speaker.split(' ')[0]}:
                        </span>
                      )}
                      <blockquote className="text-sm text-[#c8d0dc] italic">"{ev.quote}"</blockquote>
                    </div>
                    <p className="text-xs text-[#7a8499] mt-2 pl-0">{ev.explanation}</p>
                  </div>
                ))}
              </div>

              {/* Subtext */}
              <div className="bg-[#ff444410] border border-[#ff444420] rounded-lg p-3">
                <div className="classified-header text-[#ff4444] mb-1">What's Really Being Said</div>
                <p className="text-sm text-[#c8d0dc]">{t.subtext}</p>
              </div>
            </div>
          );
        })}
      </div>

      {/* Tension visual map */}
      <div className="bg-[#141824] border border-[#1e2836] rounded-xl p-6">
        <div className="classified-header text-[#7a8499] mb-4">Tension Map</div>
        <div className="relative" style={{ height: `${Math.max(200, speakers.length * 60)}px` }}>
          {/* Position participants in a circle */}
          {speakers.map((speaker, i) => {
            const angle = (i / speakers.length) * 2 * Math.PI - Math.PI / 2;
            const radius = 38; // percent
            const cx = 50 + radius * Math.cos(angle);
            const cy = 50 + radius * Math.sin(angle);
            const color = getSpeakerColorByIndex(speaker, speakers);

            return (
              <div
                key={speaker}
                className="absolute flex flex-col items-center gap-1"
                style={{
                  left: `${cx}%`,
                  top: `${cy}%`,
                  transform: 'translate(-50%, -50%)',
                }}
              >
                <div
                  className="w-10 h-10 rounded-full flex items-center justify-center text-xs font-bold"
                  style={{
                    background: `${color}25`,
                    border: `2px solid ${color}60`,
                    color,
                  }}
                >
                  {getInitials(speaker)}
                </div>
                <span className="text-xs text-[#c8d0dc] whitespace-nowrap">{speaker.split(' ')[0]}</span>
              </div>
            );
          })}

          {/* Tension connections as SVG overlay */}
          <svg className="absolute inset-0 w-full h-full pointer-events-none">
            {tension.tensions.map((t, i) => {
              const aIdx = speakers.indexOf(t.parties[0]);
              const bIdx = speakers.indexOf(t.parties[1] || t.parties[0]);
              if (aIdx === -1 || bIdx === -1) return null;

              const angleA = (aIdx / speakers.length) * 2 * Math.PI - Math.PI / 2;
              const angleB = (bIdx / speakers.length) * 2 * Math.PI - Math.PI / 2;
              const radius = 38;
              const x1 = 50 + radius * Math.cos(angleA);
              const y1 = 50 + radius * Math.sin(angleA);
              const x2 = 50 + radius * Math.cos(angleB);
              const y2 = 50 + radius * Math.sin(angleB);
              const typeColor = TYPE_COLORS[t.type] || '#ff4444';
              const strokeW = Math.max(1, (t.intensity / maxTension) * 4);

              return (
                <line
                  key={i}
                  x1={`${x1}%`} y1={`${y1}%`}
                  x2={`${x2}%`} y2={`${y2}%`}
                  stroke={typeColor}
                  strokeWidth={strokeW}
                  strokeOpacity={0.6}
                  strokeDasharray="4,2"
                />
              );
            })}
          </svg>
        </div>
      </div>
    </div>
  );
}
