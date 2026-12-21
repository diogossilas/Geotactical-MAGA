import React from 'react';
import { StatMetric } from '../../types/telemetry';
import { ArrowUpRight, ArrowDownRight, Activity, AlertTriangle, Flame, Zap, Waves, Gauge } from 'lucide-react';
import { clsx } from 'clsx';

interface StatCardsProps {
  metrics: StatMetric[];
  selectedMetricId?: string | null;
  onSelectMetric?: (id: string) => void;
  className?: string;
}

export function StatCards({
  metrics,
  selectedMetricId,
  onSelectMetric,
  className
}: StatCardsProps) {
  const getIcon = (id: string) => {
    switch (id) {
      case 'coreTemp':
        return Flame;
      case 'pressure':
        return Gauge;
      case 'voltage':
        return Zap;
      case 'vibration':
        return Waves;
      default:
        return Activity;
    }
  };

  if (!Array.isArray(metrics) || metrics.length === 0) {
    return (
      <div className="p-4 rounded-[3px] bg-[#040e1a]/80 border border-slate-800 text-center font-mono text-xs text-slate-400">
        Sincronizando cartões estatísticos com telemetria ao vivo...
      </div>
    );
  }

  return (
    <div className={clsx("grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3", className)}>
      {metrics.map((metric) => {
        if (!metric) return null;
        const Icon = getIcon(metric.id);
        const isSelected = selectedMetricId === metric.id;
        const isCritical = metric.status === 'CRITICAL';
        const isWarning = metric.status === 'WARNING';

        // Renderização do Sparkline em SVG puro ultraleve e responsivo com validação defensiva
        const spark = Array.isArray(metric.sparkline) && metric.sparkline.length > 0 ? metric.sparkline : [0, 0];
        const minVal = Number.isFinite(metric.min) ? metric.min : Math.min(...spark);
        const maxVal = Number.isFinite(metric.max) ? metric.max : Math.max(...spark);
        const range = maxVal > minVal ? maxVal - minVal : 1;
        const width = 140;
        const height = 36;
        const points = spark
          .map((val, idx) => {
            const x = (idx / (Math.max(spark.length - 1, 1))) * width;
            const y = height - (((val ?? 0) - minVal) / range) * (height - 6) - 3;
            return `${Number.isFinite(x) ? x.toFixed(1) : '0'},${Number.isFinite(y) ? y.toFixed(1) : '18'}`;
          })
          .join(' ');

        const strokeColor = isCritical
          ? '#f43f5e'
          : isWarning
          ? '#f59e0b'
          : metric.id === 'pressure'
          ? '#3b82f6'
          : metric.id === 'voltage'
          ? '#06b6d4'
          : metric.id === 'vibration'
          ? '#c084fc'
          : '#10b981';

        return (
          <div
            key={metric.id}
            onClick={() => onSelectMetric?.(metric.id)}
            className={clsx(
              "relative flex flex-col p-3.5 rounded-[3px] border transition-all cursor-pointer select-none overflow-hidden",
              "bg-[#040e1a]/90 backdrop-blur-sm shadow-md hover:border-slate-600",
              isSelected
                ? "border-blue-500 ring-1 ring-blue-500/50 shadow-[0_0_15px_rgba(59,130,246,0.2)]"
                : isCritical
                ? "border-rose-700/80 shadow-[0_0_12px_rgba(244,63,94,0.15)]"
                : isWarning
                ? "border-amber-700/70"
                : "border-slate-800/90"
            )}
          >
            {/* Top Bar: Subsystem & Status Indicator */}
            <div className="flex items-center justify-between mb-1.5">
              <div className="flex items-center gap-1.5">
                <div
                  className={clsx(
                    "p-1 rounded-[3px] border",
                    isCritical
                      ? "bg-rose-950/60 border-rose-800 text-rose-400"
                      : isWarning
                      ? "bg-amber-950/60 border-amber-800 text-amber-400"
                      : "bg-slate-900 border-slate-800 text-slate-400"
                  )}
                >
                  <Icon size={12} />
                </div>
                <span className="text-[10px] font-mono uppercase tracking-wider text-slate-400 truncate max-w-[120px]">
                  {metric.subsystem}
                </span>
              </div>

              {/* Status Badge */}
              <div
                className={clsx(
                  "flex items-center gap-1 px-1.5 py-0.5 rounded-[3px] text-[9px] font-mono font-bold uppercase tracking-wider border",
                  isCritical
                    ? "bg-rose-950 text-rose-300 border-rose-700 animate-pulse"
                    : isWarning
                    ? "bg-amber-950 text-amber-300 border-amber-700"
                    : "bg-emerald-950/80 text-emerald-300 border-emerald-800/70"
                )}
              >
                <span
                  className={clsx(
                    "w-1.5 h-1.5 rounded-full",
                    isCritical ? "bg-rose-400" : isWarning ? "bg-amber-400" : "bg-emerald-400"
                  )}
                />
                <span>{metric.status}</span>
              </div>
            </div>

            {/* Metric Title */}
            <h4 className="text-[11px] font-mono font-medium text-slate-300 mb-1 leading-snug">
              {metric.title}
            </h4>

            {/* Big Instant Value + Unit + Delta Rate */}
            <div className="flex items-baseline justify-between mt-auto">
              <div className="flex items-baseline gap-1">
                <span className={clsx("font-mono text-2xl font-bold tracking-tight", metric.statusColor)}>
                  {metric.currentValue.toLocaleString('pt-BR', { minimumFractionDigits: 1 })}
                </span>
                <span className="font-mono text-xs text-slate-400 font-semibold">{metric.unit}</span>
              </div>

              {/* Rate of Change (Δ%) */}
              <div
                className={clsx(
                  "flex items-center text-[10px] font-mono font-semibold px-1.5 py-0.5 rounded-[3px]",
                  metric.deltaPercent > 0
                    ? isCritical || isWarning
                      ? "bg-rose-950/70 text-rose-300"
                      : "bg-blue-950/70 text-blue-300"
                    : metric.deltaPercent < 0
                    ? "bg-emerald-950/70 text-emerald-300"
                    : "bg-slate-900 text-slate-400"
                )}
                title={`Variação nos últimos 10s: ${metric.deltaPercent}%`}
              >
                {metric.deltaPercent >= 0 ? (
                  <ArrowUpRight size={12} className="mr-0.5" />
                ) : (
                  <ArrowDownRight size={12} className="mr-0.5" />
                )}
                <span>
                  {metric.deltaPercent >= 0 ? '+' : ''}
                  {metric.deltaPercent}%
                </span>
              </div>
            </div>

            {/* Sparkline & Min/Max Bounds Bar */}
            <div className="mt-2.5 pt-2 border-t border-slate-800/80 flex items-center justify-between gap-2">
              <div className="w-full flex-1 h-8">
                <svg
                  viewBox={`0 0 ${width} ${height}`}
                  className="w-full h-full overflow-visible"
                  preserveAspectRatio="none"
                >
                  <defs>
                    <linearGradient id={`grad-${metric.id}`} x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor={strokeColor} stopOpacity="0.35" />
                      <stop offset="100%" stopColor={strokeColor} stopOpacity="0.0" />
                    </linearGradient>
                  </defs>
                  {/* Fill Area below line */}
                  <polygon
                    points={`0,${height} ${points} ${width},${height}`}
                    fill={`url(#grad-${metric.id})`}
                  />
                  {/* Trendline */}
                  <polyline
                    fill="none"
                    stroke={strokeColor}
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    points={points}
                  />
                  {/* Latest point dot */}
                  {spark.length > 0 && (
                    <circle
                      cx={width}
                      cy={height - ((spark[spark.length - 1] - minVal) / range) * (height - 6) - 3}
                      r="2.5"
                      fill={strokeColor}
                      className={clsx(isCritical && "animate-ping")}
                    />
                  )}
                </svg>
              </div>

              {/* Min/Max summary */}
              <div className="flex flex-col text-[9px] font-mono text-slate-500 shrink-0 text-right leading-tight">
                <span>MAX {maxVal.toFixed(1)}</span>
                <span>MIN {minVal.toFixed(1)}</span>
              </div>
            </div>

            {/* Threshold Hint */}
            <div className="text-[9px] font-mono text-slate-500 mt-1 flex items-center justify-between">
              <span>Limiares de Segurança:</span>
              <span className="text-amber-500/90 font-medium">
                Alerta ≥ {metric.warningThreshold} | Crit ≥ {metric.criticalThreshold}
              </span>
            </div>
          </div>
        );
      })}
    </div>
  );
}
