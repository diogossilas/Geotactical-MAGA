import React from 'react';
import { Asset, CountryScope, MapInspectionSelection } from '../../types';
import { formatCoordinates } from '../../utils/formatters';

interface MapHUDProps {
  selectedAsset?: Asset | null;
  inspection?: MapInspectionSelection | null;
  countryScope: CountryScope;
  zoom?: number;
}

export function MapHUD({ selectedAsset, inspection, countryScope, zoom = 1 }: MapHUDProps) {
  let targetLabel = '';
  if (inspection?.kind === 'STATE') {
    targetLabel = `${inspection.state.countryCode} · ${inspection.state.name} (${inspection.state.sigla})`;
  } else if (inspection?.kind === 'CORRIDOR') {
    targetLabel = `${inspection.corridor.shortCode}: ${inspection.corridor.name.split('(')[0].trim()}`;
  } else if (inspection?.kind === 'NODE') {
    targetLabel = `NÓ: ${inspection.node.name}`;
  } else if (selectedAsset) {
    targetLabel = `${selectedAsset.countryCode} · ${selectedAsset.name.split('(')[0].trim()} (${formatCoordinates(selectedAsset.coordinates)})`;
  }

  const scopeBadge =
    countryScope === 'BOTH'
      ? 'MUNDO · BR (27) + EUA (51)'
      : countryScope === 'BR'
      ? 'MUNDO · FOCO BRASIL (27 UF)'
      : 'MUNDO · FOCO EUA (50+DC)';

  return (
    <>
      <div className="absolute top-3 right-3 text-right pointer-events-none bg-[#050c17]/90 border border-[#d4af6a]/30 px-2.5 py-1.5 rounded-[3px] backdrop-blur-sm flex flex-col gap-0.5 z-20 max-w-[270px]">
        <div className="flex items-center justify-end gap-1.5">
          <span className="font-mono text-[10px] text-[#f3deb3] font-semibold tracking-widest">
            {scopeBadge}
          </span>
        </div>
        <div className="font-mono text-[9px] text-slate-400 tracking-wider tabular-nums">
          WGS-84 · ZOOM: <span className="text-[#d4af6a] font-bold">{zoom.toFixed(1)}x</span>
        </div>
        {targetLabel && (
          <div className="font-mono text-[9px] text-amber-200/95 tracking-wider truncate">
            {targetLabel}
          </div>
        )}
      </div>

      <div className="absolute bottom-3 right-3 pointer-events-none flex flex-col items-end gap-1 z-20 sm:hidden">
        <div className="w-4 h-[1px] bg-blue-500/40"></div>
        <div className="w-8 h-[2px] bg-blue-500/70"></div>
        <span className="font-mono text-[8px] text-slate-500 tracking-widest uppercase">
          EQUIRECTANGULAR WGS-84
        </span>
      </div>
    </>
  );
}
