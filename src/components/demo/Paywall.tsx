import React, { useState } from 'react';
import { X, Check, Crown, Zap } from 'lucide-react';

const features = [
  'Unlimited projects & cloud sync',
  'Auto room boundary detection',
  'Volume & curved edge measurements',
  'Export to SVG, DXF, CAD formats',
  'Custom scale rulers & presets',
  'Priority customer support',
];

export const Paywall: React.FC<{ onClose: () => void; onUpgrade: () => void; isDark: boolean }> = ({ onClose, onUpgrade, isDark }) => {
  const [plan, setPlan] = useState<'monthly' | 'annual'>('annual');

  return (
    <div className="absolute inset-0 z-40 flex items-end justify-center bg-black/60 backdrop-blur-sm">
      <div className={`w-full rounded-t-3xl ${isDark ? 'bg-slate-900' : 'bg-white'} max-h-[92%] overflow-y-auto`}>
        <div className="sticky top-0 flex justify-between items-center p-4 pb-2">
          <div />
          <button onClick={onClose} className={`w-8 h-8 rounded-full flex items-center justify-center ${isDark ? 'bg-slate-800 text-slate-400' : 'bg-slate-100 text-slate-500'}`}>
            <X className="w-4 h-4" />
          </button>
        </div>
        <div className="px-6 pb-6 text-center">
          <div className="w-16 h-16 mx-auto rounded-2xl bg-gradient-to-br from-amber-400 to-orange-500 flex items-center justify-center shadow-lg shadow-orange-500/40 mb-4">
            <Crown className="w-8 h-8 text-white" />
          </div>
          <h2 className={`text-2xl font-bold mb-1 ${isDark ? 'text-white' : 'text-slate-900'}`}>Easy Build Pro</h2>
          <p className={`text-sm ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>Unlock professional tools for serious builders</p>
        </div>

        <div className="px-6 space-y-2 mb-6">
          {features.map((f) => (
            <div key={f} className="flex items-center gap-3">
              <div className="w-5 h-5 rounded-full bg-emerald-500/15 flex items-center justify-center flex-shrink-0">
                <Check className="w-3 h-3 text-emerald-500" strokeWidth={3} />
              </div>
              <span className={`text-sm ${isDark ? 'text-slate-200' : 'text-slate-700'}`}>{f}</span>
            </div>
          ))}
        </div>

        <div className="px-6 space-y-3 mb-5">
          <button
            onClick={() => setPlan('annual')}
            className={`w-full rounded-2xl p-4 border-2 text-left transition-all relative ${
              plan === 'annual'
                ? 'border-blue-500 bg-blue-500/10'
                : isDark ? 'border-slate-700 bg-slate-800/50' : 'border-slate-200 bg-slate-50'
            }`}
          >
            <div className="absolute -top-2 right-4 bg-orange-500 text-white text-[10px] font-bold px-2 py-0.5 rounded-full">SAVE 33%</div>
            <div className="flex justify-between items-center">
              <div>
                <div className={`font-semibold ${isDark ? 'text-white' : 'text-slate-900'}`}>Annual</div>
                <div className={`text-xs ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>$6.66/mo • billed yearly</div>
              </div>
              <div className={`text-lg font-bold ${isDark ? 'text-white' : 'text-slate-900'}`}>$79.99</div>
            </div>
          </button>
          <button
            onClick={() => setPlan('monthly')}
            className={`w-full rounded-2xl p-4 border-2 text-left transition-all ${
              plan === 'monthly'
                ? 'border-blue-500 bg-blue-500/10'
                : isDark ? 'border-slate-700 bg-slate-800/50' : 'border-slate-200 bg-slate-50'
            }`}
          >
            <div className="flex justify-between items-center">
              <div>
                <div className={`font-semibold ${isDark ? 'text-white' : 'text-slate-900'}`}>Monthly</div>
                <div className={`text-xs ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>Cancel anytime</div>
              </div>
              <div className={`text-lg font-bold ${isDark ? 'text-white' : 'text-slate-900'}`}>$9.99</div>
            </div>
          </button>
        </div>

        <div className="px-6 pb-8 space-y-3">
          <button
            onClick={onUpgrade}
            className="w-full h-13 py-4 rounded-2xl bg-gradient-to-r from-blue-600 to-blue-700 text-white font-semibold flex items-center justify-center gap-2 active:scale-[0.98] transition-transform shadow-lg shadow-blue-500/30"
          >
            <Zap className="w-5 h-5" />
            Start 7-Day Free Trial
          </button>
          <p className={`text-[10px] text-center ${isDark ? 'text-slate-500' : 'text-slate-400'}`}>
            Auto-renews at ${plan === 'annual' ? '79.99/year' : '9.99/month'}. Cancel anytime in Settings.
          </p>
        </div>
      </div>
    </div>
  );
};
