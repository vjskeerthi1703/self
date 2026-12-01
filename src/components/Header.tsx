import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { BRAND_ASSETS } from '../data/categories';
import { Link, useRouter } from '../lib/router';

interface NavItem {
  label: string;
  to: string;
  matchPrefix?: string;
}

const NAV_ITEMS: NavItem[] = [
  { label: 'Home', to: '/' },
  { label: 'Skin', to: '/skin', matchPrefix: '/skin' },
  { label: 'Hair', to: '/hair', matchPrefix: '/hair' },
  { label: 'Makeup', to: '/makeup', matchPrefix: '/makeup' },
];

export function Header() {
  const { pathname } = useRouter();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const isActive = (item: NavItem) => {
    if (item.to === '/') {
      return pathname === '/';
    }
    return Boolean(item.matchPrefix && pathname.startsWith(item.matchPrefix));
  };

  return (
    <header className="sticky top-0 z-40 bg-[#FAF6F1]/95 backdrop-blur-sm border-b border-[#849087]/25 shadow-[0_2px_16px_-10px_rgba(74,89,78,0.18)]">
      <div className="h-[3px] w-full brand-ribbon-bar" aria-hidden="true" />

      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 sm:h-20 items-center justify-between gap-8">
          <Link
            to="/"
            onClick={() => setMobileMenuOpen(false)}
            className="flex items-center shrink-0 focus-visible:rounded-md"
            aria-label="GORGEOUS Home"
          >
            <img
              src={BRAND_ASSETS.logo}
              alt="GORGEOUS — Skin and Beauty Care"
              width={168}
              height={84}
              className="h-12 sm:h-14 w-auto object-contain"
              referrerPolicy="no-referrer"
            />
          </Link>

          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-3 lg:gap-5"
          >
            {NAV_ITEMS.map((item) => {
              const active = isActive(item);
              return (
                <Link
                  key={item.to}
                  to={item.to}
                  aria-current={active ? 'page' : undefined}
                  className={`group relative px-3.5 py-2 rounded-lg text-sm font-semibold tracking-wide whitespace-nowrap shrink-0 transition-colors duration-150 ${
                    active
                      ? 'bg-[#F8A29E]/18 text-[#3B473F]'
                      : 'text-[#4A594E] hover:bg-[#849087]/10 hover:text-[#B85A56]'
                  }`}
                >
                  {item.label}
                  <span
                    aria-hidden="true"
                    className={`absolute inset-x-3 bottom-1 h-[2px] rounded-full transition-all duration-150 ${
                      active
                        ? 'bg-[#F8A29E] opacity-100'
                        : 'bg-[#F8A29E] opacity-0 group-hover:opacity-80'
                    }`}
                  />
                </Link>
              );
            })}
          </nav>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((open) => !open)}
            className="md:hidden inline-flex h-11 w-11 items-center justify-center rounded-lg text-[#4A594E] hover:bg-[#F8A29E]/20 hover:text-[#3B473F] transition-colors"
            aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-navigation"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <nav
          id="mobile-navigation"
          aria-label="Mobile navigation"
          className="md:hidden border-t border-[#849087]/20 bg-[#FAF6F1]"
        >
          <div className="mx-auto max-w-6xl px-4 py-3 flex flex-col gap-1">
            {NAV_ITEMS.map((item) => {
              const active = isActive(item);
              return (
                <Link
                  key={item.to}
                  to={item.to}
                  onClick={() => setMobileMenuOpen(false)}
                  aria-current={active ? 'page' : undefined}
                  className={`flex min-h-[44px] items-center justify-between px-3.5 py-2.5 text-base font-semibold rounded-lg transition-colors ${
                    active
                      ? 'bg-[#F8A29E]/25 text-[#3B473F]'
                      : 'text-[#4A594E] hover:bg-[#849087]/12 hover:text-[#B85A56]'
                  }`}
                >
                  <span>{item.label}</span>
                  {active && (
                    <span className="text-xs font-semibold text-[#B85A56]">Active</span>
                  )}
                </Link>
              );
            })}
          </div>
        </nav>
      )}
    </header>
  );
}
