import React, { useState } from 'react';
import { MarketNewsItem } from '../types';

interface MarketNewsProps {
  news: MarketNewsItem[];
  onOpenArticle: (article: MarketNewsItem) => void;
}

export const MarketNews: React.FC<MarketNewsProps> = ({ news, onOpenArticle }) => {
  const [selectedNewsCategory, setSelectedNewsCategory] = useState<string>('All');

  const categories = ['All', 'Central Banks', 'Equities', 'Crypto', 'Commodities'];

  const filteredNews =
    selectedNewsCategory === 'All'
      ? news
      : news.filter((n) => n.category.toLowerCase() === selectedNewsCategory.toLowerCase());

  return (
    <div className="space-y-6 pt-6 border-t border-[#E0E3EB]" id="market-news-section">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-[#181c21] tracking-tight">
            Market Insights & Live News
          </h2>
          <p className="text-xs text-[#6A6D78] mt-0.5">
            Curated analysis and real-time news alerts impacting global markets.
          </p>
        </div>

        {/* Category Pills */}
        <div className="flex flex-wrap gap-1.5 bg-[#f1f4fb] p-1 rounded-xl border border-[#E0E3EB]">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedNewsCategory(cat)}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                selectedNewsCategory === cat
                  ? 'bg-white text-[#2962FF] shadow-xs'
                  : 'text-[#6A6D78] hover:text-[#181c21]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Sentiment Gauge Widget */}
        <div className="bg-white rounded-2xl p-5 border border-[#E0E3EB] shadow-xs space-y-4 flex flex-col justify-between">
          <div>
            <div className="flex justify-between items-center mb-2">
              <span className="text-xs font-bold uppercase tracking-wider text-[#434656]">
                Global Market Sentiment
              </span>
              <span className="text-xs font-extrabold text-[#089981] bg-[#089981]/15 px-2.5 py-0.5 rounded-full">
                Bullish
              </span>
            </div>
            <p className="text-3xl font-extrabold text-[#181c21] my-1">68% Bullish</p>
            <p className="text-xs text-[#6A6D78]">
              Based on algorithmic analysis of trading volume, options skew, and macroeconomic news feed.
            </p>
          </div>

          {/* Meter bar */}
          <div className="space-y-1.5">
            <div className="h-3 w-full bg-[#f1f4fb] rounded-full overflow-hidden flex border border-[#E0E3EB]">
              <div className="bg-[#089981] h-full" style={{ width: '68%' }} />
              <div className="bg-[#737687] h-full" style={{ width: '12%' }} />
              <div className="bg-[#F23645] h-full" style={{ width: '20%' }} />
            </div>
            <div className="flex justify-between text-[11px] font-mono text-[#6A6D78]">
              <span className="text-[#089981] font-bold">68% Buy</span>
              <span>12% Neutral</span>
              <span className="text-[#F23645] font-bold">20% Sell</span>
            </div>
          </div>
        </div>

        {/* News Feed Grid */}
        <div className="lg:col-span-2 space-y-3">
          {filteredNews.map((item) => {
            const isBullish = item.sentiment === 'bullish';
            const isBearish = item.sentiment === 'bearish';

            return (
              <div
                key={item.id}
                onClick={() => onOpenArticle(item)}
                className="bg-white rounded-xl p-4 border border-[#E0E3EB] hover:border-[#2962FF] hover:shadow-xs transition-all cursor-pointer group flex flex-col sm:flex-row justify-between sm:items-center gap-3"
              >
                <div className="space-y-1">
                  <div className="flex items-center gap-2 text-[11px]">
                    <span className="font-bold text-[#2962FF] uppercase tracking-wider">
                      {item.category}
                    </span>
                    <span className="text-[#E0E3EB]">•</span>
                    <span className="text-[#737687]">{item.source}</span>
                    <span className="text-[#E0E3EB]">•</span>
                    <span className="text-[#737687]">{item.time}</span>
                  </div>
                  <h4 className="font-bold text-sm text-[#181c21] group-hover:text-[#2962FF] transition-colors leading-snug">
                    {item.title}
                  </h4>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <span
                    className={`text-[10px] font-extrabold uppercase px-2.5 py-1 rounded-md ${
                      isBullish
                        ? 'bg-[#089981]/15 text-[#089981]'
                        : isBearish
                        ? 'bg-[#F23645]/15 text-[#F23645]'
                        : 'bg-[#f1f4fb] text-[#434656]'
                    }`}
                  >
                    {item.sentiment}
                  </span>
                  <span className="material-symbols-outlined text-[#737687] group-hover:translate-x-1 transition-transform text-[18px]">
                    arrow_forward
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
