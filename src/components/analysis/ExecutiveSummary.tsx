import { MeetingIntelligenceReport } from '../../types';
import { Skeleton } from '../ui/LoadingSkeleton';

interface Props {
  report: MeetingIntelligenceReport | null;
  isAnalyzing: boolean;
}

export function ExecutiveSummary({ report, isAnalyzing }: Props) {
  return (
    <div
      className="rounded-xl p-6 border"
      style={{
        background: 'linear-gradient(135deg, #141824 0%, #1a1f30 100%)',
        borderColor: '#2a3a5a',
        boxShadow: '0 0 40px rgba(68, 136, 255, 0.08)',
      }}
    >
      <div className="flex items-start gap-4">
        <div className="w-10 h-10 rounded-lg bg-[#4488ff20] border border-[#4488ff40] flex items-center justify-center shrink-0 text-lg">
          🧠
        </div>
        <div className="flex-1">
          <div className="classified-header text-[#4488ff] mb-1">Intelligence Summary</div>
          <h2 className="text-white font-bold text-xl mb-3">What Really Happened</h2>

          {isAnalyzing && !report ? (
            <div className="space-y-2">
              <Skeleton height="h-4" className="w-full" />
              <Skeleton height="h-4" className="w-full" />
              <Skeleton height="h-4" className="w-5/6" />
              <Skeleton height="h-4" className="w-4/5" />
            </div>
          ) : report ? (
            <p className="text-[#c8d0dc] leading-relaxed text-[0.95rem]">
              {report.executiveSummary}
            </p>
          ) : (
            <p className="text-[#7a8499] italic">Analysis will appear here...</p>
          )}
        </div>
      </div>

      {report && (
        <div className="mt-6 pt-6 border-t border-[#1e2836] grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
          <Stat label="Participants" value={report.transcriptMeta.totalSpeakers.toString()} />
          <Stat label="Total Turns" value={report.transcriptMeta.totalTurns.toString()} />
          <Stat label="Total Words" value={report.transcriptMeta.totalWords.toLocaleString()} />
          <Stat label="Tension Level" value={`${report.tensionAnalysis.overallTensionLevel}/100`} color="#ff4444" />
        </div>
      )}
    </div>
  );
}

function Stat({ label, value, color }: { label: string; value: string; color?: string }) {
  return (
    <div className="flex flex-col gap-0.5">
      <div className="classified-header text-[#7a8499] text-[0.6rem] tracking-widest">{label}</div>
      <div className="text-white font-bold text-base sm:text-xl tabular-nums leading-none mt-1" style={color ? { color } : undefined}>{value}</div>
    </div>
  );
}
