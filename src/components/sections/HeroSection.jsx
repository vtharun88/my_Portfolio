import { ArrowDown, ArrowUpRight, Github, Sparkles } from 'lucide-react';
import HeroScene from '../three/HeroScene';
import MagneticButton from '../ui/MagneticButton';
import { PROFILE } from '../../data/portfolioData';

export default function HeroSection() {
  return (
    <section id="home" className="hero-section">
      <div className="hero-glow hero-glow-blue" aria-hidden="true" />
      <div className="hero-glow hero-glow-purple" aria-hidden="true" />

      <div className="container hero-grid">
        <div className="hero-copy">
          <div className="hero-badge hero-stagger-1">
            <span className="status-pulse" aria-hidden="true" />
            <span>{PROFILE.university} · B.Tech CSE · {PROFILE.currentYear}</span>
          </div>

          <h1 className="hero-title hero-stagger-2">
            Hi, I&apos;m <span className="text-accent">Tharun</span>.
          </h1>

          <p className="hero-subtitle hero-stagger-3">
            Computer Science Student <span className="sep">|</span> Developer{' '}
            <span className="sep">|</span> Problem Solver
          </p>

          <p className="hero-support hero-stagger-4">
            Building my future through code, creativity, and continuous learning.
          </p>

          <div className="hero-cta-row hero-stagger-5">
            <MagneticButton href="#projects" variant="primary">
              <span>Explore My Work</span>
              <ArrowUpRight size={17} aria-hidden="true" />
            </MagneticButton>

            <MagneticButton
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              variant="secondary"
            >
              <Github size={17} aria-hidden="true" />
              <span>GitHub Profile</span>
            </MagneticButton>
          </div>

          <div className="hero-meta-strip hero-stagger-6">
            <div className="meta-chip">
              <span className="meta-label">FOCUS</span>
              <span className="meta-val">Software Dev &amp; DSA</span>
            </div>
            <div className="meta-chip">
              <span className="meta-label">ENVIRONMENT</span>
              <span className="meta-val">Debian GNU/Linux</span>
            </div>
            <div className="meta-chip">
              <span className="meta-label">PUBLIC REPOS</span>
              <span className="meta-val">14 on GitHub</span>
            </div>
          </div>
        </div>

        <div className="hero-stage">
          <HeroScene />
          <div className="stage-caption">
            <Sparkles size={13} aria-hidden="true" />
            <span>Interactive 3D Core — Move pointer or drag to inspect</span>
          </div>
        </div>
      </div>

      <a href="#about" className="scroll-cue" aria-label="Scroll to About section">
        <span className="scroll-cue-text">Scroll</span>
        <span className="scroll-cue-line">
          <ArrowDown size={14} aria-hidden="true" />
        </span>
      </a>
    </section>
  );
}
