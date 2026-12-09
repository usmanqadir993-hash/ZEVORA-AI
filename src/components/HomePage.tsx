import { ArrowRight, Check, MessageSquare, ShieldCheck, Sparkles } from 'lucide-react';
import { motion } from 'motion/react';
import { useAgencyData } from '../context/AgencyDataContext';
import { GENERATED_IMAGES } from '../data/servicesData';
import { OrderDraft, PageRoute } from '../types';
import { ResilientImage } from './ResilientImage';
import { ServiceIcon } from './ServiceIcon';

interface HomePageProps {
  onNavigate: (route: PageRoute) => void;
  onOrder: (draft?: OrderDraft) => void;
}

const WHY_ZEVORA = [
  {
    index: '01',
    title: 'Professional Project Management',
    description:
      'You work directly with one dedicated ZEVORA project lead from initial briefing through final approval—zero chaotic handoffs.',
  },
  {
    index: '02',
    title: 'Multiple Digital Solutions',
    description:
      'Web engineering, cinema editing, SEO, paid media, social management, automation, and brand design unified under one roof.',
  },
  {
    index: '03',
    title: 'Affordable Service Packages',
    description:
      'Structured Silver, Gold, and Diamond tiers priced transparently in INR and USD so emerging businesses can scale without agency bloat.',
  },
  {
    index: '04',
    title: 'Quality-Focused Delivery',
    description:
      'Every deliverable passes internal design, technical performance, and accuracy inspection before it ever reaches your portal.',
  },
  {
    index: '05',
    title: 'Dedicated Customer Support',
    description:
      'Track milestones, submit revision requests, and message our team directly inside your private Client Portal or WhatsApp desk.',
  },
  {
    index: '06',
    title: 'Reliable Communication',
    description:
      'Clear timelines, realistic delivery windows, and proactive milestone updates from brief intake to final sign-off.',
  },
];

const PROCESS_STEPS = [
  {
    step: '01',
    title: 'Choose Your Service.',
    detail:
      'Explore our dedicated service pages and select the discipline, industry layout, and package tier that fit your objective.',
  },
  {
    step: '02',
    title: 'Submit Your Project Requirements.',
    detail:
      'Complete our structured project brief with your goals, reference links, budget, and preferred timeline in minutes.',
  },
  {
    step: '03',
    title: 'We Manage and Execute Your Project.',
    detail:
      'ZEVORA coordinates specialist execution, enforces timeline milestones, and conducts thorough quality assurance.',
  },
  {
    step: '04',
    title: 'Receive Your Final Delivery.',
    detail:
      'Review completed deliverables in your Client Portal, request any included revisions, and launch with confidence.',
  },
];

