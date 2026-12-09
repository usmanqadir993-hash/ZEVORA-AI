import { useEffect, useState } from 'react';
import { ArrowLeft, ArrowRight, Check, ChevronDown, Clock, RefreshCw } from 'lucide-react';
import { useAgencyData } from '../context/AgencyDataContext';
import { OrderDraft, PageRoute, ServiceDefinition } from '../types';
import { ResilientImage } from './ResilientImage';
import { ServiceIcon } from './ServiceIcon';

interface ServiceDetailPageProps {
  slug?: string;
  onNavigate: (route: PageRoute) => void;
  onOrder: (draft: OrderDraft) => void;
}

export function ServiceDetailPage({ slug, onNavigate, onOrder }: ServiceDetailPageProps) {
  const { services, currency, setCurrency } = useAgencyData();

  const activeService: ServiceDefinition =
    services.find((s) => s.slug === slug) || services[0];

  const [selectedOption, setSelectedOption] = useState<string>(activeService.options[0]);
  const [selectedSelectorId, setSelectedSelectorId] = useState<string>(
    activeService.selectorOptions[0]?.id || ''
  );
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(0);

  useEffect(() => {
    setSelectedOption(activeService.options[0]);
    setSelectedSelectorId(activeService.selectorOptions[0]?.id || '');
    setOpenFaqIdx(0);
  }, [activeService.slug, activeService.options, activeService.selectorOptions]);

  const activeSelector =
    activeService.selectorOptions.find((opt) => opt.id === selectedSelectorId) ||
    activeService.selectorOptions[0];

  return (
    <div className="bg-[#0A0A0B] min-h-screen">
      {/* Service Category Switcher Strip */}
      <div className="border-b border-[#2A2D36] bg-[#141519]">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 py-3 flex items-center gap-2 overflow-x-auto">
          <button
            type="button"
            onClick={() => onNavigate({ name: 'home' })}
            className="inline-flex items-center gap-1.5 text-xs text-[#BEB7A8] hover:text-[#F5F1E8] pr-4 mr-2 border-r border-[#2A2D36] whitespace-nowrap shrink-0"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Home</span>
          </button>
          {services.map((svc) => (
            <button
              key={svc.slug}
              type="button"
              onClick={() => onNavigate({ name: 'services', slug: svc.slug })}
              className={`px-3.5 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                svc.slug === activeService.slug
                  ? 'bg-[#C8A45D] text-[#0A0A0B] font-semibold'
                  : 'text-[#BEB7A8] hover:text-[#F5F1E8] hover:bg-[#1B1D23]'
              }`}
            >
              {svc.index}. {svc.shortName}
            </button>
          ))}
        </div>
      </div>

      {/* Service Hero */}
      <section className="border-b border-[#2A2D36] py-14 lg:py-20">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-8 space-y-6">
              <div className="inline-flex flex-wrap items-center gap-3 text-xs font-mono text-[#C8A45D]">
                <span>Service {activeService.index}</span>
                <span aria-hidden="true">·</span>
                <span>Estimated Delivery: {activeService.estimatedDelivery}</span>
                {activeService.isLaunchFocus && (
                  <>
                    <span aria-hidden="true">·</span>
                    <span>Core Launch Division</span>
                  </>
                )}
              </div>

              <h1
                className="font-display text-4xl sm:text-5xl lg:text-6xl font-semibold text-[#F5F1E8] leading-tight"
                style={{ textWrap: 'balance' }}
              >
                {activeService.name}
              </h1>

              <p className="text-lg text-[#BEB7A8] leading-relaxed max-w-2xl">
                {activeService.whatItIs}
              </p>

              <div className="pt-2 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={() =>
                    onOrder({
                      serviceCategory: activeService.name,
                      serviceOption: selectedOption,
                      industryType: activeSelector?.label,
                      packageTier: 'Professional',
                    })
                  }
                  className="inline-flex items-center gap-2.5 px-7 py-3.5 bg-[#C8A45D] text-[#0A0A0B] text-sm font-semibold hover:bg-[#DEC07D] transition-colors whitespace-nowrap"
                >
                  <span>Start Your Project</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() =>
                    onOrder({
                      serviceCategory: activeService.name,
                      serviceOption: selectedOption,
                      industryType: activeSelector?.label,
                      packageTier: 'Custom',
                    })
                  }
                  className="px-6 py-3.5 border border-[#C8A45D]/60 bg-[#141519] text-sm font-medium text-[#C8A45D] hover:bg-[#C8A45D] hover:text-[#0A0A0B] transition-colors whitespace-nowrap"
                >
                  Get a Custom Quote
                </button>
                <button
                  type="button"
                  onClick={() => {
                    const el = document.getElementById('service-pricing');
                    el?.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="px-5 py-3.5 border border-[#2A2D36] text-sm font-medium text-[#F5F1E8] hover:border-[#C8A45D] transition-colors whitespace-nowrap"
                >
                  View Rate Card
                </button>
              </div>
            </div>

            <div className="lg:col-span-4 border border-[#2A2D36] bg-[#141519] p-6 space-y-5">
              <div className="flex items-center justify-between">
                <div className="w-11 h-11 flex items-center justify-center border border-[#C8A45D]/40 bg-[#0A0A0B] text-[#C8A45D]">
                  <ServiceIcon slug={activeService.slug} className="w-5 h-5" />
                </div>
                <div className="inline-flex border border-[#2A2D36] bg-[#0A0A0B] p-0.5">
                  <button
                    type="button"
                    onClick={() => setCurrency('INR')}
                    className={`px-2.5 py-1 text-xs font-mono ${
                      currency === 'INR'
                        ? 'bg-[#C8A45D] text-[#0A0A0B] font-semibold'
                        : 'text-[#BEB7A8]'
                    }`}
                  >
                    INR
                  </button>
                  <button
                    type="button"
                    onClick={() => setCurrency('USD')}
                    className={`px-2.5 py-1 text-xs font-mono ${
                      currency === 'USD'
                        ? 'bg-[#C8A45D] text-[#0A0A0B] font-semibold'
                        : 'text-[#BEB7A8]'
                    }`}
                  >
                    USD
                  </button>
                </div>
              </div>

              <div className="pt-2 border-t border-[#2A2D36]">
                <p className="text-xs text-[#BEB7A8]">Suggested Starting Rate</p>
                <p className="font-mono text-3xl font-medium text-[#F5F1E8] tabular-nums mt-1">
                  {currency === 'INR'
                    ? activeService.startingPriceInr
                    : activeService.startingPriceUsd}
                </p>
              </div>

              <div className="pt-2 border-t border-[#2A2D36] space-y-2 text-xs text-[#BEB7A8]">
                <div className="flex items-center justify-between">
                  <span>Turnaround</span>
                  <span className="text-[#F5F1E8] font-medium">
                    {activeService.estimatedDelivery}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span>Project Management</span>
                  <span className="text-[#F5F1E8] font-medium">Single-Point Lead</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* INTERACTIVE INDUSTRY / FORMAT SELECTOR */}
      {activeSelector && (
        <section className="bg-[#141519] border-b border-[#2A2D36] py-16 lg:py-20">
          <div className="max-w-[1440px] mx-auto px-5 sm:px-8">
            <div className="max-w-2xl mb-8">
              <p className="text-xs font-medium tracking-[0.18em] text-[#C8A45D] uppercase mb-2">
                Interactive Configurator
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#F5F1E8]">
                {activeService.selectorTitle}
              </h2>
              <p className="text-sm text-[#BEB7A8] mt-2">{activeService.selectorSubtitle}</p>
            </div>

            <div className="flex flex-wrap gap-2 mb-8">
              {activeService.selectorOptions.map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setSelectedSelectorId(opt.id)}
                  className={`px-4 py-2.5 text-sm font-medium border transition-colors whitespace-nowrap ${
                    opt.id === activeSelector.id
                      ? 'bg-[#C8A45D] text-[#0A0A0B] border-[#C8A45D] font-semibold'
                      : 'bg-[#0A0A0B] text-[#BEB7A8] border-[#2A2D36] hover:border-[#C8A45D]/60 hover:text-[#F5F1E8]'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 border border-[#2A2D36] bg-[#0A0A0B] items-stretch">
              <div className="lg:col-span-7 p-7 sm:p-10 flex flex-col justify-between space-y-6">
                <div className="space-y-4">
                  <div className="flex items-center gap-2 text-xs text-[#C8A45D]">
                    <span>Selected Category: {activeSelector.label}</span>
                    <span aria-hidden="true">·</span>
                    <span>Recommended Option: {activeSelector.suggestedTier}</span>
                  </div>
                  <h3 className="font-display text-2xl sm:text-3xl font-semibold text-[#F5F1E8]">
                    {activeSelector.headline}
                  </h3>
                  <p className="text-sm sm:text-base text-[#BEB7A8] leading-relaxed">
                    {activeSelector.summary}
                  </p>

                  <div className="pt-2">
                    <p className="text-xs font-semibold text-[#F5F1E8] mb-3">
                      Available Design & Execution Modules
                    </p>
                    <ul className="space-y-2.5">
                      {activeSelector.recommendedFeatures.map((feat) => (
                        <li
                          key={feat}
                          className="flex items-start gap-2.5 text-sm text-[#BEB7A8]"
                        >
                          <Check className="w-4 h-4 text-[#C8A45D] shrink-0 mt-0.5" />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="pt-4 border-t border-[#2A2D36] flex flex-wrap items-center justify-between gap-4">
                  <span className="text-xs text-[#BEB7A8]">
                    Visual Direction: {activeSelector.visualTheme}
                  </span>
                  <button
                    type="button"
                    onClick={() =>
                      onOrder({
                        serviceCategory: activeService.name,
                        serviceOption: selectedOption,
                        industryType: activeSelector.label,
                        packageTier: activeSelector.suggestedTier,
                      })
                    }
                    className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#C8A45D] text-[#0A0A0B] text-xs font-semibold hover:bg-[#DEC07D] transition-colors whitespace-nowrap"
                  >
                    <span>Start {activeSelector.label} Project</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              <div className="lg:col-span-5 border-t lg:border-t-0 lg:border-l border-[#2A2D36] min-h-[260px] bg-[#141519] relative overflow-hidden">
                {activeSelector.imageUrl ? (
                  <ResilientImage
                    src={activeSelector.imageUrl}
                    alt={`${activeSelector.label} showcase`}
                    fallbackTitle={activeSelector.headline}
                    className="w-full h-full object-cover lg:absolute lg:inset-0"
                  />
                ) : (
                  <div className="p-8 h-full flex flex-col justify-between bg-gradient-to-br from-[#141519] to-[#0A0A0B]">
                    <div className="w-12 h-12 flex items-center justify-center border border-[#C8A45D]/40 text-[#C8A45D]">
                      <ServiceIcon slug={activeService.slug} className="w-6 h-6" />
                    </div>
                    <div className="space-y-2 mt-8">
                      <p className="text-xs text-[#C8A45D]">Blueprint Specification</p>
                      <p className="font-display text-2xl text-[#F5F1E8]">
                        {activeSelector.headline}
                      </p>
                      <p className="text-xs text-[#BEB7A8]">{activeSelector.visualTheme}</p>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </section>
      )}

      {/* PROBLEMS SOLVED / WHO NEEDS IT / AVAILABLE OPTIONS / INCLUDED */}
      <section className="py-16 lg:py-20 border-b border-[#2A2D36]">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 space-y-16">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
            <div className="border border-[#2A2D36] bg-[#141519] p-7 sm:p-8 space-y-5">
              <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#F5F1E8]">
                Problems This Service Solves
              </h2>
              <ul className="space-y-3">
                {activeService.problemsSolved.map((problem) => (
                  <li key={problem} className="flex items-start gap-3 text-sm text-[#BEB7A8]">
                    <span className="font-mono text-xs text-[#C8A45D] mt-0.5">—</span>
                    <span>{problem}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="border border-[#2A2D36] bg-[#141519] p-7 sm:p-8 space-y-5">
              <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#F5F1E8]">
                Who Needs This Service
              </h2>
              <ul className="space-y-3">
                {activeService.whoNeedsIt.map((audience) => (
                  <li key={audience} className="flex items-start gap-3 text-sm text-[#BEB7A8]">
                    <Check className="w-4 h-4 text-[#C8A45D] shrink-0 mt-0.5" />
                    <span>{audience}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-7 space-y-5">
              <div>
                <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#F5F1E8]">
                  Available Service Options
                </h2>
                <p className="text-sm text-[#BEB7A8] mt-1">
                  Select a specialized deliverable option below to pre-fill your project order.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {activeService.options.map((opt) => (
                  <button
                    key={opt}
                    type="button"
                    onClick={() => setSelectedOption(opt)}
                    className={`p-4 text-left border transition-colors flex items-center justify-between gap-3 ${
                      selectedOption === opt
                        ? 'border-[#C8A45D] bg-[#C8A45D]/10 text-[#F5F1E8]'
                        : 'border-[#2A2D36] bg-[#141519] text-[#BEB7A8] hover:border-[#C8A45D]/50 hover:text-[#F5F1E8]'
                    }`}
                  >
                    <span className="text-sm font-medium">{opt}</span>
                    {selectedOption === opt && (
                      <Check className="w-4 h-4 text-[#C8A45D] shrink-0" />
                    )}
                  </button>
                ))}
              </div>
            </div>

            <div className="lg:col-span-5 border border-[#2A2D36] bg-[#141519] p-7 space-y-5">
              <h2 className="font-display text-2xl font-semibold text-[#F5F1E8]">
                What Is Included
              </h2>
              <ul className="space-y-3">
                {activeService.included.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-sm text-[#BEB7A8]">
                    <Check className="w-4 h-4 text-[#C8A45D] shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <div className="pt-4 border-t border-[#2A2D36] flex items-center justify-between text-xs text-[#BEB7A8]">
                <span>Selected Scope</span>
                <span className="text-[#C8A45D] font-medium">{selectedOption}</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SERVICE-SPECIFIC PRICING: STARTER / PROFESSIONAL / CUSTOM + RATE CARD */}
      <section id="service-pricing" className="bg-[#141519] border-b border-[#2A2D36] py-16 lg:py-20">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 space-y-12">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <p className="text-xs font-medium tracking-[0.18em] text-[#C8A45D] uppercase mb-2">
                Suggested Launch Pricing
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#F5F1E8]">
                {activeService.name} Options
              </h2>
              <p className="text-xs text-[#BEB7A8] mt-2">
                All prices are suggested launch starting rates and remain customizable to your
                exact scope.
              </p>
            </div>
            <button
              type="button"
              onClick={() =>
                onOrder({
                  serviceCategory: activeService.name,
                  serviceOption: selectedOption,
                  packageTier: 'Custom',
                  industryType: activeSelector?.label,
                })
              }
              className="inline-flex items-center gap-2 px-5 py-3 bg-[#C8A45D] text-[#0A0A0B] text-xs font-semibold hover:bg-[#DEC07D] whitespace-nowrap self-start sm:self-auto"
            >
              <span>Get a Custom Quote</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* 3 Tiers: Starter / Professional / Custom */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {activeService.tiers.map((tier) => {
              const isFeatured = tier.tier === 'Professional';
              return (
                <div
                  key={tier.tier}
                  className={`flex flex-col justify-between p-7 border bg-[#0A0A0B] ${
                    isFeatured ? 'border-[#C8A45D]' : 'border-[#2A2D36]'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <h3 className="font-display text-2xl font-semibold text-[#F5F1E8]">
                        {tier.tier}
                      </h3>
                      {isFeatured && (
                        <span className="text-xs font-medium text-[#C8A45D]">
                          Recommended
                        </span>
                      )}
                    </div>
                    <p className="text-xs text-[#BEB7A8] mt-2 leading-relaxed">{tier.audience}</p>

                    <div className="mt-6 pt-5 border-t border-[#2A2D36]">
                      <span className="font-mono text-2xl sm:text-3xl font-semibold text-[#F5F1E8] tabular-nums">
                        {currency === 'INR' ? tier.priceInr : tier.priceUsd}
                      </span>
                      <div className="mt-3 flex flex-wrap items-center gap-4 text-xs text-[#BEB7A8]">
                        <span className="inline-flex items-center gap-1.5">
                          <Clock className="w-3.5 h-3.5 text-[#C8A45D]" />
                          <span>{tier.deliveryTime}</span>
                        </span>
                        <span className="inline-flex items-center gap-1.5">
                          <RefreshCw className="w-3.5 h-3.5 text-[#C8A45D]" />
                          <span>{tier.revisions}</span>
                        </span>
                      </div>
                    </div>

                    <ul className="mt-6 space-y-2.5">
                      {tier.features.map((feat) => (
                        <li key={feat} className="flex items-start gap-2.5 text-sm text-[#BEB7A8]">
                          <Check className="w-4 h-4 text-[#C8A45D] shrink-0 mt-0.5" />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <button
                    type="button"
                    onClick={() =>
                      onOrder({
                        serviceCategory: activeService.name,
                        serviceOption: selectedOption,
                        packageTier: tier.tier,
                        industryType: activeSelector?.label,
                        estimatedBudget: currency === 'INR' ? tier.priceInr : tier.priceUsd,
                      })
                    }
                    className={`mt-8 w-full py-3 px-5 text-sm font-semibold transition-colors ${
                      isFeatured
                        ? 'bg-[#C8A45D] text-[#0A0A0B] hover:bg-[#DEC07D]'
                        : 'border border-[#C8A45D]/70 text-[#C8A45D] hover:bg-[#C8A45D] hover:text-[#0A0A0B]'
                    }`}
                  >
                    {tier.tier === 'Custom'
                      ? 'Get a Custom Quote'
                      : `Choose ${tier.tier}`}
                  </button>
                </div>
              );
            })}
          </div>

          {/* Itemized Suggested Launch Rate Card */}
          <div className="border border-[#2A2D36] bg-[#0A0A0B] overflow-hidden">
            <div className="px-6 py-4 border-b border-[#2A2D36] flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <h3 className="font-display text-2xl font-semibold text-[#F5F1E8]">
                {activeService.name} — Suggested Launch Rate Card
              </h3>
              <span className="text-xs font-mono text-[#C8A45D]">
                India & Global Guidance ({currency})
              </span>
            </div>
            <div className="divide-y divide-[#2A2D36]">
              {activeService.rateCard.map((row) => (
                <div
                  key={row.item}
                  className="px-6 py-3.5 flex items-center justify-between gap-4 text-sm hover:bg-[#141519]"
                >
                  <span className="text-[#F5F1E8]">{row.item}</span>
                  <span className="font-mono text-[#C8A45D] tabular-nums shrink-0">
                    {currency === 'INR' ? row.priceInr : row.priceUsd}
                  </span>
                </div>
              ))}
            </div>
            {activeService.pricingNote && (
              <div className="px-6 py-3.5 bg-[#141519] border-t border-[#2A2D36] text-xs text-[#BEB7A8]">
                {activeService.pricingNote}
              </div>
            )}
          </div>
        </div>
      </section>

      {/* FREQUENTLY ASKED QUESTIONS & FINAL SERVICE CTA */}
      <section className="py-16 lg:py-20">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-7 space-y-4">
            <h2 className="font-display text-3xl font-semibold text-[#F5F1E8] mb-6">
              Frequently Asked Questions
            </h2>
            {activeService.faqs.map((faq, index) => {
              const isOpen = openFaqIdx === index;
              return (
                <div key={faq.question} className="border border-[#2A2D36] bg-[#141519]">
                  <button
                    type="button"
                    onClick={() => setOpenFaqIdx(isOpen ? null : index)}
                    className="w-full px-6 py-4 text-left flex items-center justify-between gap-4"
                  >
                    <span className="text-sm font-medium text-[#F5F1E8]">{faq.question}</span>
                    <ChevronDown
                      className={`w-4 h-4 text-[#C8A45D] shrink-0 transition-transform ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-6 pb-5 pt-1 text-sm text-[#BEB7A8] leading-relaxed border-t border-[#2A2D36]/60">
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          <div className="lg:col-span-5 border border-[#C8A45D]/40 bg-[#141519] p-8 space-y-5">
            <h3 className="font-display text-2xl sm:text-3xl font-semibold text-[#F5F1E8]">
              Ready to Commission {activeService.shortName}?
            </h3>
            <p className="text-sm text-[#BEB7A8] leading-relaxed">
              Submit your project brief now with{' '}
              <strong className="text-[#F5F1E8]">{selectedOption}</strong> pre-selected. We
              respond with a clear quote, delivery timeline, and confirmation inside your Client
              Portal.
            </p>
            <button
              type="button"
              onClick={() =>
                onOrder({
                  serviceCategory: activeService.name,
                  serviceOption: selectedOption,
                  industryType: activeSelector?.label,
                  packageTier: 'Custom',
                })
              }
              className="w-full py-3.5 px-6 bg-[#C8A45D] text-[#0A0A0B] text-sm font-semibold hover:bg-[#DEC07D] transition-colors flex items-center justify-center gap-2"
            >
              <span>Get a Custom Quote</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
