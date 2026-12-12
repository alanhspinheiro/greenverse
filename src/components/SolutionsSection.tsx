import * as React from 'react';
import { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ArrowUpRight, ArrowRight, Eye, CheckCircle2, 
  HardHat, Leaf, Building2, Cpu, Truck, Briefcase,
  Layers, Search, Sparkles, PhoneCall, ChevronRight, ChevronDown,
  ExternalLink, Check, X, Target, PanelRightOpen
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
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
    description: 'Foco em obras, mecânica industrial (NR-13, caldeiras e vasos de pressão), infraestrutura pesada, retrofit e instalações elétricas e hidráulicas.',
    tagline: 'Execução técnica de alta precisão com foco em obras civis e industriais, mecânica NR-13 e infraestrutura pesada.',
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
      'instalacoes-eletricas',
      'instalacoes-hidraulicas',
      'barragens-infraestrutura-hidrica',
    ],
    keyHighlights: ['Mecânica & NR-13', 'Infraestrutura Pesada', 'Obras Civis & Retrofit', 'Elétrica, Hidráulica & Barragens'],
  },
  {
    id: 'ambiental-esg',
    number: '02',
    title: 'Ambiental & ESG',
    shortTitle: 'Ambiental & ESG',
    badgeLabel: 'Ambiental & ESG',
    description: 'Foco em conformidade regulatória, laudos ambientais, licenciamento, auditoria, gestão de resíduos (PGRS), ETEs e transição energética.',
    tagline: 'Conformidade regulatória ambiental, laudos técnicos, saneamento de efluentes e transição sustentável corporativa.',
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
    ],
    keyHighlights: ['Soluções ESG & Auditoria', 'PGRS & Logística Reversa', 'ETEs & Saneamento', 'Mercado Livre de Energia (ACL)'],
  },
  {
    id: 'facilities-seguranca-operacoes',
    number: '03',
    title: 'Facilities, Segurança & Operações',
    shortTitle: 'Facilities, Segurança & Operações',
    badgeLabel: 'Facilities & Seg.',
    description: 'Categoria unificada que integra manutenção predial, conservação, PMOC, paisagismo, controle de pragas (CIP), suporte operacional e proteção patrimonial.',
    tagline: 'Gestão operacional contínua, alta disponibilidade de instalações e proteção patrimonial integrada sob SLA único.',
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
      'seguranca',
      'facilities',
      'servicos-gerais',
      'pmoc-climatizacao',
      'pintura-predial',
      'paisagismo',
      'pragas',
    ],
    keyHighlights: ['Segurança & Vigilância 24/7', 'Facilities & Serviços Gerais', 'PMOC & Pintura Predial', 'Paisagismo & Pragas (CIP)'],
  },
  {
    id: 'logistica-transporte',
    number: '04',
    title: 'Logística & Transporte',
    shortTitle: 'Logística & Transporte',
    badgeLabel: 'Logística',
    description: 'Foco em corredores logísticos, transporte de cargas especiais e frota dedicada, gestão aduaneira de portos secos e operações aeroportuárias.',
    tagline: 'Rastreabilidade contínua de cargas, frotas dedicadas e operações aduaneiras e aeroportuárias especializadas.',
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
    ],
    keyHighlights: ['Cargas Especiais & Frota Dedicada', 'Gestão de Porto Seco (EADI)', 'Operações Aeroportuárias ANAC', 'Corredores Logísticos'],
  },
  {
    id: 'tecnologia-inteligencia',
    number: '05',
    title: 'Tecnologia & Inteligência',
    shortTitle: 'Tecnologia & Inteligência',
    badgeLabel: 'Tecnologia',
    description: 'Foco em inovação, software, inteligência artificial, cloud computing, cibersegurança e monitoramento aéreo de precisão com drones (UAVs).',
    tagline: 'Transformação digital com IA e cloud segura, aliada à inteligência geoespacial e monitoramento aéreo de alta precisão.',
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
      'projetos',
    ],
    keyHighlights: ['Software, IA & Cloud', 'Cibersegurança & LGPD', 'Aerofotogrametria com Drones', 'Monitoramento Aéreo & GIS'],
  },
  {
    id: 'gestao-corporativa-governanca-compliance',
    number: '06',
    title: 'Gestão Corporativa, Governança & Compliance',
    shortTitle: 'Gestão Corporativa, Governança & Compliance',
    badgeLabel: 'Gestão & Compliance',
    description: 'Foco em diretoria executiva, administração corporativa, blindagem jurídica, programas de compliance e gestão estratégica de ativos imobiliários.',
    tagline: 'Governança societária, blindagem jurídica e integridade institucional combinadas à gestão estratégica de ativos.',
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
      'compliance',
      'gestao-imobiliaria',
    ],
    keyHighlights: ['Diretoria & Administração', 'Blindagem Jurídica & Compliance', 'Governança Corporativa', 'Gestão Imobiliária de Ativos'],
  },
];

