import ThemeToggle from './ThemeToggle';
import { useBodyScrollLock } from '../hooks/useBodyScrollLock';
import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link, useLocation } from 'react-router-dom';
import {
  Menu,
  X,
  ChevronDown,
  ArrowUpRight,
  Shield,
  Layers,
  Trees,
} from 'lucide-react';

interface NavbarProps {
  onBookMeeting?: () => void;
}

const productMegaMenuItems = [
  {
    num: '01',
    name: 'Metal Façade Systems',
    descriptor: 'Priority 01 // Flagship Metal Envelopes (Pan-India)',
    description: 'Bespoke parametric metal envelopes, perforated kinetic screens, 3D cassettes and aerodynamic fins.',
    to: '/products/metal-facades',
    image: '/products/covers/metal.webp',
    icon: Shield,
  },
  {
    num: '02',
    name: 'WPC Exterior Systems',
    descriptor: 'Priority 02 // Architectural Catalogue (Pan-India)',
    description: 'Fluted louvers, exterior siding, ceiling baffles & decking with 360° co-extrusion shield from Rai, Sonipat.',
    to: '/products/wpc',
    image: '/products/covers/wpc.webp',
    icon: Trees,
  },
  {
    num: '03',
    name: 'ACP & HPL On-Demand',
    descriptor: 'Priority 03 // According to Your Demand (Delhi NCR)',
    description: 'Zero catalogue constraints. Custom fabrication, CNC tray cassette routing & shade matching exclusively for Delhi NCR.',
    to: '/products/acp',
    image: '/products/covers/acp.webp',
    icon: Layers,
  },
];


const mainNavLinks = [
  { label: 'HOME', to: '/' },
  { label: 'PRODUCTS', to: '/products', hasMega: true },
  { label: 'PROJECTS', to: '/projects' },
  { label: 'ABOUT US', to: '/about' },
  { label: 'SEND US A DRAWING', to: '/send-a-drawing' },
];

