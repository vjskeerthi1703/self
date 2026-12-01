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
      {/* 1. Hero Section */}
      <section className="bg-[#FAF6F1] border-b border-[#849087]/15">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-10 lg:gap-12">
            <div className="lg:col-span-6 space-y-6">
              <p className="font-editorial text-xl sm:text-2xl italic font-medium text-[#B85C58]">
                Feel Confident, Feel Beautiful.
              </p>

              <h1 className="font-editorial text-4xl sm:text-5xl lg:text-[3.5rem] font-semibold leading-[1.08] tracking-tight text-[#1E1D1B] text-balance">
                Discover Your Beauty, Your Way.
              </h1>

              <p className="max-w-lg text-base sm:text-lg leading-relaxed text-[#5C5955]">
                Explore simple skincare, hair care and makeup guidance to help you feel
                confident every day.
              </p>

              <div className="pt-2 flex flex-wrap items-center gap-6">
                <a
                  href="#explore-categories"
                  className="inline-flex min-h-[46px] items-center gap-2.5 rounded-lg bg-[#435046] px-6 py-3 text-sm font-medium text-white whitespace-nowrap transition-colors duration-150 hover:bg-[#2F3831]"
                >
                  <span>Explore Beauty</span>
                  <ArrowRight className="h-4 w-4" />
                </a>

                <Link
                  to="/skin"
                  className="inline-flex min-h-[44px] items-center text-sm font-semibold text-[#435046] underline decoration-[#F8A29E] decoration-2 underline-offset-4 transition-colors duration-150 hover:text-[#1E1D1B]"
                >
                  Browse Skincare Guides
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="relative overflow-hidden rounded-2xl border border-[#849087]/20 bg-[#F3EDE6] aspect-[6/5] shadow-sm">
                <EditorialImage
                  src={BRAND_ASSETS.hero}
                  alt="Smiling woman in warm natural light representing GORGEOUS skincare, hair care and makeup guidance"
                  fallbackLabel="GORGEOUS Beauty Editorial"
                  loading="eager"
                  fetchPriority="high"
                  width={1754}
                  height={896}
                  className="h-full w-full object-cover object-right-top scale-[1.24] origin-top-right"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Introduction to GORGEOUS */}
      <section
        aria-labelledby="about-gorgeous-heading"
        className="bg-white py-16 sm:py-20 border-b border-[#849087]/15"
      >
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 text-center space-y-5">
          <p className="font-sans text-xs font-semibold tracking-[0.18em] uppercase text-[#435046]">
            Welcome to GORGEOUS
          </p>
          <h2
            id="about-gorgeous-heading"
            className="font-editorial text-3xl sm:text-4xl font-semibold text-[#1E1D1B] text-balance"
          >
            Thoughtful, Simple Guidance for Everyday Care
          </h2>
          <div className="mx-auto h-px w-14 bg-[#F8A29E]" aria-hidden="true" />
          <p className="text-base sm:text-lg leading-relaxed text-[#5C5955]">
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
        className="bg-[#FAF6F1]/60 py-16 sm:py-20 border-b border-[#849087]/15"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="mb-10 sm:mb-12 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="space-y-2">
              <p className="font-sans text-xs font-semibold tracking-[0.18em] uppercase text-[#435046]">
                Editorial Pillars
              </p>
              <h2
                id="categories-heading"
                className="font-editorial text-3xl sm:text-4xl font-semibold text-[#1E1D1B]"
              >
                Explore Beauty Categories
              </h2>
            </div>
            <p className="max-w-md text-sm text-[#5C5955]">
              Choose a category to explore routines and foundational guides tailored to your
              skin, scalp and complexion.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
            {categories.map((category) => {
              const articleCount = contentRepository.getArticlesByCategory(category.slug).length;
              const categoryUrl = getCategoryPath(category.slug);

              return (
                <article
                  key={category.slug}
                  className="group flex flex-col overflow-hidden rounded-2xl border border-[#849087]/20 bg-white transition-colors duration-200 hover:border-[#F8A29E]/70"
                >
                  <Link
                    to={categoryUrl}
                    className="block aspect-[4/3] w-full overflow-hidden bg-[#F3EDE6]"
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
                    <div className="flex items-center justify-between gap-2 text-xs text-[#5C5955]">
                      <span className="font-medium text-[#435046]">
                        {category.hierarchy.join(' · ')}
                      </span>
                      <span className="tabular-nums">
                        {articleCount} {articleCount === 1 ? 'Guide' : 'Guides'}
                      </span>
                    </div>

                    <h3 className="font-editorial text-3xl font-semibold text-[#1E1D1B]">
                      <Link
                        to={categoryUrl}
                        className="hover:text-[#435046] transition-colors"
                      >
                        {category.name}
                      </Link>
                    </h3>

                    <p className="flex-1 text-sm leading-relaxed text-[#5C5955]">
                      {category.shortIntro}
                    </p>

                    <div className="pt-3 border-t border-[#849087]/15">
                      <Link
                        to={categoryUrl}
                        className="inline-flex min-h-[40px] items-center gap-2 text-sm font-semibold text-[#435046] whitespace-nowrap transition-colors duration-150 hover:text-[#B85C58]"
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
        className="bg-white py-16 sm:py-20 border-b border-[#849087]/15"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="space-y-2">
            <p className="font-sans text-xs font-semibold tracking-[0.18em] uppercase text-[#435046]">
              Editor&apos;s Selection
            </p>
            <h2
              id="featured-heading"
              className="font-editorial text-3xl sm:text-4xl font-semibold text-[#1E1D1B]"
            >
              Featured Articles
            </h2>
          </div>

          {leadFeature && <ArticleCard article={leadFeature} variant="featured-lead" />}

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
      <section aria-labelledby="latest-heading" className="bg-[#FAF6F1]/40 py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="space-y-2">
              <p className="font-sans text-xs font-semibold tracking-[0.18em] uppercase text-[#435046]">
                Daily Routines &amp; Guides
              </p>
              <h2
                id="latest-heading"
                className="font-editorial text-3xl sm:text-4xl font-semibold text-[#1E1D1B]"
              >
                Latest Articles
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-4 text-sm font-medium text-[#435046]">
              <Link to="/skin" className="hover:text-[#B85C58] transition-colors">
                All Skin
              </Link>
              <span aria-hidden="true" className="text-[#849087]">
                ·
              </span>
              <Link to="/hair" className="hover:text-[#B85C58] transition-colors">
                All Hair
              </Link>
              <span aria-hidden="true" className="text-[#849087]">
                ·
              </span>
              <Link to="/makeup" className="hover:text-[#B85C58] transition-colors">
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
