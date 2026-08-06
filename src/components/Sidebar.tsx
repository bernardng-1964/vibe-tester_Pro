import React from 'react';
import { AssetCategory } from '../types';

interface SidebarProps {
  selectedCategory: AssetCategory;
  onSelectCategory: (category: AssetCategory) => void;
  onOpenProModal: () => void;
  onOpenHelpModal: () => void;
  onOpenAuthModal: () => void;
  isSignedIn: boolean;
}

const TABS: { category: AssetCategory; icon: string }[] = [
  { category: 'Indices', icon: 'show_chart' },
  { category: 'Stocks', icon: 'leaderboard' },
  { category: 'Crypto', icon: 'currency_bitcoin' },
  { category: 'Forex', icon: 'currency_exchange' },
  { category: 'Futures', icon: 'timeline' },
  { category: 'Bonds', icon: 'account_balance' },
];

export const Sidebar: React.FC<SidebarProps> = ({
  selectedCategory,
  onSelectCategory,
  onOpenProModal,
  onOpenHelpModal,
  onOpenAuthModal,
  isSignedIn,
}) => {
  return (
    <aside
      className="hidden lg:flex flex-col h-[calc(100vh-80px)] w-64 sticky top-[80px] border-r border-[#E0E3EB] p-3 space-y-2 shrink-0 select-none"
      id="sidebar-container"
    >
      {/* SideNav Header */}
      <div className="px-3 pb-4 mb-2 border-b border-[#E0E3EB]">
        <div className="flex items-center gap-3 mb-1">
          <div className="w-8 h-8 rounded-full bg-[#2962FF]/10 flex items-center justify-center text-[#2962FF]">
            <span className="material-symbols-outlined text-[20px]">explore</span>
          </div>
          <h2 className="text-[20px] font-semibold text-[#181c21] tracking-tight">Markets</h2>
        </div>
        <div className="flex items-center gap-2">
          <p className="text-[12px] text-[#6A6D78]">Live Data</p>
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#089981] opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-[#089981]"></span>
          </span>
        </div>
      </div>

      {/* Nav Tabs */}
      <nav className="flex-1 space-y-1" id="sidebar-tabs-nav">
        {TABS.map(({ category, icon }) => {
          const isSelected = selectedCategory === category;
          return (
            <button
              key={category}
              onClick={() => onSelectCategory(category)}
              id={`sidebar-tab-${category.toLowerCase()}`}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-xs font-semibold uppercase tracking-wider transition-all duration-150 cursor-pointer ${
                isSelected
                  ? 'bg-[#2962FF] text-white shadow-xs font-bold scale-[1.01]'
                  : 'text-[#5a5e6b] hover:bg-[#dfe2e9]/50 hover:text-[#181c21]'
              }`}
            >
              <span className="material-symbols-outlined text-[18px]">{icon}</span>
              <span>{category}</span>
            </button>
          );
        })}
      </nav>

      {/* SideNav Footer */}
      <div className="mt-auto pt-4 border-t border-[#E0E3EB] space-y-1">
        <div className="p-3 bg-[#e5e8ef]/60 rounded-xl mb-3 border border-[#E0E3EB]/80">
          <p className="text-xs font-medium text-[#181c21] mb-2">Unlock full market data</p>
          <button
            onClick={onOpenProModal}
            id="sidebar-upgrade-btn"
            className="w-full text-center text-xs font-semibold tracking-wider text-[#2962FF] border border-[#2962FF] rounded-md py-1.5 hover:bg-[#2962FF]/10 transition-colors cursor-pointer"
          >
            Upgrade to Pro
          </button>
        </div>

        <button
          onClick={onOpenHelpModal}
          id="sidebar-help-btn"
          className="w-full flex items-center gap-3 px-3 py-2 text-[#5a5e6b] hover:bg-[#dfe2e9]/50 hover:text-[#181c21] rounded-xl text-xs font-semibold tracking-wider cursor-pointer"
        >
          <span className="material-symbols-outlined text-[18px]">help</span>
          <span>Help Center</span>
        </button>

        <button
          onClick={onOpenAuthModal}
          id="sidebar-auth-btn"
          className="w-full flex items-center gap-3 px-3 py-2 text-[#5a5e6b] hover:bg-[#dfe2e9]/50 hover:text-[#181c21] rounded-xl text-xs font-semibold tracking-wider cursor-pointer"
        >
          <span className="material-symbols-outlined text-[18px]">
            {isSignedIn ? 'logout' : 'login'}
          </span>
          <span>{isSignedIn ? 'Log Out' : 'Sign In'}</span>
        </button>
      </div>
    </aside>
  );
};
