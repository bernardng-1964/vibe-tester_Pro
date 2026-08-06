import React from 'react';

interface LegalModalProps {
  type: 'privacy' | 'terms' | 'risk' | 'cookie' | null;
  onClose: () => void;
}

export const LegalModal: React.FC<LegalModalProps> = ({ type, onClose }) => {
  if (!type) return null;

  const DETAILS = {
    privacy: {
      title: 'Privacy Policy',
      content:
        'TradeFlow Inc. is committed to maintaining the confidentiality, integrity, and security of user personal and financial market data. We do not sell your personal trading signals or telemetry to third-party data brokers. All transmitted web communication is encrypted using TLS 1.3.',
    },
    terms: {
      title: 'Terms of Service',
      content:
        'By utilizing the TradeFlow platform, you acknowledge that financial markets involve risk. Market data provided by GlobalFeed is for informational and educational purposes. Past market performance is not indicative of future returns.',
    },
    risk: {
      title: 'Risk Disclosure Statement',
      content:
        'Trading foreign exchange, cryptocurrencies, equities, and derivative futures contracts carries a high level of risk and may not be suitable for all investors. Leverage creates additional risk and loss exposure. Ensure you understand all risks before trading.',
    },
    cookie: {
      title: 'Cookie Policy',
      content:
        'TradeFlow uses essential functional cookies and session tokens to store your interface layout preferences, active chart timeframes, and security authentication credentials.',
    },
  }[type];

  return (
    <div
      className="fixed inset-0 z-50 bg-black/40 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto animate-in fade-in duration-150"
      onClick={onClose}
      id="legal-modal-backdrop"
    >
      <div
        className="bg-white rounded-2xl shadow-2xl border border-[#E0E3EB] w-full max-w-lg overflow-hidden my-auto"
        onClick={(e) => e.stopPropagation()}
        id="legal-modal-content"
      >
        <div className="flex items-center justify-between p-5 border-b border-[#E0E3EB] bg-[#f7f9ff]">
          <h3 className="font-bold text-lg text-[#181c21]">{DETAILS.title}</h3>
          <button onClick={onClose} className="p-1 text-[#737687] hover:text-[#181c21] rounded-full">
            <span className="material-symbols-outlined text-[20px]">close</span>
          </button>
        </div>

        <div className="p-6 space-y-4 text-sm text-[#434656] leading-relaxed">
          <p>{DETAILS.content}</p>
          <p className="text-xs text-[#737687]">
            Last Updated: August 2026. TradeFlow Financial Technology Solutions.
          </p>
        </div>

        <div className="p-4 bg-[#f1f4fb] border-t border-[#E0E3EB] text-right">
          <button
            onClick={onClose}
            className="px-5 py-2 bg-[#2962FF] text-white rounded-xl text-xs font-bold shadow-xs hover:bg-[#0049db]"
          >
            I Understand
          </button>
        </div>
      </div>
    </div>
  );
};
