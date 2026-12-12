import { HardHat, Leaf, Building2, Truck, Cpu, Briefcase } from 'lucide-react';
import type * as React from 'react';
import { SERVICES } from '../constants';

export interface CoherentGroup {
  id: string;
  title: string;
  description: string;
  serviceIds: string[];
}

export interface StrategicArea {
  id: string;
  number: string;
  title: string;
  shortTitle: string;
  badgeLabel: string;
  description: string;
  tagline: string;
  icon: React.ComponentType<{ className?: string }>;
  accentColor: 'amber' | 'emerald' | 'blue' | 'cyan' | 'purple' | 'indigo';
  colorClasses: {
    title: string;
    arrow: string;
    badge: string;
    iconBg: string;
    iconText: string;
    cardBorderHover: string;
    cardActiveBorder: string;
    ctaButton: string;
    bannerGradient: string;
    pillActive: string;
  };
  serviceIds: string[];
  coherentGroups: CoherentGroup[];
  keyHighlights: string[];
  deliveryFocus: {
    applicationSummary: string;
    idealScenarios: string[];
    greenverseRole: string;
  };
}

export const STRATEGIC_AREAS: StrategicArea[] = [
  {
    id: 'engenharia-infraestrutura',
    number: '01',
    title: 'Engenharia & Infraestrutura',
    shortTitle: 'Engenharia & Infraestrutura',
    badgeLabel: 'Engenharia',
    description:
      'Foco em engenharia industrial, construção, infraestrutura pesada, instalações e empreendimentos públicos e privados.',
    tagline:
      'Estruturamos da engenharia conceitual à entrega turnkey de obras industriais, infraestrutura pesada, sistemas prediais e concessões públicas.',
    icon: HardHat,
    accentColor: 'amber',
    colorClasses: {
      title: 'text-amber-700 dark:text-amber-400 group-hover:text-amber-600',
      arrow: 'text-amber-600 dark:text-amber-400 group-hover:text-amber-500',
      badge: 'bg-amber-500/10 text-amber-700 dark:text-amber-400 border-amber-500/30',
      iconBg: 'bg-amber-500/10 text-amber-600 dark:text-amber-400 group-hover:bg-amber-600 group-hover:text-white',
      iconText: 'text-amber-700 dark:text-amber-400',
      cardBorderHover: 'hover:border-amber-500/50 hover:shadow-amber-500/10',
      cardActiveBorder: 'border-amber-500 shadow-md ring-2 ring-amber-500/20 bg-amber-500/5',
      ctaButton: 'text-amber-700 dark:text-amber-300 hover:bg-amber-500/15 border-amber-500/30 bg-amber-500/5',
      bannerGradient: 'from-amber-500/10 via-amber-500/5 to-transparent border-amber-500/30',
      pillActive: 'bg-amber-600 text-white border-amber-600 shadow-xs',
    },
    serviceIds: [
      'engenharia-industrial',
      'infraestrutura-engenharia',
      'construcao',
      'construcao-sustentavel',
      'gestao-obras',
      'terraplanagem',
      'retrofit',
      'instalacoes-eletricas-hidraulicas',
      'barragens-infraestrutura-hidrica',
      'dragagem-engenharia-costeira',
      'concessoes-ppps',
    ],
    coherentGroups: [
      {
        id: 'engenharia-industrial-edificacoes',
        title: 'Engenharia Industrial & Edificações',
        description:
          'Adequação mecânica, caldeiras e vasos de pressão (NR-13), obras civis, construções sustentáveis e modernização de plantas e edifícios.',
        serviceIds: ['engenharia-industrial', 'construcao', 'construcao-sustentavel', 'retrofit'],
      },
      {
        id: 'infraestrutura-pesada-hidrica',
        title: 'Infraestrutura Pesada, Hídrica & Costeira',
        description:
          'Desenvolvimento estrutural de empreendimentos, terraplanagem de alta escala, segurança de barragens e obras marítimas e portuárias.',
        serviceIds: [
          'infraestrutura-engenharia',
          'terraplanagem',
          'barragens-infraestrutura-hidrica',
          'dragagem-engenharia-costeira',
        ],
      },
      {
        id: 'instalacoes-gestao-concessoes',
        title: 'Instalações, Gestão de Obras & Concessões',
        description:
          'Sistemas elétricos e hidrossanitários integrados, gerenciamento físico-financeiro de obras e estruturação de concessões e PPPs.',
        serviceIds: ['instalacoes-eletricas-hidraulicas', 'gestao-obras', 'concessoes-ppps'],
      },
    ],
    keyHighlights: [
      'Engenharia Industrial & NR-13',
      'Obras Civis, Retrofit & Instalações',
      'Infraestrutura Hídrica & Costeira',
      'Gestão Integral & PPPs',
    ],
    deliveryFocus: {
      applicationSummary:
        'Aplicável a plantas industriais, expansão de parques fabris, empreendimentos logísticos, obras de infraestrutura urbana/hídrica e projetos de concessão pública ou privada.',
      idealScenarios: [
        'Ampliação, retrofit ou implantação turnkey de unidades industriais e corporativas',
        'Adequação rigorosa a normas técnicas e de segurança (NR-13, NR-10, NR-18, PNSB)',
        'Fiscalização físico-financeira de obras complexas com controle tecnológico e BIM',
        'Estruturação técnica de estudos (EVTEA) e gestão de contratos de concessão e PPPs',
      ],
      greenverseRole:
        'A Greenverse centraliza a especificação técnica, homologa engenharias e empreiteiras com acervo comprovado, coordena frentes multidisciplinares em campo e audita medições, prazos e ARTs sob governança única.',
    },
  },
  {
    id: 'ambiental-esg',
    number: '02',
    title: 'Ambiental, ESG & Energia',
    shortTitle: 'Ambiental, ESG & Energia',
    badgeLabel: 'Ambiental, ESG & Energia',
    description:
      'Foco em conformidade ambiental, sustentabilidade, gestão de recursos naturais e soluções energéticas.',
    tagline:
      'Integramos conformidade regulatória, economia circular, saneamento de água e efluentes, energias renováveis e metas mensuráveis de descarbonização.',
    icon: Leaf,
    accentColor: 'emerald',
    colorClasses: {
      title: 'text-emerald-700 dark:text-emerald-400 group-hover:text-emerald-600',
      arrow: 'text-emerald-600 dark:text-emerald-400 group-hover:text-emerald-500',
      badge: 'bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 border-emerald-500/30',
      iconBg: 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 group-hover:bg-emerald-600 group-hover:text-white',
      iconText: 'text-emerald-700 dark:text-emerald-400',
      cardBorderHover: 'hover:border-emerald-500/50 hover:shadow-emerald-500/10',
      cardActiveBorder: 'border-emerald-500 shadow-md ring-2 ring-emerald-500/20 bg-emerald-500/5',
      ctaButton: 'text-emerald-700 dark:text-emerald-300 hover:bg-emerald-500/15 border-emerald-500/30 bg-emerald-500/5',
      bannerGradient: 'from-emerald-500/10 via-emerald-500/5 to-transparent border-emerald-500/30',
      pillActive: 'bg-emerald-600 text-white border-emerald-600 shadow-xs',
    },
    serviceIds: [
      'licenciamento',
      'residuos',
      'ete-tratamento-esgoto',
      'mercado-livre-energia',
      'servicos-ambientais-nr13-instalacoes',
      'energias-renovaveis-eficiencia',
      'descarbonizacao-gestao-emissoes',
    ],
    coherentGroups: [
      {
        id: 'conformidade-esg',
        title: 'Conformidade Ambiental & Governança ESG',
        description:
          'Estratégia ESG corporativa, relatórios de sustentabilidade (GRI/IFRS), licenciamento completo (LP/LI/LO), laudos técnicos e auditorias.',
        serviceIds: ['licenciamento', 'servicos-ambientais-nr13-instalacoes'],
      },
      {
        id: 'economia-circular-saneamento',
        title: 'Economia Circular & Saneamento Hídrico',
        description:
          'Planos de gerenciamento de resíduos (PGRS), logística reversa, estações de tratamento (ETA/ETE) e programas de reúso de água.',
        serviceIds: ['residuos', 'ete-tratamento-esgoto'],
      },
      {
        id: 'energia-descarbonizacao',
        title: 'Energia Limpa, Mercado Livre & Descarbonização',
        description:
          'Migração e gestão no Mercado Livre (ACL), usinas renováveis (solar, eólica, biogás, H₂V), eficiência energética e inventários GEE.',
        serviceIds: [
          'mercado-livre-energia',
          'energias-renovaveis-eficiencia',
          'descarbonizacao-gestao-emissoes',
        ],
      },
    ],
    keyHighlights: [
      'Licenciamento, Auditorias & ESG',
      'PGRS & Economia Circular',
      'Saneamento ETA / ETE',
      'Renováveis, ACL & Carbono',
    ],
    deliveryFocus: {
      applicationSummary:
        'Indicado para indústrias, operações reguladas, empreendimentos em licenciamento e corporações com metas de eficiência energética, economia circular e descarbonização.',
      idealScenarios: [
        'Regularização de licenças ambientais (LP, LI, LO) e atendimento a condicionantes',
        'Estruturação de PGRS, rastreabilidade MTR/CDF e operação assistida de ETAs/ETEs',
        'Redução de custos de energia via ACL, autoprodução renovável e retrofit energético',
        'Elaboração de inventários de GEE (Escopos 1, 2 e 3) e planos Net Zero auditáveis',
      ],
      greenverseRole:
        'A Greenverse conecta consultores ambientais, engenharias sanitárias e gestoras de energia sob matriz única de conformidade legal, garantindo rastreabilidade documental para auditorias e órgãos reguladores.',
    },
  },
  {
    id: 'facilities-seguranca-operacoes',
    number: '03',
    title: 'Facilities, Segurança & Operações',
    shortTitle: 'Facilities, Segurança & Operações',
    badgeLabel: 'Facilities & Operações',
    description:
      'Foco em gestão integrada de instalações, manutenção predial e industrial, conservação, terceirização e proteção patrimonial.',
    tagline:
      'Asseguramos continuidade operacional, alta disponibilidade de ativos e ambientes corporativos seguros sob modelo unificado de SLA.',
    icon: Building2,
    accentColor: 'blue',
    colorClasses: {
      title: 'text-blue-700 dark:text-blue-400 group-hover:text-blue-600',
      arrow: 'text-blue-600 dark:text-blue-400 group-hover:text-blue-500',
      badge: 'bg-blue-500/10 text-blue-700 dark:text-blue-400 border-blue-500/30',
      iconBg: 'bg-blue-500/10 text-blue-600 dark:text-blue-400 group-hover:bg-blue-600 group-hover:text-white',
      iconText: 'text-blue-700 dark:text-blue-400',
      cardBorderHover: 'hover:border-blue-500/50 hover:shadow-blue-500/10',
      cardActiveBorder: 'border-blue-500 shadow-md ring-2 ring-blue-500/20 bg-blue-500/5',
      ctaButton: 'text-blue-700 dark:text-blue-300 hover:bg-blue-500/15 border-blue-500/30 bg-blue-500/5',
      bannerGradient: 'from-blue-500/10 via-blue-500/5 to-transparent border-blue-500/30',
      pillActive: 'bg-blue-600 text-white border-blue-600 shadow-xs',
    },
    serviceIds: [
      'facilities',
      'seguranca',
      'servicos-gerais',
      'manutencao-predial-industrial',
      'pmoc-climatizacao',
      'pintura-predial',
      'paisagismo',
      'pragas',
      'gestao-ativos-manutencao',
    ],
    coherentGroups: [
      {
        id: 'gestao-facilities-protecao',
        title: 'Gestão Integrada, Terceirização & Proteção Patrimonial',
        description:
          'Administração multi-site de facilities, equipes de serviços gerais e operação integrada de segurança física e eletrônica 24/7.',
        serviceIds: ['facilities', 'seguranca', 'servicos-gerais'],
      },
      {
        id: 'manutencao-climatizacao-ativos',
        title: 'Manutenção Técnica, Climatização & Engenharia de Ativos',
        description:
          'Manutenção mecânica, elétrica e eletromecânica, gestão de PMOC/HVAC, inspeções industriais e confiabilidade de ativos (RCM/TPM).',
        serviceIds: ['manutencao-predial-industrial', 'pmoc-climatizacao', 'gestao-ativos-manutencao'],
      },
      {
        id: 'conservacao-areas-verdes',
        title: 'Conservação, Áreas Verdes & Saúde Ambiental',
        description:
          'Pintura predial e industrial, paisagismo corporativo, recuperação de áreas degradadas (PRAD) e controle integrado de pragas (CIP).',
        serviceIds: ['pintura-predial', 'paisagismo', 'pragas'],
      },
    ],
    keyHighlights: [
      'Facilities & Segurança 24/7',
      'Manutenção Eletromecânica',
      'PMOC, Conservação & PRAD',
      'Confiabilidade de Ativos',
    ],
    deliveryFocus: {
      applicationSummary:
        'Projetado para sedes corporativas, plantas fabris, centros logísticos, hospitais, shoppings e condomínios empresariais que exigem operação contínua sem falhas.',
      idealScenarios: [
        'Unificação de múltiplos fornecedores de limpeza, portaria, manutenção e segurança',
        'Implantação de PCM, manutenção preditiva e gestão do ciclo de vida de equipamentos',
        'Adequação sanitária e de qualidade do ar interno (PMOC Lei 13.589 e CIP ANVISA)',
        'Conservação de fachadas, impermeabilização e manejo de áreas verdes e PRAD',
      ],
      greenverseRole:
        'A Greenverse estrutura o modelo operacional com equipes residentes ou volantes, monitora ordens de serviço via CMMS/CAFM, realiza auditorias trabalhistas e garante o cumprimento rigoroso de SLAs.',
    },
  },
  {
    id: 'logistica-transporte',
    number: '04',
    title: 'Logística & Transporte',
    shortTitle: 'Logística & Transporte',
    badgeLabel: 'Logística',
    description:
      'Foco em logística integrada, infraestrutura de transportes, gestão de terminais e operações multimodais.',
    tagline:
      'Conectamos frotas dedicadas, armazenagem estratégica, portos secos, operações portuárias/aeroportuárias e corredores de transporte multimodal.',
    icon: Truck,
    accentColor: 'cyan',
    colorClasses: {
      title: 'text-cyan-700 dark:text-cyan-400 group-hover:text-cyan-600',
      arrow: 'text-cyan-600 dark:text-cyan-400 group-hover:text-cyan-500',
      badge: 'bg-cyan-500/10 text-cyan-700 dark:text-cyan-400 border-cyan-500/30',
      iconBg: 'bg-cyan-500/10 text-cyan-600 dark:text-cyan-400 group-hover:bg-cyan-600 group-hover:text-white',
      iconText: 'text-cyan-700 dark:text-cyan-400',
      cardBorderHover: 'hover:border-cyan-500/50 hover:shadow-cyan-500/10',
      cardActiveBorder: 'border-cyan-500 shadow-md ring-2 ring-cyan-500/20 bg-cyan-500/5',
      ctaButton: 'text-cyan-700 dark:text-cyan-300 hover:bg-cyan-500/15 border-cyan-500/30 bg-cyan-500/5',
      bannerGradient: 'from-cyan-500/10 via-cyan-500/5 to-transparent border-cyan-500/30',
      pillActive: 'bg-cyan-600 text-white border-cyan-600 shadow-xs',
    },
    serviceIds: [
      'logistica',
      'porto-seco',
      'gestao-aeroportuaria',
      'infraestrutura-rodoviaria-ferroviaria-hidroviaria',
      'armazenagem-distribuicao-cargas',
    ],
    coherentGroups: [
      {
        id: 'operacoes-multimodais-armazenagem',
        title: 'Operações Multimodais & Armazenagem',
        description:
          'Transporte multimodal de cargas dedicadas e especiais, centros de distribuição (CDs), armazenagem climatizada e logística reversa.',
        serviceIds: ['logistica', 'armazenagem-distribuicao-cargas'],
      },
      {
        id: 'terminais-malhas-viarias',
        title: 'Terminais Aduaneiros, Portos, Aeroportos & Malhas Viárias',
        description:
          'Gestão de portos secos (EADIs), operações portuárias e aeroportuárias e implantação/conservação de infraestrutura rodoferroviária e hidroviária.',
        serviceIds: [
          'porto-seco',
          'gestao-aeroportuaria',
          'infraestrutura-rodoviaria-ferroviaria-hidroviaria',
        ],
      },
    ],
    keyHighlights: [
      'Transporte Multimodal & OTIF',
      'Portos Secos & Terminais',
      'Aeroportuária & Portuária',
      'Infraestrutura Viária & CDs',
    ],
    deliveryFocus: {
      applicationSummary:
        'Voltado a cadeias industriais, importadores/exportadores, operadores de comércio exterior, concessionárias de transporte e polos agroindustriais no Brasil e Mercosul.',
      idealScenarios: [
        'Integração modal rodoviário-ferroviário-portuário com rastreamento ponta a ponta',
        'Operação aduaneira em portos secos (EADI) e gestão de terminais de carga aérea',
        'Estruturação e operação de centros de distribuição com WMS, cadeia fria e cross-docking',
        'Obras e conservação de corredores rodoviários, ramais ferroviários e hidrovias',
      ],
      greenverseRole:
        'A Greenverse coordena operadores logísticos, infraestrutura de terminais e despachantes sob indicadores de OTIF, acuracidade de inventário, segurança patrimonial e conformidade aduaneira.',
    },
  },
  {
    id: 'tecnologia-inteligencia',
    number: '05',
    title: 'Tecnologia & Inteligência',
    shortTitle: 'Tecnologia & Inteligência',
    badgeLabel: 'Tecnologia',
    description:
      'Foco em transformação digital, automação, inteligência de dados, sistemas e tecnologias de monitoramento.',
    tagline:
      'Unimos engenharia de software, automação industrial e IoT, Business Intelligence preditivo e monitoramento geoespacial para operações orientadas por dados.',
    icon: Cpu,
    accentColor: 'purple',
    colorClasses: {
      title: 'text-purple-700 dark:text-purple-400 group-hover:text-purple-600',
      arrow: 'text-purple-600 dark:text-purple-400 group-hover:text-purple-500',
      badge: 'bg-purple-500/10 text-purple-700 dark:text-purple-400 border-purple-500/30',
      iconBg: 'bg-purple-500/10 text-purple-600 dark:text-purple-400 group-hover:bg-purple-600 group-hover:text-white',
      iconText: 'text-purple-700 dark:text-purple-400',
      cardBorderHover: 'hover:border-purple-500/50 hover:shadow-purple-500/10',
      cardActiveBorder: 'border-purple-500 shadow-md ring-2 ring-purple-500/20 bg-purple-500/5',
      ctaButton: 'text-purple-700 dark:text-purple-300 hover:bg-purple-500/15 border-purple-500/30 bg-purple-500/5',
      bannerGradient: 'from-purple-500/10 via-purple-500/5 to-transparent border-purple-500/30',
      pillActive: 'bg-purple-600 text-white border-purple-600 shadow-xs',
    },
    serviceIds: [
      'tecnologia-da-informacao',
      'automacao-industrial-empresarial',
      'inteligencia-dados-bi',
      'projetos',
    ],
    coherentGroups: [
      {
        id: 'software-automacao-dados',
        title: 'Software, Automação & Inteligência de Dados',
        description:
          'Desenvolvimento de plataformas e cloud segura, automação com IoT/SCADA e digital twins, além de torres de controle e BI preditivo.',
        serviceIds: [
          'tecnologia-da-informacao',
          'automacao-industrial-empresarial',
          'inteligencia-dados-bi',
        ],
      },
      {
        id: 'geotecnologia-drones',
        title: 'Geotecnologia & Monitoramento Aéreo',
        description:
          'Aerofotogrametria de alta precisão com drones (UAVs), sensoriamento remoto, modelagem 3D/BIM e inteligência territorial GIS.',
        serviceIds: ['projetos'],
      },
    ],
    keyHighlights: [
      'Software, Cloud & Segurança',
      'IoT, SCADA & Digital Twins',
      'BI & Análise Preditiva',
      'Geotecnologia & Drones',
    ],
    deliveryFocus: {
      applicationSummary:
        'Aplicável a indústrias em jornada 4.0, empresas com operações distribuídas que precisam de telemetria em tempo real e projetos de engenharia que demandam monitoramento geoespacial.',
      idealScenarios: [
        'Construção de sistemas corporativos, APIs de integração e blindagem cibernética (LGPD)',
        'Sensoriamento IoT, telemetria de utilidades e automação RPA de backoffice',
        'Consolidação de ERPs e sensores em torres de controle de BI e manutenção preditiva',
        'Mapeamento aéreo RTK, cálculo volumétrico e acompanhamento físico de obras via UAV',
      ],
      greenverseRole:
        'A Greenverse integra arquitetos de software, engenheiros de automação e especialistas GIS para entregar soluções conectadas diretamente aos ativos físicos e indicadores executivos do cliente.',
    },
  },
  {
    id: 'gestao-corporativa-governanca-compliance',
    number: '06',
    title: 'Gestão Corporativa, Governança & Compliance',
    shortTitle: 'Gestão Corporativa, Governança & Compliance',
    badgeLabel: 'Gestão & Compliance',
    description:
      'Foco em estratégia empresarial, integração de operações, gestão de fornecedores, estruturação de negócios e conformidade corporativa.',
    tagline:
      'Estruturamos a governança executiva, centralizamos operações via MSP/BPO, otimizamos suprimentos e blindamos contratos, ativos e consórcios.',
    icon: Briefcase,
    accentColor: 'indigo',
    colorClasses: {
      title: 'text-indigo-700 dark:text-indigo-400 group-hover:text-indigo-600',
      arrow: 'text-indigo-600 dark:text-indigo-400 group-hover:text-indigo-500',
      badge: 'bg-indigo-500/10 text-indigo-700 dark:text-indigo-400 border-indigo-500/30',
      iconBg: 'bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 group-hover:bg-indigo-600 group-hover:text-white',
      iconText: 'text-indigo-700 dark:text-indigo-400',
      cardBorderHover: 'hover:border-indigo-500/50 hover:shadow-indigo-500/10',
      cardActiveBorder: 'border-indigo-500 shadow-md ring-2 ring-indigo-500/20 bg-indigo-500/5',
      ctaButton: 'text-indigo-700 dark:text-indigo-300 hover:bg-indigo-500/15 border-indigo-500/30 bg-indigo-500/5',
      bannerGradient: 'from-indigo-500/10 via-indigo-500/5 to-transparent border-indigo-500/30',
      pillActive: 'bg-indigo-600 text-white border-indigo-600 shadow-xs',
    },
    serviceIds: [
      'administracao',
      'gestao-integrada-msp-bpo',
      'procurement-supply-chain',
      'gestao-fornecedores-contratos',
      'gestao-projetos-pmo',
      'gestao-capacidade-desempenho',
      'compliance',
      'intermediacao-negocios-comex',
      'gestao-imobiliaria',
      'capacitacao-desenvolvimento-empresarial',
      'parcerias-consorcios-joint-ventures',
    ],
    coherentGroups: [
      {
        id: 'estrategia-operacoes-pmo',
        title: 'Estratégia Executiva, Operações Integradas & PMO',
        description:
          'Consultoria empresarial C-Level, gestão integrada MSP/BPO, escritórios de projetos (PMO) e engenharia de capacidade e desempenho.',
        serviceIds: [
          'administracao',
          'gestao-integrada-msp-bpo',
          'gestao-projetos-pmo',
          'gestao-capacidade-desempenho',
        ],
      },
      {
        id: 'suprimentos-contratos-integridade',
        title: 'Suprimentos, Contratos & Integridade',
        description:
          'Procurement e supply chain, homologação e auditoria de fornecedores, gestão de contratos (CLM) e programas de compliance e riscos.',
        serviceIds: [
          'procurement-supply-chain',
          'gestao-fornecedores-contratos',
          'compliance',
        ],
      },
      {
        id: 'expansao-ativos-aliancas',
        title: 'Expansão, Ativos Imobiliários, Capacitação & Alianças',
        description:
          'Desenvolvimento de negócios e comércio exterior, gestão imobiliária corporativa, capacitação empresarial e estruturação de consórcios e JVs.',
        serviceIds: [
          'intermediacao-negocios-comex',
          'gestao-imobiliaria',
          'capacitacao-desenvolvimento-empresarial',
          'parcerias-consorcios-joint-ventures',
        ],
      },
    ],
    keyHighlights: [
      'Consultoria, MSP/BPO & PMO',
      'Procurement & Fornecedores',
      'Compliance, Riscos & Comex',
      'Ativos, Treinamentos & JVs',
    ],
    deliveryFocus: {
      applicationSummary:
        'Essencial para grupos empresariais, holdings, diretorias de suprimentos e operações em expansão que buscam reduzir riscos terceirizados, centralizar governança e acelerar resultados.',
      idealScenarios: [
        'Centralização de contratos terceirizados sob modelo MSP com controle único de SLA',
        'Estruturação de compras estratégicas (RFI/RFP), homologação KYS e auditoria trabalhista',
        'Implantação de PMO de portfólio CAPEX, programas de integridade e matriz de riscos ERM',
        'Expansão comercial no Mercosul, regularização de ativos e formação de consórcios/SPEs',
      ],
      greenverseRole:
        'A Greenverse atua como braço executivo de integração, assumindo o desenho organizacional, a seleção e governança de parceiros, a auditoria documental e o reporte de KPIs diretamente à diretoria.',
    },
  },
];

