import React, { useState, useEffect, useRef, useMemo } from 'react';
import {
  ComposableMap,
  Geographies,
  Geography,
  Marker,
  Line,
  ZoomableGroup,
  Graticule
} from 'react-simple-maps';
import {
  Asset,
  ActivePage,
  CountryScope,
  GeoCorridor,
  StrategicNode,
  StateMeta,
  StatesGeoPayload,
  RiversHiResPayload,
  MapInspectionSelection
} from '../types';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';
import {
  Plus,
  Minus,
  RotateCcw,
  Globe,
  Maximize2,
  Scan,
  Scale,
  SlidersHorizontal,
  X,
  Check
} from 'lucide-react';
import { formatCoordinates } from '../utils/formatters';
import { MapTacticalTray, MapFocusRegion } from './map/MapTacticalTray';
import { MapHUD } from './map/MapHUD';

const DEFAULT_CENTER: [number, number] = [0, 14];
// Projeção mundial completa enquadrando -180° a +180°
const INITIAL_WORLD_VIEW: { coordinates: [number, number]; zoom: number } = {
  coordinates: [0, 14],
  zoom: 1.0
};

function matchesScope(itemScope: CountryScope, activeScope: CountryScope): boolean {
  if (activeScope === 'BOTH') return true;
  return itemScope === 'BOTH' || itemScope === activeScope;
}

interface LayerVisibility {
  states: boolean;
  rivers: boolean;
  maritime: boolean;
  railCurrent: boolean;
  railFutureAndIntl: boolean;
  intermodalAxes: boolean;
  scifiIA: boolean;
  assetsAndNodes: boolean;
}

interface TacticalMapProps {
  assets: Asset[];
  worldGeo: Record<string, unknown> | null;
  brStates: StatesGeoPayload | null;
  usStates: StatesGeoPayload | null;
  saRivers: RiversHiResPayload | null;
  naRivers: RiversHiResPayload | null;
  corridors: GeoCorridor[];
  nodes: StrategicNode[];
  countryScope: CountryScope;
  onChangeCountryScope: (scope: CountryScope) => void;
  selectedAsset: Asset | null;
  onSelectAsset: (asset: Asset) => void;
  focusedCorridorId?: string | null;
  onClearFocusedCorridor?: () => void;
  className?: string;
  onZoomChange?: (zoom: number) => void;
  onNavigatePage?: (page: ActivePage) => void;
  showFooterTray?: boolean;
}

