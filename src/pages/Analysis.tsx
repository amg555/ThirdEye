import { useState } from 'react';
import { useAnalysisStore } from '../stores/analysisStore';
import { TabNavigation } from '../components/ui/TabNavigation';
import { ProgressTracker } from '../components/ui/ProgressTracker';
import { ExecutiveSummary } from '../components/analysis/ExecutiveSummary';
import { InsightsList } from '../components/analysis/InsightsList';
import { AnalystCard } from '../components/analysis/AnalystCard';
import { ParticipantCard } from '../components/analysis/ParticipantCard';
import { AnnotatedTranscript } from '../components/transcript/AnnotatedTranscript';
import { PowerHierarchy } from '../components/visualizations/PowerHierarchy';
import { AllianceNetwork } from '../components/visualizations/AllianceNetwork';
import { TensionMap } from '../components/visualizations/TensionMap';
import { EmotionTimeline } from '../components/visualizations/EmotionTimeline';
import { DecisionList } from '../components/visualizations/DecisionList';
import { PredictionCards } from '../components/visualizations/PredictionCards';
import { DeceptionTracker } from '../components/visualizations/DeceptionTracker';
import { JargonTranslator } from '../components/visualizations/JargonTranslator';
import { AnalystDetail } from '../components/analysis/AnalystDetail';
import { ANALYST_CONFIG, SPEAKER_COLORS } from '../lib/colors';
import { getInitials } from '../lib/utils';
import type {
  MeetingIntelligenceReport,
  PowerRanking,
  ParticipantAgenda,
  Tension,
  EmotionDataPoint,
  ActionItem,
} from '../types';

const TABS = [
  { id: 'overview', label: 'Overview', icon: '🧠' },
  { id: 'transcript', label: 'Transcript', icon: '📋' },
  { id: 'power', label: 'Power', icon: '👑' },
  { id: 'tensions', label: 'Tensions', icon: '⚡' },
  { id: 'decisions', label: 'Decisions', icon: '⚖️' },
  { id: 'subtext', label: 'Subtext', icon: '🕵️' },
  { id: 'participants', label: 'People', icon: '👥' },
];

