import React from 'react';
import { MarketItem } from '../types';

interface MarketHeatmapProps {
  items: MarketItem[];
  onSelectItem: (item: MarketItem) => void;
}

export const MarketHeatmap: React.FC<MarketHeatmapProps> = ({ items, onSelectItem }) => {
  return (
    <div className="bg-white rounded-2xl border border-[#E0E3EB] p-4 md:p-6 shadow-xs space-y-4">
      <div className="flex items-center justify-between border-b border-[#E0E3EB] pb-3">
        <div>
          <h3 className="font-bold text-lg text-[#181c21]">Market Heatmap</h3>
          <p className="text-xs text-[#6A6D78]">
            Visual breakdown of percentage performance across tracked instruments
          </p>
        </div>
        <div className="flex items-center gap-2 text-[11px] font-mono font-bold">
          <span className="flex items-center gap-1 text-[#F23645]">
            <span className="w-2.5 h-2.5 rounded bg-[#F23645]"></span> Negative
          </span>
          <span className="flex items-center gap-1 text-[#6A6D78]">
            <span className="w-2.5 h-2.5 rounded bg-[#8e92a0]"></span> Neutral
          </span>
          <span className="flex items-center gap-1 text-[#089981]">
            <span className="w-2.5 h-2.5 rounded bg-[#089981]"></span> Positive
          </span>
        </div>
      </div>

      {/* Heatmap Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3">
        {items.map((item) => {
          const isPos = item.changePercent >= 0;
          const absPct = Math.min(Math.abs(item.changePercent), 5);
          // Color intensity calculation
          const intensity = Math.max(0.2, absPct / 3);

          return (
            <div
              key={item.id}
              onClick={() => onSelectItem(item)}
              style={{
                backgroundColor: isPos
                  ? `rgba(8, 153, 129, ${intensity})`
                  : `rgba(242, 54, 69, ${intensity})`,
              }}
              className="p-4 rounded-xl cursor-pointer hover:scale-[1.02] transition-all duration-150 shadow-xs border border-white/20 flex flex-col justify-between min-h-[110px] text-white select-none"
            >
              <div className="flex justify-between items-start">
                <span className="font-mono font-extrabold text-sm drop-shadow-xs">
                  {item.symbol}
                </span>
                <span className="text-[10px] bg-black/30 px-1.5 py-0.5 rounded font-mono font-bold">
                  {item.category}
                </span>
              </div>

              <div>
                <p className="text-xs opacity-90 truncate max-w-[120px]">{item.name}</p>
                <div className="flex items-baseline justify-between mt-1">
                  <p className="font-mono font-bold text-sm">
                    ${item.price.toLocaleString(undefined, { minimumFractionDigits: 2 })}
                  </p>
                  <p className="font-mono font-extrabold text-xs">
                    {isPos ? '+' : ''}
                    {item.changePercent.toFixed(2)}%
                  </p>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
