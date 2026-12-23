import { FiGithub, FiMapPin, FiMail } from 'react-icons/fi';
import Hanko from './Hanko.jsx';
import Reveal from './Reveal.jsx';
import { profile } from '../data/profile.js';
import { ui } from '../data/ui.js';

export default function OfficeHours() {
  return (
    <footer id="contact" className="office">
      <div className="ledge" aria-hidden="true">
        <span className="chalk" />
        <span className="chalk chalk--pink" />
        <span className="eraser" />
      </div>
      <div className="wrap">
        <Reveal>
          <div className="office__kicker" lang="ja">
            8 · 連絡先
          </div>
          <h2>{ui.contact.title}</h2>
          <p className="office__lead">{ui.contact.lead}</p>
          <a className="office__email" href={`mailto:${profile.email}`}>
            {profile.email}
          </a>
          <div className="office__links">
            <a href={`mailto:${profile.email}`}>
              <FiMail /> Email
            </a>
            <a href={profile.github} target="_blank" rel="noopener noreferrer">
              <FiGithub /> github.com/{profile.githubUser}
            </a>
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
