import { useAnalysisStore } from '../stores/analysisStore';
import { formatDate } from '../lib/utils';
import { SPEAKER_COLORS } from '../lib/colors';
import { getInitials } from '../lib/utils';

export function History() {
  const { storedMeetings, deleteMeeting, loadMeeting } = useAnalysisStore();

  if (storedMeetings.length === 0) {
    return (
      <div className="flex flex-col h-full overflow-y-auto">
        <div className="border-b border-[#1e2836] px-8 py-6">
          <h1 className="text-xl font-bold text-white">Analysis History</h1>
          <p className="text-sm text-[#7a8499] mt-1">Past meeting intelligence reports</p>
        </div>
        <div className="flex-1 flex items-center justify-center flex-col gap-4 text-center p-8">
          <div className="text-5xl opacity-30">🗂️</div>
          <div className="text-[#7a8499] text-sm">No analyses yet. Analyze your first meeting to see it here.</div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col h-full overflow-y-auto">
      <div className="border-b border-[#1e2836] px-8 py-6 shrink-0">
        <h1 className="text-xl font-bold text-white">Analysis History</h1>
        <p className="text-sm text-[#7a8499] mt-1">{storedMeetings.length} past meeting intelligence report{storedMeetings.length !== 1 ? 's' : ''}</p>
      </div>

      <div className="flex-1 px-8 py-6 space-y-3">
        {storedMeetings.map((meeting) => (
          <div
            key={meeting.id}
            className="bg-[#141824] border border-[#1e2836] rounded-xl p-5 hover:border-[#2a3545] transition-colors"
          >
            <div className="flex items-start justify-between gap-4">
              <div className="flex-1 min-w-0">
                {/* Participants row */}
                <div className="flex items-center gap-2 mb-3">
                  <div className="flex -space-x-2">
                    {meeting.participants.slice(0, 5).map((name, i) => (
                      <div
                        key={name}
                        className="w-7 h-7 rounded-full border-2 border-[#141824] flex items-center justify-center text-xs font-bold shrink-0"
                        style={{
                          background: `${SPEAKER_COLORS[i % SPEAKER_COLORS.length]}30`,
                          color: SPEAKER_COLORS[i % SPEAKER_COLORS.length],
                        }}
                        title={name}
                      >
                        {getInitials(name)}
                      </div>
                    ))}
                  </div>
                  <span className="text-xs text-[#7a8499]">
                    {meeting.participants.slice(0, 3).join(', ')}
                    {meeting.participants.length > 3 ? ` +${meeting.participants.length - 3} more` : ''}
                  </span>
                  <span className="ml-auto text-xs text-[#7a8499]">{formatDate(meeting.createdAt)}</span>
                </div>

                {/* Key insight */}
                <p className="text-sm text-[#c8d0dc] line-clamp-2 mb-3">
                  <span className="text-[#7a8499] font-medium">Top insight: </span>
                  {meeting.keyInsight}
                </p>

                {/* Stats */}
                <div className="flex items-center gap-4 text-xs text-[#7a8499]">
                  <span>{meeting.participantCount} participants</span>
                  <span>·</span>
                  <span>{meeting.report.transcriptMeta.totalTurns} turns</span>
                  <span>·</span>
                  <span>{meeting.report.transcriptMeta.totalWords.toLocaleString()} words</span>
                </div>
              </div>

              {/* Actions */}
              <div className="flex items-center gap-2 shrink-0">
                <button
                  onClick={() => loadMeeting(meeting.id)}
                  className="px-4 py-2 bg-[#4488ff] hover:bg-[#3377ee] text-white text-xs font-semibold rounded-lg transition-colors"
                >
                  View Report
                </button>
                <button
                  onClick={() => {
                    if (confirm('Delete this analysis?')) deleteMeeting(meeting.id);
                  }}
                  className="px-3 py-2 bg-[#0c0c14] border border-[#1e2836] hover:border-[#ff4444] hover:text-[#ff4444] text-[#7a8499] text-xs font-semibold rounded-lg transition-colors"
                >
                  🗑️
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
