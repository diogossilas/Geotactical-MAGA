import { useState, useEffect, useRef, useMemo, useCallback } from 'react';
import { Asset } from '../types';
import {
  OperationalState,
  SensorSeverity,
  TelemetryDataPoint,
  StateSegment,
  SensorNode,
  StatMetric
} from '../types/telemetry';
import { clamp, safeDivide } from '../utils/security';

const BUFFER_SIZE = 35;

// Configuração dos 12 nós de sensores de estação de monitoramento ambiental/geológica
const INITIAL_SENSORS_CONFIG: Omit<SensorNode, 'currentValue' | 'status' | 'history' | 'historyValues'>[] = [
  {
    id: 'SEN-COR-01',
    name: 'Temperatura de Processo',
    code: 'EST_01',
    subsystem: 'Estação',
    unit: '°C',
    warningThreshold: 88,
    criticalThreshold: 98,
    synopticPos: { x: 50, y: 50, label: 'Unidade Central', side: 'top' }
  },
  {
    id: 'SEN-COR-02',
    name: 'Vazão / Carga Operacional',
    code: 'EST_02',
    subsystem: 'Estação',
    unit: '%',
    warningThreshold: 85,
    criticalThreshold: 95,
    synopticPos: { x: 44, y: 50, label: 'Coletor Principal', side: 'left' }
  },
  {
    id: 'SEN-HYD-01',
    name: 'Pressão Hidráulica Linha A',
    code: 'HYD_01',
    subsystem: 'Hidráulica',
    unit: 'bar',
    warningThreshold: 180,
    criticalThreshold: 210,
    synopticPos: { x: 26, y: 62, label: 'Bombeamento A', side: 'bottom' }
  },
  {
    id: 'SEN-HYD-02',
    name: 'Válvula Reguladora Linha B',
    code: 'HYD_02',
    subsystem: 'Hidráulica',
    unit: 'bar',
    warningThreshold: 175,
    criticalThreshold: 205,
    synopticPos: { x: 74, y: 62, label: 'Válvula de Fluxo', side: 'bottom' }
  },
  {
    id: 'SEN-PWR-01',
    name: 'Barramento Elétrico 400V',
    code: 'PWR_01',
    subsystem: 'Energia',
    unit: 'V',
    warningThreshold: 375,
    criticalThreshold: 355,
    synopticPos: { x: 50, y: 35, label: 'Quadro Geral', side: 'top' }
  },
  {
    id: 'SEN-PWR-02',
    name: 'Inversor / Nobreak Auxiliar',
    code: 'PWR_02',
    subsystem: 'Energia',
    unit: 'A',
    warningThreshold: 220,
    criticalThreshold: 260,
    synopticPos: { x: 62, y: 38, label: 'Inversor Auxiliar', side: 'right' }
  },
  {
    id: 'SEN-THM-01',
    name: 'Trocador Térmico Primário',
    code: 'THM_01',
    subsystem: 'Térmico',
    unit: '°C',
    warningThreshold: 75,
    criticalThreshold: 90,
    synopticPos: { x: 32, y: 38, label: 'Dissipador', side: 'left' }
  },
  {
    id: 'SEN-THM-02',
    name: 'Exaustão de Resfriamento',
    code: 'THM_02',
    subsystem: 'Térmico',
    unit: '°C',
    warningThreshold: 380,
    criticalThreshold: 450,
    synopticPos: { x: 18, y: 50, label: 'Saída Térmica', side: 'left' }
  },
  {
    id: 'SEN-VIB-01',
    name: 'Sismógrafo / Eixo Principal',
    code: 'VIB_01',
    subsystem: 'Estrutural',
    unit: 'G',
    warningThreshold: 3.2,
    criticalThreshold: 4.8,
    synopticPos: { x: 50, y: 68, label: 'Base Estrutural', side: 'bottom' }
  },
  {
    id: 'SEN-VIB-02',
    name: 'Acelerômetro de Fundação',
    code: 'VIB_02',
    subsystem: 'Estrutural',
    unit: 'G',
    warningThreshold: 3.0,
    criticalThreshold: 4.5,
    synopticPos: { x: 58, y: 56, label: 'Torre de Apoio', side: 'right' }
  },
  {
    id: 'SEN-AVN-01',
    name: 'Enlace de Telemetria RF',
    code: 'MON_01',
    subsystem: 'Monitoramento',
    unit: 'dB',
    warningThreshold: 92,
    criticalThreshold: 98,
    synopticPos: { x: 82, y: 50, label: 'Antena Externa', side: 'right' }
  },
  {
    id: 'SEN-AVN-02',
    name: 'Pressão Atmosférica Local',
    code: 'MON_02',
    subsystem: 'Monitoramento',
    unit: 'kPa',
    warningThreshold: 94,
    criticalThreshold: 88,
    synopticPos: { x: 50, y: 22, label: 'Estação Superfície', side: 'top' }
  }
];

