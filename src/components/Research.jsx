import Reveal from './Reveal.jsx';
import SectionHead from './SectionHead.jsx';
import { useI18n } from '../i18n/I18nProvider.jsx';

export default function Research() {
  const { t: ui, content } = useI18n();
  const { research, methods } = content;
  return (
    <section id="research" className="section wrap">
      <SectionHead id="research" title={ui.research.title} lead={ui.research.lead} />
      {research.map((r) => (
        <Reveal className="card index-card" key={r.role}>
          {r.status && <span className="stamp">{r.status}</span>}
          <div className="index-card__head">
            <h3>{r.role}</h3>
            <div className="index-card__meta">
              {r.lab} · {r.institution} · {r.period}
            </div>
          </div>
          <div className="index-card__body">
            <div>
              <p style={{ margin: 0 }}>{r.description}</p>
              <dl className="kv">
                <dt>{ui.research.topic}</dt>
                <dd>{r.topic}</dd>
                <dt>{ui.research.target}</dt>
                <dd>
                  {r.target}{' '}
                  <span className="margin-note" style={{ marginLeft: 8 }}>
                    ({ui.notes.research})
                  </span>
                </dd>
              </dl>
            </div>
            <div>
              <div className="mini-title">{ui.research.methods}</div>
              <ul className="chips">
                {methods.map((m) => (
                  <li className="chip" key={m}>
                    {m}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Reveal>
      ))}
    </section>
  );
}
