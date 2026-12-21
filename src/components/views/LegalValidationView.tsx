import React, { useState, useMemo } from 'react';
import {
  ActivePage,
  CountryScope,
  LegalDocumentCategory,
  CorridorCategory,
  LegalValidationItem,
  GeoCorridor
} from '../../types';
import {
  Globe2,
  FileText,
  Landmark,
  TrainFront,
  Waves,
  Ship,
  GitFork,
  CheckCircle2,
  ChevronRight,
  Search,
  ExternalLink,
  BookOpen,
  Compass,
  Layers
} from 'lucide-react';
import { clsx } from 'clsx';

interface LegalValidationViewProps {
  countryScope: CountryScope;
  onChangeCountryScope: (scope: CountryScope) => void;
  onNavigatePage: (page: ActivePage) => void;
  onFocusCorridorOnMap: (corridorId: string) => void;
  legalItems: LegalValidationItem[];
  corridors: GeoCorridor[];
  statesBRCount: number;
  statesUSCount: number;
}

const INTERNATIONAL_LINKS = [
  {
    scope: 'BOTH' as CountryScope,
    partner: 'EUA ↔ Brasil (Bilateral)',
    via: 'Houston, Miami, NY/NJ ↔ Itaqui, Suape, Santos',
    ports: 'Rotas Atlântico Norte–Sul & Canal do Panamá',
    axis: 'Energia, minerais críticos, aço, grãos & contêineres'
  },
  {
    scope: 'US' as CountryScope,
    partner: 'EUA ↔ Canadá & México (USMCA)',
    via: 'Detroit/Buffalo/Blaine · Laredo/El Paso/Nogales',
    ports: 'Vancouver, Halifax, Veracruz & Lázaro Cárdenas',
    axis: 'CPKC (Linha Única CA–EUA–MX), BNSF, UP & CN'
  },
  {
    scope: 'US' as CountryScope,
    partner: 'EUA ↔ Ásia-Pacífico',
    via: 'LA/Long Beach, Oakland, Seattle/Tacoma & Honolulu',
    ports: 'Tóquio, Busan, Xangai, Singapura & Austrália',
    axis: 'Rota Transpacífica + Landbridges Costa-a-Costa'
  },
  {
    scope: 'BR' as CountryScope,
    partner: 'Brasil ↔ Europa',
    via: 'Santos, Itaqui, Pecém, Suape & Tubarão',
    ports: 'Roterdã, Hamburgo, Antuérpia & Sines',
    axis: 'Rota Transatlântica (Minério, Soja, Lítio & Nióbio)'
  },
  {
    scope: 'BR' as CountryScope,
    partner: 'Brasil ↔ Ásia (Índico / Bioceânico)',
    via: 'Santos/Tubarão (Cabo da Boa Esperança) · MS/AC (Pacífico)',
    ports: 'Singapura, Xangai, Tóquio & Antofagasta (CL)',
    axis: 'Rota Atlântico Sul–Índico & Corredor Bioceânico Sul'
  },
  {
    scope: 'US' as CountryScope,
    partner: 'EUA ↔ Europa',
    via: 'NY/NJ, Boston, Baltimore, Norfolk & Savannah',
    ports: 'Roterdã, Antuérpia, Hamburgo & Southampton',
    axis: 'Rota Transatlântica Norte (M-95 / NMFN)'
  }
];

