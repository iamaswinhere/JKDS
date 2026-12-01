import React from 'react';
import {
  Monitor,
  ShoppingBag,
  Search,
  Code2,
  Sparkles,
  Smartphone,
  ArrowRight,
  Check,
} from 'lucide-react';
import { SERVICES_CATALOG } from '../config/siteConfig';
import { useAuditModal } from '../context/AuditModalContext';
import './Services.css';

const iconMap = {
  Monitor,
  ShoppingBag,
  Search,
  Code2,
  Sparkles,
  Smartphone,
};

const Services = ({ id = 'services' }) => {
  const { openAuditModal } = useAuditModal();

  return (
    <section id={id} className="services-section">
      <div className="container">
        <div className="services-header">
          <span className="section-eyebrow">
            Web Development Agency in Palakkad &amp; Kerala
          </span>
          <h2 className="section-title">
            Web Apps, Shopify &amp;{' '}
            <span className="text-gradient">Digital Marketing &amp; SEO Services Kerala</span>
          </h2>
          <p className="section-subtitle">
            Serving ambitious brands as custom website &amp; Shopify developers in Coimbatore,
            Palakkad, Thrissur, Kochi, and the GCC—built for speed, search visibility, and
            consistent B2B inquiries.
          </p>
        </div>

        <div className="services-grid">
          {SERVICES_CATALOG.map((service) => {
            const Icon = iconMap[service.icon] || Monitor;
            return (
              <article key={service.id} className="service-card glass-panel hover-scale">
                <div
                  className="service-icon"
                  style={{
                    color: service.accent,
                    borderColor: `${service.accent}33`,
                    background: `${service.accent}14`,
                  }}
                >
                  <Icon size={26} />
                </div>

                <h3 className="service-title">{service.title}</h3>
                <p className="service-description">{service.description}</p>

                <ul className="service-highlights">
                  {service.highlights.map((item) => (
                    <li key={item}>
                      <Check size={14} className="service-check" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <button
                  type="button"
                  onClick={() =>
                    openAuditModal({
                      serviceIds: [service.estimatorServiceId],
                    })
                  }
                  className="service-card-cta"
                >
                  <span>Get Estimate for {service.shortTitle}</span>
                  <ArrowRight size={15} />
                </button>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Services;
