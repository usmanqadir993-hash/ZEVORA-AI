import {
  BusinessBundleSpec,
  PortfolioItem,
  ServiceDefinition,
} from '../types';

export const GENERATED_IMAGES = {
  heroStudio: '/src/assets/images/hero_zevora_studio_1796479867400.jpg',
  workRealEstate: '/src/assets/images/work_real_estate_1796479868133.jpg',
  workHospitality: '/src/assets/images/work_hospitality_brand_1796479867878.jpg',
  workFashion: '/src/assets/images/work_fashion_store_1796479867850.jpg',
  workVideoSuite: '/src/assets/images/work_video_suite_1796479868064.jpg',
  automationArt: '/src/assets/images/service_automation_art_1796479868434.jpg',
} as const;

export const AGENCY_CONTACT = {
  email: 'hello@zevora.agency',
  whatsappNumber: '+91 9541527478',
  whatsappHref: 'https://wa.me/919541527478',
  headquarters: 'India · Serving Clients Worldwide',
  socials: {
    instagram: 'https://instagram.com',
    facebook: 'https://facebook.com',
    youtube: 'https://youtube.com',
    linkedin: 'https://linkedin.com',
    whatsapp: 'https://wa.me/919541527478',
  },
};

export const BUSINESS_BUNDLES: BusinessBundleSpec[] = [
  {
    tier: 'Silver',
    badge: 'For Beginners',
    audience: 'For founders, creators, and small businesses launching their initial digital presence',
    priceInr: '₹4,999',
    priceUsd: '$69',
    deliveryTime: '5–7 days',
    revisions: '1 revision',
    features: [
      'Basic landing page OR social media setup',
      'Basic brand graphics',
      'Dedicated project coordination',
      '1 revision included',
    ],
  },
  {
    tier: 'Gold',
    badge: 'Recommended',
    audience: 'For growing businesses needing a multi-page website, search setup, and brand kit',
    priceInr: '₹9,999',
    priceUsd: '$139',
    deliveryTime: '10–15 days',
    revisions: '2 revisions',
    features: [
      'Business website (up to 5 pages)',
      'Basic SEO setup',
      'Social media branding kit',
      '2 revisions included',
    ],
  },
  {
    tier: 'Diamond',
    badge: 'Premium',
    audience: 'For established brands launching a comprehensive web, brand, and social presence',
    priceInr: '₹19,999+',
    priceUsd: '$269+',
    deliveryTime: '15–25 days',
    revisions: '3 revisions',
    features: [
      'Advanced business website',
      'SEO setup & optimization',
      'Social media creative package',
      'Brand identity elements & 3 revisions',
    ],
  },
];

