import React, { useState, useEffect, useRef, useMemo, useCallback } from 'react';
import {
  Asset,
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
  SlidersHorizontal,
  X,
  Check,
  Menu,
  Eye,
  EyeOff,
  ChevronDown,
  ChevronUp,
  Layers,
  PanelBottom
} from 'lucide-react';
import { MapTacticalTray, MapFocusRegion } from './map/MapTacticalTray';
import { MapHUD } from './map/MapHUD';
import {
  MapVectorCanvas,
  MapHoverInfo,
  MapLayerVisibility
} from './map/MapVectorCanvas';

const DEFAULT_CENTER: [number, number] = [0, 14];
const INITIAL_WORLD_VIEW: { coordinates: [number, number]; zoom: number } = {
  coordinates: [0, 14],
  zoom: 1.0
};

function matchesScope(itemScope: CountryScope, activeScope: CountryScope): boolean {
  if (activeScope === 'BOTH') return true;
  return itemScope === 'BOTH' || itemScope === activeScope;
}

interface OverlayControlsVisibility {
  zoomButtons: boolean;
  hud: boolean;
  floatingLegend: boolean;
  coordinateRulers: boolean;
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
  showFooterTray = true
}: TacticalMapProps) {
  const [canvasMode, setCanvasMode] = useState<'LANDSCAPE' | 'FIT' | 'NATIVE'>('LANDSCAPE');

  const [layers, setLayers] = useState<MapLayerVisibility>({
    states: true,
    rivers: true,
    maritime: true,
    railCurrent: true,
    railFutureAndIntl: true,
    intermodalAxes: true,
    scifiIA: true,
    assetsAndNodes: true
  });

  const [overlays, setOverlays] = useState<OverlayControlsVisibility>({
    zoomButtons: true,
    hud: true,
    floatingLegend: true,
    coordinateRulers: true
  });

  // Painéis inferiores recolhidos por padrão para evitar scroll excessivo ao abrir o AtlasMundi
  const [showDataLegend, setShowDataLegend] = useState(false);
  const [showInspectionTray, setShowInspectionTray] = useState(false);

  const [position, setPosition] = useState<{ coordinates: [number, number]; zoom: number }>(
    INITIAL_WORLD_VIEW
  );
  const [inspection, setInspection] = useState<MapInspectionSelection | null>(null);
  const [hoveredLabel, setHoveredLabel] = useState<MapHoverInfo | null>(null);

  const [layersMenuOpen, setLayersMenuOpen] = useState(false);
  const [toolsMenuOpen, setToolsMenuOpen] = useState(false);
  const menusRef = useRef<HTMLDivElement>(null);

  const didMountRef = useRef(false);
  const lastSelectedIdRef = useRef<string | null>(selectedAsset?.id ?? null);

  useEffect(() => {
    if (!layersMenuOpen && !toolsMenuOpen) return;
    const handleClickOutside = (event: MouseEvent) => {
      if (menusRef.current && !menusRef.current.contains(event.target as Node)) {
        setLayersMenuOpen(false);
        setToolsMenuOpen(false);
      }
    };
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setLayersMenuOpen(false);
        setToolsMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [layersMenuOpen, toolsMenuOpen]);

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

  const mineralCount = useMemo(
    () => mapAssets.filter((a) => a.type === 'Mineral').length,
    [mapAssets]
  );
  const waterCount = useMemo(
    () => mapAssets.filter((a) => a.type === 'Water').length,
    [mapAssets]
  );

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

  // Foco externo vindo de Gov & Leis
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
    setShowInspectionTray(true);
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

  const toggleLayer = useCallback((key: keyof MapLayerVisibility) => {
    setLayers((prev) => ({ ...prev, [key]: !prev[key] }));
  }, []);

  const toggleOverlay = useCallback((key: keyof OverlayControlsVisibility) => {
    setOverlays((prev) => ({ ...prev, [key]: !prev[key] }));
  }, []);

  const allFloatingHidden =
    !overlays.zoomButtons &&
    !overlays.hud &&
    !overlays.floatingLegend &&
    !overlays.coordinateRulers;

  const handleToggleCleanMap = useCallback(() => {
    const nextVisible = allFloatingHidden;
    setOverlays({
      zoomButtons: nextVisible,
      hud: nextVisible,
      floatingLegend: nextVisible,
      coordinateRulers: nextVisible
    });
    if (!nextVisible) {
      setShowDataLegend(false);
      setShowInspectionTray(false);
    }
  }, [allFloatingHidden]);

  const handleEnableAllLayers = useCallback(() => {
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
  }, []);

  const handleFocusAsset = useCallback(
    (asset: Asset) => {
      lastSelectedIdRef.current = asset.id;
      setInspection({ kind: 'ASSET', asset });
      setPosition({
        coordinates: asset.coordinates,
        zoom: asset.type === 'Sovereign' ? 2.6 : 3.8
      });
      onSelectAsset(asset);
    },
    [onSelectAsset]
  );

  const handleSelectState = useCallback(
    (countryCode: 'US' | 'BR', sigla: string) => {
      const meta = countryCode === 'US' ? usStateBySigla.get(sigla) : brStateBySigla.get(sigla);
      if (!meta) return;
      setInspection({ kind: 'STATE', state: meta });
    },
    [usStateBySigla, brStateBySigla]
  );

  const handleSelectCorridor = useCallback((corridor: GeoCorridor) => {
    setInspection({ kind: 'CORRIDOR', corridor });
  }, []);

  const handleSelectNode = useCallback((node: StrategicNode) => {
    setInspection({ kind: 'NODE', node });
    setPosition((prev) => ({
      coordinates: node.coordinates,
      zoom: Math.max(prev.zoom, 2.4)
    }));
  }, []);

  const handleMoveEnd = useCallback(
    (newPos: { coordinates?: [number, number]; zoom?: number }) => {
      if (newPos?.coordinates) {
        setPosition({
          coordinates: newPos.coordinates,
          zoom: newPos.zoom ?? 1
        });
      } else if (newPos?.zoom) {
        setPosition((prev) => ({
          ...prev,
          zoom: newPos.zoom as number
        }));
      }
    },
    []
  );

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

  const handleFocusRegion = useCallback((region: MapFocusRegion) => {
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
  }, []);

  const selectedCorridorId = inspection?.kind === 'CORRIDOR' ? inspection.corridor.id : null;
  const selectedStateKey =
    inspection?.kind === 'STATE' ? `${inspection.state.countryCode}-${inspection.state.sigla}` : null;
  const selectedNodeId = inspection?.kind === 'NODE' ? inspection.node.id : null;
  const selectedAssetId =
    inspection?.kind === 'ASSET'
      ? inspection.asset.id
      : !inspection && selectedAsset
      ? selectedAsset.id
      : null;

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

  const saRiverCount = saRivers?.riverCount ?? 84;
  const naRiverCount = naRivers?.riverCount ?? 99;
  const activeLayersCount = Object.values(layers).filter(Boolean).length;
  const totalLayersCount = Object.keys(layers).length;
  const visibleOverlaysCount = Object.values(overlays).filter(Boolean).length;

  const layerOptions: {
    key: keyof MapLayerVisibility;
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
      label: `Hidrovias & Rios (BR ${saRiverCount} · EUA ${naRiverCount})`,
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
      label: 'Sci-Fi IA · Rotas Continentais',
      swatch: <span className="w-3 h-0 border-t-2 border-dashed border-[#00f5d4] inline-block shrink-0" />
    },
    {
      key: 'assetsAndNodes',
      label: 'Minas, H₂O & Portos',
      swatch: <span className="w-2 h-2 rounded-full bg-red-500 inline-block shrink-0" />
    }
  ];

  const activeTargetSummary = useMemo(() => {
    if (inspection?.kind === 'STATE') {
      return `${inspection.state.countryCode} · ${inspection.state.name} (${inspection.state.sigla})`;
    }
    if (inspection?.kind === 'CORRIDOR') {
      return `${inspection.corridor.shortCode} · ${inspection.corridor.name}`;
    }
    if (inspection?.kind === 'NODE') {
      return `Nó · ${inspection.node.name}`;
    }
    const assetTarget = inspection?.kind === 'ASSET' ? inspection.asset : selectedAsset;
    if (assetTarget) {
      return `${assetTarget.countryCode} · ${assetTarget.name}`;
    }
    return 'Clique em um estado, ferrovia, hidrovia ou polo no mapa para inspecionar';
  }, [inspection, selectedAsset]);

  return (
    <div className={twMerge('relative w-full flex flex-col gap-2 font-mono select-none', className)}>
      <div className="relative w-full bg-[#030912] overflow-visible rounded-[3px] border border-[#d4af6a]/28 shadow-[0_18px_50px_rgba(0,0,0,0.55)] flex flex-col">
        {/* Barra Superior Compacta com Dois Menus Hambúrguer (Camadas & Botões) */}
        <div className="flex flex-wrap items-center justify-between px-3 py-2 bg-[#050d1a] border-b border-slate-800/90 z-30 gap-2 rounded-t-[3px]">
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="w-7 h-7 rounded-[3px] bg-[#0a1424] border border-[#d4af6a]/45 flex items-center justify-center shrink-0">
              <Globe size={14} className="text-[#d4af6a]" />
            </div>
            <div className="min-w-0">
              <div className="text-xs font-bold text-white tracking-wider uppercase truncate">
                Atlas Mundial · BR ({brCount} UF) &amp; EUA ({usCount})
              </div>
              <div className="text-[9px] text-slate-400 tracking-wider uppercase truncate hidden sm:block">
                {scopedCorridors.length} corredores · {activeLayersCount}/{totalLayersCount} camadas · Modo{' '}
                {canvasMode === 'LANDSCAPE' ? 'Mundial' : canvasMode === 'FIT' ? 'Adaptar' : '1440×860'}
              </div>
            </div>
          </div>

          <div className="flex items-center gap-1.5 shrink-0" ref={menusRef}>
            {/* Menu 1: Camadas & Tela */}
            <div className="relative">
              <button
                type="button"
                onClick={() => {
                  setLayersMenuOpen((prev) => !prev);
                  setToolsMenuOpen(false);
                }}
                aria-expanded={layersMenuOpen}
                aria-label="Abrir menu de camadas e proporção do mapa"
                className={clsx(
                  'px-2.5 py-1.5 rounded-[3px] border text-[10px] font-bold uppercase tracking-[0.1em] flex items-center gap-1.5 transition-colors whitespace-nowrap shrink-0 cursor-pointer',
                  layersMenuOpen
                    ? 'bg-[#d4af6a] text-[#050a12] border-[#d4af6a]'
                    : 'bg-[#091526] hover:bg-[#10203a] text-[#f3deb3] border-[#d4af6a]/45'
                )}
              >
                {layersMenuOpen ? <X size={13} /> : <SlidersHorizontal size={13} />}
                <span className="hidden xs:inline sm:inline">Camadas</span>
                <span
                  className={clsx(
                    'px-1 rounded-[2px] text-[9px] tabular-nums',
                    layersMenuOpen ? 'bg-[#050a12]/20 text-[#050a12]' : 'bg-slate-900 text-[#d4af6a]'
                  )}
                >
                  {activeLayersCount}/{totalLayersCount}
                </span>
              </button>

              {layersMenuOpen && (
                <div
                  role="menu"
                  className="absolute right-0 top-[calc(100%+8px)] w-[285px] sm:w-[315px] max-h-[75vh] overflow-y-auto custom-scrollbar bg-[#050c17]/98 border border-[#d4af6a]/35 rounded-[3px] shadow-[0_20px_50px_rgba(0,0,0,0.85)] backdrop-blur-xl p-3 flex flex-col gap-3 z-50"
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
                </div>
              )}
            </div>

            {/* Menu 2 (Hambúrguer): Recolher / Ocultar Botões & Painéis do AtlasMundi */}
            <div className="relative">
              <button
                type="button"
                onClick={() => {
                  setToolsMenuOpen((prev) => !prev);
                  setLayersMenuOpen(false);
                }}
                aria-expanded={toolsMenuOpen}
                aria-label="Abrir menu para recolher ou exibir botões e legendas do mapa"
                className={clsx(
                  'px-2.5 py-1.5 rounded-[3px] border text-[10px] font-bold uppercase tracking-[0.1em] flex items-center gap-1.5 transition-colors whitespace-nowrap shrink-0 cursor-pointer',
                  toolsMenuOpen
                    ? 'bg-[#d4af6a] text-[#050a12] border-[#d4af6a]'
                    : 'bg-[#091526] hover:bg-[#10203a] text-slate-200 border-slate-700/80'
                )}
              >
                {toolsMenuOpen ? <X size={13} /> : <Menu size={13} />}
                <span>Botões</span>
                <span
                  className={clsx(
                    'px-1 rounded-[2px] text-[9px] tabular-nums',
                    toolsMenuOpen ? 'bg-[#050a12]/20 text-[#050a12]' : 'bg-slate-900 text-cyan-300'
                  )}
                >
                  {visibleOverlaysCount}/4
                </span>
              </button>

              {toolsMenuOpen && (
                <div
                  role="menu"
                  className="absolute right-0 top-[calc(100%+8px)] w-[280px] sm:w-[300px] max-h-[75vh] overflow-y-auto custom-scrollbar bg-[#050c17]/98 border border-[#d4af6a]/35 rounded-[3px] shadow-[0_20px_50px_rgba(0,0,0,0.85)] backdrop-blur-xl p-3 flex flex-col gap-2.5 z-50"
                >
                  <button
                    type="button"
                    onClick={handleToggleCleanMap}
                    className={clsx(
                      'w-full py-2 px-2.5 rounded-[3px] border text-[11px] font-bold uppercase tracking-wider flex items-center justify-center gap-2 transition-colors cursor-pointer',
                      allFloatingHidden
                        ? 'bg-emerald-950/60 border-emerald-500/60 text-emerald-200 hover:bg-emerald-900/70'
                        : 'bg-[#0d1c33] border-[#d4af6a]/45 text-[#f3deb3] hover:bg-[#142847]'
                    )}
                  >
                    {allFloatingHidden ? <Eye size={13} /> : <EyeOff size={13} />}
                    <span>{allFloatingHidden ? 'Restaurar Botões no Mapa' : 'Modo Mapa Limpo (Ocultar Tudo)'}</span>
                  </button>

                  <div className="flex flex-col gap-1 pt-2 border-t border-slate-800/80">
                    <span className="text-[9px] uppercase tracking-[0.18em] text-[#d4af6a] font-bold mb-0.5">
                      Elementos Flutuantes
                    </span>

                    {(
                      [
                        { key: 'zoomButtons', label: 'Botões de Zoom (+ / - / Reset)' },
                        { key: 'hud', label: 'HUD de Coordenadas & Foco' },
                        { key: 'floatingLegend', label: 'Legenda Cartográfica Flutuante' },
                        { key: 'coordinateRulers', label: 'Réguas de Latitude / Longitude' }
                      ] as const
                    ).map((item) => {
                      const isOn = overlays[item.key];
                      return (
                        <button
                          key={item.key}
                          type="button"
                          role="menuitemcheckbox"
                          aria-checked={isOn}
                          onClick={() => toggleOverlay(item.key)}
                          className={clsx(
                            'w-full flex items-center justify-between gap-2 px-2.5 py-1.5 rounded-[3px] border text-[11px] transition-colors cursor-pointer text-left',
                            isOn
                              ? 'bg-[#0a1a2e] border-[#d4af6a]/35 text-white'
                              : 'bg-[#040a14] border-slate-800/80 text-slate-500 hover:text-slate-300'
                          )}
                        >
                          <span className="truncate">{item.label}</span>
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

                  <div className="flex flex-col gap-1 pt-2 border-t border-slate-800/80">
                    <span className="text-[9px] uppercase tracking-[0.18em] text-[#d4af6a] font-bold mb-0.5">
                      Painéis Inferiores
                    </span>

                    <button
                      type="button"
                      onClick={() => setShowDataLegend((prev) => !prev)}
                      className={clsx(
                        'w-full flex items-center justify-between gap-2 px-2.5 py-1.5 rounded-[3px] border text-[11px] transition-colors cursor-pointer text-left',
                        showDataLegend
                          ? 'bg-[#03161b] border-[#00f5d4]/45 text-[#00f5d4]'
                          : 'bg-[#040a14] border-slate-800/80 text-slate-400 hover:text-slate-200'
                      )}
                    >
                      <span>Legenda de Dados BR &amp; EUA</span>
                      <span className="text-[9px] uppercase font-bold">
                        {showDataLegend ? 'Aberta' : 'Recolhida'}
                      </span>
                    </button>

                    {showFooterTray && (
                      <button
                        type="button"
                        onClick={() => setShowInspectionTray((prev) => !prev)}
                        className={clsx(
                          'w-full flex items-center justify-between gap-2 px-2.5 py-1.5 rounded-[3px] border text-[11px] transition-colors cursor-pointer text-left',
                          showInspectionTray
                            ? 'bg-[#0a1a2e] border-[#d4af6a]/45 text-[#f3deb3]'
                            : 'bg-[#040a14] border-slate-800/80 text-slate-400 hover:text-slate-200'
                        )}
                      >
                        <span>Inspeção &amp; Regiões</span>
                        <span className="text-[9px] uppercase font-bold">
                          {showInspectionTray ? 'Aberta' : 'Recolhida'}
                        </span>
                      </button>
                    )}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Renderização do Mapa Mundial */}
        <div className="relative w-full flex flex-col bg-[#02070f] rounded-b-[3px]">
          {overlays.coordinateRulers && (
            <div className="w-full bg-[#040c18] border-b border-slate-800/80 px-3 py-1 flex items-center justify-between text-[9px] text-slate-500 font-mono select-none">
              <span>160°O [OCEANO PACÍFICO]</span>
              <span className="text-blue-400/90 font-semibold">96°O [EUA · 50+DC]</span>
              <span className="text-emerald-400/90 font-semibold">52°O [BRASIL · 27 UF]</span>
              <span>0° [ATLÂNTICO / EUROPA]</span>
              <span className="hidden sm:inline">120°L [ÁSIA / PACÍFICO OESTE]</span>
            </div>
          )}

          {/* Wrapper otimizado com scroll limpo no modo NATIVE (1440×860) */}
          <div
            className={clsx(
              'relative w-full bg-[#02070f]',
              canvasMode === 'NATIVE'
                ? 'max-h-[calc(100vh-165px)] overflow-auto custom-scrollbar p-2'
                : 'overflow-hidden flex items-center justify-center'
            )}
          >
            <div
              className={clsx(
                'relative overflow-hidden transition-all duration-300 flex items-center justify-center',
                canvasMode === 'LANDSCAPE' && [
                  'w-full aspect-[16/8.2]',
                  'min-h-[400px] max-h-[calc(100vh-175px)]',
                  'bg-[#02070f]'
                ],
                canvasMode === 'FIT' && 'w-full h-[calc(100vh-175px)] min-h-[460px]',
                canvasMode === 'NATIVE' &&
                  'w-[1440px] h-[860px] mx-auto shrink-0 border border-[#d4af6a]/40 shadow-2xl rounded-[3px]'
              )}
            >
              {/* Moldura nos cantos */}
              <div className="absolute top-2 left-2 w-4 h-4 border-t border-l border-[#d4af6a]/70 pointer-events-none z-10"></div>
              <div className="absolute top-2 right-2 w-4 h-4 border-t border-r border-[#d4af6a]/70 pointer-events-none z-10"></div>
              <div className="absolute bottom-2 left-2 w-4 h-4 border-b border-l border-[#d4af6a]/70 pointer-events-none z-10"></div>
              <div className="absolute bottom-2 right-2 w-4 h-4 border-b border-r border-[#d4af6a]/70 pointer-events-none z-10"></div>

              {/* Rótulo discreto de base restrita */}
              {overlays.coordinateRulers && (
                <div className="absolute bottom-3 left-4 pointer-events-none z-10 text-[9px] text-slate-400 font-mono tracking-wider flex items-center gap-1.5 bg-[#050c17]/90 px-2.5 py-0.5 rounded-[3px] border border-slate-800/80">
                  <span>BASE MUNDIAL · BRASIL (27 UF) &amp; ESTADOS UNIDOS (50+DC)</span>
                </div>
              )}

              <MapVectorCanvas
                defaultCenter={DEFAULT_CENTER}
                position={position}
                onMoveEnd={handleMoveEnd}
                worldGeo={worldGeo}
                brStates={brStates}
                usStates={usStates}
                saRivers={saRivers}
                naRivers={naRivers}
                countryScope={countryScope}
                showUSStates={showUSStates}
                showBRStates={showBRStates}
                layers={layers}
                usStateBySigla={usStateBySigla}
                brStateBySigla={brStateBySigla}
                riverCorridors={riverCorridors}
                maritimeCorridors={maritimeCorridors}
                intermodalCorridors={intermodalCorridors}
                currentRailCorridors={currentRailCorridors}
                futureAndIntlCorridors={futureAndIntlCorridors}
                scifiIAWaterways={scifiIAWaterways}
                scifiIARails={scifiIARails}
                scopedNodes={scopedNodes}
                mapAssets={mapAssets}
                selectedStateKey={selectedStateKey}
                selectedCorridorId={selectedCorridorId}
                selectedNodeId={selectedNodeId}
                selectedAssetId={selectedAssetId}
                onSelectState={handleSelectState}
                onSelectCorridor={handleSelectCorridor}
                onSelectNode={handleSelectNode}
                onFocusAsset={handleFocusAsset}
                onHoverChange={setHoveredLabel}
              />

              {/* HUD Flutuante */}
              {overlays.hud && (
                <MapHUD
                  selectedAsset={selectedAsset}
                  inspection={inspection}
                  countryScope={countryScope}
                  zoom={position.zoom}
                />
              )}

              {/* Controles de Zoom e Reset */}
              {overlays.zoomButtons && (
                <div className="absolute top-3 left-3 z-20 flex flex-col gap-1 bg-[#050c17]/92 border border-[#d4af6a]/30 rounded-[3px] p-1 backdrop-blur-sm shadow-xl">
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
              )}

              {/* Tooltip ao Passar o Mouse */}
              {hoveredLabel && (
                <div
                  className={clsx(
                    'absolute z-20 bg-[#050c17]/96 border border-[#d4af6a]/35 px-3 py-2 rounded-[3px] text-xs font-mono shadow-2xl backdrop-blur-md pointer-events-none max-w-[300px]',
                    overlays.zoomButtons ? 'top-3 left-14' : 'top-3 left-3'
                  )}
                >
                  <div className={clsx('font-bold truncate', hoveredLabel.accentClass)}>
                    {hoveredLabel.title}
                  </div>
                  <p className="text-[10px] text-slate-300 mt-0.5">{hoveredLabel.subtitle}</p>
                  {hoveredLabel.detail && (
                    <p className="text-[10px] text-slate-400 mt-1 line-clamp-2">{hoveredLabel.detail}</p>
                  )}
                </div>
              )}

              {/* Legenda Cartográfica Flutuante com botão de ocultar e scroll próprio */}
              {overlays.floatingLegend && (
                <div className="absolute bottom-3 right-3 z-20 flex-col gap-1.5 p-2.5 bg-[#050c17]/94 border border-[#d4af6a]/30 rounded-[3px] backdrop-blur-sm text-[10px] font-mono text-slate-300 shadow-xl hidden md:flex max-w-[275px] max-h-[62%] overflow-y-auto custom-scrollbar">
                  <div className="flex items-center justify-between gap-2 text-[9px] uppercase text-[#d4af6a] font-bold border-b border-slate-800 pb-1 tracking-wider">
                    <span>Legenda Mundial (BR &amp; EUA)</span>
                    <button
                      type="button"
                      onClick={() => toggleOverlay('floatingLegend')}
                      aria-label="Ocultar legenda do mapa"
                      title="Ocultar legenda"
                      className="p-0.5 rounded-[2px] text-slate-400 hover:text-white hover:bg-slate-800 transition-colors cursor-pointer"
                    >
                      <X size={12} />
                    </button>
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
                    <span>Demais países (contexto)</span>
                  </div>
                  <div className="flex items-center gap-2 pt-0.5 border-t border-slate-800/70">
                    <span className="w-3.5 h-0.5 bg-sky-300 shrink-0"></span>
                    <span>Hidrovias &amp; Rios (BR {saRiverCount} · EUA {naRiverCount})</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="w-3.5 h-0 border-t-2 border-dotted border-purple-400 shrink-0"></span>
                    <span>Interligação Bacias (SNV/PNIH)</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="w-3.5 h-0.5 bg-orange-500 shrink-0"></span>
                    <span>Ferrovias Operacionais</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="w-3.5 h-0 border-t-2 border-dashed border-emerald-400 shrink-0"></span>
                    <span>Futuras (FICO/FIOL/HSR)</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="w-3.5 h-0 border-t-2 border-dashed border-rose-500 shrink-0"></span>
                    <span>Bioceânicos (AT ↔ PA)</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="w-3.5 h-0 border-t-2 border-dotted border-teal-300 shrink-0"></span>
                    <span>Rotas Oceânicas Globais</span>
                  </div>
                  <div className="flex flex-col gap-1 pt-1 border-t border-violet-500/35">
                    <span className="text-[9px] uppercase text-[#00f5d4] font-bold tracking-wider">
                      Sci-Fi IA · Rotas Terrestres
                    </span>
                    <div className="flex items-center gap-2">
                      <span className="w-3.5 h-0 border-t-2 border-dashed border-[#00f5d4] shrink-0"></span>
                      <span className="text-[#a5f3fc]">Sci-Fi IA · Hidrovias</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="w-3.5 h-0 border-t-2 border-dashed border-violet-400 shrink-0"></span>
                      <span className="text-violet-200">Sci-Fi IA · Malhas Férreas</span>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 pt-0.5 border-t border-slate-800/70">
                    <span className="w-2.5 h-2.5 rounded-full bg-red-500 shrink-0"></span>
                    <span>Minas</span>
                    <span className="w-2.5 h-2.5 rotate-45 bg-yellow-300 ml-1 shrink-0"></span>
                    <span>Portos</span>
                    <span className="w-2.5 h-2.5 rotate-45 bg-fuchsia-400 ml-1 shrink-0"></span>
                    <span>Fronteira</span>
                  </div>
                </div>
              )}
            </div>
          </div>

          {overlays.coordinateRulers && (
            <div className="w-full bg-[#030d1a] border-t border-slate-800/80 px-3 py-1 flex items-center justify-between text-[9px] text-slate-500 font-mono select-none">
              <span>75°N [ÁRTICO / EUROPA NORTE]</span>
              <span>39°N [WASHINGTON, D.C.]</span>
              <span>0° [LINHA DO EQUADOR / AMAZONAS]</span>
              <span>15,8°S [BRASÍLIA]</span>
              <span>55°S [CABO HORN / ATLÂNTICO SUL]</span>
            </div>
          )}
        </div>
      </div>

      {/* Barra Compacta Recolhível para Legenda de Dados e Inspeção (sem scroll forçado) */}
      <div className="w-full bg-[#050c17]/95 border border-[#d4af6a]/28 rounded-[3px] px-3 py-1.5 flex flex-wrap items-center justify-between gap-2 text-[10px]">
        <div className="flex items-center gap-2 min-w-0 flex-1">
          <span className="w-1.5 h-1.5 rounded-full bg-[#d4af6a] shrink-0" />
          <span className="text-slate-300 truncate">{activeTargetSummary}</span>
        </div>

        <div className="flex items-center gap-1.5 shrink-0">
          <button
            type="button"
            onClick={() => setShowDataLegend((prev) => !prev)}
            className={clsx(
              'px-2.5 py-1 rounded-[3px] border text-[10px] font-bold uppercase tracking-wider flex items-center gap-1.5 transition-colors cursor-pointer whitespace-nowrap',
              showDataLegend
                ? 'bg-[#00f5d4]/15 text-[#00f5d4] border-[#00f5d4]/60'
                : 'bg-[#091526] text-slate-300 border-slate-700 hover:border-[#00f5d4]/45 hover:text-white'
            )}
          >
            <Layers size={11} />
            <span>Legenda de Dados</span>
            {showDataLegend ? <ChevronUp size={11} /> : <ChevronDown size={11} />}
          </button>

          {showFooterTray && (
            <button
              type="button"
              onClick={() => setShowInspectionTray((prev) => !prev)}
              className={clsx(
                'px-2.5 py-1 rounded-[3px] border text-[10px] font-bold uppercase tracking-wider flex items-center gap-1.5 transition-colors cursor-pointer whitespace-nowrap',
                showInspectionTray
                  ? 'bg-[#d4af6a] text-[#050a12] border-[#d4af6a]'
                  : 'bg-[#091526] text-[#f3deb3] border-[#d4af6a]/45 hover:bg-[#10203a]'
              )}
            >
              <PanelBottom size={11} />
              <span>Inspeção &amp; Regiões</span>
              {showInspectionTray ? <ChevronUp size={11} /> : <ChevronDown size={11} />}
            </button>
          )}
        </div>
      </div>

      {/* Painel Recolhível: Nova Legenda de Dados BR & EUA */}
      {showDataLegend && (
        <div className="w-full bg-[#050c17]/95 border border-[#00f5d4]/30 rounded-[3px] p-3.5 shadow-xl flex flex-col gap-3">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-2 border-b border-slate-800/90">
            <div>
              <div className="text-[10px] uppercase tracking-[0.16em] text-[#00f5d4] font-bold">
                Legenda de Dados BR &amp; EUA · Geografia Terrestre Continental
              </div>
              <p className="text-[11px] text-slate-400 font-sans mt-0.5">
                Separação entre hidrovias/rios reais (NE 10m + USACE/ANTAQ) e soluções continentais sob a legenda{' '}
                <span className="text-[#00f5d4] font-semibold">Sci-Fi IA</span>.
              </p>
            </div>
            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => toggleLayer('scifiIA')}
                className={clsx(
                  'px-2.5 py-1 rounded-[3px] border text-[10px] font-bold uppercase tracking-wider transition-colors whitespace-nowrap cursor-pointer',
                  layers.scifiIA
                    ? 'bg-[#00f5d4]/15 text-[#00f5d4] border-[#00f5d4]/60'
                    : 'bg-slate-900 text-slate-400 border-slate-700 hover:text-white'
                )}
              >
                {layers.scifiIA ? 'Ocultar Sci-Fi IA' : 'Exibir Sci-Fi IA'}
              </button>
              <button
                type="button"
                onClick={() => setShowDataLegend(false)}
                aria-label="Recolher legenda de dados"
                className="p-1 rounded-[3px] bg-slate-900 border border-slate-700 text-slate-400 hover:text-white cursor-pointer"
              >
                <X size={13} />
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
                {naRiverCount} rios e {naRivers?.lakeCount ?? 31} lagos reais (NE 10m) + 13 hidrovias USACE/MARAD.
              </p>
            </div>

            <div className="p-2.5 rounded-[3px] bg-[#041513] border border-emerald-800/60 flex flex-col gap-1">
              <div className="flex items-center gap-2 font-bold text-emerald-300">
                <span className="w-4 h-0.5 bg-emerald-400 shrink-0" />
                <span>BR · Hidrovias &amp; Rios Reais</span>
              </div>
              <p className="text-[10px] text-slate-400 font-sans leading-relaxed">
                {saRiverCount} rios e {saRivers?.lakeCount ?? 6} lagos reais (NE 10m) + bacias nacionais integradas.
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
                Orinoco–Amazonas–Prata, Huancabamba, Divisor Laurentiano e Grandes Lagos–Mackenzie.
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
                Dorsal Sul-Americana, Transandina Lítio/Nióbio, EUA–Canadá–Alasca e Maglev Binacional.
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Painel Recolhível de Inspeção com Scroll Próprio Limitado */}
      {showFooterTray && showInspectionTray && (
        <div className="max-h-[420px] overflow-y-auto custom-scrollbar rounded-[3px]">
          <MapTacticalTray
            countryScope={countryScope}
            selectedAsset={selectedAsset}
            inspection={inspection}
            totalAssetsCount={mapAssets.length}
            mineralAssetsCount={mineralCount}
            waterAssetsCount={waterCount}
            corridorsCount={scopedCorridors.length}
            statesCount={activeStatesCount}
            onFocusRegion={handleFocusRegion}
          />
        </div>
      )}
    </div>
  );
}
