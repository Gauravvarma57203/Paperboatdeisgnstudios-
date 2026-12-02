import BackToTop from './components/common/BackToTop.jsx';
import Sprite from './components/common/Sprite.jsx';
import Footer from './components/layout/Footer.jsx';
import Navbar from './components/layout/Navbar.jsx';
import VideoModal from './components/video/VideoModal.jsx';
import { PlayerProvider } from './context/PlayerContext.jsx';
import { ThemeProvider } from './context/ThemeContext.jsx';
import { ABOUT, SECTIONS } from './data/site.js';
import useInitialHash from './hooks/useInitialHash.js';
import Hero from './sections/Hero.jsx';
import SectionPlaceholder from './sections/SectionPlaceholder.jsx';
import Work from './sections/Work.jsx';

/* Page order (agreed): Hero · Who We Are · Spotlight · Work · Capabilities · Directors · Awards · Contact.
   Backgrounds alternate primary / secondary. */
const PLACEHOLDERS = [
  { id: 'about', header: { n: ABOUT.n, label: ABOUT.label, title: ABOUT.title }, alt: true, phase: 6 },
  { id: 'spotlight', header: SECTIONS.spotlight, phase: 6 },
  { id: 'work' },
  { id: 'capabilities', header: SECTIONS.capabilities, phase: 6 },
  { id: 'directors', header: SECTIONS.directors, alt: true, phase: 6 },
  { id: 'awards', header: SECTIONS.awards, phase: 6 },
  { id: 'contact', header: SECTIONS.contact, alt: true, phase: 7 },
];

export default function App() {
  useInitialHash();
  return (
    <ThemeProvider>
      <PlayerProvider>
        <Sprite />
        <a href="#main" className="skip-link">Skip to content</a>
        <Navbar />
        <main id="main">
          <Hero />
          {PLACEHOLDERS.map((p) =>
            p.id === 'work' ? <Work key="work" /> : <SectionPlaceholder key={p.id} {...p} />,
          )}
        </main>
        <Footer />
        <BackToTop />
        <VideoModal />
      </PlayerProvider>
    </ThemeProvider>
  );
}