export const SERVICES_CATALOG: ServiceDefinition[] = [
  {
    index: '01',
    slug: 'web-development',
    name: 'Web Development',
    shortName: 'Web Development',
    isLaunchFocus: true,
    tagline: 'Affordable-premium websites and storefronts built for credibility and conversion.',
    whatItIs:
      'End-to-end website design, engineering, and ongoing maintenance managed through a single ZEVORA project lead—from wireframing and brand alignment to mobile responsiveness and production launch.',
    problemsSolved: [
      'Outdated or slow websites that lose prospective buyers within seconds',
      'Generic templates that fail to convey brand authority or industry specialization',
      'Fragmented communication across multiple unvetted freelance developers',
      'Broken mobile layouts and poor search engine crawlability',
    ],
    whoNeedsIt: [
      'Real estate developers, hospitality groups, restaurants, and retail brands across India',
      'Founders and startups launching flagship digital storefronts or lead pages',
      'Personal brands, consultants, and creative studios upgrading their public presence',
    ],
    included: [
      'Custom responsive UI engineered for mobile, tablet, and widescreen desktop',
      'On-page SEO architecture, clean URL structure, and metadata configuration',
      'WhatsApp & enquiry form integration with clean validation',
      'Performance optimization, SSL-ready build, and post-launch QA review',
    ],
    estimatedDelivery: '5 to 25 Business Days',
    startingPriceInr: '₹3,999',
    startingPriceUsd: '$55',
    pricingNote:
      'Suggested starting launch rates. Domain registration, paid hosting plans, and premium plugins are billed separately at actuals.',
    rateCard: [
      { item: 'Landing Page', priceInr: '₹3,999–₹6,999', priceUsd: '$55–$95' },
      { item: 'Personal Portfolio', priceInr: '₹4,999–₹8,999', priceUsd: '$69–$119' },
      { item: 'Business Website', priceInr: '₹7,999–₹14,999', priceUsd: '$109–$199' },
      { item: 'Restaurant Website', priceInr: '₹7,999–₹14,999', priceUsd: '$109–$199' },
      { item: 'Real Estate Website', priceInr: '₹12,999–₹24,999', priceUsd: '$179–$329' },
      { item: 'Hotel Website', priceInr: '₹12,999–₹24,999', priceUsd: '$179–$329' },
      { item: 'E-commerce Website', priceInr: '₹17,999–₹35,999', priceUsd: '$249–$479' },
      { item: 'Website Redesign', priceInr: '₹5,999–₹14,999', priceUsd: '$85–$199' },
      { item: 'Website Maintenance', priceInr: '₹999–₹2,999/month', priceUsd: '$19–$45/month' },
    ],
    options: [
      'Landing Pages',
      'Personal Brand Websites',
      'Portfolio Websites',
      'Business Website Design',
      'Restaurant and Food Websites',
      'Real Estate Websites',
      'Hotel and Hospitality Websites',
      'E-commerce Websites',
      'Clothing and Fashion Websites',
      'Website Redesign',
      'Website Maintenance',
    ],
    selectorTitle: 'What Type of Website Do You Need?',
    selectorSubtitle:
      'Select your industry vertical below to preview tailored site architecture, suggested India launch rates, and recommended tier alignment.',
    selectorOptions: [
      {
        id: 'real-estate',
        label: 'Real Estate',
        headline: 'Architectural Property & Developer Showcase (₹12,999–₹24,999)',
        summary:
          'Built for property developers, brokerages, and residential projects requiring floor-plan galleries, location context, and high-intent buyer enquiry routing.',
        recommendedFeatures: [
          'Property catalogue with unit specs & price-on-request capture',
          'Interactive site visit scheduling & WhatsApp lead routing',
          'Brochure download gating & project highlights',
        ],
        visualTheme: 'High-contrast architectural editorial layout with villa galleries',
        suggestedTier: 'Professional',
        imageUrl: GENERATED_IMAGES.workRealEstate,
      },
      {
        id: 'food-hospitality',
        label: 'Food & Hospitality',
        headline: 'Culinary & Hospitality Digital Flagship (₹7,999–₹14,999)',
        summary:
          'Crafted for modern kitchens, cafes, and hospitality venues wanting appetite-led visuals, scannable digital menus, and instant table or catering enquiries.',
        recommendedFeatures: [
          'Structured interactive menu with dietary tags & chef specials',
          'Direct table reservation & private event enquiry workflows',
          'Google Maps branch integration & opening-hours clarity',
        ],
        visualTheme: 'Moody slate and warm gold candlelit aesthetic',
        suggestedTier: 'Professional',
        imageUrl: GENERATED_IMAGES.workHospitality,
      },
      {
        id: 'clothing-fashion',
        label: 'Clothing & Fashion',
        headline: 'Editorial Lookbook & Apparel Storefront (₹17,999–₹35,999)',
        summary:
          'Designed for D2C labels, boutiques, and emerging apparel brands balancing editorial photography with effortless sizing and checkout conversion.',
        recommendedFeatures: [
          'Collection lookbooks with variant & size-guide drawers',
          'Cart, Razorpay / UPI / Stripe readiness & WhatsApp order support',
          'Fast-loading compressed gallery grids for mobile shoppers',
        ],
        visualTheme: 'Ivory and obsidian atelier lookbook layout',
        suggestedTier: 'Custom',
        imageUrl: GENERATED_IMAGES.workFashion,
      },
      {
        id: 'ecommerce',
        label: 'E-commerce',
        headline: 'High-Conversion Multi-Product Online Store (₹17,999–₹35,999)',
        summary:
          'Full-featured retail storefront with structured categories, search filtering, customer order tracking, and payment gateway integration.',
        recommendedFeatures: [
          'Organized product catalog with variants, stock & coupons',
          'UPI, Razorpay, or international Stripe checkout integration',
          'Automated order confirmation & WhatsApp shipping alerts',
        ],
        visualTheme: 'Clean grid precision with uncluttered conversion hierarchy',
        suggestedTier: 'Custom',
        imageUrl: GENERATED_IMAGES.workFashion,
      },
      {
        id: 'business',
        label: 'Business',
        headline: 'Corporate & B2B Service Website (₹7,999–₹14,999)',
        summary:
          'Establishes immediate credibility for B2B companies, consultancies, and service providers targeting domestic and international contracts.',
        recommendedFeatures: [
          'Clear service capability breakdown & case study structure',
          'Lead capture funnel connected to email & WhatsApp',
          'Trust credentials, leadership profile & fast contact access',
        ],
        visualTheme: 'Structured obsidian and slate corporate grid',
        suggestedTier: 'Professional',
        imageUrl: GENERATED_IMAGES.heroStudio,
      },
      {
        id: 'portfolio',
        label: 'Portfolio',
        headline: 'Curated Personal & Creative Portfolio (₹4,999–₹8,999)',
        summary:
          'Puts photography, architecture, consulting, or creator work front and center with distraction-free case study pages.',
        recommendedFeatures: [
          'Filterable project gallery with full-bleed detail views',
          'Biography, credentials & booking request form',
          'Ultra-lightweight page transitions and clean typography',
        ],
        visualTheme: 'Gallery-grade negative space and serif headlines',
        suggestedTier: 'Starter',
      },
      {
        id: 'hotels',
        label: 'Hotels',
        headline: 'Boutique Hotel & Resort Direct Presence (₹12,999–₹24,999)',
        summary:
          'Reduces OTA commission dependence by turning website visitors into direct room bookings and retreat enquiries.',
        recommendedFeatures: [
          'Room & suite showcase with amenities, rates & seasonal offers',
          'Direct reservation request or booking engine embed',
          'Local experience guide & concierge WhatsApp desk',
        ],
        visualTheme: 'Warm hospitality luxury with balanced photography frames',
        suggestedTier: 'Professional',
        imageUrl: GENERATED_IMAGES.workHospitality,
      },
      {
        id: 'restaurants',
        label: 'Restaurants',
        headline: 'Fine Dining & Multi-Outlet Restaurant Site (₹7,999–₹14,999)',
        summary:
          'Built for dining rooms, cafes, and lounges needing crisp mobile menus, reservation capture, and instant local SEO discoverability.',
        recommendedFeatures: [
          'Mobile-first scannable menu without clunky PDF downloads',
          'Table booking & corporate catering inquiry routing',
          'Local Schema & Google Business Profile alignment',
        ],
        visualTheme: 'Evening dining warmth with crisp ivory typography',
        suggestedTier: 'Professional',
        imageUrl: GENERATED_IMAGES.workHospitality,
      },
    ],
    tiers: [
      {
        tier: 'Starter',
        audience: 'For smaller projects: Landing Pages & Personal Portfolios',
        priceInr: '₹3,999–₹8,999',
        priceUsd: '$55–$119',
        deliveryTime: '5–8 Days',
        revisions: '1–2 Revisions',
        features: [
          'Custom Landing Page (₹3,999–₹6,999) or Personal Portfolio (₹4,999–₹8,999)',
          'Mobile-first responsive design & WhatsApp enquiry integration',
          'Clean on-page SEO tags & fast static deployment',
        ],
      },
      {
        tier: 'Professional',
        audience: 'For growing businesses: Business, Restaurant, Real Estate & Hotel sites',
        priceInr: '₹7,999–₹24,999',
        priceUsd: '$109–$329',
        deliveryTime: '10–15 Days',
        revisions: '2–3 Revisions',
        features: [
          'Business / Restaurant Site (₹7,999–₹14,999) or Real Estate / Hotel (₹12,999–₹24,999)',
          'Industry-specific galleries, enquiry routing & basic SEO setup',
          'Website Redesign option (₹5,999–₹14,999) with URL mapping',
        ],
      },
      {
        tier: 'Custom',
        audience: 'For larger or special requirements: E-commerce & bespoke platforms',
        priceInr: '₹17,999–₹35,999+',
        priceUsd: '$249–$479+',
        deliveryTime: '15–25 Days',
        revisions: '3 Revisions',
        features: [
          'Full E-commerce storefront (₹17,999–₹35,999) with UPI / Razorpay / Stripe',
          'Custom filtering, user portals & scalable catalog structure',
          'Optional ongoing Website Maintenance (₹999–₹2,999/month)',
        ],
      },
    ],
    faqs: [
      {
        question: 'Do I own the website, domain, and source files after completion?',
        answer:
          'Yes. Upon final payment, ZEVORA transfers full ownership of the codebase, assets, and deployment configuration directly to your accounts.',
      },
      {
        question: 'Are domain, hosting, and premium plugin fees included?',
        answer:
          'No—domain registration, paid hosting, and any third-party premium plugins are kept separate so you maintain 100% direct ownership and pay only actuals.',
      },
      {
        question: 'How do revisions work?',
        answer:
          'Every package specifies the included revision count upfront. Adjustments within the agreed layout/content qualify as revisions, while new features or extra pages are quoted separately.',
      },
    ],
  },
  {
    index: '02',
    slug: 'video-editing',
    name: 'Video Editing',
    shortName: 'Video Editing',
    isLaunchFocus: true,
    tagline: 'Retention-focused YouTube edits, Shorts, Instagram Reels, cinematic cuts, and AI video production.',
    whatItIs:
      'Complete post-production and visual storytelling handled by ZEVORA’s managed editing pipeline—combining pacing, sound design, motion graphics, and color grading under strict quality review.',
    problemsSolved: [
      'Raw footage sitting unused because editing takes hours each week',
      'Low audience retention on YouTube videos, Reels, and paid video ads',
      'Inconsistent visual style across brand campaigns and creator channels',
    ],
    whoNeedsIt: [
      'YouTube creators, founders, and educators publishing Shorts and long-form videos',
      'Brands running Instagram Reels and promotional business advertisements',
      'Companies exploring AI-assisted video production on a lean budget',
    ],
    included: [
      'Precision narrative cut, rhythm pacing, and hook optimization',
      'Custom captions, lower thirds, and brand-matched motion graphics',
      'Color grading, audio mastering, SFX, and licensed background music',
      'Platform-native exports (16:9 4K / 9:16 vertical) ready for upload',
    ],
    estimatedDelivery: '2 to 7 Business Days',
    startingPriceInr: '₹299/video',
    startingPriceUsd: '$5/video',
    pricingNote:
      'Suggested per-video and batch launch rates. Licensed paid stock footage or specialized voiceover add-ons are quoted separately if needed.',
    rateCard: [
      { item: 'YouTube Shorts', priceInr: '₹299–₹599/video', priceUsd: '$5–$9/video' },
      { item: 'Instagram Reel', priceInr: '₹399–₹799/video', priceUsd: '$6–$12/video' },
      { item: 'YouTube Video (5–10 min)', priceInr: '₹999–₹2,499', priceUsd: '$15–$35' },
      { item: 'Promotional Video', priceInr: '₹1,499–₹3,999', priceUsd: '$22–$55' },
      { item: 'Cinematic Editing', priceInr: '₹1,999–₹4,999', priceUsd: '$29–$69' },
      { item: 'AI Video Production', priceInr: '₹1,499–₹5,999', priceUsd: '$22–$79' },
    ],
    options: [
      'YouTube Shorts',
      'Instagram Reels',
      'YouTube Video Editing',
      'Promotional Videos',
      'Business Advertisement Videos',
      'Cinematic Video Editing',
      'Social Media Video Editing',
      'AI Video Production',
    ],
    selectorTitle: 'Select Your Video Production Format',
    selectorSubtitle:
      'Choose your primary video deliverable to review format specs and India launch rates.',
    selectorOptions: [
      {
        id: 'reels-shorts',
        label: 'Reels & Shorts',
        headline: 'YouTube Shorts (₹299–₹599) & Instagram Reels (₹399–₹799)',
        summary:
          'Punchy 15–60 second cuts built for vertical discovery with crisp animated captions and scroll-stopping hooks.',
        recommendedFeatures: [
          'Frame-accurate captions matched to brand typography',
          'Sound design, seamless jump cuts & visual pattern interrupts',
          'Safe-zone framing for Instagram & YouTube UI overlays',
        ],
        visualTheme: '9:16 crisp vertical narrative pacing',
        suggestedTier: 'Starter',
        imageUrl: GENERATED_IMAGES.workVideoSuite,
      },
      {
        id: 'youtube-longform',
        label: 'YouTube (5–10 min)',
        headline: 'Structured YouTube Creator Editing (₹999–₹2,499)',
        summary:
          '5–10 minute structured edits featuring chapter pacing, B-roll storytelling, screen callouts, and balanced audio.',
        recommendedFeatures: [
          'Story arc structuring & dead-air cleanup',
          'B-roll sourcing, motion callouts & custom animated lower thirds',
          'Loudness normalization & clean 16:9 export',
        ],
        visualTheme: 'Clean 16:9 creator editorial master',
        suggestedTier: 'Professional',
        imageUrl: GENERATED_IMAGES.workVideoSuite,
      },
      {
        id: 'business-commercial',
        label: 'Promo & Cinematic',
        headline: 'Promotional (₹1,499–₹3,999) & Cinematic Editing (₹1,999–₹4,999)',
        summary:
          'Conversion-oriented ad creatives, product promos, and cinematic films with calibrated color grading.',
        recommendedFeatures: [
          'Commercial color grading & product highlight callouts',
          'Music sync, cinematic transitions & sound effects',
          'Multiple hook or aspect ratio exports available',
        ],
        visualTheme: 'Luxury commercial color palette and sound design',
        suggestedTier: 'Professional',
        imageUrl: GENERATED_IMAGES.workVideoSuite,
      },
      {
        id: 'ai-video-production',
        label: 'AI Video Production',
        headline: 'AI-Assisted Commercial & Concept Videos (₹1,499–₹5,999)',
        summary:
          'Next-generation promotional scenes, voiceover localization, and stylized visual sequences directed by human editors.',
        recommendedFeatures: [
          'Script direction & curated AI scene generation',
          'Human editorial assembly, color matching & audio mix',
          'Rapid turnaround without physical production shoot costs',
        ],
        visualTheme: 'Bespoke stylized visual storytelling',
        suggestedTier: 'Custom',
        imageUrl: GENERATED_IMAGES.workVideoSuite,
      },
    ],
    tiers: [
      {
        tier: 'Starter',
        audience: 'For smaller projects: Shorts, Instagram Reels & single video edits',
        priceInr: '₹299–₹999',
        priceUsd: '$5–$15',
        deliveryTime: '2–3 Days',
        revisions: '1–2 Revisions',
        features: [
          'YouTube Shorts (₹299–₹599/video) or Instagram Reels (₹399–₹799/video)',
          'Clean cuts, color balance, licensed audio & dynamic subtitles',
          '1080p/4K platform-ready vertical export',
        ],
      },
      {
        tier: 'Professional',
        audience: 'For growing creators & brands: YouTube (5–10m), Promo & Cinematic cuts',
        priceInr: '₹999–₹4,999',
        priceUsd: '$15–$69',
        deliveryTime: '3–5 Days',
        revisions: '2 Revisions',
        features: [
          'YouTube 5–10 min (₹999–₹2,499), Promotional (₹1,499–₹3,999), or Cinematic (₹1,999–₹4,999)',
          'Motion graphics, B-roll storytelling & sound design',
          'Color grading & hook pacing optimization',
        ],
      },
      {
        tier: 'Custom',
        audience: 'For larger or special requirements: AI Video Production & monthly batches',
        priceInr: '₹1,499–₹5,999+',
        priceUsd: '$22–$79+',
        deliveryTime: '5–7 Days',
        revisions: '3 Revisions',
        features: [
          'AI Video Production (₹1,499–₹5,999) or custom monthly creator retainers',
          'Multi-aspect cutdowns (16:9 + 9:16) & ad split-test hooks',
          'Dedicated coordination & priority turnaround scheduling',
        ],
      },
    ],
    faqs: [
      {
        question: 'How do I share raw video footage with ZEVORA?',
        answer:
          'Once your order is confirmed, you can share a Google Drive link directly inside your Order Brief or Client Portal messages.',
      },
      {
        question: 'Are background music tracks safe from copyright claims?',
        answer:
          'Yes. Every edit uses royalty-cleared commercial audio suitable for YouTube and paid social ads.',
      },
    ],
  },
  {
    index: '03',
    slug: 'brand-identity-design',
    name: 'Brand Identity Design',
    shortName: 'Brand Identity',
    isLaunchFocus: true,
    tagline: 'Distinctive logos, business cards, social kits, and brand guidelines at launch-friendly rates.',
    whatItIs:
      'Strategic visual identity craftsmanship—transforming businesses from generic visuals into cohesive, international-grade brands across print, web, and social touchpoints.',
    problemsSolved: [
      'Amateur logos that undermine trust when pitching higher-value clients',
      'Inconsistent colors and fonts across website, packaging, and social posts',
      'Lack of print-ready vector files and cohesive brand usage rules',
    ],
    whoNeedsIt: [
      'New startups, D2C labels, restaurants, and local service providers across India',
      'Established businesses refreshing their visual presence for premium positioning',
      'Creators launching signature channels or promotional materials',
    ],
    included: [
      'Custom vector logo concepts (primary, secondary icon, monochrome)',
      'Curated typography pairing and luxury color palette specification',
      'Print-ready business card & social media branding kit options',
      'Editable vector and web-ready files (SVG, PDF, PNG)',
    ],
    estimatedDelivery: '3 to 10 Business Days',
    startingPriceInr: '₹299',
    startingPriceUsd: '$5',
    pricingNote:
      'Suggested starting launch rates. Print production and physical courier costs are handled separately.',
    rateCard: [
      { item: 'Logo Design', priceInr: '₹999–₹2,499', priceUsd: '$15–$35' },
      { item: 'Business Card Design', priceInr: '₹499–₹999', priceUsd: '$8–$15' },
      { item: 'Social Media Branding Kit', priceInr: '₹1,499–₹2,999', priceUsd: '$22–$42' },
      { item: 'Brand Identity Package', priceInr: '₹3,999–₹7,999', priceUsd: '$55–$109' },
      { item: 'Brand Guidelines', priceInr: '₹1,999–₹3,999', priceUsd: '$29–$55' },
      { item: 'Promotional Graphics', priceInr: '₹299–₹799/design', priceUsd: '$5–$12/design' },
    ],
    options: [
      'Logo Design',
      'Brand Identity',
      'Business Cards',
      'Social Media Branding',
      'Brand Guidelines',
      'Promotional Graphics',
      'Marketing Materials',
    ],
    selectorTitle: 'Select Your Brand Stage',
    selectorSubtitle:
      'Choose where your brand currently stands to view tailored visual identity deliverables and pricing.',
    selectorOptions: [
      {
        id: 'new-launch',
        label: 'New Brand Launch',
        headline: 'Logo (₹999–₹2,499) & Business Card (₹499–₹999)',
        summary:
          'Everything a new venture needs to look credible from day one—primary mark, color palette, and print-ready stationery.',
        recommendedFeatures: [
          'Original logo concepts with clean vector delivery',
          'Color hex palette & typography pairing',
          'Print-ready front/back business card design',
        ],
        visualTheme: 'Precision emblem & timeless wordmark',
        suggestedTier: 'Starter',
        imageUrl: GENERATED_IMAGES.workHospitality,
      },
      {
        id: 'visual-refresh',
        label: 'Brand Identity Package',
        headline: 'Full Brand Identity (₹3,999–₹7,999) & Social Kit (₹1,499–₹2,999)',
        summary:
          'Standardizes your business across web, print, and Instagram/YouTube with cohesive brand guidelines and templates.',
        recommendedFeatures: [
          'Complete logo lockups + Brand Guidelines PDF',
          'Social Media Branding Kit (banners, avatars, post templates)',
          'Print stationery & promotional graphic templates',
        ],
        visualTheme: 'Editorial elevation across digital & print',
        suggestedTier: 'Professional',
        imageUrl: GENERATED_IMAGES.workFashion,
      },
      {
        id: 'full-identity',
        label: 'Collateral & Guidelines',
        headline: 'Brand Guidelines (₹1,999–₹3,999) & Marketing Collateral',
        summary:
          'Comprehensive visual documentation and custom promotional graphics for multi-channel campaigns.',
        recommendedFeatures: [
          'Detailed Brand Guidelines document for internal & external teams',
          'Promotional graphics (₹299–₹799/design) for ads & offers',
          'Brochure, flyer, and deck visual assets',
        ],
        visualTheme: 'Global luxury brand architecture',
        suggestedTier: 'Custom',
        imageUrl: GENERATED_IMAGES.workFashion,
      },
    ],
    tiers: [
      {
        tier: 'Starter',
        audience: 'For smaller projects: Logo, Business Card, or Promotional Graphics',
        priceInr: '₹499–₹2,499',
        priceUsd: '$8–$35',
        deliveryTime: '3–5 Days',
        revisions: '2 Revisions',
        features: [
          'Logo Design (₹999–₹2,499), Business Card (₹499–₹999), or Promo Graphics (₹299–₹799)',
          'High-resolution PNG, SVG & print-ready PDF files',
          'Clean color & font pairing summary',
        ],
      },
      {
        tier: 'Professional',
        audience: 'For growing businesses: Complete Brand Identity & Social Kit',
        priceInr: '₹3,999–₹7,999',
        priceUsd: '$55–$109',
        deliveryTime: '6–10 Days',
        revisions: '3 Revisions',
        features: [
          'Brand Identity Package (₹3,999–₹7,999) + Social Media Branding Kit',
          'Logo suite (primary, icon, light/dark) & Brand Guidelines',
          'Editable source files & print collateral layout',
        ],
      },
      {
        tier: 'Custom',
        audience: 'For larger or special requirements: Multi-asset marketing suites',
        priceInr: '₹7,999+',
        priceUsd: '$109+',
        deliveryTime: '10–14 Days',
        revisions: 'Custom Scope',
        features: [
          'Exhaustive Brand Book + packaging, pitch decks & marketing collateral',
          'Ongoing promotional graphic packs (₹299–₹799/design)',
          'Coordinated directly with ZEVORA web & social leads',
        ],
      },
    ],
    faqs: [
      {
        question: 'Will I receive scalable vector files for printing and signage?',
        answer:
          'Yes. Every logo and brand package includes scalable vector formats (SVG, PDF) alongside transparent PNGs.',
      },
    ],
  },
  {
    index: '04',
    slug: 'seo-services',
    name: 'SEO Services',
    shortName: 'SEO Services',
    tagline: 'Structured search optimization that turns organic intent into sustained inbound leads.',
    whatItIs:
      'Technical, on-page, local, and authority search optimization executed methodically so your business ranks for commercial keywords buyers search across India and global markets.',
    problemsSolved: [
      'Websites invisible on Google despite having strong products or services',
      'Slow page speed and technical crawl errors suppressing search visibility',
      'Local businesses missing out on high-intent Google Maps and city searches',
    ],
    whoNeedsIt: [
      'Local service businesses, clinics, restaurants, and real estate teams',
      'E-commerce and B2B websites reducing dependence on paid ads alone',
      'New websites launching with clean foundational keyword architecture',
    ],
    included: [
      'Keyword research mapped to buyer-intent landing pages',
      'Title, meta, schema markup, internal linking & heading optimization',
      'Technical site audit, indexing diagnostics & speed recommendations',
      'Local SEO & Google Business Profile alignment',
    ],
    estimatedDelivery: '5–10 Days Setup · Monthly Retainers',
    startingPriceInr: '₹999',
    startingPriceUsd: '$15',
    pricingNote:
      'Suggested starting launch prices. Scope scales with website page count and target competition.',
    rateCard: [
      { item: 'Keyword Research', priceInr: '₹999–₹2,499', priceUsd: '$15–$35' },
      { item: 'Basic SEO Setup', priceInr: '₹1,999–₹3,999', priceUsd: '$29–$55' },
      { item: 'Technical SEO Audit', priceInr: '₹1,999–₹4,999', priceUsd: '$29–$69' },
      { item: 'On-Page SEO', priceInr: '₹2,999–₹5,999', priceUsd: '$42–$82' },
      { item: 'Local SEO', priceInr: '₹2,999–₹5,999', priceUsd: '$42–$82' },
      { item: 'Monthly SEO Management', priceInr: '₹4,999–₹12,999/month', priceUsd: '$69–$179/month' },
    ],
    options: [
      'Website SEO',
      'On-Page SEO',
      'Off-Page SEO',
      'Technical SEO',
      'Keyword Research',
      'Local SEO',
      'Website Performance Optimization',
    ],
    selectorTitle: 'Select Your Search Growth Focus',
    selectorSubtitle:
      'Choose the organic visibility track matching your geography and business stage.',
    selectorOptions: [
      {
        id: 'local-seo',
        label: 'Local Business SEO',
        headline: 'Local SEO (₹2,999–₹5,999) & Google Profile Optimization',
        summary:
          'Captures high-intent local searches ("near me", city-specific services) through Google Business optimization and regional citations.',
        recommendedFeatures: [
          'Google Business Profile audit & category structuring',
          'LocalBusiness JSON-LD schema & NAP consistency',
          'City-targeted service page optimization',
        ],
        visualTheme: 'Regional search discovery & map-pack precision',
        suggestedTier: 'Starter',
      },
      {
        id: 'ecommerce-national-seo',
        label: 'On-Page & Monthly SEO',
        headline: 'On-Page SEO (₹2,999–₹5,999) & Monthly Growth (₹4,999–₹12,999/mo)',
        summary:
          'Scales organic traffic across India or international regions by optimizing service pages, search intent clusters, and monthly progress.',
        recommendedFeatures: [
          'Competitor keyword gap & commercial intent mapping',
          'On-page copy, meta tags & internal link optimization',
          'Monthly ranking & organic traffic progress updates',
        ],
        visualTheme: 'Multi-market organic pipeline expansion',
        suggestedTier: 'Professional',
      },
      {
        id: 'technical-performance',
        label: 'Technical & Speed Audit',
        headline: 'Technical SEO Audit (₹1,999–₹4,999) & Speed Fixes',
        summary:
          'Eliminates crawl bottlenecks, broken redirects, duplicate canonicals, and sluggish load times hurting conversions and rankings.',
        recommendedFeatures: [
          'Search Console crawl diagnostics & indexing fixes',
          'Image compression, Core Web Vitals & script tuning',
          'XML sitemap, robots.txt & structured data validation',
        ],
        visualTheme: 'Sub-second load performance & clean indexation',
        suggestedTier: 'Custom',
      },
    ],
    tiers: [
      {
        tier: 'Starter',
        audience: 'For smaller projects: Keyword Research, Basic SEO Setup & Audits',
        priceInr: '₹999–₹3,999',
        priceUsd: '$15–$55',
        deliveryTime: '4–7 Days',
        revisions: '1 Audit Review',
        features: [
          'Keyword Research (₹999–₹2,499) or Basic SEO Setup (₹1,999–₹3,999)',
          'Google Search Console & Analytics setup',
          'Core title/meta optimization for primary pages',
        ],
      },
      {
        tier: 'Professional',
        audience: 'For growing businesses: On-Page SEO, Local SEO & Technical Audits',
        priceInr: '₹2,999–₹5,999',
        priceUsd: '$42–$82',
        deliveryTime: '7–10 Days',
        revisions: '2 Review Rounds',
        features: [
          'On-Page SEO (₹2,999–₹5,999), Local SEO (₹2,999–₹5,999), or Technical Audit',
          'Schema markup, image alt optimization & speed checks',
          'Actionable keyword & content roadmap',
        ],
      },
      {
        tier: 'Custom',
        audience: 'For larger or special requirements: Monthly SEO Management',
        priceInr: '₹4,999–₹12,999/mo',
        priceUsd: '$69–$179/mo',
        deliveryTime: 'Monthly Sprint',
        revisions: 'Ongoing Monthly',
        features: [
          'Monthly SEO Management (₹4,999–₹12,999/month)',
          'Continuous technical fixes, content optimization & white-hat outreach',
          'Monthly keyword, impression & lead tracking summary',
        ],
      },
    ],
    faqs: [
      {
        question: 'How long does SEO take to show measurable ranking movement?',
        answer:
          'Technical fixes and local optimizations often show movement within 3–6 weeks, while competitive national keywords compound across 3–6 months.',
      },
    ],
  },
  {
    index: '05',
    slug: 'digital-advertising',
    name: 'Digital Advertising',
    shortName: 'Digital Advertising',
    tagline: 'ROI-focused ad setups and monthly management across Google, Instagram, Facebook, and YouTube.',
    whatItIs:
      'Strategic paid media setup, audience targeting, ad creative direction, conversion tracking, and active monthly budget optimization managed by ZEVORA.',
    problemsSolved: [
      'Wasted ad spend from boosted posts and unsegmented broad targeting',
      'Missing pixel or conversion tracking leaving ROI impossible to verify',
      'Weak ad creative and mismatched landing pages causing high bounce rates',
    ],
    whoNeedsIt: [
      'Businesses wanting immediate qualified leads via Google Search & Meta Ads',
      'E-commerce stores scaling profitable product campaigns',
      'Real estate, clinics, education, and local brands launching regional offers',
    ],
    included: [
      'Campaign architecture, audience segmentation & negative keyword filters',
      'Ad copywriting and creative direction',
      'Meta Pixel / Google Tag conversion setup guidance',
      'Monthly optimization & transparent spend-to-lead reporting',
    ],
    estimatedDelivery: '3 to 5 Business Days Setup',
    startingPriceInr: '₹1,499',
    startingPriceUsd: '$22',
    pricingNote:
      'Important: Advertising budget is separate and paid directly by the client to Google or Meta.',
    rateCard: [
      { item: 'Facebook Ads Setup', priceInr: '₹1,499–₹2,999', priceUsd: '$22–$42' },
      { item: 'Instagram Ads Setup', priceInr: '₹1,499–₹2,999', priceUsd: '$22–$42' },
      { item: 'Google Ads Setup', priceInr: '₹1,999–₹3,999', priceUsd: '$29–$55' },
      { item: 'YouTube Ads Setup', priceInr: '₹1,999–₹3,999', priceUsd: '$29–$55' },
      { item: 'Monthly Ad Management', priceInr: '₹3,999–₹9,999/month', priceUsd: '$55–$139/month' },
    ],
    options: [
      'Google Ads',
      'Facebook Ads',
      'Instagram Ads',
      'YouTube Ads',
      'Business Promotion Campaigns',
      'Lead Generation Campaigns',
    ],
    selectorTitle: 'Select Your Advertising Objective',
    selectorSubtitle:
      'Pick your primary campaign goal to see recommended platforms and setup pricing.',
    selectorOptions: [
      {
        id: 'lead-generation',
        label: 'Lead Generation',
        headline: 'Google (₹1,999–₹3,999) & Meta Lead Funnels (₹1,499–₹2,999)',
        summary:
          'Captures buyers actively searching on Google or responding to targeted Instagram/Facebook offers with direct WhatsApp and form routing.',
        recommendedFeatures: [
          'High-intent Google Search keywords + negative keyword lists',
          'Meta Lead Form & WhatsApp click-to-chat campaigns',
          'Conversion tracking for calls & form fills',
        ],
        visualTheme: 'Direct-response lead pipeline optimization',
        suggestedTier: 'Starter',
      },
      {
        id: 'monthly-management',
        label: 'Monthly Growth',
        headline: 'Monthly Ad Management (₹3,999–₹9,999/month)',
        summary:
          'Active weekly bid tuning, audience refinement, creative refreshes, and ROI reporting across your ad channels.',
        recommendedFeatures: [
          'Weekly performance optimization & wasted-spend pruning',
          'A/B creative & copy split testing',
          'Clear cost-per-lead & conversion reporting',
        ],
        visualTheme: 'Full-funnel conversion discipline',
        suggestedTier: 'Professional',
      },
      {
        id: 'brand-launch',
        label: 'YouTube & Multi-Channel',
        headline: 'YouTube Ads Setup (₹1,999–₹3,999) & Cross-Platform Campaigns',
        summary:
          'Introduces new products or regional brands across YouTube, Google, Instagram, and Facebook.',
        recommendedFeatures: [
          'YouTube skippable & awareness campaign setup',
          'Geo-fenced Instagram Reels reach around target cities',
          'Retargeting pool building for conversion offers',
        ],
        visualTheme: 'High-visibility multi-channel launch',
        suggestedTier: 'Custom',
      },
    ],
    tiers: [
      {
        tier: 'Starter',
        audience: 'For smaller projects: Single-platform ad campaign setup',
        priceInr: '₹1,499–₹3,999',
        priceUsd: '$22–$55',
        deliveryTime: '3–4 Days Setup',
        revisions: '1–2 Creative Rounds',
        features: [
          'Facebook/Instagram Ads Setup (₹1,499–₹2,999) or Google/YouTube Setup (₹1,999–₹3,999)',
          'Audience targeting, ad copy & conversion tracking check',
          'Client pays ad spend directly on their own ad account',
        ],
      },
      {
        tier: 'Professional',
        audience: 'For growing businesses: Ongoing Monthly Ad Management',
        priceInr: '₹3,999–₹9,999/mo',
        priceUsd: '$55–$139/mo',
        deliveryTime: 'Monthly Active',
        revisions: 'Bi-weekly Refresh',
        features: [
          'Monthly Ad Management (₹3,999–₹9,999/month)',
          'Continuous optimization across Google or Meta campaigns',
          'Spend efficiency monitoring & clear monthly lead summary',
        ],
      },
      {
        tier: 'Custom',
        audience: 'For larger or special requirements: Multi-channel ad funnels',
        priceInr: '₹9,999+/mo',
        priceUsd: '$139+/mo',
        deliveryTime: 'Custom Sprint',
        revisions: 'Custom Scope',
        features: [
          'Combined Google + Instagram + Facebook + YouTube management',
          'Dedicated landing page & creative coordination',
          'Weekly strategy calls & custom attribution tracking',
        ],
      },
    ],
    faqs: [
      {
        question: 'Is the advertising budget paid to Google or Meta included in ZEVORA’s fee?',
        answer:
          'No. Advertising spend is separate and paid directly by you to Google or Meta on your own ad account for 100% billing transparency.',
      },
    ],
  },
  {
    index: '06',
    slug: 'social-media-management',
    name: 'Social Media Management',
    shortName: 'Social Media',
    tagline: 'Consistent monthly posts, Reels, branding setup, and channel management.',
    whatItIs:
      'Done-for-you social media content planning, visual post and reel design, copywriting, scheduling, and profile branding across Instagram, Facebook, and YouTube.',
    problemsSolved: [
      'Irregular posting that makes credible businesses appear inactive',
      'Mismatched visual templates diluting brand trust',
      'Founders spending precious hours designing posts instead of running operations',
    ],
    whoNeedsIt: [
      'Hospitality, fashion, retail, and personal brands needing consistent presence',
      'B2B companies building authority on Instagram and YouTube',
      'Creators delegating post design, Reels formatting, and scheduling',
    ],
    included: [
      'Monthly content planning & clean grid aesthetic',
      'Branded posts, carousels, and edited Reels',
      'Captions, hashtags, and scheduled publishing',
      'Profile bio & highlight branding setup',
    ],
    estimatedDelivery: '4-Day Onboarding · Monthly Cadence',
    startingPriceInr: '₹1,499',
    startingPriceUsd: '$22',
    pricingNote:
      'Suggested launch rates. Optional paid ad boosts are billed separately by Meta/Google.',
    rateCard: [
      { item: 'Social Media Branding Setup', priceInr: '₹1,499–₹3,499', priceUsd: '$22–$49' },
      { item: '12 Posts / Month', priceInr: '₹2,999–₹4,999', priceUsd: '$42–$69' },
      { item: '8 Reels / Month', priceInr: '₹2,999–₹5,999', priceUsd: '$42–$82' },
      { item: '12 Posts + 8 Reels', priceInr: '₹5,999–₹9,999', priceUsd: '$82–$139' },
      { item: 'Full Social Media Management', priceInr: '₹7,999–₹14,999/month', priceUsd: '$109–$199/month' },
    ],
    options: [
      'Social Media Branding',
      'Post and Reel Design',
      'Instagram Management',
      'Facebook Management',
      'YouTube Channel Management',
      'Social Media Content Planning',
    ],
    selectorTitle: 'Select Your Social Channel Scope',
    selectorSubtitle:
      'Choose the monthly content cadence or branding setup that fits your business.',
    selectorOptions: [
      {
        id: 'branding-setup',
        label: 'Branding Setup & Posts',
        headline: 'Social Branding Setup (₹1,499–₹3,499) & 12 Posts/mo (₹2,999–₹4,999)',
        summary:
          'Clean up your profile bio, highlights, and monthly static/carousel posts so visitors trust your brand immediately.',
        recommendedFeatures: [
          'Unified grid visual identity & highlight covers',
          '12 branded posts/carousels with captions',
          'Consistent brand typography and colors',
        ],
        visualTheme: 'Luxury editorial grid curation',
        suggestedTier: 'Starter',
      },
      {
        id: 'posts-plus-reels',
        label: 'Posts + Reels Combo',
        headline: '12 Posts + 8 Reels (₹5,999–₹9,999/month)',
        summary:
          'Combines consistent visual feed posts with short-form Reels/Shorts to drive both profile credibility and organic reach.',
        recommendedFeatures: [
          '12 designed posts + 8 edited Reels per month',
          'Content calendar planned and approved in advance',
          'Scheduled cross-posting to Instagram & Facebook',
        ],
        visualTheme: 'Balanced feed & short-form video growth',
        suggestedTier: 'Professional',
      },
      {
        id: 'full-omnichannel',
        label: 'Full Management',
        headline: 'Full Social Media Management (₹7,999–₹14,999/month)',
        summary:
          'Complete monthly planning, design, video reels, publishing, and channel hygiene across your core platforms.',
        recommendedFeatures: [
          'End-to-end monthly content calendar & asset design',
          'Multi-platform scheduling & hashtag strategy',
          'Monthly growth insights & strategy refinement',
        ],
        visualTheme: 'Coordinated brand voice across channels',
        suggestedTier: 'Custom',
      },
    ],
    tiers: [
      {
        tier: 'Starter',
        audience: 'For smaller projects: Branding Setup, 12 Posts/mo, or 8 Reels/mo',
        priceInr: '₹1,499–₹5,999',
        priceUsd: '$22–$82',
        deliveryTime: 'Monthly / 4-Day Setup',
        revisions: '1–2 Rounds',
        features: [
          'Social Media Branding Setup (₹1,499–₹3,499), 12 Posts (₹2,999–₹4,999), or 8 Reels (₹2,999–₹5,999)',
          'Branded templates, captions & hashtag research',
          'Profile bio & highlight cover refresh',
        ],
      },
      {
        tier: 'Professional',
        audience: 'For growing businesses: 12 Posts + 8 Reels monthly package',
        priceInr: '₹5,999–₹9,999/mo',
        priceUsd: '$82–$139/mo',
        deliveryTime: 'Monthly Cadence',
        revisions: '2 Calendar Rounds',
        features: [
          '12 Posts + 8 Reels / Month (₹5,999–₹9,999)',
          'Advance monthly content calendar approval',
          'Scheduled publishing on Instagram & Facebook',
        ],
      },
      {
        tier: 'Custom',
        audience: 'For larger or special requirements: Full Social Media Management',
        priceInr: '₹7,999–₹14,999/mo',
        priceUsd: '$109–$199/mo',
        deliveryTime: 'Dedicated Monthly',
        revisions: '3 Rounds',
        features: [
          'Full Social Media Management (₹7,999–₹14,999/month)',
          'Custom multi-platform calendar (Instagram, Facebook, YouTube)',
          'Monthly reporting & campaign asset coordination',
        ],
      },
    ],
    faqs: [
      {
        question: 'Do I approve posts and reels before they are published?',
        answer:
          'Always. We share your content batch for review before scheduling.',
      },
    ],
  },
  {
    index: '07',
    slug: 'automation-services',
    name: 'Automation Services',
    shortName: 'Automation',
    tagline: 'WhatsApp Business setups, Instagram DM flows, lead routing, and workflow automation.',
    whatItIs:
      'Custom no-code and API-driven automation pipelines connecting WhatsApp Business, Instagram DMs, website forms, and lead sheets/CRMs so enquiries receive prompt, organized responses.',
    problemsSolved: [
      'Losing warm leads because manual replies take hours outside office hours',
      'Repetitive copy-pasting of enquiries between forms, WhatsApp, and spreadsheets',
      'Missed follow-ups with prospects who requested pricing or demos',
    ],
    whoNeedsIt: [
      'Service businesses, clinics, educators, and agencies handling daily WhatsApp/DM enquiries',
      'E-commerce brands automating order FAQs and qualification flows',
      'Founders eliminating manual lead entry and status notifications',
    ],
    included: [
      'Workflow mapping & trigger-to-action setup',
      'WhatsApp Business / Instagram automated greeting & FAQ menus',
      'Automated lead capture into Google Sheets or CRM',
      'Testing, human handoff routing, and usage walkthrough',
    ],
    estimatedDelivery: '3 to 12 Business Days',
    startingPriceInr: '₹999',
    startingPriceUsd: '$15',
    pricingNote:
      'Important: Paid APIs, third-party software subscriptions (e.g., ManyChat/Make/Wati), and messaging charges may apply separately.',
    rateCard: [
      { item: 'WhatsApp Business Setup', priceInr: '₹999–₹2,499', priceUsd: '$15–$35' },
      { item: 'Instagram Automation Setup', priceInr: '₹1,999–₹4,999', priceUsd: '$29–$69' },
      { item: 'Automated WhatsApp Replies', priceInr: '₹2,499–₹5,999', priceUsd: '$35–$82' },
      { item: 'Lead Management System', priceInr: '₹2,999–₹6,999', priceUsd: '$42–$95' },
      { item: 'Business Workflow Automation', priceInr: '₹4,999–₹14,999', priceUsd: '$69–$199' },
    ],
    options: [
      'WhatsApp Business Automation',
      'Automated Customer Responses',
      'Instagram Automation',
      'Facebook Automation',
      'Lead Management Automation',
      'Business Workflow Automation',
      'YouTube Workflow Automation',
    ],
    selectorTitle: 'Select Your Automation Workflow',
    selectorSubtitle:
      'Choose the operational bottleneck you want ZEVORA to automate cleanly.',
    selectorOptions: [
      {
        id: 'whatsapp-dm',
        label: 'WhatsApp & Instagram DM',
        headline: 'WhatsApp Setup (₹999–₹2,499) & Automated Replies (₹2,499–₹5,999)',
        summary:
          'Greets incoming WhatsApp and Instagram enquiries automatically, captures budget/service needs, and alerts your team.',
        recommendedFeatures: [
          'WhatsApp Business profile, catalog & quick-reply setup',
          'Instagram comment-to-DM & FAQ automation',
          'Clean handover to human agent on qualified leads',
        ],
        visualTheme: 'Zero-delay customer response precision',
        suggestedTier: 'Starter',
        imageUrl: GENERATED_IMAGES.automationArt,
      },
      {
        id: 'crm-lead-flow',
        label: 'Lead Management',
        headline: 'Lead Management System (₹2,999–₹6,999)',
        summary:
          'Connects website forms, ads, and WhatsApp enquiries into one organized lead tracker with instant notifications.',
        recommendedFeatures: [
          'Automated sync from website forms to Google Sheets / CRM',
          'Instant welcome email or WhatsApp acknowledgment',
          'Lead status tracking columns for follow-ups',
        ],
        visualTheme: 'Interlocking automated lead infrastructure',
        suggestedTier: 'Professional',
        imageUrl: GENERATED_IMAGES.automationArt,
      },
      {
        id: 'creator-ops',
        label: 'Business Workflows',
        headline: 'Business Workflow Automation (₹4,999–₹14,999)',
        summary:
          'Automates multi-step client onboarding, notification pipelines, and repetitive operational handoffs across tools.',
        recommendedFeatures: [
          'Custom multi-app workflow connections',
          'Automated client folder, task, or invoice triggers',
          'Documentation & handover walkthrough',
        ],
        visualTheme: 'Precision modular operations engine',
        suggestedTier: 'Custom',
        imageUrl: GENERATED_IMAGES.automationArt,
      },
    ],
    tiers: [
      {
        tier: 'Starter',
        audience: 'For smaller projects: WhatsApp Business Setup or Instagram Automation',
        priceInr: '₹999–₹4,999',
        priceUsd: '$15–$69',
        deliveryTime: '3–5 Days',
        revisions: '1–2 Revisions',
        features: [
          'WhatsApp Business Setup (₹999–₹2,499) or Instagram Automation (₹1,999–₹4,999)',
          'Greeting, away messages & FAQ quick replies',
          'Walkthrough documentation',
        ],
      },
      {
        tier: 'Professional',
        audience: 'For growing businesses: Automated WhatsApp Replies & Lead Systems',
        priceInr: '₹2,499–₹6,999',
        priceUsd: '$35–$95',
        deliveryTime: '5–8 Days',
        revisions: '2 Revisions',
        features: [
          'Automated WhatsApp Replies (₹2,499–₹5,999) or Lead Management System (₹2,999–₹6,999)',
          'Qualification question flow & Google Sheets/CRM sync',
          'Paid API / messaging platform charges billed separately',
        ],
      },
      {
        tier: 'Custom',
        audience: 'For larger or special requirements: Full Business Workflow Automation',
        priceInr: '₹4,999–₹14,999+',
        priceUsd: '$69–$199+',
        deliveryTime: '7–14 Days',
        revisions: '3 Revisions',
        features: [
          'Business Workflow Automation (₹4,999–₹14,999)',
          'End-to-end CRM, WhatsApp, email & operations triggers',
          'Edge-case testing & team onboarding session',
        ],
      },
    ],
    faqs: [
      {
        question: 'Are third-party automation tool subscriptions included?',
        answer:
          'No. Paid APIs, software subscriptions (such as Make, ManyChat, or WhatsApp Cloud API), and messaging charges are billed separately by those providers.',
      },
    ],
  },
  {
    index: '08',
    slug: 'conversion-copywriting',
    name: 'Conversion Copywriting & Launch Funnels',
    shortName: 'Copy & Funnels',
    tagline: 'Clear website messaging, video ad scripts, and launch sequences engineered to convert.',
    whatItIs:
      'Strategic agency copywriting and funnel structuring—combining market positioning, clear buyer messaging, ad scripts, and follow-up templates so every click works harder.',
    problemsSolved: [
      'Well-designed websites that fail to convert because messaging is unclear',
      'Video ads losing viewers in the first 3 seconds due to weak scripts',
      'Inconsistent tone across websites, brochures, and client outreach',
    ],
    whoNeedsIt: [
      'Businesses pairing a new Web Development or Brand Identity project with crisp copy',
      'Creators and brands scripting YouTube promos and Reels',
      'Startups preparing landing pages and launch email sequences',
    ],
    included: [
      'Brand voice & positioning summary',
      'Wireframe-ready headlines, value propositions & CTA copy',
      'Ad script hooks or product descriptions',
      'Two rounds of editorial refinement',
    ],
    estimatedDelivery: '3 to 8 Business Days',
    startingPriceInr: '₹1,499',
    startingPriceUsd: '$22',
    pricingNote: 'Suggested launch rates. Can be bundled with Web Development or Video Editing.',
    rateCard: [
      { item: 'Video Ad Script Pack (5 Scripts)', priceInr: '₹1,499–₹2,999', priceUsd: '$22–$42' },
      { item: 'Landing Page Copywriting', priceInr: '₹1,999–₹3,999', priceUsd: '$29–$55' },
      { item: 'Website Copy (Up to 5 Pages)', priceInr: '₹3,999–₹7,999', priceUsd: '$55–$109' },
      { item: 'Launch Email Sequence', priceInr: '₹2,499–₹4,999', priceUsd: '$35–$69' },
    ],
    options: [
      'Website Copywriting',
      'Landing Page Funnels',
      'Video Ad Scriptwriting',
      'Product Descriptions',
      'Email Launch Sequences',
    ],
    selectorTitle: 'Select Your Messaging Priority',
    selectorSubtitle:
      'Align copywriting with the exact stage of your customer journey.',
    selectorOptions: [
      {
        id: 'website-messaging',
        label: 'Website & Landing Copy',
        headline: 'Landing Page (₹1,999–₹3,999) & Full Site Copy (₹3,999–₹7,999)',
        summary:
          'Replaces generic filler text with crisp value propositions, objection handling, and conversion-focused CTAs.',
        recommendedFeatures: [
          'Hero headline, subcopy & benefit structure',
          'Service descriptions & FAQ clarity',
          'SEO-aware headings without keyword stuffing',
        ],
        visualTheme: 'Editorial clarity & buyer persuasion',
        suggestedTier: 'Professional',
      },
      {
        id: 'ad-scripts',
        label: 'Ad & Video Scripts',
        headline: 'Hook-Driven Video Ad Script Pack (₹1,499–₹2,999)',
        summary:
          'Structured 30–60 second commercial scripts and Reels hooks ready for ZEVORA Video Editing.',
        recommendedFeatures: [
          '3 hook variations per script',
          'Visual & voiceover cues',
          'Clear call-to-action alignment',
        ],
        visualTheme: 'High-retention narrative scripting',
        suggestedTier: 'Starter',
      },
    ],
    tiers: [
      {
        tier: 'Starter',
        audience: 'For smaller projects: Ad Scripts or single Landing Page copy',
        priceInr: '₹1,499–₹3,999',
        priceUsd: '$22–$55',
        deliveryTime: '3–4 Days',
        revisions: '2 Revisions',
        features: [
          '5 Video Ad Scripts (₹1,499–₹2,999) or Landing Page Copy (₹1,999–₹3,999)',
          'CTA & offer clarity check',
          'Clean document handoff',
        ],
      },
      {
        tier: 'Professional',
        audience: 'For growing businesses: Full 5-page website messaging',
        priceInr: '₹3,999–₹7,999',
        priceUsd: '$55–$109',
        deliveryTime: '5–7 Days',
        revisions: '2 Revisions',
        features: [
          'Complete copy for up to 5 website pages',
          'Brand tone guide & SEO meta descriptions',
          'Integrated directly with ZEVORA web wireframes',
        ],
      },
      {
        tier: 'Custom',
        audience: 'For larger or special requirements: Full multi-channel launch copy',
        priceInr: '₹7,999+',
        priceUsd: '$109+',
        deliveryTime: '7–10 Days',
        revisions: '3 Revisions',
        features: [
          'Full website copy + ad scripts + launch email sequence',
          'Product catalog copywriting',
          'Coordinated across design and video teams',
        ],
      },
    ],
    faqs: [
      {
        question: 'Can copywriting be bundled into a Web Development package?',
        answer:
          'Yes—many clients pair Website Copywriting with Web Development so wireframes and copy are crafted together.',
      },
    ],
  },
];

