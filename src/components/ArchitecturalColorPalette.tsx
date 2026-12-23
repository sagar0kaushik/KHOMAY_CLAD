import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Check, Sparkles } from 'lucide-react';

interface HeroSwatch {
  name: string;
  gradient: string;
  code: string;
  finishType: string;
}

const HERO_SWATCHES: HeroSwatch[] = [
  {
    name: 'ANODISED GOLD',
    gradient: 'linear-gradient(145deg, #DEB860 0%, #C4973B 55%, #A67B25 100%)',
    code: 'ANO-AU70',
    finishType: 'Hard-anodised 25µm',
  },
  {
    name: 'CHAMPAGNE',
    gradient: 'linear-gradient(145deg, #F3E6C8 0%, #E2CF9F 55%, #CBB37D 100%)',
    code: 'ANO-CH20',
    finishType: 'Satin Anodised',
  },
  {
    name: 'COPPER',
    gradient: 'linear-gradient(145deg, #CB7648 0%, #B55F33 55%, #94461F 100%)',
    code: 'PVD-CU55',
    finishType: 'Metallic Copper Sheen',
  },
  {
    name: 'CORTEN',
    gradient: 'linear-gradient(145deg, #BE4D28 0%, #9F3A19 55%, #76240D 100%)',
    code: 'COR-OX88',
    finishType: 'Natural Weathered Patina',
  },
  {
    name: 'VERDIGRIS',
    gradient: 'linear-gradient(145deg, #648263 0%, #517150 55%, #385537 100%)',
    code: 'OX-VG42',
    finishType: 'Architectural Patina',
  },
  {
    name: 'STEEL GREY',
    gradient: 'linear-gradient(145deg, #8E9BA7 0%, #758390 55%, #586571 100%)',
    code: 'PVDF-SG14',
    finishType: '3-Coat Fluoropolymer',
  },
];

interface MatrixColor {
  hex: string;
  name: string;
  shadeFamily: string;
  ral: string;
}

