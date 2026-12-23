import Reveal from './Reveal.jsx';
import SectionHead from './SectionHead.jsx';
import { useI18n } from '../i18n/I18nProvider.jsx';

// Crayon colours, one per role (cycled).
const COLORS = ['#e0565b', '#3d6fb6', '#e5a823', '#3fa57a', '#9a6bc8', '#e07a3d', '#2a9db0'];

export default function Teaching() {
  const { t: ui, content } = useI18n();
  const { stages, teaching } = content;
  const rows = teaching.map((t, i) => ({ ...t, color: COLORS[i % COLORS.length] }));
  const gridRows = rows.filter((t) => t.stages.length > 0);

  return (
    <section id="teaching" className="section wrap">
      <SectionHead id="teaching" title={ui.teaching.title} lead={ui.teaching.lead} />

      <Reveal className="card timetable">
        <table>
          <caption className="sr-only">{ui.teaching.gridTitle}</caption>
          <thead>
            <tr>
              <th scope="col">{ui.teaching.gridTitle}</th>
              {stages.map((s) => (
                <th scope="col" key={s.id}>
                  {s.label}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {gridRows.map((t) => (
              <tr key={t.role}>
                <th scope="row">
                  {t.role}
                  <small>{t.org}</small>
                </th>
                {stages.map((s) => {
                  const on = t.stages.includes(s.id);
                  return (
                    <td key={s.id}>
                      <span
                        className={`cell${on ? ' cell--on' : ''}`}
                        style={on ? { '--c': t.color } : undefined}
                        aria-label={on ? ui.teaching.yes : ui.teaching.no}
                        role="img"
                      />
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
        <div className="timetable__hint">{ui.teaching.gridHint}</div>
      </Reveal>

      <div className="lessons">
        {rows.map((t, i) => (
          <Reveal className="card lesson" key={t.role} style={{ '--c': t.color }} delay={(i % 2) * 0.06}>
            <div className="lesson__period">{t.period}</div>
            <h3>{t.role}</h3>
            <div className="lesson__org">{t.org}</div>
            <div className="lesson__place">
              {t.place} · {t.tag}
            </div>
            <span className="lesson__learners">
              {ui.teaching.learners}: {t.learners}
            </span>
            <ul>
              {t.points.map((p) => (
                <li key={p}>{p}</li>
              ))}
            </ul>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