export const SAMPLE_PORTFOLIO_ITEMS: PortfolioItem[] = [
  {
    id: 'sample-aurora-estates',
    title: 'Aurora Coastal Residences — Real Estate Showcase',
    category: 'Web Development',
    industry: 'Real Estate',
    summary:
      'Concept Project showcasing architectural villa storytelling, floor-plan galleries, and instant WhatsApp site-visit enquiry capture.',
    deliverables: 'Custom Responsive Site · Property Gallery · Lead Routing',
    imageUrl: GENERATED_IMAGES.workRealEstate,
    isSample: true,
  },
  {
    id: 'sample-echo-dining',
    title: 'Echo Brasserie — Hospitality Brand Identity & Menu Site',
    category: 'Brand Identity Design',
    industry: 'Food & Hospitality',
    summary:
      'Concept Project illustrating dining brand guidelines, reservation flow, and mobile-first culinary menu presentation.',
    deliverables: 'Brand Identity · Hospitality Website · Reservation Flow',
    imageUrl: GENERATED_IMAGES.workHospitality,
    isSample: true,
  },
  {
    id: 'sample-elara-atelier',
    title: 'Atelier Elara — Apparel E-commerce Storefront',
    category: 'Web Development',
    industry: 'Clothing & Fashion',
    summary:
      'Concept Project highlighting fashion lookbook grids, variant selection drawers, and refined conversion checkout architecture.',
    deliverables: 'E-commerce Storefront · Editorial Lookbook · Size Matrix',
    imageUrl: GENERATED_IMAGES.workFashion,
    isSample: true,
  },
  {
    id: 'sample-solstice-film',
    title: 'Solstice Launch Campaign — Commercial Video & Reels Suite',
    category: 'Video Editing',
    industry: 'Brand Commercials',
    summary:
      'Concept Project demonstrating cinema-grade color grading, commercial pacing, and multi-aspect ad cutdowns for Meta & YouTube.',
    deliverables: '60s Brand Film · 6 Vertical Reels · Color Grade',
    imageUrl: GENERATED_IMAGES.workVideoSuite,
    isSample: true,
  },
  {
    id: 'sample-nexus-ops',
    title: 'Omnichannel Lead & WhatsApp Response Engine',
    category: 'Automation Services',
    industry: 'B2B Services',
    summary:
      'Concept Project illustrating 24/7 WhatsApp Business qualification, Instagram DM triggers, and automated CRM lead synchronization.',
    deliverables: 'WhatsApp Flow · Instagram DM Trigger · Sheet Sync',
    imageUrl: GENERATED_IMAGES.automationArt,
    isSample: true,
  },
];

