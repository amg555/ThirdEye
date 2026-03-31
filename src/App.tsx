import { useState } from 'react';
import { useAnalysisStore } from './stores/analysisStore';
import { Sidebar } from './components/ui/Sidebar';
import { Upload } from './pages/Upload';
import { Analysis } from './pages/Analysis';
import { History } from './pages/History';
import { Settings } from './pages/Settings';

export default function App() {
  const { currentView } = useAnalysisStore();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="flex h-screen w-screen overflow-hidden bg-[#0c0c14]">
      {/* Mobile overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black/60 z-40 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />

      {/* Main content */}
      <main className="flex-1 overflow-hidden flex flex-col min-w-0">
        {/* Mobile top bar */}
        <div className="lg:hidden flex items-center gap-3 px-4 py-3 border-b border-[#1e2836] bg-[#0a0a10] shrink-0">
          <button
            onClick={() => setSidebarOpen(true)}
            className="w-9 h-9 flex items-center justify-center rounded-lg text-[#7a8499] hover:text-white hover:bg-[#1e2836] transition-colors"
            aria-label="Open menu"
          >
            <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
              <path d="M2 4h14M2 9h14M2 14h14" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
            </svg>
          </button>
          <span className="text-lg">👁️</span>
          <span className="text-white font-bold tracking-tight">ThirdEye</span>
          <span className="text-[#4488ff] text-xs ml-1 hidden sm:block">Meeting Intelligence</span>
        </div>

        {currentView === 'upload' && <Upload />}
        {currentView === 'analysis' && <Analysis />}
        {currentView === 'history' && <History />}
        {currentView === 'settings' && <Settings />}
      </main>
    </div>
  );
}