// Structured Compliance & SLA metadata for all 47 corporate services
export interface ServiceComplianceMeta {
  sla: string;
  complianceTags: string[];
}

export const SERVICE_COMPLIANCE_META: Record<string, ServiceComplianceMeta> = {
  // 01 - Engenharia & Infraestrutura (11 serviços)
  'engenharia-industrial': {
    sla: 'SLA Crítico 24h',
    complianceTags: ['NR-13 & ASME', 'ART CREA', 'Laudo END'],
  },
  'infraestrutura-engenharia': {
    sla: 'Gestão Turnkey',
    complianceTags: ['ABNT NBR', 'EVTEA / PPP', 'Segurança NR-18'],
  },
  'construcao': {
    sla: 'Cronograma Fechado',
    complianceTags: ['PBQP-H / ISO 9001', 'NR-18 & NR-35', 'ART Obra'],
  },
  'construcao-sustentavel': {
    sla: 'Auditoria Verde',
    complianceTags: ['LEED & AQUA-HQE', 'ISO 14001', 'Eficiência Hídrica'],
  },
  'gestao-obras': {
    sla: 'Report Semanal',
    complianceTags: ['PMBOK / BIM', 'QSMS / ISO 9001', 'As-Built'],
  },
  'terraplanagem': {
    sla: 'Mobilização Ágil',
    complianceTags: ['Normas DNIT', 'Controle Tecnológico', 'Licença Ambiental'],
  },
  'retrofit': {
    sla: 'Obra Assistida',
    complianceTags: ['NBR 16280', 'Eficiência PROCEL', 'AVCB / CLCB'],
  },
  'instalacoes-eletricas-hidraulicas': {
    sla: 'Plantão Técnico 24h',
    complianceTags: ['NR-10 & NBR 5410', 'NBR 5626 / 13714', 'AVCB & SPDA'],
  },
  'barragens-infraestrutura-hidrica': {
    sla: 'Monitoramento 24/7',
    complianceTags: ['PNSB Lei 12.334', 'PAEBM / ANA', 'Inspeção Segurança'],
  },
  'dragagem-engenharia-costeira': {
    sla: 'Batimetria Contínua',
    complianceTags: ['IBAMA / ANTAQ', 'Marinha do Brasil', 'Obras Marítimas'],
  },
  'concessoes-ppps': {
    sla: 'Verificação Contínua',
    complianceTags: ['Lei 11.079 / 14.133', 'EVTEA & PMI', 'Verificador Indep.'],
  },

  // 02 - Ambiental, ESG & Energia (7 serviços)
  'licenciamento': {
    sla: 'SLA Regulatório',
    complianceTags: ['GRI / IFRS S1-S2', 'LP / LI / LO', 'ISO 14001'],
  },
  'residuos': {
    sla: 'Coleta Programada',
    complianceTags: ['PNRS Lei 12.305', 'Economia Circular', 'MTR & Log. Reversa'],
  },
  'ete-tratamento-esgoto': {
    sla: 'Operação 24/7',
    complianceTags: ['CONAMA 430', 'ETA / ETE & Outorga', 'Reúso Certificado'],
  },
  'mercado-livre-energia': {
    sla: 'Gestão Mensal',
    complianceTags: ['CCEE & ANEEL', 'Certificado I-REC', 'Auditoria Fatura'],
  },
  'servicos-ambientais-nr13-instalacoes': {
    sla: 'Emissão Ágil',
    complianceTags: ['CONAMA / ABNT', 'Laudo ART/CRQ', 'Auditoria Ambiental'],
  },
  'energias-renovaveis-eficiencia': {
    sla: 'Performance IPMVP',
    complianceTags: ['ISO 50001', 'Solar / Eólica / H₂V', 'Biogás & BESS'],
  },
  'descarbonizacao-gestao-emissoes': {
    sla: 'Ciclo Auditado',
    complianceTags: ['GHG Protocol / SBTi', 'ISO 14064 / Net Zero', 'Créditos Carbono'],
  },

  // 03 - Facilities, Segurança & Operações (9 serviços)
  'facilities': {
    sla: 'Atendimento < 4h',
    complianceTags: ['ISO 41001', 'SLA Multi-Site', 'KPIs Tempo Real'],
  },
  'seguranca': {
    sla: 'Operação 24/7',
    complianceTags: ['Polícia Federal', 'CFTV & Biometria', 'Pronta Resposta'],
  },
  'servicos-gerais': {
    sla: 'Cobertura Contínua',
    complianceTags: ['NR-06 & NR-32', 'Checklist Diário', 'Conformidade CLT'],
  },
  'manutencao-predial-industrial': {
    sla: 'Pronto Atendimento 24/7',
    complianceTags: ['NBR 5674 / NR-10', 'NR-12 Eletromecânica', 'Preditiva & CMMS'],
  },
  'pmoc-climatizacao': {
    sla: 'Preventiva Mensal',
    complianceTags: ['Lei 13.589 PMOC', 'ANVISA RE 09', 'ART Mecânica'],
  },
  'pintura-predial': {
    sla: 'Cronograma Fechado',
    complianceTags: ['NR-35 Altura', 'NR-18 Balancim', 'Garantia Técnica'],
  },
  'paisagismo': {
    sla: 'Manutenção Contínua',
    complianceTags: ['PRAD / APP', 'Poda Técnica', 'Manejo Ecológico'],
  },
  'pragas': {
    sla: 'Resposta < 24h',
    complianceTags: ['RDC ANVISA 622', 'CIP Certificado', 'Laudo Sanitário'],
  },
  'gestao-ativos-manutencao': {
    sla: 'Confiabilidade RCM',
    complianceTags: ['ISO 55001 / TPM', 'RBI & Ensaios END', 'Ciclo de Vida TCO'],
  },

  // 04 - Logística & Transporte (5 serviços)
  'logistica': {
    sla: 'OTIF ≥ 98%',
    complianceTags: ['ANTT / SASSMAQ', 'Multimodal', 'Rastreio Satelital'],
  },
  'porto-seco': {
    sla: 'Operação Contínua',
    complianceTags: ['Receita Federal', 'ISO 28000', 'Regime EADI'],
  },
  'gestao-aeroportuaria': {
    sla: 'SLA Turnaround',
    complianceTags: ['ANAC & ANTAQ', 'AVSEC / ISPS Code', 'ISAGO / SGSO'],
  },
  'infraestrutura-rodoviaria-ferroviaria-hidroviaria': {
    sla: 'Conserva Contínua',
    complianceTags: ['Normas DNIT / ANTT', 'ANTAQ Hidroviária', 'Obras de Arte (OAE)'],
  },
  'armazenagem-distribuicao-cargas': {
    sla: 'Acuracidade ≥ 99,5%',
    complianceTags: ['WMS / YMS', 'ANVISA Cadeia Fria', 'Logística Reversa'],
  },

  // 05 - Tecnologia & Inteligência (4 serviços)
  'tecnologia-da-informacao': {
    sla: 'Uptime 99,9%',
    complianceTags: ['LGPD & ISO 27001', 'SOC / NOC 24/7', 'Cloud & IA'],
  },
  'automacao-industrial-empresarial': {
    sla: 'Telemetria 24/7',
    complianceTags: ['SCADA / CLP & IoT', 'Digital Twins', 'RPA & BMS'],
  },
  'inteligencia-dados-bi': {
    sla: 'Refresh Real-Time',
    complianceTags: ['BI & Data Lake', 'Análise Preditiva', 'Conformidade LGPD'],
  },
  'projetos': {
    sla: 'Entrega 48h–72h',
    complianceTags: ['ANAC RBAC-E 94', 'DECEA / SARPAS', 'GIS & RTK cm'],
  },

  // 06 - Gestão Corporativa, Governança & Compliance (11 serviços)
  'administracao': {
    sla: 'SLA Executivo',
    complianceTags: ['Governança C-Level', 'Auditoria COSO', 'KPIs & OKRs'],
  },
  'gestao-integrada-msp-bpo': {
    sla: 'COI Central 24/7',
    complianceTags: ['MSP Multi-Site', 'SLA & IMR Auditado', 'BPO Corporativo'],
  },
  'procurement-supply-chain': {
    sla: 'Saving Auditado',
    complianceTags: ['Strategic Sourcing', 'RFI / RFP / RFQ', 'Supply Chain ESG'],
  },
  'gestao-fornecedores-contratos': {
    sla: 'Compliance Mensal',
    complianceTags: ['Homologação KYS', 'Auditoria Trabalhista', 'CLM & IDF'],
  },
  'gestao-projetos-pmo': {
    sla: 'Gate Review Semanal',
    complianceTags: ['PMBOK / PRINCE2', 'EVM & Curva S', 'Portfólio CAPEX'],
  },
  'gestao-capacidade-desempenho': {
    sla: 'Monitoramento Contínuo',
    complianceTags: ['Lean Six Sigma', 'KPIs / SLAs / OLAs', 'Turnaround ROI'],
  },
  'compliance': {
    sla: 'Canal 24/7',
    complianceTags: ['Lei 12.846', 'ISO 37001 / 37301', 'Due Diligence ERM'],
  },
  'intermediacao-negocios-comex': {
    sla: 'Mesa Cross-Border',
    complianceTags: ['Radar / Siscomex', 'Drawback & NCM', 'Corredor Mercosul'],
  },
  'gestao-imobiliaria': {
    sla: 'Gestão de Portfólio',
    complianceTags: ['Due Diligence', 'AVCB & Habite-se', 'Asset Management'],
  },
  'capacitacao-desenvolvimento-empresarial': {
    sla: 'Certificação Rastreável',
    complianceTags: ['NRs 10/12/13/18/35', 'Trilhas ESG & LGPD', 'Academia LMS'],
  },
  'parcerias-consorcios-joint-ventures': {
    sla: 'Governança Dedicada',
    complianceTags: ['Consórcios & SPEs', 'Acordo Acionistas', 'Due Diligence'],
  },
};

