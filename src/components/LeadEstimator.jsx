import React, { useState, useEffect } from 'react';
import {
  Globe,
  ShoppingBag,
  Cpu,
  Search,
  Sparkles,
  Check,
  ArrowRight,
  ArrowLeft,
  X,
  CheckCircle2,
  Clock,
  Mail,
} from 'lucide-react';
import { FaWhatsapp } from 'react-icons/fa';
import toast from 'react-hot-toast';
import {
  SITE_CONFIG,
  ESTIMATOR_SERVICES,
  ESTIMATOR_TIMELINES,
  buildWhatsAppUrl,
} from '../config/siteConfig';
import { useAuditModal } from '../context/AuditModalContext';
import './LeadEstimator.css';

const iconMap = {
  Globe,
  ShoppingBag,
  Cpu,
  Search,
  Sparkles,
};

export const LeadEstimatorForm = ({
  initialTier = null,
  initialServices = [],
  compact = false,
  onClose = null,
}) => {
  const [step, setStep] = useState(1);
  const [selectedServices, setSelectedServices] = useState(
    initialServices.length > 0 ? initialServices : ['business-website']
  );
  const [selectedTier, setSelectedTier] = useState(initialTier);
  const [websiteUrl, setWebsiteUrl] = useState('');
  const [timeline, setTimeline] = useState('one-month');
  const [name, setName] = useState('');
  const [businessName, setBusinessName] = useState('');
  const [whatsapp, setWhatsapp] = useState('');
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (initialTier !== undefined) {
      setSelectedTier(initialTier);
    }
    if (initialServices && initialServices.length > 0) {
      setSelectedServices(initialServices);
    }
  }, [initialTier, initialServices]);

  const toggleService = (id) => {
    setSelectedServices((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const selectedServiceLabels = ESTIMATOR_SERVICES.filter((s) =>
    selectedServices.includes(s.id)
  ).map((s) => s.label);

  const selectedTimelineLabel =
    ESTIMATOR_TIMELINES.find((t) => t.id === timeline)?.label || timeline;

  const buildInquiryMessage = () => {
    const lines = [
      `Hi ${SITE_CONFIG.brandName}! I'd like a Free 5-Minute Website Audit & Project Estimate.`,
      '',
      `Name: ${name || 'Not provided'}`,
      `Business: ${businessName || 'Not provided'}`,
      `WhatsApp: ${whatsapp || 'Not provided'}`,
      email ? `Email: ${email}` : null,
      selectedTier ? `Selected Package: ${selectedTier}` : null,
      `Service Goals: ${selectedServiceLabels.join(', ') || 'General Consultation'}`,
      `Timeline: ${selectedTimelineLabel}`,
      websiteUrl ? `Current Website URL (for FREE Audit): ${websiteUrl}` : 'Current Website: None / New Build',
    ].filter(Boolean);
    return lines.join('\n');
  };

  const handleNextFromStep1 = () => {
    if (selectedServices.length === 0) {
      toast.error('Please select at least one service goal.');
      return;
    }
    setStep(2);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim() || !businessName.trim() || !whatsapp.trim()) {
      toast.error('Please enter your name, business name, and WhatsApp number.');
      return;
    }
    setSubmitted(true);
    const waUrl = buildWhatsAppUrl(buildInquiryMessage());
    toast.success('Audit & estimate summary ready! Opening WhatsApp...');
    window.open(waUrl, '_blank', 'noopener,noreferrer');
  };

  const handleReset = () => {
    setSubmitted(false);
    setStep(1);
  };

  if (submitted) {
    const waUrl = buildWhatsAppUrl(buildInquiryMessage());
    const mailtoUrl = `mailto:${SITE_CONFIG.email}?subject=${encodeURIComponent(
      `Free Audit & Estimate Request — ${businessName}`
    )}&body=${encodeURIComponent(buildInquiryMessage())}`;

    return (
      <div className={`estimator-card glass-panel ${compact ? 'estimator-compact' : ''}`}>
        <div className="estimator-confirmation">
          <div className="estimator-success-icon">
            <CheckCircle2 size={36} />
          </div>
          <h3 className="estimator-confirm-title">
            Your Audit &amp; Estimate Request Is Ready
          </h3>
          <p className="estimator-confirm-desc">
            Click below to send your pre-filled brief directly on WhatsApp for the fastest
            response from our team in Alathur, Palakkad.
          </p>

          <div className="estimator-summary-box">
            {selectedTier && (
              <div className="estimator-summary-row">
                <span>Package Tier</span>
                <strong>{selectedTier}</strong>
              </div>
            )}
            <div className="estimator-summary-row">
              <span>Selected Services</span>
              <strong>{selectedServiceLabels.join(', ')}</strong>
            </div>
            <div className="estimator-summary-row">
              <span>Timeline</span>
              <strong>{selectedTimelineLabel}</strong>
            </div>
            {websiteUrl && (
              <div className="estimator-summary-row">
                <span>Audit URL</span>
                <strong>{websiteUrl}</strong>
              </div>
            )}
          </div>

          <div className="estimator-confirm-actions">
            <a
              href={waUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary w-full"
            >
              <FaWhatsapp size={19} />
              <span>Send Directly via WhatsApp</span>
            </a>
            <a href={mailtoUrl} className="btn btn-outline w-full">
              <Mail size={17} />
              <span>Send via Email ({SITE_CONFIG.email})</span>
            </a>
          </div>

          <div className="estimator-confirm-footer">
            <button type="button" className="estimator-text-btn" onClick={handleReset}>
              Start another estimate
            </button>
            {onClose && (
              <button type="button" className="estimator-text-btn" onClick={onClose}>
                Close
              </button>
            )}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={`estimator-card glass-panel ${compact ? 'estimator-compact' : ''}`}>
      {/* Progress Header */}
      <div className="estimator-top">
        <div className="estimator-steps" role="tablist" aria-label="Estimator Progress">
          {[1, 2, 3].map((num) => (
            <div
              key={num}
              className={`estimator-step-pill ${
                step === num ? 'active' : step > num ? 'done' : ''
              }`}
            >
              <span className="estimator-step-num">
                {step > num ? <Check size={13} /> : num}
              </span>
              <span className="estimator-step-label">
                {num === 1 ? 'Service Goal' : num === 2 ? 'Site & Timeline' : 'Instant Delivery'}
              </span>
            </div>
          ))}
        </div>

        {selectedTier && (
          <div className="estimator-tier-tag">
            <span>Selected Package:</span> <strong>{selectedTier}</strong>
            <button
              type="button"
              className="estimator-tier-clear"
              onClick={() => setSelectedTier(null)}
              aria-label="Clear selected package"
            >
              <X size={13} />
            </button>
          </div>
        )}
      </div>

      {/* Step 1: Select Service Goals */}
      {step === 1 && (
        <div className="estimator-pane">
          <h3 className="estimator-pane-title">
            What do you want to build or grow?
          </h3>
          <p className="estimator-pane-sub">
            Select one or more goals to tailor your free 5-minute website audit &amp; quote.
          </p>

          <div className="estimator-service-grid">
            {ESTIMATOR_SERVICES.map((service) => {
              const Icon = iconMap[service.icon] || Globe;
              const isSelected = selectedServices.includes(service.id);
              return (
                <button
                  key={service.id}
                  type="button"
                  onClick={() => toggleService(service.id)}
                  className={`estimator-service-card ${isSelected ? 'selected' : ''}`}
                  aria-pressed={isSelected}
                >
                  <div className="estimator-service-icon">
                    <Icon size={20} />
                  </div>
                  <div className="estimator-service-text">
                    <span className="estimator-service-name">{service.label}</span>
                    <span className="estimator-service-desc">{service.description}</span>
                  </div>
                  <span className="estimator-check-indicator" aria-hidden="true">
                    {isSelected && <Check size={14} />}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="estimator-nav-row estimator-nav-end">
            <button
              type="button"
              onClick={handleNextFromStep1}
              className="btn btn-primary"
            >
              <span>Next: Website &amp; Timeline</span>
              <ArrowRight size={17} />
            </button>
          </div>
        </div>
      )}

      {/* Step 2: Business Stage & Timeline */}
      {step === 2 && (
        <div className="estimator-pane">
          <h3 className="estimator-pane-title">
            Tell us your current site &amp; target timeline
          </h3>
          <p className="estimator-pane-sub">
            Share your website URL if you have one—we&apos;ll review its mobile speed and SEO
            gaps for free.
          </p>

          <div className="estimator-field">
            <label htmlFor="audit-website-url">
              Enter your current site for a FREE speed &amp; SEO audit{' '}
              <span className="estimator-optional">(Optional)</span>
            </label>
            <input
              id="audit-website-url"
              type="text"
              placeholder="https://yourbusiness.com"
              className="estimator-input"
              value={websiteUrl}
              onChange={(e) => setWebsiteUrl(e.target.value)}
            />
          </div>

          <div className="estimator-field">
            <label>Preferred Launch Timeline</label>
            <div className="estimator-timeline-grid">
              {ESTIMATOR_TIMELINES.map((item) => {
                const active = timeline === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setTimeline(item.id)}
                    className={`estimator-timeline-card ${active ? 'selected' : ''}`}
                    aria-pressed={active}
                  >
                    <Clock size={16} className="estimator-timeline-icon" />
                    <span className="estimator-timeline-label">{item.label}</span>
                    <span className="estimator-timeline-sub">{item.sublabel}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="estimator-nav-row">
            <button
              type="button"
              onClick={() => setStep(1)}
              className="btn btn-outline"
            >
              <ArrowLeft size={16} />
              <span>Back</span>
            </button>
            <button
              type="button"
              onClick={() => setStep(3)}
              className="btn btn-primary"
            >
              <span>Next: Instant Delivery</span>
              <ArrowRight size={17} />
            </button>
          </div>
        </div>
      )}

      {/* Step 3: Instant Delivery Details */}
      {step === 3 && (
        <form className="estimator-pane" onSubmit={handleSubmit}>
          <h3 className="estimator-pane-title">
            Where should we send your free audit &amp; estimate?
          </h3>
          <p className="estimator-pane-sub">
            No spam or pushy calls—just a clear breakdown of speed, SEO wins, and fixed pricing.
          </p>

          <div className="estimator-form-grid">
            <div className="estimator-field">
              <label htmlFor="est-name">Your Name *</label>
              <input
                id="est-name"
                type="text"
                placeholder="e.g. Arun Nair"
                className="estimator-input"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />
            </div>

            <div className="estimator-field">
              <label htmlFor="est-business">Business Name *</label>
              <input
                id="est-business"
                type="text"
                placeholder="e.g. Malabar Jewellers / Clinic"
                className="estimator-input"
                value={businessName}
                onChange={(e) => setBusinessName(e.target.value)}
                required
              />
            </div>

            <div className="estimator-field">
              <label htmlFor="est-whatsapp">WhatsApp Number (Primary) *</label>
              <input
                id="est-whatsapp"
                type="tel"
                placeholder="+91 98XXX XXXXX"
                className="estimator-input"
                value={whatsapp}
                onChange={(e) => setWhatsapp(e.target.value)}
                required
              />
            </div>

            <div className="estimator-field">
              <label htmlFor="est-email">
                Email Address <span className="estimator-optional">(Optional)</span>
              </label>
              <input
                id="est-email"
                type="email"
                placeholder="you@company.com"
                className="estimator-input"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>
          </div>

          <div className="estimator-nav-row">
            <button
              type="button"
              onClick={() => setStep(2)}
              className="btn btn-outline"
            >
              <ArrowLeft size={16} />
              <span>Back</span>
            </button>
            <button type="submit" className="btn btn-primary">
              <span>Send My Free Audit &amp; Estimate</span>
              <ArrowRight size={17} />
            </button>
          </div>
        </form>
      )}
    </div>
  );
};

export const LeadEstimatorModal = () => {
  const { isOpen, preselectedTier, preselectedServices, closeAuditModal } = useAuditModal();

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e) => {
      if (e.key === 'Escape') closeAuditModal();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKey);
    };
  }, [isOpen, closeAuditModal]);

  if (!isOpen) return null;

  return (
    <div
      className="estimator-modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label="Free 5-Minute Website Audit and Project Estimator"
      onClick={(e) => {
        if (e.target === e.currentTarget) closeAuditModal();
      }}
    >
      <div className="estimator-modal-shell">
        <button
          type="button"
          className="estimator-modal-close"
          onClick={closeAuditModal}
          aria-label="Close estimator modal"
        >
          <X size={20} />
        </button>
        <LeadEstimatorForm
          initialTier={preselectedTier}
          initialServices={preselectedServices}
          compact
          onClose={closeAuditModal}
        />
      </div>
    </div>
  );
};

const LeadEstimator = ({ id = 'free-audit' }) => {
  return (
    <section id={id} className="estimator-section">
      <div className="container">
        <div className="estimator-section-head">
          <span className="section-eyebrow">Free 5-Minute Website Audit</span>
          <h2 className="section-title">
            Instant <span className="text-gradient">Project Estimator</span> &amp; Speed Audit
          </h2>
          <p className="section-subtitle">
            Answer 3 quick steps to get a tailored breakdown of how we can boost your mobile
            speed, Google rankings, and daily WhatsApp leads.
          </p>
        </div>

        <div className="estimator-inline-wrap">
          <LeadEstimatorForm />
        </div>
      </div>
    </section>
  );
};

export default LeadEstimator;
