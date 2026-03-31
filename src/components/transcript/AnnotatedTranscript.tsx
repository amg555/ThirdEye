import { AnnotatedTranscriptEntry, Annotation } from '../../types';
import { useAnalysisStore } from '../../stores/analysisStore';
import { AnnotationFilter } from './AnnotationFilter';
import { AnnotationTooltip } from './AnnotationTooltip';
import { SPEAKER_COLORS } from '../../lib/colors';
import { getInitials } from '../../lib/utils';

interface Props {
  entries: AnnotatedTranscriptEntry[];
  speakers: string[];
}

function getSpeakerColor(name: string, speakers: string[]): string {
  const idx = speakers.indexOf(name);
  return SPEAKER_COLORS[idx % SPEAKER_COLORS.length];
}

function getPowerScore(name: string, report: ReturnType<typeof useAnalysisStore.getState>['report']): number | null {
  if (!report) return null;
  const found = report.powerAnalysis.hierarchy.find(h => h.speaker === name);
  return found?.powerScore ?? null;
}

export function AnnotatedTranscript({ entries, speakers }: Props) {
  const { annotationFilters, report } = useAnalysisStore();

  return (
    <div className="flex flex-col h-full">
      <AnnotationFilter />

      {/* Legend */}
      <div className="px-3 sm:px-4 py-2 border-b border-[#1e2836] bg-[#0c0c14] shrink-0">
        <div className="classified-header text-[#7a8499] mb-0.5 text-xs">Intelligence Document — Meeting Transcript</div>
        <p className="text-xs text-[#7a8499] hidden sm:block">Hover over colored text to reveal hidden dynamics. Each color corresponds to a different analyst.</p>
      </div>

      {/* Transcript entries */}
      <div className="flex-1 overflow-y-auto px-2 sm:px-4 py-3 sm:py-4 space-y-1">
        {entries.map((entry) => {
          const color = getSpeakerColor(entry.speaker, speakers);
          const powerScore = getPowerScore(entry.speaker, report);
          const filteredAnnotations = entry.annotations.filter(a => annotationFilters[a.type]);
          const hasAnnotations = filteredAnnotations.length > 0;

          return (
            <TranscriptRow
              key={entry.id}
              entry={entry}
              color={color}
              powerScore={powerScore}
              filteredAnnotations={filteredAnnotations}
              hasAnnotations={hasAnnotations}
              speakers={speakers}
            />
          );
        })}
      </div>
    </div>
  );
}

interface RowProps {
  entry: AnnotatedTranscriptEntry;
  color: string;
  powerScore: number | null;
  filteredAnnotations: Annotation[];
  hasAnnotations: boolean;
  speakers: string[];
}

function TranscriptRow({ entry, color, powerScore, filteredAnnotations, hasAnnotations }: RowProps) {
  const rendered = renderAnnotatedText(entry.text, filteredAnnotations);

  return (
    <div
      className={`transcript-entry flex gap-2 sm:gap-3 py-2 px-2 rounded-lg border-l-2 transition-colors ${
        hasAnnotations ? '' : 'border-transparent'
      }`}
      style={hasAnnotations ? { borderLeftColor: filteredAnnotations[0]?.color || 'transparent' } : undefined}
    >
      {/* Annotation dots in left margin — hidden on tiny screens */}
      <div className="hidden sm:flex flex-col items-center gap-1 pt-1 w-3 shrink-0">
        {filteredAnnotations.slice(0, 4).map((ann, dotIdx) => (
          <div
            key={dotIdx}
            className="w-2 h-2 rounded-full shrink-0"
            style={{ background: ann.color }}
            title={ann.analyst}
          />
        ))}
      </div>

      {/* Speaker badge */}
      <div className="w-16 sm:w-24 md:w-28 shrink-0 flex flex-col items-end gap-0.5 pt-0.5">
        <div className="flex items-center gap-1 sm:gap-1.5">
          <div
            className="w-4 h-4 sm:w-5 sm:h-5 rounded-full flex items-center justify-center text-xs font-bold"
            style={{ background: `${color}30`, color, border: `1px solid ${color}60` }}
          >
            {getInitials(entry.speaker)}
          </div>
          <span className="text-xs font-semibold truncate max-w-[40px] sm:max-w-none" style={{ color }}>
            {entry.speaker.split(' ')[0]}
          </span>
        </div>
        {powerScore !== null && (
          <span
            className="text-xs px-1 py-0 rounded classified-header hidden sm:block"
            style={{ background: '#1e2836', color: '#7a8499', fontSize: '0.6rem' }}
          >
            PWR {powerScore}
          </span>
        )}
        {entry.timestamp && (
          <span className="text-xs text-[#3a4555] hidden sm:block">{entry.timestamp}</span>
        )}
      </div>

      {/* Text content */}
      <div className="flex-1 min-w-0">
        <p className="text-[#c8d0dc] text-xs sm:text-sm leading-relaxed">
          {rendered}
        </p>
        {/* Mobile: show annotation dots inline below text */}
        {hasAnnotations && (
          <div className="flex gap-1 mt-1 sm:hidden">
            {filteredAnnotations.slice(0, 4).map((ann, dotIdx) => (
              <div
                key={dotIdx}
                className="w-1.5 h-1.5 rounded-full"
                style={{ background: ann.color }}
                title={ann.analyst}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

function renderAnnotatedText(text: string, annotations: Annotation[]): React.ReactNode {
  if (annotations.length === 0) return text;

  const highlights: Array<{ start: number; end: number; annotation: Annotation }> = [];

  for (const ann of annotations) {
    if (!ann.highlightText) continue;
    const idx = text.toLowerCase().indexOf(ann.highlightText.toLowerCase());
    if (idx === -1) continue;
    highlights.push({ start: idx, end: idx + ann.highlightText.length, annotation: ann });
  }

  if (highlights.length === 0) {
    if (annotations.length > 0) {
      return (
        <AnnotationTooltip annotation={annotations[0]}>
          <span>{text}</span>
        </AnnotationTooltip>
      );
    }
    return text;
  }

  // Sort highlights by start position
  highlights.sort((a, b) => a.start - b.start);

  const segments: React.ReactNode[] = [];
  let cursor = 0;

  for (const h of highlights) {
    if (h.start > cursor) {
      segments.push(text.slice(cursor, h.start));
    }
    const phrase = text.slice(h.start, h.end);
    segments.push(
      <AnnotationTooltip key={h.start} annotation={h.annotation}>
        <span
          className={`annotation-highlight annotation-${h.annotation.type}`}
          style={{ borderBottomColor: h.annotation.color }}
        >
          {phrase}
        </span>
      </AnnotationTooltip>
    );
    cursor = h.end;
  }

  if (cursor < text.length) {
    segments.push(text.slice(cursor));
  }

  return <>{segments}</>;
}
