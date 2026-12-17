export type StorefrontFilterBrand = 'Saint Laurent' | 'Gucci';
export type CatalogBrand = 'Saint Laurent' | 'YSL Beauty' | 'Gucci' | 'Gucci Beauty';
export type CategorySlug = 'designer-bags' | 'makeup' | 'perfumes';

export interface ProductVariant {
  id: string;
  label: string;
  shadeName?: string;
  swatchHex?: string;
  sizeOrEdition?: string;
  priceInr: number | null;
  image: string;
  alt: string;
}

export interface ScentNotes {
  top: string[];
  heart: string[];
  base: string[];
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  subtitle: string;
  category: CategorySlug;
  categoryLabel: string;
  brand: CatalogBrand;
  filterBrand: StorefrontFilterBrand;
  description: string;
  editorialNote: string;
  officialUrl: string;
  priceSource: string;
  priceCheckedDate: string;
  featuredInEdit?: boolean;
  scentNotes?: ScentNotes;
  variants: ProductVariant[];
}

export interface EditorialScene {
  id: string;
  title: string;
  caption: string;
  image: string;
  alt: string;
  linkedCategory: CategorySlug;
}

export const BRAND_FILTER_MAP: Record<CatalogBrand, StorefrontFilterBrand> = {
  'Saint Laurent': 'Saint Laurent',
  'YSL Beauty': 'Saint Laurent',
  'Gucci': 'Gucci',
  'Gucci Beauty': 'Gucci',
};

export const HERO_STILL_LIFE = {
  image:
    'https://images.unsplash.com/photo-1596462502278-27bfdc403348?auto=format&fit=crop&w=1400&q=85',
  alt: 'Luxury perfume flacon, crimson lipstick, and structured leather styling on soft blush satin',
  secondaryImage:
    'https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=1200&q=85',
  secondaryAlt: 'Structured black leather handbag in warm editorial studio light',
};

export const CATEGORY_TILES: Array<{
  slug: CategorySlug;
  title: string;
  eyebrow: string;
  blurb: string;
  image: string;
  alt: string;
}> = [
  {
    slug: 'makeup',
    title: 'Makeup',
    eyebrow: '01 · Luminous Pigments',
    blurb: 'Satin lipsticks, velvet cushions, and high-shine glosses curated from YSL Beauty and Gucci Beauty.',
    image:
      'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&w=1200&q=85',
    alt: 'Editorial beauty pigments and luxury cosmetic textures in soft studio light',
  },
  {
    slug: 'designer-bags',
    title: 'Designer Bags',
    eyebrow: '02 · Sculpted Leather',
    blurb: 'Architectural hobo silhouettes, monogram hardware, and supple calfskin icons from Saint Laurent and Gucci.',
    image:
      'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?auto=format&fit=crop&w=1200&q=85',
    alt: 'Structured luxury leather handbag crafted with fine stitching and hardware',
  },
  {
    slug: 'perfumes',
    title: 'Perfumes',
    eyebrow: '03 · Signature Scents',
    blurb: 'Floral-amber eau de parfums and botanical gardens composed to linger from morning to midnight.',
    image:
      'https://images.unsplash.com/photo-1541643600914-78b084683601?auto=format&fit=crop&w=1200&q=85',
    alt: 'Sculptural glass fragrance flacon resting on warm stone and linen',
  },
];

export const EDITORIAL_GALLERY: EditorialScene[] = [
  {
    id: 'ed-satin-atelier',
    title: 'Blush Satin & Velvet',
    caption: 'Tactile reflections across warm ivory and dusty rose silk.',
    image:
      'https://images.unsplash.com/photo-1512496015851-a90fb38ba796?auto=format&fit=crop&w=1200&q=85',
    alt: 'Luxury cosmetic compacts and brushes arranged on soft neutral linen',
    linkedCategory: 'makeup',
  },
  {
    id: 'ed-midnight-leather',
    title: 'After-Hours Calfskin',
    caption: 'Supple grain leather and quiet metallic hardware under evening light.',
    image:
      'https://images.unsplash.com/photo-1590874103328-eac38a683ce7?auto=format&fit=crop&w=1200&q=85',
    alt: 'Evening leather handbag styled against a warm neutral backdrop',
    linkedCategory: 'designer-bags',
  },
  {
    id: 'ed-amber-flacon',
    title: 'Glass, Light & Extract',
    caption: 'Luminous orange blossom, jasmine, and warm sandalwood trails.',
    image:
      'https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?auto=format&fit=crop&w=1200&q=85',
    alt: 'Minimalist luxury perfume bottle with warm amber glow',
    linkedCategory: 'perfumes',
  },
];