function formatTime(d: Date): string {
  const h = String(d.getHours()).padStart(2, '0');
  const m = String(d.getMinutes()).padStart(2, '0');
  const s = String(d.getSeconds()).padStart(2, '0');
  return `${h}:${m}:${s}`;
}

function createDataPoint(date: Date, index: number, state: OperationalState = 'OK'): TelemetryDataPoint {
  const jitter = (Math.random() - 0.5) * 1.2;
  const wave = Math.sin(index * 0.25) * 2;

  let coreTemp = 80.0 + wave * 0.8 + jitter;
  let pressure = 148.0 + wave * 2.5 + jitter * 2;
  let voltage = 398.0 + jitter * 1.5;
  let vibration = 1.35 + Math.abs(jitter * 0.4);
  let flowRate = 72.0 + wave * 2;
  let systemIntegrity = 98.5 + jitter * 0.5;

  switch (state) {
    case 'ALERTA':
      coreTemp = 93.4 + wave * 2.2 + Math.abs(jitter * 2);
      pressure = 188.0 + wave * 4.0;
      vibration = 3.6 + Math.abs(jitter * 0.8);
      break;
    case 'FALHA DE REDE':
      voltage = 348.0 - Math.abs(jitter * 8);
      systemIntegrity = 64.0 - Math.abs(jitter * 5);
      vibration = 2.4 + Math.abs(jitter * 1.2);
      break;
    case 'CARGA ALTA':
      pressure = 179.0 + wave * 3.5;
      flowRate = 94.0 + Math.abs(jitter * 3);
      coreTemp = 86.8 + wave * 1.2;
      vibration = 3.2 + Math.abs(jitter * 0.6);
      break;
    case 'RECUPERAÇÃO':
      coreTemp = 84.5 - wave * 0.5;
      pressure = 158.0 - wave * 1.5;
      voltage = 388.0 + jitter * 2;
      vibration = 1.8 + Math.abs(jitter * 0.3);
      break;
    case 'OK':
    default:
      break;
  }

  return {
    timeLabel: formatTime(date),
    timeSec: Math.floor(date.getTime() / 1000),
    state,
    stateLabel: getStateLabel(state),
    coreTemp: Number(coreTemp.toFixed(1)),
    pressure: Number(pressure.toFixed(1)),
    voltage: Number(voltage.toFixed(1)),
    vibration: Number(vibration.toFixed(2)),
    flowRate: Number(flowRate.toFixed(1)),
    systemIntegrity: Number(Math.min(100, Math.max(0, systemIntegrity)).toFixed(1))
  };
}

function createInitialHistory(): TelemetryDataPoint[] {
  const now = new Date();
  const history: TelemetryDataPoint[] = [];
  for (let i = BUFFER_SIZE; i >= 0; i--) {
    const pastDate = new Date(now.getTime() - i * 1000);
    let state: OperationalState = 'OK';
    if (i >= 22 && i <= 28) {
      state = 'CARGA ALTA';
    } else if (i >= 12 && i <= 16) {
      state = 'ALERTA';
    }
    history.push(createDataPoint(pastDate, i, state));
  }
  return history;
}

function createInitialSensors(history: TelemetryDataPoint[]): SensorNode[] {
  return INITIAL_SENSORS_CONFIG.map((cfg) => {
    const historyStatus: SensorSeverity[] = [];
    const historyValues: number[] = [];

    for (let i = 0; i < 20; i++) {
      const pastPoint = history[history.length - 20 + i] || history[0];
      const val = deriveSensorValue(cfg, pastPoint);
      const sev = evaluateSeverity(cfg, val);
      historyStatus.push(sev);
      historyValues.push(val);
    }

    const currVal = historyValues[historyValues.length - 1] ?? 50;
    const currSev = historyStatus[historyStatus.length - 1] ?? 'NOMINAL';

    return {
      ...cfg,
      currentValue: currVal,
      status: currSev,
      history: historyStatus,
      historyValues
    };
  });
}

