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

export default function App() {
  return (
    // Respect the OS "reduce motion" setting for every animation.
    <MotionConfig reducedMotion="user">
      <Navigation />
      <main>
        <Hero />
        <News />
        <Research />
        <Teaching />
        <ReportCard />
        <Languages />
        <Awards />
      </main>
      <OfficeHours />
    </MotionConfig>
  );
}
