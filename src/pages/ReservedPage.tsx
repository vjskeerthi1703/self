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
    <section className="bg-[#FFFFFF] py-14 sm:py-20">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 space-y-8">
        <Breadcrumbs items={breadcrumbs} />

        <div className="overflow-hidden rounded-2xl border border-[#708050]/30 bg-[#FFFFFF] shadow-[0_8px_24px_-14px_rgba(41,40,36,0.12)]">
          <div className="h-1 w-full bg-[#F08070]" aria-hidden="true" />
          <div className="p-8 sm:p-12 space-y-5">
            <p className="font-sans text-xs font-bold tracking-[0.16em] uppercase text-[#F08070]">
              GORGEOUS Information
            </p>
            <h1 className="font-editorial text-4xl sm:text-5xl font-semibold text-[#708050]">
              {page.title}
            </h1>
            <div className="flex items-center gap-2" aria-hidden="true">
              <span className="h-[2px] w-10 bg-[#708050]" />
              <span className="h-[2px] w-10 bg-[#F08070]" />
            </div>
            <p className="text-base leading-relaxed text-[#292824]">
              {page.description} Complete editorial details for this page will be published
              here once finalized.
            </p>
            <div className="pt-3">
              <Link
                to="/"
                className="btn-primary inline-flex min-h-[44px] items-center gap-2 rounded-lg px-5 py-2.5 text-sm font-semibold"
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
