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
    <div className="bg-[#FFFFFF]">
      {/* Pure White Editorial Subcategory Header */}
      <section className="bg-[#FFFFFF] border-b border-[#292824]/10">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <Breadcrumbs items={breadcrumbs} />

            <Link
              to={categoryPath}
              className="inline-flex min-h-[40px] items-center gap-2 text-sm font-semibold text-[#708050] hover:text-[#F08070] transition-colors whitespace-nowrap"
            >
              <ArrowLeft className="h-4 w-4" />
              <span>Back to {category.name}</span>
            </Link>
          </div>

          <div className="max-w-3xl space-y-4">
            <p className="font-sans text-xs font-bold tracking-[0.16em] uppercase text-[#F08070]">
              {category.name} → {subcategory.name}
            </p>
            <h1 className="font-editorial text-4xl sm:text-5xl font-semibold text-[#708050] text-balance">
              {subcategory.name}
            </h1>
            <div className="flex items-center gap-2" aria-hidden="true">
              <span className="h-[2px] w-10 bg-[#708050]" />
              <span className="h-[2px] w-10 bg-[#F08070]" />
            </div>
            <p className="text-base sm:text-lg leading-relaxed text-[#292824]">
              {subcategory.description}
            </p>
            <p className="text-xs font-bold text-[#708050] tabular-nums">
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
          className="bg-[#FFFFFF] border-b border-[#292824]/10"
        >
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-4">
            <div className="flex flex-wrap items-center gap-2.5">
              <Link
                to={categoryPath}
                className="inline-flex min-h-[40px] items-center rounded-lg border border-[#708050]/40 bg-[#FFFFFF] px-3.5 py-2 text-xs sm:text-sm font-semibold text-[#292824] whitespace-nowrap transition-colors hover:border-[#F08070] hover:text-[#F08070]"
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
                        ? 'bg-[#708050] border-[#708050] text-[#FFFFFF]'
                        : 'bg-[#FFFFFF] border-[#292824]/15 text-[#292824] hover:border-[#F08070] hover:text-[#F08070]'
                    }`}
                  >
                    <span>{item.name}</span>
                    <span
                      className={`text-xs tabular-nums ${
                        isActive ? 'text-[#FFFFFF]/85' : 'text-[#708050]'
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
        className="bg-[#FFFFFF] py-14 sm:py-16"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 space-y-8">
          <h2
            id="subcategory-content-heading"
            className="font-editorial text-2xl sm:text-3xl font-semibold text-[#708050]"
          >
            {articles.length > 0 ? (
              <>
                Latest {subcategory.name}{' '}
                <span className="italic text-[#F08070]">Articles</span>
              </>
            ) : (
              <>
                {subcategory.name}{' '}
                <span className="italic text-[#F08070]">Guides</span>
              </>
            )}
          </h2>

          {articles.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {articles.map((article) => (
                <ArticleCard key={article.id} article={article} />
              ))}
            </div>
          ) : (
            <div className="mx-auto max-w-2xl overflow-hidden rounded-2xl border border-[#708050]/35 bg-[#FFFFFF] shadow-[0_8px_24px_-14px_rgba(41,40,36,0.12)]">
              <div className="h-1 w-full bg-[#F08070]" aria-hidden="true" />
              <div className="p-8 sm:p-12 text-center space-y-5">
                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl border border-[#F08070] bg-[#FFFFFF] text-[#F08070]">
                  <BookOpen className="h-6 w-6" aria-hidden="true" />
                </div>

                <div className="space-y-2.5">
                  <p className="font-sans text-xs font-bold tracking-[0.16em] uppercase text-[#708050]">
                    {category.name} · {subcategory.name}
                  </p>
                  <h3 className="font-editorial text-3xl font-semibold text-[#708050] text-balance">
                    New{' '}
                    <span className="italic text-[#F08070]">
                      {subcategory.name}
                    </span>{' '}
                    Articles Coming Soon
                  </h3>
                </div>

                <div className="flex items-center justify-center gap-2" aria-hidden="true">
                  <span className="h-[2px] w-10 bg-[#708050]" />
                  <span className="h-[2px] w-10 bg-[#F08070]" />
                </div>

                <p className="text-sm sm:text-base leading-relaxed text-[#292824]">
                  We are curating clear, practical guides for{' '}
                  <span className="font-semibold text-[#708050]">
                    {subcategory.name}
                  </span>
                  . As soon as new articles are added to this subcategory, they will appear
                  here automatically.
                </p>

                <div className="pt-3 flex flex-wrap items-center justify-center gap-4">
                  <Link
                    to={categoryPath}
                    className="btn-primary inline-flex min-h-[44px] items-center gap-2 rounded-lg px-5 py-2.5 text-sm font-semibold whitespace-nowrap"
                  >
                    <ArrowLeft className="h-4 w-4" />
                    <span>Back to {category.name}</span>
                  </Link>

                  {populatedSibling && (
                    <Link
                      to={getSubcategoryPath(category.slug, populatedSibling.slug)}
                      className="btn-secondary inline-flex min-h-[44px] items-center gap-2 rounded-lg px-5 py-2.5 text-sm font-semibold whitespace-nowrap"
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
            <div className="pt-8 border-t border-[#292824]/10 flex flex-wrap items-center justify-between gap-4">
              <Link
                to={categoryPath}
                className="btn-primary inline-flex min-h-[44px] items-center gap-2 rounded-lg px-5 py-2.5 text-sm font-semibold whitespace-nowrap"
              >
                <ArrowLeft className="h-4 w-4" />
                <span>Back to All {category.name} Subcategories</span>
              </Link>

              <Link
                to="/"
                className="btn-secondary inline-flex min-h-[44px] items-center rounded-lg px-5 py-2.5 text-sm font-semibold whitespace-nowrap"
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
