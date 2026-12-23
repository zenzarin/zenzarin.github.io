import Reveal from './Reveal.jsx';
import SectionHead from './SectionHead.jsx';
import { useI18n } from '../i18n/I18nProvider.jsx';

export default function News() {
  const { t: ui, content } = useI18n();
  const { news } = content;
  return (
    <section id="news" className="section wrap">
      <SectionHead id="news" title={ui.news.title} lead={ui.news.lead} />
      <Reveal className="card ruled">
        <ol>
          {news.map((n) => (
            <li key={n.date + n.text.slice(0, 12)}>
              <span className="ruled__date">{n.date}</span>
              <span>{n.text}</span>
            </li>
          ))}
        </ol>
      </Reveal>
    </section>
  );
}
