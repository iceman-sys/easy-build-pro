import React, { useState } from 'react';
import { Search, Crown, Folder, MoreVertical, Cloud, CloudOff, Sun, Moon, Bell } from 'lucide-react';
import { StatusBar } from './StatusBar';

const PROJECT_IMGS = [
  'https://d64gsuwffb70l.cloudfront.net/6a057e1bea1de2e0b5741262_1778744992661_fa574a91.png',
  'https://d64gsuwffb70l.cloudfront.net/6a057e1bea1de2e0b5741262_1778745007192_5b01ba7d.png',
  'https://d64gsuwffb70l.cloudfront.net/6a057e1bea1de2e0b5741262_1778744986168_ed264eac.jpg',
  'https://d64gsuwffb70l.cloudfront.net/6a057e1bea1de2e0b5741262_1778744986208_9973ab0b.jpg',
  'https://d64gsuwffb70l.cloudfront.net/6a057e1bea1de2e0b5741262_1778745082621_6af53917.png',
  'https://d64gsuwffb70l.cloudfront.net/6a057e1bea1de2e0b5741262_1778745033712_331b2ce4.png',
];

const initialProjects = [
  { name: 'Maple Ave Renovation', date: 'Today', synced: true, img: PROJECT_IMGS[0] },
  { name: 'Oakwood Kitchen', date: 'Yesterday', synced: true, img: PROJECT_IMGS[1] },
  { name: 'Riverside Office', date: '2 days ago', synced: true, img: PROJECT_IMGS[2] },
  { name: 'Sunset Villa Plans', date: '4 days ago', synced: false, img: PROJECT_IMGS[3] },
  { name: 'Downtown Loft', date: 'Last week', synced: true, img: PROJECT_IMGS[4] },
  { name: 'Garage Extension', date: 'Last week', synced: true, img: PROJECT_IMGS[5] },
];

interface Props {
  isDark: boolean;
  isPro: boolean;
  toggleDark: () => void;
  onOpenProject: () => void;
  onUpgrade: () => void;
  onShowOnboarding: () => void;
}

