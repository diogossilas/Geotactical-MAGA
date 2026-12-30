import { useState, useCallback, useEffect, useRef } from 'react';
import type {
  ActivePage,
  Asset,
  CountryScope,
  BootstrapPayload,
  StatesGeoPayload,
  GeoCorridor,
  StrategicNode,
  LegalValidationItem,
  RiversHiResPayload
} from '../types';
import {
  fetchBootstrap,
  fetchWorldGeo,
  fetchStatesGeo,
  fetchSouthAmericaRivers,
  fetchNorthAmericaRivers,
  fetchCorridors,
  fetchAssets,
  fetchLegal,
  isCached,
  getWorldGeoUrl,
  getStatesGeoUrl,
  getRiversSaUrl,
  getRiversNaUrl,
  getCorridorsUrl,
  getAssetsUrl,
  getLegalUrl,
  getBootstrapUrl
} from '../services/apiClient';
import type { LoadingStageState } from '../components/LoadingStageView';

interface UseTieredAppDataResult {
  bootstrap: BootstrapPayload | null;
  worldGeo: Record<string, unknown> | null;
  brStates: StatesGeoPayload | null;
  usStates: StatesGeoPayload | null;
  saRivers: RiversHiResPayload | null;
  naRivers: RiversHiResPayload | null;
  corridors: GeoCorridor[];
  nodes: StrategicNode[];
  assets: Asset[];
  legalItems: LegalValidationItem[];
  readyPages: Partial<Record<ActivePage, boolean>>;
  loadingStage: LoadingStageState | null;
  error: string | null;
  ensurePageData: (page: ActivePage, scope: CountryScope) => Promise<boolean>;
  ensureScopeLoaded: (page: ActivePage, scope: CountryScope) => Promise<boolean>;
  retry: (page: ActivePage, scope: CountryScope) => Promise<boolean>;
}

const PAGE_LABELS: Record<ActivePage, string> = {
  brief: 'Carregando resumo inicial...',
  map: 'Carregando mapa e fronteiras...',
  legal: 'Carregando leis e pesquisas...',
  telemetry: 'Carregando telemetria...',
  targets: 'Carregando catálogo de ativos...',
  details: 'Carregando dossiê...',
  studio: 'Carregando studio comparativo...'
};

