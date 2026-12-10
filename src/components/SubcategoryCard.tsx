import { ArrowRight } from 'lucide-react';
import { Link } from '../lib/router';
import { getSubcategoryPath } from '../services/contentRepository';
import type { SubcategoryWithMeta } from '../types/content';
import { EditorialImage } from './EditorialImage';

interface SubcategoryCardProps {
  subcategory: SubcategoryWithMeta;
  categoryName: string;
  indexNumber: number;
}

export function SubcategoryCard({
  subcategory,
  categoryName,
  indexNumber,
}: SubcategoryCardProps) {
  const href = getSubcategoryPath(subcategory.category, subcategory.slug);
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
    <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-[#292824]/12 bg-[#FFFFFF] shadow-[0_8px_24px_-16px_rgba(41,40,36,0.12)] transition-colors duration-200 hover:border-[#F08070]">
      <Link
        to={href}
        className="flex flex-1 flex-col p-6 space-y-4 focus-visible:outline-none"
      >
        <div className="flex items-center gap-4">
          {previewImage ? (
            <div className="h-14 w-14 shrink-0 overflow-hidden rounded-xl border border-[#708050]/25 bg-[#FFFFFF]">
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
              className="flex h-14 w-14 shrink-0 flex-col items-center justify-center rounded-xl border border-[#708050]/35 bg-[#FFFFFF] select-none transition-colors group-hover:border-[#F08070]"
            >
              <span className="font-editorial text-xl font-semibold leading-none text-[#708050] group-hover:text-[#F08070] transition-colors">
                {subcategory.name.charAt(0)}
              </span>
              <span className="mt-0.5 font-sans text-[10px] font-semibold tracking-[0.14em] tabular-nums text-[#292824]/70">
                {String(indexNumber).padStart(2, '0')}
              </span>
            </div>
          )}

          <div className="min-w-0 space-y-1">
            <div className="flex flex-wrap items-center gap-1.5 text-xs">
              <span className="font-semibold text-[#708050]">
                {categoryName}
              </span>
              <span aria-hidden="true" className="text-[#F08070]">
                ·
              </span>
              <span className="font-medium text-[#292824]/75 tabular-nums">
                {articleLabel}
              </span>
            </div>

            <h3 className="font-editorial text-2xl sm:text-[1.65rem] font-semibold leading-tight text-[#292824] group-hover:text-[#F08070] transition-colors">
              {subcategory.name}
            </h3>
          </div>
        </div>

        <p className="flex-1 text-sm leading-relaxed text-[#292824]/85">
          {subcategory.description}
        </p>

        <div className="pt-4 border-t border-[#292824]/10 flex items-center justify-between gap-3">
          <span
            className={`inline-flex min-h-[40px] items-center gap-2 rounded-lg px-4 py-2 text-sm font-medium whitespace-nowrap ${
              subcategory.articleCount > 0 ? 'btn-primary' : 'btn-secondary'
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
