import type { MouseEvent } from 'react';
import { ArrowDown, ArrowRight } from 'lucide-react';
import { ArticleCard } from '../components/ArticleCard';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { EditorialImage } from '../components/EditorialImage';
import { SubcategoryCard } from '../components/SubcategoryCard';
import { BRAND_ASSETS } from '../data/categories';
import { useContentCatalogVersion } from '../hooks/useContentCatalog';
import { Link } from '../lib/router';
import {
  buildAbsoluteUrl,
  createBreadcrumbSchema,
  usePageSEO,
  type BreadcrumbItem,
} from '../lib/seo';
import {
  contentRepository,
  getCategoryPath,
  getSubcategoryPath,
} from '../services/contentRepository';
import type { CategorySlug } from '../types/content';

interface CategoryPageProps {
  categorySlug: CategorySlug;
}

export function CategoryPage({ categorySlug }: CategoryPageProps) {
  // Subscribe to dynamic catalog updates (local data or Supabase CMS)
  useContentCatalogVersion();

  const category = contentRepository.getCategoryBySlug(categorySlug);
  const subcategories = contentRepository.getSubcategoriesByCategory(categorySlug);
  const articles = contentRepository.getArticlesByCategory(categorySlug);
  const otherCategories = contentRepository
    .getCategories()
    .filter((item) => item.slug !== categorySlug);

  if (!category) {
    return null;
  }

  const breadcrumbs: BreadcrumbItem[] = [
    { label: 'Home', href: '/' },
    { label: category.name },
  ];

  const isSkinHero = categorySlug === 'skin';
  const isHairHero = categorySlug === 'hair';
  const isMakeupHero = categorySlug === 'makeup';
  const primaryPopulatedSubcategory = subcategories.find(
    (sub) => sub.articleCount > 0
  );
  const subcategoryGridClasses =
    subcategories.length >= 3
      ? 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7'
      : 'grid grid-cols-1 md:grid-cols-2 gap-7';

  const handleSmoothScrollToSection = (
    event: MouseEvent<HTMLAnchorElement>,
    sectionId: string
  ) => {
    const target = document.getElementById(sectionId);
    if (target) {
      event.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  usePageSEO({
    title: category.seoTitle,
    description: category.metaDescription,
    canonicalPath: getCategoryPath(category.slug),
    ogType: 'website',
    ogImage: isSkinHero ? BRAND_ASSETS.skinHero : category.coverImage,
    keywords: [
      category.name,
      ...subcategories.map((sub) => sub.name),
      ...articles.map((article) => article.keywords.primary),
    ],
    structuredData: [
      createBreadcrumbSchema(breadcrumbs),
      {
        '@context': 'https://schema.org',
        '@type': 'CollectionPage',
        name: `${category.name} — GORGEOUS Beauty Guides`,
        description: category.metaDescription,
        url: buildAbsoluteUrl(getCategoryPath(category.slug)),
        mainEntity: {
          '@type': 'ItemList',
          itemListElement: subcategories.map((sub, index) => ({
            '@type': 'ListItem',
            position: index + 1,
            name: sub.name,
            url: buildAbsoluteUrl(getSubcategoryPath(category.slug, sub.slug)),
          })),
        },
      },
    ],
  });

  return (
    <div className="bg-[#FFFFFF]">
      {/* Category Hero Section */}
      {isSkinHero ? (
        <section aria-label="Skin Care Hero" className="bg-[#FFFFFF]">
          <h1 className="sr-only">
            Your Skin, Your Beautiful Story — GORGEOUS Skin Care Guides
          </h1>

          {/* Uploaded Skin Hero Artwork preserved as-is, trimmed cleanly below the static mockup header */}
          <div className="mx-auto max-w-[1600px] overflow-hidden bg-[#FFFFFF]">
            <div className="w-full overflow-hidden">
              <div className="-mt-[8.05%]">
                <EditorialImage
                  src={BRAND_ASSETS.skinHero}
                  alt="Your Skin, Your Beautiful Story — smiling woman with healthy, glowing skin and the quote: Your beauty shines brightest when you feel confident in your own skin."
                  fallbackLabel="Your Skin, Your Beautiful Story"
                  loading="eager"
                  fetchPriority="high"
                  width={1755}
                  height={896}
                  className="block w-full h-auto"
                />
              </div>
            </div>
          </div>

          {/* Functional Interactive Action Bar directly anchored to the Skin Hero */}
          <div className="bg-[#FFFFFF] border-t border-b border-[#292824]/10">
            <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-4 sm:py-5 flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
                <Breadcrumbs items={breadcrumbs} />
                <span
                  aria-hidden="true"
                  className="hidden sm:inline-block text-[#F08070]"
                >
                  ·
                </span>
                <p className="text-xs sm:text-sm font-semibold text-[#708050] tabular-nums">
                  {subcategories.length}{' '}
                  {subcategories.length === 1 ? 'Subcategory' : 'Subcategories'} ·{' '}
                  {articles.length}{' '}
                  {articles.length === 1 ? 'Article' : 'Articles'}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <a
                  href="#skin-subcategories"
                  className="btn-primary inline-flex min-h-[42px] items-center gap-2 rounded-lg px-4 py-2 text-sm font-semibold whitespace-nowrap"
                >
                  <span>Explore Subcategories</span>
                  <ArrowDown className="h-4 w-4" />
                </a>

                {primaryPopulatedSubcategory && (
                  <Link
                    to={getSubcategoryPath(
                      category.slug,
                      primaryPopulatedSubcategory.slug
                    )}
                    className="btn-secondary inline-flex min-h-[42px] items-center gap-2 rounded-lg px-4 py-2 text-sm font-semibold whitespace-nowrap"
                  >
                    <span>Browse {primaryPopulatedSubcategory.name}</span>
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                )}
              </div>
            </div>
          </div>
        </section>
      ) : isHairHero ? (
        <section aria-label="Gorgeous Hair Hero" className="bg-[#FFFFFF]">
          <h1 className="sr-only">
            Gorgeous Hair – Good Hair Doesn&apos;t Happen by Chance, It Happens by Choice
          </h1>

          {/* Uploaded Hair Hero Banner preserved completely unchanged with original 1755x896 proportions */}
          <div className="mx-auto max-w-[1600px] bg-[#FFFFFF]">
            <div className="relative w-full overflow-hidden">
              <EditorialImage
                src={BRAND_ASSETS.hairHero}
                alt="Gorgeous Hair – Good Hair Doesn't Happen by Chance, It Happens by Choice"
                fallbackLabel="Gorgeous Hair – Good Hair Doesn't Happen by Chance, It Happens by Choice"
                loading="eager"
                fetchPriority="high"
                width={1755}
                height={896}
                className="block w-full h-auto"
              />

              {/* Interactive button overlay aligned precisely over the banner's "Explore Hair Care Tips ->" button */}
              <a
                href="#hair-care-tips"
                onClick={(event) => handleSmoothScrollToSection(event, 'hair-care-tips')}
                aria-label="Explore Hair Care Tips"
                title="Explore Hair Care Tips"
                className="absolute left-[9.4%] top-[66.52%] h-[7.03%] w-[24.62%] rounded-full cursor-pointer transition-all duration-150 hover:bg-[#FFFFFF]/15 hover:ring-2 hover:ring-[#708050] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#708050] focus-visible:ring-offset-2"
              >
                <span className="sr-only">Explore Hair Care Tips</span>
              </a>
            </div>
          </div>

          {/* Functional Interactive Action Bar directly anchored to the Hair Hero */}
          <div className="bg-[#FFFFFF] border-t border-b border-[#292824]/10">
            <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-4 sm:py-5 flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
                <Breadcrumbs items={breadcrumbs} />
                <span
                  aria-hidden="true"
                  className="hidden sm:inline-block text-[#F08070]"
                >
                  ·
                </span>
                <p className="text-xs sm:text-sm font-semibold text-[#708050] tabular-nums">
                  {subcategories.length}{' '}
                  {subcategories.length === 1 ? 'Subcategory' : 'Subcategories'} ·{' '}
                  {articles.length}{' '}
                  {articles.length === 1 ? 'Article' : 'Articles'}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <a
                  href="#hair-care-tips"
                  onClick={(event) => handleSmoothScrollToSection(event, 'hair-care-tips')}
                  className="btn-primary inline-flex min-h-[42px] items-center gap-2 rounded-lg px-4 py-2 text-sm font-semibold whitespace-nowrap"
                >
                  <span>Explore Hair Care Tips</span>
                  <ArrowDown className="h-4 w-4" />
                </a>

                {primaryPopulatedSubcategory && (
                  <Link
                    to={getSubcategoryPath(
                      category.slug,
                      primaryPopulatedSubcategory.slug
                    )}
                    className="btn-secondary inline-flex min-h-[42px] items-center gap-2 rounded-lg px-4 py-2 text-sm font-semibold whitespace-nowrap"
                  >
                    <span>Browse {primaryPopulatedSubcategory.name}</span>
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                )}
              </div>
            </div>
          </div>
        </section>
      ) : isMakeupHero ? (
        <section aria-label="Gorgeous Makeup Hero" className="bg-[#FFFFFF]">
          <h1 className="sr-only">
            The Art of Beauty, The Expression of Style — GORGEOUS Makeup Guides
          </h1>

          {/* Uploaded Makeup Hero Banner preserved completely unchanged with original 1672x941 proportions */}
          <div className="mx-auto max-w-[1600px] bg-[#FFFFFF]">
            <div className="w-full overflow-hidden">
              <EditorialImage
                src={BRAND_ASSETS.makeupHero}
                alt="The Art of Beauty, The Expression of Style — Makeup is more than an enhancement; it is an expression of individuality and personal style. A smile is the best makeup a girl can wear."
                fallbackLabel="The Art of Beauty, The Expression of Style"
                loading="eager"
                fetchPriority="high"
                width={1672}
                height={941}
                className="block w-full h-auto"
              />
            </div>
          </div>

          {/* Functional Interactive Action Bar directly anchored below the Makeup Hero */}
          <div className="bg-[#FFFFFF] border-t border-b border-[#292824]/10">
            <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-4 sm:py-5 flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
                <Breadcrumbs items={breadcrumbs} />
                <span
                  aria-hidden="true"
                  className="hidden sm:inline-block text-[#F08070]"
                >
                  ·
                </span>
                <p className="text-xs sm:text-sm font-semibold text-[#708050] tabular-nums">
                  {subcategories.length}{' '}
                  {subcategories.length === 1 ? 'Subcategory' : 'Subcategories'} ·{' '}
                  {articles.length}{' '}
                  {articles.length === 1 ? 'Article' : 'Articles'}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <a
                  href="#makeup-subcategories"
                  onClick={(event) =>
                    handleSmoothScrollToSection(event, 'makeup-subcategories')
                  }
                  className="btn-primary inline-flex min-h-[42px] items-center gap-2 rounded-lg px-4 py-2 text-sm font-semibold whitespace-nowrap"
                >
                  <span>Explore Subcategories</span>
                  <ArrowDown className="h-4 w-4" />
                </a>

                {primaryPopulatedSubcategory && (
                  <Link
                    to={getSubcategoryPath(
                      category.slug,
                      primaryPopulatedSubcategory.slug
                    )}
                    className="btn-secondary inline-flex min-h-[42px] items-center gap-2 rounded-lg px-4 py-2 text-sm font-semibold whitespace-nowrap"
                  >
                    <span>Browse {primaryPopulatedSubcategory.name}</span>
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                )}
              </div>
            </div>
          </div>
        </section>
      ) : (
        <section className="bg-[#FFFFFF] border-b border-[#292824]/10">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-6">
            <Breadcrumbs items={breadcrumbs} />

            <div className="max-w-3xl space-y-4">
              <p className="font-sans text-xs font-bold tracking-[0.16em] uppercase text-[#F08070]">
                GORGEOUS · {category.name}
              </p>
              <h1 className="font-editorial text-4xl sm:text-5xl font-semibold text-[#708050] text-balance">
                {category.name}
              </h1>
              <div className="flex items-center gap-2" aria-hidden="true">
                <span className="h-[2px] w-10 bg-[#708050]" />
                <span className="h-[2px] w-10 bg-[#F08070]" />
              </div>
              <p className="text-base sm:text-lg leading-relaxed text-[#292824]">
                {category.editorialIntro}
              </p>
              <div className="flex flex-wrap items-center gap-2 text-xs font-bold text-[#708050] tabular-nums">
                <span>
                  {subcategories.length}{' '}
                  {subcategories.length === 1 ? 'Subcategory' : 'Subcategories'}
                </span>
                <span aria-hidden="true" className="text-[#F08070]">
                  ·
                </span>
                <span>
                  {articles.length}{' '}
                  {articles.length === 1 ? 'Article' : 'Articles'}
                </span>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Dynamic Subcategories Grid (Strictly Scoped to Selected Main Category) */}
      <section
        id={isHairHero ? 'hair-care-tips' : `${category.slug}-subcategories`}
        aria-labelledby="category-subcategories-heading"
        className="bg-[#FFFFFF] py-14 sm:py-16 border-b border-[#292824]/10 scroll-mt-20"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="space-y-2">
              <p className="font-sans text-xs font-bold tracking-[0.16em] uppercase text-[#F08070]">
                Browse Topics
              </p>
              <h2
                id="category-subcategories-heading"
                className="font-editorial text-3xl sm:text-4xl font-semibold text-[#708050]"
              >
                {category.name}{' '}
                <span className="italic text-[#F08070]">Subcategories</span>
              </h2>
            </div>
            <p className="max-w-md text-sm text-[#292824]/80">
              Select a subcategory below to explore guides focused specifically on that
              topic.
            </p>
          </div>

          {subcategories.length > 0 ? (
            <div className={subcategoryGridClasses}>
              {subcategories.map((subcategory, index) => (
                <SubcategoryCard
                  key={subcategory.id}
                  subcategory={subcategory}
                  categoryName={category.name}
                  indexNumber={index + 1}
                />
              ))}
            </div>
          ) : (
            <div className="rounded-2xl border border-[#708050]/30 bg-[#FFFFFF] p-8 text-center">
              <p className="font-editorial text-2xl font-semibold text-[#708050]">
                {category.name} subcategories are coming soon.
              </p>
            </div>
          )}
        </div>
      </section>

      {/* Latest Articles Across This Category */}
      <section
        aria-labelledby="category-articles-heading"
        className="bg-[#FFFFFF] py-14 sm:py-16 border-b border-[#292824]/10"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="space-y-1.5">
              <p className="font-sans text-xs font-bold tracking-[0.16em] uppercase text-[#F08070]">
                Published Guides
              </p>
              <h2
                id="category-articles-heading"
                className="font-editorial text-3xl sm:text-4xl font-semibold text-[#708050]"
              >
                Latest {category.name}{' '}
                <span className="italic text-[#F08070]">Articles</span>
              </h2>
            </div>

            {subcategories.length > 0 && (
              <div className="flex flex-wrap items-center gap-3 text-sm font-semibold">
                {subcategories.slice(0, 3).map((sub, idx) => (
                  <span key={sub.id} className="inline-flex items-center gap-3">
                    {idx > 0 && (
                      <span aria-hidden="true" className="text-[#F08070]">
                        ·
                      </span>
                    )}
                    <Link
                      to={getSubcategoryPath(category.slug, sub.slug)}
                      className="text-[#708050] hover:text-[#F08070] underline decoration-[#708050]/40 hover:decoration-[#F08070] underline-offset-4 transition-colors"
                    >
                      {sub.name}
                    </Link>
                  </span>
                ))}
              </div>
            )}
          </div>

          {articles.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {articles.map((article) => (
                <ArticleCard key={article.id} article={article} />
              ))}
            </div>
          ) : (
            <div className="rounded-2xl border border-[#708050]/30 bg-[#FFFFFF] p-8 text-center">
              <p className="font-editorial text-2xl font-semibold text-[#708050]">
                New {category.name} articles are coming soon.
              </p>
            </div>
          )}
        </div>
      </section>

      {/* More Beauty Categories */}
      <section
        aria-labelledby="more-categories-heading"
        className="bg-[#FFFFFF] py-14 sm:py-16"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="space-y-1.5">
            <p className="font-sans text-xs font-bold tracking-[0.16em] uppercase text-[#F08070]">
              Continue Exploring
            </p>
            <h2
              id="more-categories-heading"
              className="font-editorial text-2xl sm:text-3xl font-semibold text-[#708050]"
            >
              More Beauty{' '}
              <span className="italic text-[#F08070]">Categories</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {otherCategories.map((item) => {
              const itemSubCount = contentRepository.getSubcategoriesByCategory(
                item.slug
              ).length;
              return (
                <Link
                  key={item.slug}
                  to={getCategoryPath(item.slug)}
                  className="group flex items-center justify-between gap-6 rounded-2xl border border-[#292824]/12 bg-[#FFFFFF] p-6 shadow-[0_6px_22px_-12px_rgba(41,40,36,0.12)] transition-all duration-150 hover:border-[#F08070]"
                >
                  <div className="space-y-1.5">
                    <p className="text-xs font-bold uppercase tracking-[0.08em] text-[#708050] tabular-nums">
                      {itemSubCount}{' '}
                      {itemSubCount === 1 ? 'Subcategory' : 'Subcategories'}
                    </p>
                    <h3 className="font-editorial text-2xl font-semibold text-[#292824] transition-colors group-hover:text-[#F08070]">
                      {item.name}
                    </h3>
                    <p className="text-sm text-[#292824]/80">{item.shortIntro}</p>
                  </div>
                  <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#708050] bg-[#708050] text-[#FFFFFF] transition-colors group-hover:border-[#F08070] group-hover:bg-[#F08070]">
                    <ArrowRight className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5" />
                  </span>
                </Link>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
