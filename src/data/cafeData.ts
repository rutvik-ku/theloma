import type { ChapterId, DietaryTag } from './menuData';

export const CAFE_INFO = {
  brandName: 'The Loma - Cafe & Kitchen',
  wordmark: 'THE LOMA',
  subtitle: 'CAFE & KITCHEN',
  owner: 'Premal',
  address: 'Kanchanganga Society, Market Yard, Gultekadi, Pune, Maharashtra 411037',
  neighborhood: 'Market Yard, Gultekadi, Pune',
  phoneDisplay: '072195 59959',
  phoneHref: 'tel:+917219559959',
  whatsappNumber: '917219559959',
  hoursDisplay: '10:00 AM – 11:00 PM',
  hoursShort: 'Open Daily · 10 AM – 11 PM',
  openHour: 10,
  closeHour: 23,
  rating: '4.4',
  reviewCount: 92,
  avgCost: '₹400–600 per person',
  taglineLine1: 'Life happens.',
  taglineLine2: 'Coffee helps.',
  mapsUrl: 'https://maps.app.goo.gl/3XcPiyuu1FEtzE887',
  instagramLabel: '@thelomacafeandkitchen',
  instagramUrl: 'https://www.instagram.com/thelomacafeandkitchen/',
};

export const STORY_HIGHLIGHTS = [
  { value: '4.4★ · 92', label: 'Google Reviews' },
  { value: '100%', label: 'Pure Vegetarian' },
  { value: 'J & V', label: 'Jain & Vegan Friendly' },
  { value: '18-Hr', label: 'Cold Brew Steep' },
  { value: '10–11', label: 'Open Daily' },
];

export interface SignatureItem {
  id: string;
  menuItemId: string;
  chapterId: ChapterId;
  name: string;
  price: string;
  note: string;
  tags?: DietaryTag[];
  image: string;
  alt: string;
  category: string;
}

export const SIGNATURE_ITEMS: SignatureItem[] = [
  {
    id: 'sig-coconut-cloud',
    menuItemId: 'coconut-cloud-cold-brew',
    chapterId: 'beverages',
    name: 'Coconut Cloud Cold Brew',
    price: '₹350',
    note: '18-hr cold brew, whipped coconut-vanilla foam',
    image: '/images/real-coconut-cloud.png',
    alt: 'Real Coconut Cloud Cold Brew topped with whipped coconut-vanilla foam in a ribbed rocks glass at The Loma',
    category: 'The Loma Signatures',
  },
  {
    id: 'sig-hot-chocolate',
    menuItemId: 'classic-hot-chocolate',
    chapterId: 'beverages',
    name: 'Classic Hot Chocolate',
    price: '₹320',
    note: 'In-house Belgian dark chocolate ganache',
    image: '/images/real-hot-chocolate.png',
    alt: 'Real Classic Hot Chocolate served beside The Loma engraved terracotta planter',
    category: 'Hot Chocolates',
  },
  {
    id: 'sig-latte-sage',
    menuItemId: 'latte',
    chapterId: 'beverages',
    name: 'Silky House Latte',
    price: '₹240',
    note: 'Espresso & steamed milk in olive-sage stoneware',
    image: '/images/real-latte-sage.png',
    alt: 'Real hot latte with rosetta latte art in a speckled olive-sage ceramic cup at The Loma',
    category: 'Classic Hot Coffee',
  },
  {
    id: 'sig-mocha-frappe',
    menuItemId: 'mocha-frappe',
    chapterId: 'beverages',
    name: 'Mocha Frappe',
    price: '₹350',
    note: 'Blended Belgian chocolate, whipped cream & shavings',
    image: '/images/real-mocha-frappe.png',
    alt: 'Real iced Mocha Frappe topped with whipped cream and dark chocolate shavings on a walnut tray',
    category: 'Frappes',
  },
  {
    id: 'sig-citrus-cooler',
    menuItemId: 'classic-lemonade',
    chapterId: 'beverages',
    name: 'House Coolers',
    price: '₹260+',
    note: 'Refreshing citrus & spiced-rim house pours',
    image: '/images/real-citrus-cooler.png',
    alt: 'Real golden iced citrus cooler with spiced rim in a short ribbed glass at The Loma',
    category: 'Coolers',
  },
  {
    id: 'sig-evenings',
    menuItemId: 'vietnamese-phin-coffee',
    chapterId: 'beverages',
    name: 'The Loma After Dusk',
    price: '10–11 PM',
    note: 'Warm fairy lights, rattan glow & late pours',
    image: '/images/real-evening-hall.png',
    alt: 'Real evening interior view of The Loma lit by warm fairy lights and rattan pendants',
    category: 'Atmosphere',
  },
];

export interface CafePhoto {
  id: string;
  image: string;
  alt: string;
  caption: string;
  category: 'Spaces' | 'Coffee' | 'Kitchen' | 'Details';
  aspectRatio: number;
  row: 1 | 2 | 3;
}

