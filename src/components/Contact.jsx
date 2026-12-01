import React from 'react';
import { Mail, Phone, MapPin } from 'lucide-react';
import { FaFacebook, FaWhatsapp, FaInstagram, FaEnvelope, FaPhoneAlt } from 'react-icons/fa';
import { SITE_CONFIG, buildWhatsAppUrl } from '../config/siteConfig';
import { LeadEstimatorForm } from './LeadEstimator';
import './Contact.css';

const Contact = () => {
  return (
    <section id="contact" className="contact-section">
      <div className="container">
        <div className="contact-grid">
          <div className="contact-info">
            <span className="section-eyebrow">Direct Agency Contact</span>
            <h2 className="section-title" style={{ textAlign: 'left' }}>
              Let&apos;s Build Your{' '}
              <span className="text-gradient">Lead-Generating System</span>
            </h2>
            <p className="contact-description">
              Based in {SITE_CONFIG.location.label} and partnering with businesses across{' '}
              Palakkad, Thrissur, Kochi, Coimbatore, India, and the GCC. Use the instant
              estimator or message us directly on WhatsApp.
            </p>

            <div className="contact-methods">
              <a href={`mailto:${SITE_CONFIG.email}`} className="contact-method">
                <div className="contact-icon-wrap glass-panel">
                  <Mail color="var(--accent-primary)" size={20} />
                </div>
                <div>
                  <h4>Business Email</h4>
                  <p>{SITE_CONFIG.email}</p>
                </div>
              </a>

              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="contact-method"
              >
                <div className="contact-icon-wrap glass-panel">
                  <Phone color="var(--accent-secondary)" size={20} />
                </div>
                <div>
                  <h4>WhatsApp &amp; Phone</h4>
                  <p>{SITE_CONFIG.phoneDisplay}</p>
                </div>
              </a>

              <div className="contact-method">
                <div className="contact-icon-wrap glass-panel">
                  <MapPin color="#34d399" size={20} />
                </div>
                <div>
                  <h4>Service Region</h4>
                  <p>{SITE_CONFIG.location.label} · {SITE_CONFIG.location.serviceAreaShort}</p>
                </div>
              </div>
            </div>

            <div className="contact-socials" style={{ marginTop: '2.5rem' }}>
              <h4 style={{ marginBottom: '0.85rem', fontSize: '1.1rem' }}>Connect With Us</h4>
              <div className="social-links-contact" style={{ display: 'flex', gap: '0.85rem' }}>
                <a
                  href={buildWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="social-link hover-scale"
                  aria-label="WhatsApp"
                >
                  <FaWhatsapp size={20} />
                </a>
                <a
                  href={SITE_CONFIG.socialLinks.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="social-link hover-scale"
                  aria-label="Instagram"
                >
                  <FaInstagram size={20} />
                </a>
                <a
                  href={SITE_CONFIG.socialLinks.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="social-link hover-scale"
                  aria-label="Facebook"
                >
                  <FaFacebook size={20} />
                </a>
                <a
                  href={`mailto:${SITE_CONFIG.email}`}
                  className="social-link hover-scale"
                  aria-label="Email"
                >
                  <FaEnvelope size={18} />
                </a>
                <a
                  href={SITE_CONFIG.phoneHref}
                  className="social-link hover-scale"
                  aria-label="Call"
                >
                  <FaPhoneAlt size={18} />
                </a>
              </div>
            </div>
          </div>

          <div className="contact-estimator-col">
            <LeadEstimatorForm compact />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
