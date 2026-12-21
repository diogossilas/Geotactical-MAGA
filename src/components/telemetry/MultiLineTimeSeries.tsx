import React, { useState } from 'react';
import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ReferenceArea,
  ReferenceLine
} from 'recharts';
import { TelemetryDataPoint } from '../../types/telemetry';
import { SlidersHorizontal, Eye, ShieldAlert, CheckCircle2 } from 'lucide-react';
import { clsx } from 'clsx';

interface MultiLineTimeSeriesProps {
  data: TelemetryDataPoint[];
  selectedMetricId?: string | null;
  className?: string;
}

interface CustomTooltipProps {
  active?: boolean;
  payload?: any[];
  label?: string;
}

function TelemetryTooltip({ active, payload, label }: CustomTooltipProps) {
  if (active && payload && payload.length) {
    const raw = payload[0]?.payload as TelemetryDataPoint | undefined;
    if (!raw) return null;
    const currentState = raw.state || 'OK';

    return (
      <div className="bg-[#030b14]/95 border border-slate-700 p-2.5 rounded-[3px] shadow-2xl backdrop-blur-md z-50 text-xs font-mono min-w-[210px]">
        <div className="flex items-center justify-between pb-1 mb-1.5 border-b border-slate-800">
          <span className="text-[11px] text-slate-400 font-bold">T: {label || '--:--:--'}</span>
          <span
            className={clsx(
              "text-[9px] px-1.5 py-0.2 rounded-[3px] font-semibold border",
              currentState === 'OK'
                ? "bg-emerald-950 text-emerald-300 border-emerald-800"
                : currentState === 'ALERTA'
                ? "bg-amber-950 text-amber-300 border-amber-800"
                : currentState === 'FALHA DE REDE'
                ? "bg-rose-950 text-rose-300 border-rose-800"
                : currentState === 'CARGA ALTA'
                ? "bg-cyan-950 text-cyan-300 border-cyan-800"
                : "bg-purple-950 text-purple-300 border-purple-800"
            )}
          >
            {currentState}
          </span>
        </div>

        <div className="flex flex-col gap-1 text-[11px]">
          {payload.map((entry) => {
            if (!entry) return null;
            const numericVal = typeof entry.value === 'number' ? entry.value : Number(entry.value) || 0;
            return (
              <div key={entry.dataKey || String(Math.random())} className="flex items-center justify-between">
                <div className="flex items-center gap-1.5">
                  <span
                    className="w-2 h-2 rounded-full"
                    style={{ backgroundColor: entry.color || '#38bdf8' }}
                  />
                  <span className="text-slate-300">{entry.name || entry.dataKey}:</span>
                </div>
                <span className="font-bold font-mono" style={{ color: entry.color || '#ffffff' }}>
                  {numericVal.toFixed(1)}{' '}{entry.unit || ''}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    );
  }
  return null;
}

export function MultiLineTimeSeries({
  data,
  selectedMetricId,
  className
}: MultiLineTimeSeriesProps) {
  // Configurações de visibilidade dos canais
  const [showTemp, setShowTemp] = useState(true);
  const [showPressure, setShowPressure] = useState(true);
  const [showVoltage, setShowVoltage] = useState(true);
  const [showVibration, setShowVibration] = useState(true);
  const [showBands, setShowBands] = useState(true);

  return (
    <div
      className={clsx(
        "flex flex-col bg-[#040e1a]/90 border border-slate-800/90 rounded-[3px] p-3.5 shadow-lg",
        className
      )}
    >
      {/* Header com Controles de Variáveis e Legenda de Bandas */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 mb-3 pb-2.5 border-b border-slate-800/80">
        <div className="flex items-center gap-2">
          <div className="p-1 rounded-[3px] bg-blue-950/60 border border-blue-800 text-blue-400">
            <SlidersHorizontal size={13} />
          </div>
          <div>
            <h3 className="font-mono text-xs font-bold text-slate-200 uppercase tracking-wider flex items-center gap-1.5">
              <span>Séries Temporais Multi-Eixos com Bandas de Tolerância</span>
              <span className="text-[9px] px-1.5 py-0.2 rounded-[3px] bg-blue-950 text-blue-300 border border-blue-800">
                TIME-SERIES
              </span>
            </h3>
            <p className="text-[10px] text-slate-400 font-mono">
              Análise de causa e efeito com correlação de múltiplos canais analógicos
            </p>
          </div>
        </div>

        {/* Channel Selector Pills */}
        <div className="flex items-center gap-1.5 flex-wrap text-[10px] font-mono">
          <button
            type="button"
            onClick={() => setShowTemp(!showTemp)}
            className={clsx(
              "px-2 py-0.5 rounded-[3px] border transition-colors flex items-center gap-1",
              showTemp
                ? "bg-rose-950/80 text-rose-300 border-rose-800 shadow-[0_0_8px_rgba(244,63,94,0.2)]"
                : "bg-slate-900 text-slate-500 border-slate-800"
            )}
          >
            <span className="w-1.5 h-1.5 rounded-full bg-rose-400" />
            <span>Temp Núcleo (°C)</span>
          </button>

          <button
            type="button"
            onClick={() => setShowPressure(!showPressure)}
            className={clsx(
              "px-2 py-0.5 rounded-[3px] border transition-colors flex items-center gap-1",
              showPressure
                ? "bg-blue-950/80 text-blue-300 border-blue-800 shadow-[0_0_8px_rgba(59,130,246,0.2)]"
                : "bg-slate-900 text-slate-500 border-slate-800"
            )}
          >
            <span className="w-1.5 h-1.5 rounded-full bg-blue-400" />
            <span>Pressão (bar)</span>
          </button>

          <button
            type="button"
            onClick={() => setShowVoltage(!showVoltage)}
            className={clsx(
              "px-2 py-0.5 rounded-[3px] border transition-colors flex items-center gap-1",
              showVoltage
                ? "bg-cyan-950/80 text-cyan-300 border-cyan-800 shadow-[0_0_8px_rgba(6,182,212,0.2)]"
                : "bg-slate-900 text-slate-500 border-slate-800"
            )}
          >
            <span className="w-1.5 h-1.5 rounded-full bg-cyan-400" />
            <span>Tensão 400V (V)</span>
          </button>

          <button
            type="button"
            onClick={() => setShowVibration(!showVibration)}
            className={clsx(
              "px-2 py-0.5 rounded-[3px] border transition-colors flex items-center gap-1",
              showVibration
                ? "bg-purple-950/80 text-purple-300 border-purple-800 shadow-[0_0_8px_rgba(192,132,252,0.2)]"
                : "bg-slate-900 text-slate-500 border-slate-800"
            )}
          >
            <span className="w-1.5 h-1.5 rounded-full bg-purple-400" />
            <span>Vibração (G)</span>
          </button>

          <button
            type="button"
            onClick={() => setShowBands(!showBands)}
            title="Alternar visibilidade das faixas sombreadas de tolerância"
            className={clsx(
              "px-2 py-0.5 rounded-[3px] border transition-colors flex items-center gap-1 ml-1",
              showBands
                ? "bg-slate-800 text-slate-200 border-slate-700"
                : "bg-slate-900 text-slate-500 border-slate-800"
            )}
          >
            <Eye size={10} />
            <span>Bandas</span>
          </button>
        </div>
      </div>

      {/* Band Legend Bar */}
      {showBands && (
        <div className="flex items-center gap-3 px-2 py-1 bg-slate-950/70 border border-slate-800/80 rounded-[3px] text-[9px] font-mono text-slate-400 mb-2">
          <span className="font-semibold text-slate-500">FAIXAS DE TOLERÂNCIA:</span>
          <div className="flex items-center gap-1">
            <span className="w-2.5 h-2 rounded-[3px] bg-emerald-500/20 border border-emerald-500/50" />
            <span className="text-emerald-400">Nominal (&lt;88°C / &lt;180 bar)</span>
          </div>
          <div className="flex items-center gap-1">
            <span className="w-2.5 h-2 rounded-[3px] bg-amber-500/20 border border-amber-500/50" />
            <span className="text-amber-400">Alerta (88 - 95°C / 180 - 200 bar)</span>
          </div>
          <div className="flex items-center gap-1">
            <span className="w-2.5 h-2 rounded-[3px] bg-rose-500/20 border border-rose-500/50" />
            <span className="text-rose-400">Crítico (&gt;95°C / &gt;200 bar)</span>
          </div>
        </div>
      )}

      {/* Line Chart Container */}
      <div className="w-full h-[230px] min-h-[220px]">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart
            data={data}
            margin={{ top: 10, right: 25, left: -10, bottom: 5 }}
          >
            <CartesianGrid strokeDasharray="3 3" stroke="#132338" vertical={false} />

            <XAxis
              dataKey="timeLabel"
              stroke="#64748b"
              fontSize={9}
              fontFamily="monospace"
              tickLine={false}
              interval="preserveStartEnd"
              minTickGap={25}
            />

            {/* Left Y Axis (Temperatura °C & Pressão bar) */}
            <YAxis
              yAxisId="left"
              stroke="#94a3b8"
              fontSize={9}
              fontFamily="monospace"
              tickLine={false}
              axisLine={false}
              domain={[60, 220]}
              tickFormatter={(v) => `${v}`}
            />

            {/* Right Y Axis (Tensão V & Vibração G) */}
            <YAxis
              yAxisId="right"
              orientation="right"
              stroke="#64748b"
              fontSize={9}
              fontFamily="monospace"
              tickLine={false}
              axisLine={false}
              domain={[0, 440]}
              tickFormatter={(v) => `${v}`}
            />

            <Tooltip content={<TelemetryTooltip />} cursor={{ stroke: '#3b82f6', strokeWidth: 1, strokeDasharray: '4 4' }} />

            {/* Faixas Sombreadas de Tolerância (Horizontal Shaded Bands) */}
            {showBands && (
              <>
                {/* Zona Nominal: 60 - 88 no eixo esquerdo */}
                <ReferenceArea
                  yAxisId="left"
                  y1={60}
                  y2={88}
                  fill="#10b981"
                  fillOpacity={0.04}
                />
                {/* Faixa de Alerta: 88 - 95 no eixo esquerdo */}
                <ReferenceArea
                  yAxisId="left"
                  y1={88}
                  y2={95}
                  fill="#f59e0b"
                  fillOpacity={0.08}
                />
                {/* Faixa Crítica: 95 - 220 no eixo esquerdo */}
                <ReferenceArea
                  yAxisId="left"
                  y1={95}
                  y2={220}
                  fill="#f43f5e"
                  fillOpacity={0.07}
                />

                {/* Linhas de demarcação de limiares (Threshold Reference Lines) */}
                <ReferenceLine
                  yAxisId="left"
                  y={88}
                  stroke="#f59e0b"
                  strokeDasharray="3 3"
                  strokeWidth={1}
                  label={{
                    value: 'ALERTA TÉRMICO [88°C]',
                    fill: '#f59e0b',
                    fontSize: 8,
                    position: 'insideTopLeft'
                  }}
                />
                <ReferenceLine
                  yAxisId="left"
                  y={95}
                  stroke="#f43f5e"
                  strokeDasharray="4 2"
                  strokeWidth={1.2}
                  label={{
                    value: 'LIMITE CRÍTICO [95°C]',
                    fill: '#f43f5e',
                    fontSize: 8,
                    position: 'insideTopLeft'
                  }}
                />
              </>
            )}

            {/* Curvas Analógicas */}
            {showTemp && (
              <Line
                yAxisId="left"
                type="monotone"
                dataKey="coreTemp"
                name="Temperatura Núcleo"
                unit="°C"
                stroke="#f43f5e"
                strokeWidth={selectedMetricId === 'coreTemp' ? 2.8 : 1.8}
                dot={false}
                activeDot={{ r: 4, stroke: '#ffffff', strokeWidth: 1.5 }}
                isAnimationActive={false}
              />
            )}

            {showPressure && (
              <Line
                yAxisId="left"
                type="monotone"
                dataKey="pressure"
                name="Pressão Propulsão"
                unit="bar"
                stroke="#3b82f6"
                strokeWidth={selectedMetricId === 'pressure' ? 2.8 : 1.8}
                dot={false}
                activeDot={{ r: 4, stroke: '#ffffff', strokeWidth: 1.5 }}
                isAnimationActive={false}
              />
            )}

            {showVoltage && (
              <Line
                yAxisId="right"
                type="monotone"
                dataKey="voltage"
                name="Tensão Barramento"
                unit="V"
                stroke="#06b6d4"
                strokeWidth={selectedMetricId === 'voltage' ? 2.8 : 1.6}
                strokeDasharray="4 2"
                dot={false}
                activeDot={{ r: 4, stroke: '#ffffff', strokeWidth: 1.5 }}
                isAnimationActive={false}
              />
            )}

            {showVibration && (
              <Line
                yAxisId="left"
                type="monotone"
                dataKey="vibration"
                name="Vibração Harmônica"
                unit="G"
                stroke="#c084fc"
                strokeWidth={selectedMetricId === 'vibration' ? 2.8 : 1.5}
                dot={false}
                activeDot={{ r: 4, stroke: '#ffffff', strokeWidth: 1.5 }}
                isAnimationActive={false}
              />
            )}
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
