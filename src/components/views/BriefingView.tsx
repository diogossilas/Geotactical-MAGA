import React from 'react';
import { Asset, ActivePage, CountryScope } from '../../types';
import {
  Globe2,
  Activity,
  ListFilter,
  Info,
  Sliders,
  ChevronRight,
  Database,
  Compass,
  ArrowUpRight,
  Flame,
  Droplets,
  MapPin
} from 'lucide-react';
import { formatCoordinates } from '../../utils/formatters';
import { clsx } from 'clsx';

interface BriefingViewProps {
  allAssets: Asset[];
  countryScope: CountryScope;
  onChangeCountryScope: (scope: CountryScope) => void;
  selectedAsset: Asset | null;
  onSelectAsset: (asset: Asset) => void;
  onNavigatePage: (page: ActivePage) => void;
}

export function BriefingView({
  allAssets,
  countryScope,
  onChangeCountryScope,
  selectedAsset,
  onSelectAsset,
  onNavigatePage
}: BriefingViewProps) {
  const mineralAssets = allAssets.filter((a) => a.type === 'Mineral');
  const waterAssets = allAssets.filter((a) => a.type === 'Water');
  const sovereignAssets = allAssets.filter((a) => a.type === 'Sovereign');
  const protectedAssets = allAssets.filter(
    (a) => a.status === 'Protegido' || a.status === 'Reserva Estratégica'
  );

  // When showing BOTH, interleave top US & BR entries so both appear immediately
  const priorityAssets =
    countryScope === 'BOTH'
      ? [
          ...allAssets.filter((a) => a.countryCode === 'US').slice(0, 3),
          ...allAssets.filter((a) => a.countryCode === 'BR').slice(0, 3)
        ]
      : allAssets.slice(0, 6);

  const scopeName =
    countryScope === 'BOTH'
      ? 'Brasil (27 UF) & Estados Unidos (50+DC)'
      : countryScope === 'BR'
      ? 'Brasil (27 UF)'
      : 'Estados Unidos (50 Estados + DC)';

  return (
    <div className="w-full flex flex-col gap-5 font-mono text-slate-200">
      {/* Executive Header Banner */}
      <div className="bg-gradient-to-r from-[#07172b] via-[#040e1b] to-[#05211c] border border-blue-900/60 rounded-[3px] p-4 sm:p-5 shadow-xl relative overflow-hidden">
        <div className="relative z-10 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 mb-1 flex-wrap text-[11px]">
              <span className="text-emerald-300 font-bold uppercase tracking-wider">
                Panorama Geopolítico · {scopeName}
              </span>
              <span className="text-slate-600">·</span>
              <span className="text-cyan-400 font-semibold">
                Mapa Mundial · Dados Restritos a BR & EUA
              </span>
            </div>
            <h2 className="text-xl sm:text-2xl font-bold tracking-wider text-white uppercase">
              Ferrovias, Hidrovias, Oceanos e Minerais Críticos
            </h2>
            <p className="text-xs text-slate-400 mt-1 max-w-2xl font-sans leading-relaxed">
              Consulta integrada de Brasil e Estados Unidos no mapa mundial: malhas ferroviárias e hidroviárias, rotas marítimas pelos oceanos Pacífico, Atlântico e Índico, jazidas de terras raras/lítio/nióbio/ferro/cobre, aquíferos estratégicos, sites oficiais do governo e pesquisa acadêmica.
            </p>
          </div>

          <div className="flex items-center gap-2 flex-wrap">
            <div className="flex items-center bg-slate-950/90 border border-cyan-800/60 p-0.5 rounded-[3px] text-[11px]">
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
                        ? 'bg-emerald-600 text-white'
                        : opt.id === 'US'
                        ? 'bg-blue-600 text-white'
                        : 'bg-cyan-600 text-white'
                      : 'text-slate-400 hover:text-white'
                  )}
                >
                  {opt.label}
                </button>
              ))}
            </div>
            <button
              type="button"
              onClick={() => onNavigatePage('map')}
              className="px-3.5 py-2 rounded-[3px] bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold transition-all shadow-md flex items-center gap-2 whitespace-nowrap shrink-0"
            >
              <Globe2 size={15} />
              <span>Abrir Mapa Mundial</span>
              <ChevronRight size={14} />
            </button>
          </div>
        </div>
      </div>

      {/* KPI Stats Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <div
          onClick={() => onNavigatePage('targets')}
          className="bg-slate-950/80 border border-slate-800 hover:border-blue-500/50 p-3.5 rounded-[3px] cursor-pointer transition-all hover:bg-slate-900/90 group"
        >
          <div className="flex items-center justify-between text-slate-400 mb-1">
            <span className="text-[10px] uppercase tracking-wider font-semibold">Total Registros</span>
            <Database size={14} className="group-hover:text-blue-400 transition-colors" />
          </div>
          <div className="text-2xl font-bold text-white group-hover:text-blue-300 transition-colors tabular-nums">
            {allAssets.length}
          </div>
          <div className="text-[10px] text-slate-500 mt-1 flex items-center gap-1">
            <span>{countryScope === 'BOTH' ? 'Brasil + EUA' : countryScope === 'BR' ? 'Brasil (27 UF)' : 'EUA (50+DC)'}</span>
            <ArrowUpRight size={11} className="opacity-0 group-hover:opacity-100 transition-opacity" />
          </div>
        </div>

        <div
          onClick={() => onNavigatePage('targets')}
          className="bg-slate-950/80 border border-slate-800 hover:border-red-500/50 p-3.5 rounded-[3px] cursor-pointer transition-all hover:bg-slate-900/90 group"
        >
          <div className="flex items-center justify-between text-slate-400 mb-1">
            <span className="text-[10px] uppercase tracking-wider font-semibold">Minerais Críticos</span>
            <Flame size={14} className="text-red-400" />
          </div>
          <div className="text-2xl font-bold text-red-400 tabular-nums">{mineralAssets.length}</div>
          <div className="text-[10px] text-slate-500 mt-1">ETR, Li, Nb, Cu, Fe, U</div>
        </div>

        <div
          onClick={() => onNavigatePage('targets')}
          className="bg-slate-950/80 border border-slate-800 hover:border-cyan-500/50 p-3.5 rounded-[3px] cursor-pointer transition-all hover:bg-slate-900/90 group"
        >
          <div className="flex items-center justify-between text-slate-400 mb-1">
            <span className="text-[10px] uppercase tracking-wider font-semibold">Recursos H₂O</span>
            <Droplets size={14} className="text-cyan-400" />
          </div>
          <div className="text-2xl font-bold text-cyan-300 tabular-nums">{waterAssets.length}</div>
          <div className="text-[10px] text-slate-500 mt-1">Aquíferos & Bacias</div>
        </div>

        <div
          onClick={() => onNavigatePage('targets')}
          className="bg-slate-950/80 border border-slate-800 hover:border-emerald-500/50 p-3.5 rounded-[3px] cursor-pointer transition-all hover:bg-slate-900/90 group"
        >
          <div className="flex items-center justify-between text-slate-400 mb-1">
            <span className="text-[10px] uppercase tracking-wider font-semibold">Reservas / Soberania</span>
            <MapPin size={14} className="text-emerald-400" />
          </div>
          <div className="text-2xl font-bold text-emerald-300 tabular-nums">
            {protectedAssets.length + sovereignAssets.length}
          </div>
          <div className="text-[10px] text-slate-500 mt-1">Preservação & Gestão</div>
        </div>
      </div>

      {/* Main Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        <div className="lg:col-span-7 flex flex-col gap-4">
          <div className="bg-slate-950/90 border border-slate-800 rounded-[3px] p-4 shadow-lg">
            <div className="flex items-center justify-between mb-3.5 pb-2.5 border-b border-slate-800">
              <div className="flex items-center gap-2">
                <ListFilter size={16} className="text-blue-400" />
                <h3 className="text-sm font-bold text-white uppercase tracking-wider">
                  Destaques ({scopeName})
                </h3>
              </div>
              <button
                type="button"
                onClick={() => onNavigatePage('targets')}
                className="text-xs text-blue-400 hover:text-blue-300 flex items-center gap-1 transition-colors"
              >
                <span>Ver Todos ({allAssets.length})</span>
                <ChevronRight size={13} />
              </button>
            </div>

            <div className="flex flex-col gap-2">
              {priorityAssets.map((asset) => {
                const isSelected = selectedAsset?.id === asset.id;
                return (
                  <div
                    key={asset.id}
                    onClick={() => onSelectAsset(asset)}
                    className={`p-3 rounded-[3px] border transition-all cursor-pointer flex items-center justify-between gap-3 ${
                      isSelected
                        ? 'bg-blue-950/60 border-blue-500 shadow-md shadow-blue-900/20'
                        : 'bg-slate-900/60 border-slate-800/80 hover:bg-slate-900 hover:border-slate-700'
                    }`}
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <span
                        className={clsx(
                          'text-[9px] font-bold px-1.5 py-0.5 rounded-[3px] border shrink-0',
                          asset.countryCode === 'BR'
                            ? 'bg-emerald-950/80 text-emerald-300 border-emerald-700/70'
                            : 'bg-blue-950/80 text-blue-300 border-blue-700/70'
                        )}
                      >
                        {asset.countryCode}
                      </span>
                      <div className="min-w-0">
                        <div className="text-xs font-bold text-white truncate">{asset.name}</div>
                        <div className="text-[10px] text-slate-400 truncate">
                          {asset.region} • {asset.strategicDomain}
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                      <span className="text-[10px] text-slate-400 hidden sm:inline tabular-nums">
                        {formatCoordinates(asset.coordinates)}
                      </span>
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          onSelectAsset(asset);
                          onNavigatePage('details');
                        }}
                        className="px-2 py-1 rounded-[3px] bg-slate-800 hover:bg-blue-600 text-slate-300 hover:text-white text-[10px] transition-colors"
                      >
                        Dossiê
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {selectedAsset && (
            <div className="bg-slate-950/90 border border-blue-900/40 rounded-[3px] p-4 shadow-lg flex flex-col justify-between gap-3">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2 min-w-0">
                  <Info size={15} className="text-cyan-400 shrink-0" />
                  <span className="text-xs font-bold text-white uppercase tracking-wider truncate">
                    Selecionado ({selectedAsset.countryCode}): {selectedAsset.name}
                  </span>
                </div>
                <span className="text-[10px] px-2 py-0.5 rounded-[3px] bg-emerald-950 text-emerald-400 border border-emerald-800 shrink-0">
                  {selectedAsset.status || 'Ativo'}
                </span>
              </div>

              <p className="text-xs text-slate-300 font-sans leading-relaxed">
                {selectedAsset.details}
              </p>

              <div className="flex items-center gap-2 pt-2 border-t border-slate-800 flex-wrap">
                <button
                  type="button"
                  onClick={() => onNavigatePage('map')}
                  className="px-3 py-1.5 rounded-[3px] bg-blue-600 hover:bg-blue-500 text-white text-xs font-semibold flex items-center gap-1.5 transition-colors"
                >
                  <Globe2 size={13} />
                  <span>Localizar no Mapa</span>
                </button>
                <button
                  type="button"
                  onClick={() => onNavigatePage('details')}
                  className="px-3 py-1.5 rounded-[3px] bg-slate-900 hover:bg-slate-800 text-slate-300 hover:text-white border border-slate-700 text-xs font-semibold transition-colors"
                >
                  <span>Ver Ficha Técnica</span>
                </button>
                <button
                  type="button"
                  onClick={() => onNavigatePage('studio')}
                  className="px-3 py-1.5 rounded-[3px] bg-slate-900 hover:bg-slate-800 text-slate-300 hover:text-white border border-slate-700 text-xs font-semibold transition-colors flex items-center gap-1"
                >
                  <Sliders size={13} />
                  <span>Comparar no Studio</span>
                </button>
              </div>
            </div>
          )}
        </div>

        <div className="lg:col-span-5 flex flex-col gap-4">
          <div className="bg-slate-950/90 border border-slate-800 rounded-[3px] p-4 shadow-lg flex flex-col justify-between">
            <div className="flex items-center justify-between mb-3 pb-2 border-b border-slate-800">
              <div className="flex items-center gap-2">
                <Compass size={16} className="text-cyan-400" />
                <h3 className="text-sm font-bold text-white uppercase tracking-wider">
                  Mapa Mundial Interativo
                </h3>
              </div>
              <span className="text-[10px] text-emerald-400 font-semibold">BR + EUA</span>
            </div>

            <div
              onClick={() => onNavigatePage('map')}
              className="relative aspect-[16/10] bg-[#020811] rounded-[3px] border border-blue-900/70 overflow-hidden cursor-pointer group flex items-center justify-center p-4 text-center"
            >
              <div className="absolute inset-0 military-grid opacity-50 pointer-events-none"></div>
              <div className="relative z-10 flex flex-col items-center gap-2">
                <div className="p-3 rounded-full bg-blue-950/80 border border-emerald-500/60 text-emerald-300 group-hover:scale-110 transition-transform shadow-[0_0_15px_rgba(16,185,129,0.25)]">
                  <Globe2 size={26} />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-white group-hover:text-cyan-300 transition-colors">
                    Explorar Brasil & EUA no Globo
                  </h4>
                  <p className="text-[10px] text-slate-400 mt-0.5">
                    78 Jurisdições (27 UF + 50+DC) • Pacífico, Atlântico & Índico
                  </p>
                </div>
                <span className="px-3 py-1 rounded-[3px] bg-blue-600 group-hover:bg-blue-500 text-white text-[11px] font-semibold transition-colors mt-1 shadow">
                  Abrir Mapa →
                </span>
              </div>
            </div>
          </div>

          <div className="bg-slate-950/90 border border-slate-800 rounded-[3px] p-4 shadow-lg">
            <div className="flex items-center justify-between mb-3 pb-2 border-b border-slate-800">
              <div className="flex items-center gap-2">
                <Activity size={16} className="text-emerald-400" />
                <h3 className="text-sm font-bold text-white uppercase tracking-wider">
                  Comparativo Rápido BR vs EUA
                </h3>
              </div>
              <span className="text-[10px] text-slate-400 font-semibold">USGS / SGB</span>
            </div>

            <div className="grid grid-cols-2 gap-2 text-xs">
              <div className="p-2.5 rounded-[3px] bg-blue-950/25 border border-blue-900/50">
                <span className="text-[10px] text-blue-300 block">EUA · Malha Ferroviária</span>
                <span className="text-sm font-bold text-white tabular-nums">~225.000 km</span>
                <span className="text-[9px] text-slate-400 block mt-0.5">6 Ferrovias Classe I</span>
              </div>
              <div className="p-2.5 rounded-[3px] bg-emerald-950/25 border border-emerald-900/50">
                <span className="text-[10px] text-emerald-300 block">BR · Malha Ferroviária</span>
                <span className="text-sm font-bold text-white tabular-nums">~30.000 km</span>
                <span className="text-[9px] text-slate-400 block mt-0.5">Expansão FIOL / FICO / PAC</span>
              </div>
              <div className="p-2.5 rounded-[3px] bg-blue-950/25 border border-blue-900/50">
                <span className="text-[10px] text-blue-300 block">EUA · Área / Lagos</span>
                <span className="text-sm font-bold text-cyan-300 tabular-nums">9,83 M km²</span>
                <span className="text-[9px] text-slate-400 block mt-0.5">21% água doce superficial</span>
              </div>
              <div className="p-2.5 rounded-[3px] bg-emerald-950/25 border border-emerald-900/50">
                <span className="text-[10px] text-emerald-300 block">BR · Área / Nióbio</span>
                <span className="text-sm font-bold text-emerald-300 tabular-nums">8,51 M km²</span>
                <span className="text-[9px] text-slate-400 block mt-0.5">&gt;75% nióbio mundial (Araxá)</span>
              </div>
            </div>

            <button
              type="button"
              onClick={() => onNavigatePage('legal')}
              className="w-full mt-3 py-2 rounded-[3px] bg-slate-900 hover:bg-slate-800 border border-slate-700 text-xs text-slate-300 hover:text-white transition-colors flex items-center justify-center gap-1.5 font-semibold"
            >
              <span>Abrir Fontes Oficiais & Pesquisas (BR + EUA)</span>
              <ChevronRight size={13} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