const COLOR_MATRIX_ROWS: MatrixColor[][] = [
  // Row 1: Warm Ochres, Golds, Bronzes, Terracottas, Rusts, Siennas
  [
    { hex: '#CF9E38', name: 'Raw Ochre', shadeFamily: 'Gold', ral: 'RAL 1004' },
    { hex: '#DEC278', name: 'Pale Brass', shadeFamily: 'Gold', ral: 'RAL 1014' },
    { hex: '#BC9636', name: 'Deep Brass', shadeFamily: 'Gold', ral: 'RAL 1024' },
    { hex: '#A87C28', name: 'Burnished Bronze', shadeFamily: 'Bronze', ral: 'RAL 1036' },
    { hex: '#EED8A1', name: 'Light Champagne', shadeFamily: 'Gold', ral: 'RAL 1015' },
    { hex: '#C2733E', name: 'Warm Terracotta', shadeFamily: 'Earth', ral: 'RAL 8004' },
    { hex: '#A65626', name: 'Red Earth', shadeFamily: 'Earth', ral: 'RAL 8002' },
    { hex: '#DE8D58', name: 'Peach Clay', shadeFamily: 'Earth', ral: 'RAL 3012' },
    { hex: '#7F3F1E', name: 'Dark Bark', shadeFamily: 'Earth', ral: 'RAL 8011' },
    { hex: '#AC582E', name: 'Sienna Orange', shadeFamily: 'Earth', ral: 'RAL 8023' },
    { hex: '#EAA072', name: 'Warm Sandstone', shadeFamily: 'Earth', ral: 'RAL 3022' },
    { hex: '#B84D2B', name: 'Corten Rust', shadeFamily: 'Earth', ral: 'RAL 2001' },
    { hex: '#9B3319', name: 'Burnt Ochre', shadeFamily: 'Earth', ral: 'RAL 3009' },
    { hex: '#B95232', name: 'Spanish Tile', shadeFamily: 'Earth', ral: 'RAL 2010' },
    { hex: '#722E1A', name: 'Mahogany Tone', shadeFamily: 'Earth', ral: 'RAL 8012' },
    { hex: '#DD7C4E', name: 'Terracotta Light', shadeFamily: 'Earth', ral: 'RAL 8003' },
    { hex: '#9C321C', name: 'Crimson Rust', shadeFamily: 'Earth', ral: 'RAL 3011' },
  ],
  // Row 2: Greens, Sages, Teals, Slates, Blues, Navies
  [
    { hex: '#5D7F57', name: 'Sage Green', shadeFamily: 'Green', ral: 'RAL 6011' },
    { hex: '#3A5636', name: 'Forest Olive', shadeFamily: 'Green', ral: 'RAL 6003' },
    { hex: '#6A8D6E', name: 'Eucalyptus', shadeFamily: 'Green', ral: 'RAL 6021' },
    { hex: '#26402A', name: 'Deep Pine', shadeFamily: 'Green', ral: 'RAL 6005' },
    { hex: '#86A98A', name: 'Celadon Mist', shadeFamily: 'Green', ral: 'RAL 6019' },
    { hex: '#405C42', name: 'Moss Patina', shadeFamily: 'Green', ral: 'RAL 6010' },
    { hex: '#4A6D8C', name: 'Nordic Blue', shadeFamily: 'Blue', ral: 'RAL 5024' },
    { hex: '#345371', name: 'Slate Azure', shadeFamily: 'Blue', ral: 'RAL 5014' },
    { hex: '#1F384C', name: 'Midnight Navy', shadeFamily: 'Blue', ral: 'RAL 5004' },
    { hex: '#4F7596', name: 'Airforce Blue', shadeFamily: 'Blue', ral: 'RAL 5009' },
    { hex: '#416280', name: 'Aegean Sea', shadeFamily: 'Blue', ral: 'RAL 5007' },
    { hex: '#7B9EB8', name: 'Iceberg Blue', shadeFamily: 'Blue', ral: 'RAL 5012' },
    { hex: '#647B90', name: 'Weathered Steel', shadeFamily: 'Blue', ral: 'RAL 7031' },
    { hex: '#4B6175', name: 'Industrial Slate', shadeFamily: 'Blue', ral: 'RAL 7015' },
    { hex: '#B1C3CF', name: 'Vapour Grey', shadeFamily: 'Blue', ral: 'RAL 7035' },
    { hex: '#2D3E4C', name: 'Deep Atlantic', shadeFamily: 'Blue', ral: 'RAL 5008' },
    { hex: '#8B9EAC', name: 'Harbour Fog', shadeFamily: 'Blue', ral: 'RAL 7001' },
    { hex: '#556470', name: 'Basalt Blue', shadeFamily: 'Blue', ral: 'RAL 7012' },
  ],
  // Row 3: Neutrals, Greys, Monochromes, Charcoals, Deep Reds, Burgundies, Purples
  [
    { hex: '#FFFFFF', name: 'Chalk White', shadeFamily: 'Neutral', ral: 'RAL 9016' },
    { hex: '#EDE9DF', name: 'Limestone Cream', shadeFamily: 'Neutral', ral: 'RAL 9001' },
    { hex: '#D6CFC4', name: 'Warm Travertine', shadeFamily: 'Neutral', ral: 'RAL 7044' },
    { hex: '#9D958B', name: 'Pebble Grey', shadeFamily: 'Neutral', ral: 'RAL 7032' },
    { hex: '#6F6860', name: 'Quartz Shadow', shadeFamily: 'Neutral', ral: 'RAL 7006' },
    { hex: '#4A453F', name: 'Lava Ash', shadeFamily: 'Neutral', ral: 'RAL 7022' },
    { hex: '#242220', name: 'Carbon Black', shadeFamily: 'Neutral', ral: 'RAL 9005' },
    { hex: '#363738', name: 'Anthracite', shadeFamily: 'Neutral', ral: 'RAL 7016' },
    { hex: '#121212', name: 'Absolute Jet', shadeFamily: 'Neutral', ral: 'RAL 9017' },
    { hex: '#5A5D61', name: 'Titanium Grey', shadeFamily: 'Neutral', ral: 'RAL 7043' },
    { hex: '#75797E', name: 'Aluminium Grey', shadeFamily: 'Neutral', ral: 'RAL 9006' },
    { hex: '#8C2D32', name: 'Oxide Red', shadeFamily: 'Red', ral: 'RAL 3000' },
    { hex: '#651E22', name: 'Bordeaux Red', shadeFamily: 'Red', ral: 'RAL 3005' },
    { hex: '#A73C44', name: 'Ruby Glaze', shadeFamily: 'Red', ral: 'RAL 3003' },
    { hex: '#52161A', name: 'Deep Port Wine', shadeFamily: 'Red', ral: 'RAL 3007' },
    { hex: '#B95F65', name: 'Dusty Rose', shadeFamily: 'Red', ral: 'RAL 3014' },
    { hex: '#524058', name: 'Imperial Violet', shadeFamily: 'Purple', ral: 'RAL 4007' },
  ],
  // Row 4: Purples, Cyans, Turquoises, Sands, Khakis, Umbers, Deep Chocolates
  [
    { hex: '#6C557E', name: 'Muted Plum', shadeFamily: 'Purple', ral: 'RAL 4009' },
    { hex: '#246D7D', name: 'Deep Cyan', shadeFamily: 'Teal', ral: 'RAL 5018' },
    { hex: '#377E82', name: 'Aegean Teal', shadeFamily: 'Teal', ral: 'RAL 5021' },
    { hex: '#174345', name: 'Pine Petrol', shadeFamily: 'Teal', ral: 'RAL 6004' },
    { hex: '#D3B68C', name: 'Desert Dune', shadeFamily: 'Earth', ral: 'RAL 1001' },
    { hex: '#E3D2B4', name: 'Pale Calico', shadeFamily: 'Earth', ral: 'RAL 1013' },
    { hex: '#9B845C', name: 'Raw Khaki', shadeFamily: 'Earth', ral: 'RAL 1020' },
    { hex: '#765C39', name: 'Olive Drab', shadeFamily: 'Earth', ral: 'RAL 7008' },
    { hex: '#483A26', name: 'Dark Umber', shadeFamily: 'Earth', ral: 'RAL 8014' },
    { hex: '#DFD5C4', name: 'Oatmeal Plaster', shadeFamily: 'Neutral', ral: 'RAL 9002' },
    { hex: '#A69B88', name: 'Stone Greige', shadeFamily: 'Neutral', ral: 'RAL 7030' },
    { hex: '#CEC3B1', name: 'Limestone Fine', shadeFamily: 'Neutral', ral: 'RAL 1019' },
    { hex: '#B5A58E', name: 'Warm Putty', shadeFamily: 'Neutral', ral: 'RAL 7034' },
    { hex: '#948268', name: 'Clay Taupe', shadeFamily: 'Earth', ral: 'RAL 7002' },
    { hex: '#6C5940', name: 'Smoked Walnut', shadeFamily: 'Earth', ral: 'RAL 8008' },
    { hex: '#463725', name: 'Dark Espresso', shadeFamily: 'Earth', ral: 'RAL 8017' },
    { hex: '#261E16', name: 'Blackened Roast', shadeFamily: 'Earth', ral: 'RAL 8022' },
  ],
];

