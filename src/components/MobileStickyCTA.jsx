import React from 'react';
import { Sparkles } from 'lucide-react';
import { FaWhatsapp } from 'react-icons/fa';
import { buildWhatsAppUrl } from '../config/siteConfig';
import { useAuditModal } from '../context/AuditModalContext';
import './MobileStickyCTA.css';

const MobileStickyCTA = () => {
  const { openAuditModal } = useAuditModal();

  return (
    <div className="mobile-sticky-bar" role="region" aria-label="Quick Contact Actions">
      <a
        href={buildWhatsAppUrl()}
        target="_blank"
        rel="noopener noreferrer"
        className="mobile-sticky-btn mobile-sticky-wa"
      >
        <FaWhatsapp size={19} />
        <span>WhatsApp Chat</span>
      </a>
      <button
        type="button"
        onClick={() => openAuditModal()}
        className="mobile-sticky-btn mobile-sticky-audit"
      >
        <Sparkles size={17} />
        <span>Get Free Audit</span>
      </button>
    </div>
  );
};

export default MobileStickyCTA;
