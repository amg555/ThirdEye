import { ParticipantProfile } from '../../types';
import { getInitials } from '../../lib/utils';
import { SPEAKER_COLORS } from '../../lib/colors';
import { useAnalysisStore } from '../../stores/analysisStore';

// Helper that works for this file
function speakerColor(name: string, speakers: string[]): string {
  const idx = speakers.indexOf(name);
  return SPEAKER_COLORS[idx % SPEAKER_COLORS.length];
}

interface Props {
  profile: ParticipantProfile;
  speakers: string[];
  compact?: boolean;
}

export function ParticipantCard({ profile, speakers, compact = false }: Props) {
  const { setSelectedParticipant, setActiveTab } = useAnalysisStore();
  const color = speakerColor(profile.name, speakers);
  const initials = getInitials(profile.name);
  const size = Math.max(40, Math.min(64, 30 + (profile.powerScore / 100) * 34));

  return (
    <div
      className="bg-[#141824] border border-[#1e2836] rounded-xl p-4 cursor-pointer hover:border-[#2a3545] transition-all duration-200"
      onClick={() => {
        setSelectedParticipant(profile.name);
        setActiveTab('participants');
      }}
      style={{ minWidth: compact ? '180px' : undefined }}
    >
      <div className="flex items-center gap-3 mb-3">
        {/* Avatar */}
        <div
          className="rounded-full flex items-center justify-center shrink-0 font-bold text-sm"
          style={{
            width: compact ? '40px' : `${size}px`,
            height: compact ? '40px' : `${size}px`,
            background: `${color}30`,
            border: `2px solid ${color}60`,
            color,
            fontSize: compact ? '0.8rem' : undefined,
          }}
        >
          {initials}
        </div>
        <div className="min-w-0">
          <div className="text-white font-semibold text-sm truncate">{profile.name}</div>
          <div className="text-xs px-2 py-0.5 rounded-full inline-block mt-0.5" style={{ background: `${color}20`, color }}>
            {profile.powerRole}
          </div>
        </div>
      </div>

      {/* Power score bar */}
      <div className="mb-2">
        <div className="flex justify-between mb-1">
          <span className="classified-header text-[#7a8499]">Power Score</span>
          <span className="text-xs text-white font-bold">{profile.powerScore}</span>
        </div>
        <div className="w-full h-1.5 bg-[#1e2836] rounded-full overflow-hidden">
          <div
            className="h-full rounded-full transition-all duration-700"
            style={{ width: `${profile.powerScore}%`, background: color }}
          />
        </div>
      </div>

      {!compact && (
        <>
          <div className="mb-2">
            <div className="classified-header text-[#7a8499] mb-1">Talk Time</div>
            <div className="w-full h-1.5 bg-[#1e2836] rounded-full overflow-hidden">
              <div
                className="h-full rounded-full transition-all duration-700"
                style={{ width: `${profile.talkTimePercent}%`, background: '#4488ff' }}
              />
            </div>
            <div className="text-xs text-[#7a8499] mt-0.5">{profile.talkTimePercent}% of meeting</div>
          </div>

          <p className="text-[#c8d0dc] text-xs leading-relaxed line-clamp-2 mt-2">{profile.overallAssessment}</p>

          {profile.tensionsWith.length > 0 && (
            <div className="mt-2 flex flex-wrap gap-1">
              {profile.tensionsWith.map((name) => (
                <span key={name} className="text-xs px-1.5 py-0.5 rounded bg-[#ff444420] text-[#ff4444]">
                  ⚡ {name}
                </span>
              ))}
            </div>
          )}

          {profile.alliances.length > 0 && (
            <div className="mt-1 flex flex-wrap gap-1">
              {profile.alliances.map((name) => (
                <span key={name} className="text-xs px-1.5 py-0.5 rounded bg-[#4488ff20] text-[#4488ff]">
                  🤝 {name}
                </span>
              ))}
            </div>
          )}
        </>
      )}
    </div>
  );
}
