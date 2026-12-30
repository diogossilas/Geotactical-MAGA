import React from 'react';
import {
  ComposableMap,
  Geographies,
  Geography,
  Marker,
  Line,
  ZoomableGroup,
  Graticule
} from 'react-simple-maps';
import {
  Asset,
  CountryScope,
  GeoCorridor,
  StrategicNode,
  StateMeta,
  StatesGeoPayload,
  RiversHiResPayload
} from '../../types';
import { formatCoordinates } from '../../utils/formatters';

export interface MapHoverInfo {
  title: string;
  subtitle: string;
  detail?: string;
  accentClass: string;
}

export interface MapLayerVisibility {
  states: boolean;
  rivers: boolean;
  maritime: boolean;
  railCurrent: boolean;
  railFutureAndIntl: boolean;
  intermodalAxes: boolean;
  scifiIA: boolean;
  assetsAndNodes: boolean;
}

interface MapVectorCanvasProps {
  defaultCenter: [number, number];
  position: { coordinates: [number, number]; zoom: number };
  onMoveEnd: (pos: { coordinates?: [number, number]; zoom?: number }) => void;
  worldGeo: Record<string, unknown> | null;
  brStates: StatesGeoPayload | null;
  usStates: StatesGeoPayload | null;
  saRivers: RiversHiResPayload | null;
  naRivers: RiversHiResPayload | null;
  countryScope: CountryScope;
  showUSStates: boolean;
  showBRStates: boolean;
  layers: MapLayerVisibility;
  usStateBySigla: Map<string, StateMeta>;
  brStateBySigla: Map<string, StateMeta>;
  riverCorridors: GeoCorridor[];
  maritimeCorridors: GeoCorridor[];
  intermodalCorridors: GeoCorridor[];
  currentRailCorridors: GeoCorridor[];
  futureAndIntlCorridors: GeoCorridor[];
  scifiIAWaterways: GeoCorridor[];
  scifiIARails: GeoCorridor[];
  scopedNodes: StrategicNode[];
  mapAssets: Asset[];
  selectedStateKey: string | null;
  selectedCorridorId: string | null;
  selectedNodeId: string | null;
  selectedAssetId: string | null;
  onSelectState: (countryCode: 'US' | 'BR', sigla: string) => void;
  onSelectCorridor: (corridor: GeoCorridor) => void;
  onSelectNode: (node: StrategicNode) => void;
  onFocusAsset: (asset: Asset) => void;
  onHoverChange: (info: MapHoverInfo | null) => void;
}

