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
    <footer className="bg-[#FFFFFF] text-[#292824] border-t-2 border-[#708050]">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-14 sm:py-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12 md:gap-8">
          <div className="md:col-span-5 space-y-4">
            <Link to="/" className="inline-block" aria-label="GORGEOUS Home">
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

            <p className="font-editorial text-2xl italic font-semibold text-[#F08070]">
              Feel Confident, Feel Beautiful.
            </p>
            <p className="max-w-sm text-sm leading-relaxed text-[#292824]">
              Simple skincare, hair care and makeup guidance designed to help you care
              for yourself with clarity and confidence every day.
            </p>
          </div>

          <div className="md:col-span-3 space-y-4">
            <div className="space-y-1.5">
              <h2 className="font-sans text-xs font-semibold tracking-[0.16em] uppercase text-[#708050]">
                Beauty Categories
              </h2>
              <div className="h-[2px] w-8 bg-[#F08070]" aria-hidden="true" />
            </div>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link
                  to="/"
                  className="text-[#292824] hover:text-[#F08070] transition-colors"
                >
                  Home
                </Link>
              </li>
              {CATEGORY_LINKS.map((item) => (
                <li key={item.to}>
                  <Link
                    to={item.to}
                    className="text-[#292824] hover:text-[#F08070] transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-4 space-y-4">
            <div className="space-y-1.5">
              <h2 className="font-sans text-xs font-semibold tracking-[0.16em] uppercase text-[#708050]">
                Information
              </h2>
              <div className="h-[2px] w-8 bg-[#F08070]" aria-hidden="true" />
            </div>
            <ul className="space-y-2.5 text-sm">
              {RESERVED_LINKS.map((item) => (
                <li key={item.to}>
                  <Link
                    to={item.to}
                    className="text-[#292824] hover:text-[#F08070] transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      <div className="border-t border-[#292824]/10 bg-[#FFFFFF]">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-[#292824]">
          <p>&copy; {new Date().getFullYear()} GORGEOUS. All rights reserved.</p>
          <p className="font-semibold text-[#708050]">
            Skin <span className="text-[#F08070]">·</span> Hair{' '}
            <span className="text-[#F08070]">·</span> Makeup Editorial
          </p>
        </div>
      </div>
    </footer>
  );
}
