import { ArrowUpRight, AlertCircle } from 'lucide-react';
import Reveal from '../ui/Reveal';
import { JOURNEY_MILESTONES } from '../../data/portfolioData';

export default function JourneySection() {
  return (
    <section id="journey" className="section section-alt">
      <div className="container">
        <Reveal>
          <div className="section-header">
            <span className="section-kicker">02 // TIMELINE</span>
            <h2 className="section-title">My Technical Journey</h2>
            <p className="section-intro">
              Verified learning milestones from my first C compilation to building web workflows—without
              fabricated dates or inflated claims.
            </p>
          </div>
        </Reveal>

        <div className="timeline">
          <div className="timeline-rail" aria-hidden="true" />
          {JOURNEY_MILESTONES.map((item, idx) => (
            <Reveal key={item.step} delay={idx * 55} className="timeline-item">
              <div className="timeline-node" aria-hidden="true">
                <span>{item.step}</span>
              </div>

              <article className="timeline-card">
                <div className="timeline-card-top">
                  <span className="timeline-step-label">MILESTONE {item.step}</span>
                  <span
                    className={`status-pill ${
                      item.status === 'Details Pending' ? 'status-pill-warn' : ''
                    }`}
                  >
                    {item.status}
                  </span>
                </div>

                <h3 className="timeline-title">{item.title}</h3>
                <p className="timeline-desc">{item.description}</p>

                {item.note && (
                  <p className="timeline-note">
                    <AlertCircle size={14} aria-hidden="true" />
                    <span>{item.note}</span>
                  </p>
                )}

                <div className="timeline-footer">
                  <div className="tag-list">
                    {item.tags.map((tag) => (
                      <span key={tag} className="tech-tag">
                        {tag}
                      </span>
                    ))}
                  </div>

                  {item.link && (
                    <a
                      href={item.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-repo-link"
                    >
                      <span>Repository</span>
                      <ArrowUpRight size={14} aria-hidden="true" />
                    </a>
                  )}
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
