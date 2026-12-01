import { ArrowRight } from 'lucide-react';
import { Link } from '../lib/router';
import { getArticlePath } from '../services/contentRepository';
import type { Article } from '../types/content';
import { EditorialImage } from './EditorialImage';

interface ArticleCardProps {
  article: Article;
  variant?: 'standard' | 'featured-lead';
  accentTone?: 'sage' | 'rose';
}

const SKIN_TONE_SWATCHES = [
  '#F5DFD0',
  '#E8C3A8',
  '#D5A684',
  '#B9835C',
  '#8E5B3C',
  '#5D3A24',
];

export function ArticleCard({
  article,
  variant = 'standard',
  accentTone = 'sage',
}: ArticleCardProps) {
  const articleUrl = getArticlePath(article);
  const categoryTrail = article.subcategoryPath.join(' · ');
  const imgPosition = article.coverObjectPosition || 'object-top';
  const isLandscapeGroupPhoto = article.coverAspect === 'landscape';

  const buttonClasses =
    accentTone === 'rose'
      ? 'bg-[#F8A29E] text-[#262422] hover:bg-[#F28E89]'
      : 'bg-[#68786C] text-white hover:bg-[#556459]';

  const labelColorClass =
    accentTone === 'rose' ? 'text-[#B85A56]' : 'text-[#4A594E]';

  if (variant === 'featured-lead') {
    return (
      <article className="group grid grid-cols-1 lg:grid-cols-12 overflow-hidden rounded-2xl border border-[#849087]/25 bg-[#FFFDF9] shadow-[0_8px_28px_-14px_rgba(74,89,78,0.18)] transition-colors duration-200 hover:border-[#F8A29E]">
        <Link
          to={articleUrl}
          className="lg:col-span-5 block overflow-hidden bg-[#FAF6F1] aspect-[4/5]"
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
            <span className="text-[#B85A56]">{categoryTrail}</span>
            <span aria-hidden="true" className="text-[#D6B282]">
              ·
            </span>
            <span className="text-[#57534E] font-medium">
              {article.readTimeMinutes} min read
            </span>
          </div>

          <h3 className="font-editorial text-3xl sm:text-4xl font-semibold leading-[1.16] text-[#262422] text-balance">
            <Link
              to={articleUrl}
              className="hover:text-[#4A594E] transition-colors duration-150"
            >
              {article.title}
            </Link>
          </h3>

          <div className="h-[1.5px] w-14 hairline-gold" aria-hidden="true" />

          <p className="text-sm sm:text-base leading-relaxed text-[#57534E]">
            {article.excerpt}
          </p>

          <div className="pt-2">
            <Link
              to={articleUrl}
              className={`inline-flex min-h-[44px] items-center gap-2 rounded-lg px-5 py-2.5 text-sm font-semibold whitespace-nowrap transition-colors duration-150 ${buttonClasses}`}
            >
              <span>Read Article</span>
              <ArrowRight className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5" />
            </Link>
          </div>
        </div>
      </article>
    );
  }

  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-[#849087]/25 bg-[#FFFDF9] shadow-[0_8px_24px_-14px_rgba(74,89,78,0.16)] transition-colors duration-200 hover:border-[#F8A29E]">
      <Link
        to={articleUrl}
        className="block aspect-[4/5] w-full overflow-hidden bg-[#FAF6F1]"
        aria-label={`Read ${article.title}`}
      >
        {isLandscapeGroupPhoto ? (
          <div className="flex h-full w-full flex-col justify-center bg-gradient-to-b from-[#FAF6F1] via-[#FDF2F1] to-[#EEF2EF] px-3 py-4">
            <div className="overflow-hidden rounded-xl border border-[#D6B282]/35 bg-white shadow-sm">
              <EditorialImage
                src={article.coverImage}
                alt={article.coverImageAlt}
                fallbackLabel={article.subcategoryPath[0]}
                className="w-full h-auto object-contain transition-transform duration-500 ease-out group-hover:scale-[1.02]"
              />
            </div>
            <div
              className="mt-4 flex items-center justify-center gap-2"
              aria-hidden="true"
            >
              {SKIN_TONE_SWATCHES.map((swatch) => (
                <span
                  key={swatch}
                  className="h-3.5 w-3.5 rounded-full border border-[#849087]/35 shadow-xs"
                  style={{ backgroundColor: swatch }}
                />
              ))}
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
          <span className={labelColorClass}>{categoryTrail}</span>
          <span aria-hidden="true" className="text-[#D6B282]">
            ·
          </span>
          <span className="font-medium text-[#57534E]">
            {article.readTimeMinutes} min read
          </span>
        </div>

        <h3 className="font-editorial text-2xl font-semibold leading-snug text-[#262422] text-balance">
          <Link
            to={articleUrl}
            className="hover:text-[#4A594E] transition-colors duration-150"
          >
            {article.title}
          </Link>
        </h3>

        <p className="flex-1 text-sm leading-relaxed text-[#57534E] line-clamp-3">
          {article.excerpt}
        </p>

        <div className="pt-4 border-t border-[#849087]/15">
          <Link
            to={articleUrl}
            className={`inline-flex min-h-[42px] items-center gap-2 rounded-lg px-4 py-2 text-sm font-semibold whitespace-nowrap transition-colors duration-150 ${buttonClasses}`}
          >
            <span>Read Article</span>
            <ArrowRight className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5" />
          </Link>
        </div>
      </div>
    </article>
  );
}
