# GeoTactical Brasil — Américas

Painel geoespacial e de monitoramento ambiental com **dados reais do Brasil** projetados sobre cartografia restrita às **Américas do Norte, Central (incluindo Caribe) e do Sul**.

## Escopo dos Dados

- **Soberania**: República Federativa do Brasil (capital Brasília, área oficial IBGE de 8.510.417,77 km², ponto culminante Pico da Neblina — 2.995 m).
- **Minerais Estratégicos (9 depósitos reais)**: Serra Verde/Minaçu (GO), Barreiro/Araxá (MG), Poços de Caldas (MG), Catalão/Ouvidor (GO), Morro dos Seis Lagos (AM — área protegida), Pitinga (AM), Areias Monazíticas (ES/RJ/BA), Serra dos Carajás (PA) e Vale do Jequitinhonha (MG).
- **Recursos Hídricos (6 sistemas reais)**: Aquífero Alter do Chão/SAGA, Aquífero Guarani (porção brasileira), Aquífero Urucuia, Aquífero Bambuí, Bacia Amazônica (trecho brasileiro) e Bacia do Rio São Francisco.

Fontes públicas de referência: **IBGE**, **SGB/CPRM** (Serviço Geológico do Brasil) e **ANA** (Agência Nacional de Águas e Saneamento Básico).

## Funcionalidades

- **Mapa das Américas**: Projeção equiretangular (`d3-geo` + `react-simple-maps` + `world-atlas`) filtrada estritamente para América do Norte, América Central, Caribe e América do Sul, com destaque para o Brasil.
- **Briefing, Catálogo e Dossiê**: Navegação, busca sanitizada, filtros por tipo e cópia segura de coordenadas.
- **Estúdio Comparativo**: Comparação entre ativos reais brasileiros e simulação de cenários ambientais (Nominal, Chuvas Intensas, Estiagem, Atividade Sísmica) com assinatura FNV-1a nos relatórios exportados.
- **Monitoramento (5 formatos)**: Cartões de indicadores com sparklines, série temporal multicanal, linha temporal de estados, matriz de sensores e diagrama sinóptico de estação terrestre.

> Nota: Os dados geográficos, minerais e hídricos do catálogo são reais e verificáveis; apenas as leituras instantâneas do painel de telemetria são simuladas localmente para demonstração visual.

## Comandos

```bash
npm install
npm run dev
npm run lint
npm run build
```