export const AGENCY_PRICING_GOVERNANCE = [
  {
    rule: 'Outsourcing Margin & Coordination Cost',
    detail:
      'When collaborating with external specialists (e.g., Fiverr/Upwork), verify their exact total cost first, then add ZEVORA coordination, quality review, and support margins before quoting.',
  },
  {
    rule: 'Written Advance & Milestone Terms',
    detail:
      'Agree on the advance deposit percentage and remaining balance terms in writing before starting production.',
  },
  {
    rule: 'Clear Revision Boundaries',
    detail:
      'Specify exact included revisions (1, 2, or 3) in every quote. Treat new pages or extra features as separate add-ons rather than revisions.',
  },
  {
    rule: 'Separate Third-Party & Platform Costs',
    detail:
      'Keep domain registration, hosting, premium plugins, paid stock assets, ad budgets, and paid WhatsApp/automation APIs billed separately to the client.',
  },
  {
    rule: 'Confirm Delivery Availability First',
    detail:
      'Never commit to a hard deadline before confirming specialist capacity and buffer time for internal QA review.',
  },
  {
    rule: 'Portfolio Transparency & Focused Launch',
    detail:
      'Label early demonstration work clearly as "Concept Project". Focus initially on services with reliable delivery—especially Web Development, Video Editing, and Brand Identity—and involve a parent/guardian where appropriate for payment accounts and legal agreements.',
  },
];

