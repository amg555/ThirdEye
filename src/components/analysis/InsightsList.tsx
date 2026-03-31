import { MeetingIntelligenceReport } from '../../types';
import { ANALYST_CONFIG } from '../../lib/colors';
import { Skeleton } from '../ui/LoadingSkeleton';

interface Props {
  report: MeetingIntelligenceReport | null;
  isAnalyzing: boolean;
}

export function InsightsList({ report, isAnalyzing }: Props) {
  const getAnalystColor = (analystName: string) => {
    const found = ANALYST_CONFIG.find(a =>
      analystName.toLowerCase().includes(a.name.toLowerCase().split(' ')[0].toLowerCase()) ||
      analystName.toLowerCase().includes(a.id)
    );
    return found ? { color: found.color, icon: found.icon } : { color: '#7a8499', icon: '🔍' };
  };

  return (
    <div className="bg-[#141824] border border-[#1e2836] rounded-xl p-6">
      <div className="flex items-center gap-2 mb-5">
        <span className="text-lg">💡</span>
        <div>
          <div className="classified-header text-[#7a8499] text-xs">Cross-Analyst</div>
          <h3 className="text-white font-bold">Top 5 Insights</h3>
        </div>
      </div>

      <div className="space-y-4">
        {isAnalyzing && !report ? (
          Array.from({ length: 5 }).map((_, i) => (
            <div key={i} className="flex gap-3">
              <Skeleton height="h-6" className="w-6 shrink-0 rounded" />
              <div className="flex-1 space-y-2">
                <Skeleton height="h-4" className="w-full" />
                <Skeleton height="h-4" className="w-4/5" />
              </div>
            </div>
          ))
        ) : report ? (
          report.topInsights.map((insight, i) => {
            const { color, icon } = getAnalystColor(insight.analyst);
            return (
              <div key={i} className="flex gap-3 group">
                <div
                  className="w-6 h-6 rounded-full flex items-center justify-center shrink-0 mt-0.5 text-xs font-bold"
                  style={{ background: `${color}20`, color, border: `1px solid ${color}40` }}
                >
                  {i + 1}
                </div>
                <div className="flex-1">
                  <p className="text-[#c8d0dc] text-sm leading-relaxed">{insight.text}</p>
                  <div className="flex items-center gap-1.5 mt-1.5">
                    <span className="text-xs">{icon}</span>
                    <span className="text-xs font-medium" style={{ color }}>{insight.analyst}</span>
                  </div>
                </div>
              </div>
            );
          })
        ) : (
          <p className="text-[#7a8499] text-sm italic">Insights will appear after analysis...</p>
        )}
      </div>
    </div>
  );
}
