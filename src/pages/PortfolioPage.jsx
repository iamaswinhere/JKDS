import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ExternalLink, Code2, CheckCircle2, Calendar } from 'lucide-react';
import SEOHead from '../components/SEOHead';
import { CASE_STUDIES, ROUTE_META } from '../config/siteConfig';
import { useAuditModal } from '../context/AuditModalContext';
import './PortfolioPage.css';
import '../components/CaseStudies.css';

const categories = ['All', 'Web Development', 'SaaS & Software'];

const PortfolioPage = () => {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const { openAuditModal } = useAuditModal();
  const meta = ROUTE_META['/portfolio'];

  const filteredItems =
    selectedCategory === 'All'
      ? CASE_STUDIES
      : CASE_STUDIES.filter((item) => item.category === selectedCategory);

  return (
    <main className="portfolio-page">
      <SEOHead
        title={meta.title}
        description={meta.description}
        canonicalPath="/portfolio"
      />

      <section className="portfolio-hero">
        <div className="container">
          <div style={{ textAlign: 'center' }}>
            <span className="section-eyebrow">Verified Client Builds</span>
          </div>
          <h1 className="section-title">
            Result-Driven <span className="text-gradient">Case Studies</span>
          </h1>
          <p className="section-subtitle">
            Explore how we solve speed, credibility, and lead-capture bottlenecks for brands
            across Kerala, Coimbatore, India, and the GCC.
          </p>

          <div className="portfolio-filters">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                className={`portfolio-filter-btn ${selectedCategory === cat ? 'active' : ''}`}
                onClick={() => setSelectedCategory(cat)}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="portfolio-grid-section">
        <div className="container">
          <div className="case-studies-grid">
            {filteredItems.map((study) => (
              <article key={study.id} className="case-study-card glass-panel hover-scale">
                <div className="case-study-media">
                  <img
                    src={study.image}
                    alt={study.title}
                    className="case-study-img"
                  />
                  <span className="case-study-category">{study.category}</span>
                </div>

                <div className="case-study-body">
                  <div className="case-study-title-row">
                    <h2 className="case-study-title">{study.name}</h2>
                    {study.isInternalRoute ? (
                      <Link
                        to={study.liveUrl}
                        className="case-study-live-btn"
                        aria-label={`Open ${study.name}`}
                      >
                        <span>Explore</span>
                        <ExternalLink size={14} />
                      </Link>
                    ) : (
                      <a
                        href={study.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="case-study-live-btn"
                        aria-label={`Visit ${study.name}`}
                      >
                        <span>Live Site</span>
                        <ExternalLink size={14} />
                      </a>
                    )}
                  </div>

                  <div className="case-study-psr">
                    <div className="psr-block">
                      <span className="psr-label psr-problem">Problem</span>
                      <p>{study.problem}</p>
                    </div>
                    <div className="psr-block">
                      <span className="psr-label psr-solution">Solution</span>
                      <p>{study.solution}</p>
                    </div>
                    <div className="psr-block">
                      <span className="psr-label psr-result">Business Result</span>
                      <p>{study.result}</p>
                    </div>
                  </div>

                  <div className="case-study-outcomes">
                    {study.outcomeBadges.map((badge) => (
                      <span key={badge} className="outcome-badge">
                        <CheckCircle2 size={13} />
                        <span>{badge}</span>
                      </span>
                    ))}
                  </div>

                  <div className="case-study-stack">
                    {study.techStack.map((tech) => (
                      <span key={tech} className="stack-pill">
                        <Code2 size={12} /> {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </article>
            ))}
          </div>

          <div className="case-studies-cta glass-panel">
            <div className="case-studies-cta-copy">
              <h3>Want results like these for your business?</h3>
              <p>
                Book a free 5-minute website audit and strategy call to map out your fastest
                path to daily leads.
              </p>
            </div>
            <button
              type="button"
              onClick={() => openAuditModal()}
              className="btn btn-primary btn-lg"
            >
              <Calendar size={18} />
              <span>Book a Free Strategy Call</span>
              <ArrowRight size={17} />
            </button>
          </div>
        </div>
      </section>
    </main>
  );
};

export default PortfolioPage;
