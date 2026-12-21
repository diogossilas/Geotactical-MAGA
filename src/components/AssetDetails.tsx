import React, { useState } from 'react';
import { Asset } from '../types';
import {
  Target,
  Thermometer,
  Mountain,
  Ruler,
  Info,
  Map as MapIcon,
  Compass,
  Copy,
  Check,
  Globe2,
  Layers,
  Landmark,
  Languages,
  ShieldCheck
} from 'lucide-react';
import { twMerge } from 'tailwind-merge';
import { clsx } from 'clsx';
import { formatRange, formatCoordinates, getRegionLabel } from '../utils/formatters';
import { copyToClipboardSecure } from '../utils/security';

interface AssetDetailsProps {
  asset: Asset | null;
  className?: string;
  onFocusOnMap?: (coords: [number, number]) => void;
}

interface InfoRowProps {
  icon: React.ComponentType<{ size: number; className?: string }>;
  label: string;
  value: React.ReactNode;
  themeColor: string;
}

function InfoRow({ icon: Icon, label, value, themeColor }: InfoRowProps) {
  return (
    <div className="flex items-start gap-3 py-2.5 border-b border-slate-800/60 last:border-0">
      <div className={twMerge("mt-0.5 p-1 rounded-[3px] bg-slate-900 border border-slate-800 shrink-0", themeColor)}>
        <Icon size={14} />
      </div>
      <div className="flex-1 min-w-0">
        <div className="text-[10px] uppercase tracking-widest text-slate-500 mb-0.5">{label}</div>
        <div className="font-mono text-xs text-slate-200 leading-relaxed break-words">{value}</div>
      </div>
    </div>
  );
}