export default function ArchitecturalColorPalette() {
  const [activeSwatch, setActiveSwatch] = useState<MatrixColor | null>(null);
  const [selectedHero, setSelectedHero] = useState<HeroSwatch | null>(null);
  const [copiedNotification, setCopiedNotification] = useState<string | null>(null);

  const handleCopyCode = (code: string, label: string) => {
    navigator.clipboard.writeText(`${label} (${code})`);
    setCopiedNotification(code);
    setTimeout(() => setCopiedNotification(null), 2200);
  };

  return (
    <section className="w-full relative py-20 px-4 sm:px-6 lg:px-8 mt-12 bg-[#F5F1E8] text-[#1A1A1A] overflow-hidden rounded-3xl shadow-[0_25px_70px_rgba(0,0,0,0.6)] border border-[#E5DFD1]">
      {/* Precision Architectural Grid Pattern Background */}
      <div
        className="absolute inset-0 pointer-events-none opacity-40"
        style={{
          backgroundImage: `
            linear-gradient(to right, rgba(26,26,26,0.06) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(26,26,26,0.06) 1px, transparent 1px)
          `,
          backgroundSize: '24px 24px',
        }}
      />

      <div className="relative max-w-6xl mx-auto z-10">
        {/* ============================================================
            SECTION KICKER & EDITORIAL HEADLINE
        ============================================================ */}
        <div className="mb-14">
          <div className="flex items-center gap-3 mb-4">
            <span className="w-8 h-[1px] bg-[#B85D36]" />
            <span className="text-[11px] font-mono uppercase tracking-[0.28em] text-[#B85D36] font-semibold">
              FINISHES
            </span>
          </div>

          <h2 className="text-4xl sm:text-6xl lg:text-[4.2rem] font-serif font-normal text-[#1A1A1A] leading-[1.05] tracking-tight mb-6">
            <span>Name a shade.</span>
            <br />
            <span className="italic text-[#B85D36] font-serif font-normal">We'll match it.</span>
          </h2>

          <p className="text-sm sm:text-base text-[#5C5C56] font-normal leading-relaxed max-w-3xl">
            Six metallics we hold as house finishes. Beyond them, anodising, powder-coat and PVDF cover effectively any shade you can reference — send a code, a swatch or a photograph of something you saw on another building, and it comes back on a real panel before production, not as a screen render.
          </p>
        </div>

        {/* ============================================================
            SIX HERO METALLICS (LARGE SWATCH CARDS)
        ============================================================ */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3.5 mb-16">
          {HERO_SWATCHES.map((swatch) => (
            <div
              key={swatch.name}
              onClick={() => {
                setSelectedHero(swatch);
                handleCopyCode(swatch.code, swatch.name);
              }}
              className="group cursor-pointer rounded-lg overflow-hidden bg-white border border-[#DDD5C5] hover:border-[#1A1A1A] transition-all duration-300  hover:shadow-lg flex flex-col justify-between"
            >
              <div
                className="w-full aspect-[4/3] sm:aspect-[1.25/1] relative transition-transform duration-500 group-hover:scale-102"
                style={{ background: swatch.gradient }}
              >
                {/* Subtle metallic sheen highlight overlay */}
                <div className="absolute inset-0 bg-gradient-to-tr from-black/10 via-transparent to-white/25 pointer-events-none" />
                <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity bg-black/60 backdrop-blur-sm text-white px-2 py-0.5 rounded text-[8px] font-mono">
                  {swatch.code}
                </div>
              </div>

              <div className="p-3 bg-white border-t border-[#EAE3D5] flex items-center justify-between">
                <span className="text-[9.5px] sm:text-[10px] font-mono uppercase tracking-[0.16em] text-[#1A1A1A] font-medium truncate">
                  {swatch.name}
                </span>
                <span className="text-[8px] font-mono text-[#8C8C85] opacity-0 group-hover:opacity-100 transition-opacity">
                  REF ↗
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* ============================================================
            "AND EVERYTHING ELSE" SWATCH MATRIX HEADER
        ============================================================ */}
        <div className="pb-4 border-b border-[#D6CDBC] flex flex-col sm:flex-row sm:items-baseline justify-between gap-3 mb-6">
          <h3 className="font-serif text-2xl sm:text-3xl font-normal text-[#1A1A1A] tracking-tight">
            And everything else.
          </h3>
          <span className="font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.22em] text-[#7A7A72]">
            A FRACTION OF WHAT HAS GONE THROUGH OUR COATING LINE
          </span>
        </div>

        {/* ============================================================
            COLOR MATRIX SWATCH TILES (CHROMATIC SPECTRUM GRID)
        ============================================================ */}
        <div className="space-y-2 mb-16">
          {COLOR_MATRIX_ROWS.map((row, rowIdx) => (
            <div key={rowIdx} className="grid grid-cols-8 sm:grid-cols-12 md:grid-cols-17 gap-1.5 sm:gap-2">
              {row.map((item) => (
                <div
                  key={item.hex + item.name}
                  onMouseEnter={() => setActiveSwatch(item)}
                  onClick={() => handleCopyCode(item.ral, item.name)}
                  title={`${item.name} • ${item.ral} (Click to copy)`}
                  className="group relative aspect-square rounded-[3px] sm:rounded cursor-pointer transition-all duration-200  hover:z-30 hover:shadow-md border border-black/5"
                  style={{ backgroundColor: item.hex }}
                >
                  {/* Active / Copy Indicator */}
                  <div className="absolute inset-0 rounded-[3px] ring-2 ring-black opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
                </div>
              ))}
            </div>
          ))}
        </div>

        {/* Real-time Hovered Swatch Inspector Strip */}
        <div className="min-h-[34px] px-4 py-2 rounded-lg bg-white/70 border border-[#DDD5C5] mb-14 flex items-center justify-between text-xs font-mono text-[#4A4A45]">
          {activeSwatch ? (
            <div className="flex items-center gap-3">
              <span
                className="w-4 h-4 rounded-full border border-black/20 shadow-sm"
                style={{ backgroundColor: activeSwatch.hex }}
              />
              <span className="font-medium text-[#1A1A1A]">{activeSwatch.name}</span>
              <span className="text-[#8C8C85]">•</span>
              <span className="text-[#B85D36] font-normal">{activeSwatch.ral}</span>
              <span className="text-[#8C8C85]">•</span>
              <span className="text-[#7A7A72]">{activeSwatch.shadeFamily} Tone</span>
            </div>
          ) : (
            <span className="text-[#8C8C85] text-[11px]">
              Hover any color chip above to view architectural formulation &amp; RAL specification code.
            </span>
          )}

          {copiedNotification && (
            <span className="text-[#B85D36] font-medium text-[11px] flex items-center gap-1">
              <Check size={12} />
              <span>Copied: {copiedNotification}</span>
            </span>
          )}
        </div>

        {/* ============================================================
            THREE FINISH METHODOLOGY SPECIFICATION CARDS
        ============================================================ */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          {/* Card 1: Anodised */}
          <div className="bg-white rounded-xl p-7 border border-[#DDD5C5] shadow-sm flex flex-col justify-between relative overflow-hidden">
            <div className="absolute top-0 left-0 right-0 h-[3px] bg-[#C4973B]" />
            <div>
              <h4 className="font-serif text-2xl font-normal text-[#1A1A1A] mb-3">
                Anodised
              </h4>
              <p className="text-xs sm:text-[13px] text-[#55554F] leading-relaxed mb-6 font-normal">
                The colour is in the metal, not on it. Electro-chemically grown into the aluminium surface, so it cannot peel or flake and it wears rather than fails.
              </p>
            </div>
            <div className="pt-4 border-t border-[#EAE3D5] text-[10px] font-mono tracking-[0.18em] text-[#7A7A72] uppercase">
              GOLD • CHAMPAGNE • BRONZE • NATURAL • BLACK
            </div>
          </div>

          {/* Card 2: Powder-coat */}
          <div className="bg-white rounded-xl p-7 border border-[#DDD5C5] shadow-sm flex flex-col justify-between relative overflow-hidden">
            <div className="absolute top-0 left-0 right-0 h-[3px] bg-[#B85D36]" />
            <div>
              <h4 className="font-serif text-2xl font-normal text-[#1A1A1A] mb-3">
                Powder-coat
              </h4>
              <p className="text-xs sm:text-[13px] text-[#55554F] leading-relaxed mb-6 font-normal">
                The widest range by far. Any shade you can reference by code or hand us as a physical sample, in gloss, satin, matt or textured.
              </p>
            </div>
            <div className="pt-4 border-t border-[#EAE3D5] text-[10px] font-mono tracking-[0.18em] text-[#7A7A72] uppercase">
              SOLIDS • METALLICS • TIMBER GRAIN • WEATHERED
            </div>
          </div>

          {/* Card 3: PVDF */}
          <div className="bg-white rounded-xl p-7 border border-[#DDD5C5] shadow-sm flex flex-col justify-between relative overflow-hidden">
            <div className="absolute top-0 left-0 right-0 h-[3px] bg-[#517150]" />
            <div>
              <h4 className="font-serif text-2xl font-normal text-[#1A1A1A] mb-3">
                PVDF
              </h4>
              <p className="text-xs sm:text-[13px] text-[#55554F] leading-relaxed mb-6 font-normal">
                The specification for façades that have to hold their tone in direct sun for decades. Chosen where colour stability across large elevations matters most.
              </p>
            </div>
            <div className="pt-4 border-t border-[#EAE3D5] text-[10px] font-mono tracking-[0.18em] text-[#7A7A72] uppercase">
              HIGH UV STABILITY • LARGE FIELDS • LONG LIFE
            </div>
          </div>
        </div>

        {/* ============================================================
            BOTTOM HIGH-CONTRAST CALLOUT BAR: "HOW A FINISH GETS APPROVED"
        ============================================================ */}
        <div className="bg-[#181816] text-white p-7 sm:p-9 rounded-2xl flex flex-col md:flex-row md:items-center justify-between gap-6 shadow-2xl border border-black/40">
          <div className="max-w-2xl">
            <span className="text-[10px] font-mono uppercase tracking-[0.25em] text-[#C4973B] font-medium block mb-2">
              HOW A FINISH GETS APPROVED
            </span>
            <p className="text-xs sm:text-sm text-[#D8D5CE] leading-relaxed font-light">
              Send a shade code, a swatch, or a photograph of something you saw on another building. It comes back on a real coated panel — held in your hand, in daylight — before a single production sheet goes through the line.
            </p>
          </div>

          <Link
            to="/send-a-drawing"
            className="shrink-0 px-7 py-3.5 rounded-full bg-[#C4973B] hover:bg-[#D4A84B] text-black font-mono text-xs uppercase tracking-widest font-medium transition-all shadow-md inline-flex items-center justify-center gap-2 group/btn"
          >
            <span>REQUEST A SAMPLE</span>
            <ArrowRight size={14} className="transition-transform group-hover/btn:translate-x-1" />
          </Link>
        </div>
      </div>
    </section>
  );
}
