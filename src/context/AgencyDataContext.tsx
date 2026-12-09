import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { collection, getDocs, limit, orderBy, query } from 'firebase/firestore';
import {
  BUSINESS_BUNDLES,
  SAMPLE_PORTFOLIO_ITEMS,
  SERVICES_CATALOG,
} from '../data/servicesData';
import { db } from '../lib/firebase';
import {
  BusinessBundleSpec,
  CurrencyCode,
  PortfolioItem,
  ServiceConfigOverride,
  ServiceDefinition,
  TestimonialItem,
} from '../types';

interface AgencyDataContextValue {
  services: ServiceDefinition[];
  bundles: BusinessBundleSpec[];
  serviceOverrides: Record<string, ServiceConfigOverride>;
  portfolio: PortfolioItem[];
  testimonials: TestimonialItem[];
  currency: CurrencyCode;
  setCurrency: (currency: CurrencyCode) => void;
  loadingCatalog: boolean;
  refreshCatalog: () => Promise<void>;
}

const AgencyDataContext = createContext<AgencyDataContextValue | null>(null);

export function AgencyDataProvider({ children }: { children: React.ReactNode }) {
  const [serviceOverrides, setServiceOverrides] = useState<
    Record<string, ServiceConfigOverride>
  >({});
  const [remotePortfolio, setRemotePortfolio] = useState<PortfolioItem[]>([]);
  const [testimonials, setTestimonials] = useState<TestimonialItem[]>([]);
  const [currency, setCurrency] = useState<CurrencyCode>('INR');
  const [loadingCatalog, setLoadingCatalog] = useState(true);

  const refreshCatalog = useCallback(async () => {
    setLoadingCatalog(true);
    try {
      const [servicesSnap, portfolioSnap, testimonialsSnap] = await Promise.all([
        getDocs(query(collection(db, 'services'), limit(25))),
        getDocs(query(collection(db, 'portfolio'), orderBy('createdAt', 'desc'), limit(40))),
        getDocs(query(collection(db, 'testimonials'), orderBy('createdAt', 'desc'), limit(20))),
      ]);

      const overrides: Record<string, ServiceConfigOverride> = {};
      servicesSnap.forEach((docSnap) => {
        const data = docSnap.data() as ServiceConfigOverride;
        overrides[docSnap.id] = data;
      });
      setServiceOverrides(overrides);

      const loadedPortfolio: PortfolioItem[] = [];
      portfolioSnap.forEach((docSnap) => {
        loadedPortfolio.push({
          id: docSnap.id,
          ...(docSnap.data() as Omit<PortfolioItem, 'id'>),
        });
      });
      setRemotePortfolio(loadedPortfolio);

      const loadedTestimonials: TestimonialItem[] = [];
      testimonialsSnap.forEach((docSnap) => {
        loadedTestimonials.push({
          id: docSnap.id,
          ...(docSnap.data() as Omit<TestimonialItem, 'id'>),
        });
      });
      setTestimonials(loadedTestimonials);
    } catch (err) {
      console.error('Catalog load fallback to baseline definitions:', err);
    } finally {
      setLoadingCatalog(false);
    }
  }, []);

  useEffect(() => {
    void refreshCatalog();
  }, [refreshCatalog]);

  const bundles: BusinessBundleSpec[] = BUSINESS_BUNDLES.map((bundle) => {
    const override = serviceOverrides['business-bundles'];
    if (!override) return bundle;
    if (bundle.tier === 'Silver') {
      return {
        ...bundle,
        priceInr: override.silverPrice || bundle.priceInr,
        deliveryTime: override.silverDelivery || bundle.deliveryTime,
        revisions: override.silverRevisions || bundle.revisions,
      };
    }
    if (bundle.tier === 'Gold') {
      return {
        ...bundle,
        priceInr: override.goldPrice || bundle.priceInr,
        deliveryTime: override.goldDelivery || bundle.deliveryTime,
        revisions: override.goldRevisions || bundle.revisions,
      };
    }
    return {
      ...bundle,
      priceInr: override.diamondPrice || bundle.priceInr,
      deliveryTime: override.diamondDelivery || bundle.deliveryTime,
      revisions: override.diamondRevisions || bundle.revisions,
    };
  });

  const services: ServiceDefinition[] = SERVICES_CATALOG.map((base) => {
    const override = serviceOverrides[base.slug];
    if (!override) return base;
    return {
      ...base,
      name: override.name || base.name,
      tagline: override.tagline || base.tagline,
      startingPriceInr: override.startingPriceInr || base.startingPriceInr,
      startingPriceUsd: override.startingPriceUsd || base.startingPriceUsd,
      tiers: base.tiers.map((tierSpec) => {
        if (tierSpec.tier === 'Starter') {
          return {
            ...tierSpec,
            priceInr: currency === 'INR' ? override.silverPrice || tierSpec.priceInr : tierSpec.priceInr,
            priceUsd: currency === 'USD' ? override.silverPrice || tierSpec.priceUsd : tierSpec.priceUsd,
            deliveryTime: override.silverDelivery || tierSpec.deliveryTime,
            revisions: override.silverRevisions || tierSpec.revisions,
          };
        }
        if (tierSpec.tier === 'Professional') {
          return {
            ...tierSpec,
            priceInr: currency === 'INR' ? override.goldPrice || tierSpec.priceInr : tierSpec.priceInr,
            priceUsd: currency === 'USD' ? override.goldPrice || tierSpec.priceUsd : tierSpec.priceUsd,
            deliveryTime: override.goldDelivery || tierSpec.deliveryTime,
            revisions: override.goldRevisions || tierSpec.revisions,
          };
        }
        return {
          ...tierSpec,
          priceInr: currency === 'INR' ? override.diamondPrice || tierSpec.priceInr : tierSpec.priceInr,
          priceUsd: currency === 'USD' ? override.diamondPrice || tierSpec.priceUsd : tierSpec.priceUsd,
          deliveryTime: override.diamondDelivery || tierSpec.deliveryTime,
          revisions: override.diamondRevisions || tierSpec.revisions,
        };
      }),
    };
  }).filter((svc) => {
    const override = serviceOverrides[svc.slug];
    return override ? override.active !== false : true;
  });

  const portfolio =
    remotePortfolio.length > 0
      ? [...remotePortfolio, ...SAMPLE_PORTFOLIO_ITEMS]
      : SAMPLE_PORTFOLIO_ITEMS;

  return (
    <AgencyDataContext.Provider
      value={{
        services,
        bundles,
        serviceOverrides,
        portfolio,
        testimonials,
        currency,
        setCurrency,
        loadingCatalog,
        refreshCatalog,
      }}
    >
      {children}
    </AgencyDataContext.Provider>
  );
}

export function useAgencyData(): AgencyDataContextValue {
  const ctx = useContext(AgencyDataContext);
  if (!ctx) {
    throw new Error('useAgencyData must be used inside AgencyDataProvider');
  }
  return ctx;
}
