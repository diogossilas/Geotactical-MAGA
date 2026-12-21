import React, { useState } from 'react';
import { SensorNode, SensorSeverity, SubsystemType } from '../../types/telemetry';
import { Grid3X3, Filter, AlertTriangle, CheckCircle, ShieldAlert, Cpu } from 'lucide-react';
import { clsx } from 'clsx';

interface SensorMatrixHeatmapProps {
  sensors: SensorNode[];
  selectedSensorId?: string | null;
  onSelectSensor?: (sensorId: string) => void;
  className?: string;
}

export function SensorMatrixHeatmap({
  sensors,
  selectedSensorId,
  onSelectSensor,
  className
}: SensorMatrixHeatmapProps) {
  const [subsystemFilter, setSubsystemFilter] = useState<SubsystemType | 'TODOS'>('TODOS');
  const [hoveredCell, setHoveredCell] = useState<{
    sensor: SensorNode;
    timeIndex: number;
    severity: SensorSeverity;
    value: number;
  } | null>(null);

  const filteredSensors = sensors.filter((s) => {
    if (subsystemFilter === 'TODOS') return true;
    return s.subsystem === subsystemFilter;
  });

  const getCellColor = (sev: SensorSeverity) => {
    switch (sev) {
      case 'CRITICAL':
        return 'bg-rose-500 hover:bg-rose-400 border-rose-600 shadow-[0_0_6px_rgba(244,63,94,0.6)] animate-pulse';
      case 'WARNING':
        return 'bg-amber-500 hover:bg-amber-400 border-amber-600 shadow-[0_0_4px_rgba(245,158,11,0.4)]';
      case 'NOMINAL':
        return 'bg-emerald-600/85 hover:bg-emerald-500 border-emerald-700/60';
      case 'OFFLINE':
      default:
        return 'bg-slate-800/80 hover:bg-slate-700 border-slate-700';
    }
  };

  // Severidades agregadas
  const criticalCount = sensors.filter((s) => s.status === 'CRITICAL').length;
  const warningCount = sensors.filter((s) => s.status === 'WARNING').length;
  const nominalCount = sensors.filter((s) => s.status === 'NOMINAL').length;

  return (
    <div
      className={clsx(
        "flex flex-col bg-[#040e1a]/90 border border-slate-800/90 rounded-[3px] p-3.5 shadow-lg",
        className
      )}
    >
      {/* Header com Filtro de Subsistema e Sumário de Severidade */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 mb-3 pb-2.5 border-b border-slate-800/80">
        <div className="flex items-center gap-2">
          <div className="p-1 rounded-[3px] bg-purple-950/60 border border-purple-800 text-purple-400">
            <Grid3X3 size={13} />
          </div>
          <div>
            <h3 className="font-mono text-xs font-bold text-slate-200 uppercase tracking-wider flex items-center gap-1.5">
              <span>Mapa de Calor por Matriz de Sensores</span>
              <span className="text-[9px] px-1.5 py-0.2 rounded-[3px] bg-purple-950 text-purple-300 border border-purple-800">
                SENSOR HEATMAP
              </span>
            </h3>
            <p className="text-[10px] text-slate-400 font-mono">
              Monitoramento escalável de {sensors.length} nós de telemetria sem sobrecarga de linhas
            </p>
          </div>
        </div>

        {/* Severity Badges Counter */}
        <div className="flex items-center gap-2 text-[10px] font-mono">
          <div className="flex items-center gap-1 px-2 py-0.5 rounded-[3px] bg-emerald-950/60 border border-emerald-800 text-emerald-300">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
            <span>{nominalCount} Nominais</span>
          </div>

          <div
            className={clsx(
              "flex items-center gap-1 px-2 py-0.5 rounded-[3px] border font-semibold",
              warningCount > 0
                ? "bg-amber-950/80 border-amber-700 text-amber-300"
                : "bg-slate-900 border-slate-800 text-slate-500"
            )}
          >
            <span className="w-1.5 h-1.5 rounded-full bg-amber-400" />
            <span>{warningCount} Advertência</span>
          </div>

          <div
            className={clsx(
              "flex items-center gap-1 px-2 py-0.5 rounded-[3px] border font-semibold",
              criticalCount > 0
                ? "bg-rose-950/90 border-rose-600 text-rose-300 animate-pulse shadow-[0_0_8px_rgba(244,63,94,0.3)]"
                : "bg-slate-900 border-slate-800 text-slate-500"
            )}
          >
            <span className="w-1.5 h-1.5 rounded-full bg-rose-500" />
            <span>{criticalCount} Crítico</span>
          </div>
        </div>
      </div>

      {/* Subsystem Filter Pills */}
      <div className="flex items-center gap-1 mb-2.5 overflow-x-auto pb-1 text-[10px] font-mono custom-scrollbar">
        <span className="text-slate-500 flex items-center gap-1 mr-1">
          <Filter size={10} />
          <span>Filtro:</span>
        </span>
        {(['TODOS', 'Estação', 'Hidráulica', 'Energia', 'Térmico', 'Estrutural', 'Monitoramento'] as const).map((sub) => (
          <button
            key={sub}
            type="button"
            onClick={() => setSubsystemFilter(sub)}
            className={clsx(
              "px-2 py-0.5 rounded-[3px] transition-colors whitespace-nowrap border",
              subsystemFilter === sub
                ? "bg-purple-900/60 text-purple-200 border-purple-700"
                : "bg-slate-900/80 text-slate-400 border-slate-800 hover:text-slate-200"
            )}
          >
            {sub}
          </button>
        ))}
      </div>

      {/* Sensor Heatmap Matrix Grid */}
      <div className="flex flex-col gap-1 overflow-x-auto custom-scrollbar pb-1">
        {/* Timeline Col Header */}
        <div className="flex items-center gap-2 pl-36 sm:pl-44 text-[9px] font-mono text-slate-500 pb-1 justify-between">
          <span>← Passado (T - 20s)</span>
          <span>Tempo decorrido contínuo</span>
          <span>Tempo Real T-0 →</span>
        </div>

        {filteredSensors.map((sensor) => {
          const isSelected = selectedSensorId === sensor.id;
          const isCritical = sensor.status === 'CRITICAL';
          const isWarning = sensor.status === 'WARNING';

          return (
            <div
              key={sensor.id}
              onClick={() => onSelectSensor?.(sensor.id)}
              className={clsx(
                "flex items-center gap-2 p-1 rounded-[3px] transition-colors cursor-pointer border",
                isSelected
                  ? "bg-blue-950/40 border-blue-600/80 ring-1 ring-blue-500/40"
                  : isCritical
                  ? "bg-rose-950/20 border-rose-900/50 hover:bg-rose-950/40"
                  : isWarning
                  ? "bg-amber-950/15 border-amber-900/40 hover:bg-amber-950/30"
                  : "bg-slate-950/60 border-slate-900 hover:bg-slate-900/60"
              )}
            >
              {/* Sensor Identification Label */}
              <div className="w-34 sm:w-42 shrink-0 flex items-center justify-between pr-2">
                <div className="flex items-center gap-1.5 truncate">
                  <span
                    className={clsx(
                      "w-1.5 h-1.5 rounded-full shrink-0",
                      isCritical ? "bg-rose-500 animate-ping" : isWarning ? "bg-amber-400" : "bg-emerald-400"
                    )}
                  />
                  <div className="truncate">
                    <div className="text-[10px] font-mono font-bold text-slate-200 truncate">
                      {sensor.name}
                    </div>
                    <div className="text-[9px] font-mono text-slate-500">
                      [{sensor.code}] • {sensor.subsystem}
                    </div>
                  </div>
                </div>

                {/* Instant Value Badge */}
                <div
                  className={clsx(
                    "text-[10px] font-mono font-bold px-1 rounded-[3px] shrink-0",
                    isCritical
                      ? "text-rose-400 bg-rose-950 border border-rose-800"
                      : isWarning
                      ? "text-amber-400 bg-amber-950 border border-amber-800"
                      : "text-slate-300 bg-slate-900 border border-slate-800"
                  )}
                >
                  {sensor.currentValue} {sensor.unit}
                </div>
              </div>

              {/* Rolling 20 Time-Bin Cells */}
              <div
                className="flex-1 gap-1 h-5.5 min-w-[300px]"
                style={{ display: 'grid', gridTemplateColumns: 'repeat(20, minmax(0, 1fr))' }}
              >
                {(Array.isArray(sensor.history) ? sensor.history : []).map((sev, timeIdx) => {
                  const val = Array.isArray(sensor.historyValues)
                    ? (sensor.historyValues[timeIdx] ?? sensor.currentValue)
                    : sensor.currentValue;
                  return (
                    <div
                      key={`cell-${sensor.id}-${timeIdx}`}
                      onMouseEnter={() =>
                        setHoveredCell({
                          sensor,
                          timeIndex: timeIdx,
                          severity: sev,
                          value: val
                        })
                      }
                      onMouseLeave={() => setHoveredCell(null)}
                      className={clsx(
                        "h-full rounded-[3px] border transition-transform duration-150 cursor-pointer hover:scale-115 hover:z-20",
                        getCellColor(sev)
                      )}
                    />
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>

      {/* Hover Inspection Bar */}
      <div className="mt-2.5 pt-2 border-t border-slate-800/80 flex items-center justify-between text-[10px] font-mono text-slate-400">
        {hoveredCell ? (
          <div className="flex items-center gap-2 animate-fadeIn">
            <span className="font-bold text-white">
              {hoveredCell.sensor.name} ({hoveredCell.sensor.code})
            </span>
            <span className="text-slate-500">•</span>
            <span>
              Amostra: <span className="font-bold text-blue-400">{hoveredCell.value} {hoveredCell.sensor.unit}</span>
            </span>
            <span className="text-slate-500">•</span>
            <span>
              Status:{' '}
              <span
                className={clsx(
                  "font-bold",
                  hoveredCell.severity === 'CRITICAL'
                    ? "text-rose-400"
                    : hoveredCell.severity === 'WARNING'
                    ? "text-amber-400"
                    : "text-emerald-400"
                )}
              >
                {hoveredCell.severity}
              </span>
            </span>
            <span className="text-slate-500">•</span>
            <span className="text-slate-500">
              Limites: Alerta ≥ {hoveredCell.sensor.warningThreshold} | Crítico ≥ {hoveredCell.sensor.criticalThreshold}
            </span>
          </div>
        ) : (
          <div className="flex items-center justify-between w-full">
            <span>Clique em qualquer linha para inspecionar no Esquema Sinóptico / Gêmeo Digital.</span>
            <div className="flex items-center gap-2 text-[9px]">
              <span className="flex items-center gap-1 text-slate-400">
                <span className="w-2.5 h-2.5 rounded-[3px] bg-emerald-600" /> Nominal
              </span>
              <span className="flex items-center gap-1 text-slate-400">
                <span className="w-2.5 h-2.5 rounded-[3px] bg-amber-500" /> Alerta
              </span>
              <span className="flex items-center gap-1 text-slate-400">
                <span className="w-2.5 h-2.5 rounded-[3px] bg-rose-500" /> Crítico
              </span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
