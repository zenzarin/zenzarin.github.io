import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { FiBookOpen } from 'react-icons/fi';
import { LuPresentation } from 'react-icons/lu';
import Hanko from './Hanko.jsx';
import { LANGUAGES, useI18n } from '../i18n/I18nProvider.jsx';
import { useThemeMode } from '../ThemeModeProvider.jsx';

function useActiveSection(sections) {
  const [active, setActive] = useState('about');
  useEffect(() => {
    const IDS = sections.map((s) => s.id);
    const onScroll = () => {
      const probe = window.scrollY + window.innerHeight * 0.33;
      let current = IDS[0];
      for (const id of IDS) {
        const el = document.getElementById(id);
        if (el && el.offsetTop <= probe) current = id;
      }
      // The last section may never reach the probe line on tall screens.
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) {
        current = IDS[IDS.length - 1];
      }
      setActive(current);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [sections]);
  return active;
}

function LangSwitch() {
  const { lang, setLang, t } = useI18n();
  return (
    <div className="lang-seg" role="group" aria-label={t.nav.language}>
      {LANGUAGES.map((l) => (
        <button
          key={l.code}
          type="button"
          lang={l.code}
          aria-pressed={l.code === lang}
          aria-label={l.label}
          onClick={() => setLang(l.code)}
        >
          {l.short}
        </button>
      ))}
    </div>
  );
}

// Academic ⇄ teacher portfolio.
function PortfolioSwitch() {
  const { variant, setVariant, t } = useI18n();
  return (
    <div className="lang-seg portfolio-seg" role="group" aria-label={t.nav.portfolio}>
      {['academic', 'teacher'].map((v) => (
        <button key={v} type="button" aria-pressed={v === variant} onClick={() => setVariant(v)}>
          {t.nav[v]}
        </button>
      ))}
    </div>
  );
}

function BoardToggle() {
  const { t: ui } = useI18n();
  const { mode, toggle } = useThemeMode();
  const label = mode === 'chalkboard' ? ui.board.toNotebook : ui.board.toChalk;
  return (
    <button type="button" className="board-toggle" onClick={toggle} aria-label={label} title={label}>
      {mode === 'chalkboard' ? <FiBookOpen size={16} /> : <LuPresentation size={16} />}
      <span>{label}</span>
    </button>
  );
}

export default function Navigation() {
  const { t: ui, content } = useI18n();
  const { profile } = content;
  const active = useActiveSection(ui.sections);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    const onKey = (e) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  return (
    <>
      <header className="nav">
        <nav className="nav__in wrap" aria-label="Main">
          <a className="brand" href="#about" aria-label={`${profile.name} — ${ui.nav.backToTop}`}>
            <Hanko />
            <span className="brand__name">{profile.name}</span>
          </a>

          <div className="nav__links">
            {ui.sections.map((s, i) => (
              <a
                key={s.id}
                href={`#${s.id}`}
                className={`nav__link${active === s.id ? ' is-active' : ''}`}
                aria-current={active === s.id ? 'true' : undefined}
              >
                <small>{i + 1}</small>
                {s.label}
              </a>
            ))}
          </div>

          <div className="nav__tools">
            <PortfolioSwitch />
            <LangSwitch />
            <BoardToggle />
            <button
              type="button"
              className="menu-btn"
              onClick={() => setOpen(true)}
              aria-expanded={open}
              aria-controls="site-menu"
            >
              {ui.nav.menu}
            </button>
          </div>
        </nav>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="site-menu"
            className="drawer"
            role="dialog"
            aria-modal="true"
            aria-label={ui.nav.contents}
            initial={{ y: '-100%' }}
            animate={{ y: 0 }}
            exit={{ y: '-100%' }}
            transition={{ duration: 0.45, ease: [0.65, 0, 0.35, 1] }}
          >
            <div className="drawer__top">
              <span className="brand">
                <Hanko />
                <span className="brand__name">{ui.nav.contents}</span>
              </span>
              <button type="button" className="menu-btn" onClick={() => setOpen(false)}>
                {ui.nav.close}
              </button>
            </div>
            <ol>
              {ui.sections.map((s, i) => (
                <li key={s.id}>
                  <a
                    href={`#${s.id}`}
                    className={active === s.id ? 'is-active' : undefined}
                    onClick={() => setOpen(false)}
                  >
                    <small>{i + 1}</small>
                    {s.label}
                    <em lang={ui.altLang}>{s.alt}</em>
                  </a>
                </li>
              ))}
            </ol>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
