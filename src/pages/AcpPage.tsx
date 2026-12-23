import { submitEnquiry } from '../lib/enquiry';
import { useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import {
  MapPin,
  Shield,
  Layers,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Sliders,
  Sparkles,
  Phone,
  Mail,
  Building2,
  Flame,
  Clock,
  Compass,
} from 'lucide-react';

export default function AcpPage() {
  const [demandCity, setDemandCity] = useState('Delhi');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [sqft, setSqft] = useState('');
  const [finishRequirement, setFinishRequirement] = useState('');
  const [loading,setLoading]=useState(false);
  const [error,setError]=useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();if(loading)return;setError('');setLoading(true);
    try {await submitEnquiry({name,phone,city:demandCity,sqft,message:finishRequirement,source:'ACP quotation',materialInterest:'ACP / HPL'});setSubmitted(true);}
    catch(error){setError(error instanceof Error ? error.message : 'Unable to save enquiry.');}
    finally{setLoading(false);}
  };

  const ncrTerritories = [
    { city: 'Delhi', desc: 'Central, South, North & West Delhi Elevation Projects' },
    { city: 'Gurugram', desc: 'Golf Course Rd, Cyber City, Sohna Rd Commercial & Villas' },
    { city: 'Noida & Gr. Noida', desc: 'Expressway Tech Parks, High-Rise Envelopes, Sector 62' },
    { city: 'Faridabad', desc: 'Commercial Frontages, Industrial Envelopes & Showrooms' },
    { city: 'Ghaziabad', desc: 'Institutional Elevations, Retail Facades & Commercial Towers' },
  ];

  const onDemandCapabilities = [
    {
      num: '01',
      title: 'Custom Sheet Dimensions & CNC Routing',
      subtitle: 'Zero-Waste Cassette Fabrication',
      desc: 'We do not force standard catalogue sheet sizes onto your architecture. We supply and CNC route custom tray cassette folds, V-grooves, corner mitres, and curved returns tailored directly to your elevation AutoCAD/Revit details.',
      specs: ['Sheet thicknesses: 3mm, 4mm, 6mm', 'Custom panel lengths up to 4000mm', 'Concealed rivet & structural silicone trays'],
      icon: Layers,
    },
    {
      num: '02',
      title: 'Any Color, Texture & Custom RAL Shade',
      subtitle: 'Daylight Spectrophotometer Formulation',
      desc: 'From brushed champagne and architectural corten to high-gloss metallics and warm synchronous timber grains. Send us any swatch or shade code, and we formulate and match it to your exact project daylight requirement.',
      specs: ['Solid, Metallic & Sparkling Tones', 'Architectural Timber Grains & Stone', 'Custom RAL & Pantone formulation'],
      icon: Sparkles,
    },
    {
      num: '03',
      title: 'Fire-Retardant (FR) & Class A2 Safety',
      subtitle: 'Certified High-Rise & Commercial Compliance',
      desc: 'Supply of certified fire-rated mineral core panels engineered to meet strict municipal NBC fire-safety regulations for high-rise commercial towers, hospitals, and institutional facades in Delhi NCR.',
      specs: ['Class A2 non-combustible mineral core', 'Class B-s1, d0 flame retardant', 'Zero toxic smoke emission index'],
      icon: Flame,
    },
    {
      num: '04',
      title: 'Exterior Grade HPL Compact Rainscreens',
      subtitle: 'EN-438 High-Pressure Laminates',
      desc: 'For high-impact, weather-exposed envelopes, we fabricate heavy-duty 8mm–12mm compact exterior high-pressure laminates with double-hardened acrylic resins resistant to severe NCR urban atmospheric conditions.',
      specs: ['8mm, 10mm & 12mm compact cores', 'EN-438 exterior certified durability', 'Rear-ventilated rainscreen subframes'],
      icon: Shield,
    },
    {
      num: '05',
      title: 'Rapid 48–72h Regional Dispatch Across NCR',
      subtitle: 'Engineering Desk in DLF Phase 2',
      desc: 'Direct logistical coordination from our central regional engineering hub in DLF Phase 2. We fabricate and dispatch tailored orders directly onto your construction site across Delhi, Gurugram, and Noida with rapid turnaround.',
      specs: ['Dedicated NCR logistical delivery', 'Batch consistency inspection on-site', 'Direct partner technical oversight'],
      icon: Clock,
    },
    {
      num: '06',
      title: 'Substructure Brackets & Complete Hardware',
      subtitle: 'Turnkey Sub-frame Compatibility',
      desc: 'Along with ACP and HPL panels, we engineer and supply heavy-duty aluminium/galvanized substructure brackets, runner channels, thermal break pads, and structural fasteners for micro-millimetre plumb accuracy.',
      specs: ['Wind-load calculated framing', 'Thermal expansion slip joints', 'Complete installation hardware package'],
      icon: Compass,
    },
  ];

  return (
    <main className="bg-black text-[#F5F5F3] pt-36 pb-28 selection:bg-[#E9E6DE]/20 selection:text-white min-h-screen">
      {/* ============================================================
          HERO SECTION — REGIONAL ON-DEMAND STATEMENT
      ============================================================ */}
      <section className="section-padding max-w-content mx-auto mb-20">
        <div className="pb-16 border-b border-[#262626]">
          {/* Territory Exclusivity Banner */}
          <div className="mb-6 inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-amber-500/10 border border-amber-500/30 text-xs font-mono text-amber-300">
            <MapPin size={13} className="text-amber-400 shrink-0" />
            <span className="uppercase tracking-wider font-medium">
              PRIORITY 03 // EXCLUSIVELY SERVING DELHI NCR REGION
            </span>
          </div>

          <span className="text-[11px] font-mono uppercase tracking-wide-arch text-[#737373] block mb-4">
            ACP &amp; HPL ELEVATION ENGINEERING // ON-DEMAND FABRICATION
          </span>

          <div className="max-w-4xl">
            <h1 className="text-4xl sm:text-6xl lg:text-[4.75rem] font-light tracking-tight leading-[1.04] mb-8">
              <span>We provide according to</span>
              <br />
              <span className="text-[#A3A3A3]">your exact demand</span>
              <br />
              <span className="italic font-serif text-amber-300 font-normal">
                in the Delhi NCR region.
              </span>
            </h1>

            <p className="text-base sm:text-xl text-[#A3A3A3] font-light leading-relaxed max-w-3xl mb-10">
              Rather than restricting your design vision to pre-set catalogue sheets, KHOMAY CLAD engineers, CNC routes, and fabricates Aluminium Composite Panels (ACP) and High-Pressure Laminates (HPL) on-demand — tailored directly to the architectural brief, required dimensions, fire safety rating, and shade specifications of your project across Delhi, Gurugram, Noida &amp; NCR.
            </p>

            <div className="flex flex-wrap items-center gap-4 sm:gap-6">
              <a
                href="#ncr-demand-form"
                className="fill-button px-8 py-4 rounded-full text-xs uppercase tracking-architectural font-medium bg-[#E9E6DE] text-black hover:bg-white transition-all shadow-lg inline-flex items-center gap-2"
              >
                <span>Submit Your NCR Project Demand</span>
                <ArrowRight size={14} />
              </a>

              <Link
                to="/contact"
                className="px-8 py-4 rounded-full text-xs uppercase tracking-architectural border border-white/20 text-white hover:bg-white/10 transition-all inline-flex items-center gap-2"
              >
                <span>Consult Our DLF Phase 2 Desk</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================
          NCR GEOGRAPHIC COVERAGE BAR (5 LOCATIONS)
      ============================================================ */}
      <section className="section-padding max-w-content mx-auto mb-24">
        <div className="mb-6 flex items-center justify-between">
          <span className="text-[11px] font-mono uppercase tracking-wide-arch text-[#737373]">
            DELHI NCR OPERATIONAL JURISDICTIONS:
          </span>
          <span className="text-xs font-mono text-amber-400">
            Rapid Site Dispatch Available
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {ncrTerritories.map((t) => (
            <div
              key={t.city}
              className="p-5 rounded-2xl bg-[#080808] border border-[#222222] hover:border-amber-400/40 transition-all duration-300"
            >
              <div className="flex items-center gap-2 text-white font-medium text-base mb-1.5">
                <MapPin size={14} className="text-amber-400" />
                <span>{t.city}</span>
              </div>
              <p className="text-xs text-[#8C8C85] leading-relaxed font-light">
                {t.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* ============================================================
          6 ON-DEMAND CAPABILITY PILLARS
      ============================================================ */}
      <section className="section-padding max-w-content mx-auto mb-28">
        <div className="mb-16">
          <span className="text-[11px] font-mono uppercase tracking-wide-arch text-[#737373] block mb-3">
            BESPOKE ELEVATION CAPABILITIES
          </span>
          <h2 className="text-3xl sm:text-5xl font-light text-white tracking-tight mb-4">
            How we tailor ACP &amp; HPL to your project.
          </h2>
          <p className="text-sm sm:text-base text-[#A3A3A3] max-w-2xl font-light leading-relaxed">
            Every elevation in Delhi NCR has unique wind-load tolerances, municipal fire requirements, and daylight characteristics. We configure every parameter on demand.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {onDemandCapabilities.map((cap) => {
            const Icon = cap.icon;
            return (
              <div
                key={cap.num}
                className="p-8 rounded-3xl bg-[#080808] border border-[#222222] hover:border-white/40 transition-all duration-500 ease-expo-out  flex flex-col justify-between group shadow-lg"
              >
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <span className="text-2xl font-mono text-neutral-600 group-hover:text-amber-400 transition-colors font-light">
                      {cap.num}
                    </span>
                    <div className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-white group-hover:border-amber-400/30 transition-colors">
                      <Icon size={18} className="text-[#E9E6DE] group-hover:text-amber-300 transition-colors" />
                    </div>
                  </div>

                  <span className="text-[10px] font-mono uppercase tracking-wide-arch text-amber-400/90 block mb-1">
                    {cap.subtitle}
                  </span>
                  <h3 className="text-xl sm:text-2xl font-light text-white mb-3">
                    {cap.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#A3A3A3] leading-relaxed mb-6 font-light">
                    {cap.desc}
                  </p>
                </div>

                <div className="space-y-2 pt-4 border-t border-[#1C1C1C]">
                  {cap.specs.map((s, idx) => (
                    <div key={idx} className="flex items-center gap-2 text-xs text-[#8C8C85] font-light">
                      <CheckCircle2 size={12} className="text-amber-400 shrink-0" />
                      <span>{s}</span>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* ============================================================
          ON-DEMAND REQUIREMENT SUBMISSION FORM
      ============================================================ */}
      <section id="ncr-demand-form" className="section-padding max-w-content mx-auto mb-24 scroll-mt-28">
        <div className="rounded-3xl bg-gradient-to-br from-[#0E0C09] via-[#080808] to-[#040404] border border-[#2C241B] p-8 sm:p-14 lg:p-16 relative overflow-hidden shadow-2xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            {/* Left Statement */}
            <div className="lg:col-span-5">
              <span className="text-[11px] font-mono uppercase tracking-wide-arch text-amber-400 block mb-3 font-medium">
                DEMAND SPECIFICATION PORTAL // DELHI NCR
              </span>
              <h2 className="text-3xl sm:text-4xl font-light text-white tracking-tight mb-4">
                Tell us what your elevation demands.
              </h2>
              <p className="text-sm text-[#A3A3A3] font-light leading-relaxed mb-8">
                Share your square footage, target location, and finish preferences. Our engineering team at DLF Phase 2 will review the structural requirements and provide a tailored quotation.
              </p>

              <div className="space-y-4 pt-6 border-t border-white/10 text-xs font-mono text-[#8C8C85]">
                <div className="flex items-center gap-3">
                  <Building2 size={16} className="text-amber-400 shrink-0" />
                  <span>Studio: DLF Phase 2</span>
                </div>
                <div className="flex items-center gap-3">
                  <Phone size={16} className="text-amber-400 shrink-0" />
                  <span>Direct Hotline: +91-7062163040</span>
                </div>
                <div className="flex items-center gap-3">
                  <Mail size={16} className="text-amber-400 shrink-0" />
                  <span>Email Drawings: khomayclad@gmail.com</span>
                </div>
              </div>
            </div>

            {/* Right Demand Form */}
            <div className="lg:col-span-7 bg-[#100E0B] border border-[#262018] p-6 sm:p-8 rounded-2xl">
              {!submitted ? (
                <form onSubmit={handleSubmit} className="flex flex-col gap-4">
{error && <p role="alert" className="text-sm text-red-300">{error}</p>}
{loading && <p role="status">Saving enquiry…</p>}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="text-[11px] font-mono uppercase tracking-wider text-[#737373] block mb-1.5">
                        Your Name
                      </label>
                      <input
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Architect / Builder Name"
                        className="w-full bg-[#161410] border border-[#2B2319] focus:border-amber-400 rounded-lg px-4 py-3 text-xs text-white placeholder-[#5A5248] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="text-[11px] font-mono uppercase tracking-wider text-[#737373] block mb-1.5">
                        Phone Number (NCR)
                      </label>
                      <input
                        type="tel"
                        required
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="+91 Phone Number"
                        className="w-full bg-[#161410] border border-[#2B2319] focus:border-amber-400 rounded-lg px-4 py-3 text-xs text-white placeholder-[#5A5248] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="text-[11px] font-mono uppercase tracking-wider text-[#737373] block mb-1.5">
                        NCR Project Location
                      </label>
                      <select
                        value={demandCity}
                        onChange={(e) => setDemandCity(e.target.value)}
                        className="w-full bg-[#161410] border border-[#2B2319] focus:border-amber-400 rounded-lg px-4 py-3 text-xs text-white focus:outline-none"
                      >
                        <option value="Delhi">Delhi (South, Central, West, North)</option>
                        <option value="Gurugram">Gurugram (Golf Course Rd, Cyber City)</option>
                        <option value="Noida">Noida &amp; Greater Noida Expressway</option>
                        <option value="Faridabad">Faridabad</option>
                        <option value="Ghaziabad">Ghaziabad</option>
                      </select>
                    </div>

                    <div>
                      <label className="text-[11px] font-mono uppercase tracking-wider text-[#737373] block mb-1.5">
                        Approximate Façade Area
                      </label>
                      <input
                        type="text"
                        value={sqft}
                        onChange={(e) => setSqft(e.target.value)}
                        placeholder="e.g. 2,500 sq.ft. / 10,000 sq.ft."
                        className="w-full bg-[#161410] border border-[#2B2319] focus:border-amber-400 rounded-lg px-4 py-3 text-xs text-white placeholder-[#5A5248] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="text-[11px] font-mono uppercase tracking-wider text-[#737373] block mb-1.5">
                      Required Material &amp; Finish Demand
                    </label>
                    <textarea
                      rows={3}
                      value={finishRequirement}
                      onChange={(e) => setFinishRequirement(e.target.value)}
                      placeholder="Specify required ACP sheet thickness (3mm/4mm), fire rating (Class A2 / FR), tone (Metallic, Matte, Woodgrain), or HPL rainscreen specifications..."
                      className="w-full bg-[#161410] border border-[#2B2319] focus:border-amber-400 rounded-lg px-4 py-3 text-xs text-white placeholder-[#5A5248] focus:outline-none resize-none"
                    />
                  </div>

                  <div className="pt-2 flex flex-col sm:flex-row items-center justify-between gap-4">
                    <button
                      type="submit" disabled={loading}
                      className="w-full sm:w-auto px-8 py-3.5 rounded-full bg-amber-400 hover:bg-amber-300 text-black font-medium text-xs uppercase tracking-wider transition-all shadow-md inline-flex items-center justify-center gap-2"
                    >
                      <span>Transmit NCR Demand</span>
                      <ArrowRight size={14} />
                    </button>

                    <Link
                      to="/send-a-drawing"
                      className="text-xs font-mono text-amber-300 hover:underline inline-flex items-center gap-1"
                    >
                      <span>Have a drawing? Upload elevation brief ↗</span>
                    </Link>
                  </div>
                </form>
              ) : (
                <div className="py-10 text-center">
                  <div className="w-12 h-12 rounded-full bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400 mx-auto mb-3">
                    <CheckCircle2 size={24} />
                  </div>
                  <h3 className="text-xl font-light text-white mb-2">Demand Received</h3>
                  <p className="text-xs text-[#A3A3A3] max-w-sm mx-auto leading-relaxed font-light mb-4">
                    Thank you, <span className="text-white">{name}</span>. Your specification demand for{' '}
                    <span className="text-amber-300">{demandCity}</span> has been routed to our regional elevation desk in DLF Phase 2.
                  </p>
                  <p className="text-[11px] font-mono text-[#737373]">
                    Our engineers will contact you at {phone} within 24 hours.
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================
          PAN-INDIA ESCALATION (LOOKING FOR FLAGSHIP METAL?)
      ============================================================ */}
      <section className="section-padding max-w-content mx-auto text-center flex flex-col items-center">
        <span className="text-[11px] font-mono uppercase tracking-wide-arch text-[#737373] block mb-2">
          PAN-INDIA FLAGSHIP INQUIRIES
        </span>
        <h3 className="text-2xl sm:text-3xl font-light text-white mb-4">
          Looking for sculptural metal or nationwide WPC?
        </h3>
        <p className="text-xs sm:text-sm text-[#A3A3A3] max-w-md font-light leading-relaxed mb-6">
          Architectural Metal Facades (Priority 01) and Co-Extruded WPC Systems (Priority 02) are supplied and executed Pan-India and internationally from Sonipat.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-4">
          <Link
            to="/products/metal-facades"
            className="px-6 py-2.5 rounded-full text-xs uppercase tracking-wider font-medium bg-white/10 hover:bg-white/20 text-white border border-white/15 transition-all inline-flex items-center gap-1.5"
          >
            <span>Explore Metal Facades (Pan-India) ↗</span>
          </Link>
          <Link
            to="/products/wpc-hpl"
            className="px-6 py-2.5 rounded-full text-xs uppercase tracking-wider font-medium bg-white/10 hover:bg-white/20 text-white border border-white/15 transition-all inline-flex items-center gap-1.5"
          >
            <span>Explore WPC Catalogue (Pan-India) ↗</span>
          </Link>
        </div>
      </section>
    </main>
  );
}
