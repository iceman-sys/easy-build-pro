import React, { useState } from 'react';
import { Dashboard } from '@/components/demo/Dashboard';
import { PdfWorkspace } from '@/components/demo/PdfWorkspace';
import { Onboarding } from '@/components/demo/Onboarding';
import { Paywall } from '@/components/demo/Paywall';
import { CloudSync } from '@/components/demo/CloudSync';
import { SettingsScreen } from '@/components/demo/SettingsScreen';
import { ExportSheet } from '@/components/demo/ExportSheet';
import { BottomNav, HomeTab } from '@/components/demo/BottomNav';
import { toast } from 'sonner';
import { Smartphone, Sparkles, Ruler, Cloud, Crown, Palette, MousePointer2, FileDown, RotateCw, Settings as SettingsIcon } from 'lucide-react';

const AppLayout: React.FC = () => {
  const [screen, setScreen] = useState<'home' | 'workspace'>('home');
  const [tab, setTab] = useState<HomeTab>('projects');
  const [isDark, setIsDark] = useState(false);
  const [isPro, setIsPro] = useState(false);
  const [showOnboarding, setShowOnboarding] = useState(true);
  const [showPaywall, setShowPaywall] = useState(false);
  const [showExport, setShowExport] = useState(false);

  const handleUpgrade = () => {
    setIsPro(true);
    setShowPaywall(false);
    toast.success('Welcome to Pro!', { description: 'All features unlocked. Trial ends in 7 days.' });
  };

  const handleTabChange = (t: HomeTab) => {
    if (t === 'pro') {
      if (isPro) {
        setTab('settings');
        toast('Manage your subscription in Settings');
      } else {
        setShowPaywall(true);
      }
      return;
    }
    setTab(t);
  };

  const openProject = () => setScreen('workspace');

  return (
    <div className="min-h-screen w-full bg-gradient-to-br from-slate-100 via-blue-50 to-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 py-8 lg:py-14">
        {/* Header */}
        <header className="flex items-center justify-between mb-10 lg:mb-14">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-600 to-indigo-700 flex items-center justify-center shadow-lg shadow-blue-500/30">
              <Ruler className="w-5 h-5 text-white" strokeWidth={2.5} />
            </div>
            <div>
              <div className="text-lg font-bold text-slate-900">Easy Build Pro</div>
              <div className="text-[11px] text-slate-500 -mt-0.5">Interactive Redesign Demo</div>
            </div>
          </div>
          <div className="hidden sm:flex items-center gap-3">
            <span className="text-xs px-3 py-1.5 rounded-full bg-emerald-500/10 text-emerald-700 font-medium border border-emerald-500/20">
              v2.0 Preview
            </span>
            <a
              href="mailto:iceman051515@gmail.com"
              className="text-xs px-4 py-2 rounded-full bg-slate-900 text-white font-medium hover:bg-slate-800 transition-colors"
            >
              Contact Anh
            </a>
          </div>
        </header>

        <div className="grid lg:grid-cols-[1fr_400px] gap-10 lg:gap-16 items-start">
          {/* Left side - intro + features */}
          <div className="order-2 lg:order-1">
            <div className="mb-8">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-100 text-blue-700 text-xs font-medium mb-4">
                <Sparkles className="w-3 h-3" />
                Proposal Demo for Brent Fisher
              </div>
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-slate-900 leading-tight tracking-tight mb-4">
                A modern refresh that <span className="text-blue-600">drives revenue</span>.
              </h1>
              <p className="text-base text-slate-600 leading-relaxed max-w-xl">
                Try the redesigned Easy Build Pro on the right. Tap any project, draw measurements, switch themes, browse Cloud Sync & Settings, and open the new Export sheet — fully interactive.
              </p>
            </div>

            {/* Quick controls */}
            <div className="bg-white rounded-2xl border border-slate-200 p-5 mb-6 shadow-sm">
              <div className="text-xs font-semibold text-slate-500 uppercase tracking-wide mb-3">Demo Controls</div>
              <div className="grid grid-cols-2 gap-3">
                <button
                  onClick={() => setIsDark(!isDark)}
                  className="flex items-center justify-center gap-2 h-10 rounded-xl border border-slate-200 hover:border-slate-300 hover:bg-slate-50 text-sm font-medium text-slate-700 transition-colors"
                >
                  <Palette className="w-4 h-4" />
                  {isDark ? 'Light Mode' : 'Dark Mode'}
                </button>
                <button
                  onClick={() => {
                    if (isPro) { setIsPro(false); toast('Downgraded to Free'); }
                    else setShowPaywall(true);
                  }}
                  className="flex items-center justify-center gap-2 h-10 rounded-xl border border-slate-200 hover:border-slate-300 hover:bg-slate-50 text-sm font-medium text-slate-700 transition-colors"
                >
                  <Crown className="w-4 h-4" />
                  {isPro ? 'Pro Active' : 'View Paywall'}
                </button>
                <button
                  onClick={() => setShowOnboarding(true)}
                  className="flex items-center justify-center gap-2 h-10 rounded-xl border border-slate-200 hover:border-slate-300 hover:bg-slate-50 text-sm font-medium text-slate-700 transition-colors"
                >
                  <RotateCw className="w-4 h-4" />
                  Replay Onboarding
                </button>
                <button
                  onClick={() => { setScreen('home'); setShowExport(true); }}
                  className="flex items-center justify-center gap-2 h-10 rounded-xl border border-slate-200 hover:border-slate-300 hover:bg-slate-50 text-sm font-medium text-slate-700 transition-colors"
                >
                  <FileDown className="w-4 h-4" />
                  Open Export Sheet
                </button>
                <button
                  onClick={() => { setScreen('home'); setTab('cloud'); }}
                  className="flex items-center justify-center gap-2 h-10 rounded-xl border border-slate-200 hover:border-slate-300 hover:bg-slate-50 text-sm font-medium text-slate-700 transition-colors"
                >
                  <Cloud className="w-4 h-4" />
                  View Cloud Sync
                </button>
                <button
                  onClick={() => { setScreen('home'); setTab('settings'); }}
                  className="flex items-center justify-center gap-2 h-10 rounded-xl border border-slate-200 hover:border-slate-300 hover:bg-slate-50 text-sm font-medium text-slate-700 transition-colors"
                >
                  <SettingsIcon className="w-4 h-4" />
                  Open Settings
                </button>
                <button
                  onClick={() => setScreen(screen === 'home' ? 'workspace' : 'home')}
                  className="col-span-2 flex items-center justify-center gap-2 h-10 rounded-xl bg-blue-600 text-white text-sm font-medium hover:bg-blue-700 transition-colors"
                >
                  <MousePointer2 className="w-4 h-4" />
                  {screen === 'home' ? 'Open PDF Workspace' : 'Back to Home'}
                </button>
              </div>
            </div>

            {/* Feature highlights */}
            <div className="grid sm:grid-cols-2 gap-3">
              {[
                { icon: Palette, title: 'Modern Visual Refresh', desc: 'Clean rounded UI, light/dark themes, SF-style typography' },
                { icon: Ruler, title: 'Pro Measurement Tools', desc: 'Linear, area, volume with snap-to-grid & smart guides' },
                { icon: Cloud, title: 'Cloud Sync & Backup', desc: 'Auto-save across devices with version history' },
                { icon: FileDown, title: 'Advanced Export', desc: 'SVG, DXF, CAD formats with layer controls' },
                { icon: Crown, title: 'Subscription Flow', desc: 'Natural upgrade prompts with 7-day free trial' },
                { icon: Sparkles, title: 'Onboarding & Tutorials', desc: 'Animated walkthrough for new users' },
              ].map((f, i) => {
                const Icon = f.icon;
                return (
                  <div key={i} className="bg-white rounded-xl border border-slate-200 p-4 hover:border-blue-300 hover:shadow-md transition-all">
                    <div className="w-9 h-9 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center mb-3">
                      <Icon className="w-4 h-4" />
                    </div>
                    <div className="text-sm font-semibold text-slate-900 mb-1">{f.title}</div>
                    <div className="text-xs text-slate-500 leading-relaxed">{f.desc}</div>
                  </div>
                );
              })}
            </div>

            <div className="mt-8 p-5 rounded-2xl bg-gradient-to-br from-slate-900 to-slate-800 text-white">
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center flex-shrink-0">
                  <Smartphone className="w-5 h-5" />
                </div>
                <div>
                  <div className="font-semibold mb-1">Built by Anh Tran Hoang</div>
                  <div className="text-sm text-slate-300 leading-relaxed">
                    Same approach used to ship LifeApp & HabitShare — modern UI + clean subscription monetization without disrupting existing users.
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right side - phone mockup */}
          <div className="order-1 lg:order-2 flex justify-center lg:sticky lg:top-8">
            <div className="relative">
              {/* Phone bezel */}
              <div className="w-[320px] h-[660px] bg-slate-900 rounded-[44px] p-2.5 shadow-2xl shadow-slate-900/40 relative">
                {/* Side buttons */}
                <div className="absolute -left-0.5 top-24 w-1 h-8 rounded-l-md bg-slate-800" />
                <div className="absolute -left-0.5 top-40 w-1 h-12 rounded-l-md bg-slate-800" />
                <div className="absolute -left-0.5 top-56 w-1 h-12 rounded-l-md bg-slate-800" />
                <div className="absolute -right-0.5 top-32 w-1 h-16 rounded-r-md bg-slate-800" />

                {/* Screen */}
                <div className={`w-full h-full rounded-[36px] overflow-hidden relative ${isDark ? 'bg-slate-950' : 'bg-white'}`}>
                  {/* Notch */}
                  <div className="absolute top-2 left-1/2 -translate-x-1/2 w-24 h-5 bg-slate-900 rounded-full z-50" />

                  {screen === 'home' ? (
                    <>
                      {tab === 'projects' && (
                        <Dashboard
                          isDark={isDark}
                          isPro={isPro}
                          toggleDark={() => setIsDark(!isDark)}
                          onOpenProject={openProject}
                          onUpgrade={() => setShowPaywall(true)}
                          onShowOnboarding={() => setShowOnboarding(true)}
                        />
                      )}
                      {tab === 'cloud' && (
                        <CloudSync isDark={isDark} isPro={isPro} onUpgrade={() => setShowPaywall(true)} />
                      )}
                      {tab === 'settings' && (
                        <SettingsScreen
                          isDark={isDark}
                          isPro={isPro}
                          toggleDark={() => setIsDark(!isDark)}
                          onUpgrade={() => setShowPaywall(true)}
                          onManageSubscription={() => toast('Opening App Store subscription manager…')}
                        />
                      )}
                      <BottomNav
                        active={tab}
                        onChange={handleTabChange}
                        onNewProject={openProject}
                        isDark={isDark}
                      />
                    </>
                  ) : (
                    <PdfWorkspace
                      isDark={isDark}
                      isPro={isPro}
                      onBack={() => setScreen('home')}
                      onUpgrade={() => setShowPaywall(true)}
                      onExport={() => setShowExport(true)}
                    />
                  )}

                  {showOnboarding && <Onboarding onClose={() => setShowOnboarding(false)} isDark={isDark} />}
                  {showPaywall && <Paywall onClose={() => setShowPaywall(false)} onUpgrade={handleUpgrade} isDark={isDark} />}
                  {showExport && <ExportSheet isDark={isDark} isPro={isPro} onClose={() => setShowExport(false)} onUpgrade={() => { setShowExport(false); setShowPaywall(true); }} />}
                </div>
              </div>
              <div className="text-center mt-4 text-xs text-slate-500">
                Tap, drag, and explore — fully interactive
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AppLayout;
