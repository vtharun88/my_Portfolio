import { GraduationCap, Compass } from 'lucide-react';
import Reveal from '../ui/Reveal';
import { PROFILE, CAREER_GOALS } from '../../data/portfolioData';

export default function EducationGoalsSection() {
  return (
    <section id="education" className="section section-alt">
      <div className="container">
        <div className="edu-goals-split">
          <Reveal className="edu-column">
            <div className="section-header compact">
              <span className="section-kicker">06 // EDUCATION</span>
              <h2 className="section-title">Academic Background</h2>
            </div>

            <div className="education-card">
              <div className="edu-badge-row">
                <span className="edu-icon-box" aria-hidden="true">
                  <GraduationCap size={20} />
                </span>
                <span className="edu-year-pill">{PROFILE.currentYear}</span>
              </div>

              <h3 className="edu-university">{PROFILE.university}</h3>
              <p className="edu-degree">{PROFILE.degree}</p>
              <p className="edu-dept">{PROFILE.department}</p>

              <div className="edu-divider" />

              <dl className="edu-meta">
                <div>
                  <dt>Status</dt>
                  <dd>Currently Enrolled · {PROFILE.currentYear}</dd>
                </div>
                <div>
                  <dt>Focus Areas</dt>
                  <dd>Programming, Data Structures, DBMS, OOP</dd>
                </div>
              </dl>
            </div>
          </Reveal>

          <Reveal delay={90} className="goals-column">
            <div className="section-header compact">
              <span className="section-kicker">07 // AMBITION</span>
              <h2 className="section-title">What&apos;s Next?</h2>
            </div>

            <div className="goals-intro">
              <Compass size={16} aria-hidden="true" />
              <span>Where I&apos;m directing my learning and career effort next:</span>
            </div>

            <div className="goals-list">
              {CAREER_GOALS.map((goal) => (
                <div key={goal.index} className="goal-row">
                  <span className="goal-index">{goal.index}</span>
                  <div>
                    <h3 className="goal-title">{goal.title}</h3>
                    <p className="goal-detail">{goal.detail}</p>
                  </div>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
