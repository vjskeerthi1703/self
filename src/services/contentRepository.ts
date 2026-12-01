import { ARTICLES } from '../data/articles';
import { CATEGORIES, RESERVED_PAGES } from '../data/categories';
import type {
  Article,
  CategoryDefinition,
  CategorySlug,
  ReservedPageDefinition,
} from '../types/content';

/**
 * Supabase-ready content repository interface.
 *
 * All UI views consume data exclusively through this abstraction.
 * To connect Supabase later, implement `SupabaseContentRepository`
 * querying `categories`, `articles`, and `article_sections` tables
 * and swap the exported `contentRepository` instance below.
 */
export interface ContentRepository {
  getCategories(): CategoryDefinition[];
  getCategoryBySlug(slug: string): CategoryDefinition | undefined;
  getAllArticles(): Article[];
  getArticlesByCategory(category: CategorySlug): Article[];
  getArticleBySlug(category: string, slug: string): Article | undefined;
  getFeaturedArticles(): Article[];
  getLatestArticles(limit?: number): Article[];
  getRelatedArticles(article: Article, limit?: number): Article[];
  getReservedPage(slug: string): ReservedPageDefinition | undefined;
}

class StaticContentRepository implements ContentRepository {
  getCategories(): CategoryDefinition[] {
    return CATEGORIES;
  }

  getCategoryBySlug(slug: string): CategoryDefinition | undefined {
    return CATEGORIES.find((category) => category.slug === slug);
  }

  getAllArticles(): Article[] {
    return ARTICLES;
  }

  getArticlesByCategory(category: CategorySlug): Article[] {
    return ARTICLES.filter((article) => article.category === category);
  }

  getArticleBySlug(category: string, slug: string): Article | undefined {
    return ARTICLES.find(
      (article) => article.category === category && article.slug === slug
    );
  }

  getFeaturedArticles(): Article[] {
    return ARTICLES.filter((article) => article.featured);
  }

  getLatestArticles(limit = 4): Article[] {
    return [...ARTICLES]
      .filter((article) => !article.featured)
      .sort((a, b) => a.latestOrder - b.latestOrder)
      .slice(0, limit);
  }

  getRelatedArticles(article: Article, limit = 3): Article[] {
    const sameCategory = ARTICLES.filter(
      (candidate) => candidate.category === article.category && candidate.id !== article.id
    );
    const otherCategories = ARTICLES.filter(
      (candidate) => candidate.category !== article.category && candidate.featured
    );
    return [...sameCategory, ...otherCategories].slice(0, limit);
  }

  getReservedPage(slug: string): ReservedPageDefinition | undefined {
    return RESERVED_PAGES[slug];
  }
}

export const contentRepository: ContentRepository = new StaticContentRepository();

export function getArticlePath(article: Pick<Article, 'category' | 'slug'>): string {
  return `/${article.category}/${article.slug}`;
}

export function getCategoryPath(slug: CategorySlug): string {
  return `/${slug}`;
}
