import React from 'react';

interface FooterProps {
  onOpenLegal: (type: 'privacy' | 'terms' | 'risk' | 'cookie') => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenLegal }) => {
  return (
    <footer
      className="bg-[#e5e8ef] w-full mt-auto border-t border-[#E0E3EB] select-none"
      id="footer-container"
    >
      <div className="flex flex-col md:flex-row justify-between items-center px-4 md:px-6 py-8 max-w-[1440px] mx-auto gap-4">
        {/* Brand & Copyright */}
        <div className="flex items-center gap-2">
          <span
            className="material-symbols-outlined text-[#0049db] font-bold text-[22px]"
            style={{ fontVariationSettings: "'FILL' 1" }}
          >
            waterfall_chart
          </span>
          <p className="text-xs text-[#434656] font-medium">
            © 2024 TradeFlow Inc. Market data provided by GlobalFeed.
          </p>
        </div>

        {/* Links */}
        <nav className="flex flex-wrap justify-center gap-6 text-xs text-[#6A6D78]">
          <button
            onClick={() => onOpenLegal('privacy')}
            className="hover:text-[#181c21] hover:underline underline-offset-4 transition-all cursor-pointer font-medium"
            id="footer-link-privacy"
          >
            Privacy Policy
          </button>
          <button
            onClick={() => onOpenLegal('terms')}
            className="hover:text-[#181c21] hover:underline underline-offset-4 transition-all cursor-pointer font-medium"
            id="footer-link-terms"
          >
            Terms of Service
          </button>
          <button
            onClick={() => onOpenLegal('risk')}
            className="hover:text-[#181c21] hover:underline underline-offset-4 transition-all cursor-pointer font-medium"
            id="footer-link-risk"
          >
            Risk Disclosure
          </button>
          <button
            onClick={() => onOpenLegal('cookie')}
            className="hover:text-[#181c21] hover:underline underline-offset-4 transition-all cursor-pointer font-medium"
            id="footer-link-cookie"
          >
            Cookie Policy
          </button>
        </nav>
      </div>
    </footer>
  );
};
