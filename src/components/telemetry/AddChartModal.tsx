import React, { useState } from 'react';
import {
  CustomChartType,
  CustomTelemetryChart,
  SubsystemType,
  TelemetryChannelKey,
  TelemetryDataPoint
} from '../../types/telemetry';
import {
  Plus,
  X,
  TrendingUp,
  Gauge,
  BarChart2,
  Activity,
  Layers,
  Sparkles,
  CheckCircle2,
  Sliders,
  Eye
} from 'lucide-react';
import { clsx } from 'clsx';
import { CustomChartWidget } from './CustomChartWidget';
import { sanitizeText, clamp } from '../../utils/security';

interface AddChartModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAddChart: (chart: CustomTelemetryChart) => void;
  liveData: TelemetryDataPoint[];
}

interface ChannelOption {
  key: TelemetryChannelKey;
  label: string;
  defaultSubsystem: SubsystemType;
  unit: string;
  defaultColor: string;
  defaultWarning: number;
  defaultCritical: number;
  minDomain: number;
  maxDomain: number;
}

const AVAILABLE_CHANNELS: ChannelOption[] = [
  {
    key: 'flowRate',
    label: 'Taxa de Vazão / Carga Operacional',
    defaultSubsystem: 'Estação',
    unit: '%',
    defaultColor: '#a855f7',
    defaultWarning: 85,
    defaultCritical: 95,
    minDomain: 50,
    maxDomain: 100
  },
  {
    key: 'systemIntegrity',
    label: 'Integridade da Rede de Monitoramento',
    defaultSubsystem: 'Monitoramento',
    unit: '%',
    defaultColor: '#06b6d4',
    defaultWarning: 75,
    defaultCritical: 55,
    minDomain: 0,
    maxDomain: 100
  },
  {
    key: 'coreTemp',
    label: 'Temperatura Térmica do Reator',
    defaultSubsystem: 'Térmico',
    unit: '°C',
    defaultColor: '#f43f5e',
    defaultWarning: 88,
    defaultCritical: 95,
    minDomain: 60,
    maxDomain: 120
  },
  {
    key: 'pressure',
    label: 'Pressão Hidráulica de Propulsão',
    defaultSubsystem: 'Hidráulica',
    unit: 'bar',
    defaultColor: '#3b82f6',
    defaultWarning: 180,
    defaultCritical: 205,
    minDomain: 100,
    maxDomain: 240
  },
  {
    key: 'voltage',
    label: 'Tensão de Barramento Elétrico',
    defaultSubsystem: 'Energia',
    unit: 'V',
    defaultColor: '#eab308',
    defaultWarning: 375,
    defaultCritical: 355,
    minDomain: 300,
    maxDomain: 450
  },
  {
    key: 'vibration',
    label: 'Vibração Harmônica Estrutural',
    defaultSubsystem: 'Estrutural',
    unit: 'G',
    defaultColor: '#ec4899',
    defaultWarning: 3.0,
    defaultCritical: 4.5,
    minDomain: 0,
    maxDomain: 6
  }
];

const CHART_TYPES: { type: CustomChartType; label: string; icon: any; desc: string }[] = [
  {
    type: 'AREA_GRADIENT',
    label: 'Onda com Gradiente (Area)',
    icon: TrendingUp,
    desc: 'Visualização de tendência contínua com preenchimento sombreado'
  },
  {
    type: 'GAUGE_RADIAL',
    label: 'Tacômetro Radial (Gauge)',
    icon: Gauge,
    desc: 'Mostrador circular analógico com agulha e zonas de tolerância'
  },
  {
    type: 'BAR_FREQUENCY',
    label: 'Pulsos de Amostragem (Bar)',
    icon: BarChart2,
    desc: 'Histograma com barras discretas para leitura de frequência de picos'
  },
  {
    type: 'STEP_LINE',
    label: 'Linha em Degraus (Step-Line)',
    icon: Activity,
    desc: 'Curva ortogonal ideal para respostas rápidas e pulsos'
  },
  {
    type: 'METRIC_CARD',
    label: 'Cartão de Alerta Tático (HUD)',
    icon: Layers,
    desc: 'Cartão numérico direto com indicador de limiar de estado'
  }
];

