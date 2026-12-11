import { useState } from 'react';
import { FileCode2, Terminal, ArrowUpRight, Github } from 'lucide-react';
import { ACTIVITY_1_REPO } from '../../data/portfolioData';

export default function PortfolioRepoExplorer() {
  const [selectedName, setSelectedName] = useState(ACTIVITY_1_REPO.files[0].name);
  const activeFile =
    ACTIVITY_1_REPO.files.find((f) => f.name === selectedName) ||
    ACTIVITY_1_REPO.files[0];

  return (
    <div className="repo-explorer">
      <div className="repo-explorer-header">
        <div className="repo-explorer-title-group">
          <span className="repo-explorer-kicker">REPOSITORY CONTENTS // {ACTIVITY_1_REPO.repoName}</span>
          <h3>{ACTIVITY_1_REPO.title}</h3>
          <p>
            Interactive source preview of every file from{' '}
            <code>{ACTIVITY_1_REPO.repoName}</code>—my Activity 1 development setup and
            multi-language hello-world sandbox.
          </p>
        </div>

        <a
          href={ACTIVITY_1_REPO.repoUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="project-btn project-btn-primary"
        >
          <Github size={15} aria-hidden="true" />
          <span>Open Repo</span>
          <ArrowUpRight size={14} aria-hidden="true" />
        </a>
      </div>

      <div className="repo-workbench">
        <div className="repo-file-list" role="tablist" aria-label="Files in vtharun88/Portfolio">
          {ACTIVITY_1_REPO.files.map((file) => {
            const isActive = file.name === activeFile.name;
            return (
              <button
                key={file.name}
                type="button"
                role="tab"
                aria-selected={isActive}
                className={`repo-file-tab ${isActive ? 'is-active' : ''}`}
                onClick={() => setSelectedName(file.name)}
              >
                <FileCode2 size={15} aria-hidden="true" />
                <div className="repo-file-meta">
                  <span className="repo-file-name">{file.name}</span>
                  <span className="repo-file-role">{file.language} · {file.role}</span>
                </div>
              </button>
            );
          })}
        </div>

        <div className="repo-viewer" role="tabpanel">
          <div className="repo-viewer-bar">
            <div className="repo-viewer-dots" aria-hidden="true">
              <span />
              <span />
              <span />
            </div>
            <span className="repo-viewer-path">
              {ACTIVITY_1_REPO.repoName}/main/{activeFile.name}
            </span>
            <a
              href={activeFile.githubFileUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="repo-viewer-ext"
            >
              <span>View on GitHub</span>
              <ArrowUpRight size={13} aria-hidden="true" />
            </a>
          </div>

          <pre className="repo-code-block">
            <code>{activeFile.code}</code>
          </pre>

          <div className="repo-output-bar">
            <div className="repo-output-cmd">
              <Terminal size={14} aria-hidden="true" />
              <span>{activeFile.outputLabel}</span>
            </div>
            <div className="repo-output-val">{activeFile.output}</div>
          </div>
        </div>
      </div>
    </div>
  );
}
