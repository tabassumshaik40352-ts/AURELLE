export type CollectionCategory =
  | 'All'
  | 'Aquamarine Collection'
  | 'Diamond Collection'
  | 'Elegant Rings'
  | 'Timeless Necklaces'
  | 'Fine Earrings'
  | 'Signature Jewellery';

export interface ProductSpec {
  label: string;
  value: string;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  subtitle: string;
  collection: CollectionCategory;
  categories: CollectionCategory[];
  priceDisplay: string;
  isFeatured?: boolean;
  shortDescription: string;
  fullDescription: string;
  image: string;
  gallery: { src: string; caption: string }[];
  sizes: string[];
  specifications: ProductSpec[];
  careInfo: string[];
  deliveryInfo: string;
  returnPolicy: string;
}

const imgPath = (file: string) => `${import.meta.env.BASE_URL}images/${file}`;

export const COLLECTION_FILTERS: CollectionCategory[] = [
  'All',
  'Aquamarine Collection',
  'Diamond Collection',
  'Elegant Rings',
  'Timeless Necklaces',
  'Fine Earrings',
  'Signature Jewellery',
];

export const PRODUCTS: Product[] = [
  {
    id: 'aurelle-aqua-halo-01',
    slug: 'aquamarine-halo-ring',
    name: 'Aquamarine Halo Ring',
    subtitle: 'THE AQUAMARINE COLLECTION',
    collection: 'Aquamarine Collection',
    categories: ['Aquamarine Collection', 'Elegant Rings', 'Signature Jewellery'],
    priceDisplay: 'Price Placeholder — Upon Inquiry',
    isFeatured: true,
    shortDescription:
      'Our signature cushion-cut aquamarine framed by a delicate diamond halo and split pavé band, celebrating timeless elegance.',
    fullDescription:
      'The Aquamarine Halo Ring embodies the essence of AURELLE: serene luminosity, balanced architectural proportions, and enduring grace. Centered with a luminous aquamarine framed by a finely proportioned diamond halo and a split pavé band, this signature piece is designed to capture light from every angle.',
    image: imgPath('aquamarine-halo-ring.jpg'),
    gallery: [
      {
        src: imgPath('aquamarine-halo-ring.jpg'),
        caption: 'Signature Aquamarine Halo Ring — Front Editorial View',
      },
      {
        src: imgPath('gemstones-macro.jpg'),
        caption: 'Gemstone Brilliance & Cut Study',
      },
      {
        src: imgPath('craftsmanship-macro.jpg'),
        caption: 'Fine Setting & Atelier Inspection',
      },
    ],
    sizes: [
      '48 (EU) / 4.5 (US)',
      '50 (EU) / 5.25 (US)',
      '52 (EU) / 6 (US)',
      '54 (EU) / 6.75 (US)',
      '56 (EU) / 7.5 (US)',
      '58 (EU) / 8.25 (US)',
    ],
    specifications: [
      { label: 'Collection', value: 'The Aquamarine Collection' },
      { label: 'Precious Metal', value: '[Metal & Purity Placeholder — To Be Confirmed]' },
      { label: 'Centre Gemstone', value: '[Natural Aquamarine — Carat & Origin Placeholder]' },
      { label: 'Halo & Band Stones', value: '[Diamond Halo & Split Pavé — Specification Placeholder]' },
      { label: 'Certification', value: '[Gemmological Certificate Placeholder — Available on Release]' },
    ],
    careInfo: [
      'Store individually in the provided AURELLE lined presentation box to prevent contact with other jewellery.',
      'Clean gently with lukewarm water, mild soap, and a soft-bristle brush; pat dry with a lint-free cloth.',
      'Avoid exposure to harsh household chemicals, perfumes, and extreme temperature changes.',
      'Schedule periodic complimentary inspections with an AURELLE specialist to check setting security.',
    ],
    deliveryInfo:
      'Complimentary insured courier delivery in signature AURELLE presentation packaging. [Exact dispatch & transit timeframes placeholder — confirmed at order confirmation.]',
    returnPolicy:
      'Unworn creations in original condition with all accompanying packaging and documentation may be returned or exchanged within our standard return window. [Exact return period placeholder — to be confirmed.]',
  },
  {
    id: 'aurelle-oval-solitaire-02',
    slug: 'celeste-oval-diamond-ring',
    name: 'Céleste Oval Diamond Ring',
    subtitle: 'THE DIAMOND COLLECTION',
    collection: 'Diamond Collection',
    categories: ['Diamond Collection', 'Elegant Rings', 'Signature Jewellery'],
    priceDisplay: 'Price Placeholder — Upon Inquiry',
    shortDescription:
      'An elongated oval silhouette resting on a refined pavé band, crafted for timeless poise and luminous brilliance.',
    fullDescription:
      'Designed with understated proportion and luminous clarity, the Céleste Oval Diamond Ring pairs an elongated oval centrepiece with a slender pavé-set band.',
    image: imgPath('oval-solitaire-ring.jpg'),
    gallery: [
      { src: imgPath('oval-solitaire-ring.jpg'), caption: 'Céleste Oval Diamond Ring' },
      { src: imgPath('craftsmanship-macro.jpg'), caption: 'Atelier Craftsmanship' },
    ],
    sizes: ['48 (EU) / 4.5 (US)', '50 (EU) / 5.25 (US)', '52 (EU) / 6 (US)', '54 (EU) / 6.75 (US)', '56 (EU) / 7.5 (US)'],
    specifications: [
      { label: 'Collection', value: 'The Diamond Collection' },
      { label: 'Precious Metal', value: '[Metal & Purity Placeholder — To Be Confirmed]' },
      { label: 'Centre Gemstone', value: '[Diamond Carat, Colour & Clarity Placeholder]' },
      { label: 'Certification', value: '[Certification Placeholder]' },
    ],
    careInfo: [
      'Keep in your AURELLE pouch or box when not worn.',
      'Clean gently with warm water and a soft cloth.',
    ],
    deliveryInfo: 'Complimentary insured delivery in AURELLE signature packaging. [Dispatch timeframe placeholder.]',
    returnPolicy: 'Eligible for return or exchange in unworn condition with original packaging. [Return terms placeholder.]',
  },
  {
    id: 'aurelle-aqua-pendant-03',
    slug: 'lumiere-aquamarine-pendant',
    name: 'Lumière Aquamarine Pendant',
    subtitle: 'TIMELESS NECKLACES',
    collection: 'Timeless Necklaces',
    categories: ['Aquamarine Collection', 'Timeless Necklaces', 'Signature Jewellery'],
    priceDisplay: 'Price Placeholder — Upon Inquiry',
    shortDescription:
      'A serene aquamarine pendant framed by delicate accent stones, suspended from a fine, luminous chain.',
    fullDescription:
      'Inspired by tranquil coastal light, the Lumière Aquamarine Pendant rests effortlessly at the collarbone, pairing a crisp step-cut aquamarine silhouette with a delicate halo.',
    image: imgPath('aquamarine-pendant.jpg'),
    gallery: [
      { src: imgPath('aquamarine-pendant.jpg'), caption: 'Lumière Aquamarine Pendant' },
      { src: imgPath('gemstones-macro.jpg'), caption: 'Gemstone Selection' },
    ],
    sizes: ['40 cm / 16 in', '45 cm / 18 in', '50 cm / 20 in'],
    specifications: [
      { label: 'Collection', value: 'Timeless Necklaces' },
      { label: 'Precious Metal', value: '[Metal & Purity Placeholder — To Be Confirmed]' },
      { label: 'Gemstone', value: '[Aquamarine & Accent Stones Placeholder]' },
      { label: 'Chain Length', value: '[Adjustable Chain Specification Placeholder]' },
    ],
    careInfo: [
      'Fasten the clasp before storing to prevent tangling.',
      'Wipe gently with a soft jewellery cloth after wear.',
    ],
    deliveryInfo: 'Complimentary insured delivery in AURELLE signature packaging. [Dispatch timeframe placeholder.]',
    returnPolicy: 'Eligible for return or exchange in unworn condition. [Return terms placeholder.]',
  },
  {
    id: 'aurelle-halo-earrings-04',
    slug: 'etoile-diamond-halo-earrings',
    name: 'Étoile Diamond Halo Earrings',
    subtitle: 'FINE EARRINGS',
    collection: 'Fine Earrings',
    categories: ['Diamond Collection', 'Fine Earrings', 'Signature Jewellery'],
    priceDisplay: 'Price Placeholder — Upon Inquiry',
    shortDescription:
      'Graceful pear-drop silhouettes framed in delicate halos, designed to move softly with every turn.',
    fullDescription:
      'The Étoile Diamond Halo Earrings balance delicate movement with refined brilliance, framing the face with subtle architectural grace.',
    image: imgPath('diamond-halo-earrings.jpg'),
    gallery: [
      { src: imgPath('diamond-halo-earrings.jpg'), caption: 'Étoile Diamond Halo Earrings' },
      { src: imgPath('craftsmanship-macro.jpg'), caption: 'Setting Detail' },
    ],
    sizes: ['Standard Post & Butterfly Back'],
    specifications: [
      { label: 'Collection', value: 'Fine Earrings' },
      { label: 'Precious Metal', value: '[Metal & Purity Placeholder — To Be Confirmed]' },
      { label: 'Gemstones', value: '[Diamond Carat & Cut Placeholder]' },
    ],
    careInfo: [
      'Store pairs separately to avoid scratching.',
      'Apply fragrance and hairspray prior to wearing.',
    ],
    deliveryInfo: 'Complimentary insured delivery in AURELLE signature packaging. [Dispatch timeframe placeholder.]',
    returnPolicy: 'Eligible for return or exchange in unworn condition. [Return terms placeholder.]',
  },
  {
    id: 'aurelle-tennis-bracelet-05',
    slug: 'serenite-pave-tennis-bracelet',
    name: 'Sérénité Pavé Tennis Bracelet',
    subtitle: 'SIGNATURE JEWELLERY',
    collection: 'Signature Jewellery',
    categories: ['Diamond Collection', 'Signature Jewellery'],
    priceDisplay: 'Price Placeholder — Upon Inquiry',
    shortDescription:
      'A fluid ribbon of continuous pavé-set stones crafted to drape effortlessly around the wrist.',
    fullDescription:
      'Articulated for fluid movement and luminous continuity, the Sérénité Pavé Tennis Bracelet is an enduring staple for both intimate milestones and everyday elegance.',
    image: imgPath('pave-tennis-bracelet.jpg'),
    gallery: [
      { src: imgPath('pave-tennis-bracelet.jpg'), caption: 'Sérénité Pavé Tennis Bracelet' },
      { src: imgPath('craftsmanship-macro.jpg'), caption: 'Articulated Link Craftsmanship' },
    ],
    sizes: ['16.5 cm / 6.5 in', '17.5 cm / 7.0 in', '18.5 cm / 7.3 in'],
    specifications: [
      { label: 'Collection', value: 'Signature Jewellery' },
      { label: 'Precious Metal', value: '[Metal & Purity Placeholder — To Be Confirmed]' },
      { label: 'Gemstones', value: '[Total Carat Weight & Clarity Placeholder]' },
      { label: 'Clasp', value: '[Integrated Safety Clasp Specification Placeholder]' },
    ],
    careInfo: [
      'Lay flat in your lined AURELLE box when not worn.',
      'Check clasp engagement before each wear.',
    ],
    deliveryInfo: 'Complimentary insured delivery in AURELLE signature packaging. [Dispatch timeframe placeholder.]',
    returnPolicy: 'Eligible for return or exchange in unworn condition. [Return terms placeholder.]',
  },
];

export const SOCIAL_PROOF_PLACEHOLDERS = [
  {
    id: 'sp-1',
    quote:
      '[Verified Client Testimonial Placeholder — Genuine client reflections on the Aquamarine Halo Ring and bespoke AURELLE experience will be published here upon launch.]',
    author: 'Verified Client — [Name Placeholder]',
    piece: 'Aquamarine Halo Ring',
    status: 'Placeholder for Verified Review',
  },
  {
    id: 'sp-2',
    quote:
      '[Verified Client Testimonial Placeholder — Authentic feedback regarding presentation, craftsmanship, and personal concierge care will appear here.]',
    author: 'Verified Client — [Name Placeholder]',
    piece: 'The Aquamarine Collection',
    status: 'Placeholder for Verified Review',
  },
  {
    id: 'sp-3',
    quote:
      '[Verified Client Testimonial Placeholder — Genuine milestone and gifting stories from AURELLE collectors will be featured here.]',
    author: 'Verified Client — [Name Placeholder]',
    piece: 'Signature Jewellery',
    status: 'Placeholder for Verified Review',
  },
];
