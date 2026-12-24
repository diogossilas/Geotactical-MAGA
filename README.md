# GeoTactical — Atlas Executivo e Arquitetura do Sistema

Bem-vindo ao **GeoTactical**, uma plataforma web interativa concebida para reunir, organizar e exibir, em um único ambiente visual, informações estratégicas sobre o **Brasil** e os **Estados Unidos**. Em vez de dispersar mapas, dados minerais, bacias hidrográficas, ferrovias, rotas marítimas e referências legais em documentos isolados, o sistema integra todas essas dimensões sobre um mesmo **Mapa Mundial**. Assim, logo ao abrir a aplicação, você encontra a cartografia global pronta para exploração; somente depois, conforme o seu interesse, decide se prefere avançar para o **Resumo**, para **Gov & Leis** ou para qualquer outro módulo complementar.

Este documento foi organizado com espaçamento generoso e seções independentes. Desse modo, tanto quem conhece a plataforma pela primeira vez quanto quem pretende evoluir o código no futuro consegue localizar, compreender e ajustar cada parte sem esforço desnecessário.

---

## Sumário

1. [Visão Geral e Propósito do Sistema](#1-visão-geral-e-propósito-do-sistema)
2. [Jornada de Navegação e Página Inicial](#2-jornada-de-navegação-e-página-inicial)
3. [Escopo Temático e Fontes de Referência](#3-escopo-temático-e-fontes-de-referência)
4. [Arquitetura de Software](#4-arquitetura-de-software)
5. [Estrutura de Diretórios e Responsabilidades](#5-estrutura-de-diretórios-e-responsabilidades)
6. [Fluxo de Dados e Carregamento em Camadas](#6-fluxo-de-dados-e-carregamento-em-camadas)
7. [API do Servidor e Política de Cache](#7-api-do-servidor-e-política-de-cache)
8. [Segurança, Integridade e Validação Geométrica](#8-segurança-integridade-e-validação-geométrica)
9. [Guia para Manutenção e Modificações Futuras](#9-guia-para-manutenção-e-modificações-futuras)
10. [Execução Local e Comandos Principais](#10-execução-local-e-comandos-principais)

---

## 1. Visão Geral e Propósito do Sistema

O **GeoTactical** consiste em uma aplicação *full-stack* voltada à análise geoespacial e logística de dois territórios centrais: as **27 unidades federativas do Brasil** (26 estados e o Distrito Federal) e os **50 estados dos Estados Unidos**, acrescidos do Distrito de Colúmbia (51 subdivisões no total). Embora o plano de fundo apresente o globo inteiro em projeção equiretangular, o recorte analítico obedece a esse escopo bilateral, permitindo que o visitante alterne livremente entre **Brasil & EUA**, **Brasil** ou **Estados Unidos**.

Sob essa perspectiva, a ferramenta cumpre dois papéis complementares. Por um lado, oferece leitura acessível a quem busca uma compreensão imediata das relações entre recursos naturais, infraestrutura de transporte e marcos institucionais. Por outro, sustenta uma base técnica rigorosa, na qual fronteiras, rios, lagos, corredores ferroviários e rotas oceânicas são servidos por um *back-end* próprio, com validação geométrica e cache otimizado.

> **Nota sobre fidelidade dos dados:** As informações geográficas, minerais, hídricas, logísticas, legais e acadêmicas provêm de bases públicas e estudos de referência. Apenas as leituras instantâneas exibidas no módulo de **Telemetria** são simuladas localmente, com o propósito de ilustrar formatos visuais de acompanhamento contínuo.

---

## 2. Jornada de Navegação e Página Inicial

Ao acessar o software, o ponto de partida corresponde diretamente ao **Mapa Mundial** (`activePage = 'map'`). Essa escolha privilegia a percepção espacial imediata: em vez de impor textos extensos antes da visualização, a aplicação convida o leitor a observar territórios, divisas estaduais, redes fluviais, ferrovias e rotas marítimas desde o primeiro instante.

A partir dessa tela principal, a barra superior — acompanhada pelo menu lateral **Módulos** — disponibiliza sete visões distintas, permitindo que você transite com naturalidade conforme a profundidade desejada:

| Módulo | Identificador | Finalidade Principal |
| :--- | :--- | :--- |
| **Mapa Mundial** | `'map'` | **Página inicial.** Exibe a base planetária, divisas estaduais, hidrovias, ferrovias, rotas marítimas, ativos estratégicos e bandeja de inspeção detalhada. |
| **Resumo BR · EUA** | `'brief'` | Consolida indicadores executivos, prioridades territoriais e atalhos rápidos para os principais registros. |
| **Gov, Leis & Acadêmico** | `'legal'` | Reúne leis federais, planos oficiais, agências reguladoras e referências científicas vinculadas aos corredores do mapa. |
| **Telemetria (5x)** | `'telemetry'` | Apresenta cinco formatos visuais de monitoramento: cartões com *sparklines*, série temporal multicanal, linha do tempo de estados, matriz de sensores e sinóptico digital. |
| **Ativos** | `'targets'` | Oferece catálogo filtrável e pesquisável dos polos de soberania, mineração crítica e recursos hídricos. |
| **Dossiê Detalhes** | `'details'` | Expõe a ficha técnica completa do ativo selecionado, incluindo coordenadas no padrão WGS-84 e cópia segura. |
| **Studio Comparativo** | `'studio'` | Permite comparar registros lado a lado e experimentar cenários ambientais com assinatura de integridade nos relatórios. |

Além disso, o seletor de escopo (**BR + EUA**, **Brasil** ou **EUA**) permanece visível no cabeçalho. Sempre que você altera essa opção, o sistema ajusta os dados exibidos e preserva a coerência entre o mapa, o catálogo e as consultas legais.

---

## 3. Escopo Temático e Fontes de Referência

Para que a leitura mantenha clareza analítica, os registros do sistema dividem-se em três grandes famílias complementares:

- **Soberania e Divisões Estaduais:** O sistema abrange os dados institucionais da República Federativa do Brasil e dos Estados Unidos da América, além de metadados próprios para cada uma das **78 subdivisões** (27 brasileiras e 51 norte-americanas), incluindo capitais, regiões, corredores e polos ferroviários ou portuários.
- **Ativos Minerais e Recursos Hídricos:** A base reúne depósitos reais de minerais críticos (como terras raras, lítio, nióbio, ferro e cobre) e grandes sistemas hídricos (como aquíferos, bacias hidrográficas e o conjunto dos Grandes Lagos), referenciados por coordenadas decimais `[longitude, latitude]` no datum **WGS-84**.
- **Infraestrutura Multimodal e Conceitos Prospectivos:** Os corredores contemplam hidrovias navegáveis, rios e lagos reais oriundos da base **Natural Earth 10m**, ferrovias operacionais, projetos futuros, corredores bioceânicos, ligações internacionais e rotas marítimas globais. Como distinção explícita, há ainda uma camada conceitual identificada como **Sci-Fi IA**, destinada a visualizar hipóteses continentais de integração terrestre sem misturá-las aos traçados oficiais.

Entre as instituições públicas de referência associadas aos registros constam, no âmbito brasileiro, **IBGE**, **SGB/CPRM**, **ANA**, **ANM**, **ANTT**, **ANTAQ**, **DNIT** e universidades como **USP**, **UFMG**, **UnB** e **COPPE/UFRJ**; no âmbito norte-americano, destacam-se **USDOT**, **FRA**, **STB**, **USACE**, **USGS**, **DOE/LBNL** e a **University of Nevada, Reno (UNR)**.

---

## 4. Arquitetura de Software

Do ponto de vista estrutural, o **GeoTactical** adota uma arquitetura **cliente-servidor em monorepo**, construída com **React 19**, **TypeScript**, **Vite 6** e **Tailwind CSS 4** no *front-end*, e **Express** executado via **Node.js/TSX** no *back-end*. Em ambiente de desenvolvimento, o próprio `server.ts` acopla o *middleware* do Vite na porta `3000`; em produção, ele serve os arquivos compilados de `dist/` e mantém ativos todos os *endpoints* da API sob `/api/*`.

Essa separação atende a um princípio simples: evitar que o navegador baixe e processe, de uma só vez, grandes arquivos geográficos antes mesmo de exibir a interface. Por conseguinte, o servidor assume a responsabilidade de ler os arquivos GeoJSON em `public/data/`, corrigir eventuais inversões geométricas, serializar e comprimir os pacotes em *gzip* e entregá-los em camadas progressivas conforme a página solicitada.

```text
+------------------------------------------------------------------------+
|                        NAVEGADOR (CLIENT / SPA)                        |
|                                                                        |
|  src/main.tsx  -->  src/App.tsx  -->  DashboardLayout + Header         |
|                          |                                             |
|        +-----------------+-----------------+                           |
|        |                                   |                           |
|        v                                   v                           |
|  useTieredAppData()               useAssetSelection()                  |
|  (Orquestração por página)        (Escopo, busca e filtros locais)     |
|        |                                   |                           |
|        v                                   v                           |
|  services/apiClient.ts            Visões Ativas (7 módulos)            |
|  (Cache em memória + dedup)       [map inicial | brief | legal | ...]  |
+-----------------------------------+------------------------------------+
                                    |
                                    | HTTP / JSON (ETag + gzip)
                                    v
+------------------------------------------------------------------------+
|                     SERVIDOR (NODE.JS + EXPRESS)                       |
|                                                                        |
|  server.ts (Porta 3000)                                                |
|    - Validação de parâmetros (scope, country, type)                    |
|    - Normalização esférica de polígonos (d3-geo / geoArea)             |
|    - Cache em memória pré-comprimido (gzip + SHA-1 ETag)               |
|    - Vite middlewares (dev) / estáticos de dist/ (prod)                |
+-----------------------------------+------------------------------------+
                                    |
                    +---------------+---------------+
                    |                               |
                    v                               v
       public/data/*.json                  src/data/*.ts
  (Base mundial, estados BR/EUA,      (Ativos, corredores, metadados
   rios e lagos Natural Earth 10m)     estaduais e validações legais)
```

---

## 5. Estrutura de Diretórios e Responsabilidades

A árvore de arquivos segue uma divisão funcional clara. Cada diretório responde a uma preocupação bem delimitada, o que reduz acoplamentos e facilita a manutenção ao longo do tempo:

```text
/
├── index.html                  # Documento HTML raiz, metadados e fontes (IBM Plex Sans / JetBrains Mono)
├── metadata.json               # Identificação do aplicativo e capacidades declaradas
├── package.json                # Scripts de execução, compilação, lint e dependências
├── server.ts                   # Servidor Express, normalização GeoJSON, cache gzip e rotas /api/*
├── public/
│   └── data/                   # Conjuntos geográficos estáticos servidos via API
│       ├── countries-50m.json  # Base mundial de alta resolução (fallback: countries-110m.json)
│       ├── brazil-states.json  # Malha vetorial dos 26 estados brasileiros e DF
│       ├── us-states.json      # Malha vetorial dos 50 estados norte-americanos e DC
│       ├── sa-rivers-hi.json   # Rios reais da América do Sul (Natural Earth 10m)
│       ├── sa-lakes-hi.json    # Lagos reais da América do Sul (Natural Earth 10m)
│       ├── na-rivers-hi.json   # Rios reais da América do Norte (Natural Earth 10m)
│       └── na-lakes-hi.json    # Lagos e Grandes Lagos da América do Norte (Natural Earth 10m)
└── src/
    ├── main.tsx                # Ponto de entrada React (monta <App /> em #root)
    ├── index.css               # Estilos globais e configuração do Tailwind CSS v4
    ├── types.ts                # Contratos TypeScript compartilhados entre cliente e servidor
    ├── data.ts                 # Ativos dos EUA + consolidação imutável (deepFreeze) com Brasil
    ├── App.tsx                 # Orquestrador de navegação, estado inicial ('map') e telas
    ├── data/                   # Bases estruturadas em TypeScript
    │   ├── brazilAssets.ts     # Ativos soberanos, minerais e hídricos do Brasil
    │   ├── brazilStatesMeta.ts # Metadados das 27 unidades federativas brasileiras
    │   ├── usStatesMeta.ts     # Metadados das 51 subdivisões norte-americanas
    │   ├── corridors.ts        # Corredores multimodais, rotas marítimas e nós estratégicos (EUA/Global)
    │   ├── brazilCorridors.ts  # Corredores ferroviários, hidroviários e nós do Brasil
    │   ├── legalValidation.ts  # Leis, órgãos oficiais e artigos (EUA)
    │   └── brazilLegalValidation.ts # Marco legal, agências e pesquisas (Brasil)
    ├── hooks/                  # Hooks de estado e ciclo de dados
    │   ├── useTieredAppData.ts # Carregamento progressivo por página e por escopo territorial
    │   ├── useAssetSelection.ts# Controle de país ativo, ativo selecionado, busca sanitizada e filtros
    │   └── useLiveTelemetry.ts # Geração local de séries temporais para o painel de monitoramento
    ├── services/
    │   └── apiClient.ts        # Cliente HTTP com cache em memória e deduplicação de requisições
    ├── utils/
    │   ├── formatters.ts       # Formatação padronizada de coordenadas, faixas numéricas e rótulos
    │   └── security.ts         # Sanitização anti-XSS, clamping, divisão segura, hash FNV-1a e cópia segura
    └── components/
        ├── ErrorBoundary.tsx   # Barreira de contenção contra falhas inesperadas de renderização
        ├── LoadingStageView.tsx# Indicador visual de carregamento por etapas (Tiers) e tentativa de reenvio
        ├── TacticalMap.tsx     # Componente principal do Mapa Mundial, camadas e controles
        ├── AssetList.tsx       # Lista auxiliar de seleção de ativos
        ├── AssetDetails.tsx    # Exibição compacta de metadados de um registro
        ├── TelemetryCharts.tsx # Contêiner de visualizações do monitoramento
        ├── layout/
        │   ├── DashboardLayout.tsx # Moldura estrutural persistente entre páginas
        │   └── Header.tsx          # Cabeçalho executivo, navegação principal e alternância BR/EUA
        ├── map/
        │   ├── MapHUD.tsx          # Painel superior discreto com escopo, zoom e alvo em foco
        │   └── MapTacticalTray.tsx # Bandeja inferior de inspeção e atalhos de enquadramento regional
        ├── telemetry/          # Cinco formatos de telemetria e widgets customizáveis
        │   ├── StatCards.tsx
        │   ├── MultiLineTimeSeries.tsx
        │   ├── StateTimeline.tsx
        │   ├── SensorMatrixHeatmap.tsx
        │   ├── DigitalTwinSynoptic.tsx
        │   ├── CustomChartWidget.tsx
        │   └── AddChartModal.tsx
        └── views/              # Telas de nível de página renderizadas por App.tsx
            ├── BriefingView.tsx
            ├── TargetsCatalogView.tsx
            ├── DossierView.tsx
            ├── TacticalStudioView.tsx
            ├── TelemetryView.tsx
            └── LegalValidationView.tsx
```

---

## 6. Fluxo de Dados e Carregamento em Camadas

Para preservar a fluidez da interface sem comprometer a riqueza cartográfica, o hook `useTieredAppData` organiza as consultas em **quatro camadas lógicas (*tiers*)**. Quando o sistema inicia diretamente na página `'map'`, ele solicita apenas os recursos indispensáveis à exibição imediata do mapa mundial; os demais dados chegam sob demanda à medida que o usuário navega para outras telas.

1. **Camada 1 — Bootstrap (`GET /api/bootstrap`):** Entrega contagens consolidadas, versão de cache e destaques iniciais para o escopo ativo (`BOTH`, `BR` ou `US`).
2. **Camada 2 — Cartografia Base (`GET /api/geo/*`):** Baixa em paralelo a base planetária (`countries-50m.json`), as divisas estaduais separadas por país (`br` e `us`) e os arquivos fluviais de alta resolução da América do Sul e da América do Norte.
3. **Camada 3 — Redes e Ativos (`GET /api/corridors` e `GET /api/assets`):** Fornece os traçados de ferrovias, hidrovias, rotas marítimas, nós portuários e o conjunto completo de ativos minerais, hídricos e soberanos.
4. **Camada 4 — Validação Legal e Acadêmica (`GET /api/legal`):** Carregada somente quando o usuário acessa a seção **Gov, Leis & Acadêmico**, evitando tráfego supérfluo durante a abertura do mapa.

No lado do cliente, o módulo `src/services/apiClient.ts` armazena cada resposta em um `Map` de sessão (`memoryCache`) e deduplica chamadas simultâneas para a mesma URL (`inflightRequests`). Consequentemente, revisitar o **Mapa Mundial**, o **Resumo** ou **Gov & Leis** ocorre de forma instantânea, sem repetir transferências pela rede. Além disso, o controle sequencial `reqSeqRef` descarta respostas atrasadas caso o visitante troque de tela ou de país muito rapidamente.

---

## 7. API do Servidor e Política de Cache

O servidor `server.ts` pré-constrói um repositório em memória logo na inicialização (`buildCacheStore`). Todos os *payloads* recebem cabeçalhos `ETag` (derivados de *hash* SHA-1), `Vary: Accept-Encoding` e `Cache-Control`, sendo entregues em *gzip* sempre que o navegador sinaliza suporte.

| Método e Rota | Parâmetros Aceitos | Descrição |
| :--- | :--- | :--- |
| `GET /api/health` | — | Informa estado operacional, versão do cache, resolução mundial e quantitativos validados de estados e rios. |
| `GET /api/bootstrap` | `scope`: `BOTH` \| `BR` \| `US` | Retorna indicadores consolidados e destaques correspondentes ao escopo selecionado. |
| `GET /api/geo/world` | — | Entrega o GeoJSON mundial (`countries-50m.json`, com *fallback* automático para `110m`). |
| `GET /api/geo/states/:country` | `country`: `br` \| `us` | Retorna divisas estaduais normalizadas e metadados de cada unidade federativa. |
| `GET /api/geo/rivers/sa` | — | Fornece rios e lagos reais da América do Sul / Brasil (Natural Earth 10m). |
| `GET /api/geo/rivers/na` | — | Fornece rios e Grandes Lagos reais dos EUA & Canadá (Natural Earth 10m). |
| `GET /api/corridors` | `scope`: `BOTH` \| `BR` \| `US` | Lista corredores multimodais, rotas oceânicas e nós estratégicos filtrados pelo escopo. |
| `GET /api/assets` | `scope` e `type`: `ALL` \| `Sovereign` \| `Mineral` \| `Water` | Entrega ativos soberanos, minerais críticos ou recursos hídricos. |
| `GET /api/legal` | `scope`: `BOTH` \| `BR` \| `US` | Retorna leis federais, planos oficiais, órgãos públicos e referências acadêmicas. |

Qualquer rota desconhecida sob `/api` responde com status HTTP `404` em JSON, impedindo que erros de API retornem HTML inesperadamente.

---

## 8. Segurança, Integridade e Validação Geométrica

Ainda que se trate de uma plataforma analítica sem autenticação obrigatória, o código incorpora práticas consistentes de defesa em profundidade:

- **Validação de Caminhos e Parâmetros:** No servidor, `resolveSafeDataFile` utiliza `path.basename` e verifica o prefixo do diretório `public/data/`, neutralizando tentativas de *path traversal*. Os filtros `scope`, `country` e `type` são confrontados com conjuntos explícitos (`Set`).
- **Cabeçalhos HTTP Defensivos:** O servidor desabilita `x-powered-by` e aplica `X-Content-Type-Options: nosniff` e `Referrer-Policy: strict-origin-when-cross-origin`.
- **Normalização Esférica de Polígonos:** A função `normalizeFeatureCollectionWinding` utiliza `geoArea` (`d3-geo`) para corrigir anéis GeoJSON com orientação invertida, evitando que estados ou lagos sejam renderizados cobrindo o globo inteiro.
- **Sanitização e Cálculos Seguros no Cliente:** Em `src/utils/security.ts`, entradas de busca passam por `sanitizeText` (truncamento e escape anti-XSS), operações numéricas recorrem a `clamp` e `safeDivide`, os ativos consolidados são congelados com `deepFreeze`, relatórios exportados recebem assinatura `FNV-1a` de 64 bits (`generateIntegrityHash`) e a cópia de coordenadas dispõe de contingência segura para ambientes em *iframe* (`copyToClipboardSecure`).

---

## 9. Guia para Manutenção e Modificações Futuras

Como as responsabilidades se encontram claramente compartimentadas, ajustes futuros exigem intervenções pontuais e previsíveis:

- **Alterar a página de abertura:** Edite o valor inicial de `activePage` em `src/App.tsx` e a chamada de *boot* dentro do `useEffect` de `src/hooks/useTieredAppData.ts`. Caso deseje refletir a mudança na navegação, reordene `primaryNav` e `allNavItems` em `src/components/layout/Header.tsx`.
- **Incluir um novo ativo mineral, hídrico ou soberano:** Adicione o registro em `src/data/brazilAssets.ts` (Brasil) ou em `src/data.ts` (EUA), respeitando a interface `Asset` definida em `src/types.ts` e o formato `[longitude, latitude]`. Ao reiniciar o servidor, o cache e os contadores atualizam-se automaticamente.
- **Cadastrar novos corredores ferroviários, hidroviários ou marítimos:** Insira o item em `src/data/brazilCorridors.ts` ou `src/data/corridors.ts`. As categorias existentes (`river_navigable`, `maritime_overlay`, `rail_current`, `rail_future`, `rail_bioceanic`, `rail_international`, `intermodal_axis`, `scifi_ia_waterway` e `scifi_ia_rail`) já possuem estilização e legendas configuradas em `src/components/TacticalMap.tsx` e `src/components/map/MapTacticalTray.tsx`.
- **Adicionar uma nova lei, agência ou estudo acadêmico:** Registre o documento em `src/data/brazilLegalValidation.ts` ou `src/data/legalValidation.ts`, vinculando os identificadores dos corredores em `linkedCorridors` para habilitar o atalho direto de foco no mapa.
- **Expandir com uma nova página ou visão:** Acrescente o identificador em `ActivePage` (`src/types.ts`), registre o rótulo correspondente em `PAGE_LABELS` (`src/hooks/useTieredAppData.ts`), crie o componente em `src/components/views/`, conecte a renderização condicional em `src/App.tsx` e inclua o item de navegação em `src/components/layout/Header.tsx`.
- **Substituir ou aprimorar malhas GeoJSON:** Posicione o novo arquivo em `public/data/` e ajuste o carregamento em `buildCacheStore()` dentro de `server.ts`. A normalização de orientação esférica e a compressão *gzip* serão aplicadas automaticamente.

---

## 10. Execução Local e Comandos Principais

Os comandos a seguir cobrem todo o ciclo básico de desenvolvimento, verificação e compilação da aplicação:

```bash
# 1. Instalar as dependências do projeto
npm install

# 2. Iniciar o servidor Express + Vite (middleware) na porta 3000
npm run dev

# 3. Validar tipagem TypeScript em todo o código (cliente e servidor)
npm run lint

# 4. Compilar o pacote de produção do front-end em dist/
npm run build

# 5. Executar o servidor em modo de produção (requer build prévio e NODE_ENV=production)
npm run start

# 6. Limpar artefatos gerados localmente
npm run clean
```

Quando o servidor estiver em execução, você pode verificar a integridade da base e do cache acessando `GET /api/health` na própria porta configurada (`http://localhost:3000/api/health`).
