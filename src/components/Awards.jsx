import Reveal from './Reveal.jsx';
import SectionHead from './SectionHead.jsx';
import Hanamaru from './Hanamaru.jsx';
import { awards, beyond } from '../data/awards.js';
import { ui } from '../data/ui.js';

export default function Awards() {
  return (
    <section id="awards" className="section wrap">
      <SectionHead id="awards" title={ui.awards.title} lead={ui.awards.lead} />
      <div className="awards">
        {awards.map((a, i) => (
          <Reveal className="card award" key={a.title} delay={(i % 2) * 0.05}>
            <Hanamaru />
            <div>
              <h3>{a.title}</h3>
              <p>{[a.by, a.when].filter(Boolean).join(' · ')}</p>
            </div>
          </Reveal>
        ))}
      </div>

      <div className="beyond">
        <h3 className="title">{ui.awards.beyond}</h3>
        <div className="beyond__grid">
          {beyond.map((b) => (
            <Reveal className="card beyond__item" key={b.role}>
              <h4>{b.role}</h4>
              <div className="meta">
                {b.org} · {b.period}
              </div>
              <p>{b.text}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
