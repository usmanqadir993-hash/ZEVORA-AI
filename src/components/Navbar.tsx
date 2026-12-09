import { useState } from 'react';
import { Menu, Shield, User, X } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { PageRoute } from '../types';

interface NavbarProps {
  route: PageRoute;
  onNavigate: (route: PageRoute) => void;
  onStartProject: () => void;
}

export function Navbar({ route, onNavigate, onStartProject }: NavbarProps) {
  const { user, isAdmin } = useAuth();
  const [mobileOpen, setMobileOpen] = useState(false);

  const navItems: { label: string; target: PageRoute; active: boolean }[] = [
    { label: 'Home', target: { name: 'home' }, active: route.name === 'home' },
    { label: 'Services', target: { name: 'services' }, active: route.name === 'services' },
    { label: 'Pricing', target: { name: 'pricing' }, active: route.name === 'pricing' },
    { label: 'Our Work', target: { name: 'work' }, active: route.name === 'work' },
    { label: 'About Us', target: { name: 'about' }, active: route.name === 'about' },
    { label: 'Contact', target: { name: 'contact' }, active: route.name === 'contact' },
  ];

  const handleLinkClick = (target: PageRoute) => {
    setMobileOpen(false);
    onNavigate(target);
  };

  return (
    <header className="sticky top-0 z-40 w-full bg-[#0A0A0B]/92 backdrop-blur-md border-b border-[#2A2D36]">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single-element Brand Wordmark */}
        <button
          type="button"
          onClick={() => handleLinkClick({ name: 'home' })}
          className="font-display text-2xl font-semibold tracking-[0.22em] text-[#F5F1E8] hover:text-[#C8A45D] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C8A45D]"
        >
          ZEVORA
        </button>

        {/* Zone 2: Clean Typography Navigation Links */}
        <nav className="hidden lg:flex items-center gap-7" aria-label="Primary Navigation">
          {navItems.map((item) => (
            <button
              key={item.label}
              type="button"
              onClick={() => handleLinkClick(item.target)}
              className={`text-sm font-medium transition-colors whitespace-nowrap shrink-0 py-1 border-b ${
                item.active
                  ? 'text-[#C8A45D] border-[#C8A45D]'
                  : 'text-[#BEB7A8] border-transparent hover:text-[#F5F1E8] hover:border-[#2A2D36]'
              } focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C8A45D]`}
            >
              {item.label}
            </button>
          ))}
        </nav>

        {/* Zone 3: Portal Access & Primary CTA */}
        <div className="hidden lg:flex items-center gap-4 shrink-0">
          {isAdmin && (
            <button
              type="button"
              onClick={() => handleLinkClick({ name: 'admin' })}
              className={`inline-flex items-center gap-1.5 text-xs font-medium px-3 py-2 border transition-colors whitespace-nowrap shrink-0 ${
                route.name === 'admin'
                  ? 'border-[#C8A45D] text-[#C8A45D] bg-[#C8A45D]/10'
                  : 'border-[#2A2D36] text-[#BEB7A8] hover:border-[#C8A45D]/60 hover:text-[#F5F1E8]'
              }`}
            >
              <Shield className="w-3.5 h-3.5" />
              <span>Dashboard</span>
            </button>
          )}
          <button
            type="button"
            onClick={() => handleLinkClick({ name: 'client' })}
            className={`inline-flex items-center gap-1.5 text-sm font-medium px-3 py-2 transition-colors whitespace-nowrap shrink-0 ${
              route.name === 'client'
                ? 'text-[#C8A45D]'
                : 'text-[#F5F1E8] hover:text-[#C8A45D]'
            }`}
          >
            <User className="w-4 h-4 text-[#C8A45D]" />
            <span>{user ? 'My Orders' : 'Client Login'}</span>
          </button>
          <button
            type="button"
            onClick={onStartProject}
            className="px-5 py-2.5 text-sm font-semibold bg-[#C8A45D] text-[#0A0A0B] hover:bg-[#DEC07D] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F5F1E8]"
          >
            Get Started
          </button>
        </div>

        {/* Mobile Menu Trigger */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className="lg:hidden p-2.5 text-[#F5F1E8] border border-[#2A2D36] hover:border-[#C8A45D] transition-colors min-w-[44px] min-h-[44px] flex items-center justify-center"
        >
          {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="lg:hidden bg-[#141519] border-t border-[#2A2D36] px-5 py-6 space-y-2">
          {navItems.map((item) => (
            <button
              key={item.label}
              type="button"
              onClick={() => handleLinkClick(item.target)}
              className={`w-full text-left px-3 py-3 text-base font-medium border-b border-[#2A2D36]/60 transition-colors ${
                item.active ? 'text-[#C8A45D]' : 'text-[#F5F1E8]'
              }`}
            >
              {item.label}
            </button>
          ))}
          <div className="pt-4 flex flex-col gap-3">
            <button
              type="button"
              onClick={() => handleLinkClick({ name: 'client' })}
              className="w-full py-3 px-4 border border-[#2A2D36] text-[#F5F1E8] text-sm font-medium flex items-center justify-center gap-2"
            >
              <User className="w-4 h-4 text-[#C8A45D]" />
              <span>{user ? 'My Orders' : 'Client Login'}</span>
            </button>
            {isAdmin && (
              <button
                type="button"
                onClick={() => handleLinkClick({ name: 'admin' })}
                className="w-full py-3 px-4 border border-[#C8A45D]/50 text-[#C8A45D] text-sm font-medium flex items-center justify-center gap-2"
              >
                <Shield className="w-4 h-4" />
                <span>Owner Dashboard</span>
              </button>
            )}
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onStartProject();
              }}
              className="w-full py-3 px-4 bg-[#C8A45D] text-[#0A0A0B] text-sm font-semibold"
            >
              Get Started
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