export function LegalValidationView({
  countryScope,
  onChangeCountryScope,
  onNavigatePage,
  onFocusCorridorOnMap,
  legalItems,
  corridors,
  statesBRCount,
  statesUSCount
}: LegalValidationViewProps) {
  const [categoryFilter, setCategoryFilter] = useState<'ALL' | LegalDocumentCategory>('ALL');
  const [corridorFilter, setCorridorFilter] = useState<'ALL' | CorridorCategory>('ALL');
  const [query, setQuery] = useState('');

  const scopedLegal = useMemo(
    () =>
      legalItems.filter((i) =>
        countryScope === 'BOTH' ? true : i.countryCode === countryScope
      ),
    [legalItems, countryScope]
  );

  const filteredLegal = useMemo(() => {
    const q = query.trim().toLowerCase();
    return scopedLegal.filter((item) => {
      if (categoryFilter !== 'ALL' && item.category !== categoryFilter) return false;
      if (!q) return true;
      return (
        item.title.toLowerCase().includes(q) ||
        item.code.toLowerCase().includes(q) ||
        item.summary.toLowerCase().includes(q) ||
        item.authority.toLowerCase().includes(q) ||
        (item.citation?.toLowerCase().includes(q) ?? false)
      );
    });
  }, [scopedLegal, categoryFilter, query]);

  const scopedCorridors = useMemo(
    () =>
      corridors.filter((c) =>
        countryScope === 'BOTH' ? true : c.countryScope === 'BOTH' || c.countryScope === countryScope
      ),
    [corridors, countryScope]
  );

  const filteredCorridors = useMemo(
    () => scopedCorridors.filter((c) => (corridorFilter === 'ALL' ? true : c.category === corridorFilter)),
    [scopedCorridors, corridorFilter]
  );

  const scopedLinks = useMemo(
    () =>
      INTERNATIONAL_LINKS.filter((l) =>
        countryScope === 'BOTH' ? true : l.scope === 'BOTH' || l.scope === countryScope
      ),
    [countryScope]
  );

  const totalRailKm = useMemo(
    () =>
      scopedCorridors
        .filter((c) =>
          ['rail_current', 'rail_future', 'rail_bioceanic', 'rail_international'].includes(c.category)
        )
        .reduce((acc, c) => acc + c.lengthKm, 0),
    [scopedCorridors]
  );

  const totalWaterKm = useMemo(
    () =>
      scopedCorridors
        .filter((c) => c.category === 'river_navigable')
        .reduce((acc, c) => acc + c.lengthKm, 0),
    [scopedCorridors]
  );

  const academicCount = useMemo(
    () => scopedLegal.filter((i) => i.category === 'PESQUISA_ACADEMICA').length,
    [scopedLegal]
  );

  const scifiCorridors = useMemo(
    () =>
      scopedCorridors.filter(
        (c) => c.category === 'scifi_ia_waterway' || c.category === 'scifi_ia_rail'
      ),
    [scopedCorridors]
  );

  const brScifiCorridors = useMemo(
    () => corridors.filter((c) => c.id.startsWith('scifi-br-')),
    [corridors]
  );

  const usScifiCorridors = useMemo(
    () => corridors.filter((c) => c.id.startsWith('scifi-us-')),
    [corridors]
  );

  const totalSciFiKm = useMemo(
    () => scifiCorridors.reduce((acc, c) => acc + c.lengthKm, 0),
    [scifiCorridors]
  );

  const statesCount =
    countryScope === 'BOTH'
      ? statesUSCount + statesBRCount
      : countryScope === 'BR'
      ? statesBRCount
      : statesUSCount;

  const getCategoryLabel = (cat: LegalDocumentCategory) => {
    switch (cat) {
      case 'LEI_FEDERAL':
        return 'Lei Federal Vigente';
      case 'PLANO_OFICIAL':
        return 'Plano Oficial Federal';
      case 'AGENCIA_OFICIAL':
        return 'Site / Portal Oficial Gov';
      case 'PESQUISA_ACADEMICA':
        return 'Pesquisa Acadêmica';
      case 'INTEGRACAO_CONTINENTAL':
        return 'Integração Internacional';
      case 'SCIFI_IA_CONCEITO':
        return 'Legenda Sci-Fi IA';
    }
  };

  return (
    <div className="w-full flex flex-col gap-5 font-mono text-slate-200">
      {/* Cabeçalho */}
      <div className="bg-[#040e1b] border border-slate-800 rounded-[3px] p-4 sm:p-5 shadow-xl flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4">
        <div className="max-w-3xl">
          <div className="flex items-center gap-2 mb-1.5 flex-wrap text-[11px]">
            <span className="text-amber-300 font-bold uppercase tracking-wider">
              Sites Oficiais do Governo, Leis & Pesquisa Acadêmica
            </span>
            <span className="text-slate-600">·</span>
            <span className="text-slate-400">
              Pesquisa Restrita: BR & EUA ({statesCount} Jurisdições)
            </span>
          </div>
          <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-white">
            Marco Legal, Portais Oficiais e Ciência Aplicada (Brasil & Estados Unidos)
          </h2>
          <p className="text-xs text-slate-400 mt-1.5 font-sans leading-relaxed">
            Fontes verificadas restritas ao Brasil (ANTT, ANTAQ, DNIT, SGB/CPRM, ANM, ANA, PNL 2035, USP, UFMG, UnB, COPPE/UFRJ) e aos Estados Unidos (USDOT, FRA, STB, USACE, MARAD, USGS, IIJA, Staggers Act, UNR, Science Advances e TRB).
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
            className="px-4 py-2 rounded-[3px] bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold transition-colors flex items-center gap-2 whitespace-nowrap shrink-0"
          >
            <Globe2 size={14} />
            <span>Abrir Mapa Mundial</span>
          </button>
        </div>
      </div>

      {/* KPIs */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
        <div className="bg-slate-950/80 border border-slate-800 rounded-[3px] p-3.5">
          <span className="text-[10px] uppercase text-slate-400 block">Leis & Portais Gov</span>
          <span className="text-2xl font-bold text-amber-300 tabular-nums">
            {scopedLegal.filter((i) => i.category !== 'PESQUISA_ACADEMICA' && i.category !== 'SCIFI_IA_CONCEITO').length}
          </span>
          <span className="text-[10px] text-slate-500 block mt-0.5">
            {countryScope === 'BOTH' ? 'BR + EUA' : countryScope}
          </span>
        </div>
        <div className="bg-slate-950/80 border border-slate-800 rounded-[3px] p-3.5">
          <span className="text-[10px] uppercase text-slate-400 block">Pesquisas Acadêmicas</span>
          <span className="text-2xl font-bold text-emerald-400 tabular-nums">{academicCount}</span>
          <span className="text-[10px] text-slate-500 block mt-0.5">Universidades & Revistas</span>
        </div>
        <div className="bg-slate-950/80 border border-slate-800 rounded-[3px] p-3.5">
          <span className="text-[10px] uppercase text-slate-400 block">Hidrovias & Lagos Reais</span>
          <span className="text-2xl font-bold text-sky-400 tabular-nums">
            {totalWaterKm.toLocaleString('pt-BR')} km
          </span>
          <span className="text-[10px] text-slate-500 block mt-0.5">Eixos Fluviais BR + EUA</span>
        </div>
        <div className="bg-slate-950/80 border border-slate-800 rounded-[3px] p-3.5">
          <span className="text-[10px] uppercase text-slate-400 block">Eixos Ferroviários Reais</span>
          <span className="text-2xl font-bold text-orange-400 tabular-nums">
            {totalRailKm.toLocaleString('pt-BR')} km
          </span>
          <span className="text-[10px] text-slate-500 block mt-0.5">Mapeados no Atlas</span>
        </div>
        <div className="bg-slate-950/80 border border-cyan-800/60 rounded-[3px] p-3.5 col-span-2 sm:col-span-1">
          <span className="text-[10px] uppercase text-[#00f5d4] block">Legenda Sci-Fi IA</span>
          <span className="text-2xl font-bold text-violet-300 tabular-nums">
            {totalSciFiKm.toLocaleString('pt-BR')} km
          </span>
          <span className="text-[10px] text-slate-400 block mt-0.5">
            {scifiCorridors.length} Rotas Terrestres Continentais
          </span>
        </div>
      </div>

      {/* Nova Seção: Explicação Geográfica & Existência da Legenda Sci-Fi IA + Hidrografia Real dos EUA */}
      <section className="bg-[#040e1b] border border-cyan-800/60 rounded-[3px] p-4 sm:p-5 shadow-xl flex flex-col gap-4">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3 pb-3.5 border-b border-slate-800">
          <div>
            <div className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-wider text-[#00f5d4] mb-1">
              <Compass size={14} />
              <span>Nova Seção · Legenda Sci-Fi IA &amp; Geografia Continental das Américas</span>
            </div>
            <h3 className="text-base sm:text-lg font-bold text-white">
              Por que existem estas soluções terrestres (BR → Países Vizinhos &amp; EUA → Canadá) e os novos rios reais dos EUA
            </h3>
            <p className="text-xs text-slate-300 font-sans leading-relaxed mt-1 max-w-4xl">
              Esta seção documenta a lógica geográfica, hidrológica e institucional por trás da <strong className="text-[#00f5d4]">Nova Legenda de Dados BR &amp; EUA</strong> adicionada ao mapa. Enquanto as camadas reais utilizam vetores oficiais da <span className="text-sky-300 font-semibold">Natural Earth 10m + USACE + ANTAQ</span>, as soluções continentais especulativas recebem o selo <span className="text-violet-300 font-semibold">Sci-Fi IA</span> por extrapolarem barreiras geográficas e tratados atuais.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigatePage('map')}
            className="px-3.5 py-2 rounded-[3px] bg-cyan-950/80 hover:bg-cyan-900 text-[#00f5d4] border border-cyan-700/70 text-[11px] font-bold transition-colors flex items-center gap-2 whitespace-nowrap shrink-0 self-start lg:self-center"
          >
            <Layers size={14} />
            <span>Ver Legenda no Mapa</span>
          </button>
        </div>

        {/* Três Pilares Explicativos */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          <div className="bg-[#050c17] border border-slate-800 rounded-[3px] p-3.5">
            <div className="text-[11px] font-bold uppercase text-sky-300 mb-1.5 flex items-center gap-1.5">
              <Waves size={13} />
              <span>1. Hidrovias &amp; Rios Reais nos EUA</span>
            </div>
            <p className="text-[11px] text-slate-300 font-sans leading-relaxed">
              Foram integrados <strong className="text-white">99 rios principais</strong> e <strong className="text-white">31 grandes lagos</strong> da América do Norte (Mississippi, Missouri, Ohio, Rio Grande, Colorado, Columbia, Snake, Hudson, Yukon, Mackenzie, Grandes Lagos, Tahoe, Mead, Powell, Grande Salgado e Okeechobee) mais <strong className="text-sky-300">6 hidrovias reais do USACE/MARAD</strong>: Arkansas (HID-MKARNS), Red River (HID-RED), Hudson–Canal Erie (HID-ERIE), AIWW (HID-AIWW), Sacramento–San Joaquin (HID-SAC) e Rio Yukon (HID-YUKON).
            </p>
          </div>

          <div className="bg-[#050c17] border border-slate-800 rounded-[3px] p-3.5">
            <div className="text-[11px] font-bold uppercase text-[#00f5d4] mb-1.5 flex items-center gap-1.5">
              <Compass size={13} />
              <span>2. Critério Geográfico das Rotas Terrestres</span>
            </div>
            <p className="text-[11px] text-slate-300 font-sans leading-relaxed">
              Ao analisar a topografia das Américas, a IA identificou passagens naturais de baixa cota e divisores estreitos entre bacias: no Sul, o <strong className="text-white">Canal do Casiquiare</strong>, a <strong className="text-white">Serra de Santa Bárbara</strong> (MT/BO), o <strong className="text-white">Tampão de Darién</strong> e a <strong className="text-white">Depressão de Huancabamba</strong> (2.145 m nos Andes). No Norte, o <strong className="text-white">Divisor Laurentiano</strong> (~300 m em Browns Valley/MN), a cadeia lacustre do <strong className="text-white">Escudo Canadense</strong> e a <strong className="text-white">Trincheira das Rochosas</strong> rumo ao Alasca.
            </p>
          </div>

          <div className="bg-[#050c17] border border-slate-800 rounded-[3px] p-3.5">
            <div className="text-[11px] font-bold uppercase text-violet-300 mb-1.5 flex items-center gap-1.5">
              <TrainFront size={13} />
              <span>3. Por que usamos a Legenda &ldquo;Sci-Fi IA&rdquo;</span>
            </div>
            <p className="text-[11px] text-slate-300 font-sans leading-relaxed">
              Embora apoiadas em geografia real e leis vigentes (SNV 12.379, Lei das Ferrovias, WRDA/USACE e USMCA), essas 8 rotas não existem hoje e dependem de tecnologias e marcos jurídicos futuros: <strong className="text-white">eclusas geotérmicas anti-gelo</strong> no Ártico, <strong className="text-white">viaduto suspenso ecológico sem rodovias</strong> no Darién, <strong className="text-white">túnel-aqueduto andino</strong> e <strong className="text-white">estacas termossifão/Maglev</strong> sobre permafrost canadense e alasquiano.
            </p>
          </div>
        </div>

        {/* Detalhamento das Soluções BR → América do Sul e EUA → Canadá */}
        <div className="grid grid-cols-1 xl:grid-cols-2 gap-4">
          {(countryScope === 'BOTH' || countryScope === 'BR') && (
            <div className="bg-[#050c17] border border-emerald-800/60 rounded-[3px] p-4 flex flex-col gap-3">
              <div className="flex items-center justify-between gap-2 border-b border-slate-800 pb-2">
                <div>
                  <span className="text-[10px] font-bold uppercase text-emerald-300">
                    Bloco Brasil · Cruzando Outros Países (Sul-Americanos &amp; Panamá)
                  </span>
                  <h4 className="text-sm font-bold text-white">
                    2 Hidrovias &amp; 2 Novas Malhas Férreas Sci-Fi IA
                  </h4>
                </div>
                <span className="text-[10px] font-mono text-slate-400 tabular-nums">
                  {brScifiCorridors.reduce((acc, c) => acc + c.lengthKm, 0).toLocaleString('pt-BR')} km
                </span>
              </div>

              <div className="flex flex-col gap-2.5">
                {brScifiCorridors.map((cor) => (
                  <div
                    key={cor.id}
                    className="bg-slate-950/90 border border-slate-800 rounded-[3px] p-3 flex flex-col gap-1.5"
                  >
                    <div className="flex items-center justify-between gap-2 flex-wrap">
                      <div className="flex items-center gap-2">
                        <span
                          className={clsx(
                            'text-[10px] font-bold px-1.5 py-0.5 rounded-[3px] border',
                            cor.category === 'scifi_ia_waterway'
                              ? 'bg-cyan-950/70 text-[#00f5d4] border-cyan-700/70'
                              : 'bg-violet-950/70 text-violet-300 border-violet-700/70'
                          )}
                        >
                          {cor.shortCode}
                        </span>
                        <span className="text-[10px] text-slate-400 tabular-nums">
                          {cor.lengthKm.toLocaleString('pt-BR')} km · {cor.statesOrCountries.join(' → ')}
                        </span>
                      </div>
                      <button
                        type="button"
                        onClick={() => onFocusCorridorOnMap(cor.id)}
                        className="px-2 py-1 rounded-[3px] bg-slate-900 hover:bg-blue-600 text-cyan-300 hover:text-white border border-slate-700 text-[10px] font-semibold transition-colors whitespace-nowrap shrink-0"
                      >
                        Ver no Mapa
                      </button>
                    </div>
                    <div className="text-xs font-bold text-white">{cor.name}</div>
                    <p className="text-[11px] text-slate-300 font-sans leading-relaxed">
                      {cor.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {(countryScope === 'BOTH' || countryScope === 'US') && (
            <div className="bg-[#050c17] border border-blue-800/60 rounded-[3px] p-4 flex flex-col gap-3">
              <div className="flex items-center justify-between gap-2 border-b border-slate-800 pb-2">
                <div>
                  <span className="text-[10px] font-bold uppercase text-blue-300">
                    Bloco EUA · Cruzando o Canadá &amp; Alasca/Ártico
                  </span>
                  <h4 className="text-sm font-bold text-white">
                    2 Hidrovias &amp; 2 Novas Malhas Férreas Sci-Fi IA
                  </h4>
                </div>
                <span className="text-[10px] font-mono text-slate-400 tabular-nums">
                  {usScifiCorridors.reduce((acc, c) => acc + c.lengthKm, 0).toLocaleString('pt-BR')} km
                </span>
              </div>

              <div className="flex flex-col gap-2.5">
                {usScifiCorridors.map((cor) => (
                  <div
                    key={cor.id}
                    className="bg-slate-950/90 border border-slate-800 rounded-[3px] p-3 flex flex-col gap-1.5"
                  >
                    <div className="flex items-center justify-between gap-2 flex-wrap">
                      <div className="flex items-center gap-2">
                        <span
                          className={clsx(
                            'text-[10px] font-bold px-1.5 py-0.5 rounded-[3px] border',
                            cor.category === 'scifi_ia_waterway'
                              ? 'bg-cyan-950/70 text-[#00f5d4] border-cyan-700/70'
                              : 'bg-violet-950/70 text-violet-300 border-violet-700/70'
                          )}
                        >
                          {cor.shortCode}
                        </span>
                        <span className="text-[10px] text-slate-400 tabular-nums">
                          {cor.lengthKm.toLocaleString('pt-BR')} km · {cor.statesOrCountries.join(' → ')}
                        </span>
                      </div>
                      <button
                        type="button"
                        onClick={() => onFocusCorridorOnMap(cor.id)}
                        className="px-2 py-1 rounded-[3px] bg-slate-900 hover:bg-blue-600 text-cyan-300 hover:text-white border border-slate-700 text-[10px] font-semibold transition-colors whitespace-nowrap shrink-0"
                      >
                        Ver no Mapa
                      </button>
                    </div>
                    <div className="text-xs font-bold text-white">{cor.name}</div>
                    <p className="text-[11px] text-slate-300 font-sans leading-relaxed">
                      {cor.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Filtros */}
      <div className="bg-[#040e1b] border border-slate-800 rounded-[3px] p-3.5 flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-3">
        <div className="flex items-center gap-1.5 flex-wrap text-[11px]">
          {(
            [
              { id: 'ALL', label: 'Todos' },
              { id: 'LEI_FEDERAL', label: 'Leis Federais' },
              { id: 'PLANO_OFICIAL', label: 'Planos Oficiais' },
              { id: 'AGENCIA_OFICIAL', label: 'Sites Oficiais Gov' },
              { id: 'PESQUISA_ACADEMICA', label: 'Pesquisa Acadêmica' },
              { id: 'INTEGRACAO_CONTINENTAL', label: 'Internacional' },
              { id: 'SCIFI_IA_CONCEITO', label: 'Sci-Fi IA · Conceitos' }
            ] as const
          ).map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setCategoryFilter(tab.id)}
              className={clsx(
                'px-3 py-1.5 rounded-[3px] font-semibold transition-colors whitespace-nowrap shrink-0',
                categoryFilter === tab.id
                  ? tab.id === 'SCIFI_IA_CONCEITO'
                    ? 'bg-cyan-700 text-white'
                    : 'bg-blue-600 text-white'
                  : 'bg-slate-950 text-slate-400 hover:text-white border border-slate-800'
              )}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="relative lg:w-72">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" size={14} />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Filtrar lei, agência, Sci-Fi IA..."
            className="w-full bg-slate-950 border border-slate-800 rounded-[3px] pl-8 pr-3 py-1.5 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-blue-500"
          />
        </div>
      </div>

      {/* Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {filteredLegal.map((item) => {
          const isAcademic = item.category === 'PESQUISA_ACADEMICA';
          const isSciFi = item.category === 'SCIFI_IA_CONCEITO';
          return (
            <div
              key={item.id}
              className={clsx(
                'bg-slate-950/85 border rounded-[3px] p-4 sm:p-5 flex flex-col justify-between gap-3.5',
                isSciFi ? 'border-cyan-800/70' : 'border-slate-800'
              )}
            >
              <div>
                <div className="flex items-center justify-between gap-2 text-[11px] text-slate-400 mb-1.5 flex-wrap">
                  <div className="flex items-center gap-2">
                    <span
                      className={clsx(
                        'text-[9px] font-bold px-1.5 py-0.5 rounded-[3px] border',
                        item.countryCode === 'BR'
                          ? 'bg-emerald-950/80 text-emerald-300 border-emerald-700/70'
                          : 'bg-blue-950/80 text-blue-300 border-blue-700/70'
                      )}
                    >
                      {item.countryCode}
                    </span>
                    <span
                      className={clsx(
                        'font-bold',
                        isSciFi
                          ? 'text-[#00f5d4]'
                          : isAcademic
                          ? 'text-emerald-300'
                          : 'text-amber-300'
                      )}
                    >
                      {item.code}
                    </span>
                  </div>
                  <span>
                    {getCategoryLabel(item.category)} · {item.year}
                  </span>
                </div>

                <h3 className="text-sm sm:text-base font-bold text-white leading-snug">
                  {item.title}
                </h3>

                <div className="text-[11px] text-cyan-300/90 mt-1 flex items-center gap-1.5">
                  {isSciFi ? (
                    <Compass size={12} className="text-[#00f5d4]" />
                  ) : isAcademic ? (
                    <BookOpen size={12} />
                  ) : (
                    <Landmark size={12} />
                  )}
                  <span>
                    {item.authority} · {item.scope}
                  </span>
                </div>

                <p className="text-xs text-slate-300 font-sans leading-relaxed mt-2.5">
                  {item.summary}
                </p>

                {item.citation && (
                  <p className="text-[10px] text-emerald-300/90 font-sans mt-2">
                    Referência: {item.citation}
                  </p>
                )}

                <ul className="mt-3 flex flex-col gap-1.5 border-t border-slate-800/80 pt-3">
                  {item.keyProvisions.map((prov, idx) => (
                    <li key={idx} className="text-[11px] text-slate-300 font-sans flex items-start gap-2">
                      <CheckCircle2 size={13} className="text-emerald-400 shrink-0 mt-0.5" />
                      <span>{prov}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-2.5 border-t border-slate-800/80 flex items-center justify-between gap-2 flex-wrap">
                <div className="flex items-center gap-1.5 flex-wrap">
                  <span className="text-[10px] text-slate-500 uppercase mr-1">Eixos:</span>
                  {item.linkedCorridors.map((cid) => {
                    const cor = corridors.find((c) => c.id === cid);
                    if (!cor) return null;
                    return (
                      <button
                        key={cid}
                        type="button"
                        onClick={() => onFocusCorridorOnMap(cid)}
                        className="px-2 py-1 rounded-[3px] bg-slate-900 hover:bg-blue-600 text-cyan-300 hover:text-white border border-slate-700 text-[10px] font-semibold flex items-center gap-1 transition-colors whitespace-nowrap shrink-0"
                      >
                        <span>{cor.shortCode}</span>
                        <ChevronRight size={11} />
                      </button>
                    );
                  })}
                </div>

                {item.officialUrl && (
                  <a
                    href={item.officialUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-2.5 py-1 rounded-[3px] bg-amber-950/50 hover:bg-amber-900/60 text-amber-200 border border-amber-700/60 text-[10px] font-semibold flex items-center gap-1 transition-colors whitespace-nowrap shrink-0"
                  >
                    <ExternalLink size={11} />
                    <span>Abrir Fonte</span>
                  </a>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Conexões Globais a partir de Brasil e EUA */}
      <div className="bg-[#040e1b] border border-slate-800 rounded-[3px] p-4 sm:p-5 shadow-xl">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 mb-3 border-b border-slate-800">
          <div>
            <h3 className="text-sm font-bold text-white uppercase tracking-wider flex items-center gap-2">
              <Ship size={15} className="text-teal-400" />
              Conexões Globais a partir de Brasil & EUA
            </h3>
            <p className="text-[11px] text-slate-400 font-sans mt-0.5">
              Rotas oceânicas e ferroviárias internacionais mostradas sobre a base do mapa mundial (pesquisa restrita a BR & EUA).
            </p>
          </div>
          <button
            type="button"
            onClick={() => onFocusCorridorOnMap('global-mar-us-br-atlantic')}
            className="px-3 py-1.5 rounded-[3px] bg-teal-950/70 hover:bg-teal-900 text-teal-200 border border-teal-700/70 text-[11px] font-semibold whitespace-nowrap shrink-0"
          >
            Ver Rota EUA ↔ Brasil
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-950 border-b border-slate-800 text-[10px] uppercase text-slate-400">
              <tr>
                <th className="p-2.5">Origem / Destino</th>
                <th className="p-2.5">Portos / Passagens</th>
                <th className="p-2.5">Conexão Global</th>
                <th className="p-2.5">Perfil</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/60 font-sans">
              {scopedLinks.map((row) => (
                <tr key={row.partner} className="hover:bg-slate-900/60 transition-colors">
                  <td className="p-2.5 font-mono font-bold text-white whitespace-nowrap">{row.partner}</td>
                  <td className="p-2.5 text-slate-300">{row.via}</td>
                  <td className="p-2.5 text-cyan-300">{row.ports}</td>
                  <td className="p-2.5 text-slate-400">{row.axis}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Inventário de Corredores */}
      <div className="bg-[#040e1b] border border-slate-800 rounded-[3px] p-4 sm:p-5 shadow-xl">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 pb-3 mb-3 border-b border-slate-800">
          <div className="flex items-center gap-2">
            <FileText size={15} className="text-cyan-400" />
            <h3 className="text-sm font-bold text-white uppercase tracking-wider">
              Inventário dos {scopedCorridors.length} Corredores Mapeados
            </h3>
          </div>
          <div className="flex items-center gap-1 flex-wrap text-[10px]">
            {(
              [
                { id: 'ALL', label: 'Todos' },
                { id: 'river_navigable', label: 'Hidrovias' },
                { id: 'maritime_overlay', label: 'Oceanos Globais' },
                { id: 'rail_current', label: 'Ferrovias' },
                { id: 'rail_future', label: 'Futuras' },
                { id: 'rail_bioceanic', label: 'Bioceânicos' },
                { id: 'rail_international', label: 'Internacional' },
                { id: 'intermodal_axis', label: 'Eixos H/V' },
                { id: 'scifi_ia_waterway', label: 'Sci-Fi IA · Hidrovias' },
                { id: 'scifi_ia_rail', label: 'Sci-Fi IA · Férrea' }
              ] as const
            ).map((f) => (
              <button
                key={f.id}
                type="button"
                onClick={() => setCorridorFilter(f.id)}
                className={clsx(
                  'px-2 py-1 rounded-[3px] font-semibold transition-colors whitespace-nowrap shrink-0',
                  corridorFilter === f.id
                    ? 'bg-blue-600 text-white'
                    : 'bg-slate-950 text-slate-400 hover:text-white border border-slate-800'
                )}
              >
                {f.label}
              </button>
            ))}
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-950 border-b border-slate-800 text-[10px] uppercase text-slate-400">
              <tr>
                <th className="p-2.5">País</th>
                <th className="p-2.5">Código</th>
                <th className="p-2.5">Corredor</th>
                <th className="p-2.5">Modal</th>
                <th className="p-2.5 text-right">Extensão</th>
                <th className="p-2.5">Status</th>
                <th className="p-2.5 text-right">Mapa</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/60">
              {filteredCorridors.map((c) => (
                <tr key={c.id} className="hover:bg-slate-900/60 transition-colors">
                  <td className="p-2.5 whitespace-nowrap">
                    <span
                      className={clsx(
                        'text-[9px] font-bold px-1.5 py-0.5 rounded-[3px] border',
                        c.countryScope === 'BR'
                          ? 'bg-emerald-950/80 text-emerald-300 border-emerald-700/70'
                          : c.countryScope === 'US'
                          ? 'bg-blue-950/80 text-blue-300 border-blue-700/70'
                          : 'bg-teal-950/80 text-teal-300 border-teal-700/70'
                      )}
                    >
                      {c.countryScope === 'BOTH' ? 'BR/EUA' : c.countryScope}
                    </span>
                  </td>
                  <td className="p-2.5 font-bold text-cyan-300 whitespace-nowrap">{c.shortCode}</td>
                  <td className="p-2.5 text-white font-sans">{c.name}</td>
                  <td className="p-2.5 text-slate-400 whitespace-nowrap">
                    {c.category === 'river_navigable' && (
                      <span className="inline-flex items-center gap-1 text-sky-300">
                        <Waves size={12} /> Hidrovia
                      </span>
                    )}
                    {c.category === 'maritime_overlay' && (
                      <span className="inline-flex items-center gap-1 text-yellow-300">
                        <Ship size={12} /> Marítimo
                      </span>
                    )}
                    {c.category === 'rail_current' && (
                      <span className="inline-flex items-center gap-1 text-orange-300">
                        <TrainFront size={12} /> Ferrovia
                      </span>
                    )}
                    {c.category === 'rail_future' && (
                      <span className="inline-flex items-center gap-1 text-emerald-300">
                        <TrainFront size={12} /> Futura
                      </span>
                    )}
                    {c.category === 'rail_bioceanic' && (
                      <span className="inline-flex items-center gap-1 text-rose-300">
                        <TrainFront size={12} /> Bioceânico
                      </span>
                    )}
                    {c.category === 'rail_international' && (
                      <span className="inline-flex items-center gap-1 text-fuchsia-300">
                        <TrainFront size={12} /> Internacional
                      </span>
                    )}
                    {c.category === 'intermodal_axis' && (
                      <span className="inline-flex items-center gap-1 text-purple-300">
                        <GitFork size={12} /> Eixo {c.axisOrientation === 'HORIZONTAL' ? 'H' : 'V'}
                      </span>
                    )}
                    {c.category === 'scifi_ia_waterway' && (
                      <span className="inline-flex items-center gap-1 text-[#00f5d4]">
                        <Waves size={12} /> Sci-Fi IA · Hidrovia
                      </span>
                    )}
                    {c.category === 'scifi_ia_rail' && (
                      <span className="inline-flex items-center gap-1 text-violet-300">
                        <TrainFront size={12} /> Sci-Fi IA · Malha Férrea
                      </span>
                    )}
                  </td>
                  <td className="p-2.5 text-right tabular-nums text-slate-200 whitespace-nowrap">
                    {c.lengthKm.toLocaleString('pt-BR')} km
                  </td>
                  <td
                    className={clsx(
                      'p-2.5 whitespace-nowrap',
                      c.status === 'Conceito Sci-Fi IA' ? 'text-[#00f5d4]' : 'text-emerald-400'
                    )}
                  >
                    {c.status}
                  </td>
                  <td className="p-2.5 text-right whitespace-nowrap">
                    <button
                      type="button"
                      onClick={() => onFocusCorridorOnMap(c.id)}
                      className="px-2.5 py-1 rounded-[3px] bg-slate-900 hover:bg-blue-600 text-slate-300 hover:text-white border border-slate-700 text-[10px] font-semibold transition-colors"
                    >
                      Ver no Mapa
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
