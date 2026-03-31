import { JargonAnalysis } from '../../types';

interface Props {
  jargon: JargonAnalysis;
}

export function JargonTranslator({ jargon }: Props) {
  if (!jargon || !jargon.translations) return null;

  return (
    <div className="space-y-6">
      <div className="bg-[#141824] border border-[#1e2836] rounded-xl p-6">
        <div className="flex items-center gap-2 mb-4">
          <span className="text-xl">🔤</span>
          <div>
            <div className="classified-header text-[#88ccff] text-xs">Subtext Translation</div>
            <h3 className="text-white font-bold text-lg">BS Index: {jargon.bsIndex}/100</h3>
          </div>
        </div>

        <div className="w-full h-2 bg-[#1e2836] rounded-full mb-6 overflow-hidden">
          <div 
            className="h-full transition-all duration-1000 ease-out"
            style={{ 
              width: `${jargon.bsIndex}%`,
              background: jargon.bsIndex > 70 ? '#ff4444' : jargon.bsIndex > 40 ? '#ffcc00' : '#44cc88'
            }}
          />
        </div>

        <div className="space-y-4">
          {jargon.translations.map((translation, i) => (
            <div key={i} className="bg-[#0c0c14] border border-[#1e2836] rounded-lg p-4 transition-all hover:border-[#88ccff60]">
              <div className="font-medium text-white text-sm mb-2">{translation.speaker} literally said:</div>
              <blockquote className="text-sm text-[#7a8499] border-l-2 border-[#3a4555] pl-3 mb-4">
                "{translation.phraseUsed}"
              </blockquote>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="bg-[#88ccff05] border border-[#88ccff20] rounded-lg p-3">
                  <div className="classified-header text-[#88ccff] text-[0.65rem] mb-1">Brutally Honest Translation</div>
                  <p className="text-sm text-white font-medium">{translation.literalTranslation}</p>
                </div>
                <div className="bg-[#1a2133] border border-[#2a3545] rounded-lg p-3">
                  <div className="classified-header text-[#c8d0dc] text-[0.65rem] mb-1">Structural Intent</div>
                  <p className="text-sm text-[#c8d0dc]">{translation.intent}</p>
                </div>
              </div>
            </div>
          ))}

          {jargon.translations.length === 0 && (
            <div className="text-center py-6">
              <span className="text-3xl mb-2 block">✓</span>
              <p className="text-[#c8d0dc]">Direct, literal communication detected. Minimum jargon used.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
