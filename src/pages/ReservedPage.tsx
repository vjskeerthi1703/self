import { ArrowLeft } from 'lucide-react';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { Link } from '../lib/router';
import { createBreadcrumbSchema, usePageSEO, type BreadcrumbItem } from '../lib/seo';
import type { ReservedPageDefinition } from '../types/content';

interface ReservedPageProps {
  page: ReservedPageDefinition;
}

export function ReservedPage({ page }: ReservedPageProps) {
  const breadcrumbs: BreadcrumbItem[] = [
    { label: 'Home', href: '/' },
    { label: page.title },
  ];

  usePageSEO({
    title: `${page.title} | GORGEOUS`,
    description: page.description,
    canonicalPath: `/${page.slug}`,
    noindex: true,
    structuredData: [createBreadcrumbSchema(breadcrumbs)],
  });

  return (
    <section className="bg-[#FAF6F1] py-14 sm:py-20">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 space-y-8">
        <Breadcrumbs items={breadcrumbs} />

        <div className="overflow-hidden rounded-2xl border-2 border-[#849087] bg-[#DCE4DE] shadow-xs">
          <div className="h-1.5 w-full bg-[#F8A29E]" aria-hidden="true" />
          <div className="p-8 sm:p-12 space-y-5">
            <p className="font-sans text-xs font-bold tracking-[0.16em] uppercase text-[#B85551]">
              GORGEOUS Information
            </p>
            <h1 className="font-editorial text-4xl sm:text-5xl font-semibold text-[#4E5E52]">
              {page.title}
            </h1>
            <div className="flex items-center gap-2" aria-hidden="true">
              <span className="h-[2.5px] w-10 rounded-full bg-[#849087]" />
              <span className="h-[2.5px] w-10 rounded-full bg-[#F8A29E]" />
            </div>
            <p className="text-base leading-relaxed text-[#262422]">
              {page.description} Complete editorial details for this page will be published
              here once finalized.
            </p>
            <div className="pt-3">
              <Link
                to="/"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#6E7D72] border border-[#6E7D72] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#F8A29E] hover:text-[#262422] hover:border-[#E68A85] transition-colors"
              >
                <ArrowLeft className="h-4 w-4" />
                <span>Return to Home</span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
