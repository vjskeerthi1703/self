import { ArrowLeft } from 'lucide-react';
import { ArticleCard } from '../components/ArticleCard';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { EditorialImage } from '../components/EditorialImage';
import { SectionTopicMedia } from '../components/SectionTopicMedia';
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
  getArticlePath,
  getCategoryPath,
  getSubcategoryPath,
} from '../services/contentRepository';
import type { Article } from '../types/content';

interface ArticlePageProps {
  article: Article;
}

export function ArticlePage({ article }: ArticlePageProps) {
  useContentCatalogVersion();

  const category = contentRepository.getCategoryBySlug(article.category);
  const subcategory = contentRepository.getSubcategoryBySlug(
    article.category,
    article.subcategory
  );
  const relatedArticles = contentRepository.getRelatedArticles(article, 3);
  const articlePath = getArticlePath(article);
  const categoryPath = getCategoryPath(article.category);
  const subcategoryPath = subcategory
    ? getSubcategoryPath(article.category, subcategory.slug)
    : categoryPath;

  const breadcrumbs: BreadcrumbItem[] = [
    { label: 'Home', href: '/' },
    { label: category?.name ?? article.subcategoryPath[0], href: categoryPath },
    ...(subcategory
      ? [{ label: subcategory.name, href: subcategoryPath }]
      : article.subcategoryPath.slice(1).map((segment) => ({
          label: segment,
          href: categoryPath,
        }))),
    { label: article.title },
  ];

  const allKeywords = [
    article.keywords.primary,
    article.keywords.secondary,
    ...article.keywords.related,
  ];

  usePageSEO({
    title: article.seoTitle,
    description: article.metaDescription,
    canonicalPath: articlePath,
    ogType: 'article',
    ogImage: article.coverImage,
    keywords: allKeywords,
    structuredData: [
      createBreadcrumbSchema(breadcrumbs),
      {
        '@context': 'https://schema.org',
        '@type': 'Article',
        headline: article.title,
        description: article.metaDescription,
        image: [buildAbsoluteUrl(article.coverImage)],
        datePublished: article.publishedAt,
        dateModified: article.publishedAt,
        articleSection: article.subcategoryPath.join(' / '),
        keywords: allKeywords.join(', '),
        author: {
          '@type': 'Organization',
          name: 'GORGEOUS',
          url: buildAbsoluteUrl('/'),
        },
        publisher: {
          '@type': 'Organization',
          name: 'GORGEOUS',
          logo: {
            '@type': 'ImageObject',
            url: buildAbsoluteUrl(BRAND_ASSETS.logo),
          },
        },
        mainEntityOfPage: {
          '@type': 'WebPage',
          '@id': buildAbsoluteUrl(articlePath),
        },
      },
    ],
  });

  const isLandscapeCover = article.coverAspect === 'landscape';
  const isRoseHeader = article.category === 'hair';

  return (
    <article className="bg-[#FAF6F1]">
      {/* Prominent Brand-Coloured Article Header */}
      <header
        className={
          isRoseHeader
            ? 'bg-[#FADBD8] border-b-2 border-[#F8A29E]'
            : 'bg-[#DCE4DE] border-b-2 border-[#849087]'
        }
      >
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-10 sm:py-14 space-y-6">
          <Breadcrumbs items={breadcrumbs} />

          <div className="space-y-4">
            <div className="flex flex-wrap items-center gap-2 text-xs sm:text-sm font-bold">
              <span className={isRoseHeader ? 'text-[#4E5E52]' : 'text-[#B85551]'}>
                {article.subcategoryPath.join(' → ')}
              </span>
              <span aria-hidden="true" className="text-[#849087]">
                ·
              </span>
              <span className="font-semibold text-[#4E5E52]">
                {article.readTimeMinutes} min read
              </span>
            </div>

            <h1 className="font-editorial text-3xl sm:text-4xl lg:text-[2.9rem] font-semibold leading-[1.15] text-[#262422] text-balance">
              {article.title}
            </h1>

            <div className="flex items-center gap-2" aria-hidden="true">
              <span className="h-[2.5px] w-10 rounded-full bg-[#849087]" />
              <span className="h-[2.5px] w-10 rounded-full bg-[#F8A29E]" />
            </div>
          </div>
        </div>
      </header>

      {/* Main Article Body */}
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
        {/* Relevant Cover Image (Uncropped 16:9 for 6-women skin tones, clean 4:5 portrait for portrait covers) */}
        <figure className="mb-10 sm:mb-12">
          <div
            className={`overflow-hidden rounded-2xl border-2 border-[#849087]/55 bg-[#FAF6F1] shadow-[0_10px_28px_-16px_rgba(78,94,82,0.24)] ${
              isLandscapeCover
                ? 'aspect-[16/9] w-full'
                : 'aspect-[4/5] w-full max-w-md mx-auto'
            }`}
          >
            <EditorialImage
              src={article.coverImage}
              alt={article.coverImageAlt}
              fallbackLabel={article.title}
              loading="eager"
              fetchPriority="high"
              className={`h-full w-full ${
                isLandscapeCover
                  ? 'object-contain bg-[#FAF6F1]'
                  : `object-cover ${article.coverObjectPosition || 'object-top'}`
              }`}
            />
          </div>
          <figcaption className="mt-3 text-center font-editorial text-sm italic text-[#524E4A]">
            {article.coverImageAlt}
          </figcaption>
        </figure>

        {/* Introduction */}
        <section
          aria-label="Introduction"
          className="mx-auto max-w-3xl space-y-4 pb-10 border-b-2 border-[#F8A29E]/55"
        >
          {article.introHeading && (
            <h2 className="font-editorial text-2xl sm:text-3xl font-semibold text-[#B85551]">
              {article.introHeading}
            </h2>
          )}
          {article.introParagraphs.map((paragraph, index) => (
            <p
              key={index}
              className="text-base sm:text-[1.0625rem] leading-[1.82] text-[#262422]"
            >
              {paragraph}
            </p>
          ))}
        </section>

        {/* Article Sections: Two-Column Layout (90x90 square topic image LEFT, Alternating Sage/Rose Heading + Dark Readable Copy RIGHT) */}
        <div className="mx-auto max-w-3xl divide-y divide-[#849087]/25">
          {article.sections.map((section, index) => {
            const isRoseHeading = index % 2 === 1;
            return (
              <section
                key={section.id}
                id={section.id}
                aria-labelledby={`heading-${section.id}`}
                className="py-8 sm:py-10 flex flex-col sm:flex-row sm:items-start gap-5 sm:gap-7"
              >
                {/* LEFT column: fixed 90x90 square rounded topic thumbnail */}
                <div className="shrink-0 sm:pt-1">
                  <SectionTopicMedia section={section} stepNumber={index + 1} />
                </div>

                {/* RIGHT column: matching heading, paragraphs, and lists */}
                <div className="min-w-0 flex-1 space-y-3.5">
                  <h2
                    id={`heading-${section.id}`}
                    className={`font-editorial text-2xl sm:text-[1.78rem] font-semibold leading-snug ${
                      isRoseHeading ? 'text-[#B85551]' : 'text-[#4E5E52]'
                    }`}
                  >
                    {section.heading}
                  </h2>

                  {section.paragraphs.map((paragraph, pIdx) => (
                    <p
                      key={pIdx}
                      className="text-[0.98rem] sm:text-base leading-[1.82] text-[#262422]"
                    >
                      {paragraph}
                    </p>
                  ))}

                  {section.listItems &&
                    section.listItems.length > 0 &&
                    (section.listType === 'ordered' ? (
                      <ol className="list-decimal pl-5 space-y-2 pt-1 text-[0.98rem] sm:text-base leading-[1.78] text-[#262422]">
                        {section.listItems.map((item, itemIdx) => (
                          <li key={itemIdx} className="pl-1">
                            <strong className="font-semibold text-[#4E5E52]">
                              {item.term}
                            </strong>{' '}
                            {item.description}
                          </li>
                        ))}
                      </ol>
                    ) : (
                      <ul className="list-disc pl-5 space-y-2 pt-1 text-[0.98rem] sm:text-base leading-[1.78] text-[#262422]">
                        {section.listItems.map((item, itemIdx) => (
                          <li key={itemIdx} className="pl-1">
                            <strong className="font-semibold text-[#B85551]">
                              {item.term}
                            </strong>{' '}
                            {item.description}
                          </li>
                        ))}
                      </ul>
                    ))}

                  {section.closingParagraphs &&
                    section.closingParagraphs.map((paragraph, cIdx) => (
                      <p
                        key={cIdx}
                        className="pt-1 text-[0.98rem] sm:text-base leading-[1.82] text-[#262422]"
                      >
                        {paragraph}
                      </p>
                    ))}
                </div>
              </section>
            );
          })}
        </div>

        {/* Conclusion / Final Thoughts — Prominent Sage Green Panel with Dusty Rose Top Bar */}
        <section
          aria-labelledby="article-conclusion-heading"
          className="mx-auto max-w-3xl mt-4 overflow-hidden rounded-2xl border-2 border-[#849087] bg-[#DCE4DE]"
        >
          <div className="h-1.5 w-full bg-[#F8A29E]" aria-hidden="true" />
          <div className="p-6 sm:p-8 space-y-3.5">
            <h2
              id="article-conclusion-heading"
              className="font-editorial text-2xl sm:text-3xl font-semibold text-[#4E5E52]"
            >
              {article.conclusionHeading}
            </h2>
            {article.conclusionParagraphs.map((paragraph, index) => (
              <p
                key={index}
                className="text-base leading-[1.82] text-[#262422]"
              >
                {paragraph}
              </p>
            ))}
          </div>
        </section>

        {/* Primary Sage Green + Secondary Dusty Rose Navigation Buttons */}
        <div className="mx-auto max-w-3xl mt-10 pt-6 border-t-2 border-[#F8A29E]/50 flex flex-wrap items-center justify-between gap-4">
          <Link
            to={subcategoryPath}
            className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#6E7D72] border border-[#6E7D72] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#F8A29E] hover:text-[#262422] hover:border-[#E68A85] transition-colors"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>
              Back to {subcategory?.name ?? category?.name ?? 'Category'}
            </span>
          </Link>

          <Link
            to={categoryPath}
            className="inline-flex min-h-[44px] items-center rounded-lg bg-[#F8A29E] border border-[#E68A85] px-5 py-2.5 text-sm font-semibold text-[#262422] hover:bg-[#6E7D72] hover:text-white hover:border-[#6E7D72] transition-colors"
          >
            All {category?.name ?? 'Beauty'} Subcategories
          </Link>
        </div>
      </div>

      {/* Internal Links: Related Articles — Prominent Dusty Rose Band */}
      {relatedArticles.length > 0 && (
        <section
          aria-labelledby="related-articles-heading"
          className="bg-[#FADBD8] border-t-2 border-[#F8A29E] py-14 sm:py-16"
        >
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 space-y-8">
            <div className="space-y-1.5">
              <p className="font-sans text-xs font-bold tracking-[0.16em] uppercase text-[#B85551]">
                Keep Reading
              </p>
              <h2
                id="related-articles-heading"
                className="font-editorial text-2xl sm:text-3xl font-semibold text-[#4E5E52]"
              >
                Related Beauty Guides
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
              {relatedArticles.map((related, index) => (
                <ArticleCard
                  key={related.id}
                  article={related}
                  accentTone={index % 2 === 0 ? 'sage' : 'rose'}
                />
              ))}
            </div>
          </div>
        </section>
      )}
    </article>
  );
}
