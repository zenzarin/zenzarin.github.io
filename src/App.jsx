import { MotionConfig } from 'framer-motion';
import Navigation from './components/Navigation.jsx';
import Hero from './components/Hero.jsx';
import News from './components/News.jsx';
import Research from './components/Research.jsx';
import Teaching from './components/Teaching.jsx';
import ReportCard from './components/ReportCard.jsx';
import Languages from './components/Languages.jsx';
import Awards from './components/Awards.jsx';
import OfficeHours from './components/OfficeHours.jsx';
import Skills from './components/Skills.jsx';
import { useI18n } from './i18n/I18nProvider.jsx';

export default function App() {
  const { variant } = useI18n();
  const teacher = variant === 'teacher';
  return (
    // Respect the OS "reduce motion" setting for every animation.
    <MotionConfig reducedMotion="user">
      <Navigation />
      {/* Keyed so that switching portfolio replays the entrance animations. */}
      <main key={variant}>
        <Hero />
        <News />
        {!teacher && <Research />}
        <Teaching />
        {teacher && <Skills />}
        <ReportCard />
        <Languages />
        <Awards />
      </main>
      <OfficeHours />
    </MotionConfig>
  );
}
