import React, { useState } from 'react';
import { Ruler, Cloud, Sparkles, ChevronRight, X } from 'lucide-react';

const slides = [
  {
    icon: Ruler,
    title: 'Precision Measuring',
    desc: 'Tap, drag, and measure any room or surface directly on your PDF plans with snap-to-grid accuracy.',
    color: 'from-blue-500 to-cyan-500',
  },
  {
    icon: Sparkles,
    title: 'Smart Tools',
    desc: 'Auto-detect room boundaries, calculate area & volume, and annotate with pen, highlighter, and text.',
    color: 'from-orange-500 to-pink-500',
  },
  {
    icon: Cloud,
    title: 'Sync Everywhere',
    desc: 'Your projects stay backed up and available across iPhone, iPad, and Mac with secure cloud sync.',
    color: 'from-emerald-500 to-teal-500',
  },
];

export const Onboarding: React.FC<{ onClose: () => void; isDark: boolean }> = ({ onClose, isDark }) => {
  const [i, setI] = useState(0);
  const slide = slides[i];
  const Icon = slide.icon;
  const isLast = i === slides.length - 1;

  return (
    <div className={`absolute inset-0 z-30 flex flex-col ${isDark ? 'bg-slate-900' : 'bg-white'}`}>
      <div className="flex justify-end p-4">
        <button onClick={onClose} className={`w-8 h-8 rounded-full flex items-center justify-center ${isDark ? 'bg-slate-800 text-slate-300' : 'bg-slate-100 text-slate-600'}`}>
          <X className="w-4 h-4" />
        </button>
      </div>
      <div className="flex-1 flex flex-col items-center justify-center px-6 text-center">
        <div className={`w-28 h-28 rounded-3xl bg-gradient-to-br ${slide.color} flex items-center justify-center shadow-xl mb-8`}>
          <Icon className="w-14 h-14 text-white" strokeWidth={1.8} />
        </div>
        <h2 className={`text-2xl font-bold mb-3 ${isDark ? 'text-white' : 'text-slate-900'}`}>{slide.title}</h2>
        <p className={`text-sm leading-relaxed max-w-xs ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>{slide.desc}</p>
      </div>
      <div className="px-6 pb-8 space-y-5">
        <div className="flex justify-center gap-2">
          {slides.map((_, idx) => (
            <div key={idx} className={`h-1.5 rounded-full transition-all ${idx === i ? 'w-6 bg-blue-500' : `w-1.5 ${isDark ? 'bg-slate-700' : 'bg-slate-300'}`}`} />
          ))}
        </div>
        <button
          onClick={() => (isLast ? onClose() : setI(i + 1))}
          className="w-full h-12 rounded-2xl bg-blue-600 text-white font-semibold flex items-center justify-center gap-2 active:scale-[0.98] transition-transform shadow-lg shadow-blue-500/30"
        >
          {isLast ? 'Get Started' : 'Continue'}
          <ChevronRight className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
};
