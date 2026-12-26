import PageReveal from './components/PageReveal';
import Seo from './components/Seo';
import ElevationServicesPage from './pages/ElevationServicesPage';
import SmoothScroll from './components/SmoothScroll';
import { Routes, Route, useLocation, Navigate } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import BookingModal from './components/BookingModal';

import HomePage from './pages/HomePage';
import ProductsPage from './pages/ProductsPage';
import AcpPage from './pages/AcpPage';
import WpcHplPage from './pages/WpcHplPage';
import MetalFacadesPage from './pages/MetalFacadesPage';
import ProjectsPage from './pages/ProjectsPage';
import ProjectDetailPage from './pages/ProjectDetailPage';
import SendDrawingPage from './pages/SendDrawingPage';
import AboutPage from './pages/AboutPage';
import ContactPage from './pages/ContactPage';
import PrivacyPage from './pages/PrivacyPage';
import NotFoundPage from './pages/NotFoundPage';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [pathname]);
  return null;
}

function App() {
  const [bookingOpen, setBookingOpen] = useState(false);

  return (
    <MotionConfig reducedMotion="user"><div className="bg-black text-[#F5F5F3] min-h-screen flex flex-col font-sans selection:bg-[#E9E6DE]/20 selection:text-white">
      <Seo /><SmoothScroll />
      <Navbar onBookMeeting={() => setBookingOpen(true)} />

      <PageReveal />
      <div id="smooth-wrapper"><div id="smooth-content">
      <div className="flex-grow">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/services/house-front-elevation" element={<ElevationServicesPage />} />
          <Route path="/products" element={<ProductsPage />} />
          <Route path="/products/acp" element={<AcpPage />} />
          <Route path="/products/wpc" element={<WpcHplPage />} />
          <Route path="/products/wpc-hpl" element={<WpcHplPage />} />
          <Route path="/products/hpl" element={<Navigate to="/products/acp" replace />} />
          <Route path="/products/metal-facades" element={<MetalFacadesPage />} />
          <Route path="/projects" element={<ProjectsPage />} />
          <Route path="/projects/:slug" element={<ProjectDetailPage />} />
          <Route path="/send-a-drawing" element={<SendDrawingPage />} />
          <Route path="/send-drawing" element={<Navigate to="/send-a-drawing" replace />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/contact" element={<ContactPage onOpenConsultationModal={() => setBookingOpen(true)} />} />
          <Route path="/lets-talk" element={<Navigate to="/contact" replace />} />
          <Route path="/solutions" element={<Navigate to="/products" replace />} />
          <Route path="/privacy" element={<PrivacyPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </div>

      <Footer />
      </div></div>
      <BookingModal isOpen={bookingOpen} onClose={() => setBookingOpen(false)} />
    </div></MotionConfig>
  );
}

export default App;