export function useLiveTelemetry(selectedAsset: Asset | null) {
  const [isStreaming, setIsStreaming] = useState<boolean>(true);
  const [sampleRateMsState, setSampleRateMsRaw] = useState<number>(1000);
  const [injectedAnomaly, setInjectedAnomaly] = useState<OperationalState | null>(null);
  const [selectedSensorId, setSelectedSensorId] = useState<string | null>(null);

  const setSampleRateMs = useCallback((rate: number) => {
    setSampleRateMsRaw(clamp(rate, 200, 10000, 1000));
  }, []);

  const sampleRateMs = clamp(sampleRateMsState, 200, 10000, 1000);

  const [telemetryHistory, setTelemetryHistory] = useState<TelemetryDataPoint[]>(createInitialHistory);
  const [sensors, setSensors] = useState<SensorNode[]>(() => {
    const initialHist = createInitialHistory();
    return createInitialSensors(initialHist);
  });
  const timeCounterRef = useRef<number>(BUFFER_SIZE);

  const initHistory = useCallback(() => {
    const freshHistory = createInitialHistory();
    const freshSensors = createInitialSensors(freshHistory);
    setTelemetryHistory(freshHistory);
    setSensors(freshSensors);
    timeCounterRef.current = BUFFER_SIZE;
  }, []);

  useEffect(() => {
    initHistory();
  }, [selectedAsset?.id, initHistory]);

  function generateDataPoint(date: Date, index: number, forcedState?: OperationalState): TelemetryDataPoint {
    const state: OperationalState = forcedState || (injectedAnomaly ?? 'OK');
    return createDataPoint(date, index, state);
  }

  useEffect(() => {
    if (!isStreaming) return;

    const interval = setInterval(() => {
      const now = new Date();
      timeCounterRef.current += 1;
      const count = timeCounterRef.current;

      const nextPoint = generateDataPoint(now, count);

      setTelemetryHistory((prev) => [...prev.slice(1), nextPoint]);

      setSensors((prevSensors) =>
        prevSensors.map((sensor) => {
          const nextVal = deriveSensorValue(sensor, nextPoint);
          const nextSev = evaluateSeverity(sensor, nextVal);

          return {
            ...sensor,
            currentValue: nextVal,
            status: nextSev,
            history: [...sensor.history.slice(1), nextSev],
            historyValues: [...sensor.historyValues.slice(1), nextVal]
          };
        })
      );
    }, sampleRateMs);

    return () => clearInterval(interval);
  }, [isStreaming, sampleRateMs, injectedAnomaly]);

  const statMetrics = useMemo<StatMetric[]>(() => {
    if (telemetryHistory.length === 0) return [];
    const latest = telemetryHistory[telemetryHistory.length - 1];
    const prev = telemetryHistory[telemetryHistory.length - 6] || telemetryHistory[0];

    const getSpark = (key: keyof TelemetryDataPoint) =>
      telemetryHistory.map((p) => p[key] as number);

    const calcDelta = (curr: number, past: number) => {
      const raw = safeDivide(curr - past, past, 0);
      return Number((raw * 100).toFixed(1));
    };

    const tempDelta = calcDelta(latest.coreTemp, prev.coreTemp);
    const tempStatus =
      latest.coreTemp >= 95 ? 'CRITICAL' : latest.coreTemp >= 88 ? 'WARNING' : 'NOMINAL';

    const pressDelta = calcDelta(latest.pressure, prev.pressure);
    const pressStatus =
      latest.pressure >= 200 ? 'CRITICAL' : latest.pressure >= 180 ? 'WARNING' : 'NOMINAL';

    const voltDelta = calcDelta(latest.voltage, prev.voltage);
    const voltStatus =
      latest.voltage < 360 ? 'CRITICAL' : latest.voltage < 375 ? 'WARNING' : 'NOMINAL';

    const vibDelta = calcDelta(latest.vibration, prev.vibration);
    const vibStatus =
      latest.vibration >= 4.5 ? 'CRITICAL' : latest.vibration >= 3.0 ? 'WARNING' : 'NOMINAL';

    const tempSpark = getSpark('coreTemp');
    const pressSpark = getSpark('pressure');
    const voltSpark = getSpark('voltage');
    const vibSpark = getSpark('vibration');

    return [
      {
        id: 'coreTemp',
        title: 'Temperatura de Processo',
        subsystem: 'Unidade Central',
        currentValue: latest.coreTemp,
        unit: '°C',
        prevValue: prev.coreTemp,
        deltaPercent: tempDelta,
        isPositiveDelta: tempDelta >= 0,
        status: tempStatus,
        statusColor:
          tempStatus === 'CRITICAL'
            ? 'text-rose-400'
            : tempStatus === 'WARNING'
            ? 'text-amber-400'
            : 'text-emerald-400',
        sparkline: tempSpark,
        min: Math.min(...tempSpark),
        max: Math.max(...tempSpark),
        normalRange: [70, 85],
        warningThreshold: 88,
        criticalThreshold: 95
      },
      {
        id: 'pressure',
        title: 'Pressão Hidráulica',
        subsystem: 'Linhas A / B',
        currentValue: latest.pressure,
        unit: 'bar',
        prevValue: prev.pressure,
        deltaPercent: pressDelta,
        isPositiveDelta: pressDelta >= 0,
        status: pressStatus,
        statusColor:
          pressStatus === 'CRITICAL'
            ? 'text-rose-400'
            : pressStatus === 'WARNING'
            ? 'text-amber-400'
            : 'text-blue-400',
        sparkline: pressSpark,
        min: Math.min(...pressSpark),
        max: Math.max(...pressSpark),
        normalRange: [120, 160],
        warningThreshold: 180,
        criticalThreshold: 200
      },
      {
        id: 'voltage',
        title: 'Tensão de Barramento 400V',
        subsystem: 'Rede Elétrica Principal',
        currentValue: latest.voltage,
        unit: 'V',
        prevValue: prev.voltage,
        deltaPercent: voltDelta,
        isPositiveDelta: voltDelta >= 0,
        status: voltStatus,
        statusColor:
          voltStatus === 'CRITICAL'
            ? 'text-rose-400'
            : voltStatus === 'WARNING'
            ? 'text-amber-400'
            : 'text-cyan-400',
        sparkline: voltSpark,
        min: Math.min(...voltSpark),
        max: Math.max(...voltSpark),
        normalRange: [380, 410],
        warningThreshold: 375,
        criticalThreshold: 360
      },
      {
        id: 'vibration',
        title: 'Vibração Estrutural',
        subsystem: 'Base & Fundação',
        currentValue: latest.vibration,
        unit: 'G',
        prevValue: prev.vibration,
        deltaPercent: vibDelta,
        isPositiveDelta: vibDelta >= 0,
        status: vibStatus,
        statusColor:
          vibStatus === 'CRITICAL'
            ? 'text-rose-400'
            : vibStatus === 'WARNING'
            ? 'text-amber-400'
            : 'text-purple-400',
        sparkline: vibSpark,
        min: Math.min(...vibSpark),
        max: Math.max(...vibSpark),
        normalRange: [0.8, 2.2],
        warningThreshold: 3.0,
        criticalThreshold: 4.5
      }
    ];
  }, [telemetryHistory]);

  const stateSegments = useMemo<StateSegment[]>(() => {
    if (telemetryHistory.length === 0) return [];

    const segments: StateSegment[] = [];
    let currentSegment: Partial<StateSegment> | null = null;
    let countInSegment = 0;

    telemetryHistory.forEach((point, idx) => {
      if (!currentSegment || currentSegment.state !== point.state) {
        if (currentSegment) {
          currentSegment.durationSec = countInSegment;
          currentSegment.percentage = (countInSegment / telemetryHistory.length) * 100;
          segments.push(currentSegment as StateSegment);
        }

        const styling = getStateStyles(point.state);
        currentSegment = {
          id: `seg-${idx}-${point.state}`,
          state: point.state,
          startTime: point.timeLabel,
          endTime: point.timeLabel,
          description: getStateDescription(point.state),
          color: styling.color,
          bgClass: styling.bgClass,
          textClass: styling.textClass,
          borderClass: styling.borderClass
        };
        countInSegment = 1;
      } else {
        currentSegment.endTime = point.timeLabel;
        countInSegment += 1;
      }
    });

    if (currentSegment) {
      currentSegment.durationSec = countInSegment;
      currentSegment.percentage = (countInSegment / telemetryHistory.length) * 100;
      segments.push(currentSegment as StateSegment);
    }

    return segments;
  }, [telemetryHistory]);

  const sensorStats = useMemo(() => {
    let nominal = 0;
    let warning = 0;
    let critical = 0;
    let offline = 0;

    sensors.forEach((s) => {
      if (s.status === 'CRITICAL') critical++;
      else if (s.status === 'WARNING') warning++;
      else if (s.status === 'NOMINAL') nominal++;
      else offline++;
    });

    return { nominal, warning, critical, offline, total: sensors.length };
  }, [sensors]);

  const resetStream = useCallback(() => {
    setInjectedAnomaly(null);
    initHistory();
  }, [initHistory]);

  return {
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
    sensorStats,
    resetStream
  };
}

