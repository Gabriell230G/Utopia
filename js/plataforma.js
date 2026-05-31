// ══════════════════════════════════════════════════════════
// DADOS DOS MUNICÍPIOS + PONTOS ESTRATÉGICOS
// ══════════════════════════════════════════════════════════
const CITIES_BASE = [
  {
    name:"Carapicuíba", pop:"393K", idh:0.749, area:35, score:45, region:"Grande SP",
    lat:-23.522, lng:-46.840, verde:4, flood:78, infra:50, saude:42, edu:47, dens:"11.2k/km²",
    strategic:{
      park:[
        {lat:-23.518,lng:-46.848,priority:1,reason:"Centro industrial — alta densidade, 0% verde no raio",impact:"+6% cobertura verde · -12°C ilha de calor",cost:"R$ 38M"},
        {lat:-23.526,lng:-46.832,priority:1,reason:"Bairro Cohab — 85k hab. sem área verde próxima",impact:"+4% cobertura · -9°C temperatura local",cost:"R$ 24M"},
        {lat:-23.514,lng:-46.845,priority:2,reason:"Margem do córrego Carapicuíba — área de várzea livre",impact:"Controle de enchentes + parque linear",cost:"R$ 18M"},
      ],
      hospital:[
        {lat:-23.524,lng:-46.836,priority:1,reason:"Zona norte — 120k hab. sem UPA a menos de 5km",impact:"Tempo resposta: 4h → 40min para 120k pessoas",cost:"R$ 280M"},
        {lat:-23.520,lng:-46.843,priority:2,reason:"Cohab II — maior concentração de idosos do município",impact:"Redução internações evitáveis em 35%",cost:"R$ 95M"},
      ],
      road:[
        {lat:-23.516,lng:-46.838,priority:1,reason:"Gargalo viário — única via ligando norte/sul",impact:"Redução congestionamento 60% · +12k veículos/dia",cost:"R$ 145M"},
        {lat:-23.528,lng:-46.842,priority:2,reason:"Acesso ao polo industrial sem pavimentação",impact:"Geração de 800 empregos diretos",cost:"R$ 62M"},
      ],
      school:[
        {lat:-23.522,lng:-46.835,priority:1,reason:"3.200 crianças sem escola a menos de 1km",impact:"IDEB estimado +1.8 pontos em 5 anos",cost:"R$ 22M"},
        {lat:-23.519,lng:-46.846,priority:2,reason:"Bairro novo sem equipamento público",impact:"Cobertura +2.100 alunos",cost:"R$ 18M"},
      ],
      drain:[
        {lat:-23.525,lng:-46.839,priority:1,reason:"Ponto crítico de alagamento — ocorre 8x por ano",impact:"-85% ocorrências · 15k pessoas protegidas",cost:"R$ 210M"},
        {lat:-23.517,lng:-46.844,priority:1,reason:"Córrego sem canalização — risco de vida",impact:"-70% área de risco · R$ 40M economia/ano em danos",cost:"R$ 180M"},
      ]
    }
  },
  {
    name:"Diadema", pop:"420K", idh:0.757, area:31, score:49, region:"Grande SP",
    lat:-23.686, lng:-46.623, verde:5, flood:72, infra:55, saude:45, edu:51, dens:"13.5k/km²",
    strategic:{
      park:[
        {lat:-23.679,lng:-46.618,priority:1,reason:"Centro — maior densidade habitacional do município",impact:"+5% cobertura · 80k residentes beneficiados",cost:"R$ 42M"},
        {lat:-23.692,lng:-46.628,priority:1,reason:"Zona industrial desativada — 18ha disponíveis",impact:"Requalificação urbana + verde + mobilidade",cost:"R$ 65M"},
        {lat:-23.684,lng:-46.615,priority:2,reason:"Margem represa Billings — proteção ambiental",impact:"Zona tampão + educação ambiental",cost:"R$ 28M"},
      ],
      hospital:[
        {lat:-23.688,lng:-46.621,priority:1,reason:"Sul do município — 160k hab. sem hospital",impact:"Cobertura hospitalar: 45% → 78%",cost:"R$ 340M"},
        {lat:-23.682,lng:-46.630,priority:2,reason:"UBS sobrecarregada atendendo 3x a capacidade",impact:"Redução fila de espera de 6h para 1h",cost:"R$ 110M"},
      ],
      road:[
        {lat:-23.685,lng:-46.624,priority:1,reason:"Via de ligação SP-Diadema em colapso estrutural",impact:"Fluxo diário 45k veículos restabelecido",cost:"R$ 220M"},
        {lat:-23.691,lng:-46.619,priority:2,reason:"Bairro Canhema sem acesso pavimentado",impact:"15k moradores com acesso regular",cost:"R$ 48M"},
      ],
      school:[
        {lat:-23.683,lng:-46.625,priority:1,reason:"4.500 crianças em lista de espera por vagas",impact:"Déficit escolar zerado na região",cost:"R$ 36M"},
        {lat:-23.690,lng:-46.627,priority:2,reason:"Ensino técnico ausente — 8k jovens sem opção",impact:"Qualificação profissional + empregabilidade",cost:"R$ 28M"},
      ],
      drain:[
        {lat:-23.687,lng:-46.622,priority:1,reason:"Baixada inundável — alaga 12x por ano",impact:"-90% ocorrências · 25k moradores protegidos",cost:"R$ 320M"},
        {lat:-23.681,lng:-46.631,priority:1,reason:"Córrego Sapateiro sem infraestrutura",impact:"Eliminação de área de risco para 8k famílias",cost:"R$ 185M"},
      ]
    }
  },
  {
    name:"Osasco", pop:"696K", idh:0.776, area:65, score:58, region:"Grande SP",
    lat:-23.532, lng:-46.792, verde:7, flood:61, infra:65, saude:54, edu:60, dens:"10.7k/km²",
    strategic:{
      park:[
        {lat:-23.525,lng:-46.786,priority:1,reason:"Cidade Nova — 95k hab. sem parque no raio de 2km",impact:"+4% cobertura · redução stress térmico",cost:"R$ 55M"},
        {lat:-23.538,lng:-46.797,priority:2,reason:"Margem Rio Tietê — área de proteção permanente",impact:"Parque linear 3.2km + ciclovia",cost:"R$ 88M"},
      ],
      hospital:[
        {lat:-23.528,lng:-46.790,priority:1,reason:"Zona industrial — acidentes de trabalho sem UTI próxima",impact:"Tempo resposta trauma: 35min → 8min",cost:"R$ 380M"},
        {lat:-23.536,lng:-46.800,priority:2,reason:"Expansão da rede de UPAs — meta municipal",impact:"85k moradores com cobertura 24h",cost:"R$ 120M"},
      ],
      road:[
        {lat:-23.530,lng:-46.793,priority:1,reason:"Av. dos Autonomistas — gargalo de 8km no pico",impact:"-45% tempo médio de deslocamento",cost:"R$ 310M"},
        {lat:-23.534,lng:-46.785,priority:2,reason:"Conexão com BRT Osasco sem infraestrutura",impact:"180k usuários de transporte público",cost:"R$ 95M"},
      ],
      school:[
        {lat:-23.527,lng:-46.795,priority:1,reason:"Bairro Padroeira — 3k crianças sem escola",impact:"Escola técnica integrada ao polo industrial",cost:"R$ 32M"},
      ],
      drain:[
        {lat:-23.533,lng:-46.791,priority:1,reason:"Baixada do Tietê — risco crítico de enchente",impact:"-75% área inundável · 40k pessoas protegidas",cost:"R$ 450M"},
        {lat:-23.526,lng:-46.798,priority:2,reason:"Canal Chitão — capacidade insuficiente",impact:"Proteção adicional para 18k moradores",cost:"R$ 160M"},
      ]
    }
  },
  {
    name:"São Paulo", pop:"12.3M", idh:0.805, area:1521, score:61, region:"Grande SP",
    lat:-23.550, lng:-46.633, verde:12, flood:68, infra:72, saude:58, edu:65, dens:"8.1k/km²",
    strategic:{
      park:[
        {lat:-23.542,lng:-46.645,priority:1,reason:"Mooca — maior déficit verde per capita da cidade",impact:"+3% cobertura · 280k moradores",cost:"R$ 380M"},
        {lat:-23.558,lng:-46.620,priority:1,reason:"Vila Prudente — ilha de calor crítica +6°C",impact:"Redução temperatura urbana + saúde pública",cost:"R$ 240M"},
        {lat:-23.535,lng:-46.660,priority:2,reason:"Marginal Tietê — 12km sem área verde",impact:"Parque linear + contenção de enchentes",cost:"R$ 620M"},
        {lat:-23.565,lng:-46.640,priority:2,reason:"Santo André border — corredor ecológico",impact:"Conectividade com Parque do Estado",cost:"R$ 180M"},
      ],
      hospital:[
        {lat:-23.545,lng:-46.650,priority:1,reason:"Zona leste — 2.1M hab. com 1 hospital público",impact:"Redução tempo espera urgência: 6h → 1.5h",cost:"R$ 850M"},
        {lat:-23.555,lng:-46.615,priority:1,reason:"Itaim Paulista — UTI neonatal ausente",impact:"Mortalidade infantil estimada -28%",cost:"R$ 420M"},
        {lat:-23.540,lng:-46.655,priority:2,reason:"AMA sobrecarregada Tatuapé",impact:"65k atendimentos/mês reabsorvidos",cost:"R$ 185M"},
      ],
      road:[
        {lat:-23.548,lng:-46.630,priority:1,reason:"Radial Leste — colapso diário 4h engarrafamento",impact:"580k usuários · economia R$ 1.2B/ano",cost:"R$ 2.8B"},
        {lat:-23.558,lng:-46.645,priority:2,reason:"Ligação Expresso Tiradentes-BRT",impact:"380k passageiros/dia integrados",cost:"R$ 1.4B"},
      ],
      school:[
        {lat:-23.552,lng:-46.625,priority:1,reason:"Jardim Helena — 12k crianças sem vaga",impact:"Eliminação de déficit na subprefeitura",cost:"R$ 95M"},
        {lat:-23.544,lng:-46.648,priority:2,reason:"ETEC inexistente na zona leste profunda",impact:"Qualificação técnica 4.5k jovens/ano",cost:"R$ 68M"},
      ],
      drain:[
        {lat:-23.550,lng:-46.635,priority:1,reason:"Baixada do Glicério — alaga toda tempestade",impact:"20k moradores em área de risco eliminada",cost:"R$ 1.2B"},
        {lat:-23.538,lng:-46.650,priority:1,reason:"Córrego Mandaqui sem macro drenagem",impact:"-80% ocorrências · R$ 200M economia/evento",cost:"R$ 680M"},
        {lat:-23.562,lng:-46.628,priority:2,reason:"Piscinão insuficiente Aricanduva",impact:"Capacidade +40% no pico de chuvas",cost:"R$ 290M"},
      ]
    }
  },
  {
    name:"Guarulhos", pop:"1.4M", idh:0.763, area:319, score:54, region:"Grande SP",
    lat:-23.462, lng:-46.533, verde:8, flood:55, infra:61, saude:49, edu:55, dens:"4.4k/km²",
    strategic:{
      park:[
        {lat:-23.455,lng:-46.526,priority:1,reason:"Pimentas — expansão urbana sem verde planejado",impact:"+5% cobertura · corredor ecológico Cantareira",cost:"R$ 95M"},
        {lat:-23.468,lng:-46.540,priority:2,reason:"Entorno aeroporto — buffer verde obrigatório",impact:"Redução impacto acústico + verde",cost:"R$ 120M"},
      ],
      hospital:[
        {lat:-23.460,lng:-46.530,priority:1,reason:"Norte de Guarulhos — 350k hab. sem hospital",impact:"Cobertura hospitalar da região: 30% → 70%",cost:"R$ 480M"},
      ],
      road:[
        {lat:-23.464,lng:-46.535,priority:1,reason:"Acesso Aeroporto Cumbica — caos diário",impact:"3h → 45min de SP ao aeroporto no pico",cost:"R$ 980M"},
        {lat:-23.458,lng:-46.528,priority:2,reason:"Ligação norte sem pavimentação completa",impact:"180k moradores com acesso regular",cost:"R$ 210M"},
      ],
      school:[
        {lat:-23.462,lng:-46.532,priority:1,reason:"Boom demográfico — 8k crianças sem vaga",impact:"2 escolas integradas ao corredor de transporte",cost:"R$ 58M"},
      ],
      drain:[
        {lat:-23.465,lng:-46.538,priority:1,reason:"Baixada do Rio Baquirivu — risco histórico",impact:"-70% área de risco · 45k protegidos",cost:"R$ 520M"},
      ]
    }
  },
  {
    name:"São Bernardo", pop:"844K", idh:0.805, area:409, score:66, region:"Grande SP",
    lat:-23.694, lng:-46.565, verde:14, flood:48, infra:70, saude:63, edu:68, dens:"2.1k/km²",
    strategic:{
      park:[
        {lat:-23.688,lng:-46.558,priority:2,reason:"Área industrial em transição — verde potencial",impact:"+3% cobertura · polo de lazer sul",cost:"R$ 75M"},
        {lat:-23.700,lng:-46.572,priority:2,reason:"Margem represa — proteção manancial",impact:"Zona buffer + educação ambiental",cost:"R$ 45M"},
      ],
      hospital:[
        {lat:-23.691,lng:-46.562,priority:2,reason:"Expansão sul sem equip. de saúde especializado",impact:"Centro de especialidades atende 120k/ano",cost:"R$ 220M"},
      ],
      road:[
        {lat:-23.695,lng:-46.568,priority:1,reason:"Via Anchieta — gargalo diário crítico",impact:"Alça de acesso reduz 40% tempo de deslocamento",cost:"R$ 380M"},
      ],
      school:[
        {lat:-23.693,lng:-46.560,priority:2,reason:"Polo universitário isolado — mobilidade escolar",impact:"Integração transporte + 3k alunos/dia",cost:"R$ 28M"},
      ],
      drain:[
        {lat:-23.697,lng:-46.565,priority:2,reason:"Expansão urbana sobre área de várzea",impact:"Proteção preventiva para novos bairros",cost:"R$ 280M"},
      ]
    }
  },
  {
    name:"Campinas", pop:"1.2M", idh:0.805, area:795, score:69, region:"Campinas",
    lat:-22.905, lng:-47.062, verde:18, flood:40, infra:78, saude:72, edu:74, dens:"1.5k/km²",
    strategic:{
      park:[
        {lat:-22.898,lng:-47.055,priority:2,reason:"Expansão norte — crescimento sem planejamento verde",impact:"Parque tecnológico integrado à UNICAMP",cost:"R$ 110M"},
        {lat:-22.912,lng:-47.070,priority:2,reason:"Corredor ecológico fragmentado",impact:"Reconexão mata atlântica urbana",cost:"R$ 68M"},
      ],
      hospital:[
        {lat:-22.902,lng:-47.058,priority:2,reason:"Campinas sul — especialidades oncológicas ausentes",impact:"Centro de referência estadual",cost:"R$ 650M"},
      ],
      road:[
        {lat:-22.907,lng:-47.064,priority:2,reason:"Anel viário incompleto — trecho norte",impact:"Descongestionamento do centro histórico",cost:"R$ 480M"},
      ],
      school:[
        {lat:-22.904,lng:-47.060,priority:3,reason:"Ensino técnico em tecnologia — demanda crescente",impact:"Hub de inovação + 2k vagas técnicas",cost:"R$ 85M"},
      ],
      drain:[
        {lat:-22.909,lng:-47.067,priority:2,reason:"Baixada Anhangabaú — ponto de atenção",impact:"Proteção para 30k moradores",cost:"R$ 190M"},
      ]
    }
  },
  {
    name:"Sorocaba", pop:"694K", idh:0.798, area:449, score:70, region:"Sorocaba",
    lat:-23.501, lng:-47.458, verde:20, flood:38, infra:73, saude:67, edu:72, dens:"1.5k/km²",
    strategic:{
      park:[
        {lat:-23.494,lng:-47.452,priority:3,reason:"Zona de expansão — manutenção de cobertura",impact:"Meta 25% área verde mantida",cost:"R$ 55M"},
      ],
      hospital:[
        {lat:-23.498,lng:-47.455,priority:2,reason:"Sul de Sorocaba — crescimento demográfico acelerado",impact:"Hospital regional atendendo 3 municípios",cost:"R$ 420M"},
      ],
      road:[
        {lat:-23.503,lng:-47.460,priority:2,reason:"Ligação com Votorantim congestionada",impact:"Via expressa regional -30min deslocamento",cost:"R$ 290M"},
      ],
      school:[
        {lat:-23.500,lng:-47.456,priority:3,reason:"FATEC insuficiente para demanda industrial",impact:"Expansão tecnológica +1.5k vagas",cost:"R$ 45M"},
      ],
      drain:[
        {lat:-23.505,lng:-47.462,priority:2,reason:"Rio Sorocaba — trechos de risco",impact:"Parque linear + contenção de cheias",cost:"R$ 210M"},
      ]
    }
  },
  {
    name:"Ribeirão Preto", pop:"718K", idh:0.800, area:650, score:73, region:"Ribeirão Preto",
    lat:-21.177, lng:-47.810, verde:22, flood:32, infra:76, saude:78, edu:75, dens:"1.1k/km²",
    strategic:{
      park:[
        {lat:-21.170,lng:-47.803,priority:3,reason:"Expansão norte-agrícola — transição urbana",impact:"Parque de borda urbana + biodiversidade",cost:"R$ 65M"},
      ],
      hospital:[
        {lat:-21.174,lng:-47.807,priority:3,reason:"Reforço da referência regional de saúde",impact:"Centro de alta complexidade -Triângulo Mineiro",cost:"R$ 580M"},
      ],
      road:[
        {lat:-21.180,lng:-47.814,priority:2,reason:"Acesso ao polo agroindustrial — gargalo logístico",impact:"Escoamento de produção +35% eficiência",cost:"R$ 320M"},
      ],
      school:[
        {lat:-21.176,lng:-47.809,priority:3,reason:"Hub educacional de agro-tecnologia",impact:"Referência estadual em inovação agrícola",cost:"R$ 95M"},
      ],
      drain:[
        {lat:-21.182,lng:-47.816,priority:2,reason:"Ribeirão Preto creek — expansão urbana em risco",impact:"Proteção preventiva 20k moradores",cost:"R$ 140M"},
      ]
    }
  },
  {
    name:"S.J. dos Campos", pop:"729K", idh:0.807, area:1099, score:75, region:"Vale do Paraíba",
    lat:-23.178, lng:-45.884, verde:25, flood:28, infra:80, saude:74, edu:77, dens:"663/km²",
    strategic:{
      park:[
        {lat:-23.171,lng:-45.877,priority:3,reason:"Corredor ecológico Mantiqueira — preservação",impact:"Conectividade mata atlântica + turismo",cost:"R$ 80M"},
      ],
      hospital:[
        {lat:-23.175,lng:-45.881,priority:3,reason:"Hub aeroespacial — saúde ocupacional especializada",impact:"Centro de referência para indústria de defesa",cost:"R$ 380M"},
      ],
      road:[
        {lat:-23.180,lng:-45.887,priority:2,reason:"Acesso ao polo industrial Embraer — congestionamento",impact:"Via expressa + mobilidade multimodal",cost:"R$ 450M"},
      ],
      school:[
        {lat:-23.177,lng:-45.883,priority:3,reason:"Demanda por engenharia aeroespacial",impact:"ETEC aeroespacial — primeira do Brasil",cost:"R$ 120M"},
      ],
      drain:[
        {lat:-23.183,lng:-45.890,priority:3,reason:"Preventivo — crescimento urbano ordenado",impact:"Drenagem inteligente bairros novos",cost:"R$ 95M"},
      ]
    }
  },
  {
    name:"Santos", pop:"433K", idh:0.840, area:280, score:78, region:"Baixada Santista",
    lat:-23.960, lng:-46.333, verde:28, flood:52, infra:82, saude:80, edu:79, dens:"1.5k/km²",
    strategic:{
      park:[
        {lat:-23.953,lng:-46.326,priority:3,reason:"Restinga — proteção costeira biodiversidade",impact:"Ecossistema litorâneo preservado",cost:"R$ 55M"},
      ],
      hospital:[
        {lat:-23.957,lng:-46.330,priority:3,reason:"Turismo médico — referência litoral sul",impact:"Oncologia e cirurgia robótica regional",cost:"R$ 680M"},
      ],
      road:[
        {lat:-23.962,lng:-46.336,priority:2,reason:"Acesso ao porto — gargalo logístico nacional",impact:"Escoamento portuário +20% capacidade",cost:"R$ 850M"},
      ],
      school:[
        {lat:-23.958,lng:-46.332,priority:3,reason:"Hub marítimo e portuário — qualificação técnica",impact:"Formação especializada para porto",cost:"R$ 75M"},
      ],
      drain:[
        {lat:-23.964,lng:-46.338,priority:2,reason:"Elevação do nível do mar — risco crescente",impact:"Diques e sistemas de proteção costeira",cost:"R$ 420M"},
      ]
    }
  },
  {
    name:"Mauá", pop:"468K", idh:0.766, area:62, score:52, region:"Grande SP",
    lat:-23.668, lng:-46.462, verde:6, flood:64, infra:58, saude:48, edu:54, dens:"7.5k/km²",
    strategic:{
      park:[
        {lat:-23.661,lng:-46.455,priority:1,reason:"Parque central ausente — 200k hab. sem área verde",impact:"+5% cobertura · -10°C ilha de calor",cost:"R$ 48M"},
        {lat:-23.674,lng:-46.468,priority:2,reason:"Zona sul — bairros sem espaço de lazer",impact:"85k moradores beneficiados",cost:"R$ 32M"},
      ],
      hospital:[
        {lat:-23.665,lng:-46.459,priority:1,reason:"Único hospital superlotado — 3x capacidade",impact:"Segundo hospital municipal -70% superlotação",cost:"R$ 320M"},
      ],
      road:[
        {lat:-23.670,lng:-46.464,priority:1,reason:"Via expressa ABC — Mauá fora do anel",impact:"Integração regional + escoamento industrial",cost:"R$ 260M"},
      ],
      school:[
        {lat:-23.666,lng:-46.461,priority:1,reason:"Déficit de 5k vagas na rede municipal",impact:"3 escolas eliminam lista de espera",cost:"R$ 48M"},
      ],
      drain:[
        {lat:-23.672,lng:-46.466,priority:1,reason:"Baixada Rio Tamanduateí — enchentes frequentes",impact:"-80% ocorrências · 30k protegidos",cost:"R$ 380M"},
      ]
    }
  },
  {
    name:"Piracicaba", pop:"406K", idh:0.785, area:1378, score:68, region:"Piracicaba",
    lat:-22.724, lng:-47.649, verde:19, flood:35, infra:71, saude:66, edu:70, dens:"295/km²",
    strategic:{
      park:[
        {lat:-22.717,lng:-47.642,priority:3,reason:"Orla do Rio Piracicaba — potencial turístico",impact:"Parque fluvial + turismo + proteção",cost:"R$ 42M"},
      ],
      hospital:[
        {lat:-22.721,lng:-47.646,priority:2,reason:"Interior paulista — referência regional insuficiente",impact:"Centro de especialidades para 15 municípios",cost:"R$ 380M"},
      ],
      road:[
        {lat:-22.726,lng:-47.652,priority:2,reason:"Acesso ao polo canavieiro — logística agrícola",impact:"Escoamento produção +25%",cost:"R$ 180M"},
      ],
      school:[
        {lat:-22.723,lng:-47.648,priority:3,reason:"Ensino técnico agroindustrial — ESALQ parceria",impact:"Hub agro-tecnológico regional",cost:"R$ 65M"},
      ],
      drain:[
        {lat:-22.728,lng:-47.655,priority:2,reason:"Cheia histórica Rio Piracicaba",impact:"Proteção preventiva área central",cost:"R$ 165M"},
      ]
    }
  },
  {
    name:"Bauru", pop:"374K", idh:0.801, area:667, score:72, region:"Bauru",
    lat:-22.314, lng:-49.062, verde:21, flood:30, infra:75, saude:71, edu:73, dens:"561/km²",
    strategic:{
      park:[
        {lat:-22.307,lng:-49.055,priority:3,reason:"Expansão leste — manutenção meta 25%",impact:"Corredor ecológico cerrado",cost:"R$ 35M"},
      ],
      hospital:[
        {lat:-22.311,lng:-49.059,priority:3,reason:"Hub regional centro-oeste paulista",impact:"Referência para 30 municípios",cost:"R$ 420M"},
      ],
      road:[
        {lat:-22.316,lng:-49.065,priority:2,reason:"Contorno viário incompleto",impact:"Desafogamento centro histórico",cost:"R$ 280M"},
      ],
      school:[
        {lat:-22.313,lng:-49.061,priority:3,reason:"Universidades — expansão pós-graduação",impact:"Polo científico regional",cost:"R$ 95M"},
      ],
      drain:[
        {lat:-22.318,lng:-49.068,priority:3,reason:"Preventivo climático — tendência de chuvas",impact:"Infraestrutura resiliente 2030",cost:"R$ 120M"},
      ]
    }
  },
  {
    name:"Santo André", pop:"720K", idh:0.815, area:175, score:71, region:"Grande SP",
    lat:-23.664, lng:-46.534, verde:16, flood:44, infra:74, saude:68, edu:73, dens:"4.1k/km²",
    strategic:{
      park:[
        {lat:-23.657,lng:-46.527,priority:2,reason:"Mauá border — corredor verde do ABC",impact:"Integração parque regional +verde",cost:"R$ 62M"},
      ],
      hospital:[
        {lat:-23.661,lng:-46.531,priority:2,reason:"Especialidades oncológicas — fila 6 meses",impact:"Centro oncológico reduz fila 70%",cost:"R$ 480M"},
      ],
      road:[
        {lat:-23.665,lng:-46.536,priority:1,reason:"Av. Industrial — gargalo do ABC",impact:"Via expressa integra 3 municípios",cost:"R$ 340M"},
      ],
      school:[
        {lat:-23.662,lng:-46.532,priority:3,reason:"Polo industrial exige mais técnicos",impact:"ETEC industrial ampliada +800 vagas",cost:"R$ 38M"},
      ],
      drain:[
        {lat:-23.667,lng:-46.538,priority:2,reason:"Valas em bairros periféricos",impact:"Proteção para 22k moradores",cost:"R$ 195M"},
      ]
    }
  },
];

