import React, { useState } from 'react';
import { Asset, ActivePage } from '../../types';
import { TelemetryCharts } from '../TelemetryCharts';
import {
  Activity,
  Globe2,
  Sliders,
  ChevronRight,
  Database,
  Radio,
  CheckCircle2,
  AlertTriangle,
  Zap,
  RotateCcw,
  Target
} from 'lucide-react';
import { formatCoordinates } from '../../utils/formatters';

interface TelemetryViewProps {
  allAssets: Asset[];
  selectedAsset: Asset | null;
  onSelectAsset: (asset: Asset) => void;
  onNavigatePage: (page: ActivePage) => void;
}

export function TelemetryView({
  allAssets,
  selectedAsset,
  onSelectAsset,
  onNavigatePage
}: TelemetryViewProps) {
  return (
    <div className="w-full flex flex-col gap-4 font-mono text-slate-200">
      {/* Telemetry Header Bar */}
      <div className="bg-[#040e1b] border border-slate-800 rounded-[3px] p-4 shadow-xl flex flex-col md:flex-row items-start md:items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="p-2 rounded-[3px] bg-blue-950/80 border border-blue-500/50 text-cyan-400 shadow-[0_0_12px_rgba(6,182,212,0.25)]">
            <Activity size={22} className="animate-pulse" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-base sm:text-lg font-bold text-white uppercase tracking-wider">
                Centro Avançado de Telemetria (5 Formatos)
              </h2>
              <span className="text-[10px] px-1.5 py-0.2 rounded-[3px] bg-cyan-950 text-cyan-300 border border-cyan-800 font-semibold">
                TEMPO-REAL
              </span>
            </div>
            <p className="text-[11px] text-slate-400">
              Multi-Line Time-Series • State Timeline • Stat Cards • Sensor Heatmap • Gêmeo Digital
            </p>
          </div>
        </div>

        {/* Action Buttons & Navigation */}
        <div className="flex items-center gap-2 flex-wrap">
          {selectedAsset && (
            <div className="text-xs bg-slate-950 px-3 py-1.5 rounded-[3px] border border-slate-800 flex items-center gap-2">
              <span className="text-slate-500">Alvo Ativo:</span>
              <span className="font-bold text-white">{selectedAsset.name}</span>
            </div>
          )}

          <button
            type="button"
            onClick={() => onNavigatePage('map')}
            className="px-3 py-1.5 rounded-[3px] bg-blue-600 hover:bg-blue-500 text-white text-xs font-semibold transition-colors flex items-center gap-1.5"
          >
            <Globe2 size={13} />
            <span>Ver no Mapa</span>
          </button>
          <button
            type="button"
            onClick={() => onNavigatePage('details')}
            className="px-3 py-1.5 rounded-[3px] bg-slate-900 hover:bg-slate-800 text-slate-300 hover:text-white border border-slate-700 text-xs font-semibold transition-colors"
          >
            <span>Dossiê</span>
          </button>
        </div>
      </div>

      {/* Full Dedicated Telemetry Charts */}
      <div className="w-full">
        <TelemetryCharts
          assets={allAssets}
          selectedAsset={selectedAsset}
          onSelectAsset={onSelectAsset}
          isExpanded={false}
        />
      </div>
    </div>
  );
}
