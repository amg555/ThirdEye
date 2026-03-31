import { useState, useRef, useCallback } from 'react';
import { useAnalysisStore, runDemoAnalysis } from '../stores/analysisStore';
import { DEMO_TRANSCRIPT_TEXT } from '../data/demoTranscript';

function detectFormat(text: string): string {
  if (text.startsWith('WEBVTT')) return 'WebVTT (Zoom)';
  if (/\d+:\d+:\d+/.test(text.split('\n')[0]) && text.includes('Transcript')) return 'Google Meet';
  if (text.includes('Otter.ai') || text.includes('otter.ai')) return 'Otter.ai';
  if (/^[A-Za-z\s]+:\s*.+/m.test(text)) return 'Plain Text';
  return 'Generic';
}

function detectSpeakers(text: string): string[] {
  const speakers = new Set<string>();
  const lines = text.split('\n');
  for (const line of lines) {
    const match = line.match(/^([A-Za-z][A-Za-z\s]{1,30}):\s*.+/);
    if (match) speakers.add(match[1].trim());
  }
  return Array.from(speakers).slice(0, 15);
}

const ANALYSTS = [
  { icon: '👑', label: 'Power Mapper', color: '#ffcc00' },
  { icon: '⚡', label: 'Tension Detector', color: '#ff4444' },
  { icon: '🎭', label: 'Hidden Agenda', color: '#aa66ff' },
  { icon: '🤝', label: 'Alliance Mapper', color: '#4488ff' },
  { icon: '💭', label: 'Emotional Radar', color: '#ff66aa' },
  { icon: '⚖️', label: 'Decision Tracker', color: '#44cc88' },
  { icon: '🕵️', label: 'Deception Analyst', color: '#ff4444' },
  { icon: '🔤', label: 'Jargon Decoder', color: '#88ccff' },
  { icon: '🔮', label: 'Fortune Teller', color: '#cc8800' },
];

const REVEALS = [
  { icon: '👑', text: 'Who holds real power vs. perceived authority' },
  { icon: '⚡', text: 'Hidden tensions, passive aggression, coded conflicts' },
  { icon: '🎭', text: "What people REALLY want vs. what they say they want" },
  { icon: '🤝', text: 'Coalitions, factions, and who is isolated' },
  { icon: '💭', text: 'Emotional arcs and turning points for each person' },
  { icon: '⚖️', text: 'Real decisions vs. theater, with follow-through probabilities' },
  { icon: '🕵️', text: 'Deflections, non-answers, and evasive behaviors' },
  { icon: '🔤', text: 'Corporate jargon translated back to literal intent' },
  { icon: '🔮', text: 'Predictions: who will leave, what will fail, what comes next' },
  { icon: '📋', text: 'Annotated transcript with color-coded hidden dynamics' },
];

