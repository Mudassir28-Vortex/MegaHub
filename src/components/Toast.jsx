import React from 'react';
import { useChat } from '../context/ChatContext';
import { CheckCircle2, AlertCircle, Info, X } from 'lucide-react';

export function Toast() {
  const { toast } = useChat();

  if (!toast || !toast.show) return null;

  const icons = {
    success: <CheckCircle2 className="w-4 h-4 text-emerald-400" />,
    error: <AlertCircle className="w-4 h-4 text-rose-400" />,
    info: <Info className="w-4 h-4 text-cyan-400" />,
  };

  const borders = {
    success: "border-emerald-500/40 bg-[#0d172a]/95 text-emerald-200",
    error: "border-rose-500/40 bg-[#190d16]/95 text-rose-200",
    info: "border-cyan-500/40 bg-[#0d162a]/95 text-cyan-200",
  };

  return (
    <div className="fixed bottom-16 right-6 z-50 animate-slide-up select-none">
      <div className={`flex items-center gap-2.5 px-4 py-3 rounded-2xl border shadow-2xl backdrop-blur-xl text-xs font-semibold ${borders[toast.type] || borders.info}`}>
        {icons[toast.type] || icons.info}
        <span>{toast.message}</span>
      </div>
    </div>
  );
}