export const FREE_LAUNCH_STACK_GUIDE = [
  {
    area: 'Website Building & Stack',
    freeTools: 'React + Vite + Tailwind CSS + TypeScript (this custom ZEVORA codebase)',
    paidUpgrade: 'None required for core site; optional headless CMS later if blog expands',
    recommendation:
      'Fully owned custom codebase with zero monthly page-builder subscriptions (saves ₹1,500–₹3,500/mo vs Webflow/Wix).',
  },
  {
    area: 'Website Hosting',
    freeTools: 'Vercel Hobby, Cloudflare Pages, or Firebase Hosting (Spark Plan)',
    paidUpgrade: 'Vercel Pro ($20/mo) or Firebase Blaze only if traffic/bandwidth scales heavily',
    recommendation:
      'Deploy static/SPA build free on Cloudflare Pages or Vercel with global CDN and free SSL.',
  },
  {
    area: 'Domain Registration',
    freeTools: 'Free preview subdomain during launch testing',
    paidUpgrade: 'Cloudflare Registrar (~$10/yr .com) or Namecheap / Porkbun (₹700–₹1,000/yr)',
    recommendation:
      'Domain is the single essential low-cost purchase (~₹850/yr) so client emails and links look credible.',
  },
  {
    area: 'Database & Client Portal',
    freeTools: 'Firebase Firestore & Google Auth (Spark free tier: 50k reads/day, 20k writes/day)',
    paidUpgrade: 'Pay-as-you-go Blaze only once daily active portal users exceed free tier quotas',
    recommendation:
      'Already integrated into ZEVORA for Client Dashboard, Order Tracking, Admin Pricing & Messages.',
  },
  {
    area: 'Contact Forms & Notifications',
    freeTools: 'Built-in ZEVORA Order Form + Formspree Free (50/mo) or Web3Forms (unlimited basic)',
    paidUpgrade: 'Resend ($20/mo) or SendGrid paid tiers if sending >3,000 automated emails/mo',
    recommendation:
      'Use Firestore Order Portal for tracked projects plus Formspree/Web3Forms free tier for instant email alerts.',
  },
  {
    area: 'Customer & Project Management',
    freeTools: 'Built-in ZEVORA Admin Portal + Trello Free / Notion Free / ClickUp Free',
    paidUpgrade: 'Notion Plus ($10/mo) only when onboarding multiple internal project coordinators',
    recommendation:
      'Manage client-facing status in ZEVORA Admin Portal and coordinate external specialists privately in Trello/Notion Free.',
  },
  {
    area: 'Email Communication',
    freeTools: 'Zoho Mail Free Forever Plan (up to 5 custom-domain users, 5GB each) or Gmail alias',
    paidUpgrade: 'Google Workspace (~₹136–₹672/mo/user) when scaling a team',
    recommendation:
      'Zoho Mail Free gives you a genuine hello@zevora.in / hello@zevora.agency address at ₹0/month.',
  },
  {
    area: 'WhatsApp Communication',
    freeTools: 'WhatsApp Business App (Free) + direct wa.me click-to-chat links',
    paidUpgrade: 'Official WhatsApp Cloud API / Wati / Interakt (~₹999+/mo + per-conversation fees) for bulk automation',
    recommendation:
      'Start 100% free with WhatsApp Business App quick replies & catalog; upgrade to API only when monthly lead volume justifies it.',
  },
  {
    area: 'Analytics & Search Tracking',
    freeTools: 'Google Analytics 4 (Free) + Google Search Console (Free) + Microsoft Clarity (Free heatmaps)',
    paidUpgrade: 'None needed—GA4, Search Console, and Clarity are genuinely free indefinitely',
    recommendation:
      'Connect GA4 and Search Console on day one to measure acquisition across India and international visitors.',
  },
];
