export default function WhatsAppButton() {
  return (
    <a href="https://wa.me/917683031828" target="_blank" rel="noopener noreferrer" aria-label="Chat with us on WhatsApp"
      className="on-media fixed right-4 z-[60] grid place-items-center w-14 h-14 rounded-full bg-[#25D366] text-white shadow-lg transition-transform hover:scale-110 active:scale-95"
      style={{ bottom: 'calc(1rem + env(safe-area-inset-bottom, 0px))' }}>
      <svg viewBox="0 0 24 24" width="30" height="30" fill="currentColor" aria-hidden="true">
        <path d="M12 2a10 10 0 0 0-8.6 15L2 22l5.1-1.3A10 10 0 1 0 12 2zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.700 6.700 0 0 1-3.3-2.9c-.2-.4.2-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.800c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3c-.3.3-.9.9-.9 2.200s.9 2.500 1 2.700c.1.2 1.800 2.800 4.500 3.900 1.7.7 2.300.8 3.100.6.500-.1 1.5-.6 1.700-1.200.2-.6.2-1.100.2-1.200-.1-.1-.3-.2-.5-.3z" />
      </svg>
    </a>
  );
}
