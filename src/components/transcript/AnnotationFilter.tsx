import { useAnalysisStore } from '../../stores/analysisStore';
import { ANNOTATION_COLORS, ANNOTATION_LABELS } from '../../lib/colors';

const FILTER_TYPES = [
  { key: 'power_move', icon: '👑' },
  { key: 'tension', icon: '⚡' },
  { key: 'hidden_agenda', icon: '🎭' },
  { key: 'alliance_signal', icon: '🤝' },
  { key: 'emotion_shift', icon: '💭' },
  { key: 'decision', icon: '⚖️' },
  { key: 'avoidance', icon: '🔮' },
];

export function AnnotationFilter() {
  const { annotationFilters, setAnnotationFilter, resetAnnotationFilters } = useAnalysisStore();
  const allOn = Object.values(annotationFilters).every(Boolean);

  return (
    <div className="sticky top-0 z-10 bg-[#0c0c14] border-b border-[#1e2836] py-2 px-3 sm:py-3 sm:px-4 shrink-0">
      <div className="flex items-center gap-1.5 sm:gap-2 overflow-x-auto scrollbar-none">
        <span className="classified-header text-[#7a8499] shrink-0 text-xs hidden sm:block">Show:</span>
        {FILTER_TYPES.map(({ key, icon }) => {
          const active = annotationFilters[key];
          const color = ANNOTATION_COLORS[key];
          return (
            <button
              key={key}
              onClick={() => setAnnotationFilter(key, !active)}
              title={ANNOTATION_LABELS[key]}
              className="flex items-center gap-1 sm:gap-1.5 px-2 sm:px-2.5 py-1 rounded-full text-xs font-medium transition-all duration-150 shrink-0"
              style={
                active
                  ? { background: `${color}20`, color, border: `1px solid ${color}40` }
                  : { background: '#141824', color: '#7a8499', border: '1px solid #1e2836' }
              }
            >
              <span>{icon}</span>
              {/* Label hidden on very small screens */}
              <span className="hidden sm:inline">{ANNOTATION_LABELS[key]}</span>
            </button>
          );
        })}
        <button
          onClick={resetAnnotationFilters}
          className="ml-auto text-xs text-[#7a8499] hover:text-[#c8d0dc] transition-colors shrink-0 whitespace-nowrap"
        >
          {allOn ? 'Hide All' : 'Show All'}
        </button>
      </div>
    </div>
  );
}
