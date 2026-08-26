import React from 'react';
import { CheckCircle2, AlertCircle, Info } from 'lucide-react';
import { useChat } from '../context/ChatContext';

export const Toast = () => {
  const { toast } = useChat();

  if (!toast.show) return null;

  const icons = {
    success: <CheckCircle2 className="w-4 h-4 text-emerald-400" />,
    error: <AlertCircle className="w-4 h-4 text-rose-400" />,
    info: <Info className="w-4 h-4 text-cyan-400" />,
  };

  return (
    <div className="fixed bottom-20 right-6 z-50 animate-slide-up">
      <div className="flex items-center space-x-2.5 px-4 py-2.5 rounded-xl glass-panel border border-slate-700/80 shadow-2xl text-xs text-slate-200 font-medium">
        {icons[toast.type] || icons.info}
        <span>{toast.message}</span>
      </div>
    </div>
  );
};