// ══════════════════════════════════════════════════════════
// TOOL CONFIG
// ══════════════════════════════════════════════════════════
const TOOLS = {
  park:    {color:'#34d399', label:'Parque',   icon:'🌳'},
  hospital:{color:'#f87171', label:'Saúde',    icon:'🏥'},
  road:    {color:'#fbbf24', label:'Estrada',  icon:'🛣️'},
  school:  {color:'#a78bfa', label:'Escola',   icon:'🏫'},
  drain:   {color:'#38bdf8', label:'Drenagem', icon:'💧'},
};

let map, selCity=null, stratLayers=[], activeStratTool=null, cityMarkers=[];

// ══════════════════════════════════════════════════════════
// MAP INIT
// ══════════════════════════════════════════════════════════
function initMap(){
  map = L.map('map',{zoomControl:false,attributionControl:false}).setView([-22.5,-48.5],7);
  L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png',{maxZoom:18}).addTo(map);
  L.control.zoom({position:'bottomright'}).addTo(map);
  renderCityMarkers();
  document.addEventListener('mousemove',e=>{
    const t=document.getElementById('htip');
    if(t.style.display==='block'){t.style.left=(e.clientX+14)+'px';t.style.top=(e.clientY-10)+'px';}
  });
}

// ── LAYER CONFIG ──
const LAYERS = {
  risco: {
    label: 'RISCO DE ENCHENTES',
    getVal: c => c.flood,
    getColor: v => v>60?'#f87171': v>40?'#fbbf24':'#34d399',
    getRadius: v => v>60?13: v>40?11:9,
    getTip: (c,v) => `ENCHENTE: ${v}% · ${v>60?'CRÍTICO':v>40?'MODERADO':'CONTROLADO'}`,
  },
  verde: {
    label: 'COBERTURA VEGETAL',
    getVal: c => c.verde,
    getColor: v => v<8?'#f87171': v<15?'#fbbf24':'#34d399',
    getRadius: v => v<8?13: v<15?11:9,
    getTip: (c,v) => `ÁREA VERDE: ${v}% · ${v<8?'CRÍTICO':v<15?'ABAIXO OMS':'ADEQUADO'}`,
  },
  infra: {
    label: 'INFRAESTRUTURA',
    getVal: c => c.infra,
    getColor: v => v<60?'#f87171': v<75?'#fbbf24':'#34d399',
    getRadius: v => v<60?13: v<75?11:9,
    getTip: (c,v) => `INFRAESTRUTURA: ${v}% · ${v<60?'CRÍTICA':v<75?'MODERADA':'SÓLIDA'}`,
  },
  clima: {
    label: 'VULNERABILIDADE CLIMÁTICA',
    getVal: c => Math.round((c.flood*0.6) + ((12-Math.min(c.verde,12))/12*100*0.4)),
    getColor: v => v>65?'#f87171': v>45?'#fbbf24':'#34d399',
    getRadius: v => v>65?13: v>45?11:9,
    getTip: (c,v) => `CLIMA: ${v}% vulnerabilidade · ${v>65?'ALTO RISCO':v>45?'ATENÇÃO':'RESILIENTE'}`,
  },
};

