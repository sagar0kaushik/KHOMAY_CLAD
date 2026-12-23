import FooterPath from './FooterPath';
import { Link } from 'react-router-dom';
import { Phone, MessageSquare, ArrowUpRight } from 'lucide-react';
import { owners } from '../data/owners';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="site-footer border-t border-[#262626] bg-[#000000] text-[#F5F5F3]">
      <FooterPath />
      <div className="section-padding py-20 max-w-content mx-auto">
        {/* Top Header Statement */}
        <div className="pb-16 mb-16 border-b border-[#262626] flex flex-col lg:flex-row lg:items-end justify-between gap-8">
          <div>
            <span className="text-[11px] font-mono uppercase tracking-wide-arch text-[#737373] block mb-3">
              ARCHITECTURAL ELEVATION STUDIO
            </span>
            <Link to="/" aria-label="KHOMAY CLAD Home"><img src="/khomay-clad-white.png" alt="KHOMAY CLAD" width="792" height="420" className="w-32 sm:w-40 h-auto" /></Link>
            <p className="text-[#A3A3A3] text-sm sm:text-base max-w-md mt-3 leading-relaxed">
              Materials, form and possibilities for distinctive exteriors. Thoughtfully selected surfaces for expressive architecture.
            </p>
          </div>

          <div className="flex flex-wrap gap-4">
            <Link
              to="/send-a-drawing"
              className="fill-button px-6 py-3 rounded-full text-xs uppercase tracking-architectural bg-[#E9E6DE] text-black font-medium hover:bg-white transition-all inline-flex items-center gap-2"
            >
              <span>Submit Elevation Drawing</span>
              <ArrowUpRight size={14} />
            </Link>
            <Link
              to="/contact"
              className="px-6 py-3 rounded-full text-xs uppercase tracking-architectural border border-white/20 text-[#F5F5F3] hover:bg-white/5 transition-all inline-flex items-center gap-2"
            >
              <span>Let's Talk</span>
            </Link>
          </div>
        </div>

        {/* 4 Column Layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8 pb-16">
          {/* Col 1: Explore */}
          <div>
            <h4 className="text-[11px] font-mono uppercase tracking-wide-arch text-[#737373] mb-5">
              01 // Explore
            </h4>
            <ul className="flex flex-col gap-3 text-sm text-[#A3A3A3]">
              <li>
                <Link to="/" className="hover:text-white transition-colors">Home</Link>
              </li>
              <li>
                <Link to="/products" className="hover:text-white transition-colors">Products Overview</Link>
              </li>
              <li>
                <Link to="/projects" className="hover:text-white transition-colors">Projects Journal</Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-white transition-colors">About Studio</Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-white transition-colors">Consultation &amp; Contact</Link>
              </li>
            </ul>
          </div>

          {/* Col 2: Material Systems by Priority */}
          <div>
            <h4 className="text-[11px] font-mono uppercase tracking-wide-arch text-[#737373] mb-5">
              02 // Material Priorities
            </h4>
            <ul className="flex flex-col gap-3 text-sm text-[#A3A3A3]">
              <li>
                <Link to="/products/metal-facades" className="hover:text-white transition-colors flex items-center justify-between">
                  <span>Architectural Metal Façades</span>
                  <span className="text-[9px] font-mono text-[#E9E6DE]">PAN-INDIA</span>
                </Link>
              </li>
              <li>
                <Link to="/products/wpc" className="hover:text-white transition-colors flex items-center justify-between">
                  <span>WPC Architectural Systems</span>
                  <span className="text-[9px] font-mono text-[#E9E6DE]">PAN-INDIA</span>
                </Link>
              </li>
              <li>
                <Link to="/products/acp" className="hover:text-white transition-colors flex items-center justify-between">
                  <span>ACP &amp; HPL On-Demand</span>
                  <span className="text-[9px] font-mono text-amber-400">DELHI NCR</span>
                </Link>
              </li>
              <li>
                <Link to="/products/wpc" className="hover:text-white transition-colors">
                  Co-Extruded Louvers &amp; Decking
                </Link>
              </li>
              <li className="pt-2">
                <Link to="/products/metal-facades" className="hover:text-white transition-colors">
                  Parametric Envelopes
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 3: Direct Studio Partners */}
          <div className="lg:col-span-2">
            <h4 className="text-[11px] font-mono uppercase tracking-wide-arch text-[#737373] mb-5">
              03 // Studio Partners &amp; Plants
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-6">
              {owners.map((owner) => (
                <div
                  key={owner.id}
                  className="p-5 rounded-xl border bg-[#080808] border-[#262626] hover:border-white/30 transition-all flex flex-col justify-between"
                >
                  <div>
                    <span className="text-[10px] font-mono uppercase tracking-wide-arch text-[#A3A3A3] block mb-1">
                      {owner.role}
                    </span>
                    <h5 className="text-base font-medium text-[#F5F5F3] mb-1">
                      {owner.name}
                    </h5>
                    <p className="text-xs text-[#737373] mb-4 font-light">
                      {owner.consultationMsg}
                    </p>
                  </div>
                  <div className="flex items-center justify-between pt-3 border-t border-[#1C1C1C]">
                    <span className="text-[10px] font-mono text-[#737373]">
                      Studio Consultation
                    </span>
                    <Link
                      to="/send-a-drawing"
                      className="px-3.5 py-1.5 rounded-full bg-white/5 hover:bg-white/15 text-[#E9E6DE] hover:text-white transition-colors text-xs flex items-center gap-1.5"
                    >
                      <MessageSquare size={12} />
                      <span>Consult ↗</span>
                    </Link>
                  </div>
                </div>
              ))}
            </div>

            {/* Production Plants in Sonipat */}
            <div className="p-4 rounded-xl bg-[#090C15] border border-[#295BFF]/25 text-xs text-[#cfd1d5]">
              <span className="text-[10px] font-mono uppercase tracking-widest text-[#295BFF] block mb-1 font-medium">
                PRODUCTION PLANTS // SONIPAT, HARYANA
              </span>
              <p className="text-[11px] font-mono text-[#A5A8AE]">
                Metal Fabrication: Nathupur · WPC Extrusion: Rai Industrial Area
              </p>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-[#262626] flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#737373]">
          <p>© {currentYear} KHOMAY CLAD. All rights reserved. Architectural Elevation Studio.</p>
          <div className="flex items-center gap-6">
            <Link to="/privacy" className="hover:text-white transition-colors">
              Privacy Policy
            </Link>
            <Link to="/send-a-drawing" className="hover:text-white transition-colors">
              Submit Drawing
            </Link>
            <Link to="/contact" className="hover:text-white transition-colors">
              Contact
            </Link>
          </div>
        </div>
      </div>
      <svg className="footer-wordmark" viewBox="0 0 1000 150" aria-hidden="true">
        <defs><linearGradient id="footer-fade" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#e9dfcd" stopOpacity=".85" /><stop offset="1" stopColor="#e9dfcd" stopOpacity=".08" /></linearGradient></defs>
        <text x="500" y="122" textAnchor="middle" textLength="970" lengthAdjust="spacingAndGlyphs" fill="url(#footer-fade)">KHOMAY CLAD</text>
      </svg>
    </footer>
  );
}