export function TacticalMap({
  assets: mapAssets,
  worldGeo,
  brStates,
  usStates,
  saRivers,
  naRivers,
  corridors,
  nodes,
  countryScope,
  onChangeCountryScope,
  selectedAsset,
  onSelectAsset,
  focusedCorridorId,
  onClearFocusedCorridor,
  className,
  onZoomChange,
  onNavigatePage,
  showFooterTray = true
}: TacticalMapProps) {
  const [canvasMode, setCanvasMode] = useState<'LANDSCAPE' | 'FIT' | 'NATIVE'>('LANDSCAPE');

  const [layers, setLayers] = useState<LayerVisibility>({
    states: true,
    rivers: true,
    maritime: true,
    railCurrent: true,
    railFutureAndIntl: true,
    intermodalAxes: true,
    scifiIA: true,
    assetsAndNodes: true
  });

  const [position, setPosition] = useState<{ coordinates: [number, number]; zoom: number }>(
    INITIAL_WORLD_VIEW
  );
  const [inspection, setInspection] = useState<MapInspectionSelection | null>(null);
  const [hoveredLabel, setHoveredLabel] = useState<{
    title: string;
    subtitle: string;
    detail?: string;
    accentClass: string;
  } | null>(null);

  const [controlsOpen, setControlsOpen] = useState(false);
  const controlsRef = useRef<HTMLDivElement>(null);

  const didMountRef = useRef(false);
  const lastSelectedIdRef = useRef<string | null>(selectedAsset?.id ?? null);

  useEffect(() => {
    if (!controlsOpen) return;
    const handleClickOutside = (event: MouseEvent) => {
      if (controlsRef.current && !controlsRef.current.contains(event.target as Node)) {
        setControlsOpen(false);
      }
    };
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setControlsOpen(false);
    };
    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [controlsOpen]);

  const usStateBySigla = useMemo(() => {
    const map = new Map<string, StateMeta>();
    for (const s of usStates?.statesMeta ?? []) map.set(s.sigla, s);
    return map;
  }, [usStates]);

  const brStateBySigla = useMemo(() => {
    const map = new Map<string, StateMeta>();
    for (const s of brStates?.statesMeta ?? []) map.set(s.sigla, s);
    return map;
  }, [brStates]);

  const scopedCorridors = useMemo(
    () => corridors.filter((c) => matchesScope(c.countryScope, countryScope)),
    [corridors, countryScope]
  );

  const scopedNodes = useMemo(
    () => nodes.filter((n) => matchesScope(n.countryScope, countryScope)),
    [nodes, countryScope]
  );

  const brCount = brStates?.featureCount ?? 27;
  const usCount = usStates?.featureCount ?? 51;
  const activeStatesCount =
    countryScope === 'BOTH' ? usCount + brCount : countryScope === 'US' ? usCount : brCount;

  const mineralCount = mapAssets.filter((a) => a.type === 'Mineral').length;
  const waterCount = mapAssets.filter((a) => a.type === 'Water').length;

  useEffect(() => {
    if (!didMountRef.current) {
      didMountRef.current = true;
      return;
    }
    if (selectedAsset && selectedAsset.id !== lastSelectedIdRef.current) {
      lastSelectedIdRef.current = selectedAsset.id;
      setInspection({ kind: 'ASSET', asset: selectedAsset });
      setPosition({
        coordinates: selectedAsset.coordinates,
        zoom: selectedAsset.type === 'Sovereign' ? 2.6 : 3.8
      });
    }
  }, [selectedAsset]);

  // Ao trocar filtro no header (Ambos / BR / EUA), enquadra automaticamente a região
  const prevScopeRef = useRef<CountryScope>(countryScope);
  useEffect(() => {
    if (prevScopeRef.current === countryScope) return;
    prevScopeRef.current = countryScope;
    setInspection(null);
    if (countryScope === 'BOTH') {
      setPosition(INITIAL_WORLD_VIEW);
    } else if (countryScope === 'BR') {
      setPosition({ coordinates: [-52, -14], zoom: 3.1 });
    } else {
      setPosition({ coordinates: [-96, 38], zoom: 2.8 });
    }
  }, [countryScope]);

  // Foco externo vindo da tela de Governo, Leis & Pesquisa Acadêmica
  useEffect(() => {
    if (!focusedCorridorId) return;
    const found = corridors.find((c) => c.id === focusedCorridorId);
    if (!found) return;

    if (countryScope !== 'BOTH' && found.countryScope !== 'BOTH' && found.countryScope !== countryScope) {
      onChangeCountryScope('BOTH');
    }

    setLayers((prev) => ({
      ...prev,
      rivers: found.category === 'river_navigable' ? true : prev.rivers,
      maritime: found.category === 'maritime_overlay' ? true : prev.maritime,
      railCurrent: found.category === 'rail_current' ? true : prev.railCurrent,
      railFutureAndIntl:
        found.category === 'rail_future' ||
        found.category === 'rail_bioceanic' ||
        found.category === 'rail_international'
          ? true
          : prev.railFutureAndIntl,
      intermodalAxes: found.category === 'intermodal_axis' ? true : prev.intermodalAxes,
      scifiIA:
        found.category === 'scifi_ia_waterway' || found.category === 'scifi_ia_rail'
          ? true
          : prev.scifiIA
    }));

    setInspection({ kind: 'CORRIDOR', corridor: found });
    const midIdx = Math.floor(found.coordinates.length / 2);
    const centerCoord = found.coordinates[midIdx] || [0, 14];
    setPosition({
      coordinates: centerCoord,
      zoom:
        found.category === 'maritime_overlay'
          ? 1.55
          : found.category === 'scifi_ia_waterway' || found.category === 'scifi_ia_rail'
          ? 2.15
          : 2.9
    });
    onClearFocusedCorridor?.();
  }, [focusedCorridorId, corridors, countryScope, onChangeCountryScope, onClearFocusedCorridor]);

  useEffect(() => {
    onZoomChange?.(position.zoom);
  }, [position.zoom, onZoomChange]);

  const toggleLayer = (key: keyof LayerVisibility) => {
    setLayers((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const handleEnableAllLayers = () => {
    setLayers({
      states: true,
      rivers: true,
      maritime: true,
      railCurrent: true,
      railFutureAndIntl: true,
      intermodalAxes: true,
      scifiIA: true,
      assetsAndNodes: true
    });
  };

  const handleFocusAsset = (asset: Asset) => {
    lastSelectedIdRef.current = asset.id;
    setInspection({ kind: 'ASSET', asset });
    setPosition({
      coordinates: asset.coordinates,
      zoom: asset.type === 'Sovereign' ? 2.6 : 3.8
    });
    onSelectAsset(asset);
  };

  const handleSelectState = (countryCode: 'US' | 'BR', sigla: string) => {
    const meta = countryCode === 'US' ? usStateBySigla.get(sigla) : brStateBySigla.get(sigla);
    if (!meta) return;
    setInspection({ kind: 'STATE', state: meta });
  };

  const handleSelectCorridor = (corridor: GeoCorridor) => {
    setInspection({ kind: 'CORRIDOR', corridor });
  };

  const handleSelectNode = (node: StrategicNode) => {
    setInspection({ kind: 'NODE', node });
    setPosition((prev) => ({
      coordinates: node.coordinates,
      zoom: Math.max(prev.zoom, 2.4)
    }));
  };

  const handleZoomIn = () => {
    setPosition((prev) => ({
      ...prev,
      zoom: Math.min(prev.zoom * 1.4, 12)
    }));
  };

  const handleZoomOut = () => {
    setPosition((prev) => ({
      ...prev,
      zoom: Math.max(prev.zoom / 1.4, 0.9)
    }));
  };

  const handleReset = () => {
    setPosition(INITIAL_WORLD_VIEW);
  };

  const handleFocusRegion = (region: MapFocusRegion) => {
    switch (region) {
      case 'world':
        setPosition(INITIAL_WORLD_VIEW);
        break;
      case 'americas_both':
        setPosition({ coordinates: [-72, 11], zoom: 1.75 });
        break;
      case 'americas_full':
        setPosition({ coordinates: [-82, 14], zoom: 1.45 });
        break;
      case 'usa_contiguous':
        setPosition({ coordinates: [-96, 38], zoom: 3.1 });
        break;
      case 'us_canada_scifi':
        setPosition({ coordinates: [-102, 52], zoom: 2.25 });
        break;
      case 'brazil':
        setPosition({ coordinates: [-52, -14], zoom: 3.2 });
        break;
      case 'br_sa_scifi':
        setPosition({ coordinates: [-63, -12], zoom: 2.15 });
        break;
      case 'bioceanic_south_america':
        setPosition({ coordinates: [-58, -17], zoom: 2.55 });
        break;
      case 'rivers_n_to_s':
        setPosition({ coordinates: [-54, -16], zoom: 2.75 });
        break;
      case 'santos_atlantic':
        setPosition({ coordinates: [-44, -22], zoom: 3.8 });
        break;
      case 'amazon_mexico_pacific':
        setPosition({ coordinates: [-72, 2], zoom: 1.85 });
        break;
      case 'pacific':
        setPosition({ coordinates: [-138, 22], zoom: 1.45 });
        break;
      case 'atlantic_gulf':
        setPosition({ coordinates: [-44, 14], zoom: 1.5 });
        break;
      case 'europe_asia':
        setPosition({ coordinates: [64, 24], zoom: 1.3 });
        break;
    }
  };

  const selectedCorridorId = inspection?.kind === 'CORRIDOR' ? inspection.corridor.id : null;
  const selectedStateKey =
    inspection?.kind === 'STATE' ? `${inspection.state.countryCode}-${inspection.state.sigla}` : null;

  const riverCorridors = useMemo(
    () => (layers.rivers ? scopedCorridors.filter((c) => c.category === 'river_navigable') : []),
    [layers.rivers, scopedCorridors]
  );
  const maritimeCorridors = useMemo(
    () => (layers.maritime ? scopedCorridors.filter((c) => c.category === 'maritime_overlay') : []),
    [layers.maritime, scopedCorridors]
  );
  const intermodalCorridors = useMemo(
    () => (layers.intermodalAxes ? scopedCorridors.filter((c) => c.category === 'intermodal_axis') : []),
    [layers.intermodalAxes, scopedCorridors]
  );
  const currentRailCorridors = useMemo(
    () => (layers.railCurrent ? scopedCorridors.filter((c) => c.category === 'rail_current') : []),
    [layers.railCurrent, scopedCorridors]
  );
  const futureAndIntlCorridors = useMemo(
    () =>
      layers.railFutureAndIntl
        ? scopedCorridors.filter(
            (c) =>
              c.category === 'rail_future' ||
              c.category === 'rail_bioceanic' ||
              c.category === 'rail_international'
          )
        : [],
    [layers.railFutureAndIntl, scopedCorridors]
  );
  const scifiIAWaterways = useMemo(
    () => (layers.scifiIA ? scopedCorridors.filter((c) => c.category === 'scifi_ia_waterway') : []),
    [layers.scifiIA, scopedCorridors]
  );
  const scifiIARails = useMemo(
    () => (layers.scifiIA ? scopedCorridors.filter((c) => c.category === 'scifi_ia_rail') : []),
    [layers.scifiIA, scopedCorridors]
  );

  const showUSStates = layers.states && (countryScope === 'BOTH' || countryScope === 'US');
  const showBRStates = layers.states && (countryScope === 'BOTH' || countryScope === 'BR');

  const renderCorridorLine = (
    corridor: GeoCorridor,
    style: {
      stroke: string;
      strokeWidth: number;
      dashArray?: string;
      opacity?: number;
      accentClass: string;
      subtitle: string;
    }
  ) => {
    const isSelected = selectedCorridorId === corridor.id;
    return (
      <g key={corridor.id}>
        <Line
          coordinates={corridor.coordinates}
          stroke={isSelected ? '#ffffff' : style.stroke}
          strokeWidth={isSelected ? style.strokeWidth + 1.1 : style.strokeWidth}
          strokeDasharray={style.dashArray}
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
          opacity={isSelected ? 1 : style.opacity ?? 0.92}
          vectorEffect="non-scaling-stroke"
          className="pointer-events-none transition-opacity"
        />
        <Line
          coordinates={corridor.coordinates}
          stroke="transparent"
          strokeWidth={8}
          fill="none"
          vectorEffect="non-scaling-stroke"
          className="cursor-pointer"
          onClick={() => handleSelectCorridor(corridor)}
          onMouseEnter={() =>
            setHoveredLabel({
              title: `${corridor.shortCode} · ${corridor.name}`,
              subtitle: style.subtitle,
              detail: `${corridor.lengthKm.toLocaleString('pt-BR')} km · ${corridor.status}`,
              accentClass: style.accentClass
            })
          }
          onMouseLeave={() => setHoveredLabel(null)}
        />
      </g>
    );
  };

  const saRiverCount = saRivers?.riverCount ?? 84;
  const naRiverCount = naRivers?.riverCount ?? 99;
  const activeLayersCount = Object.values(layers).filter(Boolean).length;
  const totalLayersCount = Object.keys(layers).length;
  const layerOptions: {
    key: keyof LayerVisibility;
    label: string;
    swatch: React.ReactNode;
  }[] = [
    {
      key: 'states',
      label: `Estados (${activeStatesCount})`,
      swatch: <span className="w-2.5 h-2.5 border border-teal-400 bg-teal-900/50 inline-block shrink-0" />
    },
    {
      key: 'rivers',
      label: `Hidrovias & Rios Reais (BR ${saRiverCount} · EUA ${naRiverCount})`,
      swatch: <span className="w-3 h-0.5 bg-sky-400 inline-block shrink-0" />
    },
    {
      key: 'maritime',
      label: 'Rotas Oceânicas Globais',
      swatch: <span className="w-3 h-0 border-t-2 border-dotted border-yellow-300 inline-block shrink-0" />
    },
    {
      key: 'railCurrent',
      label: 'Ferrovias Operacionais',
      swatch: <span className="w-3 h-0.5 bg-orange-500 inline-block shrink-0" />
    },
    {
      key: 'railFutureAndIntl',
      label: 'Futuras · Bioceânicas · Internacionais',
      swatch: <span className="w-3 h-0 border-t-2 border-dashed border-rose-400 inline-block shrink-0" />
    },
    {
      key: 'intermodalAxes',
      label: 'Interligação entre Bacias (H & V)',
      swatch: <span className="w-3 h-0 border-t-2 border-dotted border-purple-400 inline-block shrink-0" />
    },
    {
      key: 'scifiIA',
      label: 'Sci-Fi IA · Rotas Continentais (BR & EUA)',
      swatch: <span className="w-3 h-0 border-t-2 border-dashed border-[#00f5d4] inline-block shrink-0" />
    },
    {
      key: 'assetsAndNodes',
      label: 'Minas, H₂O & Portos',
      swatch: <span className="w-2 h-2 rounded-full bg-red-500 inline-block shrink-0" />
    }
  ];

  return (
    <div className={twMerge('relative w-full flex flex-col gap-3 font-mono select-none', className)}>
      <div className="relative w-full bg-[#030912] overflow-visible rounded-[3px] border border-[#d4af6a]/28 shadow-[0_18px_50px_rgba(0,0,0,0.55)] flex flex-col">
        {/* Barra Superior Única de Luxo com Menu Hambúrguer de Camadas & Tela */}
        <div className="flex flex-wrap items-center justify-between px-3.5 py-2.5 bg-[#050d1a] border-b border-slate-800/90 z-30 gap-2 rounded-t-[3px]">
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="w-7 h-7 rounded-[3px] bg-[#0a1424] border border-[#d4af6a]/45 flex items-center justify-center shrink-0">
              <Globe size={14} className="text-[#d4af6a]" />
            </div>
            <div className="min-w-0">
              <div className="text-xs font-bold text-white tracking-wider uppercase truncate">
                Atlas Mundial · BR ({brCount} UF) &amp; EUA ({usCount})
              </div>
              <div className="text-[9px] text-slate-400 tracking-wider uppercase truncate hidden sm:block">
                {scopedCorridors.length} corredores · {activeLayersCount}/{totalLayersCount} camadas ativas · Natural Earth 50m / 10m + Sci-Fi IA
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0" ref={controlsRef}>
            {/* Seletor compacto BR / EUA / Ambos */}
            <div className="flex items-center gap-0.5 bg-[#02070f] p-0.5 rounded-[3px] border border-slate-700/80 text-[10px]">
              {(
                [
                  { id: 'BOTH', label: 'BR + EUA' },
                  { id: 'BR', label: 'Brasil' },
                  { id: 'US', label: 'EUA' }
                ] as const
              ).map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => onChangeCountryScope(opt.id)}
                  className={clsx(
                    'px-2.5 py-1 rounded-[3px] font-bold transition-colors whitespace-nowrap shrink-0 cursor-pointer',
                    countryScope === opt.id
                      ? opt.id === 'BR'
                        ? 'bg-emerald-700 text-white'
                        : opt.id === 'US'
                        ? 'bg-blue-700 text-white'
                        : 'bg-[#d4af6a] text-[#050a12]'
                      : 'text-slate-400 hover:text-white'
                  )}
                >
                  {opt.label}
                </button>
              ))}
            </div>

            {/* Menu Hambúrguer: Camadas & Tela */}
            <div className="relative">
              <button
                type="button"
                onClick={() => setControlsOpen((prev) => !prev)}
                aria-expanded={controlsOpen}
                aria-label="Abrir controles de camadas e tela do mapa"
                className={clsx(
                  'px-3 py-1.5 rounded-[3px] border text-[10px] font-bold uppercase tracking-[0.12em] flex items-center gap-1.5 transition-colors whitespace-nowrap shrink-0 cursor-pointer',
                  controlsOpen
                    ? 'bg-[#d4af6a] text-[#050a12] border-[#d4af6a]'
                    : 'bg-[#091526] hover:bg-[#10203a] text-[#f3deb3] border-[#d4af6a]/45'
                )}
              >
                {controlsOpen ? <X size={13} /> : <SlidersHorizontal size={13} />}
                <span>Camadas &amp; Tela</span>
                <span
                  className={clsx(
                    'px-1 py-0.2 rounded-[2px] text-[9px] tabular-nums',
                    controlsOpen ? 'bg-[#050a12]/20 text-[#050a12]' : 'bg-slate-900 text-[#d4af6a]'
                  )}
                >
                  {activeLayersCount}/{totalLayersCount}
                </span>
              </button>

              {controlsOpen && (
                <div
                  role="menu"
                  className="absolute right-0 top-[calc(100%+8px)] w-[290px] sm:w-[320px] bg-[#050c17]/98 border border-[#d4af6a]/35 rounded-[3px] shadow-[0_20px_50px_rgba(0,0,0,0.85)] backdrop-blur-xl p-3 flex flex-col gap-3 z-50"
                >
                  <div className="flex flex-col gap-1.5">
                    <div className="flex items-center justify-between">
                      <span className="text-[9px] uppercase tracking-[0.18em] text-[#d4af6a] font-bold">
                        Camadas Cartográficas
                      </span>
                      <button
                        type="button"
                        onClick={handleEnableAllLayers}
                        className="text-[9px] text-slate-300 hover:text-[#f3deb3] underline underline-offset-2 cursor-pointer"
                      >
                        Exibir Todas
                      </button>
                    </div>

                    <div className="flex flex-col gap-1">
                      {layerOptions.map((opt) => {
                        const isOn = layers[opt.key];
                        return (
                          <button
                            key={opt.key}
                            type="button"
                            role="menuitemcheckbox"
                            aria-checked={isOn}
                            onClick={() => toggleLayer(opt.key)}
                            className={clsx(
                              'w-full flex items-center justify-between gap-2 px-2.5 py-1.5 rounded-[3px] border text-[11px] transition-colors cursor-pointer text-left',
                              isOn
                                ? 'bg-[#0a1a2e] border-[#d4af6a]/35 text-white'
                                : 'bg-[#040a14] border-slate-800/80 text-slate-500 hover:text-slate-300'
                            )}
                          >
                            <span className="flex items-center gap-2 min-w-0">
                              {opt.swatch}
                              <span className="truncate">{opt.label}</span>
                            </span>
                            <span
                              className={clsx(
                                'w-4 h-4 rounded-[2px] border flex items-center justify-center shrink-0',
                                isOn
                                  ? 'bg-[#d4af6a] border-[#d4af6a] text-[#050a12]'
                                  : 'border-slate-700 bg-transparent'
                              )}
                            >
                              {isOn && <Check size={11} strokeWidth={3} />}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Resolução do Canvas */}
                  <div className="flex flex-col gap-1.5 pt-2.5 border-t border-slate-800/80">
                    <span className="text-[9px] uppercase tracking-[0.18em] text-[#d4af6a] font-bold">
                      Proporção da Tela
                    </span>
                    <div className="grid grid-cols-3 gap-1 text-[10px]">
                      <button
                        type="button"
                        onClick={() => setCanvasMode('LANDSCAPE')}
                        className={clsx(
                          'py-1.5 rounded-[3px] border font-semibold flex items-center justify-center gap-1 transition-colors cursor-pointer',
                          canvasMode === 'LANDSCAPE'
                            ? 'bg-[#d4af6a] text-[#050a12] border-[#d4af6a]'
                            : 'bg-[#071120] text-slate-300 border-slate-800 hover:border-slate-600'
                        )}
                      >
                        <Scan size={11} />
                        <span>Mundial</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => setCanvasMode('FIT')}
                        className={clsx(
                          'py-1.5 rounded-[3px] border font-semibold flex items-center justify-center gap-1 transition-colors cursor-pointer',
                          canvasMode === 'FIT'
                            ? 'bg-[#d4af6a] text-[#050a12] border-[#d4af6a]'
                            : 'bg-[#071120] text-slate-300 border-slate-800 hover:border-slate-600'
                        )}
                      >
                        <Maximize2 size={11} />
                        <span>Adaptar</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => setCanvasMode('NATIVE')}
                        className={clsx(
                          'py-1.5 rounded-[3px] border font-semibold flex items-center justify-center transition-colors cursor-pointer',
                          canvasMode === 'NATIVE'
                            ? 'bg-[#d4af6a] text-[#050a12] border-[#d4af6a]'
                            : 'bg-[#071120] text-slate-300 border-slate-800 hover:border-slate-600'
                        )}
                      >
                        <span>1440×860</span>
                      </button>
                    </div>
                  </div>

                  {/* Atalho Gov, Leis & Pesquisa */}
                  <button
                    type="button"
                    onClick={() => {
                      setControlsOpen(false);
                      onNavigatePage?.('legal');
                    }}
                    className="w-full py-2 rounded-[3px] bg-amber-950/50 hover:bg-amber-900/60 text-amber-200 border border-[#d4af6a]/40 text-[10px] font-bold uppercase tracking-wider flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                  >
                    <Scale size={12} />
                    <span>Abrir Gov, Leis &amp; Pesquisa</span>
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Renderização do Mapa Mundial */}
        <div className="relative w-full flex flex-col items-center justify-center bg-[#02070f] overflow-hidden rounded-b-[3px]">
          <div className="w-full bg-[#040c18] border-b border-slate-800/80 px-3 py-1 flex items-center justify-between text-[9px] text-slate-500 font-mono select-none">
            <span>160°O [OCEANO PACÍFICO]</span>
            <span className="text-blue-400/90 font-semibold">96°O [EUA · 50+DC]</span>
            <span className="text-emerald-400/90 font-semibold">52°O [BRASIL · 27 UF]</span>
            <span>0° [ATLÂNTICO / EUROPA]</span>
            <span className="hidden sm:inline">120°L [ÁSIA / PACÍFICO OESTE]</span>
          </div>

          <div
            className={clsx(
              'relative overflow-hidden transition-all duration-300 flex items-center justify-center',
              canvasMode === 'LANDSCAPE' && [
                'w-full aspect-[16/8.5]',
                'min-h-[460px] max-h-[76vh]',
                'my-1 rounded-[3px] border border-slate-800/80 shadow-2xl bg-[#02070f]'
              ],
              canvasMode === 'FIT' && 'w-full h-[600px] lg:h-[740px]',
              canvasMode === 'NATIVE' &&
                'w-[1440px] h-[860px] overflow-auto border border-[#d4af6a]/40 my-4 shadow-2xl rounded-[3px]'
            )}
          >
            {/* Moldura nos cantos */}
            <div className="absolute top-2 left-2 w-5 h-5 border-t border-l border-[#d4af6a]/70 pointer-events-none z-10"></div>
            <div className="absolute top-2 right-2 w-5 h-5 border-t border-r border-[#d4af6a]/70 pointer-events-none z-10"></div>
            <div className="absolute bottom-2 left-2 w-5 h-5 border-b border-l border-[#d4af6a]/70 pointer-events-none z-10"></div>
            <div className="absolute bottom-2 right-2 w-5 h-5 border-b border-r border-[#d4af6a]/70 pointer-events-none z-10"></div>

            {/* Rótulo de base restrita */}
            <div className="absolute bottom-3 left-4 pointer-events-none z-10 text-[9px] text-slate-400 font-mono tracking-wider flex items-center gap-1.5 bg-[#050c17]/90 px-2.5 py-0.5 rounded-[3px] border border-slate-800/80">
              <span>BASE MUNDIAL · PESQUISA: BRASIL (27 UF) &amp; ESTADOS UNIDOS (50+DC)</span>
            </div>

            <ComposableMap
              width={1440}
              height={760}
              projection="geoEquirectangular"
              projectionConfig={{
                scale: 228,
                center: DEFAULT_CENTER
              }}
              className="w-full h-full cursor-grab active:cursor-grabbing select-none"
            >
              <ZoomableGroup
                zoom={position.zoom}
                center={position.coordinates}
                maxZoom={12}
                minZoom={0.9}
                translateExtent={[
                  [-320, -240],
                  [1760, 1000]
                ]}
                onMoveEnd={(newPos) => {
                  if (newPos?.coordinates) {
                    setPosition({
                      coordinates: newPos.coordinates,
                      zoom: newPos.zoom ?? 1
                    });
                  } else if (newPos?.zoom) {
                    setPosition((prev) => ({
                      ...prev,
                      zoom: newPos.zoom
                    }));
                  }
                }}
              >
                <Graticule stroke="#08182e" strokeWidth={0.45} step={[30, 30]} />

                {/* 1. Mapa Mundial Completo (177 países) — Apenas EUA e Brasil destacados como países de pesquisa */}
                {worldGeo && (
                  <Geographies geography={worldGeo as any}>
                    {({ geographies }) =>
                      geographies.map((geo: any) => {
                      const name = geo.properties?.name;
                      const isUSA = name === 'United States of America';
                      const isBrazil = name === 'Brazil';
                      const isAntarctica = name === 'Antarctica';

                      const isUSActive = isUSA && (countryScope === 'BOTH' || countryScope === 'US');
                      const isBRActive = isBrazil && (countryScope === 'BOTH' || countryScope === 'BR');

                      let fill = '#071423';
                      let stroke = '#132a45';
                      let strokeWidth = 0.45;

                      if (isAntarctica) {
                        fill = '#040d18';
                        stroke = '#0d1f35';
                        strokeWidth = 0.35;
                      } else if (isUSActive) {
                        fill = '#0d2b45';
                        stroke = '#3b82f6';
                        strokeWidth = 1.1;
                      } else if (isBRActive) {
                        fill = '#0a332b';
                        stroke = '#10b981';
                        strokeWidth = 1.1;
                      } else if (isUSA || isBrazil) {
                        fill = '#091a2c';
                        stroke = '#1e3a5f';
                        strokeWidth = 0.7;
                      }

                      return (
                        <Geography
                          key={geo.rsmKey}
                          geography={geo}
                          fill={fill}
                          stroke={stroke}
                          strokeWidth={strokeWidth}
                          vectorEffect="non-scaling-stroke"
                          className="outline-none transition-colors"
                          style={{ outline: 'none' }}
                        />
                      );
                    })
                  }
                  </Geographies>
                )}

                {/* 2. Rótulos sutis dos Oceanos Globais */}
                <Marker coordinates={[-145, 8]}>
                  <text
                    textAnchor="middle"
                    className="fill-cyan-500/35 font-mono text-[14px] tracking-[0.3em] pointer-events-none select-none"
                  >
                    OCEANO PACÍFICO
                  </text>
                </Marker>
                <Marker coordinates={[-30, 14]}>
                  <text
                    textAnchor="middle"
                    className="fill-sky-400/35 font-mono text-[13px] tracking-[0.28em] pointer-events-none select-none"
                  >
                    OCEANO ATLÂNTICO
                  </text>
                </Marker>
                <Marker coordinates={[78, -22]}>
                  <text
                    textAnchor="middle"
                    className="fill-indigo-400/30 font-mono text-[13px] tracking-[0.28em] pointer-events-none select-none"
                  >
                    OCEANO ÍNDICO
                  </text>
                </Marker>
                <Marker coordinates={[15, 50]}>
                  <text
                    textAnchor="middle"
                    className="fill-slate-500/40 font-mono text-[10px] tracking-[0.2em] pointer-events-none select-none"
                  >
                    EUROPA
                  </text>
                </Marker>
                <Marker coordinates={[95, 45]}>
                  <text
                    textAnchor="middle"
                    className="fill-slate-500/40 font-mono text-[10px] tracking-[0.2em] pointer-events-none select-none"
                  >
                    ÁSIA
                  </text>
                </Marker>
                <Marker coordinates={[22, 6]}>
                  <text
                    textAnchor="middle"
                    className="fill-slate-500/35 font-mono text-[10px] tracking-[0.2em] pointer-events-none select-none"
                  >
                    ÁFRICA
                  </text>
                </Marker>

                {/* 3A. Divisas dos 50 Estados dos EUA + DC (carregado separadamente do Brasil) */}
                {showUSStates && usStates && (
                  <Geographies geography={usStates.geoJson as any}>
                    {({ geographies }) =>
                      geographies.map((geo: any) => {
                        const sigla: string = geo.properties?.sigla || '';
                        const isDC = sigla === 'DC';
                        const isSelected = selectedStateKey === `US-${sigla}`;
                        const stateMeta = usStateBySigla.get(sigla);

                        return (
                          <Geography
                            key={`us-${geo.rsmKey}`}
                            geography={geo}
                            onClick={() => handleSelectState('US', sigla)}
                            onMouseEnter={() => {
                              if (stateMeta) {
                                setHoveredLabel({
                                  title: `EUA · ${stateMeta.name} (${stateMeta.sigla})`,
                                  subtitle: `Capital: ${stateMeta.capital} · Região ${stateMeta.regionName}`,
                                  detail: `Hubs: ${stateMeta.railHubs.join(', ')}`,
                                  accentClass: isDC ? 'text-amber-300' : 'text-blue-300'
                                });
                              }
                            }}
                            onMouseLeave={() => setHoveredLabel(null)}
                            fill={isSelected ? '#1d4ed8' : isDC ? '#78350f' : '#10365c'}
                            fillOpacity={isSelected ? 0.85 : isDC ? 0.9 : 0.45}
                            stroke={isSelected ? '#fde047' : isDC ? '#fbbf24' : '#38bdf8'}
                            strokeWidth={isSelected ? 1.8 : 0.55}
                            vectorEffect="non-scaling-stroke"
                            className="outline-none cursor-pointer transition-colors hover:fill-[#1e4e79]"
                            style={{ outline: 'none' }}
                          />
                        );
                      })
                    }
                  </Geographies>
                )}

                {/* 3B. Divisas dos 26 Estados Brasileiros + DF (carregado separadamente dos EUA, winding validado no back-end) */}
                {showBRStates && brStates && (
                  <Geographies geography={brStates.geoJson as any}>
                    {({ geographies }) =>
                      geographies.map((geo: any) => {
                        const sigla: string = geo.properties?.sigla || '';
                        const isDF = sigla === 'DF';
                        const isSelected = selectedStateKey === `BR-${sigla}`;
                        const stateMeta = brStateBySigla.get(sigla);

                        return (
                          <Geography
                            key={`br-${geo.rsmKey}`}
                            geography={geo}
                            onClick={() => handleSelectState('BR', sigla)}
                            onMouseEnter={() => {
                              if (stateMeta) {
                                setHoveredLabel({
                                  title: `BR · ${stateMeta.name} (${stateMeta.sigla})`,
                                  subtitle: `Capital: ${stateMeta.capital} · Região ${stateMeta.regionName}`,
                                  detail: `Hubs: ${stateMeta.railHubs.join(', ')}`,
                                  accentClass: isDF ? 'text-amber-300' : 'text-emerald-300'
                                });
                              }
                            }}
                            onMouseLeave={() => setHoveredLabel(null)}
                            fill={isSelected ? '#047857' : isDF ? '#78350f' : '#0f4739'}
                            fillOpacity={isSelected ? 0.85 : isDF ? 0.9 : 0.48}
                            stroke={isSelected ? '#fde047' : isDF ? '#fbbf24' : '#34d399'}
                            strokeWidth={isSelected ? 1.8 : 0.55}
                            vectorEffect="non-scaling-stroke"
                            className="outline-none cursor-pointer transition-colors hover:fill-[#115e4b]"
                            style={{ outline: 'none' }}
                          />
                        );
                      })
                    }
                  </Geographies>
                )}

                {/* 3C. Rede Fluvial & Lagos Reais da América do Sul / Brasil (Natural Earth 10m — precisão ~85-90%+) */}
                {layers.rivers && (countryScope === 'BOTH' || countryScope === 'BR') && saRivers && (
                  <>
                    <Geographies geography={saRivers.lakesGeoJson as any}>
                      {({ geographies }) =>
                        geographies.map((geo: any) => (
                          <Geography
                            key={`sa-lake-${geo.rsmKey}`}
                            geography={geo}
                            fill="#0ea5e9"
                            fillOpacity={0.42}
                            stroke="#38bdf8"
                            strokeWidth={0.4}
                            vectorEffect="non-scaling-stroke"
                            className="pointer-events-none outline-none"
                            style={{ outline: 'none' }}
                          />
                        ))
                      }
                    </Geographies>
                    <Geographies geography={saRivers.riversGeoJson as any}>
                      {({ geographies }) =>
                        geographies.map((geo: any) => {
                          const isMajor = Boolean(geo.properties?.major);
                          return (
                            <Geography
                              key={`sa-riv-${geo.rsmKey}`}
                              geography={geo}
                              fill="none"
                              stroke={isMajor ? '#38bdf8' : '#0284c7'}
                              strokeOpacity={isMajor ? 0.62 : 0.38}
                              strokeWidth={isMajor ? 0.85 : 0.45}
                              vectorEffect="non-scaling-stroke"
                              className="pointer-events-none outline-none"
                              style={{ outline: 'none' }}
                            />
                          );
                        })
                      }
                    </Geographies>
                  </>
                )}

                {/* 3D. Rede Fluvial & Grandes Lagos Reais dos EUA & Canadá (Natural Earth 10m) */}
                {layers.rivers && (countryScope === 'BOTH' || countryScope === 'US') && naRivers && (
                  <>
                    <Geographies geography={naRivers.lakesGeoJson as any}>
                      {({ geographies }) =>
                        geographies.map((geo: any) => (
                          <Geography
                            key={`na-lake-${geo.rsmKey}`}
                            geography={geo}
                            fill="#0ea5e9"
                            fillOpacity={0.45}
                            stroke="#38bdf8"
                            strokeWidth={0.45}
                            vectorEffect="non-scaling-stroke"
                            className="pointer-events-none outline-none"
                            style={{ outline: 'none' }}
                          />
                        ))
                      }
                    </Geographies>
                    <Geographies geography={naRivers.riversGeoJson as any}>
                      {({ geographies }) =>
                        geographies.map((geo: any) => {
                          const isMajor = Boolean(geo.properties?.major);
                          return (
                            <Geography
                              key={`na-riv-${geo.rsmKey}`}
                              geography={geo}
                              fill="none"
                              stroke={isMajor ? '#38bdf8' : '#0284c7'}
                              strokeOpacity={isMajor ? 0.64 : 0.4}
                              strokeWidth={isMajor ? 0.85 : 0.45}
                              vectorEffect="non-scaling-stroke"
                              className="pointer-events-none outline-none"
                              style={{ outline: 'none' }}
                            />
                          );
                        })
                      }
                    </Geographies>
                  </>
                )}

                {/* 4. Hidrovias Interiores Navegáveis (EUA & Brasil — sobrepostas aos rios reais) */}
                {riverCorridors.map((corridor) =>
                  renderCorridorLine(corridor, {
                    stroke: '#7dd3fc',
                    strokeWidth: 1.55,
                    opacity: 0.92,
                    accentClass: 'text-sky-300',
                    subtitle: corridor.countryScope === 'BR' ? 'Hidrovia Brasileira (ANTAQ/DNIT · NE 10m)' : 'Hidrovia EUA / Grandes Lagos (USACE)'
                  })
                )}

                {/* 5. Rotas Marítimas Globais & Nacionais (Santos, Amazônia–México–Pacífico, Magalhães) */}
                {maritimeCorridors.map((corridor) => {
                  const isAmazonMexicoPac = corridor.id === 'br-mar-amazonia-mexico-pacifico';
                  const isSantosApproach = corridor.id === 'br-mar-santos-entradas-saidas';
                  const isMagalhaes = corridor.id === 'br-mar-cone-sul-magalhaes';
                  const isPacific =
                    corridor.id.includes('pacific') ||
                    corridor.id.includes('asia-west') ||
                    corridor.id === 'global-mar-us-asia-full';
                  const isBilateral = corridor.countryScope === 'BOTH';

                  const stroke = isAmazonMexicoPac
                    ? '#f59e0b'
                    : isSantosApproach
                    ? '#06b6d4'
                    : isMagalhaes
                    ? '#fb7185'
                    : isBilateral
                    ? '#2dd4bf'
                    : isPacific
                    ? '#fde047'
                    : '#22d3ee';

                  const dashArray = isAmazonMexicoPac
                    ? '6 2.5'
                    : isSantosApproach
                    ? '3 1.8'
                    : isMagalhaes
                    ? '4 2.5'
                    : isPacific
                    ? '5 3'
                    : isBilateral
                    ? '6 2.5'
                    : '4 2.5';

                  const subtitle = isAmazonMexicoPac
                    ? 'Rota Marítima Amazônia → Estreito de Yucatán/México → Panamá → Pacífico Sul'
                    : isSantosApproach
                    ? 'Canais de Entrada/Saída — Porto de Santos & Portos de Minério'
                    : isMagalhaes
                    ? 'Rota Austral Sul → Estreito de Magalhães → Pacífico (Chile/Peru)'
                    : isBilateral
                    ? 'Rota Marítima Bilateral / Interoceânica'
                    : isPacific
                    ? 'Rota Marítima Oceano Pacífico'
                    : 'Rota Marítima Oceano Atlântico / Índico';

                  return renderCorridorLine(corridor, {
                    stroke,
                    strokeWidth: isAmazonMexicoPac || isSantosApproach ? 1.65 : isBilateral ? 1.5 : 1.25,
                    dashArray,
                    opacity: 0.96,
                    accentClass: isAmazonMexicoPac
                      ? 'text-amber-300'
                      : isMagalhaes
                      ? 'text-rose-300'
                      : isPacific
                      ? 'text-yellow-300'
                      : isBilateral
                      ? 'text-teal-300'
                      : 'text-cyan-300',
                    subtitle
                  });
                })}

                {/* 6. Eixos Intermodais H & V */}
                {intermodalCorridors.map((corridor) =>
                  renderCorridorLine(corridor, {
                    stroke: '#c084fc',
                    strokeWidth: 1.2,
                    dashArray: '2.2 2.2',
                    opacity: 0.85,
                    accentClass: 'text-purple-300',
                    subtitle: `Integração ${corridor.axisOrientation === 'HORIZONTAL' ? 'Horizontal (L–O)' : 'Vertical (N–S)'}`
                  })
                )}

                {/* 7. Malha Ferroviária Operacional (Classe I EUA & Troncos BR) */}
                {currentRailCorridors.map((corridor) =>
                  renderCorridorLine(corridor, {
                    stroke: '#f97316',
                    strokeWidth: 1.45,
                    opacity: 0.95,
                    accentClass: 'text-orange-300',
                    subtitle: corridor.countryScope === 'BR' ? 'Ferrovia Operacional (Brasil)' : 'Ferrovia Classe I (EUA)'
                  })
                )}

                {/* 8. Futuras, 3 Bioceânicas (Chancay / CFBI / Capricórnio) & Conexões Internacionais */}
                {futureAndIntlCorridors.map((corridor) => {
                  const isChancay = corridor.id === 'br-bio-central-peru-chancay';
                  const isCFBI = corridor.id === 'br-bio-cfbi-bolivia';
                  const isBioceanic = corridor.category === 'rail_bioceanic';
                  const isIntl = corridor.category === 'rail_international';
                  const stroke = isChancay
                    ? '#f43f5e'
                    : isCFBI
                    ? '#facc15'
                    : isBioceanic
                    ? '#fb7185'
                    : isIntl
                    ? '#e879f9'
                    : '#34d399';
                  return renderCorridorLine(corridor, {
                    stroke,
                    strokeWidth: isBioceanic ? 1.85 : 1.35,
                    dashArray: isChancay ? '7 2.5' : isCFBI ? '4 2' : isBioceanic ? '6 2.5' : isIntl ? '4 2.5' : '5 3',
                    opacity: 0.96,
                    accentClass: isCFBI
                      ? 'text-yellow-300'
                      : isBioceanic
                      ? 'text-rose-300'
                      : isIntl
                      ? 'text-fuchsia-300'
                      : 'text-emerald-300',
                    subtitle: isChancay
                      ? 'Bioceânico Brasil–Peru (EF-354 → Porto de Chancay)'
                      : isCFBI
                      ? 'Bioceânico Central CFBI (BR–Bolívia → Ilo/Arica)'
                      : isBioceanic
                      ? 'Corredor Bioceânico (Pacífico ↔ Atlântico)'
                      : isIntl
                      ? 'Conexão Ferroviária / Rota Internacional MPO'
                      : 'Projeto Ferroviário Futuro / HSR / Extensão Sul'
                  });
                })}

                {/* 8B. Soluções Continentais Imaginadas "Sci-Fi IA" (Hidrovias & Novas Malhas Férreas BR↔SA e EUA↔Canadá) */}
                {scifiIAWaterways.map((corridor) =>
                  renderCorridorLine(corridor, {
                    stroke: '#00f5d4',
                    strokeWidth: 1.9,
                    dashArray: '8 2.5 2 2.5',
                    opacity: 0.96,
                    accentClass: 'text-[#00f5d4]',
                    subtitle:
                      corridor.countryScope === 'BR'
                        ? 'Sci-Fi IA · Hidrovia Continental (BR cruzando América do Sul)'
                        : 'Sci-Fi IA · Hidrovia Continental (EUA cruzando Canadá)'
                  })
                )}
                {scifiIARails.map((corridor) =>
                  renderCorridorLine(corridor, {
                    stroke: '#a78bfa',
                    strokeWidth: 1.95,
                    dashArray: '10 3 2.5 3',
                    opacity: 0.96,
                    accentClass: 'text-violet-300',
                    subtitle:
                      corridor.countryScope === 'BR'
                        ? 'Sci-Fi IA · Nova Malha Férrea (BR cruzando América do Sul)'
                        : 'Sci-Fi IA · Nova Malha Férrea (EUA cruzando Canadá)'
                  })
                )}

                {/* 9. Nós Estratégicos & Destinos Portuários Globais */}
                {layers.assetsAndNodes &&
                  scopedNodes.map((node) => {
                    const isSelected = inspection?.kind === 'NODE' && inspection.node.id === node.id;
                    const isPacific = node.ocean === 'PACÍFICO';
                    const isBorder = node.kind === 'BORDER_HUB';
                    const color = isPacific
                      ? '#fde047'
                      : isBorder
                      ? '#e879f9'
                      : node.kind === 'INTERMODAL_HUB'
                      ? '#fb923c'
                      : '#22d3ee';

                    return (
                      <Marker
                        key={node.id}
                        coordinates={node.coordinates}
                        onClick={() => handleSelectNode(node)}
                        onMouseEnter={() =>
                          setHoveredLabel({
                            title: node.name,
                            subtitle: `${node.country}${node.uf ? ` · ${node.uf}` : ''}${node.ocean ? ` · ${node.ocean}` : ''}`,
                            detail: node.role,
                            accentClass: isPacific ? 'text-yellow-300' : isBorder ? 'text-fuchsia-300' : 'text-cyan-300'
                          })
                        }
                        onMouseLeave={() => setHoveredLabel(null)}
                        className="cursor-pointer"
                      >
                        <rect
                          x={isSelected ? -3.6 : -2.1}
                          y={isSelected ? -3.6 : -2.1}
                          width={isSelected ? 7.2 : 4.2}
                          height={isSelected ? 7.2 : 4.2}
                          transform="rotate(45)"
                          fill={color}
                          stroke="#020811"
                          strokeWidth={0.7}
                        />
                      </Marker>
                    );
                  })}

                {/* 10. Ativos Estratégicos (SOMENTE Brasil e EUA) */}
                {layers.assetsAndNodes &&
                  mapAssets.map((asset) => {
                    const isSelected =
                      (inspection?.kind === 'ASSET' && inspection.asset.id === asset.id) ||
                      (!inspection && selectedAsset?.id === asset.id);
                    const isMineral = asset.type === 'Mineral';
                    const isSovereign = asset.type === 'Sovereign';

                    let color = '#f59e0b';
                    if (isMineral) color = '#ef4444';
                    else if (asset.type === 'Water') color = '#38bdf8';

                    return (
                      <Marker
                        key={asset.id}
                        coordinates={asset.coordinates}
                        onClick={() => handleFocusAsset(asset)}
                        onMouseEnter={() =>
                          setHoveredLabel({
                            title: `${asset.countryCode} · ${asset.name}`,
                            subtitle: asset.capital
                              ? `Capital: ${asset.capital}`
                              : `${asset.country} · ${asset.region}`,
                            detail: formatCoordinates(asset.coordinates),
                            accentClass: isMineral
                              ? 'text-red-300'
                              : isSovereign
                              ? 'text-amber-300'
                              : 'text-sky-300'
                          })
                        }
                        onMouseLeave={() => setHoveredLabel(null)}
                        className="cursor-pointer"
                      >
                        {isSovereign ? (
                          <>
                            <polygon
                              points={isSelected ? '0,-8.5 8.5,0 0,8.5 -8.5,0' : '0,-5.8 5.8,0 0,5.8 -5.8,0'}
                              fill="transparent"
                              stroke={color}
                              strokeWidth={isSelected ? 1.8 : 1.2}
                            />
                            <circle
                              r={isSelected ? 3.8 : 2.6}
                              fill={color}
                              stroke={isSelected ? '#ffffff' : '#030b14'}
                              strokeWidth={0.8}
                            />
                          </>
                        ) : (
                          <>
                            <circle
                              r={isSelected ? 7.2 : 4.6}
                              fill="transparent"
                              stroke={color}
                              strokeWidth={isSelected ? 1.6 : 0.95}
                              opacity={0.85}
                            />
                            <circle
                              r={isSelected ? 3.8 : 2.4}
                              fill={color}
                              stroke={isSelected ? '#ffffff' : '#030b14'}
                              strokeWidth={0.75}
                            />
                          </>
                        )}
                      </Marker>
                    );
                  })}
              </ZoomableGroup>
            </ComposableMap>

            {/* HUD */}
            <MapHUD
              selectedAsset={selectedAsset}
              inspection={inspection}
              countryScope={countryScope}
              zoom={position.zoom}
            />

            {/* Controles de Zoom e Reset */}
            <div className="absolute top-4 left-4 z-20 flex flex-col gap-1 bg-[#050c17]/92 border border-[#d4af6a]/30 rounded-[3px] p-1 backdrop-blur-sm shadow-xl">
              <button
                type="button"
                onClick={handleZoomIn}
                title="Aproximar (+)"
                className="p-1.5 rounded-[3px] hover:bg-[#0d1c33] text-slate-300 hover:text-[#f3deb3] transition-colors cursor-pointer"
              >
                <Plus size={15} />
              </button>
              <button
                type="button"
                onClick={handleZoomOut}
                title="Afastar (-)"
                className="p-1.5 rounded-[3px] hover:bg-[#0d1c33] text-slate-300 hover:text-[#f3deb3] transition-colors cursor-pointer"
              >
                <Minus size={15} />
              </button>
              <button
                type="button"
                onClick={handleReset}
                title="Restaurar Mapa Mundial"
                className="p-1.5 rounded-[3px] hover:bg-[#0d1c33] text-slate-300 hover:text-[#f3deb3] transition-colors border-t border-slate-800 cursor-pointer"
              >
                <RotateCcw size={14} />
              </button>
            </div>

            {/* Tooltip ao Passar o Mouse */}
            {hoveredLabel && (
              <div className="absolute top-16 left-4 z-20 bg-[#050c17]/96 border border-[#d4af6a]/35 px-3.5 py-2.5 rounded-[3px] text-xs font-mono shadow-2xl backdrop-blur-md pointer-events-none max-w-[320px]">
                <div className={clsx('font-bold truncate', hoveredLabel.accentClass)}>
                  {hoveredLabel.title}
                </div>
                <p className="text-[10px] text-slate-300 mt-0.5">{hoveredLabel.subtitle}</p>
                {hoveredLabel.detail && (
                  <p className="text-[10px] text-slate-400 mt-1 line-clamp-2">{hoveredLabel.detail}</p>
                )}
              </div>
            )}

            {/* Legenda Cartográfica */}
            <div className="absolute bottom-4 right-4 z-20 flex-col gap-1.5 p-2.5 bg-[#050c17]/92 border border-[#d4af6a]/30 rounded-[3px] backdrop-blur-sm text-[10px] font-mono text-slate-300 shadow-xl hidden md:flex max-w-[290px]">
              <div className="text-[9px] uppercase text-[#d4af6a] font-bold border-b border-slate-800 pb-1 tracking-wider">
                Legenda Mundial (Dados BR & EUA)
              </div>
              <div className="flex items-center gap-2">
                <span className="w-3.5 h-2.5 border border-blue-400 bg-[#0d2b45] shrink-0"></span>
                <span>EUA (50 Estados + DC)</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="w-3.5 h-2.5 border border-emerald-400 bg-[#0a332b] shrink-0"></span>
                <span>Brasil (26 Estados + DF)</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="w-3.5 h-2.5 border border-slate-700 bg-[#071423] shrink-0"></span>
                <span>Demais países (contexto visual)</span>
              </div>
              <div className="flex items-center gap-2 pt-0.5 border-t border-slate-800/70">
                <span className="w-3.5 h-0.5 bg-sky-300 shrink-0"></span>
                <span>Hidrovias & Rios Reais (BR {saRiverCount} · EUA {naRiverCount})</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="w-3.5 h-0 border-t-2 border-dotted border-purple-400 shrink-0"></span>
                <span>Interligação entre Bacias (SNV/PNIH)</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="w-3.5 h-0.5 bg-orange-500 shrink-0"></span>
                <span>Ferrovias Operacionais</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="w-3.5 h-0 border-t-2 border-dashed border-emerald-400 shrink-0"></span>
                <span>Futuras (FICO/FIOL/Ferroeste/HSR)</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="w-3.5 h-0 border-t-2 border-dashed border-rose-500 shrink-0"></span>
                <span>Bioceânicos (Chancay / Capricórnio / Landbridge)</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="w-3.5 h-0 border-t-2 border-dotted border-teal-300 shrink-0"></span>
                <span>Rotas Oceânicas Globais & Cabotagem</span>
              </div>
              <div className="flex flex-col gap-1 pt-1 border-t border-violet-500/35">
                <span className="text-[9px] uppercase text-[#00f5d4] font-bold tracking-wider">
                  Legenda Sci-Fi IA · Rotas Terrestres
                </span>
                <div className="flex items-center gap-2">
                  <span className="w-3.5 h-0 border-t-2 border-dashed border-[#00f5d4] shrink-0"></span>
                  <span className="text-[#a5f3fc]">Sci-Fi IA · Hidrovias (BR→SA / EUA→CA)</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="w-3.5 h-0 border-t-2 border-dashed border-violet-400 shrink-0"></span>
                  <span className="text-violet-200">Sci-Fi IA · Malhas Férreas (BR→SA / EUA→CA)</span>
                </div>
              </div>
              <div className="flex items-center gap-2 pt-0.5 border-t border-slate-800/70">
                <span className="w-2.5 h-2.5 rounded-full bg-red-500 shrink-0"></span>
                <span>Mineração</span>
                <span className="w-2.5 h-2.5 rotate-45 bg-yellow-300 ml-1 shrink-0"></span>
                <span>Portos</span>
                <span className="w-2.5 h-2.5 rotate-45 bg-fuchsia-400 ml-1 shrink-0"></span>
                <span>Fronteira</span>
              </div>
            </div>
          </div>

          <div className="w-full bg-[#030d1a] border-t border-slate-800/80 px-3 py-1 flex items-center justify-between text-[9px] text-slate-500 font-mono select-none">
            <span>75°N [ÁRTICO / EUROPA NORTE]</span>
            <span>39°N [WASHINGTON, D.C.]</span>
            <span>0° [LINHA DO EQUADOR / AMAZONAS]</span>
            <span>15,8°S [BRASÍLIA]</span>
            <span>55°S [CABO HORN / ATLÂNTICO SUL]</span>
          </div>
        </div>
      </div>

      {/* Nova Legenda de Dados BR & EUA — Soluções Terrestres Continentais & Sci-Fi IA */}
      <div className="w-full bg-[#050c17]/95 border border-[#00f5d4]/30 rounded-[3px] p-3.5 sm:p-4 shadow-xl flex flex-col gap-3">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-2 pb-2.5 border-b border-slate-800/90">
          <div>
            <div className="text-[10px] uppercase tracking-[0.16em] text-[#00f5d4] font-bold">
              Nova Legenda de Dados BR &amp; EUA · Geografia Terrestre Continental
            </div>
            <p className="text-[11px] text-slate-400 font-sans mt-0.5">
              Separação explícita entre hidrovias/rios reais (Natural Earth 10m + USACE/ANTAQ) e soluções continentais imaginadas sob a legenda{' '}
              <span className="text-[#00f5d4] font-semibold">Sci-Fi IA</span> (BR cruzando países sul-americanos · EUA cruzando Canadá).
            </p>
          </div>
          <div className="flex items-center gap-2 flex-wrap shrink-0">
            <button
              type="button"
              onClick={() => toggleLayer('scifiIA')}
              className={clsx(
                'px-3 py-1.5 rounded-[3px] border text-[10px] font-bold uppercase tracking-wider transition-colors whitespace-nowrap shrink-0 cursor-pointer',
                layers.scifiIA
                  ? 'bg-[#00f5d4]/15 text-[#00f5d4] border-[#00f5d4]/60'
                  : 'bg-slate-900 text-slate-400 border-slate-700 hover:text-white'
              )}
            >
              {layers.scifiIA ? 'Ocultar Sci-Fi IA no Mapa' : 'Exibir Sci-Fi IA no Mapa'}
            </button>
            <button
              type="button"
              onClick={() => onNavigatePage?.('legal')}
              className="px-3 py-1.5 rounded-[3px] bg-violet-950/70 hover:bg-violet-900/80 text-violet-200 border border-violet-600/60 text-[10px] font-bold uppercase tracking-wider flex items-center gap-1.5 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Scale size={12} />
              <span>Explicação em Gov &amp; Leis</span>
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-2.5 text-[11px]">
          <div className="p-2.5 rounded-[3px] bg-[#041121] border border-sky-800/60 flex flex-col gap-1">
            <div className="flex items-center gap-2 font-bold text-sky-300">
              <span className="w-4 h-0.5 bg-sky-400 shrink-0" />
              <span>EUA · Hidrovias &amp; Rios Reais</span>
            </div>
            <p className="text-[10px] text-slate-400 font-sans leading-relaxed">
              {naRiverCount} rios e {naRivers?.lakeCount ?? 31} lagos reais (NE 10m) + 13 hidrovias USACE/MARAD (Mississippi, Ohio, MKARNS, Red, Erie/Hudson, GIWW, AIWW, Columbia–Snake, Yukon, Grandes Lagos).
            </p>
          </div>

          <div className="p-2.5 rounded-[3px] bg-[#041513] border border-emerald-800/60 flex flex-col gap-1">
            <div className="flex items-center gap-2 font-bold text-emerald-300">
              <span className="w-4 h-0.5 bg-emerald-400 shrink-0" />
              <span>BR · Hidrovias &amp; Rios Reais</span>
            </div>
            <p className="text-[10px] text-slate-400 font-sans leading-relaxed">
              {saRiverCount} rios e {saRivers?.lakeCount ?? 6} lagos reais (NE 10m) + bacias Amazônica, Madeira, Tapajós, Tocantins–Araguaia, São Francisco, Tietê–Paraná, Paraguai e Lagoa dos Patos.
            </p>
          </div>

          <div className="p-2.5 rounded-[3px] bg-[#03161b] border border-[#00f5d4]/45 flex flex-col gap-1">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2 font-bold text-[#00f5d4]">
                <span className="w-4 h-0 border-t-2 border-dashed border-[#00f5d4] shrink-0" />
                <span>Sci-Fi IA · Hidrovias</span>
              </div>
              <span className="text-[9px] text-slate-400">BR→SA · EUA→CA</span>
            </div>
            <p className="text-[10px] text-slate-300 font-sans leading-relaxed">
              Orinoco–Casiquiare–Amazonas–Prata, Huancabamba (Andes→Pacífico), Divisor Laurentiano (Mississippi→Baía de Hudson) e Grandes Lagos–Mackenzie (Ártico).
            </p>
          </div>

          <div className="p-2.5 rounded-[3px] bg-[#120b24] border border-violet-500/45 flex flex-col gap-1">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2 font-bold text-violet-300">
                <span className="w-4 h-0 border-t-2 border-dashed border-violet-400 shrink-0" />
                <span>Sci-Fi IA · Malhas Férreas</span>
              </div>
              <span className="text-[9px] text-slate-400">BR→SA · EUA→CA</span>
            </div>
            <p className="text-[10px] text-slate-300 font-sans leading-relaxed">
              Dorsal Sul-Americana (RS→Manaus→Bogotá→Darién→Panamá), Transandina Lítio/Nióbio (MG→Uyuni→Atacama→Chancay), EUA–Canadá–Alasca e Maglev Binacional.
            </p>
          </div>
        </div>
      </div>

      {/* Painel Inferior de Inspeção */}
      {showFooterTray && (
        <MapTacticalTray
          countryScope={countryScope}
          selectedAsset={selectedAsset}
          inspection={inspection}
          totalAssetsCount={mapAssets.length}
          mineralAssetsCount={mineralCount}
          waterAssetsCount={waterCount}
          corridorsCount={scopedCorridors.length}
          statesCount={activeStatesCount}
          onNavigatePage={onNavigatePage}
          onFocusRegion={handleFocusRegion}
        />
      )}
    </div>
  );
}
