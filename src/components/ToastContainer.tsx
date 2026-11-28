import React from 'react';
import { useDealBridge } from '../context/DealBridgeContext';
import { CheckCircle2, AlertCircle, Info, X } from 'lucide-react';

export const ToastContainer: React.FC = () => {
  const { toasts, removeToast } = useDealBridge();

  if (toasts.length === 0) return null;

  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col gap-3 max-w-sm w-full px-4">
      {toasts.map((toast) => (
        <div
          key={toast.id}
          className={`flex items-center justify-between p-4 rounded-xl border shadow-xl backdrop-blur-md transition-all ${
            toast.type === 'success'
              ? 'bg-[#1E1B4B]/95 border-[#8B7CF6]/40 text-[#F5F7FF]'
              : toast.type === 'error'
              ? 'bg-red-950/95 border-red-500/40 text-red-100'
              : 'bg-[#1E1B4B]/95 border-[#5046E5]/40 text-[#F5F7FF]'
          }`}
        >
          <div className="flex items-center gap-3">
            {toast.type === 'success' && <CheckCircle2 className="w-5 h-5 text-[#8B7CF6] shrink-0" />}
            {toast.type === 'error' && <AlertCircle className="w-5 h-5 text-red-400 shrink-0" />}
            {toast.type === 'info' && <Info className="w-5 h-5 text-[#C7C1FF] shrink-0" />}
            <p className="text-sm font-medium">{toast.message}</p>
          </div>
          <button
            onClick={() => removeToast(toast.id)}
            className="text-[#C7C1FF] hover:text-white p-1 rounded-lg hover:bg-white/5 transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      ))}
    </div>
  );
};