let activeLayer = 'risco';

function getLayerKey(btn){
  const txt = btn.textContent.trim();
  if(txt.includes('VERDE')) return 'verde';
  if(txt.includes('INFRA')) return 'infra';
  if(txt.includes('CLIMA')) return 'clima';
  return 'risco';
}

function renderCityMarkers(){
  cityMarkers.forEach(m=>m.remove()); cityMarkers=[];
  const layer = LAYERS[activeLayer];
  CITIES_BASE.forEach(c=>{
    const val = layer.getVal(c);
    const col = layer.getColor(val);
    const r   = layer.getRadius(val);
    const tip = layer.getTip(c, val);
    const m=L.circleMarker([c.lat,c.lng],{
      radius:r, fillColor:col,
      color: selCity?.name===c.name ? '#fff' : 'rgba(0,0,0,0.4)',
      weight: selCity?.name===c.name ? 2 : 1,
      fillOpacity:0.88
    }).addTo(map);
    m.on('click',()=>chooseCity(c.name));
    m.on('mouseover',()=>{
      document.getElementById('htip').style.display='block';
      document.getElementById('hn').textContent=c.name;
      document.getElementById('hp').textContent=tip+' · '+c.pop;
    });
    m.on('mouseout',()=>{ document.getElementById('htip').style.display='none'; });
    cityMarkers.push(m);
  });
  // update layer badge on map
  updateLayerBadge();
}

