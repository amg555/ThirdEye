interface Tab {
  id: string;
  label: string;
  icon: string;
}

interface Props {
  tabs: Tab[];
  activeTab: string;
  onTabChange: (id: string) => void;
}

export function TabNavigation({ tabs, activeTab, onTabChange }: Props) {
  return (
    <div className="flex overflow-x-auto scrollbar-none border-b border-[#1e2836] bg-[#0a0a10]">
      {tabs.map((tab) => {
        const isActive = activeTab === tab.id;
        return (
          <button
            key={tab.id}
            onClick={() => onTabChange(tab.id)}
            title={tab.label}
            className={`
              flex items-center gap-1.5 sm:gap-2 px-3 sm:px-4 py-2.5 sm:py-3
              text-xs sm:text-sm font-medium whitespace-nowrap shrink-0
              border-b-2 transition-all duration-150
              ${isActive
                ? 'border-[#4488ff] text-white'
                : 'border-transparent text-[#7a8499] hover:text-[#c8d0dc] hover:border-[#2a3545]'
              }
            `}
          >
            <span className="text-sm sm:text-base leading-none">{tab.icon}</span>
            {/* Full label on sm+, icon-only hint on xs for long labels */}
            <span className="hidden xs:inline sm:inline">{tab.label}</span>
            {/* Show truncated label always for very small screens */}
            <span className="xs:hidden sm:hidden">{tab.label.split(' ')[0]}</span>
          </button>
        );
      })}
    </div>
  );
}
