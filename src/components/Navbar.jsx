import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { NavHashLink } from 'react-router-hash-link';
import { Menu, X, ArrowRight } from 'lucide-react';
import { FaWhatsapp } from 'react-icons/fa';
import { SITE_CONFIG, buildWhatsAppUrl } from '../config/siteConfig';
import { useAuditModal } from '../context/AuditModalContext';
import './Navbar.css';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { openAuditModal } = useAuditModal();
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 36);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location.pathname, location.hash]);

  const navLinks = [
    { name: 'Services', to: '/services', isHash: false },
    { name: 'Case Studies', to: '/portfolio', isHash: false },
    { name: 'Pricing', to: '/pricing', isHash: false },
    { name: 'Free Audit', to: '/#free-audit', isHash: true },
    { name: 'Blog', to: '/blog', isHash: false },
  ];

  const handleOpenAudit = () => {
    setMobileMenuOpen(false);
    openAuditModal();
  };

  return (
    <header className={`navbar-header ${isScrolled ? 'scrolled' : ''}`}>
      <div className="container navbar-container">
        <Link
          to="/"
          className="navbar-brand"
          aria-label={`${SITE_CONFIG.brandName} Home`}
        >
          <img src="/logo.svg" alt={SITE_CONFIG.brandName} className="navbar-logo-img" />
          <span className="navbar-logo-text text-gradient">{SITE_CONFIG.brandName}</span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="navbar-desktop-nav" aria-label="Primary Navigation">
          <ul className="navbar-nav-list">
            {navLinks.map((link) => (
              <li key={link.name}>
                {link.isHash ? (
                  <NavHashLink
                    to={link.to}
                    smooth
                    className="navbar-link"
                  >
                    {link.name}
                  </NavHashLink>
                ) : (
                  <Link
                    to={link.to}
                    className={`navbar-link ${location.pathname === link.to ? 'active' : ''}`}
                  >
                    {link.name}
                  </Link>
                )}
              </li>
            ))}
          </ul>
        </nav>

        {/* Desktop Conversion CTAs */}
        <div className="navbar-actions">
          <a
            href={buildWhatsAppUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-sm btn-whatsapp navbar-wa-btn"
          >
            <FaWhatsapp size={16} />
            <span>WhatsApp Us</span>
          </a>
          <button
            type="button"
            onClick={handleOpenAudit}
            className="btn btn-sm btn-primary navbar-audit-btn"
          >
            <span>Get Free Website Audit</span>
            <ArrowRight size={15} />
          </button>
        </div>

        {/* Mobile Menu Toggle */}
        <button
          type="button"
          className={`navbar-mobile-toggle ${mobileMenuOpen ? 'open' : ''}`}
          onClick={() => setMobileMenuOpen((prev) => !prev)}
          aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={mobileMenuOpen}
        >
          {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Dropdown Drawer */}
      <div
        className={`navbar-mobile-menu glass-panel ${mobileMenuOpen ? 'is-open' : 'is-closed'}`}
        aria-hidden={!mobileMenuOpen}
      >
        <ul className="navbar-mobile-list">
          {navLinks.map((link) => (
            <li key={link.name}>
              {link.isHash ? (
                <NavHashLink
                  to={link.to}
                  smooth
                  className="navbar-mobile-link"
                  onClick={() => setMobileMenuOpen(false)}
                  tabIndex={mobileMenuOpen ? 0 : -1}
                >
                  {link.name}
                </NavHashLink>
              ) : (
                <Link
                  to={link.to}
                  className="navbar-mobile-link"
                  onClick={() => setMobileMenuOpen(false)}
                  tabIndex={mobileMenuOpen ? 0 : -1}
                >
                  {link.name}
                </Link>
              )}
            </li>
          ))}
          <li>
            <Link
              to="/contact"
              className="navbar-mobile-link"
              onClick={() => setMobileMenuOpen(false)}
              tabIndex={mobileMenuOpen ? 0 : -1}
            >
              Contact
            </Link>
          </li>
        </ul>

        <div className="navbar-mobile-ctas">
          <button
            type="button"
            onClick={handleOpenAudit}
            className="btn btn-primary w-full"
            tabIndex={mobileMenuOpen ? 0 : -1}
          >
            Get Free Website Audit <ArrowRight size={16} />
          </button>
          <a
            href={buildWhatsAppUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-whatsapp w-full"
            tabIndex={mobileMenuOpen ? 0 : -1}
          >
            <FaWhatsapp size={17} /> WhatsApp Us
          </a>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
