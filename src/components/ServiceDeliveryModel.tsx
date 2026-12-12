import * as React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowLeft, ArrowRight, ChevronRight, CheckCircle2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  getAreaForService,
  getGroupForService,
  getServiceComplianceMeta,
  getServicesByIds,
  GREENVERSE_DELIVERY_STAGES,
} from '../data/serviceCatalog';

interface ServiceBreadcrumbHeaderProps {
  serviceId: string;
  serviceTitle: string;
  compact?: boolean;
}

export const ServiceBreadcrumbHeader: React.FC<ServiceBreadcrumbHeaderProps> = ({
  serviceId,
  serviceTitle,
  compact = false,
}) => {
  const navigate = useNavigate();
  const area = getAreaForService(serviceId);
  const group = getGroupForService(serviceId);
  const meta = getServiceComplianceMeta(serviceId);

  return (
    <div className={compact ? 'mb-6' : 'mb-10'}>
      <nav
        aria-label="Navegação estrutural"
        className="flex flex-wrap items-center gap-2 text-xs text-muted-foreground mb-4"
      >
        <Link to="/" className="hover:text-foreground transition-colors">
          Início
        </Link>
        <ChevronRight className="h-3.5 w-3.5 shrink-0" />
        <Link to="/#servicos" className="hover:text-foreground transition-colors">
          Áreas Estratégicas
        </Link>
        <ChevronRight className="h-3.5 w-3.5 shrink-0" />
        <Link
          to={`/categoria/${area.id}`}
          className="hover:text-foreground transition-colors font-medium text-foreground/80"
        >
          {area.number}. {area.title}
        </Link>
        <ChevronRight className="h-3.5 w-3.5 shrink-0" />
        <span className="font-semibold text-foreground truncate max-w-[260px] sm:max-w-none">
          {serviceTitle}
        </span>
      </nav>

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-5 border-b border-border/60">
        <div className="flex flex-wrap items-center gap-1.5 self-start">
          <Button
            variant="ghost"
            size="sm"
            className="-ml-2.5 gap-2 text-muted-foreground hover:text-primary hover:bg-primary/5 transition-colors whitespace-nowrap"
            onClick={() => navigate('/')}
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Voltar para o início</span>
          </Button>
          <span className="text-border/80 hidden sm:inline" aria-hidden="true">
            |
          </span>
          <Button
            variant="ghost"
            size="sm"
            className="gap-1.5 text-muted-foreground hover:text-primary hover:bg-primary/5 transition-colors whitespace-nowrap"
            onClick={() => navigate(`/categoria/${area.id}`)}
          >
            <span>Voltar para {area.badgeLabel}</span>
          </Button>
        </div>

        <div className="flex flex-wrap items-center gap-2 text-xs text-muted-foreground tabular-nums">
          {group && (
            <>
              <span className="font-medium text-foreground/80">{group.title}</span>
              <span aria-hidden="true">·</span>
            </>
          )}
          <span className="font-mono font-medium text-primary">{meta.sla}</span>
          <span aria-hidden="true">·</span>
          <span>{meta.complianceTags.join(' · ')}</span>
        </div>
      </div>
    </div>
  );
};

interface ServiceApplicationAndDeliveryProps {
  serviceId: string;
  serviceTitle: string;
  showSiblingNav?: boolean;
}

