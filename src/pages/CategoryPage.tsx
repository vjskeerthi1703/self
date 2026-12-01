import { ArrowRight } from 'lucide-react';
import { ArticleCard } from '../components/ArticleCard';
import { Breadcrumbs } from '../components/Breadcrumbs';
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
} from '../services/contentRepository';
import type { CategorySlug } from '../types/content';

interface CategoryPageProps {
  categorySlug: CategorySlug;
}

export function CategoryPage({ categorySlug }: CategoryPageProps) {
  const category = contentRepository.getCategoryBySlug(categorySlug);
  const articles = contentRepository.getArticlesByCategory(categorySlug);
  const otherCategories = contentRepository
    .getCategories()
    .filter((item) => item.slug !== categorySlug);

  if (!category) {
    return null;
  }

  const breadcrumbs: BreadcrumbItem[] = [
    { label: 'Home', href: '/' },
    ...category.hierarchy.map((segment, index) => ({
      label: segment,
      href: index === 0 ? getCategoryPath(category.slug) : undefined,
    })),
  ];

  const primarySectionHeading = category.hierarchy[category.hierarchy.length - 1];

  usePageSEO({
    title: category.seoTitle,
    description: category.metaDescription,
    canonicalPath: getCategoryPath(category.slug),
    ogType: 'website',
    ogImage: category.coverImage,
    keywords: [
      category.name,
      ...category.hierarchy,
      ...articles.map((article) => article.keywords.primary),
    ],
    structuredData: [
      createBreadcrumbSchema(breadcrumbs),
      {
        '@context': 'https://schema.org',
        '@type': 'CollectionPage',
        name: `${category.name} — ${primarySectionHeading}`,
        description: category.metaDescription,
        url: buildAbsoluteUrl(getCategoryPath(category.slug)),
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
      {/* Editorial Category Header */}
      <section className="bg-[#FAF6F1] border-b border-[#849087]/15">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-6">
          <Breadcrumbs items={breadcrumbs} />

          <div className="max-w-3xl space-y-4">
            <p className="font-sans text-xs font-semibold tracking-[0.16em] uppercase text-[#435046]">
              {category.hierarchy.join(' → ')}
            </p>
            <h1 className="font-editorial text-4xl sm:text-5xl font-semibold text-[#1E1D1B] text-balance">
              {primarySectionHeading}
            </h1>
            <p className="text-base sm:text-lg leading-relaxed text-[#5C5955]">
              {category.editorialIntro}
            </p>
            <p className="text-xs font-medium text-[#5C5955] tabular-nums">
              {articles.length} {articles.length === 1 ? 'Article' : 'Articles'} in{' '}
              {primarySectionHeading}
            </p>
          </div>
        </div>
      </section>

      {/* Category Articles Grid */}
      <section
        aria-labelledby="category-articles-heading"
        className="bg-white py-14 sm:py-16"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 space-y-8">
          <h2
            id="category-articles-heading"
            className="font-editorial text-2xl sm:text-3xl font-semibold text-[#1E1D1B]"
          >
            {category.name} Guides
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {articles.map((article) => (
              <ArticleCard key={article.id} article={article} />
            ))}
          </div>
        </div>
      </section>

      {/* Internal Links to Other Beauty Categories */}
      <section
        aria-labelledby="more-categories-heading"
        className="bg-[#FAF6F1]/50 border-t border-[#849087]/15 py-14 sm:py-16"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="space-y-1.5">
            <p className="font-sans text-xs font-semibold tracking-[0.16em] uppercase text-[#435046]">
              Continue Exploring
            </p>
            <h2
              id="more-categories-heading"
              className="font-editorial text-2xl sm:text-3xl font-semibold text-[#1E1D1B]"
            >
              More Beauty Categories
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {otherCategories.map((item) => (
              <Link
                key={item.slug}
                to={getCategoryPath(item.slug)}
                className="group flex items-center justify-between gap-6 rounded-2xl border border-[#849087]/20 bg-white p-6 transition-colors duration-150 hover:border-[#F8A29E]/70"
              >
                <div className="space-y-1.5">
                  <p className="text-xs font-medium text-[#435046]">
                    {item.hierarchy.join(' → ')}
                  </p>
                  <h3 className="font-editorial text-2xl font-semibold text-[#1E1D1B] group-hover:text-[#435046] transition-colors">
                    {item.name}
                  </h3>
                  <p className="text-sm text-[#5C5955]">{item.shortIntro}</p>
                </div>
                <ArrowRight className="h-5 w-5 shrink-0 text-[#435046] transition-transform duration-150 group-hover:translate-x-1" />
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