export function AddChartModal({
  isOpen,
  onClose,
  onAddChart,
  liveData
}: AddChartModalProps) {
  const [selectedChannelKey, setSelectedChannelKey] = useState<TelemetryChannelKey>('flowRate');
  const [selectedType, setSelectedType] = useState<CustomChartType>('AREA_GRADIENT');
  const [title, setTitle] = useState('Taxa de Vazão / Carga Operacional');
  const [subsystem, setSubsystem] = useState<SubsystemType>('Estação');
  const [color, setColor] = useState('#a855f7');
  const [warningThreshold, setWarningThreshold] = useState(85);
  const [criticalThreshold, setCriticalThreshold] = useState(95);

  if (!isOpen) return null;

  const currentChannel = AVAILABLE_CHANNELS.find((c) => c.key === selectedChannelKey) || AVAILABLE_CHANNELS[0];

  const handleChannelSelect = (channel: ChannelOption) => {
    setSelectedChannelKey(channel.key);
    setTitle(channel.label);
    setSubsystem(channel.defaultSubsystem);
    setColor(channel.defaultColor);
    setWarningThreshold(channel.defaultWarning);
    setCriticalThreshold(channel.defaultCritical);
  };

  const handleApplyPreset = (presetName: string) => {
    switch (presetName) {
      case 'integrity':
        setSelectedChannelKey('systemIntegrity');
        setSelectedType('AREA_GRADIENT');
        setTitle('Integridade da Rede de Monitoramento');
        setSubsystem('Monitoramento');
        setColor('#06b6d4');
        setWarningThreshold(75);
        setCriticalThreshold(55);
        break;
      case 'flow':
        setSelectedChannelKey('flowRate');
        setSelectedType('GAUGE_RADIAL');
        setTitle('Indicador de Vazão Operacional');
        setSubsystem('Estação');
        setColor('#a855f7');
        setWarningThreshold(85);
        setCriticalThreshold(95);
        break;
      case 'vibration':
        setSelectedChannelKey('vibration');
        setSelectedType('BAR_FREQUENCY');
        setTitle('Análise Harmônica do Rotor');
        setSubsystem('Estrutural');
        setColor('#ec4899');
        setWarningThreshold(3.0);
        setCriticalThreshold(4.5);
        break;
      case 'thermal':
        setSelectedChannelKey('coreTemp');
        setSelectedType('STEP_LINE');
        setTitle('Degraus Térmicos da Estação');
        setSubsystem('Térmico');
        setColor('#f43f5e');
        setWarningThreshold(88);
        setCriticalThreshold(95);
        break;
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanTitle = sanitizeText(title.trim() || currentChannel.label, 60);
    const warn = clamp(Number(warningThreshold), -1000, 100000, currentChannel.defaultWarning);
    const crit = clamp(Number(criticalThreshold), -1000, 100000, currentChannel.defaultCritical);

    const newChart: CustomTelemetryChart = {
      id: `custom-chart-${Date.now()}`,
      title: cleanTitle,
      subsystem,
      type: selectedType,
      channelKey: selectedChannelKey,
      unit: currentChannel.unit,
      color,
      warningThreshold: warn,
      criticalThreshold: crit,
      minDomain: currentChannel.minDomain,
      maxDomain: currentChannel.maxDomain,
      createdAt: Date.now()
    };

    onAddChart(newChart);
    onClose();
  };

  // Objeto temporário para live preview
  const previewChart: CustomTelemetryChart = {
    id: 'preview-sample',
    title: title || currentChannel.label,
    subsystem,
    type: selectedType,
    channelKey: selectedChannelKey,
    unit: currentChannel.unit,
    color,
    warningThreshold: Number(warningThreshold),
    criticalThreshold: Number(criticalThreshold),
    minDomain: currentChannel.minDomain,
    maxDomain: currentChannel.maxDomain,
    createdAt: Date.now()
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 bg-black/80 backdrop-blur-sm animate-fadeIn">
      <div className="relative w-full max-w-4xl max-h-[92vh] flex flex-col bg-[#030b14] border border-blue-600/70 rounded-[3px] shadow-2xl overflow-hidden ring-1 ring-blue-500/30">
        {/* Modal Header */}
        <div className="flex items-center justify-between px-5 py-3.5 bg-[#040e1d] border-b border-slate-800">
          <div className="flex items-center gap-2.5">
            <div className="p-1.5 rounded-[3px] bg-blue-950/80 border border-blue-500/70 text-cyan-400">
              <Plus size={16} />
            </div>
            <div>
              <h3 className="font-mono text-sm sm:text-base font-bold text-white uppercase tracking-wider">
                Adicionar Novo Gráfico de Telemetria
              </h3>
              <p className="text-[11px] text-slate-400 font-mono">
                Selecione o canal físico, escolha o formato e configure limiares em tempo real
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-[3px] text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
          >
            <X size={18} />
          </button>
        </div>

        {/* Modal Body */}
        <div className="flex-1 overflow-y-auto custom-scrollbar p-5 grid grid-cols-1 lg:grid-cols-12 gap-5">
          {/* Left Form (7 cols) */}
          <form onSubmit={handleSubmit} className="lg:col-span-7 flex flex-col gap-4">
            {/* Presets Bar */}
            <div>
              <label className="text-[10px] font-mono uppercase tracking-widest text-slate-400 font-bold block mb-1.5">
                Modelos Rápidos Pré-Configurados
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5">
                <button
                  type="button"
                  onClick={() => handleApplyPreset('integrity')}
                  className="px-2 py-1.5 rounded-[3px] bg-slate-900 hover:bg-cyan-950/60 border border-slate-800 hover:border-cyan-600 text-[10px] font-mono text-slate-300 transition-all text-left"
                >
                  Integridade da Rede
                </button>
                <button
                  type="button"
                  onClick={() => handleApplyPreset('flow')}
                  className="px-2 py-1.5 rounded-[3px] bg-slate-900 hover:bg-purple-950/60 border border-slate-800 hover:border-purple-600 text-[10px] font-mono text-slate-300 transition-all text-left"
                >
                  Indicador de Vazão
                </button>
                <button
                  type="button"
                  onClick={() => handleApplyPreset('vibration')}
                  className="px-2 py-1.5 rounded-[3px] bg-slate-900 hover:bg-pink-950/60 border border-slate-800 hover:border-pink-600 text-[10px] font-mono text-slate-300 transition-all text-left"
                >
                  〰️ Pulso Harmônico
                </button>
                <button
                  type="button"
                  onClick={() => handleApplyPreset('thermal')}
                  className="px-2 py-1.5 rounded-[3px] bg-slate-900 hover:bg-rose-950/60 border border-slate-800 hover:border-rose-600 text-[10px] font-mono text-slate-300 transition-all text-left"
                >
                  🔥 Degraus Térmicos
                </button>
              </div>
            </div>

            {/* 1. Escolher Canal de Telemetria */}
            <div>
              <label className="text-[10px] font-mono uppercase tracking-widest text-slate-400 font-bold block mb-1.5">
                1. Canal de Dados Físicos / Variável
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {AVAILABLE_CHANNELS.map((ch) => {
                  const isSelected = selectedChannelKey === ch.key;
                  return (
                    <div
                      key={ch.key}
                      onClick={() => handleChannelSelect(ch)}
                      className={clsx(
                        "flex items-center justify-between p-2 rounded-[3px] border cursor-pointer select-none transition-all",
                        isSelected
                          ? "bg-blue-950/70 border-blue-500 ring-1 ring-blue-500/50"
                          : "bg-slate-950/80 border-slate-800 hover:border-slate-700"
                      )}
                    >
                      <div className="min-w-0">
                        <div className="font-mono text-xs font-bold text-white truncate">{ch.label}</div>
                        <div className="text-[9px] font-mono text-slate-400">
                          {ch.defaultSubsystem} • Unidade: <span className="text-cyan-300 font-bold">{ch.unit}</span>
                        </div>
                      </div>
                      <div
                        className="w-3 h-3 rounded-full shrink-0 ml-2"
                        style={{ backgroundColor: ch.defaultColor }}
                      />
                    </div>
                  );
                })}
              </div>
            </div>

            {/* 2. Escolher Formato Visual do Gráfico */}
            <div>
              <label className="text-[10px] font-mono uppercase tracking-widest text-slate-400 font-bold block mb-1.5">
                2. Formato de Apresentação / Visualização
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {CHART_TYPES.map((fmt) => {
                  const Icon = fmt.icon;
                  const isSelected = selectedType === fmt.type;
                  return (
                    <div
                      key={fmt.type}
                      onClick={() => setSelectedType(fmt.type)}
                      className={clsx(
                        "flex items-start gap-2.5 p-2 rounded-[3px] border cursor-pointer select-none transition-all",
                        isSelected
                          ? "bg-cyan-950/70 border-cyan-500 ring-1 ring-cyan-500/50"
                          : "bg-slate-950/80 border-slate-800 hover:border-slate-700"
                      )}
                    >
                      <div className={clsx("p-1.5 rounded-[3px] shrink-0", isSelected ? "bg-cyan-900 text-cyan-200" : "bg-slate-900 text-slate-400")}>
                        <Icon size={14} />
                      </div>
                      <div className="min-w-0">
                        <div className="font-mono text-xs font-bold text-slate-200">{fmt.label}</div>
                        <div className="text-[9px] text-slate-400 leading-tight mt-0.5">{fmt.desc}</div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* 3. Título e Subsistema */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="text-[10px] font-mono uppercase tracking-widest text-slate-400 font-bold block mb-1">
                  Título do Gráfico
                </label>
                <input
                  type="text"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className="w-full px-3 py-1.5 rounded-[3px] bg-slate-950 border border-slate-700 text-white font-mono text-xs focus:border-blue-500 focus:outline-none"
                  placeholder="Nome do gráfico..."
                  required
                />
              </div>

              <div>
                <label className="text-[10px] font-mono uppercase tracking-widest text-slate-400 font-bold block mb-1">
                  Subsistema Responsável
                </label>
                <select
                  value={subsystem}
                  onChange={(e) => setSubsystem(e.target.value as SubsystemType)}
                  className="w-full px-3 py-1.5 rounded-[3px] bg-slate-950 border border-slate-700 text-white font-mono text-xs focus:border-blue-500 focus:outline-none"
                >
                  <option value="Estação">Estação</option>
                  <option value="Hidráulica">Hidráulica</option>
                  <option value="Energia">Energia</option>
                  <option value="Térmico">Térmico</option>
                  <option value="Estrutural">Estrutural</option>
                  <option value="Monitoramento">Monitoramento</option>
                </select>
              </div>
            </div>

            {/* 4. Limiares de Alerta */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 p-3 rounded-[3px] bg-slate-950/70 border border-slate-800">
              <div>
                <label className="text-[10px] font-mono uppercase tracking-widest text-amber-400 font-bold block mb-1">
                  Limiar de Alerta (Warning)
                </label>
                <input
                  type="number"
                  step="any"
                  value={warningThreshold}
                  onChange={(e) => setWarningThreshold(Number(e.target.value))}
                  className="w-full px-3 py-1.5 rounded-[3px] bg-slate-900 border border-amber-800 text-amber-300 font-mono text-xs focus:outline-none"
                />
              </div>

              <div>
                <label className="text-[10px] font-mono uppercase tracking-widest text-rose-400 font-bold block mb-1">
                  Limiar Crítico (Critical)
                </label>
                <input
                  type="number"
                  step="any"
                  value={criticalThreshold}
                  onChange={(e) => setCriticalThreshold(Number(e.target.value))}
                  className="w-full px-3 py-1.5 rounded-[3px] bg-slate-900 border border-rose-800 text-rose-300 font-mono text-xs focus:outline-none"
                />
              </div>
            </div>

            {/* Actions */}
            <div className="flex items-center justify-end gap-3 pt-2">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 rounded-[3px] bg-slate-800 hover:bg-slate-700 text-slate-300 font-mono text-xs transition-colors"
              >
                Cancelar
              </button>
              <button
                type="submit"
                className="flex items-center gap-2 px-5 py-2 rounded-[3px] bg-blue-600 hover:bg-blue-500 text-white font-mono text-xs font-bold transition-all shadow-[0_0_15px_rgba(37,99,235,0.4)]"
              >
                <CheckCircle2 size={14} />
                <span>Adicionar ao Painel</span>
              </button>
            </div>
          </form>

          {/* Right Live Preview (5 cols) */}
          <div className="lg:col-span-5 flex flex-col bg-[#020712] border border-slate-800 rounded-[3px] p-3.5">
            <div className="flex items-center justify-between pb-2 mb-2 border-b border-slate-800">
              <span className="font-mono text-xs font-bold text-slate-300 flex items-center gap-1.5">
                <Eye size={13} className="text-cyan-400" />
                <span>PRÉ-VISUALIZAÇÃO AO VIVO</span>
              </span>
              <span className="text-[9px] font-mono px-2 py-0.5 rounded-[3px] bg-slate-900 text-emerald-400 font-bold border border-emerald-900">
                SINAL ATIVO
              </span>
            </div>

            <p className="text-[10px] font-mono text-slate-500 mb-2">
              Renderização em tempo real conforme dados atuais do ativo:
            </p>

            <div className="flex-1 flex flex-col justify-center">
              <CustomChartWidget
                chart={previewChart}
                data={liveData}
                onRemove={() => {}}
                className="border-blue-900/60"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