function getStateLabel(state: OperationalState): string {
  switch (state) {
    case 'OK':
      return 'Operação Nominal';
    case 'ALERTA':
      return 'Alerta Térmico';
    case 'FALHA DE REDE':
      return 'Falha de Rede';
    case 'CARGA ALTA':
      return 'Carga Elevada';
    case 'RECUPERAÇÃO':
      return 'Recuperação';
  }
}

function getStateDescription(state: OperationalState): string {
  switch (state) {
    case 'OK':
      return 'Parâmetros normais de fluxo e temperatura sem desvios.';
    case 'ALERTA':
      return 'Temperatura operacional acima de 88°C com elevação de pressão.';
    case 'FALHA DE REDE':
      return 'Queda crítica no barramento elétrico principal de 400V.';
    case 'CARGA ALTA':
      return 'Pressão hidráulica em ~180 bar e vazão operacional elevada.';
    case 'RECUPERAÇÃO':
      return 'Restauração de redundâncias e estabilização das leituras.';
  }
}

function getStateStyles(state: OperationalState) {
  switch (state) {
    case 'OK':
      return {
        color: '#10b981',
        bgClass: 'bg-emerald-950/70',
        textClass: 'text-emerald-300',
        borderClass: 'border-emerald-700/80'
      };
    case 'ALERTA':
      return {
        color: '#f59e0b',
        bgClass: 'bg-amber-950/80',
        textClass: 'text-amber-300',
        borderClass: 'border-amber-600/90'
      };
    case 'FALHA DE REDE':
      return {
        color: '#ef4444',
        bgClass: 'bg-rose-950/90',
        textClass: 'text-rose-300',
        borderClass: 'border-rose-600'
      };
    case 'CARGA ALTA':
      return {
        color: '#38bdf8',
        bgClass: 'bg-cyan-950/80',
        textClass: 'text-cyan-300',
        borderClass: 'border-cyan-600'
      };
    case 'RECUPERAÇÃO':
      return {
        color: '#c084fc',
        bgClass: 'bg-purple-950/80',
        textClass: 'text-purple-300',
        borderClass: 'border-purple-600'
      };
  }
}