function updateLayerBadge(){
  let badge = document.getElementById('layer-badge');
  if(!badge){
    badge = document.createElement('div');
    badge.id = 'layer-badge';
    badge.style.cssText = `position:absolute;bottom:68px;left:12px;z-index:400;
      padding:5px 12px;border-radius:4px;font-family:var(--mono);font-size:10px;
      font-weight:700;letter-spacing:2px;background:rgba(6,13,26,0.9);
      border:1px solid var(--border2);color:var(--cyan);`;
    document.getElementById('map-wrap').appendChild(badge);
  }
  const layer = LAYERS[activeLayer];
  const colors = {risco:'#f87171', verde:'#34d399', infra:'#fbbf24', clima:'#a78bfa'};
  badge.style.borderColor = colors[activeLayer];
  badge.style.color = colors[activeLayer];
  badge.textContent = '◈ ' + layer.label;
}

function setLayer(btn){
  document.querySelectorAll('.lbtn').forEach(b=>b.classList.remove('active'));
  btn.classList.add('active');
  activeLayer = getLayerKey(btn);
  renderCityMarkers();
  // animate markers: brief flash
  cityMarkers.forEach((m,i)=>{
    setTimeout(()=>{
      const orig = m.options.fillOpacity;
      m.setStyle({fillOpacity:0.2});
      setTimeout(()=>m.setStyle({fillOpacity:orig}),200);
    }, i*20);
  });
}

