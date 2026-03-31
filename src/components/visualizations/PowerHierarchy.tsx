import { PowerAnalysis } from '../../types';
import { SPEAKER_COLORS } from '../../lib/colors';
import { getInitials } from '../../lib/utils';

interface Props {
  power: PowerAnalysis;
  speakers: string[];
}

const ROLE_COLORS: Record<string, string> = {
  'Decision Maker': '#ffcc00',
  'Influencer': '#aa66ff',
  'Contributor': '#4488ff',
  'Observer': '#7a8499',
  'Gatekeeper': '#ff4444',
};

export function PowerHierarchy({ power, speakers }: Props) {
  return (
    <div className="space-y-4 sm:space-y-6">
      {/* Hierarchy */}
      <div className="bg-[#141824] border border-[#1e2836] rounded-xl p-4 sm:p-6">
        <div className="flex items-center gap-2 mb-4 sm:mb-6">
          <span className="text-xl">👑</span>
          <div>
            <div className="classified-header text-[#ffcc00] text-xs">Power Mapper</div>
            <h3 className="text-white font-bold text-base sm:text-lg">Power Hierarchy</h3>
          </div>
        </div>

        <div className="space-y-4">
          {power.hierarchy.map((person, i) => {
            const color = SPEAKER_COLORS[speakers.indexOf(person.speaker) % SPEAKER_COLORS.length];
            const roleColor = ROLE_COLORS[person.roleDetected] || '#7a8499';
            return (
              <div key={person.speaker} className="fade-in">
                <div className="flex items-center gap-2 sm:gap-3 mb-2">
                  <div
                    className="w-6 h-6 sm:w-7 sm:h-7 rounded-full flex items-center justify-center text-xs font-bold shrink-0"
                    style={{ background: i === 0 ? '#ffcc0030' : '#1e2836', color: i === 0 ? '#ffcc00' : '#7a8499' }}
                  >
                    #{i + 1}
                  </div>

                  <div
                    className="w-8 h-8 sm:w-10 sm:h-10 rounded-full flex items-center justify-center font-bold shrink-0"
                    style={{
                      background: `${color}30`,
                      border: `2px solid ${color}60`,
                      color,
                      fontSize: `${0.65 + (person.powerScore / 100) * 0.35}rem`,
                    }}
                  >
                    {getInitials(person.speaker)}
                  </div>

                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-1.5 sm:gap-2 flex-wrap">
                      <span className="text-white font-semibold text-sm">{person.speaker}</span>
                      <span
                        className="text-xs px-1.5 sm:px-2 py-0.5 rounded-full font-medium"
                        style={{ background: `${roleColor}20`, color: roleColor }}
                      >
                        {person.roleDetected}
                      </span>
                    </div>
                    <div className="flex items-center gap-2 mt-0.5 sm:mt-1 text-xs text-[#7a8499] flex-wrap">
                      <span>Talk: {Math.round(person.talkTimeRatio * 100)}%</span>
                      <span className="hidden sm:inline">Interruptions: {person.interruptionRatio.toFixed(1)}x</span>
                    </div>
                  </div>

                  <div className="text-right shrink-0">
                    <div className="text-white font-bold text-lg sm:text-xl">{person.powerScore}</div>
                    <div className="classified-header text-[#7a8499] text-xs">power</div>
                  </div>
                </div>

                {/* Power bar */}
                <div className="ml-8 sm:ml-10 pl-2 sm:pl-3">
                  <div className="w-full h-1.5 sm:h-2 bg-[#1e2836] rounded-full overflow-hidden">
                    <div
                      className="h-full rounded-full transition-all duration-700"
                      style={{
                        width: `${person.powerScore}%`,
                        background: i === 0 ? '#ffcc00' : color,
                      }}
                    />
                  </div>

                  {/* Evidence */}
                  <div className="mt-1.5 sm:mt-2 space-y-1">
                    {person.evidence.slice(0, 2).map((ev, ei) => (
                      <div key={ei} className="flex items-start gap-1.5 text-xs text-[#7a8499]">
                        <span className="text-[#3a4555] mt-0.5 shrink-0">›</span>
                        <span className="leading-snug">{ev}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {i < power.hierarchy.length - 1 && (
                  <div className="ml-10 mt-3 flex items-center gap-2 text-xs text-[#3a4555]">
                    <div className="w-6 border-t border-dashed border-[#2a3545]" />
                    <span>↓ defers to above</span>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Key insight */}
      <div className="bg-[#141824] border border-[#ffcc0030] rounded-xl p-4 sm:p-5">
        <div className="classified-header text-[#ffcc00] text-xs mb-2">Key Insight</div>
        <p className="text-[#c8d0dc] text-sm leading-relaxed">{power.keyInsight}</p>
      </div>

      {/* Deference map */}
      {Object.keys(power.deferenceMap).length > 0 && (
        <div className="bg-[#141824] border border-[#1e2836] rounded-xl p-4 sm:p-5">
          <div className="classified-header text-[#7a8499] mb-3 text-xs">Deference Map</div>
          <div className="space-y-2">
            {Object.entries(power.deferenceMap).map(([person, deferredTo]) => (
              deferredTo.length > 0 && (
                <div key={person} className="flex items-center gap-2 text-sm flex-wrap">
                  <span className="text-[#c8d0dc]">{person}</span>
                  <span className="text-[#3a4555]">→ defers to →</span>
                  <div className="flex gap-1 flex-wrap">
                    {deferredTo.map((t) => (
                      <span key={t} className="text-xs px-2 py-0.5 rounded bg-[#ffcc0015] text-[#ffcc00]">{t}</span>
                    ))}
                  </div>
                </div>
              )
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
