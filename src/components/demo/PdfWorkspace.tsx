import React, { useState, useRef, useEffect } from 'react';
import { ChevronLeft, Ruler, Square, Box, PenTool, Highlighter, Type, Palette, Layers, Share2, Undo2, Redo2, ZoomIn, ZoomOut, Maximize2, Crown, Lock, Sparkles } from 'lucide-react';
import { toast } from 'sonner';

type Tool = 'measure' | 'area' | 'volume' | 'pen' | 'highlighter' | 'text' | 'color' | 'layers';

const TOOLS: { id: Tool; icon: any; label: string; pro?: boolean }[] = [
  { id: 'measure', icon: Ruler, label: 'Measure' },
  { id: 'area', icon: Square, label: 'Area' },
  { id: 'volume', icon: Box, label: 'Volume', pro: true },
  { id: 'pen', icon: PenTool, label: 'Pen' },
  { id: 'highlighter', icon: Highlighter, label: 'Mark' },
  { id: 'text', icon: Type, label: 'Text' },
  { id: 'color', icon: Palette, label: 'Color' },
  { id: 'layers', icon: Layers, label: 'Layers', pro: true },
];

const COLORS = ['#FF6B35', '#2C5F8D', '#10B981', '#F59E0B', '#EF4444', '#8B5CF6', '#000000', '#FFFFFF'];

interface Annotation {
  id: number;
  type: Tool;
  x1: number; y1: number; x2: number; y2: number;
  color: string;
  label?: string;
}

interface Props {
  isDark: boolean;
  isPro: boolean;
  onBack: () => void;
  onUpgrade: () => void;
  onExport: () => void;
}

