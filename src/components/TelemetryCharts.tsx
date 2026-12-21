import React, { useState, useEffect } from 'react';
import { Asset } from '../types';
import { CustomTelemetryChart } from '../types/telemetry';
import { useLiveTelemetry } from '../hooks/useLiveTelemetry';
import { StatCards } from './telemetry/StatCards';
import { MultiLineTimeSeries } from './telemetry/MultiLineTimeSeries';
import { StateTimeline } from './telemetry/StateTimeline';
import { SensorMatrixHeatmap } from './telemetry/SensorMatrixHeatmap';
import { DigitalTwinSynoptic } from './telemetry/DigitalTwinSynoptic';
import { CustomChartWidget } from './telemetry/CustomChartWidget';
import { AddChartModal } from './telemetry/AddChartModal';
import { ErrorBoundary } from './ErrorBoundary';
import {
  Activity,
  Play,
  Pause,
  RotateCcw,
  AlertTriangle,
  ZapOff,
  Crosshair,
  CheckCircle2,
  Maximize2,
  Minimize2,
  Layers,
  Sparkles,
  Plus,
  LayoutGrid,
  Trash2,
  Sliders,
  Tv2
} from 'lucide-react';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

interface TelemetryChartsProps {
  assets?: Asset[];
  selectedAsset: Asset | null;
  onSelectAsset?: (asset: Asset) => void;
  className?: string;
  isExpanded?: boolean;
  onToggleExpand?: () => void;
}

const VALID_CHANNELS = new Set(['coreTemp', 'pressure', 'voltage', 'vibration', 'flowRate', 'systemIntegrity']);

const DEFAULT_CUSTOM_CHARTS: CustomTelemetryChart[] = [
  {
    id: 'custom-integrity-init',
    title: 'Integridade da Rede de Monitoramento',
    subsystem: 'Monitoramento',
    type: 'AREA_GRADIENT',
    channelKey: 'systemIntegrity',
    unit: '%',
    color: '#06b6d4',
    warningThreshold: 75,
    criticalThreshold: 55,
    minDomain: 0,
    maxDomain: 100,
    createdAt: Date.now() - 60000
  },
  {
    id: 'custom-flow-init',
    title: 'Indicador de Vazão / Carga Operacional',
    subsystem: 'Estação',
    type: 'GAUGE_RADIAL',
    channelKey: 'flowRate',
    unit: '%',
    color: '#a855f7',
    warningThreshold: 85,
    criticalThreshold: 95,
    minDomain: 50,
    maxDomain: 100,
    createdAt: Date.now() - 30000
  }
];

