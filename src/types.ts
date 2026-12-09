export type PageRoute =
  | { name: 'home' }
  | { name: 'services'; slug?: string }
  | { name: 'pricing' }
  | { name: 'work' }
  | { name: 'about' }
  | { name: 'contact' }
  | { name: 'client' }
  | { name: 'admin' }
  | { name: 'legal'; doc: 'privacy' | 'terms' | 'refund' };

export type PackageTierName =
  | 'Silver'
  | 'Gold'
  | 'Diamond'
  | 'Starter'
  | 'Professional'
  | 'Custom';

export type OrderStatus =
  | 'Enquiry Received'
  | 'In Review'
  | 'In Progress'
  | 'Awaiting Feedback'
  | 'Revision Requested'
  | 'Completed'
  | 'Cancelled';

export type PaymentStatus = 'Pending' | 'Invoice Sent' | 'Deposit Paid' | 'Paid in Full';

export type CurrencyCode = 'INR' | 'USD';

export interface PackageTierSpec {
  tier: 'Starter' | 'Professional' | 'Custom';
  audience: string;
  priceInr: string;
  priceUsd: string;
  deliveryTime: string;
  revisions: string;
  features: string[];
}

export interface BusinessBundleSpec {
  tier: 'Silver' | 'Gold' | 'Diamond';
  badge: string;
  audience: string;
  priceInr: string;
  priceUsd: string;
  deliveryTime: string;
  revisions: string;
  features: string[];
}

export interface RateCardEntry {
  item: string;
  priceInr: string;
  priceUsd: string;
}

export interface SelectorOption {
  id: string;
  label: string;
  headline: string;
  summary: string;
  recommendedFeatures: string[];
  visualTheme: string;
  suggestedTier: 'Starter' | 'Professional' | 'Custom';
  imageUrl?: string;
}

export interface ServiceFaq {
  question: string;
  answer: string;
}

export interface ServiceDefinition {
  index: string;
  slug: string;
  name: string;
  shortName: string;
  isLaunchFocus?: boolean;
  tagline: string;
  whatItIs: string;
  problemsSolved: string[];
  whoNeedsIt: string[];
  included: string[];
  estimatedDelivery: string;
  startingPriceInr: string;
  startingPriceUsd: string;
  pricingNote?: string;
  rateCard: RateCardEntry[];
  options: string[];
  selectorTitle: string;
  selectorSubtitle: string;
  selectorOptions: SelectorOption[];
  tiers: PackageTierSpec[];
  faqs: ServiceFaq[];
}

export interface ServiceConfigOverride {
  slug: string;
  name: string;
  tagline: string;
  startingPriceInr: string;
  startingPriceUsd: string;
  silverPrice: string;
  silverDelivery: string;
  silverRevisions: string;
  goldPrice: string;
  goldDelivery: string;
  goldRevisions: string;
  diamondPrice: string;
  diamondDelivery: string;
  diamondRevisions: string;
  active: boolean;
  updatedAt?: unknown;
}

export interface UserProfile {
  uid: string;
  displayName: string;
  email: string;
  whatsapp?: string;
  companyName?: string;
  location?: string;
  createdAt?: unknown;
  updatedAt?: unknown;
}

export interface ProjectOrder {
  id: string;
  clientId: string;
  clientName: string;
  clientEmail: string;
  whatsappNumber: string;
  businessName?: string;
  serviceCategory: string;
  serviceOption: string;
  packageTier: PackageTierName;
  industryType?: string;
  projectDescription: string;
  budget: string;
  preferredDeadline: string;
  referenceLinks?: string;
  additionalRequirements?: string;
  status: OrderStatus;
  paymentStatus: PaymentStatus;
  deliveryUrl?: string;
  deliveryNotes?: string;
  revisionNotes?: string;
  createdAt?: unknown;
  updatedAt?: unknown;
}

export interface OrderMessage {
  id: string;
  orderId: string;
  senderId: string;
  senderName: string;
  senderRole: 'client' | 'admin';
  body: string;
  createdAt?: unknown;
}

export interface PortfolioItem {
  id: string;
  title: string;
  category: string;
  industry: string;
  summary: string;
  deliverables: string;
  imageUrl?: string;
  isSample: boolean;
  createdAt?: unknown;
  updatedAt?: unknown;
}

export interface TestimonialItem {
  id: string;
  clientName: string;
  roleAndCompany: string;
  serviceUsed: string;
  quote: string;
  outcome: string;
  createdAt?: unknown;
}

export interface OrderDraft {
  serviceCategory: string;
  serviceOption?: string;
  packageTier?: PackageTierName;
  industryType?: string;
  estimatedBudget?: string;
}
