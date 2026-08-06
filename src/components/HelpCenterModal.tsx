import React, { useState } from 'react';

interface HelpCenterModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const HelpCenterModal: React.FC<HelpCenterModalProps> = ({ isOpen, onClose }) => {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  if (!isOpen) return null;

  const FAQS = [
    {
      q: 'How real-time is the market data feed on TradeFlow?',
      a: 'Free tier quotes are refreshed every few seconds with live simulated exchange streams. TradeFlow Pro subscribers receive tick-by-tick level 2 orderbook feeds directly from primary liquidity venues.',
    },
    {
      q: 'How do I set up price alerts?',
      a: 'Click on any ticker row or search for an instrument to open the Deep Chart view. Navigate to the "Price Alerts" tab, enter your target price condition, and submit.',
    },
    {
      q: 'What asset classes are supported?',
      a: 'TradeFlow covers US & European Indices, Global Stocks, Top Cryptocurrencies, Forex pairs, Commodity Futures (Gold, Crude Oil), and Sovereign Bond yields.',
    },
    {
      q: 'Can I export market data for offline analysis?',
      a: 'Yes, Pro users can download raw OHLCV tick data in CSV or JSON format from any interactive chart.',
    },
  ];

  return (
    <div
      className="fixed inset-0 z-50 bg-black/40 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto animate-in fade-in duration-150"
      onClick={onClose}
      id="help-modal-backdrop"
    >
      <div
        className="bg-white rounded-2xl shadow-2xl border border-[#E0E3EB] w-full max-w-xl overflow-hidden my-auto"
        onClick={(e) => e.stopPropagation()}
        id="help-modal-content"
      >
        <div className="flex items-center justify-between p-5 border-b border-[#E0E3EB] bg-[#f7f9ff]">
          <div className="flex items-center gap-2">
            <span className="material-symbols-outlined text-[#2962FF]">help</span>
            <h3 className="font-bold text-lg text-[#181c21]">Help & Support Center</h3>
          </div>
          <button onClick={onClose} className="p-1 text-[#737687] hover:text-[#181c21] rounded-full">
            <span className="material-symbols-outlined text-[20px]">close</span>
          </button>
        </div>

        <div className="p-6 space-y-4">
          <p className="text-xs font-bold uppercase tracking-wider text-[#434656]">
            Frequently Asked Questions
          </p>

          <div className="space-y-3">
            {FAQS.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={idx}
                  className="border border-[#E0E3EB] rounded-xl overflow-hidden transition-all"
                >
                  <button
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="w-full flex items-center justify-between p-4 bg-[#f7f9ff] text-left font-bold text-sm text-[#181c21] hover:bg-[#f1f4fb]"
                  >
                    <span>{faq.q}</span>
                    <span className="material-symbols-outlined text-[20px] text-[#737687]">
                      {isOpen ? 'expand_less' : 'expand_more'}
                    </span>
                  </button>
                  {isOpen && (
                    <div className="p-4 bg-white text-xs text-[#434656] leading-relaxed border-t border-[#E0E3EB]">
                      {faq.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          <div className="p-4 bg-[#2962FF]/10 rounded-xl border border-[#2962FF]/20 flex items-center justify-between mt-6">
            <div>
              <p className="font-bold text-sm text-[#181c21]">Need 1-on-1 Trading Support?</p>
              <p className="text-xs text-[#6A6D78]">Our desk is available 24/5 during market hours.</p>
            </div>
            <a
              href="mailto:support@tradeflow.com"
              className="px-4 py-2 bg-[#2962FF] text-white rounded-lg text-xs font-bold shadow-xs hover:bg-[#0049db]"
            >
              Contact Support
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};
