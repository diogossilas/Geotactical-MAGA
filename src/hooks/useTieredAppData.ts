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

    const needsWorld = page === 'map';
    const needsBR = page === 'map' && (scope === 'BR' || scope === 'BOTH');
    const needsUS = page === 'map' && (scope === 'US' || scope === 'BOTH');
    const needsSaRivers = page === 'map' && (scope === 'BR' || scope === 'BOTH');
    const needsNaRivers = page === 'map' && (scope === 'US' || scope === 'BOTH');
    const needsCorridors = page === 'map' || page === 'legal';
    const needsAssets = page === 'brief' || page === 'map' || page === 'telemetry' || page === 'targets' || page === 'details' || page === 'studio';
    const needsLegal = page === 'legal';

    const totalSteps =
      1 +
      (needsWorld || needsBR || needsUS || needsSaRivers || needsNaRivers ? 1 : 0) +
      (needsCorridors ? 1 : 0) +
      (needsAssets ? 1 : 0) +
      (needsLegal ? 1 : 0);

    const allAlreadyCached =
      isCached(getBootstrapUrl(scope)) &&
      (!needsWorld || isCached(getWorldGeoUrl())) &&
      (!needsBR || isCached(getStatesGeoUrl('br'))) &&
      (!needsUS || isCached(getStatesGeoUrl('us'))) &&
      (!needsSaRivers || isCached(getRiversSaUrl())) &&
      (!needsNaRivers || isCached(getRiversNaUrl())) &&
      (!needsCorridors || isCached(getCorridorsUrl(scope))) &&
      (!needsAssets || isCached(getAssetsUrl(scope, 'ALL'))) &&
      (!needsLegal || isCached(getLegalUrl(scope)));

    let stepDone = 0;
    const report = (stageLabel: string, forceStep?: number) => {
      if (isStale() || allAlreadyCached) return;
      const current = Math.min(totalSteps, forceStep ?? stepDone + 1);
      const percent = Math.round((current / Math.max(1, totalSteps)) * 100);
      setLoadingStage({
        active: true,
        title: PAGE_LABELS[page],
        stageLabel,
        stepCurrent: current,
        stepTotal: totalSteps,
        percent
      });
    };

    setError(null);
    if (!allAlreadyCached) {
      report('Conectando ao servidor e preparando dados...', 1);
    }

    try {
      // Tier 1: Resumo inicial / KPIs
      const boot = await fetchBootstrap(scope);
      if (isStale()) return false;
      setBootstrap(boot);
      stepDone += 1;

      // Tier 2: Base mundial 50m + Estados separados (BR / US) + Rios reais Natural Earth 10m (SA & NA)
      if (needsWorld || needsBR || needsUS || needsSaRivers || needsNaRivers) {
        const stateMsg =
          needsBR && needsUS
            ? 'Carregando base 50m, 27 UFs BR, 50+DC EUA e rios reais das Américas (NE 10m)...'
            : needsBR
            ? 'Carregando base 50m, 27 UFs do Brasil e rios reais (NE 10m)...'
            : 'Carregando base 50m, 50+DC estados dos EUA e rios/lagos reais (NE 10m)...';
        report(stateMsg);

        const [wData, brData, usData, saRivData, naRivData] = await Promise.all([
          needsWorld ? fetchWorldGeo() : Promise.resolve(null),
          needsBR ? fetchStatesGeo('br') : Promise.resolve(null),
          needsUS ? fetchStatesGeo('us') : Promise.resolve(null),
          needsSaRivers ? fetchSouthAmericaRivers() : Promise.resolve(null),
          needsNaRivers ? fetchNorthAmericaRivers() : Promise.resolve(null)
        ]);
        if (isStale()) return false;
        if (wData) setWorldGeo(wData);
        if (brData) setBrStates(brData);
        if (usData) setUsStates(usData);
        if (saRivData) setSaRivers(saRivData);
        if (naRivData) setNaRivers(naRivData);
        stepDone += 1;
      }

      // Tier 3a: Corredores multimodais e rotas marítimas
      if (needsCorridors) {
        report('Carregando ferrovias, hidrovias e rotas marítimas...');
        const corrData = await fetchCorridors(scope);
        if (isStale()) return false;
        setCorridors(corrData.corridors);
        setNodes(corrData.nodes);
        stepDone += 1;
      }

      // Tier 3b: Ativos estratégicos (minerais, água, soberania)
      if (needsAssets) {
        report('Carregando ativos de mineração, recursos hídricos e soberania...');
        const assetsData = await fetchAssets(scope, 'ALL');
        if (isStale()) return false;
        setAssets(assetsData.assets);
        stepDone += 1;
      }

      // Tier 4: Marco legal, agências e pesquisas acadêmicas
      if (needsLegal) {
        report('Carregando leis federais, órgãos oficiais e pesquisas acadêmicas...');
        const legalData = await fetchLegal(scope);
        if (isStale()) return false;
        setLegalItems(legalData.items);
        stepDone += 1;
      }

      if (!isStale()) {
        setReadyPages((prev) => ({ ...prev, [page]: true }));
        setLoadingStage(null);
      }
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
