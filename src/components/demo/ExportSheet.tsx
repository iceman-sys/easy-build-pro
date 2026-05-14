import React, { useState } from 'react';
import { X, FileText, FileImage, FileType, Layers, Mail, MessageCircle, Copy, Crown, Check, Download } from 'lucide-react';
import { toast } from 'sonner';

interface Format {
  id: string;
  ext: string;
  label: string;
  desc: string;
  icon: any;
  pro?: boolean;
}

const FORMATS: Format[] = [
  { id: 'pdf', ext: 'PDF', label: 'PDF Document', desc: 'Best for sharing & printing', icon: FileText },
  { id: 'png', ext: 'PNG', label: 'PNG Image', desc: 'High-resolution image', icon: FileImage },
  { id: 'svg', ext: 'SVG', label: 'SVG Vector', desc: 'Scalable for design tools', icon: FileType, pro: true },
  { id: 'dxf', ext: 'DXF', label: 'DXF / CAD', desc: 'AutoCAD compatible', icon: Layers, pro: true },
];

interface Props {
  isDark: boolean;
  isPro: boolean;
  onClose: () => void;
  onUpgrade: () => void;
}

export const ExportSheet: React.FC<Props> = ({ isDark, isPro, onClose, onUpgrade }) => {
  const [format, setFormat] = useState('pdf');
  const [layers, setLayers] = useState({
    measurements: true,
    annotations: true,
    text: true,
    grid: false,
    original: true,
  });
  const [exporting, setExporting] = useState(false);

  const selectFormat = (f: Format) => {
    if (f.pro && !isPro) {
      onUpgrade();
      return;
    }
    setFormat(f.id);
  };

  const doExport = () => {
    const f = FORMATS.find((x) => x.id === format)!;
    setExporting(true);
    setTimeout(() => {
      setExporting(false);
      toast.success(`Exported as ${f.ext}`, { description: 'File ready to share' });
      onClose();
    }, 1100);
  };

  const share = (label: string) => {
    toast(`Sharing via ${label}…`);
    setTimeout(() => toast.success('Shared'), 800);
  };

  return (
    <div className="absolute inset-0 z-40 flex items-end justify-center bg-black/60 backdrop-blur-sm" onClick={onClose}>
      <div
        onClick={(e) => e.stopPropagation()}
        className={`w-full rounded-t-3xl ${isDark ? 'bg-slate-900' : 'bg-white'} max-h-[92%] overflow-y-auto animate-in slide-in-from-bottom`}
      >
        <div className={`sticky top-0 ${isDark ? 'bg-slate-900' : 'bg-white'} px-5 pt-4 pb-3 z-10`}>
          <div className={`w-10 h-1 rounded-full mx-auto mb-3 ${isDark ? 'bg-slate-700' : 'bg-slate-300'}`} />
          <div className="flex items-center justify-between">
            <h2 className={`text-lg font-bold ${isDark ? 'text-white' : 'text-slate-900'}`}>Export & Share</h2>
            <button
              onClick={onClose}
              className={`w-8 h-8 rounded-full flex items-center justify-center ${isDark ? 'bg-slate-800 text-slate-400' : 'bg-slate-100 text-slate-500'}`}
            >
              <X className="w-4 h-4" />
            </button>
          </div>
          <p className={`text-xs mt-1 ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>Maple Ave Renovation • Page 1 of 4</p>
        </div>

        {/* Format selection */}
        <div className="px-5 pb-3">
          <h3 className={`text-[11px] font-semibold uppercase tracking-wider mb-2 ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>Format</h3>
          <div className="grid grid-cols-2 gap-2">
            {FORMATS.map((f) => {
              const Icon = f.icon;
              const active = format === f.id;
              const locked = f.pro && !isPro;
              return (
                <button
                  key={f.id}
                  onClick={() => selectFormat(f)}
                  className={`relative rounded-xl p-3 border-2 text-left transition-all ${
                    active
                      ? 'border-blue-500 bg-blue-500/10'
                      : isDark
                      ? 'border-slate-800 bg-slate-800/40'
                      : 'border-slate-200 bg-slate-50'
                  }`}
                >
                  <div className="flex items-center gap-2 mb-1">
                    <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${active ? 'bg-blue-500 text-white' : isDark ? 'bg-slate-800 text-slate-300' : 'bg-white text-slate-600'}`}>
                      <Icon className="w-4 h-4" />
                    </div>
                    {locked && (
                      <div className="ml-auto px-1.5 py-0.5 rounded-md bg-amber-500/15 text-amber-500 text-[9px] font-bold flex items-center gap-0.5">
                        <Crown className="w-2.5 h-2.5" /> PRO
                      </div>
                    )}
                    {active && (
                      <div className="ml-auto w-5 h-5 rounded-full bg-blue-500 flex items-center justify-center">
                        <Check className="w-3 h-3 text-white" strokeWidth={3} />
                      </div>
                    )}
                  </div>
                  <div className={`text-xs font-semibold ${isDark ? 'text-white' : 'text-slate-900'}`}>{f.label}</div>
                  <div className={`text-[10px] mt-0.5 ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>{f.desc}</div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Layers */}
        <div className="px-5 pb-3">
          <div className="flex items-center justify-between mb-2">
            <h3 className={`text-[11px] font-semibold uppercase tracking-wider ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>Layer Visibility</h3>
            {!isPro && (
              <button onClick={onUpgrade} className="text-[10px] font-semibold text-amber-500 flex items-center gap-0.5">
                <Crown className="w-3 h-3" /> Pro
              </button>
            )}
          </div>
          <div className={`rounded-xl overflow-hidden ${isDark ? 'bg-slate-800/50' : 'bg-slate-50'} divide-y ${isDark ? 'divide-slate-800' : 'divide-slate-200'}`}>
            {[
              { key: 'original' as const, label: 'Original Plan', color: '#64748B' },
              { key: 'measurements' as const, label: 'Measurements', color: '#FF6B35' },
              { key: 'annotations' as const, label: 'Annotations', color: '#2C5F8D' },
              { key: 'text' as const, label: 'Text Labels', color: '#10B981' },
              { key: 'grid' as const, label: 'Grid Overlay', color: '#8B5CF6' },
            ].map((l) => (
              <button
                key={l.key}
                onClick={() => setLayers({ ...layers, [l.key]: !layers[l.key] })}
                className="w-full flex items-center gap-3 px-3 py-2.5 text-left"
              >
                <div className="w-3 h-3 rounded-full" style={{ backgroundColor: l.color }} />
                <span className={`flex-1 text-sm ${isDark ? 'text-slate-200' : 'text-slate-800'}`}>{l.label}</span>
                <div className={`w-9 h-5 rounded-full p-0.5 transition-colors ${layers[l.key] ? 'bg-blue-500' : isDark ? 'bg-slate-700' : 'bg-slate-300'}`}>
                  <div className={`w-4 h-4 rounded-full bg-white shadow transition-transform ${layers[l.key] ? 'translate-x-4' : ''}`} />
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Share via */}
        <div className="px-5 pb-3">
          <h3 className={`text-[11px] font-semibold uppercase tracking-wider mb-2 ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>Share Via</h3>
          <div className="grid grid-cols-3 gap-2">
            {[
              { icon: Mail, label: 'Email', color: 'bg-blue-500' },
              { icon: MessageCircle, label: 'Messages', color: 'bg-emerald-500' },
              { icon: Copy, label: 'Copy Link', color: 'bg-slate-600' },
            ].map((s) => {
              const Icon = s.icon;
              return (
                <button
                  key={s.label}
                  onClick={() => share(s.label)}
                  className={`rounded-xl p-3 flex flex-col items-center gap-1.5 ${isDark ? 'bg-slate-800/50' : 'bg-slate-50'}`}
                >
                  <div className={`w-9 h-9 rounded-full ${s.color} flex items-center justify-center`}>
                    <Icon className="w-4 h-4 text-white" />
                  </div>
                  <span className={`text-[10px] font-medium ${isDark ? 'text-slate-300' : 'text-slate-700'}`}>{s.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Export button */}
        <div className="px-5 pb-7 pt-2">
          <button
            onClick={doExport}
            disabled={exporting}
            className="w-full h-12 rounded-2xl bg-blue-600 text-white font-semibold flex items-center justify-center gap-2 active:scale-[0.98] transition-transform shadow-lg shadow-blue-500/30 disabled:opacity-70"
          >
            {exporting ? (
              <>
                <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                Exporting…
              </>
            ) : (
              <>
                <Download className="w-4 h-4" />
                Export as {FORMATS.find((f) => f.id === format)?.ext}
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
};
