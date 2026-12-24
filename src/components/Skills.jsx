import Reveal from './Reveal.jsx';
import SectionHead from './SectionHead.jsx';
import { useI18n } from '../i18n/I18nProvider.jsx';

// Teacher portfolio only: classroom skills and availability.
export default function Skills() {
  const { t: ui, content } = useI18n();
  const { skills, availability } = content;
  return (
    <section id="skills" className="section wrap">
      <SectionHead id="skills" title={ui.skills.title} lead={ui.skills.lead} />
      <div className="skills">
        {skills.map((group, i) => (
          <Reveal className="card skills__item" key={group.title} delay={(i % 2) * 0.05}>
            <h3>{group.title}</h3>
            <ul className="chips">
              {group.items.map((item) => (
                <li className="chip" key={item}>
                  {item}
                </li>
              ))}
            </ul>
          </Reveal>
        ))}
      </div>
      <Reveal className="card skills__item skills__availability">
        <h3>{ui.skills.availability}</h3>
        <dl className="kv">
          {availability.map((a) => (
            <div key={a.label} style={{ display: 'contents' }}>
              <dt>{a.label}</dt>
              <dd>{a.text}</dd>
            </div>
          ))}
        </dl>
      </Reveal>
    </section>
  );
}
