import { motion } from 'framer-motion';
import { FiArrowDown, FiMail } from 'react-icons/fi';
import Hanko from './Hanko.jsx';
import { useI18n } from '../i18n/I18nProvider.jsx';

const rise = (i) => ({
  initial: { opacity: 0, y: 30 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.75, delay: 0.08 + i * 0.1, ease: [0.22, 1, 0.36, 1] },
});

// Small hand-drawn arrow for the margin note.
const Arrow = () => (
  <svg viewBox="0 0 40 40" fill="none" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true">
    <path d="M34 34 C 22 30, 12 22, 8 8" />
    <path d="M8 8 L 6 17 M8 8 L 16 11" />
  </svg>
);

export default function Hero() {
  const { t: ui, content } = useI18n();
  const { profile } = content;
  return (
    <section id="about" className="hero wrap">
      <div className="hero__grid">
        <div>
          <motion.span className="hero__hello hand" {...rise(0)}>
            {ui.hero.hello}{' '}
            <span lang={ui.hero.helloAltLang} className="hero__hello-alt">
              {ui.hero.helloAlt}
            </span>
          </motion.span>
          <motion.h1 className="hero__name" {...rise(1)}>
            <span className="hl">{profile.firstName}</span>
            {profile.nameSep}
            <span className="hero__last">{profile.lastName}</span>
          </motion.h1>
          <motion.div {...rise(2)}>
            <div className="hero__title">{profile.title}</div>
            <div className="hero__uni">
              <span>{profile.university}</span>
              <span className="chip">
                {ui.hero.classOf} {profile.classOf}
              </span>
            </div>
          </motion.div>

          <motion.div className="hero__about" {...rise(3)}>
            {profile.about.map((p) => (
              <p key={p.slice(0, 24)}>{p}</p>
            ))}
          </motion.div>

          <motion.div className="hero__interests" {...rise(4)}>
            <div className="hero__interests-label">{ui.hero.interests}</div>
            <ul>
              {profile.interests.map((x) => (
                <li className="chip" key={x}>
                  {x}
                </li>
              ))}
            </ul>
          </motion.div>

          <motion.div className="hero__actions" {...rise(5)}>
            <a className="btn btn--red" href={`mailto:${profile.email}`}>
              <FiMail /> {ui.hero.email}
            </a>
            <a className="btn btn--paper" href="#teaching">
              {ui.hero.teaching} <FiArrowDown />
            </a>
          </motion.div>
        </div>

        <motion.div className="photo" {...rise(3)}>
          <figure className="polaroid" style={{ margin: 0 }}>
            <span className="tape tape--tl" aria-hidden="true" />
            <span className="tape tape--br" aria-hidden="true" />
            <img src={profile.photo} alt={profile.name} width="600" height="750" />
            <figcaption>{profile.firstName} ✿</figcaption>
          </figure>
          <Hanko big />
          <span className="photo__note hand">
            <Arrow />
            {ui.notes.photo}
          </span>
        </motion.div>
      </div>

      <motion.dl className="stickies" {...rise(6)}>
        {profile.stats.map((s) => (
          <div className="sticky" key={s.label}>
            <dt className="sticky__value">{s.value}</dt>
            <dd className="sticky__label" style={{ margin: '8px 0 0' }}>
              {s.label}
            </dd>
          </div>
        ))}
      </motion.dl>
    </section>
  );
}
