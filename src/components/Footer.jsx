import React from 'react';
import { Link } from 'react-router-dom';
import { NavHashLink } from 'react-router-hash-link';
import { FaFacebook, FaWhatsapp, FaInstagram, FaEnvelope, FaPhoneAlt } from 'react-icons/fa';
import { SITE_CONFIG, buildWhatsAppUrl } from '../config/siteConfig';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <h2 className="text-gradient">{SITE_CONFIG.brandName}</h2>
            <p className="footer-desc">
              Web development, Shopify stores, local SEO, and AI growth systems from{' '}
              {SITE_CONFIG.location.label}—serving Palakkad, Thrissur, Kochi, Coimbatore,
              India &amp; the GCC.
            </p>
            <p className="footer-contact-line">
              <a href={`mailto:${SITE_CONFIG.email}`} className="f-link">
                {SITE_CONFIG.email}
              </a>{' '}
              ·{' '}
              <a href={SITE_CONFIG.phoneHref} className="f-link">
                {SITE_CONFIG.phoneDisplay}
              </a>
            </p>
            <div className="social-links">
              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="social-link"
                aria-label="WhatsApp"
              >
                <FaWhatsapp size={20} />
              </a>
              <a
                href={SITE_CONFIG.socialLinks.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="social-link"
                aria-label="Instagram"
              >
                <FaInstagram size={20} />
              </a>
              <a
                href={SITE_CONFIG.socialLinks.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="social-link"
                aria-label="Facebook"
              >
                <FaFacebook size={20} />
              </a>
              <a
                href={`mailto:${SITE_CONFIG.email}`}
                className="social-link"
                aria-label="Email"
              >
                <FaEnvelope size={18} />
              </a>
              <a
                href={SITE_CONFIG.phoneHref}
                className="social-link"
                aria-label="Phone"
              >
                <FaPhoneAlt size={18} />
              </a>
            </div>
          </div>

          <div className="footer-links-group">
            <h3 className="footer-title">Navigation</h3>
            <ul className="footer-links">
              <li><Link to="/" className="f-link">Home</Link></li>
              <li><Link to="/services" className="f-link">Services</Link></li>
              <li><Link to="/portfolio" className="f-link">Case Studies</Link></li>
              <li><Link to="/pricing" className="f-link">Pricing Packages</Link></li>
              <li><Link to="/contact" className="f-link">Free Website Audit</Link></li>
              <li><Link to="/blog" className="f-link">Blog</Link></li>
            </ul>
          </div>

          <div className="footer-links-group">
            <h3 className="footer-title">Solutions</h3>
            <ul className="footer-links">
              <li><Link to="/product" className="f-link">GymOS SaaS</Link></li>
              <li><NavHashLink to="/#free-audit" smooth className="f-link">Project Estimator</NavHashLink></li>
              <li><NavHashLink to="/#faq" smooth className="f-link">FAQs</NavHashLink></li>
              <li>
                <a
                  href={buildWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="f-link"
                >
                  WhatsApp Consultation
                </a>
              </li>
            </ul>
          </div>

          <div className="footer-links-group">
            <h3 className="footer-title">Areas Served</h3>
            <ul className="footer-links">
              <li className="f-link">Alathur &amp; Palakkad</li>
              <li className="f-link">Thrissur &amp; Kochi</li>
              <li className="f-link">Coimbatore, Tamil Nadu</li>
              <li className="f-link">India &amp; GCC Markets</li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <p>&copy; {new Date().getFullYear()} {SITE_CONFIG.brandName}. All rights reserved.</p>
          <p>
            Engineered by{' '}
            <a
              href={SITE_CONFIG.socialLinks.founderSite}
              target="_blank"
              rel="noopener noreferrer"
              className="founder-link"
            >
              aswinraj.co.in
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
