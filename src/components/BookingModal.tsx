import { submitEnquiry } from '../lib/enquiry';
import { useBodyScrollLock } from '../hooks/useBodyScrollLock';
import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, CheckCircle, Calendar, Clock, Send, ShieldCheck } from 'lucide-react';

interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function BookingModal({ isOpen, onClose }: BookingModalProps) {
  const [formData, setFormData] = useState({
    name: '',
    city: '',
    phone: '',
    email: '',
    organization: '',
    projectType: 'Commercial',
    materialInterest: 'ACP Collections',
    preferredDate: '',
    preferredTime: 'Morning (10:00 - 13:00)',
    notes: '',
  });

  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [refId, setRefId] = useState('');

  useBodyScrollLock(isOpen);
  // Close on escape key
  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (isOpen) {
      window.addEventListener('keydown', handleKey);

    }
    return () => {
      window.removeEventListener('keydown', handleKey);

    };
  }, [isOpen, onClose]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault(); if(loading) return;setError('');setLoading(true);
    try {const result=await submitEnquiry({...formData,message:formData.notes,source:'Consultation booking'});setRefId(result.requestId);setSubmitted(true);}
    catch(error){setError(error instanceof Error ? error.message : 'Unable to save enquiry.');}
    finally{setLoading(false);}
  };

  const handleReset = () => {
    setSubmitted(false);
    setFormData({
      name: '',
    city: '',
      phone: '',
      email: '',
      organization: '',
      projectType: 'Commercial',
      materialInterest: 'ACP Collections',
      preferredDate: '',
      preferredTime: 'Morning (10:00 - 13:00)',
      notes: '',
    });
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/80 backdrop-blur-[24px]"
          />

          {/* Dialog Container */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 16 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="relative w-full max-w-2xl bg-[#0D0D0D] border border-[#262626] rounded-2xl p-6 sm:p-10 shadow-[0_32px_80px_rgba(0,0,0,0.95)] z-10 max-h-[90vh] overflow-y-auto text-[#F5F5F3]"
            role="dialog"
            aria-modal="true"
            aria-labelledby="modal-title"
          >
            {/* Close Button */}
            <button
              onClick={onClose}
              className="absolute top-6 right-6 p-2 rounded-full text-[#737373] hover:text-white hover:bg-white/5 transition-colors"
              aria-label="Close dialog"
            >
              <X size={18} />
            </button>

            {!submitted ? (
              <div>
                <span className="text-[11px] font-mono uppercase tracking-wide-arch text-[#737373] block mb-2">
                  PROJECT INQUIRY // STEP 01
                </span>
                <h3 id="modal-title" className="text-2xl sm:text-3xl font-light text-[#F5F5F3]">
                  Request an Elevation Consultation
                </h3>
                <p className="text-sm text-[#A3A3A3] mt-2 mb-8 leading-relaxed">
                  Connect directly with the studio owners to review elevations, material compatibility, and engineering scope. Our team will verify slot availability and contact you.
                </p>

                <form onSubmit={handleSubmit} className="flex flex-col gap-5">
{error && <p role="alert" className="text-sm text-red-300">{error}</p>}
<label className="block text-sm">City<input required value={formData.city} onChange={e=>setFormData({...formData,city:e.target.value})} className="mt-2 block w-full rounded-lg bg-neutral-900 border border-neutral-700 p-3" placeholder="Project city" /></label>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs uppercase tracking-architectural text-[#A3A3A3] mb-1.5">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        placeholder="e.g. Ar. Vikram Mehta"
                        className="w-full bg-[#141414] border border-[#262626] rounded-lg px-4 py-3 text-sm text-[#F5F5F3] focus:border-[#E9E6DE] focus:outline-none transition-colors"
                      />
                    </div>
                    <div>
                      <label className="block text-xs uppercase tracking-architectural text-[#A3A3A3] mb-1.5">
                        Phone / WhatsApp *
                      </label>
                      <input
                        type="tel"
                        required
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        placeholder="+91 98765 43210"
                        className="w-full bg-[#141414] border border-[#262626] rounded-lg px-4 py-3 text-sm text-[#F5F5F3] focus:border-[#E9E6DE] focus:outline-none transition-colors"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs uppercase tracking-architectural text-[#A3A3A3] mb-1.5">
                        Email Address *
                      </label>
                      <input
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder="architect@firm.com"
                        className="w-full bg-[#141414] border border-[#262626] rounded-lg px-4 py-3 text-sm text-[#F5F5F3] focus:border-[#E9E6DE] focus:outline-none transition-colors"
                      />
                    </div>
                    <div>
                      <label className="block text-xs uppercase tracking-architectural text-[#A3A3A3] mb-1.5">
                        Organization / Practice
                      </label>
                      <input
                        type="text"
                        value={formData.organization}
                        onChange={(e) => setFormData({ ...formData, organization: e.target.value })}
                        placeholder="Studio / Developer Name"
                        className="w-full bg-[#141414] border border-[#262626] rounded-lg px-4 py-3 text-sm text-[#F5F5F3] focus:border-[#E9E6DE] focus:outline-none transition-colors"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs uppercase tracking-architectural text-[#A3A3A3] mb-1.5">
                        Project Typology
                      </label>
                      <select
                        value={formData.projectType}
                        onChange={(e) => setFormData({ ...formData, projectType: e.target.value })}
                        className="w-full bg-[#141414] border border-[#262626] rounded-lg px-4 py-3 text-sm text-[#F5F5F3] focus:border-[#E9E6DE] focus:outline-none transition-colors"
                      >
                        <option value="Commercial">Commercial Office / Flagship</option>
                        <option value="Residential">Residential Villa / Penthouse</option>
                        <option value="Hospitality">Hospitality &amp; Resort</option>
                        <option value="Institutional">Institutional &amp; Civic</option>
                        <option value="Retail">Retail Storefront Elevation</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs uppercase tracking-architectural text-[#A3A3A3] mb-1.5">
                        Primary Material Focus
                      </label>
                      <select
                        value={formData.materialInterest}
                        onChange={(e) => setFormData({ ...formData, materialInterest: e.target.value })}
                        className="w-full bg-[#141414] border border-[#262626] rounded-lg px-4 py-3 text-sm text-[#F5F5F3] focus:border-[#E9E6DE] focus:outline-none transition-colors"
                      >
                        <option value="ACP Collections">ACP Composite Collections</option>
                        <option value="WPC Fluted Louvers">WPC &amp; Fluted Louvers</option>
                        <option value="HPL Compact Panels">HPL Compact Exterior Cladding</option>
                        <option value="Metal Facade Systems">Bespoke Metal Façade Systems</option>
                        <option value="Comprehensive Envelope">Multi-Material Combination</option>
                      </select>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs uppercase tracking-architectural text-[#A3A3A3] mb-1.5 flex items-center gap-1.5">
                        <Calendar size={13} />
                        <span>Preferred Discussion Date</span>
                      </label>
                      <input
                        type="date"
                        value={formData.preferredDate}
                        onChange={(e) => setFormData({ ...formData, preferredDate: e.target.value })}
                        className="w-full bg-[#141414] border border-[#262626] rounded-lg px-4 py-3 text-sm text-[#F5F5F3] focus:border-[#E9E6DE] focus:outline-none transition-colors"
                      />
                    </div>
                    <div>
                      <label className="block text-xs uppercase tracking-architectural text-[#A3A3A3] mb-1.5 flex items-center gap-1.5">
                        <Clock size={13} />
                        <span>Preferred Window</span>
                      </label>
                      <select
                        value={formData.preferredTime}
                        onChange={(e) => setFormData({ ...formData, preferredTime: e.target.value })}
                        className="w-full bg-[#141414] border border-[#262626] rounded-lg px-4 py-3 text-sm text-[#F5F5F3] focus:border-[#E9E6DE] focus:outline-none transition-colors"
                      >
                        <option value="Morning (10:00 - 13:00)">Morning (10:00 - 13:00 IST)</option>
                        <option value="Afternoon (14:00 - 17:00)">Afternoon (14:00 - 17:00 IST)</option>
                        <option value="Evening (17:00 - 19:30)">Evening (17:00 - 19:30 IST)</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs uppercase tracking-architectural text-[#A3A3A3] mb-1.5">
                      Elevation Scope / Notes
                    </label>
                    <textarea
                      rows={3}
                      value={formData.notes}
                      onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                      placeholder="Mention building height, approximate facade area, or specific finish requirements..."
                      className="w-full bg-[#141414] border border-[#262626] rounded-lg px-4 py-3 text-sm text-[#F5F5F3] focus:border-[#E9E6DE] focus:outline-none transition-colors resize-none"
                    />
                  </div>

                  <p className="text-[11px] text-[#737373] leading-relaxed flex items-center gap-1.5">
                    <ShieldCheck size={14} className="text-[#E9E6DE] shrink-0" />
                    <span>
                      Direct studio consultation. Submission initiates review with founding partners Mayank Khurana or Khusvendra Sharma.
                    </span>
                  </p>

                  <div className="pt-2 flex items-center justify-end gap-3">
                    <button
                      type="button"
                      onClick={onClose}
                      className="px-5 py-2.5 rounded-full text-xs uppercase tracking-architectural text-[#A3A3A3] hover:text-white transition-colors"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      disabled={loading}
                      className="fill-button px-6 py-3 rounded-full text-xs uppercase tracking-architectural font-medium bg-[#E9E6DE] text-black hover:bg-white transition-all flex items-center gap-2 disabled:opacity-50"
                    >
                      {loading ? (
                        <span>Transmitting Request...</span>
                      ) : (
                        <>
                          <span>Submit Consultation Request</span>
                          <Send size={13} />
                        </>
                      )}
                    </button>
                  </div>
                </form>
              </div>
            ) : (
              <div className="py-8 text-center flex flex-col items-center">
                <div className="w-16 h-16 rounded-full bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400 mb-6">
                  <CheckCircle size={32} />
                </div>
                <span className="text-[11px] font-mono uppercase tracking-wide-arch text-emerald-400 mb-1">
                  CONSULTATION REQUEST LOGGED
                </span>
                <h4 className="text-2xl font-light text-[#F5F5F3] mb-3">
                  Thank you, {formData.name}
                </h4>
                <p className="text-sm text-[#A3A3A3] max-w-md leading-relaxed mb-6">
                  Your project consultation details have been recorded. Our architectural partners will review your requirements and reach out via phone/WhatsApp within 24 hours.
                </p>
                <div className="p-3 px-5 rounded-lg bg-[#141414] border border-[#262626] font-mono text-xs text-[#E9E6DE] mb-8">
                  Reference: {refId}
                </div>
                <button
                  onClick={handleReset}
                  className="fill-button px-6 py-2.5 rounded-full text-xs uppercase tracking-architectural bg-white text-black font-medium hover:bg-[#E9E6DE] transition-all"
                >
                  Done
                </button>
              </div>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