export const PdfWorkspace: React.FC<Props> = ({ isDark, isPro, onBack, onUpgrade, onExport }) => {

  const [tool, setTool] = useState<Tool>('measure');
  const [color, setColor] = useState('#FF6B35');
  const [annotations, setAnnotations] = useState<Annotation[]>([
    { id: 1, type: 'measure', x1: 20, y1: 30, x2: 70, y2: 30, color: '#FF6B35', label: '12.4 ft' },
    { id: 2, type: 'area', x1: 25, y1: 45, x2: 60, y2: 70, color: '#2C5F8D', label: '124 sq ft' },
  ]);
  const [redoStack, setRedoStack] = useState<Annotation[]>([]);
  const [zoom, setZoom] = useState(1);
  const [showColors, setShowColors] = useState(false);
  const [drawing, setDrawing] = useState<{ x: number; y: number } | null>(null);
  const [preview, setPreview] = useState<Annotation | null>(null);
  const [snap, setSnap] = useState(true);
  const canvasRef = useRef<HTMLDivElement>(null);

  const selectTool = (t: Tool) => {
    const toolDef = TOOLS.find((x) => x.id === t);
    if (toolDef?.pro && !isPro) {
      onUpgrade();
      return;
    }
    if (t === 'color') {
      setShowColors((s) => !s);
      return;
    }
    setTool(t);
    setShowColors(false);
    toast(`${toolDef?.label} selected`, { duration: 1200 });
  };

  const undo = () => {
    if (!annotations.length) return;
    const last = annotations[annotations.length - 1];
    setRedoStack((r) => [...r, last]);
    setAnnotations((a) => a.slice(0, -1));
  };
  const redo = () => {
    if (!redoStack.length) return;
    const last = redoStack[redoStack.length - 1];
    setAnnotations((a) => [...a, last]);
    setRedoStack((r) => r.slice(0, -1));
  };

  const getPos = (e: React.PointerEvent) => {
    const r = canvasRef.current!.getBoundingClientRect();
    let x = ((e.clientX - r.left) / r.width) * 100;
    let y = ((e.clientY - r.top) / r.height) * 100;
    if (snap) {
      x = Math.round(x / 5) * 5;
      y = Math.round(y / 5) * 5;
    }
    return { x: Math.max(0, Math.min(100, x)), y: Math.max(0, Math.min(100, y)) };
  };

  const onDown = (e: React.PointerEvent) => {
    if (tool === 'color' || tool === 'layers') return;
    const p = getPos(e);
    setDrawing(p);
    setPreview({ id: Date.now(), type: tool, x1: p.x, y1: p.y, x2: p.x, y2: p.y, color });
  };
  const onMove = (e: React.PointerEvent) => {
    if (!drawing) return;
    const p = getPos(e);
    const dx = p.x - drawing.x, dy = p.y - drawing.y;
    const dist = Math.sqrt(dx * dx + dy * dy);
    const area = Math.abs(dx * dy);
    const label = tool === 'measure' ? `${(dist * 0.3).toFixed(1)} ft`
      : tool === 'area' ? `${(area * 1.2).toFixed(0)} sq ft`
      : tool === 'volume' ? `${(area * 2.5).toFixed(0)} cu ft`
      : undefined;
    setPreview({ id: Date.now(), type: tool, x1: drawing.x, y1: drawing.y, x2: p.x, y2: p.y, color, label });
  };
  const onUp = () => {
    if (preview && drawing) {
      const dx = preview.x2 - preview.x1, dy = preview.y2 - preview.y1;
      if (Math.sqrt(dx * dx + dy * dy) > 1) {
        setAnnotations((a) => [...a, preview]);
        setRedoStack([]);
      }
    }
    setDrawing(null);
    setPreview(null);
  };

  const allAnnotations = preview ? [...annotations, preview] : annotations;

  return (
    <div className={`flex flex-col h-full ${isDark ? 'bg-slate-950' : 'bg-slate-100'}`}>
      {/* Top bar */}
      <div className={`flex items-center justify-between px-3 py-3 pt-10 border-b ${isDark ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'}`}>
        <button onClick={onBack} className={`flex items-center gap-1 ${isDark ? 'text-white' : 'text-slate-900'}`}>
          <ChevronLeft className="w-5 h-5" />
          <span className="text-sm font-medium">Projects</span>
        </button>
        <div className="text-center">
          <div className={`text-xs font-semibold ${isDark ? 'text-white' : 'text-slate-900'}`}>Maple Ave</div>
          <div className={`text-[10px] ${isDark ? 'text-slate-500' : 'text-slate-400'}`}>Page 1 of 4 • Auto-saved</div>
        </div>
        <button
          onClick={onExport}
          className={`w-9 h-9 rounded-full flex items-center justify-center ${isDark ? 'bg-slate-800 text-white' : 'bg-slate-100 text-slate-700'}`}
        >
          <Share2 className="w-4 h-4" />
        </button>
      </div>


      {/* Contextual toolbar */}
      <div className={`flex items-center justify-between px-3 py-2 ${isDark ? 'bg-slate-900/80 border-b border-slate-800' : 'bg-white/80 border-b border-slate-200'}`}>
        <div className="flex items-center gap-1">
          <button onClick={undo} disabled={!annotations.length} className={`w-8 h-8 rounded-lg flex items-center justify-center disabled:opacity-30 ${isDark ? 'hover:bg-slate-800 text-slate-300' : 'hover:bg-slate-100 text-slate-600'}`}>
            <Undo2 className="w-4 h-4" />
          </button>
          <button onClick={redo} disabled={!redoStack.length} className={`w-8 h-8 rounded-lg flex items-center justify-center disabled:opacity-30 ${isDark ? 'hover:bg-slate-800 text-slate-300' : 'hover:bg-slate-100 text-slate-600'}`}>
            <Redo2 className="w-4 h-4" />
          </button>
          <div className={`w-px h-5 mx-1 ${isDark ? 'bg-slate-700' : 'bg-slate-200'}`} />
          <button
            onClick={() => { setSnap(!snap); toast(snap ? 'Snap to grid off' : 'Snap to grid on'); }}
            className={`px-2.5 h-8 rounded-lg flex items-center gap-1.5 text-[11px] font-medium ${snap ? 'bg-blue-500/15 text-blue-500' : isDark ? 'text-slate-400' : 'text-slate-500'}`}
          >
            <Sparkles className="w-3.5 h-3.5" />
            Snap
          </button>
        </div>
        <div className="flex items-center gap-1">
          <button onClick={() => setZoom((z) => Math.max(0.5, z - 0.25))} className={`w-8 h-8 rounded-lg flex items-center justify-center ${isDark ? 'hover:bg-slate-800 text-slate-300' : 'hover:bg-slate-100 text-slate-600'}`}>
            <ZoomOut className="w-4 h-4" />
          </button>
          <span className={`text-[10px] font-mono w-9 text-center ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>{Math.round(zoom * 100)}%</span>
          <button onClick={() => setZoom((z) => Math.min(3, z + 0.25))} className={`w-8 h-8 rounded-lg flex items-center justify-center ${isDark ? 'hover:bg-slate-800 text-slate-300' : 'hover:bg-slate-100 text-slate-600'}`}>
            <ZoomIn className="w-4 h-4" />
          </button>
          <button onClick={() => setZoom(1)} className={`w-8 h-8 rounded-lg flex items-center justify-center ${isDark ? 'hover:bg-slate-800 text-slate-300' : 'hover:bg-slate-100 text-slate-600'}`}>
            <Maximize2 className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Canvas */}
      <div className="flex-1 overflow-hidden relative flex items-center justify-center p-3">
        <div
          ref={canvasRef}
          onPointerDown={onDown}
          onPointerMove={onMove}
          onPointerUp={onUp}
          onPointerLeave={onUp}
          className="relative w-full h-full rounded-2xl overflow-hidden shadow-xl touch-none select-none"
          style={{ transform: `scale(${zoom})`, transition: 'transform 0.2s', cursor: 'crosshair' }}
        >
          <img
            src="https://d64gsuwffb70l.cloudfront.net/6a057e1bea1de2e0b5741262_1778744992661_fa574a91.png"
            className="absolute inset-0 w-full h-full object-cover pointer-events-none"
            draggable={false}
            alt="plan"
          />
          {snap && (
            <svg className="absolute inset-0 w-full h-full pointer-events-none opacity-20">
              <defs>
                <pattern id="grid" width="5%" height="5%" patternUnits="userSpaceOnUse">
                  <path d="M 100 0 L 0 0 0 100" fill="none" stroke={isDark ? '#60a5fa' : '#2C5F8D'} strokeWidth="0.5" />
                </pattern>
              </defs>
              <rect width="100%" height="100%" fill="url(#grid)" />
            </svg>
          )}
          <svg className="absolute inset-0 w-full h-full pointer-events-none" viewBox="0 0 100 100" preserveAspectRatio="none">
            {allAnnotations.map((a) => <AnnotationRender key={a.id} a={a} />)}
          </svg>
        </div>

        {/* Tool feedback chip */}
        <div className={`absolute top-5 left-1/2 -translate-x-1/2 px-3 py-1.5 rounded-full text-[11px] font-medium flex items-center gap-1.5 ${isDark ? 'bg-slate-900/90 text-white border border-slate-800' : 'bg-white/95 text-slate-700 border border-slate-200'} shadow-md`}>
          <div className="w-2 h-2 rounded-full" style={{ backgroundColor: color }} />
          {TOOLS.find((t) => t.id === tool)?.label} mode • Drag on plan to {tool === 'pen' ? 'draw' : tool === 'highlighter' ? 'highlight' : 'measure'}
        </div>
      </div>

      {/* Color popover */}
      {showColors && (
        <div className={`absolute bottom-28 left-1/2 -translate-x-1/2 px-3 py-2.5 rounded-2xl flex gap-2 ${isDark ? 'bg-slate-900 border border-slate-700' : 'bg-white border border-slate-200'} shadow-xl z-10`}>
          {COLORS.map((c) => (
            <button
              key={c}
              onClick={() => { setColor(c); setShowColors(false); toast('Color updated'); }}
              className={`w-7 h-7 rounded-full border-2 ${color === c ? 'border-blue-500 scale-110' : isDark ? 'border-slate-700' : 'border-slate-200'} transition-transform`}
              style={{ backgroundColor: c }}
            />
          ))}
        </div>
      )}

      {/* Bottom toolbar */}
      <div className={`${isDark ? 'bg-slate-900 border-t border-slate-800' : 'bg-white border-t border-slate-200'} px-2 pt-2 pb-6`}>
        <div className="flex justify-between items-center overflow-x-auto gap-1 no-scrollbar">
          {TOOLS.map((t) => {
            const Icon = t.icon;
            const active = tool === t.id || (t.id === 'color' && showColors);
            const locked = t.pro && !isPro;
            return (
              <button
                key={t.id}
                onClick={() => selectTool(t.id)}
                className={`flex flex-col items-center gap-0.5 px-2 py-2 rounded-xl min-w-[52px] relative transition-all ${
                  active ? 'bg-blue-500/15' : ''
                }`}
              >
                <div className="relative">
                  <Icon
                    className={`w-5 h-5 transition-colors ${
                      active ? 'text-blue-500' : isDark ? 'text-slate-400' : 'text-slate-500'
                    }`}
                    style={t.id === 'color' ? { color: active ? color : color } : {}}
                  />
                  {locked && (
                    <div className="absolute -top-1 -right-1 w-3.5 h-3.5 rounded-full bg-amber-500 flex items-center justify-center">
                      <Lock className="w-2 h-2 text-white" strokeWidth={3} />
                    </div>
                  )}
                </div>
                <span className={`text-[9px] font-medium ${active ? 'text-blue-500' : isDark ? 'text-slate-500' : 'text-slate-500'}`}>
                  {t.label}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};

const AnnotationRender: React.FC<{ a: Annotation }> = ({ a }) => {
  const { type, x1, y1, x2, y2, color, label } = a;
  if (type === 'measure') {
    const mx = (x1 + x2) / 2, my = (y1 + y2) / 2;
    return (
      <g>
        <line x1={x1} y1={y1} x2={x2} y2={y2} stroke={color} strokeWidth="0.5" />
        <circle cx={x1} cy={y1} r="0.8" fill={color} />
        <circle cx={x2} cy={y2} r="0.8" fill={color} />
        {label && (
          <g>
            <rect x={mx - 5} y={my - 2.5} width="10" height="3" rx="1.5" fill={color} />
            <text x={mx} y={my - 0.3} fontSize="2" fill="white" textAnchor="middle" fontWeight="bold">{label}</text>
          </g>
        )}
      </g>
    );
  }
  if (type === 'area' || type === 'volume') {
    const x = Math.min(x1, x2), y = Math.min(y1, y2);
    const w = Math.abs(x2 - x1), h = Math.abs(y2 - y1);
    return (
      <g>
        <rect x={x} y={y} width={w} height={h} fill={color} fillOpacity="0.15" stroke={color} strokeWidth="0.4" strokeDasharray="1 0.5" />
        {label && (
          <g>
            <rect x={x + w / 2 - 6} y={y + h / 2 - 1.5} width="12" height="3" rx="1.5" fill={color} />
            <text x={x + w / 2} y={y + h / 2 + 0.6} fontSize="2" fill="white" textAnchor="middle" fontWeight="bold">{label}</text>
          </g>
        )}
      </g>
    );
  }
  if (type === 'highlighter') {
    return <line x1={x1} y1={y1} x2={x2} y2={y2} stroke={color} strokeWidth="3" strokeOpacity="0.35" strokeLinecap="round" />;
  }
  if (type === 'pen') {
    return <line x1={x1} y1={y1} x2={x2} y2={y2} stroke={color} strokeWidth="0.6" strokeLinecap="round" />;
  }
  if (type === 'text') {
    return <text x={x1} y={y1} fontSize="2.5" fill={color} fontWeight="bold">Label</text>;
  }
  return null;
};
