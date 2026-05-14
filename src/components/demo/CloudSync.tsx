import React, { useState } from 'react';
import { Cloud, CloudOff, CheckCircle2, RefreshCw, AlertCircle, Wifi, HardDrive, Clock } from 'lucide-react';
import { StatusBar } from './StatusBar';
import { toast } from 'sonner';

const syncHistory = [
  { project: 'Maple Ave Renovation', status: 'synced', time: '2 minutes ago', size: '4.2 MB', device: 'iPhone 15 Pro' },
  { project: 'Oakwood Kitchen', status: 'synced', time: '1 hour ago', size: '2.8 MB', device: 'iPad Pro' },
  { project: 'Riverside Office', status: 'syncing', time: 'In progress…', size: '8.1 MB', device: 'iPhone 15 Pro', progress: 64 },
  { project: 'Sunset Villa Plans', status: 'pending', time: 'Waiting for Wi-Fi', size: '12.4 MB', device: 'iPhone 15 Pro' },
  { project: 'Downtown Loft', status: 'synced', time: 'Yesterday', size: '5.6 MB', device: 'MacBook Pro' },
  { project: 'Garage Extension', status: 'synced', time: '2 days ago', size: '3.1 MB', device: 'iPad Pro' },
  { project: 'Beach House Reno', status: 'failed', time: '3 days ago', size: '6.9 MB', device: 'iPhone 15 Pro' },
];

export const CloudSync: React.FC<{ isDark: boolean; isPro: boolean; onUpgrade: () => void }> = ({ isDark, isPro, onUpgrade }) => {
  const [refreshing, setRefreshing] = useState(false);

  const refresh = () => {
    setRefreshing(true);
    setTimeout(() => {
      setRefreshing(false);
      toast.success('Cloud sync complete');
    }, 1400);
  };

  return (
    <div className={`flex flex-col h-full ${isDark ? 'bg-slate-950 text-white' : 'bg-slate-50 text-slate-900'}`}>
      <StatusBar isDark={isDark} />
      <div className="px-5 pt-3 pb-4">
        <div className="flex items-center justify-between mb-4">
          <div>
            <p className={`text-xs ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>Cloud Sync</p>
            <h1 className="text-2xl font-bold tracking-tight">iCloud Backup</h1>
          </div>
          <button
            onClick={refresh}
            className={`w-9 h-9 rounded-full flex items-center justify-center ${isDark ? 'bg-slate-800' : 'bg-white border border-slate-200'}`}
          >
            <RefreshCw className={`w-4 h-4 ${refreshing ? 'animate-spin' : ''}`} />
          </button>
        </div>

        {/* Status card */}
        <div className={`rounded-2xl p-4 mb-3 ${isDark ? 'bg-slate-900 border border-slate-800' : 'bg-white border border-slate-200'} shadow-sm`}>
          <div className="flex items-center gap-3 mb-3">
            <div className="w-10 h-10 rounded-xl bg-emerald-500/15 flex items-center justify-center">
              <Cloud className="w-5 h-5 text-emerald-500" />
            </div>
            <div className="flex-1">
              <div className="text-sm font-semibold">All projects synced</div>
              <div className={`text-[11px] ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>Last backup: 2 minutes ago</div>
            </div>
            <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
          </div>
          <div className="grid grid-cols-3 gap-2 pt-3 border-t border-dashed border-slate-200 dark:border-slate-700">
            <Stat icon={HardDrive} label="Used" value="42.6 MB" isDark={isDark} />
            <Stat icon={Wifi} label="Network" value="Wi-Fi" isDark={isDark} />
            <Stat icon={Clock} label="Auto" value="On" isDark={isDark} />
          </div>
        </div>

        {!isPro && (
          <button
            onClick={onUpgrade}
            className={`w-full rounded-2xl p-3 mb-3 flex items-center justify-between ${isDark ? 'bg-amber-500/10 border border-amber-500/30' : 'bg-amber-50 border border-amber-200'}`}
          >
            <div className="flex items-center gap-2.5 text-left">
              <AlertCircle className="w-4 h-4 text-amber-500 flex-shrink-0" />
              <div>
                <div className={`text-xs font-semibold ${isDark ? 'text-amber-200' : 'text-amber-800'}`}>Free plan: 100 MB limit</div>
                <div className={`text-[10px] ${isDark ? 'text-amber-300/80' : 'text-amber-700'}`}>Upgrade for unlimited cloud storage</div>
              </div>
            </div>
            <span className="text-xs font-semibold text-amber-600">Upgrade</span>
          </button>
        )}
      </div>

      <div className="flex-1 overflow-y-auto px-5 pb-28">
        <h3 className={`text-xs font-semibold uppercase tracking-wide mb-2 ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
          Recent Activity
        </h3>
        <div className="space-y-2">
          {syncHistory.map((s, i) => (
            <div key={i} className={`rounded-xl p-3 flex items-center gap-3 ${isDark ? 'bg-slate-900 border border-slate-800' : 'bg-white border border-slate-200'}`}>
              <StatusIcon status={s.status} />
              <div className="flex-1 min-w-0">
                <div className="text-xs font-semibold truncate">{s.project}</div>
                <div className={`text-[10px] mt-0.5 ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
                  {s.device} • {s.size}
                </div>
                {s.status === 'syncing' && (
                  <div className={`mt-1.5 h-1 rounded-full overflow-hidden ${isDark ? 'bg-slate-800' : 'bg-slate-200'}`}>
                    <div className="h-full bg-blue-500 transition-all" style={{ width: `${s.progress}%` }} />
                  </div>
                )}
              </div>
              <span className={`text-[10px] flex-shrink-0 ${isDark ? 'text-slate-500' : 'text-slate-400'}`}>{s.time}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

const Stat: React.FC<{ icon: any; label: string; value: string; isDark: boolean }> = ({ icon: Icon, label, value, isDark }) => (
  <div className="flex flex-col items-center">
    <Icon className={`w-3.5 h-3.5 mb-1 ${isDark ? 'text-slate-400' : 'text-slate-500'}`} />
    <div className="text-[11px] font-semibold">{value}</div>
    <div className={`text-[9px] ${isDark ? 'text-slate-500' : 'text-slate-400'}`}>{label}</div>
  </div>
);

const StatusIcon: React.FC<{ status: string }> = ({ status }) => {
  if (status === 'synced') return (
    <div className="w-8 h-8 rounded-lg bg-emerald-500/15 flex items-center justify-center flex-shrink-0">
      <CheckCircle2 className="w-4 h-4 text-emerald-500" />
    </div>
  );
  if (status === 'syncing') return (
    <div className="w-8 h-8 rounded-lg bg-blue-500/15 flex items-center justify-center flex-shrink-0">
      <RefreshCw className="w-4 h-4 text-blue-500 animate-spin" />
    </div>
  );
  if (status === 'pending') return (
    <div className="w-8 h-8 rounded-lg bg-amber-500/15 flex items-center justify-center flex-shrink-0">
      <Clock className="w-4 h-4 text-amber-500" />
    </div>
  );
  return (
    <div className="w-8 h-8 rounded-lg bg-red-500/15 flex items-center justify-center flex-shrink-0">
      <CloudOff className="w-4 h-4 text-red-500" />
    </div>
  );
};
