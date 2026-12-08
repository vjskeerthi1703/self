import { ArrowRight } from 'lucide-react';
import { Link } from '../lib/router';
import { getSubcategoryPath } from '../services/contentRepository';
import type { SubcategoryWithMeta } from '../types/content';
import { EditorialImage } from './EditorialImage';

interface SubcategoryCardProps {
  subcategory: SubcategoryWithMeta;
  categoryName: string;
  accentTone?: 'sage' | 'rose';
  indexNumber: number;
}

export function SubcategoryCard({
  subcategory,
  categoryName,
  accentTone = 'sage',
  indexNumber,
}: SubcategoryCardProps) {
  const href = getSubcategoryPath(subcategory.category, subcategory.slug);
  const isRose = accentTone === 'rose';
  const previewImage =
    subcategory.coverImage || subcategory.latestArticle?.coverImage;
  const previewAlt =
    subcategory.coverImageAlt ||
    subcategory.latestArticle?.coverImageAlt ||
    `${subcategory.name} editorial guides`;
  const previewPosition =
    subcategory.coverObjectPosition ||
    subcategory.latestArticle?.coverObjectPosition ||
    'object-top';

  const articleLabel =
    subcategory.articleCount === 0
      ? 'Coming Soon'
      : `${subcategory.articleCount} ${
          subcategory.articleCount === 1 ? 'Article' : 'Articles'
        }`;

  return (
    <article
      className={`group flex h-full flex-col overflow-hidden rounded-2xl border-2 bg-[#FFFDF9] shadow-[0_8px_24px_-14px_rgba(78,94,82,0.18)] transition-colors duration-200 ${
        isRose
          ? 'border-[#F8A29E] hover:border-[#849087]'
          : 'border-[#849087] hover:border-[#F8A29E]'
      }`}
    >
      <div
        className={`h-1.5 w-full ${isRose ? 'bg-[#F8A29E]' : 'bg-[#849087]'}`}
        aria-hidden="true"
      />

      <Link
        to={href}
        className="flex flex-1 flex-col p-6 space-y-4 focus-visible:outline-none"
      >
        <div className="flex items-center gap-4">
          {previewImage ? (
            <div
              className={`h-14 w-14 shrink-0 overflow-hidden rounded-xl border-2 bg-[#FAF6F1] ${
                isRose ? 'border-[#F8A29E]/80' : 'border-[#849087]/75'
              }`}
            >
              <EditorialImage
                src={previewImage}
                alt={previewAlt}
                fallbackLabel={subcategory.name}
                width={56}
                height={56}
                className={`h-full w-full object-cover ${previewPosition} transition-transform duration-300 group-hover:scale-105`}
              />
            </div>
          ) : (
            <div
              aria-hidden="true"
              className={`flex h-14 w-14 shrink-0 flex-col items-center justify-center rounded-xl border-2 select-none ${
                isRose
                  ? 'bg-[#FADBD8] border-[#F8A29E] text-[#B85551]'
                  : 'bg-[#DCE4DE] border-[#849087] text-[#4E5E52]'
              }`}
            >
              <span className="font-editorial text-xl font-semibold leading-none">
                {subcategory.name.charAt(0)}
              </span>
              <span className="mt-0.5 font-sans text-[10px] font-bold tracking-[0.14em] tabular-nums opacity-80">
                {String(indexNumber).padStart(2, '0')}
              </span>
            </div>
          )}

          <div className="min-w-0 space-y-1">
            <div className="flex flex-wrap items-center gap-1.5 text-xs">
              <span
                className={`font-bold ${
                  isRose ? 'text-[#4E5E52]' : 'text-[#B85551]'
                }`}
              >
                {categoryName}
              </span>
              <span aria-hidden="true" className="text-[#C9A474]">
                ·
              </span>
              <span className="font-semibold text-[#524E4A] tabular-nums">
                {articleLabel}
              </span>
            </div>

            <h3
              className={`font-editorial text-2xl sm:text-[1.65rem] font-semibold leading-tight transition-colors ${
                isRose
                  ? 'text-[#B85551] group-hover:text-[#4E5E52]'
                  : 'text-[#4E5E52] group-hover:text-[#B85551]'
              }`}
            >
              {subcategory.name}
            </h3>
          </div>
        </div>

        <p className="flex-1 text-sm leading-relaxed text-[#3F3C38]">
          {subcategory.description}
        </p>

        <div className="pt-4 border-t border-[#849087]/20 flex items-center justify-between gap-3">
          <span
            className={`inline-flex min-h-[40px] items-center gap-2 rounded-lg px-4 py-2 text-sm font-semibold whitespace-nowrap transition-colors duration-150 ${
              isRose
                ? 'bg-[#F8A29E] text-[#262422] border border-[#E68A85] group-hover:bg-[#6E7D72] group-hover:text-white group-hover:border-[#6E7D72]'
                : 'bg-[#6E7D72] text-white border border-[#6E7D72] group-hover:bg-[#F8A29E] group-hover:text-[#262422] group-hover:border-[#E68A85]'
            }`}
          >
            <span>
              {subcategory.articleCount > 0 ? 'View Articles' : 'Explore Topic'}
            </span>
            <ArrowRight className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5" />
          </span>
        </div>
      </Link>
    </article>
  );
}
