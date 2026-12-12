import * as React from 'react';
import { useState, useMemo, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ArrowUpRight, ArrowRight, CheckCircle2, 
  HardHat, Leaf, Building2, Cpu, Truck, Briefcase,
  Layers, Search, PhoneCall, ChevronRight, ChevronLeft, ChevronDown,
  Check, X, Target, PanelRightOpen, Clock, ShieldCheck
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetDescription } from '@/components/ui/sheet';
import { SERVICES } from '../constants';
import { useLanguage } from '../i18n/LanguageContext';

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
  keyHighlights: string[];
}

export const STRATEGIC_AREAS: StrategicArea[] = [
  {
    id: 'engenharia-infraestrutura',
    number: '01',
    title: 'Engenharia & Infraestrutura',
    shortTitle: 'Engenharia & Infraestrutura',
    badgeLabel: 'Engenharia',
    description: 'Foco em engenharia industrial, construção, infraestrutura pesada, instalações e empreendimentos públicos e privados.',
    tagline: 'Foco em engenharia industrial, construção, infraestrutura pesada, instalações elétricas/hidráulicas, dragagem costeira e empreendimentos via concessões e PPPs.',
    icon: HardHat,
    accentColor: 'amber',
    colorClasses: {
      title: 'text-amber-700 dark:text-amber-400 group-hover:text-amber-600',
      arrow: 'text-amber-600 dark:text-amber-400 group-hover:text-amber-500',
      badge: 'bg-amber-500/10 text-amber-700 dark:text-amber-400 border-amber-500/30',
      iconBg: 'bg-amber-500/10 text-amber-600 dark:text-amber-400 group-hover:bg-amber-600 group-hover:text-white',
      iconText: 'text-amber-600 dark:text-amber-400',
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
    keyHighlights: ['Engenharia & NR-13', 'Obras, Retrofit & Instalações', 'Dragagem & Obras Costeiras', 'Concessões & PPPs'],
  },
  {
    id: 'ambiental-esg',
    number: '02',
    title: 'Ambiental, ESG & Energia',
    shortTitle: 'Ambiental, ESG & Energia',
    badgeLabel: 'Ambiental, ESG & Energia',
    description: 'Foco em conformidade ambiental, sustentabilidade, gestão de recursos naturais e soluções energéticas.',
    tagline: 'Foco em conformidade ambiental, economia circular, saneamento ETA/ETE, energias renováveis, mercado livre (ACL) e descarbonização corporativa.',
    icon: Leaf,
    accentColor: 'emerald',
    colorClasses: {
      title: 'text-emerald-700 dark:text-emerald-400 group-hover:text-emerald-600',
      arrow: 'text-emerald-600 dark:text-emerald-400 group-hover:text-emerald-500',
      badge: 'bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 border-emerald-500/30',
      iconBg: 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 group-hover:bg-emerald-600 group-hover:text-white',
      iconText: 'text-emerald-600 dark:text-emerald-400',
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
    keyHighlights: ['ESG & Economia Circular', 'Saneamento ETA/ETE', 'Renováveis & ACL', 'Descarbonização & Carbono'],
  },
  {
    id: 'facilities-seguranca-operacoes',
    number: '03',
    title: 'Facilities, Segurança & Operações',
    shortTitle: 'Facilities, Segurança & Operações',
    badgeLabel: 'Facilities & Operações',
    description: 'Foco em gestão integrada de instalações, manutenção predial e industrial, conservação, terceirização e proteção patrimonial.',
    tagline: 'Foco em gestão integrada de instalações, manutenção eletromecânica e de ativos (RCM/TPM), conservação, PMOC, terceirização e vigilância patrimonial.',
    icon: Building2,
    accentColor: 'blue',
    colorClasses: {
      title: 'text-blue-700 dark:text-blue-400 group-hover:text-blue-600',
      arrow: 'text-blue-600 dark:text-blue-400 group-hover:text-blue-500',
      badge: 'bg-blue-500/10 text-blue-700 dark:text-blue-400 border-blue-500/30',
      iconBg: 'bg-blue-500/10 text-blue-600 dark:text-blue-400 group-hover:bg-blue-600 group-hover:text-white',
      iconText: 'text-blue-600 dark:text-blue-400',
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
    keyHighlights: ['Facilities & Segurança 24/7', 'Manutenção Predial & Industrial', 'PMOC, Pintura, PRAD & CIP', 'Gestão de Ativos (RCM/TPM)'],
  },
  {
    id: 'logistica-transporte',
    number: '04',
    title: 'Logística & Transporte',
    shortTitle: 'Logística & Transporte',
    badgeLabel: 'Logística',
    description: 'Foco em logística integrada, infraestrutura de transportes, gestão de terminais e operações multimodais.',
    tagline: 'Foco em transporte multimodal, portos secos, terminais aeroportuários/portuários, malhas rodoviárias/ferroviárias e centros de distribuição.',
    icon: Truck,
    accentColor: 'cyan',
    colorClasses: {
      title: 'text-cyan-700 dark:text-cyan-400 group-hover:text-cyan-600',
      arrow: 'text-cyan-600 dark:text-cyan-400 group-hover:text-cyan-500',
      badge: 'bg-cyan-500/10 text-cyan-700 dark:text-cyan-400 border-cyan-500/30',
      iconBg: 'bg-cyan-500/10 text-cyan-600 dark:text-cyan-400 group-hover:bg-cyan-600 group-hover:text-white',
      iconText: 'text-cyan-600 dark:text-cyan-400',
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
    keyHighlights: ['Transporte Multimodal', 'Portos Secos, Portos & Aeroportos', 'Malha Rodo/Ferro/Hidroviária', 'CDs & Logística Reversa'],
  },
  {
    id: 'tecnologia-inteligencia',
    number: '05',
    title: 'Tecnologia & Inteligência',
    shortTitle: 'Tecnologia & Inteligência',
    badgeLabel: 'Tecnologia',
    description: 'Foco em transformação digital, automação, inteligência de dados, sistemas e tecnologias de monitoramento.',
    tagline: 'Foco em software, IA e cibersegurança, automação IoT/telemetria e digital twins, Business Intelligence preditivo e geotecnologia com drones.',
    icon: Cpu,
    accentColor: 'purple',
    colorClasses: {
      title: 'text-purple-700 dark:text-purple-400 group-hover:text-purple-600',
      arrow: 'text-purple-600 dark:text-purple-400 group-hover:text-purple-500',
      badge: 'bg-purple-500/10 text-purple-700 dark:text-purple-400 border-purple-500/30',
      iconBg: 'bg-purple-500/10 text-purple-600 dark:text-purple-400 group-hover:bg-purple-600 group-hover:text-white',
      iconText: 'text-purple-600 dark:text-purple-400',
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
    keyHighlights: ['Software, IA & Cibersegurança', 'IoT, Telemetria & Digital Twins', 'BI & Análise Preditiva', 'Geotecnologia & UAVs'],
  },
  {
    id: 'gestao-corporativa-governanca-compliance',
    number: '06',
    title: 'Gestão Corporativa, Governança & Compliance',
    shortTitle: 'Gestão Corporativa, Governança & Compliance',
    badgeLabel: 'Gestão & Compliance',
    description: 'Foco em estratégia empresarial, integração de operações, gestão de fornecedores, estruturação de negócios e conformidade corporativa.',
    tagline: 'Foco em consultoria C-Level, MSP/BPO, procurement, gestão de contratos e PMO, compliance e riscos, Comex, ativos imobiliários e consórcios.',
    icon: Briefcase,
    accentColor: 'indigo',
    colorClasses: {
      title: 'text-indigo-700 dark:text-indigo-400 group-hover:text-indigo-600',
      arrow: 'text-indigo-600 dark:text-indigo-400 group-hover:text-indigo-500',
      badge: 'bg-indigo-500/10 text-indigo-700 dark:text-indigo-400 border-indigo-500/30',
      iconBg: 'bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 group-hover:bg-indigo-600 group-hover:text-white',
      iconText: 'text-indigo-600 dark:text-indigo-400',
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
    keyHighlights: ['Consultoria, MSP/BPO & PMO', 'Procurement & Fornecedores', 'Compliance, Comex & Ativos', 'Consórcios & Joint Ventures'],
  },
];

// Helper to look up which strategic area a service belongs to
export const getAreaForService = (serviceId: string): StrategicArea => {
  return STRATEGIC_AREAS.find((area) => area.serviceIds.includes(serviceId)) || STRATEGIC_AREAS[0];
};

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

export const getServiceComplianceMeta = (id: string): ServiceComplianceMeta => {
  return (
    SERVICE_COMPLIANCE_META[id] || {
      sla: 'SLA Dedicado',
      complianceTags: ['Normas ABNT', 'Conformidade Legal', 'Laudo Técnico'],
    }
  );
};

// Tags helper for every service (exposes Compliance & SLA tags for search and cards)
export const getTagsForService = (id: string): string[] => {
  return getServiceComplianceMeta(id).complianceTags;
};

// Component that highlights matched keywords inside any text
export const HighlightText: React.FC<{ text: string; query: string; className?: string }> = ({ 
  text, 
  query, 
  className = '' 
}) => {
  if (!query || !query.trim()) {
    return <span className={className}>{text}</span>;
  }

  const trimmed = query.trim();
  const escaped = trimmed.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

  try {
    const regex = new RegExp(`(${escaped})`, 'gi');
    const parts = text.split(regex);

    return (
      <span className={className}>
        {parts.map((part, i) =>
          regex.test(part) ? (
            <mark
              key={i}
              className="bg-amber-300 dark:bg-amber-400/30 text-amber-950 dark:text-amber-200 font-extrabold px-1 py-0.5 rounded shadow-2xs border border-amber-400/40"
            >
              {part}
            </mark>
          ) : (
            <React.Fragment key={i}>{part}</React.Fragment>
          )
        )}
      </span>
    );
  } catch {
    return <span className={className}>{text}</span>;
  }
};

// Helper that detects exactly why a service matched the search query
export const getMatchReason = (service: typeof SERVICES[0], query: string) => {
  if (!query || !query.trim()) return null;
  const q = query.toLowerCase().trim();

  // 1. Tag match
  const tags = getTagsForService(service.id);
  const matchedTag = tags.find((t) => t.toLowerCase().includes(q));
  if (matchedTag) {
    return {
      type: 'Tag / Competência',
      snippet: matchedTag,
      inTag: true
    };
  }

  // 2. Title match
  if (service.title.toLowerCase().includes(q)) {
    return {
      type: 'Título do Serviço',
      snippet: service.title,
      inTitle: true
    };
  }

  // 3. Details match
  for (const group of service.details || []) {
    if (group.category?.toLowerCase().includes(q)) {
      return {
        type: 'Pilar Técnico',
        snippet: group.category,
        inDetails: true
      };
    }
    const matchedItem = group.items?.find((item: string) => item.toLowerCase().includes(q));
    if (matchedItem) {
      return {
        type: 'Escopo Detalhado',
        snippet: matchedItem,
        inDetails: true
      };
    }
  }

  // 4. Description match
  if (service.description.toLowerCase().includes(q)) {
    return {
      type: 'Descrição do Serviço',
      snippet: service.description,
      inDesc: true
    };
  }

  // 5. Area match
  const area = getAreaForService(service.id);
  if (area.title.toLowerCase().includes(q) || area.shortTitle.toLowerCase().includes(q)) {
    return {
      type: 'Área Estratégica',
      snippet: area.shortTitle,
      inArea: true
    };
  }

  return {
    type: 'Catálogo de Serviços',
    snippet: query
  };
};

export const SolutionsSection: React.FC = () => {
  const { t } = useLanguage();
  const [selectedAreaId, setSelectedAreaId] = useState<string>(STRATEGIC_AREAS[0].id);
  const [searchAreaFilter, setSearchAreaFilter] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [previewService, setPreviewService] = useState<typeof SERVICES[0] | null>(null);
  const [expandedPillars, setExpandedPillars] = useState<Record<number, boolean>>({ 0: true, 1: true });
  const searchInputRef = useRef<HTMLInputElement>(null);

  const isSearchActive = Boolean(searchQuery.trim());
  const effectiveAreaId = isSearchActive ? searchAreaFilter : selectedAreaId;

  // Open side drawer and auto-expand first 2 pillars (plus any pillar matching active search query)
  const openServiceDrawer = (service: typeof SERVICES[0], overrideQuery?: string) => {
    const q = (overrideQuery ?? searchQuery).toLowerCase().trim();
    const initialExpanded: Record<number, boolean> = {};
    (service.details || []).forEach((group: any, idx: number) => {
      const matchesGroup =
        q &&
        (group.category?.toLowerCase().includes(q) ||
          group.items?.some((it: string) => it.toLowerCase().includes(q)));
      if (idx < 2 || matchesGroup) {
        initialExpanded[idx] = true;
      }
    });
    setExpandedPillars(initialExpanded);
    setPreviewService(service);
  };

  // Listen for external open-service-drawer events (e.g. from Hero Search) to avoid page switch
  useEffect(() => {
    const handleExternalOpen = (e: Event) => {
      const customEvent = e as CustomEvent<{ serviceId?: string; query?: string }>;
      const serviceId = customEvent.detail?.serviceId;
      if (!serviceId) return;
      const found = SERVICES.find((s) => s.id === serviceId);
      if (!found) return;
      const area = getAreaForService(found.id);
      setSelectedAreaId(area.id);
      setSearchAreaFilter('all');
      if (customEvent.detail?.query) {
        setSearchQuery(customEvent.detail.query);
      }
      openServiceDrawer(found, customEvent.detail?.query);
    };

    window.addEventListener('greenverse:open-service-drawer', handleExternalOpen);
    return () => window.removeEventListener('greenverse:open-service-drawer', handleExternalOpen);
  }, []);

  // Keyboard shortcut "/" focuses the services instant search bar when outside text inputs
  useEffect(() => {
    const handleSlashShortcut = (e: KeyboardEvent) => {
      if (
        e.key === '/' &&
        document.activeElement?.tagName !== 'INPUT' &&
        document.activeElement?.tagName !== 'TEXTAREA'
      ) {
        const sectionEl = document.getElementById('servicos');
        if (sectionEl) {
          const rect = sectionEl.getBoundingClientRect();
          if (rect.top < window.innerHeight && rect.bottom > 0) {
            e.preventDefault();
            searchInputRef.current?.focus();
          }
        }
      }
    };
    window.addEventListener('keydown', handleSlashShortcut);
    return () => window.removeEventListener('keydown', handleSlashShortcut);
  }, []);

  // Active strategic area data
  const activeArea = useMemo(() => {
    return STRATEGIC_AREAS.find((a) => a.id === effectiveAreaId) || null;
  }, [effectiveAreaId]);

  // Total matches across the entire catalog (regardless of active category filter)
  const totalMatchesAcrossCatalog = useMemo(() => {
    if (!searchQuery.trim()) return SERVICES.length;
    const q = searchQuery.toLowerCase().trim();
    return SERVICES.filter((service) => {
      const area = getAreaForService(service.id);
      const matchTitle = service.title.toLowerCase().includes(q);
      const matchDesc = service.description.toLowerCase().includes(q);
      const meta = getServiceComplianceMeta(service.id);
      const matchTags =
        meta.sla.toLowerCase().includes(q) ||
        meta.complianceTags.some((tag) => tag.toLowerCase().includes(q));
      const matchDetails = service.details?.some((d: any) =>
        d.category?.toLowerCase().includes(q) ||
        d.items?.some((it: string) => it.toLowerCase().includes(q))
      );
      const areaMatch = 
        area.title.toLowerCase().includes(q) ||
        area.shortTitle.toLowerCase().includes(q) ||
        area.description.toLowerCase().includes(q) ||
        area.keyHighlights.some((h) => h.toLowerCase().includes(q));

      return areaMatch || matchTitle || matchDesc || matchTags || matchDetails;
    }).length;
  }, [searchQuery]);

  // Calculate live matching service counts for each strategic area while typing
  const areaMatchCounts = useMemo(() => {
    const q = searchQuery.toLowerCase().trim();
    const counts: Record<string, number> = {};

    STRATEGIC_AREAS.forEach((area) => {
      if (!q) {
        counts[area.id] = area.serviceIds.length;
        return;
      }

      const areaSelfMatch = 
        area.title.toLowerCase().includes(q) ||
        area.shortTitle.toLowerCase().includes(q) ||
        area.description.toLowerCase().includes(q) ||
        area.keyHighlights.some((h) => h.toLowerCase().includes(q));

      const matchingServicesInArea = SERVICES.filter((s) => {
        if (!area.serviceIds.includes(s.id)) return false;
        if (areaSelfMatch) return true;
        const matchTitle = s.title.toLowerCase().includes(q);
        const matchDesc = s.description.toLowerCase().includes(q);
        const meta = getServiceComplianceMeta(s.id);
        const matchTags =
          meta.sla.toLowerCase().includes(q) ||
          meta.complianceTags.some((t) => t.toLowerCase().includes(q));
        const matchDetails = s.details?.some((d: any) =>
          d.category?.toLowerCase().includes(q) ||
          d.items?.some((it: string) => it.toLowerCase().includes(q))
        );
        return matchTitle || matchDesc || matchTags || matchDetails;
      });

      counts[area.id] = matchingServicesInArea.length;
    });

    return counts;
  }, [searchQuery]);

  // Total matching strategic areas
  const matchingAreasCount = useMemo(() => {
    return STRATEGIC_AREAS.filter((area) => (areaMatchCounts[area.id] || 0) > 0).length;
  }, [areaMatchCounts]);

  // Filtered services based on active tab / search query, ordered by category & item order
  const filteredServices = useMemo(() => {
    const q = searchQuery.toLowerCase().trim();
    const areaOrderMap = new Map<string, number>();
    let seq = 0;
    STRATEGIC_AREAS.forEach((a) => {
      a.serviceIds.forEach((sid) => {
        areaOrderMap.set(sid, seq++);
      });
    });

    return SERVICES.filter((service) => {
      const area = getAreaForService(service.id);

      if (effectiveAreaId !== 'all' && !area.serviceIds.includes(service.id)) {
        return false;
      }

      if (!q) return true;

      const areaMatch = 
        area.title.toLowerCase().includes(q) ||
        area.shortTitle.toLowerCase().includes(q) ||
        area.description.toLowerCase().includes(q) ||
        area.keyHighlights.some((h) => h.toLowerCase().includes(q));

      const matchTitle = service.title.toLowerCase().includes(q);
      const matchDesc = service.description.toLowerCase().includes(q);
      const meta = getServiceComplianceMeta(service.id);
      const matchTags =
        meta.sla.toLowerCase().includes(q) ||
        meta.complianceTags.some((tag) => tag.toLowerCase().includes(q));
      const matchDetails = service.details?.some((d: any) =>
        d.category?.toLowerCase().includes(q) ||
        d.items?.some((it: string) => it.toLowerCase().includes(q))
      );

      return areaMatch || matchTitle || matchDesc || matchTags || matchDetails;
    }).sort((a, b) => (areaOrderMap.get(a.id) ?? 999) - (areaOrderMap.get(b.id) ?? 999));
  }, [effectiveAreaId, searchQuery]);

  // Handle typing in search bar
  const handleSearchChange = (value: string) => {
    if (!searchQuery.trim() && value.trim()) {
      setSearchAreaFilter('all');
    }
    setSearchQuery(value);
  };

  // Smooth scroll to #contato with contextual service prefill
  const handleScrollToContact = (serviceTitle?: string) => {
    const el = document.getElementById('contato');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
      setTimeout(() => {
        const textarea = document.querySelector<HTMLTextAreaElement>('#contato textarea');
        if (textarea && serviceTitle) {
          textarea.value = `Olá! Gostaria de solicitar proposta e estruturar uma demanda técnica para: ${serviceTitle}.`;
          textarea.focus();
        }
      }, 400);
    }
  };

  return (
    <section id="servicos" className="py-24 lg:py-32 bg-background relative overflow-hidden scroll-mt-20">
      
      {/* Decorative Wave Background Lines (as seen in the reference concept image) */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden opacity-45 dark:opacity-20 z-0">
        <svg
          className="w-full h-full min-w-[1200px]"
          viewBox="0 0 1440 900"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M-100 480 C 240 320, 600 580, 1000 420 C 1250 320, 1450 360, 1600 390"
            stroke="currentColor"
            className="text-primary/20"
            strokeWidth="1.5"
            strokeDasharray="4 4"
          />
          <path
            d="M-80 510 C 260 360, 620 610, 1020 450 C 1270 350, 1470 380, 1620 410"
            stroke="currentColor"
            className="text-blue-500/25"
            strokeWidth="1.5"
          />
          <path
            d="M-60 540 C 280 400, 640 640, 1040 480 C 1290 380, 1490 400, 1640 430"
            stroke="currentColor"
            className="text-emerald-500/20"
            strokeWidth="1.2"
          />
          <path
            d="M-40 570 C 300 440, 660 670, 1060 510 C 1310 410, 1510 420, 1660 450"
            stroke="currentColor"
            className="text-primary/15"
            strokeWidth="1.5"
          />
        </svg>
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="max-w-3xl mb-10">
          <p className="text-xs font-semibold uppercase tracking-widest text-primary mb-3">
            {t.servicesSection.badge || 'PORTFÓLIO DE SOLUÇÕES'} · {STRATEGIC_AREAS.length} Categorias · {SERVICES.length} Serviços
          </p>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-foreground leading-[1.15] text-balance">
            {t.servicesSection.title}{' '}
            <span className="text-primary">{t.servicesSection.titleHighlight || 'Um modelo para conectar capacidades.'}</span>
          </h2>
          <p className="text-muted-foreground text-base sm:text-lg mt-3.5 leading-relaxed font-normal">
            {t.servicesSection.lead || 'Cada demanda exige competências diferentes. Nosso papel é entender a necessidade, estruturar o caminho, conectar as partes adequadas e apoiar o acompanhamento conforme o escopo contratado.'}
          </p>
        </div>

        {/* Minimalist Animated Continuous Ribbon (Preserved) */}
        <div className="w-screen relative left-1/2 right-1/2 -ml-[50vw] -mr-[50vw] overflow-hidden py-3 mb-10 bg-emerald-700 text-white select-none shadow-xs">
          <motion.div
            className="flex whitespace-nowrap text-xs sm:text-sm font-medium tracking-wide text-white"
            animate={{ x: ['0%', '-50%'] }}
            transition={{
              repeat: Infinity,
              ease: 'linear',
              duration: 35,
            }}
          >
            <div className="flex shrink-0 items-center gap-8 pr-8">
              <span>Facilities | Segurança | Manutenção | Paisagismo | Conservação | Ambiental | Serviços Técnicos | Apoio Operacional</span>
              <span className="text-emerald-300 font-bold">•</span>
              <span>Facilities | Segurança | Manutenção | Paisagismo | Conservação | Ambiental | Serviços Técnicos | Apoio Operacional</span>
              <span className="text-emerald-300 font-bold">•</span>
            </div>
            <div className="flex shrink-0 items-center gap-8 pr-8" aria-hidden="true">
              <span>Facilities | Segurança | Manutenção | Paisagismo | Conservação | Ambiental | Serviços Técnicos | Apoio Operacional</span>
              <span className="text-emerald-300 font-bold">•</span>
              <span>Facilities | Segurança | Manutenção | Paisagismo | Conservação | Ambiental | Serviços Técnicos | Apoio Operacional</span>
              <span className="text-emerald-300 font-bold">•</span>
            </div>
          </motion.div>
        </div>

        {/* HYBRID CONTROL BAR: Instant Search + Category Tabs (Instant Filtering) */}
        <div className="mb-8 rounded-2xl border border-border/80 bg-card p-4 sm:p-5 shadow-xs">
          {/* Row 1: Instant Search Bar with Shortcut Hint & Live Metrics */}
          <div className="flex flex-col lg:flex-row lg:items-center gap-3 mb-3.5">
            <div className="relative flex-1 flex items-center bg-background rounded-xl border border-border focus-within:border-primary focus-within:ring-3 focus-within:ring-primary/10 transition-all px-3.5 py-2">
              <Search className="h-4.5 w-4.5 text-primary shrink-0 mr-2.5" />
              <input
                ref={searchInputRef}
                type="text"
                value={searchQuery}
                onChange={(e) => handleSearchChange(e.target.value)}
                placeholder="Filtrar instantaneamente por serviço, norma (NR-13, ISO, LGPD, ANVISA) ou SLA..."
                className="w-full bg-transparent py-1 text-sm text-foreground placeholder:text-muted-foreground/75 focus:outline-none"
              />
              {searchQuery ? (
                <button
                  type="button"
                  onClick={() => {
                    setSearchQuery('');
                    setSearchAreaFilter('all');
                    searchInputRef.current?.focus();
                  }}
                  className="px-2 py-1 ml-1 rounded-lg text-muted-foreground hover:text-foreground hover:bg-muted transition-colors flex items-center gap-1 text-xs font-medium shrink-0"
                  title="Limpar busca"
                >
                  <X className="h-3.5 w-3.5" />
                  <span className="hidden sm:inline">Limpar</span>
                </button>
              ) : (
                <kbd className="hidden md:inline-flex items-center px-1.5 py-0.5 mr-2 rounded border border-border bg-muted/60 text-[10px] font-mono text-muted-foreground shrink-0">
                  /
                </kbd>
              )}
              <div className="hidden sm:flex items-center gap-1.5 pl-3 ml-1 border-l border-border/80 text-xs font-mono tabular-nums text-muted-foreground shrink-0">
                <span className={`font-bold ${isSearchActive && filteredServices.length > 0 ? 'text-amber-600 dark:text-amber-400' : 'text-foreground'}`}>
                  {filteredServices.length}
                </span>
                <span>
                  {filteredServices.length === 1 ? 'serviço' : 'serviços'}
                  {isSearchActive ? ` · ${matchingAreasCount} cat.` : ''}
                </span>
              </div>
            </div>
          </div>

          {/* Row 2: Quick Norm & SLA Shortcuts */}
          <div className="flex flex-wrap items-center gap-1.5 pb-4 mb-4 border-b border-border/60 text-xs text-muted-foreground">
            <span className="font-medium text-foreground/75 mr-1">Normas & SLA:</span>
            {['NR-13', 'ISO 14001', 'PGRS', 'PMOC', 'ANVISA', '24/7', 'LGPD', 'ANAC', 'PPPs', 'IoT', 'ESG', 'Compliance'].map((chip) => {
              const isSelected = searchQuery.toLowerCase() === chip.toLowerCase();
              return (
                <button
                  key={chip}
                  type="button"
                  onClick={() => handleSearchChange(isSelected ? '' : chip)}
                  className={`px-2.5 py-1 rounded-lg border text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                    isSelected
                      ? 'bg-amber-500 text-slate-950 border-amber-600 font-bold'
                      : 'bg-muted/40 hover:bg-muted text-foreground/80 border-border/60 hover:border-primary/40'
                  }`}
                >
                  {chip}
                </button>
              );
            })}
          </div>

          {/* Row 3: Category Filter Tabs (Instant Filtering across 6 Categories + Todas) */}
          <div>
            <div className="flex flex-wrap items-center justify-between gap-2 mb-2.5">
              <span className="text-xs font-semibold text-muted-foreground">
                {isSearchActive
                  ? `Categorias com correspondência (${matchingAreasCount} de ${STRATEGIC_AREAS.length}):`
                  : 'Abas de categoria (filtragem instantânea):'}
              </span>

              <button
                type="button"
                onClick={() => {
                  if (isSearchActive) {
                    setSearchAreaFilter('all');
                  } else {
                    setSelectedAreaId(selectedAreaId === 'all' ? STRATEGIC_AREAS[0].id : 'all');
                  }
                }}
                className={`text-xs font-semibold px-2.5 py-1 rounded-lg border transition-colors whitespace-nowrap shrink-0 flex items-center gap-1.5 ${
                  effectiveAreaId === 'all'
                    ? isSearchActive
                      ? 'bg-amber-500/20 text-amber-900 dark:text-amber-200 border-amber-500/40'
                      : 'bg-primary text-primary-foreground border-primary'
                    : 'bg-background text-muted-foreground hover:text-foreground border-border/80 hover:bg-muted/60'
                }`}
              >
                <Layers className="h-3.5 w-3.5" />
                <span>
                  {isSearchActive
                    ? `Todas as categorias (${totalMatchesAcrossCatalog})`
                    : `Todas (${SERVICES.length})`}
                </span>
              </button>
            </div>

            <div
              role="tablist"
              aria-label="Abas de categorias estratégicas de serviços"
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2"
            >
              {STRATEGIC_AREAS.map((area) => {
                const AreaIcon = area.icon;
                const isSelected = effectiveAreaId === area.id;
                const count = areaMatchCounts[area.id] ?? area.serviceIds.length;
                const hasMatches = count > 0;

                return (
                  <button
                    key={area.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    disabled={isSearchActive && !hasMatches}
                    onClick={() => {
                      if (isSearchActive) {
                        setSearchAreaFilter(isSelected ? 'all' : area.id);
                      } else {
                        setSelectedAreaId(area.id);
                      }
                    }}
                    className={`group flex items-center justify-between gap-2.5 px-3.5 py-2.5 rounded-xl border text-left transition-all duration-150 ${
                      isSearchActive && !hasMatches
                        ? 'opacity-35 border-border/40 bg-muted/20 cursor-not-allowed'
                        : isSelected
                        ? `${area.colorClasses.cardActiveBorder} shadow-2xs`
                        : 'border-border/70 bg-background hover:bg-muted/50 hover:border-border cursor-pointer'
                    }`}
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      <div
                        className={`w-7 h-7 rounded-lg flex items-center justify-center shrink-0 transition-colors ${
                          isSelected ? 'bg-primary text-primary-foreground' : area.colorClasses.iconBg
                        }`}
                      >
                        <AreaIcon className="h-3.5 w-3.5" />
                      </div>
                      <span
                        className={`text-xs sm:text-sm font-semibold truncate ${
                          isSelected ? 'text-foreground' : 'text-foreground/85 group-hover:text-foreground'
                        }`}
                      >
                        {area.number}. {area.title}
                      </span>
                    </div>

                    <span
                      className={`text-xs font-mono tabular-nums font-bold px-2 py-0.5 rounded-md shrink-0 ${
                        isSearchActive && hasMatches
                          ? 'bg-amber-500/20 text-amber-900 dark:text-amber-300'
                          : isSelected
                          ? 'bg-primary/15 text-primary'
                          : 'bg-muted text-muted-foreground'
                      }`}
                    >
                      {count}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Search Active Context Bar */}
          {isSearchActive && (
            <motion.div
              initial={{ opacity: 0, y: -4 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.15 }}
              className="mt-4 pt-3.5 border-t border-amber-500/30 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 text-xs"
            >
              <div className="flex items-center gap-2 text-foreground">
                <Target className="h-4 w-4 text-amber-600 shrink-0" />
                <span>
                  Exibindo <strong className="tabular-nums">{filteredServices.length}</strong>{' '}
                  {filteredServices.length === 1 ? 'serviço correspondente' : 'serviços correspondentes'} para{' '}
                  <strong className="underline decoration-amber-500 underline-offset-2">"{searchQuery}"</strong>
                  {activeArea ? ` em ${activeArea.title}` : ' em todo o catálogo'}
                </span>
              </div>
              <button
                type="button"
                onClick={() => {
                  setSearchQuery('');
                  setSearchAreaFilter('all');
                }}
                className="text-xs font-semibold text-primary hover:underline self-start sm:self-auto shrink-0"
              >
                Voltar à navegação por abas
              </button>
            </motion.div>
          )}
        </div>

        {/* ACTIVE CATEGORY CONTEXT HEADER (Compact single band) */}
        <AnimatePresence mode="wait">
          {activeArea && (
            <motion.div
              key={activeArea.id}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.16 }}
              className="mb-6 p-5 sm:p-6 rounded-2xl border border-border/80 bg-muted/25 flex flex-col lg:flex-row lg:items-center justify-between gap-5"
            >
              <div className="space-y-2 max-w-3xl">
                <div className="flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
                  <span className={`font-semibold ${activeArea.colorClasses.iconText}`}>
                    Categoria {activeArea.number}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span className="tabular-nums">{activeArea.serviceIds.length} serviços especializados</span>
                </div>

                <h3 className="text-xl sm:text-2xl font-bold text-foreground flex items-center gap-2.5">
                  <activeArea.icon className={`h-5 w-5 shrink-0 ${activeArea.colorClasses.iconText}`} />
                  <span>{activeArea.title}</span>
                </h3>

                <p className="text-sm text-muted-foreground leading-relaxed">
                  {activeArea.tagline}
                </p>

                <div className="flex flex-wrap items-center gap-x-3 gap-y-1 pt-1 text-xs text-foreground/80">
                  {activeArea.keyHighlights.map((hl, hIdx) => (
                    <span key={hIdx} className="inline-flex items-center gap-1.5">
                      <Check className={`h-3.5 w-3.5 shrink-0 ${activeArea.colorClasses.iconText}`} />
                      <span>{hl}</span>
                    </span>
                  ))}
                </div>
              </div>

              <div className="shrink-0 flex flex-wrap items-center gap-2.5">
                <Button
                  onClick={() => handleScrollToContact(activeArea.title)}
                  className="font-semibold shadow-xs whitespace-nowrap"
                >
                  <PhoneCall className="h-4 w-4 mr-2" />
                  <span>Estruturar Demanda</span>
                </Button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Empty Search State */}
        {filteredServices.length === 0 && (
          <div className="py-16 text-center border rounded-2xl bg-card border-dashed border-border mb-12">
            <Layers className="h-10 w-10 mx-auto text-muted-foreground mb-3 opacity-60" />
            <h4 className="text-base font-bold text-foreground mb-1">Nenhum serviço correspondente</h4>
            <p className="text-xs text-muted-foreground max-w-md mx-auto mb-4">
              Não encontramos resultados para <strong>"{searchQuery}"</strong>{activeArea ? ` dentro de ${activeArea.title}` : ''}. Tente outros termos ou explore todas as categorias.
            </p>
            <div className="flex items-center justify-center gap-3">
              <Button
                variant="outline"
                size="sm"
                onClick={() => {
                  setSearchQuery('');
                  setSearchAreaFilter('all');
                }}
              >
                Limpar Busca
              </Button>
              {isSearchActive && searchAreaFilter !== 'all' && (
                <Button
                  size="sm"
                  onClick={() => setSearchAreaFilter('all')}
                >
                  Buscar em Todas as Categorias
                </Button>
              )}
            </div>
          </div>
        )}

        {/* LEAN MODULAR CARDS WITH COMPLIANCE & SLA TAGS (Instant filtering, Drawer on click) */}
        <AnimatePresence mode="wait">
          <motion.div
            key={`${effectiveAreaId}-${searchQuery.trim() ? 'search' : 'tab'}`}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.16 }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4"
          >
            {filteredServices.map((service, idx) => {
              const Icon = service.icon;
              const area = getAreaForService(service.id);
              const meta = getServiceComplianceMeta(service.id);
              const matchReason = isSearchActive ? getMatchReason(service, searchQuery) : null;
              const pillarsCount = service.details?.length || 0;
              const isSlaMatched =
                isSearchActive && meta.sla.toLowerCase().includes(searchQuery.toLowerCase().trim());

              return (
                <motion.div
                  key={service.id}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.18,
                    delay: Math.min((idx % 8) * 0.025, 0.15),
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className="relative"
                >
                  {/* Animated luminous outer glow aura behind matched service cards */}
                  {isSearchActive && (
                    <motion.div
                      aria-hidden="true"
                      animate={{ opacity: [0.35, 0.75, 0.35] }}
                      transition={{ duration: 2.6, repeat: Infinity, ease: 'easeInOut' }}
                      className="pointer-events-none -inset-0.5 absolute rounded-2xl bg-gradient-to-r from-amber-400/40 via-emerald-400/35 to-amber-500/40 blur-md z-0"
                    />
                  )}

                  {/* Lean Card: Click opens Side Scope Drawer directly */}
                  <Card
                    role="button"
                    tabIndex={0}
                    onClick={() => openServiceDrawer(service)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        openServiceDrawer(service);
                      }
                    }}
                    className={`h-full flex flex-col justify-between p-4.5 rounded-2xl border bg-card shadow-xs hover:shadow-xl hover:scale-105 relative hover:z-20 transition-all duration-200 ease-out transform-gpu group overflow-hidden z-10 cursor-pointer text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary ${
                      isSearchActive
                        ? 'border-amber-500 ring-2 ring-amber-400/60 bg-gradient-to-b from-amber-500/[0.07] via-card to-card shadow-[0_10px_30px_-8px_rgba(245,158,11,0.35)]'
                        : `border-border/80 ${area.colorClasses.cardBorderHover}`
                    }`}
                  >
                    {/* Animated diagonal light-shimmer sweep across matched cards */}
                    {isSearchActive && (
                      <motion.div
                        aria-hidden="true"
                        initial={{ x: '-130%' }}
                        animate={{ x: '240%' }}
                        transition={{
                          duration: 1.8,
                          delay: (idx % 4) * 0.15,
                          repeat: Infinity,
                          repeatDelay: 3.2,
                          ease: 'easeInOut',
                        }}
                        className="pointer-events-none absolute inset-y-0 w-1/2 bg-gradient-to-r from-transparent via-amber-300/30 dark:via-amber-400/20 to-transparent -skew-x-12 z-0"
                      />
                    )}

                    <div className="relative z-10">
                      {/* Evident Match Indicator on Matched Cards */}
                      {isSearchActive && matchReason && (
                        <div className="mb-2.5 px-2.5 py-1 rounded-lg bg-amber-500/15 border border-amber-500/35 text-amber-950 dark:text-amber-200 text-[10px] font-bold flex items-center justify-between gap-1.5">
                          <span className="truncate">Resultado correspondente</span>
                          <span className="font-mono uppercase tracking-wider shrink-0 font-extrabold">
                            {matchReason.type}
                          </span>
                        </div>
                      )}

                      {/* Top row: Category label + SLA indicator */}
                      <div className="flex items-center justify-between gap-2 mb-3">
                        <span className={`text-[11px] font-semibold truncate ${area.colorClasses.iconText}`}>
                          {area.number} · {area.badgeLabel}
                        </span>

                        <span
                          className={`inline-flex items-center gap-1 text-[10px] font-mono tabular-nums font-semibold px-2 py-0.5 rounded-md border shrink-0 ${
                            isSlaMatched
                              ? 'bg-amber-500 text-slate-950 border-amber-600 font-extrabold'
                              : 'bg-muted/60 text-foreground/80 border-border/70'
                          }`}
                        >
                          <Clock className="h-3 w-3 shrink-0 opacity-75" />
                          <HighlightText text={meta.sla} query={searchQuery} />
                        </span>
                      </div>

                      {/* Icon and Title */}
                      <div className="flex items-start gap-2.5 mb-2">
                        <div className={`w-8 h-8 rounded-lg shrink-0 flex items-center justify-center transition-transform duration-200 group-hover:scale-105 ${
                          isSearchActive
                            ? 'bg-amber-500/20 text-amber-700 dark:text-amber-300 border border-amber-500/30'
                            : area.colorClasses.iconBg
                        }`}>
                          <Icon className="h-4 w-4" />
                        </div>
                        <h3 className={`text-sm font-bold leading-snug transition-colors ${
                          isSearchActive ? 'text-foreground group-hover:text-amber-600' : area.colorClasses.title
                        }`}>
                          <HighlightText text={service.title} query={searchQuery} />
                        </h3>
                      </div>

                      {/* Highlighted Match Snippet Callout (when matched inside technical scope) */}
                      {isSearchActive && matchReason?.inDetails && matchReason.snippet && (
                        <div className="mb-2.5 p-2 rounded-lg bg-amber-500/10 dark:bg-amber-950/40 border border-amber-500/30 text-[11px]">
                          <span className="text-[10px] font-mono font-bold uppercase tracking-wide text-amber-800 dark:text-amber-300 block mb-0.5">
                            Escopo correspondente:
                          </span>
                          <p className="text-foreground/90 font-medium italic line-clamp-2">
                            "<HighlightText text={matchReason.snippet} query={searchQuery} />"
                          </p>
                        </div>
                      )}

                      {/* Lean 2-line Description */}
                      <p className="text-xs text-muted-foreground leading-relaxed line-clamp-2 mb-3 font-normal">
                        <HighlightText text={service.description} query={searchQuery} />
                      </p>

                      {/* Compliance & Regulatory Tags */}
                      <div className="flex flex-wrap gap-1.5 mb-3.5">
                        {meta.complianceTags.map((tag, tIdx) => {
                          const isTagMatched = isSearchActive && tag.toLowerCase().includes(searchQuery.toLowerCase().trim());
                          return (
                            <span
                              key={tIdx}
                              className={`inline-flex items-center gap-1 text-[10px] px-2 py-0.5 rounded-md border transition-colors ${
                                isTagMatched
                                  ? 'bg-amber-500 text-slate-950 font-extrabold border-amber-600 shadow-xs'
                                  : 'bg-muted/50 text-foreground/80 border-border/60 font-medium'
                              }`}
                            >
                              <ShieldCheck className="h-2.5 w-2.5 shrink-0 opacity-70" />
                              <HighlightText text={tag} query={searchQuery} />
                            </span>
                          );
                        })}
                      </div>
                    </div>

                    {/* Lean Card Footer: Opens Drawer (No Page Switch) */}
                    <div className="pt-2.5 border-t border-border/60 flex items-center justify-between gap-2 relative z-10">
                      <span className={`text-xs font-semibold inline-flex items-center gap-1.5 ${area.colorClasses.iconText} group-hover:underline`}>
                        <PanelRightOpen className="h-3.5 w-3.5 shrink-0" />
                        <span>Abrir Escopo</span>
                        {pillarsCount > 0 && (
                          <span className="text-[10px] font-mono tabular-nums text-muted-foreground">
                            ({pillarsCount})
                          </span>
                        )}
                      </span>

                      <ArrowUpRight className="h-4 w-4 text-muted-foreground group-hover:text-primary group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                    </div>
                  </Card>
                </motion.div>
              );
            })}
          </motion.div>
        </AnimatePresence>

        {/* Bottom Contextual Actions */}
        <div className="mt-12 text-center">
          <div className="inline-flex flex-col sm:flex-row items-center gap-3">
            {isSearchActive ? (
              <Button
                onClick={() => {
                  setSearchQuery('');
                  setSearchAreaFilter('all');
                }}
                size="lg"
                className="px-8 py-3 rounded-2xl font-bold text-sm bg-primary text-primary-foreground shadow-md hover:shadow-lg hover:opacity-95 transition-all"
              >
                <span>Voltar às Categorias</span>
                <ArrowRight className="h-4 w-4 ml-2" />
              </Button>
            ) : (
              <Button
                onClick={() => handleScrollToContact(activeArea ? activeArea.title : 'Demanda Integrada Multi-Áreas')}
                size="lg"
                className="px-8 py-3 rounded-2xl font-bold text-sm bg-primary text-primary-foreground shadow-md hover:shadow-lg hover:opacity-95 transition-all"
              >
                <span>Solicitar Estruturação de Demanda</span>
                <ArrowRight className="h-4 w-4 ml-2" />
              </Button>
            )}

            <Button
              variant="outline"
              size="lg"
              onClick={() => {
                const el = document.getElementById('contato');
                el?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="px-6 py-3 rounded-2xl font-semibold text-sm border-border hover:bg-muted"
            >
              Falar com um Especialista
            </Button>
          </div>
          <p className="text-xs text-muted-foreground mt-3 font-normal">
            Soluções estruturadas conforme as diretrizes regulatórias e operacionais de cada cliente.
          </p>
        </div>

      </div>

      {/* DRAWER LATERAL (GAVETA DE ESCOPO) — Sem troca de página */}
      <Sheet open={!!previewService} onOpenChange={(open) => !open && setPreviewService(null)}>
        <SheetContent side="right" className="w-full sm:max-w-xl lg:max-w-2xl p-0 flex flex-col overflow-hidden">
          {previewService && (() => {
            const area = getAreaForService(previewService.id);
            const meta = getServiceComplianceMeta(previewService.id);
            const Icon = previewService.icon;
            const detailsList = previewService.details || [];
            const allExpanded =
              detailsList.length > 0 &&
              detailsList.every((_: any, idx: number) => Boolean(expandedPillars[idx]));

            // In-drawer navigation across services (prev/next within active filtered list or full area)
            const drawerNavPool =
              filteredServices.some((s) => s.id === previewService.id)
                ? filteredServices
                : SERVICES.filter((s) => area.serviceIds.includes(s.id));
            const currentIdx = drawerNavPool.findIndex((s) => s.id === previewService.id);
            const prevService = currentIdx > 0 ? drawerNavPool[currentIdx - 1] : null;
            const nextService =
              currentIdx >= 0 && currentIdx < drawerNavPool.length - 1
                ? drawerNavPool[currentIdx + 1]
                : null;

            return (
              <>
                {/* Sticky Drawer Header */}
                <SheetHeader className="p-6 pb-5 border-b border-border/80 bg-muted/20 space-y-3 shrink-0">
                  <div className="flex flex-wrap items-center justify-between gap-2 pr-8">
                    <span className={`text-xs font-semibold ${area.colorClasses.iconText}`}>
                      {area.number} · {area.title}
                    </span>

                    <span className="inline-flex items-center gap-1 text-[11px] font-mono tabular-nums font-semibold px-2.5 py-0.5 rounded-md bg-background border border-border text-foreground">
                      <Clock className="h-3 w-3 text-primary" />
                      <HighlightText text={meta.sla} query={searchQuery} />
                    </span>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <div className={`w-11 h-11 rounded-xl flex items-center justify-center shrink-0 ${area.colorClasses.iconBg}`}>
                      <Icon className="h-5 w-5" />
                    </div>
                    <div className="min-w-0">
                      <SheetTitle className="text-xl font-bold text-foreground leading-snug">
                        <HighlightText text={previewService.title} query={searchQuery} />
                      </SheetTitle>
                      <SheetDescription className="text-sm text-muted-foreground leading-relaxed mt-1">
                        <HighlightText text={previewService.description} query={searchQuery} />
                      </SheetDescription>
                    </div>
                  </div>

                  {/* Compliance & Normative Tags inside Drawer */}
                  <div className="flex flex-wrap items-center gap-1.5 pt-1">
                    {meta.complianceTags.map((tag, tIdx) => (
                      <span
                        key={tIdx}
                        className="inline-flex items-center gap-1 text-[11px] font-semibold px-2.5 py-0.5 rounded-md bg-background border border-border/80 text-foreground/85"
                      >
                        <ShieldCheck className={`h-3 w-3 shrink-0 ${area.colorClasses.iconText}`} />
                        <HighlightText text={tag} query={searchQuery} />
                      </span>
                    ))}
                  </div>
                </SheetHeader>

                {/* Scrollable Full Scope Body */}
                <div className="flex-1 overflow-y-auto p-6 space-y-4">
                  <div className="flex items-center justify-between gap-2">
                    <h4 className="text-xs font-bold uppercase tracking-wider text-primary">
                      Escopo Técnico Completo ({detailsList.length} {detailsList.length === 1 ? 'frente' : 'frentes'})
                    </h4>

                    {detailsList.length > 1 && (
                      <button
                        type="button"
                        onClick={() => {
                          const nextState: Record<number, boolean> = {};
                          detailsList.forEach((_: any, idx: number) => {
                            nextState[idx] = !allExpanded;
                          });
                          setExpandedPillars(nextState);
                        }}
                        className="text-xs font-semibold text-primary hover:underline whitespace-nowrap"
                      >
                        {allExpanded ? 'Recolher tudo' : 'Expandir tudo'}
                      </button>
                    )}
                  </div>

                  {detailsList.length > 0 ? (
                    <div className="space-y-2.5">
                      {detailsList.map((group: any, dIdx: number) => {
                        const isExpanded = Boolean(expandedPillars[dIdx]);
                        const items: string[] = group.items || [];

                        return (
                          <div
                            key={dIdx}
                            className="rounded-xl border border-border/80 bg-card overflow-hidden transition-colors"
                          >
                            <button
                              type="button"
                              onClick={() =>
                                setExpandedPillars((prev) => ({
                                  ...prev,
                                  [dIdx]: !prev[dIdx],
                                }))
                              }
                              className="w-full px-4 py-3 text-left flex items-center justify-between gap-3 hover:bg-muted/40 transition-colors"
                            >
                              <span className="text-xs sm:text-sm font-bold text-foreground">
                                <HighlightText text={group.category} query={searchQuery} />
                              </span>
                              <div className="flex items-center gap-2 shrink-0">
                                <span className="text-[11px] font-mono tabular-nums text-muted-foreground">
                                  {items.length} itens
                                </span>
                                <ChevronDown
                                  className={`h-4 w-4 text-muted-foreground transition-transform duration-200 ${
                                    isExpanded ? 'rotate-180' : ''
                                  }`}
                                />
                              </div>
                            </button>

                            {isExpanded && (
                              <div className="px-4 pb-3.5 pt-1 border-t border-border/50 bg-muted/15">
                                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-1.5 pt-2">
                                  {items.map((item: string, iIdx: number) => {
                                    const isSubheading = /^\d+\.\d+/.test(item.trim()) && item.trim().endsWith(':');
                                    return (
                                      <li
                                        key={iIdx}
                                        className={`text-xs leading-relaxed ${
                                          isSubheading
                                            ? 'sm:col-span-2 font-bold text-foreground mt-1.5 first:mt-0'
                                            : 'text-muted-foreground flex items-start gap-1.5'
                                        }`}
                                      >
                                        {!isSubheading && (
                                          <CheckCircle2 className={`h-3.5 w-3.5 mt-0.5 shrink-0 ${area.colorClasses.iconText}`} />
                                        )}
                                        <span>
                                          <HighlightText text={item} query={searchQuery} />
                                        </span>
                                      </li>
                                    );
                                  })}
                                </ul>
                              </div>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  ) : (
                    <p className="text-xs text-muted-foreground">
                      Solução personalizada estruturada conforme as normas técnicas específicas da sua planta ou instalação.
                    </p>
                  )}
                </div>

                {/* Sticky Drawer Footer: In-Drawer Navigation + Direct Request CTA (Zero Page Switch) */}
                <div className="p-5 border-t border-border/80 bg-card flex flex-col gap-3 shrink-0">
                  <Button
                    onClick={() => {
                      const title = previewService.title;
                      setPreviewService(null);
                      handleScrollToContact(title);
                    }}
                    className="w-full font-semibold"
                  >
                    <PhoneCall className="h-4 w-4 mr-2" />
                    <span>Solicitar Proposta para {previewService.title}</span>
                  </Button>

                  {drawerNavPool.length > 1 && (
                    <div className="flex items-center justify-between gap-2 pt-1 text-xs">
                      <button
                        type="button"
                        disabled={!prevService}
                        onClick={() => prevService && openServiceDrawer(prevService)}
                        className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-border/80 font-medium text-foreground/80 hover:bg-muted disabled:opacity-35 disabled:cursor-not-allowed transition-colors max-w-[45%]"
                      >
                        <ChevronLeft className="h-3.5 w-3.5 shrink-0" />
                        <span className="truncate">{prevService ? prevService.title : 'Anterior'}</span>
                      </button>

                      <span className="text-[11px] font-mono tabular-nums text-muted-foreground shrink-0">
                        {currentIdx + 1}/{drawerNavPool.length}
                      </span>

                      <button
                        type="button"
                        disabled={!nextService}
                        onClick={() => nextService && openServiceDrawer(nextService)}
                        className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-border/80 font-medium text-foreground/80 hover:bg-muted disabled:opacity-35 disabled:cursor-not-allowed transition-colors max-w-[45%]"
                      >
                        <span className="truncate">{nextService ? nextService.title : 'Próximo'}</span>
                        <ChevronRight className="h-3.5 w-3.5 shrink-0" />
                      </button>
                    </div>
                  )}
                </div>
              </>
            );
          })()}
        </SheetContent>
      </Sheet>
    </section>
  );
};