export function Analysis() {
  const {
    analysts,
    report,
    isAnalyzing,
    activeTab,
    setActiveTab,
    selectedParticipant,
    setSelectedParticipant,
    resetAnalysis,
  } = useAnalysisStore();

  const [expandedAnalyst, setExpandedAnalyst] = useState<string | null>(null);
  const speakers = report?.transcriptMeta.speakers ?? [];

  function getSpeakerColor(name: string) {
    const idx = speakers.indexOf(name);
    return SPEAKER_COLORS[idx % SPEAKER_COLORS.length];
  }

  return (
    <div className="flex flex-col h-full w-full overflow-y-auto overflow-x-hidden">
      {/* Top bar */}
      <div className="border-b border-[#1e2836] px-3 sm:px-6 py-2 sm:py-3 flex items-center gap-2 sm:gap-4 shrink-0">
        <button
          onClick={resetAnalysis}
          className="text-[#7a8499] hover:text-[#c8d0dc] text-sm flex items-center gap-1 sm:gap-1.5 transition-colors shrink-0"
        >
          <span>←</span>
          <span className="hidden sm:inline">New Analysis</span>
        </button>

        {/* Desktop branding */}
        <div className="hidden sm:flex items-center gap-2">
          <span className="text-lg">👁️</span>
          <span className="text-white font-semibold">ThirdEye</span>
          <span className="text-[#7a8499] text-sm hidden md:inline">· Meeting Intelligence Report</span>
        </div>

        {report && (
          <div className="ml-auto flex items-center gap-2 sm:gap-3">
            <div className="text-xs text-[#7a8499] hidden sm:block">
              {report.transcriptMeta.totalSpeakers} speakers · {report.transcriptMeta.totalTurns} turns
            </div>
            <div className="flex -space-x-1.5 sm:-space-x-2">
              {speakers.slice(0, 5).map((s) => (
                <div
                  key={s}
                  className="w-6 h-6 sm:w-7 sm:h-7 rounded-full border-2 border-[#0c0c14] flex items-center justify-center text-xs font-bold"
                  style={{ background: `${getSpeakerColor(s)}30`, color: getSpeakerColor(s) }}
                  title={s}
                >
                  {getInitials(s)}
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Tabs */}
      <div className="shrink-0 w-full overflow-hidden">
        <TabNavigation
          tabs={TABS}
          activeTab={activeTab}
          onTabChange={(id) => {
            setActiveTab(id);
            setExpandedAnalyst(null);
            if (id !== 'participants') setSelectedParticipant(null);
          }}
        />
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto overflow-x-hidden">
        
        {/* OVERVIEW TAB */}
        {activeTab === 'overview' && (
          <div className="max-w-6xl mx-auto w-full px-4 sm:px-6 py-6 sm:py-8 space-y-6">
            {(isAnalyzing || analysts.some((a) => a.status === 'complete')) && (
              <ProgressTracker />
            )}

            <ExecutiveSummary report={report} isAnalyzing={isAnalyzing} />

            {/* Insights + Analyst cards: stack on mobile, 2-col on lg */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6">
              <InsightsList report={report} isAnalyzing={isAnalyzing} />

              <div className="space-y-3">
                <div className="classified-header text-[#7a8499] text-xs">7 Analyst Reports</div>
                <div className="grid grid-cols-1 gap-3">
                  {analysts.map((analyst, index) => (
                    <div 
                      key={analyst.id} 
                      className="fade-in" 
                      style={{ animationDelay: `${index * 80}ms`, opacity: 0 }}
                    >
                      <AnalystCard
                        analyst={analyst}
                        report={report}
                        onViewDetails={(id) => {
                          setExpandedAnalyst(id === expandedAnalyst ? null : id);
                          setActiveTab('overview');
                        }}
                      />
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Expanded analyst detail */}
            {expandedAnalyst && report && (
              <div className="border border-[#1e2836] rounded-xl overflow-hidden">
                <div className="flex items-center justify-between bg-[#141824] px-4 sm:px-5 py-3 border-b border-[#1e2836]">
                  <div className="flex items-center gap-2">
                    {(() => {
                      const cfg = ANALYST_CONFIG.find((a) => a.id === expandedAnalyst);
                      return (
                        <>
                          <span>{cfg?.icon}</span>
                          <span className="text-white font-semibold text-sm sm:text-base">{cfg?.name}</span>
                        </>
                      );
                    })()}
                  </div>
                  <button
                    onClick={() => setExpandedAnalyst(null)}
                    className="text-[#7a8499] hover:text-white text-lg leading-none w-8 h-8 flex items-center justify-center"
                  >
                    ×
                  </button>
                </div>
                <div className="p-4 sm:p-5 bg-[#0c0c14]">
                  <AnalystDetail analystId={expandedAnalyst} report={report} />
                </div>
              </div>
            )}

            {/* Participant profiles — horizontal scroll on mobile */}
            {report && (
              <div>
                <div className="classified-header text-[#7a8499] mb-3 text-xs">Participant Profiles</div>
                <div className="flex gap-3 overflow-x-auto pb-3 scrollbar-none sm:grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 sm:overflow-visible">
                  {report.participantProfiles.map((profile) => (
                    <div key={profile.name} className="shrink-0 w-44 sm:w-auto">
                      <ParticipantCard profile={profile} speakers={speakers} compact />
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

        {/* ANNOTATED TRANSCRIPT TAB */}
        {activeTab === 'transcript' && (
          <div className="h-full">
            {report ? (
              <AnnotatedTranscript entries={report.annotatedTranscript} speakers={speakers} />
            ) : (
              <EmptyState isAnalyzing={isAnalyzing} />
            )}
          </div>
        )}

        {/* POWER & ALLIANCES TAB */}
        {activeTab === 'power' && (
          <div className="max-w-6xl mx-auto px-3 sm:px-6 py-4 sm:py-6 space-y-4 sm:space-y-6">
            {report ? (
              <>
                <PowerHierarchy power={report.powerAnalysis} speakers={speakers} />
                <AllianceNetwork alliance={report.allianceAnalysis} speakers={speakers} />
              </>
            ) : (
              <EmptyState isAnalyzing={isAnalyzing} />
            )}
          </div>
        )}

        {/* TENSIONS & EMOTIONS TAB */}
        {activeTab === 'tensions' && (
          <div className="max-w-6xl mx-auto px-3 sm:px-6 py-4 sm:py-6 space-y-4 sm:space-y-6">
            {report ? (
              <>
                <TensionMap tension={report.tensionAnalysis} speakers={speakers} />
                <EmotionTimeline emotion={report.emotionAnalysis} speakers={speakers} />
              </>
            ) : (
              <EmptyState isAnalyzing={isAnalyzing} />
            )}
          </div>
        )}

        {/* DECISIONS & PREDICTIONS TAB */}
        {activeTab === 'decisions' && (
          <div className="max-w-6xl mx-auto px-3 sm:px-6 py-4 sm:py-6 space-y-4 sm:space-y-6">
            {report ? (
              <>
                <div className="flex items-center gap-2">
                  <span className="text-xl">⚖️</span>
                  <div>
                    <div className="classified-header text-[#44cc88] text-xs">Decision Tracker</div>
                    <h3 className="text-white font-bold text-base sm:text-lg">Decisions & Action Items</h3>
                  </div>
                </div>
                <DecisionList decision={report.decisionAnalysis} />
                <PredictionCards prediction={report.predictionAnalysis} />
              </>
            ) : (
              <EmptyState isAnalyzing={isAnalyzing} />
            )}
          </div>
        )}

        {/* SUBTEXT & JARGON TAB */}
        {activeTab === 'subtext' && (
          <div className="max-w-6xl mx-auto px-3 sm:px-6 py-4 sm:py-6 space-y-4 sm:space-y-6">
            {report ? (
              <>
                <DeceptionTracker deception={report.deceptionAnalysis} />
                <JargonTranslator jargon={report.jargonAnalysis} />
              </>
            ) : (
              <EmptyState isAnalyzing={isAnalyzing} />
            )}
          </div>
        )}

        {/* PARTICIPANTS TAB */}
        {activeTab === 'participants' && (
          <div className="max-w-6xl mx-auto w-full px-4 sm:px-6 py-6 sm:py-8">
            {report ? (
              <div className="flex flex-col space-y-6 lg:space-y-0 lg:grid lg:grid-cols-3 lg:gap-8">
                {/* Participant list */}
                <div className="space-y-2">
                  <div className="classified-header text-[#7a8499] mb-2 sm:mb-3 text-xs">Select Participant</div>

                  {/* Mobile: horizontal scroll */}
                  <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-none lg:hidden">
                    {report.participantProfiles.map((profile) => {
                      const color = getSpeakerColor(profile.name);
                      const isSelected = selectedParticipant === profile.name;
                      return (
                        <button
                          key={profile.name}
                          onClick={() => setSelectedParticipant(isSelected ? null : profile.name)}
                          className={`shrink-0 flex flex-col items-center gap-1.5 p-3 rounded-xl border transition-all duration-150 ${
                            isSelected
                              ? 'border-[#4488ff] bg-[#4488ff10]'
                              : 'border-[#1e2836] bg-[#141824]'
                          }`}
                        >
                          <div
                            className="w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm"
                            style={{ background: `${color}20`, border: `2px solid ${color}60`, color }}
                          >
                            {getInitials(profile.name)}
                          </div>
                          <div className="text-xs text-white font-medium whitespace-nowrap">{profile.name.split(' ')[0]}</div>
                          <div className="text-xs" style={{ color }}>{profile.powerScore}</div>
                        </button>
                      );
                    })}
                  </div>

                  {/* Desktop: vertical list */}
                  <div className="hidden lg:block space-y-2">
                    {report.participantProfiles.map((profile) => {
                      const color = getSpeakerColor(profile.name);
                      const isSelected = selectedParticipant === profile.name;
                      return (
                        <button
                          key={profile.name}
                          onClick={() => setSelectedParticipant(isSelected ? null : profile.name)}
                          className={`w-full flex items-center gap-3 p-3 rounded-xl border transition-all duration-150 text-left ${
                            isSelected
                              ? 'border-[#4488ff] bg-[#4488ff10]'
                              : 'border-[#1e2836] bg-[#141824] hover:border-[#2a3545]'
                          }`}
                        >
                          <div
                            className="w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm shrink-0"
                            style={{ background: `${color}20`, border: `2px solid ${color}60`, color }}
                          >
                            {getInitials(profile.name)}
                          </div>
                          <div className="min-w-0">
                            <div className="text-sm text-white font-medium truncate">{profile.name}</div>
                            <div className="text-xs truncate" style={{ color }}>{profile.powerRole}</div>
                          </div>
                          <div className="ml-auto text-xs text-[#7a8499] shrink-0">
                            {profile.powerScore}/100
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Detail panel */}
                <div className="lg:col-span-2">
                  {selectedParticipant ? (
                    <ParticipantDetail
                      name={selectedParticipant}
                      report={report}
                      speakers={speakers}
                    />
                  ) : (
                    <div className="bg-[#141824] border border-[#1e2836] rounded-xl p-8 flex flex-col items-center justify-center text-center h-48 lg:h-64">
                      <div className="text-3xl mb-3">👤</div>
                      <div className="text-[#c8d0dc] font-medium mb-1">Select a participant</div>
                      <div className="text-sm text-[#7a8499]">
                        Tap any name to see their full intelligence profile
                      </div>
                    </div>
                  )}
                </div>
              </div>
            ) : (
              <EmptyState isAnalyzing={isAnalyzing} />
            )}
          </div>
        )}
      </div>
    </div>
  );
}

function EmptyState({ isAnalyzing }: { isAnalyzing: boolean }) {
  return (
    <div className="flex flex-col items-center justify-center h-64 text-center px-4">
      <div className="text-3xl mb-3">{isAnalyzing ? '⏳' : '📭'}</div>
      <div className="text-[#c8d0dc] font-medium mb-1">
        {isAnalyzing ? 'Analysis in progress...' : 'No analysis data'}
      </div>
      <div className="text-sm text-[#7a8499]">
        {isAnalyzing ? 'Results will appear as each analyst completes' : 'Run an analysis first'}
      </div>
    </div>
  );
}

interface ParticipantDetailProps {
  name: string;
  report: MeetingIntelligenceReport;
  speakers: string[];
}

function ParticipantDetail({ name, report, speakers }: ParticipantDetailProps) {
  const profile = report.participantProfiles.find((p: { name: string }) => p.name === name);
  if (!profile) return null;

  const idx = speakers.indexOf(name);
  const color = SPEAKER_COLORS[idx % SPEAKER_COLORS.length];

  const powerRank: PowerRanking | undefined = report.powerAnalysis.hierarchy.find(
    (h: PowerRanking) => h.speaker === name
  );
  const agendaData: ParticipantAgenda | undefined = report.agendaAnalysis.participantAgendas.find(
    (a: ParticipantAgenda) => a.speaker === name
  );
  const tensions: Tension[] = report.tensionAnalysis.tensions.filter(
    (t: Tension) => t.parties.includes(name)
  );
  const emotionData: EmotionDataPoint[] = report.emotionAnalysis.speakerEmotions[name] || [];
  const myActionItems: ActionItem[] = report.decisionAnalysis.decisions
    .flatMap((d: { actionItems: ActionItem[] }) => d.actionItems)
    .filter((ai: ActionItem) => ai.owner === name);

  return (
    <div className="space-y-3 sm:space-y-4">
      {/* Header */}
      <div className="bg-[#141824] border rounded-xl p-4 sm:p-5" style={{ borderColor: `${color}40` }}>
        <div className="flex items-center gap-3 sm:gap-4 mb-3 sm:mb-4">
          <div
            className="w-12 h-12 sm:w-16 sm:h-16 rounded-full flex items-center justify-center font-bold text-lg sm:text-xl shrink-0"
            style={{ background: `${color}20`, border: `2px solid ${color}60`, color }}
          >
            {getInitials(name)}
          </div>
          <div className="min-w-0">
            <h2 className="text-lg sm:text-xl font-bold text-white">{name}</h2>
            <div className="flex items-center gap-2 mt-1 flex-wrap">
              <span
                className="px-2 py-0.5 rounded-full text-xs font-medium"
                style={{ background: `${color}20`, color }}
              >
                {profile.powerRole}
              </span>
              <span className="text-xs text-[#7a8499]">Power: {profile.powerScore}/100</span>
              <span className="text-xs text-[#7a8499]">Talk: {profile.talkTimePercent}%</span>
            </div>
          </div>
        </div>
        <p className="text-sm text-[#c8d0dc] leading-relaxed">{profile.overallAssessment}</p>
      </div>

      {/* Emotional arc */}
      <div className="bg-[#141824] border border-[#1e2836] rounded-xl p-4">
        <div className="classified-header text-[#ff66aa] mb-2 text-xs">Emotional Arc</div>
        <p className="text-sm text-[#c8d0dc] mb-3">{profile.emotionalArc}</p>
        {emotionData.length > 0 && (
          <div className="flex items-center gap-0.5 h-3">
            {emotionData.map((pt: EmotionDataPoint, j: number) => (
              <div
                key={j}
                className="flex-1 h-full rounded-sm"
                title={`Turn ${pt.turnNumber}: ${pt.emotion} (${pt.valence > 0 ? '+' : ''}${pt.valence})`}
                style={{
                  background:
                    pt.valence >= 30 ? '#44cc88' : pt.valence >= 0 ? '#ffcc00' : pt.valence >= -50 ? '#ff8800' : '#ff4444',
                  opacity: 0.3 + (Math.abs(pt.valence) / 100) * 0.7,
                }}
              />
            ))}
          </div>
        )}
      </div>

      {/* Hidden agenda */}
      {agendaData && (
        <div className="bg-[#141824] border border-[#aa66ff30] rounded-xl p-4">
          <div className="classified-header text-[#aa66ff] mb-2 text-xs">Hidden Agenda Analysis</div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <div className="text-xs text-[#7a8499] mb-1">Stated Position</div>
              <p className="text-sm text-[#c8d0dc]">{agendaData.statedPosition}</p>
            </div>
            <div>
              <div className="text-xs text-[#aa66ff] mb-1">Likely Real Agenda</div>
              <p className="text-sm text-[#c8d0dc]">{agendaData.likelyRealAgenda}</p>
            </div>
          </div>
          <div className="mt-2 text-xs text-[#7a8499]">
            Confidence: <span className="text-[#aa66ff] font-bold">{agendaData.confidence}%</span>
          </div>
        </div>
      )}

      {/* Allies & tensions */}
      <div className="grid grid-cols-2 gap-3">
        <div className="bg-[#141824] border border-[#1e2836] rounded-xl p-3 sm:p-4">
          <div className="classified-header text-[#44cc88] mb-2 text-xs">Allies</div>
          {profile.alliances.length > 0 ? (
            profile.alliances.map((a: string) => (
              <div key={a} className="text-sm text-[#c8d0dc]">{a}</div>
            ))
          ) : (
            <div className="text-xs text-[#7a8499]">No clear allies detected</div>
          )}
        </div>
        <div className="bg-[#141824] border border-[#1e2836] rounded-xl p-3 sm:p-4">
          <div className="classified-header text-[#ff4444] mb-2 text-xs">Tensions With</div>
          {profile.tensionsWith.length > 0 ? (
            profile.tensionsWith.map((t: string) => (
              <div key={t} className="text-sm text-[#c8d0dc]">{t}</div>
            ))
          ) : (
            <div className="text-xs text-[#7a8499]">No tensions detected</div>
          )}
        </div>
      </div>

      {/* Power evidence */}
      {powerRank && powerRank.evidence.length > 0 && (
        <div className="bg-[#141824] border border-[#ffcc0030] rounded-xl p-4">
          <div className="classified-header text-[#ffcc00] mb-2 text-xs">Power Evidence</div>
          <ul className="space-y-1.5">
            {powerRank.evidence.map((ev: string, i: number) => (
              <li key={i} className="text-sm text-[#c8d0dc] flex gap-2">
                <span className="text-[#ffcc00] shrink-0">•</span>
                <span>{ev}</span>
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* Tensions detail */}
      {tensions.length > 0 && (
        <div className="bg-[#141824] border border-[#ff444430] rounded-xl p-4">
          <div className="classified-header text-[#ff4444] mb-2 text-xs">Tension Details</div>
          {tensions.map((t: Tension, i: number) => (
            <div key={i} className="mb-3 last:mb-0">
              <div className="text-xs text-[#7a8499] mb-1">
                With: {t.parties.filter((p: string) => p !== name).join(', ')} · Intensity: {t.intensity}/10
              </div>
              <p className="text-xs text-[#c8d0dc] italic">{t.subtext}</p>
            </div>
          ))}
        </div>
      )}

      {/* Action items */}
      {myActionItems.length > 0 && (
        <div className="bg-[#141824] border border-[#1e2836] rounded-xl p-4">
          <div className="classified-header text-[#44cc88] mb-2 text-xs">Action Items</div>
          <div className="space-y-2">
            {myActionItems.map((item: ActionItem, i: number) => {
              const probColor =
                item.followThroughProbability >= 80
                  ? '#44cc88'
                  : item.followThroughProbability >= 60
                  ? '#ffcc00'
                  : item.followThroughProbability >= 40
                  ? '#ff8800'
                  : '#ff4444';
              return (
                <div key={i} className="flex items-start gap-3">
                  <div className="flex-1 text-sm text-[#c8d0dc] leading-snug">{item.task}</div>
                  <div className="text-xs font-bold shrink-0" style={{ color: probColor }}>
                    {item.followThroughProbability}%
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