export const MapVectorCanvas = React.memo(function MapVectorCanvas({
  defaultCenter,
  position,
  onMoveEnd,
  worldGeo,
  brStates,
  usStates,
  saRivers,
  naRivers,
  countryScope,
  showUSStates,
  showBRStates,
  layers,
  usStateBySigla,
  brStateBySigla,
  riverCorridors,
  maritimeCorridors,
  intermodalCorridors,
  currentRailCorridors,
  futureAndIntlCorridors,
  scifiIAWaterways,
  scifiIARails,
  scopedNodes,
  mapAssets,
  selectedStateKey,
  selectedCorridorId,
  selectedNodeId,
  selectedAssetId,
  onSelectState,
  onSelectCorridor,
  onSelectNode,
  onFocusAsset,
  onHoverChange
}: MapVectorCanvasProps) {
  const renderCorridorLine = (
    corridor: GeoCorridor,
    style: {
      stroke: string;
      strokeWidth: number;
      dashArray?: string;
      opacity?: number;
      accentClass: string;
      subtitle: string;
    }
  ) => {
    const isSelected = selectedCorridorId === corridor.id;
    return (
      <g key={corridor.id}>
        <Line
          coordinates={corridor.coordinates}
          stroke={isSelected ? '#ffffff' : style.stroke}
          strokeWidth={isSelected ? style.strokeWidth + 1.1 : style.strokeWidth}
          strokeDasharray={style.dashArray}
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
          opacity={isSelected ? 1 : style.opacity ?? 0.92}
          vectorEffect="non-scaling-stroke"
          className="pointer-events-none"
        />
        <Line
          coordinates={corridor.coordinates}
          stroke="transparent"
          strokeWidth={8}
          fill="none"
          vectorEffect="non-scaling-stroke"
          className="cursor-pointer"
          onClick={() => onSelectCorridor(corridor)}
          onMouseEnter={() =>
            onHoverChange({
              title: `${corridor.shortCode} · ${corridor.name}`,
              subtitle: style.subtitle,
              detail: `${corridor.lengthKm.toLocaleString('pt-BR')} km · ${corridor.status}`,
              accentClass: style.accentClass
            })
          }
          onMouseLeave={() => onHoverChange(null)}
        />
      </g>
    );
  };

  return (
    <ComposableMap
      width={1440}
      height={760}
      projection="geoEquirectangular"
      projectionConfig={{
        scale: 228,
        center: defaultCenter
      }}
      className="w-full h-full cursor-grab active:cursor-grabbing select-none"
    >
      <ZoomableGroup
        zoom={position.zoom}
        center={position.coordinates}
        maxZoom={12}
        minZoom={0.9}
        translateExtent={[
          [-320, -240],
          [1760, 1000]
        ]}
        onMoveEnd={onMoveEnd}
      >
        <Graticule stroke="#08182e" strokeWidth={0.45} step={[30, 30]} />

        {/* 1. Mapa Mundial Completo (177 países) — Apenas EUA e Brasil destacados */}
        {worldGeo && (
          <Geographies geography={worldGeo as any}>
            {({ geographies }) =>
              geographies.map((geo: any) => {
                const name = geo.properties?.name;
                const isUSA = name === 'United States of America';
                const isBrazil = name === 'Brazil';
                const isAntarctica = name === 'Antarctica';

                const isUSActive = isUSA && (countryScope === 'BOTH' || countryScope === 'US');
                const isBRActive = isBrazil && (countryScope === 'BOTH' || countryScope === 'BR');

                let fill = '#071423';
                let stroke = '#132a45';
                let strokeWidth = 0.45;

                if (isAntarctica) {
                  fill = '#040d18';
                  stroke = '#0d1f35';
                  strokeWidth = 0.35;
                } else if (isUSActive) {
                  fill = '#0d2b45';
                  stroke = '#3b82f6';
                  strokeWidth = 1.1;
                } else if (isBRActive) {
                  fill = '#0a332b';
                  stroke = '#10b981';
                  strokeWidth = 1.1;
                } else if (isUSA || isBrazil) {
                  fill = '#091a2c';
                  stroke = '#1e3a5f';
                  strokeWidth = 0.7;
                }

                return (
                  <Geography
                    key={geo.rsmKey}
                    geography={geo}
                    fill={fill}
                    stroke={stroke}
                    strokeWidth={strokeWidth}
                    vectorEffect="non-scaling-stroke"
                    className="outline-none pointer-events-none"
                    style={{ outline: 'none' }}
                  />
                );
              })
            }
          </Geographies>
        )}

        {/* 2. Rótulos sutis dos Oceanos Globais */}
        <Marker coordinates={[-145, 8]}>
          <text
            textAnchor="middle"
            className="fill-cyan-500/35 font-mono text-[14px] tracking-[0.3em] pointer-events-none select-none"
          >
            OCEANO PACÍFICO
          </text>
        </Marker>
        <Marker coordinates={[-30, 14]}>
          <text
            textAnchor="middle"
            className="fill-sky-400/35 font-mono text-[13px] tracking-[0.28em] pointer-events-none select-none"
          >
            OCEANO ATLÂNTICO
          </text>
        </Marker>
        <Marker coordinates={[78, -22]}>
          <text
            textAnchor="middle"
            className="fill-indigo-400/30 font-mono text-[13px] tracking-[0.28em] pointer-events-none select-none"
          >
            OCEANO ÍNDICO
          </text>
        </Marker>
        <Marker coordinates={[15, 50]}>
          <text
            textAnchor="middle"
            className="fill-slate-500/40 font-mono text-[10px] tracking-[0.2em] pointer-events-none select-none"
          >
            EUROPA
          </text>
        </Marker>
        <Marker coordinates={[95, 45]}>
          <text
            textAnchor="middle"
            className="fill-slate-500/40 font-mono text-[10px] tracking-[0.2em] pointer-events-none select-none"
          >
            ÁSIA
          </text>
        </Marker>
        <Marker coordinates={[22, 6]}>
          <text
            textAnchor="middle"
            className="fill-slate-500/35 font-mono text-[10px] tracking-[0.2em] pointer-events-none select-none"
          >
            ÁFRICA
          </text>
        </Marker>

        {/* 3A. Divisas dos 50 Estados dos EUA + DC */}
        {showUSStates && usStates && (
          <Geographies geography={usStates.geoJson as any}>
            {({ geographies }) =>
              geographies.map((geo: any) => {
                const sigla: string = geo.properties?.sigla || '';
                const isDC = sigla === 'DC';
                const isSelected = selectedStateKey === `US-${sigla}`;
                const stateMeta = usStateBySigla.get(sigla);

                return (
                  <Geography
                    key={`us-${geo.rsmKey}`}
                    geography={geo}
                    onClick={() => onSelectState('US', sigla)}
                    onMouseEnter={() => {
                      if (stateMeta) {
                        onHoverChange({
                          title: `EUA · ${stateMeta.name} (${stateMeta.sigla})`,
                          subtitle: `Capital: ${stateMeta.capital} · Região ${stateMeta.regionName}`,
                          detail: `Hubs: ${stateMeta.railHubs.join(', ')}`,
                          accentClass: isDC ? 'text-amber-300' : 'text-blue-300'
                        });
                      }
                    }}
                    onMouseLeave={() => onHoverChange(null)}
                    fill={isSelected ? '#1d4ed8' : isDC ? '#78350f' : '#10365c'}
                    fillOpacity={isSelected ? 0.85 : isDC ? 0.9 : 0.45}
                    stroke={isSelected ? '#fde047' : isDC ? '#fbbf24' : '#38bdf8'}
                    strokeWidth={isSelected ? 1.8 : 0.55}
                    vectorEffect="non-scaling-stroke"
                    className="outline-none cursor-pointer hover:fill-[#1e4e79]"
                    style={{ outline: 'none' }}
                  />
                );
              })
            }
          </Geographies>
        )}

        {/* 3B. Divisas dos 26 Estados Brasileiros + DF */}
        {showBRStates && brStates && (
          <Geographies geography={brStates.geoJson as any}>
            {({ geographies }) =>
              geographies.map((geo: any) => {
                const sigla: string = geo.properties?.sigla || '';
                const isDF = sigla === 'DF';
                const isSelected = selectedStateKey === `BR-${sigla}`;
                const stateMeta = brStateBySigla.get(sigla);

                return (
                  <Geography
                    key={`br-${geo.rsmKey}`}
                    geography={geo}
                    onClick={() => onSelectState('BR', sigla)}
                    onMouseEnter={() => {
                      if (stateMeta) {
                        onHoverChange({
                          title: `BR · ${stateMeta.name} (${stateMeta.sigla})`,
                          subtitle: `Capital: ${stateMeta.capital} · Região ${stateMeta.regionName}`,
                          detail: `Hubs: ${stateMeta.railHubs.join(', ')}`,
                          accentClass: isDF ? 'text-amber-300' : 'text-emerald-300'
                        });
                      }
                    }}
                    onMouseLeave={() => onHoverChange(null)}
                    fill={isSelected ? '#047857' : isDF ? '#78350f' : '#0f4739'}
                    fillOpacity={isSelected ? 0.85 : isDF ? 0.9 : 0.48}
                    stroke={isSelected ? '#fde047' : isDF ? '#fbbf24' : '#34d399'}
                    strokeWidth={isSelected ? 1.8 : 0.55}
                    vectorEffect="non-scaling-stroke"
                    className="outline-none cursor-pointer hover:fill-[#115e4b]"
                    style={{ outline: 'none' }}
                  />
                );
              })
            }
          </Geographies>
        )}

        {/* 3C. Rede Fluvial & Lagos Reais da América do Sul / Brasil (NE 10m) */}
        {layers.rivers && (countryScope === 'BOTH' || countryScope === 'BR') && saRivers && (
          <>
            <Geographies geography={saRivers.lakesGeoJson as any}>
              {({ geographies }) =>
                geographies.map((geo: any) => (
                  <Geography
                    key={`sa-lake-${geo.rsmKey}`}
                    geography={geo}
                    fill="#0ea5e9"
                    fillOpacity={0.42}
                    stroke="#38bdf8"
                    strokeWidth={0.4}
                    vectorEffect="non-scaling-stroke"
                    className="pointer-events-none outline-none"
                    style={{ outline: 'none' }}
                  />
                ))
              }
            </Geographies>
            <Geographies geography={saRivers.riversGeoJson as any}>
              {({ geographies }) =>
                geographies.map((geo: any) => {
                  const isMajor = Boolean(geo.properties?.major);
                  return (
                    <Geography
                      key={`sa-riv-${geo.rsmKey}`}
                      geography={geo}
                      fill="none"
                      stroke={isMajor ? '#38bdf8' : '#0284c7'}
                      strokeOpacity={isMajor ? 0.62 : 0.38}
                      strokeWidth={isMajor ? 0.85 : 0.45}
                      vectorEffect="non-scaling-stroke"
                      className="pointer-events-none outline-none"
                      style={{ outline: 'none' }}
                    />
                  );
                })
              }
            </Geographies>
          </>
        )}

        {/* 3D. Rede Fluvial & Grandes Lagos Reais dos EUA & Canadá (NE 10m) */}
        {layers.rivers && (countryScope === 'BOTH' || countryScope === 'US') && naRivers && (
          <>
            <Geographies geography={naRivers.lakesGeoJson as any}>
              {({ geographies }) =>
                geographies.map((geo: any) => (
                  <Geography
                    key={`na-lake-${geo.rsmKey}`}
                    geography={geo}
                    fill="#0ea5e9"
                    fillOpacity={0.45}
                    stroke="#38bdf8"
                    strokeWidth={0.45}
                    vectorEffect="non-scaling-stroke"
                    className="pointer-events-none outline-none"
                    style={{ outline: 'none' }}
                  />
                ))
              }
            </Geographies>
            <Geographies geography={naRivers.riversGeoJson as any}>
              {({ geographies }) =>
                geographies.map((geo: any) => {
                  const isMajor = Boolean(geo.properties?.major);
                  return (
                    <Geography
                      key={`na-riv-${geo.rsmKey}`}
                      geography={geo}
                      fill="none"
                      stroke={isMajor ? '#38bdf8' : '#0284c7'}
                      strokeOpacity={isMajor ? 0.64 : 0.4}
                      strokeWidth={isMajor ? 0.85 : 0.45}
                      vectorEffect="non-scaling-stroke"
                      className="pointer-events-none outline-none"
                      style={{ outline: 'none' }}
                    />
                  );
                })
              }
            </Geographies>
          </>
        )}

        {/* 4. Hidrovias Interiores Navegáveis */}
        {riverCorridors.map((corridor) =>
          renderCorridorLine(corridor, {
            stroke: '#7dd3fc',
            strokeWidth: 1.55,
            opacity: 0.92,
            accentClass: 'text-sky-300',
            subtitle:
              corridor.countryScope === 'BR'
                ? 'Hidrovia Brasileira (ANTAQ/DNIT · NE 10m)'
                : 'Hidrovia EUA / Grandes Lagos (USACE)'
          })
        )}

        {/* 5. Rotas Marítimas Globais & Nacionais */}
        {maritimeCorridors.map((corridor) => {
          const isAmazonMexicoPac = corridor.id === 'br-mar-amazonia-mexico-pacifico';
          const isSantosApproach = corridor.id === 'br-mar-santos-entradas-saidas';
          const isMagalhaes = corridor.id === 'br-mar-cone-sul-magalhaes';
          const isPacific =
            corridor.id.includes('pacific') ||
            corridor.id.includes('asia-west') ||
            corridor.id === 'global-mar-us-asia-full';
          const isBilateral = corridor.countryScope === 'BOTH';

          const stroke = isAmazonMexicoPac
            ? '#f59e0b'
            : isSantosApproach
            ? '#06b6d4'
            : isMagalhaes
            ? '#fb7185'
            : isBilateral
            ? '#2dd4bf'
            : isPacific
            ? '#fde047'
            : '#22d3ee';

          const dashArray = isAmazonMexicoPac
            ? '6 2.5'
            : isSantosApproach
            ? '3 1.8'
            : isMagalhaes
            ? '4 2.5'
            : isPacific
            ? '5 3'
            : isBilateral
            ? '6 2.5'
            : '4 2.5';

          const subtitle = isAmazonMexicoPac
            ? 'Rota Marítima Amazônia → Estreito de Yucatán/México → Panamá → Pacífico Sul'
            : isSantosApproach
            ? 'Canais de Entrada/Saída — Porto de Santos & Portos de Minério'
            : isMagalhaes
            ? 'Rota Austral Sul → Estreito de Magalhães → Pacífico (Chile/Peru)'
            : isBilateral
            ? 'Rota Marítima Bilateral / Interoceânica'
            : isPacific
            ? 'Rota Marítima Oceano Pacífico'
            : 'Rota Marítima Oceano Atlântico / Índico';

          return renderCorridorLine(corridor, {
            stroke,
            strokeWidth: isAmazonMexicoPac || isSantosApproach ? 1.65 : isBilateral ? 1.5 : 1.25,
            dashArray,
            opacity: 0.96,
            accentClass: isAmazonMexicoPac
              ? 'text-amber-300'
              : isMagalhaes
              ? 'text-rose-300'
              : isPacific
              ? 'text-yellow-300'
              : isBilateral
              ? 'text-teal-300'
              : 'text-cyan-300',
            subtitle
          });
        })}

        {/* 6. Eixos Intermodais H & V */}
        {intermodalCorridors.map((corridor) =>
          renderCorridorLine(corridor, {
            stroke: '#c084fc',
            strokeWidth: 1.2,
            dashArray: '2.2 2.2',
            opacity: 0.85,
            accentClass: 'text-purple-300',
            subtitle: `Integração ${corridor.axisOrientation === 'HORIZONTAL' ? 'Horizontal (L–O)' : 'Vertical (N–S)'}`
          })
        )}

        {/* 7. Malha Ferroviária Operacional */}
        {currentRailCorridors.map((corridor) =>
          renderCorridorLine(corridor, {
            stroke: '#f97316',
            strokeWidth: 1.45,
            opacity: 0.95,
            accentClass: 'text-orange-300',
            subtitle: corridor.countryScope === 'BR' ? 'Ferrovia Operacional (Brasil)' : 'Ferrovia Classe I (EUA)'
          })
        )}

        {/* 8. Futuras, Bioceânicas & Conexões Internacionais */}
        {futureAndIntlCorridors.map((corridor) => {
          const isChancay = corridor.id === 'br-bio-central-peru-chancay';
          const isCFBI = corridor.id === 'br-bio-cfbi-bolivia';
          const isBioceanic = corridor.category === 'rail_bioceanic';
          const isIntl = corridor.category === 'rail_international';
          const stroke = isChancay
            ? '#f43f5e'
            : isCFBI
            ? '#facc15'
            : isBioceanic
            ? '#fb7185'
            : isIntl
            ? '#e879f9'
            : '#34d399';
          return renderCorridorLine(corridor, {
            stroke,
            strokeWidth: isBioceanic ? 1.85 : 1.35,
            dashArray: isChancay ? '7 2.5' : isCFBI ? '4 2' : isBioceanic ? '6 2.5' : isIntl ? '4 2.5' : '5 3',
            opacity: 0.96,
            accentClass: isCFBI
              ? 'text-yellow-300'
              : isBioceanic
              ? 'text-rose-300'
              : isIntl
              ? 'text-fuchsia-300'
              : 'text-emerald-300',
            subtitle: isChancay
              ? 'Bioceânico Brasil–Peru (EF-354 → Porto de Chancay)'
              : isCFBI
              ? 'Bioceânico Central CFBI (BR–Bolívia → Ilo/Arica)'
              : isBioceanic
              ? 'Corredor Bioceânico (Pacífico ↔ Atlântico)'
              : isIntl
              ? 'Conexão Ferroviária / Rota Internacional MPO'
              : 'Projeto Ferroviário Futuro / HSR / Extensão Sul'
          });
        })}

        {/* 8B. Soluções Continentais Sci-Fi IA */}
        {scifiIAWaterways.map((corridor) =>
          renderCorridorLine(corridor, {
            stroke: '#00f5d4',
            strokeWidth: 1.9,
            dashArray: '8 2.5 2 2.5',
            opacity: 0.96,
            accentClass: 'text-[#00f5d4]',
            subtitle:
              corridor.countryScope === 'BR'
                ? 'Sci-Fi IA · Hidrovia Continental (BR cruzando América do Sul)'
                : 'Sci-Fi IA · Hidrovia Continental (EUA cruzando Canadá)'
          })
        )}
        {scifiIARails.map((corridor) =>
          renderCorridorLine(corridor, {
            stroke: '#a78bfa',
            strokeWidth: 1.95,
            dashArray: '10 3 2.5 3',
            opacity: 0.96,
            accentClass: 'text-violet-300',
            subtitle:
              corridor.countryScope === 'BR'
                ? 'Sci-Fi IA · Nova Malha Férrea (BR cruzando América do Sul)'
                : 'Sci-Fi IA · Nova Malha Férrea (EUA cruzando Canadá)'
          })
        )}

        {/* 9. Nós Estratégicos & Destinos Portuários */}
        {layers.assetsAndNodes &&
          scopedNodes.map((node) => {
            const isSelected = selectedNodeId === node.id;
            const isPacific = node.ocean === 'PACÍFICO';
            const isBorder = node.kind === 'BORDER_HUB';
            const color = isPacific
              ? '#fde047'
              : isBorder
              ? '#e879f9'
              : node.kind === 'INTERMODAL_HUB'
              ? '#fb923c'
              : '#22d3ee';

            return (
              <Marker
                key={node.id}
                coordinates={node.coordinates}
                onClick={() => onSelectNode(node)}
                onMouseEnter={() =>
                  onHoverChange({
                    title: node.name,
                    subtitle: `${node.country}${node.uf ? ` · ${node.uf}` : ''}${node.ocean ? ` · ${node.ocean}` : ''}`,
                    detail: node.role,
                    accentClass: isPacific ? 'text-yellow-300' : isBorder ? 'text-fuchsia-300' : 'text-cyan-300'
                  })
                }
                onMouseLeave={() => onHoverChange(null)}
                className="cursor-pointer"
              >
                <rect
                  x={isSelected ? -3.6 : -2.1}
                  y={isSelected ? -3.6 : -2.1}
                  width={isSelected ? 7.2 : 4.2}
                  height={isSelected ? 7.2 : 4.2}
                  transform="rotate(45)"
                  fill={color}
                  stroke="#020811"
                  strokeWidth={0.7}
                />
              </Marker>
            );
          })}

        {/* 10. Ativos Estratégicos (BR & EUA) */}
        {layers.assetsAndNodes &&
          mapAssets.map((asset) => {
            const isSelected = selectedAssetId === asset.id;
            const isMineral = asset.type === 'Mineral';
            const isSovereign = asset.type === 'Sovereign';

            let color = '#f59e0b';
            if (isMineral) color = '#ef4444';
            else if (asset.type === 'Water') color = '#38bdf8';

            return (
              <Marker
                key={asset.id}
                coordinates={asset.coordinates}
                onClick={() => onFocusAsset(asset)}
                onMouseEnter={() =>
                  onHoverChange({
                    title: `${asset.countryCode} · ${asset.name}`,
                    subtitle: asset.capital
                      ? `Capital: ${asset.capital}`
                      : `${asset.country} · ${asset.region}`,
                    detail: formatCoordinates(asset.coordinates),
                    accentClass: isMineral
                      ? 'text-red-300'
                      : isSovereign
                      ? 'text-amber-300'
                      : 'text-sky-300'
                  })
                }
                onMouseLeave={() => onHoverChange(null)}
                className="cursor-pointer"
              >
                {isSovereign ? (
                  <>
                    <polygon
                      points={isSelected ? '0,-8.5 8.5,0 0,8.5 -8.5,0' : '0,-5.8 5.8,0 0,5.8 -5.8,0'}
                      fill="transparent"
                      stroke={color}
                      strokeWidth={isSelected ? 1.8 : 1.2}
                    />
                    <circle
                      r={isSelected ? 3.8 : 2.6}
                      fill={color}
                      stroke={isSelected ? '#ffffff' : '#030b14'}
                      strokeWidth={0.8}
                    />
                  </>
                ) : (
                  <>
                    <circle
                      r={isSelected ? 7.2 : 4.6}
                      fill="transparent"
                      stroke={color}
                      strokeWidth={isSelected ? 1.6 : 0.95}
                      opacity={0.85}
                    />
                    <circle
                      r={isSelected ? 3.8 : 2.4}
                      fill={color}
                      stroke={isSelected ? '#ffffff' : '#030b14'}
                      strokeWidth={0.75}
                    />
                  </>
                )}
              </Marker>
            );
          })}
      </ZoomableGroup>
    </ComposableMap>
  );
});
