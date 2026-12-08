import type { SubcategoryDefinition } from '../types/content';

/**
 * Dynamic subcategory catalog for Skin, Hair, and Makeup.
 *
 * Adding a new subcategory object here — or inserting a new row into the
 * `subcategories` table in Supabase once configured — automatically renders it
 * on its parent main category page and registers its dedicated URL route
 * (`/:category/:subcategorySlug`) with zero page or routing code changes.
 */
export const SUBCATEGORIES: SubcategoryDefinition[] = [
  // =========================================================================
  // SKIN SUBCATEGORIES
  // =========================================================================
  {
    id: 'skin-skincare',
    slug: 'skincare',
    name: 'Skincare',
    category: 'skin',
    description:
      'Simple morning and night skincare routines tailored for oily, dry and balanced skin types.',
    coverImage: '/assets/aistudio/morning_skincare_routine_for_dry_skin.card_12b5b6af.png',
    coverImageAlt: 'Morning skincare routine essentials for soft, hydrated skin',
    coverObjectPosition: 'object-[50%_18%]',
    seoTitle: 'Skincare Routines & Guides — Skin | GORGEOUS',
    metaDescription:
      'Explore simple morning and night skincare routines for oily and dry skin to keep your complexion clean, hydrated and comfortable.',
    displayOrder: 1,
  },
  {
    id: 'skin-acne-and-pimples',
    slug: 'acne-and-pimples',
    name: 'Acne & Pimples',
    category: 'skin',
    description:
      'Gentle guidance for understanding breakouts, caring for blemish-prone skin and maintaining daily comfort.',
    seoTitle: 'Acne & Pimples Care Guides — Skin | GORGEOUS',
    metaDescription:
      'Explore gentle, beginner-friendly skin care guidance for managing acne, pimples and blemish-prone skin with GORGEOUS.',
    displayOrder: 2,
  },
  {
    id: 'skin-anti-aging',
    slug: 'anti-aging',
    name: 'Anti-Aging',
    category: 'skin',
    description:
      'Thoughtful daily routines and skin barrier habits designed to support smooth, resilient-looking skin over time.',
    seoTitle: 'Anti-Aging Skin Care Guides — Skin | GORGEOUS',
    metaDescription:
      'Discover simple anti-aging skin care habits focused on hydration, barrier care and everyday comfort with GORGEOUS.',
    displayOrder: 3,
  },
  {
    id: 'skin-sun-protection',
    slug: 'sun-protection',
    name: 'Sun Protection',
    category: 'skin',
    description:
      'Everyday broad-spectrum sunscreen habits and tips to protect your skin comfortably in all seasons.',
    seoTitle: 'Sun Protection & SPF Guides — Skin | GORGEOUS',
    metaDescription:
      'Learn how to choose and apply daily broad-spectrum sunscreen for comfortable everyday sun protection with GORGEOUS.',
    displayOrder: 4,
  },
  {
    id: 'skin-bright-and-glowing-skin',
    slug: 'bright-and-glowing-skin',
    name: 'Bright & Glowing Skin',
    category: 'skin',
    description:
      'Simple hydration, cleansing and radiance-supporting habits for fresh, healthy-looking skin.',
    seoTitle: 'Bright & Glowing Skin Guides — Skin | GORGEOUS',
    metaDescription:
      'Explore simple skincare guidance to support a fresh, hydrated and naturally radiant complexion with GORGEOUS.',
    displayOrder: 5,
  },

  // =========================================================================
  // HAIR SUBCATEGORIES
  // =========================================================================
  {
    id: 'hair-scalp-care',
    slug: 'scalp-care',
    name: 'Scalp Care',
    category: 'hair',
    description:
      'Identify oily, dry, normal or sensitive scalp types and build a gentle routine for healthy-looking hair.',
    coverImage: '/assets/aistudio/hair-haircare-_routine_step_by__step.card_e465736d.jpg',
    coverImageAlt: 'Healthy-looking smooth hair supported by a gentle scalp care routine',
    coverObjectPosition: 'object-top',
    seoTitle: 'Scalp Care Guides — Hair | GORGEOUS',
    metaDescription:
      'Learn how to identify oily, dry, normal or sensitive scalp types and follow a gentle scalp care routine with GORGEOUS.',
    displayOrder: 1,
  },

  // =========================================================================
  // MAKEUP SUBCATEGORIES
  // =========================================================================
  {
    id: 'makeup-face',
    slug: 'face',
    name: 'Face',
    category: 'makeup',
    description:
      'Understand your skin tone and undertone, match foundation shades and follow simple step-by-step face makeup routines.',
    coverImage: '/assets/aistudio/makeup-step_by_step.card_be5a2dad.jpg',
    coverImageAlt: 'Natural face makeup routine and beginner essentials',
    coverObjectPosition: 'object-[50%_26%]',
    seoTitle: 'Face Makeup Guides — Makeup | GORGEOUS',
    metaDescription:
      'Understand skin tones, undertones and step-by-step face makeup routines for beginners with GORGEOUS.',
    displayOrder: 1,
  },
];