export default function Navbar({ onBookMeeting }: NavbarProps) {
  const location = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [productsOpen, setProductsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const visible = scrolled || location.pathname !== '/' || mobileOpen;
  const dropdownTimeout = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Detect scroll to slightly compact the pill and elevate tint
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 80);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useBodyScrollLock(mobileOpen);
  useEffect(() => {
    const query = matchMedia('(min-width: 1024px)');
    const closeMobile = () => { if (query.matches) setMobileOpen(false); setProductsOpen(false); };
    query.addEventListener('change', closeMobile);
    return () => query.removeEventListener('change', closeMobile);
  }, []);

  // Close menus on route change
  useEffect(() => {
    setMobileOpen(false);
    setProductsOpen(false);
  }, [location.pathname]);

  // Handle escape key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMobileOpen(false);
        setProductsOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  useEffect(() => () => {
    if (dropdownTimeout.current) clearTimeout(dropdownTimeout.current);
  }, []);

  const handleProductsEnter = () => {
    if (dropdownTimeout.current) clearTimeout(dropdownTimeout.current);
    setProductsOpen(true);
  };

  const handleProductsLeave = () => {
    dropdownTimeout.current = setTimeout(() => {
      setProductsOpen(false);
    }, 200);
  };

  const isActive = (path: string) => {
    if (path === '/') return location.pathname === '/';
    return location.pathname.startsWith(path);
  };

  return (
    <>
      {/* Floating Pill-Style Navigation Bar with Ultra-Thin Liquid Glass Silhouette */}
      <header
        className={`scroll-navbar fixed inset-x-0 z-50 flex justify-center px-3 sm:px-6 ${visible ? 'is-visible' : ''}`}
        aria-hidden={!visible}
        inert={!visible}
      >
        <nav
          className="thin-nav w-full max-w-6xl flex items-center justify-between px-4 sm:px-6 relative overflow-visible"
          aria-label="Main Navigation"
        >
          {/* Subtle Top Specular Sheen */}
          <div
            className="absolute inset-x-8 top-0 h-[1px] pointer-events-none"
            style={{
              background: 'linear-gradient(90deg, transparent 0%, rgba(255, 255, 255, 0.35) 50%, transparent 100%)',
            }}
          />

          {/* Left: Brand Monogram & Wordmark */}
          <Link
            to="/"
            className="flex items-center gap-2.5 shrink-0 group py-0.5"
            aria-label="KHOMAY CLAD Home"
          >
            <img src="/khomay-icon.png" alt="" width="32" height="32" className="h-8 w-8 object-contain" />
            <span className="text-sm font-medium tracking-[0.12em] text-white">KHOMAY CLAD</span>
          </Link>

          {/* Center: Desktop Navigation Links with Light Typography & Active Capsule */}
          <div className="hidden lg:flex items-center gap-1 xl:gap-1.5 p-0.5 rounded-full bg-white/[0.02]">
            {mainNavLinks.map((link) =>
              link.hasMega ? (
                <div
                  key={link.label}
                  className="relative"
                  onMouseEnter={handleProductsEnter}
                  onMouseLeave={handleProductsLeave}
                >
                  <Link
                    to={link.to}
                    className={`relative z-10 px-3 py-1.5 rounded-full text-[10.5px] uppercase tracking-[0.16em] flex items-center gap-1 transition-colors duration-200 font-light ${
                      isActive('/products')
                        ? 'text-white'
                        : 'text-[#B5AFA5] hover:text-white'
                    }`}
                  >
                    <span>{link.label}</span>
                    <ChevronDown
                      size={10}
                      className={`transition-transform duration-200 ${
                        productsOpen ? 'rotate-180 text-white' : 'text-[#8C8A85]'
                      }`}
                    />
                    {isActive('/products') && (
                      <motion.div
                        layoutId="activeNavCapsule"
                        className="absolute inset-0 rounded-full bg-white/10 border border-white/15 -z-10 shadow-[0_2px_10px_rgba(255,255,255,0.05)]"
                        transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                      />
                    )}
                  </Link>

                  {/* Desktop Liquid Glass Mega-Menu */}
                  <AnimatePresence>
                    {productsOpen && (
                      <motion.div
                        initial={{ opacity: 0, x: '-50%', y: 8 }}
                        animate={{ opacity: 1, x: '-50%', y: 0 }}
                        exit={{ opacity: 0, x: '-50%', y: 6 }}
                        transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                        className="absolute top-full left-1/2 mt-3 w-[660px] p-3.5 rounded-2xl grid grid-cols-3 gap-2.5"
                        style={{
                          background: 'linear-gradient(145deg, rgba(255, 255, 255, 0.08) 0%, rgba(14, 16, 22, 0.72) 45%, rgba(4, 5, 8, 0.92) 100%)',
                          backdropFilter: 'blur(24px) saturate(180%)',
                          WebkitBackdropFilter: 'blur(24px) saturate(180%)',
                          border: '1px solid rgba(255, 255, 255, 0.16)',
                          boxShadow: '0 24px 60px rgba(0, 0, 0, 0.85), inset 0 1px 1.5px rgba(255, 255, 255, 0.3)',
                        }}
                      >
                        {productMegaMenuItems.map((item) => (
                          <Link
                            key={item.num}
                            to={item.to}
                            onClick={() => setProductsOpen(false)}
                            className="group/item flex flex-col p-3 rounded-xl bg-white/[0.02] hover:bg-white/[0.06] border border-white/5 hover:border-white/15 transition-all duration-200 text-left"
                          >
                            <div className="relative w-full h-[88px] rounded-lg overflow-hidden mb-2.5 bg-neutral-900 border border-white/5">
                              <img
                                src={item.image}
                                alt={item.name}
                                className={`w-full h-full bg-black transition-transform duration-500 motion-safe:group-hover/item:scale-[1.025] ${item.to === "/products/metal-facades" ? "object-cover" : "object-contain"}`}
                                loading="lazy"
                              />
                              <span className="absolute top-1.5 left-1.5 text-[9px] font-mono tracking-widest text-white/90 bg-black/70 px-1.5 py-0.5 rounded backdrop-blur-sm">
                                {item.num}
                              </span>
                            </div>
                            <span className="text-[9px] font-mono tracking-wide-arch uppercase text-[#8C8A85] mb-1">
                              {item.descriptor}
                            </span>
                            <span className="text-xs font-normal text-[#F5F5F3] group-hover/item:text-white flex items-center justify-between mb-1">
                              {item.name}
                              <ArrowUpRight
                                size={12}
                                className="opacity-0 -translate-x-1 translate-y-1 group-hover/item:opacity-100 group-hover/item:translate-x-0 group-hover/item:translate-y-0 transition-all text-[#E9E6DE]"
                              />
                            </span>
                            <p className="text-[10.5px] text-[#A3A3A3] leading-relaxed line-clamp-2 font-light">
                              {item.description}
                            </p>
                          </Link>
                        ))}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ) : (
                <Link
                  key={link.label}
                  to={link.to}
                  className={`relative z-10 px-3.5 py-1.5 rounded-full text-[11px] uppercase tracking-[0.16em] transition-colors duration-200 font-light ${
                    isActive(link.to)
                      ? 'text-white'
                      : 'text-[#B5AFA5] hover:text-white'
                  }`}
                >
                  <span>{link.label}</span>
                  {isActive(link.to) && (
                    <motion.div
                      layoutId="activeNavCapsule"
                      className="absolute inset-0 rounded-full bg-white/10 border border-white/15 -z-10 shadow-[0_2px_10px_rgba(255,255,255,0.05)]"
                      transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                    />
                  )}
                </Link>
              )
            )}
          </div>

          {/* Right: Pill Outline CTA with matching liquid glass finish */}
          <div className="flex items-center gap-2">
            <Link
              to="/contact"
              className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-[10.5px] uppercase tracking-[0.14em] font-normal text-white border border-white/20 bg-white/[0.04] hover:bg-white hover:text-black hover:border-white transition-all duration-300 shadow-[inset_0_1px_1px_rgba(255,255,255,0.25)]"
            >
              <span>LET'S TALK</span>
              <ArrowUpRight size={11} />
            </Link>

            <ThemeToggle />

            {/* Mobile Hamburger Button */}
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="lg:hidden p-1.5 rounded-full text-[#F5F5F3] hover:bg-white/10 transition-colors"
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
            >
              {mobileOpen ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </nav>
      </header>

      {/* Mobile Full-Screen Glass Overlay Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            className="fixed inset-0 z-40 bg-black/95 backdrop-blur-2xl flex flex-col justify-between p-6 pt-24 pb-8 overflow-y-auto"
            onClick={(e) => {
              if (e.target === e.currentTarget) setMobileOpen(false);
            }}
          >
            <div className="max-w-md mx-auto w-full flex flex-col gap-6">
              <div className="flex items-center justify-between pb-4 border-b border-white/10">
                <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-[#8C8A85]">
                  NAVIGATION
                </span>
                <span className="text-[10px] font-mono text-[#666]">
                  KHOMAY CLAD
                </span>
              </div>

              <div className="flex flex-col gap-4 text-xl font-light">
                <Link
                  to="/"
                  onClick={() => setMobileOpen(false)}
                  className={`transition-colors py-1 ${isActive('/') && location.pathname === '/' ? 'text-white font-normal' : 'text-[#A3A3A3] hover:text-white'}`}
                >
                  Home
                </Link>

                {/* Mobile Products Submenu */}
                <div className="flex flex-col gap-2 pt-2 border-t border-white/5">
                  <Link
                    to="/products"
                    onClick={() => setMobileOpen(false)}
                    className="text-white font-normal text-base flex items-center justify-between"
                  >
                    <span>Products Overview</span>
                    <ArrowUpRight size={14} className="text-neutral-500" />
                  </Link>
                  <div className="flex flex-col gap-2 pt-2">
                    {productMegaMenuItems.map(item => <Link key={item.to} to={item.to} onClick={() => setMobileOpen(false)} className="flex items-center gap-3 rounded-lg p-2 hover:bg-white/5 text-sm text-neutral-300 hover:text-white">
                      <img src={item.image} alt="" width="56" height="64" loading="lazy" className={`w-14 h-16 shrink-0 rounded-md bg-black ${item.to === '/products/metal-facades' ? 'object-cover' : 'object-contain'}`} />
                      <span>{item.name}</span>
                    </Link>)}
                  </div>
                </div>

                <Link
                  to="/projects"
                  onClick={() => setMobileOpen(false)}
                  className={`transition-colors py-1 ${isActive('/projects') ? 'text-white font-normal' : 'text-[#A3A3A3] hover:text-white'}`}
                >
                  Projects Journal
                </Link>

                <Link
                  to="/about"
                  onClick={() => setMobileOpen(false)}
                  className={`transition-colors py-1 ${isActive('/about') ? 'text-white font-normal' : 'text-[#A3A3A3] hover:text-white'}`}
                >
                  About Studio
                </Link>

                <Link
                  to="/send-a-drawing"
                  onClick={() => setMobileOpen(false)}
                  className={`transition-colors py-1 ${isActive('/send-a-drawing') ? 'text-white font-normal' : 'text-[#A3A3A3] hover:text-white'}`}
                >
                  Send Us a Drawing
                </Link>
              </div>

              <div className="pt-6 border-t border-white/10 flex flex-col gap-3">
                <Link
                  to="/contact"
                  onClick={() => setMobileOpen(false)}
                  className="w-full text-center py-3 rounded-full text-xs uppercase tracking-wider font-normal border border-white/30 text-white hover:bg-white hover:text-black transition-all"
                >
                  LET'S TALK ↗
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
