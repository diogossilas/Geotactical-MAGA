import React, { useState, useRef, useEffect } from 'react';
import {
  Asset,
  ActivePage,
  CountryScope,
  MapInspectionSelection,
  CorridorCategory
} from '../../types';
import { formatCoordinates, formatRange } from '../../utils/formatters';
import {
  Target,
  Activity,
  Compass,
  Radio,
  ChevronRight,
  ChevronDown,
  MapPin,
  Scale,
  TrainFront,
  Waves,
  Ship,
  GitFork,
  ExternalLink
} from 'lucide-react';
import { clsx } from 'clsx';

export type MapFocusRegion =
  | 'world'
  | 'americas_both'
  | 'americas_full'
  | 'usa_contiguous'
  | 'us_canada_scifi'
  | 'brazil'
  | 'br_sa_scifi'
  | 'bioceanic_south_america'
  | 'rivers_n_to_s'
  | 'santos_atlantic'
  | 'amazon_mexico_pacific'
  | 'pacific'
  | 'atlantic_gulf'
  | 'europe_asia';

interface MapTacticalTrayProps {
  countryScope: CountryScope;
  selectedAsset: Asset | null;
  inspection: MapInspectionSelection | null;
  totalAssetsCount: number;
  mineralAssetsCount: number;
  waterAssetsCount: number;
  corridorsCount: number;
  statesCount: number;
  onNavigatePage?: (page: ActivePage) => void;
  onFocusRegion?: (region: MapFocusRegion) => void;
  className?: string;
}

function getCorridorBadge(category: CorridorCategory): { label: string; classes: string } {
  switch (category) {
    case 'river_navigable':
      return { label: 'HIDROVIA / GRANDES LAGOS', classes: 'bg-sky-950/80 text-sky-300 border-sky-700/70' };
    case 'maritime_overlay':
      return { label: 'ROTA MARÍTIMA GLOBAL', classes: 'bg-yellow-950/70 text-yellow-300 border-yellow-700/70' };
    case 'rail_current':
      return { label: 'FERROVIA OPERACIONAL', classes: 'bg-orange-950/80 text-orange-300 border-orange-700/70' };
    case 'rail_future':
      return { label: 'PROJETO HSR / EXPANSÃO', classes: 'bg-emerald-950/80 text-emerald-300 border-emerald-700/70' };
    case 'rail_bioceanic':
      return { label: 'CORREDOR BIOCEÂNICO', classes: 'bg-rose-950/80 text-rose-300 border-rose-700/70' };
    case 'rail_international':
      return { label: 'CONEXÃO INTERNACIONAL', classes: 'bg-fuchsia-950/80 text-fuchsia-300 border-fuchsia-700/70' };
    case 'intermodal_axis':
      return { label: 'EIXO INTERMODAL H / V', classes: 'bg-purple-950/80 text-purple-300 border-purple-700/70' };
    case 'scifi_ia_waterway':
      return { label: 'SCI-FI IA · HIDROVIA CONTINENTAL', classes: 'bg-cyan-950/80 text-[#00f5d4] border-[#00f5d4]/60' };
    case 'scifi_ia_rail':
      return { label: 'SCI-FI IA · NOVA MALHA FÉRREA', classes: 'bg-violet-950/80 text-violet-300 border-violet-500/60' };
  }
}