export function Upload() {
  const { startAnalysis, setCurrentView, isAnalyzing } = useAnalysisStore();
  const [transcriptText, setTranscriptText] = useState('');
  const [isDragging, setIsDragging] = useState(false);
  const [fileName, setFileName] = useState('');
  const [activeInput, setActiveInput] = useState<'paste' | 'upload'>('paste');
  const fileRef = useRef<HTMLInputElement>(null);
  const store = useAnalysisStore();

  const detectedFormat = transcriptText ? detectFormat(transcriptText) : null;
  const detectedSpeakers = transcriptText ? detectSpeakers(transcriptText) : [];
  const wordCount = transcriptText.trim().split(/\s+/).filter(Boolean).length;

  const handleFile = useCallback((file: File) => {
    setFileName(file.name);
    const reader = new FileReader();
    reader.onload = (e) => {
      setTranscriptText((e.target?.result as string) || '');
      setActiveInput('upload');
    };
    reader.readAsText(file);
  }, []);

  const handleDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault();
      setIsDragging(false);
      const file = e.dataTransfer.files[0];
      if (file) handleFile(file);
    },
    [handleFile]
  );

  const handleAnalyze = async () => {
    if (!transcriptText.trim()) return;
    startAnalysis();
    setCurrentView('analysis');
    await runDemoAnalysis(store);
  };

  const handleDemo = async () => {
    setTranscriptText(DEMO_TRANSCRIPT_TEXT);
    setFileName('demo_transcript.txt');
    setActiveInput('paste');
  };

  return (
    <div className="flex flex-col h-full w-full overflow-y-auto overflow-x-hidden">
      {/* Header */}
      <div className="border-b border-[#1e2836] px-4 sm:px-6 lg:px-8 py-6 sm:py-8 shrink-0">
        <div className="max-w-4xl mx-auto w-full">
          <div className="hidden lg:flex items-center gap-3 mb-4">
            <span className="text-3xl">👁️</span>
            <div>
              <h1 className="text-2xl font-bold text-white tracking-tight">ThirdEye</h1>
              <p className="text-[0.62rem] classified-header text-[#4488ff]">Meeting Intelligence Platform</p>
            </div>
          </div>
          <p className="text-[#7a8499] text-sm lg:text-base leading-relaxed">
            Paste or upload a meeting transcript. 9 specialized AI analysts will reveal what
            <em className="text-[#c8d0dc]"> really</em> happened beneath the surface.
          </p>
        </div>
      </div>

      <div className="flex-1 px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
        <div className="max-w-4xl mx-auto w-full space-y-6">

          {/* Analyst badges */}
          <div className="flex flex-wrap gap-2">
            {ANALYSTS.map(({ icon, label, color }) => (
              <div
                key={label}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[0.65rem] font-bold uppercase tracking-wider shrink-0 transition-colors"
                style={{ background: `${color}10`, color, border: `1px solid ${color}20` }}
              >
                <span>{icon}</span>
                <span className="whitespace-nowrap">{label}</span>
              </div>
            ))}
          </div>

          {/* Mobile: tab switcher for paste vs upload */}
          <div className="flex sm:hidden bg-[#141824] border border-[#1e2836] rounded-xl p-1 gap-1">
            <button
              onClick={() => setActiveInput('paste')}
              className={`flex-1 py-2 rounded-lg text-sm font-medium transition-colors ${
                activeInput === 'paste' ? 'bg-[#1e2836] text-white' : 'text-[#7a8499]'
              }`}
            >
              📝 Paste Text
            </button>
            <button
              onClick={() => setActiveInput('upload')}
              className={`flex-1 py-2 rounded-lg text-sm font-medium transition-colors ${
                activeInput === 'upload' ? 'bg-[#1e2836] text-white' : 'text-[#7a8499]'
              }`}
            >
              📂 Upload File
            </button>
          </div>

          {/* Input area */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
            {/* Paste input */}
            <div className={`space-y-2 ${activeInput === 'upload' ? 'hidden sm:block' : ''}`}>
              <label className="classified-header text-[#7a8499] block text-xs">Paste Transcript</label>
              <textarea
                value={transcriptText}
                onChange={(e) => {
                  setTranscriptText(e.target.value);
                  setFileName('');
                  setActiveInput('paste');
                }}
                placeholder={`Speaker Name: Their dialogue here...\nAnother Speaker: Their response...\n\nSupported formats:\n• Plain text (Speaker: Text)\n• Zoom VTT\n• Google Meet transcript\n• Otter.ai export`}
                className="w-full h-48 sm:h-64 bg-[#0c0c14] border border-[#1e2836] rounded-xl p-4 text-sm text-[#c8d0dc] placeholder-[#3a4555] resize-none focus:outline-none focus:border-[#4488ff] transition-colors font-mono"
              />
            </div>

            {/* File upload */}
            <div className={`space-y-2 ${activeInput === 'paste' ? 'hidden sm:block' : ''}`}>
              <label className="classified-header text-[#7a8499] block text-xs">Upload File</label>
              <div
                className={`h-48 sm:h-64 rounded-xl border-2 border-dashed flex flex-col items-center justify-center gap-3 cursor-pointer transition-all duration-200 ${
                  isDragging
                    ? 'border-[#4488ff] bg-[#4488ff10]'
                    : 'border-[#1e2836] hover:border-[#2a3545] bg-[#0c0c14]'
                }`}
                onDrop={handleDrop}
                onDragOver={(e) => { e.preventDefault(); setIsDragging(true); }}
                onDragLeave={() => setIsDragging(false)}
                onClick={() => fileRef.current?.click()}
              >
                <input
                  ref={fileRef}
                  type="file"
                  accept=".txt,.vtt,.srt,.md"
                  className="hidden"
                  onChange={(e) => {
                    const file = e.target.files?.[0];
                    if (file) handleFile(file);
                  }}
                />
                <div className="text-4xl">{fileName ? '📄' : '📂'}</div>
                {fileName ? (
                  <div className="text-center px-4">
                    <div className="text-sm text-white font-medium truncate max-w-full">{fileName}</div>
                    <div className="text-xs text-[#44cc88] mt-1">File loaded ✓</div>
                  </div>
                ) : (
                  <div className="text-center px-4">
                    <div className="text-sm text-[#c8d0dc]">Drop file here or tap to browse</div>
                    <div className="text-xs text-[#7a8499] mt-1">.txt, .vtt, .srt supported</div>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Detection info */}
          {transcriptText && (
            <div className="bg-[#141824] border border-[#1e2836] rounded-xl p-4 fade-in">
              <div className="flex flex-wrap gap-4 sm:gap-6">
                <div>
                  <div className="classified-header text-[#7a8499] mb-1 text-xs">Detected Format</div>
                  <span className="text-sm text-[#44cc88] font-medium">{detectedFormat}</span>
                </div>
                <div>
                  <div className="classified-header text-[#7a8499] mb-1 text-xs">Word Count</div>
                  <span className="text-sm text-white font-medium">{wordCount.toLocaleString()}</span>
                </div>
                <div className="w-full sm:w-auto">
                  <div className="classified-header text-[#7a8499] mb-1 text-xs">
                    Detected Speakers ({detectedSpeakers.length})
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {detectedSpeakers.map((s) => (
                      <span
                        key={s}
                        className="px-2 py-0.5 rounded-full text-xs bg-[#4488ff15] text-[#4488ff] border border-[#4488ff30]"
                      >
                        {s}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Action buttons */}
          <div className="flex flex-col sm:flex-row gap-3">
            <button
              onClick={handleAnalyze}
              disabled={!transcriptText.trim() || isAnalyzing}
              className={`flex items-center justify-center gap-2 px-6 py-3 rounded-xl font-semibold text-sm transition-all duration-200 ${
                transcriptText.trim() && !isAnalyzing
                  ? 'bg-[#4488ff] hover:bg-[#3377ee] text-white shadow-lg shadow-[#4488ff30]'
                  : 'bg-[#1e2836] text-[#3a4555] cursor-not-allowed'
              }`}
            >
              <span>🔍</span>
              <span>{isAnalyzing ? 'Analyzing...' : 'Analyze Meeting'}</span>
            </button>

            <button
              onClick={handleDemo}
              className="flex items-center justify-center gap-2 px-6 py-3 rounded-xl font-semibold text-sm bg-[#141824] border border-[#1e2836] text-[#c8d0dc] hover:border-[#4488ff] hover:text-white transition-all duration-200"
            >
              <span>🎬</span>
              <span>Try Demo Transcript</span>
            </button>
          </div>

          {/* What to expect */}
          <div className="bg-[#141824] border border-[#1e2836] rounded-xl p-4 sm:p-6">
            <h3 className="text-white font-semibold mb-3 sm:mb-4 text-sm sm:text-base">What ThirdEye reveals:</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 sm:gap-3">
              {REVEALS.map(({ icon, text }) => (
                <div key={text} className="flex items-start gap-2 text-sm text-[#7a8499]">
                  <span className="shrink-0 text-base">{icon}</span>
                  <span className="leading-snug">{text}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
