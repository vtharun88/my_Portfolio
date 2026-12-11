import {
  Code,
  Globe,
  Database,
  Wrench,
  BarChart3,
  Cpu,
} from 'lucide-react';
import Reveal from '../ui/Reveal';
import TiltCard from '../ui/TiltCard';
import { SKILL_CATEGORIES } from '../../data/portfolioData';

const CATEGORY_ICONS = {
  LANG: Code,
  WEB: Globe,
  DATA: Database,
  ENV: Wrench,
  PDS: BarChart3,
  CS: Cpu,
};

export default function SkillsSection() {
  return (
    <section id="skills" className="section section-alt">
      <div className="container">
        <Reveal>
          <div className="section-header">
            <span className="section-kicker">04 // STACK</span>
            <h2 className="section-title">Skills &amp; Technologies</h2>
            <p className="section-intro">
              Tools, languages, and core CS concepts I have worked with or am currently learning—presented
              honestly without arbitrary percentage bars.
            </p>
          </div>
        </Reveal>

        <div className="skills-bento">
          {SKILL_CATEGORIES.map((group, idx) => {
            const Icon = CATEGORY_ICONS[group.code] || Code;
            return (
              <Reveal key={group.category} delay={idx * 55}>
                <TiltCard className="skill-card" maxTilt={4}>
                  <div className="skill-card-head">
                    <div className="skill-icon-wrap" aria-hidden="true">
                      <Icon size={18} />
                    </div>
                    <div>
                      <span className="skill-code">{group.code}</span>
                      <h3 className="skill-category-title">{group.category}</h3>
                    </div>
                  </div>

                  <ul className="skill-items">
                    {group.items.map((item) => (
                      <li key={item.name} className="skill-item-row">
                        <span className="skill-name">{item.name}</span>
                        <span className="skill-stage">{item.tag}</span>
                      </li>
                    ))}
                  </ul>
                </TiltCard>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
