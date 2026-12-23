export interface WpcHplProduct {
  id: string;
  studyLabel: string;
  materialType: 'WPC' | 'HPL';
  category: string;
  systemBadge: string;
  name: string;
  tier: string;
  specs: string[];
  image: string;
  filterCategory: string;
  description: string;
  application: string;
  dimensions: string;
}

export const wpcHplCategories = [
  'All Materials',
  'WPC',
  'HPL',
  'Exterior Cladding',
  'Fluted Louvers',
  'Timber Grains',
  'Stone & Concrete',
];

export const wpcHplProducts: WpcHplProduct[] = [
  {
    id: 'WH-001',
    studyLabel: 'MATERIAL STUDY / B1',
    materialType: 'HPL',
    category: 'HPL EXTERIOR CLADDING',
    systemBadge: 'HPL // COMPACT EXTERIOR',
    name: 'Slate Grey / Compact',
    tier: 'Architectural Grade',
    specs: ['8mm compact high-density core', 'Double-hardened acrylic resin surface', 'Extreme UV & thermal resistance'],
    image: 'https://images.unsplash.com/photo-1600585154526-990dced4db0d?w=800&q=80',
    filterCategory: 'Stone & Concrete',
    description: 'Non-porous high-pressure compact laminate offering superior resistance to weathering, UV degradation, and aggressive urban atmospheric conditions.',
    application: 'Commercial rain screens, educational building envelopes, high-traffic facades.',
    dimensions: 'Standard panel sizes 2440 x 1220mm / 3050 x 1300mm',
  },
  {
    id: 'WH-002',
    studyLabel: 'MATERIAL STUDY / B2',
    materialType: 'WPC',
    category: 'WPC FLUTED LOUVERS',
    systemBadge: 'WPC // CO-EXTRUDED',
    name: 'Charcoal / Fluted Louvers',
    tier: 'Premium Grade',
    specs: ['360° co-extruded polymer shield', 'Concealed clip lock system', 'Zero-paint zero-oil maintenance'],
    image: 'https://images.unsplash.com/photo-1600573472592-401b489a3cdc?w=800&q=80',
    filterCategory: 'Fluted Louvers',
    description: 'Deep fluted architectural louvers combining recycled hardwood fibers with engineered polymers, wrapped in a UV-resistant protective capping.',
    application: 'Facade shading fins, balcony privacy screens, architectural wall fluting.',
    dimensions: 'Profiles: 50x50mm, 100x50mm, custom fluted spans up to 3.0m',
  },
  {
    id: 'WH-003',
    studyLabel: 'MATERIAL STUDY / B3',
    materialType: 'HPL',
    category: 'TIMBER GRAINS',
    systemBadge: 'HPL // COMPACT EXTERIOR',
    name: 'American Oak / Grain',
    tier: 'Architectural Grade',
    specs: ['8mm - 10mm compact HPL', 'High-definition synchronous wood texture', 'Classified for exterior ventilated envelopes'],
    image: 'https://images.unsplash.com/photo-1600210492493-0946911f159a?w=800&q=80',
    filterCategory: 'Timber Grains',
    description: 'Realistic warm timber grain reproduction embedded inside thermosetting resins. Retains natural wood charm without splitting or warping.',
    application: 'Residential cladding, soffit lining, gate & entrance feature portals.',
    dimensions: '8mm, 10mm thickness options',
  },
  {
    id: 'WH-004',
    studyLabel: 'MATERIAL STUDY / B4',
    materialType: 'WPC',
    category: 'WPC EXTERIOR CLADDING',
    systemBadge: 'WPC // CO-EXTRUDED',
    name: 'Ipe / Exterior Siding',
    tier: 'Premium Grade',
    specs: ['Tongue & groove interlock', 'High termite and moisture barrier', 'Realistic textured wood grain'],
    image: 'https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?w=800&q=80',
    filterCategory: 'Timber Grains',
    description: 'Engineered WPC siding board delivering the rich, dense aesthetic of exotic Brazilian Ipe hardwood with modern dimensional stability.',
    application: 'Villa exterior envelopes, landscape feature walls, penthouse terrace claddings.',
    dimensions: '142mm width x 22mm depth x 2900mm length',
  },
  {
    id: 'WH-005',
    studyLabel: 'MATERIAL STUDY / B5',
    materialType: 'HPL',
    category: 'STONE & RAW CONCRETE',
    systemBadge: 'HPL // COMPACT EXTERIOR',
    name: 'Raw Concrete / Exposed',
    tier: 'Architectural Grade',
    specs: ['8mm compact HPL panel', 'Brutalist matte micro-textured feel', 'Impact & graffiti resistant'],
    image: 'https://images.unsplash.com/photo-1600607687644-aac4c3eac7f4?w=800&q=80',
    filterCategory: 'Stone & Concrete',
    description: 'Brutalist architectural concrete impression in an ultra-lightweight panel format that requires no heavy structural support.',
    application: 'Urban lofts, corporate headquarters, contemporary retail facades.',
    dimensions: 'Standard 8mm panels',
  },
  {
    id: 'WH-006',
    studyLabel: 'MATERIAL STUDY / B6',
    materialType: 'WPC',
    category: 'WPC FLUTED LOUVERS',
    systemBadge: 'WPC // CO-EXTRUDED',
    name: 'Driftwood / Coastal Louver',
    tier: 'Premium Grade',
    specs: ['Marine salt-spray resistant', 'Hollow extrusion with inner ribs', 'Low thermal expansion index'],
    image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&q=80',
    filterCategory: 'Fluted Louvers',
    description: 'Weathered silver-grey driftwood appearance specifically engineered for high-salinity and coastal sun environments.',
    application: 'Coastal villas, resort balconies, pergola rafters & sun louvers.',
    dimensions: 'Standard & custom spans with concealed end-caps',
  },
  {
    id: 'WH-007',
    studyLabel: 'MATERIAL STUDY / B7',
    materialType: 'HPL',
    category: 'TIMBER GRAINS',
    systemBadge: 'HPL // COMPACT EXTERIOR',
    name: 'Smoked Eucalyptus / Dark Wood',
    tier: 'Architectural Grade',
    specs: ['10mm exterior grade HPL', 'Charred deep grain visual character', 'UV-blocking polyurethane topcoat'],
    image: 'https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?w=800&q=80',
    filterCategory: 'Timber Grains',
    description: 'Sophisticated charred wood aesthetic providing dramatic dark luxury for high-contrast architectural compositions.',
    application: 'Feature accents, entrance vestibules, residential multi-story elevations.',
    dimensions: '8mm, 10mm, 12mm thickness',
  },
  {
    id: 'WH-008',
    studyLabel: 'MATERIAL STUDY / B8',
    materialType: 'WPC',
    category: 'WPC DECORATIVE PROFILES',
    systemBadge: 'WPC // CO-EXTRUDED',
    name: 'Teak / Architectural Battens',
    tier: 'Premium Grade',
    specs: ['Rectangular batten geometry', 'Concealed steel clip fixings', 'Thermal expansion engineered joints'],
    image: 'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=800&q=80',
    filterCategory: 'Timber Grains',
    description: 'Crisp rectangular timber-look battens that create sharp geometric shadow patterns across horizontal and vertical surfaces.',
    application: 'Boundary wall elevation, architectural screen dividers, ceiling soffits.',
    dimensions: '50mm x 50mm, 75mm x 50mm, 100mm x 50mm profiles',
  },
];