export const ServiceApplicationAndDelivery: React.FC<ServiceApplicationAndDeliveryProps> = ({
  serviceId,
  serviceTitle,
  showSiblingNav = true,
}) => {
  const navigate = useNavigate();
  const area = getAreaForService(serviceId);
  const group = getGroupForService(serviceId);
  const meta = getServiceComplianceMeta(serviceId);

  const areaServices = getServicesByIds(area.serviceIds);
  const currentIdx = areaServices.findIndex((s) => s.id === serviceId);
  const prevService = currentIdx > 0 ? areaServices[currentIdx - 1] : null;
  const nextService =
    currentIdx >= 0 && currentIdx < areaServices.length - 1
      ? areaServices[currentIdx + 1]
      : null;

  return (
    <div className="space-y-12 mt-14">
      {/* Application & Scope Positioning */}
      <section
        aria-labelledby="aplicacao-corporativa"
        className="rounded-2xl border border-border/80 bg-card p-6 sm:p-8"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-5 space-y-3">
            <div className="text-xs font-semibold text-primary">
              Aplicação Corporativa
            </div>
            <h3
              id="aplicacao-corporativa"
              className="text-2xl font-bold tracking-tight text-foreground text-balance"
            >
              Onde e como aplicar {serviceTitle}
            </h3>
            <p className="text-sm text-muted-foreground leading-relaxed">
              {area.deliveryFocus.applicationSummary}
            </p>
            {group && (
              <div className="pt-3 border-t border-border/60">
                <div className="text-xs font-semibold text-foreground mb-1">
                  Enquadramento no grupo: {group.title}
                </div>
                <p className="text-xs text-muted-foreground leading-relaxed">
                  {group.description}
                </p>
              </div>
            )}
            <div className="pt-3 border-t border-border/60 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-muted-foreground tabular-nums">
              <span className="font-semibold text-foreground">SLA & Normas:</span>
              <span className="font-mono text-primary font-medium">{meta.sla}</span>
              <span aria-hidden="true">·</span>
              <span>{meta.complianceTags.join(' · ')}</span>
            </div>
          </div>

          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            {area.deliveryFocus.idealScenarios.map((scenario, idx) => (
              <div
                key={idx}
                className="p-4 rounded-xl border border-border/70 bg-muted/20 text-xs sm:text-sm text-foreground/90 flex items-start gap-2.5 leading-relaxed"
              >
                <CheckCircle2
                  className={`h-4 w-4 shrink-0 mt-0.5 ${area.colorClasses.iconText}`}
                />
                <span>{scenario}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How Greenverse Structures and Manages Delivery */}
      <section
        aria-labelledby="modelo-entrega-greenverse"
        className="rounded-2xl border border-border/80 bg-muted/25 p-6 sm:p-8"
      >
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 pb-6 mb-6 border-b border-border/60">
          <div className="max-w-3xl space-y-2">
            <div className="text-xs font-semibold text-primary">
              Estruturação e Gestão da Entrega
            </div>
            <h3
              id="modelo-entrega-greenverse"
              className="text-2xl font-bold tracking-tight text-foreground text-balance"
            >
              Como a Greenverse estrutura e gerencia esta solução
            </h3>
            <p className="text-sm text-muted-foreground leading-relaxed">
              {area.deliveryFocus.greenverseRole}
            </p>
          </div>
          <Link
            to={`/categoria/${area.id}`}
            className="text-xs font-semibold text-primary hover:underline inline-flex items-center gap-1 whitespace-nowrap shrink-0"
          >
            <span>Explorar {area.badgeLabel}</span>
            <ChevronRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {GREENVERSE_DELIVERY_STAGES.map((stage) => (
            <div
              key={stage.step}
              className="p-5 rounded-xl border border-border/70 bg-card flex flex-col justify-between"
            >
              <div>
                <div className="text-xs font-mono tabular-nums font-semibold text-primary mb-2">
                  Etapa {stage.step}
                </div>
                <h4 className="text-sm font-bold text-foreground mb-1.5 leading-snug">
                  {stage.title}
                </h4>
                <p className="text-xs text-muted-foreground leading-relaxed">
                  {stage.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Sibling Service Navigation inside the Strategic Area */}
      {showSiblingNav && (prevService || nextService) && (
        <div className="pt-8 border-t border-border/60 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4">
          {prevService ? (
            <button
              type="button"
              onClick={() => navigate(`/servicos/${prevService.id}`)}
              className="group flex items-center gap-3 p-4 rounded-xl border border-border/70 hover:border-primary/40 hover:bg-muted/30 text-left transition-all"
            >
              <ArrowLeft className="h-4 w-4 text-muted-foreground group-hover:text-primary shrink-0" />
              <div>
                <div className="text-[11px] text-muted-foreground">
                  Serviço anterior em {area.badgeLabel}
                </div>
                <div className="text-sm font-semibold text-foreground group-hover:text-primary">
                  {prevService.title}
                </div>
              </div>
            </button>
          ) : (
            <div />
          )}

          {nextService && (
            <button
              type="button"
              onClick={() => navigate(`/servicos/${nextService.id}`)}
              className="group flex items-center justify-end gap-3 p-4 rounded-xl border border-border/70 hover:border-primary/40 hover:bg-muted/30 text-right transition-all"
            >
              <div>
                <div className="text-[11px] text-muted-foreground">
                  Próximo serviço em {area.badgeLabel}
                </div>
                <div className="text-sm font-semibold text-foreground group-hover:text-primary">
                  {nextService.title}
                </div>
              </div>
              <ArrowRight className="h-4 w-4 text-muted-foreground group-hover:text-primary shrink-0" />
            </button>
          )}
        </div>
      )}
    </div>
  );
};
