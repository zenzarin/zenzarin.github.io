import Reveal from './Reveal.jsx';
import SectionHead from './SectionHead.jsx';
import { useI18n } from '../i18n/I18nProvider.jsx';

const SCALE = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'];

export default function Languages() {
  const { t: ui, content } = useI18n();
  const { languages, englishCefr, digitalSkills } = content;
  return (
    <section id="languages" className="section wrap">
      <SectionHead id="languages" title={ui.languages.title} lead={ui.languages.lead} />

      <div className="langs">
        {languages.map((l, i) => (
          <Reveal className="card lang" key={l.name} delay={i * 0.05}>
            <div className="lang__native">{l.native}</div>
            <h3>{l.name}</h3>
            <div className="lang__level">{l.level}</div>
            {l.note && <div className="lang__note">{l.note}</div>}
          </Reveal>
        ))}
      </div>

      <div className="lang-extra">
        <Reveal className="card cefr">
          <div className="mini-title">{ui.languages.english}</div>
          {englishCefr.map((row) => {
            const idx = SCALE.indexOf(row.level);
            return (
              <div className="cefr__row" key={row.skill}>
                <span>{row.skill}</span>
                <span className="cefr__scale" role="img" aria-label={row.level}>
                  {SCALE.map((s, j) => (
                    <i key={s} className={j <= idx ? 'on' : undefined} />
                  ))}
                </span>
                <span className="cefr__level">{row.level}</span>
              </div>
            );
          })}
          <div className="cefr__axis" aria-hidden="true">
            <span />
            <span>
              {SCALE.map((s) => (
                <span key={s}>{s}</span>
              ))}
            </span>
            <span />
          </div>
        </Reveal>

        <Reveal className="card digital" delay={0.06}>
          <div className="mini-title">{ui.languages.digital}</div>
          <ul className="chips">
            {digitalSkills.map((s) => (
              <li className="chip" key={s}>
                {s}
              </li>
            ))}
          </ul>
          <div className="comment hand">{ui.notes.languages}</div>
        </Reveal>
      </div>
    </section>
  );
}