export const Dashboard: React.FC<Props> = ({ isDark, isPro, toggleDark, onOpenProject, onUpgrade, onShowOnboarding }) => {
  const [query, setQuery] = useState('');
  const [tab, setTab] = useState<'recent' | 'all' | 'shared'>('recent');
  const filtered = initialProjects.filter((p) => p.name.toLowerCase().includes(query.toLowerCase()));

  return (
    <div className={`flex flex-col h-full ${isDark ? 'bg-slate-950 text-white' : 'bg-slate-50 text-slate-900'}`}>
      <StatusBar isDark={isDark} />

      {/* Header */}
      <div className="px-5 pt-3 pb-4">
        <div className="flex items-center justify-between mb-4">
          <div>
            <p className={`text-xs ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>Welcome back</p>
            <h1 className="text-2xl font-bold tracking-tight">Brent Fisher</h1>
          </div>
          <div className="flex items-center gap-2">
            <button onClick={toggleDark} className={`w-9 h-9 rounded-full flex items-center justify-center ${isDark ? 'bg-slate-800' : 'bg-white border border-slate-200'}`}>
              {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>
            <button onClick={onShowOnboarding} className={`w-9 h-9 rounded-full flex items-center justify-center ${isDark ? 'bg-slate-800' : 'bg-white border border-slate-200'}`}>
              <Bell className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Pro banner */}
        {!isPro && (
          <button onClick={onUpgrade} className="w-full rounded-2xl p-3.5 bg-gradient-to-r from-blue-600 via-blue-600 to-indigo-600 text-white flex items-center justify-between mb-4 shadow-lg shadow-blue-500/20 active:scale-[0.99] transition-transform">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-white/20 flex items-center justify-center backdrop-blur-sm">
                <Crown className="w-5 h-5" />
              </div>
              <div className="text-left">
                <div className="font-semibold text-sm">Upgrade to Pro</div>
                <div className="text-[11px] text-blue-100">7-day free trial • Cancel anytime</div>
              </div>
            </div>
            <div className="text-xs font-medium opacity-90">→</div>
          </button>
        )}
        {isPro && (
          <div className="w-full rounded-2xl p-3.5 bg-gradient-to-r from-amber-400 to-orange-500 text-white flex items-center gap-3 mb-4 shadow-lg shadow-orange-500/20">
            <div className="w-9 h-9 rounded-xl bg-white/25 flex items-center justify-center">
              <Crown className="w-5 h-5" />
            </div>
            <div>
              <div className="font-semibold text-sm">Pro Member</div>
              <div className="text-[11px] text-white/90">All features unlocked</div>
            </div>
          </div>
        )}

        {/* Search */}
        <div className={`flex items-center gap-2 rounded-2xl px-4 h-11 ${isDark ? 'bg-slate-800' : 'bg-white border border-slate-200'}`}>
          <Search className={`w-4 h-4 ${isDark ? 'text-slate-400' : 'text-slate-400'}`} />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search projects..."
            className={`flex-1 bg-transparent outline-none text-sm ${isDark ? 'placeholder-slate-500' : 'placeholder-slate-400'}`}
          />
        </div>

        {/* Tabs */}
        <div className={`flex mt-4 rounded-xl p-1 ${isDark ? 'bg-slate-800' : 'bg-slate-200/60'}`}>
          {(['recent', 'all', 'shared'] as const).map((t) => (
            <button
              key={t}
              onClick={() => setTab(t)}
              className={`flex-1 py-1.5 text-xs font-medium rounded-lg capitalize transition-all ${
                tab === t
                  ? isDark ? 'bg-slate-700 text-white shadow' : 'bg-white text-slate-900 shadow-sm'
                  : isDark ? 'text-slate-400' : 'text-slate-600'
              }`}
            >
              {t}
            </button>
          ))}
        </div>
      </div>

      {/* Projects grid */}
      <div className="flex-1 overflow-y-auto px-5 pb-28">
        <div className="flex items-center justify-between mb-3">
          <h3 className={`text-sm font-semibold ${isDark ? 'text-slate-300' : 'text-slate-700'}`}>
            <Folder className="w-4 h-4 inline mr-1.5 -mt-0.5" />
            {filtered.length} Projects
          </h3>
          <span className={`text-[11px] ${isDark ? 'text-slate-500' : 'text-slate-400'}`}>Sort: Recent</span>
        </div>
        <div className="grid grid-cols-2 gap-3">
          {filtered.map((p, i) => (
            <button
              key={i}
              onClick={onOpenProject}
              className={`rounded-2xl overflow-hidden text-left active:scale-[0.97] transition-transform ${isDark ? 'bg-slate-900 border border-slate-800' : 'bg-white border border-slate-200'} shadow-sm`}
            >
              <div className="aspect-[3/4] relative overflow-hidden">
                <img src={p.img} alt={p.name} className="w-full h-full object-cover" />
                <div className="absolute top-2 right-2 bg-black/40 backdrop-blur-md rounded-full w-7 h-7 flex items-center justify-center">
                  {p.synced ? <Cloud className="w-3.5 h-3.5 text-white" /> : <CloudOff className="w-3.5 h-3.5 text-amber-300" />}
                </div>
              </div>
              <div className="p-2.5">
                <div className={`text-xs font-semibold truncate ${isDark ? 'text-white' : 'text-slate-900'}`}>{p.name}</div>
                <div className="flex justify-between items-center mt-0.5">
                  <span className={`text-[10px] ${isDark ? 'text-slate-500' : 'text-slate-400'}`}>{p.date}</span>
                  <MoreVertical className={`w-3 h-3 ${isDark ? 'text-slate-600' : 'text-slate-300'}`} />
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};
