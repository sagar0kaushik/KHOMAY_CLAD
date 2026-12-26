import { useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import { submitEnquiry } from '../lib/enquiry';

const field = 'w-full rounded-2xl border border-white/15 bg-[#0d0d0d] px-4 py-4 text-base text-white outline-none focus:border-[#295bff]';

export default function ContactPage(_props: { onOpenConsultationModal?: () => void }) {
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'done'>('idle');
  const [error, setError] = useState('');
  const [fileName, setFileName] = useState('');
  async function send(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const text = (k: string) => String(data.get(k) || '').trim();
    const file = data.get('file') as File;
    if (text('website')) { setStatus('done'); return; }
    setStatus('sending'); setError('');
    try {
      await submitEnquiry({ name: text('name'), phone: text('phone'), city: text('city'), message: text('message'), source: 'Contact / drawing enquiry' }, file?.size ? file : undefined);
      setStatus('sent');
      window.setTimeout(() => setStatus('done'), 900);
    } catch (err) {
      setStatus('idle'); setError(err instanceof Error ? err.message : 'Could not send. Please call us.');
    }
  }
  return (
    <div className="bg-black text-white min-h-screen px-5 pt-28 pb-24">
      <div className="enquiry max-w-lg mx-auto">
        <h1 className="text-4xl md:text-5xl font-light text-center">Tell us about your project</h1>
        {status === 'done' ? (
          <p role="status" className="mt-10 rounded-3xl border border-white/15 p-8 text-center text-lg">Thank you. Your enquiry has been sent.</p>
        ) : (
          <form onSubmit={send} className="mt-8 space-y-3">
            <input name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />
            <input className={field} name="name" required autoComplete="name" placeholder="Name" aria-label="Name" />
            <input className={field} name="phone" type="tel" required autoComplete="tel" pattern="[0-9+ ()\\-]{10,18}" title="Enter a valid phone number" placeholder="Phone" aria-label="Phone" />
            <input className={field} name="city" required autoComplete="address-level2" placeholder="City" aria-label="City" />
            <textarea className={field} name="message" required rows={3} placeholder="What do you need?" aria-label="Message" />
            <label className="block rounded-2xl border border-dashed border-white/20 p-4 text-sm text-neutral-400 cursor-pointer">
              {fileName || 'Attach a drawing or photo (optional, up to 4 MB)'}
              <input type="file" name="file" accept=".jpg,.jpeg,.png,.pdf,.dwg" className="sr-only" onChange={e => setFileName(e.target.files?.[0]?.name || '')} />
            </label>
            {error && <p role="alert" className="text-sm text-red-400">{error}</p>}
            <button type="submit" disabled={status !== 'idle'} className={`progress-button is-${status}`}>
              <span aria-hidden="true" className="progress-fill" />
              <span aria-live="polite" className="relative">{status === 'sending' ? 'Sending your enquiry…' : status === 'sent' ? '✓ Sent' : 'Send enquiry'}</span>
            </button>
            <p className="text-center text-xs text-neutral-500">By sending, you accept our <Link to="/privacy" className="underline">privacy policy</Link>.</p>
          </form>
        )}
        <p className="mt-4 text-center text-xs text-neutral-500">ACP cladding is available in Delhi NCR only.</p>
        <div className="mt-8 rounded-3xl border border-white/15 p-6">
          <h2 className="text-xl font-light">Visit our office</h2>
          <address className="mt-2 not-italic text-neutral-400">M2/31, DLF Phase-2, Gurugram, Haryana</address>
          <iframe title="Office location map" loading="lazy" src="https://www.google.com/maps?q=M2%2F31%2C+DLF+Phase+2%2C+Gurugram%2C+Haryana&output=embed" className="mt-4 w-full h-56 rounded-2xl border-0" />
          <a href="https://www.google.com/maps/search/?api=1&query=M2%2F31%2C+DLF+Phase+2%2C+Gurugram%2C+Haryana" target="_blank" rel="noopener noreferrer" className="mt-3 inline-block py-2 text-sm underline">Get directions</a>
          <p className="mt-3 text-sm text-neutral-500">Plants in Sonipat: Nathupur (metal) and Rai Industrial Area (WPC).</p>
        </div>
        <div className="mt-8 flex flex-wrap justify-center gap-x-6 text-sm text-neutral-400">
          <a className="py-2" href="tel:+917062163040">+91 70621 63040</a>
          <a className="py-2" href="tel:+917683031828">+91 76830 31828</a>
          <a className="py-2" href="mailto:khomayclad@gmail.com">khomayclad@gmail.com</a>
        </div>
      </div>
    </div>
  );
}