function deriveSensorValue(cfg: Pick<SensorNode, 'subsystem' | 'id'>, point: TelemetryDataPoint): number {
  const noise = (Math.random() - 0.5) * 0.8;
  switch (cfg.id) {
    case 'SEN-COR-01':
      return point.coreTemp;
    case 'SEN-COR-02':
      return Number((point.flowRate + noise).toFixed(1));
    case 'SEN-HYD-01':
      return point.pressure;
    case 'SEN-HYD-02':
      return Number((point.pressure * 0.96 + noise * 1.5).toFixed(1));
    case 'SEN-PWR-01':
      return point.voltage;
    case 'SEN-PWR-02':
      return Number((180 + point.pressure * 0.25 + noise * 3).toFixed(1));
    case 'SEN-THM-01':
      return Number((point.coreTemp * 0.76 + noise).toFixed(1));
    case 'SEN-THM-02':
      return Number((point.coreTemp * 3.8 + noise * 5).toFixed(1));
    case 'SEN-VIB-01':
      return point.vibration;
    case 'SEN-VIB-02':
      return Number((point.vibration * 0.85 + Math.abs(noise * 0.2)).toFixed(2));
    case 'SEN-AVN-01':
      return Number((94.2 + (point.state === 'CARGA ALTA' ? 4 : 0) + noise).toFixed(1));
    case 'SEN-AVN-02':
      return Number((101.3 - (point.state === 'FALHA DE REDE' ? 8 : 0) + noise * 0.3).toFixed(1));
    default:
      return Number((50 + noise * 5).toFixed(1));
  }
}

function evaluateSeverity(cfg: Pick<SensorNode, 'id' | 'warningThreshold' | 'criticalThreshold'>, val: number): SensorSeverity {
  if (cfg.id === 'SEN-PWR-01' || cfg.id === 'SEN-AVN-02') {
    if (val <= cfg.criticalThreshold) return 'CRITICAL';
    if (val <= cfg.warningThreshold) return 'WARNING';
    return 'NOMINAL';
  }

  if (val >= cfg.criticalThreshold) return 'CRITICAL';
  if (val >= cfg.warningThreshold) return 'WARNING';
  return 'NOMINAL';
}
