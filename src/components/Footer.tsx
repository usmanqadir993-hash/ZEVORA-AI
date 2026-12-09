import { ArrowUpRight, Mail, MessageCircle } from 'lucide-react';
import { AGENCY_CONTACT } from '../data/servicesData';
import { useAgencyData } from '../context/AgencyDataContext';
import { PageRoute } from '../types';

interface FooterProps {
  onNavigate: (route: PageRoute) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  const { services } = useAgencyData();

  return (
    <footer className="bg-[#0A0A0B] border-t border-[#2A2D36] text-[#BEB7A8]">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 pb-14 border-b border-[#2A2D36]">
          {/* Brand Column */}
          <div className="space-y-4">
            <button
              type="button"
              onClick={() => onNavigate({ name: 'home' })}
              className="font-display text-2xl font-semibold tracking-[0.22em] text-[#F5F1E8] hover:text-[#C8A45D] transition-colors"
            >
              ZEVORA
            </button>
            <p className="text-sm leading-relaxed text-[#BEB7A8] max-w-xs">
              An international digital agency uniting custom web engineering, video production,
              performance marketing, automation, and brand design under single-point management.
            </p>
            <p className="text-xs text-[#C8A45D]">{AGENCY_CONTACT.headquarters}</p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-sans text-sm font-semibold text-[#F5F1E8] mb-4">Quick Links</h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate({ name: 'home' })}
                  className="hover:text-[#C8A45D] transition-colors"
                >
                  Home
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate({ name: 'pricing' })}
                  className="hover:text-[#C8A45D] transition-colors"
                >
                  Pricing & Packages
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate({ name: 'work' })}
                  className="hover:text-[#C8A45D] transition-colors"
                >
                  Our Work
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate({ name: 'about' })}
                  className="hover:text-[#C8A45D] transition-colors"
                >
                  About ZEVORA
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate({ name: 'client' })}
                  className="hover:text-[#C8A45D] transition-colors"
                >
                  Client Portal
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate({ name: 'contact' })}
                  className="hover:text-[#C8A45D] transition-colors"
                >
                  Contact
                </button>
              </li>
            </ul>
          </div>

          {/* All Services */}
          <div>
            <h3 className="font-sans text-sm font-semibold text-[#F5F1E8] mb-4">All Services</h3>
            <ul className="space-y-2.5 text-sm">
              {services.map((svc) => (
                <li key={svc.slug}>
                  <button
                    type="button"
                    onClick={() => onNavigate({ name: 'services', slug: svc.slug })}
                    className="hover:text-[#C8A45D] transition-colors text-left"
                  >
                    {svc.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact & Social Presence */}
          <div className="space-y-5">
            <h3 className="font-sans text-sm font-semibold text-[#F5F1E8]">
              Connect With ZEVORA
            </h3>
            <div className="space-y-2.5 text-sm">
              <a
                href={`mailto:${AGENCY_CONTACT.email}`}
                className="flex items-center gap-2 hover:text-[#C8A45D] transition-colors"
              >
                <Mail className="w-4 h-4 text-[#C8A45D]" />
                <span>{AGENCY_CONTACT.email}</span>
              </a>
              <a
                href={AGENCY_CONTACT.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 hover:text-[#C8A45D] transition-colors"
              >
                <MessageCircle className="w-4 h-4 text-[#C8A45D]" />
                <span>WhatsApp · {AGENCY_CONTACT.whatsappNumber}</span>
              </a>
            </div>

            <div className="pt-2">
              <p className="text-xs text-[#BEB7A8] mb-3">Official Channels</p>
              <div className="flex flex-wrap gap-2">
                {[
                  { name: 'Instagram', href: AGENCY_CONTACT.socials.instagram },
                  { name: 'Facebook', href: AGENCY_CONTACT.socials.facebook },
                  { name: 'YouTube', href: AGENCY_CONTACT.socials.youtube },
                  { name: 'LinkedIn', href: AGENCY_CONTACT.socials.linkedin },
                  { name: 'WhatsApp', href: AGENCY_CONTACT.socials.whatsapp },
                ].map((social) => (
                  <a
                    key={social.name}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 px-3 py-1.5 text-xs border border-[#2A2D36] bg-[#141519] text-[#F5F1E8] hover:border-[#C8A45D] hover:text-[#C8A45D] transition-colors"
                  >
                    <span>{social.name}</span>
                    <ArrowUpRight className="w-3 h-3" />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Legal & Copyright */}
        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#BEB7A8]">
          <p>© {new Date().getFullYear()} ZEVORA Digital Agency. All rights reserved.</p>
          <div className="flex flex-wrap items-center gap-5">
            <button
              type="button"
              onClick={() => onNavigate({ name: 'legal', doc: 'privacy' })}
              className="hover:text-[#F5F1E8] transition-colors"
            >
              Privacy Policy
            </button>
            <button
              type="button"
              onClick={() => onNavigate({ name: 'legal', doc: 'terms' })}
              className="hover:text-[#F5F1E8] transition-colors"
            >
              Terms & Conditions
            </button>
            <button
              type="button"
              onClick={() => onNavigate({ name: 'legal', doc: 'refund' })}
              className="hover:text-[#F5F1E8] transition-colors"
            >
              Refund Policy
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
