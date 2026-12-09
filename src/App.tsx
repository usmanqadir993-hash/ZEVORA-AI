import { useEffect, useState } from 'react';
import { AboutPage, ContactPage, LegalPage } from './components/AboutAndContact';
import { AdminPortal } from './components/AdminPortal';
import { ClientDashboard } from './components/ClientDashboard';
import { ErrorBoundary } from './components/ErrorBoundary';
import { Footer } from './components/Footer';
import { HomePage } from './components/HomePage';
import { Navbar } from './components/Navbar';
import { OrderModal } from './components/OrderModal';
import { PricingPage } from './components/PricingPage';
import { ServiceDetailPage } from './components/ServiceDetailPage';
import { WorkPage } from './components/WorkPage';
import { AgencyDataProvider } from './context/AgencyDataContext';
import { AuthProvider } from './context/AuthContext';
import { OrderDraft, PageRoute } from './types';

function routeToHash(route: PageRoute): string {
  switch (route.name) {
    case 'home':
      return '#/';
    case 'services':
      return route.slug ? `#/services/${route.slug}` : '#/services/web-development';
    case 'pricing':
      return '#/pricing';
    case 'work':
      return '#/work';
    case 'about':
      return '#/about';
    case 'contact':
      return '#/contact';
    case 'client':
      return '#/client';
    case 'admin':
      return '#/admin';
    case 'legal':
      return `#/legal/${route.doc}`;
  }
}

function hashToRoute(hash: string): PageRoute {
  const clean = hash.replace(/^#\/?/, '').trim();
  if (!clean) return { name: 'home' };
  const parts = clean.split('/');
  const head = parts[0];
  const sub = parts[1];

  if (head === 'services') return { name: 'services', slug: sub || 'web-development' };
  if (head === 'pricing') return { name: 'pricing' };
  if (head === 'work') return { name: 'work' };
  if (head === 'about') return { name: 'about' };
  if (head === 'contact') return { name: 'contact' };
  if (head === 'client') return { name: 'client' };
  if (head === 'admin') return { name: 'admin' };
  if (head === 'legal') {
    if (sub === 'terms' || sub === 'refund') return { name: 'legal', doc: sub };
    return { name: 'legal', doc: 'privacy' };
  }
  return { name: 'home' };
}

function ZevoraShell() {
  const [route, setRoute] = useState<PageRoute>(() => hashToRoute(window.location.hash));
  const [orderOpen, setOrderOpen] = useState(false);
  const [orderDraft, setOrderDraft] = useState<OrderDraft | null>(null);

  useEffect(() => {
    const onHashChange = () => {
      setRoute(hashToRoute(window.location.hash));
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const navigate = (next: PageRoute) => {
    setRoute(next);
    window.location.hash = routeToHash(next);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const openOrderModal = (draft?: OrderDraft) => {
    setOrderDraft(draft || { serviceCategory: 'Web Development' });
    setOrderOpen(true);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#0A0A0B] text-[#F5F1E8]">
      <Navbar
        route={route}
        onNavigate={navigate}
        onStartProject={() => openOrderModal()}
      />

      <main className="flex-1">
        {route.name === 'home' && (
          <HomePage onNavigate={navigate} onOrder={openOrderModal} />
        )}
        {route.name === 'services' && (
          <ServiceDetailPage
            slug={route.slug}
            onNavigate={navigate}
            onOrder={openOrderModal}
          />
        )}
        {route.name === 'pricing' && (
          <PricingPage onNavigate={navigate} onOrder={openOrderModal} />
        )}
        {route.name === 'work' && <WorkPage onOrder={openOrderModal} />}
        {route.name === 'about' && (
          <AboutPage onNavigate={navigate} onOrder={openOrderModal} />
        )}
        {route.name === 'contact' && <ContactPage onOrder={openOrderModal} />}
        {route.name === 'client' && <ClientDashboard onOrder={openOrderModal} />}
        {route.name === 'admin' && <AdminPortal />}
        {route.name === 'legal' && (
          <LegalPage docType={route.doc} onNavigate={navigate} />
        )}
      </main>

      <Footer onNavigate={navigate} />

      <OrderModal
        open={orderOpen}
        draft={orderDraft}
        onClose={() => setOrderOpen(false)}
        onNavigate={navigate}
      />
    </div>
  );
}

export default function App() {
  return (
    <ErrorBoundary>
      <AuthProvider>
        <AgencyDataProvider>
          <ZevoraShell />
        </AgencyDataProvider>
      </AuthProvider>
    </ErrorBoundary>
  );
}
