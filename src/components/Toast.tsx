import React from 'react';
import { CheckCircle2, Info, X } from 'lucide-react';

interface ToastProps {
  message: string | null;
  type?: 'success' | 'info';
  onClose: () => void;
}

export const Toast: React.FC<ToastProps> = ({ message, type = 'success', onClose }) => {
  if (!message) return null;

  return (
    <div
      id="global-toast-notification"
      className="fixed bottom-6 right-6 z-50 flex items-center gap-3 bg-[#17122a]/95 text-white px-5 py-4 rounded-xl border border-purple-500/40 shadow-2xl shadow-purple-950/50 backdrop-blur-md animate-bounce-short transition-all max-w-md"
      role="status"
      aria-live="polite"
    >
      {type === 'success' ? (
        <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
      ) : (
        <Info className="w-5 h-5 text-purple-400 shrink-0" />
      )}
      <p className="text-sm font-medium text-slate-100 flex-1">{message}</p>
      <button
        id="toast-close-btn"
        onClick={onClose}
        className="p-1 text-slate-400 hover:text-white rounded-lg hover:bg-white/10 transition-colors"
        aria-label="Close notification"
      >
        <X className="w-4 h-4" />
      </button>
    </div>
  );
};
