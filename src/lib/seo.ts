import { useEffect } from 'react';

export interface BreadcrumbItem {
  label: string;
  href?: string;
}

export interface PageSEOConfig {
  title: string;
  description: string;
  canonicalPath: string;
  ogType?: 'website' | 'article';
  ogImage?: string;
  keywords?: string[];
  noindex?: boolean;
  structuredData?: Record<string, unknown>[];
}

function upsertMeta(attribute: 'name' | 'property', key: string, content: string) {
  let tag = document.querySelector<HTMLMetaElement>(`meta[${attribute}="${key}"]`);
  if (!tag) {
    tag = document.createElement('meta');
    tag.setAttribute(attribute, key);
    document.head.appendChild(tag);
  }
  tag.setAttribute('content', content);
}

function upsertCanonical(href: string) {
  let link = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (!link) {
    link = document.createElement('link');
    link.setAttribute('rel', 'canonical');
    document.head.appendChild(link);
  }
  link.setAttribute('href', href);
}

export function buildAbsoluteUrl(path: string): string {
  const origin =
    typeof window !== 'undefined' && window.location.origin
      ? window.location.origin
      : 'https://gorgeousbeautycare.com';
  if (path.startsWith('http://') || path.startsWith('https://')) {
    return path;
  }
  const normalized = path.startsWith('/') ? path : `/${path}`;
  return `${origin}${normalized}`;
}

export function createBreadcrumbSchema(items: BreadcrumbItem[]): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.label,
      ...(item.href ? { item: buildAbsoluteUrl(item.href) } : {}),
    })),
  };
}

export function usePageSEO(config: PageSEOConfig) {
  useEffect(() => {
    const canonicalUrl = buildAbsoluteUrl(config.canonicalPath);
    const ogImageUrl = buildAbsoluteUrl(
      config.ogImage || '/assets/aistudio/Sage_and_Coral_Beauty_Care_Design_aa833dc6.png'
    );

    document.title = config.title;
    upsertCanonical(canonicalUrl);
    upsertMeta('name', 'description', config.description);
    upsertMeta('name', 'robots', config.noindex ? 'noindex, follow' : 'index, follow');

    if (config.keywords && config.keywords.length > 0) {
      upsertMeta('name', 'keywords', config.keywords.join(', '));
    }

    upsertMeta('property', 'og:site_name', 'GORGEOUS');
    upsertMeta('property', 'og:type', config.ogType || 'website');
    upsertMeta('property', 'og:title', config.title);
    upsertMeta('property', 'og:description', config.description);
    upsertMeta('property', 'og:url', canonicalUrl);
    upsertMeta('property', 'og:image', ogImageUrl);

    upsertMeta('name', 'twitter:card', 'summary_large_image');
    upsertMeta('name', 'twitter:title', config.title);
    upsertMeta('name', 'twitter:description', config.description);
    upsertMeta('name', 'twitter:image', ogImageUrl);

    // Clear previously injected dynamic JSON-LD nodes
    document
      .querySelectorAll('script[data-gorgeous-jsonld="true"]')
      .forEach((node) => node.remove());

    if (config.structuredData && config.structuredData.length > 0) {
      config.structuredData.forEach((schema) => {
        const script = document.createElement('script');
        script.type = 'application/ld+json';
        script.dataset.gorgeousJsonld = 'true';
        script.textContent = JSON.stringify(schema);
        document.head.appendChild(script);
      });
    }
  }, [
    config.title,
    config.description,
    config.canonicalPath,
    config.ogType,
    config.ogImage,
    config.noindex,
    // Stringify array props cleanly for dependency tracking
    JSON.stringify(config.keywords ?? []),
    JSON.stringify(config.structuredData ?? []),
  ]);
}
