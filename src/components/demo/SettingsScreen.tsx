import React, { useState } from 'react';
import { ChevronRight, User, Cloud, Crown, RotateCw, Bell, Shield, HelpCircle, LogOut, Moon, Sun, Wifi, Smartphone } from 'lucide-react';
import { StatusBar } from './StatusBar';
import { toast } from 'sonner';

interface Props {
  isDark: boolean;
  isPro: boolean;
  toggleDark: () => void;
  onUpgrade: () => void;
  onManageSubscription: () => void;
}

export const SettingsScreen: React.FC<Props> = ({ isDark, isPro, toggleDark, onUpgrade, onManageSubscription }) => {
  const [autoSync, setAutoSync] = useState(true);
  const [wifiOnly, setWifiOnly] = useState(true);
  const [notifications, setNotifications] = useState(true);
  const [autoBackup, setAutoBackup] = useState(true);

  const restore = () => {
    toast.loading('Contacting App Store…', { id: 'restore' });
    setTimeout(() => {
      toast.success('Purchases restored', { id: 'restore', description: 'No active subscriptions found on this Apple ID.' });
    }, 1600);
  };

  return (
    <div className={`flex flex-col h-full ${isDark ? 'bg-slate-950 text-white' : 'bg-slate-50 text-slate-900'}`}>
      <StatusBar isDark={isDark} />

      <div className="px-5 pt-3 pb-3">
        <p className={`text-xs ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>Preferences</p>
        <h1 className="text-2xl font-bold tracking-tight">Settings</h1>
      </div>

      <div className="flex-1 overflow-y-auto px-5 pb-28 space-y-5">
        {/* Profile card */}
        <div className={`rounded-2xl p-4 ${isDark ? 'bg-slate-900 border border-slate-800' : 'bg-white border border-slate-200'} shadow-sm`}>
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-full bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center text-white font-bold">
              BF
            </div>
            <div className="flex-1">
              <div className="text-sm font-semibold">Brent Fisher</div>
              <div className={`text-[11px] ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>brent@easybuildpro.com</div>
            </div>
            {isPro ? (
              <div className="px-2.5 py-1 rounded-full bg-gradient-to-r from-amber-400 to-orange-500 text-white text-[10px] font-bold flex items-center gap-1">
                <Crown className="w-3 h-3" /> PRO
              </div>
            ) : (
              <div className={`px-2.5 py-1 rounded-full text-[10px] font-bold ${isDark ? 'bg-slate-800 text-slate-400' : 'bg-slate-100 text-slate-500'}`}>FREE</div>
            )}
          </div>
        </div>

        {/* Subscription section */}
        <Section title="Subscription" isDark={isDark}>
          {isPro ? (
            <>
              <Row
                icon={Crown}
                iconColor="text-amber-500"
                title="Pro Annual"
                subtitle="Renews Nov 14, 2026 • $79.99"
                onClick={onManageSubscription}
                isDark={isDark}
              />
              <Row
                icon={RotateCw}
                title="Manage Subscription"
                subtitle="Change plan, cancel anytime"
                onClick={onManageSubscription}
                isDark={isDark}
              />
            </>
          ) : (
            <button
              onClick={onUpgrade}
              className="w-full rounded-xl p-4 bg-gradient-to-r from-blue-600 to-indigo-600 text-white flex items-center justify-between active:scale-[0.99] transition-transform"
            >
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-lg bg-white/20 flex items-center justify-center">
                  <Crown className="w-5 h-5" />
                </div>
                <div className="text-left">
                  <div className="text-sm font-semibold">Upgrade to Pro</div>
                  <div className="text-[11px] text-blue-100">7-day free trial</div>
                </div>
              </div>
              <ChevronRight className="w-4 h-4" />
            </button>
          )}
          <Row
            icon={RotateCw}
            title="Restore Purchases"
            subtitle="Recover prior subscription"
            onClick={restore}
            isDark={isDark}
          />
        </Section>

        {/* Cloud sync preferences */}
        <Section title="Cloud Sync" isDark={isDark}>
          <Toggle icon={Cloud} title="Auto-sync" subtitle="Backup after each edit" value={autoSync} onChange={setAutoSync} isDark={isDark} />
          <Toggle icon={Wifi} title="Wi-Fi only" subtitle="Save cellular data" value={wifiOnly} onChange={setWifiOnly} isDark={isDark} />
          <Toggle icon={Shield} title="Auto-backup" subtitle="Keep last 30 days" value={autoBackup} onChange={setAutoBackup} isDark={isDark} />
        </Section>

        {/* Appearance */}
        <Section title="Appearance" isDark={isDark}>
          <Row
            icon={isDark ? Sun : Moon}
            title={isDark ? 'Light Mode' : 'Dark Mode'}
            subtitle="Match system or override"
            onClick={toggleDark}
            isDark={isDark}
            right={<div className={`w-11 h-6 rounded-full p-0.5 transition-colors ${isDark ? 'bg-blue-500' : 'bg-slate-200'}`}>
              <div className={`w-5 h-5 rounded-full bg-white transition-transform shadow ${isDark ? 'translate-x-5' : ''}`} />
            </div>}
          />
        </Section>

        {/* Account */}
        <Section title="Account" isDark={isDark}>
          <Row icon={User} title="Profile Details" subtitle="Name, email, password" isDark={isDark} onClick={() => toast('Profile editor coming soon')} />
          <Toggle icon={Bell} title="Notifications" subtitle="Project updates & tips" value={notifications} onChange={setNotifications} isDark={isDark} />
          <Row icon={Smartphone} title="Linked Devices" subtitle="3 devices • iPhone, iPad, Mac" isDark={isDark} onClick={() => toast('Manage devices')} />
        </Section>

        {/* Support */}
        <Section title="Support" isDark={isDark}>
          <Row icon={HelpCircle} title="Help & Tutorials" subtitle="Get the most from Easy Build Pro" isDark={isDark} onClick={() => toast('Opening Help Center')} />
          <Row icon={Shield} title="Privacy Policy" isDark={isDark} onClick={() => toast('Privacy policy')} />
        </Section>

        <button
          onClick={() => toast('Signed out')}
          className={`w-full rounded-2xl p-3.5 flex items-center justify-center gap-2 text-sm font-medium text-red-500 ${isDark ? 'bg-slate-900 border border-slate-800' : 'bg-white border border-slate-200'}`}
        >
          <LogOut className="w-4 h-4" />
          Sign Out
        </button>

        <div className={`text-center text-[10px] ${isDark ? 'text-slate-600' : 'text-slate-400'} pt-2`}>
          Easy Build Pro v2.0.1 (Build 142)
        </div>
      </div>
    </div>
  );
};

const Section: React.FC<{ title: string; children: React.ReactNode; isDark: boolean }> = ({ title, children, isDark }) => (
  <div>
    <h3 className={`text-[11px] font-semibold uppercase tracking-wider mb-2 px-1 ${isDark ? 'text-slate-500' : 'text-slate-500'}`}>{title}</h3>
    <div className={`rounded-2xl overflow-hidden ${isDark ? 'bg-slate-900 border border-slate-800' : 'bg-white border border-slate-200'} divide-y ${isDark ? 'divide-slate-800' : 'divide-slate-100'} shadow-sm`}>
      {children}
    </div>
  </div>
);

const Row: React.FC<{
  icon: any; title: string; subtitle?: string; onClick?: () => void; isDark: boolean; right?: React.ReactNode; iconColor?: string;
}> = ({ icon: Icon, title, subtitle, onClick, isDark, right, iconColor }) => (
  <button onClick={onClick} className={`w-full flex items-center gap-3 px-4 py-3 text-left active:bg-blue-500/5 transition-colors`}>
    <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${isDark ? 'bg-slate-800' : 'bg-slate-100'}`}>
      <Icon className={`w-4 h-4 ${iconColor || (isDark ? 'text-slate-300' : 'text-slate-600')}`} />
    </div>
    <div className="flex-1 min-w-0">
      <div className="text-sm font-medium">{title}</div>
      {subtitle && <div className={`text-[11px] ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>{subtitle}</div>}
    </div>
    {right ?? <ChevronRight className={`w-4 h-4 ${isDark ? 'text-slate-600' : 'text-slate-300'}`} />}
  </button>
);

const Toggle: React.FC<{
  icon: any; title: string; subtitle?: string; value: boolean; onChange: (v: boolean) => void; isDark: boolean;
}> = ({ icon: Icon, title, subtitle, value, onChange, isDark }) => (
  <div className="w-full flex items-center gap-3 px-4 py-3">
    <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${isDark ? 'bg-slate-800' : 'bg-slate-100'}`}>
      <Icon className={`w-4 h-4 ${isDark ? 'text-slate-300' : 'text-slate-600'}`} />
    </div>
    <div className="flex-1 min-w-0">
      <div className="text-sm font-medium">{title}</div>
      {subtitle && <div className={`text-[11px] ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>{subtitle}</div>}
    </div>
    <button
      onClick={() => onChange(!value)}
      className={`w-11 h-6 rounded-full p-0.5 transition-colors ${value ? 'bg-blue-500' : isDark ? 'bg-slate-700' : 'bg-slate-200'}`}
    >
      <div className={`w-5 h-5 rounded-full bg-white shadow transition-transform ${value ? 'translate-x-5' : ''}`} />
    </button>
  </div>
);
