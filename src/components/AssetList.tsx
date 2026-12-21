import React from 'react';
import { Asset, FilterType, FilterContinent } from '../types';
import {
  Radar,
  Droplet,
  Search,
  X,
  Filter,
  Landmark
} from 'lucide-react';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';
import { getShortRegionLabel } from '../utils/formatters';

interface AssetListProps {
  assets: Asset[];
  selectedAsset: Asset | null;
  onSelectAsset: (asset: Asset) => void;
  searchQuery: string;
  onSearchChange: (query: string) => void;
  typeFilter: FilterType;
  onTypeFilterChange: (type: FilterType) => void;
  continentFilter: FilterContinent;
  onContinentFilterChange: (continent: FilterContinent) => void;
  className?: string;
}

interface AssetCardProps {
  asset: Asset;
  isSelected: boolean;
  onSelect: () => void;
}

function AssetCard({ asset, isSelected, onSelect }: AssetCardProps) {
  const isMineral = asset.type === 'Mineral';
  const isWater = asset.type === 'Water';
  const isSovereign = asset.type === 'Sovereign';

  let themeClass = "border-amber-500 shadow-[0_0_12px_rgba(245,158,11,0.25)] bg-amber-950/40";
  let iconClass = "bg-amber-500/20 text-amber-400";
  let dotClass = "bg-amber-400";
  let IconComponent = Landmark;

  if (isMineral) {
    themeClass = "border-red-500 shadow-[0_0_12px_rgba(239,68,68,0.25)] bg-red-950/40";
    iconClass = "bg-red-500/20 text-red-400";
    dotClass = "bg-red-500";
    IconComponent = Radar;
  } else if (isWater) {
    themeClass = "border-blue-500 shadow-[0_0_12px_rgba(59,130,246,0.25)] bg-blue-950/40";
    iconClass = "bg-blue-500/20 text-blue-400";
    dotClass = "bg-blue-500";
    IconComponent = Droplet;
  }

  return (
    <button
      type="button"
      onClick={onSelect}
      className={clsx(
        "w-full text-left p-2.5 rounded-[3px] border transition-all duration-200 group flex items-start gap-2.5 relative focus:outline-none focus:ring-1 focus:ring-blue-500",
        isSelected
          ? themeClass
          : "bg-slate-900/60 border-slate-800/80 hover:border-slate-700 hover:bg-slate-800/80"
      )}
    >
      {/* Icon Indicator */}
      <div
        className={clsx(
          "mt-0.5 p-1.5 rounded-[3px] shrink-0",
          isSelected
            ? iconClass
            : "text-slate-400 bg-slate-800/80 group-hover:text-slate-200"
        )}
      >
        <IconComponent size={14} />
      </div>

      {/* Content */}
      <div className="flex-1 min-w-0">
        <div className="flex items-center justify-between gap-1 mb-0.5">
          <span
            className={clsx(
              "font-mono text-xs font-semibold truncate",
              isSelected ? "text-white" : "text-slate-200 group-hover:text-white"
            )}
          >
            {asset.name}
          </span>
          {asset.capital && (
            <span className="text-[10px] font-mono text-amber-300/80 truncate shrink-0 max-w-[110px]">
              {asset.capital.split('(')[0].trim()}
            </span>
          )}
          {!asset.capital && asset.status && (
            <span
              className={clsx(
                "text-[9px] font-mono px-1 py-0.2 rounded-[3px] shrink-0",
                asset.status === 'Ativo'
                  ? "text-emerald-400 bg-emerald-950/50 border border-emerald-800/40"
                  : asset.status === 'Protegido'
                  ? "text-cyan-400 bg-cyan-950/50 border border-cyan-800/40"
                  : "text-amber-400 bg-amber-950/50 border border-amber-800/40"
              )}
            >
              {asset.status}
            </span>
          )}
        </div>

        <div className="text-[10px] text-slate-400 uppercase tracking-wider flex items-center gap-1.5 truncate">
          <span className={clsx("inline-block w-1.5 h-1.5 rounded-full shrink-0", dotClass)}></span>
          <span className="font-semibold text-slate-300">{asset.country}</span>
          <span>•</span>
          <span className="truncate">{asset.region}</span>
        </div>

        {isSovereign && asset.officialLanguage && (
          <div className="text-[9px] font-mono text-slate-400 mt-1 truncate">
            <span className="text-slate-500">Idioma:</span> {asset.officialLanguage}
          </div>
        )}

        {/* Badges / Elements */}
        {asset.elements && asset.elements.length > 0 && (
          <div className="flex items-center gap-1 mt-1.5 flex-wrap">
            {asset.elements.slice(0, 3).map((elem) => (
              <span
                key={elem}
                className="text-[9px] font-mono px-1 py-0.2 rounded-[3px] bg-slate-800 text-slate-300 border border-slate-700/60 truncate max-w-[130px]"
              >
                {elem}
              </span>
            ))}
            {asset.elements.length > 3 && (
              <span className="text-[8px] font-mono text-slate-500">
                +{asset.elements.length - 3}
              </span>
            )}
          </div>
        )}
      </div>
    </button>
  );
}