// ══════════════════════════════════════════════════════════
// STRATEGIC POINTS
// ══════════════════════════════════════════════════════════
function showStrategic(tool, btn){
  if(!selCity){ showGameToast(); return; }

  // toggle off
  if(activeStratTool===tool){
    clearStrategic(); return;
  }

  clearStrategic(false);
  activeStratTool=tool;

  // update buttons
  document.querySelectorAll('.stbtn').forEach(b=>{ b.classList.remove('sel','sel-park','sel-hospital','sel-road','sel-school','sel-drain'); });
  btn.classList.add('sel','sel-'+tool);

  const t=TOOLS[tool];
  const points=selCity.strategic[tool]||[];
  if(!points.length){ showToast('Nenhum ponto estratégico para esse tipo nesse município.'); return; }

  // mode badge
  const badge=document.getElementById('mode-badge');
  badge.textContent=t.icon+' MODO: '+t.label.toUpperCase()+' — '+points.length+' PONTOS ENCONTRADOS';
  badge.style.display='block';
  badge.style.background='rgba(10,14,26,0.92)';
  badge.style.borderColor=t.color;
  badge.style.color=t.color;

  // show legend
  document.getElementById('legend').style.display='block';

  // place markers
  points.forEach((pt,i)=>{
    setTimeout(()=>{
      const ll=L.latLng(pt.lat,pt.lng);
      const prioCol=pt.priority===1?'#f87171':pt.priority===2?'#fbbf24':t.color;

      const icon=L.divIcon({
        className:'',
        iconSize:[40,40],
        iconAnchor:[20,20],
        html:`
          <div class="strat-marker" style="width:40px;height:40px;animation-delay:${i*0.12}s">
            <div class="strat-ring"  style="border-color:${t.color};width:40px;height:40px;animation-duration:${1.6+i*0.1}s"></div>
            <div class="strat-ring2" style="border-color:${t.color};width:40px;height:40px;animation-duration:${2+i*0.1}s"></div>
            <div class="strat-core" style="width:28px;height:28px;border-color:${t.color}">
              <span style="font-size:13px">${t.icon}</span>
              <div class="strat-prio" style="background:${prioCol}">${pt.priority}</div>
            </div>
            <div class="strat-tooltip" style="border-color:${t.color}">
              <div class="tt-title" style="color:${t.color}">${t.icon} ${t.label} — Prioridade ${pt.priority}</div>
              <div class="tt-reason">${pt.reason}</div>
              <div class="tt-impact" style="color:${t.color}">↑ ${pt.impact}<br>💰 ${pt.cost}</div>
            </div>
          </div>`
      });

      const m=L.marker(ll,{icon,zIndexOffset:1000}).addTo(map);
      stratLayers.push(m);

      // click opens AI chat
      m.on('click',()=>{
        U.loadCity(selCity);
        document.getElementById('h-pts').textContent=stratLayers.length;
        // trigger relevant menu node
      });
    }, i*150);
  });

  // fly to city with good zoom to see all points
  setTimeout(()=>{
    map.flyTo([selCity.lat,selCity.lng],12,{duration:1.2});
  },100);

  document.getElementById('h-pts').textContent=points.length; const _hp=document.getElementById('hud-pts'); if(_hp)_hp.textContent=points.length;

  // AI comment
  U.commentStrategic(tool, points.length);
}

function clearStrategic(resetBtn=true){
  stratLayers.forEach(m=>m.remove()); stratLayers=[];
  activeStratTool=null;
  document.getElementById('mode-badge').style.display='none';
  document.getElementById('legend').style.display='none';
  document.getElementById('h-pts').textContent=0; const _hp2=document.getElementById('hud-pts'); if(_hp2)_hp2.textContent=0;
  if(resetBtn) document.querySelectorAll('.stbtn').forEach(b=>b.classList.remove('sel','sel-park','sel-hospital','sel-road','sel-school','sel-drain'));
}

function showToast(msg){
  const t=document.createElement('div');
  t.style.cssText='position:fixed;bottom:80px;left:50%;transform:translateX(-50%);background:var(--bg2);border:1px solid var(--border2);padding:10px 20px;border-radius:6px;font-size:13px;color:var(--muted);z-index:9999;font-family:var(--mono)';
  t.textContent=msg; document.body.appendChild(t);
  setTimeout(()=>t.remove(),2500);
}

// ══════════════════════════════════════════════════════════
// CITY SELECTION
// ══════════════════════════════════════════════════════════
function chooseCity(name){
  selCity=CITIES_BASE.find(c=>c.name===name); if(!selCity)return;
  clearStrategic();
  document.querySelectorAll('.city-item').forEach(i=>i.classList.remove('active'));
  document.querySelector(`[data-city="${name}"]`)?.classList.add('active');
  map.flyTo([selCity.lat,selCity.lng],12,{duration:1.1});
  document.getElementById('chat-sub').textContent=`Analisando: ${selCity.name} · Score ${selCity.score}`; const _hs=document.getElementById('hud-score'); if(_hs)_hs.textContent=selCity.score;
  renderCityMarkers(); // re-render so selected city gets white border
  U.loadCity(selCity);
}
window.chooseCity=chooseCity; window.showStrategic=showStrategic; window.clearStrategic=clearStrategic; window.setLayer=setLayer;

// ══════════════════════════════════════════════════════════
// SIDEBAR
// ══════════════════════════════════════════════════════════
function renderSidebar(f=''){
  const list=[...CITIES_BASE].filter(c=>c.name.toLowerCase().includes(f.toLowerCase())).sort((a,b)=>a.score-b.score);
  document.getElementById('city-list').innerHTML=list.map(c=>`
    <div class="city-item ${selCity?.name===c.name?'active':''}" data-city="${c.name}" onclick="chooseCity('${c.name}')">
      <span class="city-name">${c.name}</span>
      <span class="cscore ${c.score>=70?'sh':c.score>=55?'sm':'sl'}">${c.score}</span>
    </div>`).join('');
}
document.getElementById('sb-search').addEventListener('input',e=>renderSidebar(e.target.value));

// ══════════════════════════════════════════════════════════
// RESIZE DIVIDER
// ══════════════════════════════════════════════════════════
(()=>{
  const div=document.getElementById('divider'),chat=document.getElementById('chat-wrap'),center=document.getElementById('center');
  let drag=false,sy=0,sh=0;
  div.addEventListener('mousedown',e=>{drag=true;sy=e.clientY;sh=chat.offsetHeight;e.preventDefault();});
  document.addEventListener('mousemove',e=>{if(!drag)return;const d=sy-e.clientY;chat.style.height=Math.min(Math.max(sh+d,120),center.offsetHeight-150)+'px';});
  document.addEventListener('mouseup',()=>drag=false);
})();

