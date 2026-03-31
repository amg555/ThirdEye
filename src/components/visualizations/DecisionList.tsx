import { DecisionAnalysis } from '../../types';

interface Props {
  decision: DecisionAnalysis;
}

const DECISION_TYPE_COLORS: Record<string, string> = {
  explicit: '#44cc88',
  implicit: '#4488ff',
  deferred: '#ffcc00',
  ghost: '#ff4444',
  non_decision: '#cc8800',
};

const DECISION_TYPE_LABELS: Record<string, string> = {
  explicit: 'Explicit',
  implicit: 'Implicit',
  deferred: 'Deferred',
  ghost: 'Ghost Decision',
  non_decision: 'Non-Decision',
};

const AUTHORITY_LABELS: Record<string, string> = {
  consensus: '🤝 Consensus',
  authority: '👑 Authority',
  default: '⚠ Default',
  unclear: '❓ Unclear',
};

function getProbabilityColor(pct: number): string {
  if (pct >= 80) return '#44cc88';
  if (pct >= 60) return '#ffcc00';
  if (pct >= 40) return '#ff8800';
  return '#ff4444';
}

export function DecisionList({ decision }: Props) {
  return (
    <div className="space-y-6">
      {/* Decision cards */}
      <div className="space-y-4">
        {decision.decisions.map((d, i) => {
          const typeColor = DECISION_TYPE_COLORS[d.type] || '#7a8499';
          return (
            <div
              key={i}
              className="bg-[#141824] border rounded-xl p-5"
              style={{ borderColor: `${typeColor}30` }}
            >
              {/* Header */}
              <div className="flex items-start gap-3 mb-4">
                <div
                  className="w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold shrink-0"
                  style={{ background: `${typeColor}20`, color: typeColor }}
                >
                  {i + 1}
                </div>
                <div className="flex-1">
                  <div className="flex flex-wrap items-center gap-2 mb-1">
                    <span
                      className="px-2 py-0.5 rounded-full text-xs font-bold"
                      style={{ background: `${typeColor}20`, color: typeColor }}
                    >
                      {DECISION_TYPE_LABELS[d.type] || d.type}
                    </span>
                    <span className="text-xs text-[#7a8499]">{AUTHORITY_LABELS[d.decidedBy] || d.decidedBy}</span>
                  </div>
                  <p className="text-sm text-white font-medium">{d.description}</p>
                </div>
              </div>

              {/* Evidence */}
              {d.evidence.length > 0 && (
                <div className="mb-4 space-y-1">
                  {d.evidence.map((ev, j) => (
                    <div key={j} className="text-xs text-[#7a8499] pl-3 border-l border-[#1e2836] italic">
                      {ev}
                    </div>
                  ))}
                </div>
              )}

              {/* Action items */}
              {d.actionItems.length > 0 && (
                <div className="space-y-3">
                  <div className="classified-header text-[#7a8499]">Action Items</div>
                  {d.actionItems.map((item, j) => {
                    const probColor = getProbabilityColor(item.followThroughProbability);
                    return (
                      <div key={j} className="bg-[#0c0c14] rounded-lg p-3 border border-[#1e2836]">
                        <div className="flex items-start justify-between gap-3 mb-2">
                          <div>
                            <span className="text-xs font-bold" style={{ color: '#4488ff' }}>
                              {item.owner}
                            </span>
                            <span className="text-xs text-[#7a8499] mx-1">→</span>
                            <span className="text-sm text-[#c8d0dc]">{item.task}</span>
                          </div>
                          {item.deadline && (
                            <span className="text-xs text-[#7a8499] shrink-0 whitespace-nowrap">
                              📅 {item.deadline}
                            </span>
                          )}
                        </div>

                        {/* Follow-through probability */}
                        <div className="flex items-center gap-2">
                          <div className="flex-1 h-1.5 bg-[#1e2836] rounded-full overflow-hidden">
                            <div
                              className="h-full rounded-full transition-all duration-700"
                              style={{
                                width: `${item.followThroughProbability}%`,
                                background: probColor,
                              }}
                            />
                          </div>
                          <span className="text-xs font-bold shrink-0" style={{ color: probColor }}>
                            {item.followThroughProbability}%
                          </span>
                          <span className="text-xs text-[#7a8499] shrink-0">follow-through</span>
                        </div>
                        <p className="text-xs text-[#7a8499] mt-1 italic">{item.whyProbability}</p>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Undecided topics */}
      {decision.undecidedTopics.length > 0 && (
        <div className="bg-[#141824] border border-[#ff880030] rounded-xl p-5">
          <div className="flex items-center gap-2 mb-3">
            <span className="text-lg">⚠️</span>
            <div>
              <div className="classified-header text-[#ff8800] text-xs">Decision Tracker</div>
              <h3 className="text-white font-bold">Unresolved Topics</h3>
            </div>
          </div>
          <div className="space-y-2">
            {decision.undecidedTopics.map((topic, i) => (
              <div key={i} className="flex gap-2 items-start">
                <span className="text-[#ff8800] text-sm shrink-0">•</span>
                <p className="text-sm text-[#c8d0dc]">{topic}</p>
              </div>
            ))}
          </div>
          <p className="text-xs text-[#7a8499] mt-3 italic">
            These topics were discussed but not resolved. They will resurface — likely in a less
            controlled context.
          </p>
        </div>
      )}

      {/* Summary stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        {[
          { label: 'Total Decisions', value: decision.decisions.length, color: '#44cc88' },
          { label: 'Explicit', value: decision.decisions.filter((d) => d.type === 'explicit').length, color: '#44cc88' },
          { label: 'Ghost/Implicit', value: decision.decisions.filter((d) => d.type === 'ghost' || d.type === 'implicit').length, color: '#ff4444' },
          { label: 'Unresolved', value: decision.undecidedTopics.length, color: '#ff8800' },
        ].map(({ label, value, color }) => (
          <div key={label} className="bg-[#141824] border border-[#1e2836] rounded-xl p-4 text-center">
            <div className="text-2xl font-bold" style={{ color }}>{value}</div>
            <div className="classified-header text-[#7a8499] text-xs mt-1">{label}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
