import { Terminal, MapPin, GraduationCap, Code2 } from 'lucide-react';
import Reveal from '../ui/Reveal';
import { PROFILE } from '../../data/portfolioData';

export default function AboutSection() {
  return (
    <section id="about" className="section">
      <div className="container">
        <Reveal>
          <div className="section-header">
            <span className="section-kicker">01 // ABOUT</span>
            <h2 className="section-title">A Little About Me</h2>
          </div>
        </Reveal>

        <div className="about-layout">
          <Reveal delay={80} className="about-sidebar">
            <div className="spec-panel">
              <div className="spec-panel-head">
                <Terminal size={15} aria-hidden="true" />
                <span>developer_profile.txt</span>
              </div>

              <dl className="spec-list">
                <div className="spec-row">
                  <dt>
                    <GraduationCap size={14} aria-hidden="true" />
                    <span>Institution</span>
                  </dt>
                  <dd>{PROFILE.university}</dd>
                </div>
                <div className="spec-row">
                  <dt>
                    <Code2 size={14} aria-hidden="true" />
                    <span>Program</span>
                  </dt>
                  <dd>B.Tech · CSE ({PROFILE.currentYear})</dd>
                </div>
                <div className="spec-row">
                  <dt>
                    <MapPin size={14} aria-hidden="true" />
                    <span>Daily Setup</span>
                  </dt>
                  <dd>Debian GNU/Linux · VS Code</dd>
                </div>
              </dl>

              <div className="spec-principle">
                <span className="spec-quote-mark">&ldquo;</span>
                Learn by writing, breaking, fixing, and shipping real code—one small milestone at a time.
              </div>
            </div>
          </Reveal>

          <Reveal delay={140} className="about-prose">
            <p className="prose-lead">
              I&apos;m Tharun, a second-year B.Tech Computer Science and Engineering student at{' '}
              <strong>{PROFILE.university}</strong> who believes programming only really clicks when
              you sit down and build something with it.
            </p>
            <p>
              My coding journey started with the fundamentals—setting up GCC and VS Code on Debian
              GNU/Linux, compiling my first C programs, and learning how memory, pointers, and data
              structures actually work beneath the surface. From a simple <code>hello.c</code>{' '}
              exercise to a terminal-based 2D graphics editor in C and Python data analysis
              assignments, each small project taught me how to structure code cleanly and debug my
              own mistakes.
            </p>
            <p>
              Alongside coursework, I work on algorithmic problem-solving through LeetCode, explore
              HTML, CSS, JavaScript, SQL, and Python, and use GitHub to document my progress
              openly. I&apos;m still early in my engineering journey—with plenty left to learn—and
              I&apos;m focused on turning curiosity into consistent, practical software skills.
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
