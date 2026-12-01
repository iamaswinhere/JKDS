import React from 'react';
import SEOHead from '../components/SEOHead';
import Pricing from '../components/Pricing';
import FAQ from '../components/FAQ';
import LeadEstimator from '../components/LeadEstimator';
import { ROUTE_META } from '../config/siteConfig';

const PricingPage = () => {
  const meta = ROUTE_META['/pricing'];

  return (
    <main style={{ paddingTop: '5.5rem' }}>
      <SEOHead
        title={meta.title}
        description={meta.description}
        canonicalPath="/pricing"
      />
      <Pricing id="pricing-packages" />
      <LeadEstimator id="free-audit" />
      <FAQ id="pricing-faq" />
    </main>
  );
};

export default PricingPage;
