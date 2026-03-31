import { useState, useRef, useEffect } from 'react';
import { Annotation } from '../../types';
import { ANNOTATION_LABELS } from '../../lib/colors';

interface Props {
  annotation: Annotation;
  children: React.ReactNode;
}

export function AnnotationTooltip({ annotation, children }: Props) {
  const [visible, setVisible] = useState(false);
  const [pos, setPos] = useState({ top: 0, left: 0 });
  const spanRef = useRef<HTMLSpanElement>(null);
  const tooltipRef = useRef<HTMLDivElement>(null);

  const handleMouseEnter = () => {
    setVisible(true);
    if (spanRef.current) {
      const rect = spanRef.current.getBoundingClientRect();
      setPos({
        top: rect.top - 8,
        left: rect.left + rect.width / 2,
      });
    }
  };

  return (
    <span
      ref={spanRef}
      className={`annotation-highlight annotation-${annotation.type}`}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={() => setVisible(false)}
    >
      {children}
      {visible && (
        <TooltipPortal annotation={annotation} pos={pos} tooltipRef={tooltipRef} />
      )}
    </span>
  );
}

function TooltipPortal({
  annotation,
  pos,
  tooltipRef,
}: {
  annotation: Annotation;
  pos: { top: number; left: number };
  tooltipRef: React.RefObject<HTMLDivElement | null>;
}) {
  const [mounted, setMounted] = useState(false);
  useEffect(() => { setMounted(true); }, []);

  if (!mounted) return null;

  return (
    <div
      ref={tooltipRef}
      className="fixed z-50 pointer-events-none"
      style={{
        top: pos.top,
        left: pos.left,
        transform: 'translateX(-50%) translateY(-100%)',
        maxWidth: '320px',
        animation: 'fadeIn 0.15s ease',
      }}
    >
      <div
        className="rounded-lg p-3 shadow-2xl text-left"
        style={{
          background: '#0f1520',
          border: `1px solid ${annotation.color}60`,
          boxShadow: `0 8px 32px rgba(0,0,0,0.6), 0 0 0 1px ${annotation.color}20`,
        }}
      >
        <div className="flex items-center gap-2 mb-2">
          <span className="text-sm">{getAnalystIcon(annotation.type)}</span>
          <span className="text-xs font-bold uppercase tracking-wider" style={{ color: annotation.color }}>
            {ANNOTATION_LABELS[annotation.type] || annotation.type}
          </span>
          <span className="text-xs text-[#7a8499]">· {annotation.analyst}</span>
        </div>
        <p className="text-[#c8d0dc] text-xs leading-relaxed">{annotation.note}</p>
      </div>
      {/* Arrow */}
      <div
        className="absolute left-1/2 -translate-x-1/2 -bottom-1.5 w-3 h-3 rotate-45"
        style={{ background: '#0f1520', border: `1px solid ${annotation.color}60`, borderTop: 'none', borderLeft: 'none' }}
      />
    </div>
  );
}

function getAnalystIcon(type: string): string {
  const map: Record<string, string> = {
    power_move: '👑',
    tension: '⚡',
    hidden_agenda: '🎭',
    alliance_signal: '🤝',
    emotion_shift: '💭',
    decision: '⚖️',
    avoidance: '🔮',
  };
  return map[type] || '🔍';
}
