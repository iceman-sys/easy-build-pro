import React from 'react';

export const StatusBar: React.FC<{ isDark: boolean }> = ({ isDark }) => (
  <div className={`flex justify-between items-center px-6 pt-3 pb-1 text-[11px] font-semibold ${isDark ? 'text-white' : 'text-slate-900'}`}>
    <span>9:41</span>
    <div className="flex items-center gap-1">
      <div className="flex gap-0.5">
        <div className="w-1 h-1 rounded-full bg-current" />
        <div className="w-1 h-1.5 rounded-full bg-current" />
        <div className="w-1 h-2 rounded-full bg-current" />
        <div className="w-1 h-2.5 rounded-full bg-current" />
      </div>
      <svg className="w-3.5 h-2.5" viewBox="0 0 16 10" fill="currentColor">
        <path d="M8 3a5 5 0 0 1 3.5 1.4l1-1A6.5 6.5 0 0 0 8 1.5a6.5 6.5 0 0 0-4.5 1.9l1 1A5 5 0 0 1 8 3Zm0 3a2 2 0 0 1 1.4.6l1-1A3.5 3.5 0 0 0 8 4.5a3.5 3.5 0 0 0-2.4 1.1l1 1A2 2 0 0 1 8 6Zm0 3a1 1 0 1 0 0-2 1 1 0 0 0 0 2Z" />
      </svg>
      <div className={`w-6 h-2.5 rounded-sm border ${isDark ? 'border-white' : 'border-slate-900'} relative`}>
        <div className={`absolute inset-0.5 rounded-sm ${isDark ? 'bg-white' : 'bg-slate-900'}`} style={{ width: '80%' }} />
      </div>
    </div>
  </div>
);
