import type { CoutureFinishKey } from '../three/proceduralTextures';

// 12 Locally imported bespoke studio photographs (unique per primary section/card)
import ankaraCollectionImg from '../assets/images/ankara_tailored_collection_1797328369950.jpg';
import agbadaCollectionImg from '../assets/images/agbada_royal_collection_1797328368655.jpg';
import senatorCollectionImg from '../assets/images/senator_collection_portrait_1797328845949.jpg';
import corporateCollectionImg from '../assets/images/corporate_suit_collection_1797328847052.jpg';
import womensLuxuryCollectionImg from '../assets/images/womens_luxury_collection_1797328847023.jpg';
import casualLinenCollectionImg from '../assets/images/casual_linen_collection_1797328849045.jpg';
import minimalSenatorBannerImg from '../assets/images/minimal_senator_banner_1797328367828.jpg';
import womensLuxuryBannerImg from '../assets/images/womens_luxury_banner_1797328369888.jpg';
import heritageCraftStoryImg from '../assets/images/heritage_atelier_craft_1797328369361.jpg';
import corporateStudioStoryImg from '../assets/images/corporate_tailoring_studio_1797328369139.jpg';
import confidenceStoryImg from '../assets/images/story_confidence_portrait_1797328848798.jpg';
import agbadaProductImg from '../assets/images/agbada_product_flatlay_1797328847323.jpg';

export const SECTION_BANNER_IMAGES = {
  minimalSenator: minimalSenatorBannerImg,
  womensLuxury: womensLuxuryBannerImg,
};

export interface CollectionItem {
  id: string;
  name: string;
  category: 'Traditional' | 'Corporate' | 'Luxury & Casual';
  desc: string;
  longDesc: string;
  fabric: string;
  priceNgn: number;
  image: string;
  finishKey: CoutureFinishKey;
}

export interface ProductPiece {
  id: string;
  name: string;
  collection: string;
  category: 'Traditional' | 'Corporate' | 'Luxury & Casual';
  priceNgn: number;
  originalPriceNgn?: number;
  editionNote?: string;
  fabric: string;
  desc: string;
  image: string;
}

export interface LookbookEntry {
  id: string;
  title: string;
  collection: string;
  season: string;
  notes: string;
  image: string;
  priceNgn: number;
}

export interface StoryChapter {
  id: string;
  chapter: string;
  title: string;
  summary: string;
  fullText: string;
  image: string;
}

export interface InstagramTile {
  id: string;
  title: string;
  image: string;
}

export interface ClientReview {
  id: string;
  name: string;
  role: string;
  location: string;
  collection: string;
  quote: string;
  rating: number;
}

export const COLLECTIONS: CollectionItem[] = [
  {
    id: 'col-ankara',
    name: 'Ankara Collection',
    category: 'Traditional',
    desc: 'Vibrant prints, timeless culture.',
    longDesc:
      'Hand-selected 100% cotton Nigerian wax prints tailored into structured contemporary silhouettes, tailored jackets, and fluid evening pieces.',
    fabric: 'Authentic Wax-Print Cotton & Silk Lining',
    priceNgn: 145000,
    image: ankaraCollectionImg,
    finishKey: 'ankara',
  },
  {
    id: 'col-agbada',
    name: 'Agbada Collection',
    category: 'Traditional',
    desc: 'The mark of distinction.',
    longDesc:
      'Three-piece grand ceremonial Agbada ensembles featuring dense hand-guided metallic thread chest embroidery and crisp architectural drape.',
    fabric: 'Heavyweight Aso-Oke & Austrian Damask',
    priceNgn: 380000,
    image: agbadaCollectionImg,
    finishKey: 'agbada',
  },
  {
    id: 'col-senator',
    name: 'Senator Collection',
    category: 'Traditional',
    desc: 'Simple, sharp, sophisticated.',
    longDesc:
      'Razor-sharp Senator kaftan and trouser sets engineered for modern executives, cultural receptions, and effortless evening presence.',
    fabric: 'Fine Cashmere-Blend & Nigerian Wool',
    priceNgn: 195000,
    image: senatorCollectionImg,
    finishKey: 'corporate',
  },
  {
    id: 'col-corporate',
    name: 'Corporate Collection',
    category: 'Corporate',
    desc: 'Professional elegance redefined.',
    longDesc:
      'Bespoke two-piece and three-piece boardroom tailoring crafted with breathable tropical-weight wool and subtle heritage lapel details.',
    fabric: 'Super 130s Tropical Merino Wool',
    priceNgn: 290000,
    image: corporateCollectionImg,
    finishKey: 'corporate',
  },
  {
    id: 'col-womens-luxury',
    name: "Women's Luxury Collection",
    category: 'Luxury & Casual',
    desc: 'Grace in every drape.',
    longDesc:
      'Sculpted silk boubous, structured Ankara blazers, and architectural evening gowns designed to command attention with poise.',
    fabric: 'Mulberry Silk, Crepe & Metallic Organza',
    priceNgn: 240000,
    image: womensLuxuryCollectionImg,
    finishKey: 'luxury',
  },
  {
    id: 'col-casual',
    name: 'Casual Collection',
    category: 'Luxury & Casual',
    desc: 'Effortless style for every day.',
    longDesc:
      'Relaxed resort shirts, linen-cotton lounge sets, and subtle patterned overshirts built for weekend refinement.',
    fabric: 'Breathable Belgian Linen & Organic Cotton',
    priceNgn: 95000,
    image: casualLinenCollectionImg,
    finishKey: 'ankara',
  },
];

