import type { CategoryDefinition, ReservedPageDefinition } from '../types/content';

export const BRAND_ASSETS = {
  logo: '/assets/aistudio/logo_8a2a99e0.png',
  hero: '/assets/aistudio/Sage_and_Coral_Beauty_Care_Design_aa833dc6.png',
  skinHero: '/assets/aistudio/Gorgeous_Skin_Care_Hero_Section_d02366e4.png',
  hairHero: '/assets/aistudio/Gorgeous_Hair__Chosen_with_Care_ae6d70f6.png',
  makeupHero: '/assets/aistudio/The_Art_of_Beauty_and_Style__1__91d9152d.png',
} as const;

export const CATEGORIES: CategoryDefinition[] = [
  {
    slug: 'skin',
    name: 'Skin',
    hierarchy: ['Skin'],
    shortIntro:
      'Discover skincare routines, understand your skin type and learn simple ways to care for your skin.',
    editorialIntro:
      'Your skin is a beautiful part of who you are. It protects your body, reflects your individuality, and adds to your natural beauty.',
    coverImage: '/assets/aistudio/morning_skincare_routine_for_dry_skin.card_12b5b6af.png',
    coverImageAlt: 'Woman enjoying a calm morning skincare routine by a sunlit window',
    coverObjectPosition: 'object-top',
    seoTitle: 'Your Skin, Your Beautiful Story — Skin Care Guides | GORGEOUS',
    metaDescription:
      'Discover skincare routines, acne care, anti-aging habits, sun protection and bright glowing skin guides with GORGEOUS.',
  },
  {
    slug: 'hair',
    name: 'Hair',
    hierarchy: ['Hair', 'Hair Care', 'Scalp Care'],
    shortIntro:
      'Explore hair care and scalp care tips to understand your scalp and maintain healthy-looking hair.',
    editorialIntro:
      'Learn how to identify oily, dry, normal and sensitive scalp types and build a consistent scalp care routine that supports clean, comfortable, healthy-looking hair.',
    coverImage: '/assets/aistudio/hair-haircare-_routine_step_by__step.card_e465736d.jpg',
    coverImageAlt: 'Healthy-looking smooth hair cared for with a gentle scalp care routine',
    coverObjectPosition: 'object-top',
    seoTitle: 'Hair Care & Scalp Care Guides | GORGEOUS',
    metaDescription:
      'Explore hair care and scalp care tips to identify oily, dry, normal or sensitive scalp types and maintain healthy-looking hair with GORGEOUS.',
  },
  {
    slug: 'makeup',
    name: 'Makeup',
    hierarchy: ['Makeup', 'Face'],
    shortIntro:
      'Learn about skin tones, makeup products and simple makeup techniques for beginners.',
    editorialIntro:
      'Understand your skin tone and undertone, choose matching shades with confidence, and follow a clear step-by-step face makeup routine made for beginners.',
    coverImage: '/assets/aistudio/makeup-step_by_step.card_be5a2dad.jpg',
    coverImageAlt: 'Natural editorial face makeup look surrounded by beginner makeup essentials',
    coverObjectPosition: 'object-[50%_26%]',
    seoTitle: 'Face Makeup Guides for Beginners | GORGEOUS',
    metaDescription:
      'Learn about skin tones, undertones, foundation matching and step-by-step face makeup routines for beginners with GORGEOUS.',
  },
];

export const RESERVED_PAGES: Record<string, ReservedPageDefinition> = {
  'about-us': {
    slug: 'about-us',
    title: 'About Us',
    description: 'This page is reserved for the GORGEOUS brand story and editorial mission.',
  },
  'contact-us': {
    slug: 'contact-us',
    title: 'Contact Us',
    description: 'This page is reserved for official GORGEOUS contact details and inquiries.',
  },
  'privacy-policy': {
    slug: 'privacy-policy',
    title: 'Privacy Policy',
    description: 'This page is reserved for the GORGEOUS privacy policy.',
  },
  disclaimer: {
    slug: 'disclaimer',
    title: 'Disclaimer',
    description: 'This page is reserved for the GORGEOUS editorial and informational disclaimer.',
  },
  'affiliate-disclosure': {
    slug: 'affiliate-disclosure',
    title: 'Affiliate Disclosure',
    description: 'This page is reserved for the GORGEOUS affiliate disclosure statement.',
  },
};
