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

  const isSageBanner = categorySlug === 'hair';
  const isSkinHero = categorySlug === 'skin';
  const primaryPopulatedSubcategory = subcategories.find(
    (sub) => sub.articleCount > 0
  );
  const subcategoryGridClasses =
    subcategories.length >= 3
      ? 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7'
      : 'grid grid-cols-1 md:grid-cols-2 gap-7';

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
    <div>
      {/* Prominent Brand-Coloured Editorial Category Hero */}
      {isSkinHero ? (
        <section aria-label="Skin Care Hero" className="bg-[#EFE6DB]">
          <h1 className="sr-only">
            Your Skin, Your Beautiful Story — GORGEOUS Skin Care Guides
          </h1>

          {/* Uploaded Skin Hero Artwork preserved as-is, trimmed cleanly below the static mockup header */}
          <div className="mx-auto max-w-[1600px] overflow-hidden">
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
          <div className="bg-[#FAF6F1] border-t-2 border-b-2 border-[#849087]/40">
            <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-4 sm:py-5 flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
                <Breadcrumbs items={breadcrumbs} />
                <span
                  aria-hidden="true"
                  className="hidden sm:inline-block text-[#C9A474]"
                >
                  ·
                </span>
                <p className="text-xs sm:text-sm font-semibold text-[#4E5E52] tabular-nums">
                  {subcategories.length}{' '}
                  {subcategories.length === 1 ? 'Subcategory' : 'Subcategories'} ·{' '}
                  {articles.length}{' '}
                  {articles.length === 1 ? 'Article' : 'Articles'}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <a
                  href="#skin-subcategories"
                  className="inline-flex min-h-[42px] items-center gap-2 rounded-lg bg-[#6E7D72] border border-[#6E7D72] px-4 py-2 text-sm font-semibold text-white whitespace-nowrap transition-colors hover:bg-[#F8A29E] hover:text-[#262422] hover:border-[#E68A85]"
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
                    className="inline-flex min-h-[42px] items-center gap-2 rounded-lg bg-[#F8A29E] border border-[#E68A85] px-4 py-2 text-sm font-semibold text-[#262422] whitespace-nowrap transition-colors hover:bg-[#6E7D72] hover:text-white hover:border-[#6E7D72]"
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
        <section
          className={
            isSageBanner
              ? 'bg-[#DCE4DE] border-b-2 border-[#849087]'
              : 'bg-[#FADBD8] border-b-2 border-[#F8A29E]'
          }
        >
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-6">
            <Breadcrumbs items={breadcrumbs} />

            <div className="max-w-3xl space-y-4">
              <p
                className={`font-sans text-xs font-bold tracking-[0.16em] uppercase ${
                  isSageBanner ? 'text-[#B85551]' : 'text-[#4E5E52]'
                }`}
              >
                GORGEOUS · {category.name}
              </p>
              <h1
                className={`font-editorial text-4xl sm:text-5xl font-semibold text-balance ${
                  isSageBanner ? 'text-[#4E5E52]' : 'text-[#B85551]'
                }`}
              >
                {category.name}
              </h1>
              <div className="flex items-center gap-2" aria-hidden="true">
                <span className="h-[2.5px] w-10 rounded-full bg-[#849087]" />
                <span className="h-[2.5px] w-10 rounded-full bg-[#F8A29E]" />
              </div>
              <p className="text-base sm:text-lg leading-relaxed text-[#262422]">
                {category.editorialIntro}
              </p>
              <div className="flex flex-wrap items-center gap-2 text-xs font-bold text-[#4E5E52] tabular-nums">
                <span>
                  {subcategories.length}{' '}
                  {subcategories.length === 1 ? 'Subcategory' : 'Subcategories'}
                </span>
                <span aria-hidden="true" className="text-[#849087]">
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
        id={`${category.slug}-subcategories`}
        aria-labelledby="category-subcategories-heading"
        className="bg-[#FAF6F1] py-14 sm:py-16 border-b-2 border-[#849087]/35 scroll-mt-20"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="space-y-2">
              <p
                className={`font-sans text-xs font-bold tracking-[0.16em] uppercase ${
                  isSageBanner ? 'text-[#4E5E52]' : 'text-[#B85551]'
                }`}
              >
                Browse Topics
              </p>
              <h2
                id="category-subcategories-heading"
                className={`font-editorial text-3xl sm:text-4xl font-semibold ${
                  isSageBanner ? 'text-[#B85551]' : 'text-[#4E5E52]'
                }`}
              >
                {category.name} Subcategories
              </h2>
            </div>
            <p className="max-w-md text-sm text-[#524E4A]">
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
                  accentTone={index % 2 === 0 ? 'sage' : 'rose'}
                  indexNumber={index + 1}
                />
              ))}
            </div>
          ) : (
            <div className="rounded-2xl border-2 border-[#849087]/50 bg-[#FAF6F1] p-8 text-center">
              <p className="font-editorial text-2xl font-semibold text-[#4E5E52]">
                {category.name} subcategories are coming soon.
              </p>
            </div>
          )}
        </div>
      </section>

      {/* Latest Articles Across This Category */}
      <section
        aria-labelledby="category-articles-heading"
        className="bg-[#FAF6F1] py-14 sm:py-16"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="space-y-1.5">
              <p
                className={`font-sans text-xs font-bold tracking-[0.16em] uppercase ${
                  isSageBanner ? 'text-[#B85551]' : 'text-[#4E5E52]'
                }`}
              >
                Published Guides
              </p>
              <h2
                id="category-articles-heading"
                className={`font-editorial text-3xl sm:text-4xl font-semibold ${
                  isSageBanner ? 'text-[#4E5E52]' : 'text-[#B85551]'
                }`}
              >
                Latest {category.name} Articles
              </h2>
            </div>

            {subcategories.length > 0 && (
              <div className="flex flex-wrap items-center gap-3 text-sm font-semibold">
                {subcategories.slice(0, 3).map((sub, idx) => (
                  <span key={sub.id} className="inline-flex items-center gap-3">
                    {idx > 0 && (
                      <span aria-hidden="true" className="text-[#849087]">
                        ·
                      </span>
                    )}
                    <Link
                      to={getSubcategoryPath(category.slug, sub.slug)}
                      className="text-[#4E5E52] hover:text-[#B85551] underline decoration-[#849087]/45 underline-offset-4 transition-colors"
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
              {articles.map((article, index) => (
                <ArticleCard
                  key={article.id}
                  article={article}
                  accentTone={index % 2 === 0 ? 'sage' : 'rose'}
                />
              ))}
            </div>
          ) : (
            <div className="rounded-2xl border-2 border-[#849087]/50 bg-[#FFFDF9] p-8 text-center">
              <p className="font-editorial text-2xl font-semibold text-[#4E5E52]">
                New {category.name} articles are coming soon.
              </p>
            </div>
          )}
        </div>
      </section>

      {/* Complementary Brand Band: More Beauty Categories */}
      <section
        aria-labelledby="more-categories-heading"
        className={`py-14 sm:py-16 border-t-2 ${
          isSageBanner
            ? 'bg-[#FADBD8] border-[#F8A29E]'
            : 'bg-[#DCE4DE] border-[#849087]'
        }`}
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="space-y-1.5">
            <p
              className={`font-sans text-xs font-bold tracking-[0.16em] uppercase ${
                isSageBanner ? 'text-[#4E5E52]' : 'text-[#B85551]'
              }`}
            >
              Continue Exploring
            </p>
            <h2
              id="more-categories-heading"
              className={`font-editorial text-2xl sm:text-3xl font-semibold ${
                isSageBanner ? 'text-[#B85551]' : 'text-[#4E5E52]'
              }`}
            >
              More Beauty Categories
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {otherCategories.map((item, idx) => {
              const itemSubCount = contentRepository.getSubcategoriesByCategory(
                item.slug
              ).length;
              return (
                <Link
                  key={item.slug}
                  to={getCategoryPath(item.slug)}
                  className={`group flex items-center justify-between gap-6 rounded-2xl border-2 bg-[#FFFDF9] p-6 shadow-xs transition-colors duration-150 ${
                    idx === 0
                      ? 'border-[#849087] hover:border-[#F8A29E]'
                      : 'border-[#F8A29E] hover:border-[#849087]'
                  }`}
                >
                  <div className="space-y-1.5">
                    <p
                      className={`text-xs font-bold tabular-nums ${
                        idx === 0 ? 'text-[#4E5E52]' : 'text-[#B85551]'
                      }`}
                    >
                      {itemSubCount}{' '}
                      {itemSubCount === 1 ? 'Subcategory' : 'Subcategories'}
                    </p>
                    <h3
                      className={`font-editorial text-2xl font-semibold transition-colors ${
                        idx === 0
                          ? 'text-[#B85551] group-hover:text-[#4E5E52]'
                          : 'text-[#4E5E52] group-hover:text-[#B85551]'
                      }`}
                    >
                      {item.name}
                    </h3>
                    <p className="text-sm text-[#3F3C38]">{item.shortIntro}</p>
                  </div>
                  <span
                    className={`inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full transition-colors ${
                      idx === 0
                        ? 'bg-[#6E7D72] text-white group-hover:bg-[#F8A29E] group-hover:text-[#262422]'
                        : 'bg-[#F8A29E] text-[#262422] group-hover:bg-[#6E7D72] group-hover:text-white'
                    }`}
                  >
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
