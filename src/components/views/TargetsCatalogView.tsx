import React, { useState, useMemo } from 'react';
import { Asset, ActivePage, CountryScope, FilterType, FilterContinent } from '../../types';
import {
  Search,
  X,
  Globe2,
  ChevronRight,
  LayoutGrid,
  Table as TableIcon,
  ArrowUpDown
} from 'lucide-react';
import { formatCoordinates } from '../../utils/formatters';
import { clsx } from 'clsx';

interface TargetsCatalogViewProps {
  assets: Asset[];
  countryScope: CountryScope;
  onChangeCountryScope: (scope: CountryScope) => void;
  selectedAsset: Asset | null;
  onSelectAsset: (asset: Asset) => void;
  onNavigatePage: (page: ActivePage) => void;
  searchQuery: string;
  onSearchChange: (query: string) => void;
  typeFilter: FilterType;
  onTypeFilterChange: (type: FilterType) => void;
  continentFilter: FilterContinent;
  onContinentFilterChange: (continent: FilterContinent) => void;
}

export function TargetsCatalogView({
  assets,
  countryScope,
  onChangeCountryScope,
  selectedAsset,
  onSelectAsset,
  onNavigatePage,
  searchQuery,
  onSearchChange,
  typeFilter,
  onTypeFilterChange
}: TargetsCatalogViewProps) {
  const [viewLayout, setViewLayout] = useState<'GRID' | 'TABLE'>('GRID');
  const [sortBy, setSortBy] = useState<'NAME' | 'TYPE' | 'REGION'>('NAME');

  const sortedAssets = useMemo(() => {
    const list = [...assets];
    if (sortBy === 'NAME') {
      list.sort((a, b) => a.name.localeCompare(b.name));
    } else if (sortBy === 'TYPE') {
      list.sort((a, b) => a.type.localeCompare(b.type));
    } else if (sortBy === 'REGION') {
      list.sort((a, b) => a.region.localeCompare(b.region));
    }
    return list;
  }, [assets, sortBy]);

  const typePills: { id: FilterType; label: string }[] = [
    { id: 'ALL', label: 'Todos' },
    { id: 'Mineral', label: 'Minerais (ETR / Li / Nb / Cu / Fe)' },
    { id: 'Water', label: 'Recursos Hídricos (H₂O)' },
    { id: 'Sovereign', label: 'Território Nacional' }
  ];

  return (
    <div className="w-full flex flex-col gap-4 font-mono text-slate-200">
      {/* Search & Filter Control Bar */}
      <div className="bg-[#040e1b] border border-slate-800 rounded-[3px] p-3.5 sm:p-4 shadow-xl flex flex-col gap-3.5">
        <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-3">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Buscar depósito, estado (SP, MG, PA, NV, CA, TX...), aquífero ou elemento (Nb, Li, Nd, Fe, H2O)..."
              className="w-full bg-slate-950/90 border border-slate-800 rounded-[3px] pl-9 pr-8 py-2 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-colors"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => onSearchChange('')}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white"
              >
                <X size={14} />
              </button>
            )}
          </div>

          <div className="flex items-center gap-2 self-end md:self-auto">
            <div className="flex items-center gap-1 bg-slate-950 p-1 rounded-[3px] border border-slate-800 text-[11px]">
              <ArrowUpDown size={12} className="text-slate-400 ml-1.5" />
              <button
                type="button"
                onClick={() => setSortBy('NAME')}
                className={clsx(
                  "px-2 py-0.5 rounded-[3px]",
                  sortBy === 'NAME' ? "bg-blue-600 text-white" : "text-slate-400 hover:text-white"
                )}
              >
                Nome
              </button>
              <button
                type="button"
                onClick={() => setSortBy('TYPE')}
                className={clsx(
                  "px-2 py-0.5 rounded-[3px]",
                  sortBy === 'TYPE' ? "bg-blue-600 text-white" : "text-slate-400 hover:text-white"
                )}
              >
                Tipo
              </button>
              <button
                type="button"
                onClick={() => setSortBy('REGION')}
                className={clsx(
                  "px-2 py-0.5 rounded-[3px]",
                  sortBy === 'REGION' ? "bg-blue-600 text-white" : "text-slate-400 hover:text-white"
                )}
              >
                Estado
              </button>
            </div>

            <div className="flex items-center gap-1 bg-slate-950 p-1 rounded-[3px] border border-slate-800">
              <button
                type="button"
                onClick={() => setViewLayout('GRID')}
                className={clsx(
                  "p-1.5 rounded-[3px] transition-colors",
                  viewLayout === 'GRID' ? "bg-blue-600 text-white shadow" : "text-slate-400 hover:text-white"
                )}
                title="Visualização em Grade"
              >
                <LayoutGrid size={14} />
              </button>
              <button
                type="button"
                onClick={() => setViewLayout('TABLE')}
                className={clsx(
                  "p-1.5 rounded-[3px] transition-colors",
                  viewLayout === 'TABLE' ? "bg-blue-600 text-white shadow" : "text-slate-400 hover:text-white"
                )}
                title="Visualização em Tabela"
              >
                <TableIcon size={14} />
              </button>
            </div>
          </div>
        </div>

        <div className="flex items-center justify-between gap-2 flex-wrap pt-1 border-t border-slate-800/80 text-[11px]">
          <div className="flex items-center gap-1.5 flex-wrap">
            <span className="text-[10px] text-slate-500 uppercase mr-1">Categoria:</span>
            {typePills.map((pill) => (
              <button
                key={pill.id}
                type="button"
                onClick={() => onTypeFilterChange(pill.id)}
                className={clsx(
                  "px-2.5 py-1 rounded-[3px] transition-all font-medium",
                  typeFilter === pill.id
                    ? "bg-blue-600 text-white shadow"
                    : "bg-slate-950 hover:bg-slate-900 text-slate-400 hover:text-white border border-slate-800/80"
                )}
              >
                {pill.label}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-1 bg-slate-950 p-0.5 rounded-[3px] border border-cyan-800/60">
            {([
              { id: 'BOTH', label: 'BR + EUA' },
              { id: 'BR', label: 'Brasil' },
              { id: 'US', label: 'EUA' }
            ] as const).map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => onChangeCountryScope(opt.id)}
                className={clsx(
                  "px-2.5 py-0.5 rounded-[3px] font-bold transition-colors",
                  countryScope === opt.id
                    ? opt.id === 'BR' ? "bg-emerald-600 text-white" : opt.id === 'US' ? "bg-blue-600 text-white" : "bg-cyan-600 text-white"
                    : "text-slate-400 hover:text-white"
                )}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Results Counter */}
      <div className="flex items-center justify-between text-xs px-1 text-slate-400">
        <div>
          <span>Exibindo </span>
          <span className="font-bold text-white tabular-nums">{sortedAssets.length}</span>
          <span> registros ({countryScope === 'BOTH' ? 'Brasil & EUA' : countryScope === 'BR' ? 'Brasil' : 'EUA'})</span>
          {searchQuery && <span> para "{searchQuery}"</span>}
        </div>
        {selectedAsset && (
          <div className="text-[11px] text-cyan-300 flex items-center gap-1">
            <span>Selecionado:</span>
            <span className="font-bold text-white">{selectedAsset.name}</span>
          </div>
        )}
      </div>

      {viewLayout === 'GRID' ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3.5">
          {sortedAssets.map((asset) => {
            const isSelected = selectedAsset?.id === asset.id;
            const isMineral = asset.type === 'Mineral';
            const isWater = asset.type === 'Water';

            return (
              <div
                key={asset.id}
                onClick={() => onSelectAsset(asset)}
                className={clsx(
                  "p-3.5 rounded-[3px] border transition-all cursor-pointer flex flex-col justify-between gap-3 relative group",
                  isSelected
                    ? "bg-slate-900/90 border-blue-500 shadow-[0_0_15px_rgba(59,130,246,0.25)] ring-1 ring-blue-500/50"
                    : "bg-slate-950/70 border-slate-800/80 hover:bg-slate-900/80 hover:border-slate-700"
                )}
              >
                <div>
                  <div className="flex items-start justify-between gap-2 mb-1.5">
                    <div className="flex items-center gap-1.5">
                      <span
                        className={clsx(
                          "text-[9px] px-1.5 py-0.5 rounded-[3px] font-bold border",
                          asset.countryCode === 'BR'
                            ? "bg-emerald-950/80 text-emerald-300 border-emerald-700/70"
                            : "bg-blue-950/80 text-blue-300 border-blue-700/70"
                        )}
                      >
                        {asset.countryCode}
                      </span>
                      <span
                        className={clsx(
                          "text-[9px] px-2 py-0.5 rounded-[3px] font-bold uppercase border tracking-wider",
                          isMineral
                            ? "bg-red-950/80 text-red-300 border-red-800/60"
                            : isWater
                            ? "bg-blue-950/80 text-blue-300 border-blue-800/60"
                            : "bg-amber-950/80 text-amber-300 border-amber-800/60"
                        )}
                      >
                        {isMineral ? 'Mineral' : isWater ? 'H₂O' : 'Soberano'}
                      </span>
                    </div>

                    <span className="text-[10px] text-slate-400">
                      {asset.status || 'Ativo'}
                    </span>
                  </div>

                  <h3 className="text-sm font-bold text-white tracking-wide group-hover:text-blue-300 transition-colors">
                    {asset.name}
                  </h3>

                  <p className="text-[11px] text-slate-400 mt-0.5">
                    {asset.region} • {asset.strategicDomain}
                  </p>

                  <p className="text-xs text-slate-300 mt-2 font-sans line-clamp-2 leading-relaxed">
                    {asset.details}
                  </p>

                  {asset.elements && asset.elements.length > 0 && (
                    <div className="flex items-center gap-1.5 mt-2.5 flex-wrap">
                      {asset.elements.map((el) => (
                        <span
                          key={el}
                          className="text-[9px] px-1.5 py-0.5 rounded-[3px] bg-slate-900 border border-slate-700 text-cyan-300 font-bold"
                        >
                          {el}
                        </span>
                      ))}
                    </div>
                  )}
                </div>

                <div className="flex items-center justify-between pt-2.5 border-t border-slate-800/80 text-[11px]">
                  <span className="text-[10px] text-slate-400 tabular-nums">
                    {formatCoordinates(asset.coordinates)}
                  </span>

                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        onSelectAsset(asset);
                        onNavigatePage('map');
                      }}
                      className="px-2 py-1 rounded-[3px] bg-slate-900 hover:bg-blue-600 text-slate-300 hover:text-white transition-colors"
                      title="Ver no Mapa"
                    >
                      <Globe2 size={12} />
                    </button>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        onSelectAsset(asset);
                        onNavigatePage('details');
                      }}
                      className="px-2.5 py-1 rounded-[3px] bg-slate-900 hover:bg-slate-800 text-slate-300 hover:text-white border border-slate-800 transition-colors flex items-center gap-1"
                    >
                      <span>Dossiê</span>
                      <ChevronRight size={11} />
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        <div className="w-full bg-[#040e1b] border border-slate-800 rounded-[3px] overflow-hidden shadow-xl">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-950/90 border-b border-slate-800 text-[10px] uppercase text-slate-400 tracking-wider">
                <tr>
                  <th className="p-3">Local</th>
                  <th className="p-3">Categoria</th>
                  <th className="p-3">Estado(s) / Região</th>
                  <th className="p-3">Domínio</th>
                  <th className="p-3">Coordenadas</th>
                  <th className="p-3">Status</th>
                  <th className="p-3 text-right">Ações</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/60">
                {sortedAssets.map((asset) => {
                  const isSelected = selectedAsset?.id === asset.id;
                  return (
                    <tr
                      key={asset.id}
                      onClick={() => onSelectAsset(asset)}
                      className={clsx(
                        "transition-colors cursor-pointer",
                        isSelected
                          ? "bg-blue-950/40 text-white"
                          : "hover:bg-slate-900/60 text-slate-300"
                      )}
                    >
                      <td className="p-3 font-bold text-white whitespace-nowrap">
                        <span className={clsx("text-[9px] px-1.5 py-0.5 rounded-[3px] border mr-2", asset.countryCode === 'BR' ? "bg-emerald-950/80 text-emerald-300 border-emerald-700/70" : "bg-blue-950/80 text-blue-300 border-blue-700/70")}>
                          {asset.countryCode}
                        </span>
                        {asset.name}
                      </td>
                      <td className="p-3">
                        <span className="text-[10px] px-2 py-0.5 rounded-[3px] bg-slate-900 border border-slate-800">
                          {asset.type === 'Mineral' ? 'Mineral' : asset.type === 'Water' ? 'H₂O' : 'Soberano'}
                        </span>
                      </td>
                      <td className="p-3 text-slate-400 whitespace-nowrap">
                        {asset.region}
                      </td>
                      <td className="p-3 text-slate-400">
                        {asset.strategicDomain}
                      </td>
                      <td className="p-3 font-mono text-[11px] text-cyan-300 whitespace-nowrap tabular-nums">
                        {formatCoordinates(asset.coordinates)}
                      </td>
                      <td className="p-3">
                        <span className="text-[10px] text-emerald-400 font-semibold">
                          {asset.status || 'Ativo'}
                        </span>
                      </td>
                      <td className="p-3 text-right whitespace-nowrap">
                        <div className="flex items-center justify-end gap-1.5">
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              onSelectAsset(asset);
                              onNavigatePage('map');
                            }}
                            className="px-2 py-1 rounded-[3px] bg-slate-900 hover:bg-blue-600 text-slate-300 hover:text-white transition-colors"
                            title="Ver no Mapa"
                          >
                            <Globe2 size={12} />
                          </button>
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              onSelectAsset(asset);
                              onNavigatePage('details');
                            }}
                            className="px-2 py-1 rounded-[3px] bg-slate-900 hover:bg-slate-800 text-slate-300 hover:text-white border border-slate-800 text-[10px]"
                          >
                            Dossiê
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
