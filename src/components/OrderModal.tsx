import React, { useEffect, useState } from 'react';
import { addDoc, collection, serverTimestamp } from 'firebase/firestore';
import { CheckCircle2, ExternalLink, Loader2, LogIn, MessageCircle, MessageSquare, X } from 'lucide-react';
import { useAgencyData } from '../context/AgencyDataContext';
import { useAuth } from '../context/AuthContext';
import { AGENCY_CONTACT } from '../data/servicesData';
import { OperationType, db, handleFirestoreError } from '../lib/firebase';
import { OrderDraft, PackageTierName, PageRoute } from '../types';

interface OrderModalProps {
  open: boolean;
  draft: OrderDraft | null;
  onClose: () => void;
  onNavigate: (route: PageRoute) => void;
}

export function OrderModal({ open, draft, onClose, onNavigate }: OrderModalProps) {
  const { services, currency } = useAgencyData();
  const { user, profile, signInWithGoogle, signingIn } = useAuth();

  const [clientName, setClientName] = useState('');
  const [clientEmail, setClientEmail] = useState('');
  const [whatsappNumber, setWhatsappNumber] = useState('');
  const [businessName, setBusinessName] = useState('');
  const [serviceCategory, setServiceCategory] = useState('Web Development');
  const [serviceOption, setServiceOption] = useState('Business Website Design');
  const [packageTier, setPackageTier] = useState<PackageTierName>('Professional');
  const [industryType, setIndustryType] = useState('');
  const [projectDescription, setProjectDescription] = useState('');
  const [budget, setBudget] = useState('');
  const [preferredDeadline, setPreferredDeadline] = useState('Within 2–3 weeks');
  const [referenceLinks, setReferenceLinks] = useState('');
  const [additionalRequirements, setAdditionalRequirements] = useState('');

  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [submittedOrderId, setSubmittedOrderId] = useState<string | null>(null);

  useEffect(() => {
    if (!open) return;
    setErrorMsg(null);
    setSubmittedOrderId(null);

    const matchedService =
      services.find((s) => s.name === draft?.serviceCategory || s.slug === draft?.serviceCategory) ||
      services[0];

    setServiceCategory(matchedService.name);
    setServiceOption(draft?.serviceOption || matchedService.options[0]);
    const initialTier = draft?.packageTier || 'Professional';
    setPackageTier(initialTier);
    setIndustryType(draft?.industryType || '');

    const defaultTierSpec = matchedService.tiers.find((t) => t.tier === initialTier);
    setBudget(
      draft?.estimatedBudget ||
        (defaultTierSpec
          ? currency === 'INR'
            ? defaultTierSpec.priceInr
            : defaultTierSpec.priceUsd
          : currency === 'INR'
          ? '₹7,999 – ₹14,999'
          : '$109 – $199')
    );
  }, [open, draft, services, currency]);

  useEffect(() => {
    if (user) {
      if (!clientName) setClientName(profile?.displayName || user.displayName || '');
      if (!clientEmail) setClientEmail(user.email || '');
      if (!whatsappNumber && profile?.whatsapp) setWhatsappNumber(profile.whatsapp);
      if (!businessName && profile?.companyName) setBusinessName(profile.companyName);
    }
  }, [user, profile, clientName, clientEmail, whatsappNumber, businessName]);

  if (!open) return null;

  const currentServiceObj =
    services.find((s) => s.name === serviceCategory) || services[0];

  const validateFields = (): string | null => {
    if (clientName.trim().length < 2) return 'Please enter your full name.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(clientEmail.trim())) {
      return 'Please enter a valid email address.';
    }
    if (whatsappNumber.trim().length < 6) {
      return 'Please enter a valid WhatsApp or phone number.';
    }
    if (projectDescription.trim().length < 10) {
      return 'Please describe your project requirements (at least 10 characters).';
    }
    if (!budget.trim()) return 'Please specify your target budget.';
    if (!preferredDeadline.trim()) return 'Please specify your preferred deadline.';
    return null;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);

    const validationError = validateFields();
    if (validationError) {
      setErrorMsg(validationError);
      return;
    }

    let activeUser = user;
    if (!activeUser) {
      activeUser = await signInWithGoogle();
      if (!activeUser) {
        setErrorMsg('Google sign-in is required to create your tracked client order.');
        return;
      }
    }

    if (!activeUser.emailVerified) {
      setErrorMsg('Please use a verified Google account email to submit an order.');
      return;
    }

    setSubmitting(true);
    try {
      const payload = {
        clientId: activeUser.uid,
        clientName: clientName.trim().slice(0, 120),
        clientEmail: clientEmail.trim().slice(0, 200),
        whatsappNumber: whatsappNumber.trim().slice(0, 40),
        businessName: businessName.trim().slice(0, 150),
        serviceCategory: serviceCategory.trim().slice(0, 80),
        serviceOption: serviceOption.trim().slice(0, 120),
        packageTier,
        industryType: industryType.trim().slice(0, 80),
        projectDescription: projectDescription.trim().slice(0, 4000),
        budget: budget.trim().slice(0, 80),
        preferredDeadline: preferredDeadline.trim().slice(0, 80),
        referenceLinks: referenceLinks.trim().slice(0, 1000),
        additionalRequirements: additionalRequirements.trim().slice(0, 2000),
        status: 'Enquiry Received' as const,
        paymentStatus: 'Pending' as const,
        deliveryUrl: '',
        deliveryNotes: '',
        revisionNotes: '',
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      };

      const ref = await addDoc(collection(db, 'orders'), payload);
      setSubmittedOrderId(ref.id);
    } catch (err) {
      try {
        handleFirestoreError(err, OperationType.CREATE, 'orders');
      } catch {
        setErrorMsg('Could not submit order right now. Please try again.');
      }
    } finally {
      setSubmitting(false);
    }
  };

  const orderAlertBody = `Hello ZEVORA, I would like to enquire about ${serviceCategory} (${serviceOption}, ${packageTier} tier). Name: ${clientName || 'Prospect'}, Business: ${businessName || 'N/A'}, Budget: ${budget || 'TBD'}. Brief: ${projectDescription || 'Project enquiry'}`;
  const whatsappSummaryHref = `${AGENCY_CONTACT.whatsappHref}?text=${encodeURIComponent(orderAlertBody)}`;
  const smsSummaryHref = `sms:+919541527478?body=${encodeURIComponent(orderAlertBody)}`;

  return (
    <div
      className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="order-modal-title"
    >
      <div className="w-full max-w-3xl bg-[#141519] border border-[#2A2D36] my-8 overflow-hidden">
        {/* Header */}
        <div className="px-6 sm:px-8 py-5 border-b border-[#2A2D36] bg-[#0A0A0B] flex items-center justify-between gap-4">
          <div>
            <p className="text-xs font-mono text-[#C8A45D]">ZEVORA Project Intake</p>
            <h2 id="order-modal-title" className="font-display text-2xl font-semibold text-[#F5F1E8]">
              Start Your Project
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close project order modal"
            className="p-2 border border-[#2A2D36] text-[#BEB7A8] hover:text-[#F5F1E8] hover:border-[#C8A45D]"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Success Confirmation View */}
        {submittedOrderId ? (
          <div className="p-8 sm:p-12 text-center space-y-6">
            <div className="w-14 h-14 mx-auto flex items-center justify-center border border-[#C8A45D] bg-[#C8A45D]/10 text-[#C8A45D]">
              <CheckCircle2 className="w-7 h-7" />
            </div>
            <div className="space-y-2 max-w-lg mx-auto">
              <h3 className="font-display text-3xl font-semibold text-[#F5F1E8]">
                Project Order Received
              </h3>
              <p className="text-sm text-[#BEB7A8] leading-relaxed">
                Thank you, <strong className="text-[#F5F1E8]">{clientName}</strong>. Your brief for{' '}
                <strong className="text-[#F5F1E8]">{serviceCategory}</strong> ({packageTier}) is
                now logged with ZEVORA.
              </p>
              <p className="font-mono text-xs text-[#C8A45D] pt-2">
                Order Reference: {submittedOrderId}
              </p>
            </div>

            <div className="space-y-4 pt-2">
              <p className="text-xs font-mono uppercase tracking-wider text-[#C8A45D]">
                Send SMS / WhatsApp Right Now ({AGENCY_CONTACT.whatsappNumber})
              </p>
              <div className="flex flex-wrap items-center justify-center gap-3">
                <a
                  href={`${AGENCY_CONTACT.whatsappHref}?text=${encodeURIComponent(
                    `Hello ZEVORA, I just submitted Order ${submittedOrderId} for ${serviceCategory} (${serviceOption}, ${packageTier}). Name: ${clientName}, Budget: ${budget}, Deadline: ${preferredDeadline}.`
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-3 bg-[#C8A45D] text-[#0A0A0B] text-sm font-semibold hover:bg-[#DEC07D]"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Send WhatsApp Right Now</span>
                </a>
                <a
                  href={`sms:+919541527478?body=${encodeURIComponent(
                    `ZEVORA Order ${submittedOrderId}: ${serviceCategory} (${packageTier}) by ${clientName}. Budget: ${budget}. Deadline: ${preferredDeadline}.`
                  )}`}
                  className="inline-flex items-center gap-2 px-5 py-3 border border-[#C8A45D] bg-[#C8A45D]/10 text-[#C8A45D] text-sm font-semibold hover:bg-[#C8A45D] hover:text-[#0A0A0B]"
                >
                  <MessageSquare className="w-4 h-4" />
                  <span>Send SMS Right Now</span>
                </a>
              </div>
              <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onNavigate({ name: 'client' });
                  }}
                  className="px-5 py-2.5 border border-[#2A2D36] text-sm text-[#F5F1E8] hover:border-[#C8A45D]"
                >
                  Track in My Orders
                </button>
                <button
                  type="button"
                  onClick={onClose}
                  className="px-5 py-2.5 border border-[#2A2D36] text-sm text-[#BEB7A8] hover:text-[#F5F1E8]"
                >
                  Return to Website
                </button>
              </div>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="p-6 sm:p-8 space-y-6 max-h-[82vh] overflow-y-auto">
            {errorMsg && (
              <div className="p-3.5 border border-red-500/50 bg-red-500/10 text-xs text-red-200">
                {errorMsg}
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs text-[#BEB7A8] mb-1.5">Customer Name *</label>
                <input
                  type="text"
                  required
                  maxLength={120}
                  value={clientName}
                  onChange={(e) => setClientName(e.target.value)}
                  placeholder="Your full name"
                  className="w-full px-3.5 py-2.5 bg-[#0A0A0B] border border-[#2A2D36] text-sm text-[#F5F1E8] focus:outline-none focus:border-[#C8A45D]"
                />
              </div>

              <div>
                <label className="block text-xs text-[#BEB7A8] mb-1.5">Email Address *</label>
                <input
                  type="email"
                  required
                  maxLength={200}
                  value={clientEmail}
                  onChange={(e) => setClientEmail(e.target.value)}
                  placeholder="you@company.com"
                  className="w-full px-3.5 py-2.5 bg-[#0A0A0B] border border-[#2A2D36] text-sm text-[#F5F1E8] focus:outline-none focus:border-[#C8A45D]"
                />
              </div>

              <div>
                <label className="block text-xs text-[#BEB7A8] mb-1.5">WhatsApp Number *</label>
                <input
                  type="tel"
                  required
                  maxLength={40}
                  value={whatsappNumber}
                  onChange={(e) => setWhatsappNumber(e.target.value)}
                  placeholder="+91 98XXX XXXXX"
                  className="w-full px-3.5 py-2.5 bg-[#0A0A0B] border border-[#2A2D36] text-sm text-[#F5F1E8] focus:outline-none focus:border-[#C8A45D]"
                />
              </div>

              <div>
                <label className="block text-xs text-[#BEB7A8] mb-1.5">Business Name</label>
                <input
                  type="text"
                  maxLength={150}
                  value={businessName}
                  onChange={(e) => setBusinessName(e.target.value)}
                  placeholder="Brand or company name"
                  className="w-full px-3.5 py-2.5 bg-[#0A0A0B] border border-[#2A2D36] text-sm text-[#F5F1E8] focus:outline-none focus:border-[#C8A45D]"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2 border-t border-[#2A2D36]">
              <div>
                <label className="block text-xs text-[#BEB7A8] mb-1.5">Selected Service *</label>
                <select
                  value={serviceCategory}
                  onChange={(e) => {
                    const nextName = e.target.value;
                    setServiceCategory(nextName);
                    const found = services.find((s) => s.name === nextName);
                    if (found) {
                      setServiceOption(found.options[0]);
                    }
                  }}
                  className="w-full px-3.5 py-2.5 bg-[#0A0A0B] border border-[#2A2D36] text-sm text-[#F5F1E8] focus:outline-none focus:border-[#C8A45D]"
                >
                  {services.map((s) => (
                    <option key={s.slug} value={s.name}>
                      {s.name}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs text-[#BEB7A8] mb-1.5">Service Option *</label>
                <select
                  value={serviceOption}
                  onChange={(e) => setServiceOption(e.target.value)}
                  className="w-full px-3.5 py-2.5 bg-[#0A0A0B] border border-[#2A2D36] text-sm text-[#F5F1E8] focus:outline-none focus:border-[#C8A45D]"
                >
                  {currentServiceObj.options.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs text-[#BEB7A8] mb-1.5">Package Tier *</label>
                <select
                  value={packageTier}
                  onChange={(e) => setPackageTier(e.target.value as PackageTierName)}
                  className="w-full px-3.5 py-2.5 bg-[#0A0A0B] border border-[#2A2D36] text-sm text-[#F5F1E8] focus:outline-none focus:border-[#C8A45D]"
                >
                  <optgroup label="Service Tiers">
                    <option value="Starter">Starter</option>
                    <option value="Professional">Professional</option>
                    <option value="Custom">Custom Quote</option>
                  </optgroup>
                  <optgroup label="Overall Business Bundles">
                    <option value="Silver">Silver Bundle (₹4,999)</option>
                    <option value="Gold">Gold Bundle (₹9,999)</option>
                    <option value="Diamond">Diamond Bundle (₹19,999+)</option>
                  </optgroup>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label className="block text-xs text-[#BEB7A8] mb-1.5">Industry / Focus</label>
                <input
                  type="text"
                  maxLength={80}
                  value={industryType}
                  onChange={(e) => setIndustryType(e.target.value)}
                  placeholder="e.g., Real Estate, E-commerce"
                  className="w-full px-3.5 py-2.5 bg-[#0A0A0B] border border-[#2A2D36] text-sm text-[#F5F1E8] focus:outline-none focus:border-[#C8A45D]"
                />
              </div>

              <div>
                <label className="block text-xs text-[#BEB7A8] mb-1.5">Target Budget *</label>
                <input
                  type="text"
                  required
                  maxLength={80}
                  value={budget}
                  onChange={(e) => setBudget(e.target.value)}
                  placeholder="e.g., ₹25,000 or $350"
                  className="w-full px-3.5 py-2.5 bg-[#0A0A0B] border border-[#2A2D36] text-sm text-[#F5F1E8] focus:outline-none focus:border-[#C8A45D]"
                />
              </div>

              <div>
                <label className="block text-xs text-[#BEB7A8] mb-1.5">Preferred Deadline *</label>
                <input
                  type="text"
                  required
                  maxLength={80}
                  value={preferredDeadline}
                  onChange={(e) => setPreferredDeadline(e.target.value)}
                  placeholder="e.g., 14 days / 25 May"
                  className="w-full px-3.5 py-2.5 bg-[#0A0A0B] border border-[#2A2D36] text-sm text-[#F5F1E8] focus:outline-none focus:border-[#C8A45D]"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs text-[#BEB7A8] mb-1.5">Project Description *</label>
              <textarea
                required
                rows={4}
                maxLength={4000}
                value={projectDescription}
                onChange={(e) => setProjectDescription(e.target.value)}
                placeholder="Describe your business goals, target audience, pages/deliverables needed, and key outcomes..."
                className="w-full px-3.5 py-2.5 bg-[#0A0A0B] border border-[#2A2D36] text-sm text-[#F5F1E8] focus:outline-none focus:border-[#C8A45D]"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs text-[#BEB7A8] mb-1.5">Reference Links</label>
                <input
                  type="text"
                  maxLength={1000}
                  value={referenceLinks}
                  onChange={(e) => setReferenceLinks(e.target.value)}
                  placeholder="Competitor sites, inspiration URLs, Drive links"
                  className="w-full px-3.5 py-2.5 bg-[#0A0A0B] border border-[#2A2D36] text-sm text-[#F5F1E8] focus:outline-none focus:border-[#C8A45D]"
                />
              </div>

              <div>
                <label className="block text-xs text-[#BEB7A8] mb-1.5">
                  Additional Requirements
                </label>
                <input
                  type="text"
                  maxLength={2000}
                  value={additionalRequirements}
                  onChange={(e) => setAdditionalRequirements(e.target.value)}
                  placeholder="Languages, integrations, or special notes"
                  className="w-full px-3.5 py-2.5 bg-[#0A0A0B] border border-[#2A2D36] text-sm text-[#F5F1E8] focus:outline-none focus:border-[#C8A45D]"
                />
              </div>
            </div>

            <div className="pt-4 border-t border-[#2A2D36] flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-2">
                <a
                  href={whatsappSummaryHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-4 py-3 border border-[#2A2D36] text-xs font-medium text-[#BEB7A8] hover:border-[#C8A45D] hover:text-[#F5F1E8]"
                >
                  <MessageCircle className="w-4 h-4 text-[#C8A45D]" />
                  <span>Send WhatsApp Right Now</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
                <a
                  href={smsSummaryHref}
                  className="inline-flex items-center justify-center gap-2 px-4 py-3 border border-[#2A2D36] text-xs font-medium text-[#BEB7A8] hover:border-[#C8A45D] hover:text-[#F5F1E8]"
                >
                  <MessageSquare className="w-4 h-4 text-[#C8A45D]" />
                  <span>Send SMS Right Now</span>
                </a>
              </div>

              <button
                type="submit"
                disabled={submitting || signingIn}
                className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-[#C8A45D] text-[#0A0A0B] text-sm font-semibold hover:bg-[#DEC07D] disabled:opacity-60 transition-colors"
              >
                {submitting || signingIn ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span>{signingIn ? 'Signing in...' : 'Submitting Order...'}</span>
                  </>
                ) : user ? (
                  <span>Submit Project Order</span>
                ) : (
                  <>
                    <LogIn className="w-4 h-4" />
                    <span>Sign in with Google & Submit Order</span>
                  </>
                )}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
