import React, { useState } from 'react';
import { Asset, ActivePage } from '../../types';
import { copyToClipboardSecure } from '../../utils/security';
import {
  Info,
  Globe2,
  Activity,
  Sliders,
  Copy,
  Check,
  Target,
  Mountain,
  Landmark,
  Compass,
  ArrowRight,
  ExternalLink,
  BookOpen
} from 'lucide-react';
import { formatCoordinates, formatRange } from '../../utils/formatters';
import { clsx } from 'clsx';

interface DossierViewProps {
  asset: Asset | null;
  allAssets: Asset[];
  onSelectAsset: (asset: Asset) => void;
  onNavigatePage: (page: ActivePage) => void;
}

export function DossierView({
  asset,
  allAssets,
  onSelectAsset,
  onNavigatePage
}: DossierViewProps) {
  const [copied, setCopied] = useState(false);

  if (!asset) {
    return (
      <div className="w-full bg-[#040e1b] border border-slate-800 rounded-[3px] p-12 text-center flex flex-col items-center justify-center text-slate-400 font-mono">
        <Target size={48} className="text-slate-600 mb-3" />
        <h3 className="text-base font-bold text-white uppercase tracking-wider">
          Nenhum Registro Selecionado
        </h3>
        <p className="text-xs text-slate-500 mt-1 max-w-md font-sans">
          Selecione um depósito mineral, aquífero, bacia hidrográfica ou registro nacional do Brasil ou dos Estados Unidos no catálogo ou no mapa para ver a ficha completa.
        </p>
        <button
          type="button"
          onClick={() => onNavigatePage('targets')}
          className="mt-4 px-4 py-2 rounded-[3px] bg-blue-600 hover:bg-blue-500 text-white text-xs font-semibold transition-colors"
        >
          Explorar Ativos BR & EUA
        </button>
      </div>
    );
  }

  const handleCopyCoords = async () => {
    const coordText = `${asset.coordinates[1]}, ${asset.coordinates[0]}`;
    const ok = await copyToClipboardSecure(coordText);
    if (ok) {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const relatedAssets = allAssets
    .filter((a) => a.id !== asset.id && a.type === asset.type)
    .slice(0, 4);

  return (
    <div className="w-full flex flex-col gap-5 font-mono text-slate-200">
      {/* Header Banner */}
      <div className="bg-[#040e1b] border border-slate-800 rounded-[3px] p-4 sm:p-5 shadow-xl flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1.5 flex-wrap">
            <span className="text-[10px] uppercase tracking-widest px-2 py-0.5 rounded-[3px] bg-blue-950 text-blue-300 border border-blue-800/60 font-bold">
              FICHA TÉCNICA • {asset.country.toUpperCase()}
            </span>
            <span
              className={clsx(
                "text-[10px] px-2 py-0.5 rounded-[3px] font-bold uppercase border",
                asset.type === 'Mineral'
                  ? "bg-red-950/80 text-red-300 border-red-800/60"
                  : asset.type === 'Water'
                  ? "bg-blue-950/80 text-blue-300 border-blue-800/60"
                  : "bg-amber-950/80 text-amber-300 border-amber-800/60"
              )}
            >
              {asset.type === 'Mineral' ? 'Mineral' : asset.type === 'Water' ? 'H₂O' : 'Soberano'}
            </span>
            <span className="text-[10px] px-2 py-0.5 rounded-[3px] bg-emerald-950 text-emerald-400 border border-emerald-800 font-semibold">
              {asset.status || 'Ativo'}
            </span>
          </div>

          <h2 className="text-xl sm:text-2xl font-bold tracking-wider text-white">
            {asset.name}
          </h2>

          <p className="text-xs text-slate-400 mt-0.5">
            {asset.country} • {asset.region} • {asset.strategicDomain}
          </p>
        </div>

        <div className="flex items-center gap-2 flex-wrap">
          <button
            type="button"
            onClick={() => onNavigatePage('map')}
            className="px-3.5 py-2 rounded-[3px] bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold transition-all shadow flex items-center gap-1.5"
          >
            <Globe2 size={14} />
            <span>Ver no Mapa</span>
          </button>
          <button
            type="button"
            onClick={() => onNavigatePage('telemetry')}
            className="px-3 py-2 rounded-[3px] bg-slate-900 hover:bg-slate-800 text-cyan-300 hover:text-white border border-slate-700 text-xs font-bold transition-all flex items-center gap-1.5"
          >
            <Activity size={14} />
            <span>Telemetria</span>
          </button>
          <button
            type="button"
            onClick={() => onNavigatePage('studio')}
            className="px-3 py-2 rounded-[3px] bg-slate-900 hover:bg-slate-800 text-slate-300 hover:text-white border border-slate-700 text-xs font-bold transition-all flex items-center gap-1.5"
          >
            <Sliders size={14} />
            <span>Comparar</span>
          </button>
        </div>
      </div>

      {/* Main Content */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        <div className="lg:col-span-8 flex flex-col gap-4">
          <div className="bg-slate-950/80 border border-slate-800 rounded-[3px] p-4 sm:p-5 shadow-lg">
            <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2.5 flex items-center gap-2 pb-2 border-b border-slate-800">
              <Info size={14} className="text-blue-400" />
              Resumo Técnico e Geográfico
            </h3>
            <p className="text-sm text-slate-200 font-sans leading-relaxed">
              {asset.details}
            </p>

            {asset.elements && asset.elements.length > 0 && (
              <div className="mt-4 pt-3 border-t border-slate-800/80">
                <span className="text-[10px] text-slate-400 uppercase tracking-wider block mb-2 font-bold">
                  Elementos / Características Principais:
                </span>
                <div className="flex items-center gap-2 flex-wrap">
                  {asset.elements.map((el) => (
                    <div
                      key={el}
                      className="px-2.5 py-1 rounded-[3px] bg-blue-950/70 border border-blue-700/60 text-cyan-300 text-xs font-bold shadow-sm"
                    >
                      {el}
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {(asset.sourceOrg || asset.academicRef || asset.sourceUrl) && (
            <div className="bg-slate-950/80 border border-amber-900/40 rounded-[3px] p-4 sm:p-5 shadow-lg">
              <h3 className="text-xs font-bold text-amber-300 uppercase tracking-wider mb-3 flex items-center gap-2 pb-2 border-b border-slate-800">
                <BookOpen size={14} className="text-amber-400" />
                Sites Oficiais do Governo & Pesquisa Acadêmica
              </h3>

              <div className="flex flex-col gap-2.5 text-xs font-sans">
                {asset.sourceOrg && (
                  <div className="p-2.5 rounded-[3px] bg-slate-900/80 border border-slate-800">
                    <span className="text-[10px] font-mono text-slate-500 uppercase block">Agência / Órgão Oficial</span>
                    <span className="text-slate-100 font-semibold">{asset.sourceOrg}</span>
                  </div>
                )}
                {asset.academicRef && (
                  <div className="p-2.5 rounded-[3px] bg-slate-900/80 border border-slate-800">
                    <span className="text-[10px] font-mono text-slate-500 uppercase block">Referência Acadêmica / Estudo</span>
                    <span className="text-emerald-300">{asset.academicRef}</span>
                  </div>
                )}
                {asset.sourceUrl && (
                  <a
                    href={asset.sourceUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 px-3 py-2 rounded-[3px] bg-amber-950/60 hover:bg-amber-900/70 border border-amber-700/60 text-amber-200 font-mono text-xs font-semibold transition-colors w-fit"
                  >
                    <ExternalLink size={13} />
                    <span>Acessar Portal Oficial do Governo</span>
                  </a>
                )}
              </div>
            </div>
          )}

          <div className="bg-slate-950/80 border border-slate-800 rounded-[3px] p-4 sm:p-5 shadow-lg">
            <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3.5 flex items-center gap-2 pb-2 border-b border-slate-800">
              <Mountain size={14} className="text-cyan-400" />
              Parâmetros Geoambientais
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 text-xs">
              <div className="p-3 rounded-[3px] bg-slate-900/80 border border-slate-800">
                <span className="text-[10px] text-slate-500 uppercase block mb-1">Relevo e Geomorfologia</span>
                <span className="font-sans text-slate-200 leading-snug block">{asset.relief}</span>
              </div>

              <div className="p-3 rounded-[3px] bg-slate-900/80 border border-slate-800">
                <span className="text-[10px] text-slate-500 uppercase block mb-1">Regime Climático</span>
                <span className="font-sans text-slate-200 leading-snug block">{asset.climate}</span>
              </div>

              <div className="p-3 rounded-[3px] bg-slate-900/80 border border-slate-800">
                <span className="text-[10px] text-slate-500 uppercase block mb-1">Faixa Altimétrica</span>
                <span className="font-bold text-white text-sm tabular-nums">
                  {formatRange(asset.altitudeRange, 'm')}
                </span>
              </div>

              <div className="p-3 rounded-[3px] bg-slate-900/80 border border-slate-800">
                <span className="text-[10px] text-slate-500 uppercase block mb-1">Precipitação Anual</span>
                <span className="font-bold text-cyan-300 text-sm tabular-nums">
                  {formatRange(asset.precipitationRange, 'mm/ano')}
                </span>
              </div>

              <div className="p-3 rounded-[3px] bg-slate-900/80 border border-slate-800 sm:col-span-2">
                <span className="text-[10px] text-slate-500 uppercase block mb-1">Extensão e Dimensões</span>
                <span className="font-mono text-slate-200">{asset.dimensions}</span>
              </div>
            </div>
          </div>

          {(asset.capital || asset.governmentType || asset.officialLanguage) && (
            <div className="bg-slate-950/80 border border-slate-800 rounded-[3px] p-4 sm:p-5 shadow-lg">
              <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3.5 flex items-center gap-2 pb-2 border-b border-slate-800">
                <Landmark size={14} className="text-amber-400" />
                Dados Institucionais
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                {asset.capital && (
                  <div className="p-2.5 rounded-[3px] bg-slate-900/80 border border-slate-800">
                    <span className="text-[10px] text-slate-500 uppercase block">Capital Federal</span>
                    <span className="font-bold text-white">{asset.capital}</span>
                  </div>
                )}
                {asset.governmentType && (
                  <div className="p-2.5 rounded-[3px] bg-slate-900/80 border border-slate-800">
                    <span className="text-[10px] text-slate-500 uppercase block">Sistema de Governo</span>
                    <span className="text-slate-200">{asset.governmentType}</span>
                  </div>
                )}
                {asset.officialLanguage && (
                  <div className="p-2.5 rounded-[3px] bg-slate-900/80 border border-slate-800">
                    <span className="text-[10px] text-slate-500 uppercase block">Idioma</span>
                    <span className="text-slate-200">{asset.officialLanguage}</span>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>

        <div className="lg:col-span-4 flex flex-col gap-4">
          <div className="bg-slate-950/80 border border-slate-800 rounded-[3px] p-4 shadow-lg flex flex-col gap-3">
            <div className="flex items-center justify-between pb-2 border-b border-slate-800">
              <span className="text-xs font-bold text-white uppercase tracking-wider flex items-center gap-1.5">
                <Compass size={14} className="text-blue-400" />
                Coordenadas (WGS-84)
              </span>
              <button
                type="button"
                onClick={handleCopyCoords}
                className="text-[10px] text-blue-400 hover:text-blue-300 flex items-center gap-1"
              >
                {copied ? <Check size={12} className="text-emerald-400" /> : <Copy size={12} />}
                <span>{copied ? 'Copiado!' : 'Copiar'}</span>
              </button>
            </div>

            <div className="p-3 rounded-[3px] bg-[#020811] border border-blue-900/50 text-center">
              <span className="text-[10px] text-slate-500 uppercase block">Latitude / Longitude</span>
              <div className="text-base font-bold text-cyan-300 tracking-wider mt-0.5 tabular-nums">
                {formatCoordinates(asset.coordinates)}
              </div>
              <div className="text-[10px] text-slate-500 mt-1 tabular-nums">
                Lon {asset.coordinates[0]}°, Lat {asset.coordinates[1]}°
              </div>
            </div>

            <button
              type="button"
              onClick={() => onNavigatePage('map')}
              className="w-full py-2 rounded-[3px] bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold transition-colors flex items-center justify-center gap-1.5 shadow"
            >
              <Globe2 size={14} />
              <span>Centralizar no Mapa</span>
            </button>
          </div>

          {relatedAssets.length > 0 && (
            <div className="bg-slate-950/80 border border-slate-800 rounded-[3px] p-4 shadow-lg">
              <div className="flex items-center justify-between mb-3 pb-2 border-b border-slate-800">
                <span className="text-xs font-bold text-white uppercase tracking-wider">
                  Outros Registros Similares
                </span>
                <span className="text-[10px] text-slate-500">{asset.countryCode}</span>
              </div>

              <div className="flex flex-col gap-2">
                {relatedAssets.map((rel) => (
                  <div
                    key={rel.id}
                    onClick={() => onSelectAsset(rel)}
                    className="p-2.5 rounded-[3px] bg-slate-900/80 border border-slate-800 hover:border-blue-500/60 transition-colors cursor-pointer flex items-center justify-between gap-2 group"
                  >
                    <div className="min-w-0">
                      <div className="text-xs font-bold text-white truncate group-hover:text-blue-300 transition-colors">
                        {rel.name}
                      </div>
                      <div className="text-[10px] text-slate-400 truncate">
                        {rel.region}
                      </div>
                    </div>
                    <ArrowRight size={13} className="text-slate-500 group-hover:text-blue-400 shrink-0" />
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