// Helper to look up which strategic area a service belongs to
export const getAreaForService = (serviceId: string): StrategicArea => {
  return STRATEGIC_AREAS.find((area) => area.serviceIds.includes(serviceId)) || STRATEGIC_AREAS[0];
};

// Tags helper for every service
export const getTagsForService = (id: string): string[] => {
  const map: Record<string, string[]> = {
    // 01 - Engenharia & Infraestrutura
    'engenharia-industrial': ['Adequação Mecânica NR-13', 'Caldeiras e Vasos', 'Inspeção Técnica'],
    'infraestrutura-engenharia': ['Infraestrutura Pesada', 'Obras de Arte', 'Drenagem & Redes'],
    'construcao': ['Construção Civil', 'Montagens Industriais', 'Turnkey'],
    'construcao-sustentavel': ['LEED & AQUA-HQE', 'Eficiência Hídrica', 'Materiais Verdes'],
    'gestao-obras': ['Fiscalização Técnica', 'Controle de Cronograma', 'Gestão de Custos'],
    'terraplanagem': ['Movimentação de Solo', 'Pavimentação Asfáltica', 'Drenagem'],
    'retrofit': ['Modernização Predial', 'Eficiência Energética', 'Atualização Estrutural'],
    'instalacoes-eletricas': ['Média e Alta Tensão', 'Subestações', 'Quadros & Painéis'],
    'instalacoes-hidraulicas': ['Redes de Distribuição', 'Sistemas de Bombeamento', 'Prevenção de Incêndio'],
    'barragens-infraestrutura-hidrica': ['Segurança de Barragens', 'Obras Hidráulicas', 'Controle de Cheias'],

    // 02 - Ambiental & ESG
    'licenciamento': ['Padrões ESG (GRI/IFRS)', 'LP, LI e LO', 'Conformidade Legal'],
    'residuos': ['PGRS Corporativo', 'Logística Reversa', 'Coleta & Destinação'],
    'ete-tratamento-esgoto': ['Tratamento de Efluentes', 'Reúso de Água', 'Conformidade CONAMA'],
    'mercado-livre-energia': ['Migração ACL', 'Energia Renovável', 'Gestão de Fatura & I-REC'],
    'servicos-ambientais-nr13-instalacoes': ['Laudos de Conformidade', 'Licenciamento Ambiental', 'Auditoria Ambiental'],

    // 03 - Facilities, Segurança & Operações
    'seguranca': ['Vigilância Patrimonial', 'Controle Eletrônico', 'Monitoramento 24/7'],
    'facilities': ['Gestão Predial Integrada', 'SLA Centralizado', 'Operações Contínuas'],
    'servicos-gerais': ['Conservação & Limpeza', 'Higienização Técnica', 'Apoio Operacional'],
    'pmoc-climatizacao': ['PMOC Conforme Lei 13.589', 'Qualidade do Ar', 'Manutenção Climatização'],
    'pintura-predial': ['Pintura em Altura (NR-35)', 'Tratamento de Fachadas', 'Impermeabilização'],
    'paisagismo': ['Manutenção Verde', 'Projetos Paisagísticos', 'PRAD & Conservação'],
    'pragas': ['CIP Integrado', 'Auditoria Sanitária', 'Laudos ANVISA'],

    // 04 - Logística & Transporte
    'logistica': ['Cargas Especiais', 'Frota Dedicada', 'Rastreamento & Supply'],
    'porto-seco': ['Operações Aduaneiras', 'Entreposto Tributário', 'Cross-Docking'],
    'gestao-aeroportuaria': ['Ground Handling', 'Operações de Pátio', 'Normas ANAC'],

    // 05 - Tecnologia & Inteligência
    'tecnologia-da-informacao': ['Software & IA', 'Cloud & Cibersegurança', 'Adequação LGPD'],
    'projetos': ['Drones & UAVs', 'Mapeamento 2D/3D', 'Monitoramento Aéreo'],

    // 06 - Gestão Corporativa, Governança & Compliance
    'administracao': ['Diretoria & BPO', 'Governança Corporativa', 'Auditoria Operacional'],
    'compliance': ['Blindagem Jurídica', 'Due Diligence', 'Canal de Denúncias'],
    'gestao-imobiliaria': ['Gestão Corporativa', 'Gestão de Ativos', 'Contratos & Ocupação'],
  };
  return map[id] || ['Gestão Técnica', 'Conformidade', 'Execução Especializada'];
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
  // Default to the first strategic category ('engenharia-infraestrutura') to avoid wall-of-text / infinite scroll
  const [selectedAreaId, setSelectedAreaId] = useState<string>(STRATEGIC_AREAS[0].id);
  // While searching, default to searching across all 6 categories unless user narrows by clicking a tab
  const [searchAreaFilter, setSearchAreaFilter] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [previewService, setPreviewService] = useState<typeof SERVICES[0] | null>(null);
  const [expandedPillars, setExpandedPillars] = useState<Record<number, boolean>>({ 0: true, 1: true });

  const isSearchActive = Boolean(searchQuery.trim());
  const effectiveAreaId = isSearchActive ? searchAreaFilter : selectedAreaId;

  // Open side drawer and auto-expand first 2 pillars (plus any pillar matching active search query)
  const openServiceDrawer = (service: typeof SERVICES[0]) => {
    const q = searchQuery.toLowerCase().trim();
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
      const tags = getTagsForService(service.id);
      const matchTags = tags.some((tag) => tag.toLowerCase().includes(q));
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
        const tags = getTagsForService(s.id);
        const matchTags = tags.some((t) => t.toLowerCase().includes(q));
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

  // Filtered services based on active tab / search query
  const filteredServices = useMemo(() => {
    const q = searchQuery.toLowerCase().trim();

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
      const tags = getTagsForService(service.id);
      const matchTags = tags.some((tag) => tag.toLowerCase().includes(q));
      const matchDetails = service.details?.some((d: any) =>
        d.category?.toLowerCase().includes(q) ||
        d.items?.some((it: string) => it.toLowerCase().includes(q))
      );

      return areaMatch || matchTitle || matchDesc || matchTags || matchDetails;
    });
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

        {/* HYBRID NAVIGATION ARCHITECTURE: Instant Search + 6 Category Tabs */}
        <div className="mb-8 rounded-2xl border border-border/80 bg-card p-4 sm:p-5 shadow-xs">
          {/* Top Row: Instant Search Input + Live Results Count */}
          <div className="flex flex-col lg:flex-row lg:items-center gap-3 mb-4">
            <div className="relative flex-1 flex items-center bg-background rounded-xl border border-border focus-within:border-primary focus-within:ring-3 focus-within:ring-primary/10 transition-all px-3 py-1.5">
              <Search className="h-4.5 w-4.5 text-primary shrink-0 mr-2.5" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => handleSearchChange(e.target.value)}
                placeholder="Busca instantânea por serviço, norma técnica ou competência (ex: NR-13, ESG, PGRS, drones, cibersegurança)..."
                className="w-full bg-transparent py-1.5 text-sm text-foreground placeholder:text-muted-foreground/75 focus:outline-none"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => {
                    setSearchQuery('');
                    setSearchAreaFilter('all');
                  }}
                  className="px-2 py-1 ml-1 rounded-lg text-muted-foreground hover:text-foreground hover:bg-muted transition-colors flex items-center gap-1 text-xs font-medium shrink-0"
                  title="Limpar busca"
                >
                  <X className="h-3.5 w-3.5" />
                  <span className="hidden sm:inline">Limpar</span>
                </button>
              )}
              <div className="hidden sm:flex items-center gap-1.5 pl-3 ml-2 border-l border-border/80 text-xs font-mono tabular-nums text-muted-foreground shrink-0">
                <span className={`font-bold ${isSearchActive && filteredServices.length > 0 ? 'text-amber-600 dark:text-amber-400' : 'text-foreground'}`}>
                  {filteredServices.length}
                </span>
                <span>{filteredServices.length === 1 ? 'serviço' : 'serviços'}</span>
              </div>
            </div>

            {/* Secondary Catalog Toggle (when not searching) */}
            {!isSearchActive && (
              <div className="flex items-center justify-between sm:justify-end gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() =>
                    setSelectedAreaId(
                      selectedAreaId === 'all' ? STRATEGIC_AREAS[0].id : 'all'
                    )
                  }
                  className={`px-3.5 py-2.5 rounded-xl text-xs font-semibold border transition-colors whitespace-nowrap shrink-0 flex items-center gap-1.5 ${
                    selectedAreaId === 'all'
                      ? 'bg-primary text-primary-foreground border-primary shadow-2xs'
                      : 'bg-background hover:bg-muted text-foreground/80 border-border'
                  }`}
                >
                  <Layers className="h-3.5 w-3.5" />
                  <span>{selectedAreaId === 'all' ? 'Exibindo Todos (30)' : 'Ver Todos (30)'}</span>
                </button>
              </div>
            )}
          </div>

          {/* Quick Filter Suggestions */}
          <div className="flex flex-wrap items-center gap-1.5 pb-4 mb-4 border-b border-border/60 text-xs text-muted-foreground">
            <span className="font-medium text-foreground/75 mr-1">Atalhos de busca:</span>
            {['NR-13', 'ESG', 'PGRS', 'Facilities', 'PMOC', 'Logística', 'CFTV', 'Drones', 'Compliance'].map((chip) => {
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

          {/* Category Navigation Tabs (6 Unified Categories) */}
          <div>
            <div className="flex items-center justify-between gap-2 mb-2.5">
              <span className="text-xs font-semibold text-muted-foreground">
                {isSearchActive
                  ? `Filtrar resultados nas ${matchingAreasCount} categorias correspondentes:`
                  : 'Navegue por categoria estratégica:'}
              </span>

              {isSearchActive && (
                <button
                  type="button"
                  onClick={() => setSearchAreaFilter('all')}
                  className={`text-xs font-semibold px-2.5 py-1 rounded-lg transition-colors whitespace-nowrap shrink-0 ${
                    searchAreaFilter === 'all'
                      ? 'bg-amber-500/20 text-amber-900 dark:text-amber-200 border border-amber-500/40'
                      : 'text-primary hover:bg-muted'
                  }`}
                >
                  Todos os resultados ({totalMatchesAcrossCatalog})
                </button>
              )}
            </div>

            <div
              role="tablist"
              aria-label="Categorias estratégicas de serviços"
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
                    onClick={() => {
                      if (isSearchActive) {
                        setSearchAreaFilter(isSelected ? 'all' : area.id);
                      } else {
                        setSelectedAreaId(area.id);
                      }
                    }}
                    className={`group flex items-center justify-between gap-2.5 px-3.5 py-2.5 rounded-xl border text-left transition-all duration-200 ${
                      isSearchActive && !hasMatches
                        ? 'opacity-40 border-border/40 bg-muted/20 hover:opacity-75'
                        : isSelected
                        ? `${area.colorClasses.cardActiveBorder} shadow-2xs`
                        : 'border-border/70 bg-background hover:bg-muted/50 hover:border-border'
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

        {/* ACTIVE CATEGORY CONTEXT HEADER (Compact single band, no giant banner) */}
        <AnimatePresence mode="wait">
          {activeArea && (
            <motion.div
              key={activeArea.id}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.2 }}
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

        {/* MODULAR SERVICE CARDS GRID (Shows focused category or search results, click opens Full-Scope Drawer) */}
        <AnimatePresence mode="wait">
          <motion.div
            key={`${effectiveAreaId}-${searchQuery.trim() ? 'search' : 'tab'}`}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.2 }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5"
          >
            {filteredServices.map((service, idx) => {
              const Icon = service.icon;
              const area = getAreaForService(service.id);
              const tags = getTagsForService(service.id);
              const matchReason = isSearchActive ? getMatchReason(service, searchQuery) : null;
              const pillarsCount = service.details?.length || 0;

              return (
                <motion.div
                  key={`${service.id}-${isSearchActive ? 'matched' : 'default'}`}
                  initial={{ opacity: 0, y: 20, scale: isSearchActive ? 0.98 : 1 }}
                  whileInView={{ opacity: 1, y: 0, scale: 1 }}
                  viewport={{ once: true, margin: '-30px' }}
                  transition={{ 
                    duration: 0.4, 
                    delay: (idx % 4) * 0.05, 
                    ease: [0.21, 0.47, 0.32, 0.98] 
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

                  {/* Modular Card: Click opens Full Scope Side Drawer */}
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
                    className={`h-full flex flex-col justify-between p-5 rounded-2xl border bg-card shadow-xs hover:shadow-xl hover:scale-105 relative hover:z-20 transition-all duration-300 ease-out transform-gpu group overflow-hidden z-10 cursor-pointer text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary ${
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
                        <div className="mb-3 px-2.5 py-1.5 rounded-xl bg-amber-500/15 border border-amber-500/35 text-amber-950 dark:text-amber-200 text-[11px] font-bold flex items-center justify-between gap-1.5">
                          <span className="truncate">Correspondência</span>
                          <span className="text-[10px] font-mono uppercase tracking-wider shrink-0 font-extrabold">
                            {matchReason.type}
                          </span>
                        </div>
                      )}

                      {/* Top row: Clean typographic category metadata + Drawer trigger icon */}
                      <div className="flex items-center justify-between gap-2 mb-3">
                        <span className={`text-xs font-medium truncate ${area.colorClasses.iconText}`}>
                          {area.number} · {area.badgeLabel}
                        </span>

                        <span
                          className={`w-7 h-7 rounded-xl flex items-center justify-center transition-all shrink-0 ${
                            isSearchActive
                              ? 'bg-amber-500 text-slate-950 shadow-xs'
                              : 'bg-muted/60 group-hover:bg-primary group-hover:text-white text-muted-foreground'
                          }`}
                          aria-hidden="true"
                        >
                          <ArrowUpRight className="h-4 w-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                        </span>
                      </div>

                      {/* Icon and Title */}
                      <div className="flex items-start gap-3 mb-2.5">
                        <div className={`w-9 h-9 rounded-xl shrink-0 flex items-center justify-center transition-all duration-300 group-hover:scale-110 ${
                          isSearchActive
                            ? 'bg-amber-500/20 text-amber-700 dark:text-amber-300 border border-amber-500/30'
                            : area.colorClasses.iconBg
                        }`}>
                          <Icon className="h-4 w-4" />
                        </div>
                        <h3 className={`text-sm sm:text-base font-bold leading-snug transition-colors ${
                          isSearchActive ? 'text-foreground group-hover:text-amber-600' : area.colorClasses.title
                        }`}>
                          <HighlightText text={service.title} query={searchQuery} />
                        </h3>
                      </div>

                      {/* Highlighted Match Snippet Callout (when matched inside technical scope) */}
                      {isSearchActive && matchReason?.inDetails && matchReason.snippet && (
                        <div className="mb-3 p-2.5 rounded-xl bg-amber-500/10 dark:bg-amber-950/40 border border-amber-500/30 text-[11px]">
                          <span className="text-[10px] font-mono font-bold uppercase tracking-wide text-amber-800 dark:text-amber-300 block mb-0.5">
                            No escopo técnico:
                          </span>
                          <p className="text-foreground/90 font-medium italic line-clamp-2">
                            "<HighlightText text={matchReason.snippet} query={searchQuery} />"
                          </p>
                        </div>
                      )}

                      {/* Concise 2-line Description */}
                      <p className="text-xs text-muted-foreground leading-relaxed line-clamp-2 mb-3.5 font-normal">
                        <HighlightText text={service.description} query={searchQuery} />
                      </p>

                      {/* Clean Unboxed Capability Metadata (highlights amber when matched by search) */}
                      <div className="flex flex-wrap items-center gap-x-1.5 gap-y-1 mb-4 text-[11px] text-muted-foreground">
                        {tags.slice(0, 3).map((tag, tIdx) => {
                          const isTagMatched = isSearchActive && tag.toLowerCase().includes(searchQuery.toLowerCase().trim());
                          return (
                            <React.Fragment key={tIdx}>
                              {tIdx > 0 && <span aria-hidden="true" className="text-border">·</span>}
                              <span
                                className={
                                  isTagMatched
                                    ? 'bg-amber-500 text-slate-950 font-extrabold px-1.5 py-0.5 rounded'
                                    : 'font-medium text-foreground/75'
                                }
                              >
                                <HighlightText text={tag} query={searchQuery} />
                              </span>
                            </React.Fragment>
                          );
                        })}
                      </div>
                    </div>

                    {/* Modular Card Footer: Primary action opens Drawer for Full Scope */}
                    <div className="pt-3 border-t border-border/60 flex items-center justify-between gap-2 relative z-10">
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          openServiceDrawer(service);
                        }}
                        className={`text-xs font-bold px-3 py-1.5 rounded-xl border transition-all inline-flex items-center gap-1.5 whitespace-nowrap ${
                          isSearchActive
                            ? 'bg-amber-500/15 hover:bg-amber-500 hover:text-slate-950 text-amber-900 dark:text-amber-200 border-amber-500/40'
                            : area.colorClasses.ctaButton
                        }`}
                      >
                        <PanelRightOpen className="h-3.5 w-3.5 shrink-0" />
                        <span>Escopo Completo</span>
                        {pillarsCount > 0 && (
                          <span className="text-[10px] font-mono tabular-nums opacity-75">({pillarsCount})</span>
                        )}
                      </button>

                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          handleScrollToContact(service.title);
                        }}
                        className="text-xs text-muted-foreground hover:text-primary font-semibold py-1 px-2 rounded-lg hover:bg-muted transition-colors whitespace-nowrap"
                        title={`Solicitar proposta para ${service.title}`}
                      >
                        Solicitar
                      </button>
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

      {/* GAVETA LATERAL (DRAWER) PARA O ESCOPO COMPLETO */}
      <Sheet open={!!previewService} onOpenChange={(open) => !open && setPreviewService(null)}>
        <SheetContent side="right" className="w-full sm:max-w-xl lg:max-w-2xl p-0 flex flex-col overflow-hidden">
          {previewService && (() => {
            const area = getAreaForService(previewService.id);
            const tags = getTagsForService(previewService.id);
            const Icon = previewService.icon;
            const detailsList = previewService.details || [];
            const allExpanded =
              detailsList.length > 0 &&
              detailsList.every((_: any, idx: number) => Boolean(expandedPillars[idx]));

            return (
              <>
                {/* Sticky Drawer Header */}
                <SheetHeader className="p-6 pb-5 border-b border-border/80 bg-muted/20 space-y-3 shrink-0">
                  <div className="flex items-center gap-2 text-xs font-semibold pr-8">
                    <span className={area.colorClasses.iconText}>
                      {area.number} · {area.title}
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

                  {/* Clean Metadata Highlights */}
                  <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-foreground/80 pt-1">
                    {tags.map((tag, tIdx) => (
                      <React.Fragment key={tIdx}>
                        {tIdx > 0 && <span aria-hidden="true" className="text-border">·</span>}
                        <span className="font-medium">
                          <HighlightText text={tag} query={searchQuery} />
                        </span>
                      </React.Fragment>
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

                {/* Sticky Drawer Footer Actions */}
                <div className="p-5 border-t border-border/80 bg-card flex flex-col sm:flex-row gap-3 shrink-0">
                  <Button
                    onClick={() => {
                      const title = previewService.title;
                      setPreviewService(null);
                      handleScrollToContact(title);
                    }}
                    className="flex-1 font-semibold"
                  >
                    <PhoneCall className="h-4 w-4 mr-2" />
                    <span>Solicitar Proposta</span>
                  </Button>

                  <Link
                    to={`/servicos/${previewService.id}`}
                    onClick={() => setPreviewService(null)}
                    className="sm:w-auto"
                  >
                    <Button variant="outline" className="w-full font-semibold">
                      <span>Página Completa</span>
                      <ExternalLink className="h-4 w-4 ml-2" />
                    </Button>
                  </Link>
                </div>
              </>
            );
          })()}
        </SheetContent>
      </Sheet>
    </section>
  );
};
