import React, { useState, useCallback } from 'react';
import { TacticalMap } from './components/TacticalMap';
import { DashboardLayout } from './components/layout/DashboardLayout';
import { BriefingView } from './components/views/BriefingView';
import { TargetsCatalogView } from './components/views/TargetsCatalogView';
import { DossierView } from './components/views/DossierView';
import { TacticalStudioView } from './components/views/TacticalStudioView';
import { TelemetryView } from './components/views/TelemetryView';
import { LegalValidationView } from './components/views/LegalValidationView';
import { LoadingStageView } from './components/LoadingStageView';
import { useAssetSelection } from './hooks/useAssetSelection';
import { useTieredAppData } from './hooks/useTieredAppData';
import { ActivePage, CountryScope } from './types';

const INITIAL_SCOPE: CountryScope = 'BOTH';

export default function App() {
  const {
    bootstrap,
    worldGeo,
    brStates,
    usStates,
    saRivers,
    naRivers,
    corridors,
    nodes,
    assets: serverAssets,
    legalItems,
    loadingStage,
    error,
    ensurePageData,
    retry
  } = useTieredAppData(INITIAL_SCOPE);

  const {
    countryScope,
    setCountryScope,
    selectedAsset,
    setSelectedAsset,
    searchQuery,
    setSearchQuery,
    typeFilter,
    setTypeFilter,
    continentFilter,
    setContinentFilter,
    filteredAssets,
    scopedAssets
  } = useAssetSelection(serverAssets, INITIAL_SCOPE);

  // Página inicial ('map') carrega o Mapa Mundial diretamente; o usuário escolhe depois se acessa Resumo ou Gov & Leis
  const [activePage, setActivePage] = useState<ActivePage>('map');
  const [focusedCorridorId, setFocusedCorridorId] = useState<string | null>(null);

  const handleNavigatePage = useCallback(
    async (page: ActivePage) => {
      setActivePage(page);
      await ensurePageData(page, countryScope);
    },
    [countryScope, ensurePageData]
  );

  const handleChangeCountryScope = useCallback(
    async (nextScope: CountryScope) => {
      setCountryScope(nextScope);
      await ensurePageData(activePage, nextScope);
    },
    [activePage, ensurePageData, setCountryScope]
  );

  const handleFocusCorridorOnMap = useCallback(
    async (corridorId: string) => {
      setFocusedCorridorId(corridorId);
      setActivePage('map');
      await ensurePageData('map', countryScope);
    },
    [countryScope, ensurePageData]
  );

  const isLoadingScreenActive = Boolean(loadingStage?.active || error);

  return (
    <DashboardLayout
      activePage={activePage}
      onNavigatePage={handleNavigatePage}
      selectedAsset={selectedAsset}
      countryScope={countryScope}
      onChangeCountryScope={handleChangeCountryScope}
      scopedAssets={scopedAssets}
    >
      {isLoadingScreenActive ? (
        <LoadingStageView
          loading={loadingStage}
          error={error}
          onRetry={() => void retry(activePage, countryScope)}
        />
      ) : (
        <>
          {activePage === 'brief' && (
            <BriefingView
              allAssets={scopedAssets}
              countryScope={countryScope}
              onChangeCountryScope={handleChangeCountryScope}
              selectedAsset={selectedAsset}
              onSelectAsset={setSelectedAsset}
              onNavigatePage={handleNavigatePage}
            />
          )}

          {activePage === 'map' && (
            <TacticalMap
              assets={filteredAssets.length > 0 ? filteredAssets : scopedAssets}
              worldGeo={worldGeo}
              brStates={brStates}
              usStates={usStates}
              saRivers={saRivers}
              naRivers={naRivers}
              corridors={corridors}
              nodes={nodes}
              countryScope={countryScope}
              onChangeCountryScope={handleChangeCountryScope}
              selectedAsset={selectedAsset}
              onSelectAsset={setSelectedAsset}
              focusedCorridorId={focusedCorridorId}
              onClearFocusedCorridor={() => setFocusedCorridorId(null)}
              onNavigatePage={handleNavigatePage}
              showFooterTray={true}
            />
          )}

          {activePage === 'legal' && (
            <LegalValidationView
              countryScope={countryScope}
              onChangeCountryScope={handleChangeCountryScope}
              onNavigatePage={handleNavigatePage}
              onFocusCorridorOnMap={handleFocusCorridorOnMap}
              legalItems={legalItems}
              corridors={corridors}
              statesBRCount={bootstrap?.counts.statesBR ?? 27}
              statesUSCount={bootstrap?.counts.statesUS ?? 51}
            />
          )}

          {activePage === 'telemetry' && (
            <TelemetryView
              allAssets={scopedAssets}
              selectedAsset={selectedAsset}
              onSelectAsset={setSelectedAsset}
              onNavigatePage={handleNavigatePage}
            />
          )}

          {activePage === 'targets' && (
            <TargetsCatalogView
              assets={filteredAssets}
              countryScope={countryScope}
              onChangeCountryScope={handleChangeCountryScope}
              selectedAsset={selectedAsset}
              onSelectAsset={setSelectedAsset}
              onNavigatePage={handleNavigatePage}
              searchQuery={searchQuery}
              onSearchChange={setSearchQuery}
              typeFilter={typeFilter}
              onTypeFilterChange={setTypeFilter}
              continentFilter={continentFilter}
              onContinentFilterChange={setContinentFilter}
            />
          )}

          {activePage === 'details' && (
            <DossierView
              asset={selectedAsset}
              allAssets={scopedAssets}
              onSelectAsset={setSelectedAsset}
              onNavigatePage={handleNavigatePage}
            />
          )}

          {activePage === 'studio' && (
            <TacticalStudioView
              allAssets={scopedAssets}
              countryScope={countryScope}
              selectedAsset={selectedAsset}
              onSelectAsset={setSelectedAsset}
              onNavigatePage={handleNavigatePage}
            />
          )}
        </>
      )}
    </DashboardLayout>
  );
}
