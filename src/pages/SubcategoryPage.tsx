import { ArrowLeft, ArrowRight, BookOpen } from 'lucide-react';
import { ArticleCard } from '../components/ArticleCard';
import { Breadcrumbs } from '../components/Breadcrumbs';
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
  getArticlePath,
  getCategoryPath,
  getSubcategoryPath,
} from '../services/contentRepository';
import type { CategorySlug } from '../types/content';

interface SubcategoryPageProps {
  categorySlug: CategorySlug;
  subcategorySlug: string;
}

export function SubcategoryPage({
  categorySlug,
  subcategorySlug,
}: SubcategoryPageProps) {
  // Subscribe to dynamic catalog updates (local or Supabase CMS)
  useContentCatalogVersion();

  const category = contentRepository.getCategoryBySlug(categorySlug);
  const subcategory = contentRepository.getSubcategoryBySlug(
    categorySlug,
    subcategorySlug
  );
  const siblingSubcategories =
    contentRepository.getSubcategoriesByCategory(categorySlug);
  const articles = subcategory
    ? contentRepository.getArticlesBySubcategory(categorySlug, subcategory.slug)
    : [];

  if (!category || !subcategory) {
    return null;
  }

  const categoryPath = getCategoryPath(category.slug);
  const subcategoryPath = getSubcategoryPath(category.slug, subcategory.slug);
  const isSageBanner = categorySlug === 'hair';

  const breadcrumbs: BreadcrumbItem[] = [
    { label: 'Home', href: '/' },
    { label: category.name, href: categoryPath },
    { label: subcategory.name },
  ];

  // Dynamic fallback subcategory in the same main category that already has articles
  const populatedSibling = siblingSubcategories.find(
    (item) => item.slug !== subcategory.slug && item.articleCount > 0
  );

  usePageSEO({
    title:
      subcategory.seoTitle ||
      `${subcategory.name} — ${category.name} Guides | GORGEOUS`,
    description: subcategory.metaDescription || subcategory.description,
    canonicalPath: subcategoryPath,
    ogType: 'website',
    ogImage:
      subcategory.coverImage ||
      articles[0]?.coverImage ||
      category.coverImage,
    keywords: [
      category.name,
      subcategory.name,
      ...articles.map((article) => article.keywords.primary),
    ],
    structuredData: [
      createBreadcrumbSchema(breadcrumbs),
      {
        '@context': 'https://schema.org',
        '@type': 'CollectionPage',
        name: `${subcategory.name} — ${category.name}`,
        description: subcategory.metaDescription || subcategory.description,
        url: buildAbsoluteUrl(subcategoryPath),
        mainEntity: {
          '@type': 'ItemList',
          itemListElement: articles.map((article, index) => ({
            '@type': 'ListItem',
            position: index + 1,
            name: article.title,
            url: buildAbsoluteUrl(getArticlePath(article)),
          })),
        },
      },
    ],
  });

  return (
    <div>
      {/* Prominent Brand-Coloured Subcategory Header */}
      <section
        className={
          isSageBanner
            ? 'bg-[#DCE4DE] border-b-2 border-[#849087]'
            : 'bg-[#FADBD8] border-b-2 border-[#F8A29E]'
        }
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <Breadcrumbs items={breadcrumbs} />

            <Link
              to={categoryPath}
              className="inline-flex min-h-[40px] items-center gap-2 text-sm font-semibold text-[#4E5E52] hover:text-[#B85551] transition-colors whitespace-nowrap"
            >
              <ArrowLeft className="h-4 w-4" />
              <span>Back to {category.name}</span>
            </Link>
          </div>

          <div className="max-w-3xl space-y-4">
            <p
              className={`font-sans text-xs font-bold tracking-[0.16em] uppercase ${
                isSageBanner ? 'text-[#B85551]' : 'text-[#4E5E52]'
              }`}
            >
              {category.name} → {subcategory.name}
            </p>
            <h1
              className={`font-editorial text-4xl sm:text-5xl font-semibold text-balance ${
                isSageBanner ? 'text-[#4E5E52]' : 'text-[#B85551]'
              }`}
            >
              {subcategory.name}
            </h1>
            <div className="flex items-center gap-2" aria-hidden="true">
              <span className="h-[2.5px] w-10 rounded-full bg-[#849087]" />
              <span className="h-[2.5px] w-10 rounded-full bg-[#F8A29E]" />
            </div>
            <p className="text-base sm:text-lg leading-relaxed text-[#262422]">
              {subcategory.description}
            </p>
            <p className="text-xs font-bold text-[#4E5E52] tabular-nums">
              {articles.length === 0
                ? 'No published articles yet'
                : `${articles.length} ${
                    articles.length === 1 ? 'Article' : 'Articles'
                  } in ${subcategory.name}`}
            </p>
          </div>
        </div>
      </section>

      {/* Dynamic Sibling Subcategory Switcher (scoped strictly to this main category) */}
      {siblingSubcategories.length > 1 && (
        <nav
          aria-label={`${category.name} subcategories`}
          className="bg-[#F3EBE1] border-b border-[#849087]/25"
        >
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-4">
            <div className="flex flex-wrap items-center gap-2.5">
              <Link
                to={categoryPath}
                className="inline-flex min-h-[40px] items-center rounded-lg border border-[#849087]/40 bg-white px-3.5 py-2 text-xs sm:text-sm font-semibold text-[#4E5E52] whitespace-nowrap transition-colors hover:bg-[#F8A29E]/25 hover:text-[#B85551] hover:border-[#F8A29E]"
              >
                All {category.name}
              </Link>

              {siblingSubcategories.map((item) => {
                const isActive = item.slug === subcategory.slug;
                return (
                  <Link
                    key={item.id}
                    to={getSubcategoryPath(category.slug, item.slug)}
                    aria-current={isActive ? 'page' : undefined}
                    className={`inline-flex min-h-[40px] items-center gap-2 rounded-lg border px-3.5 py-2 text-xs sm:text-sm font-semibold whitespace-nowrap transition-colors ${
                      isActive
                        ? 'bg-[#6E7D72] border-[#6E7D72] text-white'
                        : 'bg-white border-[#849087]/35 text-[#4E5E52] hover:bg-[#F8A29E]/25 hover:text-[#B85551] hover:border-[#F8A29E]'
                    }`}
                  >
                    <span>{item.name}</span>
                    <span
                      className={`text-xs tabular-nums ${
                        isActive ? 'text-[#FFD5D2]' : 'text-[#524E4A]'
                      }`}
                    >
                      ({item.articleCount})
                    </span>
                  </Link>
                );
              })}
            </div>
          </div>
        </nav>
      )}

      {/* Subcategory Articles OR Professional Editorial Empty State */}
      <section
        aria-labelledby="subcategory-content-heading"
        className="bg-[#FAF6F1] py-14 sm:py-16"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 space-y-8">
          <h2
            id="subcategory-content-heading"
            className={`font-editorial text-2xl sm:text-3xl font-semibold ${
              isSageBanner ? 'text-[#B85551]' : 'text-[#4E5E52]'
            }`}
          >
            {articles.length > 0
              ? `Latest ${subcategory.name} Articles`
              : `${subcategory.name} Guides`}
          </h2>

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
            <div className="mx-auto max-w-2xl overflow-hidden rounded-2xl border-2 border-[#849087] bg-[#FAF6F1] shadow-[0_10px_28px_-16px_rgba(78,94,82,0.18)]">
              <div className="h-1.5 w-full brand-ribbon-bar" aria-hidden="true" />
              <div className="p-8 sm:p-12 text-center space-y-5">
                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl border-2 border-[#F8A29E] bg-[#FADBD8] text-[#B85551]">
                  <BookOpen className="h-6 w-6" aria-hidden="true" />
                </div>

                <div className="space-y-2.5">
                  <p className="font-sans text-xs font-bold tracking-[0.16em] uppercase text-[#4E5E52]">
                    {category.name} · {subcategory.name}
                  </p>
                  <h3 className="font-editorial text-3xl font-semibold text-[#B85551] text-balance">
                    New {subcategory.name} Articles Coming Soon
                  </h3>
                </div>

                <div className="flex items-center justify-center gap-2" aria-hidden="true">
                  <span className="h-[2.5px] w-10 rounded-full bg-[#849087]" />
                  <span className="h-[2.5px] w-10 rounded-full bg-[#F8A29E]" />
                </div>

                <p className="text-sm sm:text-base leading-relaxed text-[#3F3C38]">
                  We are curating clear, practical guides for{' '}
                  <span className="font-semibold text-[#262422]">
                    {subcategory.name}
                  </span>
                  . As soon as new articles are added to this subcategory, they will appear
                  here automatically.
                </p>

                <div className="pt-3 flex flex-wrap items-center justify-center gap-4">
                  <Link
                    to={categoryPath}
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#6E7D72] border border-[#6E7D72] px-5 py-2.5 text-sm font-semibold text-white whitespace-nowrap transition-colors hover:bg-[#F8A29E] hover:text-[#262422] hover:border-[#E68A85]"
                  >
                    <ArrowLeft className="h-4 w-4" />
                    <span>Back to {category.name}</span>
                  </Link>

                  {populatedSibling && (
                    <Link
                      to={getSubcategoryPath(category.slug, populatedSibling.slug)}
                      className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#F8A29E] border border-[#E68A85] px-5 py-2.5 text-sm font-semibold text-[#262422] whitespace-nowrap transition-colors hover:bg-[#6E7D72] hover:text-white hover:border-[#6E7D72]"
                    >
                      <span>Explore {populatedSibling.name}</span>
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                  )}
                </div>
              </div>
            </div>
          )}

          {/* Clear Return Action at Bottom of Subcategory Page */}
          {articles.length > 0 && (
            <div className="pt-8 border-t-2 border-[#F8A29E]/45 flex flex-wrap items-center justify-between gap-4">
              <Link
                to={categoryPath}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#6E7D72] border border-[#6E7D72] px-5 py-2.5 text-sm font-semibold text-white whitespace-nowrap transition-colors hover:bg-[#F8A29E] hover:text-[#262422] hover:border-[#E68A85]"
              >
                <ArrowLeft className="h-4 w-4" />
                <span>Back to All {category.name} Subcategories</span>
              </Link>

              <Link
                to="/"
                className="inline-flex min-h-[44px] items-center rounded-lg bg-[#F8A29E] border border-[#E68A85] px-5 py-2.5 text-sm font-semibold text-[#262422] whitespace-nowrap transition-colors hover:bg-[#6E7D72] hover:text-white hover:border-[#6E7D72]"
              >
                Return to Home
              </Link>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
