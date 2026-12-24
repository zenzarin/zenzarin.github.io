import Reveal from './Reveal.jsx';
import SectionHead from './SectionHead.jsx';
import Hanamaru from './Hanamaru.jsx';
import { useI18n } from '../i18n/I18nProvider.jsx';

function Gauge({ value, max }) {
  const r = 46;
  const circ = 2 * Math.PI * r;
  const filled = (value / max) * circ;
  return (
    <svg viewBox="0 0 112 112" aria-hidden="true">
      <circle className="gauge__track" cx="56" cy="56" r={r} fill="none" strokeWidth="9" />
      <circle
        className="gauge__bar"
        cx="56"
        cy="56"
        r={r}
        fill="none"
        strokeWidth="9"
        strokeDasharray={`${filled} ${circ}`}
        transform="rotate(-90 56 56)"
      />
    </svg>
  );
}

export default function ReportCard() {
  const { t: ui, content } = useI18n();
  const { degree, schools } = content;
  return (
    <section id="grades" className="section wrap">
      <SectionHead id="grades" title={ui.grades.title} lead={ui.grades.lead} />

      <div className="report">
        <Reveal className="card report__side">
          <div>
            <h3 style={{ fontFamily: 'var(--f-display)', fontSize: '1.35rem', lineHeight: 1.25 }}>
              {degree.title}
            </h3>
            <div style={{ fontSize: 14.5, color: 'var(--ink-2)', marginTop: 4 }}>
              {degree.school} · {degree.track}
              <br />
              {degree.period}
            </div>
          </div>

          <div className="gauge">
            <Gauge value={degree.gpa} max={degree.gpaMax} />
            <div>
              <div className="gauge__label">{ui.grades.cumulative}</div>
              <div className="gauge__num">
                {degree.gpa.toFixed(2)} <small>/ {degree.gpaMax.toFixed(2)}</small>
              </div>
              <div className="gauge__note">{degree.gpaNote}</div>
            </div>
          </div>

          <div className="best">
            <Hanamaru title="Hanamaru" />
            <div>
              <div className="gauge__label">
                {ui.grades.best} · {degree.bestSemester.label}
              </div>
              <div className="gauge__num">{degree.bestSemester.gpa.toFixed(2)}</div>
            </div>
          </div>

          <div>
            <div className="mini-title">{ui.grades.scholarships}</div>
            <ul className="scholarships">
              {degree.scholarships.map((s) => (
                <li key={s}>{s}</li>
              ))}
            </ul>
          </div>
        </Reveal>

        <Reveal className="card grades" delay={0.06}>
          {degree.subjects.map((group) => (
            <table key={group.area}>
              <caption>{group.area}</caption>
              <tbody>
                {group.courses.map((c) => (
                  <tr key={c.name}>
                    <td>{c.name}</td>
                    {/* A list with no grades at all gets no grade column. */}
                    {group.courses.some((x) => x.grade) && (
                      <td>
                        {c.grade ? (
                          <span className="grade" aria-label={`${ui.grades.grade} ${c.grade}`}>
                            {c.grade}
                          </span>
                        ) : (
                          <span className="grade grade--none" aria-label={ui.grades.noGrade}>
                            —
                          </span>
                        )}
                      </td>
                    )}
                  </tr>
                ))}
              </tbody>
            </table>
          ))}
        </Reveal>
      </div>

      <div className="schools">
        {schools.map((s) => (
          <Reveal className="card school" key={s.title}>
            {s.perfect && <Hanamaru title={ui.grades.perfect} />}
            <h3>{s.title}</h3>
            <p>
              {s.school} · {s.period}
            </p>
            <div className="school__result">{s.result}</div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
