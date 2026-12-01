import React from 'react';
import { CheckCircle2, ArrowRight, Sparkles } from 'lucide-react';
import { PRICING_TIERS } from '../config/siteConfig';
import { useAuditModal } from '../context/AuditModalContext';
import './Pricing.css';

const Pricing = ({ id = 'pricing' }) => {
  const { openAuditModal } = useAuditModal();

  const handleSelectTier = (tier) => {
    openAuditModal({
      tierName: tier.name,
      serviceIds: tier.recommendedServices,
    });
  };

  return (
    <section id={id} className="pricing-overview-section">
      <div className="container">
        <div className="pricing-overview-head">
          <span className="section-eyebrow">Transparent Starting Packages</span>
          <h2 className="section-title">
            Clear <span className="text-gradient">Growth Packages</span> Built for ROI
          </h2>
          <p className="section-subtitle">
            Structured tiers for businesses across Palakkad, Thrissur, Kochi, Coimbatore, and
            the GCC—every build starts with a free website audit and fixed scope.
          </p>
        </div>

        <div className="pricing-tiers-grid">
          {PRICING_TIERS.map((tier) => (
            <article
              key={tier.id}
              className={`pricing-tier-card glass-panel ${tier.popular ? 'is-popular' : ''}`}
            >
              <div className="pricing-tier-top">
                <span className={`pricing-tier-badge ${tier.popular ? 'badge-popular' : ''}`}>
                  {tier.popular && <Sparkles size={13} />}
                  <span>{tier.badge}</span>
                </span>
                <h3 className="pricing-tier-name">{tier.name}</h3>
                <p className="pricing-tier-desc">{tier.description}</p>
              </div>

              <div className="pricing-tier-price-box">
                <div className="pricing-tier-price">
                  {tier.startingPrice}
                  <span> {tier.priceSuffix}</span>
                </div>
                <div className="pricing-tier-note">{tier.priceNote}</div>
              </div>

              <ul className="pricing-tier-features">
                {tier.features.map((feature) => (
                  <li key={feature} className="pricing-tier-feature">
                    <CheckCircle2
                      size={18}
                      className="pricing-feature-check"
                    />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>

              <button
                type="button"
                onClick={() => handleSelectTier(tier)}
                className={`btn w-full ${tier.popular ? 'btn-primary' : 'btn-outline'}`}
              >
                <span>{tier.ctaLabel}</span>
                <ArrowRight size={16} />
              </button>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Pricing;
