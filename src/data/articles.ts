import type { Article } from '../types/content';

/**
 * Official GORGEOUS article catalog sourced directly from the supplied
 * Skin, Hair, and Makeup editorial documents.
 *
 * Each section includes an optional `imageUrl` field ready to accept
 * individual topic photography locally or via Supabase Storage later.
 */
export const ARTICLES: Article[] = [
  // =========================================================================
  // SKIN → SKIN TYPES & CARE (4 Articles)
  // =========================================================================
  {
    id: 'skin-morning-oily',
    slug: 'morning-skincare-routine-for-oily-skin',
    category: 'skin',
    subcategory: 'skincare',
    subcategoryPath: ['Skin', 'Skincare'],
    title:
      'Morning Skincare Routine for Oily Skin: 5 Simple Steps for a Fresh, Healthy-Looking Glow',
    excerpt:
      'Oily skin can sometimes look shiny because of excess oil production. Following a simple morning skincare routine for oily skin can help keep your face clean, hydrated and comfortable throughout the day.',
    coverImage: '/assets/aistudio/morning_skincare_routine_for_oily_skin.card_08ebf9f4.png',
    coverImageAlt:
      'Woman rinsing her face with fresh water during a morning skincare routine for oily skin',
    coverObjectPosition: 'object-[50%_24%]',
    coverAspect: 'portrait',
    introHeading: 'Introduction',
    introParagraphs: [
      'Oily skin can sometimes look shiny because of excess oil production. Following a simple morning skincare routine for oily skin can help keep your face clean, hydrated and comfortable throughout the day.',
    ],
    sections: [
      {
        id: 'cleanse-your-face',
        heading: '1. Cleanse Your Face',
        paragraphs: [
          'Start with a gentle cleanser to remove excess oil, sweat and dirt. Choose a mild cleanser that does not leave your skin feeling dry or tight.',
          'Wet your face with water. Take a small amount of cleanser and gently massage it over your face using your fingertips in circular motions. Rinse thoroughly and pat your face dry with a clean, soft towel.',
        ],
        imageAlt: 'Gentle cleanser step for morning skincare routine for oily skin',
        imageTopicKey: 'oily-morning-cleanse',
        visualKey: 'cleanse',
      },
      {
        id: 'apply-a-lightweight-serum',
        heading: '2. Apply a Lightweight Serum',
        paragraphs: [
          'A serum is optional. You can choose a lightweight niacinamide serum to support your skincare goals.',
          'Take two or three drops of serum and gently spread it over your face with your fingertips. Allow it to absorb before moving to the next step.',
        ],
        imageAlt: 'Lightweight niacinamide serum application for oily skin',
        imageTopicKey: 'oily-morning-serum',
        visualKey: 'serum',
      },
      {
        id: 'use-a-moisturizer',
        heading: '3. Use a Moisturizer',
        paragraphs: [
          'Oily skin also needs hydration. Choose the best moisturizer for oily skin with a lightweight, non-greasy formula.',
          'Take a small amount and gently apply it over your face and neck using your fingertips. Allow it to absorb.',
        ],
        imageAlt: 'Lightweight non-greasy moisturizer for oily skin hydration',
        imageTopicKey: 'oily-morning-moisturizer',
        visualKey: 'moisturizer',
      },
      {
        id: 'apply-sunscreen',
        heading: '4. Apply Sunscreen',
        paragraphs: [
          'Protect your skin with broad-spectrum SPF 30 or higher sunscreen. Look for the best sunscreen for oily skin that feels comfortable and lightweight.',
          'Apply sunscreen evenly over your face and neck as the final step of your morning skincare routine.',
        ],
        imageAlt: 'Broad-spectrum lightweight SPF sunscreen for oily skin',
        imageTopicKey: 'oily-morning-sunscreen',
        visualKey: 'sunscreen',
      },
      {
        id: 'follow-a-consistent-routine',
        heading: '5. Follow a Consistent Routine',
        paragraphs: [
          'A daily skincare routine for oily skin does not need to be complicated. Use suitable products consistently and introduce new products gradually.',
          'Try to follow the same routine every morning and give your skin time to adjust to new products.',
        ],
        imageAlt: 'Consistent daily morning skincare routine for oily skin',
        imageTopicKey: 'oily-morning-consistent',
        visualKey: 'routine',
      },
    ],
    conclusionHeading: 'Final Thoughts',
    conclusionParagraphs: [
      "A simple skincare routine for oily skin can help you maintain fresh, healthy-looking skin. Choose products according to your skin's needs and enjoy a consistent skincare routine.",
    ],
    seoTitle: 'Morning Skincare Routine for Oily Skin: 5 Simple Steps | GORGEOUS',
    metaDescription:
      'Follow this simple 5-step morning skincare routine for oily skin covering gentle cleansing, lightweight serum, non-greasy moisturizer and SPF sunscreen.',
    keywords: {
      primary: 'Morning skincare routine for oily skin',
      secondary: 'Skincare routine for oily skin',
      related: [
        'Daily skincare routine for oily skin',
        'Best moisturizer for oily skin',
        'Best sunscreen for oily skin',
      ],
    },
    readTimeMinutes: 3,
    publishedAt: '2026-12-01',
    featured: true,
    latestOrder: 1,
  },

  {
    id: 'skin-night-oily',
    slug: 'night-skincare-routine-for-oily-skin',
    category: 'skin',
    subcategory: 'skincare',
    subcategoryPath: ['Skin', 'Skincare'],
    title: 'Night Skincare Routine for Oily Skin: 5 Simple Steps for Healthy-Looking Skin',
    excerpt:
      'Oily skin needs proper care at night to remove daily dirt, sweat and excess oil. Following a simple night skincare routine for oily skin helps keep your face clean, hydrated and comfortable.',
    coverImage: '/assets/aistudio/night_skincare_routine_for_oily_skin.card_5fa387d9.png',
    coverImageAlt:
      'Woman applying lightweight night moisturizer as part of a night skincare routine for oily skin',
    coverObjectPosition: 'object-[50%_40%]',
    coverAspect: 'portrait',
    introHeading: 'Introduction',
    introParagraphs: [
      'Oily skin needs proper care at night to remove daily dirt, sweat and excess oil. Following a simple night skincare routine for oily skin helps keep your face clean, hydrated and comfortable.',
    ],
    sections: [
      {
        id: 'cleanse-your-face-night',
        heading: '1. Cleanse Your Face',
        paragraphs: [
          'Start with a gentle cleanser to remove makeup, sunscreen, dirt and excess oil. Choose a mild cleanser that does not make your skin feel dry or tight.',
          'Wet your face with water. Take a small amount of cleanser and gently massage it over your face using your fingertips in circular motions. Rinse thoroughly and pat your face dry with a clean, soft towel.',
        ],
        imageAlt: 'Gentle evening cleansing step for oily skin',
        imageTopicKey: 'oily-night-cleanse',
        visualKey: 'cleanse',
      },
      {
        id: 'apply-a-lightweight-serum-night',
        heading: '2. Apply a Lightweight Serum',
        paragraphs: [
          'Use a lightweight serum suitable for your skin type. Ingredients such as niacinamide can be useful for people concerned about excess oil and uneven skin tone.',
          'Take two or three drops and gently spread the serum over your face. Allow it to absorb before applying your next product.',
        ],
        imageAlt: 'Lightweight niacinamide serum for oily skin at night',
        imageTopicKey: 'oily-night-serum',
        visualKey: 'serum',
      },
      {
        id: 'choose-a-suitable-night-cream',
        heading: '3. Choose a Suitable Night Cream',
        paragraphs: [
          'A lightweight night cream for oily skin can help maintain hydration. Look for a comfortable, non-greasy formula.',
          'Take a small amount of night cream and gently spread it over your face and neck. Avoid applying too much product.',
        ],
        imageAlt: 'Lightweight non-greasy night cream for oily skin',
        imageTopicKey: 'oily-night-cream',
        visualKey: 'night-cream',
      },
      {
        id: 'apply-moisturizer-night',
        heading: '4. Apply Moisturizer',
        paragraphs: [
          "Choose the best moisturizer for oily skin based on your skin's needs. A lightweight formula can help keep your skin hydrated overnight.",
          'Apply a small amount evenly over your face and neck using your fingertips. Gently spread it until absorbed.',
        ],
        imageAlt: 'Lightweight overnight moisturizer for oily skin',
        imageTopicKey: 'oily-night-moisturizer',
        visualKey: 'moisturizer',
      },
      {
        id: 'choose-suitable-products',
        heading: '5. Choose Suitable Products',
        paragraphs: [
          'Look for night skincare products for oily skin that are gentle and non-comedogenic. Avoid introducing several new products at once.',
          'Introduce new products one at a time so you can understand how your skin responds to them.',
        ],
        imageAlt: 'Gentle non-comedogenic night skincare products for oily skin',
        imageTopicKey: 'oily-night-products',
        visualKey: 'products',
      },
    ],
    conclusionHeading: 'Final Thoughts',
    conclusionParagraphs: [
      'A consistent night skincare routine can help you maintain clean, hydrated and healthy-looking skin. Choose suitable products and keep your routine simple.',
    ],
    seoTitle: 'Night Skincare Routine for Oily Skin: 5 Simple Steps | GORGEOUS',
    metaDescription:
      'Learn a 5-step night skincare routine for oily skin with gentle cleansing, lightweight serum, non-greasy night cream and overnight moisturizer.',
    keywords: {
      primary: 'Night skincare routine for oily skin',
      secondary: 'Night skin care routine',
      related: [
        'Night cream for oily skin',
        'Best moisturizer for oily skin',
        'Night skincare products for oily skin',
      ],
    },
    readTimeMinutes: 3,
    publishedAt: '2026-12-01',
    featured: false,
    latestOrder: 4,
  },

  {
    id: 'skin-morning-dry',
    slug: 'morning-skincare-routine-for-dry-skin',
    category: 'skin',
    subcategory: 'skincare',
    subcategoryPath: ['Skin', 'Skincare'],
    title: 'Morning Skincare Routine for Dry Skin: 5 Simple Steps for Soft, Hydrated Skin',
    excerpt:
      'Dry skin often feels rough, tight or uncomfortable, especially after washing your face. Following a simple morning skincare routine for dry skin can help maintain hydration and keep your skin feeling soft.',
    coverImage: '/assets/aistudio/morning_skincare_routine_for_dry_skin.card_12b5b6af.png',
    coverImageAlt:
      'Woman relaxing in morning sunlight with hydrating skincare essentials for dry skin',
    coverObjectPosition: 'object-[50%_18%]',
    coverAspect: 'portrait',
    introHeading: 'Introduction',
    introParagraphs: [
      'Dry skin often feels rough, tight or uncomfortable, especially after washing your face. Following a simple morning skincare routine for dry skin can help maintain hydration and keep your skin feeling soft.',
    ],
    sections: [
      {
        id: 'use-a-gentle-face-wash',
        heading: '1. Use a Gentle Face Wash',
        paragraphs: [
          'Start with a mild, hydrating cleanser to remove dirt and sweat without stripping away too much natural moisture. Choose a suitable face wash for dry skin.',
          'Wet your face with water. Take a small amount of face wash and gently massage it over your face using your fingertips. Rinse thoroughly and pat your face dry with a clean, soft towel.',
        ],
        imageAlt: 'Mild hydrating face wash for dry skin in the morning',
        imageTopicKey: 'dry-morning-face-wash',
        visualKey: 'cleanse',
      },
      {
        id: 'apply-a-hydrating-serum-morning',
        heading: '2. Apply a Hydrating Serum',
        paragraphs: [
          'Use a lightweight hydrating serum containing ingredients such as hyaluronic acid or glycerin. This step is optional but can support skin hydration.',
          'Take two or three drops of serum and gently spread it over your face. Allow it to absorb before applying moisturizer.',
        ],
        imageAlt: 'Hydrating serum with hyaluronic acid or glycerin for dry skin',
        imageTopicKey: 'dry-morning-serum',
        visualKey: 'serum',
      },
      {
        id: 'apply-a-moisturizer-dry-morning',
        heading: '3. Apply a Moisturizer',
        paragraphs: [
          'Moisturizing is essential for dry skin. Choose the best moisturizer for dry skin with ingredients such as ceramides or glycerin to help support the skin barrier.',
          'Take a suitable amount and gently apply it over your face and neck using your fingertips. Allow it to absorb.',
        ],
        imageAlt: 'Ceramide and glycerin moisturizer for dry skin barrier support',
        imageTopicKey: 'dry-morning-moisturizer',
        visualKey: 'moisturizer',
      },
      {
        id: 'protect-your-skin-with-sunscreen',
        heading: '4. Protect Your Skin with Sunscreen',
        paragraphs: [
          'Apply broad-spectrum SPF 30 or higher sunscreen every morning. Look for the best sunscreen for dry skin with a moisturizing, comfortable formula.',
          'Spread sunscreen evenly over your face and neck as the final step of your morning skincare routine.',
        ],
        imageAlt: 'Moisturizing broad-spectrum SPF 30 sunscreen for dry skin',
        imageTopicKey: 'dry-morning-sunscreen',
        visualKey: 'sunscreen',
      },
      {
        id: 'follow-a-consistent-routine-dry',
        heading: '5. Follow a Consistent Routine',
        paragraphs: [
          'A morning routine for dry skin does not need to be complicated. Choose gentle products and use them consistently.',
          'Follow the same routine every morning and introduce new products gradually to see how your skin responds.',
        ],
        imageAlt: 'Consistent gentle morning skincare routine for dry skin',
        imageTopicKey: 'dry-morning-consistent',
        visualKey: 'routine',
      },
    ],
    conclusionHeading: 'Final Thoughts',
    conclusionParagraphs: [
      'A simple skincare routine with proper cleansing, moisturizing and sun protection can help keep dry skin comfortable and healthy-looking.',
    ],
    seoTitle: 'Morning Skincare Routine for Dry Skin: 5 Simple Steps | GORGEOUS',
    metaDescription:
      'Keep dry skin soft and hydrated with this 5-step morning skincare routine for dry skin featuring gentle face wash, hydrating serum, moisturizer and sunscreen.',
    keywords: {
      primary: 'Morning skincare routine for dry skin',
      secondary: 'Morning routine for dry skin',
      related: [
        'Best moisturizer for dry skin',
        'Best face wash for dry skin',
        'Best sunscreen for dry skin',
      ],
    },
    readTimeMinutes: 3,
    publishedAt: '2026-12-01',
    featured: false,
    latestOrder: 5,
  },

  {
    id: 'skin-night-dry',
    slug: 'night-skincare-routine-for-dry-skin',
    category: 'skin',
    subcategory: 'skincare',
    subcategoryPath: ['Skin', 'Skincare'],
    title: 'Night Skincare Routine for Dry Skin: 5 Simple Steps for Soft, Hydrated Skin',
    excerpt:
      "Dry skin needs extra care at night to maintain moisture and keep the skin feeling soft and comfortable. A simple night skincare routine helps remove daily impurities, replenish lost moisture and support the skin's natural barrier.",
    coverImage: '/assets/aistudio/night_skin_care_routine_for_dryskin_.card_743d9ea2.png',
    coverImageAlt:
      'Woman applying nourishing night cream in warm evening light for a dry skin routine',
    coverObjectPosition: 'object-[50%_22%]',
    coverAspect: 'portrait',
    introParagraphs: [
      "Dry skin needs extra care at night to maintain moisture and keep the skin feeling soft and comfortable. A simple night skincare routine helps remove daily impurities, replenish lost moisture and support the skin's natural barrier. Follow these five easy steps for healthier-looking skin.",
    ],
    sections: [
      {
        id: 'cleanse-gently',
        heading: '1. Cleanse Gently',
        paragraphs: [
          'Wash your face with a mild, hydrating cleanser. Avoid harsh soaps and hot water, as they can make dryness worse.',
          'Wet your face with water. Take a small amount of cleanser and gently massage it over your face using your fingertips in circular motions. Rinse thoroughly and pat your face dry with a clean, soft towel.',
        ],
        imageAlt: 'Mild hydrating evening cleanser for dry skin',
        imageTopicKey: 'dry-night-cleanse',
        visualKey: 'cleanse',
      },
      {
        id: 'apply-a-hydrating-serum-night',
        heading: '2. Apply a Hydrating Serum',
        paragraphs: [
          'Use a hydrating serum containing ingredients such as hyaluronic acid or glycerin. These ingredients help attract and retain moisture in the skin.',
          'Take two or three drops of serum and gently spread it over your face. Allow it to absorb before applying moisturizer.',
        ],
        imageAlt: 'Night hydrating serum with hyaluronic acid for dry skin',
        imageTopicKey: 'dry-night-serum',
        visualKey: 'serum',
      },
      {
        id: 'use-a-moisturizer-dry-night',
        heading: '3. Use a Moisturizer',
        paragraphs: [
          'Apply a nourishing moisturizer containing ingredients such as ceramides or glycerin. It helps keep the skin hydrated and supports the skin barrier.',
          'Take a suitable amount and gently spread it over your face and neck using your fingertips.',
        ],
        imageAlt: 'Nourishing night moisturizer with ceramides for dry skin',
        imageTopicKey: 'dry-night-moisturizer',
        visualKey: 'moisturizer',
      },
      {
        id: 'apply-eye-cream',
        heading: '4. Apply Eye Cream (Optional)',
        paragraphs: [
          'If you use eye cream, gently apply a small amount around the eye area. Choose a gentle, fragrance-free formula.',
          'Take a tiny amount on your ring finger and gently tap it around the eye area. Avoid rubbing or applying it too close to your eyes.',
        ],
        imageAlt: 'Gentle fragrance-free eye cream applied around the eye area',
        imageTopicKey: 'dry-night-eye-cream',
        visualKey: 'eye-cream',
      },
      {
        id: 'apply-lip-balm',
        heading: '5. Apply Lip Balm',
        paragraphs: [
          'Finish your routine with a moisturizing lip balm to help prevent dry and chapped lips overnight.',
          'Apply a thin, even layer of lip balm over your lips before going to bed.',
        ],
        imageAlt: 'Moisturizing overnight lip balm for dry lips',
        imageTopicKey: 'dry-night-lip-balm',
        visualKey: 'lip-balm',
      },
    ],
    conclusionHeading: 'Conclusion',
    conclusionParagraphs: [
      'A consistent night skincare routine can help keep dry skin soft, comfortable and hydrated. Choose gentle products and moisturize regularly for healthy-looking skin.',
    ],
    seoTitle: 'Night Skincare Routine for Dry Skin: 5 Simple Steps | GORGEOUS',
    metaDescription:
      'Discover a soothing 5-step night skincare routine for dry skin with gentle cleansing, hydrating serum, nourishing moisturizer, eye cream and lip balm.',
    keywords: {
      primary: 'Night skincare routine for dry skin',
      secondary: 'Night routine for dry skin',
      related: [
        'Best night cream for dry skin',
        'Night moisturizer for dry skin',
        'Night skincare products for dry skin',
      ],
    },
    readTimeMinutes: 3,
    publishedAt: '2026-12-01',
    featured: false,
    latestOrder: 2,
  },

  // =========================================================================
  // HAIR → HAIR CARE → SCALP CARE (2 Articles)
  // =========================================================================
  {
    id: 'hair-identify-scalp',
    slug: 'how-to-identify-your-scalp-type',
    category: 'hair',
    subcategory: 'scalp-care',
    subcategoryPath: ['Hair', 'Hair Care', 'Scalp Care'],
    title: 'How to Identify Your Scalp Type: Oily, Dry, Normal and Sensitive Scalp',
    excerpt:
      'Understanding your scalp type is the first step towards choosing the right hair care routine. Identifying whether your scalp is oily, dry, normal or sensitive can help you make better hair care choices.',
    coverImage: '/assets/aistudio/hair-haircare-types_of_scalps.card_b9e5cdf8.jpg',
    coverImageAlt:
      'Visual guide to scalp health illustrating oily, dry, normal and sensitive scalp conditions',
    coverObjectPosition: 'object-bottom',
    coverAspect: 'portrait',
    introParagraphs: [
      'Understanding your scalp type is the first step towards choosing the right hair care routine. Different scalp conditions require different care and suitable hair products. Identifying whether your scalp is oily, dry, normal or sensitive can help you make better hair care choices.',
    ],
    sections: [
      {
        id: 'oily-scalp',
        heading: '1. Oily Scalp',
        paragraphs: [
          'An oily scalp produces excess sebum, making hair roots look greasy soon after washing. Choose a gentle shampoo that removes excess oil without irritating your scalp. Wash your hair as needed.',
        ],
        imageAlt: 'Oily scalp characteristics with excess sebum at hair roots',
        imageTopicKey: 'scalp-type-oily',
        visualKey: 'scalp-oily',
      },
      {
        id: 'dry-scalp',
        heading: '2. Dry Scalp',
        paragraphs: [
          'A dry scalp may feel tight, itchy or flaky. Use a gentle shampoo and avoid excessive washing or very hot water. A suitable moisturising product may help improve scalp comfort.',
        ],
        imageAlt: 'Dry scalp care focusing on gentle moisturising comfort',
        imageTopicKey: 'scalp-type-dry',
        visualKey: 'scalp-dry',
      },
      {
        id: 'normal-scalp',
        heading: '3. Normal Scalp',
        paragraphs: [
          'A normal scalp generally feels comfortable without excessive oiliness, dryness or irritation. Maintain a simple hair care routine using suitable shampoo and conditioner.',
        ],
        imageAlt: 'Balanced normal scalp with healthy hair roots',
        imageTopicKey: 'scalp-type-normal',
        visualKey: 'scalp-normal',
      },
      {
        id: 'sensitive-scalp',
        heading: '4. Sensitive Scalp',
        paragraphs: [
          'A sensitive scalp may experience itching, redness, burning or irritation after exposure to certain hair products or ingredients. Choose gentle, preferably fragrance-free products and avoid products that trigger irritation.',
        ],
        imageAlt: 'Sensitive scalp requiring gentle fragrance-free hair products',
        imageTopicKey: 'scalp-type-sensitive',
        visualKey: 'scalp-sensitive',
      },
      {
        id: 'how-to-identify-your-scalp-type-step',
        heading: '5. How to Identify Your Scalp Type',
        paragraphs: [
          'Wash your hair with a gentle shampoo and observe your scalp over the next day or two. Notice whether your roots become greasy, your scalp feels tight or uncomfortable, or it remains balanced. Remember that oily roots and dry hair lengths can occur together.',
        ],
        imageAlt: 'Simple observation check to identify your scalp type after washing',
        imageTopicKey: 'scalp-type-identify',
        visualKey: 'scalp-identify',
      },
    ],
    conclusionHeading: 'Conclusion',
    conclusionParagraphs: [
      'Knowing your scalp type helps you choose suitable hair care products and maintain a consistent routine for healthier-looking hair.',
    ],
    seoTitle: 'How to Identify Your Scalp Type: Oily, Dry, Normal & Sensitive | GORGEOUS',
    metaDescription:
      'Learn how to identify your scalp type — oily, dry, normal or sensitive — so you can choose suitable hair care products and build a healthy scalp routine.',
    keywords: {
      primary: 'How to identify your scalp type',
      secondary: 'Oily dry normal and sensitive scalp',
      related: ['Oily scalp care', 'Dry scalp care', 'Sensitive scalp hair care'],
    },
    readTimeMinutes: 3,
    publishedAt: '2026-12-01',
    featured: true,
    latestOrder: 6,
  },

  {
    id: 'hair-scalp-routine',
    slug: 'scalp-care-routine-for-oily-dry-normal-and-sensitive-scalp',
    category: 'hair',
    subcategory: 'scalp-care',
    subcategoryPath: ['Hair', 'Hair Care', 'Scalp Care'],
    title: 'Scalp Care Routine for Oily, Dry, Normal and Sensitive Scalp',
    excerpt:
      'A healthy scalp is the foundation of healthy-looking hair. Different scalp types need different care routines. Choosing suitable hair care products and following simple habits can help keep your scalp clean and comfortable.',
    coverImage: '/assets/aistudio/hair-haircare-_routine_step_by__step.card_e465736d.jpg',
    coverImageAlt:
      'Woman with smooth, healthy-looking hair supported by a consistent scalp care routine',
    coverObjectPosition: 'object-top',
    coverAspect: 'portrait',
    introParagraphs: [
      'A healthy scalp is the foundation of healthy-looking hair. Different scalp types need different care routines. Choosing suitable hair care products and following simple habits can help keep your scalp clean and comfortable.',
    ],
    sections: [
      {
        id: 'oily-scalp-care-routine',
        heading: '1. Oily Scalp Care Routine',
        paragraphs: [
          'An oily scalp produces excess oil, making hair roots look greasy. Use a gentle shampoo that removes excess oil without making your scalp feel dry. Wash your hair as often as needed and avoid applying heavy oils directly to the scalp.',
        ],
        imageAlt: 'Oily scalp care routine with gentle oil-balancing shampoo',
        imageTopicKey: 'scalp-routine-oily',
        visualKey: 'scalp-oily',
      },
      {
        id: 'dry-scalp-care-routine',
        heading: '2. Dry Scalp Care Routine',
        paragraphs: [
          'A dry scalp may feel tight, uncomfortable or flaky. Choose a gentle, moisturising shampoo. Avoid very hot water and excessive washing. Use suitable hair care products to maintain scalp comfort.',
        ],
        imageAlt: 'Dry scalp care routine using gentle moisturising shampoo',
        imageTopicKey: 'scalp-routine-dry',
        visualKey: 'scalp-dry',
      },
      {
        id: 'normal-scalp-care-routine',
        heading: '3. Normal Scalp Care Routine',
        paragraphs: [
          'A normal scalp usually feels comfortable without excessive oiliness or dryness. Follow a simple routine with a mild shampoo and a suitable conditioner for your hair lengths.',
        ],
        imageAlt: 'Normal scalp care routine with mild shampoo and conditioner',
        imageTopicKey: 'scalp-routine-normal',
        visualKey: 'scalp-normal',
      },
      {
        id: 'sensitive-scalp-care-routine',
        heading: '4. Sensitive Scalp Care Routine',
        paragraphs: [
          'A sensitive scalp may experience itching, redness or irritation from certain products. Choose gentle, preferably fragrance-free products and avoid products that cause discomfort.',
        ],
        imageAlt: 'Sensitive scalp care routine with gentle fragrance-free products',
        imageTopicKey: 'scalp-routine-sensitive',
        visualKey: 'scalp-sensitive',
      },
    ],
    conclusionHeading: 'Conclusion',
    conclusionParagraphs: [
      'Understanding your scalp type helps you choose the right shampoo and hair care routine. Keep your routine simple and consistent. If irritation, itching or flaking continues, consult a dermatologist.',
    ],
    seoTitle: 'Scalp Care Routine for Oily, Dry, Normal and Sensitive Scalp | GORGEOUS',
    metaDescription:
      'Explore simple scalp care routines tailored for oily, dry, normal and sensitive scalp types to keep your scalp clean, comfortable and healthy-looking.',
    keywords: {
      primary: 'Scalp care routine',
      secondary: 'Scalp care routine for oily dry normal and sensitive scalp',
      related: ['Oily scalp care routine', 'Dry scalp care routine', 'Sensitive scalp care routine'],
    },
    readTimeMinutes: 2,
    publishedAt: '2026-12-01',
    featured: false,
    latestOrder: 3,
  },

  // =========================================================================
  // MAKEUP → FACE (2 Articles)
  // =========================================================================
  {
    id: 'makeup-skin-tones',
    slug: 'understanding-skin-tones-and-undertones',
    category: 'makeup',
    subcategory: 'face',
    subcategoryPath: ['Makeup', 'Face'],
    title: 'Understanding Skin Tones and Undertones: A Complete Guide for Choosing Makeup',
    excerpt:
      "Choosing the right makeup starts with understanding your skin tone and undertone. Skin tone describes how light or deep your complexion looks, while undertone describes the natural colour quality beneath the skin's surface.",
    coverImage: '/assets/aistudio/makeup-types_of_skin_tones.card_290dd403.png',
    coverImageAlt:
      'Six women representing Fair, Light, Light-Medium, Medium, Medium-Deep and Deep skin tones',
    coverObjectPosition: 'object-center',
    coverAspect: 'landscape',
    introParagraphs: [
      "Choosing the right makeup starts with understanding your skin tone and undertone. Skin tone describes how light or deep your complexion looks, while undertone describes the natural colour quality beneath the skin's surface. Both are important when selecting foundation, concealer and compact powder.",
    ],
    sections: [
      {
        id: 'different-skin-tone-categories',
        heading: '1. Different Skin Tone Categories',
        paragraphs: ['Skin tones can be described using six common categories:'],
        listType: 'ordered',
        listItems: [
          { term: 'Fair (Porcelain or Ivory):', description: 'Very light complexion.' },
          {
            term: 'Light (Light Beige):',
            description: 'Light complexion, slightly deeper than fair.',
          },
          {
            term: 'Light-Medium (Beige):',
            description: 'Between light and medium complexion.',
          },
          {
            term: 'Medium (Medium Beige or Tan):',
            description: 'A moderate depth of complexion.',
          },
          {
            term: 'Medium-Deep (Deep Tan):',
            description: 'Deeper than medium, with a richer brown appearance.',
          },
          {
            term: 'Deep (Rich Brown):',
            description: 'A deeper, rich brown complexion.',
          },
        ],
        closingParagraphs: [
          'These are descriptive categories, not strict divisions. Skin tones naturally form a continuous range, and different makeup brands may use different shade names.',
        ],
        imageAlt: 'Six descriptive skin tone categories from Fair to Deep',
        imageTopicKey: 'makeup-skin-tone-categories',
        visualKey: 'skin-tones',
      },
      {
        id: 'what-is-a-skin-undertone',
        heading: '2. What Is a Skin Undertone?',
        paragraphs: [
          'Undertone is the natural colour quality beneath the visible surface of your skin. It does not describe whether your skin is fair or dark.',
          'For example, two people can both have medium skin tones, but one may have a golden appearance while the other has a pinkish appearance. Their skin depth is similar, but their undertones are different.',
          'There are four commonly used undertone descriptions:',
        ],
        listType: 'unordered',
        listItems: [
          { term: 'Warm:', description: 'Golden, yellow or peach-like undertones.' },
          { term: 'Cool:', description: 'Pink, rosy or bluish undertones.' },
          { term: 'Neutral:', description: 'A balance of warm and cool undertones.' },
          { term: 'Olive:', description: 'A subtle greenish or grey-green appearance.' },
        ],
        imageAlt: 'Warm, cool, neutral and olive skin undertone descriptions',
        imageTopicKey: 'makeup-skin-undertones',
        visualKey: 'undertone',
      },
      {
        id: 'how-to-identify-your-skin-undertone',
        heading: '3. How to Identify Your Skin Undertone',
        paragraphs: [
          'Check your face and neck together in natural daylight. Notice whether your complexion looks more golden, pinkish, balanced or olive.',
          'You can also compare gold and silver jewellery against your skin for additional clues. However, these tests are not definitive.',
        ],
        imageAlt: 'Checking face and neck in natural daylight to identify skin undertone',
        imageTopicKey: 'makeup-identify-undertone',
        visualKey: 'undertone-identify',
      },
      {
        id: 'how-to-choose-the-right-foundation-shade',
        heading: '4. How to Choose the Right Foundation Shade',
        paragraphs: [
          'Choosing foundation involves matching two things: your skin tone (depth) and your undertone (colour quality).',
          'For example, if you have medium skin with a warm undertone, look for a medium-warm or golden foundation shade.',
          'Test two or three foundation shades along your jawline and compare them with your neck in natural daylight. Choose the shade that blends most naturally with both.',
        ],
        imageAlt: 'Testing foundation shades along the jawline in natural daylight',
        imageTopicKey: 'makeup-choose-foundation-shade',
        visualKey: 'foundation-match',
      },
    ],
    conclusionHeading: 'Conclusion',
    conclusionParagraphs: [
      'Understanding your skin tone and undertone makes choosing makeup easier. Once you identify both, you can select foundation, concealer and compact powder that complement your natural complexion.',
    ],
    seoTitle: 'Understanding Skin Tones and Undertones: Makeup Guide | GORGEOUS',
    metaDescription:
      'Learn how to identify your skin tone and undertone — warm, cool, neutral or olive — and choose the right foundation, concealer and powder shade.',
    keywords: {
      primary: 'How to identify your skin tone',
      secondary: 'How to find your skin undertone',
      related: [
        'Different skin tones',
        'Warm cool and neutral undertones',
        'How to choose foundation shade',
      ],
    },
    readTimeMinutes: 4,
    publishedAt: '2026-12-01',
    featured: true,
    latestOrder: 7,
  },

  {
    id: 'makeup-beginner-routine',
    slug: 'step-by-step-face-makeup-routine-for-beginners',
    category: 'makeup',
    subcategory: 'face',
    subcategoryPath: ['Makeup', 'Face'],
    title: 'Step-by-Step Face Makeup Routine for Beginners: 10 Easy Steps',
    excerpt:
      'Applying makeup can feel confusing when you are a beginner. However, following the correct order makes the process easier. Each product has a different purpose, from preparing your skin to adding colour and a natural glow.',
    coverImage: '/assets/aistudio/makeup-step_by_step.card_be5a2dad.jpg',
    coverImageAlt:
      'Editorial portrait surrounded by essential face makeup products including compact powder, brush and lip gloss',
    coverObjectPosition: 'object-[50%_26%]',
    coverAspect: 'portrait',
    introParagraphs: [
      'Applying makeup can feel confusing when you are a beginner. However, following the correct order makes the process easier. Each product has a different purpose, from preparing your skin to adding colour and a natural glow. Here is a simple ten-step face makeup routine to help you get started.',
    ],
    sections: [
      {
        id: 'makeup-step-1-cleanser',
        heading: '1. Cleanser',
        paragraphs: [
          'Start by washing your face with a gentle cleanser to remove dirt, excess oil and impurities. Take a small amount of cleanser and gently massage it over your damp face using your fingertips in circular motions. Pay attention to areas around your nose, forehead and chin. Rinse with water and pat your face dry with a clean, soft towel. Clean skin provides a fresh base for makeup.',
        ],
        imageAlt: 'Gentle cleanser step to create a fresh base before face makeup',
        imageTopicKey: 'makeup-step-cleanser',
        visualKey: 'cleanse',
      },
      {
        id: 'makeup-step-2-moisturizer',
        heading: '2. Moisturizer',
        paragraphs: [
          'Apply a moisturizer suitable for your skin type to keep your skin hydrated and comfortable. Take a small amount and gently spread it over your face and neck using your fingertips. Massage lightly until it is absorbed. Moisturizer helps prevent dryness and allows makeup to sit more smoothly on your skin. Give it a little time to absorb before applying the next product.',
        ],
        imageAlt: 'Hydrating moisturizer applied smoothly before face makeup',
        imageTopicKey: 'makeup-step-moisturizer',
        visualKey: 'moisturizer',
      },
      {
        id: 'makeup-step-3-sunscreen',
        heading: '3. Sunscreen',
        paragraphs: [
          'For daytime makeup, apply a broad-spectrum sunscreen with SPF 30 or higher after moisturizer. Use enough to cover your face, neck and other exposed areas. Spread it evenly and allow it to settle before applying makeup. Sunscreen helps protect your skin from harmful UV rays.',
        ],
        imageAlt: 'Broad-spectrum SPF 30 sunscreen step for daytime makeup',
        imageTopicKey: 'makeup-step-sunscreen',
        visualKey: 'sunscreen',
      },
      {
        id: 'makeup-step-4-primer',
        heading: '4. Primer',
        paragraphs: [
          "Primer is an optional step that helps prepare your skin for foundation. Apply a small amount, concentrating on areas where makeup tends to fade or pores are more visible. Gently spread it over your face and allow it to settle. Choose a primer according to your skin's needs.",
        ],
        imageAlt: 'Optional face primer applied to smooth skin before foundation',
        imageTopicKey: 'makeup-step-primer',
        visualKey: 'primer',
      },
      {
        id: 'makeup-step-5-foundation',
        heading: '5. Foundation',
        paragraphs: [
          'Foundation helps create a more even-looking skin tone. Choose a shade that matches both your skin depth and undertone. Apply a small amount to your forehead, cheeks, nose and chin. Blend gently using a makeup sponge or brush, moving outward for an even finish. Add more only where needed.',
        ],
        imageAlt: 'Foundation applied and blended outward for an even finish',
        imageTopicKey: 'makeup-step-foundation',
        visualKey: 'foundation',
      },
      {
        id: 'makeup-step-6-concealer',
        heading: '6. Concealer',
        paragraphs: [
          'Concealer helps cover areas that need extra coverage, such as dark circles, blemishes and dark spots. Choose a shade that suits the area you want to cover. Apply small dots under your eyes or directly over blemishes. Gently tap and blend using your fingertip or a makeup sponge. Avoid rubbing, as this can disturb the foundation underneath.',
        ],
        imageAlt: 'Concealer tapped gently under eyes and over blemishes',
        imageTopicKey: 'makeup-step-concealer',
        visualKey: 'concealer',
      },
      {
        id: 'makeup-step-7-compact-powder',
        heading: '7. Compact Powder',
        paragraphs: [
          'Compact powder helps set foundation and concealer, reduce excess shine and keep makeup in place. Using a powder puff or brush, gently press or sweep a small amount over your face. Focus on areas that become oily, such as the forehead, nose and chin. Avoid applying too much powder to prevent a heavy appearance.',
        ],
        imageAlt: 'Compact powder pressed lightly to set foundation and reduce shine',
        imageTopicKey: 'makeup-step-compact-powder',
        visualKey: 'compact-powder',
      },
      {
        id: 'makeup-step-8-bronzer',
        heading: '8. Bronzer',
        paragraphs: [
          'Bronzer adds warmth and a sun-kissed appearance to your face. Choose a suitable shade and apply a small amount to areas where sunlight naturally falls, such as the forehead, cheekbones and jawline. Blend well using a fluffy brush to avoid visible lines. This step is optional for everyday makeup.',
        ],
        imageAlt: 'Bronzer blended lightly along cheekbones, forehead and jawline',
        imageTopicKey: 'makeup-step-bronzer',
        visualKey: 'bronzer',
      },
      {
        id: 'makeup-step-9-blush',
        heading: '9. Blush',
        paragraphs: [
          'Blush adds a healthy-looking touch of colour to your cheeks. Choose a shade that complements your skin tone. Smile gently and apply a small amount to the apples of your cheeks, blending upward toward your temples. Build the colour gradually instead of applying too much at once.',
        ],
        imageAlt: 'Blush applied to the apples of the cheeks and blended upward',
        imageTopicKey: 'makeup-step-blush',
        visualKey: 'blush',
      },
      {
        id: 'makeup-step-10-highlighter',
        heading: '10. Highlighter',
        paragraphs: [
          'Highlighter adds a subtle glow to selected areas of your face. Apply a small amount to the tops of your cheekbones, bridge of your nose and brow bone. Blend gently with your fingertips or a makeup brush. Use a light hand for a natural finish.',
        ],
        imageAlt: 'Highlighter applied with a light hand to cheekbones and brow bone',
        imageTopicKey: 'makeup-step-highlighter',
        visualKey: 'highlighter',
      },
    ],
    conclusionHeading: 'Conclusion',
    conclusionParagraphs: [
      'Following these ten steps can help beginners understand the basic order of face makeup application. You do not need to use every product every day. For a simple everyday look, cleanser, moisturizer, sunscreen, foundation or concealer, and a little blush may be enough.',
      'Choose products that suit your skin type and preferences, and practise gently to find the look you enjoy.',
    ],
    seoTitle: 'Step-by-Step Face Makeup Routine for Beginners: 10 Steps | GORGEOUS',
    metaDescription:
      'Follow this simple 10-step face makeup routine for beginners covering cleanser, moisturizer, sunscreen, primer, foundation, concealer, powder, bronzer, blush and highlighter.',
    keywords: {
      primary: 'Step by step face makeup for beginners',
      secondary: 'Basic face makeup routine',
      related: [
        'How to apply makeup step by step',
        'Face makeup products for beginners',
        'Everyday face makeup routine',
      ],
    },
    readTimeMinutes: 5,
    publishedAt: '2026-12-01',
    featured: false,
    latestOrder: 8,
  },
];
