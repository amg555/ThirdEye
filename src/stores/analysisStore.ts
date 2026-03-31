import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import {
  MeetingIntelligenceReport,
  AnalystInfo,
  AnalystStatus,
  StoredMeeting,
  AppView,
} from '../types';
import { ANALYST_CONFIG } from '../lib/colors';
import { generateId } from '../lib/utils';

interface AnalysisState {
  // Navigation
  currentView: AppView;
  currentMeetingId: string | null;
  activeTab: string;
  selectedParticipant: string | null;

  // Current analysis in progress
  analysts: AnalystInfo[];
  report: MeetingIntelligenceReport | null;
  isAnalyzing: boolean;
  analysisProgress: number; // 0-7

  // Active annotation filters
  annotationFilters: Record<string, boolean>;

  // History
  storedMeetings: StoredMeeting[];

  // Settings
  apiKey: string;
  llmProvider: 'openai' | 'anthropic' | 'ollama';
  llmModel: string;

  // Actions
  setCurrentView: (view: AppView) => void;
  setCurrentMeetingId: (id: string | null) => void;
  setActiveTab: (tab: string) => void;
  setSelectedParticipant: (name: string | null) => void;
  startAnalysis: () => void;
  updateAnalystStatus: (id: string, status: AnalystStatus) => void;
  setReport: (report: MeetingIntelligenceReport) => void;
  setIsAnalyzing: (v: boolean) => void;
  setAnnotationFilter: (type: string, value: boolean) => void;
  resetAnnotationFilters: () => void;
  saveMeeting: (report: MeetingIntelligenceReport) => void;
  deleteMeeting: (id: string) => void;
  loadMeeting: (id: string) => void;
  setApiKey: (key: string) => void;
  setLlmProvider: (provider: 'openai' | 'anthropic' | 'ollama') => void;
  setLlmModel: (model: string) => void;
  resetAnalysis: () => void;
}

const defaultAnnotationFilters: Record<string, boolean> = {
  power_move: true,
  tension: true,
  hidden_agenda: true,
  alliance_signal: true,
  emotion_shift: true,
  decision: true,
  avoidance: true,
  evasion: true,
  jargon: true,
};

const defaultAnalysts: AnalystInfo[] = ANALYST_CONFIG.map((a) => ({
  ...a,
  status: 'pending' as AnalystStatus,
}));

export const useAnalysisStore = create<AnalysisState>()(
  persist(
    (set, get) => ({
      currentView: 'upload',
      currentMeetingId: null,
      activeTab: 'overview',
      selectedParticipant: null,
      analysts: defaultAnalysts,
      report: null,
      isAnalyzing: false,
      analysisProgress: 0,
      annotationFilters: defaultAnnotationFilters,
      storedMeetings: [],
      apiKey: '',
      llmProvider: 'openai',
      llmModel: 'gpt-4o',

      setCurrentView: (view) => set({ currentView: view }),
      setCurrentMeetingId: (id) => set({ currentMeetingId: id }),
      setActiveTab: (tab) => set({ activeTab: tab }),
      setSelectedParticipant: (name) => set({ selectedParticipant: name }),

      startAnalysis: () => {
        set({
          isAnalyzing: true,
          analysisProgress: 0,
          analysts: defaultAnalysts.map((a) => ({ ...a, status: 'pending' })),
          report: null,
        });
      },

      updateAnalystStatus: (id, status) => {
        set((state) => {
          const analysts = state.analysts.map((a) => {
            if (a.id !== id) return a;
            return {
              ...a,
              status,
              startedAt: status === 'running' ? Date.now() : a.startedAt,
              completedAt: status === 'complete' ? Date.now() : a.completedAt,
            };
          });
          const completedCount = analysts.filter((a) => a.status === 'complete').length;
          return { analysts, analysisProgress: completedCount };
        });
      },

      setReport: (report) => set({ report }),
      setIsAnalyzing: (v) => set({ isAnalyzing: v }),

      setAnnotationFilter: (type, value) => {
        set((state) => ({
          annotationFilters: { ...state.annotationFilters, [type]: value },
        }));
      },

      resetAnnotationFilters: () => {
        set({ annotationFilters: defaultAnnotationFilters });
      },

      saveMeeting: (report) => {
        const meeting: StoredMeeting = {
          id: report.meetingId,
          createdAt: report.createdAt,
          participantCount: report.transcriptMeta.totalSpeakers,
          participants: report.transcriptMeta.speakers,
          keyInsight: report.topInsights[0]?.text || '',
          report,
        };
        set((state) => {
          const existing = state.storedMeetings.find((m) => m.id === meeting.id);
          if (existing) return state;
          return { storedMeetings: [meeting, ...state.storedMeetings].slice(0, 20) };
        });
      },

      deleteMeeting: (id) => {
        set((state) => ({
          storedMeetings: state.storedMeetings.filter((m) => m.id !== id),
        }));
      },

      loadMeeting: (id) => {
        const meeting = get().storedMeetings.find((m) => m.id === id);
        if (meeting) {
          set({
            report: meeting.report,
            currentMeetingId: id,
            currentView: 'analysis',
            activeTab: 'overview',
            analysts: defaultAnalysts.map((a) => ({ ...a, status: 'complete' })),
            analysisProgress: 9,
            isAnalyzing: false,
          });
        }
      },

      setApiKey: (key) => set({ apiKey: key }),
      setLlmProvider: (provider) => set({ llmProvider: provider }),
      setLlmModel: (model) => set({ llmModel: model }),

      resetAnalysis: () => {
        set({
          isAnalyzing: false,
          analysisProgress: 0,
          report: null,
          analysts: defaultAnalysts.map((a) => ({ ...a, status: 'pending' })),
          currentView: 'upload',
          currentMeetingId: null,
          activeTab: 'overview',
          selectedParticipant: null,
        });
      },
    }),
    {
      name: 'thirdeye-storage',
      partialize: (state) => ({
        storedMeetings: state.storedMeetings,
        apiKey: state.apiKey,
        llmProvider: state.llmProvider,
        llmModel: state.llmModel,
      }),
    }
  )
);

// Analysis simulation engine
export async function runDemoAnalysis(
  store: AnalysisState & { updateAnalystStatus: (id: string, status: AnalystStatus) => void; setReport: (r: MeetingIntelligenceReport) => void; setIsAnalyzing: (v: boolean) => void; saveMeeting: (r: MeetingIntelligenceReport) => void }
): Promise<void> {
  const { DEMO_REPORT } = await import('../data/demoReport');
  const analystOrder = ['power', 'tension', 'agenda', 'alliance', 'emotion', 'decision', 'deception', 'jargon', 'prediction'];

  const delays = [1800, 2200, 2600, 1900, 2400, 2000, 1500, 1700, 3000];

  for (let i = 0; i < analystOrder.length; i++) {
    const id = analystOrder[i];
    store.updateAnalystStatus(id, 'running');
    await new Promise((r) => setTimeout(r, delays[i]));
    store.updateAnalystStatus(id, 'complete');
    if (i === 5) {
      // After decision analyst, set partial report
      store.setReport({
        ...DEMO_REPORT,
        meetingId: generateId(),
        createdAt: new Date().toISOString(),
      });
    }
  }

  const finalReport = {
    ...DEMO_REPORT,
    meetingId: generateId(),
    createdAt: new Date().toISOString(),
  };
  store.setReport(finalReport);
  store.saveMeeting(finalReport);
  store.setIsAnalyzing(false);
}
