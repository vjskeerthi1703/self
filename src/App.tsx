import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { useContentCatalogVersion } from './hooks/useContentCatalog';
import { Link, RouterProvider, useRouter } from './lib/router';
import { usePageSEO } from './lib/seo';
import { ArticlePage } from './pages/ArticlePage';
import { CategoryPage } from './pages/CategoryPage';
import { HomePage } from './pages/HomePage';
import { ReservedPage } from './pages/ReservedPage';
import { SubcategoryPage } from './pages/SubcategoryPage';
import { contentRepository } from './services/contentRepository';
import type { CategorySlug } from './types/content';

function NotFoundView() {
  usePageSEO({
    title: 'Page Not Found | GORGEOUS',
    description: 'The page you requested could not be found on GORGEOUS.',
    canonicalPath: '/',
    noindex: true,
  });

  return (
    <section className="bg-[#FAF6F1] py-20">
      <div className="mx-auto max-w-2xl px-4 sm:px-6 text-center space-y-5">
        <p className="font-sans text-xs font-bold tracking-[0.18em] uppercase text-[#B85551]">
          404
        </p>
        <h1 className="font-editorial text-4xl sm:text-5xl font-semibold text-[#4E5E52]">
          Page Not Found
        </h1>
        <p className="text-base text-[#524E4A]">
          The article or category you are looking for is not available. Explore our Skin,
          Hair and Makeup guides from the homepage.
        </p>
        <div className="pt-2">
          <Link
            to="/"
            className="inline-flex min-h-[44px] items-center rounded-lg bg-[#6E7D72] border border-[#6E7D72] px-6 py-2.5 text-sm font-semibold text-white hover:bg-[#F8A29E] hover:text-[#262422] hover:border-[#E68A85] transition-colors"
          >
            Back to Home
          </Link>
        </div>
      </div>
    </section>
  );
}

function RouteView() {
  useContentCatalogVersion();
  const { pathname } = useRouter();
  const segments = pathname.split('/').filter(Boolean);

  if (segments.length === 0) {
    return <HomePage />;
  }

  // Main category, dynamic subcategory, and article routes
  if (segments[0] === 'skin' || segments[0] === 'hair' || segments[0] === 'makeup') {
    const categorySlug = segments[0] as CategorySlug;

    // Main category page: /:category
    if (segments.length === 1) {
      return <CategoryPage categorySlug={categorySlug} />;
    }

    if (segments.length === 2) {
      // 1. Existing individual article route: /:category/:articleSlug
      const article = contentRepository.getArticleBySlug(categorySlug, segments[1]);
      if (article) {
        return <ArticlePage article={article} />;
      }

      // 2. Dynamic subcategory route: /:category/:subcategorySlug
      const subcategory = contentRepository.getSubcategoryBySlug(
        categorySlug,
        segments[1]
      );
      if (subcategory) {
        return (
          <SubcategoryPage
            categorySlug={categorySlug}
            subcategorySlug={subcategory.slug}
          />
        );
      }
    }

    // Optional nested route support: /:category/:subcategorySlug/:articleSlug
    if (segments.length === 3) {
      const article = contentRepository.getArticleBySlug(categorySlug, segments[2]);
      if (article) {
        return <ArticlePage article={article} />;
      }
    }
  }

  // Reserved footer informational pages
  if (segments.length === 1) {
    const reserved = contentRepository.getReservedPage(segments[0]);
    if (reserved) {
      return <ReservedPage page={reserved} />;
    }
  }

  return <NotFoundView />;
}

export default function App() {
  return (
    <RouterProvider>
      <div className="min-h-screen flex flex-col bg-[#FAF6F1] text-[#262422]">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-lg focus:bg-[#6E7D72] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
        >
          Skip to main content
        </a>
        <Header />
        <main id="main-content" className="flex-1">
          <RouteView />
        </main>
        <Footer />
      </div>
    </RouterProvider>
  );
}
