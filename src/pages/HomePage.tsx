import { ArrowRight } from 'lucide-react';
import { ArticleCard } from '../components/ArticleCard';
import { EditorialImage } from '../components/EditorialImage';
import { BRAND_ASSETS } from '../data/categories';
import { Link } from '../lib/router';
import { buildAbsoluteUrl, usePageSEO } from '../lib/seo';
import { contentRepository, getCategoryPath } from '../services/contentRepository';

export function HomePage() {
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
    <div>
      {/* 1. Seamless Natural Editorial Hero Section (Preserving Approved Reference Design) */}
      <section className="relative overflow-hidden bg-[#FAF3EC]">
        {/* Soft sunlit botanical warmth blending behind editorial copy */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'radial-gradient(circle at 12% 24%, rgba(132, 144, 135, 0.14) 0%, transparent 45%), radial-gradient(circle at 38% 72%, rgba(248, 162, 158, 0.16) 0%, transparent 52%), linear-gradient(105deg, #FAF3EC 0%, #FBF5EF 50%, #F6ECE2 100%)',
          }}
        />

        {/* Desktop & Tablet: Seamlessly blended right-anchored natural portrait (zero rectangular card box) */}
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

        {/* Mobile: Edge-to-edge natural portrait blending smoothly into sunlit hero copy */}
        <div className="relative md:hidden w-full aspect-[5/4] overflow-hidden">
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
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#FAF3EC] via-[#FAF3EC]/55 to-transparent"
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

            <h1 className="font-editorial text-4xl sm:text-5xl lg:text-[3.5rem] font-semibold leading-[1.08] tracking-tight text-[#4A594E] text-balance">
              Discover Your{' '}
              <span className="italic font-semibold text-[#D4706C] underline decoration-[#F8A29E] decoration-2 underline-offset-4">
                Beauty,
              </span>{' '}
              Your Way.
            </h1>

            <div className="inline-block rounded-lg bg-[#F8A29E]/22 px-4 py-1.5 border border-[#F8A29E]/35">
              <p className="font-editorial text-xl sm:text-2xl font-semibold tracking-wide text-[#4A594E]">
                Feel Confident,{' '}
                <span className="italic text-[#B85A56]">Feel Beautiful.</span>
              </p>
            </div>

            <p className="max-w-md text-base sm:text-[1.05rem] leading-relaxed text-[#3B3834]">
              Explore simple skincare, hair care and makeup guidance to help you feel
              confident every day.
            </p>

            <div className="pt-2 flex flex-wrap items-center gap-4">
              <a
                href="#explore-categories"
                className="inline-flex min-h-[46px] items-center gap-2.5 rounded-lg bg-[#68786C] px-6 py-3 text-sm font-semibold text-white shadow-sm whitespace-nowrap transition-colors duration-150 hover:bg-[#556459]"
              >
                <span>Explore Beauty</span>
                <ArrowRight className="h-4 w-4" />
              </a>

              <Link
                to="/skin"
                className="inline-flex min-h-[46px] items-center gap-2 rounded-lg bg-[#F8A29E] px-5 py-3 text-sm font-semibold text-[#262422] shadow-sm whitespace-nowrap transition-colors duration-150 hover:bg-[#F28E89]"
              >
                <span>Browse Skincare Guides</span>
              </Link>
            </div>
          </div>
        </div>

        {/* Preserved Bottom Quotation Band in Sage Green with Subtle Gold Trim */}
        <div className="relative z-10 bg-[#5B695F] text-[#FFFDF9]">
          <div className="h-[2px] w-full hairline-gold" aria-hidden="true" />
          <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 py-3.5 sm:py-4">
            <div className="flex items-center justify-center gap-3 sm:gap-5 text-center">
              <span
                aria-hidden="true"
                className="hidden sm:inline-block h-px w-12 bg-[#D6B282]/70"
              />
              <p className="text-sm sm:text-base tracking-wide text-[#FAF6F1] text-balance">
                Beauty Begins the Moment{' '}
                <span className="font-editorial italic text-lg sm:text-xl font-medium text-[#F8A29E]">
                  you decide to be yourself.
                </span>
              </p>
              <span
                aria-hidden="true"
                className="hidden sm:inline-block h-px w-12 bg-[#D6B282]/70"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 2. Introduction to GORGEOUS (Soft Dusty-Rose Blush Band) */}
      <section
        aria-labelledby="about-gorgeous-heading"
        className="bg-[#FDF2F1] py-16 sm:py-20 border-b border-[#F8A29E]/30"
      >
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 text-center space-y-5">
          <p className="font-sans text-xs font-semibold tracking-[0.18em] uppercase text-[#4A594E]">
            Welcome to GORGEOUS
          </p>
          <h2
            id="about-gorgeous-heading"
            className="font-editorial text-3xl sm:text-4xl font-semibold text-[#262422] text-balance"
          >
            Thoughtful, Simple Guidance for{' '}
            <span className="text-[#4A594E]">Everyday Care</span>
          </h2>
          <div className="mx-auto h-[2px] w-20 hairline-gold" aria-hidden="true" />
          <p className="text-base sm:text-lg leading-relaxed text-[#3F3C38]">
            Beauty care does not need to feel overwhelming. GORGEOUS brings together clear,
            easy-to-follow guides across skin care, scalp care and beginner face makeup so you
            can understand what suits you and build consistent daily routines with ease.
          </p>
        </div>
      </section>

      {/* 3. Explore Beauty Categories (Crisp Ivory Canvas with Balanced Sage & Dusty Rose Cards) */}
      <section
        id="explore-categories"
        aria-labelledby="categories-heading"
        className="bg-[#FFFDF9] py-16 sm:py-20 border-b border-[#849087]/20"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="mb-10 sm:mb-12 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="space-y-2">
              <p className="font-sans text-xs font-semibold tracking-[0.18em] uppercase text-[#B85A56]">
                Editorial Pillars
              </p>
              <h2
                id="categories-heading"
                className="font-editorial text-3xl sm:text-4xl font-semibold text-[#4A594E]"
              >
                Explore Beauty Categories
              </h2>
            </div>
            <p className="max-w-md text-sm text-[#57534E]">
              Choose a category to explore routines and foundational guides tailored to your
              skin, scalp and complexion.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
            {categories.map((category, index) => {
              const articleCount = contentRepository.getArticlesByCategory(category.slug).length;
              const categoryUrl = getCategoryPath(category.slug);
              const isRoseAccent = index === 1;

              return (
                <article
                  key={category.slug}
                  className="group flex flex-col overflow-hidden rounded-2xl border border-[#849087]/25 bg-white shadow-[0_8px_24px_-14px_rgba(74,89,78,0.16)] transition-colors duration-200 hover:border-[#F8A29E]"
                >
                  <div
                    className={`h-1 w-full ${
                      isRoseAccent ? 'bg-[#F8A29E]' : 'bg-[#849087]'
                    }`}
                    aria-hidden="true"
                  />

                  <Link
                    to={categoryUrl}
                    className="block aspect-[4/5] w-full overflow-hidden bg-[#FAF6F1]"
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
                      <span
                        className={`font-semibold ${
                          isRoseAccent ? 'text-[#B85A56]' : 'text-[#4A594E]'
                        }`}
                      >
                        {category.hierarchy.join(' · ')}
                      </span>
                      <span className="font-medium text-[#57534E] tabular-nums">
                        {articleCount} {articleCount === 1 ? 'Guide' : 'Guides'}
                      </span>
                    </div>

                    <h3 className="font-editorial text-3xl font-semibold text-[#262422]">
                      <Link
                        to={categoryUrl}
                        className="hover:text-[#4A594E] transition-colors"
                      >
                        {category.name}
                      </Link>
                    </h3>

                    <p className="flex-1 text-sm leading-relaxed text-[#57534E]">
                      {category.shortIntro}
                    </p>

                    <div className="pt-4 border-t border-[#849087]/15">
                      <Link
                        to={categoryUrl}
                        className={`inline-flex min-h-[42px] items-center gap-2 rounded-lg px-4 py-2 text-sm font-semibold whitespace-nowrap transition-colors duration-150 ${
                          isRoseAccent
                            ? 'bg-[#F8A29E] text-[#262422] hover:bg-[#F28E89]'
                            : 'bg-[#68786C] text-white hover:bg-[#556459]'
                        }`}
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

      {/* 4. Featured Articles (Tasteful Botanical Sage-Green Editorial Panel) */}
      <section
        aria-labelledby="featured-heading"
        className="bg-[#EEF2EF] py-16 sm:py-20 border-b border-[#849087]/25"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="space-y-2">
              <p className="font-sans text-xs font-semibold tracking-[0.18em] uppercase text-[#B85A56]">
                Editor&apos;s Selection
              </p>
              <h2
                id="featured-heading"
                className="font-editorial text-3xl sm:text-4xl font-semibold text-[#3B473F]"
              >
                Featured Articles
              </h2>
            </div>
            <div className="h-[2px] w-20 hairline-gold sm:mb-2" aria-hidden="true" />
          </div>

          {leadFeature && (
            <ArticleCard
              article={leadFeature}
              variant="featured-lead"
              accentTone="sage"
            />
          )}

          {secondaryFeatures.length > 0 && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-7">
              {secondaryFeatures.map((article, index) => (
                <ArticleCard
                  key={article.id}
                  article={article}
                  accentTone={index % 2 === 0 ? 'rose' : 'sage'}
                />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* 5. Latest Articles (Soft Dusty-Rose Editorial Panel) */}
      <section
        aria-labelledby="latest-heading"
        className="bg-[#FDF2F1] py-16 sm:py-20"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="space-y-2">
              <p className="font-sans text-xs font-semibold tracking-[0.18em] uppercase text-[#4A594E]">
                Daily Routines &amp; Guides
              </p>
              <h2
                id="latest-heading"
                className="font-editorial text-3xl sm:text-4xl font-semibold text-[#262422]"
              >
                Latest Articles
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-4 text-sm font-semibold">
              <Link
                to="/skin"
                className="text-[#4A594E] hover:text-[#B85A56] transition-colors"
              >
                All Skin
              </Link>
              <span aria-hidden="true" className="text-[#D6B282]">
                ·
              </span>
              <Link
                to="/hair"
                className="text-[#4A594E] hover:text-[#B85A56] transition-colors"
              >
                All Hair
              </Link>
              <span aria-hidden="true" className="text-[#D6B282]">
                ·
              </span>
              <Link
                to="/makeup"
                className="text-[#4A594E] hover:text-[#B85A56] transition-colors"
              >
                All Makeup
              </Link>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-7">
            {latestArticles.map((article, index) => (
              <ArticleCard
                key={article.id}
                article={article}
                accentTone={index % 2 === 0 ? 'sage' : 'rose'}
              />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
