import React, { useState } from 'react';
import { Asset, ActivePage, CountryScope } from '../../types';
import { copyToClipboardSecure, generateIntegrityHash } from '../../utils/security';
import {
  Globe2,
  ArrowRight,
  Copy,
  Check,
  Zap,
  Info
} from 'lucide-react';
import { formatCoordinates, formatRange } from '../../utils/formatters';
import { clsx } from 'clsx';

interface TacticalStudioViewProps {
  allAssets: Asset[];
  countryScope: CountryScope;
  selectedAsset: Asset | null;
  onSelectAsset: (asset: Asset) => void;
  onNavigatePage: (page: ActivePage) => void;
}

export function TacticalStudioView({
  allAssets,
  countryScope,
  selectedAsset,
  onSelectAsset,
  onNavigatePage
}: TacticalStudioViewProps) {
  const targetA = selectedAsset || allAssets[0] || null;

  const [targetBId, setTargetBId] = useState<string>(
    () => (allAssets.find((a) => a.id !== targetA?.id)?.id || allAssets[1]?.id || '')
  );
  const targetB = allAssets.find((a) => a.id === targetBId) || null;

  const [scenario, setScenario] = useState<'NOMINAL' | 'INTENSE_RAIN' | 'DROUGHT' | 'SEISMIC'>('NOMINAL');
  const [copiedReport, setCopiedReport] = useState(false);

  const handleCopyReport = async () => {
    if (!targetA) return;
    const rawPayload = `${targetA.name}:${targetA.country}:${targetA.coordinates.join(',')}:${scenario}:${Date.now()}`;
    const hash = generateIntegrityHash(rawPayload);
    const text = `=== RELATÓRIO COMPARATIVO (${countryScope === 'BOTH' ? 'BR & EUA' : countryScope}) ===\nRegistro A: ${targetA.name} (${targetA.country} · ${targetA.region})\nTipo: ${targetA.type} | Domínio: ${targetA.strategicDomain}\nCoordenadas: ${formatCoordinates(targetA.coordinates)}\nCenário: ${scenario}\nStatus: ${targetA.status || 'Ativo'}\n[HASH DE INTEGRIDADE: ${hash}]\n`;
    const ok = await copyToClipboardSecure(text);
    if (ok) {
      setCopiedReport(true);
      setTimeout(() => setCopiedReport(false), 2000);
    }
  };

  return (
    <div className="w-full flex flex-col gap-5 font-mono text-slate-200">
      {/* Header Banner */}
      <div className="bg-[#040e1b] border border-slate-800 rounded-[3px] p-4 sm:p-5 shadow-xl flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1.5 flex-wrap">
            <span className="text-[10px] uppercase tracking-widest px-2 py-0.5 rounded-[3px] bg-purple-950 text-purple-300 border border-purple-800/60 font-bold">
              STUDIO COMPARATIVO • {countryScope === 'BOTH' ? 'BRASIL & EUA' : countryScope === 'BR' ? 'BRASIL' : 'EUA'}
            </span>
            <span className="text-[10px] text-emerald-400 font-semibold flex items-center gap-1">
              <span className="w-2 h-2 rounded-full bg-emerald-400"></span>
              ANÁLISE CRUZADA
            </span>
          </div>

          <h2 className="text-xl sm:text-2xl font-bold tracking-wider text-white">
            Comparação de Ativos (Brasil & Estados Unidos)
          </h2>
          <p className="text-xs text-slate-400 mt-0.5 max-w-xl font-sans leading-relaxed">
            Compare jazidas minerais e bacias/aquíferos do Brasil e dos EUA lado a lado (ex.: Carajás vs Mesabi, Guarani vs Ogallala, Jequitinhonha vs Thacker Pass).
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={handleCopyReport}
            className="px-3 py-2 rounded-[3px] bg-slate-900 hover:bg-slate-800 text-slate-300 hover:text-white border border-slate-700 text-xs font-semibold transition-colors flex items-center gap-1.5"
          >
            {copiedReport ? <Check size={13} className="text-emerald-400" /> : <Copy size={13} />}
            <span>{copiedReport ? 'Relatório Copiado!' : 'Copiar Análise'}</span>
          </button>
          <button
            type="button"
            onClick={() => onNavigatePage('map')}
            className="px-3.5 py-2 rounded-[3px] bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold transition-all shadow flex items-center gap-1.5"
          >
            <Globe2 size={14} />
            <span>Voltar ao Mapa</span>
          </button>
        </div>
      </div>

      {/* Target Selectors */}
      <div className="bg-slate-950/80 border border-slate-800 rounded-[3px] p-4 shadow-lg grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="text-[10px] text-cyan-400 uppercase font-bold tracking-wider block mb-1.5">
            Registro Primário [A]:
          </label>
          <select
            value={targetA?.id || ''}
            onChange={(e) => {
              const found = allAssets.find((a) => a.id === e.target.value);
              if (found) onSelectAsset(found);
            }}
            className="w-full bg-[#030d1a] border border-blue-900/60 rounded-[3px] px-3 py-2 text-xs text-white focus:outline-none focus:border-blue-500 font-mono"
          >
            {allAssets.map((a) => (
              <option key={a.id} value={a.id}>
                [{a.countryCode}] {a.name} ({a.region})
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="text-[10px] text-purple-400 uppercase font-bold tracking-wider block mb-1.5">
            Registro Comparativo [B]:
          </label>
          <select
            value={targetBId}
            onChange={(e) => setTargetBId(e.target.value)}
            className="w-full bg-[#030d1a] border border-purple-900/60 rounded-[3px] px-3 py-2 text-xs text-white focus:outline-none focus:border-purple-500 font-mono"
          >
            {allAssets.map((a) => (
              <option key={a.id} value={a.id}>
                [{a.countryCode}] {a.name} ({a.region})
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Side-by-Side Comparison */}
      {targetA && targetB && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          <div className="bg-slate-950/80 border border-blue-900/60 rounded-[3px] p-4 sm:p-5 shadow-lg flex flex-col justify-between gap-4">
            <div>
              <div className="flex items-center justify-between pb-2 border-b border-slate-800">
                <span className="text-[10px] text-cyan-400 font-bold uppercase tracking-wider">
                  REGISTRO [A]
                </span>
                <span className="text-[10px] px-2 py-0.5 rounded-[3px] bg-blue-950 text-blue-300 border border-blue-800">
                  {targetA.countryCode} · {targetA.type === 'Mineral' ? 'Mineral' : targetA.type === 'Water' ? 'H₂O' : 'Nacional'}
                </span>
              </div>

              <h3 className="text-lg font-bold text-white mt-2">{targetA.name}</h3>
              <p className="text-xs text-slate-400">{targetA.region}</p>

              <div className="grid grid-cols-2 gap-2 mt-4 text-xs">
                <div className="p-2 rounded-[3px] bg-slate-900/80 border border-slate-800">
                  <span className="text-[9px] text-slate-500 uppercase block">Coordenadas</span>
                  <span className="text-cyan-300 font-semibold tabular-nums">{formatCoordinates(targetA.coordinates)}</span>
                </div>
                <div className="p-2 rounded-[3px] bg-slate-900/80 border border-slate-800">
                  <span className="text-[9px] text-slate-500 uppercase block">Altitude</span>
                  <span className="text-white font-semibold tabular-nums">{formatRange(targetA.altitudeRange, 'm')}</span>
                </div>
                <div className="p-2 rounded-[3px] bg-slate-900/80 border border-slate-800">
                  <span className="text-[9px] text-slate-500 uppercase block">Precipitação</span>
                  <span className="text-white font-semibold tabular-nums">{formatRange(targetA.precipitationRange, 'mm/ano')}</span>
                </div>
                <div className="p-2 rounded-[3px] bg-slate-900/80 border border-slate-800">
                  <span className="text-[9px] text-slate-500 uppercase block">Status</span>
                  <span className="text-emerald-400 font-semibold">{targetA.status || 'Ativo'}</span>
                </div>
              </div>

              <p className="text-xs text-slate-300 font-sans mt-3 line-clamp-3 leading-relaxed">
                {targetA.details}
              </p>
            </div>

            <div className="pt-3 border-t border-slate-800 flex items-center justify-between text-xs gap-2">
              <span className="text-[10px] text-slate-500 truncate">{targetA.dimensions}</span>
              <button
                type="button"
                onClick={() => {
                  onSelectAsset(targetA);
                  onNavigatePage('details');
                }}
                className="text-blue-400 hover:text-blue-300 flex items-center gap-1 shrink-0"
              >
                <span>Dossiê</span>
                <ArrowRight size={12} />
              </button>
            </div>
          </div>

          <div className="bg-slate-950/80 border border-purple-900/60 rounded-[3px] p-4 sm:p-5 shadow-lg flex flex-col justify-between gap-4">
            <div>
              <div className="flex items-center justify-between pb-2 border-b border-slate-800">
                <span className="text-[10px] text-purple-400 font-bold uppercase tracking-wider">
                  REGISTRO [B]
                </span>
                <span className="text-[10px] px-2 py-0.5 rounded-[3px] bg-purple-950 text-purple-300 border border-purple-800">
                  {targetB.countryCode} · {targetB.type === 'Mineral' ? 'Mineral' : targetB.type === 'Water' ? 'H₂O' : 'Nacional'}
                </span>
              </div>

              <h3 className="text-lg font-bold text-white mt-2">{targetB.name}</h3>
              <p className="text-xs text-slate-400">{targetB.region}</p>

              <div className="grid grid-cols-2 gap-2 mt-4 text-xs">
                <div className="p-2 rounded-[3px] bg-slate-900/80 border border-slate-800">
                  <span className="text-[9px] text-slate-500 uppercase block">Coordenadas</span>
                  <span className="text-purple-300 font-semibold tabular-nums">{formatCoordinates(targetB.coordinates)}</span>
                </div>
                <div className="p-2 rounded-[3px] bg-slate-900/80 border border-slate-800">
                  <span className="text-[9px] text-slate-500 uppercase block">Altitude</span>
                  <span className="text-white font-semibold tabular-nums">{formatRange(targetB.altitudeRange, 'm')}</span>
                </div>
                <div className="p-2 rounded-[3px] bg-slate-900/80 border border-slate-800">
                  <span className="text-[9px] text-slate-500 uppercase block">Precipitação</span>
                  <span className="text-white font-semibold tabular-nums">{formatRange(targetB.precipitationRange, 'mm/ano')}</span>
                </div>
                <div className="p-2 rounded-[3px] bg-slate-900/80 border border-slate-800">
                  <span className="text-[9px] text-slate-500 uppercase block">Status</span>
                  <span className="text-emerald-400 font-semibold">{targetB.status || 'Ativo'}</span>
                </div>
              </div>

              <p className="text-xs text-slate-300 font-sans mt-3 line-clamp-3 leading-relaxed">
                {targetB.details}
              </p>
            </div>

            <div className="pt-3 border-t border-slate-800 flex items-center justify-between text-xs gap-2">
              <span className="text-[10px] text-slate-500 truncate">{targetB.dimensions}</span>
              <button
                type="button"
                onClick={() => {
                  onSelectAsset(targetB);
                  onNavigatePage('details');
                }}
                className="text-purple-400 hover:text-purple-300 flex items-center gap-1 shrink-0"
              >
                <span>Dossiê</span>
                <ArrowRight size={12} />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Environmental Scenario Reference */}
      <div className="bg-slate-950/90 border border-slate-800 rounded-[3px] p-4 sm:p-5 shadow-lg flex flex-col gap-4">
        <div className="flex items-center justify-between pb-2 border-b border-slate-800">
          <div className="flex items-center gap-2">
            <Zap size={16} className="text-amber-400" />
            <h3 className="text-sm font-bold text-white uppercase tracking-wider">
              Cenários Ambientais e Operacionais
            </h3>
          </div>
          <span className="text-[10px] text-slate-400">Avaliação Qualitativa</span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
          <button
            type="button"
            onClick={() => setScenario('NOMINAL')}
            className={clsx(
              "p-2.5 rounded-[3px] border text-left transition-all",
              scenario === 'NOMINAL'
                ? "bg-emerald-950/60 border-emerald-500 text-white"
                : "bg-slate-900/60 border-slate-800 text-slate-400 hover:text-white"
            )}
          >
            <span className="text-xs font-bold block">1. Regular</span>
            <span className="text-[10px] opacity-75">Regime típico</span>
          </button>

          <button
            type="button"
            onClick={() => setScenario('INTENSE_RAIN')}
            className={clsx(
              "p-2.5 rounded-[3px] border text-left transition-all",
              scenario === 'INTENSE_RAIN'
                ? "bg-cyan-950/60 border-cyan-500 text-white"
                : "bg-slate-900/60 border-slate-800 text-slate-400 hover:text-white"
            )}
          >
            <span className="text-xs font-bold block">2. Cheias Fluviais</span>
            <span className="text-[10px] opacity-75">Mississippi / Ohio</span>
          </button>

          <button
            type="button"
            onClick={() => setScenario('DROUGHT')}
            className={clsx(
              "p-2.5 rounded-[3px] border text-left transition-all",
              scenario === 'DROUGHT'
                ? "bg-amber-950/60 border-amber-500 text-white"
                : "bg-slate-900/60 border-slate-800 text-slate-400 hover:text-white"
            )}
          >
            <span className="text-xs font-bold block">3. Seca Severa</span>
            <span className="text-[10px] opacity-75">Colorado / Ogallala</span>
          </button>

          <button
            type="button"
            onClick={() => setScenario('SEISMIC')}
            className={clsx(
              "p-2.5 rounded-[3px] border text-left transition-all",
              scenario === 'SEISMIC'
                ? "bg-red-950/60 border-red-500 text-white"
                : "bg-slate-900/60 border-slate-800 text-slate-400 hover:text-white"
            )}
          >
            <span className="text-xs font-bold block">4. Monitoramento Crítico</span>
            <span className="text-[10px] opacity-75">Falhas / Subsidência</span>
          </button>
        </div>

        <div className="p-3.5 rounded-[3px] bg-slate-900/80 border border-slate-800 text-xs text-slate-300 font-sans flex items-start gap-3">
          <Info size={16} className="text-cyan-400 shrink-0 mt-0.5" />
          <div>
            <span className="font-bold text-white font-mono block mb-0.5">
              {scenario === 'NOMINAL' && 'Condição Regular de Monitoramento'}
              {scenario === 'INTENSE_RAIN' && 'Atenção a Eclusas, Drenagem e Comboios do Mississippi/Ohio'}
              {scenario === 'DROUGHT' && 'Prioridade em Recarga de Aquíferos e Calado Fluvial'}
              {scenario === 'SEISMIC' && 'Protocolo Preventivo de Subsidência e Atividade Tectônica'}
            </span>
            <p className="text-slate-400 leading-relaxed text-[11px]">
              {scenario === 'NOMINAL' && 'Operação dentro dos parâmetros climáticos médios regionais monitorados pelo USGS, NOAA e USACE.'}
              {scenario === 'INTENSE_RAIN' && 'Elevação do nível das bacias Mississippi–Missouri–Ohio e maior vazão nos Grandes Lagos e Columbia–Snake, exigindo controle operacional de eclusas e dragagem.'}
              {scenario === 'DROUGHT' && 'Redução de recarga nos aquíferos Ogallala e Central Valley, baixa nos reservatórios do Rio Colorado (Lake Mead/Powell) e limitação de calado para barcaças no Baixo Mississippi.'}
              {scenario === 'SEISMIC' && 'Acompanhamento contínuo de interferometria InSAR (NASA JPL/USGS) para subsidência no Central Valley e monitoramento sísmico em Salton Sea e áreas de mineração.'}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
