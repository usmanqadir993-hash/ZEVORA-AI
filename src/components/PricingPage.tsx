import { useState } from 'react';
import { ArrowRight, Check, Clock, RefreshCw } from 'lucide-react';
import { useAgencyData } from '../context/AgencyDataContext';
import { OrderDraft, PageRoute } from '../types';

interface PricingPageProps {
  onNavigate: (route: PageRoute) => void;
  onOrder: (draft: OrderDraft) => void;
}

export function PricingPage({ onNavigate, onOrder }: PricingPageProps) {
  const { services, bundles, currency, setCurrency } = useAgencyData();
  const [selectedSlug, setSelectedSlug] = useState<string>(services[0]?.slug || 'web-development');

  const activeService = services.find((s) => s.slug === selectedSlug) || services[0];

  return (
    <div className="bg-[#0A0A0B] min-h-screen py-16 lg:py-20">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 space-y-20">
        {/* Header + Currency */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 border-b border-[#2A2D36] pb-10">
          <div className="max-w-2xl space-y-3">
            <p className="text-xs font-medium tracking-[0.18em] text-[#C8A45D] uppercase">
              Affordable-Premium Launch Pricing
            </p>
            <h1
              className="font-display text-4xl sm:text-5xl font-semibold text-[#F5F1E8]"
              style={{ textWrap: 'balance' }}
            >
              Business Bundles & Per-Service Rates.
            </h1>
            <p className="text-base text-[#BEB7A8] leading-relaxed">
              Choose an all-in-one Silver, Gold, or Diamond launch bundle—or explore individual
              service packages across Starter, Professional, and Custom tiers.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <span className="text-xs text-[#BEB7A8]">Currency:</span>
            <div className="inline-flex border border-[#2A2D36] bg-[#141519] p-1">
              <button
                type="button"
                onClick={() => setCurrency('INR')}
                className={`px-3.5 py-1.5 text-xs font-mono ${
                  currency === 'INR'
                    ? 'bg-[#C8A45D] text-[#0A0A0B] font-semibold'
                    : 'text-[#BEB7A8] hover:text-[#F5F1E8]'
                }`}
              >
                INR ₹
              </button>
              <button
                type="button"
                onClick={() => setCurrency('USD')}
                className={`px-3.5 py-1.5 text-xs font-mono ${
                  currency === 'USD'
                    ? 'bg-[#C8A45D] text-[#0A0A0B] font-semibold'
                    : 'text-[#BEB7A8] hover:text-[#F5F1E8]'
                }`}
              >
                USD $
              </button>
            </div>
          </div>
        </div>

        {/* SECTION 1: OVERALL BUSINESS PACKAGES (SILVER / GOLD / DIAMOND BUNDLES) */}
        <section className="space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <p className="text-xs font-medium tracking-[0.18em] text-[#C8A45D] uppercase mb-2">
                Combined Business Bundles
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#F5F1E8]">
                Silver, Gold & Diamond Packages
              </h2>
              <p className="text-sm text-[#BEB7A8] mt-2">
                Curated multi-service bundles uniting website creation, brand graphics, and search
                readiness—built for businesses launching fast.
              </p>
            </div>
            <p className="text-xs text-[#BEB7A8] max-w-xs">
              All packages are suggested starting prices. Final quote depends on project scope.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {bundles.map((bundle) => {
              const isGold = bundle.tier === 'Gold';
              return (
                <div
                  key={bundle.tier}
                  className={`p-8 border flex flex-col justify-between bg-[#141519] ${
                    isGold ? 'border-[#C8A45D]' : 'border-[#2A2D36]'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="font-display text-3xl font-semibold text-[#F5F1E8]">
                        {bundle.tier}
                      </h3>
                      <span
                        className={`text-xs font-medium ${
                          isGold ? 'text-[#C8A45D]' : 'text-[#BEB7A8]'
                        }`}
                      >
                        {bundle.badge}
                      </span>
                    </div>
                    <p className="text-sm text-[#BEB7A8] mt-2">{bundle.audience}</p>

                    <div className="mt-6 pt-6 border-t border-[#2A2D36]">
                      <p className="font-mono text-4xl font-semibold text-[#F5F1E8] tabular-nums">
                        {currency === 'INR' ? bundle.priceInr : bundle.priceUsd}
                      </p>
                      <div className="mt-3 flex flex-wrap items-center gap-4 text-xs text-[#BEB7A8]">
                        <span className="inline-flex items-center gap-1.5">
                          <Clock className="w-3.5 h-3.5 text-[#C8A45D]" />
                          <span>Est. delivery: {bundle.deliveryTime}</span>
                        </span>
                        <span className="inline-flex items-center gap-1.5">
                          <RefreshCw className="w-3.5 h-3.5 text-[#C8A45D]" />
                          <span>{bundle.revisions}</span>
                        </span>
                      </div>
                    </div>

                    <ul className="mt-6 space-y-3">
                      {bundle.features.map((feat) => (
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
                        serviceCategory: 'Web Development',
                        serviceOption: `${bundle.tier} Business Bundle`,
                        packageTier: bundle.tier,
                        estimatedBudget:
                          currency === 'INR' ? bundle.priceInr : bundle.priceUsd,
                      })
                    }
                    className={`mt-8 w-full py-3.5 px-6 text-sm font-semibold transition-colors flex items-center justify-center gap-2 ${
                      isGold
                        ? 'bg-[#C8A45D] text-[#0A0A0B] hover:bg-[#DEC07D]'
                        : 'border border-[#C8A45D] text-[#C8A45D] hover:bg-[#C8A45D] hover:text-[#0A0A0B]'
                    }`}
                  >
                    <span>Get Started — {bundle.tier}</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              );
            })}
          </div>
        </section>

        {/* SECTION 2: INDIVIDUAL SERVICE PRICING & RATE CARD EXPLORER */}
        <section className="space-y-8 border-t border-[#2A2D36] pt-14">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <p className="text-xs font-medium tracking-[0.18em] text-[#C8A45D] uppercase mb-2">
                Individual Service Pricing
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#F5F1E8]">
                Starter, Professional & Custom Service Rates
              </h2>
            </div>
            <button
              type="button"
              onClick={() =>
                onOrder({
                  serviceCategory: activeService.name,
                  packageTier: 'Custom',
                })
              }
              className="inline-flex items-center gap-2 px-5 py-3 bg-[#C8A45D] text-[#0A0A0B] text-xs font-semibold hover:bg-[#DEC07D] self-start sm:self-auto"
            >
              <span>Get a Custom Quote</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Service Selector Tabs */}
          <div className="flex flex-wrap gap-2">
            {services.map((svc) => (
              <button
                key={svc.slug}
                type="button"
                onClick={() => setSelectedSlug(svc.slug)}
                className={`px-4 py-2.5 text-sm font-medium border transition-colors whitespace-nowrap ${
                  svc.slug === activeService.slug
                    ? 'bg-[#C8A45D] text-[#0A0A0B] border-[#C8A45D] font-semibold'
                    : 'bg-[#141519] text-[#BEB7A8] border-[#2A2D36] hover:border-[#C8A45D]/50 hover:text-[#F5F1E8]'
                }`}
              >
                {svc.index}. {svc.shortName}
              </button>
            ))}
          </div>

          {/* Starter / Professional / Custom Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {activeService.tiers.map((tier) => {
              const isPro = tier.tier === 'Professional';
              return (
                <div
                  key={tier.tier}
                  className={`p-7 border flex flex-col justify-between bg-[#141519] ${
                    isPro ? 'border-[#C8A45D]' : 'border-[#2A2D36]'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <h3 className="font-display text-2xl font-semibold text-[#F5F1E8]">
                        {tier.tier}
                      </h3>
                      {isPro && (
                        <span className="text-xs font-medium text-[#C8A45D]">Most Selected</span>
                      )}
                    </div>
                    <p className="text-sm text-[#BEB7A8] mt-2">{tier.audience}</p>

                    <div className="mt-5 pt-5 border-t border-[#2A2D36]">
                      <p className="font-mono text-2xl sm:text-3xl font-semibold text-[#F5F1E8] tabular-nums">
                        {currency === 'INR' ? tier.priceInr : tier.priceUsd}
                      </p>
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
                        serviceOption: activeService.options[0],
                        packageTier: tier.tier,
                        estimatedBudget: currency === 'INR' ? tier.priceInr : tier.priceUsd,
                      })
                    }
                    className={`mt-8 w-full py-3 px-5 text-sm font-semibold transition-colors flex items-center justify-center gap-2 ${
                      isPro
                        ? 'bg-[#C8A45D] text-[#0A0A0B] hover:bg-[#DEC07D]'
                        : 'border border-[#C8A45D] text-[#C8A45D] hover:bg-[#C8A45D] hover:text-[#0A0A0B]'
                    }`}
                  >
                    <span>
                      {tier.tier === 'Custom' ? 'Get a Custom Quote' : `Select ${tier.tier}`}
                    </span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              );
            })}
          </div>

          {/* Itemized Rate Card */}
          <div className="border border-[#2A2D36] bg-[#141519] overflow-hidden">
            <div className="px-6 py-4 border-b border-[#2A2D36] bg-[#0A0A0B] flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <h3 className="font-display text-2xl font-semibold text-[#F5F1E8]">
                {activeService.name} — Suggested Launch Price Table
              </h3>
              <button
                type="button"
                onClick={() => onNavigate({ name: 'services', slug: activeService.slug })}
                className="text-xs font-semibold text-[#C8A45D] hover:text-[#DEC07D]"
              >
                Open Full {activeService.shortName} Page →
              </button>
            </div>
            <div className="divide-y divide-[#2A2D36]">
              {activeService.rateCard.map((row) => (
                <div
                  key={row.item}
                  className="px-6 py-3.5 flex items-center justify-between gap-4 text-sm"
                >
                  <span className="text-[#F5F1E8]">{row.item}</span>
                  <span className="font-mono text-[#C8A45D] tabular-nums shrink-0">
                    {currency === 'INR' ? row.priceInr : row.priceUsd}
                  </span>
                </div>
              ))}
            </div>
            {activeService.pricingNote && (
              <div className="px-6 py-3.5 bg-[#0A0A0B] border-t border-[#2A2D36] text-xs text-[#BEB7A8]">
                {activeService.pricingNote}
              </div>
            )}
          </div>
        </section>

        {/* Transparent Scope & External Costs Notice */}
        <div className="border border-[#2A2D36] bg-[#141519] p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="space-y-1.5 max-w-2xl">
            <h3 className="font-display text-2xl font-semibold text-[#F5F1E8]">
              Transparent Pricing Terms
            </h3>
            <p className="text-sm text-[#BEB7A8]">
              All listed prices are suggested launch rates. Domain registration, paid hosting,
              premium plugins, stock footage, paid APIs, and Google/Meta advertising budgets remain
              separate and billed directly at actuals.
            </p>
          </div>
          <button
            type="button"
            onClick={() =>
              onOrder({
                serviceCategory: activeService.name,
                packageTier: 'Custom',
              })
            }
            className="px-6 py-3 bg-[#C8A45D] text-[#0A0A0B] text-sm font-semibold hover:bg-[#DEC07D] transition-colors whitespace-nowrap shrink-0"
          >
            Get a Custom Quote
          </button>
        </div>
      </div>
    </div>
  );
}
