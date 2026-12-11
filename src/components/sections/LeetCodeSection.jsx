import {
  Github,
  ArrowUpRight,
  CheckCircle2,
  FolderTree,
  FileCheck2,
  Tags,
  Code2,
} from 'lucide-react';
import Reveal from '../ui/Reveal';
import { LEETCODE_PROFILE } from '../../data/portfolioData';

export default function LeetCodeSection() {
  const { stats, topics, acceptedProblems } = LEETCODE_PROFILE;

  const metrics = [
    { label: 'Total Solved', value: stats.total, sub: `All in ${LEETCODE_PROFILE.primaryLanguage}`, tone: 'total' },
    { label: 'Easy', value: stats.easy, sub: 'Verified Accepted', tone: 'easy' },
    { label: 'Medium', value: stats.medium, sub: 'Verified Accepted', tone: 'medium' },
    { label: 'Hard', value: stats.hard, sub: 'Verified Accepted', tone: 'hard' },
  ];

  return (
    <section id="leetcode" className="section">
      <div className="container">
        <Reveal>
          <div className="section-header">
            <span className="section-kicker">05 // PROBLEM SOLVING</span>
            <h2 className="section-title">LeetCode Progress</h2>
            <p className="section-intro">
              Verified problem-solving progress from my LeetCode profile (
              <code>{LEETCODE_PROFILE.username}</code>) linked to my GitHub account.
            </p>
          </div>
        </Reveal>

        <Reveal delay={80}>
          <div className="leetcode-dashboard">
            <div className="leetcode-banner leetcode-banner-verified" role="status">
              <CheckCircle2 size={18} className="banner-icon" aria-hidden="true" />
              <div>
                <strong>
                  Verified LeetCode Profile Connected — {LEETCODE_PROFILE.realName} (
                  <code>{LEETCODE_PROFILE.username}</code>)
                </strong>
                <p>
                  Solved counts, topic breakdown, and accepted submissions below are verified from
                  your public LeetCode profile linked to <code>github.com/vtharun88</code>. Note:
                  <code>vtharun88/leetcode-solutions</code> is not yet published as a public GitHub
                  repository.
                </p>
              </div>
            </div>

            <div className="leetcode-stats-grid">
              {metrics.map((m) => (
                <div key={m.label} className={`stat-box stat-${m.tone}`}>
                  <span className="stat-label">{m.label}</span>
                  <span className="stat-value">{m.value}</span>
                  <span className="stat-sub">{m.sub}</span>
                </div>
              ))}
            </div>

            <div className="leetcode-topics-bar">
              <div className="panel-title-row">
                <Tags size={16} aria-hidden="true" />
                <h3>Topics Covered</h3>
              </div>
              <div className="topic-chip-grid">
                {topics.map((topic) => (
                  <span key={topic.name} className="topic-chip">
                    <span>{topic.name}</span>
                    <span className="topic-count">{topic.count}</span>
                  </span>
                ))}
              </div>
            </div>

            <div className="leetcode-two-col">
              <div className="leetcode-panel">
                <div className="panel-title-row">
                  <FileCheck2 size={16} aria-hidden="true" />
                  <h3>Verified Accepted Submissions</h3>
                </div>
                <p className="panel-caption">
                  Recent accepted solutions verified on LeetCode (all solved in{' '}
                  {LEETCODE_PROFILE.primaryLanguage}):
                </p>
                <div className="discussed-list">
                  {acceptedProblems.map((problem) => (
                    <a
                      key={problem.slug}
                      href={`https://leetcode.com/problems/${problem.slug}/`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="discussed-item discussed-item-link"
                    >
                      <span className="discussed-name">{problem.title}</span>
                      <span className="discussed-badge is-accepted">
                        Accepted · {problem.lang}
                      </span>
                    </a>
                  ))}
                </div>
              </div>

              <div className="leetcode-panel">
                <div className="panel-title-row">
                  <FolderTree size={16} aria-hidden="true" />
                  <h3>Solutions Repository Plan</h3>
                </div>
                <p className="panel-caption">
                  Target documentation structure for <code>vtharun88/leetcode-solutions</code>:
                </p>
                <ul className="panel-list">
                  <li>8 required LeetCode problems organized into 4 topic-wise folders</li>
                  <li>Accepted C implementations synced with explanations &amp; intuition</li>
                  <li>
                    <code>README.md</code> with introduction, name, roll number (pending), and table
                    of contents
                  </li>
                  <li>Time and space complexity analysis for each problem</li>
                  <li>
                    <code>PROGRESS.md</code> tracking date, problem, topic, difficulty, status, and
                    time
                  </li>
                  <li>Full GitHub commit history documenting incremental progress</li>
                </ul>
              </div>
            </div>

            <div className="leetcode-footer">
              <a
                href={LEETCODE_PROFILE.profileUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="project-btn project-btn-primary"
              >
                <Code2 size={16} aria-hidden="true" />
                <span>LeetCode Profile ({LEETCODE_PROFILE.username})</span>
                <ArrowUpRight size={14} aria-hidden="true" />
              </a>

              <a
                href={LEETCODE_PROFILE.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="project-btn project-btn-ghost"
              >
                <Github size={16} aria-hidden="true" />
                <span>vtharun88/leetcode-solutions (Pending Publish)</span>
                <ArrowUpRight size={14} aria-hidden="true" />
              </a>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
