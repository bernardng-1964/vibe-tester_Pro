import React, { useState } from 'react';
import { MarketItem } from '../types';
import { MarketHeatmap } from './MarketHeatmap';

interface MarketTableProps {
  items: MarketItem[];
  selectedCategory: string;
  onSelectItem: (item: MarketItem) => void;
  watchlistIds: string[];
  onToggleWatchlist: (item: MarketItem) => void;
  lastUpdatedItemId?: string;
  lastUpdatedType?: 'up' | 'down';
}

type SortField = 'symbol' | 'price' | 'change' | 'changePercent' | 'high' | 'low' | 'volume';

export const MarketTable: React.FC<MarketTableProps> = ({
  items,
  selectedCategory,
  onSelectItem,
  watchlistIds,
  onToggleWatchlist,
  lastUpdatedItemId,
  lastUpdatedType,
}) => {
  const [tableSearch, setTableSearch] = useState('');
  const [filterMode, setFilterMode] = useState<'all' | 'gainers' | 'losers' | 'watchlist'>('all');
  const [viewMode, setViewMode] = useState<'table' | 'cards' | 'heatmap'>('table');
  const [isCompact, setIsCompact] = useState(false);
  const [sortField, setSortField] = useState<SortField>('changePercent');
  const [sortAscending, setSortAscending] = useState(false);

  // Toggle sort
  const handleSort = (field: SortField) => {
    if (sortField === field) {
      setSortAscending(!sortAscending);
    } else {
      setSortField(field);
      setSortAscending(false);
    }
  };

  // Filter items based on category, search, filterMode
  let filtered = items.filter((item) => {
    if (selectedCategory !== 'All' && item.category !== selectedCategory) return false;
    if (tableSearch) {
      const matchSearch =
        item.symbol.toLowerCase().includes(tableSearch.toLowerCase()) ||
        item.name.toLowerCase().includes(tableSearch.toLowerCase());
      if (!matchSearch) return false;
    }
    if (filterMode === 'gainers') return item.changePercent > 0;
    if (filterMode === 'losers') return item.changePercent < 0;
    if (filterMode === 'watchlist') return watchlistIds.includes(item.id);
    return true;
  });

  // Sort items
  filtered.sort((a, b) => {
    let aVal: any = a[sortField];
    let bVal: any = b[sortField];

    if (typeof aVal === 'string') {
      return sortAscending ? aVal.localeCompare(bVal) : bVal.localeCompare(aVal);
    }

    return sortAscending ? aVal - bVal : bVal - aVal;
  });

  return (
    <div className="space-y-6" id="market-table-section">
      {/* Category Header with Chevron */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-1.5 cursor-pointer group">
          <h2 className="text-2xl md:text-3xl font-bold text-[#181c21] tracking-tight">
            {selectedCategory}
          </h2>
          <span className="material-symbols-outlined text-[#181c21] font-bold text-[28px] group-hover:translate-x-1 transition-transform">
            chevron_right
          </span>
        </div>

        {/* Filter controls */}
        <div className="flex flex-wrap items-center gap-2">
          {/* Search Table */}
          <div className="relative">
            <input
              type="text"
              placeholder="Search in category..."
              value={tableSearch}
              onChange={(e) => setTableSearch(e.target.value)}
              className="pl-8 pr-3 py-1.5 bg-white border border-[#E0E3EB] rounded-xl text-xs font-medium w-40 sm:w-48 focus:outline-none focus:border-[#2962FF]"
            />
            <span className="material-symbols-outlined text-[#737687] text-[16px] absolute left-2.5 top-2.5">
              search
            </span>
          </div>

          {/* Quick Filter Pills */}
          <div className="bg-[#f1f4fb] p-1 rounded-xl border border-[#E0E3EB] flex items-center gap-1 text-xs font-semibold">
            <button
              onClick={() => setFilterMode('all')}
              className={`px-3 py-1.5 rounded-lg transition-all cursor-pointer ${
                filterMode === 'all'
                  ? 'bg-white text-[#181c21] shadow-xs font-bold'
                  : 'text-[#6A6D78] hover:text-[#181c21]'
              }`}
            >
              All
            </button>
            <button
              onClick={() => setFilterMode('gainers')}
              className={`px-3 py-1.5 rounded-lg transition-all cursor-pointer ${
                filterMode === 'gainers'
                  ? 'bg-[#089981] text-white font-bold shadow-xs'
                  : 'text-[#089981] hover:bg-[#089981]/10'
              }`}
            >
              Gainers
            </button>
            <button
              onClick={() => setFilterMode('losers')}
              className={`px-3 py-1.5 rounded-lg transition-all cursor-pointer ${
                filterMode === 'losers'
                  ? 'bg-[#F23645] text-white font-bold shadow-xs'
                  : 'text-[#F23645] hover:bg-[#F23645]/10'
              }`}
            >
              Losers
            </button>
            <button
              onClick={() => setFilterMode('watchlist')}
              className={`px-3 py-1.5 rounded-lg transition-all cursor-pointer flex items-center gap-1 ${
                filterMode === 'watchlist'
                  ? 'bg-amber-500 text-white font-bold shadow-xs'
                  : 'text-[#6A6D78] hover:text-[#181c21]'
              }`}
            >
              <span
                className="material-symbols-outlined text-[14px]"
                style={{ fontVariationSettings: "'FILL' 1" }}
              >
                star
              </span>
              Watchlist ({watchlistIds.length})
            </button>
          </div>

          {/* Pro Table Density Toggle */}
          {viewMode === 'table' && (
            <button
              onClick={() => setIsCompact(!isCompact)}
              className={`px-2.5 py-1.5 rounded-xl border text-xs font-bold transition-all cursor-pointer flex items-center gap-1 ${
                isCompact
                  ? 'bg-[#2962FF] text-white border-[#2962FF]'
                  : 'bg-white text-[#5a5e6b] border-[#E0E3EB] hover:bg-[#f1f4fb]'
              }`}
              title="Compact Pro Density"
            >
              <span className="material-symbols-outlined text-[16px]">density_small</span>
              <span className="hidden sm:inline">{isCompact ? 'Compact' : 'Standard'}</span>
            </button>
          )}

          {/* Table / Cards / Heatmap toggle */}
          <div className="bg-[#f1f4fb] p-1 rounded-xl border border-[#E0E3EB] flex items-center gap-1 text-[#5a5e6b]">
            <button
              onClick={() => setViewMode('table')}
              className={`p-1.5 rounded-lg transition-all cursor-pointer ${
                viewMode === 'table' ? 'bg-white text-[#2962FF] shadow-xs' : 'hover:bg-[#ebeef5]'
              }`}
              title="Table View"
            >
              <span className="material-symbols-outlined text-[18px]">table_rows</span>
            </button>
            <button
              onClick={() => setViewMode('cards')}
              className={`p-1.5 rounded-lg transition-all cursor-pointer ${
                viewMode === 'cards' ? 'bg-white text-[#2962FF] shadow-xs' : 'hover:bg-[#ebeef5]'
              }`}
              title="Card Grid View"
            >
              <span className="material-symbols-outlined text-[18px]">grid_view</span>
            </button>
            <button
              onClick={() => setViewMode('heatmap')}
              className={`p-1.5 rounded-lg transition-all cursor-pointer ${
                viewMode === 'heatmap' ? 'bg-white text-[#2962FF] shadow-xs' : 'hover:bg-[#ebeef5]'
              }`}
              title="Heatmap View"
            >
              <span className="material-symbols-outlined text-[18px]">view_module</span>
            </button>
          </div>
        </div>
      </div>

      {/* Top Chips / Badges Layout */}
      <div className="flex flex-wrap gap-4" id="top-badges-chips">
        {items
          .filter((i) => i.badgeNumber)
          .map((item) => {
            const isPos = item.changePercent >= 0;
            return (
              <div
                key={item.id}
                onClick={() => onSelectItem(item)}
                className="flex items-center p-3 bg-white rounded-full border border-[#E0E3EB] pr-6 cursor-pointer hover:bg-[#f1f4fb] transition-all duration-150 shadow-2xs hover:shadow-xs active:scale-98"
                id={`chip-${item.id}`}
              >
                <div
                  className="w-10 h-10 rounded-full flex items-center justify-center text-white font-bold text-sm mr-3 shadow-xs"
                  style={{ backgroundColor: item.badgeColor || '#0099C6' }}
                >
                  {item.badgeNumber}
                </div>
                <div>
                  <p className="font-semibold text-[#181c21] text-sm leading-tight">
                    {item.symbol}
                  </p>
                  <p
                    className={`font-mono text-xs font-bold ${
                      isPos ? 'text-[#089981]' : 'text-[#F23645]'
                    }`}
                  >
                    ${item.price.toLocaleString(undefined, { minimumFractionDigits: 2 })}{' '}
                    <span>
                      ({isPos ? '+' : ''}
                      {item.changePercent.toFixed(2)}%)
                    </span>
                  </p>
                </div>
              </div>
            );
          })}
      </div>

      {/* Main Table / Cards / Heatmap Views */}
      {viewMode === 'heatmap' ? (
        <MarketHeatmap items={filtered} onSelectItem={onSelectItem} />
      ) : viewMode === 'table' ? (
        <div className="bg-white rounded-2xl border border-[#E0E3EB] shadow-xs overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse" id="market-data-table">
              <thead>
                <tr className="border-b border-[#E0E3EB] bg-[#f7f9ff] text-[11px] font-bold uppercase tracking-wider text-[#6A6D78]">
                  <th className="py-3 px-3 w-10 text-center">Watch</th>
                  <th
                    className="py-3 px-4 cursor-pointer hover:text-[#181c21] select-none"
                    onClick={() => handleSort('symbol')}
                  >
                    <div className="flex items-center gap-1">
                      <span>Instrument</span>
                      {sortField === 'symbol' && (
                        <span>{sortAscending ? '▲' : '▼'}</span>
                      )}
                    </div>
                  </th>
                  <th
                    className="py-3 px-4 text-right cursor-pointer hover:text-[#181c21] select-none"
                    onClick={() => handleSort('price')}
                  >
                    <div className="flex items-center justify-end gap-1">
                      <span>Price</span>
                      {sortField === 'price' && (
                        <span>{sortAscending ? '▲' : '▼'}</span>
                      )}
                    </div>
                  </th>
                  <th
                    className="py-3 px-4 text-right cursor-pointer hover:text-[#181c21] select-none"
                    onClick={() => handleSort('change')}
                  >
                    <div className="flex items-center justify-end gap-1">
                      <span>Net Change</span>
                      {sortField === 'change' && (
                        <span>{sortAscending ? '▲' : '▼'}</span>
                      )}
                    </div>
                  </th>
                  <th
                    className="py-3 px-4 text-right cursor-pointer hover:text-[#181c21] select-none"
                    onClick={() => handleSort('changePercent')}
                  >
                    <div className="flex items-center justify-end gap-1">
                      <span>% Change</span>
                      {sortField === 'changePercent' && (
                        <span>{sortAscending ? '▲' : '▼'}</span>
                      )}
                    </div>
                  </th>
                  <th
                    className="py-3 px-4 text-right hidden sm:table-cell cursor-pointer hover:text-[#181c21] select-none"
                    onClick={() => handleSort('high')}
                  >
                    <div className="flex items-center justify-end gap-1">
                      <span>24h High</span>
                      {sortField === 'high' && (
                        <span>{sortAscending ? '▲' : '▼'}</span>
                      )}
                    </div>
                  </th>
                  <th
                    className="py-3 px-4 text-right hidden sm:table-cell cursor-pointer hover:text-[#181c21] select-none"
                    onClick={() => handleSort('low')}
                  >
                    <div className="flex items-center justify-end gap-1">
                      <span>24h Low</span>
                      {sortField === 'low' && (
                        <span>{sortAscending ? '▲' : '▼'}</span>
                      )}
                    </div>
                  </th>
                  <th className="py-3 px-4 text-right hidden md:table-cell">24h Volume</th>
                  <th className="py-3 px-4 text-center hidden lg:table-cell">Trend (24h)</th>
                  <th className="py-3 px-4 text-center">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E0E3EB] text-sm">
                {filtered.length === 0 ? (
                  <tr>
                    <td colSpan={10} className="py-12 text-center text-[#6A6D78]">
                      No instruments found matching your filters.
                    </td>
                  </tr>
                ) : (
                  filtered.map((item) => {
                    const isStarred = watchlistIds.includes(item.id);
                    const isPos = item.changePercent >= 0;
                    const isRecentlyUpdated = lastUpdatedItemId === item.id;
                    const rowPadding = isCompact ? 'py-1.5' : 'py-3';

                    return (
                      <tr
                        key={item.id}
                        onClick={() => onSelectItem(item)}
                        className={`hover:bg-[#f1f4fb]/80 transition-colors cursor-pointer group ${
                          isRecentlyUpdated
                            ? lastUpdatedType === 'up'
                              ? 'bg-[#089981]/15 transition-all duration-300'
                              : 'bg-[#F23645]/15 transition-all duration-300'
                            : ''
                        }`}
                        id={`row-${item.id}`}
                      >
                        {/* Star Button */}
                        <td
                          className={`${rowPadding} px-2 text-center`}
                          onClick={(e) => {
                            e.stopPropagation();
                            onToggleWatchlist(item);
                          }}
                        >
                          <button
                            className={`p-1 rounded-full hover:bg-[#ebeef5] transition-colors cursor-pointer ${
                              isStarred
                                ? 'text-amber-500'
                                : 'text-[#c3c5d8] group-hover:text-[#737687]'
                            }`}
                          >
                            <span
                              className="material-symbols-outlined text-[18px]"
                              style={{ fontVariationSettings: isStarred ? "'FILL' 1" : "'FILL' 0" }}
                            >
                              star
                            </span>
                          </button>
                        </td>

                        {/* Symbol & Name */}
                        <td className={`${rowPadding} px-4`}>
                          <div className="flex items-center gap-3">
                            <div className="w-8 h-8 rounded-lg bg-[#ebeef5] flex items-center justify-center font-mono font-bold text-xs text-[#181c21]">
                              {item.symbol.substring(0, 3)}
                            </div>
                            <div>
                              <div className="font-bold text-[#181c21] group-hover:text-[#2962FF] transition-colors flex items-center gap-2">
                                <span>{item.symbol}</span>
                                {item.badgeNumber && (
                                  <span
                                    className="text-[10px] text-white px-1.5 py-0.2 rounded font-bold"
                                    style={{ backgroundColor: item.badgeColor || '#0099C6' }}
                                  >
                                    {item.badgeNumber}
                                  </span>
                                )}
                              </div>
                              <p className="text-xs text-[#6A6D78] max-w-[180px] truncate">
                                {item.name}
                              </p>
                            </div>
                          </div>
                        </td>

                        {/* Price */}
                        <td className={`${rowPadding} px-4 text-right font-mono font-bold text-[#181c21] data-tabular`}>
                          ${item.price.toLocaleString(undefined, { minimumFractionDigits: 2 })}
                        </td>

                        {/* Net Change */}
                        <td
                          className={`${rowPadding} px-4 text-right font-mono font-semibold data-tabular ${
                            isPos ? 'text-[#089981]' : 'text-[#F23645]'
                          }`}
                        >
                          {isPos ? '+' : ''}
                          {item.change.toFixed(2)}
                        </td>

                        {/* % Change Pill */}
                        <td className={`${rowPadding} px-4 text-right`}>
                          <span
                            className={`inline-block font-mono font-bold text-xs px-2.5 py-1 rounded-md ${
                              isPos
                                ? 'bg-[#089981]/15 text-[#089981]'
                                : 'bg-[#F23645]/15 text-[#F23645]'
                            }`}
                          >
                            {isPos ? '+' : ''}
                            {item.changePercent.toFixed(2)}%
                          </span>
                        </td>

                        {/* High */}
                        <td className={`${rowPadding} px-4 text-right font-mono text-xs text-[#434656] hidden sm:table-cell data-tabular`}>
                          ${item.high.toLocaleString(undefined, { minimumFractionDigits: 2 })}
                        </td>

                        {/* Low */}
                        <td className={`${rowPadding} px-4 text-right font-mono text-xs text-[#434656] hidden sm:table-cell data-tabular`}>
                          ${item.low.toLocaleString(undefined, { minimumFractionDigits: 2 })}
                        </td>

                        {/* Volume */}
                        <td className={`${rowPadding} px-4 text-right font-mono text-xs text-[#6A6D78] hidden md:table-cell data-tabular`}>
                          {item.volume}
                        </td>

                        {/* Mini Sparkline SVG */}
                        <td className={`${rowPadding} px-4 text-center hidden lg:table-cell`}>
                          <svg className="w-24 h-6 inline-block" viewBox="0 0 100 24">
                            <polyline
                              fill="none"
                              stroke={isPos ? '#089981' : '#F23645'}
                              strokeWidth="2"
                              points={item.sparkline
                                .map((val, idx) => {
                                  const min = Math.min(...item.sparkline);
                                  const max = Math.max(...item.sparkline);
                                  const range = max - min || 1;
                                  const x = (idx / (item.sparkline.length - 1)) * 100;
                                  const y = 22 - ((val - min) / range) * 20;
                                  return `${x},${y}`;
                                })
                                .join(' ')}
                            />
                          </svg>
                        </td>

                        {/* Action Button */}
                        <td className={`${rowPadding} px-4 text-center`}>
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              onSelectItem(item);
                            }}
                            className="px-3 py-1 bg-[#2962FF]/10 text-[#2962FF] hover:bg-[#2962FF] hover:text-white rounded-lg text-xs font-bold transition-all cursor-pointer"
                          >
                            Chart
                          </button>
                        </td>
                      </tr>
                    );
                  })
                )}
              </tbody>
            </table>
          </div>
        </div>
      ) : (
        /* Card Grid View */
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {filtered.map((item) => {
            const isPos = item.changePercent >= 0;
            const isStarred = watchlistIds.includes(item.id);

            return (
              <div
                key={item.id}
                onClick={() => onSelectItem(item)}
                className="bg-white rounded-2xl p-4 border border-[#E0E3EB] hover:border-[#2962FF] hover:shadow-md transition-all cursor-pointer flex flex-col justify-between space-y-4"
                id={`card-${item.id}`}
              >
                <div className="flex justify-between items-start">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-[#2962FF]/10 text-[#2962FF] flex items-center justify-center font-bold font-mono text-sm">
                      {item.symbol.substring(0, 3)}
                    </div>
                    <div>
                      <h3 className="font-bold text-base text-[#181c21]">{item.symbol}</h3>
                      <p className="text-xs text-[#6A6D78]">{item.name}</p>
                    </div>
                  </div>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      onToggleWatchlist(item);
                    }}
                    className={`p-1.5 rounded-full hover:bg-[#ebeef5] ${
                      isStarred ? 'text-amber-500' : 'text-[#c3c5d8]'
                    }`}
                  >
                    <span
                      className="material-symbols-outlined text-[20px]"
                      style={{ fontVariationSettings: isStarred ? "'FILL' 1" : "'FILL' 0" }}
                    >
                      star
                    </span>
                  </button>
                </div>

                <div className="flex justify-between items-end border-t border-[#E0E3EB] pt-3">
                  <div>
                    <p className="text-[11px] text-[#6A6D78] uppercase font-bold tracking-wider">
                      Current Price
                    </p>
                    <p className="font-mono font-extrabold text-xl text-[#181c21] data-tabular">
                      ${item.price.toLocaleString(undefined, { minimumFractionDigits: 2 })}
                    </p>
                  </div>
                  <span
                    className={`font-mono font-bold text-xs px-2.5 py-1 rounded-md ${
                      isPos ? 'bg-[#089981]/15 text-[#089981]' : 'bg-[#F23645]/15 text-[#F23645]'
                    }`}
                  >
                    {isPos ? '+' : ''}
                    {item.changePercent.toFixed(2)}%
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
