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
      {/* Editorial Category Header with Balanced Sage & Dusty-Rose Tint */}
      <section className="bg-gradient-to-r from-[#EEF2EF] via-[#FAF6F1] to-[#FDF2F1] border-b border-[#849087]/25">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-6">
          <Breadcrumbs items={breadcrumbs} />

          <div className="max-w-3xl space-y-4">
            <p className="font-sans text-xs font-semibold tracking-[0.16em] uppercase text-[#B85A56]">
              {category.hierarchy.join(' → ')}
            </p>
            <h1 className="font-editorial text-4xl sm:text-5xl font-semibold text-[#3B473F] text-balance">
              {primarySectionHeading}
            </h1>
            <div className="h-[2px] w-16 hairline-gold" aria-hidden="true" />
            <p className="text-base sm:text-lg leading-relaxed text-[#3F3C38]">
              {category.editorialIntro}
            </p>
            <p className="text-xs font-semibold text-[#4A594E] tabular-nums">
              {articles.length} {articles.length === 1 ? 'Article' : 'Articles'} in{' '}
              {primarySectionHeading}
            </p>
          </div>
        </div>
      </section>

      {/* Category Articles Grid */}
      <section
        aria-labelledby="category-articles-heading"
        className="bg-[#FFFDF9] py-14 sm:py-16"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 space-y-8">
          <h2
            id="category-articles-heading"
            className="font-editorial text-2xl sm:text-3xl font-semibold text-[#4A594E]"
          >
            {category.name} Guides
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {articles.map((article, index) => (
              <ArticleCard
                key={article.id}
                article={article}
                accentTone={index % 2 === 0 ? 'sage' : 'rose'}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Internal Links to Other Beauty Categories */}
      <section
        aria-labelledby="more-categories-heading"
        className="bg-[#EEF2EF] border-t border-[#849087]/25 py-14 sm:py-16"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="space-y-1.5">
            <p className="font-sans text-xs font-semibold tracking-[0.16em] uppercase text-[#B85A56]">
              Continue Exploring
            </p>
            <h2
              id="more-categories-heading"
              className="font-editorial text-2xl sm:text-3xl font-semibold text-[#3B473F]"
            >
              More Beauty Categories
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {otherCategories.map((item, idx) => (
              <Link
                key={item.slug}
                to={getCategoryPath(item.slug)}
                className="group flex items-center justify-between gap-6 rounded-2xl border border-[#849087]/25 bg-[#FFFDF9] p-6 shadow-xs transition-colors duration-150 hover:border-[#F8A29E]"
              >
                <div className="space-y-1.5">
                  <p
                    className={`text-xs font-semibold ${
                      idx === 0 ? 'text-[#4A594E]' : 'text-[#B85A56]'
                    }`}
                  >
                    {item.hierarchy.join(' → ')}
                  </p>
                  <h3 className="font-editorial text-2xl font-semibold text-[#262422] group-hover:text-[#4A594E] transition-colors">
                    {item.name}
                  </h3>
                  <p className="text-sm text-[#57534E]">{item.shortIntro}</p>
                </div>
                <span
                  className={`inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full transition-colors ${
                    idx === 0
                      ? 'bg-[#68786C] text-white group-hover:bg-[#556459]'
                      : 'bg-[#F8A29E] text-[#262422] group-hover:bg-[#F28E89]'
                  }`}
                >
                  <ArrowRight className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
