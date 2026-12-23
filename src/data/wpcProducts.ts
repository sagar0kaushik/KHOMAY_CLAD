export interface WpcProduct {
  id: string;
  code: string;
  name: string;
  sectionNumber: number;
  category: string;
  badge: string;
  primaryColorName: string;
  primaryColorHex: string;
  textures: string[];
  dimensions: {
    length: string;
    width: string;
    thickness: string;
    sqft?: string;
  };
  specs: string[];
  /** Primary image (first of images[] array) — used in modal and as fallback */
  image: string;
  /** All available images for this product — drives the hover slideshow */
  images: string[];
  cutawayImage?: string;
  cadImage?: string;
  description: string;
  application: string;
  installation: string;
  isCladdingPlaceholder?: boolean;
}

export interface WpcColorSwatch {
  id: string;
  name: string;
  code: string;
  hex: string;
  gradient: string;
  family: 'Teaks & Blondes' | 'Walnuts & Exotic Woods' | 'Architectural Monochromes';
  finishDescription: string;
  texturesAvailable: string[];
}

export const wpcSections = [
  'All Sections',
  '1. WPC Louvers - 4 Fluted',
  '2. WPC Louvers - 5 Fluted',
  '3. WPC Decking Co-Ex & Non-CoEx',
  '4. WPC Interlock Wall - Planks',
  '5. Deck Tiles (Wooden & Lining Groove)',
  '6. WPC Rafters',
] as const;

