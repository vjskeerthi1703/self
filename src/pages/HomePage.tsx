import { ArrowRight } from 'lucide-react';
import { ArticleCard } from '../components/ArticleCard';
import { EditorialImage } from '../components/EditorialImage';
import { BRAND_ASSETS } from '../data/categories';
import { useContentCatalogVersion } from '../hooks/useContentCatalog';
import { Link } from '../lib/router';
import { buildAbsoluteUrl, usePageSEO } from '../lib/seo';
import { contentRepository, getCategoryPath } from '../services/contentRepository';

export function HomePage() {
  useContentCatalogVersion();
  const categories = contentRepository.getCategories();
  const featuredArticles = contentRepository.getFeaturedArticles();
  const latestArticles = contentRepository.getLatestArticles(4);

  const [leadFeature, ...secondaryFeatures] = featuredArticles;

  usePageSEO({
    title: 'GORGEOUS — Skin, Hair & Makeup Care Editorial',
    description:
      'Feel Confident, Feel Beautiful. Explore simple skincare, hair care and makeup guidance to help you feel confident every day.',
    canonicalPath: '/',
    ogType: 'website',
    ogImage: BRAND_ASSETS.hero,
    keywords: [
      'GORGEOUS beauty care',
      'skincare routines',
      'scalp care',
      'face makeup for beginners',
      'skin tones and undertones',
    ],
    structuredData: [
      {
        '@context': 'https://schema.org',
        '@type': 'WebSite',
        name: 'GORGEOUS',
        url: buildAbsoluteUrl('/'),
        description:
          'Explore simple skincare, hair care and makeup guidance to help you feel confident every day.',
      },
      {
        '@context': 'https://schema.org',
        '@type': 'Organization',
        name: 'GORGEOUS',
        url: buildAbsoluteUrl('/'),
        logo: buildAbsoluteUrl(BRAND_ASSETS.logo),
        slogan: 'Feel Confident, Feel Beautiful.',
      },
    ],
  });

  return (
    <div className="bg-[#FFFFFF]">
      {/* 1. Pure White Editorial Hero Section */}
      <section className="relative overflow-hidden bg-[#FFFFFF] border-b border-[#292824]/10">
        {/* Desktop & Tablet: Natural portrait blended cleanly into Pure White */}
        <div
          aria-hidden="true"
          className="pointer-events-none select-none hidden md:block absolute inset-y-0 right-0 w-[56%] lg:w-[53%] max-w-[780px] overflow-hidden"
          style={{
            maskImage:
              'linear-gradient(to right, transparent 0%, rgba(0,0,0,0.45) 14%, black 32%, black 100%)',
            WebkitMaskImage:
              'linear-gradient(to right, transparent 0%, rgba(0,0,0,0.45) 14%, black 32%, black 100%)',
          }}
        >
          <EditorialImage
            src={BRAND_ASSETS.hero}
            alt=""
            fallbackLabel="GORGEOUS Beauty Editorial"
            loading="eager"
            fetchPriority="high"
            width={1754}
            height={896}
            className="h-full w-full object-cover object-right-top scale-[1.26] origin-top-right"
          />
        </div>

        {/* Mobile: Edge-to-edge natural portrait softly masked into Pure White */}
        <div
          className="relative md:hidden w-full aspect-[5/4] overflow-hidden"
          style={{
            maskImage: 'linear-gradient(to bottom, black 74%, transparent 100%)',
            WebkitMaskImage:
              'linear-gradient(to bottom, black 74%, transparent 100%)',
          }}
        >
          <EditorialImage
            src={BRAND_ASSETS.hero}
            alt="Smiling woman with loose wavy hair in a softly lit natural garden setting for GORGEOUS"
            fallbackLabel="GORGEOUS Beauty Editorial"
            loading="eager"
            fetchPriority="high"
            width={1754}
            height={896}
            className="h-full w-full object-cover object-right-top scale-[1.26] origin-top-right"
          />
        </div>

        {/* Editorial Hero Content */}
        <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 pt-4 pb-12 sm:pt-8 md:py-16 lg:py-20">
          <div className="max-w-xl md:max-w-[50%] lg:max-w-[49%] space-y-5 sm:space-y-6">
            <img
              src={BRAND_ASSETS.logo}
              alt="GORGEOUS — Skin and Beauty Care"
              width={184}
              height={92}
              className="h-14 sm:h-16 w-auto object-contain"
              referrerPolicy="no-referrer"
            />

            <h1 className="font-editorial text-4xl sm:text-5xl lg:text-[3.5rem] font-semibold leading-[1.08] tracking-tight text-[#708050] text-balance">
              Discover Your{' '}
              <span className="italic font-semibold text-[#F08070]">
                Beauty,
              </span>{' '}
              Your Way.
            </h1>

            <div className="flex items-center gap-3">
              <span
                aria-hidden="true"
                className="h-[2px] w-8 bg-[#F08070] shrink-0"
              />
              <p className="font-editorial text-xl sm:text-2xl font-semibold tracking-wide text-[#708050]">
                Feel Confident,{' '}
                <span className="italic text-[#F08070]">Feel Beautiful.</span>
              </p>
            </div>

            <p className="max-w-md text-base sm:text-[1.05rem] leading-relaxed text-[#292824]">
              Explore simple skincare, hair care and makeup guidance to help you feel
              confident every day.
            </p>

            {/* Consistent Sitewide Buttons: Primary Olive Sage Green + Secondary White/Olive Sage Border */}
            <div className="pt-2 flex flex-wrap items-center gap-4">
              <a
                href="#explore-categories"
                className="btn-primary inline-flex min-h-[46px] items-center gap-2.5 rounded-lg px-6 py-3 text-sm font-semibold whitespace-nowrap"
              >
                <span>Explore Beauty</span>
                <ArrowRight className="h-4 w-4" />
              </a>

              <Link
                to="/skin"
                className="btn-secondary inline-flex min-h-[46px] items-center gap-2 rounded-lg px-5 py-3 text-sm font-semibold whitespace-nowrap"
              >
                <span>Browse Skincare Guides</span>
              </Link>
            </div>
          </div>
        </div>

        {/* Clean Pure White Bottom Quotation Strip with Subtle Divider */}
        <div className="relative z-10 bg-[#FFFFFF] border-t border-[#708050]/20">
          <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 py-4">
            <div className="flex items-center justify-center gap-3 sm:gap-5 text-center">
              <span
                aria-hidden="true"
                className="hidden sm:inline-block h-[1.5px] w-12 bg-[#F08070]"
              />
              <p className="text-sm sm:text-base tracking-wide text-[#292824] text-balance">
                Beauty Begins the Moment{' '}
                <span className="font-editorial italic text-lg sm:text-xl font-semibold text-[#F08070]">
                  you decide to be yourself.
                </span>
              </p>
              <span
                aria-hidden="true"
                className="hidden sm:inline-block h-[1.5px] w-12 bg-[#F08070]"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 2. Introduction to GORGEOUS */}
      <section
        aria-labelledby="about-gorgeous-heading"
        className="bg-[#FFFFFF] py-16 sm:py-20 border-b border-[#292824]/10"
      >
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 text-center space-y-5">
          <p className="font-sans text-xs font-bold tracking-[0.18em] uppercase text-[#F08070]">
            Welcome to GORGEOUS
          </p>
          <h2
            id="about-gorgeous-heading"
            className="font-editorial text-3xl sm:text-4xl font-semibold text-[#708050] text-balance"
          >
            Thoughtful, Simple Guidance for{' '}
            <span className="italic text-[#F08070]">Everyday Care</span>
          </h2>
          <div className="flex items-center justify-center gap-2" aria-hidden="true">
            <span className="h-[2px] w-10 bg-[#708050]" />
            <span className="h-[2px] w-10 bg-[#F08070]" />
          </div>
          <p className="text-base sm:text-lg leading-relaxed text-[#292824]">
            Beauty care does not need to feel overwhelming. GORGEOUS brings together clear,
            easy-to-follow guides across skin care, scalp care and beginner face makeup so you
            can understand what suits you and build consistent daily routines with ease.
          </p>
        </div>
      </section>

      {/* 3. Explore Beauty Categories */}
      <section
        id="explore-categories"
        aria-labelledby="categories-heading"
        className="bg-[#FFFFFF] py-16 sm:py-20 border-b border-[#292824]/10"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="mb-10 sm:mb-12 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="space-y-2">
              <p className="font-sans text-xs font-bold tracking-[0.18em] uppercase text-[#F08070]">
                Editorial Pillars
              </p>
              <h2
                id="categories-heading"
                className="font-editorial text-3xl sm:text-4xl font-semibold text-[#708050]"
              >
                Explore Beauty{' '}
                <span className="italic text-[#F08070]">Categories</span>
              </h2>
              <div className="flex items-center gap-2 pt-1" aria-hidden="true">
                <span className="h-[2px] w-10 bg-[#708050]" />
                <span className="h-[2px] w-10 bg-[#F08070]" />
              </div>
            </div>
            <p className="max-w-md text-sm text-[#292824]/80">
              Choose a category to explore routines and foundational guides tailored to your
              skin, scalp and complexion.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
            {categories.map((category) => {
              const categorySubcategories = contentRepository.getSubcategoriesByCategory(
                category.slug
              );
              const articleCount = contentRepository.getArticlesByCategory(category.slug).length;
              const categoryUrl = getCategoryPath(category.slug);
              const subcategorySummary =
                categorySubcategories.length === 1
                  ? categorySubcategories[0].name
                  : `${categorySubcategories.length} Subcategories`;

              return (
                <article
                  key={category.slug}
                  className="group flex flex-col overflow-hidden rounded-2xl border border-[#292824]/12 bg-[#FFFFFF] shadow-[0_6px_24px_-12px_rgba(41,40,36,0.12)] transition-all duration-200 hover:border-[#F08070] hover:shadow-[0_12px_28px_-14px_rgba(41,40,36,0.18)]"
                >
                  <div
                    className="h-1 w-full bg-[#708050] transition-colors duration-200 group-hover:bg-[#F08070]"
                    aria-hidden="true"
                  />

                  <Link
                    to={categoryUrl}
                    className="block aspect-[4/5] w-full overflow-hidden bg-[#FFFFFF]"
                    aria-label={`Explore ${category.name} articles`}
                  >
                    <EditorialImage
                      src={category.coverImage}
                      alt={category.coverImageAlt}
                      fallbackLabel={category.name}
                      className={`h-full w-full object-cover ${category.coverObjectPosition || 'object-top'} transition-transform duration-500 ease-out group-hover:scale-[1.03]`}
                    />
                  </Link>

                  <div className="flex flex-1 flex-col p-6 space-y-3">
                    <div className="flex items-center justify-between gap-2 text-xs">
                      <span className="font-bold uppercase tracking-[0.08em] text-[#708050]">
                        {subcategorySummary}
                      </span>
                      <span className="font-semibold text-[#292824]/70 tabular-nums">
                        {articleCount} {articleCount === 1 ? 'Guide' : 'Guides'}
                      </span>
                    </div>

                    <h3 className="font-editorial text-3xl font-semibold text-[#292824]">
                      <Link
                        to={categoryUrl}
                        className="transition-colors hover:text-[#F08070] group-hover:text-[#F08070]"
                      >
                        {category.name}
                      </Link>
                    </h3>

                    <p className="flex-1 text-sm leading-relaxed text-[#292824]/85">
                      {category.shortIntro}
                    </p>

                    <div className="pt-4 border-t border-[#292824]/10">
                      <Link
                        to={categoryUrl}
                        className="btn-primary inline-flex min-h-[42px] items-center gap-2 rounded-lg px-4 py-2 text-sm font-semibold whitespace-nowrap"
                      >
                        <span>Explore {category.name}</span>
                        <ArrowRight className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5" />
                      </Link>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. Featured Articles */}
      <section
        aria-labelledby="featured-heading"
        className="bg-[#FFFFFF] py-16 sm:py-20 border-b border-[#292824]/10"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="space-y-2">
              <p className="font-sans text-xs font-bold tracking-[0.18em] uppercase text-[#F08070]">
                Editor&apos;s Selection
              </p>
              <h2
                id="featured-heading"
                className="font-editorial text-3xl sm:text-4xl font-semibold text-[#708050]"
              >
                Featured <span className="italic text-[#F08070]">Articles</span>
              </h2>
            </div>
            <div className="flex items-center gap-2 sm:mb-2" aria-hidden="true">
              <span className="h-[2px] w-10 bg-[#708050]" />
              <span className="h-[2px] w-10 bg-[#F08070]" />
            </div>
          </div>

          {leadFeature && (
            <ArticleCard article={leadFeature} variant="featured-lead" />
          )}

          {secondaryFeatures.length > 0 && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-7">
              {secondaryFeatures.map((article) => (
                <ArticleCard key={article.id} article={article} />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* 5. Latest Articles */}
      <section
        aria-labelledby="latest-heading"
        className="bg-[#FFFFFF] py-16 sm:py-20"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="space-y-2">
              <p className="font-sans text-xs font-bold tracking-[0.18em] uppercase text-[#F08070]">
                Daily Routines &amp; Guides
              </p>
              <h2
                id="latest-heading"
                className="font-editorial text-3xl sm:text-4xl font-semibold text-[#708050]"
              >
                Latest <span className="italic text-[#F08070]">Articles</span>
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-3 text-sm font-semibold">
              <Link
                to="/skin"
                className="text-[#708050] hover:text-[#F08070] underline decoration-[#708050]/40 hover:decoration-[#F08070] underline-offset-4 transition-colors"
              >
                All Skin
              </Link>
              <span aria-hidden="true" className="text-[#F08070]">
                ·
              </span>
              <Link
                to="/hair"
                className="text-[#708050] hover:text-[#F08070] underline decoration-[#708050]/40 hover:decoration-[#F08070] underline-offset-4 transition-colors"
              >
                All Hair
              </Link>
              <span aria-hidden="true" className="text-[#F08070]">
                ·
              </span>
              <Link
                to="/makeup"
                className="text-[#708050] hover:text-[#F08070] underline decoration-[#708050]/40 hover:decoration-[#F08070] underline-offset-4 transition-colors"
              >
                All Makeup
              </Link>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-7">
            {latestArticles.map((article) => (
              <ArticleCard key={article.id} article={article} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
