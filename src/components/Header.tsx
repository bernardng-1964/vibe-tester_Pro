import React from 'react';

interface HeaderProps {
  onOpenSearch: () => void;
  onOpenNotifications: () => void;
  onOpenSettings: () => void;
  onOpenProModal: () => void;
  onOpenAuth: () => void;
  onOpenShortcuts?: () => void;
  unreadNotificationsCount: number;
  isSignedIn: boolean;
  activeNav: string;
  setActiveNav: (nav: string) => void;
  isMobileMenuOpen: boolean;
  setIsMobileMenuOpen: React.Dispatch<React.SetStateAction<boolean>>;
}

export const Header: React.FC<HeaderProps> = ({
  onOpenSearch,
  onOpenNotifications,
  onOpenSettings,
  onOpenProModal,
  onOpenAuth,
  onOpenShortcuts,
  unreadNotificationsCount,
  isSignedIn,
  activeNav,
  setActiveNav,
  isMobileMenuOpen,
  setIsMobileMenuOpen,
}) => {
  return (
    <header className="bg-white w-full sticky top-0 z-40 border-b border-[#E0E3EB] shadow-xs">
      <div className="flex justify-between items-center px-4 md:px-6 py-3 max-w-[1440px] mx-auto">
        {/* Brand & Search Group */}
        <div className="flex items-center gap-6 md:gap-8">
          {/* Brand */}
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="flex items-center gap-2 text-[#0049db] font-bold text-2xl tracking-tight select-none cursor-pointer"
            id="header-brand-logo"
          >
            <span
              className="material-symbols-outlined font-bold text-[32px] text-[#2962FF]"
              style={{ fontVariationSettings: "'FILL' 1" }}
            >
              waterfall_chart
            </span>
            <span className="text-[#181c21] font-bold text-xl tracking-tight">
              Trade<span className="text-[#2962FF]">Flow</span>
            </span>
          </a>

          {/* Search Bar */}
          <button
            onClick={onOpenSearch}
            className="relative hidden md:flex items-center w-64 bg-[#f1f4fb] hover:bg-[#ebeef5] rounded-full px-4 py-2 transition-all cursor-pointer text-left border border-transparent focus:border-[#2962FF]"
            id="header-search-bar"
          >
            <span className="material-symbols-outlined text-[#737687] text-[20px] mr-2 select-none">
              search
            </span>
            <span className="text-sm text-[#737687] flex-1">Search (Ctrl+K)</span>
            <kbd className="hidden lg:inline-block text-[10px] bg-white border border-[#E0E3EB] rounded px-1.5 py-0.5 text-[#6A6D78] font-mono">
              ⌘K
            </kbd>
          </button>
        </div>

        {/* Navigation Links (Desktop) */}
        <nav className="hidden md:flex items-center gap-6">
          {['Products', 'Community', 'Markets', 'Brokers'].map((item) => {
            const isActive = activeNav === item;
            return (
              <button
                key={item}
                onClick={() => setActiveNav(item)}
                id={`nav-link-${item.toLowerCase()}`}
                className={`transition-colors text-sm font-medium cursor-pointer ${
                  isActive
                    ? 'text-[#2962FF] font-bold border-b-2 border-[#2962FF] pb-1'
                    : 'text-[#434656] hover:text-[#0049db]'
                }`}
              >
                {item}
              </button>
            );
          })}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-3 md:gap-4">
          {/* Icon Actions */}
          <div className="flex items-center gap-1 sm:gap-2">
            {/* Search icon for mobile */}
            <button
              onClick={onOpenSearch}
              id="header-mobile-search-btn"
              className="md:hidden p-2 text-[#434656] hover:bg-[#f1f4fb] rounded-full transition-all cursor-pointer"
              title="Search tickers"
            >
              <span className="material-symbols-outlined text-[22px]">search</span>
            </button>

            {/* Notifications button */}
            <button
              onClick={onOpenNotifications}
              id="header-notifications-btn"
              className="relative p-2 text-[#434656] hover:bg-[#f1f4fb] rounded-full transition-all active:scale-95 duration-100 cursor-pointer"
              title="Notifications"
            >
              <span className="material-symbols-outlined text-[22px]">notifications</span>
              {unreadNotificationsCount > 0 && (
                <span className="absolute top-1 right-1 bg-[#F23645] text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
                  {unreadNotificationsCount}
                </span>
              )}
            </button>

            {/* Settings button */}
            <button
              onClick={onOpenSettings}
              id="header-settings-btn"
              className="p-2 text-[#434656] hover:bg-[#f1f4fb] rounded-full transition-all active:scale-95 duration-100 cursor-pointer"
              title="Settings"
            >
              <span className="material-symbols-outlined text-[22px]">settings</span>
            </button>

            {/* Keyboard Shortcuts button */}
            {onOpenShortcuts && (
              <button
                onClick={onOpenShortcuts}
                id="header-shortcuts-btn"
                className="p-2 text-[#434656] hover:bg-[#f1f4fb] rounded-full transition-all active:scale-95 duration-100 cursor-pointer hidden sm:flex"
                title="Keyboard Shortcuts (?)"
              >
                <span className="material-symbols-outlined text-[22px]">keyboard</span>
              </button>
            )}
          </div>

          {/* Auth Buttons */}
          <div className="hidden sm:flex items-center gap-3">
            {isSignedIn ? (
              <button
                onClick={onOpenAuth}
                id="header-user-profile-btn"
                className="flex items-center gap-2 text-sm font-medium text-[#181c21] hover:text-[#2962FF] transition-colors"
              >
                <div className="w-7 h-7 rounded-full bg-[#2962FF] text-white flex items-center justify-center text-xs font-bold">
                  TF
                </div>
                <span>Pro Trader</span>
              </button>
            ) : (
              <button
                onClick={onOpenAuth}
                id="header-signin-btn"
                className="text-[#434656] text-sm font-medium hover:text-[#2962FF] transition-colors px-2 cursor-pointer"
              >
                Sign In
              </button>
            )}

            <button
              onClick={onOpenProModal}
              id="header-get-started-btn"
              className="bg-[#2962FF] text-white px-4 py-2 rounded-md text-sm font-medium hover:bg-[#0049db] transition-colors active:scale-95 duration-100 shadow-sm cursor-pointer"
            >
              Get Started
            </button>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            id="header-mobile-menu-toggle"
            className="md:hidden p-2 text-[#181c21] rounded-lg hover:bg-[#f1f4fb]"
          >
            <span className="material-symbols-outlined text-[24px]">
              {isMobileMenuOpen ? 'close' : 'menu'}
            </span>
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {isMobileMenuOpen && (
        <div className="md:hidden border-t border-[#E0E3EB] bg-white px-4 py-4 space-y-3 animate-in slide-in-from-top duration-150">
          <nav className="flex flex-col gap-2">
            {['Products', 'Community', 'Markets', 'Brokers'].map((item) => (
              <button
                key={item}
                onClick={() => {
                  setActiveNav(item);
                  setIsMobileMenuOpen(false);
                }}
                className={`text-left px-3 py-2 rounded-lg text-sm font-medium ${
                  activeNav === item ? 'bg-[#2962FF]/10 text-[#2962FF] font-bold' : 'text-[#434656]'
                }`}
              >
                {item}
              </button>
            ))}
          </nav>
          <div className="pt-3 border-t border-[#E0E3EB] flex flex-col gap-2">
            <button
              onClick={() => {
                onOpenAuth();
                setIsMobileMenuOpen(false);
              }}
              className="w-full text-center py-2 text-sm font-medium text-[#434656] border border-[#E0E3EB] rounded-lg"
            >
              {isSignedIn ? 'Account Profile' : 'Sign In'}
            </button>
            <button
              onClick={() => {
                onOpenProModal();
                setIsMobileMenuOpen(false);
              }}
              className="w-full text-center py-2 text-sm font-medium text-white bg-[#2962FF] rounded-lg"
            >
              Get Started
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
