import * as React from 'react';
import { useState, useMemo, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { ArrowRight, ArrowUpRight, Search, X, PhoneCall, Layers } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { SERVICES } from '../constants';
import { useLanguage } from '../i18n/LanguageContext';
import {
  STRATEGIC_AREAS,
  SERVICE_COMPLIANCE_META,
  getAreaForService,
  getServiceComplianceMeta,
  getTagsForService,
  getServicesByIds,
  type StrategicArea,
  type ServiceComplianceMeta,
} from '../data/serviceCatalog';

import imgEngenharia from '../assets/images/area_engenharia_infraestrutura_1797106167449.jpg';
import imgAmbiental from '../assets/images/area_ambiental_esg_1797106167964.jpg';
import imgFacilities from '../assets/images/area_facilities_operacoes_1797106165827.jpg';
import imgLogistica from '../assets/images/area_logistica_transporte_1797106168361.jpg';
import imgTecnologia from '../assets/images/area_tecnologia_inteligencia_1797106168921.jpg';
import imgGestao from '../assets/images/area_gestao_corporativa_1797106167774.jpg';

export {
  STRATEGIC_AREAS,
  SERVICE_COMPLIANCE_META,
  getAreaForService,
  getServiceComplianceMeta,
  getTagsForService,
};
export type { StrategicArea, ServiceComplianceMeta };

const AREA_IMAGES: Record<string, string> = {
  'engenharia-infraestrutura': imgEngenharia,
  'ambiental-esg': imgAmbiental,
  'facilities-seguranca-operacoes': imgFacilities,
  'logistica-transporte': imgLogistica,
  'tecnologia-inteligencia': imgTecnologia,
  'gestao-corporativa-governanca-compliance': imgGestao,
};

const FEATURED_SERVICE_IDS: Record<string, string[]> = {
  'engenharia-infraestrutura': [
    'engenharia-industrial',
    'infraestrutura-engenharia',
    'construcao',
  ],
  'ambiental-esg': [
    'licenciamento',
    'residuos',
    'energias-renovaveis-eficiencia',
  ],
  'facilities-seguranca-operacoes': [
    'facilities',
    'seguranca',
    'manutencao-predial-industrial',
  ],
  'logistica-transporte': [
    'logistica',
    'porto-seco',
    'gestao-aeroportuaria',
  ],
  'tecnologia-inteligencia': [
    'tecnologia-da-informacao',
    'automacao-industrial-empresarial',
    'inteligencia-dados-bi',
  ],
  'gestao-corporativa-governanca-compliance': [
    'administracao',
    'gestao-integrada-msp-bpo',
    'compliance',
  ],
};

// Highlights matched keywords cleanly without clutter
export const HighlightText: React.FC<{ text: string; query: string; className?: string }> = ({
  text,
  query,
  className = '',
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
              className="bg-amber-200/80 dark:bg-amber-400/30 text-amber-950 dark:text-amber-200 font-semibold px-0.5 rounded-xs"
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

interface AreaPhotoProps {
  area: StrategicArea;
  imageSrc?: string;
  countLabel: string;
}

const AreaPhoto: React.FC<AreaPhotoProps> = ({ area, imageSrc, countLabel }) => {
  const [hasError, setHasError] = useState(false);
  const AreaIcon = area.icon;

  return (
    <div className="relative aspect-[16/9] w-full overflow-hidden bg-slate-900">
      {/* Fallback styled gradient with category icon (Zero-Broken-Image Policy) */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-br from-slate-800 via-slate-900 to-emerald-950 flex items-center justify-center"
      >
        <AreaIcon className="h-10 w-10 text-white/25" />
      </div>

      {imageSrc && !hasError && (
        <img
          src={imageSrc}
          alt={area.title}
          referrerPolicy="no-referrer"
          loading="lazy"
          onError={() => setHasError(true)}
          className="relative z-10 h-full w-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.03]"
        />
      )}

      {/* Measured contrast scrim */}
      <div
        aria-hidden="true"
        className="absolute inset-0 z-20 bg-gradient-to-t from-slate-950/80 via-slate-950/20 to-transparent pointer-events-none"
      />

      {/* Category number & service count */}
      <div className="absolute bottom-3.5 left-5 right-5 z-30 flex items-end justify-between text-white pointer-events-none">
        <span className="font-mono text-sm font-semibold tabular-nums tracking-wider">
          {area.number}
        </span>
        <span className="text-[11px] font-medium text-white/85 tabular-nums">
          {countLabel}
        </span>
      </div>
    </div>
  );
};

export const SolutionsSection: React.FC = () => {
  const { t } = useLanguage();
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState<string>('');
  const searchInputRef = useRef<HTMLInputElement>(null);

  const isSearchActive = Boolean(searchQuery.trim());

  // "/" keyboard shortcut focuses the navigation search bar when the section is visible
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

  // Compute matching services per strategic area when user types a search query
  const searchMatchesByArea = useMemo(() => {
    const q = searchQuery.toLowerCase().trim();
    const map: Record<string, typeof SERVICES> = {};

    STRATEGIC_AREAS.forEach((area) => {
      const areaServices = getServicesByIds(area.serviceIds);
      if (!q) {
        map[area.id] = areaServices;
        return;
      }

      const areaSelfMatch =
        area.title.toLowerCase().includes(q) ||
        area.description.toLowerCase().includes(q) ||
        area.coherentGroups.some(
          (g) => g.title.toLowerCase().includes(q) || g.description.toLowerCase().includes(q)
        );

      map[area.id] = areaServices.filter((service) => {
        if (areaSelfMatch) return true;
        const meta = getServiceComplianceMeta(service.id);
        const matchTitle = service.title.toLowerCase().includes(q);
        const matchDesc = service.description.toLowerCase().includes(q);
        const matchMeta =
          meta.sla.toLowerCase().includes(q) ||
          meta.complianceTags.some((tag) => tag.toLowerCase().includes(q));
        const matchDetails = service.details?.some(
          (d: any) =>
            d.category?.toLowerCase().includes(q) ||
            d.items?.some((it: string) => it.toLowerCase().includes(q))
        );
        return matchTitle || matchDesc || matchMeta || matchDetails;
      });
    });

    return map;
  }, [searchQuery]);

  const directMatchingServices = useMemo(() => {
    if (!isSearchActive) return [];
    const seen = new Set<string>();
    const results: typeof SERVICES = [];
    STRATEGIC_AREAS.forEach((area) => {
      (searchMatchesByArea[area.id] || []).forEach((s) => {
        if (!seen.has(s.id)) {
          seen.add(s.id);
          results.push(s);
        }
      });
    });
    return results;
  }, [isSearchActive, searchMatchesByArea]);

  const matchingAreaCount = useMemo(() => {
    return STRATEGIC_AREAS.filter((area) => (searchMatchesByArea[area.id] || []).length > 0).length;
  }, [searchMatchesByArea]);

  const handleScrollToContact = () => {
    const el = document.getElementById('contato');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="servicos" className="py-24 lg:py-32 bg-background relative overflow-hidden scroll-mt-20">
      {/* Subtle Architectural Backdrop Lines */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden opacity-40 dark:opacity-15 z-0">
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
            d="M-60 540 C 280 400, 640 640, 1040 480 C 1290 380, 1490 400, 1640 430"
            stroke="currentColor"
            className="text-emerald-500/20"
            strokeWidth="1.2"
          />
        </svg>
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10 max-w-7xl">
        {/* Level 1 Header: Minimalist & Navigation-Oriented */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-10">
          <div className="max-w-2xl">
            <div className="flex items-center gap-2 text-xs font-medium text-muted-foreground mb-3">
              <span className="font-semibold text-primary">
                {t.servicesSection.badge || 'Soluções Integradas'}
              </span>
              <span aria-hidden="true">·</span>
              <span className="tabular-nums">{STRATEGIC_AREAS.length} áreas estratégicas</span>
              <span aria-hidden="true">·</span>
              <span className="tabular-nums">{SERVICES.length} serviços especializados</span>
            </div>

            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-foreground leading-[1.14] text-balance">
              {t.servicesSection.title}{' '}
              <span className="text-primary">
                {t.servicesSection.titleHighlight || 'diferentes capacidades.'}
              </span>
            </h2>

            <p className="text-muted-foreground text-base sm:text-lg mt-4 leading-relaxed font-normal max-w-xl">
              {t.servicesSection.lead ||
                'Integramos competências, empresas especializadas e recursos para estruturar soluções completas em diferentes segmentos.'}
            </p>
          </div>

          {/* Direct Navigation Search Bar */}
          <div className="w-full lg:w-[420px] shrink-0">
            <div className="relative flex items-center bg-card rounded-xl border border-border/90 focus-within:border-primary focus-within:ring-3 focus-within:ring-primary/10 transition-all duration-150 px-3.5 py-2 shadow-2xs">
              <Search className="h-4 w-4 text-muted-foreground shrink-0 mr-2.5" />
              <input
                ref={searchInputRef}
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Buscar área, serviço ou norma (NR-13, ESG, PMOC)..."
                className="w-full bg-transparent py-1 text-sm text-foreground placeholder:text-muted-foreground/75 focus:outline-none"
              />
              {searchQuery ? (
                <button
                  type="button"
                  onClick={() => {
                    setSearchQuery('');
                    searchInputRef.current?.focus();
                  }}
                  className="p-1 ml-1 rounded-md text-muted-foreground hover:text-foreground hover:bg-muted transition-colors shrink-0"
                  aria-label="Limpar busca"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              ) : (
                <kbd className="hidden sm:inline-flex items-center px-1.5 py-0.5 ml-2 rounded border border-border bg-muted/60 text-[10px] font-mono text-muted-foreground shrink-0">
                  /
                </kbd>
              )}
            </div>
            <p className="text-xs text-muted-foreground mt-2 px-1 tabular-nums">
              {isSearchActive
                ? `${directMatchingServices.length} ${
                    directMatchingServices.length === 1 ? 'serviço encontrado' : 'serviços encontrados'
                  } em ${matchingAreaCount} ${matchingAreaCount === 1 ? 'área' : 'áreas'}`
                : 'Selecione uma área estratégica abaixo para explorar todos os serviços.'}
            </p>
          </div>
        </div>

        {/* Minimalist Animated Continuous Ribbon (Preserved) */}
        <div className="w-screen relative left-1/2 right-1/2 -ml-[50vw] -mr-[50vw] overflow-hidden py-3 mb-12 bg-emerald-700 text-white select-none shadow-xs">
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
              <span>
                Engenharia & Infraestrutura | Ambiental, ESG & Energia | Facilities, Segurança & Operações | Logística & Transporte | Tecnologia & Inteligência | Gestão Corporativa
              </span>
              <span className="text-emerald-300 font-bold">•</span>
              <span>
                Engenharia & Infraestrutura | Ambiental, ESG & Energia | Facilities, Segurança & Operações | Logística & Transporte | Tecnologia & Inteligência | Gestão Corporativa
              </span>
              <span className="text-emerald-300 font-bold">•</span>
            </div>
            <div className="flex shrink-0 items-center gap-8 pr-8" aria-hidden="true">
              <span>
                Engenharia & Infraestrutura | Ambiental, ESG & Energia | Facilities, Segurança & Operações | Logística & Transporte | Tecnologia & Inteligência | Gestão Corporativa
              </span>
              <span className="text-emerald-300 font-bold">•</span>
              <span>
                Engenharia & Infraestrutura | Ambiental, ESG & Energia | Facilities, Segurança & Operações | Logística & Transporte | Tecnologia & Inteligência | Gestão Corporativa
              </span>
              <span className="text-emerald-300 font-bold">•</span>
            </div>
          </motion.div>
        </div>

        {/* Instant Search Results Tray (Direct Navigation to Level 3 Services when Searching) */}
        {isSearchActive && (
          <div className="mb-10 rounded-2xl border border-border bg-card p-5 sm:p-6 shadow-xs">
            <div className="flex flex-wrap items-center justify-between gap-2 pb-4 mb-4 border-b border-border/60">
              <div className="flex items-center gap-2 text-sm font-semibold text-foreground">
                <Layers className="h-4 w-4 text-primary" />
                <span>
                  Acesso direto para “<HighlightText text={searchQuery} query={searchQuery} />”
                </span>
              </div>
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                className="text-xs font-medium text-primary hover:underline whitespace-nowrap"
              >
                Limpar filtro
              </button>
            </div>

            {directMatchingServices.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
                {directMatchingServices.slice(0, 9).map((service) => {
                  const area = getAreaForService(service.id);
                  const meta = getServiceComplianceMeta(service.id);
                  const Icon = service.icon;
                  return (
                    <button
                      key={service.id}
                      type="button"
                      onClick={() => navigate(`/servicos/${service.id}`)}
                      className="group p-3.5 rounded-xl border border-border/70 bg-background hover:border-primary/50 hover:bg-muted/30 text-left transition-all duration-150 flex items-start justify-between gap-3"
                    >
                      <div className="flex items-start gap-3 min-w-0">
                        <div className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 mt-0.5 ${area.colorClasses.iconBg}`}>
                          <Icon className="h-4 w-4" />
                        </div>
                        <div className="min-w-0">
                          <div className="text-[11px] text-muted-foreground truncate">
                            {area.number}. {area.badgeLabel} · <span className="tabular-nums">{meta.sla}</span>
                          </div>
                          <div className="text-sm font-semibold text-foreground group-hover:text-primary transition-colors truncate mt-0.5">
                            <HighlightText text={service.title} query={searchQuery} />
                          </div>
                        </div>
                      </div>
                      <ArrowUpRight className="h-4 w-4 text-muted-foreground group-hover:text-primary shrink-0 mt-1 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </button>
                  );
                })}
              </div>
            ) : (
              <div className="py-6 text-center text-sm text-muted-foreground">
                Nenhum serviço encontrado para “{searchQuery}”. Explore as seis áreas estratégicas abaixo.
              </div>
            )}
          </div>
        )}

        {/* LEVEL 1 GRID: The 6 Strategic Areas with Photography, Number, Name, 2-Line Description, 3 Featured Services & Discreet Link */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {STRATEGIC_AREAS.map((area, idx) => {
            const areaMatches = searchMatchesByArea[area.id] || [];
            const hasMatches = areaMatches.length > 0;
            const isDimmed = isSearchActive && !hasMatches;

            const defaultFeaturedIds = FEATURED_SERVICE_IDS[area.id] || area.serviceIds.slice(0, 3);
            const featuredServices =
              isSearchActive && hasMatches
                ? areaMatches.slice(0, 3)
                : getServicesByIds(defaultFeaturedIds);

            const countLabel = isSearchActive
              ? `${areaMatches.length} de ${area.serviceIds.length} serviços`
              : `${area.serviceIds.length} serviços`;

            return (
              <motion.div
                key={area.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{
                  duration: 0.35,
                  delay: (idx % 3) * 0.06,
                  ease: [0.16, 1, 0.3, 1],
                }}
              >
                <Card
                  role="button"
                  tabIndex={0}
                  onClick={() => navigate(`/categoria/${area.id}`)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      navigate(`/categoria/${area.id}`);
                    }
                  }}
                  className={`h-full flex flex-col p-0 gap-0 ring-0 rounded-2xl border bg-card overflow-hidden transition-all duration-200 ease-out cursor-pointer group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary ${
                    isDimmed
                      ? 'opacity-40 border-border/50'
                      : isSearchActive && hasMatches
                      ? 'border-primary/60 shadow-md ring-1 ring-primary/15'
                      : `border-border/80 ${area.colorClasses.cardBorderHover} hover:-translate-y-0.5 hover:shadow-lg`
                  }`}
                >
                  {/* 1. Category Number + Representative Photograph */}
                  <AreaPhoto
                    area={area}
                    imageSrc={AREA_IMAGES[area.id]}
                    countLabel={countLabel}
                  />

                  {/* Card Body */}
                  <div className="p-6 flex-1 flex flex-col justify-between">
                    <div>
                      {/* 2. Area Name */}
                      <h3 className="text-lg sm:text-xl font-bold tracking-tight text-foreground group-hover:text-primary transition-colors leading-snug mb-2 text-balance">
                        <HighlightText text={area.title} query={searchQuery} />
                      </h3>

                      {/* 3. Concise 1-2 Line Description */}
                      <p className="text-sm text-muted-foreground leading-relaxed line-clamp-2 mb-5 font-normal">
                        <HighlightText text={area.description} query={searchQuery} />
                      </p>

                      {/* 4. Three Featured Services */}
                      <div className="pt-4 border-t border-border/60 mb-5">
                        <div className="text-[11px] font-medium text-muted-foreground mb-2">
                          Serviços em destaque
                        </div>
                        <ul className="space-y-1.5">
                          {featuredServices.map((svc) => (
                            <li key={svc.id}>
                              <button
                                type="button"
                                onClick={(e) => {
                                  e.stopPropagation();
                                  navigate(`/servicos/${svc.id}`);
                                }}
                                className="w-full text-left text-xs font-medium text-foreground/85 hover:text-primary transition-colors flex items-center justify-between gap-2 py-0.5 group/item"
                              >
                                <span className="truncate">
                                  <HighlightText text={svc.title} query={searchQuery} />
                                </span>
                                <ArrowUpRight className="h-3.5 w-3.5 text-muted-foreground/60 opacity-0 group-hover/item:opacity-100 group-hover/item:text-primary transition-opacity shrink-0" />
                              </button>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    {/* 5. Discreet "Explorar soluções" Link */}
                    <div className="pt-3.5 border-t border-border/60 flex items-center justify-between gap-3">
                      <span className="text-xs font-medium text-muted-foreground group-hover:text-primary transition-colors whitespace-nowrap">
                        Explorar soluções
                      </span>
                      <ArrowRight className="h-3.5 w-3.5 text-muted-foreground group-hover:text-primary group-hover:translate-x-1 transition-all duration-150 shrink-0" />
                    </div>
                  </div>
                </Card>
              </motion.div>
            );
          })}
        </div>

        {/* Bottom Architectural Callout */}
        <div className="mt-14 pt-8 border-t border-border/60 flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="text-center sm:text-left">
            <h4 className="text-base font-bold text-foreground">
              Demandas integradas entre múltiplas áreas estratégicas?
            </h4>
            <p className="text-sm text-muted-foreground mt-1">
              Estruturamos operações completas conectando engenharia, conformidade, facilities e governança sob um único ponto de contato.
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3 shrink-0">
            <Button
              onClick={handleScrollToContact}
              size="lg"
              className="px-6 h-11 rounded-xl font-semibold text-sm bg-primary text-primary-foreground shadow-xs hover:opacity-95 transition-all whitespace-nowrap"
            >
              <PhoneCall className="h-4 w-4 mr-2" />
              <span>Estruturar Demanda</span>
            </Button>

            <Button
              variant="outline"
              size="lg"
              onClick={() => navigate(`/categoria/${STRATEGIC_AREAS[0].id}`)}
              className="px-5 h-11 rounded-xl font-semibold text-sm border-border hover:bg-muted whitespace-nowrap"
            >
              <span>Ver Catálogo Completo</span>
              <ArrowRight className="h-4 w-4 ml-2" />
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};