/* =========================================================================
   USER'S 12 MASTERBATCH WPC COLORS (EXACT PHYSICAL SAMPLES, ZERO WHITE)
========================================================================= */
export const wpcColorPalette: WpcColorSwatch[] = [
  {
    id: 'WPC-COL-01',
    name: 'BURMA TEAK',
    code: 'SW-BT101',
    hex: '#9E7B59',
    gradient: 'linear-gradient(145deg, #B58F69 0%, #9E7B59 55%, #7D5C3C 100%)',
    family: 'Teaks & Blondes',
    finishDescription: 'Warm golden amber teak tone with synchronous vertical grain pores. Authentic teak appearance with zero oiling required.',
    texturesAvailable: ['Co-Ex Shield', 'Non-CoEx', '3D Wood Grain', 'Lining Groove'],
  },
  {
    id: 'WPC-COL-02',
    name: 'WINE WALNUT',
    code: 'SW-WW102',
    hex: '#645552',
    gradient: 'linear-gradient(145deg, #786663 0%, #645552 55%, #4B3C3A 100%)',
    family: 'Walnuts & Exotic Woods',
    finishDescription: 'Sophisticated deep wine-tinted dark walnut. Rich undertones that bring dramatic depth to architectural elevations.',
    texturesAvailable: ['Co-Ex Shield', '3D Wood Grain', 'Lining Groove'],
  },
  {
    id: 'WPC-COL-03',
    name: 'ROSE WOOD',
    code: 'SW-RW103',
    hex: '#60443A',
    gradient: 'linear-gradient(145deg, #7A564A 0%, #60443A 55%, #462F27 100%)',
    family: 'Walnuts & Exotic Woods',
    finishDescription: 'Warm reddish-brown timber tone inspired by seasoned South American rosewood with subtle dark streak accents.',
    texturesAvailable: ['Co-Ex Shield', 'Non-CoEx', '3D Wood Grain'],
  },
  {
    id: 'WPC-COL-04',
    name: 'SYCA MORE',
    code: 'SW-SM104',
    hex: '#C6A077',
    gradient: 'linear-gradient(145deg, #DBB78E 0%, #C6A077 55%, #A88157 100%)',
    family: 'Teaks & Blondes',
    finishDescription: 'Luminous honey-blonde sycamore maple. Clean Scandinavian architectural character that reflects daylight softly.',
    texturesAvailable: ['Co-Ex Shield', '3D Wood Grain', 'Lining Groove'],
  },
  {
    id: 'WPC-COL-05',
    name: 'AFRICAN WALNUT',
    code: 'SW-AW105',
    hex: '#4F4841',
    gradient: 'linear-gradient(145deg, #635A52 0%, #4F4841 55%, #38322B 100%)',
    family: 'Walnuts & Exotic Woods',
    finishDescription: 'Smoky deep espresso dark brown with charcoal shadows. Formulated for high-contrast luxury exterior accents.',
    texturesAvailable: ['Co-Ex Shield', '3D Wood Grain', 'Lining Groove'],
  },
  {
    id: 'WPC-COL-06',
    name: 'IPE WOOD',
    code: 'SW-IW106',
    hex: '#887363',
    gradient: 'linear-gradient(145deg, #9E8878 0%, #887363 55%, #6B5749 100%)',
    family: 'Walnuts & Exotic Woods',
    finishDescription: 'Weathered Brazilian walnut / Ipe tone. Muted earthy grey-brown with organic timber grain character.',
    texturesAvailable: ['Co-Ex Shield', 'Non-CoEx', '3D Wood Grain'],
  },
  {
    id: 'WPC-COL-07',
    name: 'ASH GRAY',
    code: 'SW-AG107',
    hex: '#747473',
    gradient: 'linear-gradient(145deg, #8A8A89 0%, #747473 55%, #585857 100%)',
    family: 'Architectural Monochromes',
    finishDescription: 'Contemporary neutral slate ash grey. Engineered to coordinate with dark glass, exposed concrete, and black metal facades.',
    texturesAvailable: ['Co-Ex Shield', 'Lining Groove', '3D Wood Grain'],
  },
  {
    id: 'WPC-COL-08',
    name: 'DARK BLACK',
    code: 'SW-DB108',
    hex: '#3B3A39',
    gradient: 'linear-gradient(145deg, #4A4948 0%, #3B3A39 55%, #242322 100%)',
    family: 'Architectural Monochromes',
    finishDescription: 'Deep charcoal carbon-tinted black with subtle matte sheen. Ultra-high UV black pigments resistant to chalking.',
    texturesAvailable: ['Co-Ex Shield', 'Non-CoEx', 'Lining Groove'],
  },
  {
    id: 'WPC-COL-09',
    name: 'NATURAL TEAK',
    code: 'SW-NT109',
    hex: '#9A7C61',
    gradient: 'linear-gradient(145deg, #AF9175 0%, #9A7C61 55%, #7D6146 100%)',
    family: 'Teaks & Blondes',
    finishDescription: 'Classic warm mid-tone architectural teak. Replicates mature Asian teakwood heartwood with authentic radial grain.',
    texturesAvailable: ['Co-Ex Shield', 'Non-CoEx', '3D Wood Grain', 'Lining Groove'],
  },
  {
    id: 'WPC-COL-10',
    name: 'SILVER GRAY',
    code: 'SW-SG110',
    hex: '#71706C',
    gradient: 'linear-gradient(145deg, #878682 0%, #71706C 55%, #565551 100%)',
    family: 'Architectural Monochromes',
    finishDescription: 'Refined silver-grey weathered drift oak tone. Designed for coastal villas and minimalist urban residences.',
    texturesAvailable: ['Co-Ex Shield', 'Lining Groove', '3D Wood Grain'],
  },
  {
    id: 'WPC-COL-11',
    name: 'BLACK',
    code: 'SW-BK111',
    hex: '#2B2C2E',
    gradient: 'linear-gradient(145deg, #3A3B3D 0%, #2B2C2E 55%, #18191A 100%)',
    family: 'Architectural Monochromes',
    finishDescription: 'Pure architectural jet black. Provides crisp shadowlines and volumetric graphic framing on building envelopes.',
    texturesAvailable: ['Co-Ex Shield', 'Non-CoEx', 'Lining Groove', '3D Wood Grain'],
  },
  {
    id: 'WPC-COL-12',
    name: 'DEEP WOOD',
    code: 'SW-DW112',
    hex: '#B4AC96',
    gradient: 'linear-gradient(145deg, #C7C0AB 0%, #B4AC96 55%, #968D76 100%)',
    family: 'Teaks & Blondes',
    finishDescription: 'Distinguished pale weathered khaki deep wood tone. Subdued organic texture with micro-embossed grain.',
    texturesAvailable: ['Co-Ex Shield', '3D Wood Grain'],
  },
];

