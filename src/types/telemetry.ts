export type OperationalState =
  | 'OK'
  | 'ALERTA'
  | 'FALHA DE REDE'
  | 'CARGA ALTA'
  | 'RECUPERAÇÃO';

export type SensorSeverity = 'NOMINAL' | 'WARNING' | 'CRITICAL' | 'OFFLINE';

export type SubsystemType =
  | 'Estação'
  | 'Hidráulica'
  | 'Energia'
  | 'Térmico'
  | 'Estrutural'
  | 'Monitoramento';

export interface TelemetryDataPoint {
  timeLabel: string;
  timeSec: number;
  state: OperationalState;
  stateLabel: string;
  coreTemp: number;        // °C
  pressure: number;        // bar
  voltage: number;         // V
  vibration: number;       // G
  flowRate: number;        // % (Vazão / Carga operacional)
  systemIntegrity: number; // % (Integridade da rede/estação)
}

export interface StateSegment {
  id: string;
  state: OperationalState;
  startTime: string;
  endTime: string;
  durationSec: number;
  percentage: number;
  color: string;
  bgClass: string;
  textClass: string;
  borderClass: string;
  description: string;
}

export interface SensorNode {
  id: string;
  name: string;
  code: string;
  subsystem: SubsystemType;
  unit: string;
  currentValue: number;
  status: SensorSeverity;
  history: SensorSeverity[];
  historyValues: number[];
  warningThreshold: number;
  criticalThreshold: number;
  synopticPos: { x: number; y: number; label: string; side?: 'left' | 'right' | 'top' | 'bottom' };
}

export interface StatMetric {
  id: string;
  title: string;
  subsystem: string;
  currentValue: number;
  unit: string;
  prevValue: number;
  deltaPercent: number;
  isPositiveDelta: boolean;
  status: 'NOMINAL' | 'WARNING' | 'CRITICAL';
  statusColor: string;
  sparkline: number[];
  min: number;
  max: number;
  normalRange: [number, number];
  warningThreshold: number;
  criticalThreshold: number;
}

export type CustomChartType =
  | 'AREA_GRADIENT'
  | 'BAR_FREQUENCY'
  | 'GAUGE_RADIAL'
  | 'STEP_LINE'
  | 'METRIC_CARD';

export type TelemetryChannelKey =
  | 'coreTemp'
  | 'pressure'
  | 'voltage'
  | 'vibration'
  | 'flowRate'
  | 'systemIntegrity';

export interface CustomTelemetryChart {
  id: string;
  title: string;
  subsystem: SubsystemType;
  type: CustomChartType;
  channelKey: TelemetryChannelKey;
  unit: string;
  color: string;
  warningThreshold: number;
  criticalThreshold: number;
  minDomain?: number;
  maxDomain?: number;
  description?: string;
  createdAt: number;
}