export const getAreaForService = (serviceId: string): StrategicArea => {
  return STRATEGIC_AREAS.find((area) => area.serviceIds.includes(serviceId)) || STRATEGIC_AREAS[0];
};

export const getGroupForService = (serviceId: string): CoherentGroup | null => {
  const area = getAreaForService(serviceId);
  return area.coherentGroups.find((g) => g.serviceIds.includes(serviceId)) || null;
};

export const getServiceComplianceMeta = (id: string): ServiceComplianceMeta => {
  return (
    SERVICE_COMPLIANCE_META[id] || {
      sla: 'SLA Dedicado',
      complianceTags: ['Normas ABNT', 'Conformidade Legal', 'Laudo Técnico'],
    }
  );
};

export const getTagsForService = (id: string): string[] => {
  return getServiceComplianceMeta(id).complianceTags;
};

export const getServicesByIds = (ids: string[]) => {
  const map = new Map(SERVICES.map((s) => [s.id, s]));
  return ids.map((id) => map.get(id)).filter((s): s is typeof SERVICES[number] => Boolean(s));
};

export const GREENVERSE_DELIVERY_STAGES = [
  {
    step: '01',
    title: 'Diagnóstico e Especificação',
    description:
      'Levantamento das exigências técnicas, normativas e operacionais da unidade para estruturar escopo, matriz de risco e SLA.',
  },
  {
    step: '02',
    title: 'Homologação e Conexão',
    description:
      'Mobilização de engenheiros, empresas especializadas e fabricantes homologados conforme acervo técnico (ART/CAT) e compliance.',
  },
  {
    step: '03',
    title: 'Execução Assistida',
    description:
      'Coordenação integrada em campo com fiscalização técnica, conformidade documental e controle de prazos e entregas.',
  },
  {
    step: '04',
    title: 'Governança e Desempenho',
    description:
      'Acompanhamento contínuo por indicadores (KPIs), auditorias periódicas e ponto único de contato com a diretoria do cliente.',
  },
];
