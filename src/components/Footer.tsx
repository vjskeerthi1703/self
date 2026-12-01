import { BRAND_ASSETS } from '../data/categories';
import { Link } from '../lib/router';

const CATEGORY_LINKS = [
  { label: 'Skin', to: '/skin' },
  { label: 'Hair', to: '/hair' },
  { label: 'Makeup', to: '/makeup' },
];

const RESERVED_LINKS = [
  { label: 'About Us', to: '/about-us' },
  { label: 'Contact Us', to: '/contact-us' },
  { label: 'Privacy Policy', to: '/privacy-policy' },
  { label: 'Disclaimer', to: '/disclaimer' },
  { label: 'Affiliate Disclosure', to: '/affiliate-disclosure' },
];

export function Footer() {
  return (
    <footer className="bg-[#46534A] text-[#F7F3EE]">
      <div
        className="h-[3px] w-full"
        style={{
          background: 'linear-gradient(90deg, #F8A29E 0%, #D6B282 50%, #849087 100%)',
        }}
        aria-hidden="true"
      />

      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-14 sm:py-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12 md:gap-8">
          <div className="md:col-span-5 space-y-4">
            <Link
              to="/"
              className="inline-flex items-center rounded-xl bg-[#FAF6F1] px-4 py-2.5 border border-[#D6B282]/55 shadow-sm"
              aria-label="GORGEOUS Home"
            >
              <img
                src={BRAND_ASSETS.logo}
                alt="GORGEOUS — Skin and Beauty Care"
                width={150}
                height={75}
                className="h-12 w-auto object-contain"
                loading="lazy"
                referrerPolicy="no-referrer"
              />
            </Link>

            <p className="font-editorial text-2xl italic font-medium text-[#F8A29E]">
              Feel Confident, Feel Beautiful.
            </p>
            <p className="max-w-sm text-sm leading-relaxed text-[#E7E2DB]">
              Simple skincare, hair care and makeup guidance designed to help you care
              for yourself with clarity and confidence every day.
            </p>
          </div>

          <div className="md:col-span-3 space-y-3.5">
            <h2 className="font-sans text-xs font-semibold tracking-[0.16em] uppercase text-[#F8A29E]">
              Beauty Categories
            </h2>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link
                  to="/"
                  className="text-[#F7F3EE]/90 hover:text-[#F8A29E] transition-colors"
                >
                  Home
                </Link>
              </li>
              {CATEGORY_LINKS.map((item) => (
                <li key={item.to}>
                  <Link
                    to={item.to}
                    className="text-[#F7F3EE]/90 hover:text-[#F8A29E] transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-4 space-y-3.5">
            <h2 className="font-sans text-xs font-semibold tracking-[0.16em] uppercase text-[#F8A29E]">
              Information
            </h2>
            <ul className="space-y-2.5 text-sm">
              {RESERVED_LINKS.map((item) => (
                <li key={item.to}>
                  <Link
                    to={item.to}
                    className="text-[#F7F3EE]/90 hover:text-[#F8A29E] transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-[#D6B282]/30 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-[#E7E2DB]/90">
          <p>&copy; {new Date().getFullYear()} GORGEOUS. All rights reserved.</p>
          <p className="text-[#F8A29E] font-medium">Skin · Hair · Makeup Editorial</p>
        </div>
      </div>
    </footer>
  );
}
