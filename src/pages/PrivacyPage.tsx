import { Link } from 'react-router-dom';
import { ArrowLeft, Shield } from 'lucide-react';

export default function PrivacyPage() {
  return (
    <main className="bg-black text-[#F5F5F3] pt-36 pb-28 selection:bg-[#E9E6DE]/20 selection:text-white">
      <div className="section-padding max-w-readable mx-auto">
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-xs uppercase tracking-architectural text-[#A3A3A3] hover:text-white transition-colors mb-8"
        >
          <ArrowLeft size={14} />
          <span>Back to Home</span>
        </Link>

        <div className="flex items-center gap-2 mb-4">
          <Shield size={14} className="text-[#E9E6DE]" />
          <span className="text-[11px] font-mono uppercase tracking-wide-arch text-[#737373]">
            PRIVACY &amp; DESIGN DATA POLICY
          </span>
        </div>

        <h1 className="text-4xl sm:text-5xl font-light tracking-tight text-[#F5F5F3] mb-6">
          Privacy Policy
        </h1>
        <p className="text-xs font-mono text-[#737373] mb-12">
          Effective Date: January 1, 2026 // KHOMAY CLAD Architectural Elevation Studio
        </p>

        <div className="space-y-8 text-sm text-[#A3A3A3] leading-relaxed font-light">
          <section>
            <h2 className="text-lg font-medium text-[#F5F5F3] mb-3">
              01 // Architectural Drawing &amp; CAD Confidentiality
            </h2>
            <p>
              When you submit architectural elevations, CAD files (.dwg, .dxf), BIM models, or PDF specifications through our Drawing Upload Portal or Consultation forms, KHOMAY CLAD treats all submitted materials as confidential trade documents. These files are strictly accessed by authorized studio partners and technical engineers to calculate material quantities, wind-load suitability, and joint detailing.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-medium text-[#F5F5F3] mb-3">
              02 // Contact Information Handling
            </h2>
            <p>
              Contact details such as client names, firm associations, email addresses, and phone/WhatsApp numbers are utilized exclusively for direct communication regarding your specific architectural projects. KHOMAY CLAD does not sell, license, or distribute your private client information to third-party telemarketers.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-medium text-[#F5F5F3] mb-3">
              03 // Technical Fabrication &amp; Engineering Coordination
            </h2>
            <p>
              In instances involving architectural metal façade systems, technical requirements and structural calculations are verified internally with our specialized engineering units and manufacturing facilities to guarantee sub-millimetre execution.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-medium text-[#F5F5F3] mb-3">
              04 // Data Retention &amp; Rights
            </h2>
            <p>
              You maintain the right at any point to request the deletion or retrieval of any uploaded project drawings or personal contact records from our active servers by reaching out to us directly at our contact channels.
            </p>
          </section>

          <section className="pt-8 border-t border-[#262626]">
            <p className="text-xs text-[#737373]">
              For privacy inquiries, contact Founding Partners Mayank Khurana or Khusvendra Sharma via our official studio channels.
            </p>
          </section>
        </div>
      </div>
    </main>
  );
}
