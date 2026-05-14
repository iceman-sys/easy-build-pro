import React from 'react';
import { Folder, Cloud, Plus, Crown, Settings } from 'lucide-react';

export type HomeTab = 'projects' | 'cloud' | 'pro' | 'settings';

interface Props {
  active: HomeTab;
  onChange: (t: HomeTab) => void;
  onNewProject: () => void;
  isDark: boolean;
}

export const BottomNav: React.FC<Props> = ({ active, onChange, onNewProject, isDark }) => {
  const items: { id: HomeTab; icon: any; label: string }[] = [
    { id: 'projects', icon: Folder, label: 'Projects' },
    { id: 'cloud', icon: Cloud, label: 'Cloud' },
    { id: 'pro', icon: Crown, label: 'Pro' },
    { id: 'settings', icon: Settings, label: 'Settings' },
  ];

  return (
    <div className={`absolute bottom-0 left-0 right-0 ${isDark ? 'bg-slate-950/95' : 'bg-white/95'} backdrop-blur-md border-t ${isDark ? 'border-slate-800' : 'border-slate-200'} px-2 pt-2 pb-5 flex items-center justify-around z-20`}>
      {items.slice(0, 2).map((it) => (
        <NavItem key={it.id} icon={it.icon} label={it.label} active={active === it.id} isDark={isDark} onClick={() => onChange(it.id)} />
      ))}
      <button
        onClick={onNewProject}
        className="w-12 h-12 rounded-2xl bg-blue-600 flex items-center justify-center shadow-lg shadow-blue-500/40 -mt-6 active:scale-95 transition-transform"
      >
        <Plus className="w-6 h-6 text-white" strokeWidth={2.5} />
      </button>
      {items.slice(2).map((it) => (
        <NavItem key={it.id} icon={it.icon} label={it.label} active={active === it.id} isDark={isDark} onClick={() => onChange(it.id)} />
      ))}
    </div>
  );
};

const NavItem: React.FC<{ icon: any; label: string; active?: boolean; isDark: boolean; onClick: () => void }> = ({
  icon: Icon, label, active, isDark, onClick,
}) => (
  <button onClick={onClick} className="flex flex-col items-center gap-0.5 py-1 px-3 active:scale-95 transition-transform">
    <Icon className={`w-5 h-5 ${active ? 'text-blue-500' : isDark ? 'text-slate-500' : 'text-slate-400'}`} />
    <span className={`text-[9px] font-medium ${active ? 'text-blue-500' : isDark ? 'text-slate-500' : 'text-slate-400'}`}>{label}</span>
  </button>
);
