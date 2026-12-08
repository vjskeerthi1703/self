export type CategorySlug = 'skin' | 'hair' | 'makeup';

export type SectionVisualKey =
  | 'cleanse'
  | 'serum'
  | 'moisturizer'
  | 'sunscreen'
  | 'routine'
  | 'night-cream'
  | 'products'
  | 'eye-cream'
  | 'lip-balm'
  | 'scalp-oily'
  | 'scalp-dry'
  | 'scalp-normal'
  | 'scalp-sensitive'
  | 'scalp-identify'
  | 'skin-tones'
  | 'undertone'
  | 'undertone-identify'
  | 'foundation-match'
  | 'primer'
  | 'foundation'
  | 'concealer'
  | 'compact-powder'
  | 'bronzer'
  | 'blush'
  | 'highlighter';

export interface ArticleListItem {
  term: string;
  description: string;
}

export interface ArticleSection {
  id: string;
  heading: string;
  paragraphs: string[];
  listType?: 'ordered' | 'unordered';
  listItems?: ArticleListItem[];
  closingParagraphs?: string[];
  /**
   * Optional path or URL to a dedicated 90x90 topic photo.
   * When populated (e.g. from local assets or Supabase Storage),
   * SectionTopicMedia renders this image with object-fit: cover.
   * When omitted, a clean topic-matched neutral placeholder is rendered.
   */
  imageUrl?: string;
  imageAlt: string;
  imageTopicKey: string;
  visualKey: SectionVisualKey;
}

export interface ArticleSEOKeywords {
  primary: string;
  secondary: string;
  related: string[];
}

export interface Article {
  id: string;
  slug: string;
  category: CategorySlug;
  /** Canonical subcategory slug (e.g. 'skincare', 'scalp-care', 'face') */
  subcategory: string;
  subcategoryPath: string[];
  title: string;
  excerpt: string;
  coverImage: string;
  coverImageAlt: string;
  coverObjectPosition?: string;
  coverAspect?: 'portrait' | 'landscape';
  introHeading?: string;
  introParagraphs: string[];
  sections: ArticleSection[];
  conclusionHeading: string;
  conclusionParagraphs: string[];
  seoTitle: string;
  metaDescription: string;
  keywords: ArticleSEOKeywords;
  readTimeMinutes: number;
  publishedAt: string;
  featured: boolean;
  latestOrder: number;
}

export interface SubcategoryDefinition {
  id: string;
  slug: string;
  name: string;
  category: CategorySlug;
  description: string;
  coverImage?: string;
  coverImageAlt?: string;
  coverObjectPosition?: string;
  seoTitle?: string;
  metaDescription?: string;
  displayOrder: number;
}

export interface SubcategoryWithMeta extends SubcategoryDefinition {
  articleCount: number;
  latestArticle?: Article;
}

export interface CategoryDefinition {
  slug: CategorySlug;
  name: string;
  hierarchy: string[];
  shortIntro: string;
  editorialIntro: string;
  coverImage: string;
  coverImageAlt: string;
  coverObjectPosition?: string;
  seoTitle: string;
  metaDescription: string;
}

export interface ReservedPageDefinition {
  slug: string;
  title: string;
  description: string;
}
