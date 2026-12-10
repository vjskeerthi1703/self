import { Link } from '../lib/router';
import type { BreadcrumbItem } from '../lib/seo';

interface BreadcrumbsProps {
  items: BreadcrumbItem[];
}

export function Breadcrumbs({ items }: BreadcrumbsProps) {
  return (
    <nav aria-label="Breadcrumb" className="text-xs sm:text-sm text-[#292824]">
      <ol className="flex flex-wrap items-center gap-y-1 gap-x-2">
        {items.map((item, index) => {
          const isLast = index === items.length - 1;
          return (
            <li key={`${item.label}-${index}`} className="inline-flex items-center gap-2">
              {index > 0 && (
                <span aria-hidden="true" className="text-[#F08070]">
                  /
                </span>
              )}
              {isLast || !item.href ? (
                <span
                  aria-current={isLast ? 'page' : undefined}
                  className={isLast ? 'text-[#292824] font-semibold' : 'text-[#708050]'}
                >
                  {item.label}
                </span>
              ) : (
                <Link
                  to={item.href}
                  className="font-medium text-[#708050] hover:text-[#F08070] underline-offset-4 hover:underline transition-colors"
                >
                  {item.label}
                </Link>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
