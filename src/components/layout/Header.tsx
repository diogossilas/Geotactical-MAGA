import React, { useState, useEffect, useRef } from 'react';
import {
  Activity,
  ShieldCheck,
  Database,
  Radio,
  Globe2,
  ListFilter,
  Info,
  Sliders,
  LayoutDashboard,
  Scale,
  Menu,
  X,
  Compass
} from 'lucide-react';
import { ActivePage, Asset, CountryScope } from '../../types';
import { clsx } from 'clsx';

interface HeaderProps {
  activePage: ActivePage;
  onNavigatePage: (page: ActivePage) => void;
  selectedAsset?: Asset | null;
  countryScope: CountryScope;
  onChangeCountryScope: (scope: CountryScope) => void;
  scopedAssets: Asset[];
}

export function Header({
  activePage,
  onNavigatePage,
  selectedAsset,
  countryScope,
  onChangeCountryScope,
  scopedAssets
}: HeaderProps) {
  const [utcTime, setUtcTime] = useState('');
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const updateClock = () => {
      const now = new Date();
      const hours = String(now.getUTCHours()).padStart(2, '0');
      const minutes = String(now.getUTCMinutes()).padStart(2, '0');
      const seconds = String(now.getUTCSeconds()).padStart(2, '0');
      setUtcTime(`${hours}:${minutes}:${seconds} UTC`);
    };

    updateClock();
    const interval = setInterval(updateClock, 1000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const handleClickOutside = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setMenuOpen(false);
      }
    };
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMenuOpen(false);
    };
    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [menuOpen]);

  const totalMinerals = scopedAssets.filter((a) => a.type === 'Mineral').length;
  const totalWater = scopedAssets.filter((a) => a.type === 'Water').length;
  const statesBadge = countryScope === 'BOTH' ? '78 UF' : countryScope === 'US' ? '50+DC' : '27 UF';
  const scopeLabel =
    countryScope === 'BOTH'
      ? 'Brasil & EUA'
      : countryScope === 'US'
      ? 'Estados Unidos'
      : 'Brasil';

  const primaryNav: { id: ActivePage; label: string }[] = [
    { id: 'map', label: 'Mapa Mundial' },
    { id: 'brief', label: 'Resumo' },
    { id: 'legal', label: 'Gov & Leis' }
  ];

  const allNavItems: {
    id: ActivePage;
    label: string;
    subtitle: string;
    icon: React.ComponentType<{ size: number; className?: string }>;
    badge?: string;
  }[] = [
    { id: 'map', label: 'Mapa Mundial', subtitle: 'Hidrovias, ferrovias e oceanos', icon: Globe2, badge: statesBadge },
    { id: 'brief', label: 'Resumo BR · EUA', subtitle: 'Panorama executivo e prioridades', icon: LayoutDashboard },
    { id: 'legal', label: 'Gov, Leis & Acadêmico', subtitle: 'Projetos oficiais e pesquisa', icon: Scale },
    { id: 'telemetry', label: 'Telemetria (5x)', subtitle: 'Indicadores em séries temporais', icon: Activity },
    { id: 'targets', label: `Ativos (${scopeLabel})`, subtitle: 'Catálogo filtrável de polos', icon: ListFilter, badge: String(scopedAssets.length) },
    { id: 'details', label: 'Dossiê Detalhes', subtitle: 'Ficha técnica do ativo ativo', icon: Info },
    { id: 'studio', label: 'Studio Comparativo', subtitle: 'Matriz lado a lado', icon: Sliders }
  ];

  const scopeOptions: { id: CountryScope; label: string; short: string }[] = [
    { id: 'BOTH', label: 'BR + EUA', short: 'Ambos' },
    { id: 'BR', label: 'BR', short: 'BR' },
    { id: 'US', label: 'EUA', short: 'EUA' }
  ];

  const handleSelectPage = (id: ActivePage) => {
    onNavigatePage(id);
    setMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 w-full bg-[#03070e]/95 backdrop-blur-md border-b border-[#d4af6a]/25 shadow-[0_6px_28px_rgba(0,0,0,0.45)]">
      <div className="w-full px-3 sm:px-4 lg:px-6 h-14 sm:h-[60px] flex items-center justify-between gap-3">
        {/* Left: Monogram & Wordmark */}
        <button
          type="button"
          onClick={() => handleSelectPage('map')}
          className="flex items-center gap-2.5 shrink-0 cursor-pointer group focus:outline-none"
          aria-label="Ir para o Mapa Mundial GeoTactical"
        >
          <div className="w-8 h-8 rounded-[3px] bg-[#0a1424] border border-[#d4af6a]/55 flex items-center justify-center shadow-[inset_0_1px_0_rgba(212,175,106,0.25)] group-hover:border-[#d4af6a] transition-colors">
            <Compass size={16} className="text-[#d4af6a]" />
          </div>
          <div className="flex flex-col items-start leading-none">
            <span className="font-mono text-sm sm:text-[15px] font-bold tracking-[0.18em] text-white uppercase whitespace-nowrap">
              GeoTactical
            </span>
            <span className="font-mono text-[9px] tracking-[0.24em] text-[#d4af6a]/85 uppercase mt-1 whitespace-nowrap">
              BR &amp; EUA · Atlas Executivo
            </span>
          </div>
        </button>

        {/* Center: Clean 3-Link Executive Navigation (Desktop) */}
        <nav aria-label="Navegação principal" className="hidden md:flex items-center gap-1 h-full">
          {primaryNav.map((item) => {
            const isActive = activePage === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleSelectPage(item.id)}
                className={clsx(
                  'relative h-full px-4 flex items-center text-[11px] font-mono uppercase tracking-[0.14em] font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer',
                  isActive ? 'text-[#f3deb3]' : 'text-slate-400 hover:text-white'
                )}
              >
                <span>{item.label}</span>
                {isActive && (
                  <span className="absolute bottom-0 left-3 right-3 h-[2px] bg-[#d4af6a]" />
                )}
              </button>
            );
          })}
        </nav>

        {/* Right: Scope Toggle + Hamburger Menu */}
        <div className="flex items-center gap-2 shrink-0" ref={menuRef}>
          {/* Compact Scope Switcher */}
          <div
            role="group"
            aria-label="Selecionar país dos dados"
            className="hidden sm:flex items-center bg-[#060f1d] border border-slate-700/70 p-0.5 rounded-[3px] gap-0.5"
          >
            {scopeOptions.map((opt) => {
              const isActive = countryScope === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => onChangeCountryScope(opt.id)}
                  className={clsx(
                    'px-2.5 py-1 rounded-[3px] text-[10px] font-mono font-bold tracking-wider transition-colors whitespace-nowrap shrink-0 cursor-pointer',
                    isActive
                      ? opt.id === 'BR'
                        ? 'bg-emerald-700/90 text-white'
                        : opt.id === 'US'
                        ? 'bg-blue-700/90 text-white'
                        : 'bg-[#d4af6a] text-[#050a12]'
                      : 'text-slate-400 hover:text-white hover:bg-slate-800/70'
                  )}
                >
                  {opt.label}
                </button>
              );
            })}
          </div>

          {/* Live UTC Pill (XL only for minimal clutter) */}
          <div className="hidden xl:flex items-center gap-1.5 px-2.5 py-1.5 rounded-[3px] bg-[#060f1d] border border-slate-800/90 text-[10px] font-mono text-slate-300 tabular-nums whitespace-nowrap">
            <Radio size={12} className="text-[#d4af6a]" />
            <span>{utcTime || '--:--:-- UTC'}</span>
          </div>

          {/* Main Hamburger Button */}
          <div className="relative">
            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-expanded={menuOpen}
              aria-label={menuOpen ? 'Fechar menu de navegação' : 'Abrir menu de navegação'}
              className={clsx(
                'flex items-center gap-2 px-3 py-1.5 rounded-[3px] border text-[11px] font-mono font-semibold uppercase tracking-[0.12em] transition-colors whitespace-nowrap shrink-0 cursor-pointer',
                menuOpen
                  ? 'bg-[#d4af6a] text-[#050a12] border-[#d4af6a]'
                  : 'bg-[#071120] hover:bg-[#0d1c33] text-[#f3deb3] border-[#d4af6a]/45'
              )}
            >
              {menuOpen ? <X size={15} /> : <Menu size={15} />}
              <span className="hidden sm:inline">Menu</span>
            </button>

            {/* Executive Dropdown Drawer */}
            {menuOpen && (
              <div
                role="menu"
                className="fixed sm:absolute right-2 sm:right-0 top-14 sm:top-[calc(100%+10px)] w-[calc(100vw-1rem)] sm:w-[340px] max-h-[82vh] overflow-y-auto custom-scrollbar bg-[#050c17]/98 border border-[#d4af6a]/35 rounded-[3px] shadow-[0_24px_60px_rgba(0,0,0,0.8)] backdrop-blur-xl p-3 flex flex-col gap-3 z-50"
              >
                {/* Scope Switcher inside Menu (always visible on mobile) */}
                <div className="sm:hidden flex flex-col gap-1.5 pb-2.5 border-b border-slate-800/80">
                  <span className="text-[9px] font-mono uppercase tracking-[0.18em] text-[#d4af6a]/85">
                    Escopo Territorial
                  </span>
                  <div className="grid grid-cols-3 gap-1">
                    {scopeOptions.map((opt) => {
                      const isActive = countryScope === opt.id;
                      return (
                        <button
                          key={opt.id}
                          type="button"
                          onClick={() => onChangeCountryScope(opt.id)}
                          className={clsx(
                            'py-1.5 rounded-[3px] text-[10px] font-mono font-bold border transition-colors cursor-pointer',
                            isActive
                              ? opt.id === 'BR'
                                ? 'bg-emerald-700 text-white border-emerald-500'
                                : opt.id === 'US'
                                ? 'bg-blue-700 text-white border-blue-500'
                                : 'bg-[#d4af6a] text-[#050a12] border-[#d4af6a]'
                              : 'bg-[#091323] text-slate-300 border-slate-800 hover:border-slate-600'
                          )}
                        >
                          {opt.label}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* All 7 Views */}
                <div className="flex flex-col gap-1">
                  <div className="flex items-center justify-between px-1 pb-1">
                    <span className="text-[9px] font-mono uppercase tracking-[0.18em] text-[#d4af6a]/85">
                      Módulos da Plataforma
                    </span>
                    <span className="text-[9px] font-mono text-slate-500">{statesBadge}</span>
                  </div>
                  {allNavItems.map((item) => {
                    const Icon = item.icon;
                    const isActive = activePage === item.id;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        role="menuitem"
                        onClick={() => handleSelectPage(item.id)}
                        className={clsx(
                          'w-full flex items-center justify-between gap-2.5 px-2.5 py-2 rounded-[3px] border text-left transition-colors cursor-pointer',
                          isActive
                            ? 'bg-[#d4af6a]/15 border-[#d4af6a]/60 text-white'
                            : 'bg-[#071120]/60 border-transparent hover:bg-[#0d1c33] hover:border-slate-700/70 text-slate-300'
                        )}
                      >
                        <div className="flex items-center gap-2.5 min-w-0">
                          <Icon
                            size={14}
                            className={isActive ? 'text-[#d4af6a] shrink-0' : 'text-slate-400 shrink-0'}
                          />
                          <div className="min-w-0">
                            <div className="font-mono text-[11px] font-semibold truncate">
                              {item.label}
                            </div>
                            <div className="text-[10px] text-slate-400 font-sans truncate">
                              {item.subtitle}
                            </div>
                          </div>
                        </div>
                        {item.badge && (
                          <span
                            className={clsx(
                              'text-[9px] font-mono px-1.5 py-0.5 rounded-[3px] font-bold shrink-0 tabular-nums',
                              isActive
                                ? 'bg-[#d4af6a] text-[#050a12]'
                                : 'bg-slate-900 text-slate-300 border border-slate-700/70'
                            )}
                          >
                            {item.badge}
                          </span>
                        )}
                      </button>
                    );
                  })}
                </div>

                {/* Compact Metrics Strip */}
                <div className="grid grid-cols-3 gap-1.5 pt-2.5 border-t border-slate-800/80 font-mono text-[10px]">
                  <div className="px-2 py-1.5 rounded-[3px] bg-[#071120] border border-slate-800 flex flex-col">
                    <span className="text-[8px] text-slate-500 uppercase flex items-center gap-1">
                      <Database size={9} /> Total
                    </span>
                    <span className="text-sm font-bold text-white tabular-nums">{scopedAssets.length}</span>
                  </div>
                  <div className="px-2 py-1.5 rounded-[3px] bg-red-950/25 border border-red-900/40 flex flex-col">
                    <span className="text-[8px] text-red-300/80 uppercase">Minas</span>
                    <span className="text-sm font-bold text-red-300 tabular-nums">{totalMinerals}</span>
                  </div>
                  <div className="px-2 py-1.5 rounded-[3px] bg-sky-950/25 border border-sky-900/40 flex flex-col">
                    <span className="text-[8px] text-sky-300/80 uppercase">H₂O</span>
                    <span className="text-sm font-bold text-sky-300 tabular-nums">{totalWater}</span>
                  </div>
                </div>

                {/* Selected Asset + Footer Meta */}
                <div className="flex items-center justify-between gap-2 pt-2 border-t border-slate-800/80 text-[10px] font-mono text-slate-400">
                  <div className="flex items-center gap-1.5 min-w-0">
                    <ShieldCheck size={12} className="text-emerald-400 shrink-0" />
                    <span className="text-emerald-300 font-semibold">WGS-84</span>
                    {selectedAsset && (
                      <span className="truncate text-slate-400">
                        · {selectedAsset.countryCode}: {selectedAsset.name.split('(')[0].trim()}
                      </span>
                    )}
                  </div>
                  <span className="tabular-nums text-[#d4af6a]/90 shrink-0">
                    {utcTime || 'UTC'}
                  </span>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}

