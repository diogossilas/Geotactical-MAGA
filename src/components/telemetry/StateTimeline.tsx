import React, { useState } from 'react';
import { StateSegment, OperationalState } from '../../types/telemetry';
import { Clock, Info, ShieldCheck, AlertOctagon, ZapOff, Crosshair, RefreshCw } from 'lucide-react';
import { clsx } from 'clsx';

interface StateTimelineProps {
  segments: StateSegment[];
  currentState?: OperationalState;
  className?: string;
  onSelectStateFilter?: (state: OperationalState | null) => void;
}

export function StateTimeline({
  segments,
  currentState,
  className,
  onSelectStateFilter
}: StateTimelineProps) {
  const [activeSegment, setActiveSegment] = useState<StateSegment | null>(null);

  const getStateIcon = (state: OperationalState) => {
    switch (state) {
      case 'OK':
        return ShieldCheck;
      case 'ALERTA':
        return AlertOctagon;
      case 'FALHA DE REDE':
        return ZapOff;
      case 'CARGA ALTA':
        return Crosshair;
      case 'RECUPERAÇÃO':
        return RefreshCw;
      default:
        return Info;
    }
  };

  const safeSegments = Array.isArray(segments) && segments.length > 0 ? segments : [];

  return (
    <div
      className={clsx(
        "flex flex-col bg-[#040e1a]/90 border border-slate-800/90 rounded-[3px] p-3.5 shadow-lg",
        className
      )}
    >
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 mb-2.5 pb-2 border-b border-slate-800/80">
        <div className="flex items-center gap-2">
          <div className="p-1 rounded-[3px] bg-cyan-950/60 border border-cyan-800 text-cyan-400">
            <Clock size={13} />
          </div>
          <div>
            <h3 className="font-mono text-xs font-bold text-slate-200 uppercase tracking-wider flex items-center gap-1.5">
              <span>Linha de Tempo de Estados Operacionais</span>
              <span className="text-[9px] px-1.5 py-0.2 rounded-[3px] bg-cyan-950 text-cyan-300 border border-cyan-800">
                STATE TIMELINE
              </span>
            </h3>
            <p className="text-[10px] text-slate-400 font-mono">
              Ancoragem dos picos analógicos aos modos discretos do sistema
            </p>
          </div>
        </div>

        {/* Current State Indicator */}
        {currentState && (
          <div className="flex items-center gap-2 bg-slate-950/80 px-2.5 py-1 rounded-[3px] border border-slate-800 text-[10px] font-mono">
            <span className="text-slate-500">ESTADO ATUAL:</span>
            <div className="flex items-center gap-1.5">
              <span
                className={clsx(
                  "w-2 h-2 rounded-full animate-ping",
                  currentState === 'OK'
                    ? 'bg-emerald-400'
                    : currentState === 'ALERTA'
                    ? 'bg-amber-400'
                    : currentState === 'FALHA DE REDE'
                    ? 'bg-rose-500'
                    : 'bg-cyan-400'
                )}
              />
              <span className="font-bold text-white">{currentState}</span>
            </div>
          </div>
        )}
      </div>

      {/* Segmented Timeline Bar */}
      <div className="relative w-full mb-2">
        <div className="flex w-full h-8 rounded-[3px] overflow-hidden border border-slate-700/80 bg-slate-950 shadow-inner">
          {safeSegments.map((seg, idx) => {
            const Icon = getStateIcon(seg.state);
            const isHovered = activeSegment?.id === seg.id;

            return (
              <div
                key={seg.id || idx}
                style={{ flex: `${Math.max(seg.durationSec, 1)} 1 0%` }}
                onMouseEnter={() => setActiveSegment(seg)}
                onMouseLeave={() => setActiveSegment(null)}
                className={clsx(
                  "relative h-full flex items-center justify-center px-1.5 cursor-pointer transition-all border-r border-slate-900/60 last:border-r-0 group min-w-[14px]",
                  seg.bgClass,
                  isHovered && "ring-2 ring-white/70 z-10 brightness-125"
                )}
              >
                <div className="flex items-center gap-1 overflow-hidden whitespace-nowrap">
                  <Icon size={12} className={clsx("shrink-0", seg.textClass)} />
                  {seg.percentage > 12 && (
                    <span className={clsx("font-mono text-[10px] font-bold truncate", seg.textClass)}>
                      {seg.state}
                    </span>
                  )}
                  {seg.percentage > 22 && (
                    <span className="font-mono text-[9px] opacity-70 text-slate-300">
                      ({seg.durationSec}s)
                    </span>
                  )}
                </div>

                {/* Subtle top indicator bar */}
                <div
                  className="absolute top-0 left-0 right-0 h-[2px]"
                  style={{ backgroundColor: seg.color }}
                />
              </div>
            );
          })}
        </div>

        {/* Time bounds markers under timeline */}
        <div className="flex justify-between items-center text-[9px] font-mono text-slate-500 mt-1 px-1">
          <span>Início da Janela: {safeSegments[0]?.startTime || '--:--:--'}</span>
          <span>Tempo decorrido contínuo (~35s)</span>
          <span>Tempo Real T-0: {safeSegments[safeSegments.length - 1]?.endTime || '--:--:--'}</span>
        </div>
      </div>

      {/* Active Segment Detail Card */}
      {activeSegment ? (
        <div className="bg-slate-950/90 border border-slate-700/90 rounded-[3px] p-2.5 text-xs font-mono flex items-start justify-between gap-3 animate-fadeIn">
          <div className="flex items-start gap-2">
            <div className={clsx("p-1 rounded-[3px] border mt-0.5", activeSegment.bgClass, activeSegment.borderClass)}>
              {React.createElement(getStateIcon(activeSegment.state), {
                size: 14,
                className: activeSegment.textClass
              })}
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className={clsx("font-bold", activeSegment.textClass)}>
                  {activeSegment.state}
                </span>
                <span className="text-slate-500">•</span>
                <span className="text-slate-300 text-[11px]">
                  {activeSegment.startTime} → {activeSegment.endTime} ({activeSegment.durationSec} segundos)
                </span>
              </div>
              <p className="text-[11px] text-slate-400 mt-0.5">{activeSegment.description}</p>
            </div>
          </div>
          <span className="text-[10px] font-bold px-2 py-0.5 rounded-[3px] bg-slate-900 border border-slate-800 text-slate-300 shrink-0">
            {activeSegment.percentage.toFixed(1)}% do tempo
          </span>
        </div>
      ) : (
        <div className="flex items-center justify-between text-[10px] font-mono text-slate-500 bg-slate-950/40 px-2.5 py-1.5 rounded-[3px] border border-slate-900">
          <div className="flex items-center gap-1.5">
            <Info size={12} className="text-slate-400" />
            <span>Passe o cursor sobre qualquer bloco para ver a duração e causa de transição de estado.</span>
          </div>
          <div className="flex items-center gap-2 text-[9px]">
            <span className="flex items-center gap-1 text-emerald-400">
              <span className="w-2 h-2 rounded-[3px] bg-emerald-500" /> OK
            </span>
            <span className="flex items-center gap-1 text-amber-400">
              <span className="w-2 h-2 rounded-[3px] bg-amber-500" /> ALERTA
            </span>
            <span className="flex items-center gap-1 text-rose-400">
              <span className="w-2 h-2 rounded-[3px] bg-rose-500" /> FALHA
            </span>
            <span className="flex items-center gap-1 text-cyan-400">
              <span className="w-2 h-2 rounded-[3px] bg-cyan-500" /> CARGA ALTA
            </span>
            <span className="flex items-center gap-1 text-purple-400">
              <span className="w-2 h-2 rounded-[3px] bg-purple-500" /> RECUPERAÇÃO
            </span>
          </div>
        </div>
      )}
    </div>
  );
}
