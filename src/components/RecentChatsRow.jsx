import React from 'react';
import { MessageSquare, ArrowRight, Clock, Sparkles } from 'lucide-react';

export const RecentChatsRow = ({ recentChats = [], onSelectChat, onViewAll }) => {
  const defaultRecent = [
    {
      id: 'recent-1',
      title: 'Create a modern landing page',
      preview: 'Build a responsive SaaS homepage with Tailwind CSS and dark mode support...',
      time: '2m ago',
      category: 'Code & Web',
    },
    {
      id: 'recent-2',
      title: 'Explain quantum computing',
      preview: 'Qubits, superposition, and quantum entanglement explained with intuitive analogies...',
      time: '1h ago',
      category: 'Science & AI',
    },
  ];

  const items = recentChats && recentChats.length > 0
    ? recentChats.slice(0, 2).map((c, i) => ({
        id: c.id || `rec_${i}`,
        title: c.title || 'Untitled Conversation',
        preview: c.messages?.[c.messages.length - 1]?.content?.slice(0, 80) || defaultRecent[i % 2].preview,
        time: c.messages?.[0] ? 'Recently' : defaultRecent[i % 2].time,
        category: 'Conversation',
      }))
    : defaultRecent;

  return (
    <div className="w-full max-w-6xl mx-auto px-4 mb-6 select-none">
      <div className="flex items-center justify-between mb-3 px-1">
        <div className="flex items-center gap-2">
          <MessageSquare className="w-4 h-4 text-purple-400" />
          <h2 className="text-sm sm:text-base font-bold text-white tracking-tight">
            Recent Chats
          </h2>
        </div>
        <button
          onClick={onViewAll}
          className="text-xs font-semibold text-purple-400 hover:text-purple-300 flex items-center gap-1 transition-colors cursor-pointer"
        >
          <span>View all</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
        {items.map((item) => (
          <div
            key={item.id}
            onClick={() => onSelectChat && onSelectChat(item)}
            className="group relative rounded-2xl bg-[#090f28]/70 hover:bg-[#0d163a]/90 backdrop-blur-xl border border-white/[0.08] hover:border-purple-500/40 p-4 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-purple-950/30 cursor-pointer flex flex-col justify-between min-h-[96px]"
          >
            <div className="flex items-start justify-between gap-3 mb-1.5">
              <div className="flex items-center gap-2 min-w-0">
                <div className="w-7 h-7 rounded-lg bg-purple-500/10 border border-purple-500/20 flex items-center justify-center flex-shrink-0 text-purple-400">
                  <MessageSquare className="w-3.5 h-3.5" />
                </div>
                <h3 className="text-sm font-semibold text-white group-hover:text-purple-200 transition-colors truncate">
                  {item.title}
                </h3>
              </div>
              <div className="flex items-center gap-1 text-[11px] text-slate-400 font-mono flex-shrink-0">
                <Clock className="w-3 h-3" />
                <span>{item.time}</span>
              </div>
            </div>

            <p className="text-xs text-slate-400 line-clamp-1 pl-9">
              {item.preview}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default RecentChatsRow;
