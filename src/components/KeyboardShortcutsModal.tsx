import React from 'react';

interface KeyboardShortcutsModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const KeyboardShortcutsModal: React.FC<KeyboardShortcutsModalProps> = ({
  isOpen,
  onClose,
}) => {
  if (!isOpen) return null;

  const shortcuts = [
    { key: '⌘ K / Ctrl + K', description: 'Open Global Symbol Search' },
    { key: '1 - 6', description: 'Quick Switch Asset Category (Indices, Stocks, Crypto...)' },
    { key: 'D', description: 'Toggle Table Row Density (Compact / Standard)' },
    { key: 'M', description: 'Toggle Market Heatmap View' },
    { key: 'Space', description: 'Toggle Watchlist on Selected Instrument' },
    { key: 'Esc', description: 'Close Open Dialogs / Overlays' },
    { key: '?', description: 'Open Keyboard Shortcuts Helper' },
  ];

  return (
    <div
      className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-center justify-center p-4 animate-in fade-in duration-150"
      onClick={onClose}
      id="shortcuts-modal-backdrop"
    >
      <div
        className="bg-white rounded-2xl shadow-2xl border border-[#E0E3EB] w-full max-w-md overflow-hidden"
        onClick={(e) => e.stopPropagation()}
        id="shortcuts-modal-content"
      >
        <div className="flex items-center justify-between p-5 border-b border-[#E0E3EB] bg-[#f7f9ff]">
          <div className="flex items-center gap-2">
            <span className="material-symbols-outlined text-[#2962FF] text-[22px]">keyboard</span>
            <h3 className="font-bold text-lg text-[#181c21]">Keyboard Shortcuts</h3>
          </div>
          <button
            onClick={onClose}
            className="p-1 text-[#737687] hover:text-[#181c21] rounded-full"
          >
            <span className="material-symbols-outlined text-[20px]">close</span>
          </button>
        </div>

        <div className="p-5 divide-y divide-[#E0E3EB] space-y-3">
          {shortcuts.map((sc, idx) => (
            <div key={idx} className="flex justify-between items-center pt-3 first:pt-0">
              <span className="text-sm font-medium text-[#434656]">{sc.description}</span>
              <kbd className="bg-[#f1f4fb] border border-[#E0E3EB] rounded-lg px-2.5 py-1 font-mono text-xs font-bold text-[#181c21] shadow-2xs">
                {sc.key}
              </kbd>
            </div>
          ))}
        </div>

        <div className="p-4 bg-[#f7f9ff] border-t border-[#E0E3EB] text-center">
          <button
            onClick={onClose}
            className="w-full py-2 bg-[#2962FF] text-white rounded-xl text-xs font-bold hover:bg-[#0049db] transition-colors"
          >
            Got it
          </button>
        </div>
      </div>
    </div>
  );
};
