import { useState } from 'react';
import { AnalystInfo, MeetingIntelligenceReport } from '../../types';
import { AnalystCardSkeleton } from '../ui/LoadingSkeleton';

interface Props {
  analyst: AnalystInfo;
  report: MeetingIntelligenceReport | null;
  onViewDetails?: (analystId: string) => void;
}

function getKeyInsight(analystId: string, report: MeetingIntelligenceReport): string {
  switch (analystId) {
    case 'power': return report.powerAnalysis.keyInsight;
    case 'tension': return report.tensionAnalysis.keyInsight;
    case 'agenda': return report.agendaAnalysis.keyInsight;
    case 'alliance': return report.allianceAnalysis.keyInsight;
    case 'emotion': return report.emotionAnalysis.keyInsight;
    case 'decision': return report.decisionAnalysis.keyInsight;
    case 'prediction': return report.predictionAnalysis.keyInsight;
    case 'deception': return report.deceptionAnalysis.keyInsight;
    case 'jargon': return report.jargonAnalysis.keyInsight;
    default: return '';
  }
}

function getStats(analystId: string, report: MeetingIntelligenceReport): { label: string; value: string }[] {
  switch (analystId) {
    case 'power':
      return [
        { label: 'Top power', value: report.powerAnalysis.hierarchy[0]?.speaker || '—' },
        { label: 'Score', value: `${report.powerAnalysis.hierarchy[0]?.powerScore || 0}/100` },
      ];
    case 'tension':
      return [
        { label: 'Tension level', value: `${report.tensionAnalysis.overallTensionLevel}/100` },
        { label: 'Conflicts', value: `${report.tensionAnalysis.tensions.length} detected` },
      ];
    case 'agenda':
      return [
        { label: 'Participants', value: `${report.agendaAnalysis.participantAgendas.length} profiled` },
        { label: 'Avg confidence', value: `${Math.round(report.agendaAnalysis.participantAgendas.reduce((s, a) => s + a.confidence, 0) / report.agendaAnalysis.participantAgendas.length)}%` },
      ];
    case 'alliance':
      return [
        { label: 'Factions', value: `${report.allianceAnalysis.factions.length} detected` },
        { label: 'Isolated', value: `${report.allianceAnalysis.isolatedMembers.length} members` },
      ];
    case 'emotion':
      return [
        { label: 'Turning points', value: `${report.emotionAnalysis.emotionalTurningPoints.length} shifts` },
        { label: 'Most volatile', value: report.emotionAnalysis.emotionalTurningPoints[0]?.speaker || '—' },
      ];
    case 'decision':
      return [
        { label: 'Decisions', value: `${report.decisionAnalysis.decisions.length} identified` },
        { label: 'Unresolved', value: `${report.decisionAnalysis.undecidedTopics.length} topics` },
      ];
    case 'prediction':
      return [
        { label: 'Predictions', value: `${report.predictionAnalysis.predictions.length} made` },
        { label: 'Critical', value: `${report.predictionAnalysis.predictions.filter(p => p.warningLevel === 'critical').length} alerts` },
      ];
    case 'deception':
      return [
        { label: 'Transparency', value: `${report.deceptionAnalysis.overallTransparencyScore}/100` },
        { label: 'Evasions', value: `${report.deceptionAnalysis.evasions.length} detected` },
      ];
    case 'jargon':
      return [
        { label: 'BS Index', value: `${report.jargonAnalysis.bsIndex}/100` },
        { label: 'Translations', value: `${report.jargonAnalysis.translations.length} decoded` },
      ];
    default: return [];
  }
}

export function AnalystCard({ analyst, report, onViewDetails }: Props) {
  const [expanded, setExpanded] = useState(false);

  if (analyst.status === 'pending') {
    return <AnalystCardSkeleton />;
  }

  if (analyst.status === 'running') {
    return (
      <div
        className="bg-[#141824] border rounded-xl p-5 analyst-card"
        style={{ borderColor: `${analyst.color}40` }}
      >
        <div className="flex items-center gap-3 mb-4">
          <div
            className="w-10 h-10 rounded-lg flex items-center justify-center text-xl analyst-running"
            style={{ background: `${analyst.color}20`, border: `1px solid ${analyst.color}40` }}
          >
            {analyst.icon}
          </div>
          <div>
            <div className="classified-header text-xs mb-0.5" style={{ color: analyst.color }}>
              {analyst.id.toUpperCase()} ANALYST
            </div>
            <div className="text-white font-semibold">{analyst.name}</div>
          </div>
          <div className="ml-auto">
            <span className="text-xs px-2 py-1 rounded-full analyst-running" style={{ background: `${analyst.color}20`, color: analyst.color }}>
              ● Analyzing...
            </span>
          </div>
        </div>
        <div className="space-y-2">
          <div className="skeleton h-3 w-full" />
          <div className="skeleton h-3 w-4/5" />
          <div className="skeleton h-3 w-2/3" />
        </div>
      </div>
    );
  }

  const insight = report ? getKeyInsight(analyst.id, report) : '';
  const stats = report ? getStats(analyst.id, report) : [];

  return (
    <div
      className="bg-[#141824] border rounded-xl p-5 analyst-card cursor-pointer hover:border-opacity-60 transition-all duration-200 fade-in"
      style={{ borderColor: `${analyst.color}30`, borderLeftWidth: '3px', borderLeftColor: analyst.color }}
      onClick={() => {
        setExpanded(!expanded);
        if (onViewDetails) onViewDetails(analyst.id);
      }}
    >
      <div className="flex items-center gap-3 mb-3">
        <div
          className="w-10 h-10 rounded-lg flex items-center justify-center text-xl shrink-0"
          style={{ background: `${analyst.color}20`, border: `1px solid ${analyst.color}40` }}
        >
          {analyst.icon}
        </div>
        <div className="flex-1 min-w-0">
          <div className="classified-header text-xs mb-0.5" style={{ color: analyst.color }}>
            {analyst.id.toUpperCase()} ANALYST
          </div>
          <div className="text-white font-semibold">{analyst.name}</div>
        </div>
        <span className="text-xs px-2 py-0.5 rounded-full shrink-0" style={{ background: '#44cc8820', color: '#44cc88' }}>
          ✓ Complete
        </span>
      </div>

      {/* Stats row */}
      {stats.length > 0 && (
        <div className="flex gap-4 mb-3">
          {stats.map((s, i) => (
            <div key={i}>
              <div className="classified-header text-[#7a8499] text-xs">{s.label}</div>
              <div className="text-white text-sm font-semibold">{s.value}</div>
            </div>
          ))}
        </div>
      )}

      <p className="text-[#c8d0dc] text-sm leading-relaxed line-clamp-3">{insight}</p>

      <div className="mt-3 flex items-center gap-1" style={{ color: analyst.color }}>
        <span className="text-xs font-medium">View full analysis</span>
        <span className="text-xs">{expanded ? '↑' : '↓'}</span>
      </div>
    </div>
  );
}
