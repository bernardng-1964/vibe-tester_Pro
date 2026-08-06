import React from 'react';

interface SettingsModalProps {
  isOpen: boolean;
  onClose: () => void;
  refreshIntervalSec: number;
  setRefreshIntervalSec: (sec: number) => void;
  soundEnabled: boolean;
  setSoundEnabled: (enabled: boolean) => void;
  currency: string;
  setCurrency: (currency: string) => void;
}

export const SettingsModal: React.FC<SettingsModalProps> = ({
  isOpen,
  onClose,
  refreshIntervalSec,
  setRefreshIntervalSec,
  soundEnabled,
  setSoundEnabled,
  currency,
  setCurrency,
}) => {
  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-black/40 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto animate-in fade-in duration-150"
      onClick={onClose}
      id="settings-modal-backdrop"
    >
      <div
        className="bg-white rounded-2xl shadow-2xl border border-[#E0E3EB] w-full max-w-md overflow-hidden"
        onClick={(e) => e.stopPropagation()}
        id="settings-modal-content"
      >
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b border-[#E0E3EB] bg-[#f7f9ff]">
          <div className="flex items-center gap-2">
            <span className="material-symbols-outlined text-[#2962FF]">settings</span>
            <h3 className="font-bold text-lg text-[#181c21]">Platform Preferences</h3>
          </div>
          <button
            onClick={onClose}
            className="p-1 text-[#737687] hover:text-[#181c21] rounded-full"
          >
            <span className="material-symbols-outlined text-[20px]">close</span>
          </button>
        </div>

        {/* Content */}
        <div className="p-5 space-y-5 text-sm text-[#181c21]">
          {/* Refresh rate */}
          <div className="space-y-2">
            <label className="font-bold text-xs uppercase tracking-wider text-[#434656] block">
              Market Data Refresh Interval
            </label>
            <div className="grid grid-cols-4 gap-2">
              {[1, 3, 5, 0].map((sec) => (
                <button
                  key={sec}
                  onClick={() => setRefreshIntervalSec(sec)}
                  className={`py-2 rounded-xl text-xs font-bold border transition-all cursor-pointer ${
                    refreshIntervalSec === sec
                      ? 'bg-[#2962FF] text-white border-[#2962FF] shadow-xs'
                      : 'bg-white border-[#E0E3EB] text-[#434656] hover:bg-[#f1f4fb]'
                  }`}
                >
                  {sec === 0 ? 'Paused' : `${sec}s`}
                </button>
              ))}
            </div>
            <p className="text-xs text-[#6A6D78]">
              Controls how frequently prices tick with simulated live exchange socket feeds.
            </p>
          </div>

          {/* Sound Alerts Toggle */}
          <div className="flex items-center justify-between pt-3 border-t border-[#E0E3EB]">
            <div>
              <p className="font-bold text-sm">Tick Sound Effects</p>
              <p className="text-xs text-[#6A6D78]">Play audio cue on major price swings</p>
            </div>
            <button
              onClick={() => setSoundEnabled(!soundEnabled)}
              className={`w-12 h-6 rounded-full transition-colors p-1 cursor-pointer ${
                soundEnabled ? 'bg-[#089981]' : 'bg-[#E0E3EB]'
              }`}
            >
              <div
                className={`w-4 h-4 bg-white rounded-full transition-transform ${
                  soundEnabled ? 'translate-x-6' : 'translate-x-0'
                }`}
              />
            </button>
          </div>

          {/* Base Currency Selection */}
          <div className="space-y-2 pt-3 border-t border-[#E0E3EB]">
            <label className="font-bold text-xs uppercase tracking-wider text-[#434656] block">
              Display Currency
            </label>
            <select
              value={currency}
              onChange={(e) => setCurrency(e.target.value)}
              className="w-full bg-white border border-[#E0E3EB] rounded-xl p-2.5 text-sm font-medium focus:ring-2 focus:ring-[#2962FF]"
            >
              <option value="USD">USD ($ - US Dollar)</option>
              <option value="EUR">EUR (€ - Euro)</option>
              <option value="GBP">GBP (£ - British Pound)</option>
              <option value="JPY">JPY (¥ - Japanese Yen)</option>
            </select>
          </div>
        </div>

        {/* Footer */}
        <div className="p-4 bg-[#f1f4fb] border-t border-[#E0E3EB] text-right">
          <button
            onClick={onClose}
            className="px-5 py-2 bg-[#2962FF] text-white rounded-xl text-xs font-bold shadow-xs hover:bg-[#0049db] cursor-pointer"
          >
            Save Preferences
          </button>
        </div>
      </div>
    </div>
  );
};
