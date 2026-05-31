<div align="center">

# 🛰️ UTOPIA
### Urban Intelligence Platform — Inteligência Urbana Espacial

[![FIAP](https://img.shields.io/badge/🎓_FIAP-Global_Solution_2026-red?style=for-the-badge)](#)
[![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)](#)
[![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)](#)
[![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)](#)
[![Leaflet](https://img.shields.io/badge/Leaflet-199900?style=for-the-badge&logo=leaflet&logoColor=white)](#)

**Front-end da solução desenvolvida para o Global Solution 2026 — Desafio Space Connect**
Transformando dados de satélite em decisões urbanas para cidades mais inteligentes e resilientes.

</div>

---

## 🗂️ Índice

- [Sobre o Projeto](#-sobre-o-projeto)
- [O Problema](#-o-problema)
- [A Solução](#-a-solução)
- [Páginas do Sistema](#-páginas-do-sistema)
- [Funcionalidades](#-funcionalidades)
- [Índice Utopia](#-índice-utopia)
- [Fontes de Dados](#-fontes-de-dados)
- [Tecnologias](#-tecnologias-utilizadas)
- [Como Executar](#-como-executar)
- [Estrutura de Arquivos](#-estrutura-de-arquivos)
- [Roadmap](#-roadmap)
- [Desenvolvedor](#-desenvolvedor)

---

## 🛰️ Sobre o Projeto

Vivemos a maior corrida espacial da história. Satélites da **NASA** e da **ESA** fotografam cada centímetro do planeta — sabem onde vai alagar, onde falta área verde, onde falta hospital. O problema nunca foi a falta de dados: é que **ninguém traduz o espaço para a cidade**.

O **UTOPIA** é a interface web de uma plataforma de inteligência urbana que conecta dados orbitais aos desafios reais dos municípios de São Paulo. O sistema diagnostica a qualidade de vida urbana, identifica onde intervir, projeta cenários futuros e emite alertas — tudo em uma experiência visual interativa.

---

## 🎯 O Problema

> **Cidades crescem. Gestores decidem no escuro.**

Municípios brasileiros enfrentam enchentes, déficit de área verde e infraestrutura desigual, mas os dados de satélite que poderiam orientar as decisões chegam de forma técnica e fragmentada — inacessíveis ao gestor público.

---

## 💡 A Solução

Uma plataforma que transforma **dados espaciais em decisões urbanas**, em quatro etapas:

| Etapa | Descrição |
|-------|-----------|
| 🛰️ **Coleta Espacial** | APIs da NASA, ESA e IBGE coletam imagens SAR, índice NDVI e dados censitários |
| ⚙️ **Processamento** | Backend Java normaliza as fontes e calcula o Índice Utopia de cada município |
| 🗺️ **Análise Espacial** | Algoritmo geoespacial identifica os pontos estratégicos de maior impacto |
| 📋 **Decisão Informada** | Gestor simula intervenções, consulta a IA e recebe recomendações priorizadas |

---

## 🖥️ Páginas do Sistema

O front-end é composto por três páginas integradas:

### 🚀 Landing Page (`index.html`)
Apresentação institucional da solução, com tela de introdução animada (canvas de partículas e órbitas), efeito glitch no logo, animações de scroll reveal e contadores animados. Seções: Problema, Solução, Como Funciona, Impacto, Fontes de Dados, Roadmap e CTA.

### 🗺️ Plataforma (`plataforma.html`)
Mapa interativo dos municípios de São Paulo construído com **Leaflet + OpenStreetMap**, onde o gestor explora dados e pontos estratégicos de intervenção.

### 📊 Dashboard (`dashboard.html`)
Painel analítico com navegação em três níveis (**Estado → Região → Município**), KPIs, rankings, matrizes de risco, projeções 2030 e alertas satelitais.

---

## ⚙️ Funcionalidades

### 🗺️ Plataforma Interativa
| Funcionalidade | Descrição |
|----------------|-----------|
| 🌍 **Mapa Leaflet** | Visualização geográfica dos municípios com marcadores por score |
| 🎚️ **Camadas temáticas** | Alterna entre Risco, Área Verde, Infraestrutura e Clima |
| 📍 **Pontos estratégicos** | Exibe locais ideais para parques, saúde, estradas, escolas e drenagem — cada um com razão técnica, impacto e custo estimado |
| 🤖 **UTOPIA IA** | Assistente conversacional com menu em árvore que analisa o município selecionado |
| 🔍 **Busca de municípios** | Filtro em tempo real na lista lateral, ordenada por score |
| 🖱️ **Divisor ajustável** | Painel de chat redimensionável arrastando o divisor |

### 📊 Dashboard Analítico
| Funcionalidade | Descrição |
|----------------|-----------|
| 🧭 **Navegação em drill-down** | Estado → Região → Município, com breadcrumb |
| 📈 **KPIs dinâmicos** | Municípios monitorados, críticos, risco médio de enchentes e cobertura vegetal |
| 🏆 **Ranking Índice Utopia** | Gráfico de barras de todos os municípios |
| 🟦 **Cards de regiões** | Clique para detalhar cada região com seus indicadores |
| ⚠️ **Alertas satelitais** | Classificados por severidade (crítico, atenção, info, ok) |
| 📅 **Projeção 2030** | Comparativo: atual × sem intervenção × com intervenção |
| 🏗️ **Recomendações priorizadas** | Intervenções por prioridade, custo e prazo |

---

## 📊 Índice Utopia

Cada município recebe uma pontuação de **0 a 100** calculada por média ponderada de cinco indicadores:

```
Score = (Infraestrutura  × 25%) +
        (Saúde Pública   × 25%) +
        (Educação        × 20%) +
        (Área Verde      × 15%) +
        ((100 − Risco Enchentes) × 15%)
```

| Faixa | Classificação |
|-------|---------------|
| 🟢 70–100 | BOM |
| 🟡 55–69 | MÉDIO |
| 🔴 0–54 | CRÍTICO |

---

## 🌐 Fontes de Dados

| Fonte | Dados | Custo |
|-------|-------|-------|
| 🇧🇷 IBGE | Municípios, população, IDH | Gratuita |
| 🚀 NASA FIRMS | Focos de calor, incêndios | Gratuita |
| 🌍 ESA Copernicus (Sentinel-1/2) | NDVI, enchentes (SAR) | Gratuita |

---

## 🛠️ Tecnologias Utilizadas

### Front-end
![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=flat&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript_ES6+-F7DF1E?style=flat&logo=javascript&logoColor=black)
![Canvas](https://img.shields.io/badge/Canvas_API-FF6F00?style=flat&logo=html5&logoColor=white)

### Mapas & Visualização
![Leaflet](https://img.shields.io/badge/Leaflet-199900?style=flat&logo=leaflet&logoColor=white)
![OpenStreetMap](https://img.shields.io/badge/OpenStreetMap-7EBC6F?style=flat&logo=openstreetmap&logoColor=white)

### Integração (backend do projeto)
![Java](https://img.shields.io/badge/Java_17-ED8B00?style=flat&logo=openjdk&logoColor=white)

> Tipografia: **Rajdhani** e **Space Mono** (Google Fonts). Sem frameworks
> de build — HTML, CSS e JavaScript puros, prontos para rodar no navegador.

---

## 🚀 Como Executar

O projeto roda **diretamente no navegador**, sem servidor, npm ou instalação.

```bash
# Clone o repositório
git clone https://github.com/Gabriell230G/utopia-site.git

# Acesse a pasta
cd utopia-site
```

Depois, basta abrir o `index.html` no navegador. Para a melhor experiência
(especialmente o mapa Leaflet), recomenda-se usar o **Live Server** do VS Code.

> 💡 O mapa e as fontes carregam de CDNs (Leaflet e Google Fonts),
> então é necessário estar online na primeira execução.

---

## 📂 Estrutura de Arquivos

```
utopia-site/
├── index.html              # Landing page
├── plataforma.html         # Mapa interativo (Leaflet)
├── dashboard.html          # Painel analítico (drill-down)
├── css/
│   ├── landing.css
│   ├── plataforma.css
│   └── dashboard.css
└── js/
    ├── landing.js          # Canvas de partículas, órbitas, reveals
    ├── plataforma.js       # Mapa, camadas, pontos estratégicos, IA
    └── dashboard.js        # Navegação em níveis, KPIs, gráficos
```

---

## 📋 Roadmap

```
✅ Landing page institucional com animações
✅ Plataforma com mapa interativo (Leaflet)
✅ Dashboard analítico com drill-down
✅ Camadas temáticas e pontos estratégicos
✅ Assistente IA conversacional

🔜 Próximas evoluções
   ├── Integração real com o backend Java + banco de dados
   ├── Dados ao vivo das APIs NASA FIRMS e ESA Copernicus
   ├── Expansão para os 645 municípios de SP
   ├── Versão mobile responsiva
   └── Expansão nacional
```

---

## 👨‍💻 Desenvolvedor

<div align="center">

**Gabriel Vasconcellos Gomes**
FIAP · 2026

[![LinkedIn](https://img.shields.io/badge/LinkedIn-Conectar-0077B5?style=for-the-badge&logo=linkedin)](https://www.linkedin.com/in/gabriel-vasconcellos-gomes-76a246246/)
[![Email](https://img.shields.io/badge/Email-Contato-D14836?style=for-the-badge&logo=gmail)](mailto:gabriel.gomes0410@gmail.com)
[![GitHub](https://img.shields.io/badge/GitHub-Perfil-181717?style=for-the-badge&logo=github)](https://github.com/Gabriell230G)

</div>

---

<div align="center">

**🛰️ UTOPIA** · FIAP Global Solution 2026 · Desafio Space Connect

*Toda cidade quer ser uma Utopia. Nós entregamos os dados para ela chegar lá.*

</div>
