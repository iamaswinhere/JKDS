import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ExternalLink, Code2, CheckCircle2, Calendar } from 'lucide-react';
import { CASE_STUDIES } from '../config/siteConfig';
import { useAuditModal } from '../context/AuditModalContext';
import './CaseStudies.css';

const CaseStudies = ({ showViewAllLink = true }) => {
  const { openAuditModal } = useAuditModal();

  return (
    <section id="case-studies" className="case-studies-section">
      <div className="container">
        <div className="case-studies-header">
          <div>
            <span className="section-eyebrow">Proven Client Outcomes</span>
            <h2 className="section-title" style={{ textAlign: 'left', marginBottom: '0.6rem' }}>
              Result-Driven <span className="text-gradient">Case Studies</span>
            </h2>
            <p className="case-studies-subtitle">
              Real websites, recruitment platforms, and SaaS systems engineered for sub-second
              speed and consistent lead generation.
            </p>
          </div>
          {showViewAllLink && (
            <Link to="/portfolio" className="btn btn-outline hover-scale">
              View All Projects <ArrowRight size={17} />
            </Link>
          )}
        </div>

        <div className="case-studies-grid">
          {CASE_STUDIES.map((study) => (
            <article key={study.id} className="case-study-card glass-panel hover-scale">
              <div className="case-study-media">
                <img
                  src={study.image}
                  alt={study.title}
                  className="case-study-img"
                  loading="lazy"
                />
                <span className="case-study-category">{study.category}</span>
              </div>

              <div className="case-study-body">
                <div className="case-study-title-row">
                  <h3 className="case-study-title">{study.name}</h3>
                  {study.isInternalRoute ? (
                    <Link
                      to={study.liveUrl}
                      className="case-study-live-btn"
                      aria-label={`Explore ${study.name}`}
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
                      aria-label={`Visit ${study.name} live website`}
                    >
                      <span>Live Site</span>
                      <ExternalLink size={14} />
                    </a>
                  )}
                </div>

                {/* Problem -> Solution -> Result */}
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

                {/* Outcome Badges */}
                <div className="case-study-outcomes">
                  {study.outcomeBadges.map((badge) => (
                    <span key={badge} className="outcome-badge">
                      <CheckCircle2 size={13} />
                      <span>{badge}</span>
                    </span>
                  ))}
                </div>

                {/* Tech Stack */}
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

        {/* High-Intent CTA Strip */}
        <div className="case-studies-cta glass-panel">
          <div className="case-studies-cta-copy">
            <h3>Want results like these for your business?</h3>
            <p>
              Get a free 5-minute breakdown of your current website, competitor keywords, and
              a roadmap to generate daily leads.
            </p>
          </div>
          <button
            type="button"
            onClick={() => openAuditModal()}
            className="btn btn-primary btn-lg"
          >
            <Calendar size={18} />
            <span>Book a Free Strategy Call</span>
          </button>
        </div>
      </div>
    </section>
  );
};

export default CaseStudies;
