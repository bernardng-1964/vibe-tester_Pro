import React, { useState, useEffect, useRef } from 'react';
import { MarketItem } from '../types';

interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
  marketItems: MarketItem[];
  onSelectItem: (item: MarketItem) => void;
}

export const SearchModal: React.FC<SearchModalProps> = ({
  isOpen,
  onClose,
  marketItems,
  onSelectItem,
}) => {
  const [query, setQuery] = useState('');
  const [selectedIndex, setSelectedIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 50);
      setQuery('');
      setSelectedIndex(0);
    }
  }, [isOpen]);

  const filtered = marketItems.filter(
    (item) =>
      item.symbol.toLowerCase().includes(query.toLowerCase()) ||
      item.name.toLowerCase().includes(query.toLowerCase()) ||
      item.category.toLowerCase().includes(query.toLowerCase())
  );

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Escape') {
      onClose();
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      setSelectedIndex((prev) => (prev + 1) % Math.max(1, filtered.length));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setSelectedIndex((prev) => (prev - 1 + filtered.length) % Math.max(1, filtered.length));
    } else if (e.key === 'Enter' && filtered[selectedIndex]) {
      e.preventDefault();
      onSelectItem(filtered[selectedIndex]);
      onClose();
    }
  };

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-black/40 backdrop-blur-xs flex items-start justify-center pt-16 md:pt-24 px-4 animate-in fade-in duration-150"
      onClick={onClose}
      id="search-modal-backdrop"
    >
      <div
        className="bg-white rounded-2xl shadow-2xl border border-[#E0E3EB] w-full max-w-2xl overflow-hidden flex flex-col"
        onClick={(e) => e.stopPropagation()}
        id="search-modal-container"
      >
        {/* Search Bar Input Header */}
        <div className="flex items-center px-4 py-3 border-b border-[#E0E3EB] bg-[#f7f9ff]">
          <span className="material-symbols-outlined text-[#2962FF] text-[24px] mr-3">search</span>
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setSelectedIndex(0);
            }}
            onKeyDown={handleKeyDown}
            placeholder="Search S&P 500, Apple, Bitcoin, EUR/USD, Gold..."
            className="w-full bg-transparent text-[#181c21] placeholder-[#737687] text-base font-medium focus:outline-hidden"
            id="search-modal-input"
          />
          {query && (
            <button
              onClick={() => setQuery('')}
              className="p-1 text-[#737687] hover:text-[#181c21] rounded-full"
            >
              <span className="material-symbols-outlined text-[18px]">close</span>
            </button>
          )}
          <kbd className="hidden sm:inline-block ml-2 text-xs bg-white border border-[#E0E3EB] rounded px-2 py-0.5 text-[#6A6D78]">
            ESC
          </kbd>
        </div>

        {/* Search Results List */}
        <div className="max-h-[60vh] overflow-y-auto p-2 divide-y divide-[#E0E3EB]/50" id="search-results-list">
          {filtered.length === 0 ? (
            <div className="py-12 text-center text-[#6A6D78]">
              <span className="material-symbols-outlined text-[36px] text-[#737687] mb-2">search_off</span>
              <p className="text-sm font-medium">No financial instruments match "{query}"</p>
              <p className="text-xs text-[#737687] mt-1">Try searching ticker symbols like "AAPL", "BTC", or "500"</p>
            </div>
          ) : (
            filtered.map((item, idx) => {
              const isSelected = idx === selectedIndex;
              const isPositive = item.changePercent >= 0;
              return (
                <div
                  key={item.id}
                  onClick={() => {
                    onSelectItem(item);
                    onClose();
                  }}
                  onMouseEnter={() => setSelectedIndex(idx)}
                  className={`flex items-center justify-between p-3 rounded-xl cursor-pointer transition-all ${
                    isSelected ? 'bg-[#2962FF]/10 text-[#2962FF]' : 'hover:bg-[#f1f4fb]'
                  }`}
                  id={`search-result-${item.id}`}
                >
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-lg bg-[#ebeef5] flex items-center justify-center font-mono font-bold text-xs text-[#181c21]">
                      {item.symbol.substring(0, 3)}
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-bold text-sm text-[#181c21]">{item.symbol}</span>
                        <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-[#ebeef5] text-[#434656]">
                          {item.category}
                        </span>
                      </div>
                      <p className="text-xs text-[#6A6D78]">{item.name}</p>
                    </div>
                  </div>

                  <div className="text-right">
                    <p className="font-mono font-bold text-sm text-[#181c21]">
                      ${item.price.toLocaleString(undefined, { minimumFractionDigits: 2 })}
                    </p>
                    <p
                      className={`font-mono text-xs font-semibold ${
                        isPositive ? 'text-[#089981]' : 'text-[#F23645]'
                      }`}
                    >
                      {isPositive ? '+' : ''}
                      {item.changePercent.toFixed(2)}%
                    </p>
                  </div>
                </div>
              );
            })
          )}
        </div>

        {/* Footer shortcuts */}
        <div className="px-4 py-2.5 bg-[#f1f4fb] border-t border-[#E0E3EB] flex justify-between items-center text-xs text-[#6A6D78]">
          <div className="flex items-center gap-4">
            <span>
              <kbd className="bg-white px-1.5 py-0.5 rounded border border-[#E0E3EB] text-[10px]">↑</kbd>{' '}
              <kbd className="bg-white px-1.5 py-0.5 rounded border border-[#E0E3EB] text-[10px]">↓</kbd> navigate
            </span>
            <span>
              <kbd className="bg-white px-1.5 py-0.5 rounded border border-[#E0E3EB] text-[10px]">↵</kbd> select
            </span>
          </div>
          <span>Showing {filtered.length} instruments</span>
        </div>
      </div>
    </div>
  );
};
