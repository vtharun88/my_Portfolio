import { Github, ArrowUpRight, FolderGit2, Info } from 'lucide-react';
import Reveal from '../ui/Reveal';
import TiltCard from '../ui/TiltCard';
import PortfolioRepoExplorer from './PortfolioRepoExplorer';
import { FEATURED_PROJECTS, OTHER_VERIFIED_REPOS } from '../../data/portfolioData';

export default function ProjectsSection() {
  return (
    <section id="projects" className="section">
      <div className="container">
        <Reveal>
          <div className="section-header">
            <span className="section-kicker">03 // WORK</span>
            <h2 className="section-title">Featured Projects</h2>
            <p className="section-intro">
              Practical builds, collaborative exercises, structured DSA practice, and academic
              concepts—each labeled transparently by its real implementation status.
            </p>
          </div>
        </Reveal>

        <div className="projects-grid">
          {FEATURED_PROJECTS.map((project, idx) => (
            <Reveal key={project.number} delay={idx * 60}>
              <TiltCard as="article" className="project-card" maxTilt={5}>
                <div className="project-card-sheen" aria-hidden="true" />

                <div className="project-top-row">
                  <span className="project-number">PROJECT {project.number}</span>
                  <span className={`project-status tone-${project.statusTone}`}>
                    {project.status}
                  </span>
                </div>

                <div className="project-heading-group">
                  <span className="project-category">{project.category}</span>
                  <h3 className="project-title">{project.title}</h3>
                  <p className="project-subtitle">{project.subtitle}</p>
                </div>

                <p className="project-desc">{project.description}</p>

                <ul className="project-details">
                  {project.details.map((line, i) => (
                    <li key={i}>{line}</li>
                  ))}
                </ul>

                <div className="project-bottom">
                  <div className="tag-list">
                    {project.technologies.map((tech) => (
                      <span key={tech} className="tech-tag">
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="project-actions">
                    {project.githubUrl ? (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="project-btn project-btn-primary"
                      >
                        <Github size={15} aria-hidden="true" />
                        <span>{project.githubLabel}</span>
                        <ArrowUpRight size={14} aria-hidden="true" />
                      </a>
                    ) : (
                      <span className="project-btn project-btn-muted">
                        <Info size={14} aria-hidden="true" />
                        <span>{project.githubLabel}</span>
                      </span>
                    )}

                    {project.secondaryUrl && (
                      <a
                        href={project.secondaryUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="project-btn project-btn-ghost"
                      >
                        <span>{project.secondaryLabel}</span>
                        <ArrowUpRight size={14} aria-hidden="true" />
                      </a>
                    )}
                  </div>
                </div>
              </TiltCard>
            </Reveal>
          ))}
        </div>

        <Reveal delay={90}>
          <PortfolioRepoExplorer />
        </Reveal>

        <Reveal delay={110}>
          <div className="other-repos-block">
            <div className="other-repos-header">
              <div className="other-repos-title-wrap">
                <FolderGit2 size={17} aria-hidden="true" />
                <h3>More Verified Repositories on GitHub</h3>
              </div>
              <span className="other-repos-sub">
                Additional coursework &amp; practice repositories from github.com/vtharun88
              </span>
            </div>

            <div className="other-repos-grid">
              {OTHER_VERIFIED_REPOS.map((repo) => (
                <a
                  key={repo.name}
                  href={repo.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mini-repo-card"
                >
                  <div className="mini-repo-top">
                    <span className="mini-repo-name">{repo.name}</span>
                    <ArrowUpRight size={14} aria-hidden="true" />
                  </div>
                  <p className="mini-repo-desc">{repo.description}</p>
                  <span className="mini-repo-lang">{repo.language}</span>
                </a>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
