import { submitEnquiry } from '../lib/enquiry';
import { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Check, UploadCloud, FileText, X, ArrowRight, MessageSquare } from 'lucide-react';

interface ContactPageProps {
  onOpenConsultationModal?: () => void;
}

export default function ContactPage({ onOpenConsultationModal }: ContactPageProps) {
  const [firstName, setFirstName] = useState('');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [city, setCity] = useState('');
  const [message, setMessage] = useState('');
  const [files, setFiles] = useState<File[]>([]);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [ticketId, setTicketId] = useState('');
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      setFiles(Array.from(e.target.files));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault(); if(loading) return; setError(''); setLoading(true);
    try {
      const result = await submitEnquiry({name:firstName,phone:phoneNumber,city,message,source:'Contact / drawing enquiry'},files[0]);
      setTicketId(result.requestId); setSubmitted(true);
    } catch(error) {setError(error instanceof Error ? error.message : 'Unable to save enquiry.');}
    finally {setLoading(false);}
  };

  return (
    <main className="bg-black text-[#F5F5F3] pt-28 sm:pt-32 pb-20 sm:pb-24 selection:bg-[#C4973B]/20 selection:text-white min-h-screen">
      <div className="section-padding max-w-6xl mx-auto">
        {/* ============================================================
            TOP HEADER BLOCK
        ============================================================ */}
        <div className="mb-10 sm:mb-12">
          <div className="flex items-center gap-3 mb-3">
            <span className="w-8 h-[1px] bg-[#C4973B]" />
            <span className="text-[11px] font-mono uppercase tracking-[0.28em] text-[#C4973B] font-medium">
              SEND DRAWINGS
            </span>
          </div>

          <h1 className="text-3xl sm:text-5xl lg:text-[3.5rem] font-serif font-light text-white leading-[1.08] tracking-tight mb-4">
            <span>Send the elevation.</span>
            <br />
            <span className="italic font-serif text-[#C4973B] font-light">We'll send back metal.</span>
          </h1>

          <p className="text-sm sm:text-base text-[#9E9E98] font-light leading-relaxed max-w-2xl">
            Elevations, sketches, or a photo of the site — whatever you actually have. It reaches our engineering desk, and you get a real answer about what your façade takes to build.
          </p>
        </div>

        {/* ============================================================
            MAIN 2-COLUMN LAYOUT: 4 INFO CARDS & CONTACT FORM
        ============================================================ */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-start">
          {/* ------------------------------------------------------------
              LEFT COLUMN: FOUR STRUCTURED INFO CARDS
          ------------------------------------------------------------ */}
          <div className="lg:col-span-5 flex flex-col gap-3.5 sm:gap-4">
            {/* Card 1: Drawings by Email */}
            <div className="p-5 sm:p-6 rounded-xl bg-[#0A0907] border border-[#2D2319] hover:border-[#C4973B]/60 transition-all duration-300">
              <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-[#A57A42] font-medium block mb-1.5">
                DRAWINGS BY EMAIL
              </span>
              <a
                href="mailto:khomayclad@gmail.com"
                className="text-lg sm:text-xl md:text-2xl font-serif text-white hover:text-[#C4973B] transition-colors block tracking-tight font-light"
              >
                khomayclad@gmail.com
              </a>
            </div>

            {/* Card 2: WhatsApp the Elevation */}
            <div className="p-5 sm:p-6 rounded-xl bg-[#0A0907] border border-[#2D2319] hover:border-[#C4973B]/60 transition-all duration-300">
              <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-[#A57A42] font-medium block mb-1.5">
                CALL OR WHATSAPP THE ELEVATION
              </span>
              <div className="flex flex-col gap-3">
                {['7062163040', '7683031828'].map(number => (
                  <div key={number} className="flex flex-wrap items-center gap-x-4 gap-y-1">
                    <a href={`tel:+91${number}`} className="text-xl sm:text-2xl text-white hover:text-[#C4973B] transition-colors py-1">
                      +91 - {number}
                    </a>
                    <a href={`https://wa.me/91${number}?text=Hello%20META%20ARC%2C%20I%20would%20like%20to%20discuss%20my%20elevation.`} target="_blank" rel="noopener noreferrer" aria-label={`WhatsApp +91 ${number}`} className="text-xs text-[#C4973B] hover:text-white transition-colors py-3">
                      WhatsApp ↗
                    </a>
                  </div>
                ))}
              </div>
            </div>

            {/* Card 3: Head Office */}
            <div className="p-5 sm:p-6 rounded-xl bg-[#0A0907] border border-[#2D2319] hover:border-[#C4973B]/60 transition-all duration-300">
              <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-[#A57A42] font-medium block mb-1.5">
                HEAD OFFICE
              </span>
              <span className="text-lg sm:text-xl md:text-2xl font-serif text-white block tracking-tight font-light">
                M2/31, DLF Phase-2, Gurugram, Haryana
              </span>
            </div>

            {/* Card 4: What Happens Next */}
            <div className="p-5 sm:p-6 rounded-xl bg-[#0A0907] border border-[#2D2319] hover:border-[#C4973B]/60 transition-all duration-300">
              <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-[#A57A42] font-medium block mb-1.5">
                WHAT HAPPENS NEXT
              </span>
              <p className="text-xs sm:text-sm text-[#A3A3A3] leading-relaxed font-light">
                We read the elevation, come back with the questions worth asking, and prototype before anyone talks about price.
              </p>
            </div>
          </div>

          {/* ------------------------------------------------------------
              RIGHT COLUMN: "TELL US ABOUT THE FAÇADE" FORM
          ------------------------------------------------------------ */}
          <div className="lg:col-span-7 p-6 sm:p-8 lg:p-10 rounded-2xl bg-[#0A0907] border border-[#2D2319] shadow-2xl relative overflow-hidden">
            <div>
              <h2 className="font-serif text-2xl sm:text-3xl font-light text-white mb-2 tracking-tight">
                Tell us about the façade
              </h2>
              <p className="text-xs sm:text-[13px] text-[#8A847B] leading-relaxed mb-6 font-light">
                Name, number and a line about what you need. In the message, add the city and roughly how many square feet.
              </p>
            </div>

            {!submitted ? (
              <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                {/* First Name */}
                <div>
                  <input
                    type="text"
                    required
                    value={firstName}
                    onChange={(e) => setFirstName(e.target.value)}
                    placeholder="First Name"
                    className="w-full bg-[#120F0C] border border-[#261E16] focus:border-[#C4973B] rounded-lg px-4 py-3.5 text-sm text-white placeholder-[#5A544C] focus:outline-none transition-colors"
                  />
                </div>

                {/* Phone Number with Indian Flag */}
                <div className="flex items-center bg-[#120F0C] border border-[#261E16] focus-within:border-[#C4973B] rounded-lg px-4 py-3.5 transition-colors">
                  <div className="flex items-center gap-2 pr-3 border-r border-[#261E16] select-none text-xs font-mono text-[#A3A3A3]">
                    <span className="text-base leading-none">🇮🇳</span>
                    <span>+91</span>
                  </div>
                  <input
                    type="tel"
                    required
                    value={phoneNumber}
                    onChange={(e) => setPhoneNumber(e.target.value)}
                    placeholder="Phone Number"
                    className="w-full bg-transparent pl-3 text-sm text-white placeholder-[#5A544C] focus:outline-none"
                  />
                </div>

                {/* City */}
                <div>
                  <input
                    type="text"
                    required
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    placeholder="City"
                    className="w-full bg-[#120F0C] border border-[#261E16] focus:border-[#C4973B] rounded-lg px-4 py-3.5 text-sm text-white placeholder-[#5A544C] focus:outline-none transition-colors"
                  />
                </div>

                {/* Message */}
                <div>
                  <textarea
                    rows={4}
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Message"
                    className="w-full bg-[#120F0C] border border-[#261E16] focus:border-[#C4973B] rounded-lg px-4 py-3.5 text-sm text-white placeholder-[#5A544C] focus:outline-none transition-colors resize-y min-h-[95px]"
                  />
                </div>

                <label className="text-xs text-[#A3A3A3]">Attach drawing or site photo (optional, max 4 MB)
                  <input type="file" accept=".jpg,.jpeg,.png,.pdf,.dwg" onChange={handleFileChange} className="block w-full mt-2 text-sm" />
                </label>
                {error && <p role="alert" className="text-sm text-red-300">{error}</p>}
                {/* Submit Button */}
                <div className="pt-2">
                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full py-4 rounded-xl bg-[#5362F8] hover:bg-[#4352E8] active:scale-[0.99] text-white font-medium text-sm transition-all duration-200 shadow-[0_4px_24px_rgba(83,98,248,0.4)] flex items-center justify-center gap-2 font-sans tracking-wide disabled:opacity-50"
                  >
                    {loading ? (
                      <span>Submitting to Engineering Desk...</span>
                    ) : (
                      <span>Submit</span>
                    )}
                  </button>
                </div>
              </form>
            ) : (
              <motion.div
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                className="py-12 text-center"
              >
                <div className="w-14 h-14 rounded-full bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400 mx-auto mb-4">
                  <Check size={28} />
                </div>
                <h3 className="font-serif text-2xl text-white mb-2">Elevation Brief Transmitted</h3>
                <p className="text-xs text-[#A3A3A3] max-w-sm mx-auto mb-4 leading-relaxed font-light">
                  Thank you, <span className="text-white font-medium">{firstName}</span>. Your brief for{' '}
                  <span className="text-white font-medium">{city}</span> has been assigned reference ticket:
                </p>

                <div className="inline-block px-4 py-2 rounded-lg bg-[#16120D] border border-[#C4973B]/40 text-[#C4973B] font-mono text-sm tracking-wider mb-6">
                  {ticketId}
                </div>

                <p className="text-[11px] text-[#7E786F] max-w-xs mx-auto mb-6">
                  Our engineering desk in DLF Phase 2 will analyze your elevation specifications and contact you at +91 {phoneNumber}.
                </p>

                <button
                  onClick={() => {
                    setSubmitted(false);
                    setFirstName('');
                    setPhoneNumber('');
                    setCity('');
                    setMessage('');
                    setFiles([]);
                  }}
                  className="px-6 py-2.5 rounded-full text-xs font-mono uppercase tracking-wider bg-white/10 hover:bg-white/20 text-white border border-white/15 transition-colors"
                >
                  Send Another Inquiry
                </button>
              </motion.div>
            )}
          </div>
        </div>

        <section aria-labelledby="office-map-title" className="mt-10 sm:mt-14 overflow-hidden rounded-2xl border border-[#2D2319] bg-[#0A0907]">
          <div className="p-5 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-5">
            <div>
              <p className="text-[10px] font-mono uppercase tracking-[0.2em] text-[#A57A42] mb-2">FIND US IN GURUGRAM</p>
              <h2 id="office-map-title" className="text-2xl sm:text-3xl font-serif text-white">Visit our head office</h2>
              <p className="mt-2 text-sm text-[#A3A3A3]">M2/31, DLF Phase-2, Gurugram, Haryana</p>
              <p className="mt-2 text-xs text-[#A3A3A3]">Directions pin: KAVA homes, N-5, DLF Phase 2.</p>
            </div>
            <a href="https://maps.app.goo.gl/bQLAubfdmHeWbqcv6?g_st=awb" target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center gap-2 rounded-full border border-[#C4973B]/50 px-6 py-3 text-sm text-[#C4973B] hover:bg-[#C4973B] hover:text-black transition-colors shrink-0">
              Get directions <ArrowRight size={16} aria-hidden="true" />
            </a>
          </div>
          <iframe
            title="Directions map: KAVA homes, N-5, DLF Phase 2, Gurugram"
            src="https://maps.google.com/maps?cid=14074791356789746604&output=embed"
            className="block w-full h-[320px] sm:h-[420px] border-0"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
          />
        </section>
      </div>
    </main>
  );
}