// ══════════════════════════════════════════════════════════
// ÁRVORE IA (compacta, com commentStrategic)
// ══════════════════════════════════════════════════════════
function buildTree(city){
  const sc=city.score, scC=sc>=70?'var(--green)':sc>=55?'var(--amber)':'var(--red)', scL=sc>=70?'BOM':sc>=55?'MÉDIO':'CRÍTICO';
  const bo=()=>`<div class="opts"><button class="ob" onclick="U.back()">← Voltar</button><button class="ob" onclick="U.main()">⌂ Menu</button></div>`;
  const peers=CITIES_BASE.filter(c=>c.region===city.region&&c.name!==city.name);
  const avgP=peers.length?Math.round(peers.reduce((a,c)=>a+c.score,0)/peers.length):city.score;

  function riskBars(){
    return [
      {l:'Enchentes',v:city.flood,c:city.flood>60?'var(--red)':city.flood>40?'var(--amber)':'var(--green)'},
      {l:'Infraestrutura',v:city.infra,c:city.infra<60?'var(--red)':city.infra<75?'var(--amber)':'var(--green)'},
      {l:'Saúde',v:city.saude,c:city.saude<55?'var(--red)':city.saude<70?'var(--amber)':'var(--green)'},
      {l:'Educação',v:city.edu,c:'var(--cyan2)'},
      {l:'Área Verde',v:city.verde,c:city.verde<8?'var(--red)':city.verde<15?'var(--amber)':'var(--green)'},
    ].map(r=>`<div class="ri"><div class="rt"><span>${r.l}</span><span style="color:${r.c};font-family:var(--mono)">${r.v}%</span></div><div class="rb"><div class="rf" style="width:${r.v}%;background:${r.c}"></div></div></div>`).join('');
  }

  function recItems(tier){
    const all=[];
    if(city.flood>60)  all.push({p:1,n:'Sistema de drenagem e contenção',tag:'CRÍTICO',tc:'tred',cost:`R$ ${Math.round(city.flood*5)}M`,time:'20–30m'});
    if(city.verde<10)  all.push({p:1,n:'Parques lineares e arborização',tag:'CRÍTICO',tc:'tred',cost:`R$ ${Math.round((12-city.verde)*9)}M`,time:'12m'});
    if(city.saude<55)  all.push({p:2,n:'Novas unidades de saúde',tag:'URGENTE',tc:'tamb',cost:`R$ ${Math.round((65-city.saude)*4)}M`,time:'36m'});
    if(city.infra<65)  all.push({p:2,n:'Ampliação da malha viária',tag:'URGENTE',tc:'tamb',cost:`R$ ${Math.round((70-city.infra)*6)}M`,time:'24m'});
    if(city.edu<60)    all.push({p:2,n:'Construção de escolas municipais',tag:'URGENTE',tc:'tamb',cost:`R$ ${Math.round((65-city.edu)*3)}M`,time:'18m'});
    all.push({p:3,n:'Monitoramento satelital contínuo',tag:'ESTRATÉGICO',tc:'tcyn',cost:'R$ 30M',time:'12m'});
    const f=tier==='all'?all:all.filter(r=>r.p===parseInt(tier));
    return f.length?f.map(r=>`<div class="recitem rp${r.p}"><div class="rct"><span class="rcn">${r.n}</span><span class="rtag ${r.tc}">${r.tag}</span></div><div class="rcm">${r.cost} · ${r.time}</div></div>`).join(''):`<div style="color:var(--muted);font-size:12px">Nenhum item crítico nessa faixa ✓</div>`;
  }

  return {
    greeting:`Município carregado. O que quer analisar sobre <strong style="color:var(--cyan)">${city.name}</strong>? Use os botões abaixo para ver pontos estratégicos no mapa.`,
    main:{label:'Menu',items:[
      {id:'1',icon:'📊',label:'Diagnóstico geral'},
      {id:'2',icon:'⚠️',label:'Análise de riscos'},
      {id:'3',icon:'🏗️',label:'Recomendações prioritárias'},
      {id:'4',icon:'🛰️',label:'Dados de satélite'},
      {id:'5',icon:'📈',label:'Indicadores socioeconômicos'},
      {id:'6',icon:'🌍',label:'Comparativo regional'},
      {id:'7',icon:'🔮',label:'Projeções futuras'},
    ]},
    '1':{type:'custom',render:()=>`<div class="sbadge" style="background:${sc>=70?'rgba(52,211,153,0.1)':sc>=55?'rgba(251,191,36,0.1)':'rgba(248,113,113,0.1)'};border:1px solid ${scC};color:${scC}">◉ ÍNDICE UTOPIA: ${sc}/100 — ${scL}</div><div style="font-size:12px;color:var(--muted);margin-bottom:8px">Diagnóstico de <strong style="color:var(--text)">${city.name}</strong> · IBGE 2022 + NASA/Copernicus</div><div class="dgrid"><div class="dc"><div class="dv" style="color:var(--cyan)">${city.pop}</div><div class="dl">POPULAÇÃO</div></div><div class="dc"><div class="dv" style="color:var(--cyan)">${city.idh}</div><div class="dl">IDH</div></div><div class="dc"><div class="dv" style="color:${city.verde<10?'var(--red)':city.verde<20?'var(--amber)':'var(--green)'}">${city.verde}%</div><div class="dl">ÁREA VERDE</div></div><div class="dc"><div class="dv">${city.dens}</div><div class="dl">DENSIDADE</div></div></div>${bo()}`},
    '2':{type:'submenu',label:'Análise de Riscos',items:[
      {id:'2.1',label:'Risco de enchentes'},
      {id:'2.2',label:'Déficit de infraestrutura'},
      {id:'2.3',label:'Vulnerabilidade em saúde'},
      {id:'2.4',label:'Déficit educacional'},
      {id:'2.5',label:'Cobertura vegetal'},
      {id:'2.6',label:'Visão consolidada'},
    ]},
    '2.1':{type:'text',title:'Risco de Enchentes',text:city.flood>70?`<strong style="color:var(--red)">⚠ Risco CRÍTICO (${city.flood}%)</strong><br><br>Sentinel-1 confirma alta vulnerabilidade hídrica. Custo médio por evento: R$ ${Math.round(city.flood*2.3)}M.`:city.flood>50?`<strong style="color:var(--amber)">⚡ Risco MODERADO (${city.flood}%)</strong><br><br>Microbacias urbanas requerem monitoramento preventivo via NASA FIRMS.`:`<strong style="color:var(--green)">✓ Risco CONTROLADO (${city.flood}%)</strong><br><br>Boa drenagem relativa. Manutenção preventiva é suficiente.`},
    '2.2':{type:'text',title:'Infraestrutura',text:city.infra<60?`<strong style="color:var(--red)">⚠ CRÍTICA (${city.infra}%)</strong><br><br>Gaps severos em mobilidade urbana. Custo de adequação: R$ ${Math.round((80-city.infra)*15)}M.`:city.infra<75?`<strong style="color:var(--amber)">⚡ MODERADA (${city.infra}%)</strong><br><br>Gargalos em regiões periféricas.`:`<strong style="color:var(--green)">✓ SÓLIDA (${city.infra}%)</strong><br><br>Acima da média estadual.`},
    '2.3':{type:'text',title:'Saúde Pública',text:city.saude<55?`<strong style="color:var(--red)">⚠ CRÍTICA (${city.saude}%)</strong><br><br>Abaixo do mínimo OMS. Necessário: ${Math.round((65-city.saude)/12)+1} novas unidades.`:city.saude<70?`<strong style="color:var(--amber)">⚡ MODERADA (${city.saude}%)</strong><br><br>Déficit em especialidades.`:`<strong style="color:var(--green)">✓ SATISFATÓRIA (${city.saude}%)</strong><br><br>Boa cobertura.`},
    '2.4':{type:'text',title:'Educação',text:city.edu<55?`<strong style="color:var(--red)">⚠ CRÍTICA (${city.edu}%)</strong><br><br>IDEB abaixo da média. Déficit de ${Math.round((65-city.edu)*0.8)} unidades.`:city.edu<70?`<strong style="color:var(--amber)">⚡ MODERADA (${city.edu}%)</strong><br><br>Gaps no ensino técnico.`:`<strong style="color:var(--green)">✓ SÓLIDA (${city.edu}%)</strong><br><br>IDEB acima da média.`},
    '2.5':{type:'text',title:'Cobertura Vegetal',text:city.verde<8?`<strong style="color:var(--red)">⚠ CRÍTICA (${city.verde}%)</strong><br><br>Sentinel-2 confirma ${city.verde}% — muito abaixo dos 12% OMS. Ilha de calor +4°C. Meta: +${12-city.verde}% · R$ ${Math.round((12-city.verde)*9)}M.`:city.verde<15?`<strong style="color:var(--amber)">⚡ ABAIXO DO IDEAL (${city.verde}%)</strong><br><br>Parques lineares em córregos = maior impacto.`:`<strong style="color:var(--green)">✓ ADEQUADA (${city.verde}%)</strong><br><br>Atende recomendação OMS.`},
    '2.6':{type:'custom',render:()=>`<div style="font-size:11px;color:var(--muted);margin-bottom:8px">Consolidado IBGE + Copernicus/NASA · ${city.name}</div>${riskBars()}${bo()}`},
    '3':{type:'submenu',label:'Recomendações',items:[
      {id:'3.1',label:'Prioridade 1 — Urgente'},
      {id:'3.2',label:'Prioridade 2 — Médio prazo'},
      {id:'3.3',label:'Prioridade 3 — Planejamento'},
      {id:'3.4',label:'Ranking completo'},
    ]},
    '3.1':{type:'custom',render:()=>recItems('1')+bo()},
    '3.2':{type:'custom',render:()=>recItems('2')+bo()},
    '3.3':{type:'custom',render:()=>recItems('3')+bo()},
    '3.4':{type:'custom',render:()=>recItems('all')+bo()},
    '4':{type:'submenu',label:'Dados de Satélite',items:[
      {id:'4.1',label:'NASA FIRMS — focos de calor'},
      {id:'4.2',label:'Sentinel-1 — detecção enchentes'},
      {id:'4.3',label:'Sentinel-2 — NDVI / cobertura verde'},
      {id:'4.4',label:'International Charter — desastres'},
    ]},
    '4.1':{type:'text',title:'NASA FIRMS',text:`<strong style="color:var(--cyan)">FIRMS</strong> fornece focos de calor via MODIS/VIIRS a cada 3h. Para ${city.name}: ${city.verde<10?'<strong style="color:var(--red)">alta vulnerabilidade</strong> vegetal':'<strong style="color:var(--green)">baixo índice</strong> de focos'}.<br><br><strong>API:</strong> firms.modaps.eosdis.nasa.gov · Gratuita`},
    '4.2':{type:'text',title:'Sentinel-1',text:`Radar SAR detecta enchentes <strong>mesmo sob nuvens</strong>. Resolução 10m. Para ${city.name} (flood ${city.flood}%): rastreia alterações de superfície d'água em tempo real.<br><br><strong>Fonte:</strong> Copernicus EMS · ESA · Gratuito`},
    '4.3':{type:'text',title:'Sentinel-2 / NDVI',text:`NDVI mede vegetação por pixel de 10m². ${city.name} tem NDVI ${(city.verde*0.012).toFixed(2)} — ${city.verde<10?'<strong style="color:var(--red)">abaixo do limiar crítico</strong>':'dentro da faixa aceitável'}.<br><br><strong>API:</strong> Copernicus Data Space · Tier gratuito`},
    '4.4':{type:'text',title:'International Charter',text:`Mobiliza ESA, NASA, JAXA após catástrofes. A Utopia integra o feed público para ativar o <strong>modo emergência</strong> em ${city.name} automaticamente.<br><br><strong>Portal:</strong> disasterscharter.org · Público`},
    '5':{type:'submenu',label:'Socioeconômico',items:[
      {id:'5.1',label:'IDH e desenvolvimento humano'},
      {id:'5.2',label:'Densidade e pressão urbana'},
      {id:'5.3',label:'Vulnerabilidade social'},
    ]},
    '5.1':{type:'text',title:'IDH',text:`<strong style="color:var(--cyan)">IDH ${city.name}: ${city.idh}</strong><br><br>${city.idh>=0.80?'IDH alto — acima da média nacional (0.765).':city.idh>=0.75?'IDH médio-alto — espaço para melhoria.':'IDH médio — abaixo da média estadual.'}<br><br><strong>Fonte:</strong> IBGE Censo 2022`},
    '5.2':{type:'text',title:'Densidade',text:`${city.name}: <strong style="color:var(--cyan)">${city.dens}</strong> sobre ${city.area} km².<br><br>${city.area<100?`Área urbana compacta. Pressão <strong style="color:var(--red)">extrema</strong> sobre serviços.`:city.area<500?'Área moderada. Tendência de adensamento.':'Área extensa. Espaço para crescimento planejado.'}`},
    '5.3':{type:'text',title:'Vulnerabilidade',text:`Cruzando renda, saúde (${city.saude}%) e educação (${city.edu}%), vulnerabilidade de ${city.name}: <strong style="color:${city.score<55?'var(--red)':city.score<70?'var(--amber)':'var(--green)'}">${city.score<55?'ALTA':city.score<70?'MÉDIA':'BAIXA'}</strong>.`},
    '6':{type:'submenu',label:'Comparativo',items:[
      {id:'6.1',label:'vs. média do estado SP'},
      {id:'6.2',label:`vs. região ${city.region}`},
      {id:'6.3',label:'Ranking top/bottom 5'},
    ]},
    '6.1':{type:'text',title:'vs. Média SP',text:`Média SP: <strong style="color:var(--cyan)">64.2 pts</strong><br><br>${city.name}: <strong style="color:${city.score>=64?'var(--green)':'var(--red)'}">${city.score} pts — ${city.score>=64?'ACIMA':'ABAIXO'} (${Math.abs(city.score-64)} pts)</strong>`},
    '6.2':{type:'text',title:`Região ${city.region}`,text:peers.length?`${peers.map(p=>`• ${p.name}: ${p.score} pts`).join('<br>')}<br><br>Média: <strong>${avgP} pts</strong> · ${city.name}: <strong style="color:${city.score>=avgP?'var(--green)':'var(--red)'}">${city.score} pts</strong>`:`${city.name} é única referência na região.`},
    '6.3':{type:'custom',render:()=>{
      const s=[...CITIES_BASE].sort((a,b)=>b.score-a.score);
      const row=(c,i,a)=>`<div style="display:flex;justify-content:space-between;padding:5px 0;${i<a.length-1?'border-bottom:1px solid var(--border)':''}"><span style="font-size:12px;color:${c.name===city.name?'var(--cyan)':'var(--text)'};font-weight:${c.name===city.name?700:400}">${c.name}</span><span class="cscore ${c.score>=70?'sh':c.score>=55?'sm':'sl'}">${c.score}</span></div>`;
      return `<div style="margin-bottom:8px"><div style="font-size:10px;color:var(--green);letter-spacing:2px;font-family:var(--mono);margin-bottom:5px">▲ TOP 5</div>${s.slice(0,5).map((c,i,a)=>row(c,i,a)).join('')}</div><div><div style="font-size:10px;color:var(--red);letter-spacing:2px;font-family:var(--mono);margin-bottom:5px">▼ BOTTOM 5</div>${s.slice(-5).reverse().map((c,i,a)=>row(c,i,a)).join('')}</div>${bo()}`;
    }},
    '7':{type:'submenu',label:'Projeções 2030',items:[
      {id:'7.1',label:'Cenário sem intervenção'},
      {id:'7.2',label:'Cenário com intervenções'},
      {id:'7.3',label:'Impacto climático'},
    ]},
    '7.1':{type:'text',title:'2030 Sem Mudanças',text:`• Índice: <span style="color:var(--red)">${Math.max(20,sc-8)} pts</span><br>• Área verde: ${Math.max(1,city.verde-2)}%<br>• Risco enchentes: ${Math.min(99,city.flood+12)}%<br><br><span style="color:var(--red)">Deterioração significativa inevitável.</span>`},
    '7.2':{type:'text',title:'2030 Com Intervenções',text:`• Índice: <span style="color:var(--green)">${Math.min(95,sc+18)} pts</span> (+18)<br>• Área verde: ${Math.min(30,city.verde+8)}%<br>• Risco enchentes: ${Math.max(10,city.flood-20)}%<br>• ROI: R$ 4,2 por cada R$ 1 investido`},
    '7.3':{type:'text',title:'Clima 2050',text:`IPCC AR6 para ${city.name}:<br>• Temperatura: <strong>+1.8°C a +2.4°C</strong><br>• Chuvas extremas: <strong>+35% frequência</strong><br>• Risco enchente projetado: <strong style="color:var(--red)">${Math.min(99,city.flood+25)}%</strong>`},
  };
}