export function TelemetryCharts({
  assets = [],
  selectedAsset,
  onSelectAsset,
  className,
  isExpanded: externalExpanded,
  onToggleExpand: externalToggleExpand
}: TelemetryChartsProps) {
  const [internalExpanded, setInternalExpanded] = useState(false);
  const isExpanded = externalExpanded !== undefined ? externalExpanded : internalExpanded;
  const toggleExpand = externalToggleExpand || (() => setInternalExpanded((prev) => !prev));

  const [activeTab, setActiveTab] = useState<'ALL' | 'ANALYTICS' | 'HEATMAP_TWIN' | 'CUSTOM_CANVAS'>('ALL');
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);

  const [customCharts, setCustomCharts] = useState<CustomTelemetryChart[]>(() => {
    try {
      const saved = localStorage.getItem('br_custom_telemetry_charts');
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) {
          return parsed.filter((c) => c && VALID_CHANNELS.has(c.channelKey));
        }
      }
    } catch (e) {
      console.error('Erro ao ler gráficos customizados:', e);
    }
    return DEFAULT_CUSTOM_CHARTS;
  });

  useEffect(() => {
    try {
      localStorage.setItem('br_custom_telemetry_charts', JSON.stringify(customCharts));
    } catch (e) {
      console.error('Erro ao salvar gráficos customizados:', e);
    }
  }, [customCharts]);

  // Hook de simulação e streaming em tempo real
  const {
    isStreaming,
    setIsStreaming,
    sampleRateMs,
    setSampleRateMs,
    injectedAnomaly,
    setInjectedAnomaly,
    selectedSensorId,
    setSelectedSensorId,
    telemetryHistory,
    sensors,
    statMetrics,
    stateSegments,
    resetStream
  } = useLiveTelemetry(selectedAsset);

  // Métrica selecionada para destacar
  const [selectedMetricId, setSelectedMetricId] = useState<string | null>('coreTemp');

  const currentOperationalState = telemetryHistory[telemetryHistory.length - 1]?.state || 'OK';

  const handleAddCustomChart = (chart: CustomTelemetryChart) => {
    setCustomCharts((prev) => [chart, ...prev]);
  };

  const handleRemoveCustomChart = (id: string) => {
    setCustomCharts((prev) => prev.filter((c) => c.id !== id));
  };

  const handleClearAllCustomCharts = () => {
    setCustomCharts([]);
  };

  const handleResetToDefaultCharts = () => {
    setCustomCharts(DEFAULT_CUSTOM_CHARTS);
  };

  return (
    <div
      className={twMerge(
        "flex flex-col bg-[#030b14] border border-blue-900/40 rounded-[3px] overflow-hidden shadow-2xl transition-all",
        isExpanded ? "fixed inset-3 sm:inset-6 z-50 overflow-y-auto custom-scrollbar p-4 sm:p-5 bg-[#020712]/98 backdrop-blur-xl border-blue-500/60 ring-2 ring-blue-500/30" : "p-3 sm:p-4",
        className
      )}
    >
      {/* Master Control Bar / Mission Control HUD */}
      <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-3 mb-3 pb-3 border-b border-slate-800/80">
        <div className="flex items-center gap-2.5">
          <div className="relative p-2 rounded-[3px] bg-blue-950/70 border border-blue-600/50 shadow-[0_0_12px_rgba(59,130,246,0.3)]">
            <Activity className="text-cyan-400 animate-pulse" size={18} />
            <span
              className={clsx(
                "absolute -top-1 -right-1 w-2.5 h-2.5 rounded-full ring-2 ring-[#030b14]",
                isStreaming ? "bg-emerald-400 animate-ping" : "bg-amber-400"
              )}
            />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h2 className="font-mono text-sm sm:text-base font-bold text-white uppercase tracking-wider">
                Painel de Telemetria Avançada
              </h2>
              <span className="text-[10px] font-mono px-2 py-0.5 rounded-[3px] bg-blue-950 text-blue-300 border border-blue-700/60 font-semibold shadow-sm">
                5 FORMATOS + CUSTOMIZÁVEL
              </span>
            </div>
            <p className="text-[11px] text-slate-400 font-mono mt-0.5">
              Alvo: <span className="text-cyan-300 font-bold">{selectedAsset?.name || 'Monitoramento BR & EUA'}</span> • Frequência: {sampleRateMs === 500 ? '2.0 Hz (Alta Taxa)' : '1.0 Hz (Nominal)'}
            </p>
          </div>
        </div>

        {/* Live Stream Controls, Sample Rate & Simulation Anomaly Triggers */}
        <div className="flex items-center gap-2 flex-wrap text-xs font-mono self-stretch lg:self-auto justify-between lg:justify-end">
          {/* Botão de Adicionar Novo Gráfico (Destaque Principal) */}
          <button
            type="button"
            onClick={() => setIsAddModalOpen(true)}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-[3px] bg-blue-600 hover:bg-blue-500 text-white font-mono text-xs font-bold transition-all shadow-[0_0_15px_rgba(37,99,235,0.4)] border border-blue-400/40 hover:scale-102 active:scale-98"
          >
            <Plus size={14} className="stroke-[3]" />
            <span>Adicionar Gráfico</span>
          </button>

          {/* Stream Play/Pause & Reset */}
          <div className="flex items-center gap-1 bg-slate-950/90 p-1 rounded-[3px] border border-slate-800">
            <button
              type="button"
              onClick={() => setIsStreaming(!isStreaming)}
              title={isStreaming ? "Pausar transmissão para análise estática" : "Retomar transmissão em tempo real"}
              className={clsx(
                "px-2.5 py-1 rounded-[3px] flex items-center gap-1 font-bold transition-all",
                isStreaming
                  ? "bg-emerald-950 text-emerald-300 border border-emerald-700 hover:bg-emerald-900"
                  : "bg-amber-950 text-amber-300 border border-amber-700 hover:bg-amber-900"
              )}
            >
              {isStreaming ? <Pause size={12} /> : <Play size={12} />}
              <span>{isStreaming ? 'AO VIVO' : 'PAUSADO'}</span>
            </button>

            <button
              type="button"
              onClick={resetStream}
              title="Reiniciar histórico de telemetria"
              className="p-1.5 rounded-[3px] hover:bg-slate-800 text-slate-400 hover:text-white transition-colors"
            >
              <RotateCcw size={13} />
            </button>

            {/* Sample Rate Selector */}
            <div className="flex items-center gap-0.5 pl-1.5 border-l border-slate-800 text-[10px]">
              <button
                type="button"
                onClick={() => setSampleRateMs(500)}
                className={clsx(
                  "px-1.5 py-0.5 rounded-[3px]",
                  sampleRateMs === 500 ? "bg-blue-900 text-white font-bold" : "text-slate-400 hover:text-slate-200"
                )}
              >
                0.5s
              </button>
              <button
                type="button"
                onClick={() => setSampleRateMs(1000)}
                className={clsx(
                  "px-1.5 py-0.5 rounded-[3px]",
                  sampleRateMs === 1000 ? "bg-blue-900 text-white font-bold" : "text-slate-400 hover:text-slate-200"
                )}
              >
                1.0s
              </button>
            </div>
          </div>

          {/* Anomaly Injection Simulator */}
          <div className="flex items-center gap-1 bg-slate-950/90 p-1 rounded-[3px] border border-slate-800 text-[10px]">
            <span className="text-slate-500 font-semibold px-1 hidden xl:inline">SIMULAR:</span>
            <button
              type="button"
              onClick={() => setInjectedAnomaly(injectedAnomaly === 'ALERTA' ? null : 'ALERTA')}
              className={clsx(
                "px-2 py-1 rounded-[3px] flex items-center gap-1 transition-colors border",
                injectedAnomaly === 'ALERTA'
                  ? "bg-amber-950 text-amber-300 border-amber-600 shadow-[0_0_8px_rgba(245,158,11,0.4)]"
                  : "bg-slate-900 text-slate-300 border-slate-800 hover:text-amber-400"
              )}
            >
              <AlertTriangle size={11} />
              <span>Sobrecarga Térmica</span>
            </button>

            <button
              type="button"
              onClick={() => setInjectedAnomaly(injectedAnomaly === 'FALHA DE REDE' ? null : 'FALHA DE REDE')}
              className={clsx(
                "px-2 py-1 rounded-[3px] flex items-center gap-1 transition-colors border",
                injectedAnomaly === 'FALHA DE REDE'
                  ? "bg-rose-950 text-rose-300 border-rose-600 shadow-[0_0_8px_rgba(244,63,94,0.4)]"
                  : "bg-slate-900 text-slate-300 border-slate-800 hover:text-rose-400"
              )}
            >
              <ZapOff size={11} />
              <span>Falha de Rede</span>
            </button>

            <button
              type="button"
              onClick={() => setInjectedAnomaly(injectedAnomaly === 'CARGA ALTA' ? null : 'CARGA ALTA')}
              className={clsx(
                "px-2 py-1 rounded-[3px] flex items-center gap-1 transition-colors border",
                injectedAnomaly === 'CARGA ALTA'
                  ? "bg-cyan-950 text-cyan-300 border-cyan-600 shadow-[0_0_8px_rgba(6,182,212,0.4)]"
                  : "bg-slate-900 text-slate-300 border-slate-800 hover:text-cyan-400"
              )}
            >
              <Crosshair size={11} />
              <span>Carga Alta</span>
            </button>

            {injectedAnomaly && (
              <button
                type="button"
                onClick={() => setInjectedAnomaly(null)}
                className="px-1.5 py-1 rounded-[3px] bg-emerald-950/80 text-emerald-300 border border-emerald-700 flex items-center gap-0.5"
                title="Restaurar estado nominal"
              >
                <CheckCircle2 size={11} />
                <span>Reset</span>
              </button>
            )}
          </div>

          {/* Fullscreen / Expand Toggle */}
          <button
            type="button"
            onClick={toggleExpand}
            className="p-1.5 rounded-[3px] bg-slate-900 border border-slate-800 text-slate-300 hover:text-white hover:border-slate-700 transition-colors"
            title={isExpanded ? "Reduzir para visão padrão" : "Expandir painel completo"}
          >
            {isExpanded ? <Minimize2 size={14} /> : <Maximize2 size={14} />}
          </button>
        </div>
      </div>

      {/* Tabs Filter for Large Screen / Dense layouts + Nova Tela Customizável */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 mb-3">
        <div className="flex items-center gap-1 bg-slate-950/90 p-1 rounded-[3px] border border-slate-800 text-xs font-mono flex-wrap">
          <button
            type="button"
            onClick={() => setActiveTab('ALL')}
            className={clsx(
              "px-3 py-1 rounded-[3px] transition-colors flex items-center gap-1.5",
              activeTab === 'ALL'
                ? "bg-blue-600 text-white font-bold shadow"
                : "text-slate-400 hover:text-slate-200"
            )}
          >
            <Layers size={13} />
            <span>Todos os Gráficos ({5 + customCharts.length})</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('CUSTOM_CANVAS')}
            className={clsx(
              "px-3 py-1 rounded-[3px] transition-colors flex items-center gap-1.5",
              activeTab === 'CUSTOM_CANVAS'
                ? "bg-cyan-600 text-white font-bold shadow"
                : "text-slate-400 hover:text-slate-200"
            )}
          >
            <LayoutGrid size={13} />
            <span>Tela Branca / Grade Customizada ({customCharts.length})</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('ANALYTICS')}
            className={clsx(
              "px-3 py-1 rounded-[3px] transition-colors flex items-center gap-1.5",
              activeTab === 'ANALYTICS'
                ? "bg-blue-600 text-white font-bold shadow"
                : "text-slate-400 hover:text-slate-200"
            )}
          >
            <Activity size={13} />
            <span>1. Stats + 2. Séries + 3. Timeline</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('HEATMAP_TWIN')}
            className={clsx(
              "px-3 py-1 rounded-[3px] transition-colors flex items-center gap-1.5",
              activeTab === 'HEATMAP_TWIN'
                ? "bg-blue-600 text-white font-bold shadow"
                : "text-slate-400 hover:text-slate-200"
            )}
          >
            <Sparkles size={13} />
            <span>4. Heatmap + 5. Gêmeo Digital</span>
          </button>
        </div>

        <div className="flex items-center gap-2 text-[10px] font-mono text-slate-400">
          <span className="text-slate-500">Buffer contínuo:</span>
          <span className="font-bold text-slate-300">{telemetryHistory.length} amostras sincronizadas</span>
        </div>
      </div>

      {/* SEÇÃO DA TELA BRANCA / GRADE DE NOVOS GRÁFICOS CUSTOMIZADOS */}
      {(activeTab === 'ALL' || activeTab === 'CUSTOM_CANVAS') && (
        <div className="flex flex-col gap-2.5 mb-4 p-3 rounded-[3px] bg-[#020712] border border-cyan-900/40">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="font-mono text-xs font-bold text-cyan-300 uppercase tracking-wider flex items-center gap-1.5">
                <LayoutGrid size={14} />
                <span>Grade Extensível de Novos Gráficos ({customCharts.length})</span>
              </span>
              <span className="text-[10px] font-mono text-slate-500">
                Adicione quantos gráficos desejar com limiares e formatos customizados
              </span>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setIsAddModalOpen(true)}
                className="flex items-center gap-1 px-2.5 py-1 rounded-[3px] bg-cyan-950 hover:bg-cyan-900 border border-cyan-700 text-cyan-300 font-mono text-[11px] font-semibold transition-all"
              >
                <Plus size={12} />
                <span>Novo Gráfico</span>
              </button>

              {customCharts.length > 0 ? (
                <button
                  type="button"
                  onClick={handleClearAllCustomCharts}
                  title="Limpar todos os gráficos desta grade para deixar a tela completamente branca"
                  className="flex items-center gap-1 px-2 py-1 rounded-[3px] bg-slate-900 hover:bg-rose-950/60 border border-slate-800 hover:border-rose-700 text-slate-400 hover:text-rose-300 font-mono text-[10px] transition-all"
                >
                  <Trash2 size={11} />
                  <span>Limpar Grade</span>
                </button>
              ) : (
                <button
                  type="button"
                  onClick={handleResetToDefaultCharts}
                  className="px-2 py-1 rounded-[3px] bg-slate-900 hover:bg-slate-800 border border-slate-800 text-slate-400 font-mono text-[10px] transition-all"
                >
                  Restaurar Exemplos
                </button>
              )}
            </div>
          </div>

          {customCharts.length === 0 ? (
            /* Tela Branca / Espaço Vazio Convidativo para Adicionar Gráficos */
            <div className="flex flex-col items-center justify-center p-8 sm:p-12 rounded-[3px] border border-dashed border-cyan-800/60 bg-[#030d1d]/40 text-center">
              <div className="p-3.5 rounded-[3px] bg-cyan-950/70 border border-cyan-600/50 text-cyan-400 mb-3 shadow-[0_0_20px_rgba(6,182,212,0.2)]">
                <LayoutGrid size={28} />
              </div>
              <h3 className="font-mono text-sm sm:text-base font-bold text-white uppercase tracking-wider mb-1">
                Tela Limpa para Novos Gráficos de Telemetria
              </h3>
              <p className="text-xs text-slate-400 max-w-md mb-4 font-mono leading-relaxed">
                Esta área está livre para você adicionar novos formatos gráficos (Tacômetros Radiais, Séries de Onda, Histogramas de Frequência, Step-Lines ou Cartões HUD).
              </p>
              <button
                type="button"
                onClick={() => setIsAddModalOpen(true)}
                className="flex items-center gap-2 px-5 py-2.5 rounded-[3px] bg-blue-600 hover:bg-blue-500 text-white font-mono text-xs font-bold transition-all shadow-[0_0_20px_rgba(37,99,235,0.4)]"
              >
                <Plus size={16} className="stroke-[3]" />
                <span>Adicionar Primeiro Gráfico Customizado</span>
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-2 gap-3">
              {customCharts.map((chart) => (
                <ErrorBoundary key={chart.id} fallbackTitle={`Falha no gráfico: ${chart.title}`}>
                  <CustomChartWidget
                    chart={chart}
                    data={telemetryHistory}
                    onRemove={handleRemoveCustomChart}
                  />
                </ErrorBoundary>
              ))}
            </div>
          )}
        </div>
      )}

      {/* RENDERIZAÇÃO DOS 5 PRINCIPAIS FORMATOS DE TELEMETRIA */}
      {activeTab !== 'CUSTOM_CANVAS' && (
        <div className="flex flex-col gap-4">
          {/* --- FORMATO 1: STAT CARDS COM SPARKLINES --- */}
          {(activeTab === 'ALL' || activeTab === 'ANALYTICS') && (
            <ErrorBoundary fallbackTitle="Falha no Módulo: Stat Cards com Sparklines">
              <div className="flex flex-col gap-1.5">
                <div className="flex items-center justify-between text-[11px] font-mono text-slate-400 px-1">
                  <span className="font-bold uppercase tracking-wider text-slate-300">
                    1. Cartões Numéricos com Mini-Tendência (Stat Cards + Sparklines)
                  </span>
                  <span className="text-slate-500 text-[10px]">Consciência situacional instantânea</span>
                </div>
                <StatCards
                  metrics={statMetrics}
                  selectedMetricId={selectedMetricId}
                  onSelectMetric={setSelectedMetricId}
                />
              </div>
            </ErrorBoundary>
          )}

          {/* --- FORMATO 2 & FORMATO 3: MULTI-LINE TIME SERIES & STATE TIMELINE ALINHADOS --- */}
          {(activeTab === 'ALL' || activeTab === 'ANALYTICS') && (
            <ErrorBoundary fallbackTitle="Falha no Módulo: Séries Temporais e Linha de Tempo de Estados">
              <div className="flex flex-col gap-2 bg-[#020914] p-2.5 rounded-[3px] border border-slate-800/80">
                {/* 2. Gráfico de Séries Temporais Multi-Eixos com Bandas de Tolerância */}
                <MultiLineTimeSeries
                  data={telemetryHistory}
                  selectedMetricId={selectedMetricId}
                />

                {/* 3. Linha de Tempo de Estados Operacionais (State Timeline) */}
                <StateTimeline
                  segments={stateSegments}
                  currentState={currentOperationalState}
                />
              </div>
            </ErrorBoundary>
          )}

          {/* --- FORMATO 4 & FORMATO 5: SENSOR MATRIX HEATMAP & GÊMEO DIGITAL SINÓPTICO --- */}
          {(activeTab === 'ALL' || activeTab === 'HEATMAP_TWIN') && (
            <div className="grid grid-cols-1 xl:grid-cols-12 gap-4">
              {/* 4. Sensor Matrix Heatmap */}
              <div className="xl:col-span-6">
                <ErrorBoundary fallbackTitle="Falha no Módulo: Matriz de Sensores (Heatmap)">
                  <SensorMatrixHeatmap
                    sensors={sensors}
                    selectedSensorId={selectedSensorId}
                    onSelectSensor={(id) => {
                      setSelectedSensorId(id);
                    }}
                    className="h-full"
                  />
                </ErrorBoundary>
              </div>

              {/* 5. Gêmeo Digital / Modelo Sinóptico Estrutural */}
              <div className="xl:col-span-6">
                <ErrorBoundary fallbackTitle="Falha no Módulo: Gêmeo Digital Sinóptico">
                  <DigitalTwinSynoptic
                    asset={selectedAsset}
                    sensors={sensors}
                    selectedSensorId={selectedSensorId}
                    onSelectSensor={(id) => {
                      setSelectedSensorId(id);
                    }}
                    className="h-full"
                  />
                </ErrorBoundary>
              </div>
            </div>
          )}
        </div>
      )}

      {/* Modal Interativo para Criação de Novos Gráficos */}
      <AddChartModal
        isOpen={isAddModalOpen}
        onClose={() => setIsAddModalOpen(false)}
        onAddChart={handleAddCustomChart}
        liveData={telemetryHistory}
      />
    </div>
  );
}