export const FEATURED_PRODUCTS: ProductPiece[] = [
  {
    id: 'prod-1',
    name: 'Oba Gold-Embroidered Agbada',
    collection: 'Agbada Collection',
    category: 'Traditional',
    priceNgn: 380000,
    originalPriceNgn: 430000,
    editionNote: 'Signature Series',
    fabric: 'Hand-loomed Damask · Gold Thread',
    desc: 'Grand ceremonial three-piece Agbada with geometric chest embroidery and tailored sokoto trousers.',
    image: agbadaProductImg,
  },
  {
    id: 'prod-2',
    name: 'Victoria Island Executive Suit',
    collection: 'Corporate Collection',
    category: 'Corporate',
    priceNgn: 295000,
    editionNote: 'Tailored Fit',
    fabric: 'Super 130s Wool · Silk Lapel',
    desc: 'Double-breasted charcoal pinstripe suit cut for commanding boardroom silhouettes.',
    image:
      'https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=900&q=85',
  },
  {
    id: 'prod-3',
    name: 'Eko Heritage Patterned Blazer',
    collection: 'Ankara Collection',
    category: 'Traditional',
    priceNgn: 165000,
    originalPriceNgn: 190000,
    editionNote: 'Limited Run',
    fabric: '100% Wax Cotton · Bemberg Lining',
    desc: 'Structured single-breasted blazer fusing rich heritage patterns with Savile Row lapels.',
    image:
      'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?auto=format&fit=crop&w=900&q=85',
  },
  {
    id: 'prod-4',
    name: 'Zaria Minimal Senator Set',
    collection: 'Senator Collection',
    category: 'Traditional',
    priceNgn: 185000,
    fabric: 'Italian Cashmere-Cotton',
    desc: 'Clean concealed-placket tunic paired with precision-tapered trousers and metallic cufflinks.',
    image:
      'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=900&q=85',
  },
  {
    id: 'prod-5',
    name: 'Adunni Draped Silk Gown',
    collection: "Women's Luxury Collection",
    category: 'Luxury & Casual',
    priceNgn: 260000,
    editionNote: 'Atelier Piece',
    fabric: 'Champagne Mulberry Silk',
    desc: 'Fluid architectural drape with hand-pleated shoulder detailing and bespoke waist sash.',
    image:
      'https://images.unsplash.com/photo-1566174053879-31528523f8ae?auto=format&fit=crop&w=900&q=85',
  },
  {
    id: 'prod-6',
    name: 'Lekki Linen Resort Shirt',
    collection: 'Casual Collection',
    category: 'Luxury & Casual',
    priceNgn: 110000,
    fabric: 'Belgian Linen · Mother-of-Pearl',
    desc: 'Relaxed camp-collar shirt and tailored trousers for sunlit coastal evenings.',
    image:
      'https://images.unsplash.com/photo-1596755094514-f87e34085b2c?auto=format&fit=crop&w=900&q=85',
  },
  {
    id: 'prod-7',
    name: 'Abuja Midnight Tuxedo',
    collection: 'Corporate Collection',
    category: 'Corporate',
    priceNgn: 340000,
    originalPriceNgn: 385000,
    editionNote: 'Black Tie',
    fabric: 'Barathea Wool · Satin Peak Lapel',
    desc: 'Evening dinner jacket with hand-finished satin facing and bespoke monogram interior.',
    image:
      'https://images.unsplash.com/photo-1594938298603-c8148c4dae35?auto=format&fit=crop&w=900&q=85',
  },
  {
    id: 'prod-8',
    name: 'Ifa Woven Silk Ensemble',
    collection: "Women's Luxury Collection",
    category: 'Luxury & Casual',
    priceNgn: 225000,
    fabric: 'Artisanal Silk & Aso-Oke Trim',
    desc: 'Full-length flowing silk silhouette accented with hand-woven gold thread border trim.',
    image:
      'https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?auto=format&fit=crop&w=900&q=85',
  },
];

