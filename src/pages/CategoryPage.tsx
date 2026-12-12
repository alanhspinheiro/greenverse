import * as React from 'react';
import { useState, useMemo } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { motion } from 'motion/react';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  ChevronRight,
  Search,
  X,
  PhoneCall,
  CheckCircle2,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import SEO from '../components/SEO';
import {
  STRATEGIC_AREAS,
  getServiceComplianceMeta,
  getServicesByIds,
} from '../data/serviceCatalog';
import { HighlightText } from '../components/SolutionsSection';

export const CategoryPage: React.FC = () => {
  const { areaId } = useParams<{ areaId: string }>();
  const navigate = useNavigate();
  const [filterQuery, setFilterQuery] = useState('');

  const areaIndex = STRATEGIC_AREAS.findIndex((a) => a.id === areaId);
  const area = areaIndex >= 0 ? STRATEGIC_AREAS[areaIndex] : null;

  const prevArea = areaIndex > 0 ? STRATEGIC_AREAS[areaIndex - 1] : null;
  const nextArea =
    areaIndex >= 0 && areaIndex < STRATEGIC_AREAS.length - 1
      ? STRATEGIC_AREAS[areaIndex + 1]
      : null;

  const filteredGroups = useMemo(() => {
    if (!area) return [];
    const q = filterQuery.toLowerCase().trim();

    return area.coherentGroups
      .map((group) => {
        const services = getServicesByIds(group.serviceIds);
        if (!q) {
          return { group, services };
        }

        const groupMatch =
          group.title.toLowerCase().includes(q) ||
          group.description.toLowerCase().includes(q);

        const matchedServices = services.filter((s) => {
          if (groupMatch) return true;
          const meta = getServiceComplianceMeta(s.id);
          return (
            s.title.toLowerCase().includes(q) ||
            s.description.toLowerCase().includes(q) ||
            meta.sla.toLowerCase().includes(q) ||
            meta.complianceTags.some((t) => t.toLowerCase().includes(q)) ||
            s.details?.some(
              (d: any) =>
                d.category?.toLowerCase().includes(q) ||
                d.items?.some((it: string) => it.toLowerCase().includes(q))
            )
          );
        });

        return { group, services: matchedServices };
      })
      .filter((entry) => entry.services.length > 0);
  }, [area, filterQuery]);

  const totalVisibleServices = useMemo(() => {
    return filteredGroups.reduce((acc, g) => acc + g.services.length, 0);
  }, [filteredGroups]);

  if (!area) {
    return (
      <div className="pt-36 pb-24 min-h-screen container mx-auto px-4 text-center max-w-2xl">
        <h1 className="text-2xl font-bold mb-3">Categoria não encontrada</h1>
        <p className="text-sm text-muted-foreground mb-6">
          A área estratégica solicitada não está disponível. Explore nossas seis frentes principais.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-3">
          <Button onClick={() => navigate('/')}>
            <ArrowLeft className="h-4 w-4 mr-1.5" />
            <span>Voltar para o início</span>
          </Button>
          <Button variant="outline" onClick={() => navigate('/#servicos')}>
            Ver todas as áreas
          </Button>
        </div>
      </div>
    );
  }

  const AreaIcon = area.icon;

  return (
    <div className="pt-28 sm:pt-32 pb-24 min-h-screen bg-background">
      <SEO
        title={`${area.title} | Áreas Estratégicas Greenverse`}
        description={area.tagline}
      />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
        {/* Top Breadcrumb Navigation */}
        <nav
          aria-label="Navegação estrutural"
          className="flex flex-wrap items-center gap-2 text-xs text-muted-foreground mb-4"
        >
          <Link to="/" className="hover:text-foreground transition-colors">
            Início
          </Link>
          <ChevronRight className="h-3.5 w-3.5" />
          <Link to="/#servicos" className="hover:text-foreground transition-colors">
            Áreas Estratégicas
          </Link>
          <ChevronRight className="h-3.5 w-3.5" />
          <span className="font-semibold text-foreground">
            {area.number}. {area.title}
          </span>
        </nav>

        <div className="mb-6">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => navigate('/')}
            className="-ml-2.5 gap-2 text-muted-foreground hover:text-primary hover:bg-primary/5 transition-colors whitespace-nowrap"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Voltar para o início</span>
          </Button>
        </div>

        {/* Minimalist Switcher across the 6 Categories */}
        <div
          role="tablist"
          aria-label="Alternar área estratégica"
          className="flex items-center gap-1.5 overflow-x-auto pb-2 mb-10 border-b border-border/60"
        >
          {STRATEGIC_AREAS.map((item) => {
            const isActive = item.id === area.id;
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => {
                  setFilterQuery('');
                  navigate(`/categoria/${item.id}`);
                }}
                className={`px-3.5 py-2 rounded-lg text-xs font-medium whitespace-nowrap shrink-0 transition-all duration-150 ${
                  isActive
                    ? 'bg-primary text-primary-foreground font-semibold shadow-2xs'
                    : 'text-muted-foreground hover:text-foreground hover:bg-muted/60'
                }`}
              >
                <span className="font-mono tabular-nums mr-1.5 opacity-80">{item.number}.</span>
                <span>{item.badgeLabel}</span>
              </button>
            );
          })}
        </div>

        {/* Category Hero Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start pb-12 border-b border-border/70">
          <div className="lg:col-span-8 space-y-4">
            <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-muted-foreground tabular-nums">
              <span className={`font-semibold ${area.colorClasses.iconText}`}>
                Área Estratégica {area.number}
              </span>
              <span aria-hidden="true">·</span>
              <span>{area.serviceIds.length} serviços especializados</span>
              <span aria-hidden="true">·</span>
              <span>{area.coherentGroups.length} grupos de atuação</span>
            </div>

            <div className="flex items-start gap-4">
              <div
                className={`w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 mt-1 ${area.colorClasses.iconBg}`}
              >
                <AreaIcon className="h-6 w-6" />
              </div>
              <div>
                <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-foreground leading-[1.14] text-balance">
                  {area.title}
                </h1>
                <p className="text-base sm:text-lg text-muted-foreground leading-relaxed mt-3 max-w-3xl">
                  {area.tagline}
                </p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-4 flex flex-col sm:flex-row lg:flex-col items-stretch sm:items-center lg:items-end justify-between gap-3 pt-1">
            <Button
              size="lg"
              onClick={() => navigate('/#contato')}
              className="h-11 px-6 rounded-xl font-semibold text-sm bg-primary text-primary-foreground shadow-xs whitespace-nowrap"
            >
              <PhoneCall className="h-4 w-4 mr-2" />
              <span>Estruturar Demanda</span>
            </Button>

            <Button
              variant="ghost"
              size="sm"
              onClick={() => navigate('/#servicos')}
              className="text-muted-foreground hover:text-foreground whitespace-nowrap"
            >
              <ArrowLeft className="h-4 w-4 mr-1.5" />
              <span>Ver todas as 6 áreas</span>
            </Button>
          </div>
        </div>

        {/* Category Application & Filter Bar */}
        <div className="py-6 flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-border/60 mb-12">
          <div className="text-xs sm:text-sm text-muted-foreground max-w-2xl leading-relaxed">
            <strong className="text-foreground font-semibold">Aplicação: </strong>
            {area.deliveryFocus.applicationSummary}
          </div>

          <div className="relative w-full md:w-80 shrink-0 flex items-center bg-card rounded-xl border border-border/80 focus-within:border-primary focus-within:ring-2 focus-within:ring-primary/10 px-3 py-1.5">
            <Search className="h-4 w-4 text-muted-foreground shrink-0 mr-2" />
            <input
              type="text"
              value={filterQuery}
              onChange={(e) => setFilterQuery(e.target.value)}
              placeholder={`Filtrar em ${area.badgeLabel}...`}
              className="w-full bg-transparent py-1 text-xs sm:text-sm text-foreground placeholder:text-muted-foreground/70 focus:outline-none"
            />
            {filterQuery && (
              <button
                type="button"
                onClick={() => setFilterQuery('')}
                className="p-1 text-muted-foreground hover:text-foreground rounded-md shrink-0"
                aria-label="Limpar filtro"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            )}
          </div>
        </div>

        {/* LEVEL 2 BODY: All Services Organized in Coherent Groups */}
        {filteredGroups.length > 0 ? (
          <div className="space-y-16">
            {filteredGroups.map(({ group, services }, groupIdx) => (
              <section key={group.id} aria-labelledby={`group-${group.id}`}>
                {/* Group Header */}
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-3 mb-6">
                  <div>
                    <div className="text-xs font-medium text-muted-foreground tabular-nums mb-1">
                      <span className={`font-semibold ${area.colorClasses.iconText}`}>
                        Grupo {String(groupIdx + 1).padStart(2, '0')}
                      </span>
                      <span className="mx-2" aria-hidden="true">·</span>
                      <span>
                        {services.length} {services.length === 1 ? 'serviço' : 'serviços'}
                      </span>
                    </div>
                    <h2
                      id={`group-${group.id}`}
                      className="text-xl sm:text-2xl font-bold tracking-tight text-foreground"
                    >
                      <HighlightText text={group.title} query={filterQuery} />
                    </h2>
                    <p className="text-sm text-muted-foreground mt-1 max-w-3xl leading-relaxed">
                      <HighlightText text={group.description} query={filterQuery} />
                    </p>
                  </div>
                </div>

                {/* Services Grid inside Group */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                  {services.map((service, sIdx) => {
                    const ServiceIcon = service.icon;
                    const meta = getServiceComplianceMeta(service.id);

                    return (
                      <motion.div
                        key={service.id}
                        initial={{ opacity: 0, y: 12 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{
                          duration: 0.18,
                          delay: Math.min(sIdx * 0.03, 0.15),
                          ease: [0.16, 1, 0.3, 1],
                        }}
                      >
                        <Card
                          role="button"
                          tabIndex={0}
                          onClick={() => navigate(`/servicos/${service.id}`)}
                          onKeyDown={(e) => {
                            if (e.key === 'Enter' || e.key === ' ') {
                              e.preventDefault();
                              navigate(`/servicos/${service.id}`);
                            }
                          }}
                          className={`h-full flex flex-col justify-between p-6 rounded-2xl border border-border/80 bg-card transition-all duration-150 cursor-pointer group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary ${area.colorClasses.cardBorderHover} hover:-translate-y-0.5 hover:shadow-md`}
                        >
                          <div>
                            {/* Quiet unboxed SLA & Compliance metadata */}
                            <div className="flex items-center justify-between gap-2 text-[11px] text-muted-foreground mb-4">
                              <span className="font-mono tabular-nums font-medium text-foreground/80 truncate">
                                <HighlightText text={meta.sla} query={filterQuery} />
                              </span>
                              <span className="truncate text-right">
                                <HighlightText
                                  text={meta.complianceTags.slice(0, 2).join(' · ')}
                                  query={filterQuery}
                                />
                              </span>
                            </div>

                            {/* Icon + Title */}
                            <div className="flex items-start gap-3 mb-3">
                              <div
                                className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 mt-0.5 transition-colors duration-150 ${area.colorClasses.iconBg}`}
                              >
                                <ServiceIcon className="h-4.5 w-4.5" />
                              </div>
                              <h3 className="text-base font-bold text-foreground group-hover:text-primary transition-colors leading-snug">
                                <HighlightText text={service.title} query={filterQuery} />
                              </h3>
                            </div>

                            {/* Concise Description */}
                            <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed line-clamp-3 mb-5">
                              <HighlightText text={service.description} query={filterQuery} />
                            </p>
                          </div>

                          {/* Navigation Footer (Level 2 -> Level 3) */}
                          <div className="pt-3.5 border-t border-border/60 flex items-center justify-between gap-2">
                            <span className="text-xs font-semibold text-foreground group-hover:text-primary transition-colors">
                              Detalhar solução e entrega
                            </span>
                            <ArrowUpRight className="h-4 w-4 text-muted-foreground group-hover:text-primary group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                          </div>
                        </Card>
                      </motion.div>
                    );
                  })}
                </div>
              </section>
            ))}
          </div>
        ) : (
          <div className="py-16 text-center rounded-2xl border border-dashed border-border bg-card">
            <p className="text-base font-semibold text-foreground mb-1">
              Nenhum serviço encontrado em {area.title}
            </p>
            <p className="text-xs text-muted-foreground mb-4">
              Não há correspondências para “{filterQuery}” nesta categoria ({totalVisibleServices} resultados).
            </p>
            <Button variant="outline" size="sm" onClick={() => setFilterQuery('')}>
              Mostrar todos os {area.serviceIds.length} serviços da área
            </Button>
          </div>
        )}

        {/* How Greenverse Delivers in This Strategic Area */}
        <div className="mt-16 rounded-2xl border border-border/80 bg-muted/25 p-6 sm:p-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            <div className="lg:col-span-5">
              <div className="text-xs font-semibold text-primary mb-2">
                Modelo de Entrega Greenverse
              </div>
              <h3 className="text-xl font-bold text-foreground mb-2">
                Como estruturamos e gerenciamos {area.badgeLabel}
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {area.deliveryFocus.greenverseRole}
              </p>
            </div>
            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-3">
              {area.deliveryFocus.idealScenarios.map((scenario, idx) => (
                <div
                  key={idx}
                  className="p-4 rounded-xl border border-border/70 bg-card text-xs sm:text-sm text-foreground/90 flex items-start gap-2.5 leading-relaxed"
                >
                  <CheckCircle2
                    className={`h-4 w-4 shrink-0 mt-0.5 ${area.colorClasses.iconText}`}
                  />
                  <span>{scenario}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Prev / Next Strategic Area Navigation */}
        <div className="mt-12 pt-8 border-t border-border/60 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4">
          {prevArea ? (
            <button
              type="button"
              onClick={() => {
                setFilterQuery('');
                navigate(`/categoria/${prevArea.id}`);
              }}
              className="group flex items-center gap-3 p-4 rounded-xl border border-border/70 hover:border-primary/40 hover:bg-muted/30 text-left transition-all"
            >
              <ArrowLeft className="h-4 w-4 text-muted-foreground group-hover:text-primary shrink-0" />
              <div>
                <div className="text-[11px] text-muted-foreground">Área anterior</div>
                <div className="text-sm font-semibold text-foreground group-hover:text-primary">
                  {prevArea.number}. {prevArea.title}
                </div>
              </div>
            </button>
          ) : (
            <div />
          )}

          {nextArea && (
            <button
              type="button"
              onClick={() => {
                setFilterQuery('');
                navigate(`/categoria/${nextArea.id}`);
              }}
              className="group flex items-center justify-end gap-3 p-4 rounded-xl border border-border/70 hover:border-primary/40 hover:bg-muted/30 text-right transition-all"
            >
              <div>
                <div className="text-[11px] text-muted-foreground">Próxima área</div>
                <div className="text-sm font-semibold text-foreground group-hover:text-primary">
                  {nextArea.number}. {nextArea.title}
                </div>
              </div>
              <ArrowRight className="h-4 w-4 text-muted-foreground group-hover:text-primary shrink-0" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
