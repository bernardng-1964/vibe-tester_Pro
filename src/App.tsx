import React, { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { Sidebar } from './components/Sidebar';
import { MarketTable } from './components/MarketTable';
import { MarketNews } from './components/MarketNews';
import { Footer } from './components/Footer';
import { SearchModal } from './components/SearchModal';
import { DeepChartModal } from './components/DeepChartModal';
import { ProUpgradeModal } from './components/ProUpgradeModal';
import { SettingsModal } from './components/SettingsModal';
import { NotificationsModal } from './components/NotificationsModal';
import { HelpCenterModal } from './components/HelpCenterModal';
import { LegalModal } from './components/LegalModals';
import { AuthModal } from './components/AuthModal';
import { TickerTape } from './components/TickerTape';
import { KeyboardShortcutsModal } from './components/KeyboardShortcutsModal';

import { AssetCategory, MarketItem, UserAlert, UserOrder, MarketNewsItem } from './types';
import { INITIAL_MARKET_DATA, INITIAL_NEWS } from './data/marketData';

export default function App() {
  // Navigation & Category state
  const [activeNav, setActiveNav] = useState<string>('Markets');
  const [selectedCategory, setSelectedCategory] = useState<AssetCategory>('Indices');
  const [selectedRegion, setSelectedRegion] = useState<string>('Global');
  const [isRegionDropdownOpen, setIsRegionDropdownOpen] = useState<boolean>(false);

  // Market items & Watchlist
  const [marketItems, setMarketItems] = useState<MarketItem[]>(INITIAL_MARKET_DATA);
  const [watchlistIds, setWatchlistIds] = useState<string[]>(['spx', 'ndx', 'aapl', 'btc']);

  // Flash updates tracking for live feel
  const [lastUpdatedItemId, setLastUpdatedItemId] = useState<string | undefined>(undefined);
  const [lastUpdatedType, setLastUpdatedType] = useState<'up' | 'down' | undefined>(undefined);

  // User orders and alerts
  const [orders, setOrders] = useState<UserOrder[]>([]);
  const [alerts, setAlerts] = useState<UserAlert[]>([]);
  const [unreadCount, setUnreadCount] = useState<number>(3);
  const [isSignedIn, setIsSignedIn] = useState<boolean>(false);

  // Modals state
  const [isSearchOpen, setIsSearchOpen] = useState<boolean>(false);
  const [selectedDeepItem, setSelectedDeepItem] = useState<MarketItem | null>(null);
  const [isProOpen, setIsProOpen] = useState<boolean>(false);
  const [isSettingsOpen, setIsSettingsOpen] = useState<boolean>(false);
  const [isNotificationsOpen, setIsNotificationsOpen] = useState<boolean>(false);
  const [isHelpOpen, setIsHelpOpen] = useState<boolean>(false);
  const [isAuthOpen, setIsAuthOpen] = useState<boolean>(false);
  const [isShortcutsOpen, setIsShortcutsOpen] = useState<boolean>(false);
  const [legalModalType, setLegalModalType] = useState<'privacy' | 'terms' | 'risk' | 'cookie' | null>(null);
  const [selectedNewsArticle, setSelectedNewsArticle] = useState<MarketNewsItem | null>(null);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState<boolean>(false);

  // Preferences
  const [refreshIntervalSec, setRefreshIntervalSec] = useState<number>(3);
  const [soundEnabled, setSoundEnabled] = useState<boolean>(false);
  const [currency, setCurrency] = useState<string>('USD');

  // Keyboard shortcut listener
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Don't trigger if user is typing in an input
      const activeTag = document.activeElement?.tagName.toLowerCase();
      if (activeTag === 'input' || activeTag === 'textarea' || activeTag === 'select') {
        return;
      }

      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        setIsSearchOpen((prev) => !prev);
      } else if (e.key === '?') {
        e.preventDefault();
        setIsShortcutsOpen((prev) => !prev);
      } else if (e.key === '1') {
        setSelectedCategory('Indices');
      } else if (e.key === '2') {
        setSelectedCategory('Stocks');
      } else if (e.key === '3') {
        setSelectedCategory('Crypto');
      } else if (e.key === '4') {
        setSelectedCategory('Forex');
      } else if (e.key === '5') {
        setSelectedCategory('Futures');
      } else if (e.key === '6') {
        setSelectedCategory('Bonds');
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  // Live price tick simulation interval
  useEffect(() => {
    if (refreshIntervalSec <= 0) return;

    const timer = setInterval(() => {
      setMarketItems((prevItems) => {
        if (prevItems.length === 0) return prevItems;

        // Pick a random instrument to tick
        const randomIndex = Math.floor(Math.random() * prevItems.length);
        const target = prevItems[randomIndex];

        // Random price fluctuation (-0.35% to +0.35%)
        const pctChange = (Math.random() - 0.48) * 0.007;
        const priceDelta = target.price * pctChange;
        const newPrice = Number(Math.max(0.01, target.price + priceDelta).toFixed(2));
        const newChange = Number((target.change + priceDelta).toFixed(2));
        const newChangePercent = Number(
          (((newPrice - target.open) / target.open) * 100).toFixed(2)
        );

        const isUp = priceDelta >= 0;
        setLastUpdatedItemId(target.id);
        setLastUpdatedType(isUp ? 'up' : 'down');

        // Update sparkline
        const newSpark = [...target.sparkline.slice(1), newPrice];

        const updated = prevItems.map((item, idx) =>
          idx === randomIndex
            ? {
                ...item,
                price: newPrice,
                change: newChange,
                changePercent: newChangePercent,
                high: Math.max(item.high, newPrice),
                low: Math.min(item.low, newPrice),
                sparkline: newSpark,
              }
            : item
        );

        return updated;
      });

      // Clear update highlight after 800ms
      setTimeout(() => setLastUpdatedItemId(undefined), 800);
    }, refreshIntervalSec * 1000);

    return () => clearInterval(timer);
  }, [refreshIntervalSec]);

  // Toggle Watchlist
  const handleToggleWatchlist = (item: MarketItem) => {
    setWatchlistIds((prev) =>
      prev.includes(item.id) ? prev.filter((id) => id !== item.id) : [...prev, item.id]
    );
  };

  // Place Order
  const handlePlaceOrder = (order: Omit<UserOrder, 'id' | 'date' | 'status'>) => {
    const newOrder: UserOrder = {
      ...order,
      id: `ord-${Date.now()}`,
      date: new Date().toLocaleTimeString(),
      status: 'EXECUTED',
    };
    setOrders((prev) => [newOrder, ...prev]);
  };

  // Add Alert
  const handleAddAlert = (alert: Omit<UserAlert, 'id' | 'createdAt' | 'active'>) => {
    const newAlert: UserAlert = {
      ...alert,
      id: `alt-${Date.now()}`,
      createdAt: new Date().toLocaleTimeString(),
      active: true,
    };
    setAlerts((prev) => [newAlert, ...prev]);
  };

  return (
    <div className="bg-[#f7f9ff] text-[#181c21] min-h-screen flex flex-col font-['Inter',sans-serif]">
      {/* Real-time Ticker Tape Banner */}
      <TickerTape
        items={marketItems}
        onSelectItem={(item) => setSelectedDeepItem(item)}
      />

      {/* Top Navigation Bar */}
      <Header
        onOpenSearch={() => setIsSearchOpen(true)}
        onOpenNotifications={() => setIsNotificationsOpen(true)}
        onOpenSettings={() => setIsSettingsOpen(true)}
        onOpenProModal={() => setIsProOpen(true)}
        onOpenAuth={() => setIsAuthOpen(true)}
        onOpenShortcuts={() => setIsShortcutsOpen(true)}
        unreadNotificationsCount={unreadCount}
        isSignedIn={isSignedIn}
        activeNav={activeNav}
        setActiveNav={setActiveNav}
        isMobileMenuOpen={isMobileMenuOpen}
        setIsMobileMenuOpen={setIsMobileMenuOpen}
      />

      {/* Main Container Layout */}
      <div className="flex flex-1 w-full max-w-[1440px] mx-auto px-4 md:px-6 py-6 md:py-8 gap-6 md:gap-8">
        {/* Left SideNavBar */}
        <Sidebar
          selectedCategory={selectedCategory}
          onSelectCategory={(cat) => {
            setSelectedCategory(cat);
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          onOpenProModal={() => setIsProOpen(true)}
          onOpenHelpModal={() => setIsHelpOpen(true)}
          onOpenAuthModal={() => setIsAuthOpen(true)}
          isSignedIn={isSignedIn}
        />

        {/* Main Content Area */}
        <main className="flex-1 w-full min-w-0 space-y-8" id="main-content-area">
          {/* Hero Section (Matching exact text & layout from reference image) */}
          <div className="text-center md:text-left py-6 md:py-10 border-b border-[#E0E3EB] relative">
            <div className="inline-block relative">
              <h1
                onClick={() => setIsRegionDropdownOpen(!isRegionDropdownOpen)}
                className="text-3xl md:text-5xl font-extrabold text-[#181c21] tracking-tight flex items-center justify-center md:justify-start gap-2 cursor-pointer hover:opacity-90 select-none"
                id="hero-title"
              >
                <span>Markets, everywhere</span>
                <span className="material-symbols-outlined text-[36px] md:text-[44px] text-[#181c21]">
                  expand_more
                </span>
              </h1>

              {/* Region Switcher Dropdown */}
              {isRegionDropdownOpen && (
                <div className="absolute left-0 mt-2 w-56 bg-white rounded-xl shadow-xl border border-[#E0E3EB] py-2 z-30 animate-in fade-in duration-100">
                  <div className="px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider text-[#737687]">
                    Select Regional Scope
                  </div>
                  {['Global', 'Americas', 'Europe', 'Asia-Pacific'].map((reg) => (
                    <button
                      key={reg}
                      onClick={() => {
                        setSelectedRegion(reg);
                        setIsRegionDropdownOpen(false);
                      }}
                      className={`w-full text-left px-4 py-2 text-sm font-medium hover:bg-[#f1f4fb] flex items-center justify-between ${
                        selectedRegion === reg ? 'text-[#2962FF] font-bold bg-[#2962FF]/10' : 'text-[#181c21]'
                      }`}
                    >
                      <span>{reg} Markets</span>
                      {selectedRegion === reg && (
                        <span className="material-symbols-outlined text-[18px]">check</span>
                      )}
                    </button>
                  ))}
                </div>
              )}
            </div>

            <p className="text-[#6A6D78] text-sm md:text-base max-w-2xl mt-3 font-normal leading-relaxed">
              Real-time quotes, deep charts, and actionable insights for global financial markets.
            </p>
          </div>

          {/* Interactive Market Table */}
          <MarketTable
            items={marketItems}
            selectedCategory={selectedCategory}
            onSelectItem={(item) => setSelectedDeepItem(item)}
            watchlistIds={watchlistIds}
            onToggleWatchlist={handleToggleWatchlist}
            lastUpdatedItemId={lastUpdatedItemId}
            lastUpdatedType={lastUpdatedType}
          />

          {/* Market Insights & News */}
          <MarketNews news={INITIAL_NEWS} onOpenArticle={(art) => setSelectedNewsArticle(art)} />
        </main>
      </div>

      {/* Footer */}
      <Footer onOpenLegal={(type) => setLegalModalType(type)} />

      {/* --- ALL INTERACTIVE MODALS --- */}

      {/* Search Overlay Modal */}
      <SearchModal
        isOpen={isSearchOpen}
        onClose={() => setIsSearchOpen(false)}
        marketItems={marketItems}
        onSelectItem={(item) => setSelectedDeepItem(item)}
      />

      {/* Deep Chart & Trading Modal */}
      <DeepChartModal
        item={selectedDeepItem}
        onClose={() => setSelectedDeepItem(null)}
        isWatchlisted={selectedDeepItem ? watchlistIds.includes(selectedDeepItem.id) : false}
        onToggleWatchlist={handleToggleWatchlist}
        onPlaceOrder={handlePlaceOrder}
        onAddAlert={handleAddAlert}
      />

      {/* Pro Upgrade Modal */}
      <ProUpgradeModal isOpen={isProOpen} onClose={() => setIsProOpen(false)} />

      {/* Settings Modal */}
      <SettingsModal
        isOpen={isSettingsOpen}
        onClose={() => setIsSettingsOpen(false)}
        refreshIntervalSec={refreshIntervalSec}
        setRefreshIntervalSec={setRefreshIntervalSec}
        soundEnabled={soundEnabled}
        setSoundEnabled={setSoundEnabled}
        currency={currency}
        setCurrency={setCurrency}
      />

      {/* Notifications Modal */}
      <NotificationsModal
        isOpen={isNotificationsOpen}
        onClose={() => setIsNotificationsOpen(false)}
        onClear={() => setUnreadCount(0)}
      />

      {/* Help Center Modal */}
      <HelpCenterModal isOpen={isHelpOpen} onClose={() => setIsHelpOpen(false)} />

      {/* Legal Information Modal */}
      <LegalModal type={legalModalType} onClose={() => setLegalModalType(null)} />

      {/* Auth Modal */}
      <AuthModal
        isOpen={isAuthOpen}
        onClose={() => setIsAuthOpen(false)}
        isSignedIn={isSignedIn}
        setIsSignedIn={setIsSignedIn}
      />

      {/* Keyboard Shortcuts Helper Modal */}
      <KeyboardShortcutsModal
        isOpen={isShortcutsOpen}
        onClose={() => setIsShortcutsOpen(false)}
      />

      {/* Article Detail View Modal */}
      {selectedNewsArticle && (
        <div
          className="fixed inset-0 z-50 bg-black/40 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto animate-in fade-in duration-150"
          onClick={() => setSelectedNewsArticle(null)}
        >
          <div
            className="bg-white rounded-2xl shadow-2xl border border-[#E0E3EB] w-full max-w-xl overflow-hidden my-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="p-6 space-y-4">
              <div className="flex justify-between items-start">
                <span className="text-xs font-bold text-[#2962FF] uppercase tracking-wider bg-[#2962FF]/10 px-2.5 py-1 rounded-md">
                  {selectedNewsArticle.category}
                </span>
                <button
                  onClick={() => setSelectedNewsArticle(null)}
                  className="p-1 text-[#737687] hover:text-[#181c21]"
                >
                  <span className="material-symbols-outlined text-[20px]">close</span>
                </button>
              </div>

              <h3 className="text-xl font-bold text-[#181c21] leading-tight">
                {selectedNewsArticle.title}
              </h3>

              <div className="flex items-center gap-2 text-xs text-[#737687]">
                <span>{selectedNewsArticle.source}</span>
                <span>•</span>
                <span>{selectedNewsArticle.time}</span>
                <span>•</span>
                <span>{selectedNewsArticle.readTime}</span>
              </div>

              <div className="p-4 bg-[#f7f9ff] rounded-xl border border-[#E0E3EB] text-sm text-[#434656] leading-relaxed">
                Market dynamics indicate accelerated institutional rebalancing across {selectedNewsArticle.relatedSymbol || 'global equity indices'}. Analyst expectations lean heavily toward continued momentum following key economic print releases.
              </div>

              <div className="text-right">
                <button
                  onClick={() => setSelectedNewsArticle(null)}
                  className="px-5 py-2 bg-[#2962FF] text-white rounded-xl text-xs font-bold shadow-xs hover:bg-[#0049db]"
                >
                  Close Article
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
