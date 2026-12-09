import { ArrowRight, Check, Mail, MessageCircle, ShieldCheck } from 'lucide-react';
import { AGENCY_CONTACT, GENERATED_IMAGES } from '../data/servicesData';
import { OrderDraft, PageRoute } from '../types';
import { ResilientImage } from './ResilientImage';

export function AboutPage({
  onNavigate,
  onOrder,
}: {
  onNavigate: (route: PageRoute) => void;
  onOrder: (draft?: OrderDraft) => void;
}) {
  return (
    <div className="bg-[#0A0A0B] min-h-screen py-16 lg:py-20">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 space-y-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch border-b border-[#2A2D36] pb-14">
          <div className="lg:col-span-7 space-y-6 flex flex-col justify-center">
            <p className="text-xs font-medium tracking-[0.18em] text-[#C8A45D] uppercase">
              About ZEVORA
            </p>
            <h1
              className="font-display text-4xl sm:text-5xl font-semibold text-[#F5F1E8] leading-tight"
              style={{ textWrap: 'balance' }}
            >
              Built in India to Serve Ambitious Brands Worldwide.
            </h1>
            <p className="text-base text-[#BEB7A8] leading-relaxed">
              ZEVORA is an international digital agency structured around unified accountability.
              Rather than forcing founders to coordinate separate web developers, video editors,
              marketers, and automation consultants, ZEVORA brings every core digital capability
              into one cohesive agency workflow.
            </p>
            <p className="text-base text-[#BEB7A8] leading-relaxed">
              From discovery and scope architecture to specialist production, internal quality
              audits, and post-launch support, every project moves through a disciplined management
              pipeline built for speed, clarity, and commercial return.
            </p>
          </div>

          <div className="lg:col-span-5 border border-[#2A2D36] bg-[#141519] min-h-[300px] relative overflow-hidden">
            <ResilientImage
              src={GENERATED_IMAGES.heroStudio}
              alt="ZEVORA agency meeting space"
              objectPosition="22% center"
              className="w-full h-full object-cover lg:absolute lg:inset-0"
              fallbackTitle="ZEVORA Agency"
            />
          </div>
        </div>

        {/* Agency Delivery Standards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            {
              index: '01',
              title: 'Single-Point Ownership',
              text: 'Every client communicates with one dedicated ZEVORA desk responsible for schedules, clarity, and standards.',
            },
            {
              index: '02',
              title: 'Curated Multi-Disciplinary Craft',
              text: 'Our studio pairs senior creative direction with specialized engineering, media, SEO, and automation talent.',
            },
            {
              index: '03',
              title: 'Transparent Client Portal',
              text: 'Track project status, review final deliverables, request revisions, and communicate directly inside your secure account.',
            },
          ].map((pillar) => (
            <div key={pillar.index} className="p-7 border border-[#2A2D36] bg-[#141519] space-y-3">
              <span className="font-mono text-xs text-[#C8A45D]">{pillar.index}</span>
              <h2 className="font-display text-2xl font-semibold text-[#F5F1E8]">
                {pillar.title}
              </h2>
              <p className="text-sm text-[#BEB7A8] leading-relaxed">{pillar.text}</p>
            </div>
          ))}
        </div>

        {/* Capabilities Checklist */}
        <div className="border border-[#2A2D36] bg-[#141519] p-8 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 space-y-4">
            <h2 className="font-display text-3xl font-semibold text-[#F5F1E8]">
              How We Protect Every Client Engagement
            </h2>
            <ul className="space-y-3 text-sm text-[#BEB7A8]">
              {[
                'Written project scope, budget, and milestone schedule agreed before execution begins',
                'Internal quality assurance review on every website, video cut, and automation flow',
                'Full asset ownership and clean documentation delivered upon project completion',
              ].map((line) => (
                <li key={line} className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 text-[#C8A45D] shrink-0 mt-0.5" />
                  <span>{line}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="lg:col-span-5 flex flex-wrap gap-3 lg:justify-end">
            <button
              type="button"
              onClick={() => onNavigate({ name: 'services', slug: 'web-development' })}
              className="px-5 py-3 border border-[#2A2D36] text-sm text-[#F5F1E8] hover:border-[#C8A45D]"
            >
              Explore Services
            </button>
            <button
              type="button"
              onClick={() => onOrder({ serviceCategory: 'Web Development' })}
              className="inline-flex items-center gap-2 px-6 py-3 bg-[#C8A45D] text-[#0A0A0B] text-sm font-semibold hover:bg-[#DEC07D]"
            >
              <span>Start Your Project</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export function ContactPage({ onOrder }: { onOrder: (draft?: OrderDraft) => void }) {
  return (
    <div className="bg-[#0A0A0B] min-h-screen py-16 lg:py-20">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 space-y-12">
        <div className="max-w-2xl space-y-3 border-b border-[#2A2D36] pb-10">
          <p className="text-xs font-medium tracking-[0.18em] text-[#C8A45D] uppercase">
            Contact ZEVORA
          </p>
          <h1 className="font-display text-4xl sm:text-5xl font-semibold text-[#F5F1E8]">
            Start a Conversation With Our Agency Desk.
          </h1>
          <p className="text-base text-[#BEB7A8] leading-relaxed">
            Reach us directly for project scoping across India and global time zones, or submit a
            full structured project order for instant portal tracking.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-5 space-y-5">
            <div className="border border-[#2A2D36] bg-[#141519] p-6 space-y-4">
              <div className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-[#C8A45D]" />
                <div>
                  <p className="text-xs text-[#BEB7A8]">Agency Email</p>
                  <a
                    href={`mailto:${AGENCY_CONTACT.email}`}
                    className="text-base font-medium text-[#F5F1E8] hover:text-[#C8A45D]"
                  >
                    {AGENCY_CONTACT.email}
                  </a>
                </div>
              </div>

              <div className="pt-4 border-t border-[#2A2D36] space-y-3">
                <div className="flex items-center gap-3">
                  <MessageCircle className="w-5 h-5 text-[#C8A45D]" />
                  <div>
                    <p className="text-xs text-[#BEB7A8]">WhatsApp & SMS</p>
                    <p className="text-base font-medium text-[#F5F1E8]">
                      {AGENCY_CONTACT.whatsappNumber}
                    </p>
                  </div>
                </div>
                <div className="flex flex-wrap gap-2 pl-8">
                  <a
                    href={AGENCY_CONTACT.whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-3.5 py-2 text-xs font-medium border border-[#C8A45D]/60 text-[#C8A45D] hover:bg-[#C8A45D] hover:text-[#0A0A0B]"
                  >
                    Send WhatsApp Right Now
                  </a>
                  <a
                    href="sms:+919541527478"
                    className="px-3.5 py-2 text-xs font-medium border border-[#2A2D36] text-[#F5F1E8] hover:border-[#C8A45D]"
                  >
                    Send SMS Right Now
                  </a>
                </div>
              </div>
            </div>

            <div className="border border-[#2A2D36] bg-[#141519] p-6 space-y-3">
              <p className="text-sm font-semibold text-[#F5F1E8]">Social Channels</p>
              <div className="flex flex-wrap gap-2">
                {Object.entries(AGENCY_CONTACT.socials).map(([platform, url]) => (
                  <a
                    key={platform}
                    href={url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-3.5 py-2 text-xs border border-[#2A2D36] bg-[#0A0A0B] text-[#BEB7A8] hover:border-[#C8A45D] hover:text-[#C8A45D] capitalize"
                  >
                    {platform}
                  </a>
                ))}
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 border border-[#C8A45D]/40 bg-[#141519] p-8 sm:p-10 flex flex-col justify-between space-y-6">
            <div className="space-y-4">
              <div className="inline-flex items-center gap-2 text-xs text-[#C8A45D]">
                <ShieldCheck className="w-4 h-4" />
                <span>Tracked Project Briefing</span>
              </div>
              <h2 className="font-display text-3xl font-semibold text-[#F5F1E8]">
                Submit Your Project Requirements
              </h2>
              <p className="text-sm text-[#BEB7A8] leading-relaxed">
                Submitting through our Project Order Form creates an organized brief with your
                service selection, budget, deadline, and reference links—tracked in real time inside
                your ZEVORA Client Portal.
              </p>
            </div>

            <div>
              <button
                type="button"
                onClick={() => onOrder({ serviceCategory: 'Web Development' })}
                className="inline-flex items-center gap-2.5 px-7 py-3.5 bg-[#C8A45D] text-[#0A0A0B] text-sm font-semibold hover:bg-[#DEC07D] transition-colors"
              >
                <span>Open Project Order Form</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export function LegalPage({
  docType,
  onNavigate,
}: {
  docType: 'privacy' | 'terms' | 'refund';
  onNavigate: (route: PageRoute) => void;
}) {
  const titles = {
    privacy: 'Privacy Policy',
    terms: 'Terms & Conditions',
    refund: 'Refund Policy',
  };

  return (
    <div className="bg-[#0A0A0B] min-h-screen py-16 lg:py-20">
      <div className="max-w-3xl mx-auto px-5 sm:px-8 space-y-8">
        <div className="flex flex-wrap gap-2 border-b border-[#2A2D36] pb-6">
          {(['privacy', 'terms', 'refund'] as const).map((key) => (
            <button
              key={key}
              type="button"
              onClick={() => onNavigate({ name: 'legal', doc: key })}
              className={`px-4 py-2 text-xs font-medium border ${
                docType === key
                  ? 'bg-[#C8A45D] text-[#0A0A0B] border-[#C8A45D] font-semibold'
                  : 'bg-[#141519] text-[#BEB7A8] border-[#2A2D36]'
              }`}
            >
              {titles[key]}
            </button>
          ))}
        </div>

        <h1 className="font-display text-4xl font-semibold text-[#F5F1E8]">{titles[docType]}</h1>

        {docType === 'privacy' && (
          <div className="space-y-4 text-sm text-[#BEB7A8] leading-relaxed">
            <p>
              ZEVORA collects client contact details (name, email address, WhatsApp number, business
              name) and project briefs strictly to scope, manage, and deliver commissioned digital
              services.
            </p>
            <p>
              Client accounts and order records are isolated per authenticated user via Firebase
              Authentication and strict server-side security rules. We never sell or rent client
              contact information to third parties.
            </p>
            <p>
              To request deletion or export of your account data, contact{' '}
              <span className="text-[#F5F1E8]">{AGENCY_CONTACT.email}</span>.
            </p>
          </div>
        )}

        {docType === 'terms' && (
          <div className="space-y-4 text-sm text-[#BEB7A8] leading-relaxed">
            <p>
              All projects are executed according to the written scope, deliverable list, timeline,
              and revision count agreed for the selected package tier (Silver, Gold, Diamond, or
              Custom).
            </p>
            <p>
              Clients retain full ownership of final paid deliverables. Requests outside the
              confirmed brief scope may be quoted separately with client approval prior to execution.
            </p>
            <p>
              Third-party platform fees (domains, paid hosting upgrades, stock licenses, ad spend,
              or official WhatsApp API charges) are billed directly by their respective providers.
            </p>
          </div>
        )}

        {docType === 'refund' && (
          <div className="space-y-4 text-sm text-[#BEB7A8] leading-relaxed">
            <p>
              If a project has not yet entered active production (`Enquiry Received` or `In Review`
              prior to kickoff deposit allocation), clients may cancel in writing for a full refund
              of any advance payment.
            </p>
            <p>
              Once specialist execution has begun, milestone payments cover completed production
              hours; unused upcoming milestone balances remain eligible for prorated refund if the
              engagement is terminated early.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
