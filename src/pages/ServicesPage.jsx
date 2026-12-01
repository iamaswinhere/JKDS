import React from 'react';
import SEOHead from '../components/SEOHead';
import Services from '../components/Services';
import Pricing from '../components/Pricing';
import FAQ from '../components/FAQ';
import LeadEstimator from '../components/LeadEstimator';
import { ROUTE_META } from '../config/siteConfig';
import './ServicesPage.css';

const ServicesPage = () => {
  const meta = ROUTE_META['/services'];

  return (
    <main className="services-page" style={{ paddingTop: '5.5rem', minHeight: '100vh' }}>
      <SEOHead
        title={meta.title}
        description={meta.description}
        canonicalPath="/services"
      />
      <Services id="all-services" />
      <Pricing id="services-pricing" />
      <LeadEstimator id="free-audit" />
      <FAQ id="services-faq" />
    </main>
  );
};

export default ServicesPage;
