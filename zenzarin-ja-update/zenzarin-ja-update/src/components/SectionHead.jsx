import Reveal from './Reveal.jsx';
import { useI18n } from '../i18n/I18nProvider.jsx';

// Notebook-style section header: a red tab with the period number and the section
// name in the other language, then the title.
export default function SectionHead({ id, title, lead }) {
  const { t } = useI18n();
  const index = t.sections.findIndex((s) => s.id === id);
  const section = t.sections[index];
  return (
    <Reveal className="sec-head">
      <span className="sec-head__tab">
        <b>{index + 1}</b>
        <span lang={t.altLang}>{section.alt}</span>
      </span>
      <h2>{title}</h2>
      {lead && <p>{lead}</p>}
    </Reveal>
  );
}
