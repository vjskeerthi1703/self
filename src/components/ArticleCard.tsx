import { ArrowRight } from 'lucide-react';
import { Link } from '../lib/router';
import { getArticlePath } from '../services/contentRepository';
import type { Article } from '../types/content';
import { EditorialImage } from './EditorialImage';

interface ArticleCardProps {
  article: Article;
  variant?: 'standard' | 'featured-lead';
}

export function ArticleCard({
  article,
  variant = 'standard',
}: ArticleCardProps) {
  const articleUrl = getArticlePath(article);
  const categoryTrail = article.subcategoryPath.join(' · ');
  const imgPosition = article.coverObjectPosition || 'object-top';
  const isLandscapeGroupPhoto = article.coverAspect === 'landscape';

  if (variant === 'featured-lead') {
    return (
      <article className="group overflow-hidden rounded-2xl border border-[#292824]/12 bg-[#FFFFFF] shadow-[0_8px_28px_-16px_rgba(41,40,36,0.12)] transition-colors duration-200 hover:border-[#F08070]">
        <div className="grid grid-cols-1 lg:grid-cols-12">
          <Link
            to={articleUrl}
            className="lg:col-span-5 block overflow-hidden bg-[#FFFFFF] aspect-[4/5]"
            aria-label={`Read ${article.title}`}
          >
            <EditorialImage
              src={article.coverImage}
              alt={article.coverImageAlt}
              fallbackLabel={article.subcategoryPath[0]}
              className={`h-full w-full object-cover ${imgPosition} transition-transform duration-500 ease-out group-hover:scale-[1.02]`}
            />
          </Link>

          <div className="lg:col-span-7 flex flex-col justify-center p-7 sm:p-9 lg:p-12 space-y-5">
            <div className="flex flex-wrap items-center gap-2 text-xs font-semibold tracking-wide">
              <span className="text-[#708050]">{categoryTrail}</span>
              <span aria-hidden="true" className="text-[#F08070]">
                ·
              </span>
              <span className="text-[#292824]/75 font-medium">
                {article.readTimeMinutes} min read
              </span>
            </div>

            <h3 className="font-editorial text-3xl sm:text-4xl font-semibold leading-[1.16] text-[#292824] text-balance">
              <Link
                to={articleUrl}
                className="hover:text-[#F08070] transition-colors duration-150"
              >
                {article.title}
              </Link>
            </h3>

            <div className="h-[2px] w-12 bg-[#F08070]" aria-hidden="true" />

            <p className="text-sm sm:text-base leading-relaxed text-[#292824]">
              {article.excerpt}
            </p>

            <div className="pt-2">
              <Link
                to={articleUrl}
                className="btn-primary inline-flex min-h-[44px] items-center gap-2 rounded-lg px-5 py-2.5 text-sm font-medium whitespace-nowrap"
              >
                <span>Read Article</span>
                <ArrowRight className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5" />
              </Link>
            </div>
          </div>
        </div>
      </article>
    );
  }

  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-[#292824]/12 bg-[#FFFFFF] shadow-[0_8px_24px_-16px_rgba(41,40,36,0.12)] transition-colors duration-200 hover:border-[#F08070]">
      <Link
        to={articleUrl}
        className="block aspect-[4/5] w-full overflow-hidden bg-[#FFFFFF]"
        aria-label={`Read ${article.title}`}
      >
        {isLandscapeGroupPhoto ? (
          <div className="flex h-full w-full flex-col justify-center bg-[#FFFFFF] px-4 py-6 border-b border-[#292824]/10">
            <div className="overflow-hidden rounded-xl border border-[#708050]/20 bg-[#FFFFFF]">
              <EditorialImage
                src={article.coverImage}
                alt={article.coverImageAlt}
                fallbackLabel={article.subcategoryPath[0]}
                className="w-full h-auto object-contain transition-transform duration-500 ease-out group-hover:scale-[1.02]"
              />
            </div>
          </div>
        ) : (
          <EditorialImage
            src={article.coverImage}
            alt={article.coverImageAlt}
            fallbackLabel={article.subcategoryPath[0]}
            className={`h-full w-full object-cover ${imgPosition} transition-transform duration-500 ease-out group-hover:scale-[1.03]`}
          />
        )}
      </Link>

      <div className="flex flex-1 flex-col p-6 space-y-3.5">
        <div className="flex flex-wrap items-center gap-2 text-xs font-semibold">
          <span className="text-[#708050]">{categoryTrail}</span>
          <span aria-hidden="true" className="text-[#F08070]">
            ·
          </span>
          <span className="font-medium text-[#292824]/75">
            {article.readTimeMinutes} min read
          </span>
        </div>

        <h3 className="font-editorial text-2xl font-semibold leading-snug text-[#292824] text-balance">
          <Link
            to={articleUrl}
            className="hover:text-[#F08070] transition-colors duration-150"
          >
            {article.title}
          </Link>
        </h3>

        <p className="flex-1 text-sm leading-relaxed text-[#292824]/85 line-clamp-3">
          {article.excerpt}
        </p>

        <div className="pt-4 border-t border-[#292824]/10">
          <Link
            to={articleUrl}
            className="btn-primary inline-flex min-h-[42px] items-center gap-2 rounded-lg px-4 py-2 text-sm font-medium whitespace-nowrap"
          >
            <span>Read Article</span>
            <ArrowRight className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5" />
          </Link>
        </div>
      </div>
    </article>
  );
}