export function AssetDetails({ asset, className, onFocusOnMap }: AssetDetailsProps) {
  const [copied, setCopied] = useState(false);

  if (!asset) {
    return (
      <div
        className={twMerge(
          "flex flex-col items-center justify-center bg-[#05101a] border border-slate-800 rounded-[3px] p-6 text-center text-slate-500 shadow-lg",
          className
        )}
      >
        <Target size={44} className="mb-3 opacity-20 text-blue-400" />
        <p className="font-mono text-xs uppercase tracking-widest text-slate-400">Nenhum local selecionado</p>
        <p className="text-[11px] mt-1.5 opacity-60 max-w-[240px]">
          Selecione os Estados Unidos, uma jazida mineral ou um recurso hídrico para inspecionar seus dados geográficos.
        </p>
      </div>
    );
  }

  const isMineral = asset.type === 'Mineral';
  const isWater = asset.type === 'Water';
  const isSovereign = asset.type === 'Sovereign';

  let themeColor = 'text-amber-400';
  let borderColor = 'border-amber-500/30';
  let bgColor = 'bg-amber-950/20';

  if (isMineral) {
    themeColor = 'text-red-400';
    borderColor = 'border-red-500/30';
    bgColor = 'bg-red-950/20';
  } else if (isWater) {
    themeColor = 'text-blue-400';
    borderColor = 'border-blue-500/30';
    bgColor = 'bg-blue-950/20';
  }

  const handleCopyCoords = async () => {
    const text = `${asset.coordinates[1].toFixed(4)}, ${asset.coordinates[0].toFixed(4)}`;
    const success = await copyToClipboardSecure(text);
    if (success) {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <div
      className={twMerge(
        "flex flex-col bg-[#05101a] border border-slate-800/90 rounded-[3px] overflow-hidden shadow-lg",
        className
      )}
    >
      {/* Header Info */}
      <div className={twMerge("p-4 border-b flex flex-col gap-3", borderColor, bgColor)}>
        <div className="flex items-start justify-between gap-2">
          <div>
            <div className="flex items-center gap-1.5 mb-1 flex-wrap">
              <span className={twMerge("text-[10px] uppercase tracking-widest font-bold", themeColor)}>
                {asset.strategicDomain}
              </span>
              {asset.status && (
                <span className="text-[9px] font-mono px-1.5 py-0.2 rounded-[3px] bg-slate-900 border border-slate-700 text-slate-300">
                  {asset.status}
                </span>
              )}
            </div>
            <h2 className="text-base font-mono font-bold text-white uppercase leading-tight">
              {asset.name}
            </h2>
            <div className="text-xs text-slate-400 mt-1 flex items-center gap-1.5 flex-wrap">
              <MapIcon size={12} className="text-slate-500" />
              <span>{asset.country}</span>
              <span>•</span>
              <span>{asset.region}</span>
              <span className="text-slate-500">({getRegionLabel(asset.continent)})</span>
            </div>
          </div>
        </div>

        {/* Coordinates Bar & Quick Action */}
        <div className="flex items-center justify-between bg-slate-900/90 p-2 rounded-[3px] border border-slate-800 gap-2">
          <div className="flex items-center gap-2">
            <Globe2 size={13} className="text-slate-400" />
            <span className="font-mono text-xs text-slate-300">
              {formatCoordinates(asset.coordinates)}
            </span>
          </div>

          <div className="flex items-center gap-1">
            <button
              type="button"
              onClick={handleCopyCoords}
              title="Copiar coordenadas"
              className="px-2 py-1 text-[10px] font-mono rounded-[3px] bg-slate-800 hover:bg-slate-700 text-slate-300 border border-slate-700 flex items-center gap-1 transition-colors"
            >
              {copied ? <Check size={11} className="text-emerald-400" /> : <Copy size={11} />}
              <span>{copied ? 'Copiado' : 'Copiar'}</span>
            </button>

            {onFocusOnMap && (
              <button
                type="button"
                onClick={() => onFocusOnMap(asset.coordinates)}
                title="Centralizar no mapa das Américas"
                className="px-2 py-1 text-[10px] font-mono rounded-[3px] bg-blue-900/40 hover:bg-blue-800/60 text-blue-300 border border-blue-700/60 flex items-center gap-1 transition-colors"
              >
                <Target size={11} />
                <span>Focar</span>
              </button>
            )}
          </div>
        </div>

        {/* Elements / Key components */}
        {asset.elements && asset.elements.length > 0 && (
          <div className="flex items-center gap-1.5 flex-wrap pt-0.5">
            <div className="flex items-center gap-1 text-[10px] font-mono text-slate-400">
              <Layers size={12} />
              <span>{isSovereign ? 'Dados & Marcos:' : isMineral ? 'Minerais & Elementos:' : 'Características:'}</span>
            </div>
            {asset.elements.map((elem) => (
              <span
                key={elem}
                className={clsx(
                  "text-[10px] font-mono font-bold px-1.5 py-0.5 rounded-[3px] border",
                  isMineral
                    ? "bg-red-950/60 text-red-300 border-red-800/60"
                    : isWater
                    ? "bg-blue-950/60 text-blue-300 border-blue-800/60"
                    : "bg-amber-950/60 text-amber-300 border-amber-800/60"
                )}
              >
                {elem}
              </span>
            ))}
          </div>
        )}
      </div>

      {/* Structured Geographic Data */}
      <div className="p-4 flex-1 overflow-y-auto custom-scrollbar flex flex-col gap-0.5">
        {asset.capital && (
          <InfoRow
            icon={Landmark}
            label="Capital Federal"
            value={<span className="font-semibold text-white">{asset.capital}</span>}
            themeColor={themeColor}
          />
        )}

        {asset.officialLanguage && (
          <InfoRow
            icon={Languages}
            label="Idioma Oficial"
            value={asset.officialLanguage}
            themeColor={themeColor}
          />
        )}

        {asset.governmentType && (
          <InfoRow
            icon={ShieldCheck}
            label="Sistema de Governo"
            value={asset.governmentType}
            themeColor={themeColor}
          />
        )}

        <InfoRow
          icon={Mountain}
          label="Relevo & Estrutura Geológica"
          value={asset.relief}
          themeColor={themeColor}
        />

        <InfoRow
          icon={Thermometer}
          label="Clima & Precipitação Anual"
          value={
            <div>
              <span>{asset.climate}</span>
              {asset.precipitationRange[1] > 0 && (
                <div className={twMerge("font-semibold mt-0.5", themeColor)}>
                  Precipitação: {formatRange(asset.precipitationRange, 'mm/ano')}
                </div>
              )}
            </div>
          }
          themeColor={themeColor}
        />

        <InfoRow
          icon={Compass}
          label="Faixa Altimétrica"
          value={formatRange(asset.altitudeRange, 'm')}
          themeColor={themeColor}
        />

        <InfoRow
          icon={Ruler}
          label="Dimensões & Extensão"
          value={asset.dimensions}
          themeColor={themeColor}
        />

        <InfoRow
          icon={Info}
          label="Contexto Geográfico & Notas Técnicas"
          value={asset.details}
          themeColor={themeColor}
        />
      </div>
    </div>
  );
}