export const LOOKBOOK_ENTRIES: LookbookEntry[] = [
  {
    id: 'look-1',
    title: 'Savile Lagos Structured Overcoat',
    collection: 'Corporate Collection',
    season: 'Executive 2026',
    notes: 'Ikoyi Architectural Editorial · Hand-basted lapel and tropical wool lining.',
    image:
      'https://images.unsplash.com/photo-1618886614638-80e3c103d31a?auto=format&fit=crop&w=900&q=85',
    priceNgn: 310000,
  },
  {
    id: 'look-2',
    title: 'Ivory Atelier Women’s Silhouette',
    collection: "Women's Luxury Collection",
    season: 'Atelier 2026',
    notes: 'Victoria Island Gallery Opening · Crisp tailored drape with sculpted collar.',
    image:
      'https://images.unsplash.com/photo-1581044777550-4cfa60707c03?auto=format&fit=crop&w=900&q=85',
    priceNgn: 245000,
  },
  {
    id: 'look-3',
    title: 'Eko Contemporary Street Couture',
    collection: 'Casual Collection',
    season: 'Resort 2026',
    notes: 'Relaxed silhouette cut in breathable organic cotton twill.',
    image:
      'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=900&q=85',
    priceNgn: 135000,
  },
  {
    id: 'look-4',
    title: 'Abuja Gala Formal Cut',
    collection: 'Corporate Collection',
    season: 'Executive 2026',
    notes: 'Midnight tailored three-piece ensemble with tonal silk tie.',
    image:
      'https://images.unsplash.com/photo-1617137968427-85924c800a22?auto=format&fit=crop&w=900&q=85',
    priceNgn: 295000,
  },
  {
    id: 'look-5',
    title: 'Golden Hour Women’s Editorial',
    collection: "Women's Luxury Collection",
    season: 'Atelier 2026',
    notes: 'Warm-toned layered tailoring crafted for daylight receptions.',
    image:
      'https://images.unsplash.com/photo-1469334031218-e382a71b716b?auto=format&fit=crop&w=900&q=85',
    priceNgn: 220000,
  },
  {
    id: 'look-6',
    title: 'Lekki Weekend Tailored Knit',
    collection: 'Casual Collection',
    season: 'Resort 2026',
    notes: 'Lightweight weekend outerwear paired with pleated wool trousers.',
    image:
      'https://images.unsplash.com/photo-1552374196-1ab2a1c593e8?auto=format&fit=crop&w=900&q=85',
    priceNgn: 125000,
  },
  {
    id: 'look-7',
    title: 'Heritage Runway Monochrome',
    collection: 'Senator Collection',
    season: 'Atelier 2026',
    notes: 'Minimalist tailored drape photographed in natural studio daylight.',
    image:
      'https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&w=900&q=85',
    priceNgn: 260000,
  },
  {
    id: 'look-8',
    title: 'Artisan Patterned Shirt Edit',
    collection: 'Ankara Collection',
    season: 'Heritage 2026',
    notes: 'Vibrant bespoke shirting finished with mother-of-pearl buttons.',
    image:
      'https://images.unsplash.com/photo-1589310243389-96a5483213a8?auto=format&fit=crop&w=900&q=85',
    priceNgn: 115000,
  },
];

