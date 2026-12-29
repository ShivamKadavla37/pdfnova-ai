import React from 'react';
import { CheckCircle2, AlertCircle, Info, AlertTriangle, X } from 'lucide-react';
import { useStore } from '../../store/useStore';

export const ToastContainer: React.FC = () => {
  const { toasts, removeToast } = useStore();

  if (toasts.length === 0) return null;

  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col gap-2 max-w-sm w-full pointer-events-none">
      {toasts.map((toast) => {
        const iconMap = {
          success: <CheckCircle2 className="w-4 h-4 text-emerald-500 flex-shrink-0" />,
          error: <AlertCircle className="w-4 h-4 text-rose-500 flex-shrink-0" />,
          warning: <AlertTriangle className="w-4 h-4 text-amber-500 flex-shrink-0" />,
          info: <Info className="w-4 h-4 text-cyan-500 flex-shrink-0" />,
        };

        const bgMap = {
          success: 'bg-[#0D1528] border-emerald-200 dark:border-emerald-900/60',
          error: 'bg-[#0D1528] border-rose-200 dark:border-rose-900/60',
          warning: 'bg-[#0D1528] border-amber-200 dark:border-amber-900/60',
          info: 'bg-[#0D1528] border-cyan-200 dark:border-cyan-900/60',
        };

        return (
          <div
            key={toast.id}
            className={`pointer-events-auto flex items-start gap-3 p-3.5 rounded-xl border shadow-lg transition-all animate-in slide-in-from-bottom-2 ${bgMap[toast.type]}`}
          >
            {iconMap[toast.type]}
            <p className="text-xs font-medium text-slate-800 dark:text-slate-200 flex-1 leading-relaxed">
              {toast.message}
            </p>
            <button
              onClick={() => removeToast(toast.id)}
              className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
        );
      })}
    </div>
  );
};
