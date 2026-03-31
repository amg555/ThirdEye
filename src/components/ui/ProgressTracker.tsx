import { useAnalysisStore } from '../../stores/analysisStore';
import { ANALYST_CONFIG } from '../../lib/colors';

export function ProgressTracker() {
  const { analysts, analysisProgress, isAnalyzing } = useAnalysisStore();

  if (!isAnalyzing && analysisProgress === 0) return null;

  return (
    <div className="bg-[#141824] border border-[#1e2836] rounded-xl p-4">
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          <div className="relative w-4 h-4">
            {isAnalyzing && (
              <div className="absolute inset-0 rounded-full border-2 border-[#4488ff] border-t-transparent animate-spin" />
            )}
            {!isAnalyzing && <span className="text-sm">✓</span>}
          </div>
          <span className="text-sm text-white font-semibold">
            {isAnalyzing
              ? `Analyzing... ${analysisProgress}/7 agents complete`
              : 'Analysis Complete'}
          </span>
        </div>
        <span className="classified-header text-[#7a8499]">
          {Math.round((analysisProgress / 7) * 100)}%
        </span>
      </div>

      {/* Progress bar */}
      <div className="w-full h-1.5 bg-[#1e2836] rounded-full overflow-hidden mb-3">
        <div
          className="h-full rounded-full transition-all duration-700"
          style={{
            width: `${(analysisProgress / 7) * 100}%`,
            background: 'linear-gradient(90deg, #4488ff, #aa66ff)',
          }}
        />
      </div>

      {/* Analyst pills */}
      <div className="flex flex-wrap gap-2">
        {ANALYST_CONFIG.map((config) => {
          const analyst = analysts.find((a) => a.id === config.id);
          const status = analyst?.status ?? 'pending';
          return (
            <div
              key={config.id}
              className="flex items-center gap-1.5 px-2 py-1 rounded-full text-xs transition-all duration-300"
              style={
                status === 'complete'
                  ? { background: `${config.color}15`, color: config.color, border: `1px solid ${config.color}40` }
                  : status === 'running'
                  ? { background: '#1e2836', color: '#c8d0dc', border: '1px solid #2a3545' }
                  : { background: '#0c0c14', color: '#3a4555', border: '1px solid #1e2836' }
              }
            >
              <span>{config.icon}</span>
              {status === 'running' && (
                <div className="w-2 h-2 rounded-full bg-current animate-pulse" />
              )}
              {status === 'complete' && <span className="font-bold">✓</span>}
              <span className="font-medium">{config.name}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