export function HomePage({ onNavigate, onOrder }: HomePageProps) {
  const { services, portfolio, testimonials, currency, setCurrency } = useAgencyData();

  return (
    <div>
      {/* HERO SECTION */}
      <section className="relative bg-[#0A0A0B] border-b border-[#2A2D36]">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 pt-12 pb-12 lg:pt-16 lg:pb-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            {/* Left Copy Column */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-6 flex flex-col justify-between py-2"
            >
              <div className="space-y-6">
                <p className="text-xs font-medium tracking-[0.18em] text-[#C8A45D] uppercase">
                  International Digital Agency · India & Global
                </p>

                <h1
                  className="font-display font-semibold text-[#F5F1E8] leading-[1.06] tracking-tight max-w-xl"
                  style={{
                    fontSize: 'clamp(2.35rem, 4.3vw, 3.9rem)',
                    textWrap: 'balance',
                  }}
                >
                  Transform Your Ideas Into Digital Success.
                </h1>

                <p className="text-base sm:text-lg text-[#BEB7A8] leading-relaxed max-w-xl">
                  From powerful websites to intelligent automation, ZEVORA helps businesses build,
                  grow, and succeed in the digital world.
                </p>

                <div className="pt-2 flex flex-wrap items-center gap-4">
                  <button
                    type="button"
                    onClick={() => onOrder({ serviceCategory: 'Web Development' })}
                    className="inline-flex items-center gap-2.5 px-7 py-3.5 bg-[#C8A45D] text-[#0A0A0B] text-sm font-semibold hover:bg-[#DEC07D] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F5F1E8]"
                  >
                    <span>Start Your Project</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>

                  <button
                    type="button"
                    onClick={() => onNavigate({ name: 'services', slug: 'web-development' })}
                    className="inline-flex items-center gap-2 px-6 py-3.5 border border-[#2A2D36] bg-[#141519] text-[#F5F1E8] text-sm font-medium hover:border-[#C8A45D] hover:text-[#C8A45D] transition-colors whitespace-nowrap shrink-0"
                  >
                    <span>Explore Our Services</span>
                  </button>
                </div>
              </div>

              <div className="pt-10 mt-10 border-t border-[#2A2D36] flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-[#BEB7A8]">
                <span>Single-Point Agency Delivery</span>
                <span aria-hidden="true">·</span>
                <span>Quality-Verified Execution</span>
                <span aria-hidden="true">·</span>
                <span>Dedicated Client Tracking Portal</span>
              </div>
            </motion.div>

            {/* Right Studio Visual Column */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-6 relative min-h-[320px] lg:min-h-[480px] border border-[#2A2D36] bg-[#141519] overflow-hidden"
            >
              <ResilientImage
                src={GENERATED_IMAGES.heroStudio}
                alt="ZEVORA architectural digital agency studio interior"
                objectPosition="22% center"
                className="w-full h-full object-cover lg:absolute lg:inset-0"
                fallbackTitle="ZEVORA Digital Studio"
              />
              <div
                className="absolute inset-0 bg-gradient-to-t from-[#0A0A0B]/90 via-[#0A0A0B]/20 to-transparent pointer-events-none"
                aria-hidden="true"
              />
              <div className="absolute bottom-0 left-0 right-0 p-6 flex items-end justify-between gap-4">
                <div>
                  <p className="text-xs text-[#C8A45D] font-medium">Managed Agency Standard</p>
                  <p className="font-display text-xl text-[#F5F1E8] mt-0.5">
                    Strategy, Engineering, Media & Automation
                  </p>
                </div>
                <span className="hidden sm:inline-block font-mono text-xs text-[#BEB7A8] tabular-nums">
                  8 Disciplines
                </span>
              </div>
            </motion.div>
          </div>

          {/* 4-Column Full-Width Studio Strip Below Hero Split */}
          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border border-[#2A2D36] bg-[#141519] divide-y sm:divide-y-0 sm:divide-x divide-[#2A2D36]">
            {[
              {
                label: 'Service Model',
                value: 'Full-Service Agency',
                note: 'One accountable partner from brief to delivery',
              },
              {
                label: 'Coverage',
                value: 'India & Worldwide',
                note: 'Tailored packages in INR and USD',
              },
              {
                label: 'Core Capabilities',
                value: '8 Digital Divisions',
                note: 'Web, Video, SEO, Ads, Social, Automation, Brand',
              },
              {
                label: 'Client Portal',
                value: 'Live Order Tracking',
                note: 'Milestones, deliverables & revision desk',
              },
            ].map((item) => (
              <div key={item.label} className="p-5 sm:p-6">
                <p className="text-xs text-[#BEB7A8]">{item.label}</p>
                <p className="font-display text-xl font-semibold text-[#F5F1E8] mt-1">
                  {item.value}
                </p>
                <p className="text-xs text-[#BEB7A8]/80 mt-1">{item.note}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SERVICES OVERVIEW */}
      <section className="bg-[#0A0A0B] py-20 lg:py-24 border-b border-[#2A2D36]">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div className="max-w-2xl">
              <p className="text-xs font-medium tracking-[0.18em] text-[#C8A45D] uppercase mb-3">
                Core Disciplines
              </p>
              <h2
                className="font-display text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#F5F1E8] leading-tight"
                style={{ textWrap: 'balance' }}
              >
                Comprehensive Digital Services Under One Brand.
              </h2>
            </div>

            <div className="flex items-center gap-3 self-start md:self-auto">
              <span className="text-xs text-[#BEB7A8]">Pricing Currency:</span>
              <div className="inline-flex border border-[#2A2D36] bg-[#141519] p-1">
                <button
                  type="button"
                  onClick={() => setCurrency('INR')}
                  className={`px-3 py-1.5 text-xs font-mono transition-colors ${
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
                  className={`px-3 py-1.5 text-xs font-mono transition-colors ${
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

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {services.map((svc, idx) => {
              const isFeatureSpan = idx === 0;
              return (
                <article
                  key={svc.slug}
                  className={`group flex flex-col justify-between border border-[#2A2D36] bg-[#141519] hover:border-[#C8A45D]/70 transition-colors p-6 sm:p-7 ${
                    isFeatureSpan ? 'md:col-span-2' : ''
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-4 mb-5">
                      <div className="flex items-center gap-2 text-xs font-mono text-[#C8A45D] tabular-nums">
                        <span>{svc.index}</span>
                        {svc.isLaunchFocus && (
                          <>
                            <span aria-hidden="true" className="text-[#2A2D36]">·</span>
                            <span className="font-sans text-[11px] font-medium text-[#BEB7A8]">
                              Core Launch Focus
                            </span>
                          </>
                        )}
                      </div>
                      <div className="w-10 h-10 flex items-center justify-center border border-[#2A2D36] bg-[#0A0A0B] text-[#C8A45D] group-hover:border-[#C8A45D]/60 transition-colors">
                        <ServiceIcon slug={svc.slug} className="w-5 h-5" />
                      </div>
                    </div>

                    <h3 className="font-display text-2xl font-semibold text-[#F5F1E8] group-hover:text-[#C8A45D] transition-colors">
                      {svc.name}
                    </h3>

                    <p className="text-sm text-[#BEB7A8] leading-relaxed mt-3">{svc.tagline}</p>

                    <div className="mt-5 pt-4 border-t border-[#2A2D36]/70 flex flex-wrap gap-x-3 gap-y-1 text-xs text-[#BEB7A8]/90">
                      {svc.options.slice(0, isFeatureSpan ? 5 : 3).map((opt, i, arr) => (
                        <span key={opt} className="inline-flex items-center gap-3">
                          <span>{opt}</span>
                          {i < arr.length - 1 && (
                            <span aria-hidden="true" className="text-[#2A2D36]">
                              /
                            </span>
                          )}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="mt-7 pt-5 border-t border-[#2A2D36] flex items-center justify-between gap-4">
                    <div>
                      <span className="block text-[11px] text-[#BEB7A8]">Starting From</span>
                      <span className="font-mono text-sm font-medium text-[#F5F1E8] tabular-nums">
                        {currency === 'INR' ? svc.startingPriceInr : svc.startingPriceUsd}
                      </span>
                    </div>

                    <button
                      type="button"
                      onClick={() => onNavigate({ name: 'services', slug: svc.slug })}
                      className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold border border-[#C8A45D]/60 text-[#C8A45D] hover:bg-[#C8A45D] hover:text-[#0A0A0B] transition-colors whitespace-nowrap shrink-0"
                    >
                      <span>Explore Service</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* WHY CHOOSE ZEVORA */}
      <section className="bg-[#141519] py-20 lg:py-24 border-b border-[#2A2D36]">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            <div className="lg:col-span-5 space-y-6">
              <p className="text-xs font-medium tracking-[0.18em] text-[#C8A45D] uppercase">
                Why Choose ZEVORA
              </p>
              <h2
                className="font-display text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#F5F1E8] leading-tight"
                style={{ textWrap: 'balance' }}
              >
                One Agency Standard. Zero Freelancer Chaos.
              </h2>
              <p className="text-base text-[#BEB7A8] leading-relaxed">
                Businesses do not fail digitally because ideas lack ambition—they stall when
                communication fragments across disconnected contractors. ZEVORA acts as your single
                accountable digital partner: scoping requirements, directing vetted specialists,
                auditing quality, and delivering finished assets on schedule.
              </p>

              <div className="pt-4">
                <button
                  type="button"
                  onClick={() => onNavigate({ name: 'about' })}
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[#C8A45D] hover:text-[#DEC07D] transition-colors"
                >
                  <span>Read About Our Agency Model</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 border-t border-l border-[#2A2D36]">
              {WHY_ZEVORA.map((item) => (
                <div
                  key={item.index}
                  className="p-6 sm:p-7 border-r border-b border-[#2A2D36] bg-[#0A0A0B]/40"
                >
                  <span className="font-mono text-xs text-[#C8A45D] tabular-nums">
                    {item.index}
                  </span>
                  <h3 className="font-display text-xl font-semibold text-[#F5F1E8] mt-2">
                    {item.title}
                  </h3>
                  <p className="text-sm text-[#BEB7A8] leading-relaxed mt-2">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* OUR PROCESS (IVORY LUXURY CONTRAST BAND) */}
      <section className="bg-[#F5F1E8] text-[#0A0A0B] py-20 lg:py-24 border-b border-[#DCD6C8]">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8">
          <div className="max-w-2xl mb-14">
            <p className="text-xs font-semibold tracking-[0.18em] text-[#8E6F32] uppercase mb-3">
              Our Process
            </p>
            <h2
              className="font-display text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#0A0A0B] leading-tight"
              style={{ textWrap: 'balance' }}
            >
              Four Clear Steps From Briefing to Launch.
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {PROCESS_STEPS.map((item) => (
              <div
                key={item.step}
                className="pt-6 border-t-2 border-[#0A0A0B]/20 flex flex-col justify-between"
              >
                <div>
                  <span className="font-mono text-sm font-semibold text-[#8E6F32] tabular-nums">
                    Step {item.step}
                  </span>
                  <h3 className="font-display text-2xl font-semibold text-[#0A0A0B] mt-3">
                    {item.title}
                  </h3>
                  <p className="text-sm text-[#353740] leading-relaxed mt-3">{item.detail}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PORTFOLIO / OUR WORK PREVIEW */}
      <section className="bg-[#0A0A0B] py-20 lg:py-24 border-b border-[#2A2D36]">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div className="max-w-2xl">
              <p className="text-xs font-medium tracking-[0.18em] text-[#C8A45D] uppercase mb-3">
                Portfolio & Capabilities
              </p>
              <h2
                className="font-display text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#F5F1E8] leading-tight"
                style={{ textWrap: 'balance' }}
              >
                Selected Industry Demonstrations.
              </h2>
              <p className="text-sm text-[#BEB7A8] mt-3">
                Curated capability demonstrations illustrating ZEVORA’s design and engineering
                standards across key client verticals.
              </p>
            </div>

            <button
              type="button"
              onClick={() => onNavigate({ name: 'work' })}
              className="inline-flex items-center gap-2 px-5 py-2.5 border border-[#2A2D36] text-sm font-medium text-[#F5F1E8] hover:border-[#C8A45D] hover:text-[#C8A45D] transition-colors whitespace-nowrap shrink-0 self-start md:self-auto"
            >
              <span>View All Work</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {portfolio.slice(0, 3).map((project) => (
              <article
                key={project.id}
                className="border border-[#2A2D36] bg-[#141519] flex flex-col justify-between overflow-hidden group"
              >
                <div>
                  <div className="aspect-[4/3] w-full overflow-hidden border-b border-[#2A2D36] bg-[#0A0A0B]">
                    <ResilientImage
                      src={project.imageUrl}
                      alt={project.title}
                      fallbackTitle={project.title}
                      className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-300"
                    />
                  </div>
                  <div className="p-6">
                    <div className="flex items-center gap-2 text-xs text-[#BEB7A8]">
                      <span className="text-[#C8A45D]">{project.category}</span>
                      <span aria-hidden="true">·</span>
                      <span>{project.industry}</span>
                      {project.isSample && (
                        <>
                          <span aria-hidden="true">·</span>
                          <span>Concept Project</span>
                        </>
                      )}
                    </div>

                    <h3 className="font-display text-2xl font-semibold text-[#F5F1E8] mt-3">
                      {project.title}
                    </h3>
                    <p className="text-sm text-[#BEB7A8] leading-relaxed mt-2">
                      {project.summary}
                    </p>
                  </div>
                </div>

                <div className="px-6 py-4 border-t border-[#2A2D36] flex items-center justify-between gap-4">
                  <span className="text-xs text-[#BEB7A8] truncate">{project.deliverables}</span>
                  <button
                    type="button"
                    onClick={() =>
                      onOrder({
                        serviceCategory: project.category,
                        industryType: project.industry,
                      })
                    }
                    className="text-xs font-semibold text-[#C8A45D] hover:text-[#DEC07D] whitespace-nowrap shrink-0"
                  >
                    Request Similar
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* TESTIMONIALS (STRICTLY AUTHENTIC — ZERO FAKE REVIEWS) */}
      <section className="bg-[#141519] py-20 border-b border-[#2A2D36]">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div className="max-w-2xl">
              <p className="text-xs font-medium tracking-[0.18em] text-[#C8A45D] uppercase mb-3">
                Client Feedback
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#F5F1E8]">
                Verified Client Voices
              </h2>
            </div>
            <p className="text-xs text-[#BEB7A8]">
              Only genuine, verified client reviews are published here.
            </p>
          </div>

          {testimonials.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {testimonials.map((t) => (
                <blockquote
                  key={t.id}
                  className="p-7 border border-[#2A2D36] bg-[#0A0A0B] flex flex-col justify-between gap-6"
                >
                  <p className="text-sm text-[#F5F1E8] leading-relaxed">“{t.quote}”</p>
                  <footer className="pt-4 border-t border-[#2A2D36]">
                    <p className="font-display text-lg font-semibold text-[#F5F1E8]">
                      {t.clientName}
                    </p>
                    <p className="text-xs text-[#BEB7A8] mt-0.5">
                      {t.roleAndCompany} · {t.serviceUsed}
                    </p>
                    <p className="text-xs text-[#C8A45D] mt-2">{t.outcome}</p>
                  </footer>
                </blockquote>
              ))}
            </div>
          ) : (
            <div className="border border-[#2A2D36] bg-[#0A0A0B] p-8 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-8 space-y-3">
                <div className="inline-flex items-center gap-2 text-xs font-medium text-[#C8A45D]">
                  <ShieldCheck className="w-4 h-4" />
                  <span>Zero-Fabrication Review Policy</span>
                </div>
                <h3 className="font-display text-2xl sm:text-3xl font-semibold text-[#F5F1E8]">
                  Genuine Client Reviews Are Published Directly Upon Project Delivery.
                </h3>
                <p className="text-sm text-[#BEB7A8] leading-relaxed max-w-2xl">
                  ZEVORA never displays placeholder or fabricated testimonials. As active client
                  commissions conclude across India and international markets, verified partner
                  reviews and measurable delivery outcomes are published here automatically.
                </p>
              </div>
              <div className="lg:col-span-4 flex flex-col sm:flex-row lg:flex-col gap-3 lg:items-end">
                <button
                  type="button"
                  onClick={() => onOrder({ serviceCategory: 'Web Development' })}
                  className="px-6 py-3 bg-[#C8A45D] text-[#0A0A0B] text-sm font-semibold hover:bg-[#DEC07D] transition-colors whitespace-nowrap"
                >
                  Commission Our Next Project
                </button>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* FINAL CALL TO ACTION */}
      <section className="bg-[#0A0A0B] py-20 lg:py-28">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8">
          <div className="border border-[#C8A45D]/40 bg-gradient-to-br from-[#141519] via-[#0A0A0B] to-[#141519] p-10 sm:p-14 lg:p-16 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
            <div className="max-w-2xl space-y-4">
              <div className="inline-flex items-center gap-2 text-xs text-[#C8A45D]">
                <Sparkles className="w-4 h-4" />
                <span>Launch With Confidence</span>
              </div>
              <h2
                className="font-display text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#F5F1E8] leading-tight"
                style={{ textWrap: 'balance' }}
              >
                Ready to Build Something Great?
              </h2>
              <p className="text-base text-[#BEB7A8] leading-relaxed">
                Tell us what you are building. Our team will scope your requirements, recommend the
                ideal package, and manage execution end to end.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-4 shrink-0">
              <button
                type="button"
                onClick={() => onOrder({ serviceCategory: 'Web Development' })}
                className="inline-flex items-center gap-2.5 px-7 py-4 bg-[#C8A45D] text-[#0A0A0B] text-sm font-semibold hover:bg-[#DEC07D] transition-colors whitespace-nowrap"
              >
                <span>Start Your Project Today</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => onNavigate({ name: 'contact' })}
                className="inline-flex items-center gap-2 px-6 py-4 border border-[#2A2D36] text-[#F5F1E8] text-sm font-medium hover:border-[#C8A45D] hover:text-[#C8A45D] transition-colors whitespace-nowrap"
              >
                <MessageSquare className="w-4 h-4" />
                <span>Speak With Our Desk</span>
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
