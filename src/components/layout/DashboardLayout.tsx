import React from 'react';
import { Header } from './Header';
import { ActivePage, Asset, CountryScope } from '../../types';

interface DashboardLayoutProps {
  children: React.ReactNode;
  activePage: ActivePage;
  onNavigatePage: (page: ActivePage) => void;
  selectedAsset?: Asset | null;
  countryScope: CountryScope;
  onChangeCountryScope: (scope: CountryScope) => void;
  scopedAssets: Asset[];
}

export function DashboardLayout({
  children,
  activePage,
  onNavigatePage,
  selectedAsset,
  countryScope,
  onChangeCountryScope,
  scopedAssets
}: DashboardLayoutProps) {
  return (
    <div className="min-h-screen bg-[#02050a] military-grid text-slate-200 font-sans flex flex-col relative selection:bg-[#d4af6a]/30 selection:text-white">
      {/* Executive Sticky NavBar */}
      <Header
        activePage={activePage}
        onNavigatePage={onNavigatePage}
        selectedAsset={selectedAsset}
        countryScope={countryScope}
        onChangeCountryScope={onChangeCountryScope}
        scopedAssets={scopedAssets}
      />

      {/* Main Content Area */}
      <main className="flex-1 flex flex-col min-h-0 z-10 w-full px-2.5 sm:px-4 lg:px-6 pt-3 pb-5">
        {children}
      </main>
    </div>
  );
}