export const CAFE_PHOTOS: CafePhoto[] = [
  // Row 1 — Signature Spaces & Evening Glow
  {
    id: 'photo-main-hall',
    image: '/images/gallery/gallery-main-hall.jpg',
    alt: 'The Loma main hall at dusk with rattan pendants, arched wooden shutter art, and terracotta lounge seating',
    caption: 'Main Hall · Evening Glow',
    category: 'Spaces',
    aspectRatio: 1.51,
    row: 1,
  },
  {
    id: 'photo-exterior-sign',
    image: '/images/gallery/gallery-exterior-sign.jpg',
    alt: 'Lit storefront sign reading The Loma Cafe and Kitchen beneath warm fairy lights',
    caption: 'Storefront at Dusk',
    category: 'Spaces',
    aspectRatio: 0.68,
    row: 1,
  },
  {
    id: 'photo-mezzanine-loft',
    image: '/images/gallery/gallery-mezzanine-loft.jpg',
    alt: 'Upstairs mezzanine loft seating with cane chairs, oak tables, and minimalist wall hoops',
    caption: 'Upstairs Mezzanine Loft',
    category: 'Spaces',
    aspectRatio: 0.85,
    row: 1,
  },

  // Row 2 — Coffee Bar, Craft & Signature Pasta
  {
    id: 'photo-pasta-glass',
    image: '/images/gallery/gallery-pasta-glass.jpg',
    alt: 'Signature pasta presented beneath an inverted wine glass dusted with grated cheese and garlic bread',
    caption: 'Signature Glass Pasta',
    category: 'Kitchen',
    aspectRatio: 0.86,
    row: 2,
  },
  {
    id: 'photo-coffee-bar',
    image: '/images/gallery/gallery-coffee-bar.jpg',
    alt: 'The Loma terracotta coffee counter with brass lettering, slatted wood ceiling, and Life happens Coffee helps quote',
    caption: 'The Terracotta Coffee Bar',
    category: 'Coffee',
    aspectRatio: 1.51,
    row: 2,
  },
  {
    id: 'photo-stairwell-art',
    image: '/images/gallery/gallery-stairwell-art.jpg',
    alt: 'Stairwell gallery wall featuring circular coffee brewing method sketches beneath woven rattan pendants',
    caption: 'Brewing Rituals Wall',
    category: 'Details',
    aspectRatio: 0.84,
    row: 2,
  },
  {
    id: 'photo-bar-banquette',
    image: '/images/gallery/gallery-bar-banquette.jpg',
    alt: 'Terracotta banquette seating facing the espresso bar under slatted timber ceiling',
    caption: 'Bar & Banquette Corner',
    category: 'Spaces',
    aspectRatio: 0.86,
    row: 2,
  },

  // Row 3 — Small Plates, Panini & Garden Patio
  {
    id: 'photo-paneer-bowl',
    image: '/images/gallery/gallery-paneer-bowl.jpg',
    alt: 'Charred paneer steaks arranged radially over green spinach pesto mash in a speckled sage ceramic bowl with golden dip',
    caption: 'Charred Paneer & Greens',
    category: 'Kitchen',
    aspectRatio: 0.85,
    row: 3,
  },
  {
    id: 'photo-panini-plate',
    image: '/images/gallery/gallery-panini-plate.jpg',
    alt: 'Multigrain grilled panini topped with seeds and cherry tomatoes served with crisp banana chips and two house dips',
    caption: 'Multigrain Grilled Panini',
    category: 'Kitchen',
    aspectRatio: 1.58,
    row: 3,
  },
  {
    id: 'photo-tasting-table',
    image: '/images/gallery/gallery-tasting-table.jpg',
    alt: 'Overhead view of oak table lined with colorful house dips and tasting bowls in front of The Loma terracotta partition',
    caption: 'House Tasting Table',
    category: 'Kitchen',
    aspectRatio: 0.85,
    row: 3,
  },
  {
    id: 'photo-outdoor-patio',
    image: '/images/gallery/gallery-outdoor-patio.jpg',
    alt: 'Outdoor patio seating beneath palm trees and canvas umbrella with woven chairs',
    caption: 'Garden Patio Seating',
    category: 'Spaces',
    aspectRatio: 0.87,
    row: 3,
  },
];

export const REVIEW_TOPICS = [
  { label: 'ambience', count: 23 },
  { label: 'matcha', count: 8 },
  { label: 'welcoming energy', count: 7 },
  { label: 'panini', count: 5 },
  { label: 'pink sauce pasta' },
  { label: 'Jain dishes' },
  { label: 'Vietnamese phin' },
  { label: 'avocado toast' },
];

export interface GuestQuote {
  id: string;
  quote: string;
  author: string;
  detail: string;
  dishNote: string;
}

export const GUEST_QUOTES: GuestQuote[] = [
  {
    id: 'q1',
    quote:
      'Walked in for a quick coffee and stayed two hours. The warm lighting, the rattan pendants, and that quiet mezzanine corner make it feel miles away from the Market Yard rush.',
    author: 'Pune Regular',
    detail: 'Verified Google Review',
    dishNote: 'Grilled Pesto Multigrain Panini · Iced Matcha Latte',
  },
  {
    id: 'q2',
    quote:
      'Finally a pure-veg cafe where Jain and Vegan dishes feel genuinely thoughtfully crafted instead of an afterthought. The Pink Sauce pasta and Khari Bruschetta are staples for our table.',
    author: 'Neighborhood Guest',
    detail: 'Verified Google Review',
    dishNote: 'Pink Sauce Pasta · Khari Bruschetta',
  },
  {
    id: 'q3',
    quote:
      'Premal and the team have built such genuinely welcoming energy here. Easily one of the smoothest Vietnamese Phin coffees in this part of Pune, served in the prettiest sage ceramics.',
    author: 'Weekend Visitor',
    detail: 'Verified Google Review',
    dishNote: 'The Vietnamese Phin · Coconut Cloud Cold Brew',
  },
];

export const TIME_SLOTS = [
  '10:00 AM',
  '10:30 AM',
  '11:00 AM',
  '11:30 AM',
  '12:00 PM',
  '12:30 PM',
  '1:00 PM',
  '1:30 PM',
  '2:00 PM',
  '3:00 PM',
  '4:00 PM',
  '5:00 PM',
  '5:30 PM',
  '6:00 PM',
  '6:30 PM',
  '7:00 PM',
  '7:30 PM',
  '8:00 PM',
  '8:30 PM',
  '9:00 PM',
  '9:30 PM',
  '10:00 PM',
];
