import React, { useState } from 'react';

interface ProUpgradeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ProUpgradeModal: React.FC<ProUpgradeModalProps> = ({ isOpen, onClose }) => {
  const [billingCycle, setBillingCycle] = useState<'annual' | 'monthly'>('annual');
  const [subscribed, setSubscribed] = useState(false);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto animate-in fade-in duration-150"
      onClick={onClose}
      id="pro-modal-backdrop"
    >
      <div
        className="bg-white rounded-3xl shadow-2xl border border-[#E0E3EB] w-full max-w-3xl overflow-hidden my-auto"
        onClick={(e) => e.stopPropagation()}
        id="pro-modal-content"
      >
        {/* Header */}
        <div className="bg-gradient-to-r from-[#0049db] to-[#2962FF] p-6 md:p-8 text-white relative">
          <button
            onClick={onClose}
            className="absolute top-4 right-4 p-2 text-white/80 hover:text-white rounded-full bg-white/10"
          >
            <span className="material-symbols-outlined text-[20px]">close</span>
          </button>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/20 text-xs font-bold uppercase tracking-wider mb-3">
            <span className="material-symbols-outlined text-[16px]">bolt</span> TradeFlow Pro
          </div>
          <h2 className="text-2xl md:text-3xl font-extrabold tracking-tight">
            Unlock Full Institutional Market Data
          </h2>
          <p className="text-white/80 text-sm mt-2 max-w-xl">
            Get tick-by-tick level 2 quotes, unlimited custom alerts, pine script indicator tools, and priority execution algorithms.
          </p>
        </div>

        {/* Content */}
        <div className="p-6 md:p-8 space-y-6">
          {/* Billing Switcher */}
          <div className="flex justify-center">
            <div className="bg-[#f1f4fb] p-1 rounded-xl inline-flex items-center gap-1 border border-[#E0E3EB]">
              <button
                onClick={() => setBillingCycle('annual')}
                className={`px-4 py-2 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                  billingCycle === 'annual'
                    ? 'bg-[#2962FF] text-white shadow-xs'
                    : 'text-[#434656] hover:text-[#181c21]'
                }`}
              >
                Annual Billing (Save 25%)
              </button>
              <button
                onClick={() => setBillingCycle('monthly')}
                className={`px-4 py-2 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                  billingCycle === 'monthly'
                    ? 'bg-[#2962FF] text-white shadow-xs'
                    : 'text-[#434656] hover:text-[#181c21]'
                }`}
              >
                Monthly Billing
              </button>
            </div>
          </div>

          {subscribed ? (
            <div className="py-8 text-center bg-[#089981]/10 rounded-2xl border border-[#089981]/30 p-6">
              <span className="material-symbols-outlined text-[48px] text-[#089981] mb-2">
                workspace_premium
              </span>
              <h3 className="text-xl font-bold text-[#181c21]">Welcome to TradeFlow Pro!</h3>
              <p className="text-sm text-[#434656] mt-1">
                Your account has been upgraded. All level 2 real-time feeds and deep analytics are now unlocked.
              </p>
              <button
                onClick={onClose}
                className="mt-4 px-6 py-2.5 bg-[#089981] text-white rounded-xl font-bold text-sm shadow-md"
              >
                Continue Trading
              </button>
            </div>
          ) : (
            <>
              {/* Plans Grid */}
              <div className="grid md:grid-cols-2 gap-4">
                {/* Free Tier */}
                <div className="p-5 rounded-2xl border border-[#E0E3EB] bg-[#f7f9ff] flex flex-col justify-between">
                  <div>
                    <h3 className="font-bold text-lg text-[#181c21]">Basic Trader</h3>
                    <p className="text-2xl font-extrabold text-[#181c21] my-2">$0</p>
                    <ul className="space-y-2 text-xs text-[#434656] my-4">
                      <li className="flex items-center gap-2">
                        <span className="material-symbols-outlined text-[#089981] text-[16px]">check</span>
                        Real-time delayed quotes
                      </li>
                      <li className="flex items-center gap-2">
                        <span className="material-symbols-outlined text-[#089981] text-[16px]">check</span>
                        Standard technical charts
                      </li>
                      <li className="flex items-center gap-2 text-[#737687] line-through">
                        Level 2 Orderbook Data
                      </li>
                    </ul>
                  </div>
                  <div className="text-center text-xs text-[#737687] font-semibold py-2">Current Plan</div>
                </div>

                {/* Pro Tier */}
                <div className="p-5 rounded-2xl border-2 border-[#2962FF] bg-white relative flex flex-col justify-between shadow-md">
                  <div className="absolute -top-3 right-4 bg-[#2962FF] text-white text-[10px] font-extrabold px-3 py-0.5 rounded-full uppercase tracking-wider">
                    Recommended
                  </div>
                  <div>
                    <h3 className="font-bold text-lg text-[#181c21]">TradeFlow Pro</h3>
                    <p className="text-2xl font-extrabold text-[#2962FF] my-2">
                      {billingCycle === 'annual' ? '$14.99' : '$19.99'}
                      <span className="text-xs text-[#6A6D78] font-normal">/month</span>
                    </p>
                    <ul className="space-y-2 text-xs text-[#181c21] my-4 font-medium">
                      <li className="flex items-center gap-2">
                        <span className="material-symbols-outlined text-[#089981] text-[16px]">check</span>
                        Tick-by-tick sub-second streaming
                      </li>
                      <li className="flex items-center gap-2">
                        <span className="material-symbols-outlined text-[#089981] text-[16px]">check</span>
                        Unlimited SMS/Push Price Alerts
                      </li>
                      <li className="flex items-center gap-2">
                        <span className="material-symbols-outlined text-[#089981] text-[16px]">check</span>
                        Level 2 Depth of Market & Orderflow
                      </li>
                      <li className="flex items-center gap-2">
                        <span className="material-symbols-outlined text-[#089981] text-[16px]">check</span>
                        Global Macro Economic Calendar
                      </li>
                    </ul>
                  </div>
                  <button
                    onClick={() => setSubscribed(true)}
                    className="w-full py-3 bg-[#2962FF] hover:bg-[#0049db] text-white rounded-xl font-bold text-sm shadow-md transition-all active:scale-98 cursor-pointer"
                  >
                    Upgrade to Pro Now
                  </button>
                </div>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
};
