import { FiGithub, FiMapPin, FiMail } from 'react-icons/fi';
import Hanko from './Hanko.jsx';
import Reveal from './Reveal.jsx';
import { useI18n } from '../i18n/I18nProvider.jsx';

export default function OfficeHours() {
  const { t: ui, content, variant } = useI18n();
  const { profile } = content;
  const index = ui.sections.findIndex((s) => s.id === 'contact');
  const section = ui.sections[index];
  return (
    <footer id="contact" className="office">
      <div className="ledge" aria-hidden="true">
        <span className="chalk" />
        <span className="chalk chalk--pink" />
        <span className="eraser" />
      </div>
      <div className="wrap">
        <Reveal>
          <div className="office__kicker">
            {index + 1} · <span lang={ui.altLang}>{section.alt}</span>
          </div>
          <h2>{ui.contact.title}</h2>
          <p className="office__lead">{ui.contact.lead}</p>
          <a className="office__email" href={`mailto:${profile.email}`}>
            {profile.email}
          </a>
          <div className="office__links">
            <a href={`mailto:${profile.email}`}>
              <FiMail /> {ui.contact.email}
            </a>
            {variant === 'academic' && (
              <a href={profile.github} target="_blank" rel="noopener noreferrer">
                <FiGithub /> github.com/{profile.githubUser}
              </a>
            )}
            <span>
              <FiMapPin /> {ui.contact.location} {profile.location}
            </span>
          </div>
          <p className="office__refs">{ui.contact.references}</p>
        </Reveal>

        <div className="office__bottom">
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: 12 }}>
            <Hanko />
            <span className="dismissed">{ui.notes.dismissed}</span>
          </span>
          <span>
            {profile.name} · {ui.contact.updated} {profile.lastUpdated}
          </span>
          <a href="#about">{ui.contact.top}</a>
        </div>
      </div>
    </footer>
  );
}