export function useTieredAppData(initialScope: CountryScope): UseTieredAppDataResult {
  const [bootstrap, setBootstrap] = useState<BootstrapPayload | null>(null);
  const [worldGeo, setWorldGeo] = useState<Record<string, unknown> | null>(null);
  const [brStates, setBrStates] = useState<StatesGeoPayload | null>(null);
  const [usStates, setUsStates] = useState<StatesGeoPayload | null>(null);
  const [saRivers, setSaRivers] = useState<RiversHiResPayload | null>(null);
  const [naRivers, setNaRivers] = useState<RiversHiResPayload | null>(null);
  const [corridors, setCorridors] = useState<GeoCorridor[]>([]);
  const [nodes, setNodes] = useState<StrategicNode[]>([]);
  const [assets, setAssets] = useState<Asset[]>([]);
  const [legalItems, setLegalItems] = useState<LegalValidationItem[]>([]);
  const [readyPages, setReadyPages] = useState<Partial<Record<ActivePage, boolean>>>({});
  const [loadingStage, setLoadingStage] = useState<LoadingStageState | null>({
    active: true,
    title: 'Carregando mapa e fronteiras...',
    stageLabel: 'Etapa 1/3 · Preparando mapa mundial, divisas (BR & EUA) e corredores',
    stepCurrent: 1,
    stepTotal: 3,
    percent: 25
  });
  const [error, setError] = useState<string | null>(null);

  const reqSeqRef = useRef(0);

  const loadForPageAndScope = useCallback(async (page: ActivePage, scope: CountryScope): Promise<boolean> => {
    const seq = ++reqSeqRef.current;
    const isStale = () => seq !== reqSeqRef.current;

    const needsBootstrap = page === 'legal';
    const needsWorld = page === 'map';
    const needsBR = page === 'map' && (scope === 'BR' || scope === 'BOTH');
    const needsUS = page === 'map' && (scope === 'US' || scope === 'BOTH');
    const needsSaRivers = page === 'map' && (scope === 'BR' || scope === 'BOTH');
    const needsNaRivers = page === 'map' && (scope === 'US' || scope === 'BOTH');
    const needsCorridors = page === 'map' || page === 'legal';
    const needsAssets =
      page === 'brief' ||
      page === 'map' ||
      page === 'telemetry' ||
      page === 'targets' ||
      page === 'details' ||
      page === 'studio';
    const needsLegal = page === 'legal';

    const requiredUrls = [
      needsBootstrap ? getBootstrapUrl(scope) : null,
      needsWorld ? getWorldGeoUrl() : null,
      needsBR ? getStatesGeoUrl('br') : null,
      needsUS ? getStatesGeoUrl('us') : null,
      needsSaRivers ? getRiversSaUrl() : null,
      needsNaRivers ? getRiversNaUrl() : null,
      needsCorridors ? getCorridorsUrl(scope) : null,
      needsAssets ? getAssetsUrl(scope, 'ALL') : null,
      needsLegal ? getLegalUrl(scope) : null
    ].filter((u): u is string => u !== null);

    const allAlreadyCached = requiredUrls.every((u) => isCached(u));
    const totalTasks = Math.max(1, requiredUrls.length);
    let completedTasks = 0;

    const markProgress = (label: string) => {
      completedTasks += 1;
      if (isStale() || allAlreadyCached) return;
      const percent = Math.round((completedTasks / totalTasks) * 100);
      setLoadingStage({
        active: true,
        title: PAGE_LABELS[page],
        stageLabel: label,
        stepCurrent: Math.min(totalTasks, completedTasks),
        stepTotal: totalTasks,
        percent
      });
    };

    const track = <T,>(promise: Promise<T>, label: string): Promise<T> =>
      promise.then((res) => {
        markProgress(label);
        return res;
      });

    setError(null);
    if (!allAlreadyCached) {
      setLoadingStage({
        active: true,
        title: PAGE_LABELS[page],
        stageLabel: 'Sincronizando camadas, fronteiras e corredores em paralelo...',
        stepCurrent: 1,
        stepTotal: totalTasks,
        percent: 15
      });
    }

    try {
      const [boot, wData, brData, usData, saRivData, naRivData, corrData, assetsData, legalData] =
        await Promise.all([
          needsBootstrap ? track(fetchBootstrap(scope), 'Sumário federativo carregado') : Promise.resolve(null),
          needsWorld ? track(fetchWorldGeo(), 'Base mundial 50m carregada') : Promise.resolve(null),
          needsBR ? track(fetchStatesGeo('br'), '27 UFs do Brasil carregadas') : Promise.resolve(null),
          needsUS ? track(fetchStatesGeo('us'), '50 estados + DC carregados') : Promise.resolve(null),
          needsSaRivers ? track(fetchSouthAmericaRivers(), 'Rios da América do Sul prontos') : Promise.resolve(null),
          needsNaRivers ? track(fetchNorthAmericaRivers(), 'Rios da América do Norte prontos') : Promise.resolve(null),
          needsCorridors ? track(fetchCorridors(scope), 'Ferrovias e hidrovias prontas') : Promise.resolve(null),
          needsAssets ? track(fetchAssets(scope, 'ALL'), 'Ativos estratégicos prontos') : Promise.resolve(null),
          needsLegal ? track(fetchLegal(scope), 'Marco legal carregado') : Promise.resolve(null)
        ]);

      if (isStale()) return false;

      if (boot) setBootstrap(boot);
      if (wData) setWorldGeo(wData);
      if (brData) setBrStates(brData);
      if (usData) setUsStates(usData);
      if (saRivData) setSaRivers(saRivData);
      if (naRivData) setNaRivers(naRivData);
      if (corrData) {
        setCorridors(corrData.corridors);
        setNodes(corrData.nodes);
      }
      if (assetsData) setAssets(assetsData.assets);
      if (legalData) setLegalItems(legalData.items);

      setReadyPages((prev) => ({ ...prev, [page]: true }));
      setLoadingStage(null);
      return true;
    } catch (err) {
      if (isStale()) return false;
      const msg = err instanceof Error ? err.message : 'Erro desconhecido ao consultar o servidor.';
      setError(msg);
      setLoadingStage(null);
      return false;
    }
  }, []);

  // Carrega automaticamente a página inicial ('map' — Mapa Mundial) no boot
  useEffect(() => {
    void loadForPageAndScope('map', initialScope);
  }, [initialScope, loadForPageAndScope]);

  return {
    bootstrap,
    worldGeo,
    brStates,
    usStates,
    saRivers,
    naRivers,
    corridors,
    nodes,
    assets,
    legalItems,
    readyPages,
    loadingStage,
    error,
    ensurePageData: loadForPageAndScope,
    ensureScopeLoaded: loadForPageAndScope,
    retry: loadForPageAndScope
  };
}
