import { Github, Mail, Linkedin, ArrowUpRight, Clock } from 'lucide-react';
import Reveal from '../ui/Reveal';
import MagneticButton from '../ui/MagneticButton';
import { PROFILE } from '../../data/portfolioData';

export default function ContactSection() {
  const year = new Date().getFullYear();

  return (
    <>
      <section id="contact" className="section">
        <div className="container">
          <Reveal>
            <div className="section-header">
              <span className="section-kicker">08 // CONNECT</span>
              <h2 className="section-title">Let&apos;s Connect</h2>
              <p className="section-intro">
                Always open to connecting with fellow developers, students, and engineers—building
                things, learning together, and exploring opportunities.
              </p>
            </div>
          </Reveal>

          <Reveal delay={80}>
            <div className="contact-grid">
              <div className="contact-card contact-card-primary">
                <div className="contact-card-head">
                  <span className="contact-icon" aria-hidden="true">
                    <Github size={20} />
                  </span>
                  <span className="contact-verified-tag">Verified Profile</span>
                </div>

                <h3>GitHub</h3>
                <p>
                  Browse my source code, C &amp; Python coursework, data-structure exercises, and
                  this portfolio repository.
                </p>

                <div className="contact-handle">github.com/{PROFILE.githubUsername}</div>

                <MagneticButton
                  href={PROFILE.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  variant="primary"
                >
                  <span>Visit GitHub Profile</span>
                  <ArrowUpRight size={16} aria-hidden="true" />
                </MagneticButton>
              </div>

              <div className="contact-card contact-card-pending">
                <div className="contact-card-head">
                  <span className="contact-icon" aria-hidden="true">
                    <Mail size={20} />
                  </span>
                  <span className="contact-pending-tag">
                    <Clock size={12} aria-hidden="true" />
                    <span>Pending Verification</span>
                  </span>
                </div>

                <h3>Email</h3>
                <p>
                  Direct email address has not been provided yet. It will be displayed here once
                  confirmed by Tharun.
                </p>
                <div className="contact-placeholder">email pending verification</div>
              </div>

              <div className="contact-card contact-card-pending">
                <div className="contact-card-head">
                  <span className="contact-icon" aria-hidden="true">
                    <Linkedin size={20} />
                  </span>
                  <span className="contact-pending-tag">
                    <Clock size={12} aria-hidden="true" />
                    <span>Pending Verification</span>
                  </span>
                </div>

                <h3>LinkedIn</h3>
                <p>
                  LinkedIn profile URL will be linked here once provided and verified—no placeholder
                  profiles or fake contact forms.
                </p>
                <div className="contact-placeholder">linkedin profile pending</div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <footer className="site-footer">
        <div className="container footer-inner">
          <p className="footer-tagline">
            Designed and built with curiosity, creativity, and code.
          </p>
          <div className="footer-right">
            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="footer-link"
            >
              <Github size={15} aria-hidden="true" />
              <span>@{PROFILE.githubUsername}</span>
            </a>
            <span className="footer-sep" aria-hidden="true">
              ·
            </span>
            <span className="footer-copy">&copy; {year} {PROFILE.name}</span>
          </div>
        </div>
      </footer>
    </>
  );
}
