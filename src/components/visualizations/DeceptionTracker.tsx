import { DeceptionAnalysis } from '../../types';

interface Props {
  deception: DeceptionAnalysis;
}

export function DeceptionTracker({ deception }: Props) {
  if (!deception || !deception.evasions) return null;

  return (
    <div className="space-y-6">
      <div className="bg-[#141824] border border-[#1e2836] rounded-xl p-6">
        <div className="flex items-center gap-2 mb-4">
          <span className="text-xl">🕵️</span>
          <div>
            <div className="classified-header text-[#ff4444] text-xs">Evasions & Deflections</div>
            <h3 className="text-white font-bold text-lg">Transparency Score: {deception.overallTransparencyScore}/100</h3>
          </div>
        </div>

        <div className="w-full h-2 bg-[#1e2836] rounded-full mb-6 overflow-hidden">
          <div 
            className="h-full transition-all duration-1000 ease-out"
            style={{ 
              width: `${deception.overallTransparencyScore}%`,
              background: deception.overallTransparencyScore > 70 ? '#44cc88' : deception.overallTransparencyScore > 40 ? '#ffcc00' : '#ff4444'
            }}
          />
        </div>

        <div className="space-y-4">
          {deception.evasions.map((evasion, i) => (
            <div key={i} className="bg-[#0c0c14] border border-[#1e2836] rounded-lg p-4">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                <div className="flex items-center gap-2">
                  <span className="font-medium text-white text-sm">{evasion.speaker}</span>
                  <span className="text-xs px-2 py-0.5 rounded-full" style={{ background: '#ff444415', color: '#ff4444', border: '1px solid #ff444440' }}>
                    {evasion.tactic}
                  </span>
                </div>
              </div>

              {evasion.evidence.map((ev, j) => (
                <div key={j} className="mb-3">
                  <blockquote className="text-sm italic text-[#c8d0dc] border-l-2 border-[#ff4444] pl-3 mb-2">
                    "{ev.quote}"
                  </blockquote>
                  <p className="text-xs text-[#7a8499]">{ev.explanation}</p>
                </div>
              ))}

              <div className="mt-4 pt-3 border-t border-[#1e2836]">
                <div className="classified-header text-[#ff4444] text-[0.65rem] mb-1">Hidden Truth / Intent</div>
                <p className="text-sm text-white">{evasion.hiddenTruth}</p>
              </div>
            </div>
          ))}

          {deception.evasions.length === 0 && (
            <div className="text-center py-6">
              <span className="text-3xl mb-2 block">✓</span>
              <p className="text-[#c8d0dc]">No significant evasions detected.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
