import React from 'react';
import { Loader2, AlertTriangle, RotateCcw, Layers } from 'lucide-react';

export interface LoadingStageState {
  active: boolean;
  title: string;
  stageLabel: string;
  stepCurrent: number;
  stepTotal: number;
  percent: number;
}

interface LoadingStageViewProps {
  loading: LoadingStageState | null;
  error?: string | null;
  onRetry?: () => void;
}

export function LoadingStageView({ loading, error, onRetry }: LoadingStageViewProps) {
  if (error) {
    return (
      <div className="w-full min-h-[420px] bg-[#050c17]/95 border border-red-900/60 rounded-[3px] p-6 flex items-center justify-center font-mono">
        <div className="max-w-md w-full flex flex-col items-center text-center gap-4">
          <div className="p-3 rounded-[3px] bg-red-950/60 border border-red-700/60 text-red-400">
            <AlertTriangle size={26} />
          </div>
          <div>
            <h2 className="text-base font-bold text-white uppercase tracking-wider">
              Falha ao carregar informações
            </h2>
            <p className="text-xs text-slate-300 mt-1.5 font-sans leading-relaxed">
              {error}
            </p>
          </div>
          {onRetry && (
            <button
              type="button"
              onClick={onRetry}
              className="px-4 py-2 rounded-[3px] bg-[#d4af6a] hover:bg-[#e1c184] text-[#050a12] text-xs font-bold flex items-center gap-2 transition-colors cursor-pointer"
            >
              <RotateCcw size={14} />
              <span>Tentar novamente</span>
            </button>
          )}
        </div>
      </div>
    );
  }

  const pct = Math.min(100, Math.max(8, loading?.percent ?? 15));

  return (
    <div
      role="status"
      aria-live="polite"
      className="w-full min-h-[420px] bg-[#050c17]/95 border border-[#d4af6a]/30 rounded-[3px] p-6 flex items-center justify-center font-mono shadow-xl"
    >
      <div className="max-w-md w-full flex flex-col items-center text-center gap-4">
        <div className="p-3 rounded-[3px] bg-[#0a1424] border border-[#d4af6a]/50 text-[#d4af6a]">
          <Loader2 size={24} className="animate-spin" />
        </div>

        <div className="space-y-1">
          <div className="flex items-center justify-center gap-1.5 text-[10px] text-[#d4af6a] uppercase tracking-[0.2em] font-bold">
            <Layers size={12} />
            <span>
              Etapa {loading?.stepCurrent ?? 1}/{loading?.stepTotal ?? 3}
            </span>
          </div>
          <h2 className="text-base sm:text-lg font-bold text-white tracking-wide">
            {loading?.title ?? 'Carregando informações...'}
          </h2>
          <p className="text-xs text-slate-400 font-sans">
            {loading?.stageLabel ?? 'Preparando dados do servidor antes de abrir esta tela.'}
          </p>
        </div>

        <div className="w-full bg-[#02050a] border border-slate-800 rounded-[3px] h-1.5 overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-[#d4af6a] via-amber-200 to-emerald-400 transition-all duration-300"
            style={{ width: `${pct}%` }}
          />
        </div>

        <div className="w-full flex items-center justify-between text-[10px] text-slate-500 tabular-nums">
          <span>Sincronização progressiva</span>
          <span className="text-[#d4af6a] font-bold">{pct}%</span>
        </div>
      </div>
    </div>
  );
}
