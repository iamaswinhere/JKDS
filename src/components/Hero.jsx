import React from 'react';
import { ArrowRight, Sparkles, Zap, Smartphone, SearchCheck, MapPin } from 'lucide-react';
import { FaWhatsapp } from 'react-icons/fa';
import { buildWhatsAppUrl } from '../config/siteConfig';
import { useAuditModal } from '../context/AuditModalContext';
import './Hero.css';

const trustMetrics = [
  { icon: Zap, label: '< 0.8s Load Speed' },
  { icon: Smartphone, label: '100% Mobile-First' },
  { icon: SearchCheck, label: 'SEO & Schema Ready' },
  { icon: MapPin, label: 'Palakkad • Coimbatore • GCC' },
];

const Hero = () => {
  const { openAuditModal } = useAuditModal();

  return (
    <section id="hero" className="hero-section">
      <div className="hero-bg-ambient" aria-hidden="true" />
      <div className="hero-cinematic-beams" aria-hidden="true" />
      <div className="hero-subtle-grid" aria-hidden="true" />
      <div className="hero-vignette" aria-hidden="true" />

      <div className="container hero-container">
        <div className="hero-content">
          <div className="hero-pill">
            <Sparkles size={14} className="hero-pill-icon" />
            <span>Web Apps • Shopify • Local SEO • AI Ads — Kerala &amp; GCC</span>
          </div>

          <h1 className="hero-title">
            We Build Fast, Lead-Generating{' '}
            <span className="text-gradient">Websites &amp; AI Growth Systems</span>{' '}
            for Businesses.
          </h1>

          <p className="hero-description">
            Stop losing mobile customers to slow, outdated websites. We engineer custom
            MERN/Next.js web apps, high-converting Shopify stores, and local SEO funnels
            built to turn visitors into daily inquiries.
          </p>

          <div className="hero-cta">
            <button
              type="button"
              onClick={() => openAuditModal()}
              className="btn btn-primary btn-lg hero-primary-btn"
            >
              <span>Get a Free 5-Minute Website Audit</span>
              <ArrowRight size={19} />
            </button>
            <a
              href={buildWhatsAppUrl(
                'Hi JK Digital Solutions, I want to discuss a website/digital growth project for my business.'
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-whatsapp btn-lg hero-secondary-btn"
            >
              <FaWhatsapp size={20} />
              <span>Chat on WhatsApp</span>
            </a>
          </div>

          <div className="hero-trust-strip" aria-label="Key Performance Guarantees">
            {trustMetrics.map(({ icon: Icon, label }) => (
              <div key={label} className="hero-trust-card">
                <Icon size={17} className="hero-trust-icon" />
                <span>{label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
