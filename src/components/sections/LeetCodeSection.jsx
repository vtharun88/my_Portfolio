import { Github, ArrowUpRight, Activity, FolderTree, FileCheck2 } from 'lucide-react';
import Reveal from '../ui/Reveal';
import { DISCUSSED_LEETCODE_PROBLEMS } from '../../data/portfolioData';

const LEETCODE_REPO = 'https://github.com/vtharun88/leetcode-solutions';

const METRICS = [
  { label: 'Total Solved', value: '—', tone: 'total' },
  { label: 'Easy', value: '—', tone: 'easy' },
  { label: 'Medium', value: '—', tone: 'medium' },
  { label: 'Hard', value: '—', tone: 'hard' },
];

export default function LeetCodeSection() {
  return (
    <section id="leetcode" className="section">
      <div className="container">
        <Reveal>
          <div className="section-header">
            <span className="section-kicker">05 // PROBLEM SOLVING</span>
            <h2 className="section-title">LeetCode Progress</h2>
            <p className="section-intro">
              Dedicated tracker for algorithmic problem-solving and my structured solutions
              repository.
            </p>
          </div>
        </Reveal>

        <Reveal delay={80}>
          <div className="leetcode-dashboard">
            <div className="leetcode-banner" role="status">
              <Activity size={18} className="banner-icon" aria-hidden="true" />
              <div>
                <strong>Live Statistics Not Connected Yet</strong>
                <p>
                  No live LeetCode profile API is connected, and{' '}
                  <code>vtharun88/leetcode-solutions</code> is not currently accessible as a public
                  repository on GitHub. Exact solved counts, acceptance rates, and submission status
                  are intentionally omitted rather than fabricated.
                </p>
              </div>
            </div>

            <div className="leetcode-stats-grid">
              {METRICS.map((m) => (
                <div key={m.label} className={`stat-box stat-${m.tone}`}>
                  <span className="stat-label">{m.label}</span>
                  <span className="stat-value">{m.value}</span>
                  <span className="stat-sub">Not connected</span>
                </div>
              ))}
            </div>

            <div className="leetcode-two-col">
              <div className="leetcode-panel">
                <div className="panel-title-row">
                  <FolderTree size={16} aria-hidden="true" />
                  <h3>Repository Structure &amp; Requirements</h3>
                </div>
                <ul className="panel-list">
                  <li>8 required LeetCode problems organized into 4 topic-wise folders</li>
                  <li>Accepted solution submissions with clean, readable implementations</li>
                  <li>
                    <code>README.md</code> with introduction, name, roll number (pending), and table
                    of contents
                  </li>
                  <li>Individual problem explanations with approach &amp; algorithm notes</li>
                  <li>Time and space complexity analysis per problem</li>
                  <li>
                    <code>PROGRESS.md</code> tracking date, problem, topic, difficulty, status, and
                    time
                  </li>
                </ul>
              </div>

              <div className="leetcode-panel">
                <div className="panel-title-row">
                  <FileCheck2 size={16} aria-hidden="true" />
                  <h3>Previously Discussed Practice Problems</h3>
                </div>
                <p className="panel-caption">
                  Discussed in prior practice sessions—displayed below as unverified until confirmed
                  in the repository:
                </p>
                <div className="discussed-list">
                  {DISCUSSED_LEETCODE_PROBLEMS.map((problem) => (
                    <div key={problem} className="discussed-item">
                      <span className="discussed-name">{problem}</span>
                      <span className="discussed-badge">Unverified</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="leetcode-footer">
              <a
                href={LEETCODE_REPO}
                target="_blank"
                rel="noopener noreferrer"
                className="project-btn project-btn-primary"
              >
                <Github size={16} aria-hidden="true" />
                <span>vtharun88/leetcode-solutions</span>
                <ArrowUpRight size={14} aria-hidden="true" />
              </a>
              <span className="leetcode-repo-note">
                Link targets github.com/vtharun88/leetcode-solutions (currently private or pending
                publish)
              </span>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
