import React, { useState } from 'react';

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  isSignedIn: boolean;
  setIsSignedIn: (signedIn: boolean) => void;
}

export const AuthModal: React.FC<AuthModalProps> = ({
  isOpen,
  onClose,
  isSignedIn,
  setIsSignedIn,
}) => {
  const [email, setEmail] = useState('trader@tradeflow.com');
  const [password, setPassword] = useState('••••••••••••');

  if (!isOpen) return null;

  if (isSignedIn) {
    return (
      <div
        className="fixed inset-0 z-50 bg-black/40 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto animate-in fade-in duration-150"
        onClick={onClose}
        id="auth-modal-backdrop"
      >
        <div
          className="bg-white rounded-2xl shadow-2xl border border-[#E0E3EB] w-full max-w-md overflow-hidden p-6 space-y-4"
          onClick={(e) => e.stopPropagation()}
          id="auth-modal-content"
        >
          <div className="flex justify-between items-center border-b border-[#E0E3EB] pb-3">
            <h3 className="font-bold text-lg text-[#181c21]">Trader Account Profile</h3>
            <button onClick={onClose} className="p-1 text-[#737687] hover:text-[#181c21]">
              <span className="material-symbols-outlined text-[20px]">close</span>
            </button>
          </div>

          <div className="flex items-center gap-4 bg-[#f7f9ff] p-4 rounded-xl border border-[#E0E3EB]">
            <div className="w-12 h-12 rounded-full bg-[#2962FF] text-white flex items-center justify-center font-bold text-lg shadow-sm">
              TF
            </div>
            <div>
              <p className="font-bold text-base text-[#181c21]">Bernard Pro Trader</p>
              <p className="text-xs text-[#6A6D78]">bernard.ngck@gmail.com</p>
              <span className="inline-block mt-1 text-[10px] font-bold uppercase px-2 py-0.5 rounded bg-[#089981]/15 text-[#089981]">
                Active Pro Subscription
              </span>
            </div>
          </div>

          <div className="space-y-2 text-xs text-[#434656]">
            <div className="flex justify-between p-2 bg-[#f1f4fb] rounded-lg">
              <span>Account ID:</span>
              <span className="font-mono font-bold text-[#181c21]">TF-904812</span>
            </div>
            <div className="flex justify-between p-2 bg-[#f1f4fb] rounded-lg">
              <span>Execution Desk:</span>
              <span className="font-bold text-[#181c21]">Sub-millisecond Direct Market Access</span>
            </div>
          </div>

          <button
            onClick={() => {
              setIsSignedIn(false);
              onClose();
            }}
            className="w-full py-2.5 bg-[#F23645]/10 text-[#F23645] hover:bg-[#F23645] hover:text-white rounded-xl font-bold text-xs transition-all cursor-pointer"
          >
            Sign Out of TradeFlow
          </button>
        </div>
      </div>
    );
  }

  return (
    <div
      className="fixed inset-0 z-50 bg-black/40 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto animate-in fade-in duration-150"
      onClick={onClose}
      id="auth-modal-backdrop"
    >
      <div
        className="bg-white rounded-2xl shadow-2xl border border-[#E0E3EB] w-full max-w-md overflow-hidden"
        onClick={(e) => e.stopPropagation()}
        id="auth-modal-content"
      >
        <div className="flex items-center justify-between p-5 border-b border-[#E0E3EB] bg-[#f7f9ff]">
          <div className="flex items-center gap-2">
            <span
              className="material-symbols-outlined text-[#2962FF] font-bold text-[24px]"
              style={{ fontVariationSettings: "'FILL' 1" }}
            >
              waterfall_chart
            </span>
            <h3 className="font-bold text-lg text-[#181c21]">Sign In to TradeFlow</h3>
          </div>
          <button onClick={onClose} className="p-1 text-[#737687] hover:text-[#181c21]">
            <span className="material-symbols-outlined text-[20px]">close</span>
          </button>
        </div>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            setIsSignedIn(true);
            onClose();
          }}
          className="p-6 space-y-4"
        >
          <div>
            <label className="block text-xs font-bold text-[#434656] mb-1">Email Address</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full bg-[#f7f9ff] border border-[#E0E3EB] rounded-xl p-3 text-sm focus:ring-2 focus:ring-[#2962FF]"
              required
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-[#434656] mb-1">Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full bg-[#f7f9ff] border border-[#E0E3EB] rounded-xl p-3 text-sm focus:ring-2 focus:ring-[#2962FF]"
              required
            />
          </div>

          <button
            type="submit"
            className="w-full py-3 bg-[#2962FF] hover:bg-[#0049db] text-white rounded-xl font-bold text-sm shadow-md transition-all active:scale-98 cursor-pointer"
          >
            Sign In to Terminal
          </button>

          <p className="text-center text-xs text-[#6A6D78]">
            Don't have an account?{' '}
            <button
              type="button"
              onClick={() => {
                setIsSignedIn(true);
                onClose();
              }}
              className="text-[#2962FF] font-bold hover:underline"
            >
              Create Free Account
            </button>
          </p>
        </form>
      </div>
    </div>
  );
};
