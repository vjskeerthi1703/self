import { useEffect, useRef, useState } from 'react';
import { ChevronDown, Menu, X } from 'lucide-react';
import { BRAND_ASSETS } from '../data/categories';
import { useContentCatalogVersion } from '../hooks/useContentCatalog';
import { Link, useRouter } from '../lib/router';
import {
  contentRepository,
  getCategoryPath,
  getSubcategoryPath,
} from '../services/contentRepository';
import type { CategorySlug } from '../types/content';

interface CategoryNavItem {
  label: string;
  slug: CategorySlug;
  to: string;
}

const CATEGORY_NAV_ITEMS: CategoryNavItem[] = [
  { label: 'Skin', slug: 'skin', to: '/skin' },
  { label: 'Hair', slug: 'hair', to: '/hair' },
  { label: 'Makeup', slug: 'makeup', to: '/makeup' },
];

export function Header() {
  useContentCatalogVersion();
  const { pathname } = useRouter();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<CategorySlug | null>(null);
  const [mobileExpanded, setMobileExpanded] = useState<CategorySlug | null>(null);
  const navRef = useRef<HTMLElement>(null);
  const hoverCloseTimer = useRef<number | null>(null);

  const isHomeActive = pathname === '/';
  const isCategoryActive = (slug: CategorySlug) =>
    pathname === `/${slug}` || pathname.startsWith(`/${slug}/`);

  // Close menus whenever route changes
  useEffect(() => {
    setOpenDropdown(null);
    setMobileMenuOpen(false);
  }, [pathname]);

  // Close desktop dropdown on outside click or Escape key
  useEffect(() => {
    const handlePointerDown = (event: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(event.target as Node)) {
        setOpenDropdown(null);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpenDropdown(null);
        setMobileMenuOpen(false);
      }
    };

    document.addEventListener('mousedown', handlePointerDown);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handlePointerDown);
      document.removeEventListener('keydown', handleKeyDown);
      if (hoverCloseTimer.current) {
        window.clearTimeout(hoverCloseTimer.current);
      }
    };
  }, []);

  const handleMouseEnter = (slug: CategorySlug) => {
    if (hoverCloseTimer.current) {
      window.clearTimeout(hoverCloseTimer.current);
      hoverCloseTimer.current = null;
    }
    setOpenDropdown(slug);
  };

  const handleMouseLeave = () => {
    if (hoverCloseTimer.current) {
      window.clearTimeout(hoverCloseTimer.current);
    }
    hoverCloseTimer.current = window.setTimeout(() => {
      setOpenDropdown(null);
    }, 140);
  };

  const handleDesktopCategoryClick = (slug: CategorySlug) => {
    setOpenDropdown((current) => (current === slug ? null : slug));
  };

  const handleMobileDrawerToggle = () => {
    setMobileMenuOpen((open) => {
      const next = !open;
      if (next) {
        const activeCat = CATEGORY_NAV_ITEMS.find((item) =>
          isCategoryActive(item.slug)
        );
        setMobileExpanded(activeCat ? activeCat.slug : null);
      }
      return next;
    });
  };

  return (
    <header className="sticky top-0 z-40 bg-[#FAF6F1]/98 backdrop-blur-sm border-b-2 border-[#849087]/55 shadow-[0_3px_18px_-10px_rgba(78,94,82,0.22)]">
      <div className="h-1 w-full brand-ribbon-bar" aria-hidden="true" />

      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 sm:h-20 items-center justify-between gap-8">
          <Link
            to="/"
            onClick={() => {
              setMobileMenuOpen(false);
              setOpenDropdown(null);
            }}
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

          {/* Desktop Navigation with Dynamic Subcategory Dropdowns */}
          <nav
            ref={navRef}
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-2 lg:gap-4"
          >
            <Link
              to="/"
              aria-current={isHomeActive ? 'page' : undefined}
              className={`group relative px-4 py-2 rounded-lg text-sm font-semibold tracking-wide whitespace-nowrap shrink-0 transition-all duration-150 ${
                isHomeActive
                  ? 'bg-[#F8A29E]/35 text-[#3B4B40] border border-[#F8A29E]'
                  : 'text-[#4E5E52] border border-transparent hover:bg-[#F8A29E]/22 hover:text-[#B85551]'
              }`}
            >
              Home
              <span
                aria-hidden="true"
                className={`absolute inset-x-3 bottom-1 h-[2.5px] rounded-full transition-all duration-150 ${
                  isHomeActive
                    ? 'bg-[#849087] opacity-100'
                    : 'bg-[#F8A29E] opacity-0 group-hover:opacity-100'
                }`}
              />
            </Link>

            {CATEGORY_NAV_ITEMS.map((item) => {
              const active = isCategoryActive(item.slug);
              const isOpen = openDropdown === item.slug;
              const subcategories = contentRepository.getSubcategoriesByCategory(
                item.slug
              );
              const dropdownId = `nav-dropdown-${item.slug}`;

              return (
                <div
                  key={item.slug}
                  className="relative"
                  onMouseEnter={() => handleMouseEnter(item.slug)}
                  onMouseLeave={handleMouseLeave}
                >
                  <button
                    type="button"
                    onClick={() => handleDesktopCategoryClick(item.slug)}
                    aria-expanded={isOpen}
                    aria-controls={dropdownId}
                    aria-haspopup="true"
                    className={`group relative inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-sm font-semibold tracking-wide whitespace-nowrap shrink-0 transition-all duration-150 cursor-pointer ${
                      active || isOpen
                        ? 'bg-[#F8A29E]/35 text-[#3B4B40] border border-[#F8A29E]'
                        : 'text-[#4E5E52] border border-transparent hover:bg-[#F8A29E]/22 hover:text-[#B85551]'
                    }`}
                  >
                    <span>{item.label}</span>
                    <ChevronDown
                      className={`h-3.5 w-3.5 transition-transform duration-150 ${
                        isOpen ? 'rotate-180 text-[#B85551]' : 'text-[#6E7D72]'
                      }`}
                      aria-hidden="true"
                    />
                    <span
                      aria-hidden="true"
                      className={`absolute inset-x-3 bottom-1 h-[2.5px] rounded-full transition-all duration-150 ${
                        active || isOpen
                          ? 'bg-[#849087] opacity-100'
                          : 'bg-[#F8A29E] opacity-0 group-hover:opacity-100'
                      }`}
                    />
                  </button>

                  {isOpen && (
                    <div
                      id={dropdownId}
                      role="menu"
                      aria-label={`${item.label} subcategories`}
                      className="absolute left-0 top-full pt-2 w-64 z-50"
                    >
                      <div className="overflow-hidden rounded-xl border-2 border-[#849087]/65 bg-[#FAF6F1] shadow-[0_14px_34px_-12px_rgba(78,94,82,0.28)]">
                        <div className="h-1 w-full brand-ribbon-bar" aria-hidden="true" />

                        <div className="p-2 space-y-0.5">
                          <Link
                            to={getCategoryPath(item.slug)}
                            role="menuitem"
                            onClick={() => setOpenDropdown(null)}
                            className={`flex items-center justify-between rounded-lg px-3 py-2.5 text-sm font-semibold transition-colors ${
                              pathname === item.to
                                ? 'bg-[#DCE4DE] text-[#3B4B40]'
                                : 'text-[#4E5E52] hover:bg-[#F8A29E]/25 hover:text-[#B85551]'
                            }`}
                          >
                            <span>All {item.label}</span>
                            <span className="text-[11px] font-medium text-[#524E4A]">
                              Overview
                            </span>
                          </Link>

                          {subcategories.length > 0 && (
                            <div
                              className="my-1.5 h-px bg-[#849087]/25"
                              aria-hidden="true"
                            />
                          )}

                          {subcategories.map((sub) => {
                            const subPath = getSubcategoryPath(item.slug, sub.slug);
                            const isSubActive = pathname === subPath;
                            return (
                              <Link
                                key={sub.id}
                                to={subPath}
                                role="menuitem"
                                onClick={() => setOpenDropdown(null)}
                                className={`flex items-center justify-between gap-2 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors ${
                                  isSubActive
                                    ? 'bg-[#F8A29E]/35 text-[#3B4B40] font-semibold'
                                    : 'text-[#262422] hover:bg-[#F8A29E]/22 hover:text-[#B85551]'
                                }`}
                              >
                                <span className="truncate">{sub.name}</span>
                                <span className="shrink-0 text-xs text-[#524E4A] tabular-nums">
                                  {sub.articleCount > 0 ? sub.articleCount : 'Soon'}
                                </span>
                              </Link>
                            );
                          })}
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </nav>

          <button
            type="button"
            onClick={handleMobileDrawerToggle}
            className="md:hidden inline-flex h-11 w-11 items-center justify-center rounded-lg border border-[#849087]/40 bg-[#DCE4DE]/60 text-[#3B4B40] hover:bg-[#F8A29E]/35 hover:border-[#F8A29E] transition-colors"
            aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-navigation"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer with Expandable Dynamic Subcategory Dropdowns */}
      {mobileMenuOpen && (
        <nav
          id="mobile-navigation"
          aria-label="Mobile navigation"
          className="md:hidden border-t border-[#849087]/35 bg-[#FAF6F1]"
        >
          <div className="mx-auto max-w-6xl px-4 py-3 flex flex-col gap-1.5">
            <Link
              to="/"
              onClick={() => setMobileMenuOpen(false)}
              aria-current={isHomeActive ? 'page' : undefined}
              className={`flex min-h-[44px] items-center justify-between px-4 py-2.5 text-base font-semibold rounded-lg border transition-colors ${
                isHomeActive
                  ? 'bg-[#F8A29E]/35 border-[#F8A29E] text-[#3B4B40]'
                  : 'border-transparent text-[#4E5E52] hover:bg-[#F8A29E]/20 hover:text-[#B85551]'
              }`}
            >
              <span>Home</span>
              {isHomeActive && (
                <span className="text-xs font-semibold text-[#B85551]">Active</span>
              )}
            </Link>

            {CATEGORY_NAV_ITEMS.map((item) => {
              const active = isCategoryActive(item.slug);
              const isExpanded = mobileExpanded === item.slug;
              const subcategories = contentRepository.getSubcategoriesByCategory(
                item.slug
              );
              const mobilePanelId = `mobile-dropdown-${item.slug}`;

              return (
                <div
                  key={item.slug}
                  className="rounded-lg border border-[#849087]/20 bg-[#FFFDF9]/75 overflow-hidden"
                >
                  <button
                    type="button"
                    onClick={() =>
                      setMobileExpanded((curr) =>
                        curr === item.slug ? null : item.slug
                      )
                    }
                    aria-expanded={isExpanded}
                    aria-controls={mobilePanelId}
                    className={`flex w-full min-h-[44px] items-center justify-between px-4 py-2.5 text-base font-semibold transition-colors ${
                      active || isExpanded
                        ? 'bg-[#F8A29E]/30 text-[#3B4B40]'
                        : 'text-[#4E5E52] hover:bg-[#F8A29E]/18 hover:text-[#B85551]'
                    }`}
                  >
                    <span>{item.label}</span>
                    <ChevronDown
                      className={`h-4 w-4 transition-transform duration-150 ${
                        isExpanded ? 'rotate-180 text-[#B85551]' : 'text-[#6E7D72]'
                      }`}
                      aria-hidden="true"
                    />
                  </button>

                  {isExpanded && (
                    <div
                      id={mobilePanelId}
                      className="border-t border-[#849087]/20 bg-[#FAF6F1] px-2 py-2 space-y-1"
                    >
                      <Link
                        to={getCategoryPath(item.slug)}
                        onClick={() => setMobileMenuOpen(false)}
                        className={`flex min-h-[42px] items-center justify-between rounded-lg px-3 py-2 text-sm font-semibold transition-colors ${
                          pathname === item.to
                            ? 'bg-[#DCE4DE] text-[#3B4B40]'
                            : 'text-[#4E5E52] hover:bg-[#F8A29E]/20 hover:text-[#B85551]'
                        }`}
                      >
                        <span>All {item.label}</span>
                        <span className="text-xs text-[#524E4A]">Overview</span>
                      </Link>

                      {subcategories.map((sub) => {
                        const subPath = getSubcategoryPath(item.slug, sub.slug);
                        const isSubActive = pathname === subPath;
                        return (
                          <Link
                            key={sub.id}
                            to={subPath}
                            onClick={() => setMobileMenuOpen(false)}
                            className={`flex min-h-[42px] items-center justify-between rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                              isSubActive
                                ? 'bg-[#F8A29E]/35 text-[#3B4B40] font-semibold'
                                : 'text-[#262422] hover:bg-[#F8A29E]/20 hover:text-[#B85551]'
                            }`}
                          >
                            <span>{sub.name}</span>
                            <span className="text-xs text-[#524E4A] tabular-nums">
                              {sub.articleCount > 0 ? sub.articleCount : 'Soon'}
                            </span>
                          </Link>
                        );
                      })}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </nav>
      )}
    </header>
  );
}
