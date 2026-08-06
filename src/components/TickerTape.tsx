import React from 'react';
import { MarketItem } from '../types';

interface TickerTapeProps {
  items: MarketItem[];
  onSelectItem: (item: MarketItem) => void;
}

export const TickerTape: React.FC<TickerTapeProps> = ({ items, onSelectItem }) => {
  // Select top market leaders for ticker tape
  const tickerItems = items.slice(0, 10);

  return (
    <div className="bg-[#111418] text-white text-xs border-b border-[#2a2e39] py-1.5 px-4 overflow-hidden relative select-none">
      <div className="max-w-[1440px] mx-auto flex items-center justify-between">
        {/* Live Status Badge */}
        <div className="flex items-center gap-2 pr-4 border-r border-[#2a2e39] z-10 bg-[#111418] shrink-0">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#089981] opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-[#089981]"></span>
          </span>
          <span className="font-mono text-[10px] font-bold tracking-wider text-[#90939e] uppercase hidden sm:inline">
            LIVE FEED
          </span>
        </div>

        {/* Scrolling or Flex Ticker Row */}
        <div className="flex items-center gap-6 overflow-x-auto no-scrollbar scroll-smooth whitespace-nowrap py-0.5 px-2">
          {tickerItems.map((item) => {
            const isPos = item.changePercent >= 0;
            return (
              <button
                key={item.id}
                onClick={() => onSelectItem(item)}
                className="inline-flex items-center gap-2 hover:bg-[#1e222d] px-2 py-0.5 rounded transition-colors cursor-pointer group shrink-0"
              >
                <span className="font-bold text-[#d1d4dc] group-hover:text-white font-mono">
                  {item.symbol}
                </span>
                <span className="font-mono text-[#90939e]">
                  ${item.price.toLocaleString(undefined, { minimumFractionDigits: 2 })}
                </span>
                <span
                  className={`font-mono font-bold flex items-center ${
                    isPos ? 'text-[#089981]' : 'text-[#F23645]'
                  }`}
                >
                  {isPos ? '▲' : '▼'} {Math.abs(item.changePercent).toFixed(2)}%
                </span>
              </button>
            );
          })}
        </div>

        {/* Global Market Hours Badge */}
        <div className="hidden lg:flex items-center gap-2 pl-4 border-l border-[#2a2e39] shrink-0 text-[10px] text-[#90939e] font-mono">
          <span className="w-1.5 h-1.5 rounded-full bg-[#089981]"></span>
          <span>NYSE / NASDAQ: OPEN</span>
        </div>
      </div>
    </div>
  );
};
