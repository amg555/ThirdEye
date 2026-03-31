import { PredictionAnalysis, Prediction } from '../../types';
import { getWarningColor } from '../../lib/colors';

interface Props {
  prediction: PredictionAnalysis;
}

const CATEGORY_ICONS: Record<string, string> = {
  relationship: '💔',
  career: '🚪',
  project: '📊',
  political: '♟️',
  action: '✅',
};

const CATEGORY_LABELS: Record<string, string> = {
  relationship: 'Relationship',
  career: 'Career',
  project: 'Project',
  political: 'Political',
  action: 'Action',
};

const WARNING_LABELS: Record<string, string> = {
  info: 'INFO',
  watch: 'WATCH',
  warning: 'WARNING',
  critical: 'CRITICAL',
};

function ProbabilityGauge({ probability, color }: { probability: number; color: string }) {
  const radius = 28;
  const circumference = 2 * Math.PI * radius;
  const dashOffset = circumference * (1 - probability / 100);

  return (
    <div className="relative w-16 h-16 shrink-0">
      <svg width="64" height="64" className="rotate-[-90deg]">
        {/* Background circle */}
        <circle
          cx="32" cy="32" r={radius}
          fill="none"
          stroke="#1e2836"
          strokeWidth="4"
        />
        {/* Progress circle */}
        <circle
          cx="32" cy="32" r={radius}
          fill="none"
          stroke={color}
          strokeWidth="4"
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={dashOffset}
          style={{ transition: 'stroke-dashoffset 1s ease' }}
        />
      </svg>
      <div className="absolute inset-0 flex items-center justify-center">
        <span className="text-sm font-bold" style={{ color }}>{probability}%</span>
      </div>
    </div>
  );
}

function PredictionCard({ prediction }: { prediction: Prediction }) {
  const warningColor = getWarningColor(prediction.warningLevel);
  const catIcon = CATEGORY_ICONS[prediction.category] || '🔮';

  return (
    <div
      className="bg-[#141824] rounded-xl p-5 border"
      style={{ borderColor: `${warningColor}40` }}
    >
      <div className="flex items-start gap-4">
        {/* Probability gauge */}
        <ProbabilityGauge probability={prediction.probability} color={warningColor} />

        <div className="flex-1 min-w-0">
          {/* Badges */}
          <div className="flex flex-wrap items-center gap-2 mb-2">
            <span
              className="px-2 py-0.5 rounded-full text-xs font-bold tracking-wider"
              style={{ background: `${warningColor}20`, color: warningColor }}
            >
              {WARNING_LABELS[prediction.warningLevel]}
            </span>
            <span className="text-xs text-[#7a8499]">
              {catIcon} {CATEGORY_LABELS[prediction.category] || prediction.category}
            </span>
            <span className="text-xs text-[#7a8499]">⏱ {prediction.timeframe}</span>
          </div>

          {/* Description */}
          <p className="text-sm text-white font-medium mb-3">{prediction.description}</p>

          {/* Reasoning */}
          <details className="group">
            <summary className="text-xs text-[#4488ff] cursor-pointer hover:text-[#6699ff] transition-colors list-none flex items-center gap-1">
              <span className="group-open:hidden">▶ View reasoning</span>
              <span className="hidden group-open:inline">▼ Hide reasoning</span>
            </summary>
            <p className="text-xs text-[#7a8499] mt-2 leading-relaxed">{prediction.reasoning}</p>
          </details>
        </div>
      </div>
    </div>
  );
}

export function PredictionCards({ prediction }: Props) {
  // Sort by probability descending
  const sorted = [...prediction.predictions].sort((a, b) => b.probability - a.probability);
  const critical = sorted.filter((p) => p.warningLevel === 'critical');
  const warnings = sorted.filter((p) => p.warningLevel === 'warning');
  const watches = sorted.filter((p) => p.warningLevel === 'watch');
  const infos = sorted.filter((p) => p.warningLevel === 'info');

  const groups = [
    { label: '🔴 Critical', items: critical },
    { label: '🟠 Warning', items: warnings },
    { label: '🟡 Watch', items: watches },
    { label: '🔵 Info', items: infos },
  ].filter((g) => g.items.length > 0);

  return (
    <div className="space-y-6">
      {/* Header card */}
      <div className="bg-[#141824] border border-[#cc880040] rounded-xl p-5">
        <div className="flex items-center gap-2 mb-3">
          <span className="text-xl">🔮</span>
          <div>
            <div className="classified-header text-[#cc8800] text-xs">Fortune Teller</div>
            <h3 className="text-white font-bold text-lg">Predictions</h3>
          </div>
        </div>
        <p className="text-sm text-[#7a8499] mb-4">
          Based on all observed dynamics, here is what is likely to happen next. Probability
          represents confidence, not certainty.
        </p>
        {/* Stats */}
        <div className="grid grid-cols-4 gap-3">
          {[
            { label: 'Total', value: prediction.predictions.length, color: '#cc8800' },
            { label: 'Critical', value: critical.length, color: '#ff4444' },
            { label: 'Warning', value: warnings.length, color: '#ff8800' },
            { label: 'Watch', value: watches.length, color: '#ffcc00' },
          ].map(({ label, value, color }) => (
            <div key={label} className="bg-[#0c0c14] rounded-lg p-3 text-center">
              <div className="text-xl font-bold" style={{ color }}>{value}</div>
              <div className="classified-header text-[#7a8499]">{label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Key insight */}
      <div className="bg-[#cc880015] border border-[#cc880030] rounded-xl p-4">
        <div className="classified-header text-[#cc8800] mb-1">Key Insight</div>
        <p className="text-sm text-[#c8d0dc]">{prediction.keyInsight}</p>
      </div>

      {/* Grouped predictions */}
      {groups.map(({ label, items }) => (
        <div key={label}>
          <div className="classified-header text-[#7a8499] mb-3">{label}</div>
          <div className="space-y-3">
            {items.map((p, i) => (
              <PredictionCard key={i} prediction={p} />
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
