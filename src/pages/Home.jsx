import React from 'react';
import SEOHead from '../components/SEOHead';
import Hero from '../components/Hero';
import Services from '../components/Services';
import CaseStudies from '../components/CaseStudies';
import Pricing from '../components/Pricing';
import LeadEstimator from '../components/LeadEstimator';
import Testimonials from '../components/Testimonials';
import FAQ from '../components/FAQ';
import Founder from '../components/Founder';
import { ROUTE_META } from '../config/siteConfig';

const Home = () => {
  const meta = ROUTE_META['/'];

  return (
    <main>
      <SEOHead
        title={meta.title}
        description={meta.description}
        canonicalPath="/"
      />
      <Hero />
      <Services />
      <CaseStudies />
      <Pricing />
      <LeadEstimator id="free-audit" />
      <Testimonials />
      <FAQ id="faq" />
      <Founder />
    </main>
  );
};

export default Home;