/* =========================================================================
   CATALOGUE PRODUCTS ORGANIZED BY THE USER'S 6 EXACT SECTIONS
   (EVERY PRODUCT SHOWN IN ONE CLEAN PRIMARY TONE AS REQUESTED)
========================================================================= */
export const wpcProducts: WpcProduct[] = [
  /* -----------------------------------------------------------------------
     1. WPC LOUVERS - 4 FLUTED
  ----------------------------------------------------------------------- */
  {
    id: 'WPC-SEC1-01',
    code: 'LOUV-4011',
    name: 'Four Star 4-Fluted Louver (Co-Ex Shield)',
    sectionNumber: 1,
    category: '1. WPC Louvers - 4 Fluted',
    badge: '360° CO-EXTRUDED SHIELD // 4-FLUTED',
    primaryColorName: 'Burma Teak',
    primaryColorHex: '#9E7B59',
    textures: ['Co-Ex Texture', '3D Wood Grain', 'Non-CoEx'],
    dimensions: {
      length: '2900 mm',
      width: '220 mm',
      thickness: '25 mm',
      sqft: '6.86 sq.ft / panel',
    },
    specs: [
      '4 Deep geometric flutes with bold shadow casting',
      '360° DuraGuard ShieldTech protective co-extruded capping',
      'Concealed stainless-steel clip interlocking groove',
      'UV 50+ anti-fade & 100% termite proof core',
    ],
    image: '/wpc/4fluted_1.webp',
    images: [
      '/wpc/4fluted_1.webp',
      '/wpc/4fluted_2.webp',
      '/wpc/4fluted_3.webp',
      '/wpc/4fluted_4.webp',
      '/wpc/4fluted_5.webp',
    ],
    cutawayImage: '/wpc/four-star-cutaway.webp',
    cadImage: '/wpc/four-star-cad.webp',
    description:
      'High-performance 4-fluted composite louver panel featuring 4 bold rectangular fins. Engineered with an impenetrable co-extruded outer shield that resists intense monsoon moisture, desert summer heat, and UV weathering without ever warping or fading.',
    application: 'Building facade fins, villa elevation screening, boundary feature walls, balcony privacy screens.',
    installation: 'Concealed tongue & groove clip system mounted onto GI/Aluminium sub-frame box sections.',
  },

  /* -----------------------------------------------------------------------
     2. WPC LOUVERS - 5 FLUTED
  ----------------------------------------------------------------------- */
  {
    id: 'WPC-SEC2-01',
    code: 'LOUV-5011',
    name: 'Five Star 5-Fluted Louver (Co-Ex Shield)',
    sectionNumber: 2,
    category: '2. WPC Louvers - 5 Fluted',
    badge: '360° CO-EXTRUDED SHIELD // 5-FLUTED',
    primaryColorName: 'Burma Teak',
    primaryColorHex: '#9E7B59',
    textures: ['Co-Ex Texture', '3D Wood Grain', 'Lining Groove'],
    dimensions: {
      length: '2900 mm',
      width: '220 mm',
      thickness: '25 mm',
      sqft: '6.86 sq.ft / panel',
    },
    specs: [
      '5 Refined micro-flutes with slender architectural rhythm',
      'Outer Shield Core protection over high-density inner core',
      'Concealed tongue-and-groove rainscreen interlock',
      'Class B1 fire retardancy & anti-corrosive composition',
    ],
    image: '/wpc/5fluted_1.webp',
    images: [
      '/wpc/5fluted_1.webp',
      '/wpc/5fluted_2.webp',
      '/wpc/5fluted_3.webp',
      '/wpc/5fluted_4.webp',
      '/wpc/5fluted_5.webp',
      '/wpc/5fluted_6.webp',
    ],
    cutawayImage: '/wpc/five-star-cutaway.webp',
    description:
      'Designed for contemporary architecture demanding refined vertical rhythm. Features 5 dense parallel flutes that create a sleek acoustic and thermal barrier across residential, hospitality, and commercial elevations.',
    application: 'Facade cladding, double-skin curtain accents, entry portals, cantilever ceilings & soffits.',
    installation: 'Concealed mechanical interlocking clips on aluminium runner channels at 400mm c/c spacing.',
  },
  {
    id: 'WPC-SEC2-02',
    code: 'LOUV-3011',
    name: 'Triotek & Hypo Triple-Fluted Architectural Louver',
    sectionNumber: 2,
    category: '2. WPC Louvers - 5 Fluted',
    badge: 'CHAMFERED PROFILES // 360° SHIELD',
    primaryColorName: 'Burma Teak',
    primaryColorHex: '#9E7B59',
    textures: ['Co-Ex Texture', '3D Wood Grain', 'Non-CoEx'],
    dimensions: {
      length: '2990 mm',
      width: '220 mm',
      thickness: '25 mm',
      sqft: '6.86 sq.ft / panel',
    },
    specs: [
      'Chamfered return walls for softer volumetric daylight gradient',
      'Extra-thick 25mm structural cross-section with stiffening ribs',
      'High wind-load deflection tolerance for elevated towers',
      'Zero maintenance — no annual varnishing or polyurethane coatings',
    ],
    image: '/wpc/hypo_louver_1.webp',
    images: [
      '/wpc/hypo_louver_1.webp',
      '/wpc/hypo_louver_2.webp',
      '/wpc/hypo_louver_3.webp',
      '/wpc/hypo_louver_4.webp',
      '/wpc/hypo_louver_5.webp',
    ],
    cutawayImage: '/wpc/four-star-cutaway.webp',
    description:
      'Engineered with angled chamfer returns that soften high-angle solar reflection while preserving crisp architectural verticality across grand elevations.',
    application: 'Large-scale commercial facades, clubhouse facades, terrace solar baffles.',
    installation: 'Concealed interlock fasteners with structural expansion slip margins.',
  },

  /* -----------------------------------------------------------------------
     3. WPC DECKING COEX AND NON-COEX
  ----------------------------------------------------------------------- */
  {
    id: 'WPC-SEC3-01',
    code: 'DECK-H1011',
    name: '2 Molds H-Deck (Rectangular Hollow Core) — Co-Ex & Non-CoEx',
    sectionNumber: 3,
    category: '3. WPC Decking Co-Ex & Non-CoEx',
    badge: '2 MOLDS DUAL-SIDE REVERSIBLE // H-DECK',
    primaryColorName: 'Burma Teak',
    primaryColorHex: '#9E7B59',
    textures: ['Co-Ex Texture', 'Non-CoEx', 'Lining Groove', '3D Wood Grain'],
    dimensions: {
      length: '2440 mm',
      width: '145 mm',
      thickness: '24 mm',
      sqft: '3.80 sq.ft / board',
    },
    specs: [
      'Dual-side reversible: Side 1 (Lining Groove) / Side 2 (Plank Groove)',
      'Available in both 360° Co-Ex ShieldTech and Non-CoEx Standard tiers',
      'Barefoot safe with high anti-slip wet coefficient (R11 rated)',
      'Heavy-duty 4-rectangular chamber structural core',
    ],
    image: '/wpc/decking_1.webp',
    images: [
      '/wpc/decking_1.webp',
      '/wpc/decking_2.webp',
      '/wpc/decking_3.webp',
      '/wpc/decking_4.webp',
    ],
    cutawayImage: '/wpc/h-deck-cutaway.webp',
    description:
      'Versatile 2-mold reversible decking board offering architects two distinct aesthetics in a single profile. Side 1 features precision micro-lining grooves for high-traction wet zones, while Side 2 offers classic wider grooved planks.',
    application: 'Swimming pool decks, rooftop lounges, garden patios, outdoor boardwalks, open verandas.',
    installation: 'Concealed POM/Stainless steel T-clips with 5mm expansion drainage gaps over WPC/Aluminium joists.',
  },
  {
    id: 'WPC-SEC3-02',
    code: 'DECK-O2011',
    name: '2 Molds O-Deck (Circular Hollow Core) — Co-Ex & Non-CoEx',
    sectionNumber: 3,
    category: '3. WPC Decking Co-Ex & Non-CoEx',
    badge: '8 CIRCULAR ARCHES // CO-EX & NON-COEX',
    primaryColorName: 'Burma Teak',
    primaryColorHex: '#9E7B59',
    textures: ['Co-Ex Texture', 'Non-CoEx', '3D Wood Grain', 'Lining Groove'],
    dimensions: {
      length: '2440 mm',
      width: '145 mm',
      thickness: '24 mm',
      sqft: '3.80 sq.ft / board',
    },
    specs: [
      '8 Circular hollow arches for superior point-load compression strength',
      'Reversible: Side 1 (Lining Grooves) / Side 2 (3D Embossed Wood Grain)',
      'High weathering capability & UV-resistant anti-fading polymer armour',
      'Low thermal conductivity — remains comfortable under direct summer sun',
    ],
    image: '/wpc/florence_1.webp',
    images: [
      '/wpc/florence_1.webp',
      '/wpc/florence_2.webp',
    ],
    cutawayImage: '/wpc/o-deck-cutaway.webp',
    description:
      'State-of-the-art circular hollow core design (O-Deck) providing maximum load-bearing resistance with minimal material weight. Dual-side finish allows switching between tactile 3D wood grain and linear anti-slip grooving.',
    application: 'Luxury residential villas, resort pool surrounds, hotel rooftop decks, landscaped terraces.',
    installation: 'Heavy-duty concealed clip fastening system on joists spaced at 350mm c/c.',
  },

  /* -----------------------------------------------------------------------
     4. WPC INTERLOCK WALL - PLANKS
  ----------------------------------------------------------------------- */
  {
    id: 'WPC-SEC4-01',
    code: 'WALL-PLK142',
    name: 'WPC Interlock Wall Planks (Exterior Cladding)',
    sectionNumber: 4,
    category: '4. WPC Interlock Wall - Planks',
    badge: 'TONGUE & GROOVE INTERLOCK // 360° SHIELD',
    primaryColorName: 'Burma Teak',
    primaryColorHex: '#9E7B59',
    textures: ['Co-Ex Texture', '3D Wood Grain', 'Non-CoEx'],
    dimensions: {
      length: '2900 mm',
      width: '142 mm',
      thickness: '20 mm',
      sqft: '4.43 sq.ft / plank',
    },
    specs: [
      'Precision tongue & groove concealed interlock with rain-channel drainage',
      'Co-extruded 360° shield capping resistant to moisture, rot and mold',
      'High impact resistance index & zero thermal expansion distortion',
      'Replaces perishable exterior timber with 25-year structural permanence',
    ],
    image: '/wpc/wallplank_1.webp',
    images: [
      '/wpc/wallplank_1.webp',
      '/wpc/wallplank_2.webp',
      '/wpc/wallplank_3.webp',
      '/wpc/wallplank_4.webp',
      '/wpc/wallplank_5.webp',
    ],
    description:
      'Seamless interlocking exterior wall cladding planks engineered for modern architectural envelopes. Precision interlock joint conceals all fasteners while creating a clean, water-shedding rainscreen envelope.',
    application: 'Full building envelopes, exterior boundary walls, architectural portal cladding, villa elevations.',
    installation: 'Concealed stainless steel starter and middle clips mounted to vertical framing.',
    isCladdingPlaceholder: true, // User directive: "leave the space for wall clading I will provide the images"
  },

  /* -----------------------------------------------------------------------
     5. DECK TILES WOODEN TEXTURE AND LINING GROOVE TEXTURE
  ----------------------------------------------------------------------- */
  {
    id: 'WPC-SEC5-01',
    code: 'TILE-3030',
    name: 'Modular Interlocking Deck Tiles (Wooden & Lining Groove)',
    sectionNumber: 5,
    category: '5. Deck Tiles (Wooden & Lining Groove)',
    badge: 'TOOL-FREE CLICK-LOCK // 300 × 300 MM',
    primaryColorName: 'Burma Teak',
    primaryColorHex: '#9E7B59',
    textures: ['3D Wood Grain Texture', 'Lining Groove Texture', 'Co-Ex Shield'],
    dimensions: {
      length: '300 mm',
      width: '300 mm',
      thickness: '22 mm',
      sqft: '0.97 sq.ft / tile',
    },
    specs: [
      'Dual surface texture choices: 3D Wooden Grain & Linear Lining Groove',
      'Heavy-duty polypropylene interlocking grid base with integrated drainage',
      'Tool-free 4-way click-lock modular snap assembly',
      'Zero standing water accumulation with 12mm elevated drainage base',
    ],
    image: '/wpc/deck_tile_1.webp',
    images: [
      '/wpc/deck_tile_1.webp',
      '/wpc/deck_tile_2.webp',
      '/wpc/deck_tile_3.webp',
    ],
    cutawayImage: '/wpc/h-deck-cutaway.webp',
    description:
      'Modular 300x300mm DIY click-lock deck tiles engineered for effortless installation over finished concrete floors. Available in both rich 3D Wooden Grain and anti-slip Lining Groove textures.',
    application: 'Balconies, high-rise apartment terraces, courtyard verandas, rooftop gardens, spa walkways.',
    installation: 'Tool-free interlocking snap grid laid directly over existing waterproofed floor.',
  },

  /* -----------------------------------------------------------------------
     6. WPC RAFTERS
  ----------------------------------------------------------------------- */
  {
    id: 'WPC-SEC6-01',
    code: 'RAFT-MULTI',
    name: 'Architectural WPC Rafters & Pergola Battens',
    sectionNumber: 6,
    category: '6. WPC Rafters',
    badge: 'REINFORCED HOLLOW CORE // CUSTOM SPANS',
    primaryColorName: 'Burma Teak',
    primaryColorHex: '#9E7B59',
    textures: ['Co-Ex Texture', '3D Wood Grain', 'Non-CoEx'],
    dimensions: {
      length: '2900 – 3600 mm (Custom up to 5800 mm)',
      width: '50 – 100 mm',
      thickness: '50 – 200 mm',
      sqft: 'Custom by section',
    },
    specs: [
      'Multi-profile sizes: 50x50mm, 75x50mm, 100x50mm, 150x50mm, 200x50mm',
      'Internal structural chamber for GI / Aluminium tube insertion',
      'Engineered for long unsupported spans without sagging or warping',
      'Class B1 fire resistance index with weather-sealed end caps',
    ],
    image: '/wpc/rafters_1.webp',
    images: [
      '/wpc/rafters_1.webp',
      '/wpc/rafters_2.webp',
      '/wpc/rafters_3.webp',
    ],
    description:
      'Substantial rectangular and square architectural rafters designed for pergolas, solar shading canopies, and suspended ceiling baffles. Internal structural sleeve allows insertion of steel tubes for wind deflection over massive open spans.',
    application: 'Pergola roofs, terrace canopies, solar brise-soleil screens, entrance portal canopies, ceiling beams.',
    installation: 'Internal structural GI/Aluminium insert with concealed end bracket anchors.',
  },
];
