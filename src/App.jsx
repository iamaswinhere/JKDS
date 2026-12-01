import React, { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { HelmetProvider } from 'react-helmet-async';
import { Toaster } from 'react-hot-toast';
import { AuditModalProvider } from './context/AuditModalContext';
import Navbar from './components/Navbar';
import PreloaderIntro from './components/PreloaderIntro';
import MobileStickyCTA from './components/MobileStickyCTA';
import { LeadEstimatorModal } from './components/LeadEstimator';
import Footer from './components/Footer';
import Home from './pages/Home';
import ServicesPage from './pages/ServicesPage';
import PortfolioPage from './pages/PortfolioPage';
import PricingPage from './pages/PricingPage';
import ContactPage from './pages/ContactPage';
import BlogPage from './pages/BlogPage';
import BlogPostPage from './pages/BlogPostPage';
import ProductPage from './pages/ProductPage';

const ScrollToTopOnRoute = () => {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (!hash) {
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
  }, [pathname, hash]);
  return null;
};

function App() {
  return (
    <HelmetProvider>
      <AuditModalProvider>
        <PreloaderIntro />
        <Router>
          <ScrollToTopOnRoute />
          <div className="app-container">
            <Toaster
              position="bottom-right"
              toastOptions={{
                style: {
                  background: 'rgba(15, 23, 42, 0.92)',
                  backdropFilter: 'blur(12px)',
                  color: '#f8fafc',
                  border: '1px solid rgba(6, 182, 212, 0.3)',
                },
              }}
            />

            <Navbar />

            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/services" element={<ServicesPage />} />
              <Route path="/portfolio" element={<PortfolioPage />} />
              <Route path="/pricing" element={<PricingPage />} />
              <Route path="/contact" element={<ContactPage />} />
              <Route path="/blog" element={<BlogPage />} />
              <Route path="/blog/:slug" element={<BlogPostPage />} />
              <Route path="/product" element={<ProductPage />} />
            </Routes>

            <Footer />
            <MobileStickyCTA />
            <LeadEstimatorModal />
          </div>
        </Router>
      </AuditModalProvider>
    </HelmetProvider>
  );
}

export default App;
