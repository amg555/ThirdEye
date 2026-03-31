import { MeetingIntelligenceReport } from '../../types';
import { PowerHierarchy } from '../visualizations/PowerHierarchy';
import { TensionMap } from '../visualizations/TensionMap';
import { AllianceNetwork } from '../visualizations/AllianceNetwork';
import { EmotionTimeline } from '../visualizations/EmotionTimeline';
import { DecisionList } from '../visualizations/DecisionList';
import { PredictionCards } from '../visualizations/PredictionCards';
import { DeceptionTracker } from '../visualizations/DeceptionTracker';
import { JargonTranslator } from '../visualizations/JargonTranslator';

interface Props {
  analystId: string;
  report: MeetingIntelligenceReport;
}

export function AnalystDetail({ analystId, report }: Props) {
  const speakers = report.transcriptMeta.speakers;

  switch (analystId) {
    case 'power':
      return (
        <div className="space-y-6">
          <PowerHierarchy power={report.powerAnalysis} speakers={speakers} />
          <div className="bg-[#141824] border border-[#1e2836] rounded-xl p-5">
            <div className="classified-header text-[#7a8499] mb-2">Key Insight</div>
            <p className="text-sm text-[#c8d0dc]">{report.powerAnalysis.keyInsight}</p>
          </div>
          {/* Deference map */}
          {Object.entries(report.powerAnalysis.deferenceMap).some(([, targets]) => targets.length > 0) && (
            <div className="bg-[#141824] border border-[#1e2836] rounded-xl p-5">
              <div className="classified-header text-[#7a8499] mb-3">Deference Map</div>
              <div className="space-y-2">
                {Object.entries(report.powerAnalysis.deferenceMap).map(([person, targets]) => {
                  if (!targets.length) return null;
                  return (
                    <div key={person} className="text-sm text-[#c8d0dc]">
                      <span className="text-[#ffcc00] font-medium">{person}</span>
                      <span className="text-[#7a8499] mx-2">defers to</span>
                      {targets.map((t, i) => (
                        <span key={t}>
                          <span className="text-white">{t}</span>
                          {i < targets.length - 1 && <span className="text-[#7a8499]">, </span>}
                        </span>
                      ))}
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      );

    case 'tension':
      return (
        <div className="space-y-6">
          <TensionMap tension={report.tensionAnalysis} speakers={speakers} />
          <div className="bg-[#141824] border border-[#1e2836] rounded-xl p-5">
            <div className="classified-header text-[#7a8499] mb-2">Key Insight</div>
            <p className="text-sm text-[#c8d0dc]">{report.tensionAnalysis.keyInsight}</p>
          </div>
        </div>
      );

    case 'agenda':
      return (
        <div className="space-y-4">
          <div className="bg-[#141824] border border-[#aa66ff30] rounded-xl p-5">
            <div className="flex items-center gap-2 mb-3">
              <span>🎭</span>
              <div>
                <div className="classified-header text-[#aa66ff] text-xs">Hidden Agenda Decoder</div>
                <h3 className="text-white font-bold">Meeting's Real Purpose</h3>
              </div>
            </div>
            <p className="text-sm text-[#c8d0dc]">{report.agendaAnalysis.meetingRealPurpose}</p>
          </div>

          {report.agendaAnalysis.participantAgendas.map((agenda, i) => (
            <div key={i} className="bg-[#141824] border border-[#1e2836] rounded-xl p-5">
              <div className="flex items-center justify-between mb-4">
                <h4 className="text-white font-semibold">{agenda.speaker}</h4>
                <span className="text-xs text-[#7a8499]">
                  Confidence: <span className="text-[#aa66ff] font-bold">{agenda.confidence}%</span>
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                <div className="bg-[#0c0c14] rounded-lg p-3">
                  <div className="classified-header text-[#7a8499] mb-1">Stated Position</div>
                  <p className="text-sm text-[#c8d0dc]">{agenda.statedPosition}</p>
                </div>
                <div className="bg-[#aa66ff10] rounded-lg p-3 border border-[#aa66ff20]">
                  <div className="classified-header text-[#aa66ff] mb-1">Likely Real Agenda</div>
                  <p className="text-sm text-[#c8d0dc]">{agenda.likelyRealAgenda}</p>
                </div>
              </div>

              {/* Tactics */}
              <div className="flex flex-wrap gap-2 mb-4">
                {agenda.tacticsUsed.map((tactic) => (
                  <span
                    key={tactic}
                    className="px-2 py-0.5 rounded-full text-xs"
                    style={{ background: '#aa66ff15', color: '#aa66ff', border: '1px solid #aa66ff30' }}
                  >
                    {tactic.replace(/_/g, ' ')}
                  </span>
                ))}
              </div>

              {/* Evidence quotes */}
              <div className="space-y-2">
                {agenda.evidence.map((ev, j) => (
                  <div key={j} className="bg-[#0c0c14] rounded-lg p-3 border-l-2 border-[#aa66ff]">
                    <blockquote className="text-sm text-[#c8d0dc] italic mb-1">"{ev.quote}"</blockquote>
                    <p className="text-xs text-[#7a8499]">{ev.explanation}</p>
                  </div>
                ))}
              </div>
            </div>
          ))}

          <div className="bg-[#141824] border border-[#1e2836] rounded-xl p-5">
            <div className="classified-header text-[#7a8499] mb-2">Key Insight</div>
            <p className="text-sm text-[#c8d0dc]">{report.agendaAnalysis.keyInsight}</p>
          </div>
        </div>
      );

    case 'alliance':
      return (
        <div className="space-y-6">
          <AllianceNetwork alliance={report.allianceAnalysis} speakers={speakers} />
          <div className="bg-[#141824] border border-[#1e2836] rounded-xl p-5">
            <div className="classified-header text-[#7a8499] mb-2">Key Insight</div>
            <p className="text-sm text-[#c8d0dc]">{report.allianceAnalysis.keyInsight}</p>
          </div>
        </div>
      );

    case 'emotion':
      return (
        <div className="space-y-6">
          <EmotionTimeline emotion={report.emotionAnalysis} speakers={speakers} />
          <div className="bg-[#141824] border border-[#1e2836] rounded-xl p-5">
            <div className="classified-header text-[#7a8499] mb-2">Key Insight</div>
            <p className="text-sm text-[#c8d0dc]">{report.emotionAnalysis.keyInsight}</p>
          </div>
        </div>
      );

    case 'decision':
      return (
        <div className="space-y-6">
          <div className="flex items-center gap-2 mb-2">
            <span className="text-xl">⚖️</span>
            <div>
              <div className="classified-header text-[#44cc88] text-xs">Decision Tracker</div>
              <h3 className="text-white font-bold text-lg">Decisions & Action Items</h3>
            </div>
          </div>
          <DecisionList decision={report.decisionAnalysis} />
          <div className="bg-[#141824] border border-[#1e2836] rounded-xl p-5">
            <div className="classified-header text-[#7a8499] mb-2">Key Insight</div>
            <p className="text-sm text-[#c8d0dc]">{report.decisionAnalysis.keyInsight}</p>
          </div>
        </div>
      );

    case 'prediction':
      return (
        <PredictionCards prediction={report.predictionAnalysis} />
      );

    case 'deception':
      return (
        <div className="space-y-6">
          <DeceptionTracker deception={report.deceptionAnalysis} />
          <div className="bg-[#141824] border border-[#1e2836] rounded-xl p-5">
            <div className="classified-header text-[#7a8499] mb-2">Key Insight</div>
            <p className="text-sm text-[#c8d0dc]">{report.deceptionAnalysis.keyInsight}</p>
          </div>
        </div>
      );

    case 'jargon':
      return (
        <div className="space-y-6">
          <JargonTranslator jargon={report.jargonAnalysis} />
          <div className="bg-[#141824] border border-[#1e2836] rounded-xl p-5">
            <div className="classified-header text-[#7a8499] mb-2">Key Insight</div>
            <p className="text-sm text-[#c8d0dc]">{report.jargonAnalysis.keyInsight}</p>
          </div>
        </div>
      );

    default:
      return (
        <div className="text-[#7a8499] text-sm">No detail view for this analyst.</div>
      );
  }
}
