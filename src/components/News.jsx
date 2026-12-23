import Reveal from './Reveal.jsx';
import SectionHead from './SectionHead.jsx';
import { news } from '../data/news.js';
import { ui } from '../data/ui.js';

export default function News() {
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
