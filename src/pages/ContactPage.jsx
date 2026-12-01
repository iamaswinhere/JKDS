import React from 'react';
import SEOHead from '../components/SEOHead';
import Contact from '../components/Contact';
import FAQ from '../components/FAQ';
import { ROUTE_META } from '../config/siteConfig';

const ContactPage = () => {
  const meta = ROUTE_META['/contact'];

  return (
    <main style={{ paddingTop: '5.5rem' }}>
      <SEOHead
        title={meta.title}
        description={meta.description}
        canonicalPath="/contact"
      />
      <Contact />
      <FAQ id="contact-faq" />
    </main>
  );
};

export default ContactPage;