export const CATALOG: Product[] = [
  {
    id: 'sl-bag-le5a7',
    slug: 'saint-laurent-le-5-a-7-supple-small',
    name: 'Le 5 à 7 Supple Small',
    subtitle: 'Smooth leather shoulder bag with Cassandre hook',
    category: 'designer-bags',
    categoryLabel: 'Designer Bags',
    brand: 'Saint Laurent',
    filterBrand: 'Saint Laurent',
    description:
      'A sleek, crescent-inspired shoulder silhouette in smooth calfskin finished with the interlocking Cassandre leather tab closure and suede lining.',
    editorialNote: 'Effortless day-to-dinner drape with signature Saint Laurent poise.',
    officialUrl: 'https://www.ysl.com/en-in/shop-women-handbags-le-5-a-7',
    priceSource: 'Saint Laurent Official India Boutique (ysl.com/en-in)',
    priceCheckedDate: 'Dec 2026',
    featuredInEdit: true,
    variants: [
      {
        id: 'sl-5a7-noir',
        label: 'Noir · Small',
        shadeName: 'Noir',
        swatchHex: '#1D1A1B',
        sizeOrEdition: '23 × 13 × 6.5 cm',
        priceInr: 235000,
        image:
          'https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=1100&q=85',
        alt: 'Saint Laurent Le 5 à 7 Supple Small in Noir smooth leather',
      },
      {
        id: 'sl-5a7-rouge',
        label: 'Rouge Legion · Small',
        shadeName: 'Rouge Legion',
        swatchHex: '#651D35',
        sizeOrEdition: '23 × 13 × 6.5 cm',
        priceInr: 235000,
        image:
          'https://images.unsplash.com/photo-1590874103328-eac38a683ce7?auto=format&fit=crop&w=1100&q=85',
        alt: 'Saint Laurent Le 5 à 7 Supple Small in deep wine leather',
      },
    ],
  },
  {
    id: 'sl-bag-solferino',
    slug: 'saint-laurent-solferino-medium-box',
    name: 'Solferino Medium Satchel',
    subtitle: 'Box calfskin crossbody bag with Cassandre clasp',
    category: 'designer-bags',
    categoryLabel: 'Designer Bags',
    brand: 'Saint Laurent',
    filterBrand: 'Saint Laurent',
    description:
      'Structured box-calfskin satchel featuring an adjustable shoulder strap, gusseted compartments, and crisp metal Cassandre clasp.',
    editorialNote: 'Architectural lines built for sharp tailoring and everyday structure.',
    officialUrl: 'https://www.ysl.com/en-in/shop-women-handbags-solferino',
    priceSource: 'Saint Laurent Official India Boutique (ysl.com/en-in)',
    priceCheckedDate: 'Dec 2026',
    featuredInEdit: true,
    variants: [
      {
        id: 'sl-solf-noir',
        label: 'Noir · Medium',
        shadeName: 'Noir',
        swatchHex: '#241A1A',
        sizeOrEdition: '23 × 16 × 6 cm',
        priceInr: null,
        image:
          'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?auto=format&fit=crop&w=1100&q=85',
        alt: 'Saint Laurent Solferino Medium Satchel in black box calfskin',
      },
      {
        id: 'sl-solf-sand',
        label: 'Dark Beige · Medium',
        shadeName: 'Dark Beige',
        swatchHex: '#C5A888',
        sizeOrEdition: '23 × 16 × 6 cm',
        priceInr: null,
        image:
          'https://images.unsplash.com/photo-1566150905458-1bf1fc113f0d?auto=format&fit=crop&w=1100&q=85',
        alt: 'Saint Laurent Solferino Medium Satchel in warm beige leather',
      },
    ],
  },
  {
    id: 'gc-bag-jackie1961',
    slug: 'gucci-jackie-1961-small-shoulder-bag',
    name: 'Jackie 1961 Small Shoulder Bag',
    subtitle: 'Archival half-moon bag with piston closure',
    category: 'designer-bags',
    categoryLabel: 'Designer Bags',
    brand: 'Gucci',
    filterBrand: 'Gucci',
    description:
      'An enduring House icon defined by its curved hobo profile, detachable shoulder and crossbody straps, and signature silver- or gold-toned piston clasp.',
    editorialNote: 'An unmistakable archival curve balanced with modern versatility.',
    officialUrl: 'https://www.gucci.com/in/en/ca/women/handbags/shoulder-bags-for-women-c-women-handbags-shoulder-bags',
    priceSource: 'Gucci Official India Storefront (gucci.com/in/en)',
    priceCheckedDate: 'Dec 2026',
    featuredInEdit: true,
    variants: [
      {
        id: 'gc-jackie-black',
        label: 'Black Leather · Small',
        shadeName: 'Black',
        swatchHex: '#1F1B1C',
        sizeOrEdition: '27.5 × 19 × 4 cm',
        priceInr: 285000,
        image:
          'https://images.unsplash.com/photo-1591561954557-26941169b49e?auto=format&fit=crop&w=1100&q=85',
        alt: 'Gucci Jackie 1961 Small Shoulder Bag in black leather',
      },
      {
        id: 'gc-jackie-gg',
        label: 'GG Supreme & Brown · Small',
        shadeName: 'GG Supreme Brown',
        swatchHex: '#7A5438',
        sizeOrEdition: '27.5 × 19 × 4 cm',
        priceInr: 268000,
        image:
          'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?auto=format&fit=crop&w=1100&q=85',
        alt: 'Gucci Jackie 1961 Small Shoulder Bag in signature monogram and brown trim',
      },
    ],
  },
  {
    id: 'gc-bag-horsebit1955',
    slug: 'gucci-horsebit-1955-small-bag',
    name: 'Horsebit 1955 Small Bag',
    subtitle: 'Structured silhouette with double ring and bar hardware',
    category: 'designer-bags',
    categoryLabel: 'Designer Bags',
    brand: 'Gucci',
    filterBrand: 'Gucci',
    description:
      'Inspired by equestrian heritage, the Horsebit 1955 pairs clean geometric lines with an interior zip pocket, slip compartment, and adjustable strap.',
    editorialNote: 'Equestrian hardware distilled into a refined everyday companion.',
    officialUrl: 'https://www.gucci.com/in/en/ca/women/handbags/shoulder-bags-for-women-c-women-handbags-shoulder-bags',
    priceSource: 'Gucci Official India Storefront (gucci.com/in/en)',
    priceCheckedDate: 'Dec 2026',
    featuredInEdit: true,
    variants: [
      {
        id: 'gc-hb-wine',
        label: 'Rosso Ancora · Small',
        shadeName: 'Rosso Ancora',
        swatchHex: '#651D35',
        sizeOrEdition: '25 × 18 × 8 cm',
        priceInr: null,
        image:
          'https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=1100&q=85',
        alt: 'Gucci Horsebit 1955 Small Bag in deep wine leather',
      },
      {
        id: 'gc-hb-ivory',
        label: 'Porcelain Ivory · Small',
        shadeName: 'Porcelain Ivory',
        swatchHex: '#E8DFD1',
        sizeOrEdition: '25 × 18 × 8 cm',
        priceInr: null,
        image:
          'https://images.unsplash.com/photo-1590874103328-eac38a683ce7?auto=format&fit=crop&w=1100&q=85',
        alt: 'Gucci Horsebit 1955 Small Bag in ivory leather',
      },
    ],
  },
  {
    id: 'ysl-perfume-libre',
    slug: 'ysl-beauty-libre-eau-de-parfum',
    name: 'Libre Eau de Parfum',
    subtitle: 'Daring floral lavender & burning orange blossom',
    category: 'perfumes',
    categoryLabel: 'Perfumes',
    brand: 'YSL Beauty',
    filterBrand: 'Saint Laurent',
    description:
      'A tension-filled floral fragrance balancing cool French lavender essence against radiant Moroccan orange blossom, warm vanilla extract, and cedarwood.',
    editorialNote: 'Crisp aromatic freedom layered over glowing amber warmth.',
    officialUrl: 'https://www.yslbeauty.com/fragrance/women-fragrances/libre/',
    priceSource: 'YSL Beauty Official Fragrance Catalog (yslbeauty.com)',
    priceCheckedDate: 'Dec 2026',
    scentNotes: {
      top: ['French Lavender Essence', 'Mandarin Orange', 'Blackcurrant'],
      heart: ['Moroccan Orange Blossom', 'Jasmine Sambac', 'Lavender Diva'],
      base: ['Madagascar Vanilla Extract', 'Cedarwood', 'Ambergris Accord'],
    },
    variants: [
      {
        id: 'libre-50ml',
        label: '50 ml Eau de Parfum',
        shadeName: '50 ml Flacon',
        swatchHex: '#D8A25E',
        sizeOrEdition: '50 ml / 1.6 fl. oz.',
        priceInr: 11200,
        image:
          'https://images.unsplash.com/photo-1541643600914-78b084683601?auto=format&fit=crop&w=1100&q=85',
        alt: 'YSL Beauty Libre Eau de Parfum 50 ml sculptural bottle',
      },
      {
        id: 'libre-90ml',
        label: '90 ml Eau de Parfum',
        shadeName: '90 ml Flacon',
        swatchHex: '#B87D3B',
        sizeOrEdition: '90 ml / 3.0 fl. oz.',
        priceInr: 14800,
        image:
          'https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?auto=format&fit=crop&w=1100&q=85',
        alt: 'YSL Beauty Libre Eau de Parfum 90 ml edition bottle',
      },
    ],
  },
  {
    id: 'ysl-perfume-black-opium',
    slug: 'ysl-beauty-black-opium-eau-de-parfum',
    name: 'Black Opium Eau de Parfum',
    subtitle: 'Adrenaline black coffee & luminous white florals',
    category: 'perfumes',
    categoryLabel: 'Perfumes',
    brand: 'YSL Beauty',
    filterBrand: 'Saint Laurent',
    description:
      'An addictive evening signature blending dark roasted coffee accord with white jasmine, orange blossom petals, and creamy vanilla bean.',
    editorialNote: 'Velvety espresso warmth sparked with white-flower radiance.',
    officialUrl: 'https://www.yslbeauty.com/fragrance/women-fragrances/black-opium/',
    priceSource: 'YSL Beauty Official Fragrance Catalog (yslbeauty.com)',
    priceCheckedDate: 'Dec 2026',
    scentNotes: {
      top: ['Black Coffee Accord', 'Pink Pepper', 'Pear'],
      heart: ['Jasmine Sambac', 'Orange Blossom', 'Bitter Almond'],
      base: ['Vanilla Bean', 'Patchouli', 'Cedarwood'],
    },
    variants: [
      {
        id: 'bo-50ml',
        label: '50 ml Eau de Parfum',
        shadeName: '50 ml Midnight Sparkle',
        swatchHex: '#3B232A',
        sizeOrEdition: '50 ml / 1.6 fl. oz.',
        priceInr: 10800,
        image:
          'https://images.unsplash.com/photo-1588405748880-12d1d2a59f75?auto=format&fit=crop&w=1100&q=85',
        alt: 'YSL Beauty Black Opium Eau de Parfum 50 ml dark glass bottle',
      },
      {
        id: 'bo-90ml',
        label: '90 ml Eau de Parfum',
        shadeName: '90 ml Midnight Sparkle',
        swatchHex: '#241A1A',
        sizeOrEdition: '90 ml / 3.0 fl. oz.',
        priceInr: null,
        image:
          'https://images.unsplash.com/photo-1541643600914-78b084683601?auto=format&fit=crop&w=1100&q=85',
        alt: 'YSL Beauty Black Opium Eau de Parfum 90 ml bottle',
      },
    ],
  },
  {
    id: 'gc-perfume-bloom',
    slug: 'gucci-bloom-eau-de-parfum',
    name: 'Gucci Bloom Eau de Parfum',
    subtitle: 'Lush white floral bouquet of tuberose & rangoon creeper',
    category: 'perfumes',
    categoryLabel: 'Perfumes',
    brand: 'Gucci',
    filterBrand: 'Gucci',
    description:
      'Crafted to smell like a thriving walled garden in full bloom, combining natural tuberose, jasmine bud extract, and distinctive Rangoon creeper.',
    editorialNote: 'An unhurried botanical bloom in lacquered vintage powder pink.',
    officialUrl: 'https://www.gucci.com/in/en/ca/fragrances/fragrances-for-women/gucci-bloom',
    priceSource: 'Gucci Official India Fragrances (gucci.com/in/en)',
    priceCheckedDate: 'Dec 2026',
    scentNotes: {
      top: ['Rangoon Creeper', 'Green Mandarin Accord'],
      heart: ['Natural Tuberose', 'Jasmine Bud Extract'],
      base: ['Sandalwood', 'Orris Root', 'Warm Musks'],
    },
    variants: [
      {
        id: 'bloom-50ml',
        label: '50 ml Eau de Parfum',
        shadeName: '50 ml Lacquered Blush',
        swatchHex: '#E9C5CA',
        sizeOrEdition: '50 ml / 1.6 fl. oz.',
        priceInr: 10900,
        image:
          'https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?auto=format&fit=crop&w=1100&q=85',
        alt: 'Gucci Bloom Eau de Parfum 50 ml lacquered bottle',
      },
      {
        id: 'bloom-100ml',
        label: '100 ml Eau de Parfum',
        shadeName: '100 ml Lacquered Blush',
        swatchHex: '#D8A7B1',
        sizeOrEdition: '100 ml / 3.3 fl. oz.',
        priceInr: 14500,
        image:
          'https://images.unsplash.com/photo-1588405748880-12d1d2a59f75?auto=format&fit=crop&w=1100&q=85',
        alt: 'Gucci Bloom Eau de Parfum 100 ml bottle',
      },
    ],
  },
  {
    id: 'gc-perfume-flora-orchid',
    slug: 'gucci-flora-gorgeous-orchid-eau-de-parfum',
    name: 'Flora Gorgeous Orchid Eau de Parfum',
    subtitle: 'Sunlit vanilla orchid & crisp marine ozone accord',
    category: 'perfumes',
    categoryLabel: 'Perfumes',
    brand: 'Gucci',
    filterBrand: 'Gucci',
    description:
      'The first ozonic gourmand floral in the Flora collection, pairing creamy vanilla orchid with an airy marine breeze and sunlit warmth.',
    editorialNote: 'Airy sunlit petals meeting creamy vanilla orchid depth.',
    officialUrl: 'https://www.gucci.com/in/en/ca/fragrances/fragrances-for-women/flora-by-gucci',
    priceSource: 'Gucci Official India Fragrances (gucci.com/in/en)',
    priceCheckedDate: 'Dec 2026',
    scentNotes: {
      top: ['Vanilla Orchid', 'Breezy Marine Accord'],
      heart: ['Sunlit Floral Petals', 'Soft Dew'],
      base: ['Warm Vanilla Bean', 'Sandalwood Mist'],
    },
    variants: [
      {
        id: 'flora-orchid-50ml',
        label: '50 ml Eau de Parfum',
        shadeName: '50 ml Yellow Lacquer',
        swatchHex: '#E5C158',
        sizeOrEdition: '50 ml / 1.6 fl. oz.',
        priceInr: null,
        image:
          'https://images.unsplash.com/photo-1541643600914-78b084683601?auto=format&fit=crop&w=1100&q=85',
        alt: 'Gucci Flora Gorgeous Orchid Eau de Parfum 50 ml bottle',
      },
      {
        id: 'flora-orchid-100ml',
        label: '100 ml Eau de Parfum',
        shadeName: '100 ml Yellow Lacquer',
        swatchHex: '#CFA638',
        sizeOrEdition: '100 ml / 3.3 fl. oz.',
        priceInr: null,
        image:
          'https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?auto=format&fit=crop&w=1100&q=85',
        alt: 'Gucci Flora Gorgeous Orchid Eau de Parfum 100 ml bottle',
      },
    ],
  },
  {
    id: 'ysl-makeup-rouge-pur-couture',
    slug: 'ysl-beauty-rouge-pur-couture-satin-lipstick',
    name: 'Rouge Pur Couture Satin Lipstick',
    subtitle: 'High-pigment couture satin lip colour with ceramides',
    category: 'makeup',
    categoryLabel: 'Makeup',
    brand: 'YSL Beauty',
    filterBrand: 'Saint Laurent',
    description:
      'Couture satin finish lipstick infused with caring floral extracts and ceramides for cushiony comfort and vivid single-stroke colour payoff.',
    editorialNote: 'Rich couture pigment with a luminous, weightless satin sheen.',
    officialUrl: 'https://www.yslbeauty.com/makeup/lip-makeup/lipstick/',
    priceSource: 'YSL Beauty Official Makeup Catalog (yslbeauty.com)',
    priceCheckedDate: 'Dec 2026',
    featuredInEdit: true,
    variants: [
      {
        id: 'rpc-rm',
        label: 'RM · Rouge Muse',
        shadeName: 'RM · Rouge Muse',
        swatchHex: '#7A1C32',
        sizeOrEdition: '3.4 g Satin Bullet',
        priceInr: 4200,
        image:
          'https://images.unsplash.com/photo-1586495777744-4413f21062fa?auto=format&fit=crop&w=1100&q=85',
        alt: 'YSL Beauty Rouge Pur Couture Satin Lipstick in deep crimson Rouge Muse',
      },
      {
        id: 'rpc-n8',
        label: 'N8 · Rose Blazer',
        shadeName: 'N8 · Rose Blazer',
        swatchHex: '#C86D7C',
        sizeOrEdition: '3.4 g Satin Bullet',
        priceInr: 4200,
        image:
          'https://images.unsplash.com/photo-1596462502278-27bfdc403348?auto=format&fit=crop&w=1100&q=85',
        alt: 'YSL Beauty Rouge Pur Couture Satin Lipstick in Rose Blazer',
      },
      {
        id: 'rpc-n6',
        label: 'N6 · Rosewood Beat',
        shadeName: 'N6 · Rosewood Beat',
        swatchHex: '#9E474E',
        sizeOrEdition: '3.4 g Satin Bullet',
        priceInr: 4200,
        image:
          'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&w=1100&q=85',
        alt: 'YSL Beauty Rouge Pur Couture Satin Lipstick in Rosewood Beat',
      },
    ],
  },
  {
    id: 'ysl-makeup-touche-eclat-glow',
    slug: 'ysl-beauty-touche-eclat-glow-in-cushion',
    name: 'Touche Éclat Glow-In Cushion',
    subtitle: 'Luminous mesh cushion foundation for lit-from-within radiance',
    category: 'makeup',
    categoryLabel: 'Makeup',
    brand: 'YSL Beauty',
    filterBrand: 'Saint Laurent',
    description:
      'Breathable cushion compact delivering buildable medium coverage, hydration, and a dewy champagne glow without heaviness.',
    editorialNote: 'Fresh, dewy complexion light captured in a travel-ready compact.',
    officialUrl: 'https://www.yslbeauty.com/makeup/face-makeup/foundation/',
    priceSource: 'YSL Beauty Official Makeup Catalog (yslbeauty.com)',
    priceCheckedDate: 'Dec 2026',
    featuredInEdit: true,
    variants: [
      {
        id: 'te-b20',
        label: 'B20 · Ivory',
        shadeName: 'B20 · Ivory',
        swatchHex: '#E7C7AE',
        sizeOrEdition: '14 g Cushion Compact',
        priceInr: null,
        image:
          'https://images.unsplash.com/photo-1512496015851-a90fb38ba796?auto=format&fit=crop&w=1100&q=85',
        alt: 'YSL Beauty Touche Éclat Glow-In Cushion compact in Ivory B20',
      },
      {
        id: 'te-b40',
        label: 'B40 · Sand',
        shadeName: 'B40 · Sand',
        swatchHex: '#D2A682',
        sizeOrEdition: '14 g Cushion Compact',
        priceInr: null,
        image:
          'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&w=1100&q=85',
        alt: 'YSL Beauty Touche Éclat Glow-In Cushion compact in Sand B40',
      },
    ],
  },
  {
    id: 'gc-makeup-rouge-a-levres',
    slug: 'gucci-beauty-rouge-a-levres-voile-lipstick',
    name: 'Rouge à Lèvres Voile Lipstick',
    subtitle: 'Sheer luminous lipstick in vintage-inspired shades',
    category: 'makeup',
    categoryLabel: 'Makeup',
    brand: 'Gucci Beauty',
    filterBrand: 'Gucci',
    description:
      'A sheer, moisturizing lipstick that melts onto lips with a dewy finish and buildable tint, housed in a pastel floral-printed gold tube.',
    editorialNote: 'Soft-focus botanical tint with a delicate vintage glaze.',
    officialUrl: 'https://www.gucci.com/in/en/ca/beauty/makeup/lipsticks-for-women-c-beauty-lipsticks',
    priceSource: 'Gucci Official India Beauty (gucci.com/in/en)',
    priceCheckedDate: 'Dec 2026',
    featuredInEdit: true,
    variants: [
      {
        id: 'ral-203',
        label: '203 · Mildred Rose',
        shadeName: '203 · Mildred Rose',
        swatchHex: '#B85D68',
        sizeOrEdition: '3.5 g Sheer Lipstick',
        priceInr: 4100,
        image:
          'https://images.unsplash.com/photo-1586495777744-4413f21062fa?auto=format&fit=crop&w=1100&q=85',
        alt: 'Gucci Beauty Rouge à Lèvres Voile Lipstick in Mildred Rose 203',
      },
      {
        id: 'ral-505',
        label: '505 · Janet Rust',
        shadeName: '505 · Janet Rust',
        swatchHex: '#8E353B',
        sizeOrEdition: '3.5 g Sheer Lipstick',
        priceInr: 4100,
        image:
          'https://images.unsplash.com/photo-1596462502278-27bfdc403348?auto=format&fit=crop&w=1100&q=85',
        alt: 'Gucci Beauty Rouge à Lèvres Voile Lipstick in Janet Rust 505',
      },
    ],
  },
  {
    id: 'gc-makeup-eclat-de-beaute',
    slug: 'gucci-beauty-eclat-de-beaute-effets-lumiere',
    name: 'Éclat de Beauté Effet Lumière',
    subtitle: 'Multi-use gel gloss for cheeks, eyes, and lips',
    category: 'makeup',
    categoryLabel: 'Makeup',
    brand: 'Gucci Beauty',
    filterBrand: 'Gucci',
    description:
      'A glistening transparent gel balm infused with reflective micro-pearls to add glass-like radiance across cheekbones, lids, and lips.',
    editorialNote: 'Weightless liquid sheen that catches warm editorial highlights.',
    officialUrl: 'https://www.gucci.com/in/en/ca/beauty/makeup/face-for-women-c-beauty-face',
    priceSource: 'Gucci Official India Beauty (gucci.com/in/en)',
    priceCheckedDate: 'Dec 2026',
    featuredInEdit: true,
    variants: [
      {
        id: 'edb-01',
        label: '01 · Transparent Glow',
        shadeName: '01 · Transparent Glow',
        swatchHex: '#E9C5CA',
        sizeOrEdition: '20 g Multi-Use Gel',
        priceInr: 4650,
        image:
          'https://images.unsplash.com/photo-1512496015851-a90fb38ba796?auto=format&fit=crop&w=1100&q=85',
        alt: 'Gucci Beauty Éclat de Beauté Effet Lumière multi-use gel gloss',
      },
      {
        id: 'edb-02',
        label: '02 · Golden Dew',
        shadeName: '02 · Golden Dew',
        swatchHex: '#DFB679',
        sizeOrEdition: '20 g Multi-Use Gel',
        priceInr: 4650,
        image:
          'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&w=1100&q=85',
        alt: 'Gucci Beauty Éclat de Beauté Effet Lumière in Golden Dew',
      },
    ],
  },
];

export function formatInr(amount: number): string {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(amount);
}
