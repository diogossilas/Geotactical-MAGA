import React from 'react';
import { CustomTelemetryChart, TelemetryDataPoint } from '../../types/telemetry';
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  BarChart,
  Bar,
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ReferenceLine
} from 'recharts';
import { Trash2, AlertTriangle, Activity, Gauge, BarChart2, TrendingUp, Layers } from 'lucide-react';
import { clsx } from 'clsx';

interface CustomChartWidgetProps {
  chart: CustomTelemetryChart;
  data: TelemetryDataPoint[];
  onRemove: (id: string) => void;
  className?: string;
}

export function CustomChartWidget({
  chart,
  data,
  onRemove,
  className
}: CustomChartWidgetProps) {
  const safeData = Array.isArray(data) && data.length > 0 ? data : [];
  const latestPoint = safeData[safeData.length - 1];
  const currentValue = latestPoint ? Number(latestPoint[chart.channelKey] ?? 0) : 0;

  const isCritical = currentValue >= chart.criticalThreshold;
  const isWarning = !isCritical && currentValue >= chart.warningThreshold;
  const statusColor = isCritical ? '#f43f5e' : isWarning ? '#f59e0b' : chart.color || '#38bdf8';

  const values = safeData.map((d) => Number(d[chart.channelKey] ?? 0));
  const minVal = chart.minDomain ?? (values.length ? Math.min(...values) : 0);
  const maxVal = chart.maxDomain ?? (values.length ? Math.max(...values) : 100);

  // Renderizador do Tacômetro Radial / Gauge
  const renderGauge = () => {
    const clampedVal = Math.min(Math.max(currentValue, minVal), maxVal);
    const range = maxVal - minVal || 1;
    const fraction = (clampedVal - minVal) / range;
    // Ângulo de -135° a +135° (270 graus total)
    const startAngle = -135;
    const totalSweep = 270;
    const currentAngle = startAngle + fraction * totalSweep;

    const polarToCartesian = (cx: number, cy: number, r: number, angleDeg: number) => {
      const rad = ((angleDeg - 90) * Math.PI) / 180.0;
      return {
        x: cx + r * Math.cos(rad),
        y: cy + r * Math.sin(rad)
      };
    };

    const describeArc = (cx: number, cy: number, r: number, startA: number, endA: number) => {
      const start = polarToCartesian(cx, cy, r, endA);
      const end = polarToCartesian(cx, cy, r, startA);
      const largeArcFlag = endA - startA <= 180 ? '0' : '1';
      return ['M', start.x, start.y, 'A', r, r, 0, largeArcFlag, 0, end.x, end.y].join(' ');
    };

    const needleTip = polarToCartesian(100, 100, 60, currentAngle);

    return (
      <div className="flex flex-col items-center justify-center h-[170px] relative">
        <svg viewBox="0 0 200 160" className="w-full h-full max-w-[210px] select-none">
          {/* Base Track */}
          <path
            d={describeArc(100, 100, 68, -135, 135)}
            fill="none"
            stroke="#0f2744"
            strokeWidth="12"
            strokeLinecap="round"
          />
          {/* Nominal Arc */}
          <path
            d={describeArc(100, 100, 68, -135, -135 + ((chart.warningThreshold - minVal) / range) * 270)}
            fill="none"
            stroke="#10b981"
            strokeWidth="6"
            strokeOpacity="0.4"
          />
          {/* Active Value Arc */}
          <path
            d={describeArc(100, 100, 68, -135, currentAngle)}
            fill="none"
            stroke={statusColor}
            strokeWidth="10"
            strokeLinecap="round"
          />
          {/* Center Hub */}
          <circle cx="100" cy="100" r="10" fill="#030b14" stroke={statusColor} strokeWidth="3" />
          {/* Needle */}
          <line
            x1="100"
            y1="100"
            x2={needleTip.x}
            y2={needleTip.y}
            stroke={statusColor}
            strokeWidth="3.5"
            strokeLinecap="round"
          />
          {/* Gauge Center Text */}
          <text x="100" y="130" textAnchor="middle" fill="#ffffff" fontSize="16" fontFamily="monospace" fontWeight="bold">
            {currentValue.toFixed(1)} {chart.unit}
          </text>
          <text x="100" y="144" textAnchor="middle" fill="#64748b" fontSize="8" fontFamily="monospace">
            MIN: {minVal.toFixed(0)} | MAX: {maxVal.toFixed(0)}
          </text>
        </svg>
      </div>
    );
  };

  return (
    <div
      className={clsx(
        "flex flex-col bg-[#040e1a]/90 border rounded-[3px] p-3.5 shadow-lg relative overflow-hidden transition-all",
        isCritical
          ? "border-rose-700/80 shadow-[0_0_15px_rgba(244,63,94,0.15)]"
          : isWarning
          ? "border-amber-600/70"
          : "border-slate-800/90 hover:border-slate-700",
        className
      )}
    >
      {/* Top Header */}
      <div className="flex items-center justify-between pb-2 mb-2 border-b border-slate-800/80">
        <div className="flex items-center gap-2 min-w-0">
          <div
            className="p-1 rounded-[3px] shrink-0 border"
            style={{
              backgroundColor: `${statusColor}15`,
              borderColor: `${statusColor}40`,
              color: statusColor
            }}
          >
            {chart.type === 'GAUGE_RADIAL' && <Gauge size={13} />}
            {chart.type === 'AREA_GRADIENT' && <TrendingUp size={13} />}
            {chart.type === 'BAR_FREQUENCY' && <BarChart2 size={13} />}
            {chart.type === 'STEP_LINE' && <Activity size={13} />}
            {chart.type === 'METRIC_CARD' && <Layers size={13} />}
          </div>
          <div className="min-w-0">
            <h4 className="font-mono text-xs font-bold text-white uppercase tracking-wider truncate">
              {chart.title}
            </h4>
            <div className="flex items-center gap-2 text-[9px] font-mono text-slate-400">
              <span className="text-cyan-400 font-semibold">{chart.subsystem}</span>
              <span>•</span>
              <span className="text-slate-500">Canal: {chart.channelKey}</span>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <div
            className="font-mono text-xs font-bold px-2 py-0.5 rounded-[3px] border"
            style={{
              backgroundColor: `${statusColor}20`,
              borderColor: `${statusColor}60`,
              color: statusColor
            }}
          >
            {currentValue.toFixed(1)} {chart.unit}
          </div>

          <button
            type="button"
            onClick={() => onRemove(chart.id)}
            title="Remover este gráfico customizado"
            className="p-1 rounded-[3px] text-slate-500 hover:text-rose-400 hover:bg-rose-950/40 transition-colors"
          >
            <Trash2 size={13} />
          </button>
        </div>
      </div>

      {/* Chart Canvas */}
      <div className="w-full flex-1 min-h-[160px] relative">
        {chart.type === 'GAUGE_RADIAL' && renderGauge()}

        {chart.type === 'AREA_GRADIENT' && (
          <div className="w-full h-[160px]">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={safeData} margin={{ top: 10, right: 10, left: -25, bottom: 0 }}>
                <defs>
                  <linearGradient id={`grad-${chart.id}`} x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor={chart.color} stopOpacity={0.4} />
                    <stop offset="95%" stopColor={chart.color} stopOpacity={0.0} />
                  </linearGradient>
                </defs>
                <XAxis dataKey="timeLabel" hide />
                <YAxis
                  stroke="#64748b"
                  fontSize={8}
                  fontFamily="monospace"
                  tickLine={false}
                  axisLine={false}
                  domain={[minVal, maxVal]}
                />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#030b14',
                    borderColor: '#334155',
                    fontSize: '11px',
                    fontFamily: 'monospace'
                  }}
                  formatter={(val: any) => [`${Number(val).toFixed(1)} ${chart.unit}`, chart.title]}
                />
                <ReferenceLine
                  y={chart.warningThreshold}
                  stroke="#f59e0b"
                  strokeDasharray="3 3"
                  strokeWidth={1}
                />
                <ReferenceLine
                  y={chart.criticalThreshold}
                  stroke="#f43f5e"
                  strokeDasharray="4 2"
                  strokeWidth={1.2}
                />
                <Area
                  type="monotone"
                  dataKey={chart.channelKey}
                  stroke={statusColor}
                  strokeWidth={2}
                  fillOpacity={1}
                  fill={`url(#grad-${chart.id})`}
                  isAnimationActive={false}
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        )}

        {chart.type === 'BAR_FREQUENCY' && (
          <div className="w-full h-[160px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={safeData.slice(-18)} margin={{ top: 10, right: 10, left: -25, bottom: 0 }}>
                <XAxis dataKey="timeLabel" hide />
                <YAxis
                  stroke="#64748b"
                  fontSize={8}
                  fontFamily="monospace"
                  tickLine={false}
                  axisLine={false}
                  domain={[minVal, maxVal]}
                />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#030b14',
                    borderColor: '#334155',
                    fontSize: '11px',
                    fontFamily: 'monospace'
                  }}
                  formatter={(val: any) => [`${Number(val).toFixed(1)} ${chart.unit}`, chart.title]}
                />
                <ReferenceLine y={chart.warningThreshold} stroke="#f59e0b" strokeDasharray="3 3" />
                <Bar
                  dataKey={chart.channelKey}
                  fill={statusColor}
                  radius={[3, 3, 0, 0]}
                  isAnimationActive={false}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        )}

        {chart.type === 'STEP_LINE' && (
          <div className="w-full h-[160px]">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={safeData} margin={{ top: 10, right: 10, left: -25, bottom: 0 }}>
                <XAxis dataKey="timeLabel" hide />
                <YAxis
                  stroke="#64748b"
                  fontSize={8}
                  fontFamily="monospace"
                  tickLine={false}
                  axisLine={false}
                  domain={[minVal, maxVal]}
                />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#030b14',
                    borderColor: '#334155',
                    fontSize: '11px',
                    fontFamily: 'monospace'
                  }}
                  formatter={(val: any) => [`${Number(val).toFixed(1)} ${chart.unit}`, chart.title]}
                />
                <ReferenceLine y={chart.warningThreshold} stroke="#f59e0b" strokeDasharray="3 3" />
                <ReferenceLine y={chart.criticalThreshold} stroke="#f43f5e" strokeDasharray="4 2" />
                <Line
                  type="stepAfter"
                  dataKey={chart.channelKey}
                  stroke={statusColor}
                  strokeWidth={2}
                  dot={false}
                  isAnimationActive={false}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        )}

        {chart.type === 'METRIC_CARD' && (
          <div className="flex flex-col justify-between h-[160px] p-2 bg-slate-950/60 rounded-[3px] border border-slate-800">
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-mono text-slate-400">FAIXA DE TOLERÂNCIA:</span>
              <span className="text-[10px] font-mono text-slate-300">
                Alerta ≥ {chart.warningThreshold} • Crítico ≥ {chart.criticalThreshold}
              </span>
            </div>

            <div className="flex items-baseline gap-2 my-auto">
              <span className="font-mono text-3xl font-extrabold text-white">
                {currentValue.toFixed(1)}
              </span>
              <span className="font-mono text-sm text-slate-400">{chart.unit}</span>
              {isCritical ? (
                <span className="ml-auto text-[10px] font-mono font-bold px-2 py-0.5 rounded-[3px] bg-rose-950 text-rose-300 border border-rose-800 animate-pulse">
                  CRÍTICO
                </span>
              ) : isWarning ? (
                <span className="ml-auto text-[10px] font-mono font-bold px-2 py-0.5 rounded-[3px] bg-amber-950 text-amber-300 border border-amber-800">
                  ALERTA
                </span>
              ) : (
                <span className="ml-auto text-[10px] font-mono font-bold px-2 py-0.5 rounded-[3px] bg-emerald-950 text-emerald-300 border border-emerald-800">
                  NOMINAL
                </span>
              )}
            </div>

            <div className="w-full h-8 pt-1 border-t border-slate-800 flex items-center justify-between text-[10px] font-mono text-slate-500">
              <span>Amostras recentes: {safeData.length}</span>
              <span>Canal Telemetria: ATIVO</span>
            </div>
          </div>
        )}
      </div>

      {/* Threshold Footer */}
      <div className="mt-2 pt-1.5 border-t border-slate-800/60 flex items-center justify-between text-[9px] font-mono text-slate-400">
        <span>Limiares: Alerta ≥ {chart.warningThreshold} • Crítico ≥ {chart.criticalThreshold}</span>
        <span className="text-slate-500">FORMATO: {chart.type}</span>
      </div>
    </div>
  );
}
