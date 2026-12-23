import Reveal from './Reveal.jsx';
import { ui } from '../data/ui.js';

// Notebook-style section header: a red tab with the period number, then the title.
export default function SectionHead({ id, title, lead }) {
  const index = ui.sections.findIndex((s) => s.id === id);
  const section = ui.sections[index];
  return (
    <Reveal className="sec-head">
      <span className="sec-head__tab">
        <b>{index + 1}</b>
        <span lang="ja">{section.jp}</span>
      </span>
      <h2>{title}</h2>
      {lead && <p>{lead}</p>}
    </Reveal>
  );
}
