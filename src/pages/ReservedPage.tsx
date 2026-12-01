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
    <section className="bg-white py-14 sm:py-20">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 space-y-8">
        <Breadcrumbs items={breadcrumbs} />

        <div className="rounded-2xl border border-[#849087]/20 bg-[#FAF6F1] p-8 sm:p-12 space-y-5">
          <p className="font-sans text-xs font-semibold tracking-[0.16em] uppercase text-[#435046]">
            GORGEOUS Information
          </p>
          <h1 className="font-editorial text-4xl sm:text-5xl font-semibold text-[#1E1D1B]">
            {page.title}
          </h1>
          <div className="h-px w-12 bg-[#F8A29E]" aria-hidden="true" />
          <p className="text-base leading-relaxed text-[#5C5955]">
            {page.description} Complete editorial details for this page will be published
            here once finalized.
          </p>
          <div className="pt-3">
            <Link
              to="/"
              className="inline-flex min-h-[44px] items-center gap-2 text-sm font-semibold text-[#435046] hover:text-[#B85C58] transition-colors"
            >
              <ArrowLeft className="h-4 w-4" />
              <span>Return to Home</span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