// ══════════════════════════════════════════════════════════
// ENGINE IA
// ══════════════════════════════════════════════════════════
const U=(()=>{
  let city=null,tree=null,stack=[];
  const msgs=()=>document.getElementById('messages');

  function addBot(html){
    const m=msgs(),d=document.createElement('div');
    d.className='msg bot';
    d.innerHTML=`<div class="msg-av">AI</div><div class="bubble">${html}</div>`;
    m.appendChild(d);m.scrollTop=m.scrollHeight;
  }
  function typing(delay,cb){
    const m=msgs(),d=document.createElement('div');
    d.className='msg bot';d.id='tid';
    d.innerHTML=`<div class="msg-av">AI</div><div class="typing-dots"><span></span><span></span><span></span></div>`;
    m.appendChild(d);m.scrollTop=m.scrollHeight;
    setTimeout(()=>{document.getElementById('tid')?.remove();cb();},delay);
  }

  function loadCity(c){
    city=c;tree=buildTree(c);stack=[];
    document.getElementById('messages').innerHTML='';
    typing(300,()=>{addBot(tree.greeting);setTimeout(()=>renderMain(),400);});
  }

  function renderMain(){
    stack=[];
    const btns=tree.main.items.map(it=>`<button class="cmb" onclick="U.sel('${it.id}','${it.label.replace(/'/g,"\\'")}','main')"><span class="mnum">${it.id}</span><span>${it.icon}</span><span>${it.label}</span></button>`).join('');
    typing(220,()=>addBot(`<div style="font-size:10px;color:var(--cyan);letter-spacing:2px;font-family:var(--mono);margin-bottom:6px">// MENU — ${city.name.toUpperCase()}</div><div class="chat-menu">${btns}</div>`));
  }

  function sel(id,label,parent){
    const m=msgs(),d=document.createElement('div');
    d.className='msg user';d.innerHTML=`<div class="bubble">${label}</div><div class="msg-av">👤</div>`;
    m.appendChild(d);m.scrollTop=m.scrollHeight;
    stack.push(parent);
    const node=tree[id]; if(!node){renderMain();return;}
    setTimeout(()=>render(id,node),220);
  }

  function render(id,node){
    const sec=node.title||node.label?`<div style="font-size:10px;color:var(--cyan);letter-spacing:2px;font-family:var(--mono);margin-bottom:6px">// ${(node.title||node.label).toUpperCase()}</div>`:'';
    const bo=`<div class="opts"><button class="ob" onclick="U.back()">← Voltar</button><button class="ob" onclick="U.main()">⌂ Menu</button></div>`;
    if(node.type==='text'){
      const body=typeof node.text==='function'?node.text():node.text;
      typing(380,()=>addBot(sec+body+bo));
    } else if(node.type==='submenu'){
      const btns=node.items.map(it=>`<button class="cmb" onclick="U.sel('${it.id}','${it.label.replace(/'/g,"\\'")}','${id}')"><span class="mnum">${it.id}</span><span>${it.label}</span></button>`).join('');
      typing(280,()=>addBot(sec+`<div class="chat-menu">${btns}</div><div class="opts" style="margin-top:6px"><button class="ob" onclick="U.back()">← Voltar</button><button class="ob" onclick="U.main()">⌂ Menu</button></div>`));
    } else if(node.type==='custom'){
      typing(320,()=>addBot(node.render()));
    }
  }

  function commentStrategic(tool,count){
    if(!city)return;
    const t=TOOLS[tool];
    const msgs2=msgs();
    const d=document.createElement('div');
    d.className='msg bot';
    const comments={
      park:`🌳 <strong style="color:var(--green)">Pontos estratégicos para parques em ${city.name}</strong><br><br>Análise satelital (Sentinel-2/NDVI) identificou <strong>${count} locais prioritários</strong> baseados em densidade populacional, déficit de cobertura verde (${city.verde}%) e disponibilidade de áreas livres. Passe o mouse sobre cada ponto para ver o motivo técnico e custo estimado.`,
      hospital:`🏥 <strong style="color:var(--red)">Pontos estratégicos para saúde em ${city.name}</strong><br><br>Cruzamento de dados IBGE (densidade hab.) + tempo de deslocamento identificou <strong>${count} locais críticos</strong> onde novos equipamentos de saúde teriam maior impacto. Prioridade 1 = urgência imediata.`,
      road:`🛣️ <strong style="color:var(--amber)">Pontos estratégicos para estradas em ${city.name}</strong><br><br>Análise de fluxo viário + dados de crescimento urbano apontou <strong>${count} intervenções</strong> de maior impacto na mobilidade. Consideram rotas de escoamento, acesso a serviços e integração regional.`,
      school:`🏫 <strong style="color:var(--purple)">Pontos estratégicos para escolas em ${city.name}</strong><br><br>Mapeamento de demanda escolar não atendida (IBGE + INEP) identificou <strong>${count} zonas prioritárias</strong> com maior déficit de vagas por km² e menor tempo de deslocamento para cobertura máxima.`,
      drain:`💧 <strong style="color:var(--cyan)">Pontos estratégicos para drenagem em ${city.name}</strong><br><br>Histórico de alagamentos (Sentinel-1 SAR) + modelo hidrológico identificou <strong>${count} intervenções críticas</strong>. Prioridade 1 = risco imediato de vida. Hover para detalhes.`,
    };
    d.innerHTML=`<div class="msg-av">AI</div><div class="bubble">${comments[tool]||''}</div>`;
    msgs2.appendChild(d);msgs2.scrollTop=msgs2.scrollHeight;
  }

  function back(){const p=stack.pop()||'main';if(p==='main'){renderMain();return;}const node=tree[p];if(node)render(p,node);else renderMain();}
  function main(){renderMain();}
  return {loadCity,sel,back,main,commentStrategic};
})();
window.U=U;

// BOOT
renderSidebar();

// ── GAME TOAST ──
function showGameToast(){
  document.getElementById('toast-overlay').classList.add('visible');
  document.getElementById('game-toast').classList.add('visible');
}
function closeToast(){
  document.getElementById('toast-overlay').classList.remove('visible');
  document.getElementById('game-toast').classList.remove('visible');
}
window.showGameToast=showGameToast;
window.closeToast=closeToast;

// ── HUD UPDATE ──
function updateHUD(){
  const pts = document.getElementById('h-pts');
  const hudPts = document.getElementById('hud-pts');
  if(pts && hudPts) hudPts.textContent = pts.textContent;
  if(window.selCity){
    const s = document.getElementById('hud-score');
    if(s) s.textContent = window.selCity.score;
  }
}
const _origChooseCity = window.chooseCity;

window.addEventListener('load',()=>setTimeout(initMap,100));