export function AssetList({
  assets: assetItems,
  selectedAsset,
  onSelectAsset,
  searchQuery,
  onSearchChange,
  typeFilter,
  onTypeFilterChange,
  continentFilter,
  onContinentFilterChange,
  className
}: AssetListProps) {
  const sovereignAssets = assetItems.filter((a) => a.type === 'Sovereign');
  const mineralAssets = assetItems.filter((a) => a.type === 'Mineral');
  const waterAssets = assetItems.filter((a) => a.type === 'Water');

  return (
    <div
      className={twMerge(
        "flex flex-col bg-[#05101a] border border-slate-800/90 rounded-[3px] overflow-hidden shadow-lg",
        className
      )}
    >
      {/* Header & Search Bar */}
      <div className="p-3 border-b border-slate-800 bg-[#071522]/90 space-y-2.5">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Filter size={15} className="text-blue-400" />
            <span className="font-mono text-xs text-slate-300 uppercase tracking-wider font-semibold">
              Registros dos EUA ({assetItems.length})
            </span>
          </div>
          <span className="text-[10px] font-mono text-slate-400 uppercase bg-slate-800/80 px-1.5 py-0.5 rounded-[3px] border border-slate-700/60">
            {getShortRegionLabel(continentFilter)}
          </span>
        </div>

        {/* Search Input */}
        <div className="relative">
          <Search size={14} className="absolute left-2.5 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Buscar jazida, aquífero, bacia ou estado..."
            className="w-full bg-slate-900/90 border border-slate-700/80 rounded-[3px] pl-8 pr-7 py-1.5 text-xs text-white placeholder-slate-500 font-mono focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-colors"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => onSearchChange('')}
              className="absolute right-2 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white"
              title="Limpar busca"
            >
              <X size={13} />
            </button>
          )}
        </div>

        {/* Category & Region Quick Filters */}
        <div className="flex items-center gap-1.5 flex-wrap pt-0.5">
          <button
            type="button"
            onClick={() => onTypeFilterChange('ALL')}
            className={clsx(
              "text-[10px] font-mono px-2 py-0.5 rounded-[3px] border transition-colors",
              typeFilter === 'ALL'
                ? "bg-slate-700 text-white border-slate-500"
                : "bg-slate-900/60 text-slate-400 border-slate-800 hover:border-slate-700 hover:text-slate-300"
            )}
          >
            Todos
          </button>
          <button
            type="button"
            onClick={() => onTypeFilterChange('Sovereign')}
            className={clsx(
              "text-[10px] font-mono px-2 py-0.5 rounded-[3px] border flex items-center gap-1 transition-colors",
              typeFilter === 'Sovereign'
                ? "bg-amber-950/80 text-amber-300 border-amber-600"
                : "bg-slate-900/60 text-slate-400 border-slate-800 hover:border-slate-700 hover:text-amber-400"
            )}
          >
            <Landmark size={10} />
            <span>EUA</span>
          </button>
          <button
            type="button"
            onClick={() => onTypeFilterChange('Mineral')}
            className={clsx(
              "text-[10px] font-mono px-2 py-0.5 rounded-[3px] border flex items-center gap-1 transition-colors",
              typeFilter === 'Mineral'
                ? "bg-red-950/80 text-red-300 border-red-600"
                : "bg-slate-900/60 text-slate-400 border-slate-800 hover:border-slate-700 hover:text-red-400"
            )}
          >
            <Radar size={10} />
            <span>Minerais</span>
          </button>
          <button
            type="button"
            onClick={() => onTypeFilterChange('Water')}
            className={clsx(
              "text-[10px] font-mono px-2 py-0.5 rounded-[3px] border flex items-center gap-1 transition-colors",
              typeFilter === 'Water'
                ? "bg-blue-950/80 text-blue-300 border-blue-600"
                : "bg-slate-900/60 text-slate-400 border-slate-800 hover:border-slate-700 hover:text-blue-400"
            )}
          >
            <Droplet size={10} />
            <span>Hídricos</span>
          </button>

          {/* Region Dropdown */}
          <select
            value={continentFilter}
            onChange={(e) => onContinentFilterChange(e.target.value as FilterContinent)}
            className="ml-auto bg-slate-900 text-[10px] font-mono text-slate-300 border border-slate-700/80 rounded-[3px] px-1.5 py-0.5 focus:outline-none focus:border-blue-500 max-w-[140px]"
          >
            <option value="ALL">Todas as Américas</option>
            <option value="South America">América do Sul</option>
            <option value="Central America">América Central</option>
            <option value="Caribbean">Caribe</option>
            <option value="North America">América do Norte</option>
          </select>
        </div>
      </div>

      {/* Asset Groups List */}
      <div className="flex-1 overflow-y-auto p-3 space-y-4 custom-scrollbar">
        {assetItems.length === 0 ? (
          <div className="py-8 text-center text-slate-500">
            <Search size={24} className="mx-auto mb-2 opacity-30" />
            <p className="font-mono text-xs">Nenhum registro encontrado</p>
            <p className="text-[10px] text-slate-600 mt-1">Tente ajustar os termos de pesquisa ou filtros</p>
          </div>
        ) : (
          <>
            {/* Sovereign Country (USA) */}
            {sovereignAssets.length > 0 && (
              <div>
                <div className="flex items-center justify-between text-xs font-bold uppercase tracking-wider text-amber-400 mb-2 px-1">
                  <div className="flex items-center gap-1.5">
                    <Landmark size={14} />
                    <span>Estados Unidos</span>
                  </div>
                  <span className="text-[10px] font-mono bg-amber-950/60 border border-amber-800/40 text-amber-300 px-1.5 py-0.2 rounded-[3px]">
                    {sovereignAssets.length}
                  </span>
                </div>
                <div className="space-y-1.5">
                  {sovereignAssets.map((asset) => (
                    <AssetCard
                      key={asset.id}
                      asset={asset}
                      isSelected={selectedAsset?.id === asset.id}
                      onSelect={() => onSelectAsset(asset)}
                    />
                  ))}
                </div>
              </div>
            )}

            {/* Minerals */}
            {mineralAssets.length > 0 && (
              <div>
                <div className="flex items-center justify-between text-xs font-bold uppercase tracking-wider text-red-400 mb-2 px-1">
                  <div className="flex items-center gap-1.5">
                    <Radar size={14} />
                    <span>Minerais Estratégicos</span>
                  </div>
                  <span className="text-[10px] font-mono bg-red-950/60 border border-red-800/40 text-red-300 px-1.5 py-0.2 rounded-[3px]">
                    {mineralAssets.length}
                  </span>
                </div>
                <div className="space-y-1.5">
                  {mineralAssets.map((asset) => (
                    <AssetCard
                      key={asset.id}
                      asset={asset}
                      isSelected={selectedAsset?.id === asset.id}
                      onSelect={() => onSelectAsset(asset)}
                    />
                  ))}
                </div>
              </div>
            )}

            {/* Water Resources */}
            {waterAssets.length > 0 && (
              <div>
                <div className="flex items-center justify-between text-xs font-bold uppercase tracking-wider text-blue-400 mb-2 px-1">
                  <div className="flex items-center gap-1.5">
                    <Droplet size={14} />
                    <span>Aquíferos & Bacias</span>
                  </div>
                  <span className="text-[10px] font-mono bg-blue-950/60 border border-blue-800/40 text-blue-300 px-1.5 py-0.2 rounded-[3px]">
                    {waterAssets.length}
                  </span>
                </div>
                <div className="space-y-1.5">
                  {waterAssets.map((asset) => (
                    <AssetCard
                      key={asset.id}
                      asset={asset}
                      isSelected={selectedAsset?.id === asset.id}
                      onSelect={() => onSelectAsset(asset)}
                    />
                  ))}
                </div>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}
