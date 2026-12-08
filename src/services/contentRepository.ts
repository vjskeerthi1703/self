import { ARTICLES } from '../data/articles';
import { CATEGORIES, RESERVED_PAGES } from '../data/categories';
import { SUBCATEGORIES } from '../data/subcategories';
import type {
  Article,
  CategoryDefinition,
  CategorySlug,
  ReservedPageDefinition,
  SubcategoryDefinition,
  SubcategoryWithMeta,
} from '../types/content';

export type CatalogListener = () => void;

const VALID_CATEGORIES: ReadonlySet<string> = new Set<CategorySlug>([
  'skin',
  'hair',
  'makeup',
]);

/**
 * Legacy URL alias map so older bookmarks still resolve cleanly to canonical subcategories.
 */
const LEGACY_SUBCATEGORY_ALIASES: Record<CategorySlug, Record<string, string>> = {
  skin: {
    'skin-types-and-care': 'skincare',
  },
  hair: {
    'hair-care': 'scalp-care',
  },
  makeup: {},
};

export function normalizeSlug(value: string): string {
  return value
    .trim()
    .toLowerCase()
    .replace(/&/g, 'and')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

export function formatSlugAsTitle(slug: string): string {
  return slug
    .split('-')
    .filter(Boolean)
    .map((word) =>
      word === 'and' ? '&' : word.charAt(0).toUpperCase() + word.slice(1)
    )
    .join(' ');
}

function isValidCategorySlug(value: string): value is CategorySlug {
  return VALID_CATEGORIES.has(value);
}

function sortArticlesLatestFirst(items: Article[]): Article[] {
  return [...items].sort((a, b) => {
    const dateDiff =
      new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime();
    if (!Number.isNaN(dateDiff) && dateDiff !== 0) {
      return dateDiff;
    }
    return a.latestOrder - b.latestOrder;
  });
}

function resolveCanonicalSubcategorySlug(
  category: CategorySlug,
  rawSlug: string
): string {
  const normalized = normalizeSlug(rawSlug);
  return LEGACY_SUBCATEGORY_ALIASES[category][normalized] ?? normalized;
}

/**
 * Reusable, data-driven content repository powering Skin, Hair, and Makeup.
 *
 * - Reads dynamically from the normalized subcategory & article stores.
 * - Automatically discovers any new subcategory added to `src/data/subcategories.ts`,
 *   referenced by a newly uploaded article, or inserted into Supabase (`subcategories` / `articles`
 *   tables) once `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` are configured.
 * - Strictly isolates subcategories per main category and deduplicates by `(category, slug)`.
 */
export interface ContentRepository {
  getCategories(): CategoryDefinition[];
  getCategoryBySlug(slug: string): CategoryDefinition | undefined;
  getSubcategoriesByCategory(category: CategorySlug): SubcategoryWithMeta[];
  getSubcategoryBySlug(
    category: CategorySlug,
    slug: string
  ): SubcategoryWithMeta | undefined;
  getAllArticles(): Article[];
  getArticlesByCategory(category: CategorySlug): Article[];
  getArticlesBySubcategory(
    category: CategorySlug,
    subcategorySlug: string
  ): Article[];
  getArticleBySlug(category: string, slug: string): Article | undefined;
  getFeaturedArticles(): Article[];
  getLatestArticles(limit?: number): Article[];
  getRelatedArticles(article: Article, limit?: number): Article[];
  getReservedPage(slug: string): ReservedPageDefinition | undefined;
  subscribe(listener: CatalogListener): () => void;
  getSnapshotVersion(): number;
  syncFromRemoteCMS(): Promise<void>;
}

interface RemoteSubcategoryRow {
  id?: string;
  slug?: string;
  name?: string;
  category?: string;
  category_slug?: string;
  description?: string;
  cover_image?: string;
  coverImage?: string;
  cover_image_alt?: string;
  coverImageAlt?: string;
  cover_object_position?: string;
  coverObjectPosition?: string;
  seo_title?: string;
  seoTitle?: string;
  meta_description?: string;
  metaDescription?: string;
  display_order?: number;
  displayOrder?: number;
}

interface RemoteArticleRow {
  id?: string;
  slug?: string;
  category?: string;
  category_slug?: string;
  subcategory?: string;
  subcategory_slug?: string;
  subcategory_path?: string[];
  subcategoryPath?: string[];
  title?: string;
  excerpt?: string;
  cover_image?: string;
  coverImage?: string;
  cover_image_alt?: string;
  coverImageAlt?: string;
  cover_object_position?: string;
  coverObjectPosition?: string;
  cover_aspect?: 'portrait' | 'landscape';
  coverAspect?: 'portrait' | 'landscape';
  intro_heading?: string;
  introHeading?: string;
  intro_paragraphs?: string[];
  introParagraphs?: string[];
  sections?: Article['sections'];
  conclusion_heading?: string;
  conclusionHeading?: string;
  conclusion_paragraphs?: string[];
  conclusionParagraphs?: string[];
  seo_title?: string;
  seoTitle?: string;
  meta_description?: string;
  metaDescription?: string;
  keywords?: Article['keywords'];
  read_time_minutes?: number;
  readTimeMinutes?: number;
  published_at?: string;
  publishedAt?: string;
  featured?: boolean;
  latest_order?: number;
  latestOrder?: number;
}

class DynamicContentRepository implements ContentRepository {
  private subcategories: SubcategoryDefinition[] = [...SUBCATEGORIES];
  private articles: Article[] = [...ARTICLES];
  private listeners = new Set<CatalogListener>();
  private version = 0;
  private remoteSyncAttempted = false;

  private notify() {
    this.version += 1;
    this.listeners.forEach((listener) => listener());
  }

  subscribe(listener: CatalogListener): () => void {
    this.listeners.add(listener);
    return () => {
      this.listeners.delete(listener);
    };
  }

  getSnapshotVersion(): number {
    return this.version;
  }

  getCategories(): CategoryDefinition[] {
    return CATEGORIES;
  }

  getCategoryBySlug(slug: string): CategoryDefinition | undefined {
    return CATEGORIES.find((category) => category.slug === slug);
  }

  getSubcategoriesByCategory(category: CategorySlug): SubcategoryWithMeta[] {
    const bySlug = new Map<string, SubcategoryDefinition>();

    // 1. Load defined subcategories belonging strictly to this main category
    for (const item of this.subcategories) {
      if (item.category !== category) continue;
      const slug = normalizeSlug(item.slug);
      if (!slug || bySlug.has(slug)) continue;
      bySlug.set(slug, { ...item, slug });
    }

    // 2. Auto-discover any subcategory referenced by articles in this main category
    const categoryArticles = this.getArticlesByCategory(category);
    for (const article of categoryArticles) {
      const slug = resolveCanonicalSubcategorySlug(category, article.subcategory);
      if (!slug || bySlug.has(slug)) continue;

      const labelFromPath =
        article.subcategoryPath.length > 1
          ? article.subcategoryPath[article.subcategoryPath.length - 1]
          : formatSlugAsTitle(slug);

      bySlug.set(slug, {
        id: `${category}-${slug}`,
        slug,
        name: labelFromPath,
        category,
        description: `Explore ${labelFromPath.toLowerCase()} guides and routines curated by GORGEOUS.`,
        coverImage: article.coverImage,
        coverImageAlt: article.coverImageAlt,
        coverObjectPosition: article.coverObjectPosition,
        displayOrder: bySlug.size + 100,
      });
    }

    // 3. Attach live article counts and latest article preview
    const enriched: SubcategoryWithMeta[] = Array.from(bySlug.values()).map(
      (subcategory) => {
        const matchingArticles = this.getArticlesBySubcategory(
          category,
          subcategory.slug
        );
        return {
          ...subcategory,
          articleCount: matchingArticles.length,
          latestArticle: matchingArticles[0],
        };
      }
    );

    return enriched.sort((a, b) => {
      if (a.displayOrder !== b.displayOrder) {
        return a.displayOrder - b.displayOrder;
      }
      return a.name.localeCompare(b.name);
    });
  }

  getSubcategoryBySlug(
    category: CategorySlug,
    slug: string
  ): SubcategoryWithMeta | undefined {
    const canonicalSlug = resolveCanonicalSubcategorySlug(category, slug);
    return this.getSubcategoriesByCategory(category).find(
      (subcategory) => subcategory.slug === canonicalSlug
    );
  }

  getAllArticles(): Article[] {
    return sortArticlesLatestFirst(this.articles);
  }

  getArticlesByCategory(category: CategorySlug): Article[] {
    return sortArticlesLatestFirst(
      this.articles.filter((article) => article.category === category)
    );
  }

  getArticlesBySubcategory(
    category: CategorySlug,
    subcategorySlug: string
  ): Article[] {
    const targetSlug = resolveCanonicalSubcategorySlug(category, subcategorySlug);
    return sortArticlesLatestFirst(
      this.articles.filter(
        (article) =>
          article.category === category &&
          resolveCanonicalSubcategorySlug(category, article.subcategory) ===
            targetSlug
      )
    );
  }

  getArticleBySlug(category: string, slug: string): Article | undefined {
    const normalized = normalizeSlug(slug);
    return this.articles.find(
      (article) =>
        article.category === category && normalizeSlug(article.slug) === normalized
    );
  }

  getFeaturedArticles(): Article[] {
    return this.articles.filter((article) => article.featured);
  }

  getLatestArticles(limit = 4): Article[] {
    return sortArticlesLatestFirst(
      this.articles.filter((article) => !article.featured)
    ).slice(0, limit);
  }

  getRelatedArticles(article: Article, limit = 3): Article[] {
    const sameSubcategory = this.articles.filter(
      (candidate) =>
        candidate.category === article.category &&
        candidate.subcategory === article.subcategory &&
        candidate.id !== article.id
    );
    const sameCategoryOtherSub = this.articles.filter(
      (candidate) =>
        candidate.category === article.category &&
        candidate.subcategory !== article.subcategory &&
        candidate.id !== article.id
    );
    const otherCategories = this.articles.filter(
      (candidate) => candidate.category !== article.category && candidate.featured
    );
    return [...sameSubcategory, ...sameCategoryOtherSub, ...otherCategories].slice(
      0,
      limit
    );
  }

  getReservedPage(slug: string): ReservedPageDefinition | undefined {
    return RESERVED_PAGES[slug];
  }

  /**
   * Optional live sync when Supabase environment variables are configured.
   * Performs zero network calls when `VITE_SUPABASE_URL` is absent.
   */
  async syncFromRemoteCMS(): Promise<void> {
    if (this.remoteSyncAttempted) return;
    this.remoteSyncAttempted = true;

    const supabaseUrl = (
      import.meta.env.VITE_SUPABASE_URL as string | undefined
    )?.replace(/\/+$/, '');
    const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY as
      | string
      | undefined;

    if (!supabaseUrl || !supabaseAnonKey) {
      return;
    }

    const headers: Record<string, string> = {
      apikey: supabaseAnonKey,
      Authorization: `Bearer ${supabaseAnonKey}`,
      Accept: 'application/json',
    };

    try {
      const [subRes, artRes] = await Promise.all([
        fetch(
          `${supabaseUrl}/rest/v1/subcategories?select=*&order=display_order.asc,name.asc`,
          { headers }
        ),
        fetch(
          `${supabaseUrl}/rest/v1/articles?select=*&order=published_at.desc`,
          { headers }
        ),
      ]);

      let changed = false;

      if (subRes.ok) {
        const rows = (await subRes.json()) as RemoteSubcategoryRow[];
        if (Array.isArray(rows) && rows.length > 0) {
          const existingKeys = new Set(
            this.subcategories.map(
              (item) => `${item.category}:${normalizeSlug(item.slug)}`
            )
          );

          for (const row of rows) {
            const rawCategory = (row.category ?? row.category_slug ?? '')
              .trim()
              .toLowerCase();
            if (!isValidCategorySlug(rawCategory)) continue;

            const name = (row.name ?? '').trim();
            const slug = normalizeSlug(row.slug ?? name);
            if (!slug || !name) continue;

            const key = `${rawCategory}:${slug}`;
            if (existingKeys.has(key)) continue;

            existingKeys.add(key);
            this.subcategories.push({
              id: row.id ?? `${rawCategory}-${slug}`,
              slug,
              name,
              category: rawCategory,
              description:
                row.description?.trim() ||
                `Explore ${name.toLowerCase()} guides and routines curated by GORGEOUS.`,
              coverImage: row.coverImage ?? row.cover_image,
              coverImageAlt: row.coverImageAlt ?? row.cover_image_alt,
              coverObjectPosition:
                row.coverObjectPosition ?? row.cover_object_position,
              seoTitle: row.seoTitle ?? row.seo_title,
              metaDescription: row.metaDescription ?? row.meta_description,
              displayOrder: row.displayOrder ?? row.display_order ?? 50,
            });
            changed = true;
          }
        }
      }

      if (artRes.ok) {
        const rows = (await artRes.json()) as RemoteArticleRow[];
        if (Array.isArray(rows) && rows.length > 0) {
          const existingKeys = new Set(
            this.articles.map(
              (item) => `${item.category}:${normalizeSlug(item.slug)}`
            )
          );

          for (const row of rows) {
            const rawCategory = (row.category ?? row.category_slug ?? '')
              .trim()
              .toLowerCase();
            if (!isValidCategorySlug(rawCategory)) continue;

            const slug = normalizeSlug(row.slug ?? row.title ?? '');
            if (!slug || !row.title) continue;

            const key = `${rawCategory}:${slug}`;
            if (existingKeys.has(key)) continue;

            const rawSubcategory = normalizeSlug(
              row.subcategory ?? row.subcategory_slug ?? ''
            );
            if (!rawSubcategory) continue;

            const categoryName =
              this.getCategoryBySlug(rawCategory)?.name ??
              formatSlugAsTitle(rawCategory);
            const subcategoryName =
              this.getSubcategoryBySlug(rawCategory, rawSubcategory)?.name ??
              formatSlugAsTitle(rawSubcategory);

            existingKeys.add(key);
            this.articles.push({
              id: row.id ?? `${rawCategory}-${slug}`,
              slug,
              category: rawCategory,
              subcategory: rawSubcategory,
              subcategoryPath:
                row.subcategoryPath ??
                row.subcategory_path ?? [categoryName, subcategoryName],
              title: row.title,
              excerpt: row.excerpt ?? '',
              coverImage: row.coverImage ?? row.cover_image ?? '',
              coverImageAlt:
                row.coverImageAlt ?? row.cover_image_alt ?? row.title,
              coverObjectPosition:
                row.coverObjectPosition ?? row.cover_object_position,
              coverAspect: row.coverAspect ?? row.cover_aspect ?? 'portrait',
              introHeading: row.introHeading ?? row.intro_heading,
              introParagraphs:
                row.introParagraphs ?? row.intro_paragraphs ?? [],
              sections: Array.isArray(row.sections) ? row.sections : [],
              conclusionHeading:
                row.conclusionHeading ??
                row.conclusion_heading ??
                'Conclusion',
              conclusionParagraphs:
                row.conclusionParagraphs ?? row.conclusion_paragraphs ?? [],
              seoTitle:
                row.seoTitle ?? row.seo_title ?? `${row.title} | GORGEOUS`,
              metaDescription:
                row.metaDescription ?? row.meta_description ?? row.excerpt ?? '',
              keywords: row.keywords ?? {
                primary: row.title,
                secondary: subcategoryName,
                related: [],
              },
              readTimeMinutes:
                row.readTimeMinutes ?? row.read_time_minutes ?? 3,
              publishedAt:
                row.publishedAt ??
                row.published_at ??
                new Date().toISOString().slice(0, 10),
              featured: Boolean(row.featured),
              latestOrder: row.latestOrder ?? row.latest_order ?? 0,
            });
            changed = true;
          }
        }
      }

      if (changed) {
        this.notify();
      }
    } catch {
      // Fall back gracefully to local catalog without disrupting the reader experience.
    }
  }
}

export const contentRepository: ContentRepository =
  new DynamicContentRepository();

export function getArticlePath(
  article: Pick<Article, 'category' | 'slug'>
): string {
  return `/${article.category}/${article.slug}`;
}

export function getCategoryPath(slug: CategorySlug): string {
  return `/${slug}`;
}

export function getSubcategoryPath(
  category: CategorySlug,
  subcategorySlug: string
): string {
  return `/${category}/${normalizeSlug(subcategorySlug)}`;
}
