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
    <header className="sticky top-0 z-40 bg-[#FAF6F1]/98 backdrop-blur-sm border-b-2 border-[#849087]/55 shadow-[0_3px_18px_-10px_rgba(78,94,82,0.22)]">
      <div className="h-1 w-full brand-ribbon-bar" aria-hidden="true" />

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
              width={176}
              height={88}
              className="h-12 sm:h-15 w-auto object-contain"
              referrerPolicy="no-referrer"
            />
          </Link>

          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-3 lg:gap-4"
          >
            {NAV_ITEMS.map((item) => {
              const active = isActive(item);
              return (
                <Link
                  key={item.to}
                  to={item.to}
                  aria-current={active ? 'page' : undefined}
                  className={`group relative px-4 py-2 rounded-lg text-sm font-semibold tracking-wide whitespace-nowrap shrink-0 transition-all duration-150 ${
                    active
                      ? 'bg-[#F8A29E]/35 text-[#3B4B40] border border-[#F8A29E]'
                      : 'text-[#4E5E52] border border-transparent hover:bg-[#F8A29E]/22 hover:text-[#B85551]'
                  }`}
                >
                  {item.label}
                  <span
                    aria-hidden="true"
                    className={`absolute inset-x-3 bottom-1 h-[2.5px] rounded-full transition-all duration-150 ${
                      active
                        ? 'bg-[#849087] opacity-100'
                        : 'bg-[#F8A29E] opacity-0 group-hover:opacity-100'
                    }`}
                  />
                </Link>
              );
            })}
          </nav>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((open) => !open)}
            className="md:hidden inline-flex h-11 w-11 items-center justify-center rounded-lg border border-[#849087]/40 bg-[#DCE4DE]/60 text-[#3B4B40] hover:bg-[#F8A29E]/35 hover:border-[#F8A29E] transition-colors"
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
          className="md:hidden border-t border-[#849087]/35 bg-[#FAF6F1]"
        >
          <div className="mx-auto max-w-6xl px-4 py-3 flex flex-col gap-1.5">
            {NAV_ITEMS.map((item) => {
              const active = isActive(item);
              return (
                <Link
                  key={item.to}
                  to={item.to}
                  onClick={() => setMobileMenuOpen(false)}
                  aria-current={active ? 'page' : undefined}
                  className={`flex min-h-[44px] items-center justify-between px-4 py-2.5 text-base font-semibold rounded-lg border transition-colors ${
                    active
                      ? 'bg-[#F8A29E]/35 border-[#F8A29E] text-[#3B4B40]'
                      : 'border-transparent text-[#4E5E52] hover:bg-[#F8A29E]/20 hover:text-[#B85551]'
                  }`}
                >
                  <span>{item.label}</span>
                  {active && (
                    <span className="text-xs font-semibold text-[#B85551]">Active</span>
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
