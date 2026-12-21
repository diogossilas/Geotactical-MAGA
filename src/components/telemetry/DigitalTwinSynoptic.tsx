import React, { useState } from 'react';
import { Asset } from '../../types';
import { SensorNode } from '../../types/telemetry';
import { Layers, Crosshair } from 'lucide-react';
import { clsx } from 'clsx';

interface DigitalTwinSynopticProps {
  asset: Asset | null;
  sensors: SensorNode[];
  selectedSensorId?: string | null;
  onSelectSensor?: (sensorId: string) => void;
  className?: string;
}

export function DigitalTwinSynoptic({
  asset,
  sensors,
  onSelectSensor,
  className
}: DigitalTwinSynopticProps) {
  const [inspectedHotspot, setInspectedHotspot] = useState<SensorNode | null>(null);

  const targetName = asset?.name || 'Estação de Monitoramento BR & EUA';

  const createFallbackSensor = (id: string, name: string, unit: string, val: number): SensorNode => ({
    id,
    name,
    code: id.replace('SEN-', ''),
    subsystem: 'Estação',
    unit,
    currentValue: val,
    status: 'NOMINAL',
    history: ['NOMINAL'],
    historyValues: [val],
    warningThreshold: 88,
    criticalThreshold: 98,
    synopticPos: { x: 50, y: 50, label: name }
  });

  const safeSensors = Array.isArray(sensors) ? sensors : [];

  const coreSensor = safeSensors.find((s) => s?.id === 'SEN-COR-01') || safeSensors[0] || createFallbackSensor('SEN-COR-01', 'Unidade Central', '°C', 80.0);
  const hydSensor = safeSensors.find((s) => s?.id === 'SEN-HYD-01') || safeSensors[2] || createFallbackSensor('SEN-HYD-01', 'Bombeamento A', 'bar', 148.0);
  const pwrSensor = safeSensors.find((s) => s?.id === 'SEN-PWR-01') || safeSensors[4] || createFallbackSensor('SEN-PWR-01', 'Barramento 400V', 'V', 398.0);
  const vibSensor = safeSensors.find((s) => s?.id === 'SEN-VIB-01') || safeSensors[8] || createFallbackSensor('SEN-VIB-01', 'Base Estrutural', 'G', 1.35);
  const monSensor = safeSensors.find((s) => s?.id === 'SEN-AVN-01') || safeSensors[10] || createFallbackSensor('SEN-AVN-01', 'Enlace de Telemetria RF', 'dB', 94.2);

  const getStatusColor = (status?: string) => {
    switch (status) {
      case 'CRITICAL':
        return '#f43f5e';
      case 'WARNING':
        return '#f59e0b';
      case 'NOMINAL':
      default:
        return '#10b981';
    }
  };

  return (
    <div
      className={clsx(
        "flex flex-col bg-[#040e1a]/90 border border-slate-800/90 rounded-[3px] p-3.5 shadow-lg",
        className
      )}
    >
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 mb-2.5 pb-2 border-b border-slate-800/80">
        <div className="flex items-center gap-2">
          <div className="p-1 rounded-[3px] bg-cyan-950/60 border border-cyan-800 text-cyan-400">
            <Layers size={13} />
          </div>
          <div>
            <h3 className="font-mono text-xs font-bold text-slate-200 uppercase tracking-wider flex items-center gap-1.5">
              <span>Modelo Sinóptico / Estação Terrestre</span>
              <span className="text-[9px] px-1.5 py-0.5 rounded-[3px] bg-cyan-950 text-cyan-300 border border-cyan-800">
                SINÓPTICO
              </span>
            </h3>
            <p className="text-[10px] text-slate-400 font-mono">
              Esquema ilustrativo simulado de estação de monitoramento geológico e hídrico
            </p>
          </div>
        </div>

        <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-[3px] bg-slate-900 border border-slate-800 text-[10px] font-mono text-slate-300">
          <span className="text-slate-500">LOCAL:</span>
          <span className="font-bold text-white truncate max-w-[160px]">{targetName}</span>
        </div>
      </div>

      {/* Main Synoptic Canvas (Terrestrial Monitoring Station) */}
      <div className="relative w-full h-[280px] sm:h-[310px] bg-[#020813] rounded-[3px] border border-slate-800 overflow-hidden flex items-center justify-center p-2">
        <div
          className="absolute inset-0 opacity-15 pointer-events-none"
          style={{
            backgroundImage: `radial-gradient(#38bdf8 1px, transparent 1px), linear-gradient(to right, #0f2744 1px, transparent 1px), linear-gradient(to bottom, #0f2744 1px, transparent 1px)`,
            backgroundSize: '24px 24px, 24px 24px, 24px 24px'
          }}
        />

        <svg
          viewBox="0 0 800 450"
          className="w-full h-full max-h-[300px] select-none"
          preserveAspectRatio="xMidYMid meet"
        >
          <defs>
            <filter id="coreGlow" x="-50%" y="-50%" width="200%" height="200%">
              <feGaussianBlur in="SourceGraphic" stdDeviation="6" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
            <linearGradient id="hullGradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#0b2444" stopOpacity="0.85" />
              <stop offset="100%" stopColor="#051326" stopOpacity="0.95" />
            </linearGradient>
            <linearGradient id="flowGradient" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.8" />
              <stop offset="50%" stopColor="#06b6d4" stopOpacity="0.3" />
              <stop offset="100%" stopColor="#38bdf8" stopOpacity="0.8" />
            </linearGradient>
          </defs>

          {/* Reference grid circles */}
          <circle cx="400" cy="225" r="170" fill="none" stroke="#102a45" strokeWidth="1" strokeDasharray="4 6" />
          <line x1="120" y1="165" x2="680" y2="165" stroke="#334155" strokeWidth="2" strokeDasharray="6 4" />
          <text x="125" y="158" fill="#64748b" fontSize="9" fontFamily="monospace">NÍVEL DO SOLO</text>

          {/* Terrestrial Station / Subsurface Aquifer & Borehole Schematic */}
          <g id="terrestrialStation">
            {/* Subsurface geological strata */}
            <rect x="140" y="165" width="520" height="70" fill="#07192d" fillOpacity="0.45" />
            <rect x="140" y="235" width="520" height="115" fill="#051324" fillOpacity="0.65" />
            <line x1="140" y1="235" x2="660" y2="235" stroke="#1e3a5f" strokeWidth="1" strokeDasharray="4 4" />

            {/* Surface Shelter & Telemetry Mast */}
            <rect x="330" y="130" width="140" height="35" rx="4" fill="#0f2744" stroke="#38bdf8" strokeWidth="1.4" />
            <line x1="400" y1="130" x2="400" y2="75" stroke="#38bdf8" strokeWidth="2" />
            <circle cx="400" cy="75" r="4" fill="#06b6d4" />

            {/* Subsurface Core Shaft & Chamber */}
            <rect x="345" y="165" width="110" height="165" rx="6" fill="url(#hullGradient)" stroke="#2563eb" strokeWidth="1.4" />
            <rect x="360" y="190" width="80" height="70" rx="4" fill="#08182b" stroke="#1e4976" strokeWidth="1.2" />

            {/* Horizontal Hydraulic / Monitoring Pipes */}
            <line x1="250" y1="225" x2="360" y2="225" stroke="url(#flowGradient)" strokeWidth="3" />
            <line x1="440" y1="225" x2="550" y2="225" stroke="url(#flowGradient)" strokeWidth="3" />
          </g>

          {/* Central Node */}
          <circle
            cx="400"
            cy="225"
            r={coreSensor.status === 'CRITICAL' ? "24" : "18"}
            fill={getStatusColor(coreSensor.status)}
            fillOpacity="0.25"
            filter="url(#coreGlow)"
            className="animate-pulse"
          />
          <circle
            cx="400"
            cy="225"
            r="10"
            fill={getStatusColor(coreSensor.status)}
            stroke="#ffffff"
            strokeWidth="1.5"
          />

          {/* CALLOUT 1: Unidade Central */}
          <g transform="translate(310, 88)">
            <line x1="90" y1="34" x2="90" y2="120" stroke={getStatusColor(coreSensor.status)} strokeWidth="1.2" strokeDasharray="2 2" />
            <rect
              x="0"
              y="0"
              width="180"
              height="34"
              rx="5"
              fill="#030b14"
              stroke={getStatusColor(coreSensor.status)}
              strokeWidth="1.5"
              className="cursor-pointer"
              onClick={() => {
                setInspectedHotspot(coreSensor);
                onSelectSensor?.(coreSensor.id);
              }}
            />
            <circle cx="14" cy="17" r="4" fill={getStatusColor(coreSensor.status)} />
            <text x="26" y="14" fill="#94a3b8" fontSize="9" fontFamily="monospace" fontWeight="bold">
              T_PROC [ESTAÇÃO CENTRAL]
            </text>
            <text x="26" y="26" fill={getStatusColor(coreSensor.status)} fontSize="11" fontFamily="monospace" fontWeight="bold">
              {coreSensor.currentValue} °C [{coreSensor.status}]
            </text>
          </g>

          {/* CALLOUT 2: Pressão Hidráulica */}
          <g transform="translate(115, 208)">
            <line x1="135" y1="17" x2="225" y2="17" stroke={getStatusColor(hydSensor.status)} strokeWidth="1.2" strokeDasharray="2 2" />
            <rect
              x="0"
              y="0"
              width="135"
              height="34"
              rx="5"
              fill="#030b14"
              stroke={getStatusColor(hydSensor.status)}
              strokeWidth="1.5"
              className="cursor-pointer"
              onClick={() => {
                setInspectedHotspot(hydSensor);
                onSelectSensor?.(hydSensor.id);
              }}
            />
            <circle cx="14" cy="17" r="4" fill={getStatusColor(hydSensor.status)} />
            <text x="26" y="14" fill="#94a3b8" fontSize="9" fontFamily="monospace" fontWeight="bold">
              P_HID [LINHA A]
            </text>
            <text x="26" y="26" fill={getStatusColor(hydSensor.status)} fontSize="11" fontFamily="monospace" fontWeight="bold">
              {hydSensor.currentValue} bar [{hydSensor.status}]
            </text>
          </g>

          {/* CALLOUT 3: Enlace de Telemetria RF */}
          <g transform="translate(550, 208)">
            <line x1="-90" y1="17" x2="0" y2="17" stroke={getStatusColor(monSensor.status)} strokeWidth="1.2" strokeDasharray="2 2" />
            <rect
              x="0"
              y="0"
              width="145"
              height="34"
              rx="5"
              fill="#030b14"
              stroke={getStatusColor(monSensor.status)}
              strokeWidth="1.5"
              className="cursor-pointer"
              onClick={() => {
                setInspectedHotspot(monSensor);
                onSelectSensor?.(monSensor.id);
              }}
            />
            <circle cx="14" cy="17" r="4" fill={getStatusColor(monSensor.status)} />
            <text x="26" y="14" fill="#94a3b8" fontSize="9" fontFamily="monospace" fontWeight="bold">
              RF [TELEMETRIA]
            </text>
            <text x="26" y="26" fill={getStatusColor(monSensor.status)} fontSize="11" fontFamily="monospace" fontWeight="bold">
              {monSensor.currentValue} dB [{monSensor.status}]
            </text>
          </g>

          {/* CALLOUT 4: Barramento & Vibração */}
          <g transform="translate(290, 355)">
            <line x1="110" y1="0" x2="110" y2="-28" stroke={getStatusColor(pwrSensor.status)} strokeWidth="1.2" strokeDasharray="2 2" />
            <rect
              x="0"
              y="0"
              width="220"
              height="34"
              rx="5"
              fill="#030b14"
              stroke={getStatusColor(pwrSensor.status)}
              strokeWidth="1.5"
              className="cursor-pointer"
              onClick={() => {
                setInspectedHotspot(pwrSensor);
                onSelectSensor?.(pwrSensor.id);
              }}
            />
            <circle cx="14" cy="17" r="4" fill={getStatusColor(pwrSensor.status)} />
            <text x="26" y="14" fill="#94a3b8" fontSize="9" fontFamily="monospace" fontWeight="bold">
              V_BUS: {pwrSensor.currentValue} V • VIB: {vibSensor.currentValue} G
            </text>
            <text x="26" y="26" fill={getStatusColor(pwrSensor.status)} fontSize="10" fontFamily="monospace" fontWeight="bold">
              BARRAMENTO ELÉTRICO &amp; BASE
            </text>
          </g>
        </svg>

        {inspectedHotspot && (
          <div className="absolute bottom-3 left-3 right-3 bg-slate-950/95 border border-slate-700 p-2.5 rounded-[3px] text-xs font-mono shadow-2xl backdrop-blur-md flex items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <span
                className="w-3 h-3 rounded-full shrink-0"
                style={{ backgroundColor: getStatusColor(inspectedHotspot.status) }}
              />
              <div>
                <div className="font-bold text-white flex items-center gap-2">
                  <span>{inspectedHotspot.name} [{inspectedHotspot.code}]</span>
                  <span className="text-[10px] px-1.5 py-0.5 rounded-[3px] bg-slate-900 border border-slate-700 text-cyan-300">
                    {inspectedHotspot.subsystem}
                  </span>
                </div>
                <div className="text-[11px] text-slate-400 mt-0.5">
                  Leitura Atual: <span className="text-white font-bold">{inspectedHotspot.currentValue} {inspectedHotspot.unit}</span> | Limiares: Alerta ≥ {inspectedHotspot.warningThreshold} • Crítico ≥ {inspectedHotspot.criticalThreshold}
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setInspectedHotspot(null)}
              className="px-2 py-1 rounded-[3px] bg-slate-800 hover:bg-slate-700 text-slate-300 text-[10px] font-mono border border-slate-700 transition-colors"
            >
              Fechar
            </button>
          </div>
        )}
      </div>

      <div className="mt-2.5 pt-2 border-t border-slate-800/80 flex items-center justify-between text-[10px] font-mono text-slate-400">
        <span className="flex items-center gap-1.5">
          <Crosshair size={12} className="text-blue-400" />
          <span>Clique em qualquer subsistema no esquema para inspecionar os parâmetros simulados.</span>
        </span>
        <span className="text-emerald-400 font-bold">ESTAÇÃO TERRESTRE • SIMULAÇÃO</span>
      </div>
    </div>
  );
}
