import { useAnalysisStore } from '../../stores/analysisStore';
import { AppView } from '../../types';

const NAV_ITEMS: { view: AppView; icon: string; label: string }[] = [
  { view: 'upload', icon: '📋', label: 'Analyze' },
  { view: 'history', icon: '🗂️', label: 'History' },
  { view: 'settings', icon: '⚙️', label: 'Settings' },
];

interface Props {
  isOpen: boolean;
  onClose: () => void;
}

export function Sidebar({ isOpen, onClose }: Props) {
  const { currentView, setCurrentView, storedMeetings } = useAnalysisStore();

  const handleNav = (view: AppView) => {
    setCurrentView(view);
    onClose();
  };

  return (
    <>
      {/* Desktop sidebar — always visible on lg+ */}
      <aside className="hidden lg:flex w-16 shrink-0 bg-[#0a0a10] border-r border-[#1e2836] flex-col items-center py-4 gap-1">
        {/* Logo */}
        <div className="mb-4 w-10 h-10 flex items-center justify-center">
          <span className="text-2xl">👁️</span>
        </div>

        {NAV_ITEMS.map(({ view, icon, label }) => (
          <button
            key={view}
            onClick={() => handleNav(view)}
            title={label}
            className={`
              w-10 h-10 rounded-lg flex flex-col items-center justify-center gap-0.5 transition-all duration-150 relative group
              ${currentView === view
                ? 'bg-[#1e2836] text-white'
                : 'text-[#7a8499] hover:bg-[#141824] hover:text-[#c8d0dc]'
              }
            `}
          >
            <span className="text-lg leading-none">{icon}</span>
            {view === 'history' && storedMeetings.length > 0 && (
              <span className="absolute -top-1 -right-1 w-4 h-4 bg-[#4488ff] rounded-full text-white text-xs flex items-center justify-center">
                {storedMeetings.length > 9 ? '9+' : storedMeetings.length}
              </span>
            )}
            {/* Tooltip */}
            <span className="absolute left-full ml-2 px-2 py-1 bg-[#1e2836] text-white text-xs rounded whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none z-50">
              {label}
            </span>
          </button>
        ))}

        <div className="flex-1" />

        {/* ThirdEye branding */}
        <div className="text-[#2a3545] text-xs font-bold" style={{ writingMode: 'vertical-rl', textOrientation: 'mixed', transform: 'rotate(180deg)' }}>
          THIRDEYE
        </div>
      </aside>

      {/* Mobile drawer — slides in from left */}
      <aside
        className={`
          fixed top-0 left-0 h-full w-64 bg-[#0a0a10] border-r border-[#1e2836] z-50
          flex flex-col py-6 px-4 gap-1
          transition-transform duration-300 ease-in-out
          lg:hidden
          ${isOpen ? 'translate-x-0' : '-translate-x-full'}
        `}
      >
        {/* Header */}
        <div className="flex items-center justify-between mb-6 px-2">
          <div className="flex items-center gap-2">
            <span className="text-2xl">👁️</span>
            <div>
              <div className="text-white font-bold">ThirdEye</div>
              <div className="text-[#4488ff] text-xs">Meeting Intelligence</div>
            </div>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 flex items-center justify-center rounded-lg text-[#7a8499] hover:text-white hover:bg-[#1e2836] transition-colors"
          >
            ✕
          </button>
        </div>

        {/* Nav items */}
        {NAV_ITEMS.map(({ view, icon, label }) => (
          <button
            key={view}
            onClick={() => handleNav(view)}
            className={`
              w-full flex items-center gap-3 px-3 py-3 rounded-xl transition-all duration-150 text-left relative
              ${currentView === view
                ? 'bg-[#1e2836] text-white'
                : 'text-[#7a8499] hover:bg-[#141824] hover:text-[#c8d0dc]'
              }
            `}
          >
            <span className="text-xl">{icon}</span>
            <span className="font-medium">{label}</span>
            {view === 'history' && storedMeetings.length > 0 && (
              <span className="ml-auto w-5 h-5 bg-[#4488ff] rounded-full text-white text-xs flex items-center justify-center">
                {storedMeetings.length > 9 ? '9+' : storedMeetings.length}
              </span>
            )}
          </button>
        ))}

        <div className="flex-1" />
        <div className="text-[#2a3545] text-xs font-bold text-center tracking-widest">
          THIRDEYE
        </div>
      </aside>
    </>
  );
}