export const STORY_CHAPTERS: StoryChapter[] = [
  {
    id: 'story-1',
    chapter: '01 · Heritage',
    title: 'Our Journey & Inspired By Nigerian Culture',
    summary: 'Founded in excellence, inspired by tradition — weaving heritage into every thread.',
    fullText:
      'From our flagship Lagos workroom, Daniel Clothings honors centuries of West African textile mastery. Each Agbada, Ankara, and Aso-Oke weave is sourced from master artisans and shaped with contemporary pattern architecture.',
    image: heritageCraftStoryImg,
  },
  {
    id: 'story-2',
    chapter: '02 · Precision',
    title: 'Modern Corporate Excellence',
    summary: 'Crafted for the leaders of tomorrow across Lagos, London, and Abuja.',
    fullText:
      'Our corporate and Senator tailoring studio pairs breathable Super 130s wool with canvas chest construction that molds to your posture over time—delivering sharp boardroom authority from morning briefings to evening galas.',
    image: corporateStudioStoryImg,
  },
  {
    id: 'story-3',
    chapter: '03 · Presence',
    title: 'Designed For Confidence',
    summary: 'Elegance that empowers every entrance, celebration, and milestone.',
    fullText:
      'Every fitting at Daniel Clothings begins with posture, movement, and proportion. Whether commissioning a bespoke wedding Agbada or selecting a ready-to-wear silk ensemble, our promise remains unchanged: fashion crafted for confidence.',
    image: confidenceStoryImg,
  },
];

export const INSTAGRAM_TILES: InstagramTile[] = [
  {
    id: 'ig-1',
    title: 'Hand-Loomed Textiles & Fabric Rolls',
    image:
      'https://images.unsplash.com/photo-1558171813-4c088753af8f?auto=format&fit=crop&w=800&q=85',
  },
  {
    id: 'ig-2',
    title: 'Lagos Flagship Garment Rack',
    image:
      'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=800&q=85',
  },
  {
    id: 'ig-3',
    title: 'Bespoke Tailoring Showroom',
    image:
      'https://images.unsplash.com/photo-1441984904996-e0b6ba687e04?auto=format&fit=crop&w=800&q=85',
  },
  {
    id: 'ig-4',
    title: 'Curated Atelier Wardrobe Edit',
    image:
      'https://images.unsplash.com/photo-1558769132-cb1aea458c5e?auto=format&fit=crop&w=800&q=85',
  },
];

export const CLIENT_REVIEWS: ClientReview[] = [
  {
    id: 'rev-1',
    name: 'Chidi Okafor',
    role: 'Managing Partner',
    location: 'Victoria Island, Lagos',
    collection: 'Corporate Collection',
    quote: 'Outstanding quality and excellent customer service. The fit was perfect.',
    rating: 5,
  },
  {
    id: 'rev-2',
    name: 'Amina Bello',
    role: 'Creative Director',
    location: 'Maitama, Abuja',
    collection: "Women's Luxury Collection",
    quote: 'Daniel Clothings exceeded my expectations. Elegant and professional.',
    rating: 5,
  },
  {
    id: 'rev-3',
    name: 'Tunde Adeyemi',
    role: 'Principal Architect',
    location: 'Ikoyi, Lagos',
    collection: 'Agbada Collection',
    quote: 'Beautiful traditional attire. I received compliments throughout the event.',
    rating: 5,
  },
  {
    id: 'rev-4',
    name: 'Ngozi Eze',
    role: 'Investment Banker',
    location: 'London & Lagos',
    collection: 'Senator Collection',
    quote: 'The craftsmanship is exceptional. Every stitch feels intentional and enduring.',
    rating: 5,
  },
];

export function formatNgn(amount: number): string {
  return `₦${amount.toLocaleString('en-NG')}`;
}
