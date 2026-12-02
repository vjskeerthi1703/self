import { Link } from '../lib/router';
import type { BreadcrumbItem } from '../lib/seo';

interface BreadcrumbsProps {
  items: BreadcrumbItem[];
}

export function Breadcrumbs({ items }: BreadcrumbsProps) {
  return (
    <nav aria-label="Breadcrumb" className="text-xs sm:text-sm text-[#57534E]">
      <ol className="flex flex-wrap items-center gap-y-1 gap-x-2">
        {items.map((item, index) => {
          const isLast = index === items.length - 1;
          return (
            <li key={`${item.label}-${index}`} className="inline-flex items-center gap-2">
              {index > 0 && (
                <span aria-hidden="true" className="text-[#C9A474]">
                  /
                </span>
              )}
              {isLast || !item.href ? (
                <span
                  aria-current={isLast ? 'page' : undefined}
                  className={isLast ? 'text-[#262422] font-semibold' : 'text-[#4A594E]'}
                >
                  {item.label}
                </span>
              ) : (
                <Link
                  to={item.href}
                  className="font-medium text-[#4A594E] hover:text-[#B85A56] underline-offset-4 hover:underline transition-colors"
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
