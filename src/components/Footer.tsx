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
    <footer className="bg-[#6A796E] text-white">
      {/* Bold Dusty Rose top accent strip */}
      <div className="h-1.5 w-full bg-[#F8A29E]" aria-hidden="true" />

      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-14 sm:py-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12 md:gap-8">
          <div className="md:col-span-5 space-y-4">
            <Link
              to="/"
              className="inline-flex items-center rounded-xl bg-[#FAF6F1] px-4 py-2.5 border-2 border-[#F8A29E] shadow-sm"
              aria-label="GORGEOUS Home"
            >
              <img
                src={BRAND_ASSETS.logo}
                alt="GORGEOUS — Skin and Beauty Care"
                width={156}
                height={78}
                className="h-12 w-auto object-contain"
                loading="lazy"
                referrerPolicy="no-referrer"
              />
            </Link>

            <p className="font-editorial text-2xl italic font-semibold text-[#FFD5D2]">
              Feel Confident, Feel Beautiful.
            </p>
            <p className="max-w-sm text-sm leading-relaxed text-[#F7F4F0]">
              Simple skincare, hair care and makeup guidance designed to help you care
              for yourself with clarity and confidence every day.
            </p>
          </div>

          <div className="md:col-span-3 space-y-4">
            <div className="space-y-1.5">
              <h2 className="font-sans text-xs font-bold tracking-[0.16em] uppercase text-[#FFD5D2]">
                Beauty Categories
              </h2>
              <div className="h-[2px] w-10 bg-[#F8A29E]" aria-hidden="true" />
            </div>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link
                  to="/"
                  className="text-white/95 hover:text-[#FFD5D2] underline-offset-4 hover:underline transition-colors"
                >
                  Home
                </Link>
              </li>
              {CATEGORY_LINKS.map((item) => (
                <li key={item.to}>
                  <Link
                    to={item.to}
                    className="text-white/95 hover:text-[#FFD5D2] underline-offset-4 hover:underline transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-4 space-y-4">
            <div className="space-y-1.5">
              <h2 className="font-sans text-xs font-bold tracking-[0.16em] uppercase text-[#FFD5D2]">
                Information
              </h2>
              <div className="h-[2px] w-10 bg-[#F8A29E]" aria-hidden="true" />
            </div>
            <ul className="space-y-2.5 text-sm">
              {RESERVED_LINKS.map((item) => (
                <li key={item.to}>
                  <Link
                    to={item.to}
                    className="text-white/95 hover:text-[#FFD5D2] underline-offset-4 hover:underline transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Copyright Strip with Dusty Rose divider */}
      <div className="bg-[#59685D] border-t border-[#F8A29E]/55">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-[#F7F4F0]">
          <p>&copy; {new Date().getFullYear()} GORGEOUS. All rights reserved.</p>
          <p className="font-semibold text-[#FFD5D2]">Skin · Hair · Makeup Editorial</p>
        </div>
      </div>
    </footer>
  );
}
