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
  const isSageBanner = categorySlug === 'hair';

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
      {/* Prominent Brand-Coloured Editorial Category Header */}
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
              {category.hierarchy.join(' → ')}
            </p>
            <h1
              className={`font-editorial text-4xl sm:text-5xl font-semibold text-balance ${
                isSageBanner ? 'text-[#4E5E52]' : 'text-[#B85551]'
              }`}
            >
              {primarySectionHeading}
            </h1>
            <div className="flex items-center gap-2" aria-hidden="true">
              <span className="h-[2.5px] w-10 rounded-full bg-[#849087]" />
              <span className="h-[2.5px] w-10 rounded-full bg-[#F8A29E]" />
            </div>
            <p className="text-base sm:text-lg leading-relaxed text-[#262422]">
              {category.editorialIntro}
            </p>
            <p className="text-xs font-bold text-[#4E5E52] tabular-nums">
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
            className={`font-editorial text-2xl sm:text-3xl font-semibold ${
              isSageBanner ? 'text-[#B85551]' : 'text-[#4E5E52]'
            }`}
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
            {otherCategories.map((item, idx) => (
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
                    className={`text-xs font-bold ${
                      idx === 0 ? 'text-[#4E5E52]' : 'text-[#B85551]'
                    }`}
                  >
                    {item.hierarchy.join(' → ')}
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
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