export function MapTacticalTray({
  countryScope,
  selectedAsset,
  inspection,
  totalAssetsCount,
  mineralAssetsCount,
  waterAssetsCount,
  corridorsCount,
  statesCount,
  onNavigatePage,
  onFocusRegion,
  className
}: MapTacticalTrayProps) {
  const [regionMenuOpen, setRegionMenuOpen] = useState(false);
  const regionMenuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!regionMenuOpen) return;
    const handleClickOutside = (event: MouseEvent) => {
      if (regionMenuRef.current && !regionMenuRef.current.contains(event.target as Node)) {
        setRegionMenuOpen(false);
      }
    };
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setRegionMenuOpen(false);
    };
    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [regionMenuOpen]);

  const regionPresets: { id: MapFocusRegion; label: string; tag: string; accent: string }[] = [
    { id: 'world', label: 'Mundo Completo', tag: 'GLOBAL', accent: 'text-cyan-300' },
    { id: 'americas_full', label: 'Toda a América (Alasca → Cabo Horn)', tag: 'CONTINENTE', accent: 'text-[#00f5d4]' },
    { id: 'americas_both', label: 'Brasil + EUA', tag: 'AMÉRICAS', accent: 'text-[#d4af6a]' },
    { id: 'us_canada_scifi', label: 'Sci-Fi IA: EUA Cruzando Canadá & Ártico', tag: 'SCI-FI IA', accent: 'text-[#00f5d4]' },
    { id: 'br_sa_scifi', label: 'Sci-Fi IA: BR Cruzando América do Sul', tag: 'SCI-FI IA', accent: 'text-violet-300' },
    { id: 'usa_contiguous', label: 'Estados Unidos (50+DC)', tag: 'EUA', accent: 'text-blue-300' },
    { id: 'brazil', label: 'Brasil (27 UF)', tag: 'BRASIL', accent: 'text-emerald-300' },
    { id: 'bioceanic_south_america', label: 'Bioceânicos AT↔PA & Vizinhos', tag: 'SUL', accent: 'text-rose-300' },
    { id: 'rivers_n_to_s', label: 'Rios Integrados Norte→Sul', tag: 'H₂O', accent: 'text-sky-300' },
    { id: 'santos_atlantic', label: 'Porto de Santos / Atlântico', tag: 'PORTOS', accent: 'text-cyan-300' },
    { id: 'amazon_mexico_pacific', label: 'Amazônia → México → Pacífico', tag: 'MARÍTIMO', accent: 'text-amber-300' },
    { id: 'pacific', label: 'Oceano Pacífico', tag: 'PACÍFICO', accent: 'text-yellow-300' },
    { id: 'atlantic_gulf', label: 'Atlântico / Golfo do México', tag: 'ATLÂNTICO', accent: 'text-sky-300' },
    { id: 'europe_asia', label: 'Europa / Ásia', tag: 'ROTAS', accent: 'text-slate-300' }
  ];

  const activeInspection: MapInspectionSelection | null =
    inspection ?? (selectedAsset ? { kind: 'ASSET', asset: selectedAsset } : null);

  const scopeTitle =
    countryScope === 'BOTH'
      ? 'Brasil (27 UF) + EUA (50+DC)'
      : countryScope === 'BR'
      ? 'Brasil (27 UF)'
      : 'Estados Unidos (50+DC)';

  return (
    <div
      className={clsx(
        'w-full bg-[#050c17]/95 border border-[#d4af6a]/28 rounded-[3px] p-3.5 sm:p-4 shadow-xl backdrop-blur-md flex flex-col gap-3.5 font-mono text-slate-300',
        className
      )}
    >
      {/* Upper Bar & Grouped Region Selector Dropdown */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 pb-3 border-b border-slate-800/80">
        <div className="flex items-center gap-2.5 min-w-0">
          <div className="p-1.5 rounded-[3px] bg-[#0a1424] border border-[#d4af6a]/45 text-[#d4af6a] shrink-0">
            <Radio size={15} />
          </div>
          <div className="min-w-0">
            <div className="flex items-center gap-2 flex-wrap">
              <span className="text-xs font-bold text-white uppercase tracking-wider">
                Inspeção Cartográfica · {scopeTitle}
              </span>
              <span className="text-[10px] text-[#d4af6a] font-semibold">
                · {corridorsCount} corredores
              </span>
            </div>
            <p className="text-[10px] text-slate-400 font-sans">
              América do Sul integrada em malha ferroviária e hidroviária; demais continentes como contexto marítimo global.
            </p>
          </div>
        </div>

        {/* Grouped Enquadrar Região Dropdown */}
        <div className="relative shrink-0" ref={regionMenuRef}>
          <button
            type="button"
            onClick={() => setRegionMenuOpen((prev) => !prev)}
            aria-expanded={regionMenuOpen}
            aria-label="Abrir menu de enquadramento de regiões"
            className={clsx(
              'px-3 py-1.5 rounded-[3px] border text-[11px] font-bold uppercase tracking-[0.1em] flex items-center gap-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer',
              regionMenuOpen
                ? 'bg-[#d4af6a] text-[#050a12] border-[#d4af6a]'
                : 'bg-[#091526] hover:bg-[#10203a] text-[#f3deb3] border-[#d4af6a]/45'
            )}
          >
            <Compass size={13} />
            <span>Enquadrar Região</span>
            <ChevronDown size={13} className={clsx('transition-transform', regionMenuOpen && 'rotate-180')} />
          </button>

          {regionMenuOpen && (
            <div
              role="menu"
              className="absolute right-0 bottom-[calc(100%+8px)] sm:top-[calc(100%+8px)] sm:bottom-auto w-[280px] max-h-[340px] overflow-y-auto custom-scrollbar bg-[#050c17]/98 border border-[#d4af6a]/35 rounded-[3px] shadow-[0_20px_50px_rgba(0,0,0,0.85)] backdrop-blur-xl p-1.5 flex flex-col gap-0.5 z-50"
            >
              <div className="px-2 py-1 text-[9px] uppercase tracking-[0.18em] text-[#d4af6a] font-bold border-b border-slate-800/80 mb-1">
                Atalhos de Enquadramento
              </div>
              {regionPresets.map((preset) => (
                <button
                  key={preset.id}
                  type="button"
                  role="menuitem"
                  onClick={() => {
                    onFocusRegion?.(preset.id);
                    setRegionMenuOpen(false);
                  }}
                  className="w-full flex items-center justify-between gap-2 px-2.5 py-1.5 rounded-[3px] text-[11px] text-slate-200 hover:bg-[#0d1c33] border border-transparent hover:border-[#d4af6a]/30 transition-colors cursor-pointer text-left"
                >
                  <span className="truncate">{preset.label}</span>
                  <span className={clsx('text-[8px] uppercase font-bold tracking-wider shrink-0', preset.accent)}>
                    {preset.tag}
                  </span>
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Main Grid: Active Inspection + Summary */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-3.5">
        <div className="lg:col-span-8 bg-[#030811]/90 border border-slate-800/90 rounded-[3px] p-3.5 flex flex-col justify-between">
          {activeInspection?.kind === 'STATE' && (
            <div>
              <div className="flex items-center justify-between gap-2 mb-2 flex-wrap">
                <div className="flex items-center gap-2">
                  <Target size={12} className="text-emerald-400" />
                  <span className="text-[10px] uppercase font-bold text-slate-400">
                    {activeInspection.state.countryCode === 'BR' ? 'Estado Brasileiro' : 'Estado Norte-Americano'}
                  </span>
                  <span
                    className={clsx(
                      'text-[10px] px-2 py-0.5 rounded-[3px] font-semibold border',
                      activeInspection.state.countryCode === 'BR'
                        ? 'bg-emerald-950/80 text-emerald-300 border-emerald-700/70'
                        : 'bg-blue-950/80 text-blue-300 border-blue-700/70'
                    )}
                  >
                    {activeInspection.state.countryCode} · {activeInspection.state.sigla} · Região {activeInspection.state.regionName}
                  </span>
                </div>
                <span className="text-[10px] text-amber-300 font-semibold">
                  Capital: {activeInspection.state.capital}
                </span>
              </div>

              <h4 className="text-sm sm:text-base font-bold text-white tracking-wide">
                {activeInspection.state.name} ({activeInspection.state.sigla})
              </h4>
              <p className="text-xs text-slate-300 mt-1.5 font-sans leading-relaxed">
                {activeInspection.state.keyResources}
              </p>

              <div className="mt-3 pt-2.5 border-t border-slate-800/70 flex flex-wrap gap-1.5 items-center">
                <span className="text-[10px] text-slate-500 uppercase mr-1">Hubs Ferroviários / Portuários:</span>
                {activeInspection.state.railHubs.map((h) => (
                  <span
                    key={h}
                    className="text-[10px] px-2 py-0.5 rounded-[3px] bg-orange-950/50 border border-orange-800/60 text-orange-300"
                  >
                    {h}
                  </span>
                ))}
              </div>

              <div className="mt-2 flex flex-wrap gap-1.5 items-center">
                <span className="text-[10px] text-slate-500 uppercase mr-1">Corredores:</span>
                {activeInspection.state.corridors.map((c) => (
                  <span
                    key={c}
                    className="text-[10px] px-2 py-0.5 rounded-[3px] bg-slate-900 border border-slate-700 text-cyan-300"
                  >
                    {c}
                  </span>
                ))}
              </div>
            </div>
          )}

          {activeInspection?.kind === 'CORRIDOR' && (
            <div>
              <div className="flex items-center justify-between gap-2 mb-2 flex-wrap">
                <div className="flex items-center gap-2 flex-wrap">
                  {activeInspection.corridor.category === 'river_navigable' ? (
                    <Waves size={13} className="text-sky-400" />
                  ) : activeInspection.corridor.category === 'maritime_overlay' ? (
                    <Ship size={13} className="text-yellow-400" />
                  ) : activeInspection.corridor.category === 'intermodal_axis' ? (
                    <GitFork size={13} className="text-purple-400" />
                  ) : (
                    <TrainFront size={13} className="text-orange-400" />
                  )}
                  <span className="text-[10px] uppercase font-bold text-slate-400">
                    {activeInspection.corridor.shortCode} · {activeInspection.corridor.countryScope === 'BOTH' ? 'BR ↔ EUA / GLOBAL' : activeInspection.corridor.countryScope}
                  </span>
                  <span
                    className={clsx(
                      'text-[10px] px-2 py-0.5 rounded-[3px] font-semibold border',
                      getCorridorBadge(activeInspection.corridor.category).classes
                    )}
                  >
                    {getCorridorBadge(activeInspection.corridor.category).label}
                  </span>
                </div>
                <span className="text-[10px] text-emerald-400 font-semibold">
                  {activeInspection.corridor.status}
                </span>
              </div>

              <h4 className="text-sm sm:text-base font-bold text-white tracking-wide">
                {activeInspection.corridor.name}
              </h4>
              <p className="text-xs text-slate-300 mt-1.5 font-sans leading-relaxed">
                {activeInspection.corridor.description}
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 mt-3 text-[11px]">
                <div className="p-2 rounded-[3px] bg-slate-900/90 border border-slate-800">
                  <span className="text-[9px] text-slate-500 uppercase block">Extensão Estimada</span>
                  <span className="font-semibold text-cyan-300 tabular-nums">
                    {activeInspection.corridor.lengthKm.toLocaleString('pt-BR')} km
                  </span>
                </div>
                <div className="p-2 rounded-[3px] bg-slate-900/90 border border-slate-800">
                  <span className="text-[9px] text-slate-500 uppercase block">Carga / Perfil</span>
                  <span className="font-sans text-slate-200 line-clamp-1" title={activeInspection.corridor.cargoProfile}>
                    {activeInspection.corridor.cargoProfile}
                  </span>
                </div>
                <div className="p-2 rounded-[3px] bg-slate-900/90 border border-slate-800">
                  <span className="text-[9px] text-slate-500 uppercase block">Base Legal / Agência</span>
                  <span className="font-sans text-amber-300 line-clamp-1" title={activeInspection.corridor.legalBasis}>
                    {activeInspection.corridor.legalBasis}
                  </span>
                </div>
              </div>

              <div className="flex items-center justify-between gap-2 mt-3 pt-2.5 border-t border-slate-800/80 flex-wrap">
                <span className="text-[10px] text-slate-400">
                  Territórios: <span className="text-slate-200">{activeInspection.corridor.statesOrCountries.join(' · ')}</span>
                </span>
                <button
                  type="button"
                  onClick={() => onNavigatePage?.('legal')}
                  className="px-2.5 py-1 rounded-[3px] bg-slate-900 hover:bg-slate-800 text-amber-300 hover:text-amber-200 border border-amber-800/60 text-[11px] font-semibold flex items-center gap-1.5 transition-colors whitespace-nowrap shrink-0"
                >
                  <Scale size={12} />
                  <span>Fontes Gov & Pesquisa</span>
                </button>
              </div>
            </div>
          )}

          {activeInspection?.kind === 'NODE' && (
            <div>
              <div className="flex items-center justify-between gap-2 mb-2 flex-wrap">
                <div className="flex items-center gap-2 flex-wrap">
                  <MapPin size={12} className="text-cyan-400" />
                  <span className="text-[10px] uppercase font-bold text-slate-400">
                    Nó Multimodal / Destino Global
                  </span>
                  <span className="text-[10px] px-2 py-0.5 rounded-[3px] font-semibold border bg-cyan-950/70 text-cyan-300 border-cyan-800/70">
                    {activeInspection.node.country}{activeInspection.node.uf ? ` · ${activeInspection.node.uf}` : ''}
                    {activeInspection.node.ocean ? ` · ${activeInspection.node.ocean}` : ''}
                  </span>
                </div>
                <span className="text-[10px] text-cyan-300 tabular-nums">
                  {formatCoordinates(activeInspection.node.coordinates)}
                </span>
              </div>
              <h4 className="text-sm sm:text-base font-bold text-white tracking-wide">
                {activeInspection.node.name}
              </h4>
              <p className="text-xs text-slate-300 mt-1.5 font-sans leading-relaxed">
                {activeInspection.node.role}
              </p>
            </div>
          )}

          {activeInspection?.kind === 'ASSET' && (
            <>
              <div>
                <div className="flex items-center justify-between gap-2 mb-2 flex-wrap">
                  <div className="flex items-center gap-2 flex-wrap">
                    <Target size={12} className="text-cyan-400" />
                    <span className="text-[10px] uppercase font-bold text-slate-400">
                      Registro ({activeInspection.asset.countryCode}):
                    </span>
                    <span
                      className={clsx(
                        'text-[10px] px-2 py-0.5 rounded-[3px] font-semibold border',
                        activeInspection.asset.type === 'Mineral'
                          ? 'bg-red-950/80 text-red-300 border-red-800/60'
                          : activeInspection.asset.type === 'Water'
                          ? 'bg-blue-950/80 text-blue-300 border-blue-800/60'
                          : 'bg-amber-950/80 text-amber-300 border-amber-800/60'
                      )}
                    >
                      {activeInspection.asset.type === 'Mineral'
                        ? 'POLO MINERAL'
                        : activeInspection.asset.type === 'Water'
                        ? 'RECURSO HÍDRICO'
                        : 'TERRITÓRIO NACIONAL'}
                    </span>
                  </div>

                  <span className="text-[10px] text-emerald-400 font-semibold">
                    {activeInspection.asset.status || 'Ativo'}
                  </span>
                </div>

                <h4 className="text-sm sm:text-base font-bold text-white tracking-wide">
                  {activeInspection.asset.name}
                </h4>
                <p className="text-[11px] text-slate-400 mt-0.5">
                  {activeInspection.asset.country} · {activeInspection.asset.region} — {activeInspection.asset.strategicDomain}
                </p>

                <p className="text-xs text-slate-300 mt-2 line-clamp-2 leading-relaxed font-sans">
                  {activeInspection.asset.details}
                </p>

                {(activeInspection.asset.sourceOrg || activeInspection.asset.academicRef) && (
                  <p className="text-[10px] text-amber-300/90 mt-1.5 font-sans line-clamp-1">
                    Fonte: {activeInspection.asset.sourceOrg}
                    {activeInspection.asset.academicRef ? ` · ${activeInspection.asset.academicRef}` : ''}
                  </p>
                )}

                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 mt-3 text-[11px]">
                  <div className="p-1.5 rounded-[3px] bg-slate-900/90 border border-slate-800">
                    <span className="text-[9px] text-slate-500 uppercase block">Coordenadas</span>
                    <span className="font-semibold text-cyan-300 tabular-nums">
                      {formatCoordinates(activeInspection.asset.coordinates)}
                    </span>
                  </div>
                  <div className="p-1.5 rounded-[3px] bg-slate-900/90 border border-slate-800">
                    <span className="text-[9px] text-slate-500 uppercase block">Altitude / Cota</span>
                    <span className="font-semibold text-slate-200 tabular-nums">
                      {formatRange(activeInspection.asset.altitudeRange, 'm')}
                    </span>
                  </div>
                  <div className="p-1.5 rounded-[3px] bg-slate-900/90 border border-slate-800 col-span-2 sm:col-span-1">
                    <span className="text-[9px] text-slate-500 uppercase block">Precipitação</span>
                    <span className="font-semibold text-blue-300 tabular-nums">
                      {formatRange(activeInspection.asset.precipitationRange, 'mm/ano')}
                    </span>
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-2 mt-3 pt-2.5 border-t border-slate-800/80 flex-wrap">
                <button
                  type="button"
                  onClick={() => onNavigatePage?.('details')}
                  className="px-3 py-1.5 rounded-[3px] bg-blue-600 hover:bg-blue-500 text-white text-xs font-semibold flex items-center gap-1.5 transition-colors shadow-sm whitespace-nowrap shrink-0"
                >
                  <span>Abrir Dossiê Completo</span>
                  <ChevronRight size={13} />
                </button>
                <button
                  type="button"
                  onClick={() => onNavigatePage?.('telemetry')}
                  className="px-3 py-1.5 rounded-[3px] bg-slate-900 hover:bg-slate-800 text-slate-300 hover:text-white border border-slate-700 text-xs font-semibold flex items-center gap-1.5 transition-colors whitespace-nowrap shrink-0"
                >
                  <Activity size={13} className="text-cyan-400" />
                  <span>Ver Monitoramento</span>
                </button>
                {activeInspection.asset.sourceUrl && (
                  <a
                    href={activeInspection.asset.sourceUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-3 py-1.5 rounded-[3px] bg-slate-900 hover:bg-slate-800 text-amber-300 hover:text-amber-200 border border-amber-800/60 text-xs font-semibold flex items-center gap-1.5 transition-colors whitespace-nowrap shrink-0"
                  >
                    <ExternalLink size={12} />
                    <span>Site Oficial Gov</span>
                  </a>
                )}
              </div>
            </>
          )}

          {!activeInspection && (
            <div className="py-4 text-center text-slate-500 text-xs">
              Clique em um estado do Brasil ou EUA, ferrovia, hidrovia, rota oceânica global ou polo mineral para inspecionar os dados oficiais e pesquisas acadêmicas.
            </div>
          )}
        </div>

        {/* Summary Stats */}
        <div className="lg:col-span-4 flex flex-col justify-between gap-2.5">
          <div className="bg-slate-950/70 border border-slate-800/80 rounded-[3px] p-3">
            <div className="text-[10px] uppercase font-bold text-slate-400 flex items-center gap-1.5 mb-2.5">
              <MapPin size={12} className="text-emerald-400" />
              Cobertura Ativa ({scopeTitle})
            </div>

            <div className="grid grid-cols-4 gap-1.5 text-center text-[10px]">
              <div className="p-2 rounded-[3px] bg-slate-900/60 border border-slate-800/60">
                <span className="text-slate-400 block">UF/Est</span>
                <span className="text-base font-bold text-emerald-400 tabular-nums">{statesCount}</span>
              </div>
              <div className="p-2 rounded-[3px] bg-slate-900/60 border border-slate-800/60">
                <span className="text-slate-400 block">Eixos</span>
                <span className="text-base font-bold text-cyan-300 tabular-nums">{corridorsCount}</span>
              </div>
              <div className="p-2 rounded-[3px] bg-red-950/30 border border-red-900/40">
                <span className="text-red-300/80 block">Minas</span>
                <span className="text-base font-bold text-red-400 tabular-nums">{mineralAssetsCount}</span>
              </div>
              <div className="p-2 rounded-[3px] bg-blue-950/30 border border-blue-900/40">
                <span className="text-blue-300/80 block">H₂O</span>
                <span className="text-base font-bold text-blue-400 tabular-nums">{waterAssetsCount}</span>
              </div>
            </div>
          </div>

          <div className="bg-slate-950/70 border border-slate-800/80 rounded-[3px] p-3 text-[11px] flex flex-col gap-2">
            <div className="flex items-center justify-between">
              <span className="text-[10px] uppercase font-bold text-slate-400">
                Fontes Restritas (BR & EUA)
              </span>
              <span className="text-[10px] text-amber-300 font-semibold">
                {totalAssetsCount} pontos ativos
              </span>
            </div>
            <p className="text-[11px] text-slate-300 font-sans leading-relaxed">
              EUA: USDOT, FRA, STB, USACE, USGS, UNR, Science Adv. · Brasil: ANTT, ANTAQ, DNIT, SGB/CPRM, ANM, ANA, USP, UFMG, UnB e COPPE/UFRJ.
            </p>
            <button
              type="button"
              onClick={() => onNavigatePage?.('legal')}
              className="w-full py-1.5 rounded-[3px] bg-amber-950/50 hover:bg-amber-900/60 border border-amber-700/60 text-amber-200 text-[11px] font-semibold flex items-center justify-center gap-1.5 transition-colors"
            >
              <Scale size={12} />
              <span>Abrir Portais Oficiais & Artigos</span>
              <ChevronRight size={12} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
