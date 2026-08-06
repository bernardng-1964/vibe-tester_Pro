import React from 'react';

interface NotificationsModalProps {
  isOpen: boolean;
  onClose: () => void;
  onClear: () => void;
}

export const NotificationsModal: React.FC<NotificationsModalProps> = ({
  isOpen,
  onClose,
  onClear,
}) => {
  if (!isOpen) return null;

  const NOTIFICATIONS = [
    {
      id: '1',
      title: 'S&P 500 Level Alert',
      message: 'S&P 500 crossed 5,430 support level.',
      time: '5 mins ago',
      type: 'alert',
    },
    {
      id: '2',
      title: 'Economic Release',
      message: 'US Consumer Confidence Index came in at 100.3 (Exp. 99.8).',
      time: '22 mins ago',
      type: 'info',
    },
    {
      id: '3',
      title: 'Market Order Executed',
      message: 'Bought 10 AAPL @ $224.23',
      time: '1 hour ago',
      type: 'trade',
    },
  ];

  return (
    <div
      className="fixed inset-0 z-50 bg-black/40 backdrop-blur-xs flex items-start justify-end p-4 pt-16 md:pt-20 animate-in fade-in duration-150"
      onClick={onClose}
      id="notifications-modal-backdrop"
    >
      <div
        className="bg-white rounded-2xl shadow-2xl border border-[#E0E3EB] w-full max-w-sm overflow-hidden"
        onClick={(e) => e.stopPropagation()}
        id="notifications-modal-content"
      >
        <div className="flex items-center justify-between p-4 border-b border-[#E0E3EB] bg-[#f7f9ff]">
          <div className="flex items-center gap-2">
            <span className="material-symbols-outlined text-[#2962FF]">notifications</span>
            <h3 className="font-bold text-sm text-[#181c21]">Market Notifications</h3>
          </div>
          <button
            onClick={onClear}
            className="text-xs text-[#2962FF] font-semibold hover:underline cursor-pointer"
          >
            Clear All
          </button>
        </div>

        <div className="divide-y divide-[#E0E3EB] max-h-[60vh] overflow-y-auto">
          {NOTIFICATIONS.map((n) => (
            <div key={n.id} className="p-3.5 hover:bg-[#f1f4fb] transition-colors">
              <div className="flex justify-between items-start mb-1">
                <span className="font-bold text-xs text-[#181c21]">{n.title}</span>
                <span className="text-[10px] text-[#737687]">{n.time}</span>
              </div>
              <p className="text-xs text-[#434656] leading-snug">{n.message}</p>
            </div>
          ))}
        </div>

        <div className="p-3 bg-[#f1f4fb] text-center border-t border-[#E0E3EB]">
          <button
            onClick={onClose}
            className="text-xs font-bold text-[#434656] hover:text-[#181c21]"
          >
            Close Notifications
          </button>
        </div>
      </div>
    </div>
  );
};
